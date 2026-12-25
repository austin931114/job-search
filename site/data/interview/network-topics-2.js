// Networking interview guide, part 3b: connected networks, Route 53, load balancers, CloudFront and APIs.
(function () {
  var G = window.INTERVIEW.network;
  G.topics = G.topics.concat([
    {
      id: "gwe",
      group: "conn",
      imp: "more",
      title: "Gateway endpoints for S3 and DynamoDB",
      terms: ["vpc-endpoint", "route-table", "s3", "bucket-policy", "iam-policy", "nat-gateway"],
      what: "A gateway endpoint is a private way from a VPC to S3 (file storage) or DynamoDB (a database), without a NAT gateway and without the internet. It works as a route in the route tables that you select, and it costs nothing.",
      why: "Private subnets that read and write S3 are everywhere, so \"S3 times out\" and \"S3 gives 403\" are common cases. Telling a path problem from a permission problem is the first step in both.",
      breaks: [
        "The subnet's route table was not selected.",
        "The security group allows only some traffic out, and the S3 addresses are not on the list.",
        "The endpoint policy or the bucket policy says no: 403.",
        "The bucket is in another Region.",
        "Somebody tries to use it from the office or from a peered VPC. That is not possible."
      ],
      checks: [
        "Route table: destination `pl-...` (a **prefix list**, the list of S3 addresses), target `vpce-...`.",
        "Read the text of the 403. Inside your own account, it names the type of policy that said no. For a bucket in another account, it may only say \"Access Denied\".",
        "Was this subnet's route table chosen for the endpoint? `aws ec2 describe-route-tables --filters Name=association.subnet-id,Values=subnet-0abc --query \"RouteTables[].Routes[?DestinationPrefixListId].[DestinationPrefixListId,GatewayId]\" --output text`. An empty answer means no. [[aws-routetables]]"
      ],
      next: [
        { q: "The office wants to reach S3 over the VPN through the gateway endpoint. Does that work?", a: "No, a gateway endpoint can't be used from the other side of a VPN, Direct Connect, a peering connection or a transit gateway. For those, AWS points to an S3 interface endpoint, which costs extra. [[pl-vpc-endpoints-s3]]" },
        { q: "How do you make sure a bucket is reached only through the endpoint?", a: "Add a bucket policy that denies access unless the request comes through that endpoint, with the condition key `aws:SourceVpce`. Be careful: the same policy also blocks those actions from the console. [[pl-vpc-endpoints-s3]]" },
        { q: "The route table also has a 0.0.0.0/0 route. Which route does S3 traffic take?", a: "The endpoint route, because the most specific matching route wins, and the S3 prefix list is more specific than 0.0.0.0/0. Traffic to S3 in another Region still takes the default route, because a prefix list covers only its own Region. [[pl-gateway-endpoints]]" },
        { q: "A bucket policy allows the bucket only through one VPC endpoint. Now everyone gets Access Denied, even in the console. How do you get back in?", a: "The policy is a Deny for every request that does not come through that endpoint, and a Deny wins over every Allow. The console does not come through it, and a wrong endpoint ID locks out everyone. The root user of the account that owns the bucket can still read, replace and delete the bucket policy. Then I write it again with the right endpoint ID and test it from an instance in the VPC. [[pl-privatelink-access-aws-services aws-example-bucket-policies-vpc-endpoint]]" }
      ],
      deep: [
        "**1. Create.** You pick the VPC and the route tables. AWS adds one route to each: the destination is the S3 prefix list (`pl-...`), the target is the endpoint (`vpce-...`). You can't edit that route by hand. [[pl-gateway-endpoints]]",
        "**2. Resolve.** The instance still calls the normal S3 name, and with the Amazon DNS server it gets the public S3 addresses. Nothing changes in DNS. [[pl-vpc-endpoints-s3]]",
        "**3. Route.** The packet matches the prefix list route, which is more specific than 0.0.0.0/0, so it goes to the endpoint and not to a NAT gateway or an internet gateway. [[pl-gateway-endpoints]]",
        "**4. Filter.** The security group and the network ACL must allow port 443 to S3. A security group rule can name the prefix list. A network ACL can't, so it needs the address ranges from that list. [[pl-gateway-endpoints]]",
        "**5. Authorize.** S3 checks the endpoint policy, the caller's IAM policy and the bucket policy. S3 now sees the instance's private address, so policies must use `aws:VpcSourceIp` instead of `aws:SourceIp`. [[pl-vpc-endpoints-s3]]"
      ],
      q: "How do private instances reach S3 without the internet, and what can go wrong?",
      a: "With a gateway endpoint. It adds a route to the subnet's route table, so traffic to S3 stays in the AWS network. It is free, and it takes load off the NAT gateway. Three things go wrong. First, the path: the endpoint is linked to some route tables, and my subnet uses another one. Then the call goes out through NAT, or it times out. Second, the security group: if it limits outgoing traffic, it must allow port 443 to the S3 address list. Third, the permission. The endpoint policy must allow the call. My role or the bucket policy must allow it too, and nothing may deny it. If the bucket is in another account, both my role and the bucket policy must say yes. So a timeout leads me to the route and the security group. A 403 leads me to the policies. I have used S3 with access limited by group, so the policy side is familiar. I have not set up an endpoint yet. It adds one more door with its own rules.",
      basis: "know",
      short: "With a gateway endpoint. It adds a route to the subnet's route table, so S3 traffic stays inside AWS without a NAT gateway, and it's free. When it fails, a timeout points to the path: the wrong route table, or a security group that blocks port 443 to the S3 prefix list. A 403 points to permissions: the endpoint policy, the role or the bucket policy.",
      points: [
        "A gateway endpoint is a route to S3 or DynamoDB, and it's free.",
        "Only subnets whose route table is selected use it.",
        "Timeout: check the route table and the security group's port 443.",
        "403: check the endpoint policy, the role and the bucket policy.",
        "It works only from inside the VPC, in the same Region."
      ],
      s: "pl-gateway-endpoints pl-vpc-endpoints-s3 pl-vpc-endpoints-access s3-troubleshoot-403-errors"
    },
    {
      id: "ife",
      group: "conn",
      imp: "more",
      title: "Interface endpoints and PrivateLink",
      terms: ["vpc-endpoint", "privatelink", "eni", "endpoint-private-dns", "security-group"],
      what: "An interface endpoint puts a network interface with a private address into your subnet, and that address leads to one service. **AWS PrivateLink** is the technology behind it, and you can also use it to offer your own service to other VPCs without joining the networks.",
      why: "Customers in locked-down VPCs call AWS APIs through interface endpoints, and when a call times out or goes to the public address, the cause is usually DNS or the endpoint's security group. The same technology, PrivateLink, comes up whenever one VPC offers a service to another.",
      breaks: [
        "The endpoint's security group does not allow port 443 from the clients: a timeout.",
        "Private DNS is off, so the normal name still leads to the public address.",
        "The endpoint is for another service. Or it has an interface in one zone only, and that zone fails. Until then, it serves every zone of the VPC.",
        "The endpoint policy says no: 403.",
        "Private DNS is on for the endpoint, but the VPC setting `enableDnsHostnames` is off. That is the default in a VPC that you create. [[vpc-amazondns-concepts]]"
      ],
      checks: [
        "From inside: `dig sqs.us-east-1.amazonaws.com` should return private addresses.",
        "`nc -vz sqs.us-east-1.amazonaws.com 443`. Do not use ping, because endpoints do not answer it.",
        "`aws ec2 describe-vpc-endpoints`"
      ],
      next: [
        { q: "Private DNS is on, but `dig` still returns public addresses. Why?", a: "Most often the VPC's DNS settings: private DNS needs both DNS hostnames and DNS resolution turned on. Or the instance uses its own DNS server, which must forward to the Amazon DNS server at the VPC range plus two to see the hidden private zone. [[pl-privatelink-access-aws-services r53-hosted-zone-private-considerations]]" },
        { q: "How does the office use an interface endpoint, when private DNS works only inside the VPC?", a: "It can call the endpoint's own DNS name, such as `vpce-0abc...sqs.us-east-1.vpce.amazonaws.com`, which anyone can resolve and which returns the private addresses. Or the office DNS forwards the service name to an inbound Resolver endpoint, so it gets the same answer as the VPC. [[pl-privatelink-access-aws-services r53-resolver]]" },
        { q: "The endpoint has a network interface in one zone only. What happens?", a: "Every zone in the VPC uses that one interface, so it works until that zone has trouble. Then the other zones lose the service too, which is why AWS recommends at least two zones. [[pl-privatelink-access-aws-services]]" }
      ],
      deep: [
        "**1. Create.** You pick one subnet in each zone. AWS puts a network interface in each, with a private address that stays the same as long as the endpoint exists. [[pl-privatelink-access-aws-services]]",
        "**2. Name.** With private DNS on, AWS makes a hidden private hosted zone. The service's normal name, such as `sqs.us-east-1.amazonaws.com`, then resolves to those private addresses inside the VPC. This needs DNS hostnames and DNS resolution turned on in the VPC. [[pl-privatelink-access-aws-services]]",
        "**3. Connect.** The client opens a connection to the private address, usually on port 443. The endpoint's security group must allow it from the client.",
        "**4. Carry.** PrivateLink takes the traffic to the service, and the endpoint policy decides which calls are allowed. The service can't start a connection back to you through the endpoint. [[pl-privatelink-access-aws-services]]",
        "**5. Your own service.** A provider puts a Network Load Balancer in front of its service and offers it as an endpoint service. A consumer creates an interface endpoint to it. The two VPCs are never joined. [[wp-building-scalable-secure-multi-vpc-network-infrastructure-aws-privatelink]]"
      ],
      q: "What is the difference between a gateway endpoint and an interface endpoint?",
      a: "A gateway endpoint is a route. It exists only for S3 and DynamoDB, it is free, and it works only from inside the VPC. An interface endpoint is a network interface with a private address and a security group. It works for many AWS services. It costs money for each hour and for the data. Because it has a normal private address, the office can reach it over a VPN, and other VPCs can reach it too. That also changes how I troubleshoot. For a gateway endpoint, I look at route tables. For an interface endpoint, I look at DNS and at the endpoint's security group. S3 has both kinds. Inside the VPC I would take the free one. For access from the office, I would take the interface endpoint. I have not set these up in production. I have used S3 with access limited by group, so I know the permission part of it.",
      basis: "know",
      short: "A gateway endpoint is a free route, only for S3 and DynamoDB, used only from inside the VPC. An interface endpoint is a network interface with a private address and a security group, for many services, billed by the hour and by the data. The office and other VPCs can reach it. So for a gateway endpoint I check route tables, and for an interface endpoint I check DNS and its security group.",
      points: [
        "Gateway endpoint: a route, free, only S3 and DynamoDB.",
        "Interface endpoint: a private address and a security group, many services.",
        "Interface endpoints cost money per hour and per GB.",
        "The office and other VPCs can reach an interface endpoint.",
        "Troubleshoot gateway endpoints by routes, interface endpoints by DNS and security group."
      ],
      s: "pl-create-interface-endpoint pl-privatelink-access-aws-services s3-privatelink-interface-endpoints wp-building-scalable-secure-multi-vpc-network-infrastructure-aws-privatelink"
    },
    {
      id: "peer",
      group: "conn",
      imp: "more",
      title: "VPC peering",
      terms: ["vpc-peering", "transit-gateway", "route-table", "cidr"],
      what: "VPC peering is a direct private link between two VPCs, also between accounts and Regions. Both sides must agree and add a route, and the link does not pass traffic on to a third network.",
      why: "\"Peering is active, but nothing works\" is a classic VPC case. The cause is usually a missing route on one side, or a design that expects traffic to pass through the middle VPC.",
      breaks: [
        "The route is missing on one side.",
        "The address ranges overlap, so the peering cannot be made.",
        "Somebody expects to go through VPC B to reach VPC C, the internet or the office.",
        "A rule names a security group in the other VPC. That works only in the same Region.",
        "Nobody accepted the request. It ends after 7 days."
      ],
      checks: [
        "The status must be \"active\". `aws ec2 describe-vpc-peering-connections`",
        "Then the route tables on both sides, the security groups and the network ACLs.",
        "Does the other VPC have the route back? `aws ec2 describe-route-tables --filters Name=vpc-id,Values=vpc-0other --query \"RouteTables[].Routes[?DestinationCidrBlock=='10.0.0.0/16']\"`. An empty list means that no route table there leads back. [[aws-routetables]]"
      ],
      next: [
        { q: "Two instances sit in two VPCs. Why peering or a transit gateway, and not an internet gateway or a NAT gateway?", a: "Peering carries the traffic between their private IP addresses, as if the two VPCs were one network. Through an internet gateway, both instances would need public addresses, and the traffic would leave the VPCs. Each side adds a route to the other VPC's range through the peering connection, and the security groups must allow the traffic. Peering doesn't share gateways either: an instance in VPC B can't use VPC A's internet gateway or NAT device. [[peer-what-is-vpc-peering peer-vpc-peering-basics]]" }
      ],
      deep: [
        "**1. Request and accept.** One VPC owner sends a request, and the other accepts it. A request nobody accepts ends after 7 days. The address ranges must not overlap. [[peer-vpc-peering-basics]]",
        "**2. Route.** Each side adds a route to the other VPC's range, with the peering connection (`pcx-...`) as the target. A route added before the peering is active has no effect until it is. [[peer-vpc-peering-routing]]",
        "**3. Allow.** Security groups and network ACLs on both sides must allow the traffic. In the same Region, a rule can name a security group from the other VPC. [[peer-vpc-peering-security-groups]]",
        "**4. Names.** For the other VPC's public DNS names to resolve to private addresses, turn on DNS resolution for the peering connection. [[vpc-amazondns-concepts]]",
        "**5. Limits.** Traffic goes only between the two VPCs. It never continues through the peer to a third VPC, the internet or the office. [[peer-vpc-peering-basics]]"
      ],
      q: "VPC A is peered with B, and B is peered with C. Can A talk to C?",
      a: "No. Peering is not transitive. That means it does not pass traffic on. A and C need their own peering connection, with routes on both sides. The same rule explains more. A cannot use B's internet gateway, its NAT gateway, its VPN or its gateway endpoint for S3. Everything behind B stays behind B. With three VPCs, one more connection is fine. With thirty, it gets out of hand, because each pair needs its own link. Then I would suggest a transit gateway, a central router that all VPCs join once. So when a customer says \"peering is active, but it does not work\", I first ask where the traffic should end. If it should go one step further than the other VPC, the design is the problem, not a rule. I have not run peered VPCs. I would draw the picture with the customer and follow one packet.",
      basis: "know",
      short: "Peering connects two VPCs, so their servers talk over private addresses and never cross the internet. Both sides need a route to the other, the security groups have to allow it, and the address ranges can't overlap. And no, A can't reach C through B, because peering doesn't pass traffic on: A and C need their own connection. With many VPCs, I'd use a transit gateway, because each one joins it once.",
      points: ["Private addresses on both sides, not over the internet.", "A route on both sides, and security groups that allow it.", "The address ranges can't overlap.", "It isn't transitive: A can't reach C through B, or use B's internet or NAT gateway.", "With many VPCs, a transit gateway is easier."],
      s: "peer-vpc-peering-basics peer-vpc-peering-routing peer-vpc-peering-security-groups peer-troubleshoot-vpc-peering-connections wp-building-scalable-secure-multi-vpc-network-infrastructure-vpc-peering"
    },
    {
      id: "tgw",
      group: "conn",
      imp: "less",
      title: "Transit Gateway, compared with peering",
      what: "A transit gateway is a central router in one Region that connects many VPCs, VPNs and Direct Connect links. Each network joins once, through an **attachment**, instead of one link for every pair.",
      why: "Bigger customers connect many VPCs and offices through a transit gateway, so a missing route or attachment there shows up as \"one VPC can't reach another\". Following one packet through the three route tables is the core skill.",
      table: {
        head: ["", "Peering", "Transit gateway"],
        rows: [
          ["Good for", "A few VPCs", "Many networks"],
          ["Passes traffic on", "No", "Yes, by its own route tables"],
          ["Office link shared by all", "No", "Yes"],
          ["Cost", "Lower", "Higher"],
          ["Biggest packet", "9001 in the same Region", "8500"]
        ]
      },
      breaks: [
        "A route is missing in one of three places: VPC A, the transit gateway, VPC B.",
        "The attachment has no subnet in the zone of the instance.",
        "The attachment is linked to the wrong transit gateway route table.",
        "A firewall in the middle sees only one direction, because the reply takes another zone. **Appliance mode** keeps both in one zone."
      ],
      checks: [
        "`aws ec2 search-transit-gateway-routes --transit-gateway-route-table-id tgw-rtb-0abc --filters \"Name=state,Values=active\"`",
        "Then the VPC route table on each side.",
        "Does the table that A uses know B's range? `aws ec2 search-transit-gateway-routes --transit-gateway-route-table-id tgw-rtb-0abc --filters \"Name=route-search.exact-match,Values=10.20.0.0/16\"`. An empty list means no. [[aws-tgw-route-tables]]"
      ],
      next: [
        { q: "How do you keep the test VPCs away from production on one transit gateway?", a: "Use separate transit gateway route tables. Each attachment is associated with one route table, which decides where its traffic can go, and it propagates its routes only into the tables that should reach it. [[tgw-how-transit-gateways-work]]" },
        { q: "Instances in one zone can't reach the transit gateway, but the others can. Why?", a: "The VPC attachment probably has no subnet in that zone. Resources in a zone without an attachment subnet can't reach the transit gateway at all. [[tgw-tgw-vpc-attachments]]" },
        { q: "What is appliance mode for?", a: "It keeps both directions of a flow in the same zone of the VPC that holds a stateful firewall. Without it, the reply can pass the firewall in another zone, and each firewall sees only one direction. You turn it on for that VPC's attachment. [[tgw-tgw-vpc-attachments]]" },
        { q: "What is the difference between association and propagation?", a: "Association: each attachment is linked to exactly one transit gateway route table, and that table decides where traffic from it can go. Propagation: the attachment writes its own ranges into the tables that should know them, and these can be many. If B's range is not in the table that A uses, A has no way to B. If a static route and a propagated route have the same range, the static one wins. [[aws-tgw-route-tables]]" },
        { q: "Someone added a blackhole route for 10.20.0.0/16 on the transit gateway. What does it do?", a: "It drops the traffic that matches it, on purpose, for example to keep a test network away. The most specific route still wins, so a route for 10.20.5.0/24 to an attachment is still used. `aws ec2 search-transit-gateway-routes --transit-gateway-route-table-id tgw-rtb-0abc --filters \"Name=state,Values=blackhole\"` lists all of them. [[tgw-how-transit-gateways-work aws-tgw-route-tables]]" }
      ],
      q: "When do you recommend a transit gateway instead of peering?",
      a: "For two or three VPCs I recommend peering. It is simple, it costs less, and there is no extra router in between. AWS suggests it for fewer than ten VPCs. I recommend a transit gateway when there are many VPCs, or when all of them must share one way to the office. Each VPC joins once. The transit gateway then decides with its own route tables who may talk to whom. So I can also keep the test network away from production. The price is one more place to check. With peering I look at two route tables. With a transit gateway I look at three: my VPC, the transit gateway, and the other VPC. And each zone that I use must be part of the attachment. I have not run a transit gateway in production. If a case came in, I would follow one packet through those three tables, there and back.",
      basis: "know",
      short: "For two or three VPCs I'd use peering: simpler, cheaper, no router in between. I'd use a transit gateway when there are many VPCs, or when they must share one link to the office. Each network joins once, and the transit gateway's route tables decide who can talk to whom. The price is one more place to check: three route tables, and a subnet in each zone.",
      points: [
        "Peering for a few VPCs, a transit gateway for many.",
        "Each network joins once, through an attachment.",
        "Its own route tables decide who talks to whom.",
        "Check three route tables: VPC A, transit gateway, VPC B.",
        "The attachment needs a subnet in every zone you use."
      ],
      s: "tgw-how-transit-gateways-work tgw-tgw-vpc-attachments tgw-transit-gateway-quotas wp-building-scalable-secure-multi-vpc-network-infrastructure-vpc-peering wp-building-scalable-secure-multi-vpc-network-infrastructure-transit-gateway"
    },
    {
      id: "s2s",
      group: "conn",
      imp: "more",
      title: "Site-to-Site VPN",
      terms: ["ipsec-vpn", "virtual-private-gateway", "customer-gateway", "transit-gateway", "bgp"],
      what: "AWS Site-to-Site VPN connects an office or a data center to AWS through two encrypted tunnels over the internet. On the AWS side it ends at a **virtual private gateway** (for one VPC) or at a transit gateway (for many).",
      why: "Cases about the connection between an office and AWS start with the same questions: which device, which tunnel is up, and which side has the fault. VPN and IPsec came up in 3 of the 20 interview reports collected for this guide.",
      breaks: [
        "The tunnel is down: wrong key, different settings, a closed firewall or no traffic for a while.",
        "The tunnel is up, but a route is missing on one side.",
        "Only one of the two tunnels was set up on the customer's device.",
        "One standard tunnel carries at most 1.25 Gbps. On a transit gateway, several tunnels with BGP can add up, and a large tunnel carries up to 5 Gbps. On a virtual private gateway, more tunnels do not add speed."
      ],
      checks: [
        "Console: VPC, Site-to-Site VPN connections, tab \"Tunnel details\".",
        "CloudWatch: `TunnelState`, `TunnelDataIn`, `TunnelDataOut`. Also the tunnel's own log."
      ],
      next: [
        { q: "Why does AWS give two tunnels?", a: "For redundancy. AWS updates its tunnel endpoints one tunnel at a time, and a tunnel can be down during that work, so the connection stays up only if the customer set up both tunnels. [[vpn-endpoint-replacements vpn-your-cgw]]" },
        { q: "The customer needs more than 1.25 Gbps. What are the options?", a: "On a transit gateway, several tunnels with BGP can share the traffic (this is called ECMP, equal cost multipath), or a large tunnel carries up to 5 Gbps. On a virtual private gateway, AWS uses one tunnel at a time, so more tunnels don't add speed. [[vpn-vpn-route-priority vpn-tunnel-configure]]" },
        { q: "How does the VPC learn the office routes?", a: "Add a route to the office range with the virtual private gateway as the target, or turn on route propagation so the routes appear on their own. The VPN connection itself must also know the range, from a static route or from BGP. [[vpn-vpn-route-priority]]" }
      ],
      deep: [
        "**1. Describe the device.** You create a customer gateway entry with the public address of the office device. It tells AWS about the device but configures nothing on it. [[vpn-your-cgw]]",
        "**2. Pick the AWS end.** A virtual private gateway for one VPC, or a transit gateway for many.",
        "**3. Create the connection.** AWS creates two tunnels, each with its own outside address, ending in two different zones. [[vpn-vpntunnels]]",
        "**4. Bring the tunnels up.** The office device starts the IKE talk, because by default AWS waits for it. The topic How a VPN tunnel comes up (IKE and IPsec) explains the phases. [[vpn-tunnel-configure]]",
        "**5. Route.** Both sides need routes, static or from BGP. The VPC route table gets the office range by hand or through route propagation. [[vpn-vpn-route-priority]]"
      ],
      q: "What does AWS provide in a Site-to-Site VPN, and what must the customer do?",
      a: "AWS provides its end of the connection: two tunnels that end in two different zones, and the gateway on the AWS side. The customer provides the device in the office and sets it up. In AWS there is also an entry called \"customer gateway\". It only describes the device. It does not configure it. That is a common misunderstanding. So the customer must do four things. Set up both tunnels on the device. Open the firewall for the VPN protocols. Add routes, by hand or with BGP, a protocol that shares routes automatically. And allow the office range in the security groups. In a case I would first ask for the device type and for the state of both tunnels. I have not built this on AWS. At Volvo Cars I supported more than 1,000 platform users with VPN, sign-in and network problems, so I know the user's side of a broken VPN.",
      basis: "know",
      short: "AWS provides its end: two tunnels that end in two different zones, and the gateway on the AWS side. The customer sets up the office device. The \"customer gateway\" entry in AWS only describes that device. So the customer configures both tunnels, opens the firewall for the VPN protocols, adds routes by hand or with BGP, and allows the office range in the security groups.",
      points: [
        "AWS gives two tunnels that end in two zones.",
        "The customer gateway entry only describes the office device.",
        "The customer configures both tunnels on their device.",
        "Routes are needed: static, or learned with BGP.",
        "Security groups must allow the office range."
      ],
      s: "vpn-how-it-works vpn-vpntunnels vpn-your-cgw vpn-firewallrules vpn-monitoring-cloudwatch-vpn vpn-vpn-route-priority vpn-generic-troubleshooting"
    },
    {
      id: "dx",
      group: "conn",
      imp: "less",
      title: "Direct Connect",
      what: "AWS Direct Connect is a private fiber line from your data center to AWS, without the public internet. You divide it into **virtual interfaces**: private for VPCs, public for AWS public services, and transit for transit gateways.",
      why: "Large customers run production traffic over Direct Connect, so a line or BGP session that is down is urgent. The case turns on which layer failed: the physical line, BGP, or the routes.",
      more: ["Each virtual interface has its own **VLAN** number. A VLAN is a label that keeps several networks apart on one cable."],
      breaks: [
        "The line itself is down: a cable or a port.",
        "The line is up, but **BGP**, the protocol that shares routes, is down.",
        "The office announces more ranges than the virtual interface allows. Then BGP goes down. For a private or transit one, the default is 100 for IPv4 and 100 for IPv6. You can raise each to 1,000.",
        "BGP is up, but a range is not announced, or the VPC does not learn the route.",
        "There is only one line and no backup."
      ],
      checks: [
        "Console: Direct Connect, Virtual interfaces, state and BGP status.",
        "`aws directconnect describe-virtual-interfaces`",
        "The routes in both directions: `aws directconnect list-virtual-interface-routes --virtual-interface-id dxvif-0abc`"
      ],
      next: [
        { q: "Which virtual interface do you need to reach a transit gateway?", a: "A transit virtual interface. It connects to a Direct Connect gateway, and that gateway is associated with the transit gateway. [[dx-workingwithvirtualinterfaces]]" },
        { q: "BGP is up, but traffic doesn't reach the VPC. What do you check?", a: "First, that the office announces its range over BGP. Then that the VPC route table sends that range to the virtual private gateway, or has route propagation on, and that security groups and network ACLs allow the office range. [[dx-ts-routing]]" },
        { q: "How do you tell a line problem from a BGP problem?", a: "Look at the virtual interface's state and its BGP status. If the line is down, it's the cable or the port; if the line is up and BGP is down, compare the BGP settings and the number of ranges the office announces." }
      ],
      q: "A customer has Direct Connect. Do they still need a VPN?",
      a: "Often yes, for two reasons. The first is encryption. Direct Connect is private, but it is not encrypted by default. If the customer's rules demand encryption, they can run a VPN over the line, or use MACsec, which encrypts the line itself where it is supported. The second is backup. One line can fail. A Site-to-Site VPN over the internet is a cheap second way. It is slower, but the business can go on. AWS prefers the Direct Connect route when both announce the same range, so the switch can be automatic. I would ask what happens to the customer when the line is down for four hours. The answer tells us if they need a backup, and which kind. I have never worked with Direct Connect. I see it as the same routing questions as with a VPN, on a private cable. I would check the details in the documentation before I advise a customer.",
      basis: "know",
      short: "Often yes, for two reasons. Encryption: Direct Connect is private, but not encrypted by default, so a customer who must encrypt can run a VPN over it, or use MACsec where it's supported. Backup: one line can fail, and a Site-to-Site VPN over the internet is a cheap second path. AWS prefers the Direct Connect route when both announce the same range, so the switch can be automatic.",
      points: [
        "Direct Connect is private, but not encrypted by default.",
        "Encrypt with a VPN over the line, or with MACsec.",
        "A VPN over the internet is a cheap backup.",
        "AWS prefers the Direct Connect route for the same range.",
        "Ask what four hours without the line would cost."
      ],
      s: "dx-welcome dx-workingwithvirtualinterfaces dx-limits dx-prefix-controls dx-encryption-in-transit dx-ts-routing vpn-vpn-route-priority"
    },
    {
      id: "cvpn",
      group: "conn",
      imp: "less",
      title: "Client VPN",
      what: "AWS Client VPN lets single users connect from their laptops to a VPC and to the networks behind it. You link it to one or more subnets, and then you add routes and **authorization rules**, which say who may go where.",
      why: "Remote access problems are common in support work, and Client VPN cases follow the same order as any path: name, route, permission, firewall. Authorization rules are the step people forget, because everything is denied by default.",
      more: [
        "Instead of subnets, you can link it to a transit gateway. It also changes what the server sees. With subnets, an IPv4 request comes from an address of the Client VPN. With a transit gateway, it comes from the user's own VPN address."
      ],
      breaks: [
        "No authorization rule for the network. By default everything is denied.",
        "The route is missing for one of the linked subnets, so it works only sometimes.",
        "The app's security group does not allow the Client VPN's security group.",
        "No DNS server is set, so private names fail.",
        "The server certificate or the list of revoked certificates has expired. Then nobody can connect."
      ],
      checks: [
        "`aws ec2 describe-client-vpn-authorization-rules --client-vpn-endpoint-id cvpn-endpoint-0abc`",
        "`aws ec2 describe-client-vpn-routes --client-vpn-endpoint-id cvpn-endpoint-0abc`"
      ],
      next: [
        { q: "What changes with split tunnel?", a: "With split tunnel, only traffic for the routes of the Client VPN endpoint goes through the VPN, and the rest uses the user's own internet. By default, all traffic goes through the VPN. [[cvpn-split-tunnel-vpn]]" },
        { q: "Users connect, but have no internet. What's missing?", a: "Usually an authorization rule for `0.0.0.0/0`, or a route for it on the Client VPN endpoint. The linked subnet also needs a default route to an internet gateway or a NAT gateway, and network ACLs that allow the traffic. [[cvpn-no-internet-access cvpn-cvpn-working-routes]]" },
        { q: "Big downloads fail, but small pages work. What do you try?", a: "Send a ping with more than 1,400 bytes that may not be split. If it fails, AWS suggests adding `mssfix 1328` to the client's `.ovpn` file, which makes the TCP packets smaller. [[cvpn-no-internet-access]]" }
      ],
      q: "A VPN user connects without a problem but cannot open an internal site. What do you check?",
      a: "Connected only means that the tunnel to the VPN works. The way behind it is separate. I test in the order of the path. First the name: does it resolve to a private address? If not, the user asks the wrong DNS server. Then the port: does the laptop reach the site on port 443? If it times out, I check three things on the VPN side. Is there a route to that network? May this user go there? And does the site's security group accept traffic from the VPN? Then I compare. Does it work for a colleague? Does it work in the office? If only this user fails, it is their group or their laptop. This is close to what I did at Volvo Cars. I supported more than 1,000 platform users with VPN, sign-in and network problems. I have not run AWS Client VPN itself.",
      basis: "know",
      short: "Connected only means the tunnel works. The path behind it is separate, so I test in path order. Name: does it resolve to a private address? If not, the user asks the wrong DNS server. Port: does 443 answer? If it times out, I check the Client VPN route, the authorization rule for that network, and the site's security group. Then I compare with a colleague.",
      points: [
        "Connected means the tunnel works, not the path behind it.",
        "Check DNS first: does the name resolve to a private address?",
        "Then a route and an authorization rule for that network.",
        "The app's security group must allow the Client VPN.",
        "Compare with a colleague to find problems of one user."
      ],
      s: "cvpn-cvpn-working-rules cvpn-cvpn-working-routes cvpn-no-internet-access cvpn-intermittent-access cvpn-client-cannot-connect cvpn-what-is cvpn-cvpn-tgw"
    },
    {
      id: "ike",
      group: "conn",
      imp: "less",
      title: "How a VPN tunnel comes up (IKE and IPsec)",
      what: "IPsec is the standard that encrypts packets between two networks, and IKE is the talk before it, in which both devices agree on keys and settings. It has two phases: phase 1 builds a safe channel between the devices, and phase 2 agrees on what to encrypt and how.",
      why: "\"The tunnel won't come up\" is a typical VPN case, and the tunnel log shows the state of each phase. Knowing the phases turns a vague complaint into a short list of settings to compare.",
      table: {
        head: ["Step", "What happens"],
        rows: [
          ["1", "The customer's device starts the talk on UDP port 500. By default AWS waits for it."],
          ["2", "**Phase 1.** Both sides compare their settings and prove who they are, usually with a **pre-shared key** (a shared password)."],
          ["3", "If a router with NAT stands in between, they move to UDP port 4500."],
          ["4", "**Phase 2.** They agree on the encryption and on the address ranges, called **traffic selectors**."],
          ["5", "The encrypted packets flow. Their protocol is called **ESP** (IP protocol 50)."],
          ["6", "Then routes are needed, by hand or with BGP."]
        ]
      },
      breaks: [
        "Nothing happens at all: the customer's device does not start the talk, a firewall blocks UDP 500, or the address of the other side is wrong.",
        "Phase 1 fails: the key or the settings differ.",
        "Phase 1 works and phase 2 fails: other encryption settings or other address ranges. The log says \"No proposal chosen\" or \"TS_UNACCEPTABLE\".",
        "Both phases work, but a firewall blocks the encrypted packets. Then the tunnel is up and carries nothing.",
        "The tunnel goes down when it is quiet. A regular ping keeps it up.",
        "AWS allows one pair of address ranges (traffic selectors) for each tunnel. If the tunnel is up and a second office network does not work, check that the one pair covers both networks. This is the usual trap with a **policy-based VPN**: the customer's device makes a pair for each of its rules. AWS is **route-based**: one pair, and the routes decide what enters the tunnel. [[vpn-cg-requirements]]"
      ],
      checks: [
        "Turn on the tunnel log. It goes to CloudWatch Logs and shows the state of phase 1 and phase 2.",
        "Look at the log of the customer's device as well. One side often says more than the other."
      ],
      next: [
        { q: "Can AWS start the tunnel instead of waiting for the customer?", a: "Yes, set the tunnel's startup action to Start; the default, Add, waits for the customer's device. Start works only if the customer gateway has an IP address. [[vpn-tunnel-configure]]" },
        { q: "What happens when the other side stops answering?", a: "Dead peer detection notices it. By default, AWS considers the peer dead 40 seconds after the first missed keep-alive, then clears the tunnel and its routes; the action can be changed to Restart or None. [[vpn-tunnel-configure]]" },
        { q: "Why does the talk move from UDP 500 to UDP 4500?", a: "Because a router with NAT stands between the two devices. From then on the encrypted packets also travel on UDP 4500, so the firewall must allow it." }
      ],
      q: "Explain how an IPsec tunnel comes up, and how you use that to find a fault.",
      a: "It is like two people who meet. First they check who the other one is and agree on a secret. That is phase 1. Then they agree on what they will talk about and how to encrypt it. That is phase 2. After that, the real traffic flows. For troubleshooting, I ask how far it got. If there is no contact at all, I check that the customer's device starts the talk, because AWS waits by default. Then I check the firewall for UDP 500 and 4500, and the address of the other side. If phase 1 fails, I compare the key and the settings. If phase 1 is up and phase 2 fails, I compare the encryption settings and the address ranges on both sides. If both are up and no traffic flows, I check that the firewall lets the encrypted packets through. That is IP protocol 50, or UDP 4500 with NAT. Then I go on to the routes. So the phase tells me which settings to compare. I have not built an IPsec tunnel myself. I supported more than 1,000 platform users at Volvo Cars with VPN, sign-in and network problems. That was the user's side of the VPN. This is the network side.",
      basis: "know",
      short: "Phase 1: the two devices prove who they are, usually with a shared key, and build a safe channel. Phase 2: they agree on encryption and address ranges. Then encrypted packets flow. To find a fault I ask how far it got. No contact: UDP 500 and 4500, and who starts. Phase 1 fails: key or settings. Phase 2 fails: encryption or ranges. Both up, no traffic: protocol 50, then routes.",
      points: [
        "Phase 1 builds a safe channel; phase 2 agrees what to encrypt.",
        "The customer's device starts the talk; AWS waits by default.",
        "Firewalls must allow UDP 500, UDP 4500 and IP protocol 50.",
        "The phase that fails tells you which settings to compare.",
        "Up but no traffic: check the encrypted packets, then routes."
      ],
      s: "rfc-7296 vpn-firewallrules vpn-cg-requirements vpn-tunnel-configure vpn-initiate-vpn-tunnels vpn-monitoring-logs vpn-generic-troubleshooting"
    },
    {
      id: "bgp",
      group: "conn",
      imp: "less",
      title: "BGP",
      what: "BGP (Border Gateway Protocol) is how routers tell each other which address ranges they can reach. With a VPN or Direct Connect, it keeps the routes on both sides up to date without manual work.",
      why: "Direct Connect always uses BGP, and a VPN can use it too, so its state matters in cases between offices and AWS. BGP is named in 2 of the 24 AWS support postings counted for this guide.",
      more: [
        "**Static or dynamic?** A static route is written by hand and stays until somebody changes it. A dynamic route is learned from another router. Between networks, BGP does this. Inside one company, many routers use a protocol called OSPF."
      ],
      breaks: [
        "The session does not start. TCP port 179 is blocked, or the number or address of the neighbour is wrong. Each network has a number, the **ASN**.",
        "The session is up (\"Established\"), but your range is not announced.",
        "The customer announces more than 100 ranges to a virtual private gateway. The session then goes down.",
        "Another route is more specific and takes the traffic."
      ],
      checks: [
        "Console: tunnel details show the number of routes that AWS learned.",
        "`aws ec2 describe-vpn-connections --query \"VpnConnections[].VgwTelemetry[].[OutsideIpAddress,Status,AcceptedRouteCount]\"`"
      ],
      next: [
        { q: "Both tunnels announce the same range. Which one does AWS use?", a: "On a virtual private gateway, AWS picks one tunnel as its main way out; a transit gateway can use several with ECMP (equal cost multipath). With BGP, the shorter AS path wins (the list of networks a route passed through), then the lower MED (a number that ranks entry points). AWS recommends a device that accepts replies on either tunnel instead of forcing one. [[vpn-vpn-route-priority]]" },
        { q: "Can a more specific route take traffic away from a BGP route?", a: "Yes, routers use the most specific matching route, called longest prefix match, so a /24 beats a /16 for its addresses. One exception: in a VPC, the local route wins over a route propagated from the VPN, even a more specific one. [[vpn-vpn-route-priority]]" },
        { q: "The session drops right after the office adds networks. Why?", a: "The office probably announces more than 100 ranges to the virtual private gateway, and the session drops above that. The fix is to announce fewer, bigger ranges. [[vpn-vpn-limits]]" },
        { q: "Several paths lead to the same network. How does BGP choose?", a: "It compares them step by step and stops when one is left. The higher local preference wins, a number that your own network sets. Then the shorter AS path, then the origin (how the route got into BGP), then the lower MED, but only between paths from the same neighbor network. Then a path learned from outside beats one learned inside. To steer outgoing traffic, raise the local preference. To steer incoming traffic, make one path look longer: add your own number to it several times (prepending). [[rfc-4271]]" },
        { q: "What is the difference between eBGP and iBGP?", a: "eBGP runs between two networks with different numbers (ASN), for example a company and its internet provider. iBGP runs between the routers of one network. A router does not pass on to an iBGP neighbor what it learned from another one. So all of them need a session with each other, a full mesh, or a route reflector, a router that may pass these routes on. [[rfc-4271 rfc-4456]]" }
      ],
      q: "What does BGP do for a VPN, and when would you use fixed routes instead?",
      a: "BGP shares routes automatically. If the office adds a new network, its router announces it, and AWS learns it. If one tunnel fails, BGP notices and moves the traffic to the other tunnel. So I recommend it when the device supports it. Fixed routes, also called static routes, are written by hand. They are fine for a small office with one or two networks and a simple device. The price is that somebody must remember to change them. For a fault I ask two questions. Is the session established? And which ranges are announced? An established session with no ranges is like an open phone line where nobody speaks. One limit to know: a virtual private gateway takes at most 100 ranges from the customer. Above that, the session drops. The fix is to announce fewer, bigger ranges. I have not configured BGP myself. I can explain what it does and read its state.",
      basis: "know",
      short: "BGP shares routes automatically. When the office adds a network, its router announces it and AWS learns it. When one tunnel fails, BGP moves the traffic to the other. So I recommend it when the device supports it. Static routes are fine for a small office with one or two networks, but someone must change them by hand. For a fault: is the session established, and which ranges are announced?",
      points: [
        "BGP learns and removes routes automatically.",
        "It moves traffic to the other tunnel when one fails.",
        "Static routes suit small, simple offices.",
        "Check two things: session state and announced ranges.",
        "A virtual private gateway takes at most 100 ranges."
      ],
      s: "rfc-4271 rfc-1812 vpn-vpn-limits vpn-monitoring-logs vpn-generic-troubleshooting vpn-vpn-route-priority cli-reference-ec2-describe-vpn-connections"
    },
    {
      id: "up",
      group: "conn",
      imp: "more",
      title: "The tunnel is up, but no traffic flows",
      terms: ["ipsec-vpn", "route-table", "bgp", "vpn-traffic-selector", "asymmetric-routing", "vpc-flow-logs"],
      what: "With fixed routes, \"up\" only means that the two devices agreed on keys, and with BGP it also means that BGP works. Traffic still needs a route on each side, open firewalls and matching address ranges.",
      why: "After a tunnel that won't come up, this is the other typical VPN complaint. Splitting the problem by direction with two metrics shows the customer, in minutes, which side has the fault.",
      table: {
        head: ["Step", "What happens"],
        rows: [
          [
            "1. Route in AWS",
            "Does the subnet's route table send the office range to the VPN gateway, or is route propagation on? And does the VPN connection itself know the office range, as a static route or through BGP?"
          ],
          ["2. Route in the office", "Does the router send the VPC range into the tunnel?"],
          ["3. Firewalls in AWS", "Do the security group and the network ACL allow the office range?"],
          [
            "4. Firewall in the office",
            "Does it allow the VPC range, both ways? Does it let the encrypted packets through (IP protocol 50, or UDP 4500 with NAT)?"
          ],
          ["5. Ranges in the tunnel", "Does the customer's device send this range into the tunnel?"],
          ["6. Two tunnels", "AWS may answer through the other tunnel. The customer's device must accept that. It is called asymmetric routing."],
          ["7. Packet size", "If only big transfers fail, look at the MTU."]
        ]
      },
      more: ["Check in this order:"],
      breaks: [
        "Only `TunnelDataIn` rises: the office's packets reach AWS, and no answer comes back. Look at AWS.",
        "Both rise: AWS does answer. Look at the firewall and the device in the office.",
        "Nothing rises: your traffic does not enter the tunnel. Look at the routes on the office side first."
      ],
      checks: [
        "CloudWatch: `TunnelDataIn` and `TunnelDataOut`. Send test traffic and watch both tunnels. Small values are normal, because BGP and status checks count too.",
        "Flow logs on the target: do packets from the office arrive with ACCEPT? Is there a line for the reply? REJECT on the reply means that the network ACL blocks the way back.",
        "A steady test from the office makes the numbers readable: `ping -i 1 10.0.1.25`. `TunnelDataIn` should then rise by a steady amount."
      ],
      next: [
        { q: "AWS answers through the other tunnel, and the office drops it. Why?", a: "That's asymmetric routing: AWS picks one tunnel as its main way out, which can differ from the tunnel the office used. AWS recommends a device that accepts this; if it can't, the office can prefer one tunnel with BGP settings such as AS path prepending, but traffic may drop when the path changes. [[vpn-vpn-route-priority]]" },
        { q: "Only big transfers fail. What's the likely cause?", a: "The packet size: the tunnel carries packets of at most 1,446 bytes, and less with some encryption settings. Lower the MTU and the MSS (the TCP data size per packet) on the device, or let it split packets before it encrypts them. [[vpn-cgw-best-practice]]" },
        { q: "The flow log shows ACCEPT for the incoming packets and REJECT for the reply. What does that mean?", a: "The network ACL blocks the way back. Check its outbound rules for the office range and the reply ports." },
        { q: "One office subnet works over the VPN, and another one does not. Why?", a: "AWS sends traffic into the VPN only for ranges that the gateway knows, from the static routes of the VPN connection or from BGP. If the range of the second subnet is missing there, replies to it go nowhere. With static routes, add the range to the VPN connection. With BGP, the office device must announce it. `AcceptedRouteCount` in `aws ec2 describe-vpn-connections` shows how many routes each tunnel accepted. If the routes are right, look at the tunnel itself: AWS allows one pair of address ranges for each tunnel, and that pair must cover both subnets. [[aws-vpn-static-dynamic]]" },
        { q: "The VPN works, then breaks for some minutes without any change. What could it be?", a: "AWS uses one of the two tunnels as its main way out, and this can change, for example during maintenance on a tunnel endpoint. If the office firewall accepts replies only on the tunnel that it used to send, connections break at that moment. `TunnelDataOut` for each tunnel address shows whether the bytes moved from one tunnel to the other. So the customer should set up both tunnels and accept replies on either one. [[vpn-monitoring-cloudwatch-vpn]]" }
      ],
      q: "The VPN shows \"up\", but nobody can reach the server. Where do you start?",
      a: "I start with the direction. AWS counts the bytes that come in and go out for each tunnel. I send test traffic and watch both tunnels, because AWS may answer through the other one. If only the incoming bytes rise, the office reaches AWS, and the answer is missing. Then I check the VPC's route back to the office, the security group and the network ACL. If both rise, AWS does answer, and I look at the firewall and the device in the office. If nothing comes in, the problem is on the office side: the route or the firewall there. Then I look at the flow log of the server. ACCEPT on the incoming packets means that the security group and the network ACL let them in. If there is no reply at all, I check the server itself. I also ask one simple question: did it ever work? If yes, what changed? At Volvo Cars I supported more than 1,000 platform users with VPN, sign-in and network problems. That was the user's side. One thought helps on both sides: connected is the start of the path, not the end.",
      basis: "work",
      short: "I start with the direction. I send test traffic and watch `TunnelDataIn` and `TunnelDataOut` on both tunnels. Only incoming bytes rise: the office reaches AWS and the answer is missing, so I check the VPC route back, the security group and the network ACL. Both rise: AWS answers, so I check the office firewall and device. Nothing: the office route. Then the server's flow log.",
      points: [
        "\"Up\" means the keys are agreed, not that traffic flows.",
        "Watch bytes in and out on both tunnels.",
        "Only bytes in: look at the AWS side.",
        "Both rising: look at the office side.",
        "Flow logs show if packets arrive and replies leave."
      ],
      s: "vpn-generic-troubleshooting-nobgp vpn-monitoring-cloudwatch-vpn vpn-vpn-route-priority vpn-firewallrules vpn-tunnel-configure vpc-flow-logs-records-examples vpn-vpn-limits"
    },
    {
      id: "overlap",
      group: "conn",
      imp: "less",
      title: "Overlapping address ranges",
      what: "Two networks overlap when they use the same addresses, for example 10.0.0.0/16 on both sides. A router then cannot tell which network you mean, so the traffic goes to the wrong place or nowhere.",
      why: "Mergers and popular default ranges such as 10.0.0.0/16 make overlaps common. Customers want the cheapest fix that works now, so knowing the options from small to big matters.",
      table: {
        head: ["Step", "What happens"],
        rows: [
          ["1. One service only", "AWS PrivateLink. The other side gets a private address in its own network, so the overlap does not matter."],
          ["2. More servers, one direction", "A private NAT gateway with a second, free range, and a load balancer on the other side."],
          ["3. Many servers, both directions", "The newer 1:1 NAT of the transit gateway. It gives each network a second range."],
          ["4. For good", "Give one side new addresses."]
        ]
      },
      more: ["Ways out, from small to big:"],
      breaks: [
        "Peering cannot be created at all.",
        "With a VPN, the VPC's own local route wins. Traffic for those addresses never leaves the VPC.",
        "Two networks with the same range cannot talk through a transit gateway either, unless you set up its 1:1 NAT."
      ],
      checks: [
        "`aws ec2 describe-vpcs --query \"Vpcs[].[VpcId,CidrBlockAssociationSet[].CidrBlock]\"`. It shows all ranges of each VPC. Compare it with the list from the office."
      ],
      next: [
        { q: "Why does PrivateLink work when the ranges overlap?", a: "Because the consumer only talks to an address in its own range, the endpoint's network interface. The two VPCs are never routed to each other. [[wp-building-scalable-secure-multi-vpc-network-infrastructure-aws-privatelink]]" },
        { q: "The office range overlaps the VPC range. What happens to traffic for those addresses?", a: "It stays in the VPC: the VPC's local route wins over a route propagated from the VPN, even a more specific one. So office machines in that range can't be reached. [[vpn-vpn-route-priority]]" },
        { q: "Can a transit gateway route between two VPCs with the same range?", a: "Not on its own: the routes of a newly attached VPC that overlaps aren't propagated. Its 1:1 NAT gives each network a second range so they can talk. [[tgw-tgw-vpc-attachments tgw-tgw-nat]]" }
      ],
      q: "Two companies merge. Both VPCs use 10.0.0.0/16. One app must call one service on the other side. What do you suggest?",
      a: "Peering is not possible, because the ranges are the same. And new addresses for a whole network take months. But the customer needs only one service, so I suggest PrivateLink. The owner of the service puts a Network Load Balancer in front of it and offers it as an endpoint service. The other side creates an interface endpoint. That gives them a private address from their own range. The app calls that address. The two networks never see each other, so the overlap does not matter. It works in one direction, from the app to the service. If many servers must talk in both directions, I would look at the transit gateway's own 1:1 NAT. A private NAT gateway translates addresses too, but only one side can start a connection. For the future I suggest one plan for all address ranges. I have not done a merger like this. I would draw both options for the customer, with the price and the effort of each.",
      basis: "know",
      short: "Peering won't work with the same ranges, and new addresses for a whole network take months. For one service I'd use PrivateLink: the owner puts a Network Load Balancer in front and offers an endpoint service, and the other side creates an interface endpoint with an address from its own range. The networks never see each other. For many servers in both directions, I'd look at the transit gateway's 1:1 NAT.",
      points: [
        "Overlapping ranges block peering and confuse routing.",
        "For one service, PrivateLink makes the overlap irrelevant.",
        "A private NAT gateway works in one direction only.",
        "Transit gateway 1:1 NAT handles both directions.",
        "For good: one address plan, or new addresses on one side."
      ],
      s: "peer-vpc-peering-basics vpn-vpn-route-priority wp-building-scalable-secure-multi-vpc-network-infrastructure-aws-privatelink wp-building-scalable-secure-multi-vpc-network-infrastructure-private-nat-gateway tgw-tgw-nat tgw-how-transit-gateways-work"
    },
    {
      id: "r53pol",
      group: "r53",
      imp: "less",
      title: "Route 53 routing policies",
      what: "Route 53 is the DNS service of AWS. A routing policy decides which answer it gives when one name has several records.",
      why: "Customers use DNS policies for rollouts, failover and apps in several Regions, and some \"DNS is wrong\" cases are really caching or a missing default record. Knowing what each policy decides by explains why two users got different answers.",
      table: {
        head: ["Policy", "It decides by", "Good for"],
        rows: [
          ["Simple", "Nothing. It gives all values.", "One server or load balancer"],
          ["Weighted", "Shares that you set", "Sending a few users to a new version"],
          ["Latency", "The fastest Region for the user", "One app in several Regions"],
          ["Failover", "Health: first the main one, then the backup", "Disaster recovery"],
          ["Geolocation", "Where the user is", "Language, legal rules"],
          ["Geoproximity", "Distance, with a bias that you set", "Moving load between places"],
          ["IP-based", "The user's address range", "Known networks"],
          ["Multivalue", "Up to 8 healthy answers", "A simple spread over servers"],
          ["AZ affinity", "The zone that the question comes from", "Keeping traffic in one zone"]
        ]
      },
      breaks: [
        "Geolocation without a default record: some users get no answer.",
        "Simple with two addresses, one of them dead: some users fail, because there is no health check.",
        "A long TTL: users stay on the old answer after a switch."
      ],
      checks: ["`aws route53 test-dns-answer --hosted-zone-id Z123 --record-name www.example.com --record-type A`"],
      next: [
        { q: "Latency or geolocation: what's the difference?", a: "Latency sends users to the Region that answers them fastest. Geolocation sends them by where they are, which suits language or legal rules, and it needs a default record for places you didn't list. [[r53-routing-policy r53-routing-policy-geo]]" },
        { q: "How does failover routing know the main site is down?", a: "A health check is attached to the main record. When the check fails, Route 53 answers with the backup record; the topic Route 53 health checks and failover covers how the check decides." },
        { q: "A simple record has two addresses, and one server died. Why do only some users fail?", a: "Simple routing gives all the values and checks no health, so some clients pick the dead address. Multivalue answer routing with health checks returns only healthy addresses, up to 8. [[r53-routing-policy-multivalue]]" }
      ],
      q: "You want to send 10 percent of the users to a new version. How do you do it with DNS, and what is the catch?",
      a: "I use the weighted policy. I make two records with the same name, one for the old version with weight 90 and one for the new version with weight 10. Route 53 then gives the new address in about one of ten answers. The catch is caching. One answer can serve a whole company for the length of the TTL. So 10 percent of the answers is not exactly 10 percent of the users. And if the new version is bad, I set its weight to 0, but some users stay there until the TTL has run out. So I use a short TTL, such as 60 seconds. If I need exact control, I do it at the load balancer, with weights on two target groups. There it works for each request and at once. At Proptimal I use Cloudflare for DNS and Render for the app. I have not done a weighted rollout there, but the caching rule is the same everywhere.",
      basis: "know",
      short: "I'd use weighted routing: two records with the same name, weight 90 for the old version and 10 for the new one. The catch is caching. One answer can serve a whole office for the TTL, so 10 percent of the answers isn't 10 percent of the users, and going back to weight 0 isn't instant. So I keep the TTL short, or split traffic at the load balancer.",
      points: [
        "Weighted records: 90 for the old version, 10 for the new.",
        "Resolvers cache an answer for its TTL.",
        "A share of answers is not a share of users.",
        "Keep the TTL short, such as 60 seconds.",
        "For exact control, weight target groups at the load balancer."
      ],
      s: "r53-routing-policy r53-routing-policy-weighted r53-routing-policy-geo r53-routing-policy-multivalue r53-routing-policy-simple r53-best-practices-dns"
    },
    {
      id: "r53hc",
      group: "r53",
      imp: "less",
      title: "Route 53 health checks and failover",
      what: "A Route 53 health check tests an address from several places in the world, every 10 or 30 seconds. If a record uses the check and it fails, Route 53 stops giving out that address and can answer with a backup.",
      why: "Failover works only if the health check tells the truth, so \"red, but the site works\" and \"green, but users fail\" are typical cases. Both come from the check seeing something different from the users.",
      more: [
        "That is the kind for **public** addresses. Since November 2026 there is a second kind for **private** ones. It runs from inside your VPC, so the server stays closed to the internet. It can also test a server in the office, over a VPN or Direct Connect."
      ],
      breaks: [
        "The address is private, but the check is the public kind. Its checkers cannot reach the server.",
        "A firewall blocks the health checkers. The check is red, although the site works.",
        "The check is green, although users see a certificate warning. HTTPS checks do not validate the certificate.",
        "Everything is unhealthy. Route 53 then treats all as healthy, because it must give some answer.",
        "An alias record has \"Evaluate target health\" turned off."
      ],
      checks: ["`aws route53 get-health-check-status --health-check-id <id>` shows what each checker saw."],
      next: [
        { q: "How many checkers must agree?", a: "Route 53 calls the endpoint healthy if more than 18 percent of its checkers report it healthy. That keeps one cut-off location from marking a working site as down. [[r53-dns-failover-determining-health-of-endpoints]]" },
        { q: "What does \"Evaluate target health\" do on an alias record?", a: "With it set to Yes, Route 53 uses the health of the AWS target, such as a load balancer, and routes only to healthy targets, without a separate health check. With it off, Route 53 doesn't look at that target's health. [[r53-dns-failover-simple-configs]]" },
        { q: "How do you check a server that has no public address?", a: "Use the private kind of health check, which runs from inside your VPC. Or base the health check on a CloudWatch alarm: it is healthy while the alarm's data says OK. [[r53-health-checks-private-endpoints r53-dns-failover-determining-health-of-endpoints]]" }
      ],
      q: "The health check is red, but the site opens in your browser. Why?",
      a: "The health check and my browser are two different clients. So I compare them. First, the source address. The checkers come from public AWS addresses. If the security group allows only the office, my browser works and the checkers are blocked. AWS has a ready list of their addresses, a prefix list, that I can allow. Second, the request. The check may ask for another path or another port. It accepts only a code from 200 to 399, and it wants the answer within two seconds after it connects. A slow page looks fine to me and red to the checker. Third, the name. If the server needs the right host name, the check must send it. The status command shows the reason that each checker reports, so I read that first. I have not used Route 53 health checks. The comparison is the one I would use for any \"works here, fails there\" case.",
      basis: "know",
      short: "The health check and my browser are two different clients, so I compare them. Source: the checkers come from public AWS addresses, and the security group may allow only the office. Request: the check may use another path or port, needs a code from 200 to 399, and wants it within two seconds after connecting. Name: the server may need the right host name. The status command shows each checker's reason.",
      points: [
        "The checkers are other clients than my browser.",
        "Allow the health checkers' addresses through the firewall.",
        "Compare path, port, code and response time.",
        "Send the host name if the server needs it.",
        "Read each checker's reason with the status command."
      ],
      s: "r53-dns-failover-determining-health-of-endpoints r53-health-checks-private-endpoints r53-health-checks-creating-values r53-dns-failover-router-firewall-rules r53-dns-failover-problems r53-dns-failover-simple-configs"
    },
    {
      id: "phz",
      group: "r53",
      imp: "less",
      title: "Private hosted zones",
      what: "A private hosted zone holds DNS records that only the VPCs you link to it can see. It lets you use names such as db.internal.example.com for private addresses.",
      why: "The same name inside and outside is a common setup, and it causes the confusing case where a name works on laptops but not on servers. A zone that isn't linked to the VPC, or a VPC with its DNS settings off, is another common cause.",
      breaks: [
        "The zone is not linked to this VPC.",
        "DNS support or DNS hostnames is off in the VPC.",
        "The private zone has the same name as the public one and hides every record that is missing in it.",
        "The office cannot use it over a VPN without an inbound Resolver endpoint.",
        "A private zone with a parent name hides the record too: a private zone called example.com covers every name under it inside the VPC. [[r53-hosted-zone-private-considerations]]",
        "A VPN user asks a public DNS server and gets the public address, or none. [[r53-resolver-overview-dsn-queries-to-vpc]]"
      ],
      checks: ["`aws route53 list-hosted-zones-by-vpc --vpc-id vpc-0abc --vpc-region us-east-1`", "`dig db.internal.example.com` on an instance in the VPC.", "Ask both sides: `dig app.example.com` inside, and `dig app.example.com @8.8.8.8` for the public answer."],
      deep: [
        "**Public DNS fallback, and where it does not help.** With it on, a name missing from the private zone gets the public answer instead of NXDOMAIN. It is off by default and only for zones on the ADVANCED tier. It never applies to the zone apex (example.com itself) or to names that match a wildcard record, and a Resolver forwarding rule for the same name still wins. With the default SOA record, an NXDOMAIN that a resolver saved just before you turned it on can stay for up to 15 minutes. [[r53-hosted-zone-private-public-dns-fallback]]",
        "If several private zones match, the VPC Resolver takes the one with the most specific name. [[r53-hosted-zone-private-considerations r53-hosted-zone-private-public-dns-fallback]]"
      ],
      next: [
        { q: "What must be true for a VPC to use a private zone?", a: "The zone must be associated with the VPC, and the VPC must have both `enableDnsHostnames` and `enableDnsSupport` set to true. If the instances use their own DNS server, it must forward to the Amazon DNS server at the VPC range plus two. [[r53-hosted-zone-private-considerations]]" },
        { q: "Can the office use the private zone over the VPN?", a: "Not directly, because a private zone doesn't reach past the VPC. The office DNS must forward those names to an inbound Resolver endpoint, as the topic Route 53 VPC Resolver endpoints explains. [[vpc-amazondns-concepts]]" },
        { q: "A Resolver rule and a private zone have the same name. Which one wins?", a: "The Resolver rule. The questions go to the office DNS servers, and the records in the private zone are not used. [[r53-hosted-zone-private-considerations]]" },
        { q: "Why would you give one name two answers, and what can go wrong?", a: "For a short, private way. Users outside get the public address of the load balancer. Servers inside use the same name and get a private address, so the traffic stays in the VPC, and nobody needs two names. This is called split-horizon or split-view DNS. What goes wrong is nearly always a difference between the two lists: a name was added outside and forgotten inside. So I ask where the user is and which DNS server answered. [[r53-welcome-dns-service]]" },
        { q: "How do you build split-horizon DNS in Route 53?", a: "Make a public and a private hosted zone with the same name, and link the private one to your VPCs. Records in the public zone answer the internet, and records in the private zone answer those VPCs. It still works if the public zone is with another DNS provider. [[r53-hosted-zone-private-considerations r53-hosted-zone-private-public-dns-fallback]]" }
      ],
      q: "A private zone and a public zone have the same name. What happens inside the VPC?",
      a: "Inside the VPC the private zone wins. Route 53 looks there first. If the name is in it, the VPC gets the private answer. If the name is not in it, the VPC gets NXDOMAIN, \"no such name\", even if the public zone has the record. By default there is no second try with public DNS. So the typical complaint is: \"www works everywhere, only not from our servers.\" The fix is to copy the missing record into the private zone. There is a newer setting that asks public DNS next. It is off by default, and it needs an advanced hosted zone, which costs extra. To avoid this, I would use a separate name for internal things, such as internal.example.com. I have not run private zones on AWS. The DNS for the Proptimal site is at Cloudflare. If two answers differed there, I would ask the same question: who answered?",
      basis: "know",
      short: "Inside the VPC the private zone wins. If the name is in it, the VPC gets the private answer. If not, the VPC gets NXDOMAIN, \"no such name\", even if the public zone has the record, because by default there's no second try with public DNS. So \"www works everywhere but on our servers\" means copying the record into the private zone, or using a separate internal name.",
      points: [
        "In the VPC, the private zone answers first.",
        "A missing name gives NXDOMAIN, with no public retry.",
        "Copy missing records into the private zone.",
        "Public DNS fallback exists, but it's off by default.",
        "A separate internal name avoids the clash."
      ],
      s: "r53-hosted-zone-private-considerations r53-hosted-zone-private-public-dns-fallback r53-hosted-zone-tiers vpc-amazondns-concepts"
    },
    {
      id: "res",
      group: "r53",
      imp: "less",
      title: "Route 53 VPC Resolver endpoints",
      what: "Resolver endpoints let DNS questions cross between your VPC and your own network. An **inbound** endpoint takes questions from the office into AWS, and an **outbound** endpoint with rules sends questions from the VPC to the office's DNS servers.",
      why: "DNS between an office and AWS is behind many \"it resolves here but not there\" cases. The usual faults are the wrong direction, a rule that isn't linked to the VPC, or port 53 closed.",
      breaks: [
        "The wrong direction was chosen.",
        "Port 53 is closed for UDP or TCP.",
        "The rule exists but is not linked to this VPC.",
        "A rule and a private zone have the same name. The rule wins."
      ],
      checks: [
        "`aws route53resolver list-resolver-endpoints`",
        "`aws route53resolver list-resolver-rules` and `aws route53resolver list-resolver-rule-associations`"
      ],
      next: [
        { q: "Why can't the office send its questions straight to the VPC's DNS address?", a: "Because the VPC's built-in resolver can't be used from outside the VPC. An inbound endpoint gives it addresses in your subnets that the office can reach. [[pl-privatelink-access-aws-services r53-resolver]]" },
        { q: "The rule exists, but the instance still can't resolve corp names. What do you check?", a: "That the rule is linked to this VPC, and that the endpoint's security group allows port 53 out over UDP and TCP. Then ask the office DNS servers directly, from inside the office, to see if they answer for that name. [[r53-resolver-overview-forward-vpc-to-network]]" },
        { q: "The forwarder is set, but the DNS queries from the office time out. What do you check?", a: "I ask the endpoint directly from the office DNS server, once over UDP and once over TCP: `dig @10.0.1.100 db.internal.example.com`, then the same with `+tcp`. An answer proves the path and the zone, so the forwarder setting is wrong. A timeout points to the path: the security group of the endpoint must allow port 53 in, UDP and TCP, the network ACL must allow both directions, and the VPC needs a route back to the office. [[r53-resolver]]" },
        { q: "At busy times, some lookups from the office fail. Which limit could it be?", a: "If the security group rules of an inbound endpoint make AWS track each connection, the endpoint handles as few as 1,500 queries per second for each IP address. Rules that need no tracking raise that limit, and so do more addresses. AWS requires at least two, in two zones if possible, and the office forwarder should list all of them: `aws route53resolver list-resolver-endpoint-ip-addresses --resolver-endpoint-id rslvr-in-0abc`. [[aws-resolver-forwarding-inbound-queries-values]]" }
      ],
      deep: [
        "**1. The built-in resolver.** Every VPC has one, at the VPC range plus two and at `169.254.169.253`. It answers for VPC names, linked private zones and public names. [[vpc-amazondns-concepts r53-resolver]]",
        "**2. Outbound.** An instance asks the built-in resolver. A forwarding rule matches the domain, so the question leaves through the outbound endpoint's network interfaces to the office DNS servers, over the VPN or Direct Connect. The answer comes back the same way. [[r53-resolver]]",
        "**3. Inbound.** The office DNS server has its own forwarding rule that sends AWS names to the inbound endpoint's addresses. The endpoint passes the question to the built-in resolver, which answers, for example from a private zone. [[r53-resolver]]",
        "**4. What each piece needs.** An endpoint's security group must allow port 53 over UDP and TCP, and a rule works only in the VPCs it is linked to. [[r53-resolver-overview-forward-vpc-to-network]]"
      ],
      q: "An EC2 instance must resolve server.corp.example.com. Only the office DNS server knows this name. What do you set up?",
      a: "The question goes from AWS to the office, so I need an outbound endpoint. It is a set of network interfaces in my VPC. DNS questions leave through them. Then I add a rule: for corp.example.com, ask these two DNS servers in the office. I link the rule to the VPC. The VPN or the Direct Connect line must be up, because the question travels over it. And the office firewall must accept port 53, with UDP and TCP, from the addresses of the endpoint. If the office also wants to resolve names from my private zone, I need the other direction as well, an inbound endpoint. I remember it like this: the direction is seen from AWS. In means into AWS. Out means out of AWS. I have not set this up myself. I supported VPN users at Volvo Cars, and the same question fits there: which DNS server does this machine ask?",
      basis: "know",
      short: "The question goes from AWS to the office, so I need an outbound endpoint: network interfaces in my VPC that DNS questions leave through. Then a forwarding rule: for corp.example.com, ask these office DNS servers. I link the rule to the VPC. The VPN or Direct Connect must be up, and the office firewall must allow port 53, UDP and TCP, from the endpoint's addresses.",
      points: [
        "AWS to the office is outbound; the office to AWS is inbound.",
        "Outbound needs an endpoint and a forwarding rule.",
        "Link the rule to the VPC.",
        "Allow port 53, UDP and TCP, on both sides.",
        "The questions travel over the VPN or Direct Connect."
      ],
      s: "r53-resolver r53-resolver-overview-forward-vpc-to-network r53-resolver-overview-dsn-queries-to-vpc r53-hosted-zone-private-considerations"
    },
    {
      id: "elb",
      group: "lb",
      imp: "more",
      title: "ALB, NLB and GWLB",
      terms: ["load-balancer", "alb", "network-load-balancer", "gateway-load-balancer", "cross-zone", "privatelink"],
      what: "Elastic Load Balancing has three main types. The Application Load Balancer (ALB) reads web requests at layer 7, the Network Load Balancer (NLB) forwards connections at layer 4, and the Gateway Load Balancer (GWLB) sends traffic through firewall machines at layer 3.",
      why: "Many web apps on AWS sit behind a load balancer, so the first question in a case is which type it is. The type decides which errors, logs and settings matter.",
      table: {
        head: ["", "ALB", "NLB", "GWLB"],
        rows: [
          ["For", "HTTP, HTTPS", "TCP, UDP, TLS", "All IP traffic"],
          ["Chooses by", "Host, path, header", "Connection", "Connection"],
          ["Addresses", "Change. Use the name.", "Fixed, one in each zone", "Used through an endpoint"],
          ["Across zones", "On by default", "Off by default", "Off by default"]
        ]
      },
      breaks: [
        "A zone is not turned on for the load balancer. The servers in that zone then get no traffic.",
        "The ALB's subnet has fewer than 8 free addresses, so it cannot grow.",
        "An NLB was made without a security group. You cannot add one later.",
        "Layer 7 makes its own errors: 502, 503 and 504. Layer 4 cannot, so you see a reset or a timeout. A 502 behind a Network Load Balancer comes from the app or from another proxy.",
        "Layer 7 opens a new connection to the server. The server sees the load balancer's address, and the real client is in the header `X-Forwarded-For`. [[alb-application-load-balancers man-nginxup]]",
        "Layer 4 keeps one long connection on one server, so the load can be uneven. [[man-nginxup]]",
        "A server connects to its own NLB, and some connections fail: the NLB sent them back to the same server while it keeps the client's address. This is called hairpinning.",
        "\"Too many redirects\" behind an ALB: the app sends every plain HTTP request to HTTPS, but it never reads `X-Forwarded-Proto`, the header that says which one the client used. So the user goes round in a loop. [[alb-x-forwarded-headers]]"
      ],
      checks: ["`aws elbv2 describe-load-balancers` and `aws elbv2 describe-listeners --load-balancer-arn <arn>`"],
      next: [
        { q: "A partner needs a fixed IP address, but the app needs ALB features. What do you do?", a: "Put a Network Load Balancer in front, with the ALB registered as its target. The NLB has one fixed address in each zone and can take an Elastic IP. Global Accelerator, with two fixed addresses, is another way. [[nlb-introduction global-accelerator-dg-introduction-how-it-works]]" },
        { q: "Why point a domain at the ALB with an alias record, and not at its IP address?", a: "Because the ALB's addresses change, and an alias record follows the change on its own. It also works at the zone apex, where a CNAME can't, and alias queries to AWS resources are free. [[r53-resource-record-sets-choosing-alias-non-alias]]" },
        { q: "One zone has two NLB targets and the other has eight. What happens?", a: "With cross-zone load balancing off, which is the NLB default, each zone's node shares its traffic only among its own targets, so each of the two gets far more. Turn cross-zone on, or balance the targets across zones. [[nlb-introduction]]" },
        { q: "How does a load balancer choose a server?", a: "The simple way is round robin: one after another, perhaps with weights so a bigger server gets more. Least connections sends the next request to the server with the fewest open connections, which helps when some requests take much longer than others. A hash on the client's address, or on another key, sends the same client to the same server each time. nginx offers all three. [[man-nginxup alb-application-load-balancers]]" },
        { q: "How does it know that a server is broken?", a: "Two ways. An active check: it calls a path on each server again and again, and takes out a server that fails, which is how AWS target groups work. A passive check: it notices failed requests. In nginx, by default, one failure takes a server out for 10 seconds. [[alb-target-group-health-checks man-nginxup]]" },
        { q: "What are sticky sessions, and what goes wrong with them?", a: "They keep one client on one server, so a session stored in that server's memory is found again. If that server dies, those users lose their session. The load can also become uneven: a whole office behind one address lands on one server, and nginx's `ip_hash` even uses only the first three parts of an IPv4 address. A shared store for sessions avoids both. [[man-nginxup]]" },
        { q: "How many TCP connections are there when a load balancer stands in front of web servers?", a: "With an ALB, two: one from the client to the ALB, and one from the ALB to the server. Requests from several clients can share one connection to a server. An NLB does not look at requests. It sends each TCP connection to one server and keeps it there until it ends. [[elb-how-elastic-load-balancing-works nlb-introduction]]" }
      ],
      deep: [
        "How an NLB picks a target: for TCP it calculates a hash from the protocol, the addresses, the ports and the sequence number, and the whole connection stays on that target. An ALB checks its listener rules in priority order, takes the target group of the rule that matches, and by default uses the targets of that group in turn (round robin). An ALB also works with a web firewall (AWS WAF). [[nlb-introduction alb-introduction]]",
        "The idle timeout of an NLB for TCP is 350 seconds by default and can be set from 60 to 6,000. For instance targets, the target sees the client's own address. So if the NLB has no security group, the target's security group must allow the clients. [[nlb-update-idle-timeout aws-target-group-register-targets]]"
      ],
      q: "ALB or NLB: how do you choose?",
      a: "I ask two questions. Is it web traffic? And does anyone need a fixed address? For a website or an API, I take the ALB. It reads the request, so it can send different paths to different services. It handles the certificate, and its errors and logs tell me a lot. For other protocols, I take the NLB. It just forwards connections. It also has one fixed address in each zone, which helps when a partner must allow our address in a firewall. AWS PrivateLink also uses it to offer a service to other VPCs. The Gateway Load Balancer is a special case. It sends traffic through firewall machines from another vendor. One trap: with an NLB, traffic stays in its own zone by default. If one zone has two targets and the other has eight, the two are much busier. On my EC2 instance I served a web app, so the ALB is the type that I would have put in front.",
      basis: "know",
      short: "A load balancer spreads the requests over several servers. I ask two questions: is it web traffic, and does anyone need a fixed address? For a website or an API I take the ALB. It reads the request, so it can send `/shop` to one group of servers and `/api` to another. It also handles the certificate, and its errors and logs say a lot. For other protocols, or a fixed address that a partner can allow, I take the NLB.",
      points: [
        "ALB: HTTP and HTTPS, routes by host, path or header.",
        "NLB: TCP, UDP and TLS, one fixed address per zone.",
        "GWLB: sends traffic through firewall machines.",
        "An NLB keeps traffic in its own zone by default.",
        "Use the ALB's DNS name, because its addresses change."
      ],
      s: "elb-how-elastic-load-balancing-works alb-introduction nlb-introduction gwlb-introduction alb-application-load-balancers nlb-load-balancer-security-groups"
    },
    {
      id: "tg",
      group: "lb",
      imp: "more",
      title: "Target groups and health checks",
      terms: ["target-group", "health-check", "health-check-reason-code", "loopback-address", "security-group", "published-port"],
      what: "A target group is the list of servers, containers or functions that a load balancer sends requests to. The load balancer tests each one with a **health check**, and it sends traffic only to the healthy ones.",
      why: "\"Targets are unhealthy\" is a typical load balancer case, often right after a deployment. The reason code splits it into a network problem or an app problem in one step.",
      breaks: [
        "`Target.Timeout`: no answer in time. Security group, port or a slow app.",
        "`Target.ResponseCodeMismatch`: an answer with another code than expected. Wrong path, a login page or an error.",
        "`Target.FailedHealthChecks`: the connection failed or the answer was broken.",
        "All targets are unhealthy: the ALB sends traffic to all of them anyway. This is called **fail open**."
      ],
      checks: [
        "`aws elbv2 describe-target-health --target-group-arn <arn> --query \"TargetHealthDescriptions[].[Target.Id,TargetHealth.State,TargetHealth.Reason]\" --output table`",
        "From inside the VPC: `curl -v http://10.0.2.15:8080/health`",
        "For checks in the past: the health check logs of the ALB. They are off by default, and they show the reason of each failure."
      ],
      next: [
        { q: "What happens to requests when you remove a target?", a: "The target goes to draining: the load balancer sends it no new requests and waits for the open ones, 300 seconds by default. If the app quits before they finish, those clients get 5xx errors. [[alb-edit-target-group-attributes alb-target-group-register-targets]]" },
        { q: "The health check passes, but users still get errors. How?", a: "The check tests one path only, `/` by default, so it can pass while other pages fail. A health page that tests what the app really needs catches more. [[alb-target-group-health-checks]]" },
        { q: "The port is open, but the app fails the health check. What could it be?", a: "The health check sends the target's private IP address as the Host header, plus the port if it isn't the default one. An app that answers only for its domain name returns an error, so it needs a default site that answers any name. [[alb-load-balancer-troubleshooting]]" }
      ],
      deep: [
        "**1. Register.** Targets join by instance ID, IP address or Lambda function. A new target is `initial` during its first health checks, and it must pass one before it gets traffic. [[alb-target-group-register-targets alb-target-group-health-checks]]",
        "**2. Check.** For instances and IP targets, every 30 seconds by default, each load balancer node sends a GET to the health path on the traffic port. No answer within 5 seconds counts as a failure. [[alb-target-group-health-checks]]",
        "**3. Decide.** By default, 2 failures in a row make a target unhealthy, and 5 successes in a row make it healthy again. Only codes on the success list count, 200 by default. [[alb-target-group-health-checks]]",
        "**4. Route.** Each node sends requests only to healthy targets in the enabled zones. If every target is unhealthy, it fails open and uses all of them. [[alb-target-group-health-checks]]",
        "The state `unused` means that a target gets no traffic at all. `Target.NotInUse`: the target group is in no listener rule, or the target's zone is not turned on for the load balancer. `Target.InvalidState`: the instance is stopped. [[alb-target-group-health-checks]]",
        "The health check names itself: its user agent is `ELB-HealthChecker/2.0`, so you can find its requests in the log of the app. [[alb-target-group-health-checks]]"
      ],
      q: "After a deployment, all targets are unhealthy. How do you find the cause?",
      a: "I read the reason code first. It tells me if the target was silent or if it answered with the wrong code. If it is a timeout, I check if the app is running and on which port. A new version may listen on another port, or only on 127.0.0.1, which nobody outside can reach. Then I check the security group: it must allow the health check port from the load balancer. If it is a code mismatch, the app answers. Perhaps the health path moved, or it now sends a login page. By default the ALB wants a 200. Because all targets fail at the same moment, right after a deployment, the new version is my first suspect. So I would roll back first and look at the details afterwards. I have run a web service in containers on EC2. There, the port of the machine is mapped to the port of the container. The two can be different, so I would check the mapping early.",
      basis: "work",
      short: "I read the reason code first. A timeout means the target was silent: is the app running, on which port, only on 127.0.0.1, and does the security group allow the health check port from the load balancer? A code mismatch means it answered wrongly: the path moved or returns a login page, and the ALB wants 200. Since all failed right after a deployment, I'd roll back first.",
      points: [
        "Read the reason code before anything else.",
        "Timeout: app, port, listen address, security group.",
        "Code mismatch: health path, login page, expected 200.",
        "All fail after a deployment: suspect the new version.",
        "Roll back first, find the details afterwards."
      ],
      s: "alb-target-group-health-checks alb-load-balancer-troubleshooting alb-target-group-register-targets alb-check-target-health alb-load-balancer-health-check-logs"
    },
    {
      id: "5xx",
      group: "lb",
      imp: "more",
      title: "502, 503 and 504 from an ALB",
      terms: ["http-502", "http-503", "http-504", "alb-idle-timeout", "target-group", "upstream"],
      what: "These three codes usually mean that the load balancer itself wrote the error page, because something behind it went wrong. The app can send them too, so first check who wrote it, and then read the number.",
      why: "5xx errors are typical web cases, and the load balancer is easy to blame because it delivers the error. The two metrics, one for the ALB's errors and one for the app's, settle that at once.",
      breaks: [
        "**502**: the target refused the connection, closed it too early, sent a broken answer, or the TLS handshake failed.",
        "**503**: the target group has no registered targets, or none in use. Targets that are registered but all unhealthy do not give a 503: the ALB fails open and sends requests to all of them anyway. [[alb-target-group-health-checks]]",
        "**504**: no connection within 10 seconds, or no answer within the idle timeout (60 seconds by default). Or a network ACL blocks the replies."
      ],
      checks: [
        "`HTTPCode_ELB_5XX_Count` is made by the ALB. `HTTPCode_Target_5XX_Count` is made by the app.",
        "Access log: it is off by default. You can send it to S3 or to CloudWatch Logs. If `target_processing_time` is -1, the target gave no answer.",
        "`TargetResponseTime` shows if the app gets slower.",
        "In the access log, compare `elb_status_code` with `target_status_code`. A dash there means that no target answered. If the app itself returns a 502, it counts as a target error. There is one metric for each code, such as `HTTPCode_ELB_502_Count`, and `TargetConnectionErrorCount` counts failed connections to targets. [[alb-load-balancer-access-logs]]"
      ],
      next: [
        { q: "Random 502s, mostly on connections that sat idle. What do you suspect?", a: "The app's keep-alive timeout is shorter than the ALB's idle timeout, so the app closes a connection that the ALB is about to reuse. AWS recommends an app timeout longer than the ALB's. [[alb-edit-load-balancer-attributes alb-load-balancer-troubleshooting]]" },
        { q: "How do you prove whether the ALB or the app wrote the error?", a: "Compare `HTTPCode_ELB_5XX_Count` with `HTTPCode_Target_5XX_Count`. In the access log, a `target_processing_time` of -1 means the target never answered. [[alb-load-balancer-cloudwatch-metrics alb-load-balancer-access-logs]]" },
        { q: "502s appear during every deployment. Why?", a: "Targets are removed while they still handle requests. If the deregistration delay runs out, or the app stops first, those requests fail; take the target out, let it drain, then stop the app. [[alb-load-balancer-troubleshooting alb-target-group-register-targets]]" },
        { q: "Right after a deployment, the site returns 503 from the load balancer. Walk me through it.", a: "A 503 means that the load balancer has nowhere to send the request: the target group has no registered targets, or none in use. First I confirm who wrote it: `HTTPCode_ELB_503_Count` has data. Then I run `describe-target-health` on the target group behind that listener rule. The usual story after a deployment: the new instances or tasks were never registered. The new Auto Scaling group or ECS service is not attached to this target group, or a blue/green switch pointed the listener at an empty one. With cross-zone load balancing off, every enabled zone also needs targets. To bring the site back, I send the traffic to the target group that still has the old version, or I roll back. [[alb-check-target-health alb-target-group-health-checks repost-alb-troubleshoot-503-errors]]" },
        { q: "Why do deployments cause errors at the load balancer, and how do you avoid them?", a: "At two moments. New targets: a version that starts slowly fails its first health checks, so the grace period of the Auto Scaling group or the ECS service must be long enough. Slow start mode (30 to 900 seconds, off by default) can then raise its share of the requests step by step. Old targets: the load balancer stops sending new requests and waits for the open ones, 300 seconds by default, so the app must handle SIGTERM and finish them before it stops. And if the new version moved the health check path, every new target fails and the rollout stalls. [[aws-autoscaling-ec2-userguide-health-check-grace-period]]" }
      ],
      deep: [
        "**1. Accept.** The ALB takes the client's connection and picks a healthy target. If the target group has no registered targets, or none in use, it answers 503. [[alb-load-balancer-troubleshooting]]",
        "**2. Connect.** It opens a connection to the target. A reset, or a message that the target can't be reached, gives 502. No connection within 10 seconds gives 504. [[alb-load-balancer-troubleshooting]]",
        "**3. Wait.** It sends the request and waits up to the idle timeout, 60 seconds by default. No answer by then gives 504. [[alb-load-balancer-troubleshooting alb-edit-load-balancer-attributes]]",
        "**4. Read.** A broken answer, bad headers, or the target closing the connection during a request gives 502. A valid answer is passed on, even an error page that the app made. [[alb-load-balancer-troubleshooting]]",
        "More reasons for a 502: the response headers are over 32 KB. With a Lambda function as the target: the function failed, timed out, was throttled, or returned a bad reply or one over 1 MB.",
        "460 in the access log: the client closed the connection before the load balancer could answer, often because its own time limit is shorter than the slow app. The idle timeout of the ALB can be set from 1 to 4,000 seconds. [[alb-edit-load-balancer-attributes]]"
      ],
      q: "Users get a 504 from the load balancer. What do you do?",
      a: "A 504 means that the load balancer waited and got nothing. There are two cases. It could not connect to the target, or it connected and the app was too slow. I tell them apart by time. If the error comes after about 10 seconds, it is the connection. If it comes after about 60 seconds, the app is slow. The access log shows the same. For the connection, I check the target's security group, the network ACL and the port. For a slow app, I look at the response time and then at what the app waits for. Often that is the database or another service. I do not start by raising the timeout. That only makes users wait longer. It helps only if the work is really long, and then a background job is better. I learned the path from load balancer to database step by step. A 504 tells me to start at the load balancer and walk inwards.",
      basis: "know",
      short: "A 504 means the load balancer waited and got nothing. Either it couldn't connect to the target, or the app was too slow. Time tells them apart: about 10 seconds means the connection, about 60 seconds means the idle timeout. For the connection I check the security group, network ACL and port. For a slow app, the response time and what it waits for. Raising the timeout comes last.",
      points: [
        "First check who wrote the error: the ALB or the app.",
        "About 10 seconds: no connection to the target.",
        "About 60 seconds: the app didn't answer in time.",
        "Check the network ACL for the replies too.",
        "A longer timeout is the last fix, not the first."
      ],
      s: "alb-load-balancer-cloudwatch-logs alb-load-balancer-troubleshooting alb-load-balancer-cloudwatch-metrics alb-load-balancer-access-logs alb-application-load-balancers alb-target-group-health-checks"
    },
    {
      id: "cf",
      group: "lb",
      imp: "more",
      title: "CloudFront",
      terms: ["cloudfront", "cdn", "cloudfront-origin", "cloudfront-invalidation", "cache-control"],
      what: "CloudFront is the CDN of AWS, a content delivery network that keeps copies of your files in many places near your users. If it has no fresh copy, it asks your **origin**, the server or S3 bucket behind it.",
      why: "AWS's Support Engineer II postings list CDN as an area of its own, and \"I deployed, but users see the old site\" is the classic CDN case. Origin errors behind CloudFront, 502 and 504, are the other common one.",
      breaks: [
        "Old content after a deployment. A copy is kept for 24 hours by default.",
        "**502**: CloudFront could not connect to the origin. Often it is TLS: the origin's certificate has expired or has another name. It can also be a closed port or a DNS error.",
        "**504**: a firewall blocks CloudFront, or the origin is too slow.",
        "**403**: the domain is not added to the distribution, S3 says no, or the web firewall does.",
        "The certificate for users must be in the Region us-east-1."
      ],
      checks: [
        "Ask the origin directly: `curl -v https://origin.example.com/`. If that fails too, CloudFront is not the cause.",
        "`openssl s_client -connect origin.example.com:443 -servername www.example.com`"
      ],
      next: [
        { q: "What decides whether two requests share one saved copy?", a: "The cache key: by default, the distribution's domain name and the URL path. You can add query strings, headers or cookies, but each value you add can mean more copies and fewer cache hits. [[cf-understanding-the-cache-key]]" },
        { q: "Why prefer versioned file names over invalidations?", a: "An invalidation can't reach copies in the user's browser or an office proxy, but a new file name can. Versioning is also cheaper, and rolling back is simple. [[cf-invalidation]]" },
        { q: "Users get a 502 from CloudFront. Where do you look first?", a: "At the connection from CloudFront to the origin, often TLS: an expired certificate, or one for another name. Test with `openssl s_client` against the origin, with the right server name." }
      ],
      deep: [
        "**1. Find the edge.** DNS sends the user to the edge location that can serve them best, usually the nearest one by latency. [[cf-howcloudfrontworks]]",
        "**2. Check the cache.** The edge builds the cache key and looks for a fresh copy. If it has one, it answers at once. [[cf-howcloudfrontworks cf-understanding-the-cache-key]]",
        "**3. Ask further.** On a miss, the edge usually asks a regional edge cache, a bigger cache between the edges and the origin. If that misses too, CloudFront asks the origin. [[cf-howcloudfrontworks]]",
        "**4. Store and serve.** CloudFront starts sending the object to the user as soon as the first byte arrives, and keeps a copy for the next request, 24 hours by default. [[cf-howcloudfrontworks cf-expiration]]",
        "**5. Remove early.** An invalidation removes a copy from the edges and the regional caches before it expires, so the next request goes to the origin. [[cf-howcloudfrontworks]]"
      ],
      q: "You deployed a new version, but users still see the old one. What do you do?",
      a: "First I check if the origin has the new version. I ask it directly, without the CDN. If the origin is old, the deployment is the problem. If it is new, the CDN still has a saved copy. For now, I create an invalidation, which tells CloudFront to drop its copy of those paths. Then I ask the user to reload without the browser's own cache. For the long term, I put a version in the file name, such as app.4f3a.js. A new version then has a new name, so no old copy can get in the way. Only the start page needs a short lifetime. AWS recommends file names with versions for things that change often. I have not used CloudFront in production. The site I work on at Proptimal is behind Cloudflare's CDN and is deployed on Render. So \"is it the CDN or the app?\" would be my first question there too.",
      basis: "know",
      short: "First I ask the origin directly, without the CDN. If the origin is old, the deployment is the problem. If it's new, CloudFront still has a saved copy, so I create an invalidation for those paths and ask the user to reload without the browser cache. For the long term, I put a version in file names, like app.4f3a.js, so a new version never meets an old copy.",
      points: [
        "Ask the origin directly to split the CDN from the app.",
        "An invalidation drops the saved copies of given paths.",
        "A copy is kept 24 hours by default.",
        "Versioned file names avoid old copies.",
        "Only the start page needs a short lifetime."
      ],
      s: "cf-howcloudfrontworks cf-expiration cf-invalidation cf-http-502-bad-gateway cf-http-504-gateway-timeout cf-http-403-permission-denied cf-cnames-and-https-requirements"
    },
    {
      id: "ga",
      group: "lb",
      imp: "skip",
      title: "Global Accelerator",
      what: "AWS Global Accelerator gives you two fixed IP addresses that work worldwide, and it takes users into the AWS network at the nearest point. From there the traffic runs to your load balancer or instance over the AWS network instead of the public internet.",
      why: "Customers with users around the world ask which edge service fits, so know what each one does. It is rarely the center of a case, which is why it's tagged Can skip.",
      breaks: ["The endpoint behind it is unhealthy.", "Somebody expects saved copies. It does not cache anything, because it is not a CDN."],
      checks: ["`aws globalaccelerator describe-endpoint-group --endpoint-group-arn <arn> --region us-west-2`. This service always needs that Region."],
      next: [
        { q: "Why is failover faster than with DNS?", a: "Because the addresses never change, so no client waits for a saved DNS answer to expire. Global Accelerator sends new connections to a healthy endpoint as soon as it finds one unhealthy. [[global-accelerator-dg-introduction-how-it-works]]" },
        { q: "A ping to the accelerator works, so the backend is fine. True?", a: "No. Global Accelerator answers pings at the edge and never passes them on. Test the backend with a real connection, such as `curl` or `nc` on the app's port. [[global-accelerator-dg-introduction-how-it-works]]" }
      ],
      deep: [
        "**1. Fixed addresses.** You get two static IPv4 addresses, announced from many AWS edge locations at once. This is called anycast. [[global-accelerator-dg-introduction-how-it-works]]",
        "**2. Enter at the edge.** The user's traffic enters the AWS network at the nearest edge location. For TCP, the edge ends the user's connection and opens a new one to the endpoint. [[global-accelerator-dg-introduction-how-it-works]]",
        "**3. Pick a Region.** Traffic goes to an endpoint group in a Region, based on the user's location and on health. A traffic dial can send a group less traffic, and weights split it among the endpoints. [[global-accelerator-dg-introduction-how-it-works]]",
        "**4. Fail over.** Health checks run all the time. New connections go to a healthy endpoint, while existing ones stay until they are idle too long. [[global-accelerator-dg-introduction-how-it-works]]"
      ],
      q: "When do you choose Global Accelerator instead of CloudFront?",
      a: "CloudFront is for web content. It can answer from a copy near the user, and it speaks HTTP. Global Accelerator does not keep copies. It gives a faster and steadier way to my servers, for any TCP or UDP traffic, with two fixed addresses. So for a website with images and scripts, I choose CloudFront. For a game server, for voice, or for a customer who needs fixed addresses for a firewall, I choose Global Accelerator. It can also move users to another Region quickly, because the addresses stay the same and DNS caching does not matter. I have not used Global Accelerator or CloudFront. The site I work on at Proptimal uses Cloudflare's CDN, so I know what a CDN does for a website.",
      basis: "know",
      short: "CloudFront is for web content: it speaks HTTP and can answer from a copy near the user. Global Accelerator keeps no copies. It gives two fixed addresses and a faster, steadier path to my servers, for any TCP or UDP traffic. So a website goes behind CloudFront. A game server, voice, or a customer who needs fixed addresses for a firewall goes behind Global Accelerator.",
      points: [
        "CloudFront keeps copies of web content at the edge.",
        "Global Accelerator keeps no copies; it carries TCP and UDP.",
        "It gives two fixed addresses.",
        "Fixed addresses make a switch between Regions fast.",
        "Choose by protocol, and by the need for fixed addresses."
      ],
      s: "global-accelerator-dg-what-is-global-accelerator global-accelerator-dg-introduction-how-it-works man-gafaq"
    },
    {
      id: "apigw",
      group: "lb",
      imp: "more",
      title: "API Gateway and its network",
      terms: ["api-gateway", "vpc-endpoint", "endpoint-private-dns", "alias-record", "cname", "hosted-zone"],
      what: "API Gateway is the front door for APIs in AWS: it takes the HTTP request, checks it, and passes it on to Lambda or to another server. An API can be public, or it can be **private**, and then only a VPC with an interface endpoint can reach it.",
      why: "API calls that fail from inside a VPC are a typical web and mobile case, and the cause can be a network change, not the API. The answer codes in the table point to the layer quickly.",
      table: {
        head: ["Answer", "What it often means"],
        rows: [
          ["401", "The sign-in check failed"],
          ["403 \"Missing Authentication Token\"", "Wrong path or method, or a request without a signature"],
          ["403 with another text", "No permission, a wrong API key or a web firewall"],
          ["429", "Too many requests"],
          ["502", "The Lambda function crashed or answered in a wrong format"],
          ["504", "The server behind it was too slow or could not be reached"]
        ]
      },
      breaks: [
        "The work takes longer than 29 seconds. This is the normal limit for the server behind a REST API.",
        "You turn on **private DNS** for the endpoint of a private API. From then on, this VPC cannot reach public APIs under their normal names.",
        "The **resource policy** of the private API, its list of permissions, does not allow your VPC or endpoint.",
        "The API must call a server inside a VPC. For that it needs a **VPC link** to a load balancer."
      ],
      checks: [
        "`curl -v` with the exact path and method. The text of the answer names the reason.",
        "CloudWatch: `Latency` is the whole time. `IntegrationLatency` is only the time of the server behind the API."
      ],
      next: [
        { q: "How do you tell if API Gateway or the backend is slow?", a: "Compare `Latency`, the whole time, with `IntegrationLatency`, the backend's time. If they're close, the backend is slow; a big gap is time spent in API Gateway itself. [[apigw-api-gateway-metrics-and-dimensions]]" },
        { q: "The backend needs 40 seconds. What are the options?", a: "For Regional and private REST APIs, the 29 second limit can be raised, but that may lower the account's request limit in that Region. Often a better design is to accept the job, answer at once, and let the client check back. [[apigw-api-gateway-execution-service-limits-table]]" },
        { q: "How does an API reach a service that has only private addresses in a VPC?", a: "Through a VPC link: API Gateway puts network interfaces in your subnets and connects through them, for example to a private load balancer in front of the service. [[apigw-apigateway-vpc-links-v2]]" }
      ],
      q: "From one VPC, a public API stopped working yesterday. From your laptop it still works. What do you suspect?",
      a: "The API itself is fine, because my laptop reaches it. So the difference is inside the VPC, and something changed there yesterday. First I check the name. I run dig for the API's address on my laptop and in the VPC. If the VPC gets a private address, the name now leads to an endpoint in the VPC. That happens when somebody creates an interface endpoint for API Gateway and turns on private DNS. It is made for private APIs. But then the VPC cannot reach public APIs under their normal names any more. The person who made it probably only wanted one private API. The way out: give the public API its own domain name and call it by that name. For a Regional API I use an alias record, because a CNAME does not work from this VPC. Or turn off private DNS and use a private hosted zone for the private API. If the name gives a public address in both places, I check the usual way out: the route to the NAT gateway, the security group and the network ACL. The method is the same as always: same call, two places, and I start with the name.",
      basis: "know",
      short: "The API is fine, because my laptop reaches it, so something changed inside the VPC. I compare `dig` on the laptop and in the VPC. A private address in the VPC means someone created an API Gateway interface endpoint with private DNS, and now the VPC can't reach public APIs by their normal names. The fix: a custom domain name for the public API, or private DNS off.",
      points: [
        "Same call, two places: start with the name.",
        "Private DNS on an API Gateway endpoint takes over the normal API names.",
        "Then public APIs need their own domain name.",
        "If both places get a public address, check NAT and firewalls.",
        "Find out what changed yesterday."
      ],
      s: "apigw-apigateway-private-apis apigw-supported-gateway-response-types apigw-api-gateway-execution-service-limits-table apigw-api-gateway-metrics-and-dimensions apigw-apigateway-vpc-links-v2 apigw-set-up-lambda-proxy-integrations apigw-apigateway-regional-api-custom-domain-create lam-services-apigateway-errors"
    }
  ]);
})();

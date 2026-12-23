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
      breaks: [
        "The subnet's route table was not selected.",
        "The security group allows only some traffic out, and the S3 addresses are not on the list.",
        "The endpoint policy or the bucket policy says no: 403.",
        "The bucket is in another Region.",
        "Somebody tries to use it from the office or from a peered VPC. That is not possible."
      ],
      checks: [
        "Route table: destination `pl-...` (a **prefix list**, the list of S3 addresses), target `vpce-...`.",
        "Read the text of the 403. Inside your own account, it names the type of policy that said no. For a bucket in another account, it may only say \"Access Denied\"."
      ],
      q: "How do private instances reach S3 without the internet, and what can go wrong?",
      a: "With a gateway endpoint. It adds a route to the subnet's route table, so traffic to S3 stays in the AWS network. It is free, and it takes load off the NAT gateway. Three things go wrong. First, the path: the endpoint is linked to some route tables, and my subnet uses another one. Then the call goes out through NAT, or it times out. Second, the security group: if it limits outgoing traffic, it must allow port 443 to the S3 address list. Third, the permission. The endpoint policy must allow the call. My role or the bucket policy must allow it too, and nothing may deny it. If the bucket is in another account, both my role and the bucket policy must say yes. So a timeout leads me to the route and the security group. A 403 leads me to the policies. I have used S3 with access limited by group, so the policy side is familiar. I have not set up an endpoint yet. It adds one more door with its own rules.",
      basis: "bridge",
      s: "pl-gateway-endpoints pl-vpc-endpoints-s3 pl-vpc-endpoints-access s3-troubleshoot-403-errors"
    },
    {
      id: "ife",
      group: "conn",
      imp: "more",
      title: "Interface endpoints and PrivateLink",
      terms: ["vpc-endpoint", "privatelink", "eni", "endpoint-private-dns", "security-group"],
      what: "An interface endpoint puts a network interface with a private address into your subnet, and that address leads to one service. **AWS PrivateLink** is the technology behind it, and you can also use it to offer your own service to other VPCs without joining the networks.",
      breaks: [
        "The endpoint's security group does not allow port 443 from the clients: a timeout.",
        "Private DNS is off, so the normal name still leads to the public address.",
        "The endpoint is for another service. Or it has an interface in one zone only, and that zone fails. Until then, it serves every zone of the VPC.",
        "The endpoint policy says no: 403."
      ],
      checks: [
        "From inside: `dig sqs.us-east-1.amazonaws.com` should return private addresses.",
        "`nc -vz sqs.us-east-1.amazonaws.com 443`. Do not use ping, because endpoints do not answer it.",
        "`aws ec2 describe-vpc-endpoints`"
      ],
      q: "What is the difference between a gateway endpoint and an interface endpoint?",
      a: "A gateway endpoint is a route. It exists only for S3 and DynamoDB, it is free, and it works only from inside the VPC. An interface endpoint is a network interface with a private address and a security group. It works for many AWS services. It costs money for each hour and for the data. Because it has a normal private address, the office can reach it over a VPN, and other VPCs can reach it too. That also changes how I troubleshoot. For a gateway endpoint, I look at route tables. For an interface endpoint, I look at DNS and at the endpoint's security group. S3 has both kinds. Inside the VPC I would take the free one. For access from the office, I would take the interface endpoint. I have not set these up in production. I have used S3 with access limited by group, so I know the permission part of it.",
      basis: "bridge",
      s: "pl-create-interface-endpoint pl-privatelink-access-aws-services s3-privatelink-interface-endpoints wp-building-scalable-secure-multi-vpc-network-infrastructure-aws-privatelink"
    },
    {
      id: "peer",
      group: "conn",
      imp: "more",
      title: "VPC peering",
      terms: ["vpc-peering", "transit-gateway", "route-table", "cidr"],
      what: "VPC peering is a direct private link between two VPCs, also between accounts and Regions. Both sides must agree and add a route, and the link does not pass traffic on to a third network.",
      breaks: [
        "The route is missing on one side.",
        "The address ranges overlap, so the peering cannot be made.",
        "Somebody expects to go through VPC B to reach VPC C, the internet or the office.",
        "A rule names a security group in the other VPC. That works only in the same Region.",
        "Nobody accepted the request. It ends after 7 days."
      ],
      checks: [
        "The status must be \"active\". `aws ec2 describe-vpc-peering-connections`",
        "Then the route tables on both sides, the security groups and the network ACLs."
      ],
      next: [
        { q: "Two instances sit in two VPCs. Why peering or a transit gateway, and not an internet gateway or a NAT gateway?", a: "Because peering carries the traffic between their private IP addresses, as if the two VPCs were one network. Through an internet gateway, both instances would need public addresses, and the traffic would leave the VPCs. With peering, each side adds a route to the other VPC's range through the peering connection, and the security groups must allow the traffic. In the same Region, a rule can name the other VPC's security group. A peering connection doesn't share gateways either: an instance in VPC B can't use VPC A's internet gateway or NAT device. [[peer-what-is-vpc-peering peer-vpc-peering-basics]]" }
      ],
      q: "VPC A is peered with B, and B is peered with C. Can A talk to C?",
      a: "No. Peering is not transitive. That means it does not pass traffic on. A and C need their own peering connection, with routes on both sides. The same rule explains more. A cannot use B's internet gateway, its NAT gateway, its VPN or its gateway endpoint for S3. Everything behind B stays behind B. With three VPCs, one more connection is fine. With thirty, it gets out of hand, because each pair needs its own link. Then I would suggest a transit gateway, a central router that all VPCs join once. So when a customer says \"peering is active, but it does not work\", I first ask where the traffic should end. If it should go one step further than the other VPC, the design is the problem, not a rule. I have not run peered VPCs. I would draw the picture with the customer and follow one packet.",
      basis: "bridge",
      s: "peer-vpc-peering-basics peer-vpc-peering-routing peer-vpc-peering-security-groups peer-troubleshoot-vpc-peering-connections wp-building-scalable-secure-multi-vpc-network-infrastructure-vpc-peering"
    },
    {
      id: "tgw",
      group: "conn",
      imp: "less",
      title: "Transit Gateway, compared with peering",
      what: "A transit gateway is a central router in one Region that connects many VPCs, VPNs and Direct Connect links. Each network joins once, through an **attachment**, instead of one link for every pair.",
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
        "Then the VPC route table on each side."
      ],
      q: "When do you recommend a transit gateway instead of peering?",
      a: "For two or three VPCs I recommend peering. It is simple, it costs less, and there is no extra router in between. AWS suggests it for fewer than ten VPCs. I recommend a transit gateway when there are many VPCs, or when all of them must share one way to the office. Each VPC joins once. The transit gateway then decides with its own route tables who may talk to whom. So I can also keep the test network away from production. The price is one more place to check. With peering I look at two route tables. With a transit gateway I look at three: my VPC, the transit gateway, and the other VPC. And each zone that I use must be part of the attachment. I have not run a transit gateway in production. If a case came in, I would follow one packet through those three tables, there and back.",
      basis: "bridge",
      s: "tgw-how-transit-gateways-work tgw-tgw-vpc-attachments tgw-transit-gateway-quotas wp-building-scalable-secure-multi-vpc-network-infrastructure-vpc-peering wp-building-scalable-secure-multi-vpc-network-infrastructure-transit-gateway"
    },
    {
      id: "s2s",
      group: "conn",
      imp: "more",
      title: "Site-to-Site VPN",
      terms: ["ipsec-vpn", "virtual-private-gateway", "customer-gateway", "transit-gateway", "bgp"],
      what: "AWS Site-to-Site VPN connects an office or a data center to AWS through two encrypted tunnels over the internet. On the AWS side it ends at a **virtual private gateway** (for one VPC) or at a transit gateway (for many).",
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
      q: "What does AWS provide in a Site-to-Site VPN, and what must the customer do?",
      a: "AWS provides its end of the connection: two tunnels that end in two different zones, and the gateway on the AWS side. The customer provides the device in the office and sets it up. In AWS there is also an entry called \"customer gateway\". It only describes the device. It does not configure it. That is a common misunderstanding. So the customer must do four things. Set up both tunnels on the device. Open the firewall for the VPN protocols. Add routes, by hand or with BGP, a protocol that shares routes automatically. And allow the office range in the security groups. In a case I would first ask for the device type and for the state of both tunnels. I have not built this on AWS. At Volvo Cars I supported more than 1,000 platform users with VPN, sign-in and network problems, so I know the user's side of a broken VPN.",
      basis: "bridge",
      s: "vpn-how-it-works vpn-vpntunnels vpn-your-cgw vpn-firewallrules vpn-monitoring-cloudwatch-vpn vpn-vpn-route-priority vpn-generic-troubleshooting"
    },
    {
      id: "dx",
      group: "conn",
      imp: "less",
      title: "Direct Connect",
      what: "AWS Direct Connect is a private fiber line from your data center to AWS, without the public internet. You divide it into **virtual interfaces**: private for VPCs, public for AWS public services, and transit for transit gateways.",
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
      q: "A customer has Direct Connect. Do they still need a VPN?",
      a: "Often yes, for two reasons. The first is encryption. Direct Connect is private, but it is not encrypted by default. If the customer's rules demand encryption, they can run a VPN over the line, or use MACsec, which encrypts the line itself where it is supported. The second is backup. One line can fail. A Site-to-Site VPN over the internet is a cheap second way. It is slower, but the business can go on. AWS prefers the Direct Connect route when both announce the same range, so the switch can be automatic. I would ask what happens to the customer when the line is down for four hours. The answer tells us if they need a backup, and which kind. I have never worked with Direct Connect. I see it as the same routing questions as with a VPN, on a private cable. I would check the details in the documentation before I advise a customer.",
      basis: "bridge",
      s: "dx-welcome dx-workingwithvirtualinterfaces dx-limits dx-prefix-controls dx-encryption-in-transit dx-ts-routing vpn-vpn-route-priority"
    },
    {
      id: "cvpn",
      group: "conn",
      imp: "less",
      title: "Client VPN",
      what: "AWS Client VPN lets single users connect from their laptops to a VPC and to the networks behind it. You link it to one or more subnets, and then you add routes and **authorization rules**, which say who may go where.",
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
      q: "A VPN user connects without a problem but cannot open an internal site. What do you check?",
      a: "Connected only means that the tunnel to the VPN works. The way behind it is separate. I test in the order of the path. First the name: does it resolve to a private address? If not, the user asks the wrong DNS server. Then the port: does the laptop reach the site on port 443? If it times out, I check three things on the VPN side. Is there a route to that network? May this user go there? And does the site's security group accept traffic from the VPN? Then I compare. Does it work for a colleague? Does it work in the office? If only this user fails, it is their group or their laptop. This is close to what I did at Volvo Cars. I supported more than 1,000 platform users with VPN, sign-in and network problems. I have not run AWS Client VPN itself.",
      basis: "bridge",
      s: "cvpn-cvpn-working-rules cvpn-cvpn-working-routes cvpn-no-internet-access cvpn-intermittent-access cvpn-client-cannot-connect cvpn-what-is cvpn-cvpn-tgw"
    },
    {
      id: "ike",
      group: "conn",
      imp: "less",
      title: "How a VPN tunnel comes up (IKE and IPsec)",
      what: "IPsec is the standard that encrypts packets between two networks, and IKE is the talk before it, in which both devices agree on keys and settings. It has two phases: phase 1 builds a safe channel between the devices, and phase 2 agrees on what to encrypt and how.",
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
        "The tunnel goes down when it is quiet. A regular ping keeps it up."
      ],
      checks: [
        "Turn on the tunnel log. It goes to CloudWatch Logs and shows the state of phase 1 and phase 2.",
        "Look at the log of the customer's device as well. One side often says more than the other."
      ],
      q: "Explain how an IPsec tunnel comes up, and how you use that to find a fault.",
      a: "It is like two people who meet. First they check who the other one is and agree on a secret. That is phase 1. Then they agree on what they will talk about and how to encrypt it. That is phase 2. After that, the real traffic flows. For troubleshooting, I ask how far it got. If there is no contact at all, I check that the customer's device starts the talk, because AWS waits by default. Then I check the firewall for UDP 500 and 4500, and the address of the other side. If phase 1 fails, I compare the key and the settings. If phase 1 is up and phase 2 fails, I compare the encryption settings and the address ranges on both sides. If both are up and no traffic flows, I check that the firewall lets the encrypted packets through. That is IP protocol 50, or UDP 4500 with NAT. Then I go on to the routes. So the phase tells me which settings to compare. I have not built an IPsec tunnel myself. I supported more than 1,000 platform users at Volvo Cars with VPN, sign-in and network problems. That was the user's side of the VPN. This is the network side.",
      basis: "bridge",
      s: "rfc-7296 vpn-firewallrules vpn-tunnel-configure vpn-initiate-vpn-tunnels vpn-monitoring-logs vpn-generic-troubleshooting"
    },
    {
      id: "bgp",
      group: "conn",
      imp: "less",
      title: "BGP",
      what: "BGP (Border Gateway Protocol) is how routers tell each other which address ranges they can reach. With a VPN or Direct Connect, it keeps the routes on both sides up to date without manual work.",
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
      q: "What does BGP do for a VPN, and when would you use fixed routes instead?",
      a: "BGP shares routes automatically. If the office adds a new network, its router announces it, and AWS learns it. If one tunnel fails, BGP notices and moves the traffic to the other tunnel. So I recommend it when the device supports it. Fixed routes, also called static routes, are written by hand. They are fine for a small office with one or two networks and a simple device. The price is that somebody must remember to change them. For a fault I ask two questions. Is the session established? And which ranges are announced? An established session with no ranges is like an open phone line where nobody speaks. One limit to know: a virtual private gateway takes at most 100 ranges from the customer. Above that, the session drops. The fix is to announce fewer, bigger ranges. I have not configured BGP myself. I can explain what it does and read its state.",
      basis: "bridge",
      s: "rfc-4271 rfc-1812 vpn-vpn-limits vpn-monitoring-logs vpn-generic-troubleshooting vpn-vpn-route-priority cli-reference-ec2-describe-vpn-connections"
    },
    {
      id: "up",
      group: "conn",
      imp: "more",
      title: "The tunnel is up, but no traffic flows",
      terms: ["ipsec-vpn", "route-table", "bgp", "vpn-traffic-selector", "asymmetric-routing", "vpc-flow-logs"],
      what: "With fixed routes, \"up\" only means that the two devices agreed on keys, and with BGP it also means that BGP works. Traffic still needs a route on each side, open firewalls and matching address ranges.",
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
        "Flow logs on the target: do packets from the office arrive with ACCEPT? Is there a line for the reply? REJECT on the reply means that the network ACL blocks the way back."
      ],
      q: "The VPN shows \"up\", but nobody can reach the server. Where do you start?",
      a: "I start with the direction. AWS counts the bytes that come in and go out for each tunnel. I send test traffic and watch both tunnels, because AWS may answer through the other one. If only the incoming bytes rise, the office reaches AWS, and the answer is missing. Then I check the VPC's route back to the office, the security group and the network ACL. If both rise, AWS does answer, and I look at the firewall and the device in the office. If nothing comes in, the problem is on the office side: the route or the firewall there. Then I look at the flow log of the server. ACCEPT on the incoming packets means that the security group and the network ACL let them in. If there is no reply at all, I check the server itself. I also ask one simple question: did it ever work? If yes, what changed? At Volvo Cars I supported more than 1,000 platform users with VPN, sign-in and network problems. That was the user's side. One thought helps on both sides: connected is the start of the path, not the end.",
      basis: "work",
      s: "vpn-generic-troubleshooting-nobgp vpn-monitoring-cloudwatch-vpn vpn-vpn-route-priority vpn-firewallrules vpn-tunnel-configure vpc-flow-logs-records-examples vpn-vpn-limits"
    },
    {
      id: "overlap",
      group: "conn",
      imp: "less",
      title: "Overlapping address ranges",
      what: "Two networks overlap when they use the same addresses, for example 10.0.0.0/16 on both sides. A router then cannot tell which network you mean, so the traffic goes to the wrong place or nowhere.",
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
      q: "Two companies merge. Both VPCs use 10.0.0.0/16. One app must call one service on the other side. What do you suggest?",
      a: "Peering is not possible, because the ranges are the same. And new addresses for a whole network take months. But the customer needs only one service, so I suggest PrivateLink. The owner of the service puts a Network Load Balancer in front of it and offers it as an endpoint service. The other side creates an interface endpoint. That gives them a private address from their own range. The app calls that address. The two networks never see each other, so the overlap does not matter. It works in one direction, from the app to the service. If many servers must talk in both directions, I would look at the transit gateway's own 1:1 NAT. A private NAT gateway translates addresses too, but only one side can start a connection. For the future I suggest one plan for all address ranges. I have not done a merger like this. I would draw both options for the customer, with the price and the effort of each.",
      basis: "bridge",
      s: "peer-vpc-peering-basics vpn-vpn-route-priority wp-building-scalable-secure-multi-vpc-network-infrastructure-aws-privatelink wp-building-scalable-secure-multi-vpc-network-infrastructure-private-nat-gateway tgw-tgw-nat tgw-how-transit-gateways-work"
    },
    {
      id: "r53pol",
      group: "r53",
      imp: "less",
      title: "Route 53 routing policies",
      what: "Route 53 is the DNS service of AWS. A routing policy decides which answer it gives when one name has several records.",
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
      q: "You want to send 10 percent of the users to a new version. How do you do it with DNS, and what is the catch?",
      a: "I use the weighted policy. I make two records with the same name, one for the old version with weight 90 and one for the new version with weight 10. Route 53 then gives the new address in about one of ten answers. The catch is caching. One answer can serve a whole company for the length of the TTL. So 10 percent of the answers is not exactly 10 percent of the users. And if the new version is bad, I set its weight to 0, but some users stay there until the TTL has run out. So I use a short TTL, such as 60 seconds. If I need exact control, I do it at the load balancer, with weights on two target groups. There it works for each request and at once. At Proptimal I use Cloudflare for DNS and Render for the app. I have not done a weighted rollout there, but the caching rule is the same everywhere.",
      basis: "bridge",
      s: "r53-routing-policy r53-routing-policy-weighted r53-routing-policy-geo r53-routing-policy-multivalue r53-routing-policy-simple r53-best-practices-dns"
    },
    {
      id: "r53hc",
      group: "r53",
      imp: "less",
      title: "Route 53 health checks and failover",
      what: "A Route 53 health check tests an address from several places in the world, every 10 or 30 seconds. If it fails, Route 53 stops giving out that address and can answer with a backup.",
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
      q: "The health check is red, but the site opens in your browser. Why?",
      a: "The health check and my browser are two different clients. So I compare them. First, the source address. The checkers come from public AWS addresses. If the security group allows only the office, my browser works and the checkers are blocked. AWS has a ready list of their addresses, a prefix list, that I can allow. Second, the request. The check may ask for another path or another port. It accepts only a code from 200 to 399, and it wants the answer within two seconds after it connects. A slow page looks fine to me and red to the checker. Third, the name. If the server needs the right host name, the check must send it. The status command shows the reason that each checker reports, so I read that first. I have not used Route 53 health checks. The comparison is the one I would use for any \"works here, fails there\" case.",
      basis: "bridge",
      s: "r53-dns-failover-determining-health-of-endpoints r53-health-checks-private-endpoints r53-health-checks-creating-values r53-dns-failover-router-firewall-rules r53-dns-failover-problems r53-dns-failover-simple-configs"
    },
    {
      id: "phz",
      group: "r53",
      imp: "less",
      title: "Private hosted zones",
      what: "A private hosted zone holds DNS records that only the VPCs you link to it can see. It lets you use names such as db.internal.example.com for private addresses.",
      breaks: [
        "The zone is not linked to this VPC.",
        "DNS support or DNS hostnames is off in the VPC.",
        "The private zone has the same name as the public one and hides every record that is missing in it.",
        "The office cannot use it over a VPN without an inbound Resolver endpoint."
      ],
      checks: ["`aws route53 list-hosted-zones-by-vpc --vpc-id vpc-0abc --vpc-region us-east-1`", "`dig db.internal.example.com` on an instance in the VPC."],
      deep: [
        "**Public DNS fallback, and where it does not help.** With it on, a name missing from the private zone gets the public answer instead of NXDOMAIN. It is off by default and only for zones on the ADVANCED tier. It never applies to the zone apex (example.com itself) or to names that match a wildcard record, and a Resolver forwarding rule for the same name still wins. With the default SOA record, an NXDOMAIN that a resolver saved just before you turned it on can stay for up to 15 minutes. [[r53-hosted-zone-private-public-dns-fallback]]"
      ],
      q: "A private zone and a public zone have the same name. What happens inside the VPC?",
      a: "Inside the VPC the private zone wins. Route 53 looks there first. If the name is in it, the VPC gets the private answer. If the name is not in it, the VPC gets NXDOMAIN, \"no such name\", even if the public zone has the record. By default there is no second try with public DNS. So the typical complaint is: \"www works everywhere, only not from our servers.\" The fix is to copy the missing record into the private zone. There is a newer setting that asks public DNS next. It is off by default, and it needs an advanced hosted zone, which costs extra. To avoid this, I would use a separate name for internal things, such as internal.example.com. I have not run private zones on AWS. The DNS for the Proptimal site is at Cloudflare. If two answers differed there, I would ask the same question: who answered?",
      basis: "bridge",
      s: "r53-hosted-zone-private-considerations r53-hosted-zone-private-public-dns-fallback r53-hosted-zone-tiers vpc-amazondns-concepts"
    },
    {
      id: "res",
      group: "r53",
      imp: "less",
      title: "Route 53 VPC Resolver endpoints",
      what: "Resolver endpoints let DNS questions cross between your VPC and your own network. An **inbound** endpoint takes questions from the office into AWS, and an **outbound** endpoint with rules sends questions from the VPC to the office's DNS servers.",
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
      q: "An EC2 instance must resolve server.corp.example.com. Only the office DNS server knows this name. What do you set up?",
      a: "The question goes from AWS to the office, so I need an outbound endpoint. It is a set of network interfaces in my VPC. DNS questions leave through them. Then I add a rule: for corp.example.com, ask these two DNS servers in the office. I link the rule to the VPC. The VPN or the Direct Connect line must be up, because the question travels over it. And the office firewall must accept port 53, with UDP and TCP, from the addresses of the endpoint. If the office also wants to resolve names from my private zone, I need the other direction as well, an inbound endpoint. I remember it like this: the direction is seen from AWS. In means into AWS. Out means out of AWS. I have not set this up myself. I supported VPN users at Volvo Cars, and the same question fits there: which DNS server does this machine ask?",
      basis: "bridge",
      s: "r53-resolver r53-resolver-overview-forward-vpc-to-network r53-resolver-overview-dsn-queries-to-vpc r53-hosted-zone-private-considerations"
    },
    {
      id: "elb",
      group: "lb",
      imp: "more",
      title: "ALB, NLB and GWLB",
      terms: ["load-balancer", "alb", "network-load-balancer", "gateway-load-balancer", "cross-zone", "privatelink"],
      what: "Elastic Load Balancing has three main types. The Application Load Balancer (ALB) reads web requests at layer 7, the Network Load Balancer (NLB) forwards connections at layer 4, and the Gateway Load Balancer (GWLB) sends traffic through firewall machines at layer 3.",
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
        "A zone is not turned on for the load balancer. Targets in it get no traffic.",
        "The ALB's subnet has fewer than 8 free addresses, so it cannot grow.",
        "An NLB was made without a security group. You cannot add one later."
      ],
      checks: ["`aws elbv2 describe-load-balancers` and `aws elbv2 describe-listeners --load-balancer-arn <arn>`"],
      q: "ALB or NLB: how do you choose?",
      a: "I ask two questions. Is it web traffic? And does anyone need a fixed address? For a website or an API, I take the ALB. It reads the request, so it can send different paths to different services. It handles the certificate, and its errors and logs tell me a lot. For other protocols, I take the NLB. It just forwards connections. It also has one fixed address in each zone, which helps when a partner must allow our address in a firewall. AWS PrivateLink also uses it to offer a service to other VPCs. The Gateway Load Balancer is a special case. It sends traffic through firewall machines from another vendor. One trap: with an NLB, traffic stays in its own zone by default. If one zone has two targets and the other has eight, the two are much busier. On my EC2 instance I served a web app, so the ALB is the type that I would have put in front.",
      basis: "know",
      s: "elb-how-elastic-load-balancing-works alb-introduction nlb-introduction gwlb-introduction alb-application-load-balancers nlb-load-balancer-security-groups"
    },
    {
      id: "tg",
      group: "lb",
      imp: "more",
      title: "Target groups and health checks",
      terms: ["target-group", "health-check", "health-check-reason-code", "loopback-address", "security-group", "published-port"],
      what: "A target group is the list of servers, containers or functions that a load balancer sends requests to. The load balancer tests each one with a **health check**, and it sends traffic only to the healthy ones.",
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
      q: "After a deployment, all targets are unhealthy. How do you find the cause?",
      a: "I read the reason code first. It tells me if the target was silent or if it answered with the wrong code. If it is a timeout, I check if the app is running and on which port. A new version may listen on another port, or only on 127.0.0.1, which nobody outside can reach. Then I check the security group: it must allow the health check port from the load balancer. If it is a code mismatch, the app answers. Perhaps the health path moved, or it now sends a login page. By default the ALB wants a 200. Because all targets fail at the same moment, right after a deployment, the new version is my first suspect. So I would roll back first and look at the details afterwards. I have run a web service in containers on EC2. There, the port of the machine is mapped to the port of the container. The two can be different, so I would check the mapping early.",
      basis: "work",
      s: "alb-target-group-health-checks alb-load-balancer-troubleshooting alb-target-group-register-targets alb-check-target-health alb-load-balancer-health-check-logs"
    },
    {
      id: "5xx",
      group: "lb",
      imp: "more",
      title: "502, 503 and 504 from an ALB",
      terms: ["http-502", "http-503", "http-504", "alb-idle-timeout", "target-group", "upstream"],
      what: "These three codes usually mean that the load balancer itself wrote the error page, because something behind it went wrong. The app can send them too, so first check who wrote it, and then read the number.",
      breaks: [
        "**502**: the target refused the connection, closed it too early, sent a broken answer, or the TLS handshake failed.",
        "**503**: the target group has no registered targets, or none in use. Targets that are registered but all unhealthy do not give a 503: the ALB fails open and sends requests to all of them anyway. [[alb-target-group-health-checks]]",
        "**504**: no connection within 10 seconds, or no answer within the idle timeout (60 seconds by default). Or a network ACL blocks the replies."
      ],
      checks: [
        "`HTTPCode_ELB_5XX_Count` is made by the ALB. `HTTPCode_Target_5XX_Count` is made by the app.",
        "Access log: it is off by default. You can send it to S3 or to CloudWatch Logs. If `target_processing_time` is -1, the target gave no answer.",
        "`TargetResponseTime` shows if the app gets slower."
      ],
      q: "Users get a 504 from the load balancer. What do you do?",
      a: "A 504 means that the load balancer waited and got nothing. There are two cases. It could not connect to the target, or it connected and the app was too slow. I tell them apart by time. If the error comes after about 10 seconds, it is the connection. If it comes after about 60 seconds, the app is slow. The access log shows the same. For the connection, I check the target's security group, the network ACL and the port. For a slow app, I look at the response time and then at what the app waits for. Often that is the database or another service. I do not start by raising the timeout. That only makes users wait longer. It helps only if the work is really long, and then a background job is better. I learned the path from load balancer to database step by step. A 504 tells me to start at the load balancer and walk inwards.",
      basis: "know",
      s: "alb-load-balancer-cloudwatch-logs alb-load-balancer-troubleshooting alb-load-balancer-cloudwatch-metrics alb-load-balancer-access-logs alb-application-load-balancers alb-target-group-health-checks"
    },
    {
      id: "cf",
      group: "lb",
      imp: "more",
      title: "CloudFront",
      terms: ["cloudfront", "cdn", "cloudfront-origin", "cloudfront-invalidation", "cache-control"],
      what: "CloudFront is the CDN of AWS, a content delivery network that keeps copies of your files in many places near your users. If it has no fresh copy, it asks your **origin**, the server or S3 bucket behind it.",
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
      q: "You deployed a new version, but users still see the old one. What do you do?",
      a: "First I check if the origin has the new version. I ask it directly, without the CDN. If the origin is old, the deployment is the problem. If it is new, the CDN still has a saved copy. For now, I create an invalidation, which tells CloudFront to drop its copy of those paths. Then I ask the user to reload without the browser's own cache. For the long term, I put a version in the file name, such as app.4f3a.js. A new version then has a new name, so no old copy can get in the way. Only the start page needs a short lifetime. AWS recommends file names with versions for things that change often. I have not used CloudFront in production. The site I work on at Proptimal is behind Cloudflare's CDN and is deployed on Render. So \"is it the CDN or the app?\" would be my first question there too.",
      basis: "bridge",
      s: "cf-howcloudfrontworks cf-expiration cf-invalidation cf-http-502-bad-gateway cf-http-504-gateway-timeout cf-http-403-permission-denied cf-cnames-and-https-requirements"
    },
    {
      id: "ga",
      group: "lb",
      imp: "skip",
      title: "Global Accelerator",
      what: "AWS Global Accelerator gives you two fixed IP addresses that work worldwide, and it takes users into the AWS network at the nearest point. From there the traffic runs to your load balancer or instance over the AWS network instead of the public internet.",
      breaks: ["The endpoint behind it is unhealthy.", "Somebody expects saved copies. It does not cache anything, because it is not a CDN."],
      checks: ["`aws globalaccelerator describe-endpoint-group --endpoint-group-arn <arn> --region us-west-2`. This service always needs that Region."],
      q: "When do you choose Global Accelerator instead of CloudFront?",
      a: "CloudFront is for web content. It can answer from a copy near the user, and it speaks HTTP. Global Accelerator does not keep copies. It gives a faster and steadier way to my servers, for any TCP or UDP traffic, with two fixed addresses. So for a website with images and scripts, I choose CloudFront. For a game server, for voice, or for a customer who needs fixed addresses for a firewall, I choose Global Accelerator. It can also move users to another Region quickly, because the addresses stay the same and DNS caching does not matter. I have not used Global Accelerator or CloudFront. The site I work on at Proptimal uses Cloudflare's CDN, so I know what a CDN does for a website.",
      basis: "bridge",
      s: "global-accelerator-dg-what-is-global-accelerator global-accelerator-dg-introduction-how-it-works man-gafaq"
    },
    {
      id: "apigw",
      group: "lb",
      imp: "more",
      title: "API Gateway and its network",
      terms: ["api-gateway", "vpc-endpoint", "endpoint-private-dns", "alias-record", "cname", "hosted-zone"],
      what: "API Gateway is the front door for APIs in AWS: it takes the HTTP request, checks it, and passes it on to Lambda or to another server. An API can be public, or it can be **private**, and then only a VPC with an interface endpoint can reach it.",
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
      q: "From one VPC, a public API stopped working yesterday. From your laptop it still works. What do you suspect?",
      a: "The API itself is fine, because my laptop reaches it. So the difference is inside the VPC, and something changed there yesterday. First I check the name. I run dig for the API's address on my laptop and in the VPC. If the VPC gets a private address, the name now leads to an endpoint in the VPC. That happens when somebody creates an interface endpoint for API Gateway and turns on private DNS. It is made for private APIs. But then the VPC cannot reach public APIs under their normal names any more. The person who made it probably only wanted one private API. The way out: give the public API its own domain name and call it by that name. For a Regional API I use an alias record, because a CNAME does not work from this VPC. Or turn off private DNS and use a private hosted zone for the private API. If the name gives a public address in both places, I check the usual way out: the route to the NAT gateway, the security group and the network ACL. The method is the same as always: same call, two places, and I start with the name.",
      basis: "know",
      s: "apigw-apigateway-private-apis apigw-supported-gateway-response-types apigw-api-gateway-execution-service-limits-table apigw-api-gateway-metrics-and-dimensions apigw-apigateway-vpc-links-v2 apigw-set-up-lambda-proxy-integrations apigw-apigateway-regional-api-custom-domain-create lam-services-apigateway-errors"
    }
  ]);
})();

// Quiz questions for gaps found by the Amazon question gap audit, 2026-12-23 (research/43). Original practice questions written from the source in s.
// Fields: as in the other question files, plus imp (how important the item is for a role: more, less or skip).
// These go with the AWS-only follow-up chains in data/guide/support-chains-base.js: each one is a symptom to diagnose.
window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
    "id": "chb-01",
    "t": "networking",
    "topics": ["networking"],
    "roles": ["support"],
    "imp": {"support": "more"},
    "q": "An instance in a public subnet serves a website over HTTPS, and customers reach it. A monitoring tool reports the instance as down, because `ping` to its public address gets no reply. The security group allows inbound TCP 443 from anywhere. What explains this?",
    "o": [
      "The security group has no inbound rule for ICMP Echo Request, so the pings are dropped",
      "The instance's operating system is hung",
      "The network ACL blocks TCP port 443",
      "The instance has no public IPv4 address"
    ],
    "a": [0],
    "e": "Ping sends ICMP echo requests, not TCP. A security group allows only what its rules list, so without a rule for ICMP Echo Request it drops the pings without any answer, and a healthy server looks down. Add the ICMP rule if the monitoring needs ping, or better, check the service itself with an HTTPS request.",
    "w": [
      "",
      "A hung operating system would not answer HTTPS either, and customers reach the site.",
      "Customers reach the site over HTTPS, so port 443 passes the network ACL.",
      "Customers reach the site at its public address, so it has one."
    ],
    "s": "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/security-group-rules-reference.html",
    "from": ["chains-base:chb-01"]
  },
  {
    "id": "chb-02",
    "t": "networking",
    "topics": ["networking"],
    "roles": ["support"],
    "imp": {"support": "less"},
    "q": "A VPC has a gateway endpoint for S3. A cost report shows that instances in one private subnet still send their S3 traffic through the NAT gateway, while the other private subnets don't. What is the most likely cause?",
    "o": [
      "That subnet's route table was not chosen for the gateway endpoint, so it has no route to the S3 prefix list",
      "The endpoint policy denies that subnet",
      "S3 gateway endpoints only work for public subnets",
      "The instances need private DNS, which the endpoint has turned off"
    ],
    "a": [0],
    "e": "A gateway endpoint adds a route, with the S3 prefix list as the destination, only to the route tables you chose. Subnets that use other route tables reach S3 at its public addresses, here through the NAT gateway. Add that subnet's route table to the endpoint.",
    "w": [
      "",
      "An endpoint policy that denies a request makes it fail with Access Denied. It does not send the request through the NAT gateway.",
      "A gateway endpoint works through the route tables of any subnet. Public or private does not matter.",
      "Private DNS is a setting of interface endpoints. A gateway endpoint works by a route, not by DNS."
    ],
    "s": "https://docs.aws.amazon.com/vpc/latest/privatelink/gateway-endpoints.html",
    "from": ["chains-base:chb-02"]
  },
  {
    "id": "chb-03",
    "t": "networking",
    "topics": ["networking"],
    "roles": ["support"],
    "imp": {"support": "less"},
    "q": "During an incident, an admin removes the security group rule that allowed SSH from 203.0.113.9/32. The attacker's open SSH session keeps working. What stops it at once?",
    "o": [
      "Add a deny rule for 203.0.113.9 in the subnet's network ACL, with a low rule number",
      "Remove the rule again, because the first change did not save",
      "Add an outbound deny rule to the security group",
      "Restart SSM Agent on the instance"
    ],
    "a": [0],
    "e": "A security group tracks connections, and removing a rule does not cut the tracked connections that already exist. AWS says to stop such traffic at once with a network ACL, which is stateless and checks every packet. A deny rule numbered before the allow rules drops the session's packets right away.",
    "w": [
      "",
      "The change was saved. The session goes on because the security group tracks it, and a rule change does not cut existing tracked connections.",
      "Security groups have only allow rules. You can't add a deny rule to them.",
      "SSM Agent has nothing to do with an SSH session on port 22."
    ],
    "s": "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/security-group-connection-tracking.html",
    "from": ["chains-base:chb-03"]
  },
  {
    "id": "chb-04",
    "t": "networking",
    "topics": ["networking"],
    "roles": ["support"],
    "imp": {"support": "more"},
    "q": "Instances in a private subnet can't reach the internet. Read the two route tables in the exhibit. What is wrong?",
    "x": "Route table of the private subnet:\n10.0.0.0/16   local\n0.0.0.0/0     nat-0abc\n\nRoute table of the subnet where nat-0abc sits:\n10.0.0.0/16   local",
    "o": [
      "The NAT gateway's subnet has no route 0.0.0.0/0 to an internet gateway",
      "The private subnet needs a route 0.0.0.0/0 to the internet gateway instead of the NAT gateway",
      "The local route must be removed from the NAT gateway's subnet",
      "The private instances need Elastic IP addresses"
    ],
    "a": [0],
    "e": "A NAT gateway passes traffic from private subnets out to the internet, but it must sit in a public subnet, whose route table sends 0.0.0.0/0 to an internet gateway. Here the NAT gateway's own subnet has only the local route, so its traffic has no way out. Add a route 0.0.0.0/0 to the internet gateway in that table.",
    "w": [
      "",
      "Then the private instances would need public addresses, and the subnet would no longer be private. The route to the NAT gateway is right.",
      "The local route can't be removed, and it is not the problem: it only covers addresses inside the VPC.",
      "Instances behind a NAT gateway use the NAT gateway's public address. They need no public address of their own."
    ],
    "s": "https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateway-troubleshooting.html",
    "from": ["chains-base:chb-04"]
  },
  {
    "id": "chb-05",
    "t": "netdeep",
    "topics": ["netdeep"],
    "roles": ["support"],
    "imp": {"support": "less"},
    "q": "Behind a NAT gateway, `ping -c 2 example.com` gets replies, but `ping -c 2 -s 10000 example.com` gets none. Web downloads work. What explains this?",
    "o": [
      "NAT gateways do not support IP fragmentation for ICMP and TCP, and a 10,000-byte ping is sent in fragments",
      "The security group allows only small ICMP packets",
      "The NAT gateway's idle timeout cut the connection",
      "The NAT gateway blocks ICMP from the internet"
    ],
    "a": [0],
    "e": "A ping with 10,000 data bytes does not fit in one packet, so the instance splits it into fragments. AWS says NAT gateways do not support IP fragmentation for TCP or ICMP, and gives this exact ping as its example. TCP downloads are not affected, because TCP sends segments that fit the path.",
    "w": [
      "",
      "Security group rules match the protocol and the ICMP type, not the size of the packet.",
      "The idle timeout ends a connection after 350 seconds without traffic. Two quick pings are not idle.",
      "Small pings get replies through the same NAT gateway, so ICMP itself passes."
    ],
    "s": "https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateway-troubleshooting.html",
    "from": ["chains-base:chb-05"]
  },
  {
    "id": "chb-06",
    "t": "netdeep",
    "topics": ["netdeep"],
    "roles": ["support"],
    "imp": {"support": "less"},
    "q": "A team creates an interface endpoint for SQS with private DNS turned on. From instances in the VPC, `dig +short sqs.us-east-1.amazonaws.com` still returns public addresses. The VPC uses the Amazon DNS server. What should they check first?",
    "o": [
      "That the VPC attributes enableDnsSupport and enableDnsHostnames are both true",
      "That the endpoint's security group allows UDP port 53",
      "That the subnet's route table has a route to the endpoint",
      "That the instances' security group allows outbound port 443"
    ],
    "a": [0],
    "e": "Private DNS for an interface endpoint works only when the VPC has both DNS settings turned on: DNS resolution (enableDnsSupport) and DNS hostnames (enableDnsHostnames). The second one is off by default in VPCs that you create. When both are on, AWS makes a hidden private hosted zone that answers the service's usual name with the endpoint's private addresses.",
    "w": [
      "",
      "The VPC's DNS server answers the query, not the endpoint, so the endpoint's security group does not change the DNS answer. It matters later, for port 443.",
      "An interface endpoint is a network interface with addresses in your subnets. It needs no route of its own; the local route reaches it.",
      "Port 443 matters when the instance connects. The problem here is the DNS answer, which comes before any connection."
    ],
    "s": "https://docs.aws.amazon.com/vpc/latest/privatelink/privatelink-access-aws-services.html",
    "from": ["chains-base:chb-06"]
  },
  {
    "id": "chb-07",
    "t": "networking",
    "topics": ["networking"],
    "roles": ["support"],
    "imp": {"support": "more"},
    "q": "A customer stopped and started a web server instance to change its type. Now the site's DNS record points to an address that no longer answers. The instance runs and passes its status checks. What happened, and what prevents it next time?",
    "o": [
      "The instance got a new public IPv4 address when it started; use an Elastic IP address or a load balancer",
      "The private IPv4 address changed; give the instance a fixed private address",
      "The DNS record's TTL ran out; raise the TTL",
      "The new instance type has no internet gateway; attach one to the instance"
    ],
    "a": [0],
    "e": "AWS releases a public IPv4 address from its pool when an instance stops, and gives it a new one when it starts. A reboot keeps the address. An Elastic IP address stays the same until you release it, and a load balancer or a DNS name in front hides the instance's address altogether.",
    "w": [
      "",
      "The private IPv4 address stays the same across a stop and start. Only the public one is released.",
      "The TTL only decides how long resolvers keep an answer. The record itself still holds the old address.",
      "An internet gateway attaches to the VPC, not to an instance, and the instance type does not change it."
    ],
    "s": "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-instance-addressing.html",
    "from": ["chains-base:chb-07"]
  },
  {
    "id": "chb-08",
    "t": "networking",
    "topics": ["networking"],
    "roles": ["support"],
    "imp": {"support": "less"},
    "q": "A bucket policy denies every request that does not come through the VPC endpoint vpce-0abc123 (the condition key aws:SourceVpce). The endpoint ID in the policy was mistyped. Now every request is denied, from the console too. How can the account get back in?",
    "o": [
      "The root user of the account that owns the bucket can still delete or replace the bucket policy",
      "An IAM user with AdministratorAccess can override the Deny",
      "Wait 24 hours, until the policy expires",
      "Turn off S3 Block Public Access"
    ],
    "a": [0],
    "e": "A Deny wins over every Allow, and console requests don't come through the VPC endpoint, so they are denied too. AWS says the root user of the bucket owner's account can still read, replace and delete the bucket policy even when the policy denies the root user, unless a VPC endpoint policy or an AWS Organizations policy blocks it.",
    "w": [
      "",
      "An explicit Deny in a bucket policy wins over any Allow, including AdministratorAccess.",
      "Bucket policies don't expire.",
      "Block Public Access limits public access. It can't lift a Deny in the bucket policy."
    ],
    "s": "https://docs.aws.amazon.com/AmazonS3/latest/API/API_DeleteBucketPolicy.html",
    "from": ["chains-base:chb-08"]
  },
  {
    "id": "chb-09",
    "t": "netdeep",
    "topics": ["netdeep"],
    "roles": ["support"],
    "imp": {"support": "more"},
    "q": "A Site-to-Site VPN tunnel shows UP. Office servers can't reach the VPC. In CloudWatch, TunnelDataIn rises when the office sends test traffic, and TunnelDataOut stays flat. Where is the problem most likely?",
    "o": [
      "On the AWS side: the VPC has no route back to the office range through the virtual private gateway, or a security group or network ACL drops the traffic",
      "On the office side: the office device does not send traffic into the tunnel",
      "The IKE keys of the two sides don't match",
      "The tunnel's MTU is too small for all traffic"
    ],
    "a": [0],
    "e": "TunnelDataIn counts the bytes that AWS received from the office, and TunnelDataOut the bytes that AWS sent to the office. Requests arrive and no answers go back, so look inside the VPC: a route to the office range with the virtual private gateway as the target, then the security group and the network ACL.",
    "w": [
      "",
      "TunnelDataIn rises, so the office device does send into the tunnel, and AWS receives it.",
      "Keys that don't match would keep the tunnel from coming UP.",
      "A packet size problem breaks only large packets. Small test packets would still get answers, and TunnelDataOut would rise."
    ],
    "s": "https://docs.aws.amazon.com/vpn/latest/s2svpn/monitoring-cloudwatch-vpn.html",
    "from": ["chains-base:chb-09"]
  },
  {
    "id": "chb-10",
    "t": "netdeep",
    "topics": ["netdeep"],
    "roles": ["support"],
    "imp": {"support": "less"},
    "q": "A VPN connection uses static routing, and its routes list 192.168.10.0/24. A new office subnet, 192.168.20.0/24, can't reach the VPC, although route propagation is turned on in the VPC route table. What is the fix?",
    "o": [
      "Add 192.168.20.0/24 as a static route of the VPN connection",
      "Turn on BGP in the VPC route table",
      "Add a route for 192.168.20.0/24 to the internet gateway",
      "Add the subnet to the customer gateway's ASN"
    ],
    "a": [0],
    "e": "AWS sends traffic into a VPN only for prefixes that the virtual private gateway knows, through BGP or a static route entry. With static routing, every office range must be listed in the VPN connection. Then propagation puts it into the VPC route table.",
    "w": [
      "",
      "Route propagation is already on, and a route table has no BGP setting. Propagation can only add what the virtual private gateway knows, so the VPN connection itself needs the range.",
      "Traffic to the office must go through the virtual private gateway, not out to the internet.",
      "An ASN is the number of a network in BGP. With static routing, ranges are not tied to it."
    ],
    "s": "https://docs.aws.amazon.com/vpn/latest/s2svpn/vpn-route-priority.html",
    "from": ["chains-base:chb-10"]
  },
  {
    "id": "chb-11",
    "t": "netdeep",
    "topics": ["netdeep"],
    "roles": ["support"],
    "imp": {"support": "more"},
    "q": "Over a Site-to-Site VPN with default settings, `ping -M do -s 1418 10.0.1.25` gets replies and `ping -M do -s 1419 10.0.1.25` gets none. File copies over TCP hang. What should the customer set on the office VPN device?",
    "o": [
      "Clamp the TCP MSS to 1406 bytes or less",
      "Raise the interface MTU to 9001",
      "Set the DF flag on all packets",
      "Block ICMP, so that the tunnel carries only TCP"
    ],
    "a": [0],
    "e": "With `-s 1418`, the packet is 1418 data bytes plus 8 for the ICMP header and 20 for the IP header: 1446 bytes, AWS's largest MTU for Site-to-Site VPN. The matching largest MSS is 1406. Clamping the MSS on the device makes TCP send segments that fit, so the file copies no longer depend on ICMP messages.",
    "w": [
      "",
      "Jumbo frames don't pass a VPN. AWS limits VPN traffic to 1500 bytes, and the tunnel's own headers leave even less room inside.",
      "The DF flag forbids splitting packets. AWS recommends clearing it on the VPN device, not setting it.",
      "Blocking ICMP also drops the 'fragmentation needed' messages, which makes the black hole worse."
    ],
    "s": "https://docs.aws.amazon.com/vpn/latest/s2svpn/cgw-best-practice.html",
    "from": ["chains-base:chb-11"]
  },
  {
    "id": "chb-12",
    "t": "netdeep",
    "topics": ["netdeep"],
    "roles": ["support"],
    "imp": {"support": "less"},
    "q": "VPC A (10.10.0.0/16) can't reach VPC B (10.20.0.0/16) through a transit gateway. Read the exhibit. What is missing?",
    "x": "Attachment of VPC A: associated with tgw-rtb-A\ntgw-rtb-A routes:\n  10.10.0.0/16   attachment A   propagated\n\nAttachment of VPC B: associated with tgw-rtb-B\n  propagates its range only to tgw-rtb-B",
    "o": [
      "A route for 10.20.0.0/16 in tgw-rtb-A: propagate B's attachment to it, or add a static route",
      "B's attachment must also be associated with tgw-rtb-A",
      "A blackhole route for 10.20.0.0/16 in tgw-rtb-B",
      "A VPC peering connection between A and B"
    ],
    "a": [0],
    "e": "Traffic from A uses the route table that A's attachment is associated with, tgw-rtb-A, and that table knows only A's own range. B's attachment propagates only to tgw-rtb-B. Propagate B into tgw-rtb-A, or add a static route there. Then check the way back: tgw-rtb-B needs A's range, and both VPC route tables need routes to the transit gateway.",
    "w": [
      "",
      "An attachment can be associated with only one route table. Propagation is what can go to many.",
      "A blackhole route drops matching traffic. It would not help.",
      "The transit gateway already connects the two VPCs. The route in tgw-rtb-A is what is missing."
    ],
    "s": "https://docs.aws.amazon.com/vpc/latest/tgw/how-transit-gateways-work.html",
    "from": ["chains-base:chb-12"]
  },
  {
    "id": "chb-13",
    "t": "netdeep",
    "topics": ["netdeep"],
    "roles": ["support"],
    "imp": {"support": "more"},
    "q": "Office DNS servers forward internal.example.com to an inbound Route 53 Resolver endpoint. Most lookups work, but names with large answers fail, and the office log shows the retry over TCP timing out. The endpoint's security group allows UDP 53 from the office. What is the fix?",
    "o": [
      "Also allow TCP port 53 from the office in the endpoint's security group",
      "Raise the endpoint's limit of queries per second",
      "Add an outbound Resolver endpoint",
      "Lower the TTL of the records"
    ],
    "a": [0],
    "e": "DNS uses UDP for most answers and TCP when an answer is too large. AWS says the security group of an inbound endpoint must allow TCP and UDP on port 53. With UDP only, small answers work, and the TCP retries for large answers time out.",
    "w": [
      "",
      "A limit would drop queries at random under load, not exactly the large answers that need TCP.",
      "An outbound endpoint sends queries from the VPC out to other DNS servers. Here the queries come in from the office.",
      "The TTL decides how long answers are cached. It does not change how they travel."
    ],
    "s": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver-forwarding-inbound-queries-values.html",
    "from": ["chains-base:chb-13"]
  },
  {
    "id": "chb-14",
    "t": "linux",
    "topics": ["linux"],
    "roles": ["support"],
    "imp": {"support": "more"},
    "q": "After a reboot for kernel patches, an EC2 instance doesn't answer SSH. Its system status check passes, and its instance status check fails. What should you look at first, before you change anything?",
    "o": [
      "The system log (console output) and the console screenshot",
      "Stop and start the instance to move it to a new host",
      "Open port 22 to 0.0.0.0/0 in the security group",
      "Wait for AWS to repair the host"
    ],
    "a": [0],
    "e": "A failed instance check with a passed system check points inside the instance. AWS says the console output is useful for kernel problems and service settings that stop an instance before its SSH daemon starts. The screenshot shows the screen right now, such as a kernel panic or emergency mode.",
    "w": [
      "",
      "A stop and start helps when the system check fails, which is a problem of the host. Here the host is fine.",
      "SSH worked before the reboot with the same rules, and opening port 22 to everyone adds risk without finding the cause.",
      "The passed system check says the host is fine. The problem is inside the instance, so AWS won't fix it."
    ],
    "s": "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/troubleshoot-unreachable-instance.html",
    "from": ["chains-base:chb-14"]
  },
  {
    "id": "chb-15",
    "t": "linux",
    "topics": ["linux"],
    "roles": ["support"],
    "imp": {"support": "less"},
    "q": "An admin turned on EC2 serial console access for the account and made a Linux user with a password. The serial console still can't connect to a running t2.micro instance. Why?",
    "o": [
      "The serial console works only on instances built on the Nitro System, and T2 is not one of them",
      "The instance must be stopped first",
      "The security group must allow port 23",
      "The serial console needs an Elastic IP address"
    ],
    "a": [0],
    "e": "AWS supports the serial console on virtualized instances built on the Nitro System and on most bare metal instances. T2 is not in AWS's list of Nitro instance types. A Nitro type such as T3 can use it.",
    "w": [
      "",
      "The instance must be running for the serial console, and this one is.",
      "The serial console does not go through the instance's network, so security groups don't apply to it.",
      "The serial console does not use the instance's network or its addresses."
    ],
    "s": "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-serial-console-prerequisites.html",
    "from": ["chains-base:chb-15"]
  },
  {
    "id": "chb-16",
    "t": "linux",
    "topics": ["linux"],
    "roles": ["support"],
    "imp": {"support": "less"},
    "q": "An admin stopped an instance, changed its user data script to install a missing package, and started it. The package is still missing. What is the most likely reason?",
    "o": [
      "By default, user data scripts run only at the first boot after launch",
      "User data changes take effect only after a reboot, not after a start",
      "The script is over the 16 KB limit",
      "The instance needs an IAM role to read its user data"
    ],
    "a": [0],
    "e": "AWS says user data scripts and cloud-init directives run by default only during the first boot after launch. After you change the user data of a stopped instance and start it, the new user data is visible, but the scripts are not run. Run the steps with Systems Manager or by hand, or set cloud-init to run the script at every boot.",
    "w": [
      "",
      "A reboot does not run the script again either. By default it runs only at the first boot.",
      "AWS limits user data to 16 KB, so a larger script could not have been saved.",
      "The instance reads its user data from the instance metadata service, which needs no IAM role."
    ],
    "s": "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/user-data.html",
    "from": ["chains-base:chb-16"]
  },
  {
    "id": "chb-17",
    "t": "aws-core",
    "topics": ["aws-core"],
    "roles": ["support"],
    "imp": {"support": "less"},
    "q": "Five minutes after launching a Windows instance from an AWS Windows image, a customer runs `aws ec2 get-password-data` and gets an empty PasswordData. Their key pair file is the right one. What do you tell them?",
    "o": [
      "The password may not be ready yet; AWS recommends waiting up to 15 minutes after launch",
      "The key pair is wrong, because a wrong key returns an empty string",
      "Windows instances never get a password; use Session Manager instead",
      "Open port 3389, so that AWS can send the password"
    ],
    "a": [0],
    "e": "EC2Launch, on Windows Server 2016 and later, or the older EC2Config service makes the Administrator password at boot, usually only at the first launch. AWS says this can take a few minutes, that an empty string comes back until it is ready, and that you should wait up to 15 minutes after launch before you try.",
    "w": [
      "",
      "The private key only unlocks the password on your side. An empty PasswordData means that no password is ready yet.",
      "EC2Launch or EC2Config makes an Administrator password at boot on AWS's Windows images.",
      "The password is made inside the instance and read through the EC2 API. Remote Desktop is not involved."
    ],
    "s": "https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_GetPasswordData.html",
    "from": ["chains-base:chb-17"]
  }
]);

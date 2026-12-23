// Follow-up chains for the Amazon Support Engineer II technical interviews (opening question, deeper follow-ups, short answers). Written 2026-12-23; the research note is research/43.
// AWS-only chains: VPC routing and firewalls, hybrid networks, a web request on AWS, and an EC2 instance that can't be reached.
// The general chains (URL, DNS, TCP, TLS, Linux) are in the interview guides; these sections link to them by title.
window.GUIDE = (window.GUIDE || []).concat([
  {
    "id": "sup-ch-route",
    "title": "Follow-up chains: VPC routing, firewalls, NAT and endpoints",
    "roles": ["support"],
    "topics": ["netdeep", "networking"],
    "order": 2.1,
    "from": "support-chains-base:sup-ch-route",
    "sub": "Five AWS chains: an opening question, a 60-second answer, and the follow-ups an interviewer asks next, each one deeper.",
    "when": "40 minutes, out loud",
    "tag": "<span class=\"tag src-amazon\">Verified</span>",
    "sources": 25,
    "drill": true,
    "html": `
      <div class="card">
        <div class="callout">
          <span class="label">In one minute</span>
          <ul>
            <li>A route table takes the most specific route that matches: a /24 wins over a /16. For addresses inside the VPC's own range, the local route is used, unless a route for a whole subnet's range sends them to a NAT gateway, a network interface or a Gateway Load Balancer endpoint for inspection, or the local route's target was replaced.</li>
            <li>A security group is stateful: when it lets a request in, the reply may go out. A network ACL is stateless: the reply needs its own rule, for ports 1024 to 65535.</li>
            <li>In a flow log, ACCEPT on the request and REJECT on the reply points at the network ACL.</li>
            <li>A private subnet reaches the internet through a NAT gateway. The NAT gateway itself sits in a public subnet, which has a route to an internet gateway.</li>
            <li>A public IPv4 address from the AWS pool changes at every stop and start. An Elastic IP address does not.</li>
          </ul>
        </div>
        <p>Read first: <a href="interview.html?guide=network#t-route">Route tables</a>, <a href="interview.html?guide=network#t-sgnacl">Security groups and network ACLs</a>, <a href="interview.html?guide=network#t-natgw">NAT gateway</a>, <a href="interview.html?guide=network#t-igw">Internet gateway</a>, <a href="interview.html?guide=network#t-gwe">Gateway endpoints for S3 and DynamoDB</a> and <a href="interview.html?guide=network#t-ife">Interface endpoints and PrivateLink</a>. The subjects are <a href="subject.html?id=vpc">VPC: subnets, route tables and gateways</a>, <a href="subject.html?id=firewalls">Security groups, network ACLs and flow logs</a> and <a href="subject.html?id=endpoints">Reach AWS services without the internet</a>.</p>
        <p class="small muted">How to use a chain: say the 60-second answer out loud. Then read each follow-up question, answer it out loud, and only then open it. Each follow-up goes one step deeper, the way an interviewer keeps asking. These chains cover only what is special to AWS. For the general parts of the path, see <a href="interview.html?guide=network#t-open">What happens when you open a website</a>, <a href="interview.html?guide=network#t-handshake">The TCP handshake</a> and <a href="interview.html?guide=network#t-tcpudp">TCP and UDP</a>.</p>
      </div>

      <div class="card" data-imp="more">
        <h3 style="margin-top:0">Route tables and the longest prefix <span class="tier tier-more">More important</span></h3>
        <p class="small muted"><b>More important.</b> Routing sits under every case where something can't be reached. Only 1 of the counted Amazon support interview reports names the VPC, but the reports are short summaries, and a low count does not show that a topic is untested.</p>
        <div class="callout">
          <span class="label">Say it in about 90 seconds</span>
          <p><b>One subnet sends traffic for the office the wrong way. How does a VPC decide where a packet goes?</b></p>
          <p>Every subnet uses one route table. If nobody linked a table to the subnet, it uses the VPC's main route table. For each packet, AWS looks at the destination address and takes the most specific route that matches it, the one with the longest prefix. So a route for 10.20.5.0/24 wins over a route for 10.20.0.0/16, and both win over 0.0.0.0/0, which matches every address. Addresses inside the VPC's own range follow the local route, unless a route for a whole subnet's range sends them through an inspection appliance, or the local route's target was replaced. Only when two routes have exactly the same prefix does the kind of route matter: a static route, which a person or a tool added, wins over a propagated route, which was learned from a VPN or Direct Connect. So I first find the table that this subnet really uses, and then I read it with the destination address in mind.</p>
        </div>
        <details class="model"><summary>Follow-up 1: "Two routes match: 10.20.0.0/16 to a peering connection, and 10.20.5.0/24 to the virtual private gateway. Where does a packet for 10.20.5.10 go, and how do you check it?"</summary>
          <p>It goes to the virtual private gateway, because /24 is a longer prefix than /16. The length of the prefix decides first. The kind of route only breaks a tie. To see the table that the subnet really uses, I ask for it by the subnet's ID. If the answer is empty, the subnet has no table of its own, and it uses the main route table.</p>
          <pre class="exhibit">$ aws ec2 describe-route-tables --filters Name=association.subnet-id,Values=subnet-0abc \\
    --query "RouteTables[].Routes[].[DestinationCidrBlock,GatewayId,VpcPeeringConnectionId,Origin,State]" --output text
10.0.0.0/16     local       None        CreateRouteTable            active
10.20.0.0/16    None        pcx-0aa11   CreateRoute                 active
10.20.5.0/24    vgw-0bb22   None        EnableVgwRoutePropagation   active</pre>
          <p>The Origin column says who made each route: CreateRouteTable is the local route that came with the table, CreateRoute was added by hand or by a tool, and EnableVgwRoutePropagation was learned through route propagation. The State column is active or blackhole. Blackhole means the target is gone, for example a gateway that is no longer attached.</p>
        </details>
        <details class="model"><summary>Follow-up 2: "The route to the peered VPC is right, and the connection still times out. What next?"</summary>
          <p>A route works in one direction only. The other VPC needs its own route back to my range, through the same peering connection, in the route table of the subnet where the server runs. If that route is missing, the request arrives and the reply goes nowhere. Then I check the security groups and the network ACLs on both sides.</p>
          <pre class="exhibit">$ aws ec2 describe-route-tables --filters Name=vpc-id,Values=vpc-0other \\
    --query "RouteTables[].Routes[?DestinationCidrBlock=='10.0.0.0/16']"
[
    []
]</pre>
          <p>An empty list means that no route table in the other VPC has a route back to 10.0.0.0/16. A route with the state blackhole would mean that the peering connection it names no longer works.</p>
        </details>
        <details class="model"><summary>Follow-up 3: "The office uses 10.0.8.0/24, which is inside the VPC's range 10.0.0.0/16, and the VPN propagates it. Why does traffic for it never reach the office?"</summary>
          <p>AWS prefers the VPC's local route over a propagated route that overlaps it, even when the propagated route is more specific. So packets for 10.0.8.0/24 stay inside the VPC. Routes can't fix overlapping ranges. The real fix is to give the networks ranges that don't overlap.</p>
          <pre class="exhibit">$ aws ec2 describe-vpcs --vpc-ids vpc-0abc --query "Vpcs[].CidrBlockAssociationSet[].CidrBlock" --output text
10.0.0.0/16</pre>
          <p>Compare this list with the office's ranges. Any office range inside 10.0.0.0/16 can't be reached from this VPC.</p>
        </details>
        <p class="small"><b>Key terms:</b> <b>prefix</b> (the /16 in 10.20.0.0/16: how many leading bits of the address are fixed; a bigger number means a smaller, more specific range), <b>longest prefix match</b> (the rule that the most specific matching route wins), <b>main route table</b> (the table that a subnet uses when no table was linked to it), <b>propagated route</b> (a route that the virtual private gateway learned and added by itself), <b>blackhole</b> (a route whose target no longer exists, so its packets are dropped).</p>
        <p class="small muted">Sources: <a href="https://docs.aws.amazon.com/vpc/latest/userguide/route-tables-priority.html" target="_blank" rel="noopener">AWS, route priority</a>, <a href="https://docs.aws.amazon.com/vpc/latest/userguide/RouteTables.html" target="_blank" rel="noopener">AWS, route table concepts</a>, <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_Route.html" target="_blank" rel="noopener">AWS, the Route fields Origin and State</a>, <a href="https://docs.aws.amazon.com/vpn/latest/s2svpn/vpn-route-priority.html" target="_blank" rel="noopener">AWS, VPN route priority</a>.</p>
      </div>

      <div class="card" data-imp="more">
        <h3 style="margin-top:0">Security groups against network ACLs <span class="tier tier-more">More important</span></h3>
        <p class="small muted"><b>More important.</b> 1 counted report asks about stateful and stateless firewalls, and none names security groups against network ACLs. But every reachability case on AWS passes these two filters, so a question about a timeout leads to them.</p>
        <div class="callout">
          <span class="label">Say it in 60 seconds</span>
          <p><b>Requests reach a web server in a VPC, but the clients never get an answer. Which firewall do you suspect, and why?</b></p>
          <p>AWS has two firewalls, and they treat replies differently. A security group belongs to a network interface. It is stateful: it remembers each connection, so when it lets a request in, the reply may go out without its own rule. A network ACL belongs to a subnet. It is stateless: it checks every packet on its own, in each direction, from the lowest rule number up, and the first rule that matches decides. So the reply needs its own outbound rule. The reply goes to the client's port, which the client picked from its range of ephemeral ports, the short-lived ports for outgoing connections. If requests arrive and replies are lost, I suspect a network ACL that allows port 443 in but has no outbound rule for ports 1024 to 65535.</p>
        </div>
        <details class="model"><summary>Follow-up 1: "Why 1024 to 65535? Linux uses a smaller range."</summary>
          <p>The client chooses the port, not the server, and the client can be any system. A Linux client uses 32768 to 60999 by default; AWS's page still gives 61000, the default of older kernels such as Linux 4.1. Windows Server 2008 and later use 49152 to 65535. Elastic Load Balancing, NAT gateways and Lambda use 1024 to 65535. Because you don't control the clients, AWS suggests that the reply rule allows 1024 to 65535. To block one port in that range, add a deny rule with a lower number, so that it is checked first.</p>
          <pre class="exhibit">$ cat /proc/sys/net/ipv4/ip_local_port_range
32768	60999</pre>
          <p>As a client, this Linux machine picks its source ports from this range. A server's network ACL must allow replies to all of them.</p>
        </details>
        <details class="model"><summary>Follow-up 2: "How do you prove which firewall dropped the reply?"</summary>
          <p>With a flow log on the server's network interface. Each record shows the source, the destination, the ports, the protocol, and ACCEPT or REJECT. If the request is ACCEPT and the reply in the other direction is REJECT, the security group let the reply out, so the network ACL stopped it. If there is only one record, a REJECT for the request, the request itself was stopped, by the security group or by the network ACL.</p>
          <pre class="exhibit">version account-id   interface   source        destination   src-port dst-port protocol packets bytes start end action status
2 123456789012 eni-0abc12 198.51.100.7 10.0.1.25 50432 443 6 5 420 1766480000 1766480060 ACCEPT OK
2 123456789012 eni-0abc12 10.0.1.25 198.51.100.7 443 50432 6 4 3120 1766480000 1766480060 REJECT OK</pre>
          <p>Protocol 6 is TCP. The first line is the request to port 443. The second line is the reply to the client's port 50432, and it was rejected.</p>
        </details>
        <details class="model"><summary>Follow-up 3: "You removed the SSH rule from the security group, but an open SSH session keeps working. Why, and how do you cut it now?"</summary>
          <p>A security group tracks connections. When you change a rule, the tracked connections that already exist are not cut. They go on until they time out. AWS says that to stop traffic at once, you use a network ACL, so I add a deny rule for that source with a low rule number. There is one exception. If the rule allowed everything in (0.0.0.0/0) and the group allows all traffic out, AWS does not track that flow, and removing the rule cuts it at once. ICMP is always tracked.</p>
          <pre class="exhibit">$ ss -tn state established '( sport = :22 )'
Recv-Q  Send-Q  Local Address:Port  Peer Address:Port
0       0       10.0.1.25:22        203.0.113.9:51544</pre>
          <p>The session is still listed as established on the server. The change to the security group did not touch it.</p>
        </details>
        <p class="small"><b>Key terms:</b> <b>stateful</b> (remembers connections and lets their replies through), <b>stateless</b> (judges each packet alone), <b>ephemeral port</b> (a short-lived port that a client takes for one outgoing connection), <b>flow log</b> (a record of the traffic of a network interface, with ACCEPT or REJECT), <b>connection tracking</b> (the security group's memory of open connections).</p>
        <p class="small muted">Sources: <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/security-group-connection-tracking.html" target="_blank" rel="noopener">AWS, security group connection tracking</a>, <a href="https://docs.aws.amazon.com/vpc/latest/userguide/custom-network-acl.html" target="_blank" rel="noopener">AWS, network ACL rules and ephemeral ports</a>, <a href="https://docs.aws.amazon.com/vpc/latest/userguide/flow-logs-records-examples.html" target="_blank" rel="noopener">AWS, flow log record examples</a>, <a href="https://docs.kernel.org/networking/ip-sysctl.html" target="_blank" rel="noopener">Linux kernel, ip_local_port_range</a>, <a href="https://github.com/torvalds/linux/blob/v4.1/Documentation/networking/ip-sysctl.txt" target="_blank" rel="noopener">Linux 4.1 kernel, the older range</a>, <a href="https://man7.org/linux/man-pages/man8/ss.8.html" target="_blank" rel="noopener">ss(8)</a>.</p>
      </div>

      <div class="card" data-imp="more">
        <h3 style="margin-top:0">A private subnet can't download patches <span class="tier tier-more">More important</span></h3>
        <p class="small muted"><b>More important.</b> 1 counted report asks about NAT, and a 2025 guide to the first technical round asks why an instance in a private subnet can reach the internet at all. This chain is the AWS form of that question.</p>
        <div class="callout">
          <span class="label">Say it in 60 seconds</span>
          <p><b>An instance in a private subnet can't download patches. The package manager waits and then times out. Walk me through it.</b></p>
          <p>A private subnet has no route to the internet gateway, so it reaches the internet through a NAT gateway. I follow the packet. First, the private subnet's route table must send 0.0.0.0/0 to the NAT gateway. Second, the NAT gateway itself must sit in a public subnet, whose route table sends 0.0.0.0/0 to an internet gateway. A NAT gateway placed in a private subnet has no way out. Third, the instance's security group must allow the traffic out on port 443 or 80. Fourth, the network ACLs of both subnets must allow the traffic out and the replies back on ports 1024 to 65535. Then I test one real request with curl, because DNS and the port are what the package manager needs.</p>
        </div>
        <details class="model"><summary>Follow-up 1: "All of that looks right. How do you check that the traffic really goes through the NAT gateway?"</summary>
          <p>I trace the path with TCP probes to port 443, because many networks drop the default UDP probes of traceroute. The first hop should be the private address of the NAT gateway. AWS says that if this address is missing from the output, the traffic leaves through another gateway, so another route is taking it. Then I look at the gateway's metrics, as <a href="interview.html?guide=network#t-natgw">NAT gateway</a> describes.</p>
          <pre class="exhibit">$ sudo traceroute -T -p 443 example.com
traceroute to example.com (203.0.113.80), 30 hops max, 60 byte packets
 1  10.0.0.57 (10.0.0.57)  0.412 ms  0.380 ms  0.371 ms
 2  * * *</pre>
          <p>Line 1 is the NAT gateway's private address; compare it with the address in the console. A line of stars means that no hop answered in time, which some routers never do.</p>
        </details>
        <details class="model"><summary>Follow-up 2: "ping 8.8.8.8 fails, but curl to a website works. Is the NAT gateway broken?"</summary>
          <p>No. Ping is ICMP, and a website is TCP. AWS says that for ping through a NAT gateway, the security group must allow ICMP out, and the network ACLs must allow ICMP in and out. Many setups allow only TCP, so ping fails while the web works. And never ping the NAT gateway itself to test it. It does not answer, because it only passes traffic from private subnets to the internet.</p>
          <pre class="exhibit">$ curl -sS -o /dev/null -w '%{http_code}' https://example.com
200</pre>
          <p>A status code proves that DNS, the route, the NAT gateway and port 443 all work.</p>
        </details>
        <details class="model"><summary>Follow-up 3: "Large pings to the internet fail behind the NAT gateway, and small ones work. Why?"</summary>
          <p>AWS says NAT gateways do not support IP fragmentation for TCP or ICMP. A large ping is split into fragments before it leaves the instance, and the NAT gateway drops them. AWS's own example is that <code>ping -s 10000 example.com</code> fails behind a NAT gateway. Normal TCP traffic is not affected, because TCP sends segments that fit the path. An app that must send fragmented packets needs a NAT instance instead.</p>
          <pre class="exhibit">$ ping -c 2 example.com            # replies
$ ping -c 2 -s 10000 example.com   # no replies through a NAT gateway</pre>
          <p>The only difference is the size. The packet of 10,000 bytes can't pass as one piece, and its fragments are dropped.</p>
        </details>
        <p class="small"><b>Key terms:</b> <b>NAT gateway</b> (an AWS service that lets private instances start connections to the internet, using its own public address), <b>public subnet</b> (a subnet whose route table has a route to an internet gateway), <b>private subnet</b> (a subnet without that route), <b>ICMP</b> (the protocol of ping and of network error messages), <b>fragment</b> (one piece of a packet that was too big and was split).</p>
        <p class="small muted">Sources: <a href="https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateway-troubleshooting.html" target="_blank" rel="noopener">AWS, NAT gateway troubleshooting</a>, <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/security-group-rules-reference.html" target="_blank" rel="noopener">AWS, security group rules for ping</a>, <a href="https://man7.org/linux/man-pages/man8/traceroute.8.html" target="_blank" rel="noopener">traceroute(8)</a>, <a href="https://man7.org/linux/man-pages/man8/ping.8.html" target="_blank" rel="noopener">ping(8)</a>.</p>
      </div>

      <div class="card" data-imp="less">
        <h3 style="margin-top:0">Internet gateway and public addresses <span class="tier tier-less">Less important</span></h3>
        <p class="small muted"><b>Less important.</b> No counted report asks it in this form, and <a href="interview.html?guide=network#t-igw">Internet gateway</a> covers the basics. It is still the first check of two often asked cases, the URL path (7 reports) and SSH failure (3 reports).</p>
        <div class="callout">
          <span class="label">Say it in 60 seconds</span>
          <p><b>A web server in a public subnet worked for months. After a stop and start, nobody can reach it. What happened?</b></p>
          <p>First I suspect the address. A public IPv4 address that AWS gave from its pool is released when the instance stops, and the instance gets a new one when it starts. So the DNS record, the customers' allow lists and their bookmarks still point to the old address. A reboot keeps the address; a stop, a hibernation or a termination releases it. For an address that never changes, use an Elastic IP address, or better, put a load balancer or a DNS name in front. If the address is right, I check the rest of the way in: an internet gateway attached to the VPC, a route 0.0.0.0/0 to it in the subnet's route table, then the security group and the network ACL.</p>
        </div>
        <details class="model"><summary>Follow-up 1: "Inside the instance, ip addr shows only 10.0.1.25. Where is the public address?"</summary>
          <p>On the internet gateway, not on the instance. The instance only knows its private address. The internet gateway does one-to-one NAT for it: on the way out it puts in the public address as the source, and on the way in it changes the public destination back to the private address. That is why an instance with no public address can't be reached from the internet, even in a public subnet. To see the public address from inside, ask the instance metadata service.</p>
          <pre class="exhibit">$ TOKEN=$(curl -sX PUT http://169.254.169.254/latest/api/token -H "X-aws-ec2-metadata-token-ttl-seconds: 60")
$ curl -s -H "X-aws-ec2-metadata-token: $TOKEN" http://169.254.169.254/latest/meta-data/public-ipv4
198.51.100.44</pre>
          <p>It prints the public address. If the instance has none, you get an error page instead of an address.</p>
        </details>
        <details class="model"><summary>Follow-up 2: "Small pages load from the internet, but large downloads hang. Is anything special to AWS here?"</summary>
          <p>Yes, the packet size. Inside a VPC, current instance types support an MTU of 9001 bytes, called jumbo frames. An internet gateway forwards packets of 1500 bytes at most. Normally the sender learns this through path MTU discovery: a router sends back an ICMP message, "fragmentation needed", and the sender sends smaller packets. AWS says the instance gets this message when the connection is tracked or untracked by the security group, or when the security group allows ICMP in. But a network ACL that denies ICMP still drops it. Then large packets vanish and the transfer hangs. That is a path MTU black hole. The fix is to allow that ICMP message, or to use an MTU of 1500 for traffic to the internet, which AWS recommends.</p>
          <pre class="exhibit">$ ip link show ens5 | head -1
2: ens5: &lt;BROADCAST,MULTICAST,UP,LOWER_UP&gt; mtu 9001 qdisc mq state UP mode DEFAULT group default qlen 1000
$ tracepath -n example.com | tail -1
     Resume: pmtu 1500 hops 12 back 12</pre>
          <p>The interface sends up to 9001 bytes, but the path to the internet carries only 1500.</p>
        </details>
        <p class="small"><b>Key terms:</b> <b>internet gateway</b> (the door between a VPC and the internet), <b>public IPv4 address</b> (an address from AWS's pool, reachable from the internet, not kept across a stop), <b>Elastic IP address</b> (a public address that stays in your account until you release it), <b>one-to-one NAT</b> (swapping one private address for one public address), <b>jumbo frame</b> (a packet bigger than 1500 bytes, up to 9001 inside a VPC), <b>path MTU discovery</b> (how a host learns the largest packet that fits the whole path).</p>
        <p class="small muted">Sources: <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-instance-addressing.html" target="_blank" rel="noopener">AWS, public IPv4 addresses</a>, <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-reboot.html" target="_blank" rel="noopener">AWS, what a reboot keeps</a>, <a href="https://docs.aws.amazon.com/vpc/latest/userguide/VPC_Internet_Gateway.html" target="_blank" rel="noopener">AWS, internet gateways and NAT</a>, <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/network_mtu.html" target="_blank" rel="noopener">AWS, network MTU and path MTU discovery</a>, <a href="https://www.rfc-editor.org/rfc/rfc2923.html" target="_blank" rel="noopener">RFC 2923, path MTU black holes</a>.</p>
      </div>

      <div class="card" data-imp="more">
        <h3 style="margin-top:0">VPC endpoints, and the bucket policy that locks everyone out <span class="tier tier-more">More important</span></h3>
        <p class="small muted"><b>Less important.</b> No counted report names VPC endpoints. They come up in the deployment area whenever private instances use S3, and AWS warns about the lock-out in this chain.</p>
        <div class="callout">
          <span class="label">Say it in 60 seconds</span>
          <p><b>A team added a bucket policy so that a bucket can only be used through their VPC endpoint. Now everyone gets Access Denied, even in the console. What happened, and how do they get back in?</b></p>
          <p>The policy is a Deny for every request that does not arrive through one VPC endpoint. It uses the condition key aws:SourceVpce, which holds the endpoint's ID. A Deny wins over every Allow. Requests from the console don't come through that endpoint, so the console is denied too. AWS warns that such a policy can block all access to the bucket, for example when the endpoint ID in it is wrong. To get back in, the root user of the account that owns the bucket can still read, replace and delete the bucket policy, even when the policy denies it. Then I write the policy again with the right endpoint ID, and test it from an instance in the VPC.</p>
        </div>
        <details class="model"><summary>Follow-up 1: "Gateway endpoint or interface endpoint for S3: what is the difference?"</summary>
          <p>A gateway endpoint is a route. AWS adds it to the route tables you choose, with a prefix list as the destination; a prefix list is AWS's list of S3 address ranges. It costs nothing extra, but it works only for traffic from inside that VPC. Resources on the other side of a VPN, a peering connection, a transit gateway or Direct Connect can't use it. An interface endpoint is a network interface with a private address in your subnet and a security group. It costs extra, but the office can reach it.</p>
          <pre class="exhibit">$ aws ec2 describe-vpc-endpoints --query "VpcEndpoints[].[VpcEndpointId,VpcEndpointType,ServiceName]" --output text
vpce-0abc123   Gateway     com.amazonaws.us-east-1.s3
vpce-0def456   Interface   com.amazonaws.us-east-1.sqs</pre>
          <p>The second column shows the type of each endpoint, and the third the service it leads to.</p>
        </details>
        <details class="model"><summary>Follow-up 2: "The gateway endpoint exists, but one private instance still times out on S3."</summary>
          <p>Then that instance's subnet probably uses a route table that was not chosen for the endpoint. Instances in subnets without the endpoint route use the public S3 addresses, which needs a NAT gateway. I also check the security group: if its outbound rules are limited, it needs port 443 to the S3 prefix list. A network ACL can't name a prefix list, so it needs the S3 address ranges themselves. And a bucket in another Region never uses the endpoint, because a prefix list covers one Region.</p>
          <pre class="exhibit">$ aws ec2 describe-route-tables --filters Name=association.subnet-id,Values=subnet-0abc \\
    --query "RouteTables[].Routes[?DestinationPrefixListId].[DestinationPrefixListId,GatewayId]" --output text
pl-0abc1234   vpce-0abc123</pre>
          <p>This line is the endpoint route. If the output is empty, the subnet's route table was not chosen for the endpoint.</p>
        </details>
        <details class="model"><summary>Follow-up 3: "An interface endpoint has private DNS turned on, but the service name still resolves to public addresses."</summary>
          <p>Private DNS needs two settings of the VPC turned on: enableDnsSupport and enableDnsHostnames. The second one is off by default in VPCs that you create. It also works only through the Amazon DNS server of the VPC. If the DHCP options send instances to your own DNS server, that server must forward these names to the Amazon DNS server, at the base of the VPC's range plus two.</p>
          <pre class="exhibit">$ aws ec2 describe-vpc-attribute --vpc-id vpc-0abc --attribute enableDnsHostnames
{
    "VpcId": "vpc-0abc",
    "EnableDnsHostnames": {
        "Value": false
    }
}</pre>
          <p>false is the cause here. After you turn it on, <code>dig +short sqs.us-east-1.amazonaws.com</code> from an instance in the VPC returns private addresses.</p>
        </details>
        <p class="small"><b>Key terms:</b> <b>VPC endpoint</b> (a private way from a VPC to an AWS service), <b>prefix list</b> (a named list of address ranges, here those of S3), <b>aws:SourceVpce</b> (the policy condition that names the endpoint a request came through), <b>explicit deny</b> (a Deny statement, which wins over any Allow), <b>private DNS</b> (DNS names that resolve to the endpoint's private addresses inside the VPC).</p>
        <p class="small muted">Sources: <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/example-bucket-policies-vpc-endpoint.html" target="_blank" rel="noopener">AWS, bucket policies for VPC endpoints</a>, <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_DeleteBucketPolicy.html" target="_blank" rel="noopener">AWS, DeleteBucketPolicy and the root user</a>, <a href="https://docs.aws.amazon.com/vpc/latest/privatelink/vpc-endpoints-s3.html" target="_blank" rel="noopener">AWS, gateway endpoints for S3</a>, <a href="https://docs.aws.amazon.com/vpc/latest/privatelink/gateway-endpoints.html" target="_blank" rel="noopener">AWS, gateway endpoint routing</a>, <a href="https://docs.aws.amazon.com/vpc/latest/privatelink/privatelink-access-aws-services.html" target="_blank" rel="noopener">AWS, private DNS for interface endpoints</a>, <a href="https://docs.aws.amazon.com/vpc/latest/userguide/AmazonDNS-concepts.html" target="_blank" rel="noopener">AWS, the Amazon DNS server</a>, <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/hosted-zone-private-considerations.html" target="_blank" rel="noopener">AWS, custom DNS servers and private zones</a>.</p>
      </div>
    `
  },
  {
    "id": "sup-ch-hybrid",
    "title": "Follow-up chains: VPN, Transit Gateway and hybrid DNS",
    "roles": ["support"],
    "topics": ["netdeep"],
    "order": 2.2,
    "from": "support-chains-base:sup-ch-hybrid",
    "sub": "Four AWS chains for networks that join the office to AWS: a tunnel that carries nothing, packet size, transit gateway routes, and DNS in both directions.",
    "when": "35 minutes, out loud",
    "tag": "<span class=\"tag src-amazon\">Verified</span>",
    "sources": 16,
    "drill": true,
    "html": `
      <div class="card">
        <div class="callout">
          <span class="label">In one minute</span>
          <ul>
            <li>A tunnel that is UP only proves that both sides agreed on keys. Traffic also needs routes and firewall rules on both sides.</li>
            <li>TunnelDataIn counts the bytes AWS received from the office. TunnelDataOut counts the bytes AWS sent to the office. See which one stays flat.</li>
            <li>Site-to-Site VPN carries packets of up to 1446 bytes, with TCP segments of up to 1406 bytes. Other settings make them smaller. Clamp the MSS on the office device.</li>
            <li>The office can't use a private hosted zone over the VPN by itself. It needs an inbound Resolver endpoint and a forwarding rule on the office DNS server.</li>
          </ul>
        </div>
        <p>Read first: <a href="interview.html?guide=network#t-up">The tunnel is up, but no traffic flows</a>, <a href="interview.html?guide=network#t-s2s">Site-to-Site VPN</a>, <a href="interview.html?guide=network#t-mtu">MTU and fragmentation</a>, <a href="interview.html?guide=network#t-tgw">Transit Gateway, compared with peering</a>, <a href="interview.html?guide=network#t-phz">Private hosted zones</a> and <a href="interview.html?guide=network#t-res">Route 53 VPC Resolver endpoints</a>. The subject is <a href="subject.html?id=hybrid">Connected networks: peering, VPN, Direct Connect</a>.</p>
        <p class="small muted">Say the 60-second answer out loud first. Then answer each follow-up out loud before you open it. For DNS in general, see <a href="interview.html?guide=network#t-dns">DNS: from a name to an address</a>.</p>
      </div>

      <div class="card" data-imp="more">
        <h3 style="margin-top:0">A VPN that is up but carries nothing <span class="tier tier-more">More important</span></h3>
        <p class="small muted"><b>More important.</b> Only 1 counted report names VPN and BGP. The reports are short summaries, so that does not show the topic is untested, and every question about connecting an office ends at this case.</p>
        <div class="callout">
          <span class="label">Say it in 60 seconds</span>
          <p><b>A customer's Site-to-Site VPN shows UP, but servers in the office can't reach the VPC. Where do you look?</b></p>
          <p>UP only proves that the two sides agreed on keys and built the tunnel. Traffic also needs routes and firewall rules, in both directions. I start with the tunnel's metrics in CloudWatch. TunnelDataIn counts the bytes that AWS received from the office through the tunnel. TunnelDataOut counts the bytes that AWS sent to the office. If In rises and Out stays flat, requests arrive and answers don't go back. Then I look at the AWS side: the VPC route table needs a route to the office's range with the virtual private gateway as the target, added by hand or propagated, and the security group and the network ACL must allow the traffic. If In stays flat, the office device does not send into the tunnel, so I look at its routes and at what it is set to encrypt.</p>
        </div>
        <details class="model"><summary>Follow-up 1: "One office subnet works and another doesn't. Why?"</summary>
          <p>AWS sends traffic into the VPN only for address ranges that the virtual private gateway knows. It learns them from the static routes of the VPN connection, or from BGP, the routing protocol that the office device uses to announce its ranges. If 192.168.20.0/24 is missing from that list, AWS has no route for it, and replies for it go nowhere. With static routing, add the range to the VPN connection. With BGP, the office device must announce it.</p>
          <pre class="exhibit">$ aws ec2 describe-vpn-connections --vpn-connection-ids vpn-0abc \\
    --query "VpnConnections[].VgwTelemetry[].[OutsideIpAddress,Status,AcceptedRouteCount]" --output text
203.0.113.10   UP     1
203.0.113.11   UP     1</pre>
          <p>AcceptedRouteCount is the number of routes that each tunnel accepted. With BGP, 1 means the office announces one range, so the second subnet is missing. With static routing, read the Routes list of the same answer instead.</p>
        </details>
        <details class="model"><summary>Follow-up 2: "It works, then breaks for some minutes without any change. What could it be?"</summary>
          <p>Both tunnels may be up, and AWS chooses one of them as its main way out. AWS says this choice can change, for example during maintenance on a tunnel endpoint. If the office firewall accepts replies only on the tunnel it used to send, connections break when AWS answers on the other one. AWS strongly recommends that you configure both tunnels and allow asymmetric routing, which means that traffic may come back on a different tunnel than it left on.</p>
          <pre class="exhibit">$ aws cloudwatch get-metric-statistics --namespace AWS/VPN --metric-name TunnelDataOut \\
    --dimensions Name=TunnelIpAddress,Value=203.0.113.10 --statistics Sum --period 300 \\
    --start-time 2026-12-23T08:00:00Z --end-time 2026-12-23T10:00:00Z</pre>
          <p>Run it for each tunnel address. If the bytes moved from one tunnel to the other at the time of the break, the office device did not accept the switch.</p>
        </details>
        <details class="model"><summary>Follow-up 3: "TunnelDataIn shows a few bytes even at night. Does that prove traffic arrives?"</summary>
          <p>No. AWS says these metrics can show traffic even when a tunnel is down, because of regular status checks and background ARP and BGP messages. So I don't trust small numbers. I start a steady test from the office, such as one ping a second to one server, and watch the number rise above its normal level. Then a flow log on the server's network interface shows whether the test packets arrive.</p>
          <pre class="exhibit">office$ ping -i 1 10.0.1.25</pre>
          <p>Leave it running for a few minutes. TunnelDataIn should rise by a steady amount, and the server's flow log should list the packets from the office address.</p>
        </details>
        <p class="small"><b>Key terms:</b> <b>Site-to-Site VPN</b> (an encrypted connection over the internet between an office and a VPC, made of two tunnels), <b>virtual private gateway</b> (the AWS end of the VPN, attached to the VPC), <b>BGP</b> (a routing protocol: each side announces the ranges it can reach), <b>static routing</b> (ranges typed in by hand), <b>asymmetric routing</b> (a reply that takes a different path than the request).</p>
        <p class="small muted">Sources: <a href="https://docs.aws.amazon.com/vpn/latest/s2svpn/monitoring-cloudwatch-vpn.html" target="_blank" rel="noopener">AWS, VPN metrics</a>, <a href="https://docs.aws.amazon.com/vpn/latest/s2svpn/vpn-route-priority.html" target="_blank" rel="noopener">AWS, VPN route priority and tunnels</a>, <a href="https://docs.aws.amazon.com/vpn/latest/s2svpn/vpn-static-dynamic.html" target="_blank" rel="noopener">AWS, static and dynamic routing</a>, <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_VgwTelemetry.html" target="_blank" rel="noopener">AWS, VgwTelemetry</a>.</p>
      </div>

      <div class="card" data-imp="more">
        <h3 style="margin-top:0">MTU and MSS across a VPN <span class="tier tier-more">More important</span></h3>
        <p class="small muted"><b>More important.</b> 3 counted reports name MTU and MSS. The case below, where small packets pass and large ones don't, is how a size problem looks to a customer.</p>
        <div class="callout">
          <span class="label">Say it in 60 seconds</span>
          <p><b>Over the VPN, ping and SSH work, but file copies and some web pages hang. What do you suspect?</b></p>
          <p>That is the picture of a packet size problem: small packets pass, large ones are lost. IPsec wraps every packet in extra headers, so less room is left inside the tunnel. AWS Site-to-Site VPN supports an MTU of 1446 bytes and an MSS of 1406 bytes. The MTU is the largest packet; the MSS is the largest piece of TCP data in one packet. A host that sends 1500-byte packets with the "don't fragment" flag depends on an ICMP message that says "fragmentation needed". If a firewall drops that message, the host never learns, and the connection stalls. That is a path MTU black hole. The fix is to clamp the MSS on the customer's VPN device to 1406 or less, so that TCP never sends packets too big for the tunnel.</p>
        </div>
        <details class="model"><summary>Follow-up 1: "How do you measure the largest packet that fits?"</summary>
          <p>With ping and the "don't fragment" flag. The size you give ping is only the data. Add 8 bytes for the ICMP header and 20 for the IP header. So <code>-s 1418</code> makes a packet of 1446 bytes. If 1418 passes and 1419 does not, the largest packet on the path is 1446 bytes. tracepath finds the same number by itself.</p>
          <pre class="exhibit">$ ping -c 1 -M do -s 1418 10.0.1.25
1426 bytes from 10.0.1.25: icmp_seq=1 ttl=62 time=11.8 ms
$ ping -c 1 -M do -s 1419 10.0.1.25
(no reply: too big for the tunnel, and the ICMP message did not come back)</pre>
          <p>1426 is the 1418 bytes of data plus the 8-byte ICMP header. <code>-M do</code> sets the "don't fragment" flag, so nothing on the way may split the packet.</p>
        </details>
        <details class="model"><summary>Follow-up 2: "Why does AWS give smaller numbers for some tunnels?"</summary>
          <p>The extra headers depend on the encryption settings and on NAT traversal. NAT traversal wraps the encrypted packet in UDP, so that it can pass a NAT device on the office side. AWS lists the values. With AES-GCM-16 and no NAT traversal: 1446 and 1406. With AES-GCM-16 and NAT traversal: 1438 and 1398. With AES-CBC and SHA-1 or SHA2-256: 1438 and 1398 without NAT traversal, 1422 and 1382 with it. The smallest in the table is 1406 and 1366, for AES-CBC with SHA2-512 and NAT traversal. So the right MSS depends on the tunnel's settings.</p>
          <pre class="exhibit">$ sudo tcpdump -nn -c 3 -i ens5 'tcp[tcpflags] &amp; tcp-syn != 0 and src net 192.168.10.0/24'
IP 192.168.10.20.51022 &gt; 10.0.1.25.443: Flags [S], seq 1849932, win 64240, options [mss 1366,sackOK,TS val 1 ecr 0,nop,wscale 7], length 0</pre>
          <p>This shows the MSS that each new connection from the office announces in its first packet. After the office device clamps it, you see the smaller value here.</p>
        </details>
        <details class="model"><summary>Follow-up 3: "AWS also says to fragment before encryption and to clear the 'don't fragment' flag. Why?"</summary>
          <p>If a packet is too big for the tunnel, it must be split somewhere. AWS recommends that the office device splits it before it encrypts it, to avoid lower performance; AWS then puts the pieces back together before it forwards them. Clearing the "don't fragment" flag lets the device do that even for hosts that set the flag. AWS's reason is that some applications don't handle the ICMP messages that would otherwise ask them to send smaller packets.</p>
          <pre class="exhibit">$ tracepath -n 10.0.1.25 | tail -1
     Resume: pmtu 1446 hops 3 back 3</pre>
          <p>Run it from an office server. A pmtu of 1446 matches AWS's limit for the default settings.</p>
        </details>
        <p class="small"><b>Key terms:</b> <b>MTU</b> (maximum transmission unit: the largest packet a link carries), <b>MSS</b> (maximum segment size: the largest piece of TCP data in one packet, announced in the first packet of a connection), <b>DF flag</b> ("don't fragment": a bit that forbids splitting the packet), <b>path MTU black hole</b> (large packets vanish because the ICMP message about them is dropped), <b>NAT traversal</b> (wrapping IPsec in UDP so it can pass a NAT device), <b>MSS clamping</b> (a device lowers the MSS in passing connections).</p>
        <p class="small muted">Sources: <a href="https://docs.aws.amazon.com/vpn/latest/s2svpn/cgw-best-practice.html" target="_blank" rel="noopener">AWS, customer gateway best practices and the MTU table</a>, <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/network_mtu.html" target="_blank" rel="noopener">AWS, network MTU</a>, <a href="https://www.rfc-editor.org/rfc/rfc2923.html" target="_blank" rel="noopener">RFC 2923</a>, <a href="https://www.rfc-editor.org/rfc/rfc9293.html" target="_blank" rel="noopener">RFC 9293, TCP and the MSS option</a>, <a href="https://www.rfc-editor.org/rfc/rfc3948.html" target="_blank" rel="noopener">RFC 3948, IPsec in UDP</a>, <a href="https://man7.org/linux/man-pages/man8/ping.8.html" target="_blank" rel="noopener">ping(8)</a>.</p>
      </div>

      <div class="card" data-imp="less">
        <h3 style="margin-top:0">Transit Gateway route tables <span class="tier tier-less">Less important</span></h3>
        <p class="small muted"><b>Less important.</b> No counted report names Transit Gateway. Customers with many VPCs connect them this way, so know where a route can be missing.</p>
        <div class="callout">
          <span class="label">Say it in 60 seconds</span>
          <p><b>VPC A and VPC B are attached to the same transit gateway, but A can't reach B. Where can the route be missing?</b></p>
          <p>In three places on the way there, and three on the way back. One: the route table of A's subnet needs a route for B's range, with the transit gateway as the target. Two: the transit gateway route table that A's attachment uses needs a route for B's range to B's attachment. Three: on B's side, the subnet's route table needs a route back to A's range through the transit gateway, and the transit gateway route table of B's attachment needs a route to A. A transit gateway is a router with its own route tables. Each attachment, the connection of one VPC or VPN to it, reads exactly one of those tables.</p>
        </div>
        <details class="model"><summary>Follow-up 1: "What is the difference between association and propagation?"</summary>
          <p>Association decides which transit gateway route table is used for traffic that comes in from an attachment. An attachment has exactly one. Propagation decides which tables learn the attachment's ranges: for a VPC, its CIDR blocks; for a VPN with BGP, the routes it learned. An attachment can propagate to many tables. If B's range was never propagated into the table that A uses, and nobody added a static route, that table has no way to B. When a static route and a propagated route have the same destination, the static one wins.</p>
          <pre class="exhibit">$ aws ec2 describe-transit-gateway-attachments --transit-gateway-attachment-ids tgw-attach-0aaa \\
    --query "TransitGatewayAttachments[].Association"
[
    {
        "TransitGatewayRouteTableId": "tgw-rtb-0abc",
        "State": "associated"
    }
]
$ aws ec2 search-transit-gateway-routes --transit-gateway-route-table-id tgw-rtb-0abc \\
    --filters "Name=route-search.exact-match,Values=10.20.0.0/16"</pre>
          <p>The first command names the table that A's attachment reads. The second looks for B's range in that table. An empty list of routes means that the table has no way to B.</p>
        </details>
        <details class="model"><summary>Follow-up 2: "All the routes are there, but instances in one Availability Zone still can't reach B."</summary>
          <p>A VPC attachment has a network interface in one subnet for each Availability Zone that you turn on. AWS says that only resources in zones where the attachment has a subnet can reach the transit gateway. So if the attachment was made with subnets in two zones, instances in a third zone send their packets toward the transit gateway, and the packets are not forwarded.</p>
          <pre class="exhibit">$ aws ec2 describe-transit-gateway-vpc-attachments --transit-gateway-attachment-ids tgw-attach-0aaa \\
    --query "TransitGatewayVpcAttachments[].SubnetIds"
$ aws ec2 describe-subnets --subnet-ids subnet-0abc subnet-0def subnet-0ghi \\
    --query "Subnets[].[SubnetId,AvailabilityZone]" --output text</pre>
          <p>Compare the zones of the attachment's subnets with the zone of the instance's subnet. A zone that is missing from the attachment is the cause.</p>
        </details>
        <details class="model"><summary>Follow-up 3: "Someone added a blackhole route for 10.20.0.0/16. What does it do?"</summary>
          <p>It drops traffic that matches it, on purpose. Teams use it to stop some attachments from reaching a range. The most specific route still wins first, so a route for 10.20.5.0/24 to an attachment is still used for that smaller range.</p>
          <pre class="exhibit">$ aws ec2 search-transit-gateway-routes --transit-gateway-route-table-id tgw-rtb-0abc \\
    --filters "Name=state,Values=blackhole"</pre>
          <p>This lists every blackhole route in the table, so you can see if one of them covers the range that fails.</p>
        </details>
        <p class="small"><b>Key terms:</b> <b>transit gateway</b> (a router in one Region that connects many VPCs and VPNs), <b>attachment</b> (the connection of one VPC, VPN or Direct Connect gateway to it), <b>association</b> (the one route table an attachment reads), <b>propagation</b> (an attachment writing its ranges into route tables), <b>blackhole route</b> (a route that drops matching traffic).</p>
        <p class="small muted">Sources: <a href="https://docs.aws.amazon.com/vpc/latest/tgw/how-transit-gateways-work.html" target="_blank" rel="noopener">AWS, how transit gateways work</a>, <a href="https://docs.aws.amazon.com/vpc/latest/tgw/tgw-route-tables.html" target="_blank" rel="noopener">AWS, transit gateway route tables</a>.</p>
      </div>

      <div class="card" data-imp="more">
        <h3 style="margin-top:0">DNS between the office and the VPC <span class="tier tier-more">More important</span></h3>
        <p class="small muted"><b>More important.</b> DNS is the most counted topic, with 10 reports. A name that works in the VPC but not in the office is the hybrid form of it.</p>
        <div class="callout">
          <span class="label">Say it in 60 seconds</span>
          <p><b>Servers in the office can't resolve db.internal.example.com, a record in a private hosted zone. Inside the VPC the name works. Why, and what do you set up?</b></p>
          <p>A private hosted zone answers only through the VPC Resolver, the Amazon DNS server inside the VPCs that are linked to the zone. AWS says private zones don't reach beyond the VPC: from the other side of a VPN, their names don't resolve. So the office's DNS server needs a way in. That way is an inbound Resolver endpoint: network interfaces with private addresses in the VPC, which accept DNS queries and pass them to the VPC Resolver. On the office DNS server, I add a conditional forwarder: for internal.example.com, ask the endpoint's addresses. The queries travel over the VPN or Direct Connect. The other direction, names that only the office knows, needs an outbound endpoint and a forwarding rule, as <a href="interview.html?guide=network#t-res">Route 53 VPC Resolver endpoints</a> explains.</p>
        </div>
        <details class="model"><summary>Follow-up 1: "The forwarder is set, but the office's queries time out."</summary>
          <p>I take the path apart. The endpoint has a security group, and it must allow TCP and UDP port 53 in from the office DNS servers. DNS uses UDP for most answers and TCP for large ones, so both must be open. Then the network ACL of the endpoint's subnets, in both directions, and the VPC's route back to the office. To test, I ask the endpoint directly from the office DNS server. An answer proves the path and the zone, so the forwarder setting is wrong. A timeout points to the path or the security group.</p>
          <pre class="exhibit">office-dns$ dig @10.0.1.100 db.internal.example.com
;; connection timed out; no servers could be reached
office-dns$ dig +tcp @10.0.1.100 db.internal.example.com</pre>
          <p>Test UDP and TCP separately. A reply with status NOERROR and an address is a success. "connection timed out" means the query does not arrive or the reply does not come back.</p>
        </details>
        <details class="model"><summary>Follow-up 2: "At busy times some lookups from the office fail. What limit could it be?"</summary>
          <p>AWS says that some security group rules make the endpoint's connections tracked, and then an inbound endpoint can handle as few as 1500 queries per second for each IP address. Security group rules that leave the flows untracked raise that limit, and so do more IP addresses. AWS requires at least two IP addresses and recommends two Availability Zones. A separate limit exists inside the VPC: each network interface of an instance can send only 1024 packets per second to the Amazon DNS server, and that can't be raised.</p>
          <pre class="exhibit">$ aws route53resolver list-resolver-endpoint-ip-addresses --resolver-endpoint-id rslvr-in-0abc \\
    --query "IpAddresses[].[Ip,SubnetId,Status]" --output text
10.0.1.100   subnet-0aaa   ATTACHED
10.0.2.100   subnet-0bbb   ATTACHED</pre>
          <p>This shows how many addresses the endpoint has and in which subnets. The office forwarder should list all of them.</p>
        </details>
        <p class="small"><b>Key terms:</b> <b>private hosted zone</b> (DNS records that only linked VPCs can see), <b>VPC Resolver</b> (the Amazon DNS server in every VPC, at the base of its range plus two), <b>inbound endpoint</b> (addresses in the VPC that take DNS queries from outside), <b>outbound endpoint</b> (addresses that send queries from the VPC to other DNS servers), <b>conditional forwarder</b> (a DNS server setting: for this domain, ask that server).</p>
        <p class="small muted">Sources: <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver.html" target="_blank" rel="noopener">AWS, Route 53 VPC Resolver</a>, <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver-forwarding-inbound-queries-values.html" target="_blank" rel="noopener">AWS, inbound endpoint settings</a>, <a href="https://docs.aws.amazon.com/vpc/latest/userguide/AmazonDNS-concepts.html" target="_blank" rel="noopener">AWS, the Amazon DNS server</a>, <a href="https://bind9.readthedocs.io/en/latest/manpages.html" target="_blank" rel="noopener">BIND, dig</a>.</p>
      </div>
    `
  },
  {
    "id": "sup-ch-aws-path",
    "title": "Follow-up chains: a web request on AWS, stop by stop",
    "roles": ["support"],
    "topics": ["netdeep", "networking"],
    "order": 2.3,
    "from": "support-chains-base:sup-ch-aws-path",
    "sub": "Three AWS chains: the URL walk-through through Route 53, CloudFront and a load balancer, a domain that doesn't resolve, and the customer who tests a web server with ping.",
    "when": "30 minutes, out loud",
    "tag": "<span class=\"tag src-amazon\">Verified</span>",
    "sources": 15,
    "drill": true,
    "html": `
      <div class="card">
        <div class="callout">
          <span class="label">In one minute</span>
          <ul>
            <li>Name the AWS service at each stop and how its failure looks: Route 53 (NXDOMAIN or no answer), CloudFront (502 or 504), the load balancer (its own 502, 503 and 504), the target group (unhealthy targets), the instance (refused or timed out).</li>
            <li>Ask who wrote the error. The load balancer counts its own errors in HTTPCode_ELB_5XX_Count and the app's in HTTPCode_Target_5XX_Count.</li>
            <li>After a move to Route 53, compare the name servers the internet uses with the four of the hosted zone.</li>
            <li>Ping tests ICMP, not port 80. A security group drops ping unless it has an ICMP rule. Test the port with nc or curl.</li>
            <li>Refused means the packet reached a host with nothing listening. A timeout means something dropped it: a security group, a network ACL or a route.</li>
          </ul>
        </div>
        <p>Read first: <a href="interview.html?guide=network#t-open">What happens when you open a website</a>, <a href="interview.html?guide=network#t-path">The path of a request, said out loud</a>, <a href="interview.html?guide=network#t-dns">DNS: from a name to an address</a>, <a href="interview.html?guide=network#t-handshake">The TCP handshake</a>, <a href="interview.html?guide=network#t-tls">TLS and certificates</a>, <a href="interview.html?guide=network#t-cf">CloudFront</a>, <a href="interview.html?guide=network#t-5xx">502, 503 and 504 from an ALB</a>, <a href="interview.html?guide=network#t-ping">ping</a> and <a href="interview.html?guide=network#t-nc">nc and telnet</a>. The subjects are <a href="subject.html?id=open">What happens when you open a website</a>, <a href="subject.html?id=lb">Load balancers, health checks, 502, 503 and 504</a> and <a href="subject.html?id=dns-aws">DNS on AWS: Route 53 and private names</a>.</p>
        <p class="small muted">Say the 60-second answer out loud first. Then answer each follow-up out loud before you open it.</p>
      </div>

      <div class="card" data-imp="more">
        <h3 style="margin-top:0">The URL walk-through on AWS <span class="tier tier-more">More important</span></h3>
        <p class="small muted"><b>More important.</b> 7 counted reports ask what happens when you type a URL. On AWS, expect to name the service at each step and how its failure looks.</p>
        <div class="callout">
          <span class="label">Say it in about 90 seconds</span>
          <p><b>A user opens https://www.example.com. The site runs on Route 53, CloudFront, an Application Load Balancer and EC2. Walk me through the request, and say how a failure looks at each stop.</b></p>
          <p>First DNS. The user's resolver asks Route 53, which holds the zone, and gets CloudFront's addresses, often through an alias record. A failure here is NXDOMAIN, which means no such name, or no answer at all. Then the browser opens a TCP connection to a nearby CloudFront location and does the TLS handshake with the certificate for www.example.com. A wrong or expired certificate fails here, before any HTTP. If CloudFront has a fresh copy, it answers. If not, it asks its origin, the load balancer. CloudFront returns 502 when it can't connect to the origin properly, for example when the TLS handshake with the origin fails, and 504 when the origin is blocked or too slow. The load balancer picks a healthy target from its target group and forwards the request to the instance. It writes its own 502, 503 and 504. A broken instance shows up first as unhealthy targets.</p>
        </div>
        <details class="model"><summary>Follow-up 1: "The user gets a 502. Which stop wrote it?"</summary>
          <p>I ask each stop directly and move inward. First the full request with curl -v, to see the status and the headers. Then the load balancer alone: I send the same name to one of the load balancer's addresses, which skips CloudFront. Then the target, from inside the VPC. The first stop that fails is the one to look at. On the load balancer, CloudWatch separates the errors: HTTPCode_ELB_5XX_Count counts the errors that the load balancer wrote itself, and HTTPCode_Target_5XX_Count counts the errors that the app sent.</p>
          <pre class="exhibit">$ dig +short my-alb-1234567890.us-east-1.elb.amazonaws.com
203.0.113.20
203.0.113.21
$ curl -sv -o /dev/null --resolve www.example.com:443:203.0.113.20 https://www.example.com/
&lt; HTTP/1.1 502 Bad Gateway</pre>
          <p><code>--resolve</code> sends the request for www.example.com to the address you give, with the right name for TLS, so it reaches the load balancer without CloudFront. A 502 here means CloudFront is not the cause. If the load balancer's certificate is for another name, such as origin.example.com, use that name.</p>
        </details>
        <details class="model"><summary>Follow-up 2: "The load balancer itself returns 503. What does that tell you?"</summary>
          <p>A 503 from an Application Load Balancer means that the target group has no registered targets, or that all of them are in the state unused. Unused means, for example, that the target is not registered, that the target group is not used by any listener rule, that the target's Availability Zone is not turned on for the load balancer, or that the instance is stopped. It does not mean that all targets are unhealthy. When every target fails its health checks, the load balancer fails open: it sends requests to all of them anyway.</p>
          <pre class="exhibit">$ aws elbv2 describe-target-health --target-group-arn arn:aws:elasticloadbalancing:us-east-1:123456789012:targetgroup/web/0abc \\
    --query "TargetHealthDescriptions[].[Target.Id,TargetHealth.State,TargetHealth.Reason]" --output text
i-0abc111   unused   Target.NotInUse</pre>
          <p>Target.NotInUse says that the target group is not used by a listener, or that the target's zone is not turned on. Target.InvalidState would say that the instance is stopped.</p>
        </details>
        <p class="small"><b>Key terms:</b> <b>alias record</b> (a Route 53 record that points a name to an AWS resource such as a CloudFront distribution), <b>origin</b> (the server behind CloudFront that holds the real content), <b>target group</b> (the list of servers a load balancer sends requests to), <b>health check</b> (a regular test request to each target), <b>fail open</b> (when every target looks sick, send traffic to all of them instead of none).</p>
        <p class="small muted">Sources: <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-troubleshooting.html" target="_blank" rel="noopener">AWS, ALB troubleshooting</a>, <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/application/target-group-health-checks.html" target="_blank" rel="noopener">AWS, target group health checks</a>, <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/http-502-bad-gateway.html" target="_blank" rel="noopener">AWS, CloudFront 502</a>, <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/http-504-gateway-timeout.html" target="_blank" rel="noopener">AWS, CloudFront 504</a>, <a href="https://curl.se/docs/manpage.html" target="_blank" rel="noopener">curl manual, --resolve</a>.</p>
      </div>

      <div class="card" data-imp="more">
        <h3 style="margin-top:0">Route 53: the name doesn't resolve <span class="tier tier-more">More important</span></h3>
        <p class="small muted"><b>More important.</b> DNS is the most counted topic, with 10 reports. An AWS support engineer's public tips also name a DNS mistake that the customer blames on the app.</p>
        <div class="callout">
          <span class="label">Say it in 60 seconds</span>
          <p><b>A customer moved their domain's DNS to Route 53 yesterday. Today the site doesn't load for many users. Where do you look?</b></p>
          <p>I find out which name servers the internet uses for the domain, and compare them with the name servers of the hosted zone. Route 53 gives each hosted zone four name servers, and the registrar must list exactly those for the domain. If they differ, the registrar still points to the old DNS service, or to another hosted zone with the same name, which is easy to do when there are two zones with one name. If they match, I ask one of the zone's name servers directly. An answer there, while some resolvers still give the old result, means caching. AWS says resolvers commonly keep the name servers of a domain for 24 to 48 hours, so a change of DNS service takes time, and nobody can speed it up.</p>
        </div>
        <details class="model"><summary>Follow-up 1: "How do you compare the two lists of name servers?"</summary>
          <p>Two commands. The first lists the zone's own name servers. The second follows the delegation from the root, the chain of referrals from the root servers to the .com servers to the domain. The line from the .com servers shows the name servers they hand out for example.com. If those are not the four of the hosted zone, fix them at the registrar.</p>
          <pre class="exhibit">$ aws route53 get-hosted-zone --id Z0123456789ABC --query DelegationSet.NameServers --output text
ns-1234.awsdns-26.org   ns-567.awsdns-07.net   ns-89.awsdns-11.com   ns-2001.awsdns-58.co.uk
$ dig +trace www.example.com | grep -A2 "IN.NS.*awsdns"
example.com.        172800  IN  NS  ns-1234.awsdns-26.org.
example.com.        172800  IN  NS  ns-567.awsdns-07.net.</pre>
          <p>172800 seconds is 2 days: how long resolvers may keep this list. It is the reason a change of name servers is slow.</p>
        </details>
        <details class="model"><summary>Follow-up 2: "Inside the VPC, the same name returns NXDOMAIN, but it works on the internet."</summary>
          <p>A private hosted zone with the same name, or with a parent name, is linked to this VPC. Inside the VPC, the VPC Resolver uses that private zone. If the name is not in it, the Resolver returns NXDOMAIN and does not try public DNS. That is split-view DNS working as designed, with a record missing on the private side. The fix is to add the record to the private zone. Route 53 now also has an option, public DNS fallback, that makes the Resolver try public DNS for such names.</p>
          <pre class="exhibit">$ aws route53 list-hosted-zones-by-vpc --vpc-id vpc-0abc --vpc-region us-east-1 \\
    --query "HostedZoneSummaries[].[Name,HostedZoneId]" --output text
example.com.   Z0PRIVATE123</pre>
          <p>This lists the private zones linked to the VPC. A zone named example.com covers every name under it inside this VPC.</p>
        </details>
        <details class="model"><summary>Follow-up 3: "Now the name resolves, but some users still reach the old server."</summary>
          <p>They get cached answers. Every record has a TTL, the number of seconds a resolver may keep it. Until it runs out, those users get the old address. In dig's answer, the number before IN is how many seconds are left in that resolver's cache. Before a planned move, lower the TTL, and wait at least as long as the old TTL, so that the old answers have run out when you switch.</p>
          <pre class="exhibit">$ dig +noall +answer www.example.com @8.8.8.8
www.example.com.    287    IN    A    203.0.113.20</pre>
          <p>This resolver will keep the address for another 287 seconds.</p>
        </details>
        <p class="small"><b>Key terms:</b> <b>name server</b> (a server that holds the records of a zone and answers for it), <b>delegation</b> (the parent zone saying which name servers answer for a domain), <b>hosted zone</b> (Route 53's container for the records of one domain), <b>NXDOMAIN</b> (the answer "this name does not exist"), <b>split-view DNS</b> (the same name gives different answers inside and outside the VPC), <b>TTL</b> (time to live: how many seconds an answer may be cached).</p>
        <p class="small muted">Sources: <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/troubleshooting-domain-unavailable.html" target="_blank" rel="noopener">AWS, my domain is unavailable on the internet</a>, <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/hosted-zone-private-considerations.html" target="_blank" rel="noopener">AWS, private hosted zone considerations</a>, <a href="https://bind9.readthedocs.io/en/latest/manpages.html" target="_blank" rel="noopener">BIND, dig and +trace</a>, <a href="https://easoncao.com/aws-cloud-support-engineer-interview-tips-and-required-skills/" target="_blank" rel="noopener">an AWS Cloud Support Engineer's interview tips</a>.</p>
      </div>

      <div class="card" data-imp="more">
        <h3 style="margin-top:0">"Ping says the server is down" <span class="tier tier-more">More important</span></h3>
        <p class="small muted"><b>More important.</b> An AWS Cloud Support Engineer's public interview tips name this exact move, ping to test port 80, as the wrong one. The follow-ups there ask why you chose the tool, what its result means, and what you do next (<a href="https://easoncao.com/aws-cloud-support-engineer-interview-tips-and-required-skills/" target="_blank" rel="noopener">tips</a>).</p>
        <div class="callout">
          <span class="label">Say it in 60 seconds</span>
          <p><b>A customer says their web server on EC2 is down, because ping gets no reply. What do you tell them, and what do you test instead?</b></p>
          <p>Ping can't tell us that. It sends ICMP echo requests, and the web server listens on TCP port 80 or 443. On AWS, a security group allows only what its rules list. Unless someone added a rule for ICMP echo requests, ping fails on a healthy server. A reply wouldn't prove much either: it shows that the machine's network stack answers, not that the web server runs. So I test the port itself, from a place that matters, with <code>nc -vz host 80</code> or <code>curl -v</code>. Then I read the result: connected, refused, or timed out. Each one points to a different place.</p>
        </div>
        <details class="model"><summary>Follow-up 1: "What does each result tell you?"</summary>
          <p>Connected: the route, the firewalls and the port are open, so I look at the app. Refused: the packet reached the host, and the host said that nothing listens on that port, or a firewall on the host rejected it. A security group drops blocked packets without any answer, so a block there looks like a timeout, never like a refusal. Timed out: something dropped the packet on the way. On AWS that is a security group, a network ACL, a missing route or public address, or a stopped instance.</p>
          <pre class="exhibit">$ curl -sS -m 5 http://203.0.113.20/
curl: (7) Failed to connect to 203.0.113.20 port 80 after 3 ms: Couldn't connect to server
$ curl -sS -m 5 http://203.0.113.20/
curl: (28) Connection timed out after 5002 milliseconds</pre>
          <p>The number in brackets is curl's exit code. 7 came back after 3 milliseconds: the host refused. 28 waited the full 5 seconds: the packets were dropped. The exact words change between curl versions.</p>
        </details>
        <details class="model"><summary>Follow-up 2: "Ping does work, but the website doesn't. What does that rule out, and what not?"</summary>
          <p>A reply rules out a lot: the instance runs, the address and the route are right, and the security group and network ACL allow ICMP. It doesn't rule out the rules for TCP: the security group may allow ICMP but not port 80, or the network ACL may allow ICMP but not port 80 or the reply ports. And it doesn't rule out the server itself: the web server may be stopped, or it may listen only on 127.0.0.1, which nobody outside can reach. So I check what listens on the instance.</p>
          <pre class="exhibit">$ sudo ss -tlnp 'sport = :80'
State   Recv-Q  Send-Q  Local Address:Port  Peer Address:Port  Process
LISTEN  0       511     127.0.0.1:80        0.0.0.0:*          users:(("nginx",pid=812,fd=6))</pre>
          <p>127.0.0.1:80 means that only programs on the same machine can connect. For outside clients it must be 0.0.0.0:80 or the private address.</p>
        </details>
        <details class="model"><summary>Follow-up 3: "The port test times out. How do you find where the packets stop?"</summary>
          <p>I walk the way in with AWS's own records. The security group needs an inbound rule for port 80 from the client's range. The subnet needs a route to an internet gateway, and the instance needs a public address. The network ACL needs port 80 in and ports 1024 to 65535 out. To prove it, I read the flow log of the instance's network interface. A REJECT on the request names a firewall. An ACCEPT on the request with a REJECT on the reply points at the network ACL. No record at all means the packets never reached the interface, so I look before it: the address, DNS and the route. Reachability Analyzer checks the same settings without sending any traffic.</p>
          <pre class="exhibit">$ aws ec2 describe-flow-logs --filter Name=resource-id,Values=eni-0abc12 \\
    --query "FlowLogs[].[FlowLogId,TrafficType,LogDestinationType]" --output text
fl-0abc123   ALL   cloud-watch-logs</pre>
          <p>This shows whether the interface already has a flow log and where its records go. An empty answer means there is none yet: create one, then repeat the test.</p>
        </details>
        <p class="small"><b>Key terms:</b> <b>ICMP echo request</b> (the message that ping sends), <b>refused</b> (the host answered that no program listens on the port), <b>timed out</b> (no answer came at all), <b>listening socket</b> (a program waiting for connections on an address and a port), <b>flow log</b> (a record of the traffic of a network interface).</p>
        <p class="small muted">Sources: <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/TroubleshootingInstancesConnecting.html" target="_blank" rel="noopener">AWS, troubleshoot connecting to an instance</a>, <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/security-group-rules-reference.html" target="_blank" rel="noopener">AWS, security group rules for ping</a>, <a href="https://curl.se/libcurl/c/libcurl-errors.html" target="_blank" rel="noopener">curl, error codes</a>, <a href="https://man7.org/linux/man-pages/man2/connect.2.html" target="_blank" rel="noopener">connect(2)</a>, <a href="https://man7.org/linux/man-pages/man8/ss.8.html" target="_blank" rel="noopener">ss(8)</a>, <a href="https://docs.aws.amazon.com/vpc/latest/userguide/flow-logs-records-examples.html" target="_blank" rel="noopener">AWS, flow log record examples</a>.</p>
      </div>
    `
  },
  {
    "id": "sup-ch-ec2",
    "title": "Follow-up chains: an EC2 instance that can't be reached",
    "roles": ["support"],
    "topics": ["linux", "aws-core"],
    "order": 5.1,
    "from": "support-chains-base:sup-ch-ec2",
    "sub": "Five AWS chains: unreachable after a reboot, repair from a helper instance, unreachable after a change, a failed system status check, and Remote Desktop to a Windows instance.",
    "when": "40 minutes, out loud",
    "tag": "<span class=\"tag src-amazon\">Verified</span>",
    "sources": 19,
    "drill": true,
    "html": `
      <div class="card">
        <div class="callout">
          <span class="label">In one minute</span>
          <ul>
            <li>Read the status checks first. Three run on every instance. A failed system check is the AWS host: a stop and start moves the instance. A failed instance check is inside your instance: you fix it. A failed attached EBS check (StatusCheckFailed_AttachedEBS, on Nitro instances) means a volume can't complete I/O.</li>
            <li>Get the system log and the screenshot before you change anything. They show the boot messages even when SSH never starts.</li>
            <li>The serial console works without any network, but only on Nitro instances, after an admin allowed it, and with a user that has a password.</li>
            <li>With no way in, stop the instance, attach its root volume to a helper instance in the same Availability Zone, fix the file, and put the volume back under the same device name.</li>
            <li>A stop and start changes the public IPv4 address and empties instance store disks. A reboot does neither.</li>
            <li>Remote Desktop is TCP port 3389. The Windows Administrator password is made at first boot and is unlocked with the private key of the launch key pair. Fleet Manager reaches the desktop without any open inbound port.</li>
          </ul>
        </div>
        <p>Read first: <a href="interview.html?guide=linux#t-boot">Boot: from power on to login</a>, <a href="interview.html?guide=linux#t-checks">EC2 status checks: system or instance</a>, <a href="interview.html?guide=linux#t-ways">Four ways into an instance</a>, <a href="interview.html?guide=linux#t-pubkey">"Permission denied (publickey)" and a lost key</a> and <a href="interview.html?guide=linux#t-userdata">User data and cloud-init</a>. The subjects are <a href="subject.html?id=boot">Boot, services and user data</a> and <a href="subject.html?id=linux-in">Get into an instance</a>.</p>
        <p class="small muted">Say the 60-second answer out loud first. Then answer each follow-up out loud before you open it.</p>
      </div>

      <div class="card" data-imp="more">
        <h3 style="margin-top:0">Unreachable after a reboot <span class="tier tier-more">More important</span></h3>
        <p class="small muted"><b>More important.</b> 5 counted reports ask about the Linux boot process and 3 about SSH failures. On EC2 the two meet in this case.</p>
        <div class="callout">
          <span class="label">Say it in 60 seconds</span>
          <p><b>After a reboot for patches, an instance doesn't answer SSH, and its instance status check fails. What do you do?</b></p>
          <p>The failed instance check tells me the problem is inside the instance. The AWS host is fine, so waiting won't help. I look before I change anything. The system log, also called the console output, shows the kernel and systemd messages. AWS says it is most useful for kernel problems and service settings that stop an instance before its SSH daemon starts, which is exactly this case. The screenshot shows what is on the screen right now. After patching I expect one of two things: a kernel panic, because the new kernel can't mount the root disk, or emergency mode, because a line in /etc/fstab names a disk that is gone. <a href="interview.html?guide=linux#t-boot">Boot: from power on to login</a> explains both. Then I choose a way in: the serial console, or the root volume on a helper instance.</p>
        </div>
        <details class="model"><summary>Follow-up 1: "The system log is empty or shows an older boot. Why, and what else can you use?"</summary>
          <p>The output is buffered. AWS posts it shortly after a change of state, such as a start, a stop or a reboot, so it can lag behind. On Nitro instances you can ask for the latest output. Nothing is recorded while someone is connected to the serial console. The screenshot is a second view: a JPG image of the console screen right now. It is not available on bare metal instances or Graviton instances.</p>
          <pre class="exhibit">$ aws ec2 get-console-output --instance-id i-0abc --latest --output text | tail -30
$ aws ec2 get-console-screenshot --instance-id i-0abc --query ImageData --output text | base64 --decode &gt; screen.jpg</pre>
          <p>The first command prints the last 30 lines of the boot messages, where the failure usually is. The second saves the picture of the screen as screen.jpg.</p>
        </details>
        <details class="model"><summary>Follow-up 2: "You want the serial console. What must already be true for it to help?"</summary>
          <p>Several things, and they must be set up before the trouble starts. The instance must be built on the Nitro System; most bare metal types work too. Serial console access must be allowed for the account, and you need IAM permission to connect. The instance must be running. And you need a Linux user with a password, because the console asks for a password and there is no SSH key at that prompt. To choose an older kernel in GRUB from the serial console, GRUB must also be set up for it in advance.</p>
          <pre class="exhibit">$ aws ec2 get-serial-console-access-status
{
    "SerialConsoleAccessEnabled": false
}</pre>
          <p>false means that the account does not allow the serial console yet. An admin can turn it on with <code>aws ec2 enable-serial-console-access</code>, but a missing password user can't be added from outside at this point.</p>
        </details>
        <p class="small"><b>Key terms:</b> <b>instance status check</b> (AWS's test that your operating system answers on the network), <b>system log</b> (the console output: kernel and boot messages), <b>kernel panic</b> (the kernel stops because it can't go on, often because it can't mount the root disk), <b>emergency mode</b> (a minimal systemd state after a failed boot step), <b>serial console</b> (a text console of the instance that works without its network).</p>
        <p class="small muted">Sources: <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/troubleshoot-unreachable-instance.html" target="_blank" rel="noopener">AWS, troubleshoot an unreachable instance</a>, <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-serial-console-prerequisites.html" target="_blank" rel="noopener">AWS, serial console prerequisites</a>, <a href="https://docs.aws.amazon.com/ec2/latest/instancetypes/ec2-nitro-instances.html" target="_blank" rel="noopener">AWS, instances built on Nitro</a>.</p>
      </div>

      <div class="card" data-imp="more">
        <h3 style="margin-top:0">Repair the root volume from a helper instance <span class="tier tier-more">More important</span></h3>
        <p class="small muted"><b>More important.</b> It answers the last follow-up of the boot and SSH cases (5 and 3 counted reports): what if no way in works at all?</p>
        <div class="callout">
          <span class="label">Say it in 60 seconds</span>
          <p><b>The instance stops in emergency mode, the serial console isn't set up, and Session Manager can't connect. How do you fix the file that breaks the boot?</b></p>
          <p>I work on the disk from another machine. First I take a snapshot of the root volume, so a mistake can be undone. I stop the instance; this only works for an EBS root volume. I detach the root volume and attach it to a helper instance in the same Availability Zone, because a volume can only attach to an instance in its own zone. On the helper I mount the volume, fix the file, for example the bad line in /etc/fstab, and unmount it. Then I attach the volume back to the original instance as its root device, under the same device name as before, such as /dev/xvda or /dev/sda1, and start it.</p>
        </div>
        <details class="model"><summary>Follow-up 1: "On the helper, the mount fails. What is the usual reason?"</summary>
          <p>The helper was probably launched from the same image, so both root file systems carry the same UUID, the ID of a file system. XFS checks for file systems that are mounted twice by their UUID, and it refuses the second one. The XFS option nouuid turns off that check. AWS's own steps use <code>mount -o nouuid</code> on Amazon Linux 2 and RHEL 7 for this reason.</p>
          <pre class="exhibit">$ lsblk -f
NAME          FSTYPE  UUID                                  MOUNTPOINT
nvme0n1p1     xfs     6ae3f1b2-9c4d-4b1e-8f2a-1d3c5e7f9a0b  /
nvme1n1p1     xfs     6ae3f1b2-9c4d-4b1e-8f2a-1d3c5e7f9a0b
$ sudo mkdir -p /mnt/rescue &amp;&amp; sudo mount -o nouuid /dev/nvme1n1p1 /mnt/rescue</pre>
          <p>lsblk -f shows the attached volume and its UUID. Here it is the same as the helper's own root, which is why the plain mount failed.</p>
        </details>
        <details class="model"><summary>Follow-up 2: "Is there a tool that does this for you?"</summary>
          <p>Yes, the Systems Manager runbook AWSSupport-ExecuteEC2Rescue. It runs the EC2Rescue tool on the broken instance's volume from a helper instance, and it tries to repair common connection problems on Linux and Windows. Know what it costs before you run it: it stops the instance and makes an image first, data on instance store volumes is lost, and the public IPv4 address changes unless the instance has an Elastic IP address. It doesn't support encrypted root volumes. By default it makes a new VPC for the helper; a subnet you choose must be in the same Availability Zone and able to reach the Systems Manager endpoints.</p>
          <pre class="exhibit">$ aws ssm start-automation-execution --document-name AWSSupport-ExecuteEC2Rescue \\
    --parameters UnreachableInstanceId=i-0abc
{
    "AutomationExecutionId": "4f1c2d3e-0000-4a5b-9c8d-0123456789ab"
}
$ aws ssm get-automation-execution --automation-execution-id 4f1c2d3e-0000-4a5b-9c8d-0123456789ab \\
    --query "AutomationExecution.AutomationExecutionStatus"</pre>
          <p>The first command starts the runbook and returns its ID. The second shows whether it is still running, has succeeded or has failed.</p>
        </details>
        <details class="model"><summary>Follow-up 3: "You put the volume back, but the instance won't start from it."</summary>
          <p>Check the device name. The volume must be attached as the root device, under the exact name that the instance expects. Ask the instance for its root device name, and attach the volume under that name.</p>
          <pre class="exhibit">$ aws ec2 describe-instances --instance-ids i-0abc --query "Reservations[].Instances[].RootDeviceName" --output text
/dev/xvda
$ aws ec2 attach-volume --volume-id vol-0abc --instance-id i-0abc --device /dev/xvda</pre>
          <p>The first command prints the name the instance boots from. Use exactly that name in the second.</p>
        </details>
        <p class="small"><b>Key terms:</b> <b>root volume</b> (the disk the operating system boots from), <b>helper instance</b> (a second instance used only to repair the disk), <b>snapshot</b> (a saved copy of an EBS volume), <b>UUID</b> (the unique ID of a file system), <b>runbook</b> (a Systems Manager document that runs steps for you).</p>
        <p class="small muted">Sources: <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/TroubleshootingInstancesConnecting.html" target="_blank" rel="noopener">AWS, the steps with a temporary instance</a>, <a href="https://man7.org/linux/man-pages/man5/xfs.5.html" target="_blank" rel="noopener">xfs(5), nouuid</a>, <a href="https://docs.aws.amazon.com/systems-manager-automation-runbooks/latest/userguide/automation-awssupport-executeec2rescue.html" target="_blank" rel="noopener">AWS, AWSSupport-ExecuteEC2Rescue</a>.</p>
      </div>

      <div class="card" data-imp="less">
        <h3 style="margin-top:0">Unreachable after a change <span class="tier tier-less">Less important</span></h3>
        <p class="small muted"><b>Less important.</b> No counted report asks it in this form. But "what changed?" opens every support case, and each change below breaks an instance in its own way.</p>
        <div class="callout">
          <span class="label">Say it in 60 seconds</span>
          <p><b>Yesterday someone changed something, and today an instance can't be reached. How do you find the change, and which changes do you suspect?</b></p>
          <p>I ask what changed, and I check it in CloudTrail, which records the API calls in the account; its event history keeps the last 90 days of management events. Then I test the usual suspects. A security group rule was removed, or the user's own IP address changed, so the rule no longer matches. A route or a network ACL changed. The instance was stopped and started, so it has a new public IPv4 address. The instance type changed, which can break the boot when drivers are missing. Or someone changed the user data script and expects it to run, but it doesn't.</p>
        </div>
        <details class="model"><summary>Follow-up 1: "How do you see who changed the security group?"</summary>
          <p>With the CloudTrail event history. I search by the group's ID. Each event shows the API call, the time and the user. lookup-events searches one Region and takes one search attribute at a time.</p>
          <pre class="exhibit">$ aws cloudtrail lookup-events --lookup-attributes AttributeKey=ResourceName,AttributeValue=sg-0abc \\
    --max-items 20 --query "Events[].[EventTime,EventName,Username]" --output text
2026-12-22T17:41:09+00:00   RevokeSecurityGroupIngress   deploy-bot</pre>
          <p>RevokeSecurityGroupIngress is the call that removes an inbound rule. The time and the user name tell you whom to ask.</p>
        </details>
        <details class="model"><summary>Follow-up 2: "The admin edited the user data to fix the startup script, then started the instance. Nothing changed. Why?"</summary>
          <p>By default, user data scripts and cloud-init directives run only during the first boot after launch. AWS says that after you change the user data of a stopped instance and start it, the new user data is visible, but the scripts are not run. So the fix never ran. Either run the steps by hand or with Systems Manager, or set up cloud-init to run the script at every boot, as <a href="interview.html?guide=linux#t-userdata">User data and cloud-init</a> describes.</p>
          <pre class="exhibit">$ sudo tail -n 5 /var/log/cloud-init-output.log
Cloud-init v. 22.2.2 finished at Mon, 02 Jun 2025 09:14:51 +0000. Datasource DataSourceEc2.  Up 38.21 seconds</pre>
          <p>The last run is from the first boot months ago, not from today. That shows the script did not run again.</p>
        </details>
        <details class="model"><summary>Follow-up 3: "After a change of instance type, the instance fails its status check."</summary>
          <p>Moving to a Nitro type changes two things that the operating system must support. Nitro instances need the ENA driver for their network. And their EBS volumes appear as NVMe devices, with names like /dev/nvme1n1, so a line in /etc/fstab that names /dev/xvdf no longer matches. AWS says to mount by UUID or label for this reason. The fix is to change back to the old type, install the drivers, fix fstab, and change again.</p>
          <pre class="exhibit">$ modinfo ena | head -2
filename:       /lib/modules/5.10.0-28/kernel/drivers/amazon/net/ena/ena.ko
version:        2.8.1g
$ grep -v '^#' /etc/fstab
/dev/xvdf   /data   xfs   defaults   0 2</pre>
          <p>modinfo prints the driver's details if it is installed, and an error if it is not. The fstab line uses an old device name and must change to a UUID.</p>
        </details>
        <p class="small"><b>Key terms:</b> <b>CloudTrail</b> (AWS's record of API calls: who did what, and when), <b>user data</b> (a script given to an instance at launch), <b>cloud-init</b> (the program that runs user data on Linux), <b>Nitro</b> (AWS's current hardware and hypervisor platform), <b>ENA</b> (Elastic Network Adapter, the network driver of Nitro instances), <b>NVMe</b> (the disk interface through which Nitro instances see EBS volumes).</p>
        <p class="small muted">Sources: <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/view-cloudtrail-events-cli.html" target="_blank" rel="noopener">AWS, CloudTrail lookup-events</a>, <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/user-data.html" target="_blank" rel="noopener">AWS, user data</a>, <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/resize-limitations.html" target="_blank" rel="noopener">AWS, compatibility for changing the instance type</a>, <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-instance-addressing.html" target="_blank" rel="noopener">AWS, public IPv4 addresses</a>.</p>
      </div>

      <div class="card" data-imp="less">
        <h3 style="margin-top:0">The system status check failed <span class="tier tier-less">Less important</span></h3>
        <p class="small muted"><b>Less important.</b> <a href="interview.html?guide=linux#t-checks">EC2 status checks: system or instance</a> covers the base. Know these follow-ups, because the wrong move here loses data.</p>
        <div class="callout">
          <span class="label">Say it in 60 seconds</span>
          <p><b>AWS shows a failed system status check on a production instance. What do you do, and what do you warn the customer about?</b></p>
          <p>A failed system check means a problem with the AWS host: its hardware, its power, its software or its network. Nothing inside the instance can fix it. Often AWS fixes it first: simplified automatic recovery is on by default for supported instances, and it moves the instance to a healthy host. The instance keeps its ID, its public, private and Elastic IP addresses, its metadata and its EBS volumes. Only the memory is lost, and the instance boots again. If recovery doesn't happen or fails, a stop and start usually puts the instance on a new host. Before that I warn the customer: data on instance store volumes is lost, and the public IPv4 address changes unless the instance has an Elastic IP address.</p>
        </div>
        <details class="model"><summary>Follow-up 1: "Why a stop and start, and not a reboot?"</summary>
          <p>A reboot is like restarting the operating system. The instance keeps its addresses and its instance store data, so it stays where it is, on the broken host. A stop and start of an EBS-backed instance usually moves it to new hardware. That is also why the public address changes: a stopped instance gives its public IPv4 address back to AWS's pool.</p>
          <pre class="exhibit">$ aws ec2 describe-instance-status --instance-ids i-0abc \\
    --query "InstanceStatuses[].[SystemStatus.Status,InstanceStatus.Status]" --output text
impaired   ok</pre>
          <p>The first word is the system check, the second the instance check. impaired and ok point to the host, not to your operating system.</p>
        </details>
        <details class="model"><summary>Follow-up 2: "How do you know whether automatic recovery already ran?"</summary>
          <p>AWS sends an event to the AWS Health Dashboard, AWS_EC2_SIMPLIFIED_AUTO_RECOVERY_SUCCESS or AWS_EC2_SIMPLIFIED_AUTO_RECOVERY_FAILURE. Inside the instance, recovery looks like an unplanned reboot: the uptime starts again from zero. Simplified automatic recovery does not cover metal sizes or instances that attach instance store volumes at launch. A CloudWatch alarm with a recover action can cover more of them, but then the instance store data is lost.</p>
          <pre class="exhibit">$ uptime
 09:52:14 up 6 min,  1 user,  load average: 0.08, 0.10, 0.04</pre>
          <p>Up for only 6 minutes, soon after the failed check, means the instance was recovered or restarted.</p>
        </details>
        <p class="small"><b>Key terms:</b> <b>system status check</b> (AWS's test of the host under your instance), <b>simplified automatic recovery</b> (AWS moves the instance to a healthy host by itself), <b>instance store</b> (disks inside the host, whose data is lost when the instance stops), <b>EBS-backed</b> (the root disk is an EBS volume, which survives a stop), <b>Elastic IP address</b> (a public address that stays with your account).</p>
        <p class="small muted">Sources: <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-recover.html" target="_blank" rel="noopener">AWS, automatic instance recovery</a>, <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-reboot.html" target="_blank" rel="noopener">AWS, reboot</a>, <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-instance-addressing.html" target="_blank" rel="noopener">AWS, public IPv4 addresses</a>.</p>
      </div>

      <div class="card" data-imp="less">
        <h3 style="margin-top:0">Remote Desktop to a Windows instance fails <span class="tier tier-less">Less important</span></h3>
        <p class="small muted"><b>Less important.</b> The question bank has 2 sources for it, an older report and a compiled list. The reports are short summaries, so a low count does not show that a topic is untested, and Windows instances come up in every support area.</p>
        <div class="callout">
          <span class="label">Say it in 60 seconds</span>
          <p><b>A customer can't connect with Remote Desktop to a Windows instance on EC2. Walk me through it.</b></p>
          <p>First I split the problem in two: can the client reach the instance, and can the user log in? Remote Desktop, or RDP, uses TCP port 3389. For the way in, I check the same things as for SSH. The security group needs an inbound rule for TCP 3389 from the customer's address. The instance needs a public IPv4 address or an Elastic IP address, and the subnet's route table needs a route to an internet gateway. The network ACL must allow 3389 in and the reply ports out. And the instance must have passed its status checks; a new instance needs a few minutes. Then Windows itself: Windows Firewall must not block RDP, the Remote Desktop service must run, remote connections must be allowed, and the port must still be 3389. For the login, the first Administrator password comes from AWS, and you unlock it with the private key of the key pair used at launch.</p>
        </div>
        <details class="model"><summary>Follow-up 1: "The customer has no password yet: in the console, Get password returns nothing. Why?"</summary>
          <p>Windows makes that password at boot, through EC2Launch on Windows Server 2016 and later, or the older EC2Config service. This usually happens only the first time an instance is launched. It can take a few minutes, and until then the answer is empty. AWS recommends waiting up to 15 minutes after launch. The password is encrypted with the key pair chosen at launch, so only that private key can unlock it. For images that use EC2Config, a rebundled image makes no password unless Ec2SetPassword was turned on before bundling.</p>
          <pre class="exhibit">$ aws ec2 get-password-data --instance-id i-0abc --priv-launch-key my-key.pem
{
    "InstanceId": "i-0abc",
    "Timestamp": "2026-12-23T09:40:12+00:00",
    "PasswordData": ""
}</pre>
          <p>An empty PasswordData means that no password is ready yet. Wait and run it again. With <code>--priv-launch-key</code>, the CLI unlocks the password and prints it in plain text, so keep that output private.</p>
        </details>
        <details class="model"><summary>Follow-up 2: "The security group, the route and the network ACL are right, and RDP still times out. What now?"</summary>
          <p>Then I suspect Windows itself: Windows Firewall, the Remote Desktop service, or a changed RDP port. AWS recommends turning off Windows Firewall and controlling access with security group rules instead. The runbook AWSSupport-TroubleshootRDP reads and changes these settings for you: the RDP port, Network Level Authentication, the Windows Firewall profiles and the Remote Desktop service. By default it only reads and reports them. AWS says it also works on Windows instances that are not set up for Systems Manager. If that fails, AWSSupport-ExecuteEC2Rescue, or a helper instance that edits the registry on the root volume, is the last way.</p>
          <pre class="exhibit">$ aws ssm start-automation-execution --document-name "AWSSupport-TroubleshootRDP" \\
    --parameters "InstanceId=i-0abc, Action=Custom"
$ aws ssm start-automation-execution --document-name "AWSSupport-TroubleshootRDP" \\
    --parameters "InstanceId=i-0abc, Action=Custom, Firewall=Disable"</pre>
          <p>The first run only reports the current settings, in the Outputs of the run. The second turns off the Windows Firewall profiles. Run it only after you are sure the security group limits who can connect.</p>
        </details>
        <details class="model"><summary>Follow-up 3: "Can you reach the desktop without opening port 3389 at all?"</summary>
          <p>Yes, in two ways, both through Systems Manager. The instance must be a managed node: SSM Agent runs on it, it has an instance role with Systems Manager permissions, and it can reach the Systems Manager endpoints on outbound port 443. Fleet Manager Remote Desktop opens the desktop in the Systems Manager console. AWS says you don't need to open any inbound ports for it. You log in with a Windows user and password, the key pair, or IAM Identity Center, and a connection ends after 60 minutes by default, or after 10 idle minutes. The second way is a Session Manager port forwarding session from your own computer. Then the RDP client connects to localhost.</p>
          <pre class="exhibit">$ aws ssm start-session --target i-0abc --document-name AWS-StartPortForwardingSession \\
    --parameters '{"portNumber":["3389"], "localPortNumber":["56789"]}'</pre>
          <p>Leave it running, and point the RDP client at localhost:56789. The traffic goes through Session Manager, so the security group needs no inbound rule for 3389.</p>
        </details>
        <p class="small"><b>Key terms:</b> <b>RDP</b> (Remote Desktop Protocol, the Windows remote screen, on TCP port 3389), <b>EC2Launch</b> (the AWS agent that sets up a Windows instance at boot, including its first password), <b>key pair</b> (the public key AWS keeps and the private key file you keep; on Windows it unlocks the first password), <b>Windows Firewall</b> (the firewall inside Windows, separate from the security group), <b>managed node</b> (an instance that Systems Manager can control through SSM Agent), <b>port forwarding</b> (sending a port on your computer to a port on the instance through a tunnel).</p>
        <p class="small muted">Sources: <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/troubleshoot-connect-windows-instance.html" target="_blank" rel="noopener">AWS, troubleshoot connecting to a Windows instance</a>, <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/connect-rdp.html" target="_blank" rel="noopener">AWS, connect with an RDP client</a>, <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_GetPasswordData.html" target="_blank" rel="noopener">AWS, GetPasswordData</a>, <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/fleet-manager-remote-desktop-connections.html" target="_blank" rel="noopener">AWS, Fleet Manager Remote Desktop</a>, <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/session-manager-working-with-sessions-start.html" target="_blank" rel="noopener">AWS, Session Manager port forwarding</a>, <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/session-manager-prerequisites.html" target="_blank" rel="noopener">AWS, Session Manager prerequisites</a>,<a href="https://docs.aws.amazon.com/vpc/latest/userguide/custom-network-acl.html" target="_blank" rel="noopener">AWS, network ACL rules and ephemeral ports</a>.</p>
      </div>
    `
  }
]);

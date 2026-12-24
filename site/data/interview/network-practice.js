// Networking interview guide, part 7: practice questions, easy to hard. The page shows the answers in a separate section.
(function () {
  var G = window.INTERVIEW.network;
  G.practice = [
    {
      same: "network#cidr", level: "easy",
      imp: "more",
      q: "How many addresses can you use in a /24 subnet in a VPC?",
      a: "251. A /24 has 256 addresses, and AWS keeps 5 of them. [[vpc-subnet-sizing]]"
    },
    {
      same: "network#open", level: "easy",
      imp: "more",
      q: "And how many in a /28?",
      a: "11. It has 16 addresses, minus 5. A /28 is also the smallest subnet that AWS allows. [[vpc-subnet-sizing]]"
    },
    {
      same: "network#handshake", level: "easy",
      imp: "more",
      q: "A client gets \"connection refused\" at once. Did its packet reach the machine?",
      a: "Very likely yes. The machine answered with a reset, because nothing listens on that port. Look at the app, not at the route. [[rfc-9293]]"
    },
    {
      same: "network#sgnacl", level: "easy",
      imp: "more",
      q: "Which one remembers connections: the security group or the network ACL?",
      a: "The security group. It is stateful. The network ACL is stateless and needs a rule for the reply. [[vpc-infrastructure-security]]"
    },
    {
      same: "network#route", level: "easy",
      imp: "more",
      q: "What does 0.0.0.0/0 mean in a route table?",
      a: "All IPv4 addresses. This route is used only when no more specific route matches. [[vpc-subnet-route-tables vpc-route-tables-priority]]"
    },
    {
      same: "network#records", level: "easy",
      imp: "less",
      q: "Which record type holds an IPv6 address?",
      a: "AAAA. An A record holds an IPv4 address. [[r53-resourcerecordtypes]]"
    },
    {
      at: "vpc", level: "easy",
      imp: "more",
      q: "A route table has only the \"local\" route. What can the instances in that subnet reach?",
      a: "Only addresses inside the VPC. There is no way to the internet or to other networks. [[vpc-subnet-route-tables]]"
    },
    {
      same: "network#http", level: "easy",
      imp: "more",
      q: "An API answers with 403. What does this tell you about the network?",
      a: "The path works. Something that speaks HTTP got the request and said no. Look at permissions, policies or a web firewall. [[rfc-9110 s3-troubleshoot-403-errors]]"
    },
    {
      same: "linux#ports", level: "easy",
      imp: "more",
      q: "Which command shows the ports on which a Linux machine listens?",
      a: "`ss -ltnp`. Check the address as well: 127.0.0.1 means that nobody from outside can connect. [[man-ss rfc-1122]]"
    },
    {
      same: "network#handshake", level: "easy",
      imp: "more",
      q: "What are the three steps of the TCP handshake?",
      a: "SYN, SYN-ACK, ACK. If the SYN gets no answer, the client sees a timeout. [[rfc-9293]]"
    },
    {
      same: "network#tg", level: "easy",
      imp: "more",
      q: "One of three targets becomes unhealthy. What does the load balancer do?",
      a: "It sends new requests only to the two healthy ones, and it keeps testing the third one. [[alb-target-group-health-checks]]"
    },
    {
      same: "network#ife", level: "easy",
      imp: "more",
      q: "For which two services is there a gateway endpoint?",
      a: "S3 and DynamoDB. All others use interface endpoints. [[pl-gateway-endpoints]]"
    },
    {
      same: "network#nat", level: "easy",
      imp: "more",
      q: "Your laptop has the address 192.168.1.20. Can a server on the internet open a connection to it?",
      a: "No. It is a private address, and the internet does not route it. Your router replaces it with its public address when you go out. [[rfc-1918]]"
    },
    {
      same: "network#ttl", level: "easy",
      imp: "more",
      q: "A DNS answer shows a TTL of 300. What does this mean?",
      a: "A resolver may keep this answer for 300 seconds, which is 5 minutes. Then it must ask again. [[rfc-1034 r53-best-practices-dns]]"
    },
    {
      same: "network#dhcp", level: "easy",
      imp: "more",
      q: "A laptop has the address 169.254.10.20. What happened?",
      a: "It asked for an address with DHCP and got no answer, so it gave one to itself. Check the cable, the Wi-Fi and the DHCP server. [[rfc-3927 rfc-2131]]"
    },
    {
      at: "ip", level: "easy",
      imp: "more",
      q: "What are the four messages of DHCP, in the right order?",
      a: "Discover, offer, request, acknowledge. The first letters spell DORA. [[rfc-2131]]"
    },
    {
      same: "network#switch", level: "easy",
      imp: "less",
      q: "A packet passes three routers. Which address changes on the way: the MAC address or the IP address?",
      a: "The MAC address, at each router. The IP address stays the same, unless NAT changes it. [[rfc-1812 rfc-826]]"
    },
    {
      same: "web#api-compare", level: "easy",
      imp: "more",
      q: "The answer to a POST got lost. May the program simply send it again?",
      a: "Not without a check. The first POST may have done its work, and the second one could create the same order twice. GET, PUT and DELETE may be repeated. [[rfc-9110]]"
    },
    {
      same: "network#req", level: "easy",
      imp: "more",
      q: "Which four parts can an HTTP request have?",
      a: "The request line with the method, the path and the version. Then the headers. Then an empty line. Then the body, if there is one. [[rfc-9112]]"
    },
    {
      same: "devops#dnet", level: "easy",
      imp: "more",
      q: "What does `-p 8080:80` mean when you start a container?",
      a: "Port 8080 of the machine leads to port 80 of the container. So the security group must allow 8080, not 80. [[man-dockerports vpc-security-group-rules]]"
    },
    {
      same: "network#trace", level: "easy",
      imp: "more",
      q: "How does `traceroute` find each router on the way?",
      a: "It sends packets with a small number, the TTL: first 1, then 2, and so on. Each router lowers it by one. The router where it reaches 0 throws the packet away and reports back. [[man-traceroute rfc-791 rfc-792]]"
    },
    {
      same: "devops#svc", level: "easy",
      imp: "more",
      q: "What is a Service in Kubernetes, and why do you not call a pod directly?",
      a: "A Service is one fixed name and address in front of a group of pods. A pod gets a new address when it is replaced, so its own address does not last. [[man-ksvc]]"
    },
    {
      same: "network#cidr", level: "medium",
      imp: "more",
      q: "Split 10.0.0.0/24 into four subnets of the same size.",
      a: "10.0.0.0/26, 10.0.0.64/26, 10.0.0.128/26 and 10.0.0.192/26. Each has 64 addresses, and 59 of them can be used in AWS. [[vpc-subnet-sizing rfc-4632]]"
    },
    {
      at: "ip", level: "medium",
      imp: "more",
      q: "Is 10.1.7.200 inside 10.1.7.128/26?",
      a: "No. A /26 has 64 addresses. So the range goes from 10.1.7.128 to 10.1.7.191. [[rfc-4632]]"
    },
    {
      at: "ip", level: "medium",
      imp: "more",
      q: "You need 60 instances in one subnet. What is the smallest size that works?",
      a: "A /25, with 123 usable addresses. A /26 looks big enough with 64, but only 59 can be used. [[vpc-subnet-sizing]]"
    },
    {
      at: "ip", level: "medium",
      imp: "more",
      q: "Do 172.16.0.0/20 and 172.16.15.0/24 overlap?",
      a: "Yes. A /20 covers 16 blocks of the size /24, here 172.16.0.0 to 172.16.15.255. The second range is the last of these blocks. [[rfc-4632]]"
    },
    {
      at: "vpc", level: "medium",
      imp: "more",
      q: "The route table says: 10.0.0.0/16 local, 10.0.0.0/8 to a transit gateway, 0.0.0.0/0 to a NAT gateway. Where do packets for 10.5.1.1, 10.0.9.9 and 8.8.8.8 go?",
      a: "10.5.1.1 goes to the transit gateway. 10.0.9.9 stays in the VPC. 8.8.8.8 goes to the NAT gateway. The most specific match wins each time. [[vpc-route-tables-priority]]"
    },
    {
      at: "firewalls", level: "medium",
      imp: "more",
      q: "A security group has no outbound rules. A client calls the instance on an allowed port. Does it get an answer?",
      a: "Yes. The security group remembers the connection and lets the reply out. But the instance cannot start a connection by itself. [[vpc-infrastructure-security ec2-security-group-connection-tracking]]"
    },
    {
      same: "network#route", level: "medium",
      imp: "more",
      q: "A network ACL allows port 443 in and allows nothing out. Does the client get the page?",
      a: "No. The reply is blocked, so the client sees a timeout. The ACL needs an outbound rule for the ports 1024 to 65535. [[vpc-custom-network-acl]]"
    },
    {
      same: "network#sgnacl", level: "medium",
      imp: "more",
      q: "In a network ACL, rule 100 denies 10.0.0.0/8 and rule 200 allows everything. Is 10.1.1.1 allowed?",
      a: "No. The lowest number is read first, and the first match decides. Rule 200 is never reached. [[vpc-nacl-rules]]"
    },
    {
      at: "dns", level: "medium",
      imp: "more",
      q: "You run `dig` twice. The TTL goes from 300 to 240. What does this tell you?",
      a: "The answer comes from a saved copy that is counting down. An authoritative server always gives the full TTL. [[rfc-1034 man-dig]]"
    },
    {
      same: "network#records", level: "medium",
      imp: "more",
      q: "The name example.com itself must point to a load balancer. Why not a CNAME, and what do you use in Route 53?",
      a: "A CNAME is not allowed at the top of a domain, because other records must live there. In Route 53 you use an alias record. [[r53-resource-record-sets-choosing-alias-non-alias rfc-1034]]"
    },
    {
      same: "support#p-plain", level: "medium",
      imp: "more",
      q: "A record has a TTL of 86,400. You change its address now. How long can users see the old one?",
      a: "Up to 24 hours. That is how long a resolver may keep the old answer. [[r53-best-practices-dns rfc-1034]]"
    },
    {
      same: "network#nc", level: "medium",
      imp: "more",
      q: "`nc` connects to the database port, but the app cannot log in. Is it the network?",
      a: "No, if you ran `nc` on the app's own machine with the same name. Then the name, the route and the port are fine. Check the user, the password, the encryption setting and the connection limit. [[rds-chap-troubleshooting man-nc]]"
    },
    {
      same: "network#5xx", level: "medium",
      imp: "more",
      q: "Right after a deployment the site shows a 503. What is your first check?",
      a: "Does the target group have any registered targets in use? The deployment may have removed the old ones before the new ones were added. [[alb-load-balancer-troubleshooting]]"
    },
    {
      same: "network#5xx", level: "medium",
      imp: "more",
      q: "`HTTPCode_Target_5XX_Count` rises and `HTTPCode_ELB_5XX_Count` is zero. Where do you look?",
      a: "In the app. The target sent the error, and the load balancer only passed it on. [[alb-load-balancer-cloudwatch-metrics]]"
    },
    {
      same: "network#flow", level: "medium",
      imp: "more",
      q: "A flow log shows a ping: the request in with ACCEPT, the reply out with REJECT. What blocks it?",
      a: "The network ACL, on the way out. A security group would have let the reply go. [[vpc-flow-logs-records-examples]]"
    },
    {
      same: "network#flow", level: "medium",
      imp: "less",
      q: "A flow log line ends with \"REJECT OK\". What does \"OK\" mean?",
      a: "Only that the log was written normally. The decision about the traffic is the word before it: REJECT. [[vpc-flow-log-records]]"
    },
    {
      at: "vpc", level: "medium",
      imp: "less",
      q: "`IdleTimeoutCount` of a NAT gateway rises, and users see broken connections after a pause. What do you change?",
      a: "Turn on TCP keepalive in the app, with less than 350 seconds. Then the connection is never quiet for too long. [[vpc-nat-gateway-troubleshooting vpc-metrics-dimensions-nat-gateway]]"
    },
    {
      same: "network#open", level: "medium",
      imp: "more",
      q: "A customer says: \"I can ping the server, so the network is fine.\" What do you answer?",
      a: "Ping proves only that ICMP gets through. The app needs TCP on its own port, and that can still be blocked. Test it with `nc -vz host port`. [[man-ping man-nc vpc-security-group-rules]]"
    },
    {
      same: "network#review", level: "medium",
      imp: "more",
      q: "Three zones share one zonal NAT gateway in zone A. What is the risk?",
      a: "If zone A fails, the private subnets in B and C lose their way out as well. Use one NAT gateway in each zone, or one regional NAT gateway. [[vpc-nat-gateway-basics vpc-nat-gateways-regional]]"
    },
    {
      same: "network#eip", level: "medium",
      imp: "more",
      q: "An instance has an Elastic IP. Its subnet has no route to an internet gateway. Can you reach it from the internet?",
      a: "No. The public address and the route are both needed. [[vpc-vpc-internet-gateway]]"
    },
    {
      same: "network#vpcdns", level: "medium",
      imp: "less",
      q: "Which two VPC settings must be on for a private hosted zone?",
      a: "DNS support (`enableDnsSupport`) and DNS hostnames (`enableDnsHostnames`). [[r53-hosted-zone-private-considerations vpc-amazondns-concepts]]"
    },
    {
      same: "network#elb", level: "medium",
      imp: "less",
      q: "A partner wants two fixed IP addresses for their firewall. Which load balancer do you choose?",
      a: "A Network Load Balancer. It can have one Elastic IP in each zone. The addresses of an ALB change. [[nlb-network-load-balancers elb-how-elastic-load-balancing-works]]"
    },
    {
      same: "web#api-compare", level: "medium",
      imp: "more",
      q: "API Gateway answers 403 \"Missing Authentication Token\". Your token is correct. What else can it be?",
      a: "The path or the method does not exist in the API. Check the path, and GET or POST. Or this method needs an AWS signature, and the request has none. [[apigw-supported-gateway-response-types iam-reference-sigv-troubleshooting]]"
    },
    {
      same: "sup-dep-ecs", level: "medium",
      imp: "more",
      q: "An app needs 90 seconds to start. ECS stops each new task before it is ready. Which setting do you change?",
      a: "The health check grace period of the service. It is 0 by default. Set it to more than 90 seconds. [[amazonecs-developerguide-troubleshoot-service-load-balancers]]"
    },
    {
      same: "sup-dep-ecs", level: "medium",
      imp: "less",
      q: "An ECS task with its own network interface runs on an EC2 machine in a public subnet. It has no internet. Why?",
      a: "Such a task never gets a public address there. It needs a private subnet with a route to a NAT gateway. [[amazonecs-developerguide-task-networking-awsvpc]]"
    },
    {
      same: "network#dns", level: "medium",
      imp: "less",
      q: "A resolver asks a root server for www.example.com. Does it get the address?",
      a: "No. The root server only names the servers for .com, and the resolver asks there next. This is the iterative way. [[rfc-1034]]"
    },
    {
      same: "network#close", level: "medium",
      imp: "less",
      q: "`ss` shows hundreds of connections in CLOSE-WAIT. Who must act: the network, the other side or your app?",
      a: "Your app. The other side has closed the connection, and your app has not closed its end. [[rfc-9293]]"
    },
    {
      same: "network#trace", level: "medium",
      imp: "less",
      q: "How does traceroute make the third router show itself?",
      a: "It sends packets that may pass only two routers. The third one throws them away and reports back, and so it gives its address. [[man-traceroute rfc-792]]"
    },
    {
      same: "network#tls", level: "medium",
      imp: "more",
      q: "What is the difference between symmetric and asymmetric encryption, and where does TLS use each?",
      a: "Symmetric: one shared key encrypts and decrypts, and it is fast. Asymmetric: a key pair, one public and one secret. TLS uses the pair at the start, so that the server can prove who it is. In the same handshake, both sides agree on a shared key. From then on, the shared key encrypts the data. [[rfc-8446 kms-developerguide-kms-cryptography]]"
    },
    {
      at: "firewalls", level: "medium",
      imp: "more",
      q: "The route, the security group and the network ACL are all right. The port still times out. What is left?",
      a: "The two ends. The machine can have its own firewall, and AWS does not show it. It can also be overloaded. Look inside with Session Manager. On the other end, a company firewall can block the port, so test from another network. An app that listens only on 127.0.0.1 would give \"refused\", not a timeout. [[man-iptables ec2-troubleshoot-connect-windows-instance ec2-troubleshootinginstancesconnecting rfc-9293]]"
    },
    {
      same: "network#iperf", level: "medium",
      imp: "less",
      q: "You want to know how much data fits through between two instances. Which tool do you take, and why not ping?",
      a: "iperf3. ping sends small packets and shows only the delay and the loss. iperf3 sends as much as it can and shows the bandwidth. [[man-iperf man-ping]]"
    },
    {
      same: "network#dig", level: "medium",
      imp: "more",
      q: "`dig NAME @DNS-SERVER` shows the right address, but on this one computer the app goes to an old one. Where do you look?",
      a: "In two places on this computer. First the hosts file: programs read it, but the DNS server does not know it. Then saved answers: the system or the app itself may still hold the old address. `getent ahosts NAME` shows what the system gives to programs. If that is right, the app holds the old one, so restart the app. [[man-hosts man-getent man-dig man-resolvedsvc]]"
    },
    {
      same: "sup-dep-asg", level: "medium",
      imp: "more",
      q: "An Auto Scaling group uses the health checks of the load balancer. The app needs four minutes to start, and the group replaces every new instance. What is your first idea?",
      a: "The grace period is too short. If you create the group with the CLI, it is 0 seconds by default. Set it longer than the start of the app. [[aws-autoscaling-ec2-userguide-health-check-grace-period aws-autoscaling-ec2-userguide-ts-as-healthchecks]]"
    },
    {
      same: "web#web-rest", level: "medium",
      imp: "less",
      q: "What is the difference between REST and SOAP?",
      a: "SOAP is a protocol: every message is XML in a fixed envelope, and a file (WSDL) describes the service. REST is a style: it uses normal web addresses and methods, and the data is often JSON. [[man-soaprest]]"
    },
    {
      at: "messages", level: "medium",
      imp: "more",
      q: "A batch call returns 200, but two of ten messages are missing. Where is the error?",
      a: "In the body of the answer. A batch call reports each message alone, and the code 200 is for the whole call. Read the reason for each one. If the message itself is wrong, repair it first. Then send only the failed ones again. [[awssimplequeueservice-apireference-api-sendmessagebatch]]"
    },
    {
      same: "devops#svc", level: "medium",
      imp: "more",
      q: "The pods of an app are ready, but the list of pods behind its Service is empty. What is wrong?",
      a: "The labels. The Service looks for pods with a label, for example `app=orders`, and no pod has it. Often it is a typing mistake. Compare the selector of the Service with the labels of the pods. [[man-kdebugsvc]]"
    },
    {
      same: "network#cidr", level: "medium",
      imp: "more",
      q: "What is the subnet mask of a /26, and how many addresses can you use in AWS?",
      a: "255.255.255.192. A /26 has 64 addresses. AWS keeps 5 in each subnet, so 59 are left. [[vpc-subnet-sizing rfc-4632]]"
    },
    {
      same: "sup-dep-ssm", level: "medium",
      imp: "less",
      q: "What is a bastion host, and what can you use instead?",
      a: "A machine with a public address that you log in to first, to reach private machines from there. With Session Manager you need no such machine and no open port for incoming traffic. But the private machine needs a way out on port 443, through a NAT gateway or VPC endpoints. [[systems-manager-userguide-session-manager systems-manager-userguide-session-manager-prerequisites]]"
    },
    {
      at: "ip", level: "hard",
      imp: "more",
      q: "Plan a VPC with 10.0.0.0/16 and three zones. Each private subnet needs 1,000 instances, and each public subnet needs 200 addresses.",
      a: "Private: 10.0.0.0/22, 10.0.4.0/22 and 10.0.8.0/22, with 1,019 usable addresses each. A /23 has only 507. Public: 10.0.12.0/24, 10.0.13.0/24 and 10.0.14.0/24, with 251 each. Most of the /16 stays free for later. [[vpc-subnet-sizing rfc-4632]]"
    },
    {
      at: "ip", level: "hard",
      imp: "less",
      q: "What is the last address in 10.0.64.0/18?",
      a: "10.0.127.255. A /18 covers 64 steps in the third number, so it goes from 64 to 127. [[rfc-4632]]"
    },
    {
      at: "ip", level: "hard",
      imp: "less",
      q: "How many /26 subnets fit into a /20?",
      a: "64. The difference is 6 bits, and 2 to the power of 6 is 64. [[rfc-4632]]"
    },
    {
      same: "network#mtu", level: "hard",
      imp: "less",
      q: "What is the biggest ping payload that fits into an MTU of 1500 without being split?",
      a: "1472 bytes. The IP header takes 20 bytes and the ICMP header takes 8. [[man-ping rfc-791 rfc-792]]"
    },
    {
      same: "network#overlap", level: "hard",
      imp: "less",
      q: "The office announces 10.0.5.0/24 over a VPN. The VPC uses 10.0.0.0/16. Where does a packet from the VPC to 10.0.5.9 go?",
      a: "It stays in the VPC. The local route wins over routes learned from a VPN, even if those are more specific. The ranges overlap, and that is the real problem. [[vpn-vpn-route-priority vpc-route-tables-priority]]"
    },
    {
      same: "network#gwe", level: "hard",
      imp: "less",
      q: "The route to the S3 gateway endpoint is there, but calls to S3 time out. The security group allows outgoing traffic only to 10.0.0.0/16. What is missing?",
      a: "An outbound rule for port 443 to the S3 prefix list (`pl-...`). The addresses of S3 are not in 10.0.0.0/16. [[pl-gateway-endpoints pl-vpc-endpoints-s3]]"
    },
    {
      same: "network#p-sometimes", level: "hard",
      imp: "more",
      q: "Every fourth request fails. There are four targets, and all are \"healthy\". What is your first idea?",
      a: "One target is broken in a way that the health check does not see. Requests go round in turns, so one of four hits it. Sort the access log by target, and make the health check test more. [[alb-load-balancer-access-logs alb-target-group-health-checks elb-how-elastic-load-balancing-works]]"
    },
    {
      same: "network#ttl", level: "hard",
      imp: "more",
      q: "Somebody lowers the TTL from 86,400 to 60 and changes the address in the same minute. What is wrong with that?",
      a: "Resolvers still hold the old answer with the old TTL, for up to 24 hours. Lower the TTL first, wait until the old one has run out, and then change the address. [[r53-best-practices-dns r53-migrate-dns-domain-in-use]]"
    },
    {
      same: "network#5xx", level: "hard",
      imp: "more",
      q: "You see 502 errors only during deployments. Before and after, everything is fine. What do you check?",
      a: "The old targets stop while they still have open requests. Compare the deregistration delay (300 seconds by default) with your longest request, and make sure that the app finishes its open requests before it stops. [[alb-load-balancer-troubleshooting alb-edit-target-group-attributes]]"
    },
    {
      at: "lb", level: "hard",
      imp: "less",
      q: "All healthy targets are in zone A. The load balancer uses zones A and B. What happens with an ALB, and what with an NLB?",
      a: "The ALB works, because it sends traffic across zones by default. The NLB does not do that by default. Its address in zone B is taken out of DNS, but clients that still remember it fail for a while. [[elb-how-elastic-load-balancing-works nlb-network-load-balancers]]"
    },
    {
      same: "web#lam-vpc", level: "hard",
      imp: "more",
      q: "A Lambda function uses two subnets. Calls to an outside API time out about half of the time. What do you suspect?",
      a: "One of the two subnets has no route to a NAT gateway. Compare the two route tables, and then the two network ACLs. [[lam-configuration-vpc-internet lam-troubleshooting-networking]]"
    },
    {
      same: "network#ipv6", level: "hard",
      imp: "less",
      q: "An instance has an IPv6 address, and the subnet sends 0.0.0.0/0 to the internet gateway. IPv6 does not work. Why?",
      a: "0.0.0.0/0 covers only IPv4. The table needs a route for ::/0 too, and the security group needs IPv6 rules. [[vpc-subnet-route-tables vpc-vpc-migrate-ipv6-add]]"
    },
    {
      same: "network#tls", level: "hard",
      imp: "less",
      q: "A program reports \"unable to get local issuer certificate\". What does it mean, and what is your next step?",
      a: "It cannot find the authority that signed the certificate. Often the server does not send the middle certificate. Look at the chain with `openssl s_client -showcerts`. [[man-opensslerr man-openssl rfc-8446]]"
    },
    {
      at: "firewalls", level: "hard",
      imp: "less",
      q: "The Reachability Analyzer shows `ENI_SG_RULES_MISMATCH`. What do you do?",
      a: "A security group has no rule, in or out, that allows this traffic. The result names the group. Add a rule for exactly this port. For traffic in, name the source. For traffic out, name the destination. [[ra-explanation-codes]]"
    },
    {
      same: "devops#apply", level: "hard",
      imp: "more",
      q: "A `terraform apply` stopped after 8 of 10 resources. You run it again. Do you get 8 new ones?",
      a: "No. The state file lists the 8. The second run makes the 2 that are missing. It replaces only a resource that is marked as tainted, which means half finished. [[tf-cli-commands-apply tf-cli-state-taint]]"
    },
    {
      same: "network#ife", level: "hard",
      imp: "more",
      q: "You have an interface endpoint for SQS. From inside the VPC, `dig sqs.us-east-1.amazonaws.com` shows a public address. What does it tell you?",
      a: "The traffic does not use the endpoint. Private DNS is off for the endpoint, or one of the DNS settings of the VPC is off, or the machine asks another DNS server. [[pl-privatelink-access-aws-services vpc-amazondns-concepts]]"
    },
    {
      same: "network#5xx", level: "hard",
      imp: "skip",
      q: "The ALB log shows the status 460. Who gave up?",
      a: "The client. It closed the connection before the load balancer could answer. Compare the client's timeout with the response time of the app. [[alb-load-balancer-troubleshooting]]"
    },
    {
      same: "linux#ports", level: "hard",
      imp: "more",
      q: "An app listens on 127.0.0.1:8080. `curl localhost:8080` works on the machine. What does the load balancer say?",
      a: "Unhealthy. The health check comes from outside, and the app accepts only connections from its own machine. Let it listen on 0.0.0.0. [[rfc-1122 alb-target-group-health-checks]]"
    },
    {
      same: "network#up", level: "hard",
      imp: "less",
      q: "With a VPN, requests come in through tunnel 1 and answers go out through tunnel 2. The customer's firewall drops them. What do you suggest?",
      a: "This is asymmetric routing. The best fix is to allow it on the customer's device. If the device cannot do that, the customer can tell AWS through BGP which tunnel to prefer. [[vpn-vpn-route-priority]]"
    },
    {
      same: "network#curl", level: "hard",
      imp: "more",
      q: "`curl` shows: name 0.01, tcp 0.02, tls 0.05, first byte 8.10. Where are the 8 seconds lost?",
      a: "In the app or behind it. The network and the certificate were done after 0.05 seconds. Look at the app's log and the database. [[man-curl]]"
    },
    {
      same: "network#numbers", level: "hard",
      imp: "more",
      q: "Now it shows: name 5.02, tcp 5.03, tls 5.06, first byte 5.10. What do you suspect?",
      a: "DNS. Linux waits 5 seconds by default before it asks the next DNS server. So the first server in the list probably does not answer. [[man-curl man-resolvconf]]"
    },
    {
      same: "network#dhcp", level: "hard",
      imp: "less",
      q: "You gave a VPC a new DHCP option set with another DNS server. After one hour some instances still use the old one. Is this a fault?",
      a: "No. An instance takes the new settings when it renews its lease, and this can take a few hours. You can renew it by hand on the instance. [[vpc-dhcpoptionset]]"
    },
    {
      at: "vpc", level: "hard",
      imp: "less",
      q: "A partner says: \"Our service is only in zone us-east-1a.\" Your instances are in us-east-1a too, but the partner means another zone. How can this be?",
      a: "The letters can point to different places in different accounts. Compare the zone ID, such as use1-az1. It is the same for everybody. [[global-infrastructure-regions-az-ids]]"
    },
    {
      at: "hybrid", level: "hard",
      imp: "more",
      q: "Both VPN tunnels to AWS end on one router in the office. The customer says: \"We are safe, we have two tunnels.\" What do you say?",
      a: "You are safe if AWS works on one tunnel. You are not safe if your router or your internet line fails, because both tunnels need them. A second router, and better a second provider, closes this gap. [[wellarchitected-framework-rel02-bp02 vpn-vpntunnels]]"
    }
  ];
})();

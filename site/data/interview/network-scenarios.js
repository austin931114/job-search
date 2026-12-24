// Networking interview guide, part 5: troubleshooting scenarios with the order of checks. Original scenarios.
(function () {
  var G = window.INTERVIEW.network;
  G.scenarioGroups = [
    { id: "reach", title: "Reaching a server or a website" },
    { id: "lb", title: "Load balancers and web errors" },
    { id: "names", title: "Names and CloudFront" },
    { id: "run", title: "Lambda, S3 and containers" },
    { id: "conn", title: "Connected networks" },
    { id: "remote", title: "Remote users and special cases" }
  ];
  G.scenarios = [
    {
      id: "nsc-1",
      group: "reach",
      imp: "more",
      title: "A private instance cannot reach the internet",
      says: "Our server in the private subnet cannot download updates.",
      steps: [
        "If you can log in to it: `dig`, then `curl -v`. Is it the name or the path?",
        "Route table of its subnet: does 0.0.0.0/0 go to a NAT gateway?",
        "Is there a more specific route that sends the traffic somewhere else?",
        "NAT gateway: is it \"Available\", and is its type \"public\"? A zonal one, the usual kind, must be in a public subnet.",
        "Route table of that public subnet: does 0.0.0.0/0 go to the internet gateway?",
        "Security group of the instance: is outgoing traffic allowed?",
        "Network ACLs of both subnets: the request out, the reply in on ports 1024 to 65535."
      ],
      cause: "The private subnet has no route to a NAT gateway that works.",
      proof: "The route table of the subnet has no line for `0.0.0.0/0` to a NAT gateway, or the gateway is in a subnet without a route to the internet gateway.",
      fix: "Add the missing route, or create a public NAT gateway in a public subnet.",
      tell: "Your server is in a private subnet, and at the moment it has no way out. Please add a route to a NAT gateway in a public subnet. This opens the way out only. Nobody can come in through it.",
      s: "vpc-nat-gateway-troubleshooting vpc-custom-network-acl vpc-vpc-nat-gateway"
    },
    {
      id: "nsc-2",
      group: "reach",
      imp: "more",
      title: "SSH times out",
      says: "I cannot log in to my instance. The connection times out.",
      steps: [
        "Is the instance running, and are its status checks green?",
        "Does it have a public IP address, and is that the one you use? It changes after stop and start.",
        "Route table: does 0.0.0.0/0 go to the internet gateway?",
        "Security group: port 22 from your current address? Home and office addresses change.",
        "Network ACL: port 22 in, ports 1024 to 65535 out.",
        "Does the company firewall block port 22 on the way out?",
        "On Windows it is remote desktop (RDP) with port 3389. The checks are the same.",
        "All of this is right? Then look inside with Session Manager or the EC2 serial console. The machine can have its own firewall, or it has no memory left."
      ],
      cause: "Most often, the security group still allows your old address, or the instance got a new public address after a stop and start.",
      proof: "Compare the address in the rule for port 22 with the one you have today, and the address you type with the one in the console.",
      fix: "Allow your present address for port 22. Usually the security group still allows your old address. For private instances use Session Manager or an EC2 Instance Connect Endpoint, so that no port has to be open to the internet. The older way is a **bastion host**: a machine with a public address that you log in to first.",
      tell: "Your server runs, but the rule for port 22 still names the address you had before. Please put in the one you have now. If yours changes often, use Session Manager. Then no port has to be open.",
      s: "ec2-troubleshootinginstancesconnecting systems-manager-userguide-session-manager ec2-connect-with-ec2-instance-connect-endpoint ec2-ec2-serial-console ec2-troubleshootinginstances man-iptables"
    },
    {
      id: "nsc-3",
      group: "reach",
      imp: "more",
      title: "SSH says \"Permission denied (publickey)\"",
      says: "The server answers, but it does not let me in.",
      steps: [
        "The network works. Leave routes and firewalls alone.",
        "Is the user name right for this system, for example ec2-user or ubuntu?",
        "Is it the right private key for this instance?",
        "On your side: is the key file readable only by you?",
        "On the server: are the permissions of the home folder and the .ssh folder right?",
        "Run `ssh -vvv` to see which key is offered."
      ],
      cause: "The user name or the private key is wrong. The network is fine.",
      proof: "The server answers at once, and `ssh -vvv` shows that it says no to each key you offer.",
      fix: "Use the right user name and key.",
      tell: "You do get to the server, so nothing is wrong with the network. It doesn't know this key for this name. Please try the name `ec2-user`, or `ubuntu` on Ubuntu, with the key that was chosen when the server was made.",
      s: "ec2-troubleshootinginstancesconnecting"
    },
    {
      id: "nsc-4",
      group: "reach",
      imp: "more",
      title: "The website times out",
      says: "The page loads for a minute and then gives up.",
      steps: [
        "`dig` the name. Does it lead to the right address or load balancer?",
        "`curl -v`. Does it hang at \"Trying\"? Then it is the path.",
        "Is the load balancer internet-facing, and in public subnets?",
        "Security group of the load balancer: port 443 from everywhere?",
        "Network ACL of those subnets: 443 in, ports 1024 to 65535 out.",
        "If it connects and then waits, look at the targets and the app."
      ],
      cause: "Something drops the packets before the app: most often port 443 isn't open in the security group, or the subnet has no route to the internet gateway.",
      proof: "`curl -v` hangs at `Trying`, so the connection never opens.",
      fix: "Open port 443 in the security group, or fix the route of the subnet.",
      tell: "Your app isn't the problem. Visitors can't get in, because port 443 isn't open on your load balancer. Please allow it from everywhere, then the page loads.",
      s: "alb-load-balancer-troubleshooting ec2-troubleshootinginstancesconnecting"
    },
    {
      id: "nsc-5",
      group: "reach",
      imp: "more",
      title: "Connection refused",
      says: "It fails at once with 'connection refused'.",
      steps: [
        "The machine answered, so the route and the firewalls of AWS are fine.",
        "Is the app running? Look at the service or the container.",
        "`ss -ltnp`: does it listen on the port that the client uses?",
        "Does it listen on 0.0.0.0, or only on 127.0.0.1?",
        "In a container: is the port passed on to the machine?",
        "Read the app's log. Did it crash at the start?",
        "Rare: a firewall inside the machine rejects the packet and does not drop it. The client then gets the same error."
      ],
      cause: "Nothing listens on this port: the app is down, or it listens only on `127.0.0.1`.",
      proof: "The error comes at once, and `ss -ltnp` has no line for the port, or one with `127.0.0.1`.",
      fix: "Start the app, or make it listen on the right port and address.",
      tell: "Your server answers, so the network is fine. The program on this port isn't running. Please start it again, and send me the last lines of its log, so that we see why it stopped.",
      s: "rfc-9293 rfc-1122 man-ss man-iptablesext"
    },
    {
      id: "nsc-6",
      group: "reach",
      imp: "more",
      title: "The public IP address changed",
      says: "We restarted the server at the weekend. Now nobody can reach it.",
      steps: [
        "Was it a stop and start, or only a reboot? Only stop and start changes the address.",
        "Compare: `dig` the name, and look at the address of the instance now.",
        "Update the DNS record.",
        "Remind the customer of the TTL. Some users need a little longer.",
        "Check allow lists at partners."
      ],
      cause: "The server was stopped and started, and that gave it a new public address. The DNS record still has the old one.",
      proof: "`dig` gives another address than the one that the instance has now.",
      fix: "Put the new address into the DNS record. Use an Elastic IP or a load balancer, so that this cannot happen again.",
      tell: "When your server was stopped and started at the weekend, it got a new address. Its name still leads to the old one. Please update the DNS record. Some visitors need a little longer after that. With a fixed address, this can't happen again.",
      s: "ec2-using-instance-addressing ec2-elastic-ip-addresses-eip r53-best-practices-dns"
    },
    {
      id: "nsc-7",
      group: "reach",
      imp: "less",
      title: "Everything looks right, but the internet is blocked",
      says: "Routes, security groups and network ACLs are fine. Still no traffic.",
      steps: [
        "Is an internet gateway attached to this VPC?",
        "Is VPC Block Public Access on? `aws ec2 describe-vpc-block-public-access-options`",
        "Flow logs with the field `reject-reason`: does it say BPA?",
        "Is there an exclusion for this VPC or subnet?",
        "Run the Reachability Analyzer from the internet gateway to the instance."
      ],
      cause: "VPC Block Public Access is on. It stops the traffic, whatever the routes and rules say.",
      proof: "The flow logs give BPA as the `reject-reason`, and `aws ec2 describe-vpc-block-public-access-options` shows that the setting is on.",
      fix: "If the traffic is wanted, add an exclusion for this subnet. Ask the security team first.",
      tell: "Your routes and rules are right. But somebody switched on a setting that closes your VPCs to the internet. Please ask your security team if this subnet may be an exception.",
      s: "vpc-security-vpc-bpa vpc-flow-log-records ra-how-reachability-analyzer-works"
    },
    {
      id: "nsc-8",
      group: "reach",
      imp: "less",
      title: "A removed rule does not cut the connection",
      says: "We removed the SSH rule, but the user is still connected.",
      steps: [
        "This can be normal. The security group remembers open connections and lets them go on.",
        "Exception: if the rules were open to everyone in both directions, the connection was not remembered. Then it drops at once.",
        "New connections are already blocked. Test one.",
        "To cut the open one now, use a \"deny\" rule in the network ACL, which remembers nothing.",
        "Or end the session on the machine."
      ],
      cause: "Nothing is broken: a security group lets connections go on that are already open.",
      proof: "A new SSH connection gets no answer, while the old one still works.",
      fix: "Explain it. In an emergency, use the network ACL.",
      tell: "The rule is gone, and nobody new can get in. The connection that was already open goes on until it ends. If it has to stop now, we can cut it with a rule in the network ACL.",
      s: "ec2-security-group-connection-tracking vpc-vpc-network-acls"
    },
    {
      id: "nsc-9",
      group: "reach",
      imp: "more",
      title: "The app cannot reach the database",
      says: "The app says: could not connect to the database.",
      steps: [
        "From the app's own machine or container: `nc -vz <database name> <port>`.",
        "Name fails: DNS. Look at the VPC's DNS settings.",
        "Timeout: does the database's security group allow the port from the app's security group?",
        "Refused: is the database running, and is it the right port?",
        "It connects: check the user, the password, the encryption setting and the connection limit.",
        "Is the app in another VPC? Then check peering, routes and overlapping ranges."
      ],
      cause: "Most often, the security group of the database doesn't let the app in.",
      proof: "`nc -vz` from the app's own machine ends in a timeout. `refused` would mean the database itself, and an unknown name would mean DNS.",
      fix: "Allow the app's security group as the source, not a single address.",
      tell: "The app doesn't get through to the database, because the security group of the database doesn't let it in. Please allow the security group of the app there, not a single address. Then new servers work as well.",
      s: "rds-chap-troubleshooting vpc-security-group-rules"
    },
    {
      id: "nsc-10",
      group: "lb",
      imp: "more",
      title: "The load balancer shows unhealthy targets",
      says: "All our targets are red after the deployment.",
      steps: [
        "Read the reason: `aws elbv2 describe-target-health`.",
        "`Target.Timeout`: does the instance's security group allow the health check port from the load balancer?",
        "Does the app listen on that port, and for everyone?",
        "`Target.ResponseCodeMismatch`: call the health path yourself with `curl`. Which code comes back?",
        "Is the app slower than the timeout of the check (5 seconds by default)?",
        "Does the app expect a certain host name? The check sends the target's private address.",
        "Network ACLs: the check port in, ports 1024 to 65535 out."
      ],
      cause: "After a deployment, most often the app answers on another port or path than the health check asks for.",
      proof: "`aws elbv2 describe-target-health` gives the reason: `Target.ResponseCodeMismatch` is the path, and `Target.Timeout` is the port or the security group.",
      fix: "Correct the port, the path or the rule. If it started with a deployment, roll back first.",
      tell: "Since the deployment, the app doesn't answer the test of the load balancer as expected. I'd go back to the version before, so that your site is up. Then we compare the path of the test with the new version.",
      s: "alb-target-group-health-checks alb-load-balancer-troubleshooting"
    },
    {
      id: "nsc-11",
      group: "lb",
      imp: "more",
      title: "502 from the load balancer",
      says: "Some users see '502 Bad Gateway'.",
      steps: [
        "Who made it? `HTTPCode_ELB_5XX_Count` or `HTTPCode_Target_5XX_Count`.",
        "Access log: which target, and did it give a status code?",
        "Is the app crashing or restarting? Read its log.",
        "Only some requests: is the app's keep-alive time shorter than the load balancer's 60 seconds?",
        "Only in deployments: are targets removed too early? Look at the deregistration delay.",
        "HTTPS to the target: does the TLS handshake work?",
        "A Lambda target: did it fail, time out, or send more than 1 MB?"
      ],
      cause: "The app crashes, or it closes connections that the load balancer still uses, because its keep-alive time is shorter than 60 seconds.",
      proof: "The access log has no status code from the target. If the app restarts at that second, it crashed. If only some requests fail and the app runs on, it is the keep-alive time.",
      fix: "Repair the app, or make its keep-alive time longer than the load balancer's idle timeout.",
      tell: "Some requests fail, because your app hangs up a moment before the load balancer sends the next one. Please set the keep-alive time of the app to more than 60 seconds. I look at the numbers again after the change.",
      s: "alb-load-balancer-troubleshooting alb-edit-load-balancer-attributes alb-load-balancer-access-logs"
    },
    {
      id: "nsc-12",
      group: "lb",
      imp: "more",
      title: "503 from the load balancer",
      says: "The site says '503 Service Unavailable' since this morning.",
      steps: [
        "Does the target group have any registered targets?",
        "Are they \"unused\"? Then the instances are stopped, no listener rule uses this group, or their zone is not turned on.",
        "Did a deployment or a scaling action remove all of them?",
        "Does the listener rule send the request to the right target group?",
        "If the targets are only unhealthy, a 503 is not the normal result. The load balancer then tries all of them."
      ],
      cause: "The load balancer has no target: the target group is empty, or the rule points to an empty one.",
      proof: "`aws elbv2 describe-target-health` shows an empty list, or targets that are `unused`.",
      fix: "Start or register the targets, or point the rule to the right group.",
      tell: "The load balancer works, but it has no server to send your visitors to. Please add the servers to the group again. Then we find out why they were taken out.",
      s: "alb-load-balancer-troubleshooting alb-target-group-health-checks"
    },
    {
      id: "nsc-13",
      group: "lb",
      imp: "more",
      title: "504 from the load balancer",
      says: "Big reports end with '504 Gateway Timeout'.",
      steps: [
        "When does it come? After about 10 seconds: no connection. After about 60 seconds: a slow app.",
        "No connection: check the target's security group, the port and the network ACL.",
        "Slow app: look at `TargetResponseTime` and the app's log.",
        "What does the app wait for? A database, or an outside service without a way out?",
        "Is it one path only, or all?"
      ],
      cause: "The big reports take longer than the 60 seconds that the load balancer waits.",
      proof: "The error comes after about 60 seconds, and `TargetResponseTime` is just as high. After about 10 seconds, it would be the connection.",
      fix: "Repair the path or make the request faster. Raise the idle timeout only if the work is really long.",
      tell: "Small reports are ready in time. Big ones need more than a minute, and then the load balancer gives up. The report has to become faster, or be made in the background. Until then, please choose a shorter period.",
      s: "alb-load-balancer-troubleshooting alb-load-balancer-cloudwatch-metrics alb-application-load-balancers"
    },
    {
      id: "nsc-50",
      group: "lb",
      imp: "more",
      title: "Auto Scaling replaces the servers again and again",
      says: "New servers start, run for some minutes and disappear. The site never gets stable.",
      steps: [
        "An **Auto Scaling group** keeps a chosen number of instances running and replaces the sick ones. Read its activity history: which check failed?",
        "\"ELB system health check failure\" means that the load balancer got no good answer. Compare the path, the port and the expected code with the app.",
        "Does the app need longer to start than the grace period? It is 0 seconds by default when you use the CLI, and 300 seconds in the console.",
        "Does the security group let the load balancer in on this port?",
        "\"EC2 instance status check failure\" means that the machine has a fault. Look at its status checks and its system log. \"EC2 health check\" with the words \"terminated or stopped\" means that somebody or something ended the machine: a person, a script, or AWS, because it took back a Spot instance. CloudTrail shows who made the call.",
        "You need time to look? Put one instance on standby. The group then stops checking it and sends it no traffic, so you can test it."
      ],
      cause: "The health check fails while the app is still starting, so the group replaces servers that would be fine.",
      proof: "The activity history says `ELB system health check failure`, and each server lives only for some minutes.",
      fix: "Repair the health check or the app, or give the app more time to start. Do not just turn the check off.",
      tell: "Your servers aren't broken. They need longer to start than the group waits, so it replaces them too early. Please give them more time before the first check.",
      s: "aws-autoscaling-ec2-userguide-ts-as-healthchecks aws-autoscaling-ec2-userguide-health-check-grace-period aws-autoscaling-ec2-userguide-attach-load-balancer-asg aws-autoscaling-ec2-userguide-as-enter-exit-standby"
    },
    {
      id: "nsc-14",
      group: "lb",
      imp: "more",
      title: "Certificate warning about the name",
      says: "The browser says that the certificate belongs to another site.",
      steps: [
        "`openssl s_client -connect host:443 -servername host </dev/null | openssl x509 -noout -text`. Which names are on it?",
        "Compare them with the exact name in the browser. A wildcard covers one level only.",
        "Does the name lead to the right load balancer?",
        "Is the right certificate on the listener, or only the default one?",
        "Does an old client not send the host name (SNI)?"
      ],
      cause: "The name in the browser isn't on the certificate that the server sends.",
      proof: "`openssl x509 -noout -text` lists the names on it. Yours is missing, or it is one level deeper than the wildcard covers.",
      fix: "Add a certificate that covers the name to the listener.",
      tell: "Your certificate is valid, but it was made for other names. Please request one that covers this name too, and put it on the load balancer. Then the warning is gone.",
      s: "alb-https-listener-certificates acm-acm-concepts alb-load-balancer-troubleshooting"
    },
    {
      id: "nsc-15",
      group: "lb",
      imp: "more",
      title: "The certificate did not renew",
      says: "Our certificate is from ACM. Why has it expired?",
      steps: [
        "Was it imported? ACM does not renew imported certificates.",
        "Is it in use by an AWS service, such as a load balancer? Otherwise it may not be renewed.",
        "Is the CNAME record for the validation still in DNS?",
        "Does the domain still use the DNS zone where that record is?",
        "Was it validated by email? Then the owner of the domain must click a link for every renewal. From September 30, 2027, ACM plans to stop renewing these, so switch them to DNS validation before then.",
        "Check every Region. Each one has its own certificate."
      ],
      cause: "ACM couldn't renew it: the CNAME record for the validation is gone from DNS, or the certificate was imported.",
      proof: "The console shows the type `Imported`, or `dig` doesn't find the CNAME record any more.",
      fix: "ACM does not renew an expired certificate. Request a new one with DNS validation, add the CNAME record, and put the new certificate on the load balancer. Leave the record in place. As of December 2026, a public certificate from ACM is valid for 198 days. Until February 2026 it was 395. So a broken renewal shows sooner. The public limit falls to 100 days on March 15, 2027, and ACM had announced no change for that by December 23, 2026.",
      tell: "ACM renews a certificate only while one record stays in your DNS, and that record is gone. Please request a new certificate, add the record that it names, and leave it there. Then the next renewal works by itself.",
      s: "acm-managed-renewal acm-troubleshooting-renewal acm-dns-validation acm-email-to-dns-migration man-acmemail man-acm198 man-acmhistory man-cabsc081"
    },
    {
      id: "nsc-16",
      group: "lb",
      imp: "less",
      title: "A target cannot call its own load balancer",
      says: "A service behind our NLB calls itself, and some calls time out.",
      steps: [
        "Is the client also a target of this Network Load Balancer?",
        "Is client IP preservation on for the target group?",
        "If both are true, it fails each time the load balancer picks the same machine.",
        "Is it only about one in N calls, with N targets? That fits."
      ],
      cause: "The load balancer sometimes sends the call back to the machine that it came from. With client IP preservation on, that can't work.",
      proof: "With N targets, about one in N calls fails, and the setting is on for this target group.",
      fix: "Turn client IP preservation off, or call the service directly.",
      tell: "When your service calls itself through the load balancer, the call sometimes comes back to the same machine, and then it hangs. Please switch off client IP preservation for this group, or call the service directly.",
      s: "nlb-load-balancer-troubleshooting nlb-edit-target-group-attributes"
    },
    {
      id: "nsc-47",
      group: "lb",
      imp: "more",
      title: "\"Too many redirects\" behind a load balancer or a CDN",
      says: "Since we put a load balancer with HTTPS in front, the browser says: too many redirects.",
      steps: [
        "See the loop: `curl -sIL --max-redirs 5 https://www.example.com`. Does it send you to the same address again and again? If two addresses take turns, for example with and without www, two redirect rules contradict each other.",
        "Where does HTTPS end? If it ends at the load balancer or the CDN, the app often gets plain HTTP.",
        "Does the app send every HTTP request to HTTPS? Then it sends the user back to the start each time.",
        "Does the app read the header `X-Forwarded-Proto`? It says how the client connected to the load balancer. With a CDN in front, this client is the CDN and not the user.",
        "With a CDN in front: does the CDN connect to your server with HTTP or with HTTPS?"
      ],
      cause: "HTTPS ends at the load balancer, so the app sees plain HTTP and sends every visitor to HTTPS, again and again.",
      proof: "`curl -sIL` shows the same address in each redirect, and the app doesn't read `X-Forwarded-Proto`.",
      fix: "Without a CDN: let the load balancer send port 80 to 443, and let the app trust `X-Forwarded-Proto`. With a CDN: let the CDN connect to your server with HTTPS, and let the CDN send the users from HTTP to HTTPS.",
      tell: "Your visitors already come with HTTPS, but the app doesn't notice it and sends them there again. It has to read one header from the load balancer. That's a small change in its settings.",
      s: "alb-x-forwarded-headers alb-rule-action-types man-cfredirect cf-requestandresponsebehaviorcustomorigin"
    },
    {
      id: "nsc-48",
      group: "lb",
      imp: "more",
      title: "Small uploads work, big ones fail",
      says: "Users can upload a photo, but not a video.",
      steps: [
        "Read the status code. **413** means that one of the machines on the way has a size limit. The header `Server` and the text help you to see which one. A **403** can come from a web firewall: the core rule set of AWS WAF blocks every body over 8 KB.",
        "Compare with the known limits: API Gateway 10 MB, Lambda 6 MB, Lambda behind an ALB 1 MB, the web server nginx 1 MB if nobody changed it, and Cloudflare 100 MB in its Free and Pro plans.",
        "It stops after a fixed time? Then it is a timeout. The number names the device.",
        "It hangs without an error, and only on one network, such as a VPN? Think of the packet size (MTU).",
        "Try files of different sizes until you know the exact limit."
      ],
      cause: "One of the machines on the way has a limit for the size of an upload.",
      proof: "The answer is a 413, or a 403 from a web firewall. The largest file that works tells you which limit it is: 1 MB is typical for nginx, 10 MB for API Gateway.",
      fix: "On your own web server, raise the limit. The limits of API Gateway and Lambda are fixed. For big files, give the browser a **presigned URL**, a signed address with which it uploads directly to S3.",
      tell: "Your users have hit a size limit, and videos are above it. For large files, the usual way is an upload directly to S3 with a signed address. Photos can stay as they are.",
      s: "apigw-api-gateway-execution-service-limits-table lam-gettingstarted-limits alb-lambda-functions man-nginx man-cf413 waf-developerguide-aws-managed-rule-groups-baseline s3-presignedurluploadobject vpc-path-mtu-discovery"
    },
    {
      id: "nsc-49",
      group: "lb",
      imp: "less",
      title: "\"Connection reset by peer\"",
      says: "The app is connected. Then, from time to time: connection reset by peer.",
      steps: [
        "When does it happen: after a quiet time, under load, or in the middle of an answer?",
        "After a quiet time: an idle timeout. The server itself can close a kept connection, nginx after 75 quiet seconds by default, and the app then uses it once more. Or a device on the way closes it: a NAT gateway answers with a reset if the app goes on after 350 quiet seconds.",
        "Under load: did the server run out of memory or of connections? Look at its metrics and its log at this second.",
        "In the middle of an answer: did the app on the other side crash or restart? Read its log at this second.",
        "Who sent the reset? Record on both machines: `sudo tcpdump -ni any 'tcp[tcpflags] & tcp-rst != 0'`. This filter sees only IPv4. If neither machine sent it, a device between them did."
      ],
      cause: "Most often, one side closes a connection after a quiet time, and the other side uses it once more.",
      proof: "It happens after a pause, and the length of the pause fits a limit: 75 seconds for nginx, 350 for a NAT gateway.",
      fix: "Send keepalives, or close unused connections before the shortest idle timeout. Repair the app if it crashes. Let the client try again, but only for requests that may be repeated.",
      tell: "Your app keeps connections open and uses them again later. After a quiet time, the other side has closed them. Please let the app send a keepalive now and then, or close connections that it doesn't use.",
      s: "rfc-9293 vpc-nat-gateway-troubleshooting man-nginx man-pcapfilter man-tcpdump rfc-9110"
    },
    {
      id: "nsc-17",
      group: "names",
      imp: "more",
      title: "The name does not resolve (NXDOMAIN)",
      says: "The browser says: server not found.",
      steps: [
        "`dig name`: check the status. Check the spelling.",
        "`dig NS domain`: do the name servers match the hosted zone in Route 53?",
        "Is the record in that zone? Two zones with the same name are a classic trap.",
        "Inside a VPC: does a private zone with the same name hide it?",
        "Is the record brand new? \"No such name\" may be saved for a while.",
        "Is the domain expired or suspended?"
      ],
      cause: "The record stands in a zone that nobody asks, because the domain points to other name servers.",
      proof: "`dig NS domain` gives other name servers than the hosted zone that has your record.",
      fix: "Add the record to the zone that is really in use, or correct the name servers at the registrar.",
      tell: "Your record is there, but in a zone that nobody asks. Please add it to the zone that is in use, or correct the name servers at the company where you bought the domain.",
      s: "r53-troubleshooting-new-dns-settings-not-in-effect r53-troubleshooting-domain-unavailable r53-hosted-zone-private-considerations rfc-2308"
    },
    {
      id: "nsc-18",
      group: "names",
      imp: "less",
      title: "The name fails with SERVFAIL",
      says: "Our domain stopped working for many users. dig says SERVFAIL.",
      steps: [
        "`dig +trace name`: at which step does it stop?",
        "Ask each name server of the domain directly. Do all of them answer?",
        "Was the hosted zone deleted and made again? It then has new name servers.",
        "Did somebody change DNSSEC, the signature on DNS records? The key at the registrar and in the zone must match.",
        "Inside a VPC: does a Resolver rule send the question to a server that does not answer?"
      ],
      cause: "The domain points to name servers that don't answer for it any more, or its DNSSEC key no longer matches.",
      proof: "`dig +trace` stops at the last step, at the name servers of your domain.",
      fix: "Make the name servers at the registrar match the zone, and repair DNSSEC.",
      tell: "The questions for your domain get lost at the last step, because the registrar still names the old name servers. Please enter the ones of your present zone there. It can take up to two days until everybody has the change.",
      s: "r53-dns-configuring-dnssec-troubleshoot r53-troubleshooting-domain-unavailable man-dig rfc-1035"
    },
    {
      id: "nsc-19",
      group: "names",
      imp: "more",
      title: "It works by IP address but not by name",
      says: "I can open the app with its IP address, but not with its name.",
      steps: [
        "The path to this address is fine, so look at DNS first.",
        "On the machine with the problem: `dig name`. Which server answers, and what? If it is the same address, DNS is fine too. Then the web server or the load balancer treats this name differently.",
        "Ask the VPC's own server: `dig name @169.254.169.253`.",
        "Are both DNS settings of the VPC on?",
        "Is the private zone linked to this VPC?",
        "Does the DHCP option set name another DNS server that does not know the zone?"
      ],
      cause: "This machine asks a DNS server that doesn't know the private zone, or the zone isn't linked to the VPC.",
      proof: "`dig name` gives no address here. If `dig name @169.254.169.253` does, the machine asks the wrong server. If not, the zone isn't linked.",
      fix: "Link the zone to the VPC, turn on the settings, or add forwarding on the custom DNS server.",
      tell: "The app is fine, and so is the way to it. Only its name isn't known here. Please link the private zone to this VPC. Then the name works on every machine in it.",
      s: "vpc-amazondns-concepts vpc-dhcpoptionsetconcepts r53-hosted-zone-private-considerations"
    },
    {
      id: "nsc-20",
      group: "names",
      imp: "more",
      title: "Some users still reach the old server",
      says: "We changed the DNS record two hours ago. Half of the users see the old site.",
      steps: [
        "Ask an authoritative name server: is the new value there?",
        "What was the TTL before the change?",
        "Ask two public resolvers and look at the TTL that is left.",
        "Is it the domain's name servers that changed? That can take up to two days.",
        "Keep the old server running until then."
      ],
      cause: "Nothing is broken: DNS servers keep the old address until its TTL ends.",
      proof: "An authoritative name server already gives the new value. A public resolver still gives the old one, with some TTL left.",
      fix: "Wait for the TTL. Next time, lower it before the change.",
      tell: "Your change is right, and it is active. Many providers still remember the old address, and that ends by itself. Please leave the old server on until then. Next time, lower the TTL before the change.",
      s: "r53-troubleshooting-new-dns-settings-not-in-effect r53-best-practices-dns r53-migrate-dns-domain-in-use"
    },
    {
      id: "nsc-21",
      group: "names",
      imp: "less",
      title: "DNS failover does not happen",
      says: "Our main site is down, but users are not sent to the backup.",
      steps: [
        "Does the main record have a health check? For an alias: is \"Evaluate target health\" on?",
        "What does the health check say? Does it test the thing that is broken?",
        "Is the backup healthy? If everything is unhealthy, Route 53 treats all as healthy.",
        "How long is the TTL? Users keep the old answer until it ends.",
        "Does the app or its runtime save addresses for too long?"
      ],
      cause: "Route 53 doesn't know that the main site is down: the record has no health check, or the check tests something that still works.",
      proof: "The health check is green or missing, although the site is down.",
      fix: "Link a real health check to the main record and use a TTL of 60 seconds.",
      tell: "The backup is ready, but DNS never heard that the main site is down. The check tests something that still works. Please let it test a page that your users need, and set the TTL to 60 seconds.",
      s: "r53-dns-failover-problems r53-dns-failover-simple-configs r53-best-practices-dns"
    },
    {
      id: "nsc-22",
      group: "names",
      imp: "less",
      title: "The health check is red, but the site works",
      says: "Route 53 says unhealthy. I can open the site.",
      steps: [
        "Read the reason that the checkers report: `aws route53 get-health-check-status`.",
        "Is the address private? The public kind of check cannot reach it. Use a private endpoint health check, which runs from your VPC.",
        "Does a security group or firewall block the health checkers?",
        "Does the check use the right port, path and host name?",
        "Does the page answer within 2 seconds after the connection, with a code from 200 to 399?"
      ],
      cause: "The health checkers can't get to the site: a firewall stops them, or the check has the wrong port, path or host name.",
      proof: "`aws route53 get-health-check-status` names the reason, for example a timeout or a code outside 200 to 399.",
      fix: "Allow the prefix list of the health checkers, or point the check to a fast and simple path.",
      tell: "Your site is fine. The test from Route 53 doesn't get through, because your firewall doesn't know its addresses. Please allow their list, or let the test ask for a small, fast page.",
      s: "r53-dns-failover-determining-health-of-endpoints r53-dns-failover-router-firewall-rules r53-health-checks-private-endpoints"
    },
    {
      id: "nsc-23",
      group: "names",
      imp: "more",
      title: "CloudFront returns a 502",
      says: "Our site behind CloudFront shows a 502.",
      steps: [
        "Ask the origin directly with `curl -v`. Does it fail there too?",
        "`openssl s_client` to the origin: has its certificate expired, or is it self-signed?",
        "Does the certificate cover the origin's name, or the host name that CloudFront sends on?",
        "Is the certificate chain complete and in the right order?",
        "Does the origin listen on the port in the CloudFront settings?",
        "Does the error name `NonS3OriginDnsError`? Then the origin's name does not resolve."
      ],
      cause: "CloudFront doesn't accept the certificate of your server, most often because it has expired or has another name.",
      proof: "`openssl s_client` to the origin shows the dates and the names on its certificate.",
      fix: "Put a valid certificate with the right name on the origin.",
      tell: "Visitors get to CloudFront, but CloudFront doesn't accept the certificate on your own server any more. Please put a valid one with the right name there. Then the pages are back.",
      s: "cf-http-502-bad-gateway"
    },
    {
      id: "nsc-24",
      group: "names",
      imp: "more",
      title: "CloudFront returns a 504",
      says: "Users see a 504, and the page names CloudFront.",
      steps: [
        "`curl` with times to the origin: does it connect, and how long is the first byte?",
        "Does the origin's security group or firewall allow CloudFront?",
        "Can CloudFront reach the origin at all? A private origin needs the feature \"VPC origins\".",
        "Is the origin slow under load? Look at its response time."
      ],
      cause: "CloudFront gets no answer from your server: its firewall doesn't let CloudFront in, or the server is too slow.",
      proof: "`curl` with times to the origin: either it never connects, or the first byte takes very long.",
      fix: "Open the firewall for CloudFront, or make the origin faster.",
      tell: "CloudFront waits for your server and gets no answer in time. Please check that the firewall of the server still lets CloudFront in. If it does, the server is too slow, and we look at that next.",
      s: "cf-http-504-gateway-timeout cf-private-content-vpc-origins cf-downloaddistvaluesorigin"
    },
    {
      id: "nsc-25",
      group: "names",
      imp: "less",
      title: "CloudFront returns a 403",
      says: "The new domain gives a 403. The old one works.",
      steps: [
        "Is the new domain added to the distribution, with a certificate for it?",
        "Is the origin S3? Then check the bucket policy. Check also if the file exists, because S3 can answer 403 for a missing file.",
        "Did the web firewall (AWS WAF) block the request?",
        "Is there a rule that blocks the user's country?"
      ],
      cause: "The new domain isn't added to the distribution yet, so CloudFront says no.",
      proof: "The old domain works, and the new one isn't in the list of names in the distribution.",
      fix: "Add the domain name to the distribution, or correct the bucket policy.",
      tell: "Your site is fine, and the old address still works. CloudFront just doesn't know the new name yet. Please add it to the distribution, together with a certificate for it.",
      s: "cf-http-403-permission-denied cf-cnames-and-https-requirements amazons3-api-api-getobject"
    },
    {
      id: "nsc-26",
      group: "names",
      imp: "more",
      title: "Users see old content after a deployment",
      says: "We deployed an hour ago. Some users still see the old page.",
      steps: [
        "Ask the origin directly: is the new version there?",
        "If yes, the copy in CloudFront is old. How long may it be kept?",
        "Create an invalidation for the paths that changed.",
        "Is the copy in the user's browser old as well?",
        "Do different users need different answers, but the cache does not separate them? Look at the cache key."
      ],
      cause: "CloudFront still has the old copy, and keeps it until its time ends or you remove it.",
      proof: "The origin already gives the new page, while the answer through CloudFront says `x-cache: Hit from cloudfront`.",
      fix: "Invalidate the changed pages now. For the future, use file names with a version for images and scripts. Give the page itself a short cache time, because its name stays the same.",
      tell: "The new version is on your server, but CloudFront still sends its saved copy. We remove the copies of the changed pages now. For later, please give images and scripts a new name with each version.",
      s: "cf-expiration cf-invalidation cf-updatingexistingobjects cf-understanding-the-cache-key"
    },
    {
      id: "nsc-27",
      group: "run",
      imp: "more",
      title: "A Lambda function in a VPC has no internet",
      says: "Since we connected it to the VPC, our function times out.",
      steps: [
        "Does the function need the VPC at all?",
        "List all its subnets. Does each one have a route to a NAT gateway?",
        "Is one of them a public subnet? That does not help a Lambda function.",
        "Does it call only AWS services? Then VPC endpoints are enough.",
        "Does its security group allow the traffic out?",
        "Network ACL: ports 1024 to 65535 back in."
      ],
      cause: "In the VPC the function has no way out, because its subnets have no route to a NAT gateway.",
      proof: "The route table of one of its subnets has no line for `0.0.0.0/0` to a NAT gateway. A public subnet doesn't help a Lambda function.",
      fix: "Use private subnets with a route to a NAT gateway, or VPC endpoints.",
      tell: "When you connected the function to your VPC, it lost its own way to the internet. Please use private subnets with a route to a NAT gateway. If it only calls AWS services, endpoints are enough.",
      s: "lam-configuration-vpc-internet lam-troubleshooting-networking"
    },
    {
      id: "nsc-28",
      group: "run",
      imp: "more",
      title: "Nine of ten Lambda runs work, and one fails",
      says: "It works nine times out of ten.",
      steps: [
        "Compare a good and a bad run in the log: error, duration, input.",
        "`Throttles` above zero: the limit for copies at the same time is reached.",
        "Duration close to the limit: raise it, or find the slow call.",
        "Only on the first run after a pause: a cold start, or an old connection that is dead.",
        "In a VPC: does every subnet have a way out?",
        "Does a custom network ACL allow all of 1024 to 65535?",
        "Do retries hide or repeat the failure?"
      ],
      cause: "The run that fails differs in one thing: a subnet without a way out, an old connection that is dead, or the limit for copies at the same time.",
      proof: "A good and a bad run next to each other in the log: the duration, the pause before it, the subnet and `Throttles`.",
      fix: "Follow the difference. Make the code safe to run twice.",
      tell: "It isn't by chance. I've compared good runs with bad ones, and the bad ones all start in the same subnet. That one has no way out. Please give it the same route as the others.",
      s: "lam-lambda-concurrency lam-lambda-runtime-environment lam-invocation-retries lam-troubleshooting-networking lam-best-practices"
    },
    {
      id: "nsc-29",
      group: "run",
      imp: "more",
      title: "S3 through a VPC endpoint: access denied",
      says: "From the VPC we get a 403 from S3. From my laptop it works.",
      steps: [
        "A 403 means that the path works. Look at policies.",
        "Read the full error text. Does it name the VPC endpoint policy?",
        "Endpoint policy: does it allow this bucket and this action?",
        "Bucket policy: does it check the public source address? That does not work through an endpoint.",
        "Bucket policy: does it demand another endpoint ID?",
        "The role of the instance: does it have the permission? `aws sts get-caller-identity`"
      ],
      cause: "A policy says no: the one of the endpoint, or a bucket policy that checks for a public address. Through the endpoint you come with a private one.",
      proof: "A 403 means that S3 answered, so the network is fine. The full error text names the policy.",
      fix: "Correct the policy that the error names. Use `aws:SourceVpce` or `aws:VpcSourceIp` in the bucket policy.",
      tell: "The way to S3 works. But a rule on the bucket only lets in your public address, and through the endpoint you come with a private one. Please allow the endpoint in the bucket policy.",
      s: "s3-troubleshoot-403-errors pl-vpc-endpoints-access pl-vpc-endpoints-s3"
    },
    {
      id: "nsc-30",
      group: "run",
      imp: "less",
      title: "The S3 gateway endpoint does not work from the office",
      says: "Our servers in the office are connected by VPN. They cannot use the S3 endpoint.",
      steps: [
        "Which type is it? A gateway endpoint works only from inside its VPC.",
        "It cannot be reached over VPN, Direct Connect, peering or a transit gateway.",
        "Does the office need private access, or is the public S3 address enough?",
        "If private: create an interface endpoint for S3, and allow port 443 from the office.",
        "Which name do the servers use? The normal S3 name still leads to the public address. Use the endpoint's own DNS name, or send the office's DNS questions to a Route 53 inbound endpoint."
      ],
      cause: "A gateway endpoint works only from inside its own VPC, not over a VPN.",
      proof: "The endpoint has the type `Gateway`, and the calls come from the office.",
      fix: "Use an interface endpoint with its own DNS name for the office. Keep the free gateway endpoint for the VPC.",
      tell: "Nothing is broken. This type of endpoint only works for machines inside the VPC. For the office you need an interface endpoint. The free one can stay for the servers in the VPC.",
      s: "pl-gateway-endpoints s3-privatelink-interface-endpoints"
    },
    {
      id: "nsc-31",
      group: "run",
      imp: "more",
      title: "An interface endpoint times out",
      says: "We created an endpoint for SQS, but the call still hangs.",
      steps: [
        "`dig` the service name from inside. Private address? If not, private DNS is off.",
        "Are both DNS settings of the VPC on?",
        "`nc -vz name 443`. Timeout?",
        "The endpoint's security group: port 443 in from the clients?",
        "The clients' security group: port 443 out?",
        "Is it the right service and the right Region?"
      ],
      cause: "The security group of the endpoint doesn't allow port 443 from the clients.",
      proof: "`dig` gives a private address, so DNS is fine, and `nc -vz name 443` ends in a timeout.",
      fix: "Allow port 443 from the clients in the endpoint's security group.",
      tell: "The endpoint is there, and the name leads to it. But its security group doesn't let your servers in. Please allow port 443 from them there.",
      s: "pl-create-interface-endpoint pl-privatelink-access-aws-services vpc-amazondns-concepts"
    },
    {
      id: "nsc-32",
      group: "run",
      imp: "more",
      title: "A container image cannot be pulled in a private subnet",
      says: "Our tasks do not start. The error says that the image cannot be pulled.",
      steps: [
        "Read the error. \"Not found\" or \"denied\" is a name or permission problem. A timeout is the network.",
        "Where is the image stored? Endpoints help only for ECR, the AWS image store. An image from Docker Hub needs a NAT gateway, and Docker Hub limits the number of pulls.",
        "Is there a route to a NAT gateway?",
        "Without NAT: are there endpoints for `ecr.api` and `ecr.dkr`, and the S3 gateway endpoint?",
        "Is private DNS on, and does the endpoint's security group allow port 443?",
        "Does the S3 endpoint belong to the route table of this subnet?",
        "Does the role have permission to pull? On Fargate it is the task execution role, on EC2 the role of the instance."
      ],
      cause: "The private subnet has no way to the image store. Often the S3 endpoint was forgotten, and the layers of the image are stored in S3.",
      proof: "The error is a timeout, not `denied` or `not found`, and the route table of the subnet has neither a NAT gateway nor the S3 endpoint.",
      fix: "Add the endpoints for `ecr.api`, `ecr.dkr` and S3, or a route to a NAT gateway. Often the S3 endpoint was forgotten. The layers of the image are stored in S3.",
      tell: "The image is fine. Your tasks run in a subnet without internet, and of the endpoints that they need, the one for S3 is missing. Please add it to the route table of this subnet.",
      s: "amazonecs-developerguide-task-cannot-pull-image amazonecr-userguide-vpc-endpoints"
    },
    {
      id: "nsc-33",
      group: "run",
      imp: "more",
      title: "Timeouts through a NAT gateway, only sometimes",
      says: "Our jobs time out now and then. We cannot see a pattern.",
      steps: [
        "When? Only at busy times: `ErrorPortAllocation` above zero means no free ports.",
        "After a pause? `IdleTimeoutCount` rises: the 350-second limit.",
        "To one destination only, or to all?",
        "From one zone only? Compare the route tables and the NAT gateways.",
        "Do big transfers fail more often? NAT gateways drop pieces of TCP packets.",
        "Is a custom network ACL open for all of 1024 to 65535?"
      ],
      cause: "At busy times the NAT gateway has no free ports left, or a connection stays quiet for more than 350 seconds.",
      proof: "`ErrorPortAllocation` is above zero at busy times, or `IdleTimeoutCount` goes up after a pause.",
      fix: "Reuse connections, add addresses to the NAT gateway, use keepalive.",
      tell: "The timeouts come at your busy times. Then too many connections go through one gateway at once. Please let the app reuse its connections, and add an address to the gateway.",
      s: "vpc-nat-gateway-troubleshooting vpc-metrics-dimensions-nat-gateway vpc-nat-gateway-basics"
    },
    {
      id: "nsc-34",
      group: "conn",
      imp: "more",
      title: "Two peered VPCs cannot talk",
      says: "The peering connection is active, but nothing works.",
      steps: [
        "Route table in VPC A: is VPC B's range there, with the peering connection as the target?",
        "Route table in VPC B: is the way back there?",
        "Are they the route tables that the subnets really use?",
        "Security groups: do they allow the other VPC's range?",
        "Network ACLs on both sides, in and out.",
        "Should the traffic go further than the other VPC? That is not possible.",
        "Run the Reachability Analyzer."
      ],
      cause: "A route is missing, usually the way back in the second VPC.",
      proof: "One route table has the range of the other VPC with the peering connection as its target, and the other table doesn't.",
      fix: "Add the missing route, usually on the second side.",
      tell: "The connection between the two networks is fine, but only one side knows the way. Please add the route on the second side, in the route table that its subnets really use.",
      s: "peer-troubleshoot-vpc-peering-connections peer-vpc-peering-routing peer-vpc-peering-basics"
    },
    {
      id: "nsc-35",
      group: "conn",
      imp: "less",
      title: "Two VPCs on a transit gateway cannot talk",
      says: "Both VPCs are attached, but there is no traffic.",
      steps: [
        "VPC A's route table: B's range to the transit gateway?",
        "The transit gateway's route table: is there a route to B? Search for it with the exact address.",
        "Is A's attachment linked to that route table?",
        "The way back: does the route table of B's attachment know A? Does VPC B's route table send A's range to the transit gateway?",
        "Does each attachment have a subnet in the zone of the instance?",
        "Do the two ranges overlap?",
        "Security groups and network ACLs."
      ],
      cause: "A route is missing, in one of the VPCs or in the route table of the transit gateway.",
      proof: "Search the route table of the transit gateway for the exact address in the other VPC. No result means no way. Then check the way back.",
      fix: "Add the missing route, or turn on propagation for the attachment.",
      tell: "Both networks are connected to the transit gateway, but it doesn't know the way to the second one. Please turn on propagation for that attachment. Then the route is there.",
      s: "tgw-how-transit-gateways-work tgw-tgw-vpc-attachments ra-explanation-codes"
    },
    {
      id: "nsc-36",
      group: "conn",
      imp: "less",
      title: "The VPN tunnel stays down",
      says: "We set up the VPN, but the tunnel never comes up.",
      steps: [
        "Does the customer's device start the talk? By default AWS waits.",
        "Is the public address of the device the one in the \"customer gateway\" entry?",
        "Is UDP 500 open? UDP 4500 as well, if there is NAT. And IP protocol 50 (ESP).",
        "Read the tunnel log in CloudWatch Logs. Which phase fails?",
        "Phase 1: the same pre-shared key and settings on both sides?",
        "Phase 2: the same encryption settings and address ranges?",
        "With BGP: the tunnel counts as \"up\" only when BGP works too. Check TCP port 179, the network number (ASN) and the neighbor address."
      ],
      cause: "The settings on the two sides don't match, or the customer's device never starts the talk and AWS waits.",
      proof: "The tunnel log in CloudWatch Logs shows the phase that fails: phase 1 is the key and its settings, phase 2 the encryption settings and the address ranges.",
      fix: "Load the sample configuration from the console for the customer's device and compare line by line.",
      tell: "The two sides don't agree on their settings yet. In the console there is a sample configuration for your device. Please download it, and we compare it with yours, line by line.",
      s: "vpn-generic-troubleshooting vpn-firewallrules vpn-monitoring-logs vpn-initiate-vpn-tunnels vpn-your-cgw vpn-monitoring-cloudwatch-vpn"
    },
    {
      id: "nsc-37",
      group: "conn",
      imp: "more",
      title: "The VPN is up, but no traffic flows",
      says: "AWS shows the tunnel as up. We cannot reach anything.",
      steps: [
        "Send test traffic. `TunnelDataIn` and `TunnelDataOut`, in both tunnels: which direction does not rise?",
        "VPC route table: the office range to the VPN gateway, or propagation on?",
        "The VPN connection itself: does it know the office range, as a static route or through BGP?",
        "The office router: the VPC range into the tunnel?",
        "Security group and network ACL: is the office range allowed?",
        "The firewall in the office: the VPC range, and the encrypted packets (IP protocol 50, or UDP 4500 with NAT)?",
        "Does the customer's device send this address range into the tunnel?",
        "Does AWS answer through the other tunnel? The device must accept it."
      ],
      cause: "A route is missing, usually on one side only.",
      proof: "With test traffic, one of `TunnelDataIn` and `TunnelDataOut` doesn't go up. That's the direction with the gap.",
      fix: "Add the route on the side where the numbers stay flat. Usually a missing route on one side.",
      tell: "The tunnel itself is fine. Your packets arrive at AWS, but the answers don't find the way back. Please add the range of your office to the route table of the VPC.",
      s: "vpn-generic-troubleshooting vpn-monitoring-cloudwatch-vpn vpn-vpn-route-priority vpn-tunnel-configure vpn-generic-troubleshooting-nobgp vpn-firewallrules"
    },
    {
      id: "nsc-38",
      group: "conn",
      imp: "less",
      title: "The VPN tunnel goes down again and again",
      says: "Every few hours the VPN drops for some minutes.",
      steps: [
        "Is the tunnel quiet before it drops? Send a regular ping.",
        "Does it come at regular intervals, for example every hour or every eight hours? Then compare the lifetimes of phase 1 and phase 2.",
        "Does the log show \"DPD timed out\"? The other side did not answer the \"are you alive?\" question.",
        "Did AWS replace the tunnel endpoint at that time? This is normal maintenance.",
        "Is the second tunnel set up, so that one drop does not hurt?"
      ],
      cause: "The tunnel is quiet, the lifetimes on the two sides differ, or AWS replaces its end of the tunnel, which is normal maintenance.",
      proof: "The log and the clock tell you: `DPD timed out` means that the other side didn't answer, and regular intervals mean the lifetimes.",
      fix: "Set up both tunnels, keep traffic flowing and make the settings the same.",
      tell: "A single tunnel can always drop for some minutes, also when AWS does its maintenance. Please set up the second tunnel too, so that your work goes on. Then we make the settings the same on both sides.",
      s: "vpn-initiate-vpn-tunnels vpn-monitoring-logs vpn-endpoint-replacements vpn-tunnel-configure"
    },
    {
      id: "nsc-39",
      group: "conn",
      imp: "less",
      title: "Big transfers hang over the VPN",
      says: "SSH works, but copying a file never ends.",
      steps: [
        "Small works and big hangs: think of packet size.",
        "`ping -M do` with falling sizes: where does it start to pass?",
        "Do not wait for the message \"too big\". This VPN does not support path MTU discovery, the search for the right size.",
        "What segment size (MSS) does the customer's device use? 1406 is the highest value. Some encryption settings need less, down to 1366.",
        "Compare with a path without the VPN."
      ],
      cause: "The packets are too big for the tunnel, and the sender never hears about it.",
      proof: "`ping -M do` works with small sizes and fails with large ones.",
      fix: "Set the segment size on the customer's device to the value for its encryption settings. AWS has a table for it.",
      tell: "Small things get through and large ones hang, because the tunnel needs some room of its own in each packet. Please set a smaller segment size on your VPN device. AWS has a table with the right number.",
      s: "vpn-vpn-limits vpn-cgw-best-practice vpc-path-mtu-discovery"
    },
    {
      id: "nsc-40",
      group: "conn",
      imp: "less",
      title: "Direct Connect: BGP is up, but no traffic",
      says: "The line and BGP are green. Our servers cannot reach the VPC.",
      steps: [
        "Does the customer announce the office range over BGP? `aws directconnect list-virtual-interface-routes` lists the routes in both directions.",
        "Does the VPC's route table know it? Turn on propagation, or add a route.",
        "Does the customer's router receive the VPC range from AWS? With a Direct Connect gateway, check its list of allowed prefixes, the address ranges that it may announce.",
        "Are there more than 100 propagated routes? That is the limit for one table.",
        "Security groups and network ACLs: is the office range allowed?",
        "Is a VPN or another route more specific?"
      ],
      cause: "The line is fine, but a route is missing: the office range isn't announced, or the route table of the VPC doesn't have it.",
      proof: "`aws directconnect list-virtual-interface-routes` shows which routes arrive, and the route table of the VPC shows whether the office is in it.",
      fix: "Announce the office range, turn on route propagation, and allow the VPC range on the Direct Connect gateway.",
      tell: "Your line works. What's missing is the route: the VPC doesn't know the way to your office. Please turn on route propagation in its route table, and check that your router announces the office range.",
      s: "dx-ts-routing dx-allowed-to-prefixes vpc-route-tables-priority vpc-amazon-vpc-limits"
    },
    {
      id: "nsc-41",
      group: "conn",
      imp: "less",
      title: "Two networks use the same addresses",
      says: "We bought a company. Their network is 10.0.0.0/16, and so is ours.",
      steps: [
        "How many systems must talk, and in which direction?",
        "One service only: AWS PrivateLink.",
        "More servers, one direction: a private NAT gateway with a free second range, and a load balancer on the other side. Both directions: 1:1 NAT on a transit gateway.",
        "Is new addressing for one side possible in the long run?",
        "Start one shared list of address ranges."
      ],
      cause: "Both networks use 10.0.0.0/16, so a router can't tell which side is meant.",
      proof: "The two ranges are the same. With ranges that overlap, a peering connection isn't possible at all.",
      fix: "Choose the smallest solution that covers the real need.",
      tell: "Both networks use the same addresses, so we can't simply join them. How many systems really have to talk? For a single service there is a small solution. In the long run, one side should get new addresses.",
      s: "peer-vpc-peering-basics wp-building-scalable-secure-multi-vpc-network-infrastructure-private-nat-gateway wp-building-scalable-secure-multi-vpc-network-infrastructure-aws-privatelink tgw-tgw-nat"
    },
    {
      id: "nsc-42",
      group: "conn",
      imp: "more",
      title: "Slow connections between Regions",
      says: "Our app in Virginia reads from a database in Frankfurt. It is very slow.",
      steps: [
        "Measure the delay. An RDS database never answers `ping`, so use its port: `mtr --tcp -P 5432 <database name>`. Distance costs time, and no setting removes it.",
        "How many round trips does one page need? 50 small queries wait 50 times.",
        "Is only the transfer slow? You cannot run `iperf3` on an RDS database. So start a test instance next to it, and measure between two instances: first one connection, then ten. One single connection gets at most 5 Gbps, and distance makes it slower.",
        "Is packet loss the reason? Look at the last line of the `mtr` output.",
        "Compare with the normal delay between these Regions in AWS Network Manager, \"Infrastructure Performance\".",
        "Is the instance at its bandwidth limit?"
      ],
      cause: "The distance: each question to the database goes from Virginia to Frankfurt and back, and one page asks many of them.",
      proof: "`mtr --tcp -P 5432` shows the delay. Multiplied by the number of queries, it gives the time that the page needs.",
      fix: "Move the data closer to the app, ask fewer and bigger questions, use copies in the second Region or a CDN. Use several connections at once for big files.",
      tell: "Nothing is broken. Each question to the database crosses the ocean, and one page asks many, one after the other. Please ask fewer and bigger questions, or keep a copy of the data close to the app.",
      s: "rds-chap-troubleshooting rds-chap-mysql man-mtr man-iperf rfc-7323 network-manager-infrastructure-performance-what-is-nmip ec2-ec2-instance-network-bandwidth ec2-network-mtu ec2-monitoring-network-performance-ena"
    },
    {
      id: "nsc-43",
      group: "remote",
      imp: "less",
      title: "Client VPN: connected, but the app does not open",
      says: "I am connected to the VPN. The internal site does not load.",
      steps: [
        "Does the name resolve to a private address? If not, which DNS server does the VPN set?",
        "Is there an authorization rule for that network and this user group?",
        "Does the VPN endpoint have a route to it, for each linked subnet?",
        "Does the app's security group allow the VPN's security group?",
        "Does it work for a colleague? Then look at the group or the laptop."
      ],
      cause: "Most often, the authorization rule or the route for this network is missing. Without a rule, everything is denied.",
      proof: "The name gives a private address, so DNS is fine. But no rule names this network and your user group.",
      fix: "Add the authorization rule or the route. Without a rule, everything is denied.",
      tell: "You're connected, but your group has no permission for this network yet. I've asked the team that runs the VPN to add the rule. I'll tell you when you can try again.",
      s: "cvpn-cvpn-working-rules cvpn-cvpn-working-routes cvpn-how-it-works cvpn-no-internet-access cvpn-ad-group-auth-rules"
    },
    {
      id: "nsc-44",
      group: "remote",
      imp: "less",
      title: "Client VPN users lose their internet",
      says: "When I connect to the VPN, no website opens any more.",
      steps: [
        "Is split tunnel off? Then all traffic goes through the VPN.",
        "If this is wanted: is there an authorization rule and a route for 0.0.0.0/0, for each linked subnet?",
        "Do the linked subnets have a way to the internet?",
        "Do names resolve? Check the DNS server of the VPN.",
        "Small pages work, big ones hang? Lower the packet size in the client file."
      ],
      cause: "Split tunnel is off, so all traffic goes through the VPN, and from there it has no way to the internet.",
      proof: "Internal sites work and websites fail, and the settings of the endpoint show split tunnel as off.",
      fix: "Turn on split tunnel, so that only company traffic uses the VPN.",
      tell: "The VPN takes all your traffic, also the part for normal websites. We change one setting, so that only company traffic goes through it. Please connect again after that.",
      s: "cvpn-split-tunnel-vpn cvpn-no-internet-access cvpn-cvpn-working-routes"
    },
    {
      id: "nsc-45",
      group: "remote",
      imp: "less",
      title: "Instances with IPv6 have no internet",
      says: "IPv4 works. IPv6 does not.",
      steps: [
        "Does the instance have an IPv6 address?",
        "Route table: is there a route for ::/0? 0.0.0.0/0 does not cover it.",
        "Public subnet: to the internet gateway. Private subnet: to an egress-only internet gateway.",
        "Security group: IPv6 rules?",
        "Network ACL: IPv6 rules, in and out?"
      ],
      cause: "The route table has no route for `::/0`. The route `0.0.0.0/0` only counts for IPv4.",
      proof: "The instance has an IPv6 address, but its route table has no line for `::/0`.",
      fix: "Add the ::/0 route and the IPv6 rules.",
      tell: "IPv6 needs its own route and its own rules, and yours exist only for IPv4. Please add a route for `::/0` and rules for IPv6. Nothing changes for IPv4.",
      s: "vpc-vpc-migrate-ipv6-add vpc-egress-only-internet-gateway vpc-subnet-route-tables"
    },
    {
      id: "nsc-46",
      group: "remote",
      imp: "skip",
      title: "traceroute shows stars",
      says: "Look, line 5 is only stars. Your network is broken!",
      steps: [
        "Do the lines after it answer? Then the path is fine.",
        "Does the last line reach the target?",
        "Try TCP on the real port: `sudo traceroute -T -p 443 host`.",
        "Go back to the real symptom: what does the user see?"
      ],
      cause: "Nothing is broken: this router just doesn't answer test messages.",
      proof: "The lines after it do answer, and the last one is your target.",
      fix: "Explain that this router does not answer test messages.",
      tell: "Line 5 is a router that doesn't answer tests. The lines after it do, so the way is fine. What do your users see when they open the site? Let's look at that.",
      s: "man-traceroute vpc-path-mtu-discovery"
    },
    {
      id: "nsc-51",
      group: "remote",
      imp: "more",
      title: "A user's laptop has no internet",
      says: "My laptop says connected, but nothing opens.",
      steps: [
        "Ask: does anyone near you have the same problem? Everyone: the network. Only you: the laptop.",
        "`ipconfig /all`: an address that starts with 169.254 means no DHCP server answered. Run `ipconfig /release` and `ipconfig /renew`.",
        "A normal address: ping the default gateway. No reply means the trouble is between the laptop and the router: Wi-Fi, cable or port.",
        "The gateway answers: try a site by IP address, then by name. Only the name fails: DNS. Read the DNS servers in the same output, and try `ipconfig /flushdns`.",
        "Wi-Fi drops again and again: power saving on the adapter, the driver, or the band. Forget the network and join it again."
      ],
      cause: "Most often, the laptop got no address from the network, or its DNS server doesn't answer.",
      proof: "`ipconfig /all` shows an address that starts with 169.254, or sites open by their address but not by their name.",
      fix: "Fix the step that failed: the lease, the link, or the DNS servers. Then open the page the user needs, while they watch.",
      tell: "Your laptop is on the Wi-Fi, but it didn't get a working address. We ask for a new one, which takes a minute. Then please open the page that you need, while I'm still here.",
      s: "man-ipconfig rfc-3927 man-ping man-wifiwin"
    },
    {
      id: "nsc-52",
      group: "remote",
      imp: "less",
      title: "On the VPN, internal sites do not open",
      says: "The VPN says connected, but I cannot open our internal sites.",
      steps: [
        "Try an internal server by IP address. It works, and the name does not: DNS. The laptop asks a server that does not know internal names.",
        "The IP address fails too: is that network on the VPN's list of routes? With split tunnel, a network that is missing goes out to the internet.",
        "The internet fails as well: the VPN probably sends all traffic into the tunnel, and the other side gives it no way out.",
        "Ask what changed: a new network, a new VPN profile, or a change to the endpoint's routes. With split tunnel on, such a change resets every user's connection."
      ],
      cause: "The laptop asks a DNS server that doesn't know the internal names, or the VPN has no route to that network.",
      proof: "The internal server opens by its address and not by its name: that's DNS. It opens with neither: that's the route.",
      fix: "Add the missing route or the internal DNS server to the VPN's settings, then have the user connect again.",
      tell: "Your VPN is up, but it doesn't know our internal names yet. We correct its settings now. After that, please disconnect once and connect again.",
      s: "cvpn-split-tunnel-vpn cvpn-no-internet-access man-resolvedns"
    }
  ];
})();

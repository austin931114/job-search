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
      fix: "Add the missing route, or create a public NAT gateway in a public subnet.",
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
      fix: "Usually the security group still allows your old address. For private instances use Session Manager or an EC2 Instance Connect Endpoint, so that no port has to be open to the internet. The older way is a **bastion host**: a machine with a public address that you log in to first.",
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
      fix: "Use the right user name and key.",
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
      fix: "Open port 443 in the security group, or fix the route of the subnet.",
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
      fix: "Start the app, or make it listen on the right port and address.",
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
      fix: "Use an Elastic IP or a load balancer, so that this cannot happen again.",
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
      fix: "If the traffic is wanted, add an exclusion for this subnet. Ask the security team first.",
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
      fix: "Explain it. In an emergency, use the network ACL.",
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
      fix: "Allow the app's security group as the source, not a single address.",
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
      fix: "Correct the port, the path or the rule. If it started with a deployment, roll back first.",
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
      fix: "Repair the app, or make its keep-alive time longer than the load balancer's idle timeout.",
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
      fix: "Start or register the targets, or point the rule to the right group.",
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
      fix: "Repair the path or make the request faster. Raise the idle timeout only if the work is really long.",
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
      fix: "Repair the health check or the app, or give the app more time to start. Do not just turn the check off.",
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
      fix: "Add a certificate that covers the name to the listener.",
      s: "alb-https-listener-certificates acm-acm-concepts alb-load-balancer-troubleshooting"
    },
    {
      id: "nsc-15",
      group: "lb",
      imp: "less",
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
      fix: "ACM does not renew an expired certificate. Request a new one with DNS validation, add the CNAME record, and put the new certificate on the load balancer. Leave the record in place. As of December 2026, a public certificate from ACM is valid for 198 days. Until February 2026 it was 395. So a broken renewal shows sooner. The public limit falls to 100 days on March 15, 2027, and ACM had announced no change for that by December 23, 2026.",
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
      fix: "Turn client IP preservation off, or call the service directly.",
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
      fix: "Without a CDN: let the load balancer send port 80 to 443, and let the app trust `X-Forwarded-Proto`. With a CDN: let the CDN connect to your server with HTTPS, and let the CDN send the users from HTTP to HTTPS.",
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
      fix: "On your own web server, raise the limit. The limits of API Gateway and Lambda are fixed. For big files, give the browser a **presigned URL**, a signed address with which it uploads directly to S3.",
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
      fix: "Send keepalives, or close unused connections before the shortest idle timeout. Repair the app if it crashes. Let the client try again, but only for requests that may be repeated.",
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
      fix: "Add the record to the zone that is really in use, or correct the name servers at the registrar.",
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
      fix: "Make the name servers at the registrar match the zone, and repair DNSSEC.",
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
      fix: "Link the zone to the VPC, turn on the settings, or add forwarding on the custom DNS server.",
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
      fix: "Wait for the TTL. Next time, lower it before the change.",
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
      fix: "Link a real health check to the main record and use a TTL of 60 seconds.",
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
      fix: "Allow the prefix list of the health checkers, or point the check to a fast and simple path.",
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
      fix: "Put a valid certificate with the right name on the origin.",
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
      fix: "Open the firewall for CloudFront, or make the origin faster.",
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
      fix: "Add the domain name to the distribution, or correct the bucket policy.",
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
      fix: "Invalidate the changed pages now. For the future, use file names with a version for images and scripts. Give the page itself a short cache time, because its name stays the same.",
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
      fix: "Use private subnets with a route to a NAT gateway, or VPC endpoints.",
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
      fix: "Follow the difference. Make the code safe to run twice.",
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
      fix: "Correct the policy that the error names. Use `aws:SourceVpce` or `aws:VpcSourceIp` in the bucket policy.",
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
      fix: "Use an interface endpoint with its own DNS name for the office. Keep the free gateway endpoint for the VPC.",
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
      fix: "Allow port 443 from the clients in the endpoint's security group.",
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
      fix: "Often the S3 endpoint was forgotten. The layers of the image are stored in S3.",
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
      fix: "Reuse connections, add addresses to the NAT gateway, use keepalive.",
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
      fix: "Add the missing route, usually on the second side.",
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
      fix: "Add the missing route, or turn on propagation for the attachment.",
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
      fix: "Load the sample configuration from the console for the customer's device and compare line by line.",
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
      fix: "Usually a missing route on one side.",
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
      fix: "Set up both tunnels, keep traffic flowing and make the settings the same.",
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
      fix: "Set the segment size on the customer's device to the value for its encryption settings. AWS has a table for it.",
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
      fix: "Announce the office range, turn on route propagation, and allow the VPC range on the Direct Connect gateway.",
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
      fix: "Choose the smallest solution that covers the real need.",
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
      fix: "Move the data closer to the app, ask fewer and bigger questions, use copies in the second Region or a CDN. Use several connections at once for big files.",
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
      fix: "Add the authorization rule or the route. Without a rule, everything is denied.",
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
      fix: "Turn on split tunnel, so that only company traffic uses the VPN.",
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
      fix: "Add the ::/0 route and the IPv6 rules.",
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
        "Try TCP on the real port: `traceroute -T -p 443 host`.",
        "Go back to the real symptom: what does the user see?"
      ],
      fix: "Explain that this router does not answer test messages.",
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
      fix: "Fix the step that failed: the lease, the link, or the DNS servers. Then open the page the user needs, while they watch.",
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
      fix: "Add the missing route or the internal DNS server to the VPN's settings, then have the user connect again.",
      s: "cvpn-split-tunnel-vpn cvpn-no-internet-access man-resolvedns"
    }
  ];
})();

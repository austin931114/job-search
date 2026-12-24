// Networking interview guide, part 4: three question patterns with original questions and model answers.
(function () {
  var G = window.INTERVIEW.network;
  G.patterns = [
    {
      id: "partial",
      name: "It stopped halfway",
      ask: "Something stops in the middle. What state is everything in, and how do you recover safely?",
      short: "The network is split in two. Each subnet uses exactly one route table, so the changed subnets take the new path and the others still take the old one. First I list every subnet with the table that it really uses. One without its own table uses the main one. If production is hurt, I put the old table back. If not, I finish the change one subnet at a time, and I test from an instance in each.",
      frame: [
        "**Stop and look.** What was changed, what was not, and what is half done?",
        "**Who is hurt now?** This decides how fast you must act.",
        "**Go forward or go back.** Choose the way that is quick and easy to undo.",
        "**Make it safe to repeat.** The word is **idempotent**: doing it twice gives the same result as doing it once."
      ],
      qs: [
        {
          id: "nq-p1",
          imp: "more",
          q: "A route table change reached only some of the subnets. What state is the network in, and how do you recover?",
          a: "Each subnet uses exactly one route table. So the network is now split in two. The changed subnets take the new path, and the others still take the old one. Two instances with the same security group behave differently, only because of their subnet. First I list every subnet with the route table it really uses. A subnet without its own table falls back to the main route table. So if somebody changed the main one, all of those subnets moved with it, and the others did not. Then I ask who is affected. If production is hurt, I put the old route table back. That is one quick change, and it is easy to undo. If not, I finish the change one subnet at a time and test after each one. I have not run a large AWS network in production. At Volvo Cars I worked with Azure Kubernetes. The same question helps there: which rules does this workload really get?",
          basis: "know",
          c: ["aws ec2 describe-route-tables --filters Name=vpc-id,Values=VPC_ID"],
          s: "vpc-subnet-route-tables vpc-workwithroutetables"
        },
        {
          id: "nq-p2",
          imp: "more",
          q: "Terraform built the VPC, the subnets and the instances. Then it failed before the NAT gateway route. What do you see, and what do you do?",
          a: "Terraform does not roll back, so the instances are running. But the private ones have no way out to the internet. They cannot download packages or pull container images. I read the error, fix the cause and apply again. Terraform adds the NAT gateway and the route. Now comes the part that is easy to miss. The network is fixed, but the instances may still be broken. User data, the start script of an EC2 instance, runs only at the first boot by default. It already ran, without internet, and failed. So I replace those instances. In Terraform that is apply with the replace option. Then I test from inside a private instance, not only in the console. I have run a web service in containers on an EC2 instance. Pulling the image is exactly the kind of step that fails without a way out.",
          basis: "work",
          c: ["curl -v https://aws.amazon.com", "terraform apply -replace=\"aws_instance.example\""],
          s: "tf-cli-commands-apply tf-cli-state-taint ec2-user-data vpc-nat-gateway-troubleshooting"
        },
        {
          id: "nq-p3",
          imp: "more",
          q: "A script replaces the rules of a network ACL and stops halfway. The whole subnet goes silent. Why?",
          a: "A network ACL ends with a rule that denies everything else. If the script removed the old rules and did not add the new ones, only that last rule is left. So the subnet is closed in both directions. It hits at once, also for open connections, because a network ACL does not remember them. AWS describes one way to get there. If you delete rules and add new ones at the same time, the new ones may go over the quota. Then the old ones are removed, and the new ones are not added. The default quota is 20 rules for each direction. To recover fast, I link the subnet to a network ACL with known good rules. The security groups still protect the instances. Then I rebuild the rules in peace and test them on one subnet. I have not had this case myself. At Volvo Cars I worked with Azure Kubernetes. There too, I would ask first which rule allows this traffic.",
          basis: "know",
          c: ["aws ec2 describe-network-acls --filters Name=association.subnet-id,Values=subnet-0abc"],
          s: "vpc-nacl-rules vpc-vpc-network-acls vpc-amazon-vpc-limits ec2-security-group-connection-tracking"
        },
        {
          id: "nq-p4",
          imp: "more",
          q: "A peering connection is active, but only one side added its route. What do users see, and why?",
          a: "They see timeouts, not \"refused\". From the side that has the route, the request arrives, but the reply has no way back. From the other side, the request never gets there. \"Active\" only means that both owners agreed to the link. Each side must still add a route to the other side's address range. So I check both sides in the same order: route tables, then security groups, then network ACLs. Flow logs, the VPC's record of its traffic, help here. If the target accepted the request and the client still gets nothing, I suspect the way back. The repair is one route. It is a safe change, because it only touches traffic for that one range. Then I test in both directions. I have not set up VPC peering yet. At Volvo Cars I supported more than 1,000 platform users with VPN, sign-in and network problems. The question carries over: can the answer find its way home?",
          basis: "know",
          c: ["aws ec2 describe-route-tables"],
          s: "peer-vpc-peering-routing peer-troubleshoot-vpc-peering-connections"
        },
        {
          id: "nq-p5",
          imp: "less",
          q: "One of the two VPN tunnels is down. Is this an outage?",
          a: "Not if the customer's device uses both tunnels. AWS gives every Site-to-Site VPN connection two tunnels, and they end in different Availability Zones, which are separate locations. One can be down while the other carries the traffic. But the backup is gone, so I treat it as urgent. AWS also replaces tunnel endpoints for maintenance, one at a time. A customer who set up only one tunnel has an outage at that moment. So I look at the state of both tunnels, and I ask if the second one was ever set up on their device. Then I find out why it is down: the key, the settings, a firewall or a quiet tunnel that timed out. When it is back, I test a switch from one to the other at a quiet hour, and set an alarm. I have not run a Site-to-Site VPN on AWS. I have supported people whose VPN did not work, at Volvo Cars, so I know what it means for them.",
          basis: "know",
          c: ["aws ec2 describe-vpn-connections --query \"VpnConnections[].VgwTelemetry\""],
          s: "vpn-vpntunnels vpn-endpoint-replacements vpn-monitoring-cloudwatch-vpn"
        },
        {
          id: "nq-p6",
          imp: "more",
          q: "You moved a domain's DNS to Route 53. Half of the users still reach the old site. What happened?",
          a: "A DNS move has three parts. First, the records in the new zone. Second, the name servers at the registrar, the company where the domain is registered. Third, the saved copies all over the world. The first two can be finished while the third is still catching up. Resolvers, the servers that look up names for users, can keep the old name servers for up to two days. In that time some users ask the old zone and some ask the new one. So I keep both zones alive with the same records until the two days are over. If somebody already deleted the old zone, I bring it back first. To prove it, I ask a new name server directly, then a public one, and compare. I also check that the registrar lists the new name servers. The site I work on at Proptimal uses Cloudflare for DNS and Render for the app. So I know a setup where the domain and the app live in different places.",
          basis: "work",
          c: ["dig NS example.com", "dig www.example.com @<new name server>", "dig +trace www.example.com"],
          s: "r53-migrate-dns-domain-in-use r53-troubleshooting-domain-unavailable r53-troubleshooting-new-dns-settings-not-in-effect"
        },
        {
          id: "nq-p7",
          imp: "more",
          q: "A rolling deployment stops halfway. Half of the targets run the new version. What now?",
          a: "Then users get a mix. The load balancer sends some requests to the old version and some to the new one. From outside it looks like a random error. First I check if the new version is the problem. I compare the errors of each target and read the deployment log. If the new version fails, I stop and go back. In CodeDeploy, the AWS deployment service, a rollback is really a new deployment of the last good version. It does not undo a change in the database, so I check that separately. While targets change, the load balancer should drain them. It sends no new requests and gives the running ones time to finish, 300 seconds by default. As freelance tech lead at Proptimal I deploy on Render, where the platform does the rollout for me. On AWS I would want an automatic rollback, triggered by an alarm on errors.",
          basis: "work",
          c: ["aws elbv2 describe-target-health --target-group-arn <arn>"],
          s: "codedeploy-userguide-deployments-rollback-and-redeploy alb-edit-target-group-attributes alb-load-balancer-access-logs"
        },
        {
          id: "nq-p8",
          imp: "less",
          q: "A team added an S3 gateway endpoint. Some subnets use it and some do not. One long job died at that moment. Explain both.",
          a: "S3 is the file storage of AWS. A gateway endpoint is a private way from a VPC to S3. It works through a route, and that route is added only to the route tables that the team selected. The other subnets still go the old way. So two paths exist at the same time. The job died because creating or changing this endpoint cuts open connections. A retry would have been enough. So I make this change at a quiet hour. Then I check the bucket policy, the access rules of the storage. If it only accepts the endpoint, the forgotten subnets now get a 403. If it checks the public source address, the subnets with the endpoint get the 403, because that check does not work through an endpoint. I have used S3 with access limited by group. So I keep two questions apart: which path does the request take, and what does the policy allow?",
          basis: "work",
          c: ["aws ec2 describe-route-tables --filters Name=vpc-id,Values=VPC_ID"],
          s: "pl-gateway-endpoints pl-vpc-endpoints-s3"
        },
        {
          id: "nq-p9",
          imp: "less",
          q: "A CloudFormation update failed, and then the rollback failed too. What state is the network in?",
          a: "CloudFormation builds AWS resources from a template. When an update fails, it normally goes back by itself. If that fails too, the state is called UPDATE_ROLLBACK_FAILED. Some resources have new settings and some have old ones. Nobody can update the stack until this is solved. I read the stack events and look for the first real error. A typical reason: somebody changed or deleted a resource by hand, so CloudFormation cannot go back to it. I fix that, and then I choose \"Continue update rollback\". Skipping a resource is my last option, because then the template and the real network no longer match. Afterwards I run drift detection, which lists manual changes. A resource that I skipped shows as not checked, so I look at that one by itself. I have not had to rescue a stack like this. My way for any half-finished change is the same: find out what is real, make it safe, then go on.",
          basis: "know",
          c: ["aws cloudformation describe-stack-events --stack-name my-stack", "aws cloudformation continue-update-rollback --stack-name my-stack"],
          s: "cfn-using-cfn-updating-stacks-continueupdaterollback cfn-using-cfn-stack-drift cfn-stack-failure-options"
        },
        {
          id: "nq-p10",
          imp: "less",
          q: "You move traffic from VPC peering to a transit gateway. Halfway, small requests work and big transfers hang. Why?",
          a: "Two things differ between the two paths. The first is packet size. Peering in the same Region carries packets of up to 9001 bytes. A transit gateway, the central router for many VPCs, carries 8500. The second is direction. If only one VPC has the new route, the request goes one way and the reply comes back the other way. AWS warns that big packets can be dropped in this half-done state. So I compare the routes on both sides. AWS says to update both VPCs at the same time, so I do that in one short window. To get back to a good state fast, I point the changed side back to the peering connection, which is still there. To prove that size is the problem, I send pings of a fixed size that may not be split, and see where they stop. I have not done this move myself. But \"small works, big hangs\" always makes me think of packet size first.",
          basis: "know",
          c: ["ping -M do -s 8472 10.1.0.20"],
          s: "tgw-transit-gateway-quotas peer-vpc-peering-basics ec2-network-mtu man-ping"
        },
        {
          id: "nq-p11",
          imp: "less",
          q: "A Lambda function that updates 100 DNS records timed out in the middle. Can you just run it again?",
          a: "Only if it is safe to repeat. AWS says it clearly: after an error, the code may have run completely, partly or not at all. So first I find out how far it got, from the logs and from the records themselves. In Route 53, the DNS service of AWS, one batch of changes is all or nothing. So the cut can only be between two batches. An \"upsert\", which means create or update, is safe to repeat. A plain \"create\" is not, because the record may already be there. Then I ask why it timed out. The default limit is 3 seconds, which is short for this job. I raise it, send bigger batches and write down the progress. If the function was started asynchronously, which means nobody waits for the answer, Lambda tries two more times by itself. So the work may already be repeated. I have not built a function like this. But \"is it safe to run twice?\" is the first thing I would ask.",
          basis: "know",
          c: ["aws route53 list-resource-record-sets --hosted-zone-id Z123"],
          s: "lam-invocation-retries lam-configuration-timeout route53-apireference-api-changeresourcerecordsets"
        },
        {
          id: "nq-p12",
          imp: "less",
          q: "A certificate was renewed in one Region but not in the other. Some users see a warning. Explain.",
          a: "A **Region** is one geographic area of AWS. A certificate in AWS Certificate Manager, or ACM, belongs to one Region. So the same name in two Regions means two certificates, and each one renews by itself. If DNS sends users to the nearest Region, only the users of one Region see the warning. I check both certificates: the end date and the renewal status. Both use the same proof record in DNS. So if only one failed, I look for what differs. Maybe it was imported, and ACM does not renew those. Maybe it covers one more name, and the record for that name is missing. If the certificate has already expired, ACM does not renew it any more. So I request a new one, prove the domain with the DNS record, and attach it to the load balancer. Until then I send all users to the healthy Region. The site I work on at Proptimal has Cloudflare's CDN in front. With a CDN there can be two certificates, one for the visitor and one for the server behind it. So I would say which one I mean.",
          basis: "work",
          c: ["aws acm describe-certificate --certificate-arn <arn> --region eu-west-1", "openssl s_client -connect host:443 -servername host"],
          s: "acm-managed-renewal acm-troubleshooting-renewal acm-dns-validation"
        },
        {
          id: "nq-p13",
          imp: "more",
          q: "A program copies 10,000 files to an S3 bucket in another Region. Every call returned 200, but 12 files are missing. How can that be?",
          a: "The code 200 does not always mean that all the work is done. For an S3 copy it means: the copy was accepted. The copy can still fail after that, and then S3 puts the error into the body of the same answer. So my first question is how the program makes the calls. The AWS SDKs, the ready-made libraries from AWS, find such an error and try again. If it still fails, they report it, and the program must not ignore that. A program that sends the HTTP call itself must read the whole body, not only the code. Then I find out what state we are in. I compare the list of files in both buckets, so I know exactly which 12 are missing. I copy only these again, and that is safe. Then I fix the cause: use the SDK and handle its errors, or read the whole body and try again. I know two more cases like this. A batch call to SQS can return 200, although some of its messages failed. And the code 202 means only: accepted, but not finished. So I never close such a case with \"the call was successful\". I compare what should be there with what is there.",
          basis: "know",
          c: ["aws s3 ls s3://BUCKET --recursive --summarize", "curl -i"],
          s: "amazons3-api-api-copyobject cli-reference-s3-ls awssimplequeueservice-apireference-api-sendmessagebatch rfc-9110 man-curl"
        }
      ],
      word: "The same pattern with Terraform, CloudFormation and CodeDeploy is in the Deployment guide of this site."
    },
    {
      id: "sometimes",
      name: "It fails some of the time",
      ask: "It works most of the time and fails now and then. What differs between the good and the bad cases?",
      short: "This looks like a NAT gateway that runs out of ports. One of its addresses can hold 55,000 connections at the same time to one destination, and the partner API is one destination. So new connections to it fail, while other sites still work. I prove it with the CloudWatch metric ErrorPortAllocation: it goes above zero when no port is free. The best fix is in the app: reuse connections. If that is not enough, I add more addresses to the NAT gateway.",
      frame: [
        "**Get numbers.** How often, since when, and for whom?",
        "**Compare good and bad cases.** By target, zone, client, size, time of day, and age of the connection.",
        "**Read the split.** One in four points to one of four targets. Only at busy times points to a limit. Only after a pause points to a timeout. Only big transfers point to packet size.",
        "**Help first, then dig.** Take the bad part out of use, but keep it to investigate."
      ],
      qs: [
        {
          id: "nq-n1",
          imp: "more",
          q: "At busy times, private instances time out when they call one partner API. Other sites work. Why?",
          a: "This sounds like a NAT gateway that runs out of ports. One address of a NAT gateway can hold 55,000 connections at the same time to one destination. The partner API is one destination, so the limit is reached there first. Connections that are already open go on, but new ones fail. Other sites have their own count, so they still work. I prove it with a CloudWatch metric. ErrorPortAllocation goes above zero when the gateway finds no free port. The best fix is in the app: reuse connections instead of opening a new one for each call. Then I can add more addresses to the NAT gateway, or use one gateway in each zone. For S3 and other AWS services, a VPC endpoint takes that traffic off the NAT gateway. I have not reached this limit in my own work. I would recognise it by its shape: only at busy times, and only to one destination.",
          basis: "know",
          c: ["CloudWatch, NAT gateway metrics: ErrorPortAllocation, ActiveConnectionCount"],
          s: "vpc-nat-gateway-basics vpc-metrics-dimensions-nat-gateway vpc-nat-gateway-troubleshooting"
        },
        {
          id: "nq-n2",
          imp: "more",
          q: "About one request in four fails behind a load balancer with four targets. Where do you look?",
          a: "One in four, with four targets, points to one bad target. By default the load balancer sends requests to the targets in turn, so the share of errors tells me how many are bad. But why does the bad one still get traffic? Because it passes its health check. The check may only ask for a simple page, while the real work needs a database or a disk that is broken on this machine. I look in the load balancer's access log, if it is turned on. Each line names the target and its status code, so I group the errors by target. Then I take the bad one out, so that users are fine, and keep the machine to find the cause. Later I make the health check test something that matters. I have run a web service in containers on an EC2 instance. A container that runs is not the same as a service that works, so I test the service itself.",
          basis: "work",
          c: ["curl -v http://10.0.2.15:8080/"],
          s: "alb-load-balancer-access-logs alb-target-group-health-checks alb-edit-target-group-attributes"
        },
        {
          id: "nq-n3",
          imp: "more",
          q: "The site moved to a new IP address an hour ago. Some users reach it and some do not. What do you tell the customer?",
          a: "I tell them that this is probably DNS caching, and that it ends by itself. Each DNS answer has a TTL, a time in seconds. Until it runs out, resolvers and devices keep the old address. If the TTL was one day, it can take a day. I check it first. I ask the authoritative name server, the one that holds the real record. Then I ask a few public resolvers and compare. If the real record is right and the others are old, we wait. If the real record is wrong, the change is not finished. In the meantime the old server should stay on, or forward to the new one. Lowering the TTL now does not help with the copies that are already out there. Next time, lower it before the move. The site I work on at Proptimal uses Cloudflare for DNS. There I would start with the same question: which server holds the real record, and who has a copy?",
          basis: "work",
          c: ["dig www.example.com @<authoritative server>", "dig www.example.com @8.8.8.8"],
          s: "r53-best-practices-dns r53-troubleshooting-new-dns-settings-not-in-effect"
        },
        {
          id: "nq-n4",
          imp: "more",
          q: "Over the VPN, remote login works, but copying a big file hangs. Why?",
          a: "This looks like a packet size problem. Every link has a biggest packet, the MTU. A VPN adds its own header to each packet, so less room is left. On an AWS Site-to-Site VPN the limit is 1446 bytes, not 1500. A login sends small packets, so it works. A file copy sends full ones, and those are dropped. Normally the network answers \"too big\", and the sender uses smaller packets. That message is ICMP. On this kind of VPN I cannot count on it, and in other networks a firewall may block it. Then the sender never hears it, and the copy hangs. I test with ping. I forbid splitting and lower the size until it passes. The reliable fix is a smaller segment size, the MSS, on the VPN device. For this VPN, 1406 bytes is the most, and some encryption settings need less. At Volvo Cars I supported more than 1,000 platform users with VPN, sign-in and network problems. I cannot claim that I solved this exact fault, but I would know its sign.",
          basis: "work",
          c: ["ping -M do -s 1472 host", "ping -M do -s 1300 host"],
          s: "vpn-vpn-limits vpc-path-mtu-discovery ec2-network-mtu vpn-cgw-best-practice"
        },
        {
          id: "nq-n5",
          imp: "more",
          q: "After a network ACL change, some connections work and some time out, with no clear pattern. Why?",
          a: "My first idea is ephemeral ports. When a client connects, it picks a temporary port for itself, and the reply goes to that port. A network ACL does not remember connections, so the reply needs its own rule. If that rule opens only a part of the range, some clients are lucky and some are not. Different systems use different ranges. Linux uses 32768 to 60999 by default. Load balancers, NAT gateways and Lambda use 1024 to 65535. So a rule can pass my test from Linux and still fail for the load balancer. I look for REJECT lines in the flow logs and note the ports. If they lie outside the open range, that is the proof. The fix is to allow 1024 to 65535 for replies, and to leave the fine control to the security groups. At Volvo Cars I worked with Azure Kubernetes. The check is the same: think about the reply, not only about the request.",
          basis: "work",
          s: "vpc-custom-network-acl lam-troubleshooting-networking vpc-flow-logs-records-examples man-ipsysctl"
        },
        {
          id: "nq-n6",
          imp: "more",
          q: "A job opens a database connection through a NAT gateway and then calculates for ten minutes. The next query fails. Why?",
          a: "The connection was quiet for too long. A NAT gateway drops a connection after 350 seconds without traffic. The job does not know that. When it uses the connection again, it gets a reset, and the query fails. Short jobs never see this, so it looks random. I compare the pause in good and in failed runs. If it fails only after about six minutes of silence, I have the cause. The fix is TCP keepalive: a tiny packet now and then, more often than every 350 seconds, so that the connection stays open. Or the job closes the connection and opens a new one after the calculation. And the code should try once more when a connection is broken. A Network Load Balancer has the same 350 seconds by default. An Application Load Balancer has 60. I have not hit this one myself. But \"how long was it quiet before it failed?\" is a question I would ask early.",
          basis: "know",
          s: "vpc-nat-gateway-troubleshooting vpc-metrics-dimensions-nat-gateway nlb-update-idle-timeout alb-application-load-balancers"
        },
        {
          id: "nq-n7",
          imp: "more",
          q: "Under load, the load balancer returns a few 502 errors. The app's log shows nothing. What do you suspect?",
          a: "I suspect two timeouts that do not fit together. The load balancer keeps connections to the app open, so that it can use them again. The app has its own limit, the keep-alive time. Sometimes the app closes a connection at the moment when the load balancer sends a request on it. This also happens at quiet hours, because connections sit idle then. Then the load balancer gets no valid answer and returns a 502. The app never saw the request, so its log is clean. The load balancer's limit is 60 seconds by default. AWS says that the app's limit should be longer than that. So I check the web server's keep-alive setting and raise it. In the access log, I look for 502 lines where the target gave no status code at all. Other causes are an app that crashes in the middle of a request, or a target that was removed too early in a deployment. I have run a web service in containers on EC2, so I would check for container restarts as well.",
          basis: "work",
          c: ["CloudWatch: HTTPCode_ELB_502_Count, and the access log fields elb_status_code and target_status_code"],
          s: "alb-load-balancer-troubleshooting alb-edit-load-balancer-attributes alb-load-balancer-access-logs"
        },
        {
          id: "nq-n8",
          imp: "less",
          q: "Client VPN users sometimes reach a peered VPC and sometimes do not. Reconnecting helps. Why?",
          a: "Client VPN is the AWS VPN for single laptops. The customer links it to one or more subnets. Each time a user connects, they land on one of them. If the route to the peered VPC exists for subnet A but not for subnet B, only the users on B have a problem. Reconnecting is like rolling the dice again. AWS describes exactly this case. Each linked subnet needs the same routes. So I list the routes of the Client VPN endpoint and compare them for each subnet. Then I check the authorization rules, which say who may reach which network. The fix is to add the missing route. At Volvo Cars I supported more than 1,000 platform users with VPN, sign-in and network problems. I have not run AWS Client VPN myself. But if reconnecting helps, I ask what is different after each new connection, and here that question leads to the answer.",
          basis: "know",
          c: ["aws ec2 describe-client-vpn-routes --client-vpn-endpoint-id cvpn-endpoint-0abc"],
          s: "cvpn-intermittent-access cvpn-cvpn-working-routes cvpn-cvpn-working-rules"
        },
        {
          id: "nq-n9",
          imp: "more",
          q: "All errors come from requests that touch one Availability Zone. What can be different in one zone?",
          a: "An Availability Zone is one separate location in a Region. Many network parts exist once per zone. So one zone can be broken while the others are fine. I compare four things. The route table, because each zone often has its own. The NAT gateway, because a normal one lives in a single zone. The network ACL of the subnet. And the targets: a Network Load Balancer sends traffic only to targets in the same zone, unless cross-zone balancing is turned on. To find it, I group the errors by zone. While I look, I take that zone out of use if the others can carry the load. That helps the users first. Then I fix the cause. I have run one EC2 instance, not a system over several zones. So I would follow the comparison step by step and not guess.",
          basis: "work",
          c: ["CloudWatch: the load balancer metrics, split by AvailabilityZone", "aws ec2 describe-nat-gateways --filter Name=vpc-id,Values=VPC_ID"],
          s: "vpc-nat-gateway-basics elb-how-elastic-load-balancing-works alb-load-balancer-cloudwatch-metrics"
        },
        {
          id: "nq-n10",
          imp: "less",
          q: "On one very busy instance, DNS lookups fail now and then. Other instances are fine. Why?",
          a: "There is a fixed limit. Each network interface can send 1,024 packets per second to the VPC's own DNS server, and AWS cannot raise it. A busy instance that looks up the same names again and again can reach it. Then some lookups are lost. Quiet instances never come close. I check a counter on the instance, called linklocal_allowance_exceeded. If it grows while lookups fail, that is the proof. I do not search in the flow logs, because they do not record questions to the Amazon DNS server. The fix is to ask less often. A small DNS cache on the instance helps. Connections that stay open help too, because then the app does not look up the name for each call. More, smaller instances also help. I have not seen this limit in my own work. What leads me there is the comparison: same VPC, same DNS server, and only the busy machine fails.",
          basis: "know",
          c: ["ethtool -S eth0 | grep linklocal_allowance_exceeded"],
          s: "vpc-amazondns-concepts vpc-amazon-vpc-limits ec2-monitoring-network-performance-ena vpc-flow-logs-limitations"
        },
        {
          id: "nq-n11",
          imp: "less",
          q: "A service calls itself through its own Network Load Balancer. About one call in three times out. Why?",
          a: "A Network Load Balancer, or NLB, works with connections, not with web requests. It can keep the address of the client on the packet. That is called client IP preservation. If the NLB then picks the same machine that sent the request, the machine gets a packet that seems to come from itself. That connection cannot work, so it times out. If the NLB picks another machine, all is fine. With three targets, about one call in three fails. So I check two things: is the client also a target, and is client IP preservation on? The fix is to turn that setting off for the target group, or to let the service call itself directly. AWS says that the same happens with two pods on one Kubernetes node. I have worked with Azure Kubernetes, so I would keep this in mind when a pod calls its own service through a load balancer.",
          basis: "know",
          c: ["aws elbv2 describe-target-group-attributes --target-group-arn <arn>"],
          s: "nlb-load-balancer-troubleshooting"
        },
        {
          id: "nq-n12",
          imp: "less",
          q: "A busy server drops new connections, but its processor and memory look fine. What else can be full?",
          a: "The network has its own limits, and the processor graph does not show them. Each EC2 instance has an allowance for bandwidth, for packets per second and for tracked connections. A tracked connection is one that the security group remembers. When that table is full, new connections are dropped, while old ones go on. I read the counters on the instance. If conntrack_allowance_exceeded grows, the table is full. If bw_out_allowance_exceeded grows, it is bandwidth. I compare a good time with a bad time. Some instances can also send faster for a while by using credits. When the credits are gone, they slow down. That is another thing that works first and fails later. The fix is a bigger instance, more instances or fewer quiet connections. I have run a web service on one EC2 instance, but I have not worked with these counters yet. I would let the numbers decide.",
          basis: "know",
          c: ["ethtool -S eth0 | grep allowance_exceeded"],
          s: "ec2-monitoring-network-performance-ena ec2-security-group-connection-tracking ec2-ec2-instance-network-bandwidth"
        },
        {
          id: "nq-n13",
          imp: "less",
          q: "At busy times some API calls fail with HTTP 429 and work on the second try. Is this a network problem?",
          a: "No. A 429 is a complete web answer, so the network did its job. The service is telling the client to slow down. This is called throttling. I check which limit was reached. API Gateway, the AWS service in front of APIs, has several limits. They can apply to the account in one Region, to a stage, to a method or to one client. So one noisy client can cause errors for others. The client should wait and try again, a bit longer each time, with some randomness, so that not all clients come back in the same second. This is called exponential backoff with jitter. The AWS SDKs, the code libraries for AWS, do this for calls to AWS services. For the customer's own API, the client code must do it. And the call must be safe to repeat. If the traffic is real and stays high, the customer can ask for a higher limit or cache answers. As freelance tech lead at Proptimal, I would look at the client first: fewer calls, then clean retries.",
          basis: "work",
          c: ["CloudWatch: the API Gateway metrics Count and 4XXError"],
          s: "apigw-api-gateway-request-throttling sdkref-guide-feature-retry-behavior rfc-6585"
        },
        {
          id: "nq-n14",
          imp: "more",
          q: "You add a second server behind the load balancer. Now users lose their login now and then. Why?",
          a: "The clue is the second server. With one server it worked. HTTP does not remember who I am. The app does that. If each server keeps the logins only in its own memory, the second server does not know a user who signed in on the first one. The load balancer sends each request to any healthy server, so some requests land on the wrong one. I can prove it quickly. I take one server out of the target group. If the problem disappears, this was it. The fast fix is sticky sessions on the target group: a cookie sends the same user always to the same server. But if that server fails or a deployment replaces it, its users lose their login again. The better fix is to keep the logins outside the servers, in a shared store such as a database. There is a second possible cause. Each server may protect the login cookie with its own secret key. Then all servers need the same key. I have run a web service in containers on one EC2 instance. With one machine this problem stays hidden, as long as the app does not restart. So I would ask early: what does this app keep in memory?",
          basis: "work",
          c: ["Browser: developer tools, look for a cookie named AWSALB", "aws elbv2 describe-target-group-attributes --target-group-arn ARN"],
          s: "alb-edit-target-group-attributes rfc-9110 alb-target-group-health-checks man-webfarm"
        },
        {
          id: "nq-n15",
          imp: "less",
          q: "A live chat disconnects after a quiet minute. All normal pages work. Why?",
          a: "A normal page is one question and one answer, and then it is done. A chat keeps one connection open for a long time. This is often a **WebSocket**. So the chat is the only part of the app that feels an idle timeout. Several devices on the way can close a quiet connection, and each one has its own time. So I measure. I open the chat, leave it quiet and write down when it ends. One minute points to the Application Load Balancer or to the web server nginx. Both close a quiet connection after 60 seconds by default. Ten minutes points to API Gateway or to CloudFront. API Gateway also ends every WebSocket after two hours. The best fix is in the app. It sends a small message more often than the timeout, for example every 30 seconds. On the load balancer I can also raise the timeout, but other devices on the way still have theirs. And the app should connect again by itself, because every long connection ends one day. Then I test it again: a quiet chat must survive five minutes. The idea is the same as with a quiet database connection through a NAT gateway: the number of seconds tells me who hung up.",
          basis: "know",
          c: ["aws elbv2 describe-load-balancer-attributes --load-balancer-arn <arn>"],
          s: "alb-load-balancer-listeners alb-edit-load-balancer-attributes apigw-apigateway-execution-service-websocket-limits-table cf-cloudfront-limits man-nginxws"
        },
        { id: "some-m16", imp: "less", q: "How do you prove that it is one bad server, and what do you compare on it?", a: "The access log names the target of each request. Without that log, send 40 requests yourself and write down which server answered each one. If all the failures share one server, it is that one. Take it out of service first, so that users are fine. Then compare it with a good one: its version and settings, a deployment that failed only there, a full disk, another version of the launch template, or another Availability Zone or subnet.", basis: "know" }
      ]
    },
    {
      id: "here",
      name: "It works here, but not there",
      ask: "One user, call, subnet or Region works and another one does not. Compare the two and find the difference.",
      frame: [
        "**Put the two cases side by side.** One works, one fails.",
        "**List the differences.** Source address, route table, firewall rules, DNS server, identity, Region, zone, protocol, certificate.",
        "**Swap one thing at a time.** Same user in another place. Same place with another user.",
        "**Stop at the first step that differs.** Name, then port, then certificate, then answer."
      ],
      qs: [
        {
          id: "nq-r3",
          imp: "more",
          q: "Two calls go to the same API. One gets an answer, the other one fails. How do you find the difference?",
          a: "I keep everything the same: same user, same machine, same Region. Then I run both calls with full output and compare them. If the failing call gets no HTTP status, I look at how far it came. No name, no connection or a certificate error points to the network part. The two calls may go to different host names, so one can be blocked. If it connected and nothing came back, the app is slow or it hung up. If I get a status, the path works as far as the server that answered. 400 means that the request is wrong. 401 means \"who are you?\". 403 means \"you may not\". 429 means too many requests. 5xx is the server side, but a 502 or 504 can still hide a network problem behind a load balancer. For a 403 on AWS I also read the error text, because expired credentials often give a 403 too. S3 answers them with a 400. Then I compare the permission of each call. I have used S3 with access limited by group. Listing a bucket and reading a file in it are two different permissions. At Volvo Cars I helped users with VPN and network problems. The method is the same: two cases, one difference.",
          basis: "work",
          c: ["curl -v", "aws sts get-caller-identity"],
          s: "rfc-9110 rfc-6585 man-curlerr amazons3-api-api-getobject iam-troubleshoot-access-denied sts-apireference-commonerrors alb-load-balancer-troubleshooting"
        },
        {
          id: "nq-w1",
          imp: "more",
          q: "It works from one subnet but not from another in the same VPC. How do you find out why?",
          a: "Inside one VPC, all subnets have a route to each other. So something else differs, and I put the two subnets side by side. Route table: do both use the same one? Network ACL: the same rules, in and out? Security group of the target: does it allow a range, or a group, that covers only one of them? A rule that names a security group works only for the members of that group, and only by their private address. That is easy to miss. Then I run the Reachability Analyzer once for each source. It reads the settings and names the part that blocks. At Volvo Cars I helped users with VPN and network problems. The same idea fits there: two places, one test, and the difference shows where to look.",
          basis: "work",
          c: [
            "aws ec2 describe-route-tables --filters Name=association.subnet-id,Values=SUBNET_ID",
            "aws ec2 describe-network-acls --filters Name=association.subnet-id,Values=SUBNET_ID"
          ],
          s: "vpc-subnet-route-tables vpc-vpc-network-acls vpc-security-group-rules ra-how-reachability-analyzer-works"
        },
        {
          id: "nq-w2",
          imp: "less",
          q: "Through a transit gateway, instances in zone a reach the other VPC. Instances in zone b do not. Why?",
          a: "A transit gateway is a central router for many VPCs. A VPC joins it through an attachment, and for each Availability Zone you choose one subnet for it. Instances can use the transit gateway only if their own zone is part of the attachment. If somebody picked only zone a, then zone b is cut off, even when its route table looks right. So I check the subnets of the attachment first. Then the route table in zone b: is there a route to the other VPC that points to the transit gateway? The Reachability Analyzer has its own code for this case, so it can prove it. The fix is to add a subnet of zone b to the attachment. I have not run a transit gateway myself. I would get there by comparing: same VPC, same rules, other zone. So I look for a part that exists once per zone.",
          basis: "know",
          c: ["aws ec2 describe-transit-gateway-vpc-attachments"],
          s: "tgw-how-transit-gateways-work tgw-tgw-vpc-attachments ra-explanation-codes"
        },
        {
          id: "nq-w3",
          imp: "more",
          q: "The app works by IP address but not by name. What do you check?",
          a: "The path is fine, because the IP address works. Only the name step is broken. So I stop looking at firewalls and look at DNS. On the machine with the problem I run dig with the name. NXDOMAIN means that the name is not known there. A timeout means that the DNS server cannot be reached. A wrong address means an old or a wrong record. Then I ask the VPC's own DNS server directly and compare. In a VPC there are three usual reasons. DNS support is turned off. The VPC uses its own DNS servers, and they do not know the name. Or the private zone is not linked to this VPC. One warning: with HTTPS, a test by IP address gives a certificate error. The certificate is for the name. curl has an option, resolve, to test the real name against one address. The site I work on at Proptimal is behind Cloudflare, so there I would first check what Cloudflare's DNS answers.",
          basis: "work",
          c: ["dig app.example.com", "dig app.example.com @169.254.169.253", "curl -v --resolve app.example.com:443:10.0.1.20 https://app.example.com"],
          s: "vpc-amazondns-concepts vpc-dhcpoptionsetconcepts r53-hosted-zone-private-considerations man-curl"
        },
        {
          id: "nq-w4",
          imp: "more",
          q: "It works in the office but not over VPN. What differs?",
          a: "This is close to my own work. At Volvo Cars I supported more than 1,000 platform users with VPN, sign-in and network problems. I go through the differences between the two places. First, the source address: a VPN user has an address from another range, so an allow list may only know the office. Second, the route: with split tunnel, only some networks go through the VPN. Third, the DNS server: over VPN the laptop may ask a different one. Fourth, packet size: a VPN leaves less room, so big transfers may hang. Fifth, the sign-in: some rules depend on where you are. I test with one user, in this order: name, port, then the full request. I do it in the office and over VPN. The first step that differs is the answer.",
          basis: "work",
          c: ["dig name", "nc -vz name 443", "curl -v https://name"],
          s: "cvpn-split-tunnel-vpn cvpn-cvpn-working-rules cvpn-no-internet-access"
        },
        {
          id: "nq-w20",
          imp: "more",
          q: "Two laptops stand side by side in the office. One opens the internal wiki, the other one gets a timeout. What do you compare?",
          a: "Same room, same page, two results. So the difference is in the bad laptop, and I compare the two in the order in which a request leaves the machine. First the address of the laptop. Are both in the same network? Perhaps the bad one uses the Wi-Fi for guests. Or its address begins with 169.254. That means that no DHCP server answered. Then the name. Do both laptops get the same address for the wiki? Plain dig is not enough here. I ask the DNS server directly, with dig and an @. Then I ask the laptop itself. It may read its own hosts file first, or use an old answer that it has saved. Then the way. Does a VPN client run on one of them? Is a proxy set in the browser? Does the firewall of the laptop block the page? A timeout fits all of these. I change one thing at a time, until both behave the same. At Volvo Cars I supported more than 1,000 platform users with VPN, sign-in and network problems. For a case like this, a good first question is: does it work for the person next to you?",
          basis: "work",
          c: ["ip addr", "dig +short wiki.example.com @DNS-SERVER", "ipconfig /all"],
          s: "rfc-3927 man-hosts man-getent man-dig man-resolvedsvc man-resolvedns man-ipaddr man-ipconfig"
        },
        {
          id: "nq-w5",
          imp: "more",
          q: "A private instance reaches S3 but not another AWS service, such as SQS. Why?",
          a: "There are two kinds of private doors to AWS services. A gateway endpoint exists only for S3 and DynamoDB, a database service. It is a route, and it is free. Other services, like SQS, the message queue, need an interface endpoint. That is a network interface with a private address in my subnet. If the team added only the S3 gateway endpoint, then S3 works, and everything else still needs a way to the internet. Does the call time out? Then there is no path. I look for an interface endpoint or a NAT gateway. If the endpoint exists, its security group must allow port 443 from the instance. Private DNS should be on, so that the normal name leads to the private address. Do I get a 403? Then the path works, and it is about permissions. I have used S3 with access limited by group. That was the permission side. Here I would check the path first.",
          basis: "work",
          c: ["dig sqs.us-east-1.amazonaws.com", "nc -vz sqs.us-east-1.amazonaws.com 443"],
          s: "pl-gateway-endpoints pl-privatelink-access-aws-services pl-create-interface-endpoint pl-vpc-endpoints-access"
        },
        {
          id: "nq-w6",
          imp: "less",
          q: "VPC A reaches S3 through its gateway endpoint. VPC B is peered with A but cannot use it. Is this a bug?",
          a: "No, this is how peering works. A peering connection joins two VPCs and nothing more. It does not pass traffic on to something behind the other VPC. So B cannot use A's gateway endpoint, its NAT gateway, its internet gateway or its VPN. The simple fix is a gateway endpoint in VPC B. It costs nothing. If many VPCs need the same private services, I would think of interface endpoints in one shared VPC. They have normal private addresses, so other networks can reach them over peering or a transit gateway. I would explain it with a picture: peering opens a door between two houses, but you cannot walk through the second house to the street. I have not run peered VPCs myself. So I would show the customer the AWS page that lists these limits, and not ask them to trust only my word.",
          basis: "know",
          c: ["aws ec2 describe-route-tables --filters Name=vpc-id,Values=VPC_B"],
          s: "peer-vpc-peering-basics pl-gateway-endpoints s3-privatelink-interface-endpoints"
        },
        {
          id: "nq-w7",
          imp: "more",
          q: "The same deployment works in one Region and fails in another. What do you compare?",
          a: "A Region is a separate copy of AWS in another part of the world. Most things that I create exist only in one Region. So I go through what the deployment expects to find. The machine image: it must be copied to the new Region first. The certificate: ACM certificates belong to one Region. Endpoints, subnets and security groups: they belong to one VPC, so they must be made again. IDs written into the template: a subnet ID from the first Region means nothing in the second. And quotas: many limits count per Region. I read the first error in the log, because later errors often only follow from it. Then I change the template, so that these values are inputs and not fixed text. I have not run one deployment in several AWS Regions. So I would work from this list and not from memory.",
          basis: "know",
          c: ["aws cloudformation describe-stack-events --stack-name my-stack --region eu-west-1"],
          s: "ec2-amis acm-managed-renewal vpc-amazon-vpc-limits pl-gateway-endpoints"
        },
        {
          id: "nq-w8",
          imp: "less",
          q: "A private name works inside the VPC but not in the office, although the VPN is up. Why?",
          a: "The office asks its own DNS server, and that one does not know the private zone. A private hosted zone in Route 53 answers only inside the VPCs that are linked to it. The VPN carries packets, but it does not change who answers DNS questions. The solution is an inbound Resolver endpoint. That is a set of private addresses in the VPC that accept DNS questions from outside. Then the office DNS server gets a rule: for this domain, ask those addresses. Sending the questions straight to the VPC's own DNS address is not supported. I check three things. Can the office reach those addresses on port 53, with UDP and TCP? Is the rule there? Is the zone linked to the VPC? At Volvo Cars I supported users with VPN and network problems. For \"the VPN is up, but the name does not work\", my first question would be: which DNS server does your laptop ask?",
          basis: "work",
          c: ["dig db.internal.example.com @<endpoint address>"],
          s: "r53-resolver r53-resolver-overview-dsn-queries-to-vpc vpc-amazondns-concepts"
        },
        {
          id: "nq-w9",
          imp: "more",
          q: "curl straight to the target works, but the same page through the load balancer gives a 502 or 504. What differs?",
          a: "My curl and the load balancer are two different clients, so I compare them. Source: the target's security group may allow my address but not the load balancer. That gives a 504. Port and protocol: I may test port 8080 with HTTP, while the target group uses another port or HTTPS. Refused or a failed handshake gives a 502. Host name: the web server may choose the site by the name in the request, and I may send another one. Time: I wait as long as it takes, but the load balancer gives up after 60 seconds by default. The answer itself: a header that is not valid also gives a 502. So I repeat my curl from the load balancer's subnet, with the same port, protocol and host name. With my containers on EC2, I would also check the ports. The port on the machine and the port in the container are not always the same.",
          basis: "know",
          c: ["curl -v -H \"Host: www.example.com\" http://10.0.2.15:8080/"],
          s: "alb-load-balancer-troubleshooting alb-edit-load-balancer-attributes alb-target-group-register-targets"
        },
        {
          id: "nq-w10",
          imp: "more",
          q: "http:// works, but https:// on the same name fails. Where is the difference?",
          a: "Everything up to the server is shared: the name, the address and the route. What differs is the port and the certificate step. HTTP uses port 80, and HTTPS uses port 443. If HTTPS times out, port 443 is probably closed in the security group. If it is refused, nothing listens on 443. On a load balancer, the part that waits on a port is called a listener. If I get a certificate error, the path is fine. Then I look at the certificate. Is it expired? Does it cover this exact name? A wildcard like star dot example.com covers one level. It does not cover example.com itself. curl with the v option shows all this in order: connected, then the certificate, then the answer. The site I work on at Proptimal has Cloudflare's CDN in front. So I would first ask whose certificate I am looking at: the CDN's or the one behind it.",
          basis: "work",
          c: ["curl -v https://www.example.com", "aws elbv2 describe-listeners --load-balancer-arn <arn>"],
          s: "alb-load-balancer-troubleshooting alb-https-listener-certificates acm-acm-concepts"
        },
        {
          id: "nq-w11",
          imp: "more",
          q: "On one server ping works but the app does not. On another, the app works but ping does not. Explain both.",
          a: "Ping and the app use different protocols. Ping uses ICMP. The app uses TCP with a port. Firewalls have separate rules for them. On the first server, ping proves only that the machine is there and the route works. The app's port can still be closed, or the app is not running. On the second server, the app's port is open and nobody allowed ping. In AWS, a security group blocks ping unless there is a rule for it. So a failed ping means very little. A NAT gateway, for example, never answers ping. So I test the real port with nc or curl. Timeout means blocked. Refused means that nothing listens. Connected means that the path is fine. At Volvo Cars I supported more than 1,000 platform users with VPN, sign-in and network problems. \"I can ping it\" is good news, but the check is not finished there.",
          basis: "work",
          c: ["nc -vz host 443"],
          s: "ec2-troubleshootinginstancesconnecting ec2-security-group-rules-reference vpc-nat-gateway-troubleshooting"
        },
        {
          id: "nq-w12",
          imp: "less",
          q: "The site works for most users, but not for those with IPv6. Why?",
          a: "IPv6 is the newer and longer kind of IP address. A VPC treats IPv4 and IPv6 as two separate things. So everything that I did for IPv4, I must do again for IPv6. I check four things. DNS: is there an AAAA record, the one that holds an IPv6 address? If so, clients will try IPv6. Route: the route for all IPv4 traffic does not cover IPv6, so I need a second one, for colon colon slash zero. Security group: it needs its own IPv6 rule. Network ACL: the same. To prove it, I run curl once with minus 4 and once with minus 6. If only the second one fails, I have found the difference. To help users fast, I can remove the AAAA record until IPv6 is ready. I have not run IPv6 in a VPC. I would hold on to the fact that the two are separate, and check each layer twice.",
          basis: "know",
          c: ["curl -4 -v https://www.example.com", "curl -6 -v https://www.example.com"],
          s: "vpc-vpc-migrate-ipv6-add vpc-subnet-route-tables vpc-custom-network-acl man-curl"
        },
        {
          id: "nq-w13",
          imp: "more",
          q: "A public name opens on my laptop, but inside the VPC I get NXDOMAIN. Why?",
          a: "Probably somebody created a private hosted zone with the same domain name. My laptop asks public DNS and gets the answer. The VPC looks in the private zone first. If the name is not there, the answer is NXDOMAIN, \"no such name\". By default the VPC does not ask public DNS after that. I check which private zones are linked to this VPC, and if the name is in them. A zone for example.com catches everything under it. The usual fix is to add the missing record to the private zone. Route 53 now also has a setting to ask public DNS next. It is off by default, and it exists only for one type of zone. A cleaner design is a separate name for internal things, such as internal.example.com. I have not had this in Route 53. The site I work on at Proptimal uses Cloudflare for DNS. But two answers for one name would make me look for a second zone.",
          basis: "know",
          c: ["aws route53 list-hosted-zones-by-vpc --vpc-id vpc-0abc --vpc-region us-east-1"],
          s: "r53-hosted-zone-private-considerations r53-hosted-zone-private-public-dns-fallback"
        },
        {
          id: "nq-w14",
          imp: "more",
          q: "The code works on my laptop but times out as a Lambda function in a VPC. Why?",
          a: "My laptop has internet. A Lambda function that is connected to a VPC uses the network of that VPC, and it gets no internet by itself. Even a public subnet does not help. So the call just waits until the function reaches its time limit. I ask what the code calls. Something on the internet? Then the function belongs in a private subnet with a route to a NAT gateway. An AWS service? Then a VPC endpoint can do it without internet. Something inside the VPC? Then I check the security groups on both sides. If the function does not need the VPC at all, the easiest fix is to take it out. I also log a line before and after the call, so that I can see where it hangs. I have not run Lambda in a VPC in production. I have run a service on EC2, and the first question is the same: which way out does this subnet have?",
          basis: "know",
          c: ["aws lambda get-function-configuration --function-name my-function --query VpcConfig"],
          s: "lam-configuration-vpc-internet lam-configuration-vpc lam-troubleshooting-networking"
        },
        {
          id: "nq-w15",
          imp: "more",
          q: "A program finds its AWS credentials on the EC2 machine, but not inside a container on the same machine. Why?",
          a: "An EC2 instance can get its credentials from a special address, 169.254.169.254. This is the **instance metadata service**. The newer version first hands out a token, and that answer may pass only a limited number of network steps. This is the **hop limit**. A container often has its own small network on the machine, so for the container it is one step more. If the limit is 1, the answer never arrives there. But first I ask where the program on the machine finds its credentials. The command aws configure list shows it. If it is a file or an environment variable, the container does not have it, and that is the cause. If it is the role of the instance, I run the same call twice, once on the machine and once in the container. If only the container fails, I look at the hop limit and set it to 2. If both fail, I check if the instance has a role at all. On ECS I would go another way and give the task its own role. I have run a web service in containers on an EC2 GPU instance, so this setup is familiar to me. It is a clean example of the pattern: same machine, same program, one more network step.",
          basis: "work",
          c: [
            "aws ec2 describe-instances --instance-ids <id> --query \"Reservations[].Instances[].MetadataOptions\"",
            "aws ec2 modify-instance-metadata-options --instance-id <id> --http-put-response-hop-limit 2 --http-endpoint enabled"
          ],
          s: "ec2-instancedata-data-retrieval ec2-configuring-instance-metadata-options ec2-configuring-imds-existing-instances sdkref-guide-feature-imds-credentials cli-reference-configure-list amazonecs-developerguide-task-iam-roles"
        },
        {
          id: "nq-w16",
          imp: "more",
          q: "An API call works with curl but fails in the browser. Why?",
          a: "The network is fine, because curl gets an answer. The browser has an extra rule: a page from shop.example.com may not simply read an answer from api.example.com. The API must allow it with a header, Access-Control-Allow-Origin. This rule is called **CORS**. For some requests, such as a DELETE or a POST with JSON, the browser first asks for permission with an OPTIONS request. This is the **preflight**. If the answer is wrong, the real request is never sent. So I open the developer tools of the browser. The console names the missing header, and the list of requests shows the OPTIONS request. I repeat it with curl and send what the browser sends: the origin, the method and the names of the extra headers. If the answer does not allow one of the three, I have found the cause. The fix is on the side of the API, not in the page: in API Gateway, in the rules of the S3 bucket or in the app. If a CDN is in front, it must pass on the OPTIONS method, the Origin header and the two headers that start with Access-Control-Request. The site I work on at Proptimal has a CDN in front. So I would test twice: through the CDN and directly at the app.",
          basis: "work",
          c: [
            "curl -v -X OPTIONS -H \"Origin: https://shop.example.com\" -H \"Access-Control-Request-Method: POST\" -H \"Access-Control-Request-Headers: content-type\" https://api.example.com/orders"
          ],
          s: "man-cors apigw-how-to-cors s3-cors-troubleshooting"
        },
        {
          id: "nq-w17",
          imp: "more",
          q: "The same AWS command works on one server. On another one it fails with \"Signature expired\". Same user, same network. Why?",
          a: "The message already helps. An answer came back, so the network works. The same user is allowed on the other server, so the permission is fine too. What differs is the machine. Every request to AWS carries the time and a signature. AWS compares this time with its own clock. If the difference is too big, it refuses the request, even if the keys are right. S3 has its own name for it: RequestTimeTooSkewed. So I check the clock on both servers, next to each other. Then I ask why it is wrong. Is the time service running? Can it reach its source? On EC2, the Amazon Time Sync Service has the address 169.254.169.123, so it needs no internet. I repair the time service and not only the clock. If I just set the time by hand, it will be wrong again in a few weeks. This also stops deployments. The CodeDeploy agent, for example, cannot talk to its service with a wrong clock, and the deployment only says that its steps were skipped. I like this example, because the network, the user and the keys are all fine, and it still fails.",
          basis: "know",
          c: ["date -u", "chronyc tracking"],
          s: "iam-reference-sigv-troubleshooting amazons3-api-api-error ec2-configure-ec2-ntp ec2-set-time codedeploy-userguide-troubleshooting-deployments"
        },
        {
          id: "nq-w18",
          imp: "less",
          q: "A mobile app works on Wi-Fi but not on mobile data. What can be different?",
          a: "Only the network changes. So I list what the two networks do differently. First, the kind of address. Some mobile networks give a phone only an IPv6 address. They translate for old IPv4 servers, but this often needs a name. If the app has a fixed IPv4 address in its code, the call can fail. Apple tests apps for exactly this case. Second, the sender's address. On the office Wi-Fi, a firewall may know our address and let us in. On mobile data the phone comes from another address. Third, the name. The office may have its own DNS server, with names that nobody outside can see. So I ask for one test: open the address of the API in the phone's browser, on mobile data. If the name does not resolve, it is DNS. If it times out, I look at the allow list and at IPv6. If it opens in the browser but not in the app, I look at the app: a fixed IPv4 address in its code, or mobile data that is switched off for this app in the phone's settings. At Volvo Cars I helped users with VPN problems. This is the same comparison with two other networks.",
          basis: "work",
          c: ["dig AAAA api.example.com"],
          s: "man-appleipv6 vpc-nat-gateway-nat64-dns64 rfc-6877 r53-hosted-zones-private man-applecell"
        }
      ]
    }
  ];
})();

// Networking interview guide, part 3c: Lambda, containers and deployments, how to see the traffic, the tools, and talking to the customer.
(function () {
  var G = window.INTERVIEW.network;
  G.topics = G.topics.concat([
    {
      id: "depnet",
      group: "run",
      imp: "more",
      title: "The network that a deployment needs",
      terms: ["route-table", "nat-gateway", "vpc-endpoint", "security-group", "codedeploy-agent", "cannot-pull"],
      what: "Most deployment tools work from the inside out: a new machine or container must reach an AWS service before anything can be installed. If the subnet has no way out, the deployment hangs or fails, and the message often does not mention the network.",
      why: "A deployment that fails in a new private subnet is a typical Deployment case, and the tool's message rarely names the network: CodeDeploy shows skipped steps, ECS shows `CannotPullContainer`.",
      table: {
        head: ["Tool", "It must reach", "What you see if it cannot"],
        rows: [
          ["CodeDeploy agent", "CodeDeploy and S3 on port 443", "All steps are \"Skipped\""],
          ["ECS on Fargate", "The store for images (ECR) and S3", "`ResourceInitializationError` or `CannotPullContainer`"],
          ["EKS machines", "The address of the cluster", "`NodeCreationFailure`"],
          ["Elastic Beanstalk", "The Beanstalk service", "A \"wait condition\" failed"],
          ["CloudFormation with `cfn-signal`", "CloudFormation", "The signal is missing"],
          ["Lambda in a VPC", "The services that it calls", "`Task timed out`"]
        ]
      },
      breaks: [
        "A new private subnet has no route to a NAT gateway and no VPC endpoints.",
        "The security group allows nothing out on port 443.",
        "There is an endpoint for one service but not for the next one. CodeDeploy has two endpoints, one for the agent and one for the API, and the files come from S3. The agent must also know that it uses an endpoint: `:enable_auth_policy:` is true in its configuration file, and the machine's role needs the extra permissions.",
        "The company uses a proxy, and the agent does not know it."
      ],
      checks: [
        "On the machine: `curl -v https://codedeploy-commands.us-east-1.amazonaws.com`. This is the address that the CodeDeploy agent uses. With a VPC endpoint it is `codedeploy-commands-secure.us-east-1.amazonaws.com`. Any HTTP answer, even an error, proves that the path to this address works. Then test S3 in the same way.",
        "`aws ec2 describe-route-tables --filters Name=association.subnet-id,Values=<subnet-id>`",
        "`aws ec2 describe-vpc-endpoints`"
      ],
      next: [
        { q: "NAT gateway or VPC endpoints: which do you suggest for the private subnet?", a: "A NAT gateway gives one way out to everything on the internet. Endpoints reach one AWS service each, without the internet. For S3 and DynamoDB there are gateway endpoints, which are routes in the subnet's route table and cost nothing extra. Most other services have interface endpoints. Many teams use both: endpoints for the AWS services they call most, a NAT gateway for the rest. [[pl-gateway-endpoints pl-privatelink-access-aws-services vpc-nat-gateway-basics]]" },
        { q: "The interface endpoint exists, but the agent still times out. What do you check?", a: "Private DNS: with it on, the service's normal name points to the endpoint's private addresses, and it needs DNS hostnames and DNS resolution turned on in the VPC. Then the endpoint's own security group: it must allow HTTPS in from the subnet of the machine. Then the network ACL of that subnet. `dig` on the service's name shows whether it returns a private address. [[pl-create-interface-endpoint pl-privatelink-access-aws-services]]" },
        { q: "The company sends all traffic through a proxy. What must the CodeDeploy agent know?", a: "The proxy's address. The agent has a setting for it, `:proxy_uri:`, in its configuration file, from agent version 1.0.1.824 on. Without it, the agent tries to go out directly, runs into the firewall, and the deployment looks as if every step was skipped. [[codedeploy-agent-config codedeploy-userguide-troubleshooting-deployments]]" }
      ],
      q: "The same deployment works in the old subnet and fails in a new private subnet. What do you check?",
      a: "The tool and the code are the same, so I compare the two subnets. Most deployment tools need a way out. The agent on the new machine, or the container that wants its image, must reach AWS on port 443. So first I compare the route tables. Does the new subnet have a route to a NAT gateway, or endpoints for the services that this tool needs? Then I check the outgoing rules of the security group, the network ACL and the DNS settings. I prove it on the machine itself with curl to the address of the service. If I get any HTTP answer, even an error, the path is open, and I look at permissions next. If it times out, the path is closed. The message of the tool can be misleading. CodeDeploy may only say that too many instances failed, and it marks all steps as skipped. That does not sound like a network problem. But a machine that cannot reach CodeDeploy looks exactly like this. At Volvo Cars I worked with Azure Kubernetes. Here I must also look in the other direction: what is allowed to go out?",
      basis: "work",
      short: "The tool and the code are the same, so I compare the subnets. Most deployment tools must reach AWS on port 443 from the new machine or container. I compare the route tables for a NAT gateway or the right VPC endpoints, then outbound security group rules, the network ACL and DNS. I prove it with curl to the service's address: any HTTP answer means the path works, a timeout means it is closed.",
      points: [
        "Deployment tools work from the inside out and need a way out.",
        "Compare the route tables: a NAT gateway or the needed endpoints.",
        "Check outbound port 443 in the security group and the network ACL.",
        "curl to the service's address: any HTTP answer proves the path.",
        "Tool messages, such as CodeDeploy's skipped steps, can hide a network cause."
      ],
      s: "codedeploy-userguide-troubleshooting-deployments codedeploy-userguide-vpc-endpoints codedeploy-userguide-codedeploy-agent general-gr-codedeploy amazonecs-developerguide-task-cannot-pull-image amazonecs-developerguide-resource-initialization-error amazonecr-userguide-vpc-endpoints eks-userguide-troubleshooting elasticbeanstalk-dg-troubleshooting cfn-troubleshooting lam-troubleshooting-networking"
    },
    {
      id: "flow",
      group: "see",
      imp: "more",
      title: "VPC Flow Logs, and how to read a line",
      terms: ["vpc-flow-logs", "network-acl", "security-group", "stateful-firewall", "ephemeral-port", "eni"],
      what: "Flow logs record which connections were accepted or rejected at a network interface, a subnet or a whole VPC. They show addresses, ports and the decision, but never the content.",
      why: "When a customer and AWS disagree about whether traffic arrives, flow logs are the record of what each network interface accepted or rejected. The pair of ACCEPT and REJECT points straight to a network ACL.",
      table: {
        head: ["Part of the line", "Meaning"],
        rows: [
          ["2, 123456789010, eni-...", "Version, account, network interface"],
          ["172.31.16.139", "Who sent it"],
          ["172.31.16.21", "Who should get it"],
          ["20641, 22", "From port, to port. 22 is remote login (SSH)."],
          ["6", "Protocol: 6 is TCP, 17 is UDP, 1 is ICMP"],
          ["20, 4249", "Packets, bytes"],
          ["1418530010, 1418530070", "Start and end, in seconds"],
          ["ACCEPT", "The decision"],
          ["OK", "The log itself works. It says nothing about the connection."]
        ]
      },
      more: ["**Read it in this order:** who, to whom, to which port, and the decision."],
      ex: {
        label: "Example",
        code: "2 123456789010 eni-1235b8ca123456789 172.31.16.139 172.31.16.21 20641 22 6 20 4249 1418530010 1418530070 ACCEPT OK\n\nfields @timestamp, srcAddr, dstAddr, dstPort, action\n| filter action = \"REJECT\" and dstPort = 443\n| sort @timestamp desc\n| limit 20"
      },
      breaks: [
        "ACCEPT for the request, REJECT for the reply: the network ACL blocks the way back.",
        "REJECT for the request: a security group or a network ACL blocks it on the way in. VPC Block Public Access shows as REJECT too.",
        "ACCEPT both ways, but the app fails: the network did its job. Look at the app.",
        "No line at all: the packet never arrived. Check DNS and routes.",
        "Some things are never recorded, such as questions to the Amazon DNS server."
      ],
      checks: [
        "Lines arrive with a delay of some minutes, so wait before you decide.",
        "You can add fields to the format. Newer ones name the tag of the instance or the Kubernetes pod.",
        "In CloudWatch Logs Insights:",
        "Does this network interface have a flow log already? `aws ec2 describe-flow-logs --filter Name=resource-id,Values=eni-0abc12 --query \"FlowLogs[].[FlowLogId,TrafficType,LogDestinationType]\" --output text`. An empty answer means that there is none yet. Create one, then repeat the test. [[vpc-flow-logs-records-examples]]"
      ],
      next: [
        { q: "How do you turn on flow logs, and where do they go?", a: "Create a flow log for a VPC, a subnet or one network interface, and choose accepted, rejected or all traffic. The records go to a destination such as CloudWatch Logs or an S3 bucket, and the first ones can take several minutes to arrive. [[vpc-flow-logs-basics]]" },
        { q: "You need one more field in an existing flow log. Can you add it?", a: "No. After you create a flow log you cannot change its configuration or its record format. Delete it and create a new one with the fields you need. [[vpc-flow-logs-limitations]]" },
        { q: "Which traffic never shows up in a flow log?", a: "Queries to the Amazon DNS server, instance metadata at 169.254.169.254, the Amazon Time Sync Service, DHCP and ARP, among others. So a missing line for DNS does not mean that the query failed. [[vpc-flow-logs-limitations]]" }
      ],
      q: "The flow log shows ACCEPT for the request and REJECT for the reply. What does it tell you?",
      a: "It tells me that the request passed all rules on the way in. The security group and the network ACL both said yes. Then the answer was blocked on the way out. It cannot be the security group. A security group remembers the connection and lets the reply go. So it is the network ACL. It remembers nothing and needs its own rule for the reply. I open the outbound rules of the network ACL for that subnet. The reply goes to the client's temporary port. So I look for a rule that allows ports 1024 to 65535 to the client's address. Usually it is missing, or it covers only a part of the range. One exception: packets that arrive late, after the connection has closed, also show as REJECT. So I look for a pattern and not at one line. After the fix, I test again and wait, because flow logs come with some delay. I have not used flow logs in production. I learned to read the lines from the AWS examples, and this pair is the most useful one to know.",
      basis: "know",
      short: "The request passed the security group and the network ACL on the way in, and the reply was blocked on the way out. A security group remembers the connection and lets the reply go, so it must be the network ACL, which remembers nothing. I check its outbound rules for ports 1024 to 65535 to the client. I look for a pattern, not one line, and wait a few minutes after the fix.",
      points: [
        "Read a line as: who, to whom, which port, and the decision.",
        "ACCEPT for the request, REJECT for the reply: the network ACL blocks the way back.",
        "Security groups remember connections; network ACLs do not.",
        "Replies go to the client's temporary port, 1024 to 65535.",
        "Lines arrive minutes late; look for a pattern, not one line."
      ],
      s: "vpc-flow-logs-basics vpc-security-group-rules vpc-flow-log-records vpc-flow-logs-records-examples vpc-flow-logs-limitations amazoncloudwatch-logs-cwl-analyzelogdata-discoverable-fields"
    },
    {
      id: "ra",
      group: "see",
      imp: "less",
      title: "Reachability Analyzer",
      what: "Reachability Analyzer checks if one resource can reach another one, and it names the part that blocks the way. It reads your settings and sends no real packets.",
      why: "When a case turns into \"is it the network?\", Reachability Analyzer gives a clear yes or no for the AWS part and names a component that blocks the path, so nobody has to guess.",
      deep: [
        "You define a path: a source, a destination, the protocol and the port, for example from an internet gateway to an instance on TCP port 22. [[ra-how-reachability-analyzer-works]]",
        "It builds a model of the network configuration and checks the path against that model. It sends no packets. [[ra-how-reachability-analyzer-works]]",
        "If the destination is reachable, it shows the path hop by hop. If several paths work, it shows the shortest one. [[ra-how-reachability-analyzer-works]]",
        "If not, it names the component that blocks the path, such as a security group, a network ACL, a route table or a load balancer, with an explanation code. [[ra-what-is-reachability-analyzer ra-explanation-codes]]"
      ],
      breaks: [
        "It cannot see if the app is running, if a target is healthy, or what a firewall inside the machine does.",
        "It works for IPv4 and inside one Region.",
        "Each run costs money."
      ],
      checks: [
        "Console: Network Manager, Reachability Analyzer.",
        "`aws ec2 create-network-insights-path --source i-0abc --destination i-0def --protocol tcp --destination-port 443`",
        "`aws ec2 start-network-insights-analysis --network-insights-path-id nip-0abc`",
        "Read the code, such as `ENI_SG_RULES_MISMATCH` (a security group has no matching rule)."
      ],
      next: [
        { q: "What can be a source or a destination?", a: "Instances, network interfaces, internet gateways, transit gateways and their attachments, virtual private gateways, VPC endpoints and endpoint services, and peering connections; an IP address can be a destination. Both ends must be in the same Region, in one VPC or in VPCs joined by peering or a transit gateway. [[ra-how-reachability-analyzer-works]]" },
        { q: "Can it check a path between two accounts?", a: "Yes, if both accounts are in the same organization in AWS Organizations and trusted access is turned on. A delegated administrator account then creates and runs the paths. [[ra-how-reachability-analyzer-works]]" },
        { q: "It says reachable, but the target group shows the target as unhealthy. Is that a contradiction?", a: "No. Reachability Analyzer does not consider the health of registered targets. It proves that the settings allow the path, so look next at the health check's path and port, and at the app. [[ra-how-reachability-analyzer-works]]" },
        { q: "What is the difference between the Reachability Analyzer and the Network Access Analyzer?", a: "They look in opposite directions. Reachability Analyzer asks whether A can reach B, and why not: for one connection that should work. Network Access Analyzer asks which paths exist that should not, such as a way from the internet to the database subnets: for a security review. Both read the settings and send no traffic, so both are safe on a production network. [[vpc-network-access-analyzer-how-network-access-analyzer-works vpc-network-access-analyzer-what-is-network-access-analyzer]]" },
        { q: "How does the Network Access Analyzer work?", a: "You write a Network Access Scope. For example: match every path from an internet gateway to a network interface, and exclude the paths that end at the web servers. The findings are everything else that the internet can get to. If it finds nothing, that is strong evidence but not proof: it shows a representative set of paths, and it leaves out IPv6 traffic and paths through other accounts or Regions. The command is `aws ec2 start-network-insights-access-scope-analysis --network-insights-access-scope-id nis-0abc`. [[vpc-network-access-analyzer-what-is-network-access-analyzer vpc-network-access-analyzer-how-network-access-analyzer-works]]" }
      ],
      q: "The Reachability Analyzer says \"reachable\", but the client gets \"connection refused\". How can both be true?",
      a: "They answer different questions. The analyzer reads the settings: routes, security groups, network ACLs. It says that the way is open. It does not send a packet, and it does not look inside the machine. \"Refused\" comes from the machine. The packet arrived, and nothing listens on that port. So the two fit together well: the network is fine, and the app is the problem. On the server I check which programs listen, and on which address. If the app listens only on 127.0.0.1, it accepts nobody from outside. Or it has crashed, or it uses another port. This tool is a good way to end the discussion \"is it the network?\". It gives a clear yes or no for the AWS part. I have not used it in production. I would use it early in a case, because it names the exact rule and saves guessing.",
      basis: "know",
      short: "They answer different questions. The analyzer reads the settings, the routes, security groups and network ACLs, and says the way is open. It sends no packet and does not look inside the machine. Refused comes from the machine: the packet arrived and nothing listens on that port. So the network is fine, and I check the app: is it running, on which port, and on which address?",
      points: [
        "It reads the configuration and sends no packets.",
        "Reachable means routes, security groups and network ACLs allow the path.",
        "Refused comes from the machine: nothing listens on the port.",
        "It cannot see the app, target health or a firewall inside the machine.",
        "When the path is blocked, it names the component and an explanation code."
      ],
      s: "ra-what-is-reachability-analyzer ra-how-reachability-analyzer-works ra-getting-started-cli ra-explanation-codes rfc-9293"
    },
    {
      id: "mon",
      group: "see",
      imp: "less",
      title: "The network monitors in CloudWatch",
      what: "CloudWatch has several monitors that measure loss and delay for you, all the time. They answer the question that customers ask most: \"Is it our app, or is it the AWS network?\"",
      why: "A customer who blames the network wants facts. These monitors and the AWS Health Dashboard are where they come from.",
      table: {
        head: ["Monitor", "It watches"],
        rows: [
          ["Network Flow Monitor", "TCP traffic of your instances: lost packets and delay"],
          ["Internet Monitor", "The way between your users on the internet and your app"],
          ["Network Synthetic Monitor", "The way from AWS to addresses in your office"],
          ["Performance Monitor", "The AWS network between zones and Regions"]
        ]
      },
      breaks: [
        "The monitor did not exist when the problem happened, so it has no data. Only **Infrastructure Performance** in CloudWatch can look back without a monitor. It shows the past delay between zones and between Regions.",
        "Network Flow Monitor sees only instances on which its agent runs."
      ],
      checks: [
        "Console: CloudWatch, Network Monitoring. In Network Flow Monitor, look at the **network health indicator**. \"Degraded\" means that AWS itself had a network problem on at least one path that this monitor watches. Check which one."
      ],
      next: [
        { q: "How is Network Flow Monitor different from VPC Flow Logs?", a: "Flow logs record which connections were accepted or rejected; they do not measure delay or loss. Network Flow Monitor uses an agent on the instance to measure TCP round-trip time, retransmissions, timeouts and bytes sent, and it says whether the AWS network had a problem. [[amazoncloudwatch-monitoring-cloudwatch-networkflowmonitor-what-is-networkflowmonitor vpc-flow-logs-basics]]" },
        { q: "Where does a customer see whether AWS had an event that touched their account?", a: "In the AWS Health Dashboard. Every customer has it, at no extra cost and with no setup, and it shows events about AWS services and about the customer's own resources. [[health-ug-what-is-aws-health]]" }
      ],
      q: "A customer says: \"Our app was slow at 10 o'clock. Was it the AWS network?\" How do you answer?",
      a: "I look for facts from that time. First I ask for the exact time with the time zone, the two ends of the slow connection and what \"slow\" means in numbers. Then I look at the AWS Health Dashboard: did AWS report an event for this Region or this account? If the customer runs Network Flow Monitor, I look at that time in its graph. It shows lost packets, delay, and an indicator that says if the AWS network had a problem on one of these paths. If the indicator is healthy, I look at the instances and the app. If they had no monitor at that time, I use what exists. Infrastructure Performance in CloudWatch shows the past delay between zones and between Regions. The metrics of the load balancer, the flow logs and the app's log add more facts. I tell them honestly what these can prove and what they cannot. And I suggest a monitor, so that we have facts the next time. At Volvo Cars I supported more than 1,000 platform users with VPN, sign-in and network problems. For a report such as \"it was slow\", I ask for a time, a place and a number first.",
      basis: "work",
      short: "I look for facts from that time. I ask for the exact time with the time zone, the two ends, and what slow means in numbers. I check the AWS Health Dashboard for an event. If they run Network Flow Monitor, its health indicator says whether AWS had a problem on those paths. Without a monitor, Infrastructure Performance shows the past delay between zones and Regions. I say what each source can prove.",
      points: [
        "Ask for the exact time, time zone, both ends and a number.",
        "Check the AWS Health Dashboard for an event.",
        "Network Flow Monitor's health indicator separates AWS problems from yours.",
        "Without a monitor, Infrastructure Performance shows the past delay.",
        "Say honestly what the data can prove, and suggest a monitor."
      ],
      s: "amazoncloudwatch-monitoring-cloudwatch-network-monitoring-sections amazoncloudwatch-monitoring-cloudwatch-networkflowmonitor-what-is-networkflowmonitor amazoncloudwatch-monitoring-cloudwatch-infrastructureperformance-how-it-works health-ug-what-is-aws-health"
    },
    {
      id: "review",
      group: "see",
      imp: "more",
      title: "Look for risks before something breaks",
      terms: ["well-architected", "single-point-of-failure", "availability-zone", "trusted-advisor", "service-quota", "game-day"],
      what: "The job posting asks for this too: you check a customer's setup before there is a problem. AWS has a list of best practices for it, the **Well-Architected Framework**, and one part of it is about networks.",
      why: "The Support Engineer II posting lists health reviews with the Well-Architected Framework and game days. A customer who expects a peak needs the list of risks before it comes, not after. [[man-usposting]]",
      table: {
        head: ["Ask the customer", "The risk if not"],
        rows: [
          ["Do the load balancer and the app run in two or more zones?", "One zone fails, and the site is down"],
          ["Does each zone use its own NAT gateway, or a regional one?", "One zone fails, and the others lose the internet"],
          ["Are both VPN tunnels up?", "The next maintenance of a tunnel cuts the office off"],
          ["Are enough addresses free in each subnet?", "New instances cannot start"],
          ["Do all networks have different address ranges?", "You cannot peer them later. Only detours are left, such as PrivateLink"],
          ["Did you ever test a failure?", "The plan works only on paper"]
        ]
      },
      more: ["A **game day** is such a test: you cause a failure on purpose, everybody knows the time, and the team practices the answer."],
      breaks: [
        "Something exists only once: one zone, one tunnel, one router, one provider.",
        "Something runs full: the addresses of a subnet, the ports of a NAT gateway, a limit of the account.",
        "Users reach single machines by IP address. Then a machine is hard to replace, and a broken one does not drop out by itself."
      ],
      checks: [
        "**Trusted Advisor**, the AWS tool that looks for risks, has checks for this: NAT gateways, VPN tunnels and load balancers in one zone only. As of December 2026, the customer needs Business Support+ or a higher plan to see them all.",
        "Free addresses: `aws ec2 describe-subnets --query \"Subnets[].[SubnetId,AvailabilityZone,AvailableIpAddressCount]\"`"
      ],
      next: [
        { q: "They have one NAT gateway for three zones. What do you suggest, and why?", a: "If that gateway's zone goes down, the private machines in the other two zones lose the internet too. AWS suggests one NAT gateway in each zone, with each private subnet's route pointing to the one in its own zone. The other answer, since November 2025, is one regional NAT gateway: AWS runs it in each zone where the VPC has workloads, and it needs no public subnet. It can take up to 60 minutes to reach a zone that is new to it. [[vpc-nat-gateway-basics vpc-nat-gateways-regional]]" },
        { q: "How do you know whether the subnets have enough addresses for ten times the load?", a: "Count what takes an address. Every instance does, every ECS task with its own network interface does, and in EKS every pod does. An Application Load Balancer takes more addresses as it grows, so AWS asks for at least eight free addresses in each of its subnets. Multiply by the growth, add room for new machines during a deployment, and compare with the free addresses of each subnet. If one is too small, plan a new subnet now, not during the peak. [[amazonecs-developerguide-task-networking-awsvpc eks-userguide-cni-increase-ip-addresses alb-application-load-balancers vpc-subnet-sizing]]" },
        { q: "They agree to a game day. How do you run it?", a: "Agree on the scope, the people and the time first, and write down what you expect to happen. Then cause one failure on purpose, for example take one zone's targets out, in a copy of the real setup. Watch whether the alarms fire and the runbook works. Afterwards, write down what surprised you and feed it back into the runbooks, then repeat it on a regular schedule. [[wellarchitected-framework-rel12-bp05]]" }
      ],
      q: "A customer expects ten times more visitors next week. They ask you to check their network. What do you look at?",
      a: "I look for two things: what exists only once, and what can run full. First the things that exist only once. Do the load balancer and the app run in two or more zones? Does each zone have its own NAT gateway? If there is a VPN, are both tunnels up? With Business Support+ or a higher plan (as of December 2026), Trusted Advisor checks this for me. If not, I do it by hand. Then the things that can run full: free addresses in each subnet, connections through the NAT gateway to one destination, and the limits of the account. A higher limit can take time, so I would ask for it today. Then I ask when they last tested a failure. I would suggest a game day in a copy of the real setup: we take one zone out on purpose, and everybody knows the time. I would not do this in production one week before the big day. At the end the customer gets a short list. Each line has the risk, what it would cost them, and what to do first. I have not done such a review on AWS yet. I would follow one request from the user to the database, and ask at each step what happens if this part is gone.",
      basis: "know",
      short: "I look for two things: what exists only once, and what can run full. Once: are the load balancer and the app in two or more zones, does each zone have its own NAT gateway or a regional one, are both VPN tunnels up. Full: free addresses in each subnet, NAT gateway connections, account limits, which I would raise today. Then a game day in a copy of the setup, and a short list.",
      points: [
        "Find what exists only once: a zone, a NAT gateway, a tunnel.",
        "Find what can run full: addresses, NAT ports, account limits.",
        "Ask for higher limits early; they can take time.",
        "Test a failure on purpose in a game day, not in production.",
        "End with a short list: the risk, its cost, the first step."
      ],
      s: "man-usposting wellarchitected-framework-rel02-bp01 wellarchitected-framework-rel02-bp02 wellarchitected-framework-fnd07-bp01 wellarchitected-framework-rel12-bp05 awssupport-user-trusted-advisor awssupport-user-fault-tolerance-checks vpc-nat-gateways-regional general-gr-aws-service-limits"
    },
    {
      id: "curl",
      group: "tools",
      imp: "more",
      title: "curl -v",
      terms: ["curl", "time-to-first-byte", "round-trip-time", "name-resolution-error", "connection-timed-out", "connection-refused"],
      what: "curl sends a web request from the command line. With `-v` it shows every step, so one command tests the name, the port, the certificate and the answer.",
      why: "One `curl -v` tests the name, the port, the certificate and the answer, so it quickly shows whether to look at the network or the app. Interview reports and AWS postings both name command-line tools.",
      more: ["The wording differs a little between versions. What matters is **the last step that you see**."],
      ex: {
        label: "Example",
        code: "$ curl -v https://www.example.com\n* Trying 203.0.113.10:443...          the name was resolved\n* Connected to www.example.com        the port is open\n* SSL certificate verify ok.          the certificate is good\n< HTTP/2 200                          the app answered"
      },
      breaks: [
        "It stops at \"Trying\": timeout. Route or firewall. Exit code 28.",
        "\"Connection refused\": nothing listens. Exit code 7.",
        "\"Could not resolve host\": DNS. Exit code 6.",
        "A certificate error: the path is fine. Exit code 60."
      ],
      checks: [
        "Test a new server before you change DNS: `curl -v --resolve www.example.com:443:203.0.113.20 https://www.example.com`",
        "See where the time goes: `curl -o /dev/null -s -w \"dns %{time_namelookup} connect %{time_connect} tls %{time_appconnect} first byte %{time_starttransfer} total %{time_total}\\n\" https://www.example.com`",
        "The option `-k` skips the certificate check. Use it only to test, never as a fix.",
        "`curl -sS -o /dev/null -w '%{remote_ip}\\n' https://www.example.com` prints the address that curl really used. `-4` and `-6` compare IPv4 with IPv6. [[man-curl]]"
      ],
      next: [
        { q: "The site is slow only for users in one city. How do you narrow it down?", a: "Test from there, or from a machine near there. Run the same curl timing and compare it with a fast place. Ask `dig` there which address the name gives, because a CDN may send that city to another server. Then run `mtr` from there to the site, and look for the line where the delay starts and stays until the end. [[man-curl man-dig man-mtr]]" },
        { q: "How do you send a token or JSON with curl?", a: "`-H` adds a header, such as `-H \"Authorization: Bearer TOKEN\"`. `-X POST` sets the method, and `-d` sends a body. `-i` prints the answer's headers with the body, and `-v` shows everything, including what curl sent. Never paste a real token into a ticket or a chat. [[man-curl]]" },
        { q: "curl works on the server, but the app's own call fails. Why?", a: "They do not take the same way. The app may read other proxy settings, trust another list of authorities, or keep an old address in its own cache. Run curl with the app's exact name, port and headers, from the place where the app runs, for example inside its container. [[man-curl sdk-for-java-developer-guide-jvm-ttl-dns]]" }
      ],
      deep: [
        "More exit codes: 35 means that the TLS handshake failed, and 52 that the reply was empty. curl ends with 0 even after a 500, unless you add `-f`; then it ends with 22. `-I` sends HEAD and not GET, so the server may answer in another way. With `-L`, a POST becomes a GET after a 301, 302 or 303, and stays a POST after a 307 or 308. [[man-curl]]",
        "For a server whose certificate comes from a company's own authority, use `--cacert FILE`, never `-k`."
      ],
      q: "A site is slow. How do you use curl to find out where the time goes?",
      a: "curl can print a time for each step: name lookup, connection, certificate, first byte and total. I run it a few times, because one test says little. Then I look for the big jump. If the name lookup is slow, I look at DNS. If the connection is slow, the distance or the network is the reason. If the first byte takes long after that, the app or the database is slow, because the network is already done. If the first byte is fast and the total is slow, the page is big or the line is thin. I run the same command from a second place, for example from an instance near the server. If it is fast there and slow for the user, the way between them matters. At Proptimal, Cloudflare's CDN is in front of the site I work on. So I would run it once through the CDN and once against the app itself, and compare the first byte.",
      basis: "work",
      short: "curl can print a time for each step: name lookup, connection, TLS, first byte and total. I run it a few times and look for the big jump. A slow lookup means DNS, a slow connection means distance or the network, a late first byte means the app or the database, and a slow total after a fast first byte means a big page or a thin line. Then I compare from a second place.",
      points: [
        "Use the `-w` timings: DNS, connect, TLS, first byte, total.",
        "Run it several times; one test says little.",
        "A late first byte after a fast connect: the app is slow.",
        "Compare from a second place, near the server.",
        "With `-v`, the last step you see is where it stopped."
      ],
      s: "man-curl man-curlerr cf-http-504-gateway-timeout everything-verbose"
    },
    {
      id: "dig",
      group: "tools",
      imp: "more",
      title: "dig",
      terms: ["dig", "nxdomain", "servfail", "negative-caching", "authoritative-name-server", "split-horizon-dns"],
      what: "dig asks a DNS server a question and shows the full answer. You can choose the server that you ask, so you can compare two of them.",
      why: "DNS is one of the two topics that AWS postings and interview reports name most, and dig is how you prove what a DNS server really answers.",
      more: ["Read three things: the **status**, the **TTL** (here 300 seconds) and the **server** that answered."],
      ex: {
        label: "Example",
        code: "$ dig www.example.com\n;; ->>HEADER<<- opcode: QUERY, status: NOERROR\n;; ANSWER SECTION:\nwww.example.com.   300   IN   A   203.0.113.10\n;; SERVER: 10.0.0.2#53"
      },
      breaks: [
        "dig asks a DNS server. Your app may use another way, for example the file /etc/hosts or its own saved copy.",
        "On Ubuntu, dig first asks a small service on the machine itself, and that one reads /etc/hosts too. To ask the real server, name it: `dig NAME @SERVER`.",
        "You see an old answer and think that it is the real one. Ask the authoritative server.",
        "nslookup prints \"Non-authoritative answer\". That is not an error. It only means that the server that answered is not the official one for this name. [[rfc-1034 x_nslookup]]"
      ],
      checks: [
        "`dig www.example.com @8.8.8.8` asks a public server.",
        "`dig www.example.com @169.254.169.253` asks the VPC's own server.",
        "`dig +trace www.example.com` starts at the root servers. `dig +short` shows only the answer."
      ],
      next: [
        { q: "What does `dig +trace` show that a normal dig does not?", a: "It does the resolver's work itself. It asks a root server, then follows each answer to the next set of name servers: those for .com, then those for the domain. So you see each step, and a broken step, such as name servers at the registrar that do not match the zone, shows up where it happens. [[man-dig rfc-1034]]" },
        { q: "How do you find the name that belongs to an IP address?", a: "`dig -x 203.0.113.10` asks for the PTR record, the record that maps an address back to a name. The owner of the address must set it up, so an empty answer only means that nobody did. [[man-dig rfc-1035]]" },
        { q: "What does DNSSEC do, and how do you see that it causes the problem?", a: "DNSSEC proves that an answer is real. It does not encrypt it. Each set of records has a signature (RRSIG), which is checked with the zone's public key (DNSKEY). The parent zone holds a hash of that key (DS), so trust runs down from the root. A resolver that checks signatures answers SERVFAIL when a check fails. A quick test: `dig example.com` gives SERVFAIL, and `dig +cd example.com`, which turns the checking off, gives an answer. Then the checking is what fails. [[iana-files]]" },
        { q: "A customer on Windows has no dig. How do you test DNS with them?", a: "With nslookup, because every Windows machine has it. The customer runs it twice: `nslookup www.example.com` asks their normal server, and `nslookup www.example.com 8.8.8.8` asks a public one. Different answers can be normal with a CDN or with routing by location. Otherwise their server has an old copy or a private answer. `nslookup -type=MX example.com` asks for another record type. PowerShell has `Resolve-DnsName`, with `-Server`, `-Type`, and `-NoHostsFile`, which skips the hosts file. [[man-resolvedns]]" }
      ],
      deep: [
        "nslookup in words: \"Nonexistent domain\" means that the name does not exist, \"timed out\" that the server did not answer, and \"Server failure\" that it could not give a valid answer. It does not show the TTL by default. [[x_nslookup rfc-1034]]"
      ],
      q: "dig gives you NXDOMAIN for one name and SERVFAIL for another. What does each one tell you?",
      a: "NXDOMAIN is a clear answer: this name does not exist in the zone that was asked. So I check the spelling, and whether the record is there. In a VPC I also check for a private zone with the same name, because it can hide the public record. And if the record is brand new, somebody may still have the old \"no such name\" in memory. SERVFAIL is no real answer. It says: I tried, and something went wrong. The resolver could not get a good answer from the domain's name servers. So I look at those. Are they the right ones at the registrar? Do they answer when I ask them directly? Is DNSSEC, the signature on DNS records, set up wrongly? In short: NXDOMAIN is about the record. SERVFAIL is about the servers. The site I work on at Proptimal uses Cloudflare for DNS, so there I would ask Cloudflare's name servers directly.",
      basis: "work",
      short: "NXDOMAIN is a clear answer: the name does not exist in the zone that was asked. I check the spelling, the record, and a private zone that can hide it. SERVFAIL is no real answer: the resolver got no good answer from the domain's name servers. So I check those: the right ones at the registrar, do they answer directly, is DNSSEC broken. NXDOMAIN is about the record, SERVFAIL about the servers.",
      points: [
        "NXDOMAIN: the name does not exist in that zone.",
        "A private hosted zone can hide a public record.",
        "SERVFAIL: the resolver got no good answer from the name servers.",
        "For SERVFAIL, check the registrar's name servers and DNSSEC.",
        "Read the status, the TTL and which server answered."
      ],
      s: "man-resolvedsvc man-dig rfc-1035 rfc-2308 r53-hosted-zone-private-considerations r53-dns-configuring-dnssec-troubleshoot youtube-watch-8"
    },
    {
      id: "nc",
      group: "tools",
      imp: "more",
      title: "nc and telnet",
      terms: ["nc", "telnet", "connection-refused", "connection-timed-out", "name-resolution-error", "security-group"],
      what: "nc (netcat) opens a connection to a port and tells you if it worked. Telnet can do the same on machines that have no nc.",
      why: "\"Cannot connect\" can mean very different things, and nc sorts it into four cases with one command. Interview reports name ports and command-line tools.",
      ex: { label: "Example", code: "$ nc -vz 10.0.2.15 5432\nConnection to 10.0.2.15 5432 port [tcp/postgresql] succeeded!" },
      breaks: [
        "It says nothing about the app behind the port. The port can be open while the app is broken.",
        "With UDP (`-u`), \"succeeded\" proves very little, because UDP has no handshake.",
        "Your test comes from your machine. The app may run somewhere else, with other rules."
      ],
      checks: [
        "\"succeeded\" (on Amazon Linux \"Connected to\"): the path is fine. Look at the app.",
        "\"refused\": the machine answers, but nothing listens on that port.",
        "Nothing until it times out: a route or a firewall. Add `-w 5` to wait only 5 seconds.",
        "Without nc: `telnet 10.0.2.15 5432`. \"Connected\" means open."
      ],
      next: [
        { q: "The app is not installed yet. How do you test that the path to its port is open?", a: "Start a stand-in. On the server, `nc -l 8080` waits for a connection on that port. From the client, `nc -vz server 8080`. If it connects, the routes and firewalls are fine, and any later problem is in the real app. Stop the stand-in when you are done. [[man-nc]]" },
        { q: "How do you test a UDP port, for example DNS?", a: "nc with `-u` sends a packet, but UDP has no handshake, so \"succeeded\" proves almost nothing. Test with the real protocol instead: for DNS, `dig NAME @SERVER`. An answer proves that the port and the service work. [[man-nc rfc-768 man-dig]]" },
        { q: "A firewall that another team runs seems to block the app. How do you show it?", a: "Test from both sides. Run nc from the client to the port, and a short `tcpdump` on that port on the server: if the SYN never arrives, something in between drops it. Then give the firewall team what they need to find it in their log: source address, destination address and port, protocol, and the exact time. Ask which rule matched: in iptables, the first rule that accepts or drops a packet settles it. [[man-nc man-tcpdump man-iptables]]" },
        { q: "Two machines in the same cloud network cannot talk. What do you check, in any cloud?", a: "The cloud's own firewall rules on both machines: inbound on the target and outbound on the source. AWS calls them security groups, and other clouds have other names. Then a firewall inside each operating system, such as iptables. In different subnets, also the routes and the subnets' own rules, which AWS calls network ACLs. Test with nc from one to the other while tcpdump watches on the target. [[vpc-security-group-rules vpc-vpc-network-acls man-iptables man-nc man-tcpdump]]" }
      ],
      q: "An app says \"cannot connect to the database\". How does nc help you?",
      a: "I run nc from the same place where the app runs, to the database's name and port. The place matters. A test from my laptop proves nothing about the app. If it connects, the network is fine. Then I look at the user name, the password, the encryption setting and the database's own limits. If it times out, I check the route and the security group of the database. It must allow the port from the app's security group. If it is refused, the database is not running, or it listens on another port. If the name does not resolve, it is DNS. So one command splits the problem into four different cases, and each has another next step. I would do this for my container service on EC2 as well. I would run the test inside the container, not only on the machine around it.",
      basis: "know",
      short: "I run nc from where the app runs, to the database's name and port, because a test from my laptop proves nothing about the app. Connected: the network is fine, so I check the credentials, encryption and the database's limits. Timeout: the route or the database's security group. Refused: the database is not running or uses another port. The name does not resolve: DNS. One command, four cases.",
      points: [
        "Test from where the app runs, not from your laptop.",
        "Connected: the path works; look at the app or the credentials.",
        "Timeout: the route, a security group or a network ACL.",
        "Refused: nothing listens on that port.",
        "With UDP, \"succeeded\" proves little; test with the real protocol."
      ],
      s: "man-nc rds-chap-troubleshooting rfc-9293 b-ncat"
    },
    {
      id: "ping",
      group: "tools",
      imp: "less",
      title: "ping",
      what: "ping sends a small message and waits for the echo. It tells you that a machine can be reached and how long the way takes.",
      why: "A failed ping looks like proof that something is down, and often it is not. An AWS support insider writes that some candidates even want to use ping to test port 80, which it cannot do.",
      deep: [
        "ping sends an ICMP echo request, type 8, and the target answers with an echo reply, type 0. ICMP is the protocol for delivery messages, and it has no ports. [[rfc-792]]",
        "For each reply it prints the round-trip time and the TTL of the reply. At the end it shows the packet loss and the minimum, average and maximum round-trip time. [[man-ping]]",
        "`-c 4` stops after four requests. By default it sends 56 bytes of data, which makes 64 bytes with the 8-byte ICMP header. [[man-ping]]",
        "`-M do` forbids splitting the packet on the way. With `-s 1472`, the 8-byte ICMP header and the 20-byte IP header make exactly 1500 bytes. If a normal ping works and this one fails, the path cannot carry 1500-byte packets. [[man-ping rfc-791]]"
      ],
      breaks: [
        "No answer does not mean \"down\". Many firewalls block ping. A security group blocks it unless a rule allows it.",
        "An answer does not mean that the app works. Ping has no port.",
        "NAT gateways, interface endpoints and RDS databases never answer."
      ],
      checks: ["Look at the time (delay) and at the packet loss.", "Packet size test on Linux: `ping -M do -s 1472 host`.", "Test the port that the users need instead: `nc -vz host 443`, or `curl -sS -m 5 https://host/`, which gives up after 5 seconds."],
      next: [
        { q: "What does ping really send?", a: "An ICMP echo request, type 8. The target answers with an echo reply, type 0. There is no port and no handshake, so a reply proves that the address is reachable, nothing more. [[rfc-792 man-ping]]" },
        { q: "A user's ping to the gateway works, but a ping to the internet fails. What does that tell you?", a: "The device, its address and the local network are fine, and the break is at the router or beyond it: the router's own line, the provider, or a firewall that blocks ping. Try a name and a web page next, because ping alone may be blocked. [[man-ping man-wifiwin]]" },
        { q: "Ping works, but the website does not. What does that rule out, and what not?", a: "It rules out a lot: the instance runs, the address and the route are right, and the firewalls allow ICMP. It does not rule out the rules for TCP: port 80 or 443 and the reply ports can still be closed. And it does not rule out the server: the web server may be stopped, or it may listen only on 127.0.0.1, which nobody outside can use. So I check what listens on the instance: `sudo ss -tlnp 'sport = :80'`." }
      ],
      q: "Ping fails, but the website opens. Is something broken?",
      a: "Probably not. Ping uses ICMP, and the website uses TCP on port 443. A firewall can allow one and block the other. In AWS this is normal, because a security group allows only what I write into it, and most people never add ping. So I do not use ping to decide if a service is up. I use it for two other things. It shows the delay between two places. And with a fixed packet size, it helps me to find an MTU problem. If a customer worries about it, I explain it in one sentence: the door for visitors is open, and the doorbell is switched off. At Volvo Cars I supported platform users with VPN and network problems. For them I would test the thing that they need, not the ping.",
      basis: "work",
      short: "Probably not. Ping uses ICMP, and the website uses TCP on port 443. A firewall can allow one and block the other, and in AWS a security group blocks ping unless a rule allows it. So I don't use ping to decide whether a service is up. I use it for the delay between two places, and with a fixed packet size to find an MTU problem. I test what the user actually needs.",
      points: [
        "Ping uses ICMP, which has no port; a website uses TCP.",
        "Security groups block ICMP unless a rule allows it.",
        "No reply does not mean down; a reply does not mean the app works.",
        "Use it for delay, packet loss and packet size tests."
      ],
      s: "man-ping ec2-troubleshootinginstancesconnecting ec2-security-group-rules-reference vpc-nat-gateway-troubleshooting pl-create-interface-endpoint rds-chap-troubleshooting"
    },
    {
      id: "trace",
      group: "tools",
      imp: "more",
      title: "traceroute and mtr",
      terms: ["traceroute", "mtr", "icmp", "ttl", "ping"],
      what: "traceroute lists the routers on the way to a target, one line for each. The tool mtr does the same again and again, and it shows the loss and the delay for each line.",
      why: "Customers send mtr and traceroute reports that look alarming. Reading them correctly prevents a false alarm about the AWS network, and AWS postings name routing among the basics.",
      more: [
        "How it works: every packet carries a small number, the TTL, and each router lowers it by one. (This is not the TTL of DNS.) traceroute first sends packets with the number 1. The first router throws them away and reports back. Then it sends the number 2, and so on. So each line is one step of the way. An address in the line means that this step reported back."
      ],
      breaks: [
        "Stars (`* * *`) mean that this router did not answer. If later lines answer, the path is fine.",
        "Loss in one line in the middle, but not at the end, is harmless. That router answers only some of the test messages.",
        "Inside AWS you see few lines, because many steps are hidden."
      ],
      checks: [
        "Read the **last** line first. Does it reach the target?",
        "Then look for the line where the loss or the delay starts and stays until the end.",
        "If the firewall blocks the normal test, use TCP: `sudo traceroute -T -p 443 host`."
      ],
      next: [
        { q: "A customer sends you an mtr report with 60 percent loss at line 4 and no loss at the last line. What do you say?", a: "The path is fine. If line 4 really lost 60 percent, every line after it would show loss too, and the last line shows none. The router at line 4 answers only some test messages: rate limiting. I explain that kindly and go back to what the customer sees. Loss that starts at one line and stays to the end would be different: then I find who owns that line." },
        { q: "What does traceroute send, and what comes back?", a: "On Linux it sends UDP packets to high, unlikely ports, starting at 33434, with a TTL of 1, then 2, and so on. Each router that drops a packet because its TTL reached zero sends back ICMP Time Exceeded, and that is one line. The target itself answers Port Unreachable, which ends the trace. `-I` uses ICMP echo instead, and `-T` a TCP SYN. [[man-traceroute rfc-792]]" },
        { q: "And on Windows?", a: "`tracert` sends ICMP echo requests with a growing TTL, up to 30 steps by default. The target answers with an echo reply. A star means that a router sent no Time Exceeded in time. `pathping` sends many probes and shows the loss at each router. [[man-tracert]]" },
        { q: "What is ICMP for, and why should you not block all of it?", a: "ICMP carries messages about delivery: echo for ping, Time Exceeded for traceroute, and Destination Unreachable when a packet cannot be delivered. It reports problems; it does not make IP reliable. One kind of Destination Unreachable tells a sender that its packets are too big for the path. Block it, and large packets vanish while small ones work. [[rfc-792 rfc-1191]]" }
      ],
      q: "How do ping and traceroute work, and how do you read the result?",
      a: "ping sends an ICMP echo request and waits for the reply. traceroute sends packets with a TTL of 1, then 2, and so on. Every router lowers the TTL by one, and the one that reaches zero drops the packet and reports back, so each line is one router on the way. Say a customer sends me an mtr report with 60 percent loss at line 4 and no loss at the last line. I say that the path is fine. If line 4 really lost 60 percent of the packets, every line after it would show loss as well. The last line shows none, so the packets get through. The router at line 4 answers only some of these test messages, because it has more important work. This is called rate limiting. I would explain it kindly, because the report looks alarming. Then I go back to what the customer sees: which app, which time, which users. If the loss started at one line and stayed until the end, it would be different. Then I would ask who owns that line, the customer's provider or AWS, and I would ask for the same test in the other direction. The way back can be different. I have not read such reports at work yet. The rule that I keep is: the last line decides.",
      basis: "know",
      short: "`ping` sends an ICMP echo request and waits for the reply, so I see whether the target answers and how fast. `traceroute` sends packets with a TTL of 1, then 2, and so on. Every router lowers the TTL by one, and the one that reaches zero drops the packet and reports back. So I see each router on the way. I read the last line first: loss only in the middle is normal.",
      points: [
        "ping: does the target answer, and how fast?",
        "traceroute sends packets with a TTL of 1, then 2, then 3.",
        "The router where the TTL reaches zero drops the packet and reports back.",
        "Read the last line first; it decides.",
        "Real loss starts at one line and stays until the end."
      ],
      s: "man-traceroute man-mtr rfc-791 rfc-792 vpc-path-mtu-discovery"
    },
    {
      id: "iperf",
      group: "tools",
      imp: "less",
      title: "iperf3",
      what: "iperf3 measures how much data a path can carry between two machines that you control. One machine runs as the server, and the other one sends test data and shows the speed.",
      why: "AWS postings name iperf more often than candidates do, and \"the network between our instances is slow\" is a claim that needs a measurement before anyone changes anything.",
      more: ["ping shows the delay, and iperf3 shows the bandwidth. A file copy is not a clean test, because the disk can be the slow part."],
      breaks: [
        "It times out: the security group does not allow port 5201, which iperf3 uses.",
        "One connection is slow, but ten together are fast: the path has room. In AWS, about 5 gigabits per second is the normal limit of one connection. Far below that, look for lost packets or a long delay.",
        "The speed falls after some minutes: the instance has used up its credits for extra bandwidth."
      ],
      checks: [
        "On the first machine: `iperf3 -s`",
        "On the second machine: `iperf3 -c 10.0.1.25 -P 10 -t 30`. This is ten connections for 30 seconds. Add `-R` to test the other direction."
      ],
      next: [
        { q: "How do you see whether the instance hit its own network limit?", a: "Read the counters of the network driver with `ethtool -S eth0`. `bw_in_allowance_exceeded`, `bw_out_allowance_exceeded` and `pps_allowance_exceeded` count packets that were queued or dropped because the instance went over its bandwidth or its packets per second. [[ec2-monitoring-network-performance-ena]]" },
        { q: "How can one connection go faster than 5 gigabits per second?", a: "Put both instances in the same cluster placement group, which allows up to 10 gigabits per second for one flow. ENA Express between supported instances in the same Region allows up to 25. A few Regions support it only inside one zone. [[ec2-ec2-instance-network-bandwidth ec2-ena-express]]" },
        { q: "The speed was fine for 20 minutes, then it dropped. Why?", a: "Smaller instances, listed as \"up to\" a bandwidth, have a baseline and can burst above it with network credits, typically for 5 to 60 minutes. When the credits run out, they fall back to the baseline. [[ec2-ec2-instance-network-bandwidth]]" }
      ],
      q: "A customer says: \"The network between our two instances is slow.\" How do you find out if this is true?",
      a: "Slow can mean two things: a long delay, or too little data per second. So I measure both. ping shows the delay and the lost packets. iperf3 shows how much data gets through, without any disk or app in between. I run it with one connection first, and then with ten. If ten together are much faster, the path has room, and something holds back the single connection. In AWS, one connection normally gets at most 5 gigabits per second. If it stays far below that, I look for lost packets and a long delay. Both slow down each connection on its own. If ten are slow too, I compare the result with the limit of the instance type. Many smaller types are fast only for a while. After that they fall back to their base speed. If ping and iperf3 both look good, the path is probably not the cause. Then I look at the app: how many round trips it needs, the name lookups, the disk and the database. I ask the customer before I start, because this test fills the line. I have not used iperf3 at work yet, but I know what it shows and what it does not show.",
      basis: "know",
      short: "Slow can mean a long delay or too little data per second, so I measure both: ping for delay and loss, iperf3 for throughput with no disk or app in between. I run one connection, then ten. If ten are much faster, the path has room; in AWS one connection normally gets at most 5 gigabits per second. If ten are slow too, I compare with the instance type's limit and its burst credits.",
      points: [
        "Measure delay with ping and throughput with iperf3.",
        "Run one connection, then ten in parallel.",
        "One connection normally gets at most 5 gigabits per second in AWS.",
        "Smaller instances burst for a while, then fall back to their base speed.",
        "Ask first: the test fills the line, and port 5201 must be open."
      ],
      s: "man-iperf ec2-ec2-instance-network-bandwidth ec2-monitoring-network-performance-ena rfc-3819 rfc-7323 man-ping"
    },
    {
      id: "openssl",
      group: "tools",
      imp: "less",
      title: "openssl s_client",
      what: "This command opens an encrypted connection and prints the certificate that the server sends. It shows you what the users get, not what you think is installed.",
      why: "Certificates are among the network topics that interview reports name, and \"it works in the browser but not in our program\" is a classic case. openssl shows what the server really sends.",
      deep: [
        "The client opens a TLS connection and names the site it wants in its first message, in a field called server name indication (SNI). [[rfc-6066 man-openssl]]",
        "The server picks the certificate for that name and sends it together with the intermediate certificates. Together they are the chain. [[rfc-8446 rfc-6066]]",
        "The client follows the chain up to a root certificate that it already trusts, and it checks the dates and that the name matches the site. [[rfc-8446 man-opensslerr]]",
        "If a link is missing or the root is unknown, the check fails, for example with \"unable to get local issuer certificate\". [[man-opensslerr]]"
      ],
      breaks: [
        "If you connect to an IP address, or use an old version, add `-servername`. Otherwise you may get the default certificate and not the one for your name.",
        "You test the CDN or the load balancer in front, not the server behind it."
      ],
      checks: [
        "`openssl s_client -connect www.example.com:443 -servername www.example.com`. Near the end, `Verify return code: 0 (ok)` means that the chain is trusted and the dates are valid. It does not check the name.",
        "To read the names and the end date, add `</dev/null | openssl x509 -noout -text` to that command. Look for \"Subject Alternative Name\" and \"Not After\".",
        "\"unable to get local issuer certificate\": the chain is not complete, or the authority is not known.",
        "\"unable to verify the first certificate\" means that the server did not send the certificate in the middle. Fix the chain on the server.",
        "Add `-verify_hostname www.example.com`, and openssl checks the name as well. OpenSSL has this option. LibreSSL, the version on a Mac, does not. [[man-openssl]]"
      ],
      next: [
        { q: "How do you see every certificate that the server sends?", a: "Add `-showcerts`. It prints the list of certificates as the server sent it, so you can count them and see whether the intermediate one is there. [[man-openssl]]" },
        { q: "How do you read only the end date of the certificate?", a: "Send the output into `openssl x509 -noout -enddate`, which prints the notAfter date. `-checkend 2592000` instead ends with an error if the certificate expires within the next 30 days. [[man-opensslx509]]" },
        { q: "How do you test whether the server accepts TLS 1.2?", a: "Add `-tls1_2`, which allows only that version. If this handshake fails and the same command without the option works, the server most likely does not accept TLS 1.2. [[man-openssl]]" }
      ],
      q: "One customer's program rejects your certificate, but all browsers accept it. How do you find the reason?",
      a: "I look at what the server really sends, with openssl. My first idea is the chain. A certificate is signed by a middle authority, and that one is signed by a root that devices trust. The server should send its own certificate and the middle one. If the middle one is missing, some clients can fill the gap by themselves, and a simple program cannot. So I count the certificates in the output and read the check result at the end. If the chain is not complete, I install the full one. If the chain is fine, I check two more things. Does the program send the host name? An old one may not, and then it gets the default certificate. And does it trust this authority at all? The site I work on at Proptimal has Cloudflare in front. So there I would test two certificates, the one on the CDN and the one on the app.",
      basis: "work",
      short: "I look at what the server really sends, with openssl s_client. My first suspect is the chain: the server should send its own certificate and the intermediate one. Browsers can fill a missing intermediate, and a simple program can't. So I count the certificates and read the check result. If the chain is fine, I check whether the program sends the host name, called SNI, and whether it trusts that authority.",
      points: [
        "Check what the server sends, not what you think is installed.",
        "A missing intermediate certificate breaks simple clients first.",
        "`Verify return code: 0 (ok)` checks the chain and dates, not the name.",
        "A client that sends no host name may get the default certificate.",
        "Test the CDN and the server behind it separately."
      ],
      s: "man-openssl man-opensslerr rfc-8446 alb-https-listener-certificates"
    },
    {
      id: "down",
      group: "talk",
      imp: "more",
      title: "\"My website is down\"",
      terms: ["curl", "name-resolution-error", "connection-timed-out", "connection-refused", "http-502", "http-504"],
      what: "This is the classic first question in support. It shows if you work in a fixed order and talk to the customer while you do it.",
      why: "The customer's words tell you almost nothing, so the questions you ask first show how you think.",
      breaks: [
        "You start with a guess and not with questions.",
        "You jump between the network and the app, and nobody can follow you.",
        "You find the cause and forget to tell the customer when you will write again."
      ],
      checks: ["`curl -v https://www.example.com` shows the name, the connection, the certificate and the answer in one go."],
      next: [
        { q: "It is down only for some users. What changes?", a: "Look for what those users share: one country, one office network, a VPN, one browser, or one DNS answer. Ask two of them for the exact error and for the address that their device gets for the name, and compare it with the address of a user who works. Different answers point to DNS or a CDN; the same answer points to the path or the device. [[man-dig rfc-1034]]" },
        { q: "It is not the website. The whole office has no internet. Where do you start?", a: "At the edge of the office. Does a device get an address and reach its gateway? Can it reach an IP address outside, or only fail by name? Does the router or the provider's line show a link? The topic \"A user has no internet, no Wi-Fi or no VPN\" has the same checks for one person. [[man-ipconfig man-ping]]" },
        { q: "You found the cause. What does your message to the customer say?", a: "Four parts, in this order: what is wrong, in one plain sentence; what you did or what they should do now; how they can check that it works again; and when they will hear from you next. Leave out the steps that led nowhere, unless they ask." }
      ],
      q: "A customer writes: \"My website is down.\" What do you do?",
      a: "First I ask three things. Is it down for everyone or for some users? What exactly do they see? And what changed today? Then I follow the path from the outside to the inside. Does the name resolve? Does port 443 connect? What does the server answer? One command, curl with the v option, shows me all three. If it times out, I look at the route, the security group and the network ACL. If it is refused, nothing listens on the port. If I get a 502 or a 504, the network to the load balancer is fine, and I go to the targets. If I get a 500, I read the app's log, and then I check the database. I go in this order because each step proves the one before it. While I work, I tell the customer what I know and when they will hear from me again. The site I work on at Proptimal is behind Cloudflare. So I also ask early which layer sent this error: the CDN in front or the app behind it?",
      basis: "work",
      short: "First I ask three things: down for everyone or some users, what exactly they see, and what changed today. Then I follow the path from outside in, with one `curl -v`: does the name resolve, does port 443 connect, what does the server answer? Timeout: route, security group, network ACL. Refused: nothing listens. 502 or 504: the targets. 500: the app's log. And I say when they'll hear from me.",
      points: [
        "Ask who is affected, what they see, and what changed.",
        "Follow the path from outside in: name, port, certificate, answer.",
        "Timeout, refused and 5xx codes each point to a different layer.",
        "Each step proves the one before it.",
        "Tell the customer what you know and when you will write again."
      ],
      s: "alb-load-balancer-troubleshooting ec2-troubleshootinginstancesconnecting man-curl"
    },
    {
      id: "numbers",
      group: "talk",
      imp: "more",
      title: "\"It always fails after the same time\"",
      terms: ["alb-idle-timeout", "http-504", "api-gateway", "nat-gateway", "tcp-keepalive", "resolv-conf"],
      what: "Many failures come after the same number of seconds, again and again. That number is a limit that somebody has set, and a few of these numbers name the cause.",
      why: "The number of seconds names the first suspect, such as a load balancer's time limit or API Gateway's 29 seconds. So you know where to look before you test anything.",
      table: {
        head: ["Number", "What it points to"],
        rows: [
          ["350 seconds", "A NAT gateway, or by default a Network Load Balancer, drops a quiet connection. By default, the newest EC2 types (Nitro v6) forget it after the same time"],
          ["60 seconds", "The default time that an Application Load Balancer waits for the app: 504"],
          ["29 seconds", "By default, a REST API in API Gateway stops waiting: 504"],
          ["10 seconds", "An Application Load Balancer could not connect to the target: 504"],
          ["5 seconds", "By default, a Linux machine waits this long before it asks the next DNS server"],
          ["3 seconds", "The default time limit of a Lambda function"],
          ["1 second more to connect, or 2, or 3", "The first packet got lost, and Linux sent it again"],
          ["55,000", "Connections at one time from one NAT gateway address to one destination"],
          ["1,024 per second", "DNS packets that one network interface may send to the VPC's DNS server"],
          ["1024 to 65535", "Ports that a network ACL must allow for replies"],
          ["9001, 8500, 1500, 1446", "Biggest packet: inside a VPC, transit gateway, internet, Site-to-Site VPN"],
          ["5", "Addresses that AWS keeps for itself in every subnet"]
        ]
      },
      breaks: ["You hear \"it is slow\" and never ask for the number.", "You raise the limit, and the slow app behind it stays slow."],
      checks: ["`curl -s -o /dev/null -w \"%{time_total}\\n\" https://www.example.com` prints the total time of one request."],
      next: [
        { q: "The customer does not know the number. How do you get it?", a: "Measure it. Run the failing call with curl's timing output a few times and write down the total. Or read the times in the logs: when the request came in and when the error went out. Two numbers that are always the same distance apart point to a limit. [[man-curl]]" },
        { q: "A quiet connection always breaks after 350 seconds. How do you fix it?", a: "Something in the middle forgets a connection that is silent that long. A NAT gateway does: it warns neither side, and when the machine behind it sends on that connection again, it answers with a reset (RST). Either send traffic over the connection now and then, or turn on TCP keepalive with a time below 350 seconds. Linux sends the first keepalive only after 2 hours by default, so that default is too long here. [[vpc-nat-gateway-troubleshooting man-ipsysctl]]" },
        { q: "Some calls take exactly 5 seconds longer at the start. What do you look at?", a: "The DNS settings. Linux waits 5 seconds for one name server before it asks the next in `/etc/resolv.conf`, so the first server on the list is probably down or blocked. Test it with `dig name @first-server`, then fix or remove it. If every server answers, there's a second cause: Linux asks for the IPv4 and the IPv6 address at once, and a firewall or NAT device loses one answer. The option `single-request-reopen` works around it. [[man-resolvconf man-dig]]" }
      ],
      deep: [
        "More limits that show up as a fixed number: nginx waits 60 seconds between two reads from the server behind it, and takes a body of up to 1 MB. Cloudflare waits 125 seconds for the origin, then shows a 524, and takes uploads of up to 100 MB on Free and Pro. [[man-cf524 man-cf413 nginx-ngx-http-proxy-module]]",
        "Timeouts should get shorter as you go inward. If the inner step gives up first, the outer one can still send a useful error."
      ],
      q: "A customer says: \"The request always fails after the same time.\" Why does the exact number of seconds help you?",
      a: "Because a failure at the same second again and again is almost never a coincidence. It is a time limit that somebody has set. So I ask for the exact number, and I measure it myself with curl. Then I compare. About 60 seconds and a 504: the Application Load Balancer waited for the app. About 10 seconds and a 504: it could not even connect to the app. 29 seconds: that is API Gateway. 350 quiet seconds: a NAT gateway or a Network Load Balancer dropped a connection without traffic. 5 extra seconds at the start of a call: the first DNS server does not answer, and the machine asks the next one. The number only gives me the first suspect. I still prove it. I look for the same time in the log of that service. Then I decide which side is wrong. Often the limit is fine, and the app is too slow. To raise the limit would only hide the problem. I learned these numbers from the documentation. The habit behind them works everywhere: ask for the exact time before you guess.",
      basis: "know",
      short: "A failure at the same second again and again is a time limit that someone set. So I measure the exact number with curl. About 60 seconds and a 504: the Application Load Balancer waited for the app. About 10 and a 504: it could not connect. 29: API Gateway. 350 quiet seconds: a NAT gateway dropped the idle connection. 5 extra: the first DNS server did not answer. Then I prove it.",
      points: [
        "The same number every time means a limit that someone set.",
        "60 seconds and a 504: the load balancer stopped waiting for the app.",
        "350 quiet seconds: a NAT gateway or Network Load Balancer dropped the connection.",
        "5 extra seconds: the first DNS server does not answer.",
        "A higher limit can hide a slow app; decide which side is wrong."
      ],
      s: "alb-load-balancer-troubleshooting alb-edit-load-balancer-attributes apigw-api-gateway-execution-service-limits-table vpc-nat-gateway-troubleshooting nlb-update-idle-timeout ec2-security-group-connection-tracking man-resolvconf apigw-supported-gateway-response-types man-ipsysctl lam-configuration-timeout vpc-nat-gateway-basics vpc-amazondns-concepts vpc-amazon-vpc-limits ec2-network-mtu tgw-transit-gateway-quotas vpn-vpn-limits vpc-subnet-sizing"
    },
    {
      id: "limit",
      group: "talk",
      imp: "more",
      title: "You reach the end of what you know",
      terms: ["certificate", "certificate-authority", "digital-signature", "connection-timed-out"],
      what: "Interviewers at AWS often start with an easy question and go deeper until you no longer know, as a support candidate with an offer reported in 2024. [[man-cse2024]] This is normal, and an honest \"I do not know\" is much better than a wrong answer that sounds sure. Amazon's own tips ask you to keep it honest, and say that they are not looking for perfection. [[man-loop]]",
      why: "In reports about AWS support interviews, interviewers keep going deeper until the candidate no longer knows. Reaching that point is normal, so prepare what you say there. [[man-cse2024]]",
      deep: [
        "Say plainly that you do not know this part, without a long excuse.",
        "Step back to the closest thing that you do know, and say it.",
        "Say how you would find out: the documentation, or a small test of your own.",
        "If you can reason it out, say it as a guess and give your reason.",
        "**They go deeper on purpose.** 3 of 15 support interview accounts, at Google, Nutanix and NetApp, describe questions that go on until the candidate can't answer. [[c_gtse c_nx25 c_netapp]] An AWS interviewer's public advice says it from the other side: they push every candidate until they hear \"I don't know\". Someone who passed at AWS noticed that the deeper they answered, the deeper the next question went. [[c_tamloop]] When they then jump to another topic, that's normal: they found your limit there, and look for the next one. One person who was hired then had a second round that went deeper into what the first one had left open. [[c_nx25]]",
        "**An example with DNS.** \"That's where my knowledge ends. I know that a resolver works its way down from the root servers to the ones in charge of the name, and that each answer may be kept for a set time, the TTL. What I don't know from memory is [the exact thing]. My guess is [one sentence]. To find out, I'd run `dig +trace` and compare it with the documentation.\"",
        "**What it costs to bluff.** In public advice, one AWS interviewer counts a wrong answer four times worse than \"I don't know\", and a secret search during the call as worse still. Someone who passed a virtual loop believes that being honest at this point helped them get the job. [[c_dep21]]",
        "**Sometimes they don't go deeper, they take a check away.** You name one, and they say that it isn't possible here. [[c_ms2]] For each check that you like, have a second way to find out the same thing.",
        "**If they ask you to rate yourself,** expect the first questions where you rated yourself highest. [[c_tam22]] Give a high number only to what you can go deep in."
      ],
      breaks: [
        "You make something up. The next question shows it.",
        "You excuse yourself for a minute, or you say after every answer that you would look it up.",
        "You stop at \"I do not know\", although you know something close to it.",
        "You use a big word that you can't explain. Every word you say can be the next question.",
        "You give one short sentence and stop, so they can't see how much more you know."
      ],
      checks: [
        "Let a friend ask \"and how does that work?\" until you have to stop. Did you say it in one sentence?",
        "Did you say clearly which part was a guess?",
        "Take one topic, and write five questions about it, each deeper than the last. For a web error: What does 502 mean? Who sends it? How does a load balancer decide that a server is healthy? What happens to a request that's running while the server is taken out? How would you prove that from the logs? Answer out loud until you stop. Then learn one step past that.",
        "Have one topic where you can go very deep. For one person who was hired it was Linux. [[c_nx25]]"
      ],
      next: [
        { q: "Later in the interview you notice that an earlier answer was wrong. What do you do?", a: "Correct it yourself, briefly: \"Earlier I said that DNS uses only UDP. That is not right: an answer too long for UDP comes back cut short, and the client asks again over TCP. Zone copies use TCP too.\" It shows the same honesty they look for with customers, and it costs you less than leaving the mistake. [[rfc-1035]]" },
        { q: "They ask about something you have never used. How do you answer?", a: "Say that you have not used it, then connect it to what you know: \"I have not used that load balancer, but any load balancer needs a health check, so I would start there.\" Then say how you would learn it: the documentation, or a small test of your own." },
        { q: "And how does that work underneath?", a: "One more layer, if you have it. If not: \"I know what it does. How it does it, I'd have to look up.\"" },
        { q: "Are you sure?", a: "Say why you think so, and how you'd check it. Don't change your answer only because they asked." },
        { q: "What if that's not it?", a: "The next idea, and what the first one's failure tells you." }
      ],
      q: "The interviewer goes deeper and deeper: \"And how exactly does that work?\" At some point you do not know. What do you say?",
      a: "I say it in one short sentence: this part I do not know. No long excuse. Then I say what I do know, as close to the question as I can. For example: I know that the browser checks who signed the certificate. How the signature is calculated, I do not know. Then I say how I would find out. I would read the AWS documentation for it, or build a small test. If I can work it out, I say clearly that it is a guess: I have not seen this, but I would expect a timeout, because nobody answers. So you always know what I know and what I only think. What I do not do is make up an answer that sounds sure. A customer would act on it and lose hours. With a customer it is the same. I say: I do not know this yet. I will find out, and you hear from me by three o'clock.",
      basis: "know",
      short: "I say it in one short sentence: this part I don't know. Then I say what I do know, as close to the question as I can, and how I'd find out: the AWS documentation or a small test. If I can reason it out, I say clearly that it's a guess. What I won't do is make up an answer that sounds sure, because a customer would act on it and lose hours.",
      points: [
        "Say \"I don't know this part\" in one sentence.",
        "Then say what you do know, close to the question.",
        "Say how you would find out.",
        "Mark a guess clearly as a guess.",
        "Never make up an answer that sounds sure."
      ],
      s: "man-loop"
    },
    {
      id: "openq",
      group: "talk",
      imp: "more",
      title: "\"Tell me everything you know about load balancers\"",
      terms: ["load-balancer", "alb-listener", "target-group", "health-check", "alb", "network-load-balancer"],
      what: "Some interviewers ask a very wide question and listen to where you go. A fixed order keeps your answer short and complete: what it is, how it works, how it breaks, how you check it.",
      why: "Amazon's own tips say that you may ask for more information when a question does not give you enough, so ask which part they want. [[man-loop]]",
      deep: [
        "Ask one question first: a short overview, or one part in depth?",
        "What it is: one sentence, such as \"a load balancer spreads requests over several servers\".",
        "How it works: the main parts, such as the listener, the target group and the health check.",
        "How it breaks: two or three typical failures, each with its symptom.",
        "How you check it: the first places you look. Then offer a part to go deeper.",
        "A short question, such as \"What is a security group?\", has its own four parts: what it is, how it works, why it matters, and one example from your work.",
        "If the interviewer has no more detail to give, say how you would go about the task. [[man-loop]]"
      ],
      breaks: [
        "You tell everything you know, without an order, for five minutes.",
        "You stay with the definition and never say how it breaks.",
        "You wait for the next question, although you could offer one part to go deeper."
      ],
      checks: ["Take one word, such as DNS, TLS or VPC, and talk for one minute in these four steps. Stop the time."],
      next: [
        { q: "\"Tell me everything you know about DNS.\"", a: "The same four steps. What: it turns names into addresses. How: the device asks a resolver, which asks a root server, the servers for the ending such as .com, and then the domain's own name servers, and keeps the answer for its TTL. How it breaks: NXDOMAIN, SERVFAIL, an old saved copy, or a wrong record. How I check: dig, against my resolver and against the domain's own server. [[rfc-1034 rfc-2308 man-dig]]" },
        { q: "\"Tell me everything you know about TCP.\"", a: "What: a reliable stream of bytes between two programs. How: a handshake of SYN, SYN-ACK and ACK; every byte is numbered and confirmed, and lost data is sent again. How it breaks: a timeout when nothing answers, refused when nothing listens, resets, and slowness from loss. How I check: nc for the port, ss for the states, tcpdump for the packets. [[rfc-9293 man-nc man-ss man-tcpdump]]" }
      ],
      q: "The interviewer says: \"Tell me everything you know about load balancers.\" How do you answer such an open question?",
      a: "First I ask what they are looking for: a short overview, or one part in depth? If it stays open, I answer in four steps: what it is, how it works, how it breaks, how I check it. A load balancer spreads the requests of all users over several servers. If one server fails, the site stays up. It listens on a port, for example 443, and it has a group of targets. A health check tests each one, and normally only healthy targets get requests. An Application Load Balancer reads the web request, so it can choose by host name or path. A Network Load Balancer looks only at addresses and ports, and it can have fixed addresses. It breaks in a few typical ways. The health check asks for the wrong path, so good servers look sick. A firewall blocks the way from the load balancer to the servers. Or the app is too slow, and the user gets a 504. To check it, I look at the health of the targets first, then at the code: 502, 503 or 504, then at the log of the app. Then I stop and ask where I should go deeper. The same four steps work for DNS, for TLS and for a VPC.",
      basis: "know",
      short: "First I ask what they want: an overview, or one part in depth. If it stays open, I use four steps: what it is, how it works, how it breaks, how I check it. A load balancer spreads requests over several servers, health checks each target, and normally sends only to healthy ones. It breaks with a wrong health check path, a closed security group, or a slow app. Then I offer to go deeper.",
      points: [
        "Ask what they want before you start.",
        "Four steps: what it is, how it works, how it breaks, how to check.",
        "Name real failures, not only the definition.",
        "Stop and offer a part to go deeper."
      ],
      s: "alb-introduction alb-target-group-health-checks alb-load-balancer-troubleshooting nlb-introduction"
    },
    {
      id: "stories",
      group: "talk",
      imp: "more",
      title: "They test your own examples",
      terms: ["security-group", "network-acl", "cidr", "port", "firewall"],
      what: "Follow-up questions often go into your own stories. A candidate who was hired in 2025 was asked for the exact command and for the name of a setting from their own example. [[man-cse2025]]",
      why: "If you can't name the command or the setting you used, the work may not sound like yours.",
      table: {
        head: ["Write down for each story", "Why"],
        rows: [
          ["The exact name of the setting, the rule or the command", "It shows that you did the work yourself"],
          ["The error message, word for word", "Good stories begin with a real error"],
          ["One number: users, minutes or percent", "It shows how big the problem was"],
          ["What you did yourself: \"I\", not \"we\"", "They hire you, not your team"],
          ["What you would do differently today", "It is a common follow-up question"]
        ]
      },
      breaks: [
        "You tell the story of the team, and nobody can see your part.",
        "You forgot the name of the tool, and the story sounds like somebody else's.",
        "You tell the same story in every interview. A candidate who was hired in 2025 was told to prepare 12 to 16 different ones."
      ],
      checks: ["Take every line of your resume. Can you explain it for two minutes, with one exact detail?"],
      next: [
        { q: "\"What would you do differently today?\"", a: "Name one concrete thing, not \"communicate better\". Say why it would have helped, for example that a test before the change would have caught the problem an hour earlier. Then say what you have done since then to make it a habit." },
        { q: "\"How many users were affected?\" You do not remember the exact number.", a: "Give the range you are sure of and say how you knew it, for example from the ticket count or the log. Say plainly that it is a range. A made-up exact number is worse, because the next question may test it." },
        { q: "\"What did you do, and what did your team do?\"", a: "Split it clearly, in a form such as: \"The team owned the firewall. I found the rule, wrote the change and tested it.\" Use \"I\" for your own steps and name the others' part in one sentence. The interviewer is judging your part, so make it easy to see." }
      ],
      q: "You said in your example that you changed a network rule. Which rule was it exactly, and how did you know that it was the right one?",
      a: "I answer in the same order every time, so that I do not lose the details. First the symptom: who saw what, and the exact error message. Then the rule: its name, the direction, the port and the address range, before the change and after it. Then the proof. I say which test failed before and worked afterwards, and that I ran the same test both times. Then what I checked in addition: that everything that has to stay blocked is still blocked. If I no longer know one detail, I say so. For example: I do not remember the exact range, but it was the network of the VPN users. I do not guess, because the next question would show it. At the end I say what I learned. Before an interview I write these details down for each of my stories, because after a year nobody remembers a port number. My own examples come from VPN, sign-in and network problems of more than 1,000 platform users at Volvo Cars, and from a site behind Cloudflare that I work on at Proptimal.",
      basis: "frame",
      short: "I answer in a fixed order. The symptom: who saw what, and the exact error. The rule: its name, direction, port and address range, before and after. The proof: which test failed before and worked after, run the same way both times, and that everything that must stay blocked still is. If I have forgotten a detail, I say so, and I don't guess.",
      points: [
        "The symptom first, with the exact error message.",
        "Name the rule: direction, port, range, before and after.",
        "Prove it: the same test failed before and worked after.",
        "Check that what must stay blocked still is.",
        "Say plainly what you no longer remember."
      ],
      s: "man-cse2025 man-azureinterviewer man-lpguide"
    }
  ]);
})();

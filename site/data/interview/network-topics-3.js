// Networking interview guide, part 3c: Lambda, containers and deployments, how to see the traffic, the tools, and talking to the customer.
(function () {
  var G = window.INTERVIEW.network;
  G.topics = G.topics.concat([
    {
      id: "lambda",
      group: "run",
      imp: "more",
      title: "Lambda in a VPC",
      terms: ["lambda", "eni", "private-subnet", "public-subnet", "nat-gateway", "vpc-endpoint"],
      what: "AWS Lambda runs your code on demand, without a server that you manage. If you connect a function to your VPC, all its traffic goes through the VPC, and it has no internet unless the subnet gives it a way out.",
      breaks: [
        "The subnet has no route to a NAT gateway, and there is no VPC endpoint. Calls time out.",
        "Somebody put it in a public subnet. That does not give it internet.",
        "One of its two subnets has a way out and the other does not. It fails sometimes.",
        "The network ACL does not allow 1024 to 65535. It fails sometimes.",
        "It was not used for 14 days. It becomes inactive, and the next call fails."
      ],
      checks: [
        "CloudWatch Logs: `Task timed out after 3.01 seconds`.",
        "`aws lambda get-function-configuration --function-name my-function --query VpcConfig`. Then check the route table of every subnet in the list."
      ],
      q: "A Lambda function lost its internet access after somebody connected it to a VPC. Why?",
      a: "Without a VPC, a function runs in a network that Lambda manages, and that one has internet. When I connect the function to my VPC, all traffic goes through my subnets. And my subnets give it internet only if I build that. A public subnet does not help, because the function gets no public address. The right way is a private subnet with a route to a NAT gateway. If the function only calls AWS services, such as S3 or SQS, VPC endpoints are enough. I would also ask why it is in the VPC. If it does not need a private database or something else inside, I would take it out again. That is the simplest fix. And I check all subnets of the function, not only the first one. If one of them has no way out, the function fails only some of the time. I have not run Lambda in production. I would use the log to see on which line it hangs.",
      basis: "bridge",
      s: "lam-configuration-vpc-internet lam-configuration-vpc lam-troubleshooting-networking lam-configuration-timeout"
    },
    {
      id: "docker",
      group: "run",
      imp: "more",
      title: "Docker networks and published ports",
      terms: ["docker-bridge", "published-port", "loopback-address", "security-group", "connection-refused", "connection-timed-out"],
      what: "Docker normally puts a container into a private network inside the machine, the **bridge** network. Nobody outside can reach it there, until you **publish** a port: `-p 8080:80` connects port 8080 of the machine with port 80 of the container.",
      table: {
        head: ["Network mode", "Address of the container", "How users reach it"],
        rows: [
          ["`bridge` (normal)", "Its own, only inside the machine", "The published port of the machine"],
          ["`host`", "The address of the machine", "The real port of the app"],
          ["`awsvpc` (only in ECS)", "Its own, in the VPC", "That address and the real port"]
        ]
      },
      more: ["With `-p 8080:80`, the first number is outside, the second one is inside."],
      breaks: [
        "No port is published. The app works inside the container, and nobody can reach it from outside.",
        "It is published only for the machine itself: `-p 127.0.0.1:8080:80`.",
        "The app listens on 127.0.0.1 inside the container. That address means the container itself, so the published port leads to nothing. The app must listen on 0.0.0.0.",
        "The security group allows port 80, but the open port of the machine is 8080.",
        "Two containers want the same port of the machine. Only one can have it.",
        "In the normal bridge network, containers find each other only by IP address. In a network that you create yourself, they also find each other by name."
      ],
      checks: [
        "`docker ps` shows the published ports, for example `0.0.0.0:8080->80/tcp`.",
        "On the machine: `curl -v http://localhost:8080`. Then the same from outside."
      ],
      next: [
        { q: "The app container must talk to a database container on the same machine. How?", a: "Put both into a network that you create, with `docker network create` and `--network` on each container. In such a network they find each other by container name, and all their ports are open to each other, so the database needs no published port at all. The default bridge network has no such names. [[man-dockerbridge]]" },
        { q: "What changes with `--network host`?", a: "The container shares the machine's network. It gets no address of its own, so the app's port is the machine's port, and `-p` is ignored with a warning. It saves a step, but two containers can no longer use the same port. [[man-dockerhost]]" },
        { q: "Is a published port safe by default?", a: "No. Without an address in front, Docker publishes the port on every address of the machine. If only the machine itself should reach it, write `-p 127.0.0.1:8080:80`. For the rest, keep a firewall outside the machine, such as a security group: Docker sends traffic for a published port around a firewall on the machine itself, such as ufw. [[man-dockerports man-dockerfw]]" }
      ],
      q: "A web app runs in a container on an EC2 instance. On the instance, curl gets the page. From outside, nobody can open it. What do you check?",
      a: "On the instance it works, so the app is fine. I look at what lies between the instance and the user. First I ask which address curl used. If it was the address of the container, this proves little, because that address exists only inside the machine. Then I run docker ps and read the ports. 0.0.0.0:8080 means that the port is open on every address of the machine. 127.0.0.1:8080 means that only the machine itself can use it. If I see no arrow at all, the port was never published. Then I look at AWS. The security group must allow the port of the machine, for example 8080, and not the port inside the container. And the instance needs a way in: a public address, or a load balancer in front. The error helps me to choose. A timeout points to the security group or the route. Refused means that the machine answered, but nothing is open on this port. I have run a web service in containers on an EC2 instance. There are always two ports to keep apart: the one of the machine and the one of the container.",
      basis: "work",
      s: "man-dockernet man-dockerbridge man-dockerhost man-dockerports man-dockertrouble amazonecs-developerguide-networking-networkmode-bridge amazonecs-developerguide-networking-networkmode-host amazonecs-developerguide-task-networking-awsvpc vpc-security-group-rules"
    },
    {
      id: "ctr",
      group: "run",
      imp: "more",
      title: "Containers in a VPC (ECS and EKS)",
      terms: ["ecs", "awsvpc-mode", "pod", "target-group", "health-check-grace-period", "stopped-reason"],
      what: "In ECS, the AWS container service, a **task** is a group of containers that run together, and with the network mode `awsvpc` each task has its own private address and security group. In EKS, the AWS service for Kubernetes, each **pod** also gets its own address from the VPC.",
      breaks: [
        "The app starts slowly, and the health check stops it before it is ready. The **grace period** for new tasks is 0 seconds by default.",
        "The security group of the task does not allow the load balancer on the port of the container.",
        "The target group has the type `instance`. For tasks with their own address it must be `ip`.",
        "ECS on EC2 machines: such a task never gets a public address. In a public subnet it has no internet. It needs a private subnet with a NAT gateway.",
        "No free addresses are left on the machine or in the subnet. New pods or new machines do not start."
      ],
      checks: [
        "ECS: `aws ecs describe-services --cluster my-cluster --services my-service --query \"services[0].events[:5].message\"`",
        "Why a task stopped: `aws ecs describe-tasks --cluster my-cluster --tasks <task-id> --query \"tasks[0].stoppedReason\"`",
        "EKS: `kubectl get pods -o wide` shows the address of each pod, and `kubectl describe pod <name>` shows its events."
      ],
      next: [
        { q: "How does the network of a Fargate task differ from a container on your own EC2 machine?", a: "Every task on Fargate gets its own network interface with a private address in the VPC, and its own security group. In a public subnet you may give that interface a public address. So you open the task's security group, not a machine's, and the target group must use the type `ip`. [[amazonecs-developerguide-fargate-task-networking amazonecs-developerguide-task-networking-awsvpc]]" },
        { q: "A task in a private subnet with no NAT gateway cannot pull its image. Which endpoints does it need?", a: "Two interface endpoints for ECR, `ecr.api` and `ecr.dkr`, and a gateway endpoint for S3, because ECR keeps the image layers in S3. If the task sends its logs with the awslogs driver, it also needs an endpoint for CloudWatch Logs. A missing one shows as `CannotPullContainer` or `ResourceInitializationError`. [[amazonecr-userguide-vpc-endpoints amazonecs-developerguide-task-cannot-pull-image amazonecs-developerguide-resource-initialization-error]]" },
        { q: "In EKS, new pods do not start, although the nodes have free CPU and memory. Why?", a: "Each pod needs its own IP address from the VPC, and each node can hold only so many addresses on its network interfaces. A node can run out of addresses before it runs out of CPU. Giving nodes address prefixes instead of single addresses lets each node hold many more pods; a subnet with too few free addresses stops it too. [[eks-userguide-cni-increase-ip-addresses]]" }
      ],
      q: "An ECS service starts its tasks, stops them after a minute and starts new ones, again and again. What do you check?",
      a: "First I read the reason that ECS shows for the stopped task. The console keeps it only for one hour. If the health checks of the load balancer failed, there are two stories. The load balancer cannot reach the task, or the app gives a wrong or late answer. For the first story I ask if the task has its own address, as on Fargate. If yes, its security group must allow the load balancer, and the target group must use the type \"ip\". If not, I look at the security group of the machine. The load balancer must also cover the zones of the tasks. For the second story I compare the path, the port and the expected code of the health check with the app, and then the time. By default there is no grace period, so an app that needs a minute to start is stopped before it is ready. A longer grace period solves that. If it stops before any health check, I read its log. I have run a web service in containers on an EC2 instance. At Volvo Cars I worked with Azure Kubernetes. The question is the same: can the thing in front reach the container on its real port?",
      basis: "work",
      s: "amazonecs-developerguide-troubleshoot-service-load-balancers amazonecs-developerguide-stopped-task-errors amazonecs-developerguide-task-networking-awsvpc amazonecs-developerguide-fargate-task-networking eks-userguide-cni-increase-ip-addresses eks-userguide-troubleshooting man-kubectl"
    },
    {
      id: "k8s",
      group: "run",
      imp: "more",
      title: "How traffic gets into a Kubernetes cluster",
      terms: ["pod", "k8s-service", "k8s-ingress", "readiness-probe", "label-selector", "k8s-network-policy"],
      what: "A pod gets a new address each time it is replaced, so nobody should call it directly. Clients call a **Service**, which is one fixed name and address in front of a group of pods.",
      table: {
        head: ["Piece", "What it does"],
        rows: [
          ["Service, type `ClusterIP`", "The normal type. Only callers inside the cluster can use it"],
          ["Service, type `NodePort`", "Opens one port on every machine of the cluster, normally between 30000 and 32767"],
          ["Service, type `LoadBalancer`", "Orders a load balancer from the cloud"],
          ["**Ingress**", "Rules that send web traffic to a Service by host name and path"],
          ["**Network policy**", "Firewall rules for pods. Without one, everything is allowed"]
        ]
      },
      more: [
        "A web request from outside usually goes through four parts: load balancer, Ingress controller, Service, pod.",
        "**In EKS**, you install a program called the AWS Load Balancer Controller. For an Ingress it creates an Application Load Balancer, and this load balancer carries out the rules itself. With the target type `ip` it sends straight to the pods. With `instance`, the default, it sends to a `NodePort` of the Service. For a Service of the type `LoadBalancer`, the controller creates a Network Load Balancer.",
        "Without the controller, such a Service gets an old Classic Load Balancer by default, and an Ingress gets nothing. With EKS Auto Mode, AWS does this part for you.",
        "Names work inside the cluster too. The name `orders` finds a Service in the same **namespace**, a named part of the cluster. From another namespace you write `orders.shop`, if `shop` is the namespace of the Service."
      ],
      breaks: [
        "The Service finds no pod: its labels do not match the labels of the pods, or no pod is ready.",
        "The `targetPort` of the Service is not the port on which the app listens. Typical result: \"connection refused\".",
        "An Ingress alone does nothing. It needs a **controller**, a program that carries out its rules.",
        "A network policy allows only some callers. The others usually get a timeout.",
        "The caller is in another namespace and uses the short name. The name does not resolve."
      ],
      checks: [
        "`kubectl get pods -l app=orders -o wide`: are the pods ready, and which addresses do they have?",
        "`kubectl get endpointslices -l kubernetes.io/service-name=orders`: are these addresses in the list? An empty list usually means that the labels do not match.",
        "`kubectl describe ingress orders`: rules, Services behind them, and events.",
        "`kubectl get networkpolicy -A`: does a policy select these pods, and does it name this caller? A normal policy has only allow rules."
      ],
      next: [
        { q: "How do you test the Service from inside the cluster?", a: "Start a short-lived pod with a shell, for example busybox, as the Kubernetes guide to debugging Services does. From there, `nslookup orders` tests the name; if it fails, try `orders.shop` with the namespace. Then call the Service on its port, for example with `wget`. That tells you whether the fault is inside the cluster or in front of it. [[man-kdebugsvc man-kdns]]" },
        { q: "What is the difference between a liveness probe and a readiness probe?", a: "A readiness probe decides when a container may get traffic: while it fails, the Service sends nothing to that pod. A liveness probe decides when to restart a container, for example when the app hangs. A liveness probe that is too strict restarts a slow app again and again; a startup probe gives it time first. [[man-kpodlife]]" },
        { q: "You add a network policy, and now other callers time out. Why?", a: "Once a policy for incoming traffic selects a pod, only the connections that some policy allows can reach it, and everything else is dropped. So the first policy turns \"all allowed\" into \"only these\". And a policy works only if the cluster's network plugin carries it out; without one, it has no effect at all. [[man-knetpol]]" }
      ],
      q: "An app runs in Kubernetes. The pods are healthy, but users cannot open it. How do you find the break?",
      a: "I know the way of a request: the name, the load balancer with its Ingress rules, the Service, the pod. I start inside the cluster, because this cuts the problem in half. I call one pod on its own address and port. If that works, I call the Service by its name. If that fails, I check if the pods are marked as ready, because a Service sends traffic only to ready pods. Then I look at the list of pods behind the Service. An empty list usually means that the labels do not match. If the list is fine, \"connection refused\" often means a wrong port in the Service. A timeout can be a network policy. If the Service works from inside, the fault is in front of it. Is there a controller for the Ingress? Do the host name and the path match? In EKS I also look at the target group of the load balancer and at the security groups. At Volvo Cars I worked with Azure Kubernetes. So I ask early: which rule allows this caller? I have not run EKS at work. These parts are the same there, but network policies work only after you switch them on.",
      basis: "bridge",
      s: "man-ksvc man-kingress man-kdns man-knetpol man-kdebugsvc man-kpodlife eks-userguide-aws-load-balancer-controller eks-userguide-network-load-balancing eks-userguide-alb-ingress eks-userguide-cni-network-policy eks-userguide-cni-network-policy-configure"
    },
    {
      id: "depnet",
      group: "run",
      imp: "more",
      title: "The network that a deployment needs",
      terms: ["route-table", "nat-gateway", "vpc-endpoint", "security-group", "codedeploy-agent", "cannot-pull"],
      what: "Most deployment tools work from the inside out: a new machine or container must reach an AWS service before anything can be installed. If the subnet has no way out, the deployment hangs or fails, and the message often does not mention the network.",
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
      s: "codedeploy-userguide-troubleshooting-deployments codedeploy-userguide-vpc-endpoints codedeploy-userguide-codedeploy-agent general-gr-codedeploy amazonecs-developerguide-task-cannot-pull-image amazonecs-developerguide-resource-initialization-error amazonecr-userguide-vpc-endpoints eks-userguide-troubleshooting elasticbeanstalk-dg-troubleshooting cfn-troubleshooting lam-troubleshooting-networking"
    },
    {
      id: "flow",
      group: "see",
      imp: "more",
      title: "VPC Flow Logs, and how to read a line",
      terms: ["vpc-flow-logs", "network-acl", "security-group", "stateful-firewall", "ephemeral-port", "eni"],
      what: "Flow logs record which connections were accepted or rejected at a network interface, a subnet or a whole VPC. They show addresses, ports and the decision, but never the content.",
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
        "In CloudWatch Logs Insights:"
      ],
      q: "The flow log shows ACCEPT for the request and REJECT for the reply. What does it tell you?",
      a: "It tells me that the request passed all rules on the way in. The security group and the network ACL both said yes. Then the answer was blocked on the way out. It cannot be the security group. A security group remembers the connection and lets the reply go. So it is the network ACL. It remembers nothing and needs its own rule for the reply. I open the outbound rules of the network ACL for that subnet. The reply goes to the client's temporary port. So I look for a rule that allows ports 1024 to 65535 to the client's address. Usually it is missing, or it covers only a part of the range. One exception: packets that arrive late, after the connection has closed, also show as REJECT. So I look for a pattern and not at one line. After the fix, I test again and wait, because flow logs come with some delay. I have not used flow logs in production. I learned to read the lines from the AWS examples, and this pair is the most useful one to know.",
      basis: "bridge",
      s: "vpc-flow-logs-basics vpc-security-group-rules vpc-flow-log-records vpc-flow-logs-records-examples vpc-flow-logs-limitations amazoncloudwatch-logs-cwl-analyzelogdata-discoverable-fields"
    },
    {
      id: "ra",
      group: "see",
      imp: "less",
      title: "Reachability Analyzer",
      what: "Reachability Analyzer checks if one resource can reach another one, and it names the part that blocks the way. It reads your settings and sends no real packets.",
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
      q: "The Reachability Analyzer says \"reachable\", but the client gets \"connection refused\". How can both be true?",
      a: "They answer different questions. The analyzer reads the settings: routes, security groups, network ACLs. It says that the way is open. It does not send a packet, and it does not look inside the machine. \"Refused\" comes from the machine. The packet arrived, and nothing listens on that port. So the two fit together well: the network is fine, and the app is the problem. On the server I check which programs listen, and on which address. If the app listens only on 127.0.0.1, it accepts nobody from outside. Or it has crashed, or it uses another port. This tool is a good way to end the discussion \"is it the network?\". It gives a clear yes or no for the AWS part. I have not used it in production. I would use it early in a case, because it names the exact rule and saves guessing.",
      basis: "bridge",
      s: "ra-what-is-reachability-analyzer ra-how-reachability-analyzer-works ra-getting-started-cli ra-explanation-codes rfc-9293"
    },
    {
      id: "naa",
      group: "see",
      imp: "skip",
      title: "Network Access Analyzer",
      what: "Network Access Analyzer finds network paths in your account that should not exist, such as a database that the internet can reach. You describe what is not allowed in a **Network Access Scope**, and it shows paths that match, though not always every one.",
      breaks: [
        "People use it for one broken connection. For that, the Reachability Analyzer is the right tool.",
        "Like the other one, it reads settings and sends no packets."
      ],
      checks: ["`aws ec2 start-network-insights-access-scope-analysis --network-insights-access-scope-id nis-0abc`"],
      q: "What is the difference between the Reachability Analyzer and the Network Access Analyzer?",
      a: "They look in opposite directions. With the Reachability Analyzer I ask: can A reach B, and if not, why? That is for troubleshooting one connection that should work. With the Network Access Analyzer I ask: which connections are possible that should not be? For example, is there any way from the internet to the database subnets? That is for a security review. It can show many paths at once. Both read the settings and send no traffic. So both can be used on a production network without risk. In a support case, I would use the first one nearly every time. I would suggest the second one after an incident, when the customer wants to look for other open paths. I have not used either in production. I know them from the documentation.",
      basis: "bridge",
      s: "vpc-network-access-analyzer-what-is-network-access-analyzer vpc-network-access-analyzer-how-network-access-analyzer-works ra-how-reachability-analyzer-works"
    },
    {
      id: "mon",
      group: "see",
      imp: "less",
      title: "The network monitors in CloudWatch",
      what: "CloudWatch has several monitors that measure loss and delay for you, all the time. They answer the question that customers ask most: \"Is it our app, or is it the AWS network?\"",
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
      q: "A customer says: \"Our app was slow at 10 o'clock. Was it the AWS network?\" How do you answer?",
      a: "I look for facts from that time. First I ask for the exact time with the time zone, the two ends of the slow connection and what \"slow\" means in numbers. Then I look at the AWS Health Dashboard: did AWS report an event for this Region or this account? If the customer runs Network Flow Monitor, I look at that time in its graph. It shows lost packets, delay, and an indicator that says if the AWS network had a problem on one of these paths. If the indicator is healthy, I look at the instances and the app. If they had no monitor at that time, I use what exists. Infrastructure Performance in CloudWatch shows the past delay between zones and between Regions. The metrics of the load balancer, the flow logs and the app's log add more facts. I tell them honestly what these can prove and what they cannot. And I suggest a monitor, so that we have facts the next time. At Volvo Cars I supported more than 1,000 platform users with VPN, sign-in and network problems. For a report such as \"it was slow\", I ask for a time, a place and a number first.",
      basis: "work",
      s: "amazoncloudwatch-monitoring-cloudwatch-network-monitoring-sections amazoncloudwatch-monitoring-cloudwatch-networkflowmonitor-what-is-networkflowmonitor amazoncloudwatch-monitoring-cloudwatch-infrastructureperformance-how-it-works health-ug-what-is-aws-health"
    },
    {
      id: "review",
      group: "see",
      imp: "more",
      title: "Look for risks before something breaks",
      terms: ["well-architected", "single-point-of-failure", "availability-zone", "trusted-advisor", "service-quota", "game-day"],
      what: "The job posting asks for this too: you check a customer's setup before there is a problem. AWS has a list of best practices for it, the **Well-Architected Framework**, and one part of it is about networks.",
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
      basis: "bridge",
      s: "man-usposting wellarchitected-framework-rel02-bp01 wellarchitected-framework-rel02-bp02 wellarchitected-framework-fnd07-bp01 wellarchitected-framework-rel12-bp05 awssupport-user-trusted-advisor awssupport-user-fault-tolerance-checks vpc-nat-gateways-regional general-gr-aws-service-limits"
    },
    {
      id: "news",
      group: "see",
      imp: "less",
      title: "Older notes that are out of date",
      what: "AWS changes its network services many times a year, so older articles and notes can be wrong today. These are the changes from 2025 and 2026 that touch typical interview questions.",
      table: {
        head: ["Older notes say", "Today"],
        rows: [
          ["Route 53 can check only public addresses", "A second kind of health check runs from inside your VPC and tests private ones"],
          [
            "A private zone always hides the public records of the same name",
            "That is still the default. An **advanced** hosted zone can ask public DNS next"
          ],
          [
            "Two networks with the same range cannot talk through a transit gateway",
            "They can, with its 1:1 NAT. It gives each network a second range"
          ],
          ["A NAT gateway lives in one zone", "There is also a **regional** one for all zones"],
          ["Direct Connect takes 100 routes from the office", "100 is only the default. You can raise it to 1,000"],
          ["A public ACM certificate is valid for 395 days", "198 days (as of December 2026), so a renewal must work without a person"],
          ["ACM can prove a domain by email", "AWS plans to end that in 2027: no new ones from March 31, no renewals from September 30"],
          ["An ALB cannot change the path of a request", "It can rewrite the path and the host name before the target gets them"],
          ["The logs of an ALB go only to S3", "They can go to CloudWatch Logs too"],
          ["Client VPN needs a VPC", "It can also be linked to a transit gateway"],
          ["A Lambda function runs for 15 minutes at most", "30 minutes"]
        ]
      },
      breaks: [
        "You tell a customer \"AWS cannot do this\", and since last month it can.",
        "You recommend something new that does not exist in the customer's Region yet."
      ],
      checks: [
        "The page \"Document history\" of an AWS guide shows what changed, and when.",
        "`aws.amazon.com/new` lists every announcement.",
        "The web and mobile guide on the study site has the changes for other services, in its topic \"What changed lately, and what older material still says\"."
      ],
      q: "A customer says: \"Route 53 cannot check a private address, so we cannot have failover inside our VPC.\" You remember it the same way. What do you do?",
      a: "I do not answer from memory, even if I agree with the customer. Limits like this one change. So I open the current AWS page first, and I look at its date or at the history of the document. Here we would both be wrong. For a long time, the health checkers could reach only public addresses. Since November 2026 there is a private kind. It runs from inside the VPC, so the server stays closed to the internet. So I tell the customer: that was true, and it has changed. I send the link. And I say what they need: a source for the checks in their VPC, and security groups that let it reach the server. If they cannot use it, I still know the older way: a CloudWatch alarm that the health check follows. If I am not sure, I say so and come back at a time that I promise. A wrong \"that is not possible\" can send a customer into weeks of extra work.",
      basis: "know",
      s: "r53-health-checks-private-endpoints r53-dns-failover-determining-health-of-endpoints r53-hosted-zone-tiers tgw-tgw-nat vpc-nat-gateways-regional dx-prefix-controls man-acm198 man-acmemail alb-rule-transforms alb-load-balancer-cloudwatch-logs cvpn-cvpn-tgw lam-configuration-timeout vpc-whatsnew"
    },
    {
      id: "curl",
      group: "tools",
      imp: "more",
      title: "curl -v",
      terms: ["curl", "time-to-first-byte", "round-trip-time", "name-resolution-error", "connection-timed-out", "connection-refused"],
      what: "curl sends a web request from the command line. With `-v` it shows every step, so one command tests the name, the port, the certificate and the answer.",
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
        "The option `-k` skips the certificate check. Use it only to test, never as a fix."
      ],
      next: [
        { q: "The site is slow only for users in one city. How do you narrow it down?", a: "Test from there, or from a machine near there. Run the same curl timing and compare it with a fast place. Ask `dig` there which address the name gives, because a CDN may send that city to another server. Then run `mtr` from there to the site, and look for the line where the delay starts and stays until the end. [[man-curl man-dig man-mtr]]" },
        { q: "How do you send a token or JSON with curl?", a: "`-H` adds a header, such as `-H \"Authorization: Bearer TOKEN\"`. `-X POST` sets the method, and `-d` sends a body. `-i` prints the answer's headers with the body, and `-v` shows everything, including what curl sent. Never paste a real token into a ticket or a chat. [[man-curl]]" },
        { q: "curl works on the server, but the app's own call fails. Why?", a: "They do not take the same way. The app may read other proxy settings, trust another list of authorities, or keep an old address in its own cache. Run curl with the app's exact name, port and headers, from the place where the app runs, for example inside its container. [[man-curl sdk-for-java-developer-guide-jvm-ttl-dns]]" }
      ],
      q: "A site is slow. How do you use curl to find out where the time goes?",
      a: "curl can print a time for each step: name lookup, connection, certificate, first byte and total. I run it a few times, because one test says little. Then I look for the big jump. If the name lookup is slow, I look at DNS. If the connection is slow, the distance or the network is the reason. If the first byte takes long after that, the app or the database is slow, because the network is already done. If the first byte is fast and the total is slow, the page is big or the line is thin. I run the same command from a second place, for example from an instance near the server. If it is fast there and slow for the user, the way between them matters. At Proptimal, Cloudflare's CDN is in front of the site I work on. So I would run it once through the CDN and once against the app itself, and compare the first byte.",
      basis: "work",
      s: "man-curl man-curlerr cf-http-504-gateway-timeout"
    },
    {
      id: "dig",
      group: "tools",
      imp: "more",
      title: "dig",
      terms: ["dig", "nxdomain", "servfail", "negative-caching", "authoritative-name-server", "split-horizon-dns"],
      what: "dig asks a DNS server a question and shows the full answer. You can choose the server that you ask, so you can compare two of them.",
      more: ["Read three things: the **status**, the **TTL** (here 300 seconds) and the **server** that answered."],
      ex: {
        label: "Example",
        code: "$ dig www.example.com\n;; ->>HEADER<<- opcode: QUERY, status: NOERROR\n;; ANSWER SECTION:\nwww.example.com.   300   IN   A   203.0.113.10\n;; SERVER: 10.0.0.2#53"
      },
      breaks: [
        "dig asks a DNS server. Your app may use another way, for example the file /etc/hosts or its own saved copy.",
        "On Ubuntu, dig first asks a small service on the machine itself, and that one reads /etc/hosts too. To ask the real server, name it: `dig NAME @SERVER`.",
        "You see an old answer and think that it is the real one. Ask the authoritative server."
      ],
      checks: [
        "`dig www.example.com @8.8.8.8` asks a public server.",
        "`dig www.example.com @169.254.169.253` asks the VPC's own server.",
        "`dig +trace www.example.com` starts at the root servers. `dig +short` shows only the answer."
      ],
      next: [
        { q: "What does `dig +trace` show that a normal dig does not?", a: "It does the resolver's work itself. It asks a root server, then follows each answer to the next set of name servers: those for .com, then those for the domain. So you see each step, and a broken step, such as name servers at the registrar that do not match the zone, shows up where it happens. [[man-dig rfc-1034]]" },
        { q: "How do you find the name that belongs to an IP address?", a: "`dig -x 203.0.113.10` asks for the PTR record, the record that maps an address back to a name. The owner of the address must set it up, so an empty answer only means that nobody did. [[man-dig rfc-1035]]" },
        { q: "dig shows the new address, but the app still goes to the old one. Why?", a: "dig asks a DNS server directly. The app asks the system, and the system may read the hosts file first or answer from a saved copy. `getent hosts NAME` shows what the system itself answers, so compare it with dig. [[man-getent man-hosts man-dig]]" }
      ],
      q: "dig gives you NXDOMAIN for one name and SERVFAIL for another. What does each one tell you?",
      a: "NXDOMAIN is a clear answer: this name does not exist in the zone that was asked. So I check the spelling, and whether the record is there. In a VPC I also check for a private zone with the same name, because it can hide the public record. And if the record is brand new, somebody may still have the old \"no such name\" in memory. SERVFAIL is no real answer. It says: I tried, and something went wrong. The resolver could not get a good answer from the domain's name servers. So I look at those. Are they the right ones at the registrar? Do they answer when I ask them directly? Is DNSSEC, the signature on DNS records, set up wrongly? In short: NXDOMAIN is about the record. SERVFAIL is about the servers. The site I work on at Proptimal uses Cloudflare for DNS, so there I would ask Cloudflare's name servers directly.",
      basis: "work",
      s: "man-resolvedsvc man-dig rfc-1035 rfc-2308 r53-hosted-zone-private-considerations r53-dns-configuring-dnssec-troubleshoot"
    },
    {
      id: "nc",
      group: "tools",
      imp: "more",
      title: "nc and telnet",
      terms: ["nc", "telnet", "connection-refused", "connection-timed-out", "name-resolution-error", "security-group"],
      what: "nc (netcat) opens a connection to a port and tells you if it worked. Telnet can do the same on machines that have no nc.",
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
        { q: "A firewall that another team runs seems to block the app. How do you show it?", a: "Test from both sides. Run nc from the client to the port, and a short `tcpdump` on that port on the server: if the SYN never arrives, something in between drops it. Then give the firewall team what they need to find it in their log: source address, destination address and port, protocol, and the exact time. Firewalls such as iptables read their rules from the top, and the first matching rule that decides, such as ACCEPT or DROP, settles it, so ask which rule matched. [[man-nc man-tcpdump man-iptables]]" },
        { q: "Two machines in the same cloud network cannot talk. What do you check, in any cloud?", a: "The cloud's own firewall rules on both machines, inbound on the target and outbound on the source; AWS calls them security groups, and other clouds use other names for the same idea. Then a firewall inside each operating system, such as iptables. If they sit in different subnets, then the routes and the subnets' own rules too, which AWS calls network ACLs. Test with nc from one to the other while tcpdump watches on the target. [[vpc-security-group-rules vpc-vpc-network-acls man-iptables man-nc man-tcpdump]]" }
      ],
      q: "An app says \"cannot connect to the database\". How does nc help you?",
      a: "I run nc from the same place where the app runs, to the database's name and port. The place matters. A test from my laptop proves nothing about the app. If it connects, the network is fine. Then I look at the user name, the password, the encryption setting and the database's own limits. If it times out, I check the route and the security group of the database. It must allow the port from the app's security group. If it is refused, the database is not running, or it listens on another port. If the name does not resolve, it is DNS. So one command splits the problem into four different cases, and each has another next step. I would do this for my container service on EC2 as well. I would run the test inside the container, not only on the machine around it.",
      basis: "know",
      s: "man-nc rds-chap-troubleshooting rfc-9293 b-ncat"
    },
    {
      id: "ss",
      group: "tools",
      imp: "more",
      title: "ss",
      terms: ["ss", "socket", "loopback-address", "health-check", "security-group", "published-port"],
      what: "ss shows the network connections of a Linux machine and the ports on which programs wait. It answers the question: is my app really listening, and for whom?",
      more: [
        "0.0.0.0 means \"for everyone\". 127.0.0.1 means \"for this machine only\". So the program on 8080 cannot be reached from outside. (The output is shortened.)"
      ],
      ex: {
        label: "Example",
        code: "$ ss -ltnp\nState   Local Address:Port   Process\nLISTEN  0.0.0.0:443          nginx\nLISTEN  127.0.0.1:8080       node"
      },
      breaks: [
        "It shows only this machine. A firewall in front can still block the port.",
        "In a container, run it inside the container. The machine around it has its own list.",
        "Without root rights, you may not see the names of the programs."
      ],
      checks: [
        "`ss -ltnp`: who listens. `ss -tan`: all connections with their state.",
        "Many CLOSE-WAIT: the app does not close its connections. Many SYN-SENT: it is calling somebody who does not answer. Many TIME-WAIT: normal after many short connections."
      ],
      next: [
        { q: "How do you see only the connections to one port, for example the database?", a: "ss takes a filter: `ss -tn state established '( dport = :5432 )'` lists the open connections to port 5432. Count them, and compare with the pool size in the app and the limit of the database. [[man-ss]]" },
        { q: "One connection is slow. Can ss tell you why?", a: "`ss -ti` prints TCP details for each connection: the round-trip time, the congestion window and more. `ss -to` adds the timers, with a count of retransmissions. A long round trip points to distance, and many retransmissions point to loss on the way. [[man-ss]]" }
      ],
      q: "The app runs, but the load balancer says that the target is unhealthy. What do you check on the machine?",
      a: "First I check that the app listens where I think it does. ss shows me the port and the address. A very common mistake is an app that listens only on 127.0.0.1. Then my test on the machine itself works, and every test from outside fails. If it listens on all addresses, I compare the port with the target group. Then I call the health path on the machine's private address, not on localhost. If that works, I do the same from another machine in the VPC. If it fails there, I look at the security group. It must allow the health check port from the load balancer. If it allows only the load balancer, my own test fails although all is well. I have run a web service in containers on EC2. With containers there is one more step: the port inside the container must be passed on to the machine. So I check both sides.",
      basis: "work",
      s: "man-ss rfc-1122 rfc-9293 alb-load-balancer-troubleshooting"
    },
    {
      id: "ping",
      group: "tools",
      imp: "less",
      title: "ping",
      what: "ping sends a small message and waits for the echo. It tells you that a machine can be reached and how long the way takes.",
      breaks: [
        "No answer does not mean \"down\". Many firewalls block ping. A security group blocks it unless a rule allows it.",
        "An answer does not mean that the app works. Ping has no port.",
        "NAT gateways, interface endpoints and RDS databases never answer."
      ],
      checks: ["Look at the time (delay) and at the packet loss.", "Packet size test on Linux: `ping -M do -s 1472 host`."],
      next: [
        { q: "What does ping really send?", a: "An ICMP echo request, type 8. The target answers with an echo reply, type 0. There is no port and no handshake, so a reply proves that the address is reachable, nothing more. [[rfc-792 man-ping]]" },
        { q: "A user's ping to the gateway works, but a ping to the internet fails. What does that tell you?", a: "The device, its address and the local network are fine, and the break is at the router or beyond it: the router's own line, the provider, or a firewall that blocks ping. Try a name and a web page next, because ping alone may be blocked. [[man-ping man-wifiwin]]" }
      ],
      q: "Ping fails, but the website opens. Is something broken?",
      a: "Probably not. Ping uses ICMP, and the website uses TCP on port 443. A firewall can allow one and block the other. In AWS this is normal, because a security group allows only what I write into it, and most people never add ping. So I do not use ping to decide if a service is up. I use it for two other things. It shows the delay between two places. And with a fixed packet size, it helps me to find an MTU problem. If a customer worries about it, I explain it in one sentence: the door for visitors is open, and the doorbell is switched off. At Volvo Cars I supported platform users with VPN and network problems. For them I would test the thing that they need, not the ping.",
      basis: "work",
      s: "man-ping ec2-troubleshootinginstancesconnecting ec2-security-group-rules-reference vpc-nat-gateway-troubleshooting pl-create-interface-endpoint rds-chap-troubleshooting"
    },
    {
      id: "trace",
      group: "tools",
      imp: "more",
      title: "traceroute and mtr",
      terms: ["traceroute", "mtr", "icmp", "ttl", "ping"],
      what: "traceroute lists the routers on the way to a target, one line for each. The tool mtr does the same again and again, and it shows the loss and the delay for each line.",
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
        "If the firewall blocks the normal test, use TCP: `traceroute -T -p 443 host`."
      ],
      next: [
        { q: "What does traceroute send, and what comes back?", a: "On Linux it sends UDP packets to high, unlikely ports, starting at 33434, with a TTL of 1, then 2, and so on. Each router that drops a packet because its TTL reached zero sends back ICMP Time Exceeded, and that is one line. The target itself answers Port Unreachable, which ends the trace. `-I` uses ICMP echo instead, and `-T` a TCP SYN. [[man-traceroute rfc-792]]" },
        { q: "And on Windows?", a: "`tracert` sends ICMP echo requests with a growing TTL, up to 30 steps by default. The target answers with an echo reply. A star means that a router sent no Time Exceeded in time. `pathping` sends many probes and shows the loss at each router. [[man-tracert]]" },
        { q: "What is ICMP for, and why should you not block all of it?", a: "ICMP carries messages about delivery: echo for ping, Time Exceeded for traceroute, and Destination Unreachable when a packet cannot be delivered. It reports problems; it does not make IP reliable. One kind of Destination Unreachable tells a sender that its packets are too big for the path. Block it, and large packets vanish while small ones work. [[rfc-792 rfc-1191]]" }
      ],
      q: "A customer sends you an mtr report with 60 percent loss at line 4 and no loss at the last line. What do you say?",
      a: "I say that the path is fine. If line 4 really lost 60 percent of the packets, every line after it would show loss as well. The last line shows none, so the packets get through. The router at line 4 answers only some of these test messages, because it has more important work. This is called rate limiting. I would explain it kindly, because the report looks alarming. Then I go back to what the customer sees: which app, which time, which users. If the loss started at one line and stayed until the end, it would be different. Then I would ask who owns that line, the customer's provider or AWS, and I would ask for the same test in the other direction. The way back can be different. I have not read such reports at work yet. The rule that I keep is: the last line decides.",
      basis: "bridge",
      s: "man-traceroute man-mtr rfc-791 rfc-792 vpc-path-mtu-discovery"
    },
    {
      id: "iperf",
      group: "tools",
      imp: "less",
      title: "iperf3",
      what: "iperf3 measures how much data a path can carry between two machines that you control. One machine runs as the server, and the other one sends test data and shows the speed.",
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
      q: "A customer says: \"The network between our two instances is slow.\" How do you find out if this is true?",
      a: "Slow can mean two things: a long delay, or too little data per second. So I measure both. ping shows the delay and the lost packets. iperf3 shows how much data gets through, without any disk or app in between. I run it with one connection first, and then with ten. If ten together are much faster, the path has room, and something holds back the single connection. In AWS, one connection normally gets at most 5 gigabits per second. If it stays far below that, I look for lost packets and a long delay. Both slow down each connection on its own. If ten are slow too, I compare the result with the limit of the instance type. Many smaller types are fast only for a while. After that they fall back to their base speed. If ping and iperf3 both look good, the path is probably not the cause. Then I look at the app: how many round trips it needs, the name lookups, the disk and the database. I ask the customer before I start, because this test fills the line. I have not used iperf3 at work yet, but I know what it shows and what it does not show.",
      basis: "bridge",
      s: "man-iperf ec2-ec2-instance-network-bandwidth ec2-monitoring-network-performance-ena rfc-3819 rfc-7323 man-ping"
    },
    {
      id: "tcpdump",
      group: "tools",
      imp: "less",
      title: "tcpdump",
      what: "tcpdump shows the packets that really arrive at and leave a machine. It is the last word when two people disagree about whether the traffic gets there.",
      ex: {
        label: "Example",
        code: "$ sudo tcpdump -ni eth0 port 443\nIP 198.51.100.7.51000 > 10.0.1.25.443: Flags [S]   client knocks (SYN)\nIP 10.0.1.25.443 > 198.51.100.7.51000: Flags [S.]  server answers (SYN-ACK)\nIP 198.51.100.7.51000 > 10.0.1.25.443: Flags [.]   client confirms (ACK)"
      },
      breaks: [
        "[S] again and again without an answer: the server gets the packet and stays silent. A firewall inside the machine is a likely cause.",
        "[R] is a reset: refused or cut off.",
        "You see nothing at all: the packet did not reach this network interface, or the filter is wrong. Try `-i any`. Then look at security groups and routes.",
        "It can show private data. Record as little as you need."
      ],
      checks: [
        "`-n` shows numbers instead of names. `-c 20` stops after 20 packets. `-w file` saves them, and the program Wireshark can open that file.",
        "In a VPC you can also copy the packets of a network interface to another machine. This is called **Traffic Mirroring**."
      ],
      q: "The client gets a timeout. On the server, tcpdump shows the SYN arriving and nothing going out. What does this tell you?",
      a: "It tells me that the whole way from the client to the server is fine. The route, the network ACL and the security group let the packet in. So the problem is inside the machine. The server is silent. If nothing listened on the port, the machine would normally send a reset, and the client would see \"refused\". Silence points to a firewall inside the operating system that drops the packet. Or the machine sends its answer somewhere else, because of a wrong route. So I check the local firewall rules and the routes on the machine. I would not change anything in the VPC now, because the way in is proven. The way back is not tested yet, because no answer has left the machine. I have not used tcpdump at work yet. I know how to read the handshake, and that answers the most important question: did it arrive, and was there an answer?",
      basis: "bridge",
      s: "man-tcpdump rfc-9293 vpc-infrastructure-security vpc-mirroring-what-is-traffic-mirroring"
    },
    {
      id: "openssl",
      group: "tools",
      imp: "less",
      title: "openssl s_client",
      what: "This command opens an encrypted connection and prints the certificate that the server sends. It shows you what the users get, not what you think is installed.",
      breaks: [
        "If you connect to an IP address, or use an old version, add `-servername`. Otherwise you may get the default certificate and not the one for your name.",
        "You test the CDN or the load balancer in front, not the server behind it."
      ],
      checks: [
        "`openssl s_client -connect www.example.com:443 -servername www.example.com`. Near the end, `Verify return code: 0 (ok)` means that the chain is trusted and the dates are valid. It does not check the name.",
        "To read the names and the end date, add `</dev/null | openssl x509 -noout -text` to that command. Look for \"Subject Alternative Name\" and \"Not After\".",
        "\"unable to get local issuer certificate\": the chain is not complete, or the authority is not known."
      ],
      q: "One customer's program rejects your certificate, but all browsers accept it. How do you find the reason?",
      a: "I look at what the server really sends, with openssl. My first idea is the chain. A certificate is signed by a middle authority, and that one is signed by a root that devices trust. The server should send its own certificate and the middle one. If the middle one is missing, some clients can fill the gap by themselves, and a simple program cannot. So I count the certificates in the output and read the check result at the end. If the chain is not complete, I install the full one. If the chain is fine, I check two more things. Does the program send the host name? An old one may not, and then it gets the default certificate. And does it trust this authority at all? The site I work on at Proptimal has Cloudflare in front. So there I would test two certificates, the one on the CDN and the one on the app.",
      basis: "work",
      s: "man-openssl man-opensslerr rfc-8446 alb-https-listener-certificates"
    },
    {
      id: "nslookup",
      group: "tools",
      imp: "skip",
      title: "nslookup",
      what: "nslookup also asks a DNS server, with shorter output than dig. Its main advantage is that Windows has it already.",
      breaks: [
        "\"Non-authoritative answer\" is not an error. It only means that the server that answered is not the official one for this name.",
        "It shows less detail than dig, for example no TTL by default."
      ],
      checks: ["`nslookup www.example.com` asks your normal server. `nslookup www.example.com 8.8.8.8` asks another one."],
      q: "A customer on Windows has no dig. How do you test DNS with them?",
      a: "I use nslookup, because every Windows machine has it. I ask the customer to run it twice. Once with only the name, so we see what their normal DNS server says. And once with a public DNS server at the end, so we can compare. If the two answers differ, I first ask if the site uses a CDN, a load balancer or routing by location. Then different addresses are normal. If not, their server has an old copy, or it gives a private answer on purpose. If their server does not answer at all, the problem is between them and that server. I tell them not to worry about the words \"non-authoritative answer\". They look like an error, but they only say that this server is not the official one for the name. At Volvo Cars I supported more than 1,000 platform users. For a user on a laptop, one short command that always works is worth more than the perfect tool.",
      basis: "work",
      s: "man-dig rfc-1035 r53-routing-policy-edns0 elb-how-elastic-load-balancing-works"
    },
    {
      id: "down",
      group: "talk",
      imp: "more",
      title: "\"My website is down\"",
      terms: ["curl", "name-resolution-error", "connection-timed-out", "connection-refused", "http-502", "http-504"],
      what: "This is the classic first question in support. It shows if you work in a fixed order and talk to the customer while you do it.",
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
      s: "alb-load-balancer-troubleshooting ec2-troubleshootinginstancesconnecting man-curl"
    },
    {
      id: "explain",
      group: "talk",
      imp: "more",
      title: "Explaining a problem to a customer",
      terms: ["ttl", "recursive-resolver", "dns-record"],
      what: "In support you explain as much as you repair. A good explanation has no special words, one clear step for the customer, and a time for the next message.",
      breaks: [
        "You explain the technology and not what it means for the customer.",
        "You use a word that the customer does not know, such as TTL.",
        "You promise a time that you cannot keep."
      ],
      checks: [
        "Can a person who is not technical repeat your answer in their own words?",
        "Does your message say what to do now, and when you will write again?"
      ],
      next: [
        { q: "Explain DNS to someone who is not technical.", a: "Computers find each other by number, like phones. DNS is the phone book that turns a name, such as a shop's web address, into that number. Your computer keeps a copy of each number it looked up for a while, so after a move some computers still call the old one until their copy runs out. [[rfc-1034]]" },
        { q: "How do you explain the difference between a timeout and \"connection refused\" in plain words?", a: "A timeout is ringing a doorbell and nobody comes: something on the way, or a guard, stops you, and you never hear back. Refused is a sign on the door that says closed: you reached the building, but nobody works at that door. So a timeout makes me look at the way, and refused at the program. [[rfc-9293]]" },
        { q: "The customer insists that the problem is on your side. What do you say?", a: "Show the test instead of arguing: what I ran, from where, and what came back. Then offer one test on their side that would settle it, and say what each result would mean. If my side turns out to be wrong after all, say so at once." }
      ],
      q: "A customer who is not technical asks: \"We moved our website yesterday. Half of my customers still see the old page. Is it broken?\" What do you say?",
      a: "I would say: I checked your settings, and nothing is broken. It needs a little more time. Think of an address book. Yesterday your website moved, and we wrote the new address into the official book. But many people keep a copy of the old page, and they use it until it runs out. With your old settings, this takes up to one day. Please do one thing: keep the old website running until tomorrow evening. Then nobody sees an error, only the old version. I will check it tomorrow and write to you at ten in the morning. That is what I would tell the customer. I follow four rules. First the answer, then the reason. A picture from daily life, and no special words. One clear thing to do. And at the end, the time when they will hear from me again. For a technical customer I say the same in their language: the TTL of the old record was 86,400 seconds, so resolvers may keep it for a day. At Volvo Cars I supported more than 1,000 platform users with VPN, sign-in and network problems. With so many people, plain words save time on both sides.",
      basis: "work",
      s: "r53-troubleshooting-new-dns-settings-not-in-effect"
    },
    {
      id: "numbers",
      group: "talk",
      imp: "more",
      title: "\"It always fails after the same time\"",
      terms: ["alb-idle-timeout", "http-504", "api-gateway", "nat-gateway", "tcp-keepalive", "resolv-conf"],
      what: "Many failures come after the same number of seconds, again and again. That number is a limit that somebody has set, and a few of these numbers name the cause.",
      table: {
        head: ["Number", "What it points to"],
        rows: [
          ["350 seconds", "A NAT gateway or a Network Load Balancer drops a quiet connection. The newest EC2 types (Nitro v6) forget it after the same time"],
          ["60 seconds", "The default time that an Application Load Balancer waits for the app: 504"],
          ["29 seconds", "API Gateway stops waiting: 504"],
          ["10 seconds", "An Application Load Balancer could not connect to the target: 504"],
          ["5 seconds", "A Linux machine waits this long before it asks the next DNS server"],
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
        { q: "Some calls take exactly 5 seconds longer at the start. What do you look at?", a: "The DNS settings. A Linux machine waits 5 seconds for an answer from one name server before it asks the next one in `/etc/resolv.conf`. So the first server in the list is probably down or blocked. Test it with `dig name @first-server`, and fix or remove it. If every server answers, look at a second cause: Linux asks for the IPv4 and the IPv6 address at the same time, and when a firewall or NAT device loses one of the two answers, the machine waits the same 5 seconds. The option `single-request-reopen` in `/etc/resolv.conf` works around that. [[man-resolvconf man-dig]]" }
      ],
      q: "A customer says: \"The request always fails after the same time.\" Why does the exact number of seconds help you?",
      a: "Because a failure at the same second again and again is almost never a coincidence. It is a time limit that somebody has set. So I ask for the exact number, and I measure it myself with curl. Then I compare. About 60 seconds and a 504: the Application Load Balancer waited for the app. About 10 seconds and a 504: it could not even connect to the app. 29 seconds: that is API Gateway. 350 quiet seconds: a NAT gateway or a Network Load Balancer dropped a connection without traffic. 5 extra seconds at the start of a call: the first DNS server does not answer, and the machine asks the next one. The number only gives me the first suspect. I still prove it. I look for the same time in the log of that service. Then I decide which side is wrong. Often the limit is fine, and the app is too slow. To raise the limit would only hide the problem. I learned these numbers from the documentation. The habit behind them works everywhere: ask for the exact time before you guess.",
      basis: "know",
      s: "alb-load-balancer-troubleshooting alb-edit-load-balancer-attributes apigw-api-gateway-execution-service-limits-table vpc-nat-gateway-troubleshooting nlb-update-idle-timeout ec2-security-group-connection-tracking man-resolvconf apigw-supported-gateway-response-types man-ipsysctl lam-configuration-timeout vpc-nat-gateway-basics vpc-amazondns-concepts vpc-amazon-vpc-limits ec2-network-mtu tgw-transit-gateway-quotas vpn-vpn-limits vpc-subnet-sizing"
    },
    {
      id: "roleplay",
      group: "talk",
      imp: "more",
      title: "The interviewer plays the customer",
      terms: ["support-case", "connection-timed-out", "http-status-code", "root-cause", "mitigation"],
      what: "In some interviews you do not answer a question, you work a case: the interviewer plays a customer and gives you a fact only when you ask for it. It shows how you ask, how you sort the facts, and how you talk to a person who has a problem.",
      breaks: [
        "You name a solution before you know the error.",
        "You ask five questions at once.",
        "You think in silence, and nobody can follow you.",
        "You defend your first idea, although a new fact speaks against it."
      ],
      checks: [
        "Practice with a friend who hides the error code until you ask for it.",
        "Did you repeat the failing test at the end, and did you say when you will write again?"
      ],
      next: [
        { q: "The customer gets annoyed: \"Stop asking questions and fix it.\"", a: "Say why you ask, in one sentence: the answer decides where you look, so it saves time. Then ask only the one question that matters most, and do the checks you can do without them while they wait. Tell them what you found after each one, so they see progress." },
        { q: "Halfway through, a new fact does not fit your idea. What do you do?", a: "Say it out loud: \"That does not fit a firewall, because the server did answer. So I drop that idea and look at the app.\" The interviewer wants to see that you follow the evidence, not that your first guess was right." }
      ],
      q: "The interviewer says: \"I am your customer. My app has not worked since this morning. Go.\" How do you start?",
      a: "I play it like a real case. First one sentence to the customer: I see that your app is down, and I stay on this with you. Then I turn the complaint into one thing that I can test. I ask one question at a time. What exactly do you do, and what do you see, word for word? Since when, and what changed before that? Is it everybody or only some users? Does anything still work? Often the interviewer holds something back, for example the error code. So I ask for it. If there is no log, I ask for the exact time, a picture of the screen, or the output of one command. After each answer I say what it tells me: \"A timeout. So nobody answers, and I look at the path first.\" Then I name the next check. If a new fact does not fit, I change my idea and say so. At the end I repeat the exact test that failed before. I tell the customer what the cause was, what to do now, and when they hear from me again. At Volvo Cars I supported more than 1,000 platform users with VPN, sign-in and network problems. With so many users, the first questions decide how fast you are.",
      basis: "work",
      s: "ec2-troubleshootinginstancesconnecting"
    },
    {
      id: "limit",
      group: "talk",
      imp: "more",
      title: "You reach the end of what you know",
      terms: ["certificate", "certificate-authority", "digital-signature", "connection-timed-out"],
      what: "Interviewers at AWS often start with an easy question and go deeper until you no longer know, as a support candidate with an offer reported in 2024. This is normal, and an honest \"I do not know\" is much better than a wrong answer that sounds sure. [[man-cse2024 man-awsinterviewer]]",
      breaks: [
        "You make something up. The next question shows it.",
        "You excuse yourself for a minute, or you say after every answer that you would look it up.",
        "You stop at \"I do not know\", although you know something close to it."
      ],
      checks: [
        "Let a friend ask \"and how does that work?\" until you have to stop. Did you say it in one sentence?",
        "Did you say clearly which part was a guess?"
      ],
      next: [
        { q: "Later in the interview you notice that an earlier answer was wrong. What do you do?", a: "Correct it yourself, briefly: \"Earlier I said that DNS uses only UDP. That is not right: an answer too long for UDP comes back cut short, and the client asks again over TCP. Zone copies use TCP too.\" It shows the same honesty they look for with customers, and it costs you less than leaving the mistake. [[rfc-1035]]" },
        { q: "They ask about something you have never used. How do you answer?", a: "Say that you have not used it, then connect it to what you know: \"I have not used that load balancer, but any load balancer needs a health check, so I would start there.\" Then say how you would learn it: the documentation, or a small test of your own." }
      ],
      q: "The interviewer goes deeper and deeper: \"And how exactly does that work?\" At some point you do not know. What do you say?",
      a: "I say it in one short sentence: this part I do not know. No long excuse. Then I say what I do know, as close to the question as I can. For example: I know that the browser checks who signed the certificate. How the signature is calculated, I do not know. Then I say how I would find out. I would read the AWS documentation for it, or build a small test. If I can work it out, I say clearly that it is a guess: I have not seen this, but I would expect a timeout, because nobody answers. So you always know what I know and what I only think. What I do not do is make up an answer that sounds sure. A customer would act on it and lose hours. With a customer it is the same. I say: I do not know this yet. I will find out, and you hear from me by three o'clock.",
      basis: "bridge",
      s: "man-awsinterviewer man-loop"
    },
    {
      id: "openq",
      group: "talk",
      imp: "more",
      title: "\"Tell me everything you know about load balancers\"",
      terms: ["load-balancer", "alb-listener", "target-group", "health-check", "alb", "network-load-balancer"],
      what: "Some interviewers ask a very wide question and listen to where you go. A fixed order keeps your answer short and complete: what it is, how it works, how it breaks, how you check it.",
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
      s: "man-awsinterviewer alb-introduction alb-target-group-health-checks alb-load-balancer-troubleshooting nlb-introduction"
    },
    {
      id: "stories",
      group: "talk",
      imp: "more",
      title: "They test your own examples",
      terms: ["security-group", "network-acl", "cidr", "port", "firewall"],
      what: "Follow-up questions often go into your own stories. A candidate who was hired in 2025 was asked for the exact command and for the name of a setting from their own example. [[man-cse2025]]",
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
      s: "man-cse2025 man-awsinterviewer man-azureinterviewer man-lpguide"
    }
  ]);
})();

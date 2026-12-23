# Question bank scores before changes (site at commit dc9caf9)

Built 2026-12-23 from the notes in this folder. One row per reported question or question shape for AWS Support Engineer and Cloud Support Engineer technical interviews, scored against the study site as it stood at git commit dc9caf9 (2026-12-23, 12:13 EST). Files named support-chains-*.js and chains-*.js did not exist at that commit and were not counted. A later step can rescore the same ids.

Columns. Area: the interview area. Shape: partial failure (Partial), intermittent failure (Intermittent), works here and fails there, or none. Evidence: First-hand 2024-2026 (a candidate report dated 2024 to 2026), Older or undated report (before 2024, or no date shown), Vendor or compiled list (prep vendors and second-hand lists), AWS exam guide task, AWS troubleshooting page, Troubleshooting docs (HashiCorp) for Terraform. Sources: distinct reports, lists, exam guides or pages behind the row. Site items: guide section ids (such as sup-dep-cfn), interview guide items as guide#id (such as web#web-200 or network#nsc-28 for a case), pattern practice questions (such as sup-dep-patterns P1) and quiz ids.

Score. Covered: a site item answers it at the depth asked (the cause, how to check, the fix; or for an "explain" question, what it is, how it works and how it breaks) and the site also has at least one deeper level on that point: a follow-up question with its answer, a Level 2 or Check yourself question, extra depth lines, or a step-by-step case of 4 or more checks that each say what the result means. Shallow: the site only names it, or answers one level with nothing deeper on that point. Missing: nothing on the site answers it.

| id | area | question | shape | evidence | sources | site items | score |
|---|---|---|---|---|---|---|---|
| B001 | Deployment | Which deployment strategies exist (rolling, blue/green, canary), and when do you use each? | Partial | Older or undated report; Vendor or compiled list; AWS exam guide task | 3 | sup-dep-basics; sup-dep-compare; devops#rollout; dep-* | Covered |
| B002 | Deployment | How do you configure servers? How does Ansible connect to them, and why use configuration management at all? | none | Older or undated report; Vendor or compiled list | 2 | sup-dep-tools; devops#ansible | Shallow |
| B003 | Deployment | How would you install a dependency on 1,000 servers, and what if it fails on some of them? | Partial | Vendor or compiled list | 1 | sup-dep-ssm; sup-dep-tools; sup-dep-patterns P10 | Covered |
| B004 | Deployment | Docker in general: images, layers, the Dockerfile, what Docker is for | none | Older or undated report; Vendor or compiled list | 6 | devops#image; dev-docker; sup-dep-tools; dkr-* | Covered |
| B005 | Deployment | How does Docker networking work: host mode against bridge mode (and the other modes)? | none | Older or undated report | 2 | devops#dnet; network#docker; ctr-* | Covered |
| B006 | Deployment | How do containers compare with virtual machines? | none | Older or undated report | 1 | linux#container; sup-osbasics | Covered |
| B007 | Deployment | How does the Linux kernel keep containers apart (namespaces, cgroups)? | none | Older or undated report | 2 | linux#container; dkr-09 | Covered |
| B008 | Deployment | Explain the Kubernetes architecture (control plane, worker nodes) and what Kubernetes does | none | First-hand 2024-2026; Older or undated report; Vendor or compiled list | 3 | devops#pods; sup-dep-eks; dev-k8s; k8s-* | Covered |
| B009 | Deployment | What are CI and CD? Walk through a CI/CD pipeline | none | Older or undated report; Vendor or compiled list | 2 | sup-dep-basics; devops#pipe; cicd-* | Covered |
| B010 | Deployment | Terraform questions (state, plan, apply) inside a mostly Linux interview | none | Older or undated report | 1 | devops#state; devops#apply; sup-dep-terraform | Covered |
| B011 | Deployment | Describe an application deployment architecture end to end | none | Older or undated report | 1 | sup-dep-basics; devops#design | Covered |
| B012 | Deployment | Load balancing and Auto Scaling as the most asked Deployment topics | Intermittent | Older or undated report | 1 | sup-dep-elb; sup-dep-asg; network#lb47; web#alb; network#nsc-50 | Covered |
| B013 | Deployment | Update an Auto Scaling group without downtime; an instance refresh stops at 40 percent | Partial | Vendor or compiled list; AWS exam guide task | 2 | sup-dep-asg; sup-dep-cfn; sup-dep-patterns P5 | Covered |
| B014 | Deployment | Seven containers run and two stop. What happened, and how do you find the cause? | Partial, works here, fails there | Vendor or compiled list | 1 | devops#dexit; devops#crash; devops#oomk; linux#exits | Covered |
| B015 | Deployment | What causes intermittent latency between microservices on EKS? | Intermittent | Vendor or compiled list | 1 | devops#res; devops#svc; network#k8s | Shallow |
| B016 | Deployment | Read or write a short CloudFormation, Terraform or AWS CLI snippet | none | Vendor or compiled list | 1 | sup-dep-cfn; sup-dep-terraform; devops#wr-k8s (Kubernetes only) | Shallow |
| B017 | Deployment | Build secure infrastructure as code for many teams (modules, StackSets, a CloudFormation template next to Terraform) | none | Vendor or compiled list | 1 | sup-dep-terraform; sup-dep-cfn; devops#cfn | Shallow |
| B018 | Deployment | A Terraform apply stops partway with an error. What state are the resources in, and how do you recover? | Partial | Troubleshooting docs (HashiCorp) | 1 | sup-dep-core Q1; devops#apply; sup-dep-patterns P13 | Covered |
| B019 | Deployment | Every Terraform run fails with "Error acquiring the state lock" | Partial | Troubleshooting docs (HashiCorp) | 1 | devops#state; sup-dep-terraform; sup-dep-scenarios case 17 | Covered |
| B020 | Deployment | Terraform drift and import: a change made in the console, or a plan that wants to create resources that already exist | Works here, fails there | Troubleshooting docs (HashiCorp) | 1 | sup-dep-terraform (Check yourself); devops#drift | Covered |
| B021 | Deployment | A CloudFormation stack is stuck in UPDATE_ROLLBACK_FAILED | Partial | AWS troubleshooting page; AWS exam guide task | 2 | sup-dep-cfn; sup-dep-scenarios case 9; devops#cfn; iac-06 | Covered |
| B022 | Deployment | A new stack failed and sits in ROLLBACK_COMPLETE; where in the events is the real cause? | Partial | AWS troubleshooting page; AWS exam guide task | 2 | sup-dep-cfn (Check yourself); sup-dep-scenarios case 10 | Covered |
| B023 | Deployment | A CloudFormation update fails on one resource out of twenty. What happens to the other nineteen? | Partial | AWS troubleshooting page; AWS exam guide task | 2 | sup-dep-patterns P2; sup-dep-cfn | Covered |
| B024 | Deployment | A stack cannot be deleted: DELETE_FAILED | Partial | AWS troubleshooting page | 1 | sup-dep-cfn; sup-dep-scenarios case 11 | Shallow |
| B025 | Deployment | A stack update hangs for an hour on a custom resource that never answers | Partial | AWS troubleshooting page | 1 | sup-dep-cfn; sup-dep-scenarios case 12 | Shallow |
| B026 | Deployment | Stack creation fails waiting for cfn-signal or a wait condition | Partial, works here, fails there | AWS troubleshooting page | 1 | sup-dep-cfn; sup-dep-scenarios case 15; sup-dep-patterns W8 | Covered |
| B027 | Deployment | An update fails because a resource "already exists", or a custom-named resource needs replacement | Works here, fails there | AWS troubleshooting page | 1 | sup-dep-scenarios case 13 | Shallow |
| B028 | Deployment | CloudFormation drift detection: a resource was changed outside the stack | Works here, fails there | AWS troubleshooting page; AWS exam guide task | 2 | sup-dep-cfn | Shallow |
| B029 | Deployment | A nested stack is stuck, or a dependency error blocks the update | Partial | AWS troubleshooting page | 1 | sup-dep-cfn | Shallow |
| B030 | Deployment | A CodeDeploy deployment to 10 instances failed after 5 (minimum healthy hosts, HEALTH_CONSTRAINTS) | Partial | AWS troubleshooting page; AWS exam guide task | 2 | sup-dep-codedeploy; sup-dep-patterns P1; sup-dep-scenarios | Covered |
| B031 | Deployment | A CodeDeploy lifecycle hook script fails or times out (a background process, ApplicationStop from the last revision, DownloadBundle, AllowTraffic) | Partial | AWS troubleshooting page; AWS exam guide task | 2 | sup-dep-codedeploy; cicd-* | Shallow |
| B032 | Deployment | The CodeDeploy agent is not running or not reporting (agent, instance profile, tags) | Works here, fails there | AWS troubleshooting page | 1 | sup-dep-codedeploy | Shallow |
| B033 | Deployment | Roll back a failed deployment (a CodeDeploy rollback is a new deployment; alarms that trigger it) | Partial | AWS troubleshooting page; AWS exam guide task | 2 | sup-dep-codedeploy; sup-dep-basics; sup-dep-patterns P1 | Covered |
| B034 | Deployment | A CodePipeline stage or a CodeBuild build fails, sometimes only in CodeBuild and not on the laptop | Intermittent, works here, fails there | AWS exam guide task; AWS troubleshooting page | 3 | sup-dep-pipeline; devops#failed; sup-dep-patterns I4, W3, P9 | Covered |
| B035 | Deployment | An Elastic Beanstalk deployment fails on one batch, or the environment turns red after a release | Partial | AWS troubleshooting page; AWS exam guide task | 2 | sup-dep-beanstalk; sup-dep-patterns P8; web#s-eb | Covered |
| B036 | Deployment | ECS tasks stop or the service never stabilizes (CannotPullContainer, ResourceInitializationError, circuit breaker) | Partial, intermittent | AWS troubleshooting page; AWS exam guide task | 2 | sup-dep-ecs; network#nsc-32; devops#pull; sup-dep-patterns P4, I5 | Covered |
| B037 | Deployment | EKS: kubectl says Unauthorized, or a pod gets AccessDenied from AWS (access entries, aws-auth, IRSA, Pod Identity) | Works here, fails there | AWS troubleshooting page | 1 | sup-dep-eks; devops#rbac | Shallow |
| B038 | Deployment | EKS worker nodes do not join the cluster, or show NotReady | Works here, fails there | AWS troubleshooting page | 1 | network#depnet (one table row) | Shallow |
| B039 | Deployment | A pod is Pending, in ImagePullBackOff or in CrashLoopBackOff | none | AWS troubleshooting page | 1 | devops#crash; devops#pull; devops#pending; dev-k8s; sup-dep-eks | Covered |
| B040 | Deployment | A subnet runs out of IP addresses during a deployment (ECS awsvpc tasks, EKS pods and the VPC CNI) | Partial | AWS troubleshooting page; AWS exam guide task | 2 | sup-dep-ecs; sup-dep-eks; network#cidr | Shallow |
| B041 | Deployment | A Kubernetes rollout is stuck. Does it roll back by itself? How do probes decide? | Partial | AWS exam guide task | 1 | devops#rollout; devops#probes; sup-dep-patterns P6 | Covered |
| B042 | Deployment | Lambda releases with versions and aliases; a canary rolled back by itself at 10 percent | Partial, intermittent | AWS exam guide task | 1 | sup-dep-lambda; sup-dep-patterns P12 | Covered |
| B043 | Deployment | Deploy with AWS SAM, and a SAM deployment fails | none | AWS exam guide task | 1 | sup-dep-lambda (one line) | Shallow |
| B044 | Deployment | AccessDenied during a deployment (iam:PassRole, the stack service role); one engineer can deploy and another cannot | Works here, fails there | AWS exam guide task; AWS troubleshooting page | 2 | sup-dep-iam; sup-dep-cfn; sup-dep-patterns W4 | Covered |
| B045 | Deployment | The release works in staging and fails in production, or works in one account or Region and fails in another | Works here, fails there | AWS exam guide task | 1 | sup-dep-patterns W1, W2, W6, W9; sup-dep-scenarios | Covered |
| B046 | Deployment | Load balancer and Route 53 health checks fail after a deployment | Intermittent | AWS exam guide task | 1 | network#tg; network#nsc-10; network#nsc-22; linux#sc-target; sup-dep-elb | Covered |
| B047 | Deployment | Alarms, EventBridge rules and Config rules that detect a bad state and fix it | none | AWS exam guide task | 2 | sup-dep-iam; sup-dep-basics; web#events | Shallow |
| B048 | Web | Explain REST, and how SOAP differs | none | First-hand 2024-2026; Older or undated report | 4 | web#web-rest | Covered |
| B049 | Web | What is the difference between HTTP and HTTPS? | none | First-hand 2024-2026; Older or undated report | 2 | network#tls; network#http; sup-net | Covered |
| B050 | Web | What are the HTTP status codes, and what does each one tell you? | none | Older or undated report; Vendor or compiled list | 4 | web#web-status; web#api-codes; sup-web | Covered |
| B051 | Web | What are HTTP error codes, and how would you handle a server failure? | Partial | Older or undated report | 1 | web#web-status; incident#inc-lead | Covered |
| B052 | Web | HTTP methods (GET, PUT, POST, DELETE, OPTIONS), and which ones you may repeat | none | Older or undated report | 1 | web#web-methods; network#methods | Covered |
| B053 | Web | A customer says their API is slow, or the HTTP layer is slow. How do you troubleshoot it? | Intermittent | First-hand 2024-2026; Older or undated report; Vendor or compiled list | 3 | web#api-slow; web#s-slow; web#r09 | Covered |
| B054 | Web | The API returns 200 but the customer gets no resource, while your own test works | Works here, fails there | First-hand 2024-2026 | 1 | web#web-200; web#s-200; sup-dep-core Q3 | Covered |
| B055 | Web | An API returns wrong output. Walk through every cause from the network to the database | Works here, fails there | Older or undated report | 1 | web#web-200; web#api-compare | Covered |
| B056 | Web | Intermittent 5xx errors from a web app on EC2 behind a load balancer | Intermittent | Older or undated report; Vendor or compiled list | 2 | web#alb; network#nsc-11; web#inter pattern; sup-dep-patterns I2 | Covered |
| B057 | Web | Resume check: you tuned a Lambda setting to control concurrency. What is it called? | none | First-hand 2024-2026 | 1 | web#lam-conc; sup-dep-lambda | Covered |
| B058 | Web | One-line basics in a phone screen: what Lambda and EC2 are, how Lambda runs code | none | First-hand 2024-2026 | 1 | web#lam-how; sup-dep-lambda | Covered |
| B059 | Web | A Lambda function times out. Walk through your steps | Intermittent | Vendor or compiled list; AWS troubleshooting page; AWS exam guide task | 4 | sup-dep-core Q2; web#lam-limits; web#lam-causes; web#s-vpc; network#nsc-28 | Covered |
| B060 | Web | A Lambda function fails only on some invocations (an intermittent timeout) | Intermittent | Vendor or compiled list; AWS troubleshooting page | 2 | sup-dep-core Q2; web#lam-sometimes; sup-dep-patterns I1; network#nsc-28 | Covered |
| B061 | Web | Lambda logs are missing. Where do you look, and how do you debug a failure from the logs? | Works here, fails there | Vendor or compiled list | 1 | web#cw-logs; web#lam-signs | Covered |
| B062 | Web | Lambda is throttled (429, TooManyRequestsException): concurrency limits | Intermittent | AWS troubleshooting page; AWS exam guide task | 2 | web#lam-conc; sup-dep-lambda | Covered |
| B063 | Web | A Lambda function in a VPC has no internet access | Works here, fails there | AWS troubleshooting page | 1 | web#lam-vpc; network#nsc-27; web#s-vpc | Covered |
| B064 | Web | Async Lambda retries, dead-letter queues and failure destinations | Partial | AWS troubleshooting page; AWS exam guide task | 2 | web#lam-async; web#s-dlq | Covered |
| B065 | Web | The same event is processed twice (customers charged twice): idempotency | Intermittent | AWS troubleshooting page | 1 | web#s-twice; web#web-methods | Covered |
| B066 | Web | One bad record blocks a Kinesis or DynamoDB stream (poison record, bisect, partial batch response) | Partial | AWS troubleshooting page | 1 | web#lam-causes; webaws-09 | Shallow |
| B067 | Web | SQS: visibility timeout, a batch retried whole, the dead-letter queue | Partial | AWS troubleshooting page; AWS exam guide task | 2 | web#sqs; web#b06; webaws-09 | Covered |
| B068 | Web | API Gateway returns 502. What causes it? | Intermittent | Vendor or compiled list; AWS troubleshooting page | 2 | web#apigw-integrations; web#s-502; web#b01 | Covered |
| B069 | Web | API Gateway returns 504: the 29-second integration limit | none | AWS troubleshooting page | 1 | web#apigw-timeout; web#s-504 | Covered |
| B070 | Web | API Gateway 403 "Missing Authentication Token", or 401 from an authorizer | Works here, fails there | AWS troubleshooting page | 1 | web#s-missing; web#s-401; web#apigw-auth | Covered |
| B071 | Web | API Gateway returns 429: throttling and usage plans | Intermittent | AWS troubleshooting page | 1 | web#apigw-throttle; web#s-429 | Covered |
| B072 | Web | A CORS error, and setting up CORS in API Gateway | Works here, fails there | Older or undated report; AWS troubleshooting page | 2 | web#web-cors; web#apigw-cors; web#s-cors | Covered |
| B073 | Web | A call works in curl and Postman but fails from the web page | Works here, fails there | Older or undated report | 1 | sup-web-browser; web#web-cors; web-13 | Covered |
| B074 | Web | The application hits AWS throttling errors. What do you do (retries, backoff, jitter)? | Intermittent | Vendor or compiled list | 1 | web#sdk-retry; web#ddb-throttle | Covered |
| B075 | Web | S3 uploads fail with 403 Access Denied | Works here, fails there | Vendor or compiled list | 1 | web#s-denied; web#iam; web#s3-upload | Covered |
| B076 | Web | What causes S3 503 SlowDown errors? | Intermittent | Vendor or compiled list | 1 | sup-dep-core Q3 (one line) | Shallow |
| B077 | Web | AccessDenied: which policy denied it; a role is not assumed; cross-account access to S3 fails | Works here, fails there | Vendor or compiled list | 2 | web#iam; sup-dep-iam; sup-dep-core Q3; sup-core | Covered |
| B078 | Web | What happens when you curl a website from an EC2 instance? | none | Vendor or compiled list | 1 | network#curl; web#web-open | Covered |
| B079 | Web | CloudFront returns 502 or 504. What are the possible reasons? | none | Vendor or compiled list | 1 | web#cf-5xx; web#s-cf504; web#s-cf502; network#nsc-23; network#nsc-24 | Covered |
| B080 | Web | How a CDN works, for a CloudFront team; CDN caching | none | First-hand 2024-2026; Older or undated report | 3 | network#cf; web#cf-basics; web#cf-cache | Covered |
| B081 | Web | Users see old content after a deployment: CloudFront caching and invalidation | Partial | AWS exam guide task | 1 | web#cf-cache; web#s-old; network#nsc-26 | Covered |
| B082 | Web | How do you undo a change in Git? | none | First-hand 2024-2026; Older or undated report | 2 | web#code-git; sup-dep-tools; devops#git | Covered |
| B083 | Web | Concept questions in the language you name (the report: Go make against new; another: Java and Python) | none | First-hand 2024-2026 | 2 | web#code-python; web#code-js (Python and JavaScript only) | Covered |
| B084 | Web | When can a memory leak happen? | none | First-hand 2024-2026 | 1 | web#s-leak; sup-osbasics | Covered |
| B085 | Web | Web authentication: sessions, cookies, tokens, OAuth | none | Older or undated report | 1 | web#web-cookies; web#web-jwt; web#web-oauth | Covered |
| B086 | Web | DynamoDB throttling, hot keys and GSI back pressure | Intermittent | AWS troubleshooting page; AWS exam guide task | 2 | web#ddb-throttle; web#s-hot; sup-db | Covered |
| B087 | Web | Debug a service integration with metrics, logs and traces (X-Ray, Logs Insights) | none | AWS exam guide task | 1 | web#xray; web#cw-logs; sup-dep-iam | Covered |
| B088 | Web | Find why a new version fails from its logs; works on the laptop, fails in Lambda | Works here, fails there | AWS exam guide task | 1 | web#lam-pack; web#s-import; web#cw-logs | Covered |
| B089 | Web | Write a script that filters API Gateway logs for intermittent 5xx errors | Intermittent | Vendor or compiled list | 1 | web#code-logs; web#cw-logs | Covered |
| B090 | Networking | How does DNS resolution work, down to the root servers? | none | First-hand 2024-2026; Older or undated report; Vendor or compiled list | 12 | network#dns; linux#dns; sup-net; linux#sc-dns; network#nsc-17 | Covered |
| B091 | Networking | DNS records in depth (A, CNAME, apex, TTL), and how to change a record | Works here, fails there | First-hand 2024-2026; Older or undated report | 3 | network#records; network#ttl; sup-net (Check yourself); network#nsc-20 | Covered |
| B092 | Networking | What happens when you type a URL (amazon.com) into a browser, with each protocol in depth | none | First-hand 2024-2026; Older or undated report; Vendor or compiled list | 12 | network#open; network#deeper; network#path; sup-net; web#web-open | Covered |
| B093 | Networking | Walk through the TCP three-way handshake in as much detail as you can | none | First-hand 2024-2026; Older or undated report | 8 | sup-netfirst; network#handshake; network#close; nd-70 | Covered |
| B094 | Networking | A TCP sequence and acknowledgement number problem; layer 4 header fields | none | Older or undated report | 2 | nd-70; nd-71; network#close | Covered |
| B095 | Networking | TCP against UDP | none | First-hand 2024-2026; Older or undated report; Vendor or compiled list | 7 | network#tcpudp | Covered |
| B096 | Networking | The OSI model and the TCP/IP layers, and how you use them to troubleshoot | none | First-hand 2024-2026; Older or undated report; Vendor or compiled list | 8 | network#layers; sup-netfirst | Covered |
| B097 | Networking | MTU against MSS; big transfers hang while small ones work | Works here, fails there | Older or undated report; Vendor or compiled list | 4 | network#mtu; network#nsc-39; network#nsc-48; sup-netdeep (Check yourself) | Covered |
| B098 | Networking | DHCP and DORA, then APIPA, broadcast or unicast, lease and allocation types, relay | none | Older or undated report; Vendor or compiled list | 6 | network#dhcp; sup-net | Covered |
| B099 | Networking | What NAT and PAT are, and why NAT is used; where the NAT gateway sits | none | Older or undated report; Vendor or compiled list | 3 | network#nat; network#natgw | Covered |
| B100 | Networking | Why can an instance in a private subnet reach the internet, or not download patches? | Works here, fails there | First-hand 2024-2026; Vendor or compiled list | 2 | network#nsc-1; linux#sc-private; network#natgw | Covered |
| B101 | Networking | iptables and how firewalls work; stateful against stateless (security group against network ACL) | none | First-hand 2024-2026; Older or undated report | 2 | linux#firewall; network#sgnacl; sup-netdeep (Check yourself) | Covered |
| B102 | Networking | Router against switch, and what a broadcast domain is | none | Older or undated report | 2 | network#switch; network#arp | Covered |
| B103 | Networking | Subnet masks, and subnet a given address on the spot | none | Older or undated report | 4 | network#cidr; network#subnet | Covered |
| B104 | Networking | What is a VPC, and how is it used? | none | Older or undated report | 1 | network#vpc; sup-core | Covered |
| B105 | Networking | How do ping and traceroute work? | none | First-hand 2024-2026; Older or undated report | 3 | network#trace; network#ping; network#nsc-46 | Covered |
| B106 | Networking | SSL, certificates and the TLS handshake | none | First-hand 2024-2026; Older or undated report | 4 | network#tls; network#openssl; network#nsc-14; network#nsc-15 | Covered |
| B107 | Networking | Ports: default ports, and whether two browser tabs use different ports | none | Older or undated report | 2 | network#ports; network#deeper; linux#ports | Covered |
| B108 | Networking | Choosing a VPN, and BGP failover (hybrid networks) | Partial | Older or undated report; AWS exam guide task | 2 | network#s2s; network#bgp; network#nsc-36; network#nsc-37 | Covered |
| B109 | Networking | Load balancers at layer 4 and layer 7 (named as the weak area after a loop) | none | Older or undated report | 2 | network#lb47; network#elb; network#openq; web#alb | Covered |
| B110 | Networking | Connection refused against connection timed out | Works here, fails there | Older or undated report | 1 | network#handshake; network#nsc-5; linux#sc-refused; linux#sc-timeout | Covered |
| B111 | Networking | An IP addressing problem at the sender, the gateway and the destination; packet tracing; how to see your IP, gateway and DNS server | none | Older or undated report | 1 | network#path; network#route; network#dhcp; linux#ip | Covered |
| B112 | Networking | An EC2 instance reaches the internet but cannot resolve public names | Works here, fails there | Vendor or compiled list | 1 | linux#sc-dns; network#vpcdns; network#nsc-19 | Covered |
| B113 | Networking | The packet path to S3 through an internet gateway against a VPC endpoint | none | Vendor or compiled list | 1 | network#gwe; network#nsc-29; network#nsc-30 | Covered |
| B114 | Networking | Troubleshoot VPC connectivity (SOA-C03 5.3.1) | Works here, fails there | AWS exam guide task | 1 | network#nsc-1 to nsc-46; network#flow; network#ra | Covered |
| B115 | Networking | A website cannot be reached: pick the right tool and read its result (ping cannot test port 80) | none | Older or undated report | 1 | network#nc; network#curl; network#ping | Covered |
| B116 | Networking | What is OSPF? | none | Vendor or compiled list | 1 | nd-83; network#bgp | Shallow |
| B117 | Networking | The color order of an Ethernet cable | none | Vendor or compiled list | 1 | none | Missing |
| B118 | Linux and OS | Explain the Linux boot process | none | First-hand 2024-2026; Older or undated report | 8 | linux#boot; sup-linux; lin-01 | Covered |
| B119 | Linux and OS | Troubleshoot the boot: "bootable device not found", which logs to read when Linux will not boot | Partial | Older or undated report; Vendor or compiled list | 2 | linux#boot; linux#sim-boot; linux#sc-check; linux#sc-nitro | Covered |
| B120 | Linux and OS | What is a kernel panic, and how do you recover from a corrupted kernel? | none | Older or undated report | 2 | linux#boot; linux#sc-check; lin-32 | Covered |
| B121 | Linux and OS | What is the kernel? How does a kernel process differ from a user process? | none | Older or undated report | 2 | linux#typels (system calls only) | Shallow |
| B122 | Linux and OS | The server is slow. How do you find out why (top, iostat, sar, vmstat)? | Intermittent | First-hand 2024-2026; Older or undated report; Vendor or compiled list | 7 | sup-osbasics; linux#load; linux#sc-slow; linux#sim-slow | Covered |
| B123 | Linux and OS | What do the metrics in top mean (%CPU, load, wa, steal)? | none | Older or undated report | 2 | linux#load; sup-linux (Check yourself) | Covered |
| B124 | Linux and OS | How do you see historical CPU use (htop history, sar)? | none | Vendor or compiled list | 1 | linux#history | Covered |
| B125 | Linux and OS | A core process uses most of the memory and you cannot kill it | none | Older or undated report | 1 | linux#oom; linux#process; os-02 | Covered |
| B126 | Linux and OS | Memory: swap against RAM, virtual memory, paging and demand paging | none | First-hand 2024-2026; Older or undated report; Vendor or compiled list | 6 | linux#memory; sup-osbasics | Covered |
| B127 | Linux and OS | Processes: fork, life cycle and states, threads, zombie against orphan, ending a process and its children | none | First-hand 2024-2026; Older or undated report | 4 | linux#process; linux#zombie; linux#typels; sup-osbasics | Covered |
| B128 | Linux and OS | CPU scheduling and context switching | none | First-hand 2024-2026; Vendor or compiled list | 2 | sup-osbasics; os-11 | Covered |
| B129 | Linux and OS | Deadlock and its conditions | Intermittent | Vendor or compiled list | 1 | sup-osbasics | Covered |
| B130 | Linux and OS | Free space but a file cannot be created: inodes | Works here, fails there | First-hand 2024-2026; Older or undated report | 3 | linux#full; linux#sc-inodes; sup-linux (Check yourself) | Covered |
| B131 | Linux and OS | A disk is filling up, or the server runs out of storage: find the process (du, lsof, /proc) | none | First-hand 2024-2026; Older or undated report | 4 | linux#full; linux#sc-full; sup-linux | Covered |
| B132 | Linux and OS | Add a disk to a Linux VM and make it survive a reboot (partitions, fstab) | none | First-hand 2024-2026; Older or undated report | 3 | linux#newdisk; linux#fstab; linux#ebs; linux#sc-volume | Covered |
| B133 | Linux and OS | What is LVM? | none | First-hand 2024-2026; Older or undated report | 2 | linux#lvm | Shallow |
| B134 | Linux and OS | File sharing over NFS or SMB is slow | Intermittent | First-hand 2024-2026; Older or undated report | 2 | linux#sc-hang; os-02 | Shallow |
| B135 | Linux and OS | Which commands show and set file permissions? What does chmod 777 mean? | none | First-hand 2024-2026; Older or undated report | 3 | linux#perms; lin-38 | Covered |
| B136 | Linux and OS | A new user cannot open a folder that others can open | Works here, fails there | First-hand 2024-2026 | 1 | linux#perms; linux#users; linux#sc-denied; linux#sc-nocreate | Covered |
| B137 | Linux and OS | Hard links against soft links | none | Older or undated report | 1 | linux#links | Covered |
| B138 | Linux and OS | Runlevels and systemd targets | none | Older or undated report | 1 | linux#systemd | Covered |
| B139 | Linux and OS | What is on the first line of a shell script, and what does it tell the system? | none | Older or undated report | 1 | linux#script; dkr-04 | Covered |
| B140 | Linux and OS | Pick a Linux topic and tell me everything about it | none | Older or undated report | 1 | support#r-ladder; network#openq | Covered |
| B141 | Linux and OS | SSH fails to a healthy server (refused, timed out, publickey) | Works here, fails there | First-hand 2024-2026; Older or undated report | 5 | linux#sc-timeout; linux#sc-refused; linux#sc-pubkey; linux#pubkey; network#nsc-2 | Covered |
| B142 | Linux and OS | A user cannot log in to a Linux server | Works here, fails there | First-hand 2024-2026; Older or undated report | 2 | linux#pubkey; linux#sc-locked; linux#users | Covered |
| B143 | Linux and OS | An EC2 instance is unreachable and fails its status checks | none | First-hand 2024-2026; Vendor or compiled list | 2 | linux#checks; linux#sc-check | Covered |
| B144 | Linux and OS | A round of command recall: find and delete files; top, free, du, df, lsof, systemctl, tcpdump, netstat, nslookup | none | First-hand 2024-2026; Older or undated report | 5 | sup-linux; linux topics; network#ss; network#dig; lin-* | Covered |
| B145 | Linux and OS | Windows crashes and blue screens | none | First-hand 2024-2026 | 1 | sup-osbasics (Windows) | Shallow |
| B146 | Linux and OS | Windows administration: Active Directory and OUs, Group Policy, registry, Sysprep, Event Viewer, NTFS, Kerberos | none | Older or undated report; Vendor or compiled list | 4 | sup-osbasics; os-20; devops#windows | Shallow |
| B147 | Linux and OS | Remote Desktop to a Windows instance fails | Works here, fails there | Older or undated report; Vendor or compiled list | 2 | net-30; sup-net | Shallow |
| B148 | Linux and OS | The device is overheating | none | Older or undated report | 1 | none | Missing |
| B149 | Linux and OS | Where do the operating system and the browser keep cache files? | none | Vendor or compiled list | 1 | none | Missing |
| B150 | Troubleshooting | Describe your troubleshooting process (networking, or in general) | none | First-hand 2024-2026; Older or undated report | 3 | support#r-broken; network#deeper; sup-dep-core | Covered |
| B151 | Troubleshooting | A client says their website is down. Follow-up: you are the only one on duty | Partial | Older or undated report | 3 | network#down; network#nsc-4; incident#inc-lead | Covered |
| B152 | Troubleshooting | How do you respond to a production-down environment? | Partial | First-hand 2024-2026; Older or undated report | 2 | incident#inc-lead; incident#inc-sev; incident#inc-update | Covered |
| B153 | Troubleshooting | Prioritize three high-severity tickets: an outage, a security issue and a deployment issue | none | Vendor or compiled list | 1 | support#u-queue | Covered |
| B154 | Troubleshooting | A customer blames the application for a DNS mistake, or gives wrong information that you must verify | Works here, fails there | Older or undated report | 1 | support#u-idea; network#nsc-19 | Covered |
| B155 | Troubleshooting | A server cannot reach its database | Works here, fails there | Older or undated report | 1 | linux#sc-db; network#nsc-9; db#cantconnect | Covered |
| B156 | Troubleshooting | Questions that go deeper until you cannot answer | none | First-hand 2024-2026; Older or undated report | 2 | support#r-ladder; network#limit | Covered |
| B157 | Troubleshooting | Resume claims checked by exact names and exact syntax | none | First-hand 2024-2026 | 1 | support#y-resume; network#stories | Covered |
| B158 | Troubleshooting | Explain your latest automation, then how you would improve it now | none | First-hand 2024-2026; Older or undated report | 2 | support#y-resume | Covered |
| B159 | Troubleshooting | Architect-level questions: WAF and Shield, compliance checks, cross-Region disaster recovery | none | Vendor or compiled list | 1 | incident#res-dr; incident#res-area; design guide | Covered |
| B160 | Scripting | Work through a log file: pull out error codes and count them, then script it (grep, awk, sed, sort, uniq) | none | First-hand 2024-2026; Older or undated report | 2 | web#code-logs; linux#textlogs; devops#script; support#t-count | Covered |
| B161 | Scripting | Write a shell script that lists the 10 folders using the most space | none | Older or undated report | 1 | linux#full; linux#sc-full | Covered |
| B162 | Scripting | One easy coding problem in any language (arrays, strings) | none | First-hand 2024-2026; Older or undated report | 3 | devops#coding; web#code-write; support#r-code | Covered |
| B163 | Scripting | PowerShell basics: read a file, filter with Where | none | Older or undated report | 1 | devops#windows | Shallow |
| B164 | Data | Name Spark actions and transformations | none | Older or undated report | 1 | sup-spark; sup-bd; spk-* | Covered |
| B165 | Data | Dataset against DataFrame against RDD | none | Older or undated report | 2 | sup-spark (one line); had-14 | Shallow |
| B166 | Data | How does Spark work: driver against executor, and what happens after you submit a job? | none | Older or undated report | 3 | sup-spark; sup-bd; spk-07; spk-08 | Covered |
| B167 | Data | Spark deploy modes: client against cluster | none | Older or undated report | 1 | sup-spark; spk-07; spk-08 | Covered |
| B168 | Data | Spark parallelism; repartition, partitionBy and coalesce | none | Older or undated report | 1 | sup-spark; sup-bd (Check yourself) | Covered |
| B169 | Data | Explain broadcasting in Spark in detail (the concept) | none | Older or undated report | 1 | sup-spark (Check yourself) | Covered |
| B170 | Data | Merge on Read against Copy on Write (table formats) | none | Older or undated report | 1 | none | Missing |
| B171 | Data | What is big data, the 3 Vs, and the big data life cycle? | none | Older or undated report | 2 | none | Missing |
| B172 | Data | HDFS: the NameNode, and the write path with a replication factor of 3 | none | Older or undated report | 3 | sup-hadoop; had-01; bd-11 | Covered |
| B173 | Data | A node fails with replication factor 3; the factor is lowered to 2; which command finds lost replicas | Partial | Older or undated report | 2 | sup-hadoop; had-05; bd-18 | Covered |
| B174 | Data | How does YARN work, and which tools monitor it? | none | Older or undated report | 1 | sup-hadoop (Check yourself); had-10 | Covered |
| B175 | Data | MapReduce: its steps, MapReduce 1 against 2, and counting words with Hadoop | none | First-hand 2024-2026; Older or undated report | 4 | sup-hadoop (mentions); had-15 | Shallow |
| B176 | Data | A MapReduce job is slow, or a reduce phase is stuck for hours | Partial | Older or undated report | 2 | sup-hadoop; sup-spark (Spark only) | Shallow |
| B177 | Data | Data locality and the shuffle phase | none | Older or undated report | 1 | sup-spark (shuffle only) | Shallow |
| B178 | Data | Explain the Hadoop architecture in a phone screen | none | Older or undated report | 2 | sup-hadoop (Check yourself) | Covered |
| B179 | Data | Hive and bucketing | none | Older or undated report | 1 | sup-hadoop; bd-13 | Covered |
| B180 | Data | Kafka architecture; Kafka with ZooKeeper and split brain | none | First-hand 2024-2026; Older or undated report | 2 | sup-hadoop (one line); support#s-lag | Shallow |
| B181 | Data | Introduce Kinesis (producers, shards, consumers) | none | First-hand 2024-2026 | 1 | sup-an; strm-* | Covered |
| B182 | Data | Data warehouse against database | none | First-hand 2024-2026; Older or undated report | 2 | sup-db (one line); sup-an; db-33 | Shallow |
| B183 | Data | Basic Elasticsearch (OpenSearch) questions | none | Older or undated report | 1 | sup-an (Check yourself); support#s-flood | Covered |
| B184 | Data | Debug a failed streaming job | Intermittent | Older or undated report; AWS exam guide task | 2 | sup-an; web#lam-signs; strm-* | Covered |
| B185 | Data | Troubleshoot a failed Glue job or EMR step (DEA-C01 1.2.7, 3.3.6) | Partial | AWS exam guide task; AWS troubleshooting page | 3 | sup-bd (Check yourself); sup-an | Covered |
| B186 | Data | Data skew (DEA-C01 3.4.5) | Intermittent | AWS exam guide task | 1 | sup-spark (Check yourself) | Covered |
| B187 | Data | Athena: new partitions return no rows, partition schema mismatch | Works here, fails there | AWS exam guide task; AWS troubleshooting page | 2 | sup-an (Check yourself); sup-hadoop | Covered |
| B188 | Data | Lake Formation permissions block a query that IAM allows (DEA-C01 4.2.4) | Works here, fails there | AWS exam guide task | 1 | an-34; sup-an | Shallow |
| B189 | Data | EMR and Spark errors: container killed by YARN, exit code 137, FetchFailed, maxResultSize, no space left | Partial, intermittent | AWS troubleshooting page | 1 | sup-spark (Check yourself); sup-bd; spk-20; spk-22 | Covered |
| B190 | Databases | Database migration, and how to troubleshoot problems during it | Partial | Older or undated report | 1 | db#migrate | Covered |
| B191 | Databases | Isolation levels and how they work | none | Older or undated report | 1 | db#isolation | Covered |
| B192 | Databases | PostgreSQL vacuuming | none | Older or undated report | 1 | db#vacuum | Covered |
| B193 | Databases | Troubleshoot an Oracle database on a server | none | Older or undated report | 1 | db#slowcase; db#names | Covered |
| B194 | Databases | SQL Server indexes, including their downsides | none | Older or undated report | 1 | db#indexes | Covered |
| B195 | Databases | Database deadlocks | Intermittent | Older or undated report | 1 | db#deadlock; sup-osbasics | Covered |
| B196 | Databases | DELETE against TRUNCATE; primary, unique and foreign keys | none | Older or undated report | 2 | db#keys; db-59 | Shallow |
| B197 | Databases | SQL against NoSQL, and the trade-off | none | Older or undated report | 3 | web#code-sql; db#dbtypes; db-32 | Covered |
| B198 | Databases | Resume check: write the exact SQL behind an aggregation you optimized | none | First-hand 2024-2026 | 1 | web#code-sql; db#grouping | Covered |
| B199 | Databases | MySQL replication | none | Older or undated report | 1 | db#replica; db#lag | Covered |
| B200 | Databases | RDS: cannot connect, storage full, a static parameter that needs a reboot, too many connections | Works here, fails there | AWS troubleshooting page | 1 | db#cantconnect; db#pool; web#rds-conn; sup-db (Check yourself) | Covered |
| B201 | AI and ML | A SageMaker endpoint fails to start or answer (the container must answer /ping on port 8080) | Works here, fails there | AWS troubleshooting page; AWS exam guide task | 2 | sup-ml | Shallow |
| B202 | AI and ML | Bedrock calls fail: 403, 429, 503 and model access | Intermittent | AWS troubleshooting page | 1 | sup-ml (Check yourself) | Covered |
| B203 | AI and ML | Model basics: overfitting, metrics, data splits | none | AWS exam guide task | 2 | sup-ml (Check yourself); ml-* | Covered |
| B204 | AI and ML | RAG against fine-tuning | none | AWS exam guide task | 1 | sup-ml (Check yourself) | Covered |

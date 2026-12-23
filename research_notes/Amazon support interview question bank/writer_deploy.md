# Hand-over: Deployment follow-up chains (writer "deploy"), 2026-12-23

Written for research/43 (the Amazon question gap audit), for the Deployment area of the AWS Support Engineer II technical interviews. This note lists what was added, where it is shown, what was checked, and what looks wrong elsewhere on the site. No site text mentions the candidate, a recruiter, the online assessment or another candidate's work.

## Files

- `site/data/guide/support-chains-deploy.js`: 11 guide sections, 38 chains, 97 follow-ups. Each section starts with an "In one minute" list of its More important points and a "Read first" line that links existing texts by their titles. Each chain is one h3 with a tag, an opening question, a "Say it in 60 seconds" answer, 2 to 4 follow-ups in `details.model` boxes (each with the check or command), a Key terms line (3 to 6 terms) and a Sources line.
- `site/data/q/chains-deploy.js`: 18 quiz questions, chd-01 to chd-18, roles support, imp more (9) or less (9). Most are symptoms to diagnose.
- `site/data/subjects.js`: 8 one-line edits (below).
- `site/data/picks.js`: rebuilt with `node tools/subject-picks.js`.
- The generator is outside the repository (a scratch folder); the two data files are the source of truth now. Edit them directly.

## Bank coverage (rows from `bank_scores_before.md` that the coordinator assigned)

| bank | topic | chain (section) |
|---|---|---|
| B002 | Configuration management, how Ansible connects | "How Ansible reaches a server" and "Change 1,000 servers safely" (sup-chd-config) |
| B031 | CodeDeploy hook script fails or times out | "A hook script fails or hangs" (sup-chd-pipeline): background process and the /dev/null redirect, ApplicationStop from the last revision, DownloadBundle, AllowTraffic |
| B032 | CodeDeploy agent not running or not reporting | "The agent is not running or not reporting" (sup-chd-pipeline) |
| B037 | EKS Unauthorized, Pod AccessDenied | "Unauthorized versus forbidden" and "A Pod gets AccessDenied from AWS" (sup-chd-eks): access entries, aws-auth, IRSA, Pod Identity |
| B038 | EKS nodes do not join or are NotReady | "New EKS nodes do not join, or show NotReady" (sup-chd-eks) |
| B024 | DELETE_FAILED | "A stack that cannot be deleted" (sup-chd-cfn) |
| B025 | Custom resource that never answers | "A custom resource that never answers" (sup-chd-cfn) |
| B027 | "Already exists", custom-named resource needs replacement | "Replacements and "already exists"" (sup-chd-cfn2) |
| B028 | Drift detection | "Find changes made by hand" (sup-chd-cfn2) |
| B029 | Nested stack stuck, dependency error | "Nested stacks and dependency errors" (sup-chd-cfn) |
| B040 | Subnet runs out of IP addresses during a deployment | "A subnet runs out of IP addresses during a deployment" (sup-chd-ecs): ECS awsvpc, EKS VPC CNI, prefix delegation, custom networking, cluster subnets |
| B043 | Deploy with SAM, SAM deployment fails | "Deploy with SAM, and a SAM deployment that fails" (sup-chd-cfn2) |
| B047 | Alarms, EventBridge and Config rules that detect and fix | "Find and fix a bad state automatically" (sup-chd-auto) |
| B015 | Intermittent latency between microservices on EKS | "Slow calls between services on EKS, only sometimes" (sup-chd-k8s) |
| B016 | Find the mistake in a CloudFormation or Terraform snippet | "Find the mistake in a Terraform snippet" (sup-chd-terraform) and "Find the mistake in a CloudFormation snippet" (sup-chd-cfn2), snippets in `<pre>` |
| B017 | IaC for many teams | "Infrastructure as code for many teams" (sup-chd-terraform): modules, state per team, workspaces, remote state, StackSets |

Every assigned row has at least one chain with an opening question and 2 or more follow-ups. The other 22 chains were planned before the coordinator's list and are kept.

## Sections and chains

### sup-chd-release: "Release strategies: follow-up chains" (order 16.1, topics deploy, shown by subject release)

| chain | opening question | follow-ups | tag | bank |
|---|---|---|---|---|
| Choose a release strategy | A customer runs a web app on EC2 instances behind a load balancer. They ask which release strategy to use. What do you ask, and what do you suggest? | 3 (When does blue/green not help?; Who decides that a canary is bad?; Show me a 10 percent canary for a Lambda function.) | More important |  |
| Ship a new AMI with no downtime | A customer has an Auto Scaling group behind an Application Load Balancer. They built a new AMI with a security patch. How do they roll it out with no downtime? | 3 (The refresh has made no progress for an hour. What do you check?; Users get 502 errors during each batch. Why?; Halfway through, the error rate goes up. Can you go back?) | More important |  |
| Roll back after a database migration | A release ran a database migration, and the new code is broken. The customer wants to roll back right now. What do you tell them? | 2 (They choose to restore RDS to a point in time. What should they expect?; Does a CodeDeploy rollback undo what the scripts did?) | More important |  |

### sup-chd-config: "Configuration management: follow-up chains" (order 16.6, topics deploy, shown by subject terraform)

| chain | opening question | follow-ups | tag | bank |
|---|---|---|---|---|
| How Ansible reaches a server | What is configuration management, and how does Ansible connect to the servers it manages? | 3 (A new host fails with a host key error, and the CI job hangs. Why?; Their servers are in private subnets with no SSH open. Can Ansible still reach them?; The playbook works on most hosts but fails with "Permission denied" on one task.) | More important | B002 |
| Change 1,000 servers safely | A customer must install the same package and setting on 1,000 Linux servers on EC2. How would you do it, and how do you stop one mistake from reaching all of them? | 3 (How exactly do you limit how far a mistake spreads?; Ten hosts show UNREACHABLE, not failed. What is the difference?; A month later, how do you find servers that drifted?) | More important | B002 |
| A change made by hand disappears | An engineer fixed a setting by hand on a server. Within half an hour, the old setting was back. What happened? | 2 (How do you prove which tool did it?; The fix is urgent, and the code review takes a day. What now?) | Less important |  |

### sup-chd-auto: "Detect a bad state and fix it automatically: a follow-up chain" (order 27.5, topics deployops, shown by subject watch)

| chain | opening question | follow-ups | tag | bank |
|---|---|---|---|---|
| Find and fix a bad state automatically | A customer wants security groups that open SSH to the whole internet to be closed automatically, and a server that fails its health check to be recovered. How would you build it? | 3 (The automatic remediation keeps failing. What do you check?; Can automatic remediation do harm?; The alarm went to ALARM, the reboot did not help, and nothing else happened. Why?) | More important | B047 |

### sup-chd-terraform: "Terraform: follow-up chains" (order 18.1, topics iac, shown by subject terraform)

| chain | opening question | follow-ups | tag | bank |
|---|---|---|---|---|
| A CI runner was killed during apply | A CI runner was killed in the middle of terraform apply. The next pipeline run fails. Walk me through the recovery. | 3 (The plan wants to create a bucket that already exists. What do you do?; One resource is marked tainted. What does that mean, and what do you do?; Why does Terraform not just roll back?) | More important |  |
| Error acquiring the state lock | A customer's terraform plan fails with "Error acquiring the state lock". What do you do? | 3 (They lock with S3 and a DynamoDB table. Is that still right?; After the switch, they get AccessDenied on a .tflock object. Why?; Who should be able to read that bucket?) | More important |  |
| The plan will replace the production database | A customer's plan says it will destroy and recreate their production RDS database. They only wanted to turn on encryption. What do you tell them? | 3 (How do they get an encrypted database?; Another plan replaces a resource only because someone renamed it in the code. What then?; With prevent_destroy set, are they fully safe?) | More important |  |
| Terraform keeps reverting a security group | Every apply removes a security group rule, and the operations team keeps adding it again by hand. How do you sort this out? | 2 (How would you catch drift before someone else does?; Can they use -refresh=false or -target to make it faster?) | Less important |  |
| Find the mistake in a Terraform snippet | Here is a short Terraform file. The team removed "ben" from the list, and the plan wants to change two users, not remove one. What is the mistake? | 2 (They switch to for_each, and now the plan wants to destroy all three users and create them again. Why, and how do you avoid it?; terraform init fails on this backend block. Why?) | More important | B016 |
| Infrastructure as code for many teams | Twenty teams will use Terraform on AWS. How would you organize the code and the state so that one team cannot break another? | 4 (Why not one Terraform workspace per team?; Why not read the other team's outputs with terraform_remote_state?; How do you stop one module change from breaking all twenty teams?; They use CloudFormation instead, and the same stack must go to 50 accounts. How?) | More important | B017 |

### sup-chd-cfn: "CloudFormation stuck states: follow-up chains" (order 19.1, topics iac, shown by subject cfn)

| chain | opening question | follow-ups | tag | bank |
|---|---|---|---|---|
| Did not receive the required number of signals | A customer's stack ends in ROLLBACK_COMPLETE. The event for an EC2 instance says it did not receive the required number of signals. How do you find the cause? | 3 (How do you tell a failure signal from a timeout?; It is an Auto Scaling group of 4 instances, and only one failed. Why did the whole resource fail?; Why not set the timeout to 12 hours, to be safe?) | More important |  |
| UPDATE_ROLLBACK_FAILED | A stack update failed, and then the rollback failed too. The stack is in UPDATE_ROLLBACK_FAILED, and the customer wants to deploy a fix now. What do you do? | 3 (Can they just create a change set with the fix?; The failed resource is inside a nested stack. Where do you run the command?; How do you keep this from happening again?) | More important |  |
| A stack that cannot be deleted | A customer deletes a stack, and it ends in DELETE_FAILED. How do you work through it? | 3 (The reason says the security group has a dependent object. The stack had a Lambda function in a VPC.; Why would that interface never go away?; Can't they just retain the resource, or force the delete?) | More important | B024 |
| A custom resource that never answers | A stack has been in CREATE_IN_PROGRESS for 50 minutes, waiting on a custom resource backed by a Lambda function. Why, and what can they do? | 2 (The create failed, and now the rollback is stuck too. Why?; Why did an update call Delete on the old resource?) | More important | B025 |
| Nested stacks and dependency errors | A template fails with a circular dependency between two security groups. What does that mean, and how do you fix it? | 2 (A nested stack update fails, and the parent only says that the nested stack failed. Where is the real error?; A nested stack has been stuck in UPDATE_COMPLETE_CLEANUP_IN_PROGRESS for hours. What happened?) | More important | B029 |

### sup-chd-cfn2: "CloudFormation changes, SAM and templates: follow-up chains" (order 19.2, topics iac, shown by subject cfn)

| chain | opening question | follow-ups | tag | bank |
|---|---|---|---|---|
| Find changes made by hand | How do you find out whether someone changed a stack's resources by hand, and what do you do about it? | 2 (Drift says IN_SYNC, but the console shows a different value. How?; Why does drift matter beyond tidiness?) | More important | B028 |
| Replacements and "already exists" | A customer wants to know before an update whether CloudFormation will replace a resource, such as a database. How do they find out, and how do they stop it? | 3 (A create fails because a bucket with that name already exists. What are the choices?; The change set looked fine, but the update still failed. Why?; The stack policy blocks a change they really need. What now?) | More important | B027 |
| Find the mistake in a CloudFormation snippet | This template fails when it creates the function. What is the mistake? | 2 (And in this one, the security group is not found. Why?; The team removed an output from the network stack, and the update failed. Why?) | More important | B016 |
| Deploy with SAM, and a SAM deployment that fails | How do you deploy a serverless app with AWS SAM, and what do you check when sam deploy fails? | 2 (They use a gradual deployment, and every release rolls back. What do you check?; They want a review step before production changes. How?) | More important | B043 |

### sup-chd-pipeline: "CodeBuild and CodeDeploy: follow-up chains" (order 21.1, topics cicd, shown by subject pipeline)

| chain | opening question | follow-ups | tag | bank |
|---|---|---|---|---|
| A build breaks with no code change | A CodeBuild project built fine yesterday. Today it fails, and nobody changed the code. How do you find the cause? | 3 (The log says a Parameter Store parameter could not be read. What do you check?; A variable set in one command is empty in the next one. Why?; The build does not even start: BUILD_CONTAINER_UNABLE_TO_PULL_IMAGE.) | More important |  |
| A hook script fails or hangs | A CodeDeploy deployment to EC2 fails at a lifecycle event on one instance. How do you work through it? | 3 (AfterInstall starts the app in the background, and the event waits for an hour, then fails. Why?; DownloadBundle fails with "UnknownError: not opened for reading".; A blue/green deployment fails at AllowTraffic, and the deployment logs show no error.) | More important | B031 |
| The agent is not running or not reporting | A deployment fails with HEALTH_CONSTRAINTS. On every instance, all lifecycle events show Skipped. Where do you look? | 2 (The instances are in a private subnet with no NAT. They added a CodeDeploy endpoint, but it still fails.; They fixed the instance profile, but nothing changed. Why?) | More important | B032 |
| Old code on new instances | A CodeDeploy deployment to an Auto Scaling group succeeded, but two instances still run the old version. How? | 2 (New instances keep being launched and terminated. Why?; They install the agent with cfn-init. In what order must things happen?) | Less important |  |

### sup-chd-ecs: "ECS and container IP addresses: follow-up chains" (order 24.1, topics containers, shown by subject ecs-eks)

| chain | opening question | follow-ups | tag | bank |
|---|---|---|---|---|
| Fargate tasks stop after a few seconds | A customer's Fargate service starts tasks, and each one stops after a few seconds. How do you find out why? | 3 (CannotPullContainerError with a timeout, in a private subnet.; The same error, but in a public subnet.; The error says the image reference could not be resolved, and the tag is latest.) | More important |  |
| Unable to place a task | An ECS service on EC2 instances shows the event "unable to place a task because no container instance met all of its requirements". What do you check? | 2 (How does the deployment circuit breaker decide to stop?; The rollback fails too. What does that tell you?) | More important |  |
| A subnet runs out of IP addresses during a deployment | During a deployment, new ECS tasks in awsvpc mode, or new EKS Pods, cannot start, and the errors mention IP addresses. What is happening, and what do you do? | 3 (On EKS, the subnet has free addresses on paper, but the nodes hold many unused ones. Why?; What are the longer-term choices on EKS?; The EKS cluster upgrade fails, and so does the deployment. Can the same cause hit the control plane?) | More important | B040 |

### sup-chd-eks: "EKS access and nodes: follow-up chains" (order 24.2, topics containers, shown by subject ecs-eks)

| chain | opening question | follow-ups | tag | bank |
|---|---|---|---|---|
| New EKS nodes do not join, or show NotReady | A customer added a node group to an EKS cluster. The EC2 instances run, but they never appear in kubectl get nodes. What do you check? | 3 (What do you look at on the node itself?; The node joined, but it shows NotReady. Why?; Someone broke the aws-auth ConfigMap, and now nobody can use kubectl. How do you get back in?) | More important | B038 |
| Unauthorized versus forbidden | Two engineers use the same EKS cluster. One gets "error: You must be logged in to the server (Unauthorized)". The other gets "forbidden". What does each mean, and how do you fix them? | 3 (The role has an access entry, but it was deleted and recreated with the same name. Now it gets Unauthorized.; Can they turn off access entries and go back to aws-auth?; The entry lists a Kubernetes group, but the user is still forbidden.) | More important | B037 |
| A Pod gets AccessDenied from AWS | An app in an EKS Pod calls S3 and gets AccessDenied. The IAM role for the app allows s3:GetObject. What do you check? | 3 (With IRSA, the error says the role cannot be assumed with web identity. What is wrong?; Why does the Pod get the node's role, and why is that a risk?; IRSA or Pod Identity: which would you suggest, and when can Pod Identity not be used?) | More important | B037 |

### sup-chd-docker: "Docker: follow-up chains" (order 32.1, topics docker, shown by subject docker)

| chain | opening question | follow-ups | tag | bank |
|---|---|---|---|---|
| A container versus a virtual machine | Explain to a customer how a container is different from a virtual machine, and why that matters for security. | 2 (Which namespaces are there?; What happens when a container goes over its CPU limit, and over its memory limit?) | More important |  |
| Bridge, host and none | What are Docker's bridge, host and none network modes, and when would you use each? | 2 (They published a database port. The firewall (ufw) should block it, but it is open from outside. Why?; Two containers on the default bridge cannot reach each other by name.) | More important |  |
| Containers that keep stopping | A customer runs seven containers on one EC2 instance. Two of them keep stopping. How do you find out why? | 2 (Exit code 137, but OOMKilled is false. What else kills a container?; Should they just remove the memory limit?) | More important |  |

### sup-chd-k8s: "Kubernetes: follow-up chains" (order 33.1, topics k8s, shown by subject k8s)

| chain | opening question | follow-ups | tag | bank |
|---|---|---|---|---|
| The parts of a Kubernetes cluster | Walk me through the parts of a Kubernetes cluster, and say which ones AWS runs for you in EKS. | 2 (How does the scheduler pick a node?; kubectl works, but new Pods are never scheduled and failed Pods are not replaced. What is wrong?) | More important |  |
| A rollout stuck halfway | A customer changed a Deployment's image 15 minutes ago. Half of the Pods are new, half are old, and nothing moves. What is happening, and what do they do? | 2 (How far back can they go, and what counts as a new revision?; The cluster has no room for even one extra Pod. How do they update?) | More important |  |
| Slow calls between services on EKS, only sometimes | On EKS, calls from one service to another are usually fast, but sometimes take several seconds. How do you find the cause? | 2 (How do you prove it is DNS, and what do you change?; How do you prove CPU throttling?) | More important | B015 |

## Quiz questions (`site/data/q/chains-deploy.js`)

Each has 4 options, a reason for every wrong option, and one https primary source in `s`. chd-05 has an exhibit (`x`) with two user data lines.

| id | t | imp | the symptom | attached to |
|---|---|---|---|---|
| chd-01 | iac | less | A CloudFormation stack has an S3 bucket. The template does not set versioning. Someone turned on versioning in the console. Drift detection reports th... | cfn (find) |
| chd-02 | iac | less | A CloudFormation stack has waited 55 minutes on a Lambda-backed custom resource. The function's log shows that it did its work and returned without an... | cfn (find) |
| chd-03 | iac | more | A CloudFormation stack delete fails: the security group "has a dependent object". The stack had a Lambda function in a VPC, which the same delete remo... | cfn (find) |
| chd-04 | iac | less | A root CloudFormation stack is in UPDATE_ROLLBACK_FAILED. The resource that cannot roll back is a queue with the logical ID Queue, inside a nested sta... | cfn (find) |
| chd-05 | iac | more | An EC2 instance in a CloudFormation stack has a CreationPolicy with a 15-minute timeout. Its user data ends with the two lines shown. The stack event ... | cfn (find) |
| chd-06 | iac | more | A CI job running terraform apply was killed. The next run fails with "Error acquiring the state lock", and the Lock Info shows the killed job as the h... | terraform (rest iac) |
| chd-07 | iac | less | After a failed apply, terraform plan says it will replace a database instance that is marked tainted. You checked the database: it runs, it has its da... | terraform (rest iac) |
| chd-08 | cicd | more | A CodeDeploy in-place deployment fails in the Install event: "The deployment failed because a specified file already exists at this location: /var/www... | pipeline (rest cicd) |
| chd-09 | cicd | less | A CodeDeploy deployment of version 2 to an Auto Scaling group succeeded. Two instances that Auto Scaling started during the deployment still run versi... | compute (find Auto Scaling) |
| chd-10 | cicd | less | EC2 instances are in a private subnet with no NAT gateway. The team added an interface endpoint for com.amazonaws.us-east-1.codedeploy and an S3 gatew... | pipeline (rest cicd) |
| chd-11 | containers | more | An EKS cluster's authentication mode is API. An admin added a new team role to the aws-auth ConfigMap, but the team's kubectl calls get Unauthorized. ... | ecs-eks (q list; net-run also picks it) |
| chd-12 | containers | more | An EKS access entry for a role lists the Kubernetes group dev-readers, and no access policy is associated. kubectl get pods -n dev returns forbidden f... | ecs-eks (q list; net-run also picks it) |
| chd-13 | docker | more | A developer runs docker run --network host -p 8080:80 nginx. On the host, curl localhost:8080 fails, but curl localhost:80 works. Why? | docker (all) |
| chd-14 | docker | less | On an Ubuntu server, ufw denies all incoming traffic except SSH. A Postgres container runs with -p 5432:5432, and a scan from the internet shows port ... | docker (all) |
| chd-15 | docker | more | Inside a container, ps shows the app as process 1. On the host, ps shows the same app as process 48211. Which kernel feature explains this? | docker (all) |
| chd-16 | docker | more | A container started with -m 512m exits with code 137. docker inspect shows OOMKilled: true. The host has 30 GB of free memory. What happened? | docker (all) |
| chd-17 | deploy | less | An Ansible play runs with serial: 10 and max_fail_percentage: 20. In the first group of 10 hosts, a task fails on 2 hosts. What does Ansible do? | terraform (q list) |
| chd-18 | iac | less | A team deploys a Lambda function with AWS SAM: AutoPublishAlias live and a DeploymentPreference of Canary10Percent10Minutes. During a bad release, eve... | release (find canary) |

## Subject edits (`site/data/subjects.js`, one line each)

| subject | change |
|---|---|
| release | deeper `sup-dep-compare` became `sup-dep-compare sup-chd-release` |
| terraform | deeper became `sup-dep-terraform sup-chd-terraform sup-chd-config`; added `q: 'chd-17'` (the Ansible question has topic deploy, which no subject picked) |
| cfn | added `deeper: 'sup-chd-cfn sup-chd-cfn2'` (it had no deeper field) |
| pipeline | appended `sup-chd-pipeline` to deeper |
| ecs-eks | deeper became `sup-dep-eks sup-chd-ecs sup-chd-eks`; added `q: 'chd-11 chd-12'` (only net-run picked them) |
| docker | deeper became `dev-docker sup-chd-docker` |
| k8s | deeper became `dev-k8s sup-chd-k8s` |
| watch | added `deeper: 'sup-chd-auto'` (it had no deeper field) |

Configuration management sits on the terraform subject because that subject already reads the Ansible topic (devops#ansible). All 11 sections and all 18 questions are shown by a subject; the pages were checked in the browser (served with a scratch answer log, no answers recorded).

## Facts checked, with sources

Every fact in the chains was checked against the page in its Sources line. The main ones:

- Terraform: partial apply and no rollback, -parallelism 10 (developer.hashicorp.com/terraform/cli/commands/apply); tainted, untaint, -replace (cli/commands/untaint, cli/commands/plan); import block and `plan -generate-config-out` (language/import); state locking and force-unlock (language/state/locking); S3 backend `use_lockfile`, DynamoDB locking deprecated (language/backend/s3); sensitive values still in state, ephemeral (1.10) and write-only (1.11) (language/state/sensitive-data); prevent_destroy and ignore_changes (language/meta-arguments/lifecycle); moved blocks (language/modules/develop/refactoring); for_each when values cannot come from an index (language/meta-arguments/count); a backend block cannot use variables, use -backend-config (language/backend); workspaces are "not a suitable isolation mechanism" (cli/workspaces); terraform_remote_state needs the whole state snapshot (language/state/remote-state-data); module `version` works only for registry modules, Git uses `ref` (language/modules/sources).
- CloudFormation: change sets do not guarantee success; ContinueUpdateRollback and NestedStackName.ResourceLogicalID run on the root; cfn-signal `-e $?`, CreationPolicy; custom resources wait for the ResponseURL, 3600 s default with ServiceTimeout; drift compares only properties set explicitly; drift-aware change sets; stack policies; DELETE_FAILED causes, RetainResources, FORCE_DELETE_STACK, termination protection on the root; Lambda Hyperplane ENIs removed up to 20 minutes after the function (Lambda VPC page); exports cannot be deleted while imported, list-imports; resource import, IaC generator, pre-deployment validation "Resource name conflict"; nested stacks stuck in *_CLEANUP_IN_PROGRESS need AWS Support; two security groups that reference each other need separate SecurityGroupIngress resources; Ref on a security group returns the ID only when VpcId is set; IAM role Ref returns the name, GetAtt Arn the ARN; StackSets concurrency and failure tolerance. Sources: the CloudFormation troubleshooting, change set, drift, stack policy, custom resource, cfn-signal, import, outputs, AWS::EC2::SecurityGroup, AWS::IAM::Role and StackSets pages of the CloudFormation User Guide and Template Reference.
- SAM: `sam deploy --guided` writes samconfig.toml; change set then deploy; CAPABILITY_IAM and CAPABILITY_NAMED_IAM; --no-execute-changeset; --fail-on-empty-changeset is the default; gradual deployment on an alias with hooks that must report within one hour (SAM Developer Guide: sam deploy reference, automating-updates-to-serverless-apps).
- CodeBuild (troubleshooting page): parameters need ssm:GetParameters, a CodeBuild-generated role allows only names starting with /CodeBuild/, the error is "Parameter does not exist" in DOWNLOAD_SOURCE; buildspec 0.1 runs each command in its own shell, use 0.2, `&&` or a script; BUILD_CONTAINER_UNABLE_TO_PULL_IMAGE: image larger than the compute type's disk, no ECR permission, image in another Region, private registry in a VPC without internet access, Docker Hub toomanyrequests.
- CodeDeploy (troubleshooting-deployments, reference-appspec-file-structure-hooks, vpc-endpoints, integrations-aws-auto-scaling): the `> /dev/null 2> /dev/null < /dev/null &` redirect, a bare & can wait up to the one-hour default; ApplicationStop, BeforeBlockTraffic and AfterBlockTraffic run from the last successful deployment, --ignore-application-stop-failures; DownloadBundle "UnknownError: not opened for reading" causes, wire logging off afterwards because of log size and sensitive data; AllowTraffic with no log means load balancer health checks; all events Skipped: agent, port 443, service role, :proxy_uri:, "Signature expired", memory or disk and max_revisions, instance profile then restart the instance; CommandPoller "Missing credentials"; "file already exists" with fail, overwrite or retain; hook timeout 3600 s default and maximum; codedeploy and codedeploy-commands-secure endpoints with :enable_auth_policy: true; scale-out during a deployment gets the previous revision, then a follow-on deployment that a deployment group setting can turn off; ScheduledActions suspension does not stop scaling policies; ABANDON and relaunch; several deployment groups on one Auto Scaling group can take an hour to time out; cfn-init order.
- ECS: stopped tasks show in the console for 1 hour, list-tasks and describe-tasks fields (stopped-task-errors); CannotPullContainerError, ECR needs ecr.api, ecr.dkr and an S3 gateway endpoint, logs endpoint for awslogs (vpc-endpoints page of ECR); assignPublicIp for Fargate in a public subnet; tags resolved to digests at deployment start, force new deployment resolves again (deployment-type-ecs); placement failure reasons: CPU, memory, ports, ENI attachment points, attributes (service-event-messages-list); circuit breaker stages, threshold 0.5 x desired rounded up, minimum 3, maximum 200, rollback to the last COMPLETED, rolling update only (deployment-circuit-breaker); awsvpc gives each task an ENI and IP, ENI trunking (task-networking-awsvpc, container-instance-eni).
- EKS: node join causes, NodeCreationFailure after 15 minutes, AWSSupport-TroubleshootEKSWorkerNode, log collector, "Container runtime network not ready" with Unauthorized, at least 6 (16 recommended) free IPs per cluster subnet, IP_NOT_AVAILABLE, InsufficientFreeAddresses (troubleshooting page); access entries, modes one way only, entries tied to the role's unique ID, groups need RBAC bindings, access policies such as AmazonEKSClusterAdminPolicy (access-entries, creating-access-entries, access-policies, grant-k8s-access); IRSA trust policy, annotation, environment variables AWS_ROLE_ARN and AWS_WEB_IDENTITY_TOKEN_FILE added by a webhook (associate-service-account-role, pod-configuration); Pod Identity trust principal pods.eks.amazonaws.com with sts:AssumeRole and sts:TagSession, agent, association, AWS_CONTAINER_AUTHORIZATION_TOKEN_FILE, Linux EC2 only, node role reachable if IMDS is not restricted (pod-identities, pod-id-association, pod-id-configure-pods, pod-id-role); VPC CNI warm ENI, WARM_IP_TARGET, MINIMUM_IP_TARGET, prefix delegation /28 on Nitro, InsufficientCidrBlocks and CIDR reservations, custom networking with 100.64.0.0/10 (cni-increase-ip-addresses, cni-custom-network, EKS best practices); control plane on at least two API server nodes in different AZs behind an NLB (EKS best practices, control plane); control plane log types off by default, /aws/eks/NAME/cluster, best effort (control-plane-logs).
- Kubernetes (kubernetes.io): 401 against 403, authentication and authorization pages; components; scheduler filtering and scoring with random tie-break; Deployment maxSurge and maxUnavailable 25 percent, rounding, progressDeadlineSeconds 600 with no automatic action, revisionHistoryLimit 10, only Pod template changes make a revision, both cannot be 0; CPU limits enforced by throttling, memory limits by the kernel.
- DNS on EKS: ndots 5 and search domains (EKS best practices, scale cluster services); 1024 packets per second per network interface to the Amazon DNS server, shared with other link-local traffic, cannot be raised (Amazon VPC DNS page); DNS throttled at the ENI, more CoreDNS replicas or NodeLocal DNSCache (EKS best practices, network performance).
- Docker (docs.docker.com) and Linux: eight namespace types (man7 namespaces); host network ignores -p with a warning, Docker Desktop 4.34; none gives only a loopback device; user-defined bridges resolve names, the default bridge does not; published ports bypass ufw, bind 127.0.0.1 or use DOCKER-USER; ports publish on 0.0.0.0 and [::] by default; docker stop sends SIGTERM then SIGKILL after 10 s on Linux; memory limit is hard, --oom-kill-disable only with -m; Fargate tasks do not share kernel, CPU, memory or ENI (Fargate security page).
- Ansible (docs.ansible.com): native OpenSSH by default with ControlPersist; connects as the control-node user unless remote_user or ansible_user is set; host key checking on by default; managed nodes need Python, not Ansible; Windows over SSH or WinRM; become; serial batches; max_fail_percentage must be exceeded, not equaled; --check --diff. Systems Manager: Run Command rate and error controls; State Manager associations run at once and then on their schedule; AWS-ApplyAnsiblePlaybooks.
- Auto remediation: AWS Config remediation with Systems Manager Automation documents, MaximumAutomaticAttempts 5 and RetryAttemptSeconds 60 by default, and "auto remediation can be initiated even for compliant resources" (Config remediation pages); EventBridge targets include Systems Manager Automation; CloudWatch alarms act only on a state change, except Auto Scaling actions, which repeat (CloudWatch alarm actions page).

Not stated, because no primary source was found or the source was blocked: sending a custom resource response by hand with curl (the re:Post page returned 403); the exact moment the CreationPolicy timer starts; a default value for WARM_ENI_TARGET (only "one extra ENI" is stated); the exact "No changes to deploy" text; an AutomationAssumeRole name.

## Existing site facts that look wrong

None found. These were compared with the primary sources and agree: sup-dep-cfn (the preserve option does not work for replacing updates), sup-dep-asg (health check grace period 300 s in the console, 0 from the CLI), devops#t-apply ("10 at a time" matches -parallelism 10), guide/support-deploy.js (stopped tasks visible only for a limited time), interview/network-topics-3.js (the codedeploy-commands-secure endpoint), interview/network-topics-1.js and q/netdeep.js (1,024 packets per second to the VPC resolver).

## check-data

`node tools/subject-picks.js`: "Wrote site/data/picks.js: 198 subjects, 1107 places, 169 KB."

`node check-data.js` ends with 5 problems, none in this writer's files or subject lines. They belong to other sessions working at the same time:

```
5 problems:
  data/interview/aieng-review.js: not listed in data/files.js, so no page loads it
  data/interview/aieng-sources.js: not listed in data/files.js, so no page loads it
  data/interview/analytics-sources.js: not listed in data/files.js, so no page loads it
  interview network: source codedeploy-agent-config is not used
  interview db: source pg_versions is not used
```

An earlier run in this session, before those files appeared, ended with 1 problem (`interview db: source pg_versions is not used`).

## Open items

- The tags (More or Less important) follow the bank scores and the deployment question reports; a low report count does not prove a topic is untested.
- The `when` minutes on each section are estimates.
- No research note was written for these chains; the sources are inline in each chain.

## Corrections after the second review, 2026-12-23

- sup-chd-cfn, "UPDATE_ROLLBACK_FAILED", Follow-up 2, and quiz chd-04: in ResourcesToSkip, NestedStackName is the nested stack's own name from its stack ID or ARN (such as WebInfra-Storage-Z2VKC706XKXT), not its logical ID in the parent template. A logical ID alone skips the nested stack resource itself, and only when that stack is in DELETE_IN_PROGRESS, DELETE_COMPLETE or DELETE_FAILED. The quiz key is now Root-Messaging-1A2B3C4D5E6F.Queue, and Messaging.Queue is a wrong option. Source: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-updating-stacks-continueupdaterollback.html
- sup-chd-ecs: describe-tasks returns stopped tasks for at least one hour, the same window as the console, so the CLI gives no extra time. Older failures need an EventBridge rule that keeps task state change events. Source: https://docs.aws.amazon.com/AmazonECS/latest/APIReference/API_DescribeTasks.html
- sup-chd-ecs, Follow-up 1: half the desired count, from 3 to 200, is the default circuit breaker threshold (BOUNDED_PERCENT, 50). UNBOUNDED_PERCENT and COUNT change it, and resetOnHealthyTask (default true) resets the count. Source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-circuit-breaker.html
- sup-chd-terraform, "Infrastructure as code for many teams": the StackSets follow-up was a sideways step and is now a link to "StackSets: one template, many accounts and Regions" in sup-dep-cfn.

// Quiz questions for gaps found by the Amazon question gap audit, 2026-12-23 (research/43). Original practice questions written from the source in s.
// Fields: as in the other question files, plus imp (how important the item is for a role: more, less or skip).
window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
    "id": "chd-01",
    "t": "iac",
    "topics": [
      "iac"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "A CloudFormation stack has an S3 bucket. The template does not set versioning. Someone turned on versioning in the console. Drift detection reports the bucket as IN_SYNC. Why?",
    "o": [
      "Drift detection compares only the properties that the template sets, and this template does not set versioning.",
      "Drift detection runs once a day, so the change is not seen yet.",
      "Drift detection ignores changes made by administrators.",
      "IN_SYNC means CloudFormation will undo the change at the next update."
    ],
    "a": [
      0
    ],
    "e": "CloudFormation checks drift only for property values that are set explicitly, in the template or through parameters, not for defaults. A property that the template never sets is not compared. To have it checked, set it in the template.",
    "w": [
      "",
      "Drift detection runs when you start it, with detect-stack-drift, and reports the state at that moment.",
      "Drift compares values, not who changed them.",
      "IN_SYNC only means no difference was found in the compared properties. CloudFormation never undoes drift by itself."
    ],
    "s": "https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift.html",
    "from": [
      "chains-deploy:chd-01"
    ]
  },
  {
    "id": "chd-02",
    "t": "iac",
    "topics": [
      "iac"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "A CloudFormation stack has waited 55 minutes on a Lambda-backed custom resource. The function's log shows that it did its work and returned without an error. What is the most likely cause?",
    "o": [
      "The function never sent SUCCESS or FAILED to the ResponseURL, so CloudFormation waits until the custom resource times out, one hour by default.",
      "Custom resources always take one hour to finish.",
      "The function needs more memory.",
      "CloudFormation is waiting for the function's return value, which was empty."
    ],
    "a": [
      0
    ],
    "e": "A custom resource finishes only when a JSON response reaches the presigned S3 URL in ResponseURL. If the code returns without sending it, CloudFormation waits for the timeout, 3600 seconds by default (ServiceTimeout can lower it). Send the response on every code path, errors included.",
    "w": [
      "",
      "A custom resource finishes as soon as its response arrives.",
      "The work finished, so memory was not the problem.",
      "CloudFormation does not read the function's return value; it waits for the response sent to ResponseURL."
    ],
    "s": "https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/template-custom-resources.html",
    "from": [
      "chains-deploy:chd-02"
    ]
  },
  {
    "id": "chd-03",
    "t": "iac",
    "topics": [
      "iac"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "A CloudFormation stack delete fails: the security group \"has a dependent object\". The stack had a Lambda function in a VPC, which the same delete removed a minute earlier. What is the best first step?",
    "o": [
      "Wait and retry: Lambda can take up to 20 minutes to remove its network interfaces.",
      "Delete the VPC by hand, so that the security group goes with it.",
      "Turn off termination protection on the stack, then delete the stack again at once.",
      "Attach the security group to the function again, then delete the stack."
    ],
    "a": [
      0
    ],
    "e": "A Lambda function in a VPC uses Hyperplane network interfaces that carry its security group. After the function is deleted, Lambda removes an interface later, up to 20 minutes, and only if no other function or version uses it. If it stays longer, describe-network-interfaces filtered by the group ID shows what holds it.",
    "w": [
      "",
      "The VPC cannot be deleted either while the interface exists, and it would remove far more than needed.",
      "Termination protection refuses the whole delete at the start; it does not fail one resource.",
      "The function is already deleted, and that would not free the group."
    ],
    "s": "https://docs.aws.amazon.com/lambda/latest/dg/configuration-vpc.html",
    "from": [
      "chains-deploy:chd-03"
    ]
  },
  {
    "id": "chd-04",
    "t": "iac",
    "topics": [
      "iac"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "A root CloudFormation stack is in UPDATE_ROLLBACK_FAILED. The resource that cannot roll back is a queue with the logical ID Queue, inside a nested stack. The root template gives that nested stack the logical ID Messaging, and its stack ID shows its own name, Root-Messaging-1A2B3C4D5E6F. Which command is right?",
    "o": [
      "continue-update-rollback on the root stack, with --resources-to-skip Root-Messaging-1A2B3C4D5E6F.Queue",
      "continue-update-rollback on the nested stack's own name, with --resources-to-skip Queue",
      "continue-update-rollback on the root stack, with --resources-to-skip Messaging.Queue",
      "continue-update-rollback on the root stack, with --resources-to-skip Queue"
    ],
    "a": [
      0
    ],
    "e": "Run it on the root stack. A resource inside a nested stack is named NestedStackName.ResourceLogicalID, where NestedStackName is the nested stack's own name from its stack ID or ARN, not the logical ID that the parent template gives it.",
    "w": [
      "",
      "The docs say not to give the name of a nested stack; run the command on the root.",
      "Messaging is the logical ID in the root template. The prefix must be the nested stack's own name, from its stack ID or ARN.",
      "A resource in a nested stack must be prefixed with the nested stack's own name, from its stack ID or ARN."
    ],
    "s": "https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_ContinueUpdateRollback.html",
    "from": [
      "chains-deploy:chd-04"
    ]
  },
  {
    "id": "chd-05",
    "t": "iac",
    "topics": [
      "iac"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "An EC2 instance in a CloudFormation stack has a CreationPolicy with a 15-minute timeout. Its user data ends with the two lines shown. The stack event says the resource got a FAILURE signal about 40 seconds after the instance started. Where do you look first?",
    "o": [
      "In /var/log/cfn-init.log: cfn-init failed, and -e $? passed its exit code on.",
      "At the route table: the instance has no route to the CloudFormation endpoint.",
      "At the Region: cfn-signal sent the signal to the wrong Region.",
      "At the timeout: 15 minutes is too short."
    ],
    "a": [
      0
    ],
    "e": "With -e $?, cfn-signal sends the exit code of the command before it, here cfn-init, and a non-zero code means FAILURE. The cfn-init log shows which step failed. If the stack rolled back, the instance is gone: create the stack again with rollback turned off to keep it.",
    "w": [
      "",
      "With no route, no signal would arrive at all, and the event would be a timeout after 15 minutes.",
      "A signal sent to another Region would never reach this stack, which again means a timeout; here --region is also set.",
      "The failure came after 40 seconds with a FAILURE signal, not at the timeout."
    ],
    "s": "https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/cfn-signal.html",
    "from": [
      "chains-deploy:chd-05"
    ],
    "x": "/opt/aws/bin/cfn-init -v --stack web --resource Server --region us-west-2\n/opt/aws/bin/cfn-signal -e $? --stack web --resource Server --region us-west-2"
  },
  {
    "id": "chd-06",
    "t": "iac",
    "topics": [
      "iac"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "more"
    },
    "q": "A CI job running terraform apply was killed. The next run fails with \"Error acquiring the state lock\", and the Lock Info shows the killed job as the holder, 2 hours ago. What is the right order?",
    "o": [
      "Check that no run is still active, force-unlock with the lock ID, then plan before you apply.",
      "Run terraform apply -lock=false, so that the pipeline can go on without waiting for the lock.",
      "Delete the state file and apply again to rebuild it.",
      "Run terraform force-unlock with the lock ID, then apply the saved plan from the killed job at once."
    ],
    "a": [
      0
    ],
    "e": "A killed run cannot release its lock. Make sure it is really dead, unlock with the ID, and plan first, because the killed apply may have created objects that are not in the state, or left some tainted. If the plan wants to create something that already exists, import it.",
    "w": [
      "",
      "Skipping the lock lets two runs write the state at once, and it skips checking what the killed run left half done.",
      "Terraform would forget every object and try to create them all again.",
      "That plan was made before the killed apply changed things, so it no longer matches. Make a new plan."
    ],
    "s": "https://developer.hashicorp.com/terraform/language/state/locking",
    "from": [
      "chains-deploy:chd-06",
      "support-deploy:dtr-06"
    ]
  },
  {
    "id": "chd-07",
    "t": "iac",
    "topics": [
      "iac"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "After a failed apply, terraform plan says it will replace a database instance that is marked tainted. You checked the database: it runs, it has its data, and its settings match the code. What do you do?",
    "o": [
      "Run terraform untaint on that resource, then plan again.",
      "Apply the plan, because tainted objects must always be replaced.",
      "Run terraform apply -replace on it.",
      "Remove it from the state with terraform state rm."
    ],
    "a": [
      0
    ],
    "e": "Tainted is Terraform's guess that an object whose create did not fully finish cannot be trusted. When you have checked the object, untaint removes the mark. It changes only the state, not the real database.",
    "w": [
      "",
      "Replacing it would create a new, empty database. untaint exists for this case.",
      "That forces the replacement you want to avoid.",
      "Terraform would forget the database, and the next plan would try to create a new one."
    ],
    "s": "https://developer.hashicorp.com/terraform/cli/commands/untaint",
    "from": [
      "chains-deploy:chd-07"
    ]
  },
  {
    "id": "chd-08",
    "t": "cicd",
    "topics": [
      "cicd"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "A CodeDeploy in-place deployment fails in the Install event: \"The deployment failed because a specified file already exists at this location: /var/www/html/index.html\". Someone put that file there by hand. What is a correct fix?",
    "o": [
      "Deploy again with the overwrite option, or delete the file in a BeforeInstall script.",
      "Restart the CodeDeploy agent on the instance, and deploy the same revision again.",
      "Give the instance profile s3:PutObject.",
      "Delete the file in an ApplicationStop script in the new revision, then deploy that one."
    ],
    "a": [
      0
    ],
    "e": "CodeDeploy deletes only the files that its earlier deployments of this deployment group installed, which it lists in a cleanup file. Any other file in the target folder fails the deployment by default. You can choose to overwrite or retain such content, or remove the file in ApplicationStop or BeforeInstall scripts that will actually run.",
    "w": [
      "",
      "The agent works; it stops on purpose because it did not install that file.",
      "The error is about a file on the instance's disk, not about S3.",
      "ApplicationStop runs the script of the last successful revision, so a new ApplicationStop script does not run in this deployment."
    ],
    "s": "https://docs.aws.amazon.com/codedeploy/latest/userguide/troubleshooting-deployments.html",
    "from": [
      "chains-deploy:chd-08"
    ]
  },
  {
    "id": "chd-09",
    "t": "cicd",
    "topics": [
      "cicd"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "A CodeDeploy deployment of version 2 to an Auto Scaling group succeeded. Two instances that Auto Scaling started during the deployment still run version 1. What explains this?",
    "o": [
      "A new instance gets the last successful revision, which was still version 1 while the deployment ran; CodeDeploy then starts a follow-on deployment for such instances, unless that is turned off.",
      "CodeDeploy never deploys to instances that Auto Scaling starts.",
      "The two instances are in another Availability Zone.",
      "The deployment configuration was CodeDeployDefault.AllAtOnce."
    ],
    "a": [
      0
    ],
    "e": "CodeDeploy deploys to new instances through a lifecycle hook, with the last successful revision. Instances launched while a deployment runs get the older revision, and the follow-on deployment updates them.",
    "w": [
      "",
      "CodeDeploy does deploy to new instances, through a lifecycle hook on the group.",
      "The Availability Zone does not decide which revision an instance gets.",
      "The deployment configuration sets how many instances get the deployment at once, not which revision a new instance gets."
    ],
    "s": "https://docs.aws.amazon.com/codedeploy/latest/userguide/integrations-aws-auto-scaling.html",
    "from": [
      "chains-deploy:chd-09"
    ]
  },
  {
    "id": "chd-10",
    "t": "cicd",
    "topics": [
      "cicd"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "EC2 instances are in a private subnet with no NAT gateway. The team added an interface endpoint for com.amazonaws.us-east-1.codedeploy and an S3 gateway endpoint. Deployments still fail, with every lifecycle event Skipped. What is most likely missing?",
    "o": [
      "The com.amazonaws.us-east-1.codedeploy-commands-secure endpoint, with :enable_auth_policy: true in the agent configuration and the matching permissions.",
      "A public IP address on each instance.",
      "An ECR endpoint.",
      "A longer timeout on the AppSpec hooks."
    ],
    "a": [
      0
    ],
    "e": "The agent gets its commands through the codedeploy-commands-secure endpoint. With it, the agent needs :enable_auth_policy: true, and the instance profile needs the codedeploy-commands-secure actions such as PollHostCommand.",
    "w": [
      "",
      "With the right endpoints, a private instance needs no public IP or NAT gateway.",
      "An EC2 deployment does not pull images from ECR.",
      "Skipped means no script ran at all, so a script timeout cannot be the cause."
    ],
    "s": "https://docs.aws.amazon.com/codedeploy/latest/userguide/vpc-endpoints.html",
    "from": [
      "chains-deploy:chd-10"
    ]
  },
  {
    "id": "chd-11",
    "t": "containers",
    "topics": [
      "containers"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "An EKS cluster's authentication mode is API. An admin added a new team role to the aws-auth ConfigMap, but the team's kubectl calls get Unauthorized. What fixes it?",
    "o": [
      "Give the role an access entry, with an access policy or Kubernetes groups.",
      "Restart the API server so that it reads the new aws-auth entry.",
      "Map the role to system:masters in aws-auth instead of to a custom group.",
      "Switch the authentication mode back to CONFIG_MAP so that aws-auth counts."
    ],
    "a": [
      0
    ],
    "e": "In API mode, only access entries grant access. The aws-auth ConfigMap is ignored, whatever it contains.",
    "w": [
      "",
      "AWS runs the EKS control plane, and the mode, not a cache, is the reason.",
      "aws-auth is not read at all in API mode.",
      "Once access entries are on, the ConfigMap method cannot be turned on again."
    ],
    "s": "https://docs.aws.amazon.com/eks/latest/userguide/grant-k8s-access.html",
    "from": [
      "chains-deploy:chd-11"
    ]
  },
  {
    "id": "chd-12",
    "t": "containers",
    "topics": [
      "containers"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "An EKS access entry for a role lists the Kubernetes group dev-readers, and no access policy is associated. kubectl get pods -n dev returns forbidden for that role. What is missing?",
    "o": [
      "A RoleBinding that names the group dev-readers as a subject.",
      "An IAM policy on the role that allows listing Pods in the dev namespace.",
      "The access entry must be of type EC2_LINUX.",
      "A new token: forbidden means the token expired."
    ],
    "a": [
      0
    ],
    "e": "EKS does not check that the groups in an access entry mean anything. A group gets rights only from a RoleBinding or a ClusterRoleBinding that names it. Forbidden (403) means the cluster knows the role but allows it nothing here.",
    "w": [
      "",
      "IAM decides who may call AWS APIs, not what you may do inside Kubernetes; listing Pods is a Kubernetes permission.",
      "EC2_LINUX is the type for node roles; a person's role uses the standard type.",
      "An unknown or expired identity gives Unauthorized (401), not forbidden."
    ],
    "s": "https://docs.aws.amazon.com/eks/latest/userguide/creating-access-entries.html",
    "from": [
      "chains-deploy:chd-12"
    ]
  },
  {
    "id": "chd-13",
    "t": "docker",
    "topics": [
      "docker"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "A developer runs docker run --network host -p 8080:80 nginx. On the host, curl localhost:8080 fails, but curl localhost:80 works. Why?",
    "o": [
      "In host mode, -p is ignored, and nginx listens on the host's port 80.",
      "The -p option needs the host's IP address, such as -p 10.0.0.5:8080:80.",
      "ufw blocks port 8080.",
      "The image must EXPOSE 8080 before that port can be published."
    ],
    "a": [
      0
    ],
    "e": "In host mode the container shares the host's network namespace and gets no IP of its own. Port publishing does not apply, and Docker warns that published ports are discarded.",
    "w": [
      "",
      "-p works without an IP address in bridge mode; in host mode it is ignored entirely.",
      "Nothing listens on 8080 at all; port 80 works.",
      "EXPOSE only documents a port; it publishes nothing, and in host mode the app's own port is the host port."
    ],
    "s": "https://docs.docker.com/engine/network/drivers/host/",
    "from": [
      "chains-deploy:chd-13"
    ]
  },
  {
    "id": "chd-14",
    "t": "docker",
    "topics": [
      "docker"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "On an Ubuntu server, ufw denies all incoming traffic except SSH. A Postgres container runs with -p 5432:5432, and a scan from the internet shows port 5432 open. What is the best fix?",
    "o": [
      "Publish the port on loopback only, -p 127.0.0.1:5432:5432, or filter in the DOCKER-USER chain.",
      "Add a ufw deny rule for 5432 and reload ufw.",
      "Publish it on port 15432 instead.",
      "Restart the Docker daemon so that it reads the ufw rules."
    ],
    "a": [
      0
    ],
    "e": "Docker adds its own iptables rules for published ports, and that traffic is routed before ufw's rules see it. Publishing on 127.0.0.1 keeps the port on the host; DOCKER-USER rules run before Docker's own chains.",
    "w": [
      "",
      "ufw rules do not see traffic to published ports, so another ufw rule does not help.",
      "It is still published on all addresses, only with another number.",
      "Docker does not read ufw rules."
    ],
    "s": "https://docs.docker.com/engine/network/packet-filtering-firewalls/",
    "from": [
      "chains-deploy:chd-14"
    ]
  },
  {
    "id": "chd-15",
    "t": "docker",
    "topics": [
      "docker"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "Inside a container, ps shows the app as process 1. On the host, ps shows the same app as process 48211. Which kernel feature explains this?",
    "o": [
      "PID namespaces, which give each container its own process numbers.",
      "Cgroups, which give each container its own process table.",
      "The image's layered file system.",
      "A separate kernel inside the container, with its own process list."
    ],
    "a": [
      0
    ],
    "e": "Each PID namespace numbers its processes on its own, so the first process in a container is 1 there and has a normal number on the host. It also means that process 1 in the container must handle SIGTERM itself.",
    "w": [
      "",
      "Cgroups limit how much CPU and memory processes can use; they do not change process numbers.",
      "The file system layers decide which files the container sees, not process numbers.",
      "Containers share the host's kernel, which is why the host can see the process at all."
    ],
    "s": "https://man7.org/linux/man-pages/man7/namespaces.7.html",
    "from": [
      "chains-deploy:chd-15"
    ]
  },
  {
    "id": "chd-16",
    "t": "docker",
    "topics": [
      "docker"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "A container started with -m 512m exits with code 137. docker inspect shows OOMKilled: true. The host has 30 GB of free memory. What happened?",
    "o": [
      "The container hit its own 512 MB limit, so the kernel killed a process in it.",
      "The host ran out of memory, so the kernel picked the container's process and killed it.",
      "Someone ran docker stop.",
      "The container used more than its CPU share, so the kernel killed it."
    ],
    "a": [
      0
    ],
    "e": "A memory limit is hard: when a container goes over it, the kernel kills processes in that container, even if the host has plenty left. Measure the real peak with docker stats and set the limit above it, or fix the leak.",
    "w": [
      "",
      "The host had 30 GB free.",
      "docker stop ends with SIGTERM and then SIGKILL; it does not set OOMKilled to true.",
      "A CPU limit slows a container down; it does not kill it."
    ],
    "s": "https://docs.docker.com/engine/containers/resource_constraints/",
    "from": [
      "chains-deploy:chd-16"
    ]
  },
  {
    "id": "chd-17",
    "t": "deploy",
    "topics": [
      "deploy"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "An Ansible play runs with serial: 10 and max_fail_percentage: 20. In the first group of 10 hosts, a task fails on 2 hosts. What does Ansible do?",
    "o": [
      "It goes on, because 2 of 10 is exactly 20 percent, and the share of failures must be greater than max_fail_percentage to stop the play.",
      "It stops the play, because 20 percent was reached.",
      "It stops after this group, because any failure in a group ends a play with serial.",
      "It retries the 2 hosts until they succeed."
    ],
    "a": [
      0
    ],
    "e": "max_fail_percentage must be exceeded, not equaled. With serial, it applies to each group of hosts. Here a third failure would stop the play.",
    "w": [
      "",
      "Reaching the percentage is not enough; it must be exceeded.",
      "Only exceeding max_fail_percentage, or any_errors_fatal, stops the play.",
      "Ansible does not retry failed hosts unless the task itself uses retries."
    ],
    "s": "https://docs.ansible.com/projects/ansible/latest/playbook_guide/playbooks_error_handling.html",
    "from": [
      "chains-deploy:chd-17"
    ]
  },
  {
    "id": "chd-18",
    "t": "iac",
    "topics": [
      "iac",
      "deploy"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "A team deploys a Lambda function with AWS SAM: AutoPublishAlias live and a DeploymentPreference of Canary10Percent10Minutes. During a bad release, every call from one client got the new code at once, and the canary only protected the other clients. That client calls the function by its bare name. Why?",
    "o": [
      "Calls without a qualifier go to $LATEST, which has the new code at once; only calls to the alias are shifted step by step.",
      "Canary10Percent10Minutes sends all traffic after 10 seconds.",
      "The canary works only for callers that come through API Gateway.",
      "CodeDeploy rolled back by moving all traffic to the new version."
    ],
    "a": [
      0
    ],
    "e": "SAM shifts traffic on the alias, here live, between the old and the new version. A caller that invokes the bare function name gets $LATEST and skips the canary. Callers must invoke the alias.",
    "w": [
      "",
      "It moves 10 percent of the alias traffic, waits 10 minutes, then moves the rest.",
      "Any caller that invokes the alias gets the weighted traffic.",
      "A rollback moves traffic back to the old version, not forward."
    ],
    "s": "https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/automating-updates-to-serverless-apps.html",
    "from": [
      "chains-deploy:chd-18"
    ]
  }
]);

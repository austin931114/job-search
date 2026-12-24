// Quiz questions, primary topic IAM, CloudTrail, Systems Manager and Auto Scaling. Original practice questions written from the source in s.
// Fields: as in the other question files, plus imp (how important the item is for a role: more, less or skip).
window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
    "id": "dops-01",
    "t": "deployops",
    "topics": [
      "deployops"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "A deployment role has `lambda:CreateFunction`, but creating a function fails with AccessDenied because of its execution role. Which permission is missing?",
    "o": [
      "`iam:PassRole` on the execution role",
      "`lambda:InvokeFunction` on the new function",
      "`sts:GetCallerIdentity` for the deployment role",
      "`iam:GetRole` on the execution role"
    ],
    "a": [
      0
    ],
    "e": "To hand a role to a service, the caller needs iam:PassRole for that role. It is one of the most common deployment permission failures: Lambda functions, ECS task definitions, EC2 instance profiles and CloudFormation service roles all need it.",
    "w": [
      "",
      "That permission runs a function. Creating one does not need it.",
      "Any identity can call GetCallerIdentity, and it does not affect this.",
      "GetRole reads the details of a role. Handing a role to a service needs PassRole."
    ],
    "s": "https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_use_passrole.html",
    "from": [
      "support-deploy:dops-01"
    ]
  },
  {
    "id": "dops-02",
    "t": "deployops",
    "topics": [
      "deployops"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "A deployment works in the dev account and fails with AccessDenied in the prod account, though the IAM policies are identical. What should you suspect?",
    "o": [
      "A service control policy or a permissions boundary in prod",
      "A larger number of IAM users in the prod account",
      "A CloudTrail trail that is turned off in prod, so calls are refused",
      "An older AWS CLI or SDK version on the machine that deploys to prod"
    ],
    "a": [
      0
    ],
    "e": "An SCP, a permissions boundary and the role's own policy must all allow the request, and an explicit deny anywhere wins. An SCP on the prod organizational unit, or a permissions boundary, can block what the identity's own policy allows. Newer error messages often name the type of policy that denied the call.",
    "w": [
      "",
      "The number of users does not change one role's permissions.",
      "CloudTrail records calls. It never denies them.",
      "The CLI version does not change what IAM allows."
    ],
    "s": "https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html",
    "from": [
      "support-deploy:dops-02"
    ]
  },
  {
    "id": "dops-17",
    "t": "deployops",
    "topics": [
      "deployops"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "A file disappeared from an S3 bucket last night. You search CloudTrail event history for `DeleteObject` and find nothing. What does that tell you?",
    "o": [
      "That S3 removed the file itself, because of a lifecycle rule",
      "Nothing yet, because event history doesn't show calls on objects",
      "Nothing yet, because CloudTrail doesn't record calls from the console",
      "That the file was deleted before the 90 days of event history began"
    ],
    "a": [
      1
    ],
    "e": "Event history shows 90 days of management events, such as a change to the bucket's settings. Deleting an object is a data event. CloudTrail records those only if they were already on for the bucket, usually in a trail, which saves events to S3. They're off by default and cost extra, so turn them on for the buckets that matter.",
    "w": [
      "A lifecycle rule may have done it. But the search would be just as empty if a person had deleted the file.",
      "",
      "CloudTrail records calls from the console, the CLI and the SDKs.",
      "It was still there yesterday, so 90 days would cover it."
    ],
    "s": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/cloudtrail-logging-s3-info.html",
    "from": [
      "quiz-2026-12-24:dops-17"
    ]
  },
  {
    "id": "dops-04",
    "t": "deployops",
    "topics": [
      "deployops"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "An Auto Scaling group with ELB health checks terminates new instances about a minute after launch. The app needs four minutes to start. What is the likely fix?",
    "o": [
      "Raise the health check grace period above the app's start-up time",
      "Use a bigger instance type, which can pass the health check sooner",
      "Remove the load balancer from the Auto Scaling group",
      "Lower the desired capacity, so that fewer instances start at the same time"
    ],
    "a": [
      0
    ],
    "e": "The grace period is how long the group waits, after a new instance enters service, before it acts on a failed health check. If it is shorter than start-up, healthy but slow instances are judged unhealthy and replaced in a loop.",
    "w": [
      "",
      "That might shorten start-up a little, but the timing rule stays wrong.",
      "That stops traffic. It does not fix the cause.",
      "Fewer instances would be replaced in the same way."
    ],
    "s": "https://docs.aws.amazon.com/autoscaling/ec2/userguide/health-check-grace-period.html",
    "from": [
      "support-deploy:dops-04"
    ]
  },
  {
    "id": "dops-05",
    "t": "deployops",
    "topics": [
      "deployops"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "New instances in an Auto Scaling group fail to launch with Client.InternalError. The AMI's volumes are encrypted with a customer managed KMS key. What is missing?",
    "o": [
      "A key policy that allows the Auto Scaling service-linked role",
      "A larger EBS volume, with enough extra space for the encrypted data",
      "An Elastic IP address, so that the instances can reach the KMS endpoint",
      "A newer launch template version that points to the same KMS key"
    ],
    "a": [
      0
    ],
    "e": "Auto Scaling launches instances with its service-linked role. If the key policy does not let that role use the customer managed key, the encrypted volumes cannot be created and the launch fails with Client.InternalError.",
    "w": [
      "",
      "Volume size does not affect access to the key.",
      "Amazon EC2 calls KMS for the volumes. The instance itself needs no network path to KMS.",
      "A new version with the same key fails the same way."
    ],
    "s": "https://docs.aws.amazon.com/autoscaling/ec2/userguide/key-policy-requirements-EBS-encryption.html",
    "from": [
      "support-deploy:dops-05"
    ]
  },
  {
    "id": "dops-06",
    "t": "deployops",
    "topics": [
      "deployops"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "An instance in a private subnet does not appear as a Systems Manager managed node, so Session Manager cannot reach it. What is the most likely cause?",
    "o": [
      "It has no path to Systems Manager through a NAT gateway or VPC endpoints",
      "Port 22 is closed in its security group, or in the network ACL of the subnet",
      "It has no SSH key pair for Session Manager to log in with",
      "Its instance type is too small to run SSM Agent together with the application"
    ],
    "a": [
      0
    ],
    "e": "A managed node needs SSM Agent running, Systems Manager permissions (from an instance profile with a policy such as AmazonSSMManagedInstanceCore, or from Default Host Management Configuration), and an HTTPS path to the Systems Manager endpoints. Session Manager itself needs no inbound ports, no SSH key and no public IP.",
    "w": [
      "",
      "Session Manager needs no inbound port.",
      "Session Manager needs no SSH key.",
      "Instance size does not decide whether the agent can register."
    ],
    "s": "https://docs.aws.amazon.com/systems-manager/latest/userguide/fleet-manager-troubleshooting-managed-nodes.html",
    "from": [
      "support-deploy:dops-06"
    ]
  },
  {
    "id": "dops-07",
    "t": "deployops",
    "topics": [
      "deployops"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "A database password in Secrets Manager was rotated. ECS tasks that get it as an environment variable start failing to connect. Why?",
    "o": [
      "ECS sets the variable at task start, so running tasks keep the old value",
      "Secrets Manager deletes the old version at once, before the tasks get the new one",
      "ECS refreshes the variable every minute, and the tasks fail in between",
      "The task role lost its permission to read the secret when the password changed"
    ],
    "a": [
      0
    ],
    "e": "ECS injects the secret when it starts the container. After a rotation, running tasks keep the old value until they are replaced, for example by forcing a new deployment. Apps that read the secret at run time, with caching, pick up the change.",
    "w": [
      "",
      "Rotation keeps the previous version, labeled AWSPREVIOUS.",
      "ECS does not refresh secrets in running tasks.",
      "Rotation changes the secret's value, not IAM permissions. ECS reads the secret with the task execution role, not the task role."
    ],
    "s": "https://docs.aws.amazon.com/AmazonECS/latest/developerguide/secrets-envvar-secrets-manager.html",
    "from": [
      "support-deploy:dops-07"
    ]
  },
  {
    "id": "dops-08",
    "t": "deployops",
    "topics": [
      "deployops"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "When a service scales out quickly, some new tasks fail to read their settings from Parameter Store with ThrottlingException. What helps?",
    "o": [
      "Cache the values, retry with backoff, or turn on higher throughput",
      "Split the settings into more parameters, with a smaller value in each",
      "Give each task more CPU, more memory, or a faster network",
      "Read the parameters from another Region that is closer to the users"
    ],
    "a": [
      0
    ],
    "e": "Parameter Store has a throughput limit, and many tasks starting at once can exceed it. Caching, retries with exponential backoff, and the higher throughput setting all help.",
    "w": [
      "",
      "More parameters means more calls, not fewer.",
      "Task size does not change an API limit.",
      "Calls to another Region add delay and do not fix the burst."
    ],
    "s": "https://docs.aws.amazon.com/systems-manager/latest/userguide/parameter-store-throughput.html",
    "from": [
      "support-deploy:dops-08"
    ]
  },
  {
    "id": "dops-09",
    "t": "deployops",
    "topics": [
      "deployops"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "A Run Command job to 100 instances passes its error threshold partway through. What happens?",
    "o": [
      "It stops sending the command to more instances and undoes nothing",
      "It undoes the command on the instances that already ran it",
      "It retries the failed instances until the errors are below the threshold",
      "It continues to the end and then reports the failed instances"
    ],
    "a": [
      0
    ],
    "e": "Rate controls limit the damage of a bad command. Concurrency limits how many instances run it at once, and the error threshold stops it from reaching more instances. Nothing is undone, so fix the cause and run it again on the failed and the untouched instances.",
    "w": [
      "",
      "Run Command has no undo.",
      "It does not retry failed instances by itself.",
      "The threshold exists to stop it early."
    ],
    "s": "https://docs.aws.amazon.com/systems-manager/latest/userguide/send-commands-multiple.html#send-commands-maxerrors",
    "from": [
      "support-deploy:dops-09"
    ]
  },
  {
    "id": "dops-10",
    "t": "deployops",
    "topics": [
      "deployops"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "A launch template that works in us-east-1 fails in eu-west-1 with an invalid AMI ID. Why?",
    "o": [
      "AMIs are Regional, so eu-west-1 needs a copy with its own ID",
      "The instance type in the template was retired in eu-west-1",
      "Launch templates work in us-east-1, but they are not supported in eu-west-1",
      "The AMI must be public before its ID works in another Region"
    ],
    "a": [
      0
    ],
    "e": "An AMI ID belongs to one Region. Copying an AMI to another Region creates a new AMI with a new ID. For AWS-provided AMIs, public Parameter Store parameters give the current ID in each Region.",
    "w": [
      "",
      "A retired type gives an error about the instance type, not the AMI.",
      "Launch templates work in every Region.",
      "Sharing settings do not make an ID valid in another Region."
    ],
    "s": "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/CopyingAMIs.html",
    "from": [
      "support-deploy:dops-10"
    ]
  },
  {
    "id": "dops-11",
    "t": "deployops",
    "topics": [
      "deployops"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "An EC2 call fails with UnauthorizedOperation and an encoded authorization failure message. How do you read the message?",
    "o": [
      "Decode it with `aws sts decode-authorization-message`",
      "Decode it from base64, for example with `base64 --decode`",
      "Open a support case, because only AWS Support can read it",
      "Look up the request ID in CloudWatch Logs and read the plain text"
    ],
    "a": [
      0
    ],
    "e": "Some services, including EC2, return an encoded message with details of a denied request, such as the action, the resource and the context. STS decodes it into readable JSON for callers with the `sts:DecodeAuthorizationMessage` permission.",
    "w": [
      "",
      "The message is encoded so that only callers with permission can read it.",
      "You can decode it yourself, with STS.",
      "The message comes back in the error response, not in CloudWatch Logs."
    ],
    "s": "https://docs.aws.amazon.com/STS/latest/APIReference/API_DecodeAuthorizationMessage.html",
    "from": [
      "support-deploy:dops-11"
    ]
  },
  {
    "id": "dops-18",
    "t": "deployops",
    "topics": [
      "deployops"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "A deployment replaces the instances behind an Application Load Balancer one by one. Each new one passes its health check, but then times out under full traffic for two minutes, until its cache is full. Which target group setting helps?",
    "o": [
      "Sticky sessions, so that each user stays on one target",
      "A longer deregistration delay, so that the old targets stay for more time",
      "Slow start, so that a new target's share grows little by little",
      "A higher healthy threshold, so that a target must pass more checks first"
    ],
    "a": [
      2
    ],
    "e": "Normally, a target gets its full share of requests as soon as it passes its first health check. Slow start, off by default, raises the share steadily over the 30 to 900 seconds that you set. It needs a healthy target that isn't in slow start itself, and doesn't work with the least outstanding requests or weighted random algorithm.",
    "w": [
      "New users still reach the cold targets at the full rate.",
      "That gives old targets time to finish open requests. A new target still gets its full share at once.",
      "",
      "The threshold is for targets that were unhealthy. A new one has to pass only one check, and health checks don't fill the cache."
    ],
    "s": "https://docs.aws.amazon.com/elasticloadbalancing/latest/application/edit-target-group-attributes.html#slow-start-mode",
    "from": [
      "quiz-2026-12-24:dops-18"
    ]
  },
  {
    "id": "dops-13",
    "t": "deployops",
    "topics": [
      "deployops"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "All four targets in a target group fail their health checks at the same time. What does the Application Load Balancer do with new requests?",
    "o": [
      "Sends them to all four targets anyway",
      "Returns 503 to every request",
      "Holds them until a target passes its health check",
      "Sends them to another target group on the same load balancer"
    ],
    "a": [
      0
    ],
    "e": "This is called failing open: if a target group contains only unhealthy registered targets, the load balancer routes requests to all of them, whatever their health. Users then see the app's own errors.",
    "w": [
      "",
      "A 503 comes when there are no registered targets, or none in use.",
      "The load balancer does not hold requests while it waits for a healthy target.",
      "It does not move traffic to another target group by itself."
    ],
    "s": "https://docs.aws.amazon.com/elasticloadbalancing/latest/application/target-group-health-checks.html",
    "from": [
      "support-deploy:dops-13"
    ]
  },
  {
    "id": "dops-14",
    "t": "deployops",
    "topics": [
      "deployops"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "During every deployment, some users get 5xx errors on requests that were in progress on the old targets. Which setting do you check first?",
    "o": [
      "The deregistration delay of the target group",
      "The health check interval of the target group",
      "The TLS security policy of the listener",
      "The S3 bucket for the load balancer's access logs"
    ],
    "a": [
      0
    ],
    "e": "When a target is deregistered, the load balancer stops sending it new requests and gives open ones time to finish, 300 seconds by default. If the target closes connections before that, clients get 5xx errors. The app should finish its open requests when it gets SIGTERM, and the delay should be longer than they take.",
    "w": [
      "",
      "The interval sets how often health is checked. It does not protect requests in flight on a target that is being removed.",
      "A TLS policy problem fails every request, not only those during deployments.",
      "Access logs help you see the errors. They do not cause or prevent them."
    ],
    "s": "https://docs.aws.amazon.com/elasticloadbalancing/latest/application/edit-target-group-attributes.html",
    "from": [
      "support-deploy:dops-14"
    ]
  },
  {
    "id": "dops-15",
    "t": "deployops",
    "topics": [
      "deployops"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "more"
    },
    "q": "A customer sees 502 errors. HTTPCode_ELB_502_Count has no data points, but HTTPCode_Target_5XX_Count rises at the same time. Where did the 502s come from?",
    "o": [
      "The application on the targets returned them",
      "The load balancer could not connect to the targets",
      "The load balancer's idle timeout ran out",
      "The clients closed their connections early"
    ],
    "a": [
      0
    ],
    "e": "The HTTPCode_ELB metrics count only errors that the load balancer made. Errors the targets return count as HTTPCode_Target_5XX_Count. So the app, or something behind it, sent these 502s. In HTTPCode_ELB_5XX_Count, the load balancer counts every 5XX that it makes itself, most often 502, 503 and 504.",
    "w": [
      "",
      "A failed connection to a target is a load balancer 502, and it would show in HTTPCode_ELB_502_Count.",
      "That gives a 504 from the load balancer.",
      "The load balancer logs that as a 460, not a 502."
    ],
    "s": "https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-cloudwatch-metrics.html",
    "from": [
      "support-deploy:dops-15",
      "aws-support-prep:net-34"
    ]
  },
  {
    "id": "dops-16",
    "t": "deployops",
    "topics": [
      "deployops"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "A customer wants their EC2 instances to apply the same Ansible playbook every day, without running a separate Ansible control machine. Which AWS feature fits?",
    "o": [
      "A Systems Manager State Manager association that runs a document every day",
      "An EventBridge rule that starts a CodeBuild project every day at a set time",
      "An AWS Config conformance pack with a daily rule evaluation",
      "An AWS OpsWorks for Chef Automate server for the instances"
    ],
    "a": [
      0
    ],
    "e": "State Manager keeps managed nodes in a state you define: an association applies a document on a schedule, and AWS-ApplyAnsiblePlaybooks runs Ansible playbooks. describe-association-executions shows each run.",
    "w": [
      "",
      "That runs a build somewhere else. It does not apply configuration on each instance or report each instance's result.",
      "A conformance pack checks resources against Config rules. It does not run playbooks.",
      "OpsWorks reached its end of life in May 2024."
    ],
    "s": "https://docs.aws.amazon.com/systems-manager/latest/userguide/systems-manager-state-manager-ansible.html",
    "from": [
      "support-deploy:dops-16"
    ]
  }
]);

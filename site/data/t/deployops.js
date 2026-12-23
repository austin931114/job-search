// Term cards, primary topic IAM, CloudTrail, Systems Manager and Auto Scaling. Their sources are in the study guide section of the topic.
// Fields: as in the other term files, plus imp (how important the item is for a role: more, less or skip).
window.GLOSSARY = (window.GLOSSARY || []).concat([
  {
    "id": "passrole",
    "term": "iam:PassRole",
    "topic": "deployops",
    "match": [
      "iam:PassRole",
      "PassRole"
    ],
    "short": "The permission to hand an IAM role to an AWS service.",
    "more": "It is needed to create a Lambda function with an execution role, an ECS task definition with roles, an instance with an instance profile, or a stack with a service role.",
    "ex": "An error saying the user is not authorized to perform iam:PassRole on the role.",
    "vs": "sts:AssumeRole lets you use a role yourself. PassRole lets you give it to a service.",
    "test": "A top cause of \"it only works for admins\" in deployments.",
    "see": [
      "service-role",
      "iam-role",
      "trust-policy"
    ],
    "topics": [
      "deployops"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "from": [
      "support-deploy:passrole"
    ]
  },
  {
    "id": "trust-policy",
    "term": "Trust policy",
    "topic": "deployops",
    "match": [
      "trust policy",
      "trust policies"
    ],
    "short": "The part of an IAM role that says who may assume it.",
    "more": "A service role must trust its service, such as lambda.amazonaws.com. A cross-account role must trust the other account.",
    "ex": "A role whose trust policy names ecs-tasks.amazonaws.com.",
    "vs": "The permissions policy says what the role can do once assumed.",
    "test": "Errors that a role \"cannot be assumed\" point to the trust policy.",
    "see": [
      "iam-role",
      "passrole"
    ],
    "topics": [
      "deployops"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "from": [
      "support-deploy:trust-policy"
    ]
  },
  {
    "id": "service-role",
    "term": "Service role",
    "topic": "deployops",
    "match": [
      "service role",
      "service roles"
    ],
    "short": "An IAM role that an AWS service assumes to act for you.",
    "more": "CloudFormation, CodeBuild, CodePipeline and CodeDeploy can each use one. Handing it to the service needs iam:PassRole, and its trust policy must name the service.",
    "ex": "A CloudFormation service role that can create the stack's resources.",
    "vs": "A service-linked role is created and managed by the service itself.",
    "test": "A missing permission on the service role fails the deployment, even when your own role is an administrator.",
    "see": [
      "passrole",
      "trust-policy",
      "iam-role"
    ],
    "topics": [
      "deployops"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "from": [
      "support-deploy:service-role"
    ]
  },
  {
    "id": "instance-profile",
    "term": "Instance profile",
    "topic": "deployops",
    "match": [
      "instance profile",
      "instance profiles"
    ],
    "short": "The container that attaches an IAM role to an EC2 instance.",
    "more": "Software on the instance, such as the CodeDeploy agent, SSM Agent or your app, gets the role's credentials through it.",
    "ex": "An instance profile with AmazonSSMManagedInstanceCore for Systems Manager.",
    "vs": "Your laptop uses your own credentials, which is why a script can work there and fail on the instance.",
    "test": "Run `aws sts get-caller-identity` on the instance to see which role it uses.",
    "see": [
      "iam-role",
      "passrole"
    ],
    "topics": [
      "deployops"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "from": [
      "support-deploy:instance-profile"
    ]
  },
  {
    "id": "iam-eventual-consistency",
    "term": "IAM eventual consistency",
    "topic": "deployops",
    "match": [
      "eventual consistency",
      "eventually consistent"
    ],
    "short": "A new or changed IAM role or policy can take a short time to work everywhere.",
    "more": "A deployment that creates a role and uses it at once can fail the first time and work on a retry. Build in retries.",
    "ex": "A stack creates a role, and Lambda cannot assume it for a few seconds.",
    "vs": "S3 has strong read-after-write consistency for objects.",
    "test": "Fails once and works on retry, right after a role was created: think eventual consistency.",
    "see": [
      "trust-policy",
      "read-after-write-consistency"
    ],
    "topics": [
      "deployops"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "from": [
      "support-deploy:iam-eventual-consistency"
    ]
  },
  {
    "id": "systems-manager",
    "term": "Systems Manager",
    "topic": "deployops",
    "match": [
      "Systems Manager",
      "SSM Agent",
      "managed node",
      "managed nodes"
    ],
    "short": "AWS's set of tools to manage servers: run commands, open shells, patch, and store settings.",
    "more": "A server becomes a managed node when SSM Agent runs, it has Systems Manager permissions (from an instance profile or from Default Host Management Configuration), and it can reach the Systems Manager endpoints.",
    "ex": "An instance in a private subnet that reaches Systems Manager through VPC endpoints.",
    "vs": "SSH needs open ports and keys. Systems Manager needs neither.",
    "test": "Not a managed node: check the agent, the role and the network.",
    "see": [
      "session-manager",
      "run-command",
      "parameter-store"
    ],
    "topics": [
      "deployops"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "from": [
      "support-deploy:systems-manager"
    ]
  },
  {
    "id": "session-manager",
    "term": "Session Manager",
    "topic": "deployops",
    "match": [
      "Session Manager"
    ],
    "short": "A Systems Manager tool that opens a shell on a managed node, with no inbound ports, SSH keys or bastion host.",
    "more": "IAM controls who can start a session, and sessions can be logged.",
    "ex": "`aws ssm start-session --target i-0abc123`",
    "vs": "SSH needs port 22 open and a key.",
    "test": "Cannot connect? First check that the server is a managed node.",
    "see": [
      "systems-manager"
    ],
    "topics": [
      "deployops"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "from": [
      "support-deploy:session-manager"
    ]
  },
  {
    "id": "run-command",
    "term": "Run Command",
    "topic": "deployops",
    "match": [
      "Run Command",
      "error threshold"
    ],
    "short": "A Systems Manager tool that runs a command on many managed nodes, with rate controls.",
    "more": "Concurrency limits how many nodes run it at once. The error threshold sets how many failures are allowed: one more stops sending it to more nodes.",
    "ex": "Patch 100 instances, 10 at a time, and stop after 5 errors.",
    "vs": "Session Manager is interactive, on one node.",
    "test": "Nodes that already ran the command stay changed when it stops.",
    "see": [
      "systems-manager"
    ],
    "topics": [
      "deployops"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "from": [
      "support-deploy:run-command"
    ]
  },
  {
    "id": "parameter-store",
    "term": "Parameter Store",
    "topic": "deployops",
    "match": [
      "Parameter Store",
      "SecureString"
    ],
    "short": "A Systems Manager store for settings and secrets, organized by path, with versions.",
    "more": "SecureString values are encrypted with KMS. Bursts of reads can reach the throughput limit and get ThrottlingException.",
    "ex": "/prod/web/db-host",
    "vs": "Secrets Manager adds automatic rotation.",
    "test": "Some tasks fail to read their settings during a fast scale-out: think throttling.",
    "see": [
      "secrets-manager",
      "throttling",
      "kms"
    ],
    "topics": [
      "deployops"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "from": [
      "support-deploy:parameter-store"
    ]
  },
  {
    "id": "secrets-manager",
    "term": "Secrets Manager",
    "topic": "deployops",
    "match": [
      "Secrets Manager",
      "AWSCURRENT",
      "AWSPENDING",
      "AWSPREVIOUS"
    ],
    "short": "An AWS service that stores secrets and can rotate them automatically.",
    "more": "Versions carry labels: AWSCURRENT is in use, AWSPENDING is being rotated in, and AWSPREVIOUS is the one before.",
    "ex": "A database password rotated every 30 days by a Lambda function.",
    "vs": "Parameter Store is simpler and has no built-in rotation.",
    "test": "After a rotation, ECS tasks keep the value they got when they started.",
    "see": [
      "parameter-store",
      "kms"
    ],
    "topics": [
      "deployops",
      "design"
    ],
    "roles": [
      "support",
      "solutions"
    ],
    "imp": {
      "support": "more",
      "solutions": "less"
    },
    "from": [
      "support-deploy:secrets-manager"
    ]
  },
  {
    "id": "asg",
    "term": "Auto Scaling group",
    "topic": "deployops",
    "match": [
      "Auto Scaling group",
      "Auto Scaling groups",
      "ASG"
    ],
    "short": "A group that keeps a number of EC2 instances running from a launch template, and replaces unhealthy ones.",
    "more": "Its activity history says why each instance was launched or terminated.",
    "ex": "Minimum 2, maximum 10, desired 4, across three Availability Zones.",
    "vs": "A target group is where a load balancer sends traffic.",
    "test": "For a replacement loop, compare the app's start-up time with the grace period.",
    "see": [
      "launch-template",
      "health-check-grace-period",
      "instance-refresh"
    ],
    "topics": [
      "deployops",
      "design"
    ],
    "roles": [
      "support",
      "solutions"
    ],
    "imp": {
      "support": "more",
      "solutions": "less"
    },
    "from": [
      "support-deploy:asg"
    ]
  },
  {
    "id": "launch-template",
    "term": "Launch template",
    "topic": "deployops",
    "match": [
      "launch template",
      "launch templates"
    ],
    "short": "The saved settings for starting EC2 instances: AMI, instance type, network, role and user data.",
    "more": "Each change makes a new version. A group can use a set version, the default version, or the latest version.",
    "ex": "Version 12 of web-lt, with the new AMI.",
    "vs": "A launch configuration is the older form, which cannot be changed after it is created. Accounts created on or after October 1, 2024 cannot create launch configurations at all.",
    "test": "Two similar groups behave differently: check which template version each uses.",
    "see": [
      "asg",
      "ami"
    ],
    "topics": [
      "deployops"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "from": [
      "support-deploy:launch-template"
    ]
  },
  {
    "id": "health-check-grace-period",
    "term": "Health check grace period",
    "topic": "deployops",
    "match": [
      "health check grace period",
      "grace period"
    ],
    "short": "How long after a new instance enters service, or a new task starts, before failed health checks count.",
    "more": "Too short, and healthy but slow-starting instances or tasks are replaced in a loop. Auto Scaling groups and ECS services both have one.",
    "ex": "The app needs 4 minutes to start, and the grace period is 60 seconds.",
    "vs": "A health check's interval is how often the check runs.",
    "test": "Measure the start-up time, and set the grace period above it.",
    "see": [
      "asg",
      "health-check"
    ],
    "topics": [
      "deployops"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "from": [
      "support-deploy:health-check-grace-period"
    ]
  },
  {
    "id": "instance-refresh",
    "term": "Instance refresh",
    "topic": "deployops",
    "match": [
      "instance refresh",
      "instance refreshes"
    ],
    "short": "An Auto Scaling feature that replaces instances in a rolling way, for example to roll out a new AMI.",
    "more": "The minimum healthy percentage sets how many change at once. Checkpoints pause it. Auto rollback can put back the old settings if it fails.",
    "ex": "Roll out launch template version 13 with a 90 percent minimum healthy percentage.",
    "vs": "A CodeDeploy in-place deployment changes the app, not the instances.",
    "test": "Failed without rollback: the instances already replaced keep the new settings.",
    "see": [
      "asg",
      "launch-template",
      "ami"
    ],
    "topics": [
      "deployops"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "from": [
      "support-deploy:instance-refresh"
    ]
  },
  {
    "id": "ami",
    "term": "AMI",
    "topic": "deployops",
    "match": [
      "AMI",
      "AMIs",
      "Amazon Machine Image",
      "golden AMI"
    ],
    "short": "The disk image an EC2 instance starts from.",
    "more": "AMIs are Regional, and a copy in another Region gets a new ID. A deregistered AMI cannot launch new instances, but instances already running from it keep running.",
    "ex": "A golden AMI with the app's dependencies already installed.",
    "vs": "A container image packages one app, not a whole machine.",
    "test": "A group that fails only when it scales out may use a deregistered AMI.",
    "see": [
      "launch-template",
      "container-image"
    ],
    "topics": [
      "deployops"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "from": [
      "support-deploy:ami"
    ]
  },
  {
    "id": "user-data",
    "term": "User data",
    "topic": "deployops",
    "local": true,
    "match": [
      "user data"
    ],
    "short": "Commands an EC2 instance runs at its first boot.",
    "more": "If they fail, the instance may run without the app. On most Linux AMIs, their output is in /var/log/cloud-init-output.log.",
    "ex": "A script that installs the app and starts it.",
    "vs": "A golden AMI does that work before boot, so start-up is faster and more predictable.",
    "test": "Instances launch but never become healthy: read the user data output.",
    "see": [
      "ami",
      "launch-template"
    ],
    "topics": [
      "deployops",
      "deploytrouble"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "from": [
      "support-deploy:user-data"
    ]
  },
  {
    "id": "logs-insights",
    "term": "CloudWatch Logs Insights",
    "topic": "deployops",
    "match": [
      "Logs Insights"
    ],
    "short": "A query tool for searching and counting log events in CloudWatch Logs.",
    "more": "Good for finding the first error after a deployment, or counting errors by version or host.",
    "ex": "A query that filters messages containing ERROR and sorts them by time.",
    "vs": "Metrics are numbers over time. Logs hold each event.",
    "test": "Line up the first error with the deployment time.",
    "see": [
      "cloudwatch"
    ],
    "topics": [
      "deployops",
      "web"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "from": [
      "support-deploy:logs-insights"
    ]
  },
  {
    "id": "decode-auth-message",
    "term": "Encoded authorization message",
    "topic": "deployops",
    "match": [
      "decode-authorization-message",
      "encoded authorization message"
    ],
    "short": "An encoded message some AWS errors include, with details of why a request was denied.",
    "more": "`aws sts decode-authorization-message` turns it into readable JSON, for callers with the sts:DecodeAuthorizationMessage permission.",
    "ex": "EC2 RunInstances fails with UnauthorizedOperation and an encoded message.",
    "vs": "CloudTrail records the failed call, but not every detail of the policy check.",
    "test": "Decode it to see the action, the resource and the context that were denied.",
    "see": [
      "iam",
      "cloudtrail"
    ],
    "topics": [
      "deployops"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "from": [
      "support-deploy:decode-auth-message"
    ]
  },
  {
    "id": "fail-open",
    "term": "Fail open (load balancer)",
    "topic": "deployops",
    "match": [
      "fail open",
      "fails open",
      "failing open"
    ],
    "short": "When every registered target is unhealthy, an Application Load Balancer sends requests to all of them anyway.",
    "more": "Users then see the app's own errors, not a 503. A 503 means there are no registered targets, or none in use.",
    "topics": [
      "deployops"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "from": [
      "support-deploy:fail-open"
    ]
  },
  {
    "id": "deregistration-delay",
    "term": "Deregistration delay",
    "topic": "deployops",
    "match": [
      "deregistration delay",
      "connection draining"
    ],
    "short": "How long a load balancer lets open requests finish on a target that is being removed: 300 seconds by default.",
    "more": "If the old version shuts down sooner, requests that are still in progress get 5xx errors.",
    "topics": [
      "deployops"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "from": [
      "support-deploy:deregistration-delay"
    ]
  },
  {
    "id": "state-manager",
    "term": "State Manager (Systems Manager)",
    "topic": "deployops",
    "match": [
      "State Manager"
    ],
    "short": "A Systems Manager tool that keeps managed nodes in a state you define: an association applies a document to them on a schedule.",
    "more": "AWS-ApplyAnsiblePlaybooks runs Ansible playbooks and AWS-ApplyChefRecipes runs Chef recipes. aws ssm describe-association-executions shows each run.",
    "see": [
      "configuration-management"
    ],
    "topics": [
      "deployops"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "from": [
      "support-deploy:state-manager"
    ]
  },
  {
    "id": "aws-health-dashboard",
    "term": "AWS Health Dashboard",
    "topic": "deployops",
    "match": [
      "AWS Health Dashboard"
    ],
    "short": "The console page that shows AWS events that can affect your services and resources, and planned changes. Every customer has it, at no extra cost.",
    "more": "In an incident, look at it early: is this an AWS problem, or something that changed in the account?",
    "test": "Is it AWS, or is it us? Look here, then at what changed.",
    "topics": [
      "deployops"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "from": [
      "support-deploy:aws-health-dashboard"
    ]
  }
]);

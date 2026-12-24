// Term cards, primary topic ECS, ECR and EKS. Their sources are in the study guide section of the topic.
// Fields: as in the other term files, plus imp (how important the item is for a role: more, less or skip).
window.GLOSSARY = (window.GLOSSARY || []).concat([
  {
    "id": "task-definition",
    "term": "Task definition",
    "topic": "containers",
    "match": [
      "task definition",
      "task definitions"
    ],
    "short": "The ECS blueprint for a task: images, CPU and memory, ports, environment, secrets, roles and logging.",
    "more": "Each change makes a new revision. A service deployment moves the tasks to a new revision, and going back means moving to the previous one.",
    "ex": "web:42 is revision 42 of the web task definition.",
    "vs": "A task is a running copy. A service keeps a number of tasks running.",
    "test": "Compare the failing revision with the last one that worked.",
    "see": [
      "ecs",
      "task-execution-role",
      "task-role"
    ],
    "topics": [
      "containers"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "less"
    },
    "from": [
      "support-deploy:task-definition"
    ]
  },
  {
    "id": "task-execution-role",
    "term": "Task execution role",
    "topic": "containers",
    "match": [
      "task execution role"
    ],
    "short": "The IAM role ECS uses, not your code, to start a task: fetch secrets and, on Fargate, pull the image and send logs.",
    "more": "Image pulls denied, or failures fetching secrets at start, point here. On EC2 instances that you run, the instance's role pulls the image by default. On ECS Managed Instances, as on Fargate, the execution role does.",
    "ex": "It needs permission to get an ECR login token and to read the image.",
    "vs": "The task role is for the app's own calls to AWS.",
    "test": "Fails at start: execution role. App call fails while running: task role.",
    "see": [
      "task-role",
      "task-definition",
      "ecr"
    ],
    "topics": [
      "containers"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "less"
    },
    "from": [
      "support-deploy:task-execution-role"
    ]
  },
  {
    "id": "task-role",
    "term": "Task role",
    "topic": "containers",
    "match": [
      "task role"
    ],
    "short": "The IAM role the app inside an ECS task uses to call AWS.",
    "more": "The SDK in the container gets its credentials automatically.",
    "ex": "An app that reads from S3 needs s3:GetObject in its task role.",
    "vs": "The task execution role starts the task.",
    "test": "AccessDenied from inside the app points to the task role.",
    "see": [
      "task-execution-role"
    ],
    "topics": [
      "containers"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "less"
    },
    "from": [
      "support-deploy:task-role"
    ]
  },
  {
    "id": "fargate",
    "term": "Fargate",
    "topic": "containers",
    "match": [
      "Fargate"
    ],
    "short": "A way to run containers on ECS or EKS without managing servers. You choose CPU and memory for each task or pod.",
    "more": "There is no host to log in to. Each task gets its own network interface in your subnet, so it needs a route to ECR and the other services it calls.",
    "ex": "A task with 0.5 vCPU and 1 GB of memory.",
    "vs": "With the EC2 launch type, you manage the instances and their capacity.",
    "test": "In a private subnet with no NAT gateway and no endpoints, image pulls time out.",
    "see": [
      "ecs",
      "vpc-endpoint",
      "nat-gateway"
    ],
    "topics": [
      "containers"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "less"
    },
    "from": [
      "support-deploy:fargate"
    ]
  },
  {
    "id": "ecs-circuit-breaker",
    "term": "Deployment circuit breaker",
    "topic": "containers",
    "match": [
      "circuit breaker",
      "deployment circuit breaker"
    ],
    "short": "An ECS setting that stops a rolling deployment when new tasks keep failing, and can roll it back.",
    "more": "With rollback on, ECS returns the service to the last completed deployment.",
    "ex": "A bad image fails its health checks, and the service goes back by itself.",
    "vs": "CloudWatch alarms can also trigger a rollback, based on metrics.",
    "test": "Turn it on, so a failed deployment ends by itself instead of looping.",
    "see": [
      "rolling-deployment",
      "task-definition"
    ],
    "topics": [
      "containers"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "less"
    },
    "from": [
      "support-deploy:ecs-circuit-breaker"
    ]
  },
  {
    "id": "cannot-pull",
    "term": "CannotPullContainerError",
    "topic": "containers",
    "match": [
      "CannotPullContainerError"
    ],
    "short": "The ECS error when a task cannot download its image.",
    "more": "Read the full message: a timeout points to the network, \"not found\" to the image or tag, and \"denied\" to permissions.",
    "ex": "Fargate in a private subnet with no NAT gateway and no ECR endpoints.",
    "vs": "ImagePullBackOff is the Kubernetes version.",
    "test": "Check the network, then the role that pulls, then the tag.",
    "see": [
      "ecr",
      "task-execution-role",
      "imagepullbackoff"
    ],
    "topics": [
      "containers"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "less"
    },
    "from": [
      "support-deploy:cannot-pull"
    ]
  },
  {
    "id": "ecr",
    "term": "ECR",
    "topic": "containers",
    "match": [
      "ECR",
      "Elastic Container Registry"
    ],
    "short": "Amazon's container image registry.",
    "more": "Repositories are Regional. A login token lasts 12 hours: `aws ecr get-login-password` gives one for a single Region, and `aws signin create-bearer-token` a global one, which can be set shorter. Lifecycle policies can delete old images, and tags can be made immutable.",
    "ex": "123456789012.dkr.ecr.us-east-1.amazonaws.com/web:abc123",
    "vs": "Docker Hub is a public registry with pull rate limits.",
    "test": "When a pull fails, check the network, the permissions, then whether the tag exists in that Region.",
    "see": [
      "container-image",
      "cannot-pull",
      "vpc-endpoint"
    ],
    "topics": [
      "containers"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "less"
    },
    "from": [
      "support-deploy:ecr"
    ]
  },
  {
    "id": "container-image",
    "term": "Container image",
    "topic": "containers",
    "match": [
      "container image",
      "container images",
      "Docker image",
      "Docker images",
      "image tag",
      "image digest"
    ],
    "short": "A packaged app with everything it needs to run, stored in a registry and named by a tag or a digest.",
    "more": "A tag such as latest can move to a new image. A digest (sha256:...) names exact content and never changes.",
    "ex": "web:abc123, tagged with the commit ID.",
    "vs": "An AMI is a whole machine image for EC2.",
    "test": "Use tags that never move, or digests, so every server runs the same thing.",
    "see": [
      "ecr",
      "build-artifact",
      "ami"
    ],
    "topics": [
      "containers"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "more"
    },
    "from": [
      "support-deploy:container-image"
    ]
  },
  {
    "id": "eks",
    "term": "EKS",
    "topic": "containers",
    "match": [
      "EKS",
      "Amazon EKS"
    ],
    "short": "AWS's managed Kubernetes. AWS runs the control plane, and your pods run on nodes or on Fargate.",
    "more": "Deployments are Kubernetes objects. AWS adds IAM, both for access to the cluster and for pods that call AWS.",
    "ex": "kubectl apply of a Deployment to an EKS cluster.",
    "vs": "ECS is AWS's own container scheduler.",
    "test": "Pod problems: describe the pod and read its logs. Access problems: IAM and access entries.",
    "see": [
      "pod",
      "access-entry",
      "irsa"
    ],
    "topics": [
      "containers"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "less"
    },
    "from": [
      "support-deploy:eks"
    ]
  },
  {
    "id": "pod",
    "term": "Pod",
    "topic": "containers",
    "local": true,
    "match": [
      "pod",
      "pods"
    ],
    "short": "The smallest unit Kubernetes runs: one or more containers that share a network address.",
    "more": "Its status shows its problem: Pending (cannot be placed), ImagePullBackOff (cannot pull the image), CrashLoopBackOff (keeps crashing).",
    "ex": "kubectl get pods shows 0/1 ready and 5 restarts.",
    "vs": "A Deployment manages many pods and their rollouts.",
    "test": "Pending is the scheduler, ImagePullBackOff is the image, CrashLoopBackOff is the app.",
    "see": [
      "crashloopbackoff",
      "imagepullbackoff",
      "k8s-deployment"
    ],
    "topics": [
      "containers",
      "deploy",
      "deploytrouble"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "more"
    },
    "from": [
      "support-deploy:pod"
    ]
  },
  {
    "id": "k8s-deployment",
    "term": "Kubernetes Deployment",
    "topic": "containers",
    "match": [
      "Kubernetes Deployment",
      "Kubernetes Deployments",
      "kubectl rollout undo",
      "rollout undo"
    ],
    "short": "The Kubernetes object that runs a set of identical pods and rolls them to a new version.",
    "more": "It replaces pods gradually, limited by maxSurge and maxUnavailable, 25 percent each by default. A stalled rollout is reported, not rolled back.",
    "ex": "`kubectl rollout undo deployment/web` goes back one revision.",
    "vs": "An ECS service does the same job in ECS.",
    "test": "ProgressDeadlineExceeded means the rollout stalled. Kubernetes does not roll back by itself.",
    "see": [
      "pod",
      "readiness-probe",
      "helm"
    ],
    "topics": [
      "containers"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "more"
    },
    "from": [
      "support-deploy:k8s-deployment"
    ]
  },
  {
    "id": "crashloopbackoff",
    "term": "CrashLoopBackOff",
    "topic": "containers",
    "match": [
      "CrashLoopBackOff"
    ],
    "short": "A pod whose container keeps crashing, so Kubernetes waits longer and longer between restarts.",
    "more": "`kubectl logs POD --previous` shows why the last one died. `kubectl describe pod` shows exit codes and OOMKilled.",
    "ex": "A missing environment variable makes the app exit as it starts.",
    "vs": "ImagePullBackOff means it never got the image.",
    "test": "Read the previous container's logs first.",
    "see": [
      "pod",
      "imagepullbackoff"
    ],
    "topics": [
      "containers"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "more"
    },
    "from": [
      "support-deploy:crashloopbackoff"
    ]
  },
  {
    "id": "imagepullbackoff",
    "term": "ImagePullBackOff",
    "topic": "containers",
    "match": [
      "ImagePullBackOff",
      "ErrImagePull"
    ],
    "short": "A pod that cannot pull its image, so Kubernetes waits longer and longer between tries.",
    "more": "On EKS with ECR, check the node role's ECR permissions, the network path to ECR and S3, and whether the tag exists in that Region.",
    "ex": "A typo in the image tag.",
    "vs": "CrashLoopBackOff means the image ran and then crashed.",
    "test": "`kubectl describe pod` shows the exact pull error.",
    "see": [
      "pod",
      "ecr",
      "cannot-pull"
    ],
    "topics": [
      "containers"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "more"
    },
    "from": [
      "support-deploy:imagepullbackoff"
    ]
  },
  {
    "id": "readiness-probe",
    "term": "Readiness probe",
    "topic": "containers",
    "match": [
      "readiness probe",
      "readiness probes",
      "liveness probe",
      "liveness probes"
    ],
    "short": "A check Kubernetes runs on a container. Readiness decides whether it gets traffic. Liveness decides whether to restart it.",
    "more": "A liveness probe that is too strict can kill a slow-starting app over and over.",
    "ex": "A request to /healthz every 10 seconds.",
    "vs": "A load balancer health check is the same idea outside Kubernetes.",
    "test": "Readiness protects users during a rollout. Liveness restarts stuck apps.",
    "see": [
      "health-check",
      "k8s-deployment"
    ],
    "topics": [
      "containers"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "less",
      "devops": "more"
    },
    "from": [
      "support-deploy:readiness-probe"
    ]
  },
  {
    "id": "irsa",
    "term": "IAM roles for service accounts",
    "topic": "containers",
    "match": [
      "IAM roles for service accounts",
      "IRSA"
    ],
    "short": "An EKS feature that gives pods their own IAM role, through their Kubernetes service account.",
    "more": "The service account carries the role in an annotation, and the role's trust policy names the cluster's OIDC provider, the namespace and the service account. Pods get the role when they start.",
    "ex": "Only pods that use the reports service account can read the reports bucket.",
    "vs": "EKS Pod Identity does the same with an association and a simpler trust policy.",
    "test": "If the calls use the node's role, the pod's role is not in effect.",
    "see": [
      "pod-identity",
      "trust-policy"
    ],
    "topics": [
      "containers"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "less"
    },
    "from": [
      "support-deploy:irsa"
    ]
  },
  {
    "id": "pod-identity",
    "term": "EKS Pod Identity",
    "topic": "containers",
    "match": [
      "Pod Identity",
      "EKS Pod Identity"
    ],
    "short": "An EKS feature that links an IAM role to a service account through an association, with an agent on the nodes.",
    "more": "The role trusts the EKS Pod Identity service, so the same trust policy can work across clusters. It does not work for pods on Fargate or on Windows nodes: those use IRSA.",
    "ex": "An association between the reports service account and a role.",
    "vs": "IAM roles for service accounts use an OIDC provider for each cluster.",
    "test": "When it is wrong, the symptoms match IRSA: calls with the node's role, or AccessDenied.",
    "see": [
      "irsa"
    ],
    "topics": [
      "containers"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "less",
      "devops": "less"
    },
    "from": [
      "support-deploy:pod-identity"
    ]
  },
  {
    "id": "access-entry",
    "term": "Access entry",
    "topic": "containers",
    "match": [
      "access entry",
      "access entries",
      "aws-auth"
    ],
    "short": "An EKS setting that lets an IAM role or user into the cluster's Kubernetes API.",
    "more": "It replaces the older aws-auth ConfigMap. Without it, kubectl gets Unauthorized. With it, but without the needed permissions, Kubernetes answers forbidden.",
    "ex": "An access entry for the CI deployment role, limited to one namespace.",
    "vs": "IAM roles for service accounts are for pods calling AWS. Access entries are for people and tools calling Kubernetes.",
    "test": "Unauthorized: who you are is not mapped. Forbidden: mapped, but not allowed.",
    "see": [
      "eks"
    ],
    "topics": [
      "containers"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "less",
      "devops": "less"
    },
    "from": [
      "support-deploy:access-entry"
    ]
  },
  {
    "id": "helm",
    "term": "Helm",
    "topic": "containers",
    "match": [
      "Helm",
      "Helm chart",
      "Helm release"
    ],
    "short": "A package manager for Kubernetes. It installs and upgrades apps from charts and keeps a history of each release.",
    "more": "`helm history` lists the revisions, and `helm rollback` returns to an earlier one. With --rollback-on-failure (--atomic before Helm 4), a failed upgrade rolls back by itself.",
    "ex": "`helm upgrade web ./chart -f prod-values.yaml`",
    "vs": "kubectl apply applies raw objects, with no release history.",
    "test": "A failed upgrade can leave some objects updated and some not.",
    "see": [
      "k8s-deployment"
    ],
    "topics": [
      "containers"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "more"
    },
    "from": [
      "support-deploy:helm"
    ]
  },
  {
    "id": "pod-disruption-budget",
    "term": "PodDisruptionBudget (PDB)",
    "topic": "containers",
    "match": [
      "PodDisruptionBudget",
      "PodDisruptionBudgets",
      "pod disruption budget"
    ],
    "short": "A Kubernetes rule that keeps a minimum number of a workload's pods running during planned disruptions, such as draining a node.",
    "more": "kubectl get pdb -A shows each budget and its allowed disruptions. A budget that allows 0 blocks every drain.",
    "ex": "A workload with one replica and a budget that needs one available pod can never be evicted, so a node group update fails.",
    "test": "If a drain or a node group update hangs, check the budgets first.",
    "see": [
      "pod-eviction-failure"
    ],
    "topics": [
      "containers"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "more"
    },
    "from": [
      "support-deploy:pod-disruption-budget"
    ]
  },
  {
    "id": "pod-eviction-failure",
    "term": "PodEvictionFailure",
    "topic": "containers",
    "match": [
      "PodEvictionFailure"
    ],
    "short": "The error when an EKS managed node group update cannot drain a node, because a pod did not leave within 15 minutes.",
    "more": "Fix the blocker, usually a PodDisruptionBudget, and run the update again. Force ignores the budgets, so agree it with the customer first.",
    "see": [
      "pod-disruption-budget"
    ],
    "topics": [
      "containers"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "less"
    },
    "from": [
      "support-deploy:pod-eviction-failure"
    ]
  },
  {
    "id": "eks-upgrade-insights",
    "term": "EKS upgrade insights",
    "topic": "containers",
    "match": [
      "upgrade insights",
      "cluster insights"
    ],
    "short": "Checks EKS runs on a cluster for problems the next Kubernetes version would cause, such as calls to APIs that it removes.",
    "more": "They refresh every 24 hours, and you can also refresh them by hand. As of December 2026 they warn and don't block an upgrade, because AWS paused the rule that would have needed `--force`. After an upgrade, rollback readiness insights with ERROR status do block a rollback, unless you add `--force`.",
    "topics": [
      "containers"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "less",
      "devops": "less"
    },
    "from": [
      "support-deploy:eks-upgrade-insights"
    ]
  },
  {
    "id": "eks-version-rollback",
    "term": "EKS version rollback",
    "topic": "containers",
    "match": [
      "version rollback"
    ],
    "short": "Since July 2026, an EKS cluster can go back to the previous minor version within 7 days of an in-place upgrade.",
    "more": "Roll back the managed node groups first. Add-ons are not rolled back. It is not possible after the automatic upgrade at the end of extended support.",
    "see": [
      "eks-extended-support"
    ],
    "topics": [
      "containers"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "less",
      "devops": "less"
    },
    "from": [
      "support-deploy:eks-version-rollback"
    ]
  },
  {
    "id": "eks-extended-support",
    "term": "Extended support (EKS)",
    "topic": "containers",
    "match": [
      "extended support"
    ],
    "short": "12 more months of support for a Kubernetes version after its 14 months of standard support, at a higher price per cluster (as of December 2026).",
    "more": "When it ends, EKS upgrades the control plane by itself, without notice. Nodes and add-ons are not upgraded.",
    "topics": [
      "containers"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "less",
      "devops": "less"
    },
    "from": [
      "support-deploy:eks-extended-support"
    ]
  }
]);

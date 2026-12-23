// Quiz questions, primary topic ECS, ECR and EKS. Original practice questions written from the source in s.
// Fields: as in the other question files, plus imp (how important the item is for a role: more, less or skip).
window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
    "id": "ctr-01",
    "t": "containers",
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
    "q": "A Fargate task cannot start because it cannot pull its image from a private ECR repository with an access denied error. Which role needs the ECR permissions?",
    "o": [
      "The task execution role",
      "The task role",
      "The task's security group",
      "The Auto Scaling service-linked role"
    ],
    "a": [
      0
    ],
    "e": "On Fargate, ECS uses the task execution role to start the task: pull the image, send logs to CloudWatch Logs and fetch secrets. The task role is for calls the app itself makes, such as reading from S3.",
    "w": [
      "",
      "The task role is for the app's own calls to AWS, after it starts.",
      "Security groups control network traffic, not IAM permissions.",
      "That role is for scaling, not for starting tasks."
    ],
    "s": "https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task_execution_IAM_role.html",
    "from": [
      "support-deploy:ctr-01"
    ]
  },
  {
    "id": "ctr-02",
    "t": "containers",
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
    "q": "Fargate tasks in private subnets with no NAT gateway fail with CannotPullContainerError and a timeout. What fixes it without giving them internet access?",
    "o": [
      "VPC endpoints for `ecr.api` and `ecr.dkr`, plus an S3 gateway endpoint",
      "A larger task size, with more CPU and memory for downloading the image",
      "A public IP on each task, turned on with `assignPublicIp` in the service",
      "A longer health check grace period, so that slow pulls have time to finish"
    ],
    "a": [
      0
    ],
    "e": "To pull from ECR without the internet, the tasks need both ECR interface endpoints and the S3 gateway endpoint, because image layers are stored in S3. If they also send logs or read secrets, add endpoints for CloudWatch Logs and Secrets Manager.",
    "w": [
      "",
      "Size does not create a network path.",
      "A public IP only helps in a public subnet with a route to an internet gateway.",
      "The task never starts, so health checks never run."
    ],
    "s": "https://docs.aws.amazon.com/AmazonECR/latest/userguide/vpc-endpoints.html",
    "from": [
      "support-deploy:ctr-02"
    ]
  },
  {
    "id": "ctr-03",
    "t": "containers",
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
    "q": "New ECS tasks stop seconds after starting, with \"Essential container in task exited\". Where do you look next?",
    "o": [
      "The container's own logs and its exit code",
      "The ECR lifecycle policy for the container image",
      "The task's security group and its inbound rules",
      "The access logs of the load balancer"
    ],
    "a": [
      0
    ],
    "e": "The app inside the container exited, so ECS stopped the task. Its logs, usually in CloudWatch Logs, and the exit code say why: a crash at start, missing configuration, or exit code 137 when it was killed, often for memory.",
    "w": [
      "",
      "The image was pulled, or the container could not have started.",
      "A security group problem usually shows as failed connections or health checks, not an exit at start.",
      "The task never served traffic."
    ],
    "s": "https://docs.aws.amazon.com/AmazonECS/latest/developerguide/stopped-task-errors.html",
    "from": [
      "support-deploy:ctr-03"
    ]
  },
  {
    "id": "ctr-04",
    "t": "containers",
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
    "q": "An ECS rolling deployment keeps launching new tasks that fail, and never finishes. Which setting makes ECS stop and go back by itself?",
    "o": [
      "The deployment circuit breaker, with rollback turned on",
      "A `minimumHealthyPercent` of 0 in the deployment configuration",
      "A larger desired count, with room for failed tasks",
      "Tag immutability on the ECR repository, which protects the old image"
    ],
    "a": [
      0
    ],
    "e": "With the circuit breaker on, ECS marks a deployment failed when its new tasks keep failing to reach a running, healthy state. With rollback on, ECS returns the service to the last completed deployment.",
    "w": [
      "",
      "That allows ECS to stop all old tasks during a deployment. It does not detect failure.",
      "More tasks would fail the same way.",
      "Tag immutability protects image tags. It does not watch deployments."
    ],
    "s": "https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-circuit-breaker.html",
    "from": [
      "support-deploy:ctr-04"
    ]
  },
  {
    "id": "ctr-05",
    "t": "containers",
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
    "q": "A Kubernetes Deployment's rollout passes its progress deadline. What does Kubernetes do?",
    "o": [
      "Reports ProgressDeadlineExceeded in the status, and does not roll back",
      "Rolls back to the previous ReplicaSet, and reports ProgressDeadlineExceeded",
      "Deletes the new pods that are not ready, and keeps the old ones",
      "Pauses the other Deployments in the same namespace as a precaution"
    ],
    "a": [
      0
    ],
    "e": "Kubernetes sets the Progressing condition to False with reason ProgressDeadlineExceeded. It takes no other action. You, or a tool watching for it, run `kubectl rollout undo` or fix forward.",
    "w": [
      "",
      "Kubernetes only reports a stalled rollout.",
      "Kubernetes deletes nothing here. The new pods stay, even when they are not ready.",
      "Each Deployment is independent."
    ],
    "s": "https://kubernetes.io/docs/concepts/workloads/controllers/deployment/",
    "from": [
      "support-deploy:ctr-05"
    ]
  },
  {
    "id": "ctr-06",
    "t": "containers",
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
    "q": "A pod is in CrashLoopBackOff. Which command shows why the last container died?",
    "o": [
      "`kubectl logs POD --previous`",
      "`kubectl get nodes`",
      "`kubectl rollout status`",
      "`kubectl top pod`"
    ],
    "a": [
      0
    ],
    "e": "The container has restarted, so its current log may show nothing useful. `--previous` shows the log of the container that crashed. `kubectl describe pod` adds the exit code, OOMKilled and probe failures.",
    "w": [
      "",
      "Node status does not explain one container's crash.",
      "That shows the rollout's progress, not the crash.",
      "That shows resource use now, not why it crashed."
    ],
    "s": "https://repost.aws/knowledge-center/eks-pod-status-troubleshooting",
    "from": [
      "support-deploy:ctr-06"
    ]
  },
  {
    "id": "ctr-07",
    "t": "containers",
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
    "q": "Pods should use their own IAM role through IAM roles for service accounts, but CloudTrail shows their calls made with the node's role. What is the likely cause?",
    "o": [
      "The service account had no role annotation when the pods started",
      "S3 and some other services accept the node's role, but not a pod's role",
      "IAM roles for service accounts work for pods on Fargate, but not on EC2 nodes",
      "The node group is too small, and pods have to share credentials"
    ],
    "a": [
      0
    ],
    "e": "With IRSA, a pod gets its role through its service account. If the annotation is missing, or was added after the pods started, the pods have no token for the role, and the SDK finds the node's credentials instead. Fix the annotation and restart the pods. A wrong trust policy looks different: the call usually fails with `AccessDenied` on `AssumeRoleWithWebIdentity`.",
    "w": [
      "",
      "Pods can use their own roles for any AWS service.",
      "IRSA works on EC2 nodes and on Fargate.",
      "Size has nothing to do with which role a pod uses."
    ],
    "s": "https://docs.aws.amazon.com/eks/latest/userguide/iam-roles-for-service-accounts.html",
    "from": [
      "support-deploy:ctr-07"
    ]
  },
  {
    "id": "ctr-08",
    "t": "containers",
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
    "q": "A script logs Docker in to ECR once and runs all day. After some hours, pulls fail with an authentication error. Why?",
    "o": [
      "The ECR authorization token is valid for 12 hours",
      "ECR blocks a client after 100 pulls",
      "The repository was replicated to another Region",
      "Docker deletes credentials every hour"
    ],
    "a": [
      0
    ],
    "e": "The token from `aws ecr get-login-password` lasts 12 hours. Long jobs must log in again, or use the Amazon ECR credential helper.",
    "w": [
      "",
      "There is no such pull count limit.",
      "Replication copies images. It does not change logins.",
      "Docker keeps credentials. The token expired on the ECR side."
    ],
    "s": "https://docs.aws.amazon.com/AmazonECR/latest/userguide/registry_auth.html",
    "from": [
      "support-deploy:ctr-08"
    ]
  },
  {
    "id": "ctr-09",
    "t": "containers",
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
    "q": "Pods of one Deployment behave differently: some run the new code and some the old. The pod spec uses the image tag `latest`. What is the likely cause?",
    "o": [
      "The tag moved, so pods that pulled at different times got different images",
      "The Deployment's `maxSurge` is set too high for its number of replicas",
      "The Service caches responses, and some users still see answers from the old code",
      "The pods use different service accounts, and each account pulls its own image"
    ],
    "a": [
      0
    ],
    "e": "A tag such as latest can point to a new image at any time, so pods that start after a push can get different code from older pods. Kubernetes advises against latest in production. Use a tag that never moves, such as the commit ID, or the image digest.",
    "w": [
      "",
      "maxSurge only sets how many extra pods a rollout may create.",
      "Caching would not make some pods run different code.",
      "Service accounts change permissions, not the code that runs."
    ],
    "s": "https://kubernetes.io/docs/concepts/containers/images/",
    "from": [
      "support-deploy:ctr-09"
    ]
  },
  {
    "id": "ctr-10",
    "t": "containers",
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
    "q": "An EKS managed node group update fails with PodEvictionFailure. What is the most likely cause?",
    "o": [
      "A PodDisruptionBudget allows no disruptions",
      "The new nodes could not join the cluster within 15 minutes",
      "The node IAM role cannot pull images from ECR",
      "A pod's readiness probe fails on the new nodes"
    ],
    "a": [
      0
    ],
    "e": "In the upgrade phase, EKS drains each old node. If a pod does not leave within 15 minutes and the update was not forced, it fails with PodEvictionFailure. A strict PodDisruptionBudget is the usual blocker: kubectl get pdb -A shows 0 allowed disruptions. Fix the budget, or force the update with the customer's agreement.",
    "w": [
      "",
      "That fails with NodeCreationFailure, in the scale-up phase.",
      "That shows up as ImagePullBackOff on pods, not as an eviction failure.",
      "A failing readiness probe keeps a pod out of traffic. By itself it does not block an eviction. A PodDisruptionBudget does."
    ],
    "s": "https://docs.aws.amazon.com/eks/latest/userguide/managed-node-update-behavior.html",
    "from": [
      "support-deploy:ctr-10"
    ]
  },
  {
    "id": "ctr-11",
    "t": "containers",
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
    "q": "Three days ago a customer upgraded their EKS cluster by one minor version, and a critical workload broke. What can they do with the cluster itself?",
    "o": [
      "Roll it back to the previous minor version",
      "Nothing, because an EKS cluster cannot go back to an earlier version",
      "Roll it back to any earlier minor version within 30 days",
      "Pause the upgrade, and resume it after the workload is fixed"
    ],
    "a": [
      0
    ],
    "e": "EKS can roll a cluster back to the previous minor version within 7 days of an in-place upgrade. Roll back the managed node groups first. Add-ons are not rolled back. After 7 days, the way back is a new cluster and a migration.",
    "w": [
      "",
      "That was true before EKS added rollback. Now a cluster can go back one minor version.",
      "The window is 7 days, and only to the previous minor version.",
      "A control plane upgrade cannot be paused or stopped once it starts."
    ],
    "s": "https://docs.aws.amazon.com/eks/latest/userguide/rollback-cluster.html",
    "from": [
      "support-deploy:ctr-11"
    ]
  },
  {
    "id": "ctr-12",
    "t": "containers",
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
    "q": "A customer wants an ECS service to roll back by itself when its error-rate alarm fires during a deployment. What do you set up?",
    "o": [
      "Deployment alarms on the service, with rollback turned on",
      "A longer health check grace period for tasks in a deployment",
      "A larger desired count for the service, with an alarm on running tasks",
      "A lifecycle hook on the Auto Scaling group that starts a rollback"
    ],
    "a": [
      0
    ],
    "e": "ECS can mark a deployment failed when a named CloudWatch alarm goes into ALARM, and roll back to the last completed deployment if rollback is turned on. The deployment circuit breaker catches tasks that never reach a steady state; alarms catch a version that runs but hurts users.",
    "w": [
      "",
      "That gives new tasks more time before health checks count. It does not roll back when an alarm fires.",
      "More tasks do not change what happens when the alarm fires.",
      "Lifecycle hooks pause instance launches or terminations. They do not roll back an ECS deployment."
    ],
    "s": "https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-alarm-failure.html",
    "from": [
      "support-deploy:ctr-12"
    ]
  }
]);

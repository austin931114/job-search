# Fact check: ECS, ECR and EKS (2026-12-22)

One agent opened each page the drafts cited in this area and tried to refute each claim. A reference such as 06:46 means draft section 06, line 46, before the fixes. The fixes were applied, sometimes reworded, after the facts in dispute were read again on the live page. See `research/19-deployment-interview-guide-2026-12-22.md`.

Legend. Files: 01 = 01-sup-dep.html, 04 = 04-sup-dep-compare.html, 09 = 09-sup-dep-ecs.html, 10 = 10-sup-dep-eks.html, 16 = 16-sup-dep-scenarios.html, 17 = 17-sup-dep-patterns.html, 19 = 19-sup-dep-practice.html. Prefixes: ECS/ = https://docs.aws.amazon.com/AmazonECS/latest/developerguide/, ECSAPI/ = https://docs.aws.amazon.com/AmazonECS/latest/APIReference/, ECR/ = https://docs.aws.amazon.com/AmazonECR/latest/userguide/, EKS/ = https://docs.aws.amazon.com/eks/latest/userguide/, K8S/ = https://kubernetes.io/docs/, HELM/ = https://helm.sh/docs/. (h) = a helper agent fetched it. I fetched the rest.

1. PROBLEMS (worst first)

1. 04:30 | "up to 15 minutes per run" | OUTDATED | cited page: "up to a maximum value of 1,800 seconds (30 minutes)", https://docs.aws.amazon.com/lambda/latest/dg/configuration-timeout.html (changed Nov 19, 2026) | "up to 30 minutes per run". 11-sup-dep-lambda.html:15 has the same old limit.

2. 17:67 (I5) | "If the tag is reused, tasks started at different times got different images" | OUTDATED | ECS "resolves container image tags specified in the task definition to container image digests", ECS/deployment-type-ecs.html | "If the tag was pushed again, ECS still uses the digest it saved when the deployment started. If that image was deleted, new tasks fail."

3. 16:196 (card 20) | "maximumPercent at 100 with no spare capacity" | WRONG | at 100, ECS stops old tasks first and needs no spare capacity. It stalls only when it can neither stop nor start: "ensure that the scheduler can stop or start at least one task", ECS/service-event-messages-list.html | "minimumHealthyPercent and maximumPercent both at 100. Or, on EC2, minimumHealthyPercent at 100 with no spare capacity."

4. 17:29 (P6) | Helm: "someone has to decide to" | WRONG | "--rollback-on-failure: if set, Helm will rollback the upgrade to previous success release upon failure", HELM/helm/helm_upgrade/ | "Helm rolls back by itself only if the upgrade used --rollback-on-failure (--atomic in Helm 3)."

5. 17:32 (P7) | "helm rollback, which ends the pending state" | UNSUPPORTED | helm.sh documents "pending-install, pending-upgrade or pending-rollback" (HELM/helm/helm_status/) and "helm list --pending" (HELM/intro/cheatsheet/). It does not document the "another operation" error or this fix | label it field practice, not Helm docs.

6. 09:82, 16:168, 01:44 | "137 means memory" | WRONG (too narrow) | "exit code 137 means that the container received a SIGKILL signal", ECS/docker-diags.html. StopTask sends SIGKILL after "a default 30-second timeout", ECSAPI/API_StopTask.html (h) | "Exit code 137 means SIGKILL. Often that is memory. An app that ignores SIGTERM is also killed after the stop timeout."

7. 09:43 | CannotStartContainerError, "a bad command or entry point" | UNSUPPORTED | the only cause given: "If your container attempts to exceed the memory specified here, the container is stopped", ECS/cannot-start-container.html | "The container could not start. Read the error in the stopped reason."

8. 10:50 | "AmazonEC2ContainerRegistryReadOnly" | OUTDATED | "such as provided by the AmazonEC2ContainerRegistryPullOnly policy", EKS/create-node-role.html (h) | "such as AmazonEC2ContainerRegistryPullOnly (ReadOnly also works)".

9. 10:7, 10:68, 16:206 | the node role pulls images | WRONG on Fargate | "The Amazon EKS Pod execution role provides the IAM permissions to do this", EKS/pod-execution-role.html (h) | add: "On Fargate, the Pod execution role pulls them."

10. 09:16, 09:38, 19:11, 01:42 (also 04:56) | the execution role pulls the image | MISLEADING on EC2 | "For tasks with EC2, this is the container instance role", ECS/task_cannot_pull_image.html | add: "On the EC2 launch type, the docs name the container instance role for the pull."

11. 01:24 | the EKS node role gets "the image and secrets" | WRONG | pods use their own role: the secrets CSI provider "exchanges it for an IAM role", https://docs.aws.amazon.com/secretsmanager/latest/userguide/integrating_csi_driver.html | "One role lets the platform pull the image (the ECS task execution role, which also fetches secrets, or the EKS node role)."

12. 10:14 | "A change to it creates a new ReplicaSet" | WRONG | "rollout is triggered if and only if the Deployment's Pod template ... is changed", K8S/concepts/workloads/controllers/deployment/ | "A change to its pod template, such as a new image, creates a new ReplicaSet. Scaling does not."

13. 09:23 | grace period ignores "load balancer health checks" | INCOMPLETE | "ignores unhealthy Elastic Load Balancing, VPC Lattice, and container health checks", ECS/service_definition_parameters.html (h) | "ignores failing load balancer and container health checks".

14. 09:65 | "no basic auth credentials: not logged in, or the token expired" | INCOMPLETE. Also URL WRONG PAGE (ECR/common-errors.html lacks it) | "You have authenticated to a different region", ECR/common-errors-docker.html (h) | add "or logged in to another Region". Cite common-errors-docker.html.

15. 09:67 | "manifest unknown" means the tag is missing | UNSUPPORTED by cited pages | closest: "failed to resolve ref ... Verify that the image specified in the task definition matches the image in the repository", ECS/task_cannot_pull_image.html | cite that page.

16. 16:234 (card 24) | trust policy names "cluster, namespace and service account" | IRSA ONLY | "Each EKS Pod Identity association maps a role to a service account in a namespace". Trust principal: "pods.eks.amazonaws.com", EKS/pod-identities.html (h) | "For IRSA, the trust policy names them. For Pod Identity, the association does."

17. 10:58, 16:244 | "forbidden" means RBAC denies | INCOMPLETE | access entries can carry "Access policies", "pre-defined Kubernetes permissions templates maintained by AWS", EKS/access-entries.html (h) | "neither an EKS access policy nor Kubernetes RBAC allows the action".

18. 10:60 | "started before the role was attached" | IMPRECISE | "The annotation is not applied to Pods that are currently running", EKS/cni-iam-role.html (h) | "started before its service account got the annotation or Pod Identity association".

19. 09:50 | ECS Exec "opens a shell in a running container" | INCOMPLETE | "You can't turn on ECS Exec for existing tasks", ECS/ecs-exec.html | add: "if the task started with ECS Exec turned on."

20. 09:60 | replication | INCOMPLETE | "Any preexisting content in a repository isn't replicated", ECR/replication.html (h) | add: "Older images need a backfill."

21. 09:15 | Fargate "you pay per task" | IMPRECISE | "You pay for the amount of vCPU, memory, and storage resources consumed", https://aws.amazon.com/fargate/pricing/ | "you pay for the vCPU, memory and storage your tasks use."

22. 01:22 | CannotPullContainerError "points to the network path or permissions" | INCOMPLETE | "Check that the image exists in the repository", ECS/task_cannot_pull_image.html | add: "or a missing image or tag."

23. Knowledge Center URLs (10:46, 10:54, 10:62, 16:210, 16:219, 16:228, 16:246, 01:23) | COULD NOT CHECK | HTTP 403 on every automated fetch. Check them in a browser. Backup page that loads: EKS/troubleshooting.html#unauthorized ("error: You must be logged in to the server (Unauthorized)").

24. URL WRONG PAGE (partly): 09:52 stopped-task-errors.html (the meanings are on ECS/stopped-task-error-codes.html). 09:75 security_iam_id-based-policy-examples.html (no pull-only list. ECS/task_execution_IAM_role.html has one). 04:32 Beanstalk Welcome.html (no "zip" or "platform log". Use https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/troubleshooting.html).

2. OPEN QUESTIONS

1. "multiplies value by the latest service desired count ... clamped to a minimum of 3 and a maximum of 200 ... default value of 50". By default "Only consecutive failures count". Rollback goes to "the most recent deployment that is in a COMPLETED state". If there is none, "the deployment is stalled". ECS/deployment-circuit-breaker.html

2. "The default value for a replica service for minimumHealthyPercent is 100%". "The default maximumPercent value for a service using the REPLICA service scheduler is 200%". ECSAPI/API_DeploymentConfiguration.html

3. Yes, since Jul 17, 2025: "Amazon ECS now supports a built-in blue/green deployment strategy and deployment lifecycle hooks", https://aws.amazon.com/about-aws/whats-new/2025/07/amazon-ecs-built-in-blue-green-deployments/. Doc: ECS/deployment-type-blue-green.html. Linear and canary followed on Oct 30, 2025 (h).

4. "Stopped tasks only appear in the console for 1 hour", ECS/stopped-task-errors.html. "stopped tasks appear in the returned results for at least one hour", ECSAPI/API_DescribeTasks.html.

5. SIGKILL is confirmed. Memory is only a common cause (problem 6). Kubernetes shows "exitCode: 137" with "reason: OOMKilled", K8S/tasks/configure-pod-container/assign-memory-resource/. ECS/out-of-memory.html does not mention 137.

6. Confirmed. "A regional token is valid for 12 hours in the same AWS Region that issued the token", ECR/registry_auth.html (h). ECR/vpc-endpoints.html names com.amazonaws.region.ecr.dkr and ecr.api. It says "The gateway endpoint is required because Amazon ECR uses Amazon S3 to store your image layers".

7. "Sensitive data is injected into your container when the container is initially started. If the secret is subsequently updated or rotated, the container will not receive the updated value automatically." ECS/secrets-envvar-secrets-manager.html

8. Confirmed: "The default value is 25%" (both), "This defaults to 600", "Kubernetes takes no action on a stalled Deployment other than to report a status condition with reason: ProgressDeadlineExceeded". K8S/concepts/workloads/controllers/deployment/

9. Pending states: yes (problem 5). I could not confirm the error text or rollback as the fix on helm.sh. Rename: yes, "--atomic → --rollback-on-failure". "The existing flags remain, but emit a deprecated warning", HELM/overview/.

10. Node role: PullOnly (problem 8). "The aws-auth ConfigMap is deprecated", EKS/auth-configmap.html (h). Unauthorized string: EKS/troubleshooting.html#unauthorized (h). Forbidden: "responds with an HTTP 403 (Forbidden) status", K8S/reference/access-authn-authz/authorization/. IRSA trust: "system:serviceaccount:$namespace:$service_account", EKS/associate-service-account-role.html (h). Pod Identity: see problem 16. Not supported on Fargate (h). Restart: the docs state it for IRSA (problem 18) and only imply it for Pod Identity.

3. CONFIRMED

About 100 claims (09: 26, 10: 19, 16 cards 17 to 25: 33, 19: 9, 01: 5, 17: 5, 04: 4).
Load and support: ECS/ Welcome, task-iam-roles, deployment-type-ecs, deployment-circuit-breaker, deployment-type-blue-green, service-event-messages, task_cannot_pull_image, resource-initialization-error, ecs-exec, secrets-envvar-secrets-manager, task_execution_IAM_role (for Fargate). ECR/ registry_auth, repository-policies, vpc-endpoints, replication, LifecyclePolicies. EKS/ what-is-eks, access-entries, iam-roles-for-service-accounts, pod-identities. K8S/ controllers/deployment, liveness-readiness-startup-probes, debug-pods, pod-lifecycle. HELM/helm/helm_rollback/ and helm_history/ (Helm 4.3.3). Beanstalk Welcome. Only partly support: ECS/stopped-task-errors, ECR/security_iam_id-based-policy-examples, ECR/common-errors, EKS/create-node-role. Contradicts its claim: Lambda configuration-timeout. No 404s or redirects. I edited no files.

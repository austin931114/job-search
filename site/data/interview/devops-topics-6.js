// Containers and pipelines interview guide, part 8: moving a monolith to containers, and four things that AWS customers
// get stuck on (CodePipeline, CloudFormation, kubectl, and an Ingress without a load balancer). Written 2026-12-23.
// Which report or customer question stands behind each one: research/56-more-questions-aws-support-2026-12-23.md.
// Every AWS and Kubernetes fact was read on the linked page that day.
(function () {
  var G = window.INTERVIEW.devops;
  G.sources = G.sources || {};
  Object.assign(G.sources, {
    "x6-rtam": { t: "Glassdoor: an Amazon technical account manager question page, undated (seen in search results only)", g: "Reports from candidates and interviewers", u: "https://www.glassdoor.com/Interview/1-Tell-about-yourself-2-Why-AWS-and-why-do-you-think-you-fit-for-the-TAM-role-3-Most-challenging-task-performed-w-QTN_4165528.htm" },
    "x6-post": { t: "AWS posting: Cloud Support Engineer, Deployment and DevOps, Mexico City (read 2026-12-23)", u: "https://atoz.amazon/en-us/jobs/job/10604686" },
    "x6-r37764": { t: "PracHub: Mphasis DevOps engineer, story reported February 2026 (second-hand)", g: "Reports from candidates and interviewers", u: "https://prachub.com/interview-experiences/mphasis-devops-engineer-interview-on-ci-cd-troubleshooting-37764" },
    "x6-r13555": { t: "PracHub: BMW Group DevOps engineer, story reported November 2024 (second-hand)", g: "Reports from candidates and interviewers", u: "https://prachub.com/interview-experiences/bmw-group-devops-engineer-interview-on-infrastructure-deployment-and-troubleshooting-13555" },
    "x6-so-art": { t: "Stack Overflow: no matching artifact paths (44,000 views)", g: "AWS", u: "https://stackoverflow.com/questions/41626522/aws-codebuild-codepipeline-no-matching-artifact-paths-found" },
    "x6-so-pass": { t: "Stack Overflow: cross-account pass role isn't allowed (74,000 views)", g: "AWS", u: "https://stackoverflow.com/questions/48362572/aws-codepipeline-error-cross-account-pass-role-is-not-allowed" },
    "x6-so-review": { t: "Stack Overflow: a stack stuck in REVIEW_IN_PROGRESS (40,000 views)", g: "AWS", u: "https://stackoverflow.com/questions/46394040/aws-cloud-formation-stuck-in-review-in-progress" },
    "x6-so-role": { t: "Stack Overflow: a stack whose role is gone (32,000 views)", g: "AWS", u: "https://stackoverflow.com/questions/48709423/unable-to-delete-cfn-stack-role-is-invalid-or-cannot-be-assumed" },
    "x6-so-exists": { t: "Stack Overflow: the resource already exists (100,000 views)", g: "AWS", u: "https://stackoverflow.com/questions/58268397/how-to-re-deploy-stack-when-getting-resource-already-exists-in-stack-error-wi" },
    "x6-so-8080": { t: "Stack Overflow: kubectl and localhost:8080 (138,000 views)", g: "Kubernetes", u: "https://stackoverflow.com/questions/72334044/the-connection-to-the-server-localhost8080-was-refused-did-you-specify-the-ri" },
    "x6-so-login": { t: "Stack Overflow: \"You must be logged in to the server\" (179,000 views)", g: "Kubernetes", u: "https://stackoverflow.com/questions/75406313/couldnt-get-current-server-api-group-list-the-server-has-asked-for-the-client" },
    "x6-strangler": { t: "Strangler fig pattern", g: "AWS", u: "https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/strangler-fig.html" },
    "x6-12f": { t: "The Twelve-Factor App: processes", g: "Source code and specifications", u: "https://12factor.net/processes" },
    "x6-ecsvol": { t: "Storage for ECS tasks", g: "AWS", u: "https://docs.aws.amazon.com/AmazonECS/latest/developerguide/using_data_volumes.html" },
    "x6-guide": { t: "Decision guide: containers on AWS", g: "AWS", u: "https://docs.aws.amazon.com/decision-guides/latest/decision-guides/choosing-aws-container-service.html" },
    "x6-albrule": { t: "Application Load Balancer: listener rules", g: "AWS", u: "https://docs.aws.amazon.com/elasticloadbalancing/latest/application/listener-rules.html" },
    "x6-albact": { t: "Application Load Balancer: actions and weights", g: "AWS", u: "https://docs.aws.amazon.com/elasticloadbalancing/latest/application/rule-action-types.html" },
    "x6-artifact": { t: "CodePipeline: input and output artifacts", g: "AWS", u: "https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html" },
    "x6-cpcb": { t: "CodePipeline: the CodeBuild action", g: "AWS", u: "https://docs.aws.amazon.com/codepipeline/latest/userguide/action-reference-CodeBuild.html" },
    "x6-cross": { t: "CodePipeline: resources in another account", g: "AWS", u: "https://docs.aws.amazon.com/codepipeline/latest/userguide/pipelines-create-cross-account.html" },
    "x6-action": { t: "CodePipeline: what an action needs", g: "AWS", u: "https://docs.aws.amazon.com/codepipeline/latest/userguide/action-requirements.html" },
    "x6-conn": { t: "Connections: finish a pending one", g: "AWS", u: "https://docs.aws.amazon.com/dtconsole/latest/userguide/connections-update.html" },
    "x6-cprb": { t: "CodePipeline: roll back a stage", g: "AWS", u: "https://docs.aws.amazon.com/codepipeline/latest/userguide/stage-rollback.html" },
    "x6-cptr": { t: "CodePipeline: troubleshooting", g: "AWS", u: "https://docs.aws.amazon.com/codepipeline/latest/userguide/troubleshooting.html" },
    "x6-spec": { t: "CodeBuild: the buildspec file", g: "AWS", u: "https://docs.aws.amazon.com/codebuild/latest/userguide/build-spec-ref.html" },
    "x6-phase": { t: "CodeBuild: build phases", g: "AWS", u: "https://docs.aws.amazon.com/codebuild/latest/userguide/view-build-details-phases.html" },
    "x6-cbssm": { t: "CodeBuild: look into a running build", g: "AWS", u: "https://docs.aws.amazon.com/codebuild/latest/userguide/session-manager.html" },
    "x6-passrole": { t: "IAM: permission to pass a role", g: "AWS", u: "https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_use_passrole.html" },
    "x6-delstack": { t: "CloudFormation: DeleteStack", g: "AWS", u: "https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_DeleteStack.html" },
    "x6-changeset": { t: "CloudFormation: CreateChangeSet", g: "AWS", u: "https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_CreateChangeSet.html" },
    "x6-cfnrole": { t: "CloudFormation: service role", g: "AWS", u: "https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-iam-servicerole.html" },
    "x6-protect": { t: "CloudFormation: termination protection", g: "AWS", u: "https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-protect-stacks.html" },
    "x6-import": { t: "CloudFormation: import existing resources", g: "AWS", u: "https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/import-resources.html" },
    "x6-kcsrc": { t: "Kubernetes client source: the default server", g: "Source code and specifications", u: "https://github.com/kubernetes/client-go/blob/master/tools/clientcmd/client_config.go" },
    "x6-ekskc": { t: "EKS: connect kubectl to a cluster", g: "AWS", u: "https://docs.aws.amazon.com/eks/latest/userguide/create-kubeconfig.html" },
    "x6-eksep": { t: "EKS: public and private API endpoint", g: "AWS", u: "https://docs.aws.amazon.com/eks/latest/userguide/cluster-endpoint.html" },
    "x6-kctr": { t: "Troubleshooting kubectl", g: "Kubernetes", u: "https://kubernetes.io/docs/tasks/debug/debug-cluster/troubleshoot-kubectl/" },
    "x6-kcfile": { t: "kubeconfig files", g: "Kubernetes", u: "https://kubernetes.io/docs/concepts/configuration/organize-cluster-access-kubeconfig/" },
    "x6-eksalb": { t: "EKS: web traffic with an Application Load Balancer", g: "AWS", u: "https://docs.aws.amazon.com/eks/latest/userguide/alb-ingress.html" },
    "x6-lbcsub": { t: "AWS Load Balancer Controller: how it finds subnets", g: "Kubernetes", u: "https://kubernetes-sigs.github.io/aws-load-balancer-controller/latest/deploy/subnet_discovery/" },
    "x6-lbcann": { t: "AWS Load Balancer Controller: annotations", g: "Kubernetes", u: "https://kubernetes-sigs.github.io/aws-load-balancer-controller/latest/guide/ingress/annotations/" },
    "x6-lbchelm": { t: "EKS: install the Load Balancer Controller", g: "AWS", u: "https://docs.aws.amazon.com/eks/latest/userguide/lbc-helm.html" },
    "x6-auto": { t: "EKS Auto Mode: load balancers", g: "AWS", u: "https://docs.aws.amazon.com/eks/latest/userguide/auto-configure-alb.html" }
  });
  G.topics = (G.topics || []).concat([
    { id: "mono", group: "docker", imp: "more", title: "Move a monolith to containers: ECS or EKS, and where the data goes",
      terms: ["strangler-fig", "stateless-app", "statefulset", "ecs", "eks", "target-group"],
      what: "A monolith is one big program that does everything. Putting it in a container doesn't mean cutting it into small services. These are two projects, and the first one is much smaller. In both, the important question is what the app keeps on its own disk or in its memory, because a container can be replaced at any time.",
      why: "More important: an undated Amazon technical account manager report asks how to move a customer's monolith to small services, whether ECS or EKS, and what to do with an app that keeps state. [[x6-rtam]]",
      table: { head: ["What the app keeps", "Where it goes", "Why"],
        rows: [
          ["Sessions of users who are logged in", "Redis or Memcached", "The next request may reach another copy [[x6-12f]]"],
          ["Uploaded files", "S3, or EFS if the app needs a folder", "Every copy sees the same files"],
          ["The database", "RDS or Aurora, outside the containers", "Backups and failover are the service's job"],
          ["Settings and passwords", "Parameter Store and Secrets Manager", "The same image runs in test and production"],
          ["A disk that must stay with one copy", "A StatefulSet with a volume on EKS, or EFS on ECS", "A StatefulSet gives each copy its own name and disk. An EBS volume of an ECS service goes away with its task [[k-sts x6-ecsvol]]"]
        ] },
      breaks: [
        "**Everything at once.** A rewrite in one step is a big risk. The usual way is to replace one piece at a time and keep the old app running. AWS calls this the strangler fig pattern. [[x6-strangler]]",
        "**Sticky sessions as the solution.** They hide the problem: when a container is replaced, its users are logged out. [[x6-12f]]",
        "**Kubernetes because it's modern.** ECS is less to learn and to run. EKS is right when the team already uses Kubernetes, or needs its tools. [[x6-guide]]",
        "**Services that share one database.** Then nobody can change a table alone, and the pieces still depend on each other."
      ],
      checks: [
        "What does the app write to its own disk? Look for uploads, reports and log files.",
        "Restart the app: are the users still logged in? If not, the sessions are in its memory.",
        "Does it start with nothing but settings from outside, on a machine that nobody prepared by hand?",
        "Does it finish its work and stop when it gets the stop signal?"
      ],
      q: "A customer has one large app and wants to move it to containers on AWS. How would you plan it?",
      a: "First I'd ask why. Do they want faster releases, lower costs, or fewer outages? That decides how far to go. Then I'd do it in two steps. Step one: put the whole app into one image and run it on ECS or EKS as it is. Before that, I look for state. If it saves sessions in memory or uploads on its own disk, those have to move out: sessions to Redis, files to S3, the database to RDS. After that, any copy can be replaced. Step two, only if they need it: take out one piece at a time. The load balancer sends one path, for example slash payments, to the new service, and the rest still goes to the old app. If the new piece fails, I send the path back. For most teams I'd choose ECS on Fargate, because there's less to run. I'd choose EKS if they already know Kubernetes or need its tools. An app that really needs its own disk can move too, with a StatefulSet on EKS, for example. But I'd ask first if a managed database can do that job.",
      basis: "know",
      short: "First I'd ask why they want it. Then two steps. Step one: the whole app in one image, after its state has moved out: sessions to Redis, files to S3, the database to RDS. Step two, only if they need it: take out one piece at a time, and let the load balancer send one path to the new service. ECS on Fargate is less to run. EKS fits a team that already uses Kubernetes.",
      points: [
        "Ask what they want to gain before you cut anything.",
        "Step one: the whole app in one image, as it is.",
        "Move the state out first: sessions, files and the database.",
        "Step two: replace one piece at a time, with a way back.",
        "ECS is less to run. EKS fits teams that need Kubernetes itself."
      ],
      next: [
        { q: "Can an app that keeps state run in containers at all?",
          a: "Yes, but the state needs a place outside the container. On EKS, a StatefulSet gives each copy a fixed name and its own disk. On ECS, EFS keeps the data. For databases, I'd still suggest a managed service first. [[k-sts x6-ecsvol]]" },
        { q: "How do you send only a part of the traffic to the new service?",
          a: "With a rule on the Application Load Balancer. A rule can look at the path, such as `/payments/*`, and send it to another target group. It can also split the traffic by weight, so I can start with a few percent. [[x6-albrule x6-albact]]" },
        { q: "Which piece do you take out first?",
          a: "A small one with few connections to the rest, that changes often or needs to scale alone. Not the login and not the payment, because the team should learn on something that may fail." }
      ] },
    { id: "cp-fail", group: "cicd", imp: "more", title: "A CodePipeline run fails: go stage by stage",
      terms: ["codepipeline", "codebuild", "build-artifact", "iam-role", "customer-managed-key"],
      what: "CodePipeline passes a ZIP file from stage to stage through an S3 bucket. That file is called an artifact. So most failures are one of three things: the stage didn't get the file, it isn't allowed to do its work, or the work itself failed. [[x6-artifact]]",
      why: "More important: two DevOps candidates had to find out why a deployment in a pipeline failed, at Mphasis (February 2026) and at BMW (November 2024). The messages below come from customers. [[x6-r37764 x6-r13555 x6-so-art x6-so-pass]]",
      table: { head: ["Stage", "What you see", "The usual reason"],
        rows: [
          ["Source", "The connection to GitHub is `Pending`", "It was made with the CLI or CloudFormation. Somebody has to finish it once in the console [[x6-conn]]"],
          ["Build", "`YAML file does not exist`", "There's no `buildspec.yml` in the root of the source, or the project points to another name [[x6-spec]]"],
          ["Build", "`no matching artifact paths found`", "The path under `artifacts: files` is wrong, or the build failed earlier and made no files [[x6-spec x6-phase]]"],
          ["Deploy", "It hangs and never ends, with Elastic Beanstalk", "The pipeline's role lacks `elasticbeanstalk:DescribeEvents` [[x6-cptr]]"],
          ["Any, with two accounts", "`Cross-account pass role is not allowed`", "A service takes only a role from its own account. The other account needs a role that the pipeline can assume [[x6-passrole x6-cross]]"]
        ] },
      ex: { label: "The first commands",
        code: "aws codepipeline get-pipeline-state --name shop     # which stage failed, and its message\naws codebuild batch-get-builds --ids shop:BUILD-ID \\\n  --query \"builds[0].phases[].[phaseType,phaseStatus,contexts[0].message]\" --output table" },
      breaks: [
        "**The last error hides the first.** CodeBuild tries to upload the artifacts even if the build failed. So the message about missing files can be only the result. Read the phases from the top. [[x6-phase]]",
        "**You only press Retry.** It helps with a short network problem. If it fails twice in the same place, read the log.",
        "**The default key across accounts.** The other account can't use the AWS managed key of the bucket. It takes a customer managed key, and the key's ARN instead of its alias. [[x6-cross]]",
        "**Two inputs, one buildspec.** If a build gets several artifacts, CodeBuild looks for the buildspec only in the one that is set as `PrimarySource`. [[x6-cpcb]]"
      ],
      checks: [
        "Which stage and which action failed, and which run was the last good one?",
        "The input: did the stage get its artifact, and is the file in it that it needs?",
        "The permission: which role does this action use, and what does the message say it may not do?",
        "The work: the build log, or the events of the service that deploys."
      ],
      q: "A customer's pipeline worked yesterday, and today it fails. How do you find the reason?",
      a: "I start with where it failed: source, build or deploy. The pipeline shows the stage and a message, and that already removes most of the possible reasons. Then I ask what changed since the last good run: the code, a setting, a permission, or nothing they know of. If the source failed, I look at the connection to GitHub. If the build failed, I open the build and read its phases from the top, because the first failed phase counts. CodeBuild still tries to upload files after a failed build, so the last message is often misleading. If the deploy failed, I leave the pipeline and go to the service behind it, for example the events in CodeDeploy, CloudFormation or ECS, because the pipeline only repeats a short version. In every stage, I ask the same three questions. Did it get its input file? Is its role allowed to do this? Did the work itself fail? Meanwhile, if production is broken, I'd help them back to the last good version first, and look for the reason after that.",
      basis: "know",
      short: "First I look at which stage failed: source, build or deploy. Then I ask what changed since the last good run. For a build, I read the phases from the top, because the first failure counts, and the last message can mislead. For a deploy, I read the events of the service behind it. In every stage I ask: did it get its input, is its role allowed, and did the work itself fail?",
      points: [
        "Find the stage that failed: source, build or deploy.",
        "Ask what changed since the last good run.",
        "Build: read the phases from the top. The first failure counts.",
        "Deploy: read the events of the service behind it.",
        "In each stage: the input, the permission, or the work itself."
      ],
      next: [
        { q: "The build says that it found no matching artifact paths. What do you check?",
          a: "First whether an earlier phase failed, because then there are no files. If not, I compare the path in the buildspec with the real folder. The path counts from the source folder, or from `base-directory` if that is set. An `ls -R` at the end of the build shows it. [[x6-spec x6-phase]]" },
        { q: "How do you look inside a build that fails only there?",
          a: "Put the command `codebuild-breakpoint` into the buildspec and start the build with a session connection. It stops at that line, and you can log in with Session Manager. [[x6-cbssm]]" },
        { q: "The pipeline is in account A and deploys to account B. What has to be in place?",
          a: "Three things. A customer managed key and a bucket policy, so that B can read the artifact. A role in B that trusts A and may deploy. And in A, the pipeline's role is allowed to assume that role. The role goes into the deploy action. [[x6-cross x6-action]]" },
        { q: "Production is broken after this run. What do you do in the pipeline?",
          a: "Roll the stage back to its last good execution, by hand or automatically on failure. That starts the earlier version again. A change to the database may need its own way back. [[x6-cprb]]" }
      ] },
    { id: "cfn-stuck", group: "iac", imp: "more", title: "CloudFormation: REVIEW_IN_PROGRESS, a missing role, or \"already exists\"",
      terms: ["cfn-stack", "change-set", "rollback-complete", "deletion-policy", "iam-role"],
      what: "Three states that confuse customers, because the template isn't the problem: a stack that was never really created, a stack whose role is gone, and a name that somebody else already uses. For missing signals, failed rollbacks and stacks that can't be deleted, see CloudFormation and CDK: stacks, rollbacks and stuck states.",
      why: "More important: CloudFormation belongs to the Deployment area, where an interview can go deep. No report names these three states, and the posting for that team names no AWS deployment tool. They're customer problems with 32,000 to 100,000 views each on Stack Overflow. [[x6-so-review x6-so-role x6-so-exists]]",
      table: { head: ["What you see", "What it means", "What to do"],
        rows: [
          ["`REVIEW_IN_PROGRESS`", "Somebody made a change set for a new stack and never ran it. There are no resources [[a-status2 x6-changeset]]", "Run the change set, or delete the stack"],
          ["`Role ... is invalid or cannot be assumed`", "CloudFormation remembers the role that the stack was made with, and it was deleted [[x6-cfnrole x6-delstack]]", "Give another role for the delete, or create the old one again for a moment"],
          ["`... already exists`", "The template asks for a fixed name, and a resource with that name is there already", "Find out who owns it. Then use another name, or import it [[x6-import]]"]
        ] },
      ex: { label: "Delete a stack whose role is gone",
        code: "aws cloudformation describe-stacks --stack-name shop \\\n  --query \"Stacks[0].[StackStatus,RoleARN]\"\n\naws cloudformation delete-stack --stack-name shop \\\n  --role-arn arn:aws:iam::111122223333:role/cfn-delete",
        note: "The new role must trust `cloudformation.amazonaws.com`, and it needs the rights to delete what's in the stack. The person needs `iam:PassRole` for it. [[x6-cfnrole]]" },
      breaks: [
        "**The old resource came from an old stack.** With `DeletionPolicy: Retain`, a bucket or a table stays when its stack is deleted. The next create then finds the name in use. [[a-del]]",
        "**You delete the existing resource to make room.** It may hold data or serve another team. Look at its tags and its content first.",
        "**You use a force delete too early.** It works only on a stack that is already in `DELETE_FAILED`, and what couldn't be deleted stays in the account. [[x6-delstack]]"
      ],
      cmds: [
        { c: "aws cloudformation describe-stack-events --stack-name shop", m: "The newest event comes first, so go down to the earliest one with `FAILED`. It has the name and the reason. [[a-status2]]" },
        { c: "aws cloudformation describe-stack-resources --physical-resource-id NAME", m: "Which stack owns the resource with this name? No answer means that no stack in this Region does." }
      ],
      q: "A customer's stack fails with \"already exists\", but they say that they never created that resource. What now?",
      a: "I believe them, but something with that name is there, so I look for it. First I read the event and note the type and the name. Then I check whether another stack owns it. Often it's a leftover: an earlier stack was deleted, but its bucket or its log group stayed, either because the template says keep it, or because a service made it by itself. If nobody owns it and it's empty, they can delete it and try again. If it holds data, I'd never delete it to make room. Then there are two ways. They can choose another name, or better, let CloudFormation make up the name, so that this never happens again. Or they can import the resource, so that the stack takes it over with its data. I'd ask which one they want, because the import needs the template to match what's really there. At the end I'd tell them why it happened, because fixed names also stop them from running the same template twice.",
      basis: "know",
      short: "Something with that name is there, so I look for it before anybody deletes anything. Often it's a leftover from an earlier stack that was told to keep it. If it's empty and nobody owns it, they can remove it. If it holds data, they either choose another name or import it into the stack. The best fix for later is to let CloudFormation choose the names.",
      points: [
        "Read the event: which type, and which name?",
        "Find the owner: another stack, or a leftover of an old one.",
        "Never delete a resource with data just to make room.",
        "Use another name, or import the resource into the stack.",
        "Let CloudFormation choose names, so it can't happen again."
      ],
      next: [
        { q: "A stack has been in REVIEW_IN_PROGRESS for days. Is something stuck?",
          a: "No. Someone made a change set for a new stack and never ran it. There are no resources, but the stack counts toward the limit. They can run the change set or delete the stack. [[a-status2 x6-changeset]]" },
        { q: "How do you stop CloudFormation from deleting a database with the stack?",
          a: "Set `DeletionPolicy` to `Retain` or `Snapshot` on that resource, and turn on termination protection for the stack. Then a wrong click doesn't take the data away. [[a-del x6-protect]]" }
      ] },
    { id: "kubectl", group: "k8s", imp: "more", title: "kubectl can't reach the cluster: read the message",
      terms: ["eks", "aws-sts", "iam-role", "k8s-control-plane"],
      what: "`kubectl` is only a program on your computer. It reads a file, the kubeconfig, which says where the cluster is and who you are. So the message tells you which part is missing: the file, the way to the cluster, or the right to come in. [[x6-kcfile]]",
      why: "More important: Kubernetes comes up in cloud support reports, and this is the first problem that a new user has. Two of these messages have 138,000 and 179,000 views on Stack Overflow. They're customer questions, not interview reports. [[x6-so-8080 x6-so-login]]",
      table: { head: ["Message", "What it means", "What to do"],
        rows: [
          ["`localhost:8080 was refused`", "It found no kubeconfig, so it tried its default address [[x6-kcsrc]]", "`aws eks update-kubeconfig`, as the same user who runs kubectl [[x6-ekskc]]"],
          ["`i/o timeout`", "There's no way to the cluster", "The VPN, the firewall, or an endpoint that is private only [[x6-kctr x6-eksep]]"],
          ["`no such host`", "The name of the cluster's address can't be found", "The cluster was deleted, or DNS doesn't work here"],
          ["`You must be logged in to the server`", "The cluster doesn't know who you are", "`aws sts get-caller-identity`: is it the right account and role?"],
          ["`Forbidden`", "It knows you, but you may not do this", "The access entry or the role inside the cluster"]
        ] },
      ex: { label: "From nothing to a working kubectl",
        code: "aws sts get-caller-identity                              # who am I?\naws eks update-kubeconfig --region us-east-1 --name shop  # write the file\nkubectl config get-contexts                              # which cluster is active?\nkubectl get nodes" },
      breaks: [
        "**`sudo kubectl`.** Then it reads the file of the root user, which isn't there, and tries `localhost:8080`.",
        "**The wrong cluster.** One file can hold several clusters. `kubectl config get-contexts` marks the active one with a star. [[x6-kctr]]",
        "**It works on a laptop, but not in the pipeline.** The pipeline has its own role. It needs its own kubeconfig, and its role needs access to the cluster."
      ],
      cmds: [
        { c: "kubectl config current-context", m: "The cluster that it talks to now. An error means that no file was found, or none is chosen." },
        { c: "kubectl get nodes -v=6", m: "Shows the address that it calls, and the answer code." },
        { c: "aws eks describe-cluster --name shop --query cluster.resourcesVpcConfig", m: "Is the endpoint public, private or both, and which addresses may use it? [[x6-eksep]]" }
      ],
      q: "A customer runs kubectl and gets \"The connection to the server localhost:8080 was refused\". What's wrong?",
      a: "Their kubectl doesn't know any cluster. It normally reads a file with the address of the cluster and the login. If it doesn't find one, it tries a default address on their own machine, port 8080, and nothing listens there. So the cluster itself is probably fine. I'd ask which machine they're on and which user they are, because the file belongs to one user. If they put sudo in front, that alone explains it. Then I'd have them create the file. For EKS that's aws eks update-kubeconfig, with the Region and the name of the cluster. After that, kubectl get nodes should answer. If the message changes, that's progress, because each message points to another part. A timeout is about the network, so I'd ask about a VPN or a private endpoint. Must be logged in means that the cluster doesn't accept who they are, so I'd check the AWS identity. And forbidden means that they're in, but not allowed to do this one thing.",
      basis: "know",
      short: "Their kubectl knows no cluster. Without a config file, it tries a default address on their own machine, and nothing listens there. So the cluster is probably fine. I'd ask which user runs it, because `sudo` alone can cause this. Then they create the file with `aws eks update-kubeconfig`. If the message changes, that helps: a timeout is the network, not logged in is the identity, and forbidden is a missing permission.",
      points: [
        "`localhost:8080` means that kubectl found no config file.",
        "Create it with `aws eks update-kubeconfig`, as the same user.",
        "A timeout is about the network: VPN, firewall or a private endpoint.",
        "\"Must be logged in\" is about who you are.",
        "\"Forbidden\" is about what you may do."
      ],
      next: [
        { q: "It says \"You must be logged in to the server\". What do you check?",
          a: "Who is calling: `aws sts get-caller-identity`. It must be an identity that the cluster knows, through an access entry or the older `aws-auth` map. Expired credentials can give the same message. EKS access and nodes: follow-up chains goes on from here." },
        { q: "Why can a colleague reach the cluster, and I can't?",
          a: "Either the network or the identity is different. If I get a timeout, my colleague is probably in the VPN, or their address is on the list of allowed addresses. If I get an answer that refuses me, it's the identity. [[x6-eksep]]" }
      ] },
    { id: "eks-lb", group: "k8s", imp: "more", title: "An Ingress on EKS gets no load balancer",
      terms: ["k8s-ingress", "eks", "public-subnet", "private-subnet", "load-balancer"],
      what: "An Ingress is only a wish list: which host and path go to which Service. On EKS, a program in the cluster, the AWS Load Balancer Controller, reads it and creates the load balancer. If the address stays empty, the controller is missing, or it can't do its work. [[k-ing x6-eksalb]]",
      why: "More important: the posting for the Deployment team of AWS Support names Kubernetes, and this is a common customer case. No AWS support report names it, though. The topic Ingress and Gateway: traffic from outside explains the idea and is the one to study first. [[x6-post]]",
      ex: { label: "Ask the Ingress, then the controller",
        code: "kubectl get ingress shop                 # is ADDRESS empty?\nkubectl describe ingress shop            # the events name the reason\nkubectl get pods -n kube-system -l app.kubernetes.io/name=aws-load-balancer-controller\nkubectl logs -n kube-system -l app.kubernetes.io/name=aws-load-balancer-controller" },
      table: { head: ["What you find", "The reason", "What to do"],
        rows: [
          ["No events at all", "No controller, or the Ingress names another class", "Install the controller, and set `ingressClassName: alb` [[x6-eksalb]]"],
          ["It can't find suitable subnets", "It needs two subnets in different zones, each with at least eight free addresses [[x6-eksalb]]", "Check the tags below, or name the subnets in an annotation"],
          ["`AccessDenied`", "The controller's own role lacks rights", "Give it the IAM policy from the install guide [[x6-lbchelm]]"],
          ["The controller restarts, on Fargate", "It can't ask for its Region and VPC there", "Set `region` and `vpcId` at the install [[x6-lbchelm]]"]
        ] },
      breaks: [
        "**The subnet tags.** Public subnets need `kubernetes.io/role/elb = 1`, private ones `kubernetes.io/role/internal-elb = 1`. Newer versions can also work it out from the route table, but AWS still recommends the tags. [[x6-eksalb x6-lbcsub]]",
        "**Auto Mode is different.** EKS Auto Mode brings its own controller, with the name `eks.amazonaws.com/alb`, and there the subnet tags are required. [[x6-auto]]",
        "**There is an address, but the page gives an error.** Then the load balancer exists, and you look at its targets instead."
      ],
      cmds: [
        { c: "kubectl get ingressclass", m: "Which classes exist, and which controller is behind each one." },
        { c: "aws ec2 describe-subnets --filters Name=tag:kubernetes.io/role/elb,Values=1", m: "The public subnets that carry the tag. Look at the zone and at the free addresses. [[x6-lbcsub]]" }
      ],
      q: "A customer created an Ingress on EKS, but it never gets an address. How do you find out why?",
      a: "An Ingress alone does nothing. Some controller has to read it and build the load balancer. So first I'd run kubectl describe on the Ingress and read the events. If there are none, probably nobody is listening: the controller isn't installed, or the Ingress names another class. If there are events, they usually say what's wrong. The most common one is that the controller can't find the right subnets. It needs at least two, in different Availability Zones, with some free addresses, and it finds them by their tags. There's one tag for public subnets and another one for private ones. The second common one is a missing permission, because the controller calls the AWS API with its own role. For more detail, I read the controller's log. After the fix, the address should appear in a few minutes. If it does, but the page shows an error, that's the next question, and I'd look at the health of the targets. I'd also ask if they use EKS Auto Mode, because it has its own controller with other settings.",
      basis: "know",
      short: "An Ingress alone does nothing: a controller has to read it and build the load balancer. So I run `kubectl describe` and read the events. No events: the controller isn't there, or the class is wrong. A message about subnets: it needs two, in different zones, with the right tags. AccessDenied: the controller's own role lacks rights. The controller's log has the details.",
      points: [
        "An Ingress does nothing until a controller reads it.",
        "No events: no controller, or the wrong class.",
        "Subnets: at least two zones, free addresses and the right tags.",
        "AccessDenied is about the controller's role, not the user's.",
        "EKS Auto Mode has its own controller and needs the tags."
      ],
      next: [
        { q: "The load balancer is there, but it's internal, and the customer wanted a public one. Why?",
          a: "Internal is the default for the controller. The annotation `alb.ingress.kubernetes.io/scheme: internet-facing` makes it public. The controller then builds a new load balancer, because the old one can't be switched. So its address changes, too. [[x6-lbcann]]" },
        { q: "Can several Ingresses share one load balancer?",
          a: "Yes, with the same group name in an annotation. That saves money, but everybody who may create an Ingress in that group can change the rules for the others. [[x6-eksalb]]" }
      ] }
  ]);
})();

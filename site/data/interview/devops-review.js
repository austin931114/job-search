// Containers and pipelines interview guide, part 2: the quick review, how to answer (with the live round), and commands by question.
(function () {
  var G = window.INTERVIEW.devops;
  G.ideas = [
    { same: "devops#image", imp: "more", t: "In a Dockerfile, the order is the speed.",
      d: "Docker reuses the steps up to the first one that changed. So copy the package list and install the packages before you copy the code. [[d-inval d-opt]]" },
    { same: "devops#dfail", imp: "more", t: "`exec format error` means the wrong CPU type.",
      d: "An image built on an Apple laptop is for ARM, and most servers need `linux/amd64`. Build with `--platform`. [[man-execve d-plat]]" },
    { same: "sup-dep-eks", imp: "more", t: "Say which stage failed.",
      d: "Placing the Pod, pulling the image, starting it, keeping it running, or sending it traffic. Each stage leaves its evidence in its own place. [[k-dbgpod]]" },
    { same: "devops#pending", imp: "more", t: "No logs? Read the events.",
      d: "A Pod that is Pending usually has no logs yet, and `kubectl describe pod` shows what Kubernetes tried. If an init container hangs, it has a log of its own: `kubectl logs POD -c NAME`. [[k-life k-dbgpod k-dbginit]]" },
    { same: "devops#crash", imp: "more", t: "`--previous` shows the container that died.",
      d: "Without it you may be reading the new container, which looks fine. [[k-dbgrun]]" },
    { same: "devops#dexit", imp: "more", t: "137 means killed. Memory is only the first guess.",
      d: "It's 128 + 9. Look for the reason OOMKilled, then for a failed liveness probe or a stop that took too long. [[bash-exit k-mem k-term]]" },
    { same: "devops#res", imp: "more", t: "Requests place a Pod. Limits hold it back.",
      d: "The scheduler adds up requests, so a node can be full while it looks idle. Over its CPU limit a container is slowed down. Over its memory limit it's killed. [[k-res]]" },
    { same: "devops#svc", imp: "more", t: "Running doesn't mean ready.",
      d: "A Service sends traffic only to Pods that match its labels and pass their readiness probe. [[k-probes k-svc]]" },
    { same: "devops#probes", imp: "more", t: "Liveness checks the process and nothing else.",
      d: "If it checks the database, one slow database restarts every Pod at once. [[k-probes]]" },
    { same: "devops#rollout", imp: "more", t: "Kubernetes doesn't roll back by itself.",
      d: "It only marks a rollout as stalled. You run `kubectl rollout undo`, or your pipeline does. [[k-deploy]]" },
    { same: "devops#rollout", imp: "more", t: "A rollback brings back code, not data.",
      d: "Database changes stay. So every change to the database has to work with the old version and the new one. [[k-deploy h-rb]]" },
    { same: "devops#config", imp: "more", t: "A Kubernetes Secret is encoded, not protected.",
      d: "Anyone can reverse base64. Ask who may read it, and whether it's encrypted at rest. EKS does that by default from version 1.28. [[k-secret k-encrypt a-eksenc]]" },
    { same: "devops#pipe", imp: "more", t: "Build once, then promote the same image.",
      d: "A second build for production is something nobody has tested. [[aws-once]]" },
    { same: "devops#failed", imp: "more", t: "Nobody changed the code? Something else moved.",
      d: "A package, a base image, the build machine, or a token that ran out. Compare today's log with the last good one. [[d-best g-secure]]" },
    { same: "devops#cisecret", imp: "more", t: "A pipeline shouldn't hold a cloud key.",
      d: "With OIDC, each run gets access that runs out by itself, and the cloud role trusts only your repository and environment. [[g-oidc g-oidcaws]]" },
    { same: "devops#cfn", imp: "more", t: "Terraform keeps the finished part. CloudFormation goes back.",
      d: "After a failed apply, fix the cause and plan again. After a failed stack update, read the events. [[t-applytut a-fail]]" },
    { same: "devops#state", imp: "more", t: "State links your code to real things.",
      d: "Point Terraform at an empty state, and it wants to create everything a second time. [[t-purpose]]" },
    { same: "devops#apply", imp: "more", t: "In a plan, look for the minus signs first.",
      d: "`-` destroys. `-/+` destroys and then creates again. On a database, stop there. [[t-manage]]" },
    { same: "devops#azure", imp: "more", t: "On Azure, the ideas are the same, with other names.",
      d: "AKS for EKS, ACR for ECR, Workload ID for IRSA, Azure Pipelines for GitHub Actions, Bicep for CloudFormation, and Log Analytics with KQL for CloudWatch Logs. [[az-acr az-wid az-pipe az-bicep az-la]]" },
    { same: "devops#alert", imp: "more", t: "Wake people up for what users feel.",
      d: "Errors and slowness are worth a page. High CPU alone usually isn't. [[s-mon p-alerting]]" },
    { same: "devops#slo", imp: "more", t: "An SLO is a number and a time window.",
      d: "\"99.9% of requests succeed over 28 days\" lets 0.1% fail. That 0.1% is the error budget. [[s-slo w-slo]]" },
    { same: "incident#inc-lead", imp: "more", t: "Stop the harm first. Find the cause second.",
      d: "Google's own advice for a major outage is to ignore the urge to look for the cause first. Save the logs while you restore service. [[s-trouble]]" },
    { same: "devops#rounds", imp: "more", t: "Answer in one line, then offer the detail.",
      d: "\"Terraform builds the servers, Ansible sets them up. Shall I go deeper?\" Long first answers and silence are both hard to score." },
    { same: "oa#airules", imp: "more", t: "Ask before you use an AI tool.",
      d: "The rules differ by company and by round. Datadog says no in live rounds unless you're told in advance. Red Hat forbids it in panel interviews, and some of its teams allow it in technical ones. [[e-dd e-rh]]" }
  ];
  G.patternLines = [
    { t: "Fix it while we watch", d: "\"I'll say what I see, what I think it means, and what I'll check next.\" Then ask who's affected and what changed." },
    { t: "Is this ready for production?", d: "\"Not yet.\" Then go through five questions: does it work, who can get in, what happens when it fails, how do we undo it, and how will we know?" },
    { t: "Walk me through a decision", d: "The limit you worked under, the options, what you gave up, what happened, and what you'd change." }
  ];
  G.symptoms = [
    { same: "devops#pending", imp: "more", see: "Pod stays `Pending`", check: "The events: CPU, memory, a taint, or a disk in another zone", s: "k-life k-res k-taint", cmd: "kubectl describe pod POD" },
    { same: "devops#pull", imp: "more", see: "`ImagePullBackOff`", check: "The exact image name first, then permission, then the network from that node", s: "k-images", cmd: "kubectl describe pod POD" },
    { same: "devops#crash", imp: "more", see: "`CrashLoopBackOff`", check: "The exit code, and the log of the container that died", s: "k-life k-dbgrun", cmd: "kubectl logs POD --previous" },
    { same: "devops#oomk", imp: "more", see: "`OOMKilled`", check: "Does memory climb without end, or peak at the same level each time?", s: "k-mem k-top", cmd: "kubectl top pod POD --containers" },
    { same: "sup-dep-eks", imp: "more", see: "`Running`, but `0/1` ready", check: "The readiness probe: path, port and timeout", s: "k-probes", cmd: "kubectl describe pod POD" },
    { same: "sup-chd-k8s", imp: "more", see: "The rollout never finishes", check: "Status and events of the newest Pod", s: "k-deploy", cmd: "kubectl rollout status deployment/NAME" },
    { same: "devops#svc", imp: "more", see: "Service says \"connection refused\"", check: "`targetPort` first, then the address the app listens on", s: "k-dbgsvc", cmd: "kubectl describe svc NAME" },
    { same: "devops#svc", imp: "more", see: "Service has no endpoints", check: "The Pods' labels against the selector, then readiness", s: "k-dbgsvc k-svc", cmd: "kubectl get pods --show-labels" },
    { at: "k8s", imp: "more", see: "`CreateContainerConfigError`", check: "A ConfigMap, Secret or key that doesn't exist in this namespace", s: "k-src-ctr k-secret", cmd: "kubectl get configmap,secret -n NS" },
    { at: "k8s-bad", imp: "less", see: "`ContainerCreating` for minutes", check: "A volume that can't be mounted, often because its Secret is missing", s: "k-src-mount", cmd: "kubectl events --for pod/POD" },
    { at: "k8s-bad", imp: "less", see: "`Evicted`", check: "The node ran low on something, often disk", s: "k-evict", cmd: "kubectl get pod POD -o jsonpath='{.status.message}'" },
    { same: "devops#scale", imp: "less", see: "Autoscaler shows `<unknown>`", check: "Is metrics-server working? Then look for a container with no CPU request", s: "k-hpa k-metrics", cmd: "kubectl describe hpa NAME" },
    { same: "devops#rbac", imp: "less", see: "`Forbidden` from the API", check: "Which account asked, and what that account may do", s: "k-authz k-rbac", cmd: "kubectl auth can-i list pods -n NS --as=system:serviceaccount:NS:NAME" },
    { same: "devops#drain", imp: "less", see: "`kubectl drain` hangs", check: "A disruption budget that lets no Pod go", s: "k-drain k-pdb", cmd: "kubectl get pdb -A" },
    { same: "devops#dexit", imp: "more", see: "Container exits at once", check: "The exit code, then the last lines of the log", s: "d-exit d-runref", cmd: "docker ps -a" },
    { same: "devops#dnet", imp: "more", see: "Container runs, but nobody reaches it", check: "Is the port published? Does the app listen on `0.0.0.0`?", s: "d-port", cmd: "docker ps" },
    { same: "devops#dfail", imp: "less", see: "`no space left on device`", check: "Images, build cache and volumes, then the log files", s: "d-df d-json", cmd: "docker system df" },
    { same: "devops#dfail", imp: "more", see: "Builds here, fails in CI", check: "Files missing from Git, a cached step, or another CPU type", s: "d-inval d-plat", cmd: "docker build --no-cache ." },
    { at: "pipeline", imp: "more", see: "A secret is empty in the job", check: "A fork, Dependabot, or a secret that belongs to an environment", s: "g-usesecrets g-secrets", cmd: "gh run view RUN_ID --log-failed" },
    { same: "devops#jenkins", imp: "less", see: "Jenkins build waits in the queue", check: "Is an agent with that label online, with a free executor?", s: "j-nodes", do: "Open the agent's page in Jenkins" },
    { at: "terraform", imp: "more", see: "`Error acquiring the state lock`", check: "Is there a Lock Info part? Who took it, and is that run still alive?", s: "t-src-lock t-force", cmd: "terraform plan" },
    { same: "devops#state", imp: "more", see: "The plan wants to create everything", check: "Terraform opened an empty state: backend key, workspace or folder", s: "t-src-list t-state", cmd: "terraform state list" },
    { at: "terraform", imp: "more", see: "`already exists` during apply", check: "The object is real, but the state doesn't know it. Import it", s: "t-import", cmd: "terraform state list" },
    { same: "devops#cfn", imp: "less", see: "Stack in `UPDATE_ROLLBACK_FAILED`", check: "The failure during the rollback, and not only the first one", s: "a-cont a-trouble", cmd: "aws cloudformation describe-stack-events --stack-name NAME" },
    { same: "devops#signals", imp: "less", see: "The graph has a gap", check: "The collector, before you trust the app. No data isn't good news", s: "cw-missing", cmd: "CloudWatch: the alarm's history" }
  ];
  G.method = { intro: "In GitLab's support interview, something is broken, you get a terminal, and somebody watches for 90 minutes. At PostHog there's no terminal: you talk through support cases. These steps fit both. [[e-gl-cs e-ph]]",
    steps: [
      { imp: "more", t: "Repeat the problem.", d: "Say it back in one sentence. Ask who's affected, since when, and what changed just before." },
      { imp: "more", t: "Say where you'll look first, and why.", d: "\"Two of four Pods are down, so I'll start with the Pods and leave the load balancer for later.\"" },
      { imp: "more", t: "Look before you touch.", d: "Read the status, the events and the logs. Reading is safe. A restart can throw the evidence away." },
      { imp: "more", t: "Say each finding out loud.", d: "What you see, what it rules out, and what you'll check next. Don't stay silent for a minute." },
      { imp: "more", t: "Cut the problem in half.", d: "Test in the middle. Does the Pod answer without the Service? Then you know which half to search. [[s-trouble]]" },
      { imp: "more", t: "Stop the harm.", d: "If users are down, roll back or move the traffic, and keep a copy of the logs. The cause can wait. [[s-trouble]]" },
      { imp: "more", t: "Change one thing, and say what you expect.", d: "If the result surprises you, put it back and think again." },
      { imp: "more", t: "Prove it, then write it down.", d: "Test the way a user would. Then three lines: what broke, what you did, what's next." }
    ],
    table: { title: "When you get stuck", head: ["You notice", "Do this"],
      rows: [
        ["You've been quiet for a while", "Say what you're reading and what you hope to find"],
        ["The same idea failed twice", "List what you know for sure, then pick another layer"],
        ["You don't know the tool", "Say so, name what you'd look for, and ask whether you may open its docs"],
        ["The interviewer gives you a hint", "Take it. Say how it changes your idea, then test it"],
        ["Five minutes are left", "Stop fixing. Say what you've ruled out, your best guess, and your next check"],
        ["You know this one already", "Work through it anyway. Say the check that would prove you wrong"]
      ] },
    phrases: [
      "\"I'm reading the events first, because this Pod never started.\"",
      "\"That rules out the network, so I'll look at the app.\"",
      "\"I was wrong about memory. The exit code is 1, so the app stopped by itself.\"",
      "\"I haven't used Jenkins at work. In GitHub Actions I'd open the first failed step. Where do I find that here?\"",
      "\"Before I restart it, I'll save the logs.\"",
      "\"I'd roll back now and look for the cause afterwards. Is that all right in this setup?\""
    ],
    tip: "Practice this alone. Break something small on purpose, set a timer for 20 minutes, and talk the whole time." };
  G.commands = [
    { q: "What is wrong with this Pod?",
      rows: [
        { same: "sup-dep-eks", c: "kubectl get pod POD -o wide", imp: "more", m: "Status, restarts, age and node." },
        { same: "devops#pending", c: "kubectl describe pod POD", imp: "more", m: "How the last container ended, and the events at the bottom. [[k-dbgpod]]" },
        { same: "devops#crash", c: "kubectl logs POD -c CONTAINER --previous", imp: "more", m: "What the dead container said. [[k-dbgrun]]" },
        { at: "k8s-bad", c: "kubectl events --for pod/POD", imp: "more", m: "What Kubernetes tried, in order. Events are kept for one hour by default. [[k-events k-api]]" },
        { same: "devops#crash", c: "kubectl debug -it POD --image=busybox:1.28 --target=CONTAINER", imp: "less", m: "A shell next to an app whose image has none. [[k-dbgrun]]" }
      ] },
    { q: "Does traffic reach it?",
      rows: [
        { same: "devops#svc", c: "kubectl get pods -l app=NAME -o wide", imp: "more", m: "Do the labels match, and are the Pods ready?" },
        { same: "devops#svc", c: "kubectl port-forward pod/POD 8080:8080", imp: "more", m: "Talks to the app without the Service. If this works, look at the Service. [[k-portfwd k-dbgsvc]]" },
        { same: "devops#svc", c: "kubectl describe svc NAME", imp: "more", m: "Selector, ports, and the ready Pods behind it. [[k-dbgsvc]]" },
        { at: "k8s", c: "kubectl run tmp --rm -it --image=busybox:1.28 --restart=Never -- nslookup NAME", imp: "less", m: "Does the name resolve from inside the cluster? [[k-dbgsvc]]" }
      ] },
    { q: "What did the last release change?",
      rows: [
        { same: "devops#rollout", c: "kubectl rollout status deployment/NAME --timeout=5m", imp: "more", m: "Waits, and fails if the rollout does. Good for a pipeline. [[k-deploy]]" },
        { same: "devops#rollout", c: "kubectl rollout undo deployment/NAME", imp: "more", m: "Back to the previous Pod template. Not the database. [[k-deploy]]" },
        { same: "devops#helm", c: "helm history RELEASE -n NS", imp: "less", m: "The last revisions, 10 unless somebody changed that, and their status. [[h-hist h-up]]" },
        { same: "devops#helm", c: "helm get values RELEASE -n NS --all", imp: "less", m: "Every value in effect. Without `--all` you only see your own. [[h-getval]]" }
      ] },
    { q: "Is it short of CPU, memory or room?",
      rows: [
        { same: "devops#res", c: "kubectl top pod --containers", imp: "more", m: "Use right now. It needs metrics-server. [[k-top k-metrics]]" },
        { same: "devops#res", c: "kubectl describe node NODE", imp: "more", m: "What's reserved on the node, which can be far more than what's used. [[k-res]]" },
        { same: "devops#scale", c: "kubectl describe hpa NAME", imp: "less", m: "Why the autoscaler did or didn't add Pods. [[k-hpa]]" }
      ] },
    { q: "What's in this image or container?",
      rows: [
        { same: "devops#dexit", c: "docker logs NAME", imp: "more", m: "What the app printed, also after it stopped. [[d-runref]]" },
        { same: "devops#dexit", c: "docker inspect -f '{{.State.ExitCode}} {{.State.OOMKilled}}' NAME", imp: "more", m: "How it ended, and whether memory was the reason. [[d-inspect d-src-api]]" },
        { same: "devops#dexit", c: "docker run -it --entrypoint sh IMAGE", imp: "more", m: "A shell in place of the app, so you can look around. [[d-runref]]" },
        { same: "devops#image", c: "docker history IMAGE", imp: "less", m: "The size of every step. [[d-history]]" }
      ] },
    { q: "What will Terraform do?",
      rows: [
        { same: "devops#apply", c: "terraform plan -out=tfplan", imp: "more", m: "A preview, saved so that apply runs exactly this. [[t-plan]]" },
        { same: "devops#state", c: "terraform state list", imp: "more", m: "What Terraform thinks it owns. An empty list explains a plan that creates everything. [[t-statecmd]]" },
        { same: "sup-dep-terraform", c: "terraform state show ADDRESS", imp: "less", m: "The recorded settings of one object. [[t-statecmd]]" },
        { same: "devops#state", c: "terraform force-unlock LOCK_ID", imp: "less", m: "Removes a dead run's lock. Make sure that run is dead. [[t-force]]" }
      ] },
    { q: "Why did the pipeline fail?",
      rows: [
        { same: "devops#failed", c: "gh run view RUN_ID --log-failed", imp: "more", m: "Only the logs of the steps that failed. [[gh-view]]" },
        { at: "docker", c: "docker build --no-cache .", imp: "more", m: "Builds every step again. Add `--pull` to get a fresh base image as well. [[d-inval d-best]]" },
        { same: "devops#cisecret", c: "aws sts get-caller-identity", imp: "more", m: "Which account and role this job really uses. [[sts-who]]" }
      ] },
    { q: "Who is allowed to do this?",
      rows: [
        { at: "k8s", c: "kubectl config current-context", imp: "more", m: "Which cluster your commands go to. Check this before anything that deletes. [[k-quick]]" },
        { at: "k8s", c: "kubectl auth can-i --list -n NS", imp: "less", m: "What you may do in this namespace. [[k-authz]]" }
      ] }
  ];
  // Said before it is opened. Lines for practice, the task first and then the command.
  G.drill = [
    { title: "Kubernetes",
      rows: [
        { at: "k8s-bad", q: "Show why a Pod doesn't start.", c: "kubectl describe pod POD", imp: "more", m: "The reason is in the events at the bottom.", s: "k-dbgpod" },
        { at: "k8s-bad", q: "Read the log of the container that crashed before this one.", c: "kubectl logs POD --previous", imp: "more", s: "k-logs" },
        { at: "k8s", q: "Which Pods stand behind this Service?", c: "kubectl get endpointslices -l kubernetes.io/service-name=shop", imp: "more", m: "No address under ENDPOINTS points to the labels. If nothing is found at all, check the name and the namespace.", s: "k-dbgsvc" },
        { at: "release", q: "Go back to the last version, and wait until it's done.", c: ["kubectl rollout undo deployment/shop", "kubectl rollout status deployment/shop"], imp: "more", s: "k-deploy" },
        { at: "k8s", q: "Restart all Pods of a Deployment, without an outage.", c: "kubectl rollout restart deployment/shop", imp: "more", m: "It replaces them step by step. You need it after you change a setting that's read as a variable.", s: "k-cm" },
        { at: "k8s", q: "What do the containers use right now?", c: "kubectl top pod --containers", imp: "less", m: "It needs metrics-server in the cluster.", s: "k-metrics" },
        { at: "k8s-bad", q: "Get a shell next to an app whose image has none.", c: "kubectl debug -it POD --image=busybox:1.28 --target=shop", imp: "less", s: "k-dbgrun" },
        { at: "k8s", q: "May this service account update Deployments?", c: "kubectl auth can-i update deployments -n shop --as=system:serviceaccount:shop:deploy", imp: "less", s: "k-authz" }
      ] },
    { title: "Docker",
      rows: [
        { at: "docker", q: "Did it run out of memory?", c: "docker inspect --format '{{.State.ExitCode}} {{.State.OOMKilled}}' shop", imp: "more", s: "d-src-api" },
        { at: "docker", q: "Which step made this image so big?", c: "docker history shop:1.4", imp: "more", s: "d-history" },
        { at: "docker", q: "The container stops at once. Start it with a shell instead.", c: "docker run --rm -it --entrypoint sh shop:1.4", imp: "more", s: "d-runref" },
        { at: "docker", q: "Build for a server with an x86 processor, from a new Mac.", c: "docker buildx build --platform linux/amd64 -t shop:1.4 .", imp: "more", s: "d-plat" },
        { at: "docker", q: "Get a file out of a container that has stopped.", c: "docker cp shop:/app/error.log .", imp: "less", s: "d-cp" },
        { at: "docker", q: "The disk is full. What does Docker use?", c: "docker system df", imp: "less", m: "Look first. `docker system prune` can wait until you know what you're deleting.", s: "d-df d-prune" }
      ] },
    { title: "Terraform and Helm",
      rows: [
        { at: "terraform", q: "Make a plan, and apply exactly that plan.", c: ["terraform plan -out=tfplan", "terraform apply tfplan"], imp: "more", s: "t-plan" },
        { at: "terraform", q: "What does Terraform think it owns?", c: "terraform state list", imp: "more", s: "t-statecmd" },
        { at: "terraform", q: "What has somebody changed by hand? Change nothing yet.", c: "terraform plan -refresh-only", imp: "more", s: "t-plan" },
        { at: "terraform", q: "One server is broken. Build it again.", c: "terraform apply -replace='aws_instance.web[0]'", imp: "less", s: "t-plan" },
        { at: "terraform", q: "A dead run still holds the lock.", c: "terraform force-unlock LOCK_ID", imp: "less", m: "Make sure first that the run is dead.", s: "t-force" },
        { at: "k8s", q: "See what Helm would send to the cluster.", c: "helm template shop ./chart -f values-prod.yaml", imp: "more", s: "h-tmpl" },
        { at: "k8s", q: "Which values does the running release really use?", c: "helm get values shop --all", imp: "less", s: "h-getval" },
        { at: "k8s", q: "Go back to the release from yesterday.", c: ["helm history shop", "helm rollback shop 7"], imp: "less", m: "The first command shows you the number.", s: "h-hist h-rb" }
      ] },
    { title: "Git and pipelines",
      rows: [
        { at: "git", q: "Undo a commit on main that others already have.", c: "git revert COMMIT", imp: "more", m: "It adds a new commit, and it doesn't rewrite the history.", s: "git-revert" },
        { at: "git", q: "What changed between these two releases?", c: "git log --oneline v1.4..v1.5", imp: "more", s: "git-log" },
        { at: "git", q: "Find commits that you lost with a reset.", c: "git reflog", imp: "less", s: "git-reflog" },
        { at: "pipeline", q: "Show only the logs of the steps that failed.", c: "gh run view RUN_ID --log-failed", imp: "more", s: "gh-view" },
        { at: "pipeline", q: "Run only the failed jobs again.", c: "gh run rerun RUN_ID --failed", imp: "less", s: "gh-rerun" },
        { at: "pipeline", q: "Which AWS account and role does this job really use?", c: "aws sts get-caller-identity", imp: "more", s: "sts-who" }
      ] }
  ];
  G.topicGroups = [
    { id: "docker", title: "Docker" },
    { id: "k8s", title: "Kubernetes" },
    { id: "helm", title: "Helm and GitOps" },
    { id: "cicd", title: "Pipelines" },
    { id: "iac", title: "Terraform, CloudFormation and Ansible" },
    { id: "cloud", title: "Azure and Windows" },
    { id: "ops", title: "Monitoring and incidents" },
    { id: "live", title: "Real reports, scripts, tickets and AI tools" }
  ];
})();

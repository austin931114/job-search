// Containers and pipelines interview guide, part 9: live rounds to run yourself, troubleshooting cases, and code to review.
// Original cases with invented companies. The outputs in the live rounds are examples.
(function () {
  var G = window.INTERVIEW.devops;
  G.scenarioGroups = [
    { id: "round", title: "Live rounds: say your next check, then open it" },
    { id: "write", title: "Write it from memory, and explain it" },
    { id: "tasks", title: "Small scripts to write" },
    { id: "kube", title: "Kubernetes" },
    { id: "box", title: "Docker" },
    { id: "build", title: "Pipelines" },
    { id: "code", title: "Terraform, CloudFormation and rollbacks" },
    { id: "users", title: "Customers and alerts" },
    { id: "check", title: "Would you let this go live?" }
  ];
  G.scenarios = [
    // ------------------------------------------------------------ live rounds
    { id: "round-1", group: "round", imp: "more", sim: true, title: "Live round 1: the shop is down after a release",
      says: "The shop shows an error since the release at 10:30. You have kubectl. Talk while you work.",
      first: "Who's affected, and what was in the release? (Everybody, and a new version of the `api` service with some changed settings.)",
      steps: [
        { do: "See what runs", cmd: "kubectl get pods -n shop", code: "NAME                   READY   STATUS             RESTARTS   AGE\napi-6d5f9c7b8-2xk4p    0/1     ImagePullBackOff   0          12m\napi-6d5f9c7b8-9wz7q    0/1     ImagePullBackOff   0          12m\nweb-5b8c6d9f4-lq8rt    1/1     Running            0          3d",
          tells: "The web part is fine, and the new `api` can't get its image. One thing is odd: a normal rolling update keeps the old Pods until the new ones are ready, and here none are left. Say that, and keep it for later. [[k-deploy k-images]]" },
        { do: "Read the reason", cmd: "kubectl describe pod api-6d5f9c7b8-2xk4p -n shop", code: "Image:    registry.example.com/shop/api:2.8\nWarning   Failed   Failed to pull image \"registry.example.com/shop/api:2.8\": ... not found",
          tells: "The registry has no such tag. [[ctrd-resolver]]" },
        { do: "Stop the harm: go back to the version from this morning", cmd: "kubectl rollout undo deployment/api -n shop", code: "deployment.apps/api rolled back",
          tells: "Say it before you do it: \"I'm going back first. I'll look for the cause when users are served again.\" [[k-deploy s-trouble]]" },
        { do: "Check if that worked", cmd: "kubectl get pods -n shop", code: "NAME                   READY   STATUS             RESTARTS      AGE\napi-59f7d6c5b-h7k2m    0/1     CrashLoopBackOff   2 (18s ago)   55s\napi-59f7d6c5b-tq5vd    0/1     CrashLoopBackOff   2 (16s ago)   55s\nweb-5b8c6d9f4-lq8rt    1/1     Running            0             3d",
          tells: "A new error means a second fault. This version ran fine until 10:30, so something around it has changed." },
        { do: "Ask the container that died", cmd: "kubectl logs api-59f7d6c5b-h7k2m -n shop --previous", code: "KeyError: 'DB_HOST'",
          tells: "It can't find a setting. [[k-dbgrun]]" },
        { do: "Look at the settings", cmd: "kubectl get configmap api-config -n shop -o yaml", code: "data:\n  DATABASE_HOST: orders-db.shop.svc\n  LOG_LEVEL: info",
          tells: "The release renamed `DB_HOST`. Going back restores only the Pod template, so the new ConfigMap stayed. [[k-deploy]]" },
        { do: "Put the old name back next to the new one, then restart", cmd: "kubectl edit configmap api-config -n shop",
          tells: "Then `kubectl rollout restart deployment/api -n shop`. A variable is read when the container starts. These two keep crashing, so they'd pick up the change at their next try, and the restart only makes it faster. A Pod that runs would keep the old value until somebody restarts it. [[k-cm k-restart]]" },
        { do: "Test it like a user", cmd: "curl -s -o /dev/null -w \"%{http_code}\\n\" https://shop.example.com/cart", code: "200",
          tells: "Two healthy Pods aren't the proof. A page that loads is." }
      ],
      cause: "Two faults from one release: the new image isn't in the registry, and a setting got a new name that the old version doesn't know.",
      proof: "`kubectl describe pod` said `not found` for the image, and the log of the old version said `KeyError: 'DB_HOST'`.",
      fix: "Go back to the version before, and put the old name of the setting back next to the new one. Write three lines: what broke, what you did, what's next. Then name what you'd change. The pipeline checks that the image exists before it deploys. A setting gets its new name next to the old one first. And the strategy `Recreate` becomes a rolling update. `Recreate` stops all old Pods before it starts new ones, and that's why nobody was left. [[k-deploy]]",
      tell: "The shop works again since 10:52. A release contained a mistake, so we went back to this morning's version. If anybody still sees an error, please send us the time and the page. I'll write to you tomorrow about why it wasn't caught earlier." },

    { id: "round-2", group: "round", imp: "more", sim: true, title: "Live round 2: the container runs, and nobody reaches it",
      says: "We moved the booking app to a new server. The container is up, but the page doesn't load.",
      first: "From where did you try? (On the server itself.) Did it work on the old server with the same image? (Yes.)",
      steps: [
        { do: "See it yourself", cmd: "curl http://localhost:8080/", code: "curl: (52) Empty reply from server",
          tells: "Something takes the connection, but no answer comes. So it isn't a firewall in between. On other systems you may read `refused` or `reset` here." },
        { do: "Is it running, and which port goes where?", cmd: "docker ps", code: "NAMES     STATUS         PORTS\nbooking   Up 3 minutes   0.0.0.0:8080->80/tcp",
          tells: "It's up and doesn't restart. Port 8080 of the server leads to port 80 in the container. Does the app listen there? [[d-port]]" },
        { do: "Ask the app", cmd: "docker logs booking", code: "booking: listening on 127.0.0.1:8000",
          tells: "Two faults in one line. The port is 8000 and not 80. And `127.0.0.1` means that only programs in the same container can reach it. [[k-podapi man-netns]]" },
        { do: "Before you replace the container, ask if it holds data", cmd: "docker inspect -f '{{json .Mounts}}' booking", code: "[]",
          tells: "No volume. Whatever the app has saved is inside this container and would go with it. `docker diff booking` lists the changed files, and `docker cp` copies them out. [[d-storage d-diff d-cp]]" },
        { do: "Fix the port, and test again", cmd: "docker run -d --name booking2 -p 8081:8000 IMAGE", code: "$ curl http://localhost:8081/\ncurl: (52) Empty reply from server",
          tells: "Exactly the same message. If you had only seen the port, you'd now doubt your fix. Say what's left on your list: the address." },
        { do: "Let the app listen on all addresses, and test again", cmd: "docker run -d --name booking3 -p 8082:8000 -e ADDR=0.0.0.0 IMAGE", code: "$ curl http://localhost:8082/\nok",
          tells: "Now try it from another computer, because that's how the users come in." }
      ],
      cause: "The app only listens to its own container: on `127.0.0.1`, and on port 8000 instead of 80.",
      proof: "Its log says `listening on 127.0.0.1:8000`, while Docker sends port 8080 to port 80.",
      fix: "Let the app listen on `0.0.0.0`, and send the traffic to the port that it really uses. Why did it work on the old server? Somebody had typed other options there, and nobody wrote them down. So put the port, the address, a volume and a restart policy in a Compose file, and keep that in Git. [[d-restart d-vol]]",
      tell: "The app was running, but it only listened to itself. We've changed one setting, and the page loads now. Please test a booking and tell me what you see." },

    { id: "round-3", group: "round", imp: "more", sim: true, title: "Live round 3: the pipeline is red, and nobody changed the code",
      says: "Every build of the reports service fails since this morning. The last commit is from Friday, and it was green.",
      first: "Is it only this repository, or are others red as well? (Only this one.)",
      steps: [
        { do: "Open the failed step", cmd: "gh run view RUN_ID --log-failed", code: "ImportError: cannot import name 'parse_rows' from 'tablelib'",
          tells: "The tests don't fail. They can't even start. A function is missing from a package, so the package is the first suspect. [[gh-view]]" },
        { do: "Compare the log with Friday's", code: "Friday:  Successfully installed tablelib-3.4.1\ntoday:   Successfully installed tablelib-4.0.0",
          tells: "The same commit got another version, because `requirements.txt` only says `tablelib`." },
        { do: "Get the team going again: change that one line in `requirements.txt`", cmd: "tablelib==3.4.1", tells: "In a branch, with a pull request. Fixing the version is the quick step. Moving to 4.0 is a task of its own." },
        { do: "Look at the new run", code: "test     passed\nbuild    passed\ndeploy   failed   Not authorized to perform sts:AssumeRoleWithWebIdentity",
          tells: "Another error, two stages later. So the first fix worked. This one says that AWS saw the token and refused it. [[awscreds]]" },
        { do: "Where did this run start?", cmd: "gh run view RUN_ID --json event,headBranch", code: "{\"event\":\"workflow_dispatch\",\"headBranch\":\"fix-tablelib\"}",
          tells: "Somebody started it by hand from the new branch, and the role trusts only main. So this isn't a fault. It's the protection doing its job. Don't open the role. [[g-oidcaws]]" },
        { do: "Merge, and check what's live", tells: "The run on main deploys. Then ask the running service for its version, because a green job only says that the commands ended well." }
      ],
      cause: "`requirements.txt` names no version, so the build took a new `tablelib` that no longer has `parse_rows`.",
      proof: "Friday's log installed `tablelib-3.4.1`, and today's log installed `tablelib-4.0.0`.",
      fix: "Name the version, `tablelib==3.4.1`, merge it, and let the run on main deploy. For good: a lock file with exact versions, and updates that arrive as pull requests. Give the deploy job a condition, `if: github.ref == 'refs/heads/main'`, so it's skipped on other branches and nobody hunts this error again. [[g-expr]]",
      tell: "Your code is fine. A package that the service uses got a new version, and that one works differently. We went back to the version from Friday, and the builds are green again. From now on, we decide ourselves when to update it." },

    { id: "round-4", group: "round", imp: "more", sim: true, title: "Live round 4: the Terraform job was stopped halfway",
      says: "Someone canceled our Terraform job because it took too long. Now every run fails.",
      first: "What did it want to change, and is anybody running Terraform right now? (A new service with 14 parts. And nobody, as far as they know.)",
      steps: [
        { do: "Read the whole error", cmd: "terraform plan", code: "Error: Error acquiring the state lock\n\nLock Info:\n  ID:        6f1c2e0a-...\n  Path:      acme-state/orders/prod.tfstate\n  Operation: OperationTypeApply\n  Who:       runner@ci-7\n  Created:   2026-12-22 10:14:03 UTC",
          tells: "There's a Lock Info part, so a lock really exists. It belongs to the job from 10:14. [[t-src-lock t-src-locker]]" },
        { do: "Make sure that run is dead", code: "Job 'apply' on ci-7: canceled at 10:21. No other run is active.",
          tells: "Don't skip this. If it were still alive, two runs would write at the same time and could damage the state. [[t-lock]]" },
        { do: "Tell the team, then remove the lock", cmd: "terraform force-unlock 6f1c2e0a-...", code: "Terraform state has been successfully unlocked!",
          tells: "It removes the lock and nothing else. [[t-force t-src-unlock]]" },
        { do: "Look before you change anything", cmd: "terraform plan", code: "Plan: 6 to add, 0 to change, 0 to destroy.",
          tells: "8 of the 14 parts are there, and Terraform knows them. 6 are left." },
        { do: "Go on", cmd: "terraform apply", code: "Error: creating IAM Role (orders-task): EntityAlreadyExists: Role with name orders-task already exists.",
          tells: "The first job made this role and was killed before it could write that down. [[iam-role t-recover]]" },
        { do: "Is it really ours?", cmd: "aws iam get-role --role-name orders-task", code: "\"CreateDate\": \"2026-12-22T10:20:41+00:00\"",
          tells: "Made at 10:20, while the job ran. Search your other Terraform code for the name too, so it doesn't get two owners. [[t-import]]" },
        { do: "Take it into the state with an import block, and plan again", code: "import {\n  to = aws_iam_role.task\n  id = \"orders-task\"\n}\n\nPlan: 1 to import, 2 to add, 0 to change, 0 to destroy.",
          tells: "Three of the six were made in the last run, because they don't need the role. The two that need it are left. [[t-import t-src-walk]]" },
        { do: "Apply, then plan once more", cmd: "terraform plan", code: "No changes. Your infrastructure matches the configuration.",
          tells: "That's the proof. Then say what you'd change." }
      ],
      cause: "The canceled job left its lock behind. It had also made a role that it couldn't write into the state any more.",
      proof: "The error shows the lock of the job from 10:14, and AWS says that the role was created at 10:20, while that job ran.",
      fix: "When the old run is surely dead, remove its lock with `force-unlock`, import the role, and apply again. Give the job more time than its slowest run needs, and allow one run at a time. A cancel on GitHub isn't gentle. The signal goes to the shell of that step, so Terraform may never get it, and about 10 seconds later everything is killed. So Terraform may not get to save what it did. [[g-cancel g-conc t-auto]]",
      tell: "The job was stopped in the middle, so it left a lock and half of the new service behind. Nothing old was changed. We removed the lock and finished the rest, and the last check shows no difference any more. Next time, please call us before you cancel it." },

    { id: "round-5", group: "round", imp: "more", sim: true, title: "Live round 5: you only have the customer",
      says: "Since yesterday about half of our requests fail.",
      first: "In this round you can't touch anything. You ask, and they send you what you asked for. Say each question out loud, and why you ask it.",
      steps: [
        { do: "Ask what \"fail\" looks like", code: "Customer: An error page, after about ten seconds. If I reload, it often works.",
          tells: "Reloading helps, so some copies of the app are good and some are bad. And ten seconds sounds like something that waits." },
        { do: "Ask what changed yesterday", code: "Customer: Nothing on our side. Only the platform team added two servers, because the old ones were full.",
          tells: "Half of the requests, and new servers. That's your guess. Call it a guess, and test it." },
        { do: "Ask for the Pods with their nodes", cmd: "kubectl get pods -o wide", code: "NAME             READY   STATUS    NODE\nweb-7f9c-4kq2x   1/1     Running   node-old-1\nweb-7f9c-8zt6m   1/1     Running   node-old-2\nweb-7f9c-p5w9d   1/1     Running   node-new-1\nweb-7f9c-vv2ln   1/1     Running   node-new-2",
          tells: "Two on the old nodes, two on the new ones. That's half. All of them are ready, so the readiness probe doesn't see the problem." },
        { do: "Ask for the log of a Pod on a new node", cmd: "kubectl logs web-7f9c-p5w9d --tail=20", code: "payment: connect to 10.0.8.15:5432 timed out",
          tells: "A timeout, and no refusal. Something drops the packets on the way to the database." },
        { do: "Ask for the same test from an old node", cmd: "kubectl exec web-7f9c-4kq2x -- nc -zv -w 3 10.0.8.15 5432", code: "10.0.8.15 (10.0.8.15:5432) open",
          tells: "So the database is fine. What's different is the node: its subnet or its security group." },
        { do: "Give them relief first", cmd: "kubectl cordon node-new-1", tells: "Ask them to do that on both new nodes, so that no new Pods go there. [[k-cordon]] Then ask if the two good Pods can carry the load alone. If yes, they delete the two bad ones, and the errors stop. The new Pods may stay `Pending`, because the old nodes are full. That's fine for now." },
        { do: "Compare an old and a new node", code: "node-old-1:  sg-app, sg-db-client\nnode-new-1:  sg-app",
          tells: "The new nodes miss the security group that the database lets in." }
      ],
      cause: "The two new nodes don't have the security group that the database lets in, so half of the Pods can't connect to it.",
      proof: "On a new node the log says `timed out`, on an old node the same port is `open`, and only the old one has `sg-db-client`.",
      fix: "Add the group to the new nodes. Test the database port from the node itself, with `kubectl debug node/node-new-1 -it --image=busybox`, because normal Pods can't start there yet. Then allow new Pods again with `kubectl uncordon`. [[k-dbgnode]] Should readiness check the database? Here it would have hidden the two bad Pods. But when the database itself is down, it takes all Pods out at once. Name both sides, and let the team choose. [[k-probes k-drain]]",
      tell: "We found it. The two servers from yesterday can't reach your database, because a network rule is missing. Your app now runs on the older servers only, so pages should load again. Your platform team has to add the rule before they use the new ones. I'll send them the exact name." },

    { id: "round-6", group: "round", imp: "more", sim: true, title: "Live round 6: the alert says 4% errors",
      says: "The error rate is at 4%, and our target is 99.9% over 30 days. Here are the dashboards. What do you open?",
      first: "Since when, and is it still rising? (Since 14:05, and it's flat.)",
      steps: [
        { do: "Work out how bad it is", code: "4% / 0.1% allowed = 40 times too fast\n30 days / 40      = 18 hours",
          tells: "At this speed, the error budget for the month is gone in 18 hours. That's reason enough to wake somebody. [[w-alert]]" },
        { do: "Split the errors by page", code: "page        share of requests   errors\n/search     60%                 0.1%\n/cart       27%                 0.1%\n/checkout   13%                 31%",
          tells: "The average hid it. Almost every third checkout fails." },
        { do: "Split them by version", code: "version        share   errors\ncheckout 5.1   50%     0.2%\ncheckout 5.2   50%     62%",
          tells: "Only the new version. A rollout is half done." },
        { do: "Save one log, then go back", cmd: "kubectl rollout undo deployment/checkout",
          tells: "First `kubectl logs POD > bad-pod.log`, because the Pod is about to go. You don't need the cause to do this. [[k-deploy s-trouble]]" },
        { do: "Look at the same graph again", code: "/checkout   0.2%",
          tells: "Check the graph that raised the alert, and not the state of the Pods." },
        { do: "Now look for the cause, in one failed request", code: "POST /checkout             812 ms   500\n  get customer               9 ms   ok\n  load saved card           14 ms   ok\n  call payment provider    771 ms   422: field card_token is missing",
          tells: "This is a trace: one request with all its steps. The new version forgets a field for customers with a saved card. That's why it was 62% and not 100%. [[o-traces]]" }
      ],
      cause: "The new version of the checkout forgets the field `card_token` for customers with a saved card.",
      proof: "Only version 5.2 has the errors, and one failed request shows `422: field card_token is missing`.",
      fix: "Go back to version 5.1 with `kubectl rollout undo`. Add a test with a saved card. Send only a small share of the traffic to a new version first, and stop it when it does worse than the old one in the same minutes. [[w-canary]]",
      tell: "Between 14:05 and 14:31, about one in three payments failed. We went back to the earlier version, and payments work again. If one of your customers thinks they paid twice, please send us the order number, and we'll check it." },

    // ------------------------------------------------------------ write it from memory
    { id: "wr-docker", group: "write", imp: "more", title: "Write a Dockerfile for a Python API",
      says: "Here's an empty file. Write a Dockerfile for a small Python API, and talk while you type.",
      steps: [
        { do: "Say the plan in one sentence", tells: "\"A small base image, the packages first, then the code, a normal user, and the app as the main process.\" Now they know where you're going." },
        { do: "Write it", code: "FROM python:3.13-slim\nWORKDIR /app\nCOPY requirements.txt .\nRUN pip install --no-cache-dir -r requirements.txt\nCOPY . .\nRUN useradd --create-home app\nUSER app\nCMD [\"uvicorn\", \"main:app\", \"--host\", \"0.0.0.0\", \"--port\", \"8000\"]", tells: "The package list comes before the code. So a small change in the code doesn't install everything again. [[d-opt uvicorn]]" },
        { do: "Explain three lines without being asked", tells: "`USER app`: if somebody breaks in, they aren't root. `0.0.0.0`: with `127.0.0.1`, only the container itself could reach the app. The square brackets in `CMD`: the app gets the stop signal itself. [[d-best k-podapi d-ref]]" },
        { do: "Say what's missing", tells: "\"I'd add a `.dockerignore`, so that `.git` and `.env` stay out. I'd fix the base image by its digest. And if a package needs a compiler, I'd build in a first stage.\" [[d-best d-multi]]" }
      ],
      fix: "Learn the order, and not the text: base, folder, package list, install, code, user, command." },

    { id: "wr-k8s", group: "write", imp: "more", title: "Write a Deployment and a Service",
      says: "Write the YAML that runs two copies of this API and gives them one address inside the cluster.",
      steps: [
        { do: "Ask if kubectl may write the first draft", cmd: "kubectl create deployment shop --image=registry.example.com/shop:1.4 --replicas=2 --port=8000 --dry-run=client -o yaml", tells: "It even works without a cluster, and you don't have to fight with the indentation. [[k-create]]" },
        { do: "Fill in what the draft leaves out", code: "      containers:\n      - name: shop\n        image: registry.example.com/shop:1.4\n        ports:\n        - containerPort: 8000\n        resources:\n          requests: { cpu: 100m, memory: 128Mi }\n          limits: { memory: 256Mi }\n        readinessProbe:\n          httpGet: { path: /health/ready, port: 8000 }", tells: "Without a readiness probe, a Pod counts as ready as soon as it runs. Then the first broken release gets traffic. [[k-probes k-res]]" },
        { do: "Add the Service", code: "apiVersion: v1\nkind: Service\nmetadata:\n  name: shop\nspec:\n  selector:\n    app: shop\n  ports:\n  - port: 80\n    targetPort: 8000", tells: "`port` is what others call. `targetPort` is where the app listens. [[k-svc]]" },
        { do: "Point at the three places that have to match", tells: "The selector of the Deployment, the labels of the Pod, and the selector of the Service. One wrong letter in the last one, and the Service finds nobody. [[k-dbgsvc]]" },
        { do: "Say how you'd test it", cmd: "kubectl rollout status deployment/shop", tells: "\"Then I'd call it once from another Pod, by its name.\"" }
      ],
      fix: "Forgot a field? Say so, and look it up with `kubectl explain deployment.spec.strategy`. It asks your cluster. [[k-explain]]" },

    { id: "wr-flow", group: "write", imp: "more", title: "Write a GitHub Actions workflow",
      says: "Tests on every pull request, and a new image after each merge to main. Write the workflow.",
      steps: [
        { do: "Start with when it runs, and what it may do", code: "on:\n  pull_request:\n  push:\n    branches: [main]\npermissions:\n  contents: read", tells: "A merge to main is a push to main. The token may only read, and the one job that needs more asks for it. [[g-syntax g-token]]" },
        { do: "The tests", code: "jobs:\n  test:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v7\n      - uses: actions/setup-python@v7\n        with: { python-version: \"3.13\", cache: pip }\n      - run: pip install -r requirements.txt\n      - run: pytest", tells: "A fresh machine has no code, so the checkout comes first. The action versions here are the newest as of December 2026. [[g-checkout g-setuppy]] `ubuntu-latest` has meant Ubuntu 26.04 since November 2026. To stay on the older one, write `ubuntu-24.04`. [[g-ubu26]]" },
        { do: "The image, only after a merge", code: "  image:\n    needs: test\n    if: github.event_name == 'push'\n    runs-on: ubuntu-latest\n    permissions: { contents: read, packages: write }\n    steps:\n      - uses: actions/checkout@v7\n      - run: echo \"$TOKEN\" | docker login ghcr.io -u \"$GITHUB_ACTOR\" --password-stdin\n        env: { TOKEN: \"${{ secrets.GITHUB_TOKEN }}\" }\n      - run: docker build -t ghcr.io/acme/shop:$GITHUB_SHA .\n      - run: docker push ghcr.io/acme/shop:$GITHUB_SHA", tells: "`needs` waits for the tests. The tag is the commit, so you always know which code is running. [[g-syntax g-ghcr g-vars]]" },
        { do: "Say what you'd still change", tells: "\"I'd write each action with its full commit hash, or use GitHub's lockfile for workflows. I'd set a time limit for the jobs. And for a cloud, I'd use OIDC, so that no key is stored.\" [[g-secure g-oidc]]" }
      ],
      fix: "Three words hold it together: `on`, `needs` and `permissions`. Get those right, and look up the rest." },

    { id: "wr-tf", group: "write", imp: "more", title: "Write Terraform for a bucket that one app can read",
      says: "Create a bucket for our reports. One app on ECS may read it, and nobody else. Write the Terraform.",
      steps: [
        { do: "Say the two halves of access", tells: "Who may take the role, and what the role may do. These are two documents, and both have to be right. [[iam-role]]" },
        { do: "The bucket, and who may take the role", code: "resource \"aws_s3_bucket\" \"reports\" {\n  bucket = \"acme-reports-prod\"\n}\n\ndata \"aws_iam_policy_document\" \"trust\" {\n  statement {\n    actions = [\"sts:AssumeRole\"]\n    principals {\n      type        = \"Service\"\n      identifiers = [\"ecs-tasks.amazonaws.com\"]\n    }\n  }\n}\n\nresource \"aws_iam_role\" \"app\" {\n  name               = \"reports-app\"\n  assume_role_policy = data.aws_iam_policy_document.trust.json\n}", tells: "The service that runs the app takes the role, so there's no key to store. [[tf-doc a-ecstrust]]" },
        { do: "What the role may do", code: "data \"aws_iam_policy_document\" \"read\" {\n  statement {\n    actions   = [\"s3:ListBucket\"]\n    resources = [aws_s3_bucket.reports.arn]\n  }\n  statement {\n    actions   = [\"s3:GetObject\"]\n    resources = [\"${aws_s3_bucket.reports.arn}/*\"]\n  }\n}\n\nresource \"aws_iam_role_policy\" \"read\" {\n  name   = \"read-reports\"\n  role   = aws_iam_role.app.id\n  policy = data.aws_iam_policy_document.read.json\n}", tells: "Listing belongs to the bucket, and reading belongs to the files in it. So one address has no `/*`, and the other one does. Mixing them up gives `AccessDenied`. [[a-s3pol tf-rolepol]]" },
        { do: "Read the plan out loud", cmd: "terraform plan", tells: "It should say 3 to add: the bucket, the role and its policy. The two `data` blocks only prepare text, so they don't count. [[t-plan]]" },
        { do: "\"And nobody else?\"", tells: "So far, the code lets this app in. It doesn't keep out other roles in the account that already have broad rights to S3. If \"nobody else\" is meant strictly, you need a bucket policy that denies everybody except this role and the people who look after the bucket. Say so, even if you don't write it. [[iam-eval]]" },
        { do: "Say what's missing", tells: "\"New buckets are private and encrypted by default. I'd still ask who else needs it, if old versions of files should be kept, and where the state lives.\" [[a-s3enc a-s3bpa]]" }
      ],
      fix: "Write it again a week later, with nothing open. In one report, a task like this one came first, for another cloud. [[e-taro]]" },

    // ------------------------------------------------------------ small scripts
    { id: "sc-gap", group: "tasks", imp: "more", title: "The longest silence in a log",
      says: "Every line starts with a time. Find the longest gap between two lines, and print when it starts and when it ends. The file has 40 million lines.",
      steps: [
        { do: "Agree on an example", code: "2026-12-22T10:00:05 ERROR db timeout\n  File \"app.py\", line 3\n2026-12-22T10:07:05 INFO back again", tells: "The answer is 7 minutes. The second line has no time, so ask what to do with it. Here: skip it." },
        { do: "Write it", code: "import sys\nfrom datetime import datetime\n\nbefore, longest = None, None\nwith open(sys.argv[1], errors=\"replace\") as log:\n    for line in log:                       # one line at a time\n        try:\n            now = datetime.fromisoformat(line[:19])\n        except ValueError:\n            continue                       # no time here, such as a stack trace\n        if before and (longest is None or now - before > longest[0]):\n            longest = (now - before, before, now)\n        before = now\n\nprint(*longest if longest else [\"not enough lines\"])", tells: "You only keep the last time and the best pair, so 40 million lines need almost no memory. [[py-dt]]" },
        { do: "Run it with odd input", tells: "An empty file, a file without any time, and one single line. All three should say `not enough lines` and not crash." },
        { do: "The next question", tells: "\"What if the lines aren't in order?\" Then a pair of neighbors means nothing. Sort them first, or ask why they're mixed. Often it's two servers in one file." }
      ],
      fix: "The idea behind it: walk once, and remember what came before. It also finds jumps in a counter and two equal lines in a row." },

    { id: "sc-diff", group: "tasks", imp: "more", title: "What's different between staging and production?",
      says: "It works in staging and not in production. Here are the settings of both, as JSON. Write something that shows the differences.",
      steps: [
        { do: "Name the three kinds of difference", tells: "Only in staging, only in production, and in both with another value. People often forget one of them." },
        { do: "Write it", code: "import json\nimport sys\n\nwith open(sys.argv[1]) as a, open(sys.argv[2]) as b:\n    staging, production = json.load(a), json.load(b)\n\nfor key in sorted(staging.keys() | production.keys()):\n    if key not in production:\n        print(\"only in staging:\", key)\n    elif key not in staging:\n        print(\"only in production:\", key)\n    elif staging[key] != production[key]:\n        print(\"different:\", key)           # the name only: the value may be a password", tells: "`|` puts the names of both together, each one once. [[py-types py-json]]" },
        { do: "Say why there are no values", tells: "The output ends up in a chat or a ticket. A name is enough to go and look, and a password stays where it is." },
        { do: "The next question", tells: "\"The settings are nested.\" Turn them into flat names first, such as `db.pool.size`, with a function that calls itself for every inner dictionary." }
      ],
      fix: "The idea behind it: names in one set, then ask for each name. The same shape compares two lists of servers, users or packages. One trap: for Python, `1`, `1.0` and `true` are equal, so a change from `true` to `1` isn't reported." },

    { id: "sc-merge", group: "tasks", imp: "less", title: "One timeline from three logs",
      says: "Three servers, three log files, each one in order. Print one file in the order of time. They don't fit into memory.",
      steps: [
        { do: "Say the idea", tells: "\"I hold one line from each file. I print the oldest one, and I take the next line from that file.\" So only three lines are in memory." },
        { do: "Write it", code: "import heapq\nimport sys\n\nlogs = [open(name, errors=\"replace\") for name in sys.argv[1:]]\nfor line in heapq.merge(*logs, key=lambda line: line[:19]):\n    print(line.rstrip(\"\\n\"))", tells: "`heapq.merge` does exactly that, and it doesn't read the files into memory. Times in this format can be compared as text. [[py-heapq]]" },
        { do: "Try a line without a time", tells: "`Traceback` starts with a letter, and letters come after digits. So this file waits until the other two are finished, and everything after that line is in the wrong place." },
        { do: "Repair it", code: "import heapq\nimport re\nimport sys\n\nTIME = re.compile(r\"\\d{4}-\\d\\d-\\d\\dT\\d\\d:\\d\\d:\\d\\d\")\n\ndef timed(name):\n    last = \"\"\n    with open(name, errors=\"replace\") as log:\n        for line in log:\n            found = TIME.match(line)\n            if found:\n                last = found.group()       # a line without a time keeps the one before\n            yield last, line.rstrip(\"\\n\")\n\nfor _, line in heapq.merge(*map(timed, sys.argv[1:]), key=lambda x: x[0]):\n    print(line)", tells: "A line without a time keeps the time of the line before it. So the error stays in one piece. The pattern checks the whole time, because a line such as `5000 rows returned` starts with digits too." }
      ],
      fix: "Three more things to say: the clocks have to be right, all times need the same time zone, and this version ignores parts of a second." },

    { id: "sc-order", group: "tasks", imp: "less", title: "What has to start first?",
      says: "Each service has a list of what it needs. Print an order in which they can start. Tell me if there isn't one.",
      steps: [
        { do: "Say the idea", tells: "\"Whatever needs nothing can start. When it's up, I cross it off everybody's list. Then somebody else needs nothing.\"" },
        { do: "Write it", code: "from collections import deque\n\nneeds = {\"web\": [\"api\"], \"api\": [\"db\", \"cache\"], \"worker\": [\"db\"], \"db\": [], \"cache\": []}\n\nmissing = {name: len(deps) for name, deps in needs.items()}\nused_by = {name: [] for name in needs}\nfor name, deps in needs.items():\n    for dep in deps:\n        used_by[dep].append(name)\n\nready = deque(name for name in needs if missing[name] == 0)\norder = []\nwhile ready:\n    name = ready.popleft()\n    order.append(name)\n    for user in used_by[name]:\n        missing[user] -= 1\n        if missing[user] == 0:\n            ready.append(user)\n\nprint(order if len(order) == len(needs) else \"never ready: \" + str(set(needs) - set(order)))", tells: "This prints `db`, `cache`, `worker`, `api`, `web`. More than one order can be right." },
        { do: "Break it", tells: "Let `db` need `api`. Now `api` waits for `db`, and `db` waits for `api`. Neither gets ready, so the order stays short, and that's how you notice. The names it prints also include `web` and `worker`, because they wait behind the circle. A service that's needed but not in the list stops the script with a `KeyError`, so ask about that first." },
        { do: "Say what you'd use at work", cmd: "list(TopologicalSorter(needs).static_order())", tells: "It's in Python's module `graphlib`. With a circle it stops with a `CycleError` that names it: `['api', 'db', 'api']`. Terraform and pipelines solve the same problem when they decide what runs first. [[py-graph t-graph]]" }
      ],
      fix: "This is the one graph puzzle that belongs to the job. If you only learn one, learn this one." },

    // ------------------------------------------------------------ Kubernetes
    { id: "cs-pull", group: "kube", imp: "more", title: "Image pulls stop after half a day",
      says: "It worked all Monday. Since Tuesday every new Pod shows ImagePullBackOff, and Monday's Pods still run. The cluster isn't on AWS, and our images are in Amazon ECR.",
      first: "Did anybody set up the access to the registry on Monday?",
      steps: [
        { do: "Why do the old Pods run?", tells: "Their image is already on the node, so they don't need the registry. Only new pulls fail. [[k-images]]" },
        { do: "Read the reason.", cmd: "kubectl describe pod POD", tells: "Access denied, or the login has expired." },
        { do: "How old is the pull secret?", cmd: "kubectl get secret -n shop", tells: "One day. An ECR login lasts 12 hours, and somebody put one into a Secret by hand. [[a-ecr]]" }
      ],
      cause: "The login in the pull secret has expired. An ECR login lasts only 12 hours.",
      proof: "`kubectl describe pod` says that access was denied, the Secret is one day old, and only new pulls fail.",
      fix: "Now: make the Secret again with a fresh login. For good: a credential provider on the nodes, which asks for new access by itself. On EKS, the role of the node does this for you. Keep a list of everything with an end date. [[k-credprov a-ecrpull]]",
      tell: "Your running Pods are fine. The login for the image registry was made by hand on Monday, and it only lasts 12 hours. We made a new one, so new Pods start again. Next, we let the nodes renew it by themselves." },

    { id: "cs-start", group: "kube", imp: "more", title: "The model server never finishes starting",
      says: "Our text model runs fine in the test cluster. In production it goes to CrashLoopBackOff and never answers.",
      first: "How long does it take to start, here and there?",
      steps: [
        { do: "Where does the log stop?", cmd: "kubectl logs POD --previous", tells: "At \"loading weights\", with no error. So it didn't crash. Something stopped it." },
        { do: "Who stopped it?", cmd: "kubectl describe pod POD", tells: "`Liveness probe failed` in the events, and exit code 137 or 143. By default, the probe gives up after about 30 seconds. [[k-probes k-life]]" },
        { do: "Time the start.", tells: "In test, 20 seconds, because the file is already on the node. In production, 100, because it comes over the network." }
      ],
      cause: "The liveness probe stops the container before the model is loaded.",
      proof: "The log ends at `loading weights` without an error, the events say `Liveness probe failed`, and in production the start takes 100 seconds.",
      fix: "A startup probe with 30 tries, 10 seconds apart. That allows 5 minutes. Leave the liveness probe as it is. Later, keep the model file in the image or on a volume, because a fast start also helps when you add Pods. [[k-probes]]",
      tell: "Your model is fine. In production it needs 100 seconds to load, and after about 30 the platform thinks that it hangs and starts it again. We now give it up to 5 minutes for the start." },

    { id: "cs-oom", group: "kube", imp: "more", title: "Fine in tests, OOMKilled with real users",
      says: "Our API serves a small model with a memory limit of 8 GiB. All tests pass. With 50 users, the containers die.",
      steps: [
        { do: "Confirm that it's memory.", cmd: "kubectl describe pod POD", tells: "Reason `OOMKilled`, exit code 137. [[k-mem]]" },
        { do: "How much does it use with no traffic?", cmd: "kubectl top pod POD --containers", tells: "Already 6 GiB. That's a lot for one small model. [[k-top]]" },
        { do: "Read the start command.", tells: "`--workers 4`. Each worker is a process of its own and loads its own copy: 4 x 1.5 GiB. [[uvicorn]]" },
        { do: "Do the math for four large requests at once.", tells: "6 + 4 x 0.7 = 8.8 GiB. The limit is 8. In the tests there was only one request at a time." }
      ],
      cause: "Each of the four workers loads its own copy of the model. With four large requests at once, that's more than the limit of 8 GiB.",
      proof: "`kubectl describe pod` says `OOMKilled`, and even without traffic `kubectl top` shows 6 GiB.",
      fix: "Run 2 workers per Pod and twice as many Pods: 2 x 1.5 + 2 x 0.7 = 4.4 GiB at the peak. Also limit how many requests a worker takes at once, because Uvicorn sets no limit by itself. Then test with as many users as you have. [[uvi-beh]]",
      tell: "With one user there was enough memory, and with 50 there isn't, because every worker loads the whole model. We run fewer workers in each Pod, and more Pods. Before you open it again, we test it with 50 users." },

    { id: "cs-502", group: "kube", imp: "more", title: "Ten seconds of errors in every release",
      says: "Every release of checkout gives users about ten seconds of 502 errors. All Pods look healthy before and after.",
      first: "Do the errors come when new Pods start, or when old ones stop?",
      steps: [
        { do: "Put the error times next to the rollout.", cmd: "kubectl get events -n shop --sort-by=.lastTimestamp", tells: "They match the moments when old Pods stop." },
        { do: "Read the log of an old Pod.", tells: "The app exits right after SIGTERM. Kubernetes tells the app to stop and the Service to stop sending at the same time. If the app is faster, the last requests find nobody. [[k-term]]" },
        { do: "No SIGTERM in the log at all?", tells: "Then look for a shell-form `ENTRYPOINT`. The app may never get the signal. [[d-ref]]" },
        { do: "Check the new Pods too: do they have a readiness probe?", tells: "Without one they get traffic too early, and users see the same error. [[k-probes]]" }
      ],
      cause: "The app stops at once when Kubernetes tells it to, while the Service still sends it requests for a moment.",
      proof: "The errors come when old Pods stop, and the log of an old Pod ends right after SIGTERM.",
      fix: "Let the app keep serving for some seconds: a `preStop` hook with a sleep of 10 seconds, and `terminationGracePeriodSeconds` long enough for that and for the open requests. Then send steady traffic during a test release, and let the pipeline fail if one request fails. [[k-hooks k-term]]",
      tell: "With each release, the old copies of the app closed a few seconds too early, and some of your customers got an error. Now they finish their work first. We test this with steady traffic before the next release." },

    { id: "cs-pf", group: "kube", imp: "more", title: "Port-forward works, the Service doesn't",
      says: "Our new API answers through kubectl port-forward. Through its Service we get connection refused. The endpoints are there, and the ports match.",
      steps: [
        { do: "Think about what the two tests do.", tells: "Port-forward connects to localhost inside the Pod. The Service connects to the Pod's IP address. [[ctrd-pf k-dbgsvc]]" },
        { do: "On which address does the app listen?", cmd: "kubectl logs POD", tells: "\"Running on http://127.0.0.1:8000\". So it passes the first test and fails the second." },
        { do: "Prove it from another Pod.", cmd: "kubectl exec OTHER_POD -- curl -sS POD_IP:8000", tells: "Refused as well. So the Service isn't the problem." }
      ],
      cause: "The app only listens on `127.0.0.1` in its Pod, so nothing outside the Pod can connect to it.",
      proof: "The log says `Running on http://127.0.0.1:8000`, and a call to the IP address of the Pod is refused as well.",
      fix: "Start the app with `--host 0.0.0.0`. And add a readiness probe. It calls the Pod's IP address, so this Pod would never have become ready, and the rollout would have stopped by itself. [[k-probes]]",
      tell: "Your Service is set up right. The app only takes calls from inside its own Pod, and port-forward counts as one of those. Please start it with `--host 0.0.0.0`. Then the Service works too." },

    { id: "cs-zone", group: "kube", imp: "less", title: "Three nodes are empty, and the database Pod stays Pending",
      says: "A node failed, and we removed it. Now postgres-0 stays Pending, although three nodes are almost empty.",
      steps: [
        { do: "Read the whole message. Each part of it is about other nodes.", cmd: "kubectl describe pod postgres-0", tells: "`0/6 nodes are available: 3 Insufficient memory, 3 node(s) didn't match PersistentVolume's node affinity.` [[k-src-vol]]" },
        { do: "In which zone is the disk?", cmd: "kubectl describe pv NAME", tells: "A cloud disk belongs to one zone, and it can't follow the Pod to another. [[k-pv k-sc]]" },
        { do: "Which nodes are in that zone?", cmd: "kubectl get nodes -L topology.kubernetes.io/zone", tells: "The three full ones. The empty ones are elsewhere." }
      ],
      cause: "The disk of the database is in one zone, and all nodes in that zone are full.",
      proof: "The message says `3 Insufficient memory` and `3 node(s) didn't match PersistentVolume's node affinity`, and the zones of the nodes explain the rest.",
      fix: "Add a node in that zone, or move something less important out of it. For good: one node group per zone, and a copy of the database in a second one.",
      tell: "Your data is safe. The database can only run in the zone where its disk is, and the free servers are in other zones. We add a server in the right one, and then it starts there." },

    { id: "cs-gpu", group: "kube", imp: "less", title: "The GPU job that nobody picks up",
      says: "A training job is Pending for an hour. We have two GPU nodes, and both are idle.",
      steps: [
        { do: "Read the message.", cmd: "kubectl describe pod POD", tells: "`0/8 nodes are available: 2 node(s) had untolerated taint(s), 6 Insufficient nvidia.com/gpu.` [[k-src-taint]]" },
        { do: "What does the taint say?", cmd: "kubectl describe node GPU_NODE", tells: "GPU nodes usually have one, so that ordinary Pods stay away. [[k-taint]]" },
        { do: "Look at the job's YAML.", tells: "It has no toleration for it. It does ask for a GPU, or the other nodes wouldn't be in the message." }
      ],
      cause: "The GPU nodes have a taint that keeps other Pods away, and the job has no toleration for it.",
      proof: "`kubectl describe pod` says `2 node(s) had untolerated taint(s)`, and the YAML of the job has no toleration.",
      fix: "Add the toleration. It only allows the Pod onto those nodes. The GPU under `limits` is what makes it need one. Give the team a template with both parts. [[k-taint k-gpu]]",
      tell: "The two GPU machines only take jobs that say they may run there, and yours doesn't say it yet. It's a few lines in the file of the job. I'll send you a template that has them." },

    { id: "cs-deny", group: "kube", imp: "less", title: "One policy, and nothing finds anything",
      says: "The security team added a network policy that denies everything. A minute later, every app says that it could not resolve the host.",
      steps: [
        { do: "When was it created?", cmd: "kubectl get networkpolicy -n shop", tells: "One minute before the first error." },
        { do: "Compare a Pod here with one in another namespace.", cmd: "kubectl exec POD -n shop -- nslookup orders.shop.svc.cluster.local", tells: "It fails here and works there. A DNS lookup is outgoing traffic too, so the policy blocks it. [[k-netpol]]" },
        { do: "Which connections does each app need?", tells: "Make that list with the security team. Don't just delete their policy." }
      ],
      cause: "The new policy also stops DNS, because a lookup is outgoing traffic too.",
      proof: "The policy is one minute older than the first error, and the same `nslookup` works in another namespace.",
      fix: "Allow DNS first: port 53, UDP and TCP, to the namespace `kube-system`. Then allow the few connections that each app needs. Next time, put the \"allow\" rules in before the \"deny\" rule. [[k-netpol]]",
      tell: "The new rule does what it says: it stops all traffic, also the lookup of names. We allow DNS first, and then the few connections that each app needs. The rule itself stays." },

    { id: "cs-conn", group: "kube", imp: "less", title: "More Pods, more errors",
      says: "At peak time the autoscaler goes from 4 to 12 Pods, and then the error rate jumps. The errors say that the database refuses new connections.",
      steps: [
        { do: "With how many Pods do the errors start?", tells: "With the tenth. Each Pod opens up to 10 connections." },
        { do: "What does the database allow?", cmd: "SHOW max_connections;", tells: "100, and 3 of them are kept for administrators. So 97 are left. [[pg-conn]]" },
        { do: "Do the math for a rollout too.", tells: "With 7 copies, a rolling update can run 9 at once. The old Pods that are still shutting down come on top, and Kubernetes doesn't count them. So you quickly reach 10 Pods, and that's 100 connections. [[k-deploy]]" }
      ],
      cause: "Each Pod opens up to 10 connections, so with the tenth Pod the database has none left.",
      proof: "`SHOW max_connections;` says 100, 3 of them are kept for administrators, and the errors start with the tenth Pod.",
      fix: "Now: a smaller pool, for example 4 connections for each Pod in place of 10. Then even 12 new Pods and 12 old ones need only 96. Later: a pooler in front of the database. Write the rule down: all Pods that can exist at the same moment, also the ones that are shutting down, times the pool size, have to stay under the limit. [[k-hpa pg-conn]]",
      tell: "Your database isn't too slow. It takes 100 connections, and at peak your Pods ask for more. We give each Pod fewer of them today. Later, a pooler in front of the database lets you add more Pods." },

    { id: "cs-evict", group: "kube", imp: "less", title: "Evicted in the middle of the night",
      says: "Three nights a week our export job dies. The Pod says Evicted, and the memory graph looks normal.",
      steps: [
        { do: "Read the message on the Pod.", cmd: "kubectl get pod POD -o jsonpath='{.status.message}'", tells: "`The node was low on resource: ephemeral-storage`. So it's the disk, and not memory. [[k-evict k-src-evict]]" },
        { do: "What does the job write?", tells: "38 GB of files into its own folder, before it uploads them." },
        { do: "Did it ask for that space?", tells: "No. So the scheduler didn't know, and the node ran full. [[k-eph]]" }
      ],
      cause: "The job writes 38 GB of files to the disk of the node, and then the node is full.",
      proof: "The message on the Pod says `The node was low on resource: ephemeral-storage`.",
      fix: "Write to a persistent volume or straight to object storage, and set a request and a limit for `ephemeral-storage`. An `emptyDir` doesn't help, because it's on the same disk. [[k-eph]]",
      tell: "Your export didn't run out of memory. It ran out of disk space: it writes 38 GB before the upload, and the server doesn't have that much room. We give the job a volume of its own, and then it can finish." },

    { id: "cs-drain", group: "kube", imp: "less", title: "The cluster update hangs on one node",
      says: "We're updating our own cluster, and it has been stuck on the same node for two hours.",
      steps: [
        { do: "What is it waiting for?", cmd: "kubectl get pdb -A", tells: "One disruption budget shows 0 allowed disruptions. `kubectl drain` waits for it, so that Pod may not be moved. A cloud provider's update can have rules of its own, such as a time limit. [[k-pdb k-drain]]" },
        { do: "Read the budget and the number of copies.", tells: "It asks for at least 1 available, and there's only 1 copy. So the answer is always no. [[k-pdb]]" },
        { do: "Can the app run twice?", cmd: "kubectl scale deployment/NAME --replicas=2", tells: "Once the second one is ready, the first may go, and the update moves on." }
      ],
      cause: "The app has only one copy, and its disruption budget asks for at least one, so this Pod may never be moved.",
      proof: "`kubectl get pdb -A` shows 0 allowed disruptions for it.",
      fix: "Keep two copies of everything with a budget. If an app can only run once, agree on a time with its owner, and accept a short stop. Don't force the drain without telling them.",
      tell: "The update waits for one app that may never stop, and there's only one copy of it. With a second copy, the first one can move and the update goes on. Your users won't notice." },

    // ------------------------------------------------------------ Docker
    { id: "cs-lost", group: "box", imp: "more", title: "The uploads are gone after the update",
      says: "Since last night's update, all pictures that our customers uploaded are gone.",
      first: "Please don't restart or clean up anything yet. How was the update done?",
      steps: [
        { do: "Was the container restarted or replaced?", cmd: "docker ps -a", tells: "Created last night, so it was replaced. A restart keeps the files inside a container. A new one starts from the image. [[d-storage]]" },
        { do: "Was there a volume?", cmd: "docker inspect -f '{{json .Mounts}}' NAME", tells: "`[]` means no. The app saved the pictures inside the container." },
        { do: "Is the old container still in the list?", cmd: "docker cp OLD:/app/uploads ./uploads", tells: "If it was only stopped, copy the files out. That works with a stopped container too. If it was removed, only a backup helps. [[d-cp]]" }
      ],
      cause: "The app saved the pictures inside its container, and the update replaced that container.",
      proof: "`docker inspect` shows `[]` for the mounts, and the container was created last night.",
      fix: "Put the uploads on a volume or in object storage. Then replace the container once on purpose, and check that a test file is still there. Keep `docker container prune` off this server until you have the files, because it removes stopped containers. [[d-vol d-prune]]",
      tell: "We found your pictures in the old container and are copying them back. They were stored in a place that an update replaces. We're moving them to storage that stays. I'll write again at 11, when the copy is done." },

    { id: "cs-disk", group: "box", imp: "less", title: "The server that fills up every ten days",
      says: "Our server with five containers stops every ten days with no space left on device. We delete old images, and that buys us one more day.",
      steps: [
        { do: "Which disk is full?", cmd: "df -h", tells: "The one with `/var/lib/docker`." },
        { do: "Is it Docker's images?", cmd: "docker system df", tells: "Images and build cache are small. So deleting them can't help for long. [[d-df]]" },
        { do: "What grows every day? Logs.", cmd: "sudo sh -c 'ls -lhS /var/lib/docker/containers/*/*-json.log' | head -3", tells: "One file has 61 GB. The default log driver never cuts its files. [[d-json d-log]]" }
      ],
      cause: "One container writes a log without any limit.",
      proof: "One `-json.log` file has 61 GB, while `docker system df` shows that images and build cache are small.",
      fix: "Make that container again with `--log-opt max-size=10m --log-opt max-file=3`, and set both in `/etc/docker/daemon.json` for all new ones. Don't delete the log of a running container. Docker still has it open, so the space doesn't come back. [[d-json man-unlink]]",
      tell: "Your images aren't the problem. One container has written a log of 61 GB, because it has no limit. We start it again with a limit, and after that the server doesn't fill up any more." },

    { id: "cs-big", group: "box", imp: "less", title: "No space left, but only in CI",
      says: "The image for our model service builds on a laptop. On GitHub's machine it ends with no space left on device.",
      steps: [
        { do: "How much room is there?", cmd: "df -h", tells: "GitHub's standard Linux machine comes with 14 GB (as of December 2026). [[g-runref]]" },
        { do: "Which step is the big one?", cmd: "docker history IMAGE", tells: "On the laptop you can see it: several gigabytes for the AI framework. [[d-history]]" },
        { do: "Does the service need a GPU?", tells: "If not, it doesn't need the GPU build. PyTorch has a smaller one for the CPU. [[torch-prev]]" }
      ],
      cause: "The image installs an AI framework for a GPU, which has several gigabytes, and GitHub's machine has only 14 GB.",
      proof: "`df -h` shows how much room there is, and `docker history` shows the one step that takes it.",
      fix: "Install the CPU build, use a multi-stage build, and keep the model file out of the image. Let the build fail if the image grows past a size that you agreed on. [[d-multi]]",
      tell: "GitHub's machine has less room than your laptop, and the image brings software for a GPU that the service doesn't use. With the smaller version for the CPU it fits." },

    // ------------------------------------------------------------ pipelines
    { id: "cs-green", group: "build", imp: "more", title: "Both pull requests were green, and main is red",
      says: "Two pull requests passed all checks. We merged both within five minutes, and now main doesn't build.",
      steps: [
        { do: "What does the error say?", tells: "A call to `get_price()` fails. One pull request renamed that function. The other one added a new call with the old name." },
        { do: "Why was each of them green?", tells: "Each was tested against the main branch of that moment, without the other. Git merges both without a conflict, because they touch other lines. [[git-conflict]]" },
        { do: "Get main green again.", tells: "Either fix the one call, if that takes two minutes, or revert the second merge. [[git-revert]]" }
      ],
      cause: "One pull request renamed a function, the other one still calls the old name, and each was tested without the other.",
      proof: "The error is a call to `get_price()`. Git saw no conflict, because the two changes touch other lines.",
      fix: "Turn on the rule that a branch must be up to date before it's merged. With many merges a day, use a merge queue, which tests each change together with the ones before it. [[g-protect]]",
      tell: "Both changes were fine on their own, but not together. We repair that one call now, so that everybody can go on. And from now on, each change is tested with the newest main before it is merged." },

    { id: "cs-key", group: "build", imp: "more", title: "An access key is in the public log",
      says: "A colleague printed all settings to debug a job. Now our AWS key is in the log, and the repository is public.",
      steps: [
        { do: "Make the key useless, now.", cmd: "aws iam update-access-key --user-name NAME --access-key-id KEY --status Inactive", tells: "Before you clean anything. Bots look for keys all the time, so assume that somebody has it. [[iam-key]]" },
        { do: "What was done with it?", cmd: "aws cloudtrail lookup-events --lookup-attributes AttributeKey=AccessKeyId,AttributeValue=KEY", tells: "This lists the calls that manage your account, for the last 90 days, in one Region. So repeat it for your other Regions. Start at the minute of the log. New users, new machines and changed rights come first. Reading a file in S3 isn't in this list, so an empty list proves nothing. [[ct-key ct-hist]]" },
        { do: "Then remove the log.", tells: "On the page of the run, delete the logs. Look for other copies too, such as an artifact or a chat message. [[g-logs]]" },
        { do: "Why wasn't it hidden?", tells: "GitHub hides the exact values that it knows as secrets. It misses a value that nobody stored as a secret, one part of a secret that was stored as a block of JSON, and a value in another form. [[g-secure]]" }
      ],
      cause: "The job printed its settings, and GitHub only hides the values that it knows as secrets.",
      proof: "The key stands in the log in plain text, and CloudTrail shows what was done with it.",
      fix: "First make the key inactive, then read CloudTrail, then delete the log. Don't just make a new key. Let the job get short-lived access through OIDC, so there's nothing to leak next time. And tell the security team early, also if nothing seems to have happened. [[g-oidcaws]]",
      tell: "One of our access keys was on a public page for a while. We switched it off at once, and we're checking every call that was made with it. I'll write to you today at five with what we found, also if it's nothing." },

    { id: "cs-old", group: "build", imp: "less", title: "The old version comes back",
      says: "Two pull requests were merged two minutes apart. Both deployments are green. An hour later, users see the version from the first one.",
      steps: [
        { do: "Which version is running?", tells: "The image has the tag of the first commit." },
        { do: "When did each run deploy?", tells: "The first was merged at 14:02 and deployed at 14:13, because its cache was empty. The second was merged at 14:04 and deployed at 14:09. So the older one came last." },
        { do: "Get the newer one back.", cmd: "gh run rerun RUN_ID", tells: "A re-run uses the same commit as the first time. [[g-rerun]]" }
      ],
      cause: "The older run was slower and deployed last, so it replaced the newer version.",
      proof: "The merge from 14:02 deployed at 14:13, and the one from 14:04 already at 14:09.",
      fix: "Run the newer deployment again. Let the deploy step check that its commit is still the newest on main, and stop if it isn't. A `concurrency` group keeps two deployments from running at once, but GitHub doesn't promise the order. [[g-conc g-syntax]]",
      tell: "For a while you saw the version before the newest one, because two releases overtook each other. The newest one is back now. From now on, a release checks that no newer one is live before it goes out." },

    { id: "cs-rename", group: "build", imp: "less", title: "Access denied after a new name",
      says: "We renamed a repository last week. Since then its deployments to AWS fail with Not authorized to perform sts:AssumeRoleWithWebIdentity.",
      steps: [
        { do: "What did AWS do?", tells: "It got the token and refused it. So compare what the token says with what the role trusts. [[awscreds]]" },
        { do: "What does the role trust?", cmd: "aws iam get-role --role-name NAME", tells: "It starts with `repo:acme/shop:`, the old name." },
        { do: "What does the token say now?", tells: "`repo:acme@123456/shop-api@456789:ref:refs/heads/main`. A repository created, renamed or transferred after July 15, 2026 gets ID numbers in its subject. [[g-oidc]]" }
      ],
      cause: "The role in AWS still trusts the old name of the repository.",
      proof: "The trust policy starts with `repo:acme/shop:`, and the token now says `repo:acme@123456/shop-api@456789`.",
      fix: "Put the exact new value into the trust policy. Don't use a wildcard because it's quicker. And add \"update the cloud roles\" to the list for renaming a repository. [[g-oidcaws]]",
      tell: "The deployments stopped because AWS only knows the repository by its old name. We put in the new one, and then they run again. What is live now was never touched." },

    { id: "cs-night", group: "build", imp: "less", title: "The test that only fails at night",
      says: "A test passes all day. In the nightly run at 01:00 UTC it says: expected 1 order for today, found 0.",
      steps: [
        { do: "List the failures by hour.", tells: "All between 00:00 and 05:00 UTC. So it isn't random." },
        { do: "What's special about those hours?", tells: "At 1 a.m. UTC it's 8 p.m. of the day before in New York. One part of the code uses the UTC date, another the local one. [[g-events py-dt]]" },
        { do: "Make it fail on purpose.", tells: "Fix the clock at 01:00 UTC, with the time zone of New York. Now it fails every time, and you can repair it." }
      ],
      cause: "One part of the code uses the UTC date, another one the local date. At 1 a.m. UTC these are two different days.",
      proof: "All failures are between 00:00 and 05:00 UTC, and with the clock set to 01:00 UTC the test fails every time.",
      fix: "Store times in UTC, convert them in one place, and test both sides of midnight. If somebody had marked this test as flaky, users would still see the wrong day every evening.",
      tell: "The test is right, and it found a real mistake: in the evening in New York, one part of the app is already on the next day. We correct that in one place, and then \"today\" means the same everywhere." },

    { id: "cs-agent", group: "build", imp: "less", title: "The Jenkins build that fails now and then",
      says: "The same commit usually passes. Now and then it fails with python3.13: command not found.",
      steps: [
        { do: "Where did the failed builds run?", tells: "The top of each log names the agent. All of them ran on `linux-3`." },
        { do: "Why only now and then?", tells: "Jenkins chooses the agent by the job's name, so a job usually lands on the same one. Only when that one is busy, it takes another with the same label. [[j-lb]]" },
        { do: "Compare the two agents.", cmd: "which python3.13", tells: "On `linux-3` there's nothing." }
      ],
      cause: "One of the build machines, `linux-3`, has no Python 3.13.",
      proof: "All failed builds ran on `linux-3`, and `which python3.13` finds nothing there.",
      fix: "Take that agent offline for now. Then run the build in a container, for example with the image `python:3.13-slim`, so the tools come with the pipeline and not with the machine. [[j-docker j-nodes]]",
      tell: "Your code is fine. One of our build machines misses a tool, and now and then your build runs on that one. We took it out for now. Soon, each build brings its own tools." },

    // ------------------------------------------------------------ infrastructure as code and rollbacks
    { id: "cs-empty", group: "code", imp: "more", title: "The plan wants to create everything again",
      says: "My pull request changes one tag. The plan says 43 to add. This environment has been running for a year.",
      first: "Has anybody applied it? If not, nothing has happened. Leave it that way.",
      steps: [
        { do: "What's in the state that it opened?", cmd: "terraform state list", tells: "`No state file was found!` So it thinks that nothing exists. The real things are fine. [[t-src-list t-state]]" },
        { do: "What else is in the pull request?", tells: "Somebody tidied up the backend key, from `orders/prod.tfstate` to `orders-prod.tfstate`." },
        { do: "Why was there no warning?", tells: "Each job starts in an empty folder and doesn't know the old key. On a laptop, `terraform init` would have noticed it. [[t-init]]" }
      ],
      cause: "Somebody changed the name of the state file, so Terraform opened an empty one and thinks that nothing exists.",
      proof: "`terraform state list` says `No state file was found!`, and the pull request also changes the backend key.",
      fix: "Put the key back and plan again: 0 to add, 1 to change. If you want the new name, do that in a change of its own, with `terraform init -migrate-state`. And let the pipeline stop any plan that adds or destroys more than a few things, until a person has read it. [[t-init]]",
      tell: "Nothing has happened to your environment. Terraform looked into a new, empty file and thought that everything was missing. We put the old name back, and then the plan shows only your one change." },

    { id: "cs-crypt", group: "code", imp: "more", title: "One changed line, and the plan destroys the database",
      says: "Security wants our database encrypted. I changed one line from false to true. The plan says 1 to add, 1 to destroy.",
      first: "Stop. Nobody applies this. Is there a backup, and has anybody restored one?",
      steps: [
        { do: "Which line makes it replace the database?", cmd: "terraform plan", tells: "`storage_encrypted = false -> true # forces replacement`. [[tf-rds]]" },
        { do: "Is that Terraform's idea, or a rule of AWS?", tells: "A rule of AWS. You can't turn on encryption for an RDS database that already exists. [[a-rdsenc]]" },
        { do: "What would apply do?", tells: "Delete the database, then create an empty one with the same name. The data isn't in the plan." }
      ],
      cause: "AWS can't encrypt a database that already exists, so Terraform plans to delete it and to create an empty one.",
      proof: "The plan says `storage_encrypted = false -> true # forces replacement`.",
      fix: "Make it a planned move. Take a snapshot, make an encrypted copy of it, restore a new database from the copy, and switch the app over in a quiet hour. Then bring the new one into the state. And add `prevent_destroy` and deletion protection today. [[a-rdsencnew t-life]]",
      tell: "This can't be switched on for an existing database. We'll make an encrypted copy and move you to it. That needs a short time without new orders. When would that be least trouble for you?" },

    { id: "cs-back", group: "code", imp: "more", title: "The rollback worked, and the app is still broken",
      says: "Release 2.8 caused errors. helm rollback brought back 2.7, and all Pods are healthy. Now there are even more errors: column \"fullname\" does not exist.",
      steps: [
        { do: "What did the release change besides the code?", tells: "It renamed a column in the database. The rollback brought back the old code, and the database stayed new. [[h-rb k-deploy]]" },
        { do: "What was written since then?", tells: "Find that out before you touch the table, so you don't lose it." },
        { do: "Which way out is quicker and safe?", tells: "Either rename the column back, or go forward with a small fix. Stop all other releases until it's done." }
      ],
      cause: "The release renamed a column in the database, and the rollback only brought back the code.",
      proof: "The old code asks for `fullname`, and the error says that this column doesn't exist.",
      fix: "Rename the column back, or go forward with a small fix, and stop all other releases until then. Next time, spread such a change over several releases: add the new column, write to both, copy the old rows, move the readers, and drop the old column at the very end. Then every version works with the database it finds.",
      tell: "We went back to the version before, but the database had already changed, so some pages still fail. We're putting the old name of the column back now. What you saved since the release isn't lost." },

    { id: "cs-two", group: "code", imp: "more", title: "Same mistake, two tools",
      says: "Two teams set up the same new service: a network, a database, a load balancer. Both miss one permission, so the last rule fails. One team uses Terraform, the other CloudFormation. What does each of them find an hour later?",
      steps: [
        { do: "The Terraform team", tells: "Everything except the last rule is there, and the state knows it. They add the permission, plan, and create the one missing rule. [[t-applytut]]" },
        { do: "The CloudFormation team", tells: "The stack is in `ROLLBACK_COMPLETE`, and what it had built is gone. They read the events, fix the permission, delete the stack and create it again. [[a-status2 a-fail]]" },
        { do: "What does each way cost?", tells: "Terraform leaves half an environment that costs money until somebody finishes it. CloudFormation cleans up, but builds the database twice. It may also leave a snapshot behind. [[a-del]]" }
      ],
      fix: "Say when each is better. For the first setup, keeping the finished part saves time, and CloudFormation can do that too if you ask for it. For a change to something that already runs, going back by itself is the safer habit. [[a-fail]]" },

    // ------------------------------------------------------------ customers and alerts
    { id: "cs-kill", group: "users", imp: "more", title: "Your platform keeps killing our Pods",
      says: "Since yesterday our Pods restart every few minutes. Your platform is broken. We need this fixed today.",
      first: "Thank them for the output they sent. It answers most of it.",
      ex: { label: "What they attached", code: "Last State:     Terminated\n  Reason:       OOMKilled\n  Exit Code:    137\nRestart Count:  187\nLimits:\n  memory:  512Mi" },
      steps: [
        { do: "Read it for them.", tells: "Their containers use more than the 512 MiB that they're allowed. So they're stopped and started again. [[k-mem]]" },
        { do: "Give them a way through today.", tells: "Raise the limit to 1 GiB. Say that it's a stopgap: if memory keeps climbing, the restarts come back later." },
        { do: "Ask the two questions that decide the rest.", cmd: "kubectl top pod --containers", tells: "What changed yesterday? And does memory climb slowly, or jump? Slowly points to a leak, and a jump to one big request or file. [[k-top]]" }
      ],
      cause: "Their containers use more memory than the limit of 512 MiB, so they're stopped and started again.",
      proof: "The output says `OOMKilled` and `Exit Code: 137`, and it counts 187 restarts.",
      fix: "Raise the limit to 1 GiB for today, and find out whether the memory climbs slowly or jumps. Don't argue about whose fault it is. Check the platform side as well, and say so. Promise a time for your next message, and keep it.",
      tell: "Thank you, this output helps. Your containers use more memory than the limit set for them, so they're restarted. To get through today, you can raise the limit to 1 GiB. That buys time, but it may not be the cure. What changed yesterday, and does memory climb slowly or jump? I'm checking our side meanwhile, and I'll write again by 3 p.m." },

    { id: "cs-dash", group: "users", imp: "more", title: "All dashboards are green, and customers complain",
      says: "Three customers wrote that saving a document takes forever. Our dashboards are green. Are they just impatient?",
      first: "Which page, at what time, and from where?",
      steps: [
        { do: "What does the green light measure?", tells: "The CPU, and a health page that always answers 200. Nobody measures what a customer does. [[s-mon]]" },
        { do: "Look past the average.", tells: "On average, saving takes 300 ms. The slowest 1% takes 14 seconds. An average hides them. [[s-mon p-hist]]" },
        { do: "Who's in the slow 1%?", tells: "Split by customer and by size. All of them are documents over 20 MB." },
        { do: "Do it yourself.", tells: "Save a 25 MB document and time it. Now you've seen what they see." }
      ],
      cause: "The dashboards measure the CPU and a health page, and not how long a customer waits. Only large documents are slow, and that's why nobody saw it.",
      proof: "On average, saving takes 300 ms. The slowest 1% takes 14 seconds, and all of those are documents over 20 MB.",
      fix: "Tell the three customers that they're right. Then measure saving a document from the user's side, with the slowest 1% on the graph, and set a target for it. An alert on that would have rung before the first letter came. [[w-slo]]",
      tell: "You're right, and thank you for writing. Saving a document over 20 MB takes about 14 seconds at the moment. Our own graphs only showed the average, so we didn't see it. We measure it now, and I'll write again on Friday." },

    { id: "cs-three", group: "users", imp: "less", title: "The alert that rings every night at three",
      says: "Every night at 3:10 somebody is woken up because the CPU is over 90%. By 3:30 it's gone. What do you do?",
      steps: [
        { do: "Does a customer feel it?", tells: "Compare response times and errors at 3:15 with noon. No difference." },
        { do: "What runs at 3:10?", tells: "The backup. High CPU is what a good backup looks like." },
        { do: "What was the alert for?", tells: "Ask who wrote it. Maybe there was once a real problem that it should catch, such as slow answers. Then alert on that. [[s-mon p-alerting]]" }
      ],
      cause: "Nothing is broken: the backup starts at 3:10, and a backup uses a lot of CPU.",
      proof: "The backup runs at exactly that time, and response times and errors at 3:15 are the same as at noon.",
      fix: "Delete the alert, or turn it into one that users would feel. A pause of 20 minutes would only hide the wrong question. And count how many pages last month needed a person. That number convinces a team faster than an argument. [[s-oncall]]",
      tell: "The alarm rings because of the nightly backup, and your users don't notice anything. We replace it with one that watches slow answers. Then nobody has to get up for nothing." },

    { id: "cs-404", group: "users", imp: "less", title: "The new domain shows 404",
      says: "We moved our app to shop.example.com. The certificate is fine, but every page is a 404. The old address still works.",
      steps: [
        { do: "Who sent the 404?", cmd: "kubectl logs deployment/shop --all-pods=true --since=5m", tells: "Open an address that nobody else uses, such as `/test-4711`, and look for it in the logs of all Pods. It isn't there. So the answer came from the layer in front of the app. [[k-logs]]" },
        { do: "Which names does that layer know?", cmd: "kubectl get ingress -A", tells: "Only the old one. No rule matches the new host name. [[k-ing]]" },
        { do: "Test with the name, before and after.", cmd: "curl -sI https://shop.example.com/", tells: "404 now, and 200 after the change." }
      ],
      cause: "The ingress only knows the old address, so no rule fits the new one.",
      proof: "The test request isn't in the logs of the Pods, and `kubectl get ingress -A` shows only the old name.",
      fix: "Add a rule for the new host. Keep one list for a new domain: DNS, certificate, routing rule. [[k-ing]]",
      tell: "Your new domain reaches us, but our routing only knew the old address. We added the new one at 14:20. Could you reload the page and tell me what you see? The old address keeps working." },

    // ------------------------------------------------------------ code to review
    { id: "rv-docker", group: "check", imp: "more", title: "Review: a Dockerfile",
      says: "It builds, and it runs. Can we ship it?",
      ex: { label: "Dockerfile", code: "FROM python:latest\nCOPY . /app\nWORKDIR /app\nARG API_KEY\nRUN pip install -r requirements.txt\nRUN python download_model.py --key $API_KEY\nEXPOSE 8000\nCMD python server.py" },
      steps: [
        { do: "The key", tells: "The value of `API_KEY` can be read in the image's history. Use a secret mount, and replace this key. [[d-secrets]]" },
        { do: "The user", tells: "It runs as root. Add a user and switch to it. [[d-best]]" },
        { do: "The stop", tells: "`CMD python server.py` starts a shell first, and the shell may keep the stop signal to itself. Write `CMD [\"python\", \"server.py\"]`. [[d-ref]]" },
        { do: "The version", tells: "`python:latest` can be another version tomorrow. Name one, such as `python:3.13-slim`. [[d-best]]" },
        { do: "The order", tells: "All code is copied before the packages are installed. So each small change installs everything again. Copy `requirements.txt` first. [[d-opt]]" },
        { do: "The files", tells: "Is there a `.dockerignore`? Without one, `COPY .` also takes the `.git` folder and local settings. [[d-ctx]]" }
      ],
      fix: "Say what has to change before it goes live: the key, the user and the stop signal. The rest can follow in the next pull request." },

    { id: "rv-yaml", group: "check", imp: "more", title: "Review: a Deployment",
      says: "It works in the test cluster. Is it ready for production?",
      ex: { label: "deployment.yaml", code: "apiVersion: apps/v1\nkind: Deployment\nmetadata: { name: orders }\nspec:\n  replicas: 1\n  selector: { matchLabels: { app: orders } }\n  template:\n    metadata: { labels: { app: orders } }\n    spec:\n      containers:\n        - name: orders\n          image: registry.example.com/orders:latest\n          env:\n            - name: DB_PASSWORD\n              value: \"s3cret-2026\"\n          resources:\n            limits: { memory: 256Mi }\n          livenessProbe:\n            httpGet: { path: /health/database, port: 8080 }\n            periodSeconds: 5" },
      steps: [
        { do: "The password", tells: "It's in plain text, and so it's in Git. Replace it, and take it from a Secret or a vault. [[k-secret k-secgood]]" },
        { do: "The liveness probe", tells: "It asks the database. If that's slow for some seconds, Kubernetes restarts a healthy app and makes it worse. [[k-probes]]" },
        { do: "No readiness probe", tells: "The Pod gets traffic before the app can answer. [[k-probes]]" },
        { do: "One copy", tells: "Each node update is an outage. Take two or more, on different nodes." },
        { do: "The tag `latest`", tells: "Nobody can say what's running, and going back doesn't mean anything. [[k-images]]" },
        { do: "The memory limit", tells: "Was 256 MiB measured, or guessed? If you set only a limit, the request becomes the same number. [[k-res]]" }
      ],
      fix: "First the password and the two probes. Then ask the author: what happens to an order that's half done when this Pod is stopped?" },

    { id: "rv-flow", group: "check", imp: "more", title: "Review: a GitHub Actions workflow",
      says: "The tests run for every pull request, and main deploys by itself. Anything wrong with it?",
      ex: { label: ".github/workflows/deploy.yml", code: "on:\n  pull_request_target:\n  push: { branches: [main] }\npermissions: write-all\njobs:\n  build:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n        with: { ref: \"${{ github.event.pull_request.head.sha }}\" }\n      - uses: some-user/setup-tools@main\n      - run: pip install -r requirements.txt && pytest || true\n      - run: ./deploy.sh\n        env:\n          AWS_SECRET_ACCESS_KEY: ${{ secrets.AWS_SECRET }}" },
      steps: [
        { do: "`pull_request_target` with a checkout of the pull request", tells: "The worst line. A stranger's code runs with your rights and your secrets. Use `pull_request` for the tests. [[g-secure g-prtdoc]]" },
        { do: "`|| true` after the tests", tells: "The step is always green, also when the tests fail. [[bash-exit]]" },
        { do: "The deploy step has no condition", tells: "It runs for pull requests too. Make it a job of its own, only for main, that needs the tests. [[g-syntax]]" },
        { do: "`some-user/setup-tools@main`", tells: "Somebody else's code, and it can change any day. Pin it to a full commit, or use a lockfile for the workflows. As of December 2026, GitHub's page doesn't say whether the lockfile is still a preview. [[g-secure g-lock]]" },
        { do: "`permissions: write-all`", tells: "Give `contents: read`, and more only to the job that needs it. [[g-token]]" },
        { do: "A stored AWS key", tells: "Use short-lived access through OIDC. [[g-oidcaws]]" }
      ],
      fix: "The first line can't wait until next week, because anybody can open a pull request in a public repository. GitHub added two safety nets in 2026. Since July 20, `actions/checkout` refuses to fetch a stranger's code here, also under the tag `v4`. Only a step that's pinned to an older version still does it. [[g-cochange]] And since December 2, GitHub blocks the trigger by default in public repositories. [[g-prtblog]] Both can be switched off, so take the pattern out anyway. [[g-prtdoc]]" },

    { id: "rv-tf", group: "check", imp: "more", title: "Review: Terraform from an AI tool",
      says: "An assistant wrote this for our reports database. The plan has no errors. Can I apply it?",
      ex: { label: "main.tf", code: "resource \"aws_security_group\" \"db\" {\n  name = \"db\"\n  ingress {\n    from_port   = 5432\n    to_port     = 5432\n    protocol    = \"tcp\"\n    cidr_blocks = [\"0.0.0.0/0\"]\n  }\n}\n\nresource \"aws_db_instance\" \"reports\" {\n  identifier          = \"reports\"\n  engine              = \"postgres\"\n  instance_class      = \"db.r6g.4xlarge\"\n  allocated_storage   = 100\n  username            = \"admin1\"\n  password            = \"ChangeMe123\"\n  publicly_accessible = true\n  skip_final_snapshot = true\n}" },
      steps: [
        { do: "Open to the whole internet, twice", tells: "The rule allows every address, and the database gets a public one. Right now, one more mistake hides that: nothing connects the group to the database, because `vpc_security_group_ids` is missing. So AWS uses the network's default group, which normally doesn't let the app in either. As soon as somebody adds that line, anybody can try passwords. Attach a group that lets in only the app. [[tf-sg a-rdscreate]]" },
        { do: "The password", tells: "It's in the code, and it will be in the state as well. Let AWS make and keep it: `manage_master_user_password = true`. [[t-sens tf-rds]]" },
        { do: "No way back", tells: "No final snapshot, no backups named, no deletion protection. One wrong destroy, and the data is gone. [[tf-rds]]" },
        { do: "Not encrypted", tells: "Set `storage_encrypted = true` now. For an existing database, it can't be switched on later. [[a-rdsenc]]" },
        { do: "The size", tells: "A `4xlarge` for reports? Ask how many people use it, and look up what it costs per month." }
      ],
      fix: "A clean plan only says that Terraform understands the code. Ask the author to explain each line, and check the network and tags against what you already have." },

    { id: "rv-alert", group: "check", imp: "less", title: "Review: an alert rule",
      says: "We want to know when the shop has problems. Is this a good alert?",
      ex: { label: "alerts.yml", code: "- alert: ShopProblem\n  expr: http_errors_total > 100\n  labels: { severity: page }\n  annotations:\n    summary: \"Problem!!\"" },
      steps: [
        { do: "The number only grows", tells: "It's a counter. Once it has passed 100, this rings forever, until the app restarts. Use `rate(...[5m])`. [[p-types p-func]]" },
        { do: "100 of how many?", tells: "100 errors in a million requests are fine. Divide by all requests, and compare that with your target. [[w-alert]]" },
        { do: "One bad moment is enough", tells: "One short spike wakes somebody. Look at a long and a short time window together. Then a spike alone isn't enough, and the alert stops soon after the problem does. [[w-alert]]" },
        { do: "What should the person do?", tells: "\"Problem!!\" doesn't help at 3 a.m. Say what users feel, and link to the steps. [[p-alerting]]" }
      ],
      fix: "Something like this: more than 1.44% of checkouts have failed over the last hour and over the last 5 minutes. For a target of 99.9% in 30 days, that's a burn rate of 14.4. [[w-alert]]" }
  ];
})();

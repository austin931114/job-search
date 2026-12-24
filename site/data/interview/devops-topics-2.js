// Containers and pipelines interview guide, part 4: topics on Kubernetes.
(function () {
  var G = window.INTERVIEW.devops;
  G.topics = (G.topics || []).concat([
    { id: "pods", group: "k8s", imp: "more", title: "Pods, Deployments and what happens after apply",
      terms: ["pod", "k8s-deployment", "k8s-control-plane", "kubelet", "readiness-probe"],
      why: "More important: the question bank has seven questions on Kubernetes architecture, more than on any other DevOps topic. IBM (2025) asked for the architecture and each part's job, and others ask why you'd use Kubernetes and what happens when the control plane fails. 66% of DevOps postings name Kubernetes.",
      what: "You declare what you want, and controllers keep fixing the difference. A Pod is one or more containers that share an IP address. A Deployment creates a ReplicaSet for each version, and that keeps the right number of Pods running. [[k-comp k-pods k-deploy]] **After `kubectl apply`:** the API server stores the object, a controller creates the Pods, the scheduler picks a node, the kubelet (the agent on that node) pulls the image and starts it, and the readiness probe has to pass before traffic arrives. [[k-comp k-sched k-probes]]",
      short: "Five steps. The API server checks and stores my file, a controller creates the Pods, the scheduler picks a node for each one, the node pulls the image and starts the container, and the readiness probe has to pass before traffic arrives. Each step fails in its own way, so the status tells me where to look: Pending means no node fits, ImagePullBackOff a failed pull, and CrashLoopBackOff an app that dies.",
      points: ["The API server checks the file and stores it, so a typing mistake stops there.", "A controller creates the Pods, and if a quota blocks that, no new Pod appears at all.", "The scheduler picks a node for each Pod, and if none fits, the Pod stays Pending.", "The node pulls the image and starts the container, where a wrong tag gives ImagePullBackOff and a dying app CrashLoopBackOff.", "The readiness probe has to pass, and until then the Pod shows zero of one ready and gets no traffic."],
      table: { head: ["You want to run", "Use"], rows: [
        ["An API or a website", "Deployment [[k-workloads]]"],
        ["One helper on every node, such as a log collector", "DaemonSet [[k-static]]"],
        ["Something that keeps its own name and disk, such as a database", "StatefulSet [[k-sts]]"],
        ["A task that ends, once or on a schedule", "Job or CronJob [[k-job k-cron]]"]
      ] },
      breaks: [
        "**You delete a bad Pod, and it comes back broken.** The new one is made from the same template.",
        "**A node dies.** The replacements can take about 5 minutes, because Pods tolerate an unreachable node for 300 seconds by default. [[k-taint]]",
        "**A CronJob runs twice at the same time.** By default a new run may start while the last one is still working. Set `concurrencyPolicy: Forbid`. [[k-cron]]"
      ],
      cmds: [
        { c: "kubectl get deploy,rs,pods -l app=NAME", m: "The whole chain. Two ReplicaSets with Pods means that a rollout is under way." }
      ],
      q: "You apply a new Deployment. What has to happen before a user gets the first answer?",
      a: "There are five steps, and each one can fail in its own way, so I like to say both. The API server checks my file and stores it. If I made a typing mistake, it stops here. Then a controller creates the Pods. If a quota blocks that, I won't see any new Pod at all. The scheduler picks a node for each Pod. If none fits, the Pod stays Pending. The node pulls the image and starts the container. A wrong tag gives ImagePullBackOff, and an app that dies gives CrashLoopBackOff. Last, the readiness probe has to pass. Until then the Pod says Running but zero of one ready, and it gets no traffic. So when somebody tells me the new version isn't working, the status tells me which of the five steps to look at. At Volvo Cars I managed clusters with services deployed through Helm, so this chain is familiar to me.",
      basis: "work", s: "k-comp k-sched k-quota k-probes" },

    { id: "rollout", group: "k8s", imp: "more", title: "Rollouts, rollbacks and release strategies",
      terms: ["rolling-deployment", "blue-green", "canary-deployment", "rollback", "expand-contract"],
      why: "More important: deployment strategies came up in 6 of 134 recorded DevOps interviews in a vendor's count, its most repeated Kubernetes question. A 2025 DevOps interview asked how you run a canary and roll back, and a 2026 prep guide for Google SRE starts a case with errors after a deployment.",
      what: "A Deployment replaces Pods a few at a time. By default, up to a quarter may be down and up to a quarter extra may run. If the new Pods never get ready, the rollout stalls and the old Pods keep serving. [[k-deploy]]",
      short: "Blue and green usually share one database, so if green renames a column, blue breaks at once, and switching back doesn't help anymore. I'd split the change into steps: add the new column and keep the old one, release green, which writes to both, watch it, and remove the old column in a later release. Beforehand, I'd time the change on a copy of the real data.",
      points: ["There's usually one database behind both, so a renamed column breaks blue at once, and switching back doesn't help.", "First add the new column and keep the old one, so both versions work.", "Then release green, which writes to both columns and reads the new one, and watch it for a while.", "Remove the old column only in a later release, when nobody needs the old version.", "Time the change on a copy of the real data, because filling a column for millions of rows may not be quick."],
      table: { head: ["Strategy", "How it works", "Going back", "Watch out for"], rows: [
        ["Rolling", "Replace a few at a time [[k-deploy a-rolling]]", "Another rolling update", "Old and new run together"],
        ["Recreate", "Stop all, then start all [[k-deploy]]", "The same again", "Downtime"],
        ["Blue/green", "Two full sets, then switch the traffic [[a-bluegreen]]", "Switch back, which is quick", "Twice the capacity for a while"],
        ["Canary", "A small share of traffic goes first [[a-canary w-canary]]", "Send that share back", "You need good numbers to judge it"]
      ] },
      breaks: [
        "**Nobody notices that it stalled.** After 600 seconds without progress, Kubernetes marks the rollout as failed and does nothing else. Your pipeline has to look. [[k-deploy]]",
        "**The rollback doesn't help.** `undo` brings back the Pod template. ConfigMaps and the database stay as they are. [[k-deploy]]",
        "**Errors for a few seconds in every release.** Requests still arrive while a Pod shuts down. The app has to finish them after the stop signal. [[k-term]]"
      ],
      cmds: [
        { c: "kubectl rollout status deployment/NAME --timeout=5m", m: "Waits for the result and fails if the rollout does. [[k-deploy]]" },
        { c: "kubectl rollout undo deployment/NAME", m: "Back to the previous version. With Helm, use `helm rollback`, so Helm's own record stays right. [[k-deploy h-rb]]" }
      ],
      q: "You're switching from blue to green, and the release also changes the database. What could go wrong, and how do you plan it?",
      a: "Blue/green makes the code easy to switch, but there's usually only one database behind both. So if green renames a column, blue breaks at once, and switching back doesn't help anymore. I'd split it into steps. First I add the new column and keep the old one, so both versions work. Then I release green, which writes to both and reads the new one. I watch it for a while. Only when nobody needs the old version do I remove the old column, in a later release. That way I can switch back at any point before the last step. I'd also check how long the change takes on a copy of the real data, because adding a column is quick, but filling it for millions of rows may not be. At Proptimal, after a crash, bringing the old version back was the easy part. I also had to restore data and run a migration. So the database is my first question in any release plan.",
      basis: "work", own: "One Proptimal release where the database changed too, and the order you did it in.", s: "a-bluegreen k-deploy h-rb" },

    { id: "svc", group: "k8s", imp: "more", title: "Services and DNS: finding a Pod",
      terms: ["label-selector", "endpointslice", "readiness-probe", "dns", "connection-refused", "k8s-network-policy", "kube-proxy"],
      why: "More important: three DevOps interviews from 2025 ask about it: what a Service is for (IBM), how Kubernetes finds Pods and balances load (PwC), and which Service types exist (unnamed employer). Palo Alto Networks went deep on CoreDNS (2025), and Siemens asked how load balancing works (2026).",
      what: "Pods come and go, and each one gets a new address. A Service puts one fixed name in front of them. It finds Pods by their labels, and it sends traffic only to the ones that are ready. [[k-svc k-probes]] **Names:** `orders` works inside the same namespace. From another one, use `orders.shop`. [[k-dns]]",
      short: "A Service gives a group of Pods one fixed name and address, because the Pods themselves come and go. When calls fail, I look at its endpoints first. If there are none, the labels don't match, or no Pod is ready. If there are some, I check that the target port is the one the app listens on. Then I call one Pod directly, then the Service, and stop where it fails.",
      points: ["A Service gives a group of Pods one fixed name and address, because Pods come and go.", "No endpoints: the selector doesn't match the Pods' labels, or no Pod is ready.", "With endpoints, check that `targetPort` is the port the app really listens on.", "Forward a port to one Pod and call it directly, to see whether the app itself answers.", "From another Pod, call the Service by address and then by name: if only the name fails, it's DNS."],
      breaks: [
        "**The labels don't match.** The Pods are healthy, but the Service has nothing behind it. [[k-dbgsvc]]",
        "**`targetPort` is wrong.** `port` is what callers use, and `targetPort` is where the app listens. A mistake here gives \"connection refused\". [[k-svc k-dbgsvc]]",
        "**No Pod is ready,** so there's no one to send the traffic to. [[k-probes]]",
        "**A network rule blocks it.** A NetworkPolicy that stops all outgoing traffic also stops DNS, and then everything seems broken at once. [[k-netpol]]",
        "**The app listens only on `127.0.0.1`.** Then nothing outside the Pod can connect to it, not even on the Pod's own address. It has to listen on `0.0.0.0`."
      ],
      cmds: [
        { c: "kubectl describe svc NAME", m: "Selector, ports and endpoints. Endpoints are the ready Pods behind it. [[k-dbgsvc k-src-desc]]" },
        { c: "kubectl get pods --show-labels", m: "Compare these labels with the selector." },
        { c: "kubectl port-forward pod/POD 8080:8080", m: "Reaches the app without the Service. [[k-portfwd]]" },
        { c: "kubectl get networkpolicy -A", m: "Does a policy select these Pods, and does it name this caller? A normal policy has only allow rules. [[k-netpol]]" }
      ],
      q: "All Pods are Running, but calls to the Service fail. Walk me through it.",
      a: "I start with the Service, because Running only means that the containers are alive. I describe it and look at the endpoints. If there are none, either the labels don't match or no Pod is ready. I compare the selector with the Pods' labels, and then I look at the ready column. If there are endpoints, the Service found its Pods, so I check the ports. Target port has to be the port the app really listens on. If that looks right too, I go one layer at a time. I forward a port to one Pod and call it directly. If the app answers, it's fine, and the problem is between the caller and the Pod. Then I call the Service from another Pod, first by its address and then by its name. If the address works and the name doesn't, it's DNS. The first layer that fails is where I look closer.",
      basis: "know", s: "k-dbgsvc k-portfwd k-dns" },

    { id: "ingress", group: "k8s", imp: "more", title: "Ingress and Gateway: traffic from outside",
      why: "More important: a saved posting for a platform engineer lists ingress among the duties, and about 6% of DevOps postings name Ingress or an API gateway (11% in Northern Virginia). A 2026 prep guide asks what Ingress adds as a follow-up to Services, so study Services and DNS: finding a Pod first.",
      what: "An Ingress sends web traffic to Services by host name and path. It's only a set of rules. A controller, which is a program in the cluster, has to carry them out. Ingress still works, but it gets no new features, and Kubernetes now recommends the Gateway API. [[k-ing k-gw]]",
      short: "\"Mostly during releases\" points at how old Pods stop. When Kubernetes removes a Pod, it sends the stop signal and takes it out of the Service at the same time, so for a few seconds requests still arrive, and an app that stops at once fails them. I'd compare the errors with the rollout times, then have the app finish its requests and wait briefly before it shuts down.",
      points: ["\"Mostly during releases\" is the hint: look at how old Pods shut down.", "Kubernetes sends the stop signal and takes the Pod out of the Service at the same time, so requests still arrive for a few seconds.", "Compare the times of the errors with the times of the rollout.", "Have the app finish its requests after the stop signal, with a short wait before it shuts down.", "If some errors come outside releases, check whether the app closes idle connections sooner than the load balancer."],
      table: { head: ["AWS load balancer says", "It usually means", "Look at"], rows: [
        ["502", "The app closed or reset the connection [[a-alb]]", "Crashes, restarts, a keep-alive that's too short"],
        ["503", "No targets are registered [[a-alb]]", "Did the Pods get registered at all?"],
        ["504", "No answer in time [[a-alb]]", "Slow queries, a blocked port, overloaded Pods"]
      ] },
      breaks: [
        "**There's no controller,** so nothing happens and nobody gets an error. [[k-ing]]",
        "**Ingress NGINX is retired.** Since March 2026 this popular controller gets no security fixes. If a cluster still uses it, plan the move. [[k-ingretire]]"
      ],
      cmds: [
        { c: "kubectl describe ingress NAME", m: "The rules, the Services behind them, and the controller's events." }
      ],
      q: "Users get a 502 now and then, mostly during releases. What do you look for?",
      a: "\"Mostly during releases\" is a strong hint, so I'd start with how old Pods stop. When Kubernetes removes a Pod, two things happen at the same time. The Pod gets the stop signal, and it's taken out of the Service. So for a few seconds, requests can still arrive at a Pod that's already shutting down. If the app stops at once, those requests fail, and the load balancer reports a 502. I'd compare the times of the errors with the times of the rollout to be sure. The fix has two parts. The app finishes the requests it has after the stop signal, and a short wait before the shutdown lets the traffic move away first. If some errors come outside the releases too, I'd check the keep-alive time. If the app closes idle connections sooner than the load balancer does, you get the same error once in a while.",
      next: [
        { q: "You create an Ingress and nothing happens. Why?", a: "There's probably no controller, the program in the cluster that carries out the rules. An Ingress alone is only a set of rules, so without a controller nothing happens and nobody gets an error. [[k-ing]]" },
        { q: "The load balancer says 504 instead of 502. What changes?", a: "A 502 means the app closed or reset the connection, and a 504 means no answer came in time. So for a 504 I'd look at slow queries, a blocked port or overloaded Pods. [[a-alb]]" },
        { q: "For a new cluster, Ingress or the Gateway API?", a: "The Gateway API, because Kubernetes now recommends it, and Ingress gets no new features. A cluster that still runs the Ingress NGINX controller should plan a move, because it has had no security fixes since March 2026. [[k-ing k-gw k-ingretire]]" }
      ],
      basis: "know", s: "k-term a-alb k-hooks" },

    { id: "config", group: "k8s", imp: "more", title: "ConfigMaps and Secrets",
      terms: ["configmap", "k8s-secret", "secrets-manager", "k8s-rbac"],
      why: "More important: ConfigMaps came up in 5 of 134 recorded DevOps interviews in a vendor's count, one of its most repeated Kubernetes topics, and NVIDIA's platform interview (2026) asked about Vault. 18% of DevOps postings name managing secrets.",
      what: "Both keep settings out of the image, so the same image runs in test and in production. A ConfigMap holds plain settings. A Secret holds passwords and tokens, but it's only base64 text, and anyone can turn that back. [[k-cm k-secret]]",
      short: "Less safe than the name suggests: by default it's only base64 text, and anyone who can create a Pod in the namespace can get at it. For a database password, I'd keep the real value in a vault outside the cluster, such as AWS Secrets Manager, with only a reference in Git. To change it without downtime, I'd let two passwords work for a while and remove the old one last.",
      points: ["By default a Secret is only base64, which is just another way to write the text.", "Ask who can read it, because anyone who can create a Pod in the namespace can get the value.", "Ask whether it's encrypted where it's stored: plain Kubernetes doesn't do that, and EKS does since version 1.28.", "Keep the real password in a vault outside the cluster, with only a reference in Git.", "Change it with two passwords that both work for a while, and remove the old one last."],
      table: { head: ["The app reads it as", "After a change"], rows: [
        ["An environment variable", "Nothing happens until the Pod restarts [[k-cm]]"],
        ["A file in a mounted folder", "The file updates after a short delay, and the app has to read it again [[k-cm]]"],
        ["A single file with `subPath`", "It never updates [[k-cm]]"]
      ] },
      breaks: [
        "**The setting is live in half the Pods.** The new Pods read the new value, and the old ones still have the old one. [[k-cm]]",
        "**`CreateContainerConfigError`.** The Secret or the key doesn't exist in this namespace. [[k-src-ctr k-secret]]",
        "**Too many people can read it.** Anyone who can create a Pod in the namespace can get at its Secrets. [[k-secret]]"
      ],
      cmds: [
        { c: "kubectl rollout restart deployment/NAME", m: "New Pods that read the new value. [[k-restart]]" },
        { c: "kubectl exec POD -- printenv NAME", m: "The value this Pod really has." }
      ],
      q: "How safe is a Kubernetes Secret, and how would you handle a database password?",
      a: "Less safe than the name suggests. By default it's base64, and that's only another way to write the text. So I ask two questions. Who can read it, and is it encrypted where it's stored? Plain Kubernetes doesn't encrypt it, and EKS does since version 1.28. And anyone who can create a Pod in that namespace can get the value, so access has to be tight. For a database password, I'd keep the real value in a vault outside the cluster, such as AWS Secrets Manager or Azure Key Vault, and let the cluster read it from there. In Git there's only a reference. For changing it without downtime, I'd let two passwords work for a while: create a second database user, update the secret, restart the Pods step by step, check that nobody uses the old one, and then remove it. If I did it the other way round, every running Pod would fail at its next connection.",
      basis: "know", s: "k-secret k-encrypt a-eksenc k-secgood" },

    { id: "probes", group: "k8s", imp: "more", title: "Probes: startup, readiness, liveness",
      terms: ["startup-probe", "readiness-probe", "liveness-probe"],
      why: "More important: a 2025 DevOps interview asked for liveness against readiness probes, and a 2026 prep guide asks why a liveness probe with a short timeout keeps restarting a healthy app. A bad probe is also a common cause of the restarts and stuck rollouts that other questions describe.",
      what: "Probes are questions that Kubernetes keeps asking a container. **Startup:** have you finished starting? The others wait for it. **Readiness:** can you take traffic now? If not, you get none. **Liveness:** are you stuck? If yes, the container is restarted. [[k-probes]]",
      short: "A readiness probe decides if a Pod gets traffic, and a liveness probe decides if its container is restarted. So if the liveness probe runs a database query, a slow database makes it fail on every Pod at once, and Kubernetes restarts them all. That makes it worse, because every restart opens new connections to a busy database. I'd let liveness test only the app itself, and at most let readiness look at the database.",
      points: ["Readiness decides about traffic, liveness decides about restarts.", "A liveness probe that needs the database restarts every Pod when the database is slow.", "The restarts open new connections and make the database slower.", "The proof is in the events: the liveness probe failed.", "Let liveness test only the app itself."],
      ex: { label: "Three probes for an app that starts slowly", code: "startupProbe:            # up to 30 x 10 = 300 seconds to start\n  httpGet: { path: /healthz, port: 8000 }\n  periodSeconds: 10\n  failureThreshold: 30\nreadinessProbe:\n  httpGet: { path: /ready, port: 8000 }\n  periodSeconds: 5\nlivenessProbe:\n  httpGet: { path: /healthz, port: 8000 }",
        note: "The defaults: every 10 seconds, 1 second to answer, 3 failures in a row. [[k-probes]]" },
      breaks: [
        "**Liveness checks the database.** The database gets slow, every Pod restarts at once, and a small problem becomes an outage. [[k-probes]]",
        "**One second is too short.** A busy app that needs 1.5 seconds fails the check while it still works. [[k-probes]]",
        "**No readiness probe.** The Pod gets traffic as soon as the container runs, even if the app is still loading. [[k-probes]]",
        "**The path moved.** The new version answers on `/healthz`, but the probe still asks for `/health`. The rollout never finishes."
      ],
      cmds: [
        { c: "kubectl describe pod POD", m: "Shows `Readiness probe failed` or `Liveness probe failed` in the events, with the reason." }
      ],
      q: "At 9:02 the database gets slow. At 9:03 all 12 API Pods restart, again and again. Explain that.",
      a: "Twelve Pods don't crash by chance in the same minute, so I look for something they share. The Pods didn't crash at all. Kubernetes restarted them. I'd confirm that in the events, where it says that the liveness probe failed. My guess is that the liveness check runs a query. The query took longer than one second, three checks in a row failed, and Kubernetes restarted every container. The restarts made it worse, because each restarted container opened new connections to a database that was already busy. To stop it, I'd point the liveness check at something that only tests the app itself. For the long run, readiness may look at the database, if the app can't answer anything without it, and liveness never does. And I'd test this case on purpose, with a slow database. That's a different test from a database that's down.",
      basis: "know", s: "k-probes k-life" },

    { id: "res", group: "k8s", imp: "more", title: "Requests and limits",
      terms: ["resource-requests", "oomkilled", "eviction", "vpa"],
      why: "More important: NVIDIA's platform interview (2026) had a troubleshooting round on requests, limits, QoS classes and eviction, and a 2026 prep guide asks what happens over a memory limit and over a CPU limit. Requests and limits are also behind two bad Pod states, Pending and OOMKilled.",
      what: "A request is what a container reserves, and the scheduler uses it to pick a node. A limit is the ceiling while it runs. Over the CPU limit, the container is slowed down. Over the memory limit, it's killed. [[k-res]]",
      short: "At the CPU limit the service gets slow, but it keeps running. At the memory limit the container is killed and started again, so the requests it was working on fail. That's why I'd set the memory limit above the highest use I've measured, with some room, and use no CPU limit or a high one, because a CPU limit slows the app even while the node has CPU to spare.",
      points: ["At the CPU limit the container is slowed down, so answers get slow but the service keeps running.", "At the memory limit the container is killed and started again, so requests in progress fail.", "Set the memory limit above the highest use you've measured, with some room.", "For CPU, start with a good request and no limit or a high one, and say why.", "Watch slowed-down periods and response times for CPU, and use against the limit plus restarts for memory."],
      breaks: [
        "**The nodes look idle, but nothing fits.** The scheduler adds up requests and doesn't look at real use. A node can be 90% reserved and 20% busy. [[k-res]]",
        "**Slow, but the CPU looks low.** The limit works in slices of 100 milliseconds. Short bursts get stopped, and the average hides it. [[k-res k-kubelet]]",
        "**`memory: 400m`** asks for less than one byte. The person meant `400Mi`. [[k-res]]",
        "**Only a limit is set.** Then the request becomes the same number. [[k-res]]"
      ],
      cmds: [
        { c: "kubectl top pod --containers", m: "What they use now. [[k-top]]" },
        { c: "kubectl describe node NODE", m: "What's reserved, under Allocated resources. [[k-res]]" }
      ],
      q: "What do users notice when a service reaches its CPU limit, and when it reaches its memory limit?",
      a: "At the CPU limit it gets slow, but it keeps running. At the memory limit it's killed and started again, so the requests it was working on fail. That's why I'd set them in a different way. For memory I'd put the limit above the highest use I've measured, with some room, because the punishment is hard. For CPU, people disagree. A limit protects the neighbors, but it also slows the container down while the node has CPU to spare. I'd start with a good request and either no CPU limit or a high one, and I'd say why. The numbers should come from measuring. For a new service, I'd run a load test and look again after a week of real traffic. I'd also watch different things: slowed-down periods and response times for CPU, and use against the limit plus restarts for memory.",
      basis: "know", s: "k-res k-mem cadvisor" },

    { id: "pending", group: "k8s", imp: "more", title: "Pending: no place for the Pod yet",
      terms: ["pending-pod", "resource-requests", "taint", "persistent-volume-claim"],
      why: "More important: two questions in the question bank lead here, a 2025 DevOps interview on a ReplicaSet that doesn't work, and a 2025 interview guide on Pods that won't scale when traffic doubles. Pending Pods also came up in 2 of 134 recorded DevOps interviews in a vendor's count.",
      what: "The Pod exists, but it isn't running, usually because no node can take it. Nothing has started, so there are no logs. The events say why. [[k-life k-dbgpod]]",
      short: "The dashboard shows what's used, but the scheduler looks at what's reserved, so a half-empty node can still be full. I'd read the Pod's event first, because it says why each node said no. For insufficient CPU, I'd compare what's left with what the Pod asks for, and lower a request that's too high or add nodes. A taint or a volume has nothing to do with size, so I'd follow that instead.",
      points: ["The dashboard shows use, but the scheduler looks at what's reserved, so a half-empty node can be full.", "Read the event first: it says how many nodes were checked and why each one said no.", "For insufficient CPU or memory, compare what's left to reserve with what the Pod asks for.", "Lower a request that's too high, or make more room if the requests are honest.", "Check that one node is big enough: a Pod that asks for 16 cores never fits on nodes with 8."],
      table: { head: ["The event says", "Cause", "Fix"], rows: [
        ["`Insufficient cpu` or `memory`", "No node has that much left to reserve [[k-res]]", "Lower a request that's too high, or add nodes"],
        ["`untolerated taint`", "The nodes are kept for other work [[k-taint]]", "Add a toleration, if the Pod belongs there"],
        ["`didn't match Pod's node affinity/selector`", "No node has that label", "Fix the selector or label the node"],
        ["Something about a volume claim", "The disk isn't there, or it's in another zone [[k-pv k-sc]]", "`kubectl describe pvc NAME`"],
        ["No new Pod exists at all", "A quota stops it before the scheduler sees it [[k-quota]]", "`kubectl describe rs NAME`"]
      ] },
      breaks: [
        "**One Pod asks for more than any single node has.** Then more nodes of the same size don't help. You need bigger nodes or a smaller request. [[k-res]]"
      ],
      cmds: [
        { c: "kubectl describe pod POD", m: "The `FailedScheduling` event counts the nodes and gives each reason. A node can count in several of them. [[k-res]]" }
      ],
      q: "A Pod has been Pending for 20 minutes, and the dashboard says that the nodes are half empty. Explain.",
      a: "The dashboard shows what's used. The scheduler looks at what's reserved. So a node can be half empty and still be full. I'd read the event first, because it says how many nodes were checked and why each one said no. If it says insufficient CPU, I describe a node and look at the allocated resources. Then I compare what's left with what this Pod asks for. Often somebody copied a very high request from another service, and lowering it is the right fix. If the requests are honest, we need more room. One case is easy to miss: the Pod asks for 16 cores and every node has 8. Then I can add as many nodes as I like, and it never fits. If the event talks about a taint or a volume, it has nothing to do with size, and I follow that instead.",
      basis: "know", s: "k-res k-dbgpod k-taint" },

    { id: "pull", group: "k8s", imp: "more", title: "ImagePullBackOff: the image doesn't arrive",
      terms: ["imagepullbackoff", "container-image", "image-digest", "ecr"],
      why: "More important: a failed image pull is one of the four common bad Pod states, with Pending, CrashLoopBackOff and OOMKilled. Troubleshooting is the largest part of the CKA exam (30%), and 61% of DevOps postings name it.",
      what: "A node was picked, but it can't get the image. You first see `ErrImagePull`, then `ImagePullBackOff` while Kubernetes waits before the next try. The wait grows to 5 minutes. [[k-images]]",
      short: "The old Pods don't prove much: they pulled the image days ago and don't need the registry anymore. So something broke since then, and the event points to it: a tag that was deleted, a login that ran out, or a network timeout. I'd ask whether it's one node or all of them, and I'd fix it fast, because if a node dies now, its Pods can't start anywhere else.",
      points: ["The old Pods already have the image, so they say nothing about the registry now.", "Read the event: not found, unauthorized and a timeout each point to a different cause.", "Ask if it's one node or all of them: one node points at that node, all of them at the registry or the login.", "It's urgent even if nobody complains, because if a node dies, its Pods can't start anywhere else.", "Fix the pull before anything that restarts Pods."],
      table: { head: ["The event mentions", "Cause", "Fix"], rows: [
        ["`not found`, `manifest unknown`", "Wrong name or tag, or it was never pushed [[oci-err]]", "Compare with the registry, letter by letter"],
        ["`unauthorized`, `denied`, `403`", "No right to pull, or a wrong name [[oci-err ctrd-resolver]]", "The name first, then `imagePullSecrets`. On EKS, the node's role [[k-images a-ecrpull]]"],
        ["`429`, `toomanyrequests`", "The registry's limit [[d-hub oci-err]]", "Log in, or keep a copy in your own registry"],
        ["Platform or architecture", "Not built for this CPU type [[d-plat]]", "Build for the node's CPU"],
        ["Timeout, `no such host`", "The node can't reach the registry", "DNS, proxy, firewall, from that node"]
      ] },
      breaks: [
        "**Old Pods run, and new ones can't start.** The old nodes still have a copy of the image. The registry or the login may have been broken for days. [[k-images]]",
        "**The same tag, two versions.** Someone pushed a new image under an old tag. Some nodes still use the copy they had. [[k-images]]"
      ],
      cmds: [
        { c: "kubectl describe pod POD", m: "The exact image name, and the registry's answer in the events." }
      ],
      q: "New Pods show ImagePullBackOff, but the old Pods with the same image run fine. What do you think?",
      a: "The old Pods don't prove much. They pulled the image days ago, and they don't need the registry anymore. So something broke since then, and only new Pods notice. I'd read the event, because the registry's own answer is in it. If it says not found, somebody may have deleted or cleaned up that tag. If it says unauthorized, the login ran out or the role lost a permission. If it's a timeout, I'd look at the network from that node. Then I'd ask if it's one node or all of them. If only one node fails, I look at that node. If every new Pod fails, it's the registry or the login. It's also urgent, even if nobody complains yet. If a node dies now, its Pods can't start anywhere else. So I'd fix the pull before I touch anything that restarts Pods.",
      basis: "know", s: "k-images oci-err ctrd-resolver" },

    { id: "crash", group: "k8s", imp: "more", title: "CrashLoopBackOff: it starts and dies",
      terms: ["crashloopbackoff", "exit-status", "liveness-probe", "init-container"],
      why: "More important: six questions in the question bank are about a crashing Pod, the most-asked fault among its DevOps questions. Cisco ThousandEyes gave a live shell with one to fix (2025), and an unnamed employer asked how you'd troubleshoot one (2025). The other four come from interview guides. [[e-te]]",
      what: "The container starts, ends, and is started again. Kubernetes waits longer each time: 10 seconds, 20, 40, up to 5 minutes. The status only says that it's waiting. The cause is in the exit code and in the log of the container that died. [[k-life k-dbgrun]]",
      short: "I'm probably reading the new container, so I'd add `--previous` to get the log of the one that died. Then I'd describe the Pod and read Last State for the exit code and the reason: 1 with an error in the log is the app itself, OOMKilled is memory, and a failed liveness probe in the events means Kubernetes restarted it. I wouldn't delete the Pod, because that throws the evidence away.",
      points: ["`kubectl logs` shows the new container, so add `--previous` for the one that died.", "Describe the Pod and read Last State, which has the exit code and the reason.", "Exit 1 with an error in the log means the app stopped by itself, and OOMKilled means too much memory.", "A failed liveness probe in the events means that Kubernetes restarted an app that may only be slow.", "Don't delete the Pod to see what happens, because that throws away the log and the exit code."],
      table: { head: ["Evidence", "Likely cause", "Next step"], rows: [
        ["Exit 1, an error in the log", "The app: often a missing setting or a database it can't reach", "Fix the setting or the code"],
        ["Exit 128, `StartError`", "The container couldn't be started. Often the program in `command` doesn't exist or may not be run [[ctrd-start]]", "The message under Last State, then `command` or the image"],
        ["Exit 0, again and again", "The process finishes, and a Deployment starts it again [[k-life]]", "Keep it in the foreground, or use a Job"],
        ["Exit 137, `OOMKilled`", "Too much memory [[k-mem]]", "See the topic OOMKilled"],
        ["`Liveness probe failed` in the events", "Kubernetes restarts it [[k-probes]]", "Fix the probe, or add a startup probe"]
      ] },
      breaks: [
        "**You read the wrong log.** Once the new container runs, `kubectl logs` shows that one. Add `--previous`. [[k-dbgrun k-src-logs]]",
        "**The events are gone.** They're kept for one hour by default, so for last night's crash you need your logging system. [[k-api]]"
      ],
      cmds: [
        { c: "kubectl logs POD --previous", m: "The last words of the container that died. [[k-dbgrun]]" },
        { c: "kubectl debug POD -it --copy-to=POD-debug --container=CONTAINER -- sh", m: "A copy that starts a shell, for a container that dies too fast. [[k-dbgrun]]" }
      ],
      q: "A Pod restarts every few minutes, and `kubectl logs` shows a clean start. What next?",
      a: "I'm probably reading the wrong container. The log shows the new one, which has just started and looks fine. So I add dash dash previous to get the log of the one that died. Then I describe the Pod and read Last State, which has the exit code and the reason. The code tells me who did it. If it's 1 and the log has an error, the app stopped by itself. If the reason is OOMKilled, it used too much memory. If the events say that the liveness probe failed, Kubernetes restarted it, and the app may be healthy but slow. If the old log is empty too, the code is all I have. 128 with a start error means that the container couldn't even be started, often because the command in the file doesn't exist. The message next to it says why. I wouldn't delete the Pod to see what happens, because that throws away the log and the exit code I need.",
      basis: "know", s: "k-dbgrun k-life k-termmsg" },

    { id: "oomk", group: "k8s", imp: "more", title: "OOMKilled: over the memory limit",
      terms: ["oomkilled", "oom-killer", "resource-requests", "eviction"],
      why: "More important: a 2026 prep guide lists a Pod that restarts every few minutes with exit code 137 among the questions candidates reported for Google SRE, and another 2026 guide asks what happens over a memory limit. Crashing Pods came up in 3 of 134 recorded DevOps interviews in a vendor's count.",
      what: "The container used more memory than its limit, so the kernel ended it. `describe` shows Last State `Terminated`, Reason `OOMKilled`, Exit Code 137. [[k-mem]]",
      short: "Maybe, but I'd look at the memory graph first. If it climbs without end and drops only at each restart, it's a leak, and a higher limit only moves the crash. If it reaches the same level every day, the limit is too low, and raising it is right. If customers are affected now, I'd raise it first, say it's temporary, and write down who checks the graph and when.",
      points: ["Look at the memory graph before you change the limit.", "If it climbs without end and drops only at restarts, it's a leak, and a higher limit only delays the crash.", "If it peaks at the same level every day, the limit is too low, so raise it with some room.", "If it dies only on certain inputs, look at their size and work through them in pieces.", "If customers are affected now, raise it first, call it temporary, and check that the node has room."],
      table: { head: ["Memory over time", "Likely cause", "What to do"], rows: [
        ["Climbs for hours, drops at the restart, climbs again", "A leak", "Fix the leak. A higher limit only buys time"],
        ["Dies while it starts", "The limit is below what the app loads", "Raise the limit, or load less"],
        ["Dies on certain inputs", "One file or batch is too big", "Work through it in pieces"],
        ["Same peak every day, close to the limit", "The limit is too low", "Raise it, with some room"]
      ] },
      breaks: [
        "**`Evicted` is a different problem.** There the whole node ran low, often on disk, and Kubernetes removed Pods to save it. [[k-evict]]",
        "**Spark and Java:** the heap has room, but the container dies. Python workers and native libraries sit outside the heap, so leave space for them. [[spark-k8s spark-conf]]"
      ],
      cmds: [
        { c: "kubectl top pod POD --containers", m: "Use right now. For the history, open your monitoring. [[k-top]]" }
      ],
      q: "A container is OOMKilled, and a teammate wants to double the limit. Do you agree?",
      a: "Maybe, but I want to see the memory graph first. If it climbs without end and only drops at each restart, it's a leak. Then doubling the limit moves the crash from noon to midnight, and we still have the leak. If it reaches the same level every day at the same time, the limit is simply too low, and raising it is right. If it only happens with certain inputs, I'd look at the size of those inputs. Now, if customers are affected right now, I'd raise the limit first and look afterwards. I'd say clearly that it's temporary, and I'd write down who checks the graph and when. I'd also make sure that the node has room for it, because a Pod that asks for more memory may not find a place. Spark jobs have the same trap: one very large customer can fill one worker while the others are idle.",
      basis: "know", s: "k-mem k-res spark-k8s" },

    { id: "scale", group: "k8s", imp: "more", title: "Autoscaling: more Pods, bigger Pods, more nodes",
      why: "More important: three reported interviews and one interview guide, all from 2025, ask about it, from the Cluster Autoscaler to Pods that start too slowly at the peak, and the CKA exam lists workload autoscaling.",
      what: "**HPA** (Horizontal Pod Autoscaler) changes the number of Pods. **VPA** (Vertical Pod Autoscaler) changes their requests and limits, and you install it separately. A **node autoscaler** adds machines when Pods don't fit. [[k-hpa k-vpa]] **The HPA's sum:** Pods wanted = Pods now x measured / target, rounded up. 4 Pods at 90% with a target of 60% gives 6. [[k-hpa]]",
      short: "The HPA changes the number of Pods, and the VPA changes how much CPU and memory each Pod asks for. Every 15 seconds or so, the HPA compares a metric with its target, say 60 percent CPU, and adds or removes Pods. I'd use it for a web API, and the VPA for one worker that can't be split, but never both on CPU. If new Pods don't fit, a node autoscaler adds machines.",
      points: ["The HPA changes the number of Pods; the VPA changes the CPU and memory that each Pod asks for.", "The HPA compares a metric with its target every 15 seconds by default, and CPU targets need a CPU request.", "Use the HPA when copies share the work, and the VPA when the app can't be split.", "Don't let both react to CPU for the same app, because they'd work against each other.", "If new Pods don't fit on any node, a node autoscaler adds machines."],
      breaks: [
        "**`<unknown>` in place of a number.** metrics-server doesn't work, or a container has no CPU request, so there's no percentage. [[k-hpa k-metrics]]",
        "**It scales, and nothing gets better.** The database was the slow part, and more Pods only send it more queries.",
        "**It scales too late.** New Pods need time to start, and new nodes need longer.",
        "**A second autoscaler on the same number.** If one changes the size and the other changes the count because of the same CPU metric, they work against each other."
      ],
      cmds: [
        { c: "kubectl describe hpa NAME", m: "Measured value, target, limits, and the reason for the last decision. [[k-hpa]]" }
      ],
      q: "When would you use an HPA, and when a VPA?",
      a: "I ask what the app needs more of. If more copies share the work, as with a web API, I use the horizontal one. It's part of Kubernetes, it reacts within seconds to minutes, and it also helps when a Pod dies. If the app can't be split, for example a single worker that needs a lot of memory for one big job, a bigger Pod is the answer, and that's the vertical one. I'd also use the vertical one in its Off mode, where it changes nothing and only recommends numbers. That's a cheap way to find out that half of our requests are wrong. I'd be careful with letting it change running Pods. In some modes it has to restart them, so I'd want a disruption budget first. And I wouldn't let both react to CPU for the same app. Before any of that, I'd check that the Pods are really the slow part.",
      basis: "know", s: "k-hpa k-vpa" },

    { id: "drain", group: "k8s", imp: "more", title: "Drains, upgrades and disruption budgets",
      terms: ["node-drain", "pod-disruption-budget", "eks-upgrade-insights"],
      why: "More important: a saved posting for a platform engineer lists cluster upgrades and node pools among the duties. In most DevOps jobs others run the clusters: about 4% of DevOps postings name cluster upgrades. Meta (2025) asked a related question: a pipeline that upgrades the kernel on thousands of machines.",
      what: "Before you update or remove a node, you drain it: Kubernetes stops placing Pods there and moves the others away. A PodDisruptionBudget says how many Pods of an app may be down during such planned work. It doesn't help when a node simply dies. [[k-drain k-pdb]]",
      short: "I'd go one node at a time: drain it, wait until the moved Pods are ready, update it, put it back, and look at the error rate before the next one. Before I start, I'd check that every important app has at least two copies on different nodes, a disruption budget that lets one Pod go, and room on the other nodes. If a drain hangs, I'd look for a budget that allows zero.",
      points: ["Check that every important app has at least two copies on different nodes, and a disruption budget that lets one Pod go.", "Check that the other nodes have room for the moved Pods, or add a node first.", "Read the release notes for things that were removed, and try it on the test cluster.", "Drain one node, wait until the moved Pods are ready, update it, put it back, and look at the error rate.", "If a drain hangs, look for a budget that allows zero and ask the team that owns the app, instead of forcing it."],
      breaks: [
        "**The drain hangs.** The budget allows no Pod to go, for example `maxUnavailable: 0`, or one copy with `minAvailable: 1`. [[k-pdb]]",
        "**The drain refuses to start.** DaemonSet Pods are on the node. Add `--ignore-daemonsets`. [[k-drain]]",
        "**All copies were on one node.** Every Pod went down together, although there were three."
      ],
      cmds: [
        { c: "kubectl drain NODE --ignore-daemonsets", m: "Moves the Pods away and respects the budgets. [[k-drain]]" },
        { c: "kubectl get pdb -A", m: "`ALLOWED DISRUPTIONS` 0 is the one that blocks you." },
        { c: "kubectl debug node/NODE -it --image=ubuntu", m: "A shell on the node. Its files are under `/host`. [[k-nodedbg]]" }
      ],
      q: "You have to update every node of a cluster without downtime. How do you plan it?",
      a: "I'd go one node at a time and let Kubernetes move the work. Before I start, I check three things. Does every important app have at least two copies, and are they on different nodes? Does it have a disruption budget that allows one Pod to go? And is there room, so that the Pods from one node fit on the others? If not, I add a node first. Then I read the release notes for things that were removed, and I try it on the test cluster. During the work, I drain one node, wait until the moved Pods are ready, update the node, put it back, and look at the error rate before I take the next one. If the drain hangs, I look for a budget that allows zero. I wouldn't force it. I'd ask the team that owns the app, because their budget may be a mistake or it may be there for a reason.",
      basis: "know", s: "k-drain k-pdb k-version" },

    { id: "rbac", group: "k8s", imp: "more", title: "Who may do what: RBAC and service accounts",
      terms: ["oidc", "tenant-isolation", "k8s-operator"],
      why: "More important: 27% of DevOps postings name RBAC, IAM or least privilege, and so do 4 of 35 saved support and infrastructure postings. NVIDIA's platform rounds in 2026 asked about OIDC and RBAC and about several teams on one cluster.",
      what: "RBAC means role-based access control. A Role lists allowed actions in one namespace, and a ClusterRole does it for the whole cluster. A binding gives the role to a person, a group or a service account. A service account is the identity of a Pod. [[k-rbac k-sa]]",
      short: "I'd read the message first, because it names the account, the action and the object, and the job often uses the wrong account. If the account is right, I'd test the permission with `kubectl auth can-i`, then give it a role with only what it needs: get, list, watch and patch on deployments in this one namespace. I wouldn't bind it to cluster-admin, and I'd keep the role in the same repository.",
      points: ["Read the message: it names the account, the action and the object.", "Check that it's the account you expected, because the job often uses the wrong one.", "Test the permission with `kubectl auth can-i`, without running the whole job.", "Give it a role with only get, list, watch and patch on deployments in this namespace, not cluster-admin.", "Keep the role in the same repository as the rest, so the next cluster has it too."],
      breaks: [
        "**`Forbidden`.** The message names the account, the action and the object. Read it before you change anything. [[k-dbgrun]]",
        "**Everything runs with too many rights.** Someone gave `cluster-admin` to make an error go away.",
        "**Kubernetes says yes, and AWS says no.** Those are two systems. Give a Pod on EKS its own IAM role for S3. Without one, it may use the role of the node, and so may every other Pod there. [[a-podid]]"
      ],
      cmds: [
        { c: "kubectl auth can-i create pods -n NS --as=system:serviceaccount:NS:NAME", m: "Yes or no, for that account. [[k-authz]]" }
      ],
      q: "A deploy job gets `Forbidden` when it updates a Deployment. How do you fix it properly?",
      a: "I read the message first. It names the account, the action and the object, for example that this service account can't patch deployments in the shop namespace. Then I check if that's the account I expected. Quite often the job uses the wrong one, and then the permission isn't the problem. If the account is right, I ask Kubernetes directly with auth can-i, so I can test the fix without running the whole job. Then I give it a role with only what it needs: get, list, watch and patch on deployments, in this one namespace. I wouldn't bind it to cluster-admin to get the release out. If it's urgent, someone with the right access can do the release once by hand, and we fix the role afterwards. Last, I put the role in the same repository as the rest, so the next cluster has it too.",
      basis: "know", s: "k-rbac k-authz k-sa" }
  ]);
})();

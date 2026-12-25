// Containers and pipelines interview guide, part 7: what they ask next, and a deeper level, for the main topics.
(function () {
  var G = window.INTERVIEW.devops;
  function add(id, next, deep) {
    var t = G.topics.filter(function (x) { return x.id === id; })[0];
    if (!t) throw new Error('no topic ' + id);
    if (next) t.next = next;
    if (deep) t.deep = deep;
  }

  // ---------------------------------------------------------------- Docker
  add('image', [
    { q: "Tag or digest in production?", a: "A digest, or a tag that's never used twice, such as the commit. A normal tag can be moved to another image. [[d-best]]" },
    { q: "How do you give a build step a token?", a: "With a secret mount: `RUN --mount=type=secret,id=token ...`. A build argument can stay in the image. [[d-secrets]]" },
    { q: "In a multi-stage build, can one stage start from another?", a: "Yes. A `FROM` can name an earlier stage, so the new stage picks up where that one left off, and `COPY --from=NAME` takes only some files from it. `docker build --target NAME` stops at one stage, such as a test stage, and BuildKit builds only the stages that one needs. [[d-multi]]" },
    { q: "Write a Dockerfile for a React app.", a: "Two stages. The first starts from a Node image, copies the package files, installs the packages, then copies the code and runs the build. The second starts from nginx and copies only the build folder from the first stage, so Node and the source code stay out of the image. For a single-page app, nginx needs `try_files $uri $uri/ /index.html;`, so a deep link with no file of its own falls back to index.html. [[d-multi nginx-try]]" },
    { q: "What's an image registry?", a: "A service that stores images, so anyone with access can pull them. Docker Hub is the public one and the default, and each cloud has its own. A server or a cluster pulls the image by name and tag, and `docker run` pulls it first if the machine doesn't have it yet. [[d-getstart]]" },
    { q: "What is the difference between CMD and ENTRYPOINT in a Dockerfile?", a: "ENTRYPOINT sets the program that the container runs. CMD gives its default arguments, and what you type after the image name in `docker run` replaces them. Without an ENTRYPOINT, CMD is the start command itself. Write both in the exec form, a JSON list such as `ENTRYPOINT [\"node\", \"server.js\"]`: the program runs directly as process 1 and gets the stop signal. In the shell form, `ENTRYPOINT node server.js`, Docker runs it under `/bin/sh -c`, which doesn't pass signals on. The shell form of ENTRYPOINT also ignores CMD and those arguments. [[d-ref d-runref]]" }
  ], [
    "**The cache.** `COPY` is checked by the content and the permissions of the files, so a new date alone changes nothing. `RUN` is checked by the text of the command. [[d-inval]]",
    "**Copy-on-write.** The first time a container changes a file from the image, the whole file is copied into its own layer. So files with many writes belong on a volume. [[d-overlay]]",
    "**One tag, several CPU types:** `docker buildx build --platform linux/amd64,linux/arm64`. [[d-plat]]",
    "**BuildKit** has been the builder on Linux since Docker Engine 23.0 (February 2023). It skips stages the result doesn't need, and builds stages that don't depend on each other at the same time. The old builder runs only if you set `DOCKER_BUILDKIT=0`. [[d-rn23 d-buildkit]]",
    "**Leave things out of the build.** A `.dockerignore` file keeps `.git`, `.env` and test data out of the image.",
    "**A big file that you need only once:** fetch it, unpack it and delete it in one `RUN` step, because a later step can't make an earlier layer smaller. [[d-drv]]"
  ]);
  add('dexit', [
    { q: "It dies too fast to look inside.", a: "Start the same image with a shell in place of the app: `docker run -it --entrypoint sh IMAGE`. [[d-runref]]" },
    { q: "Should the restart policy be `always`?", a: "A policy is for reboots and rare failures. It doesn't fix a crash. It repeats it. [[d-restart]]" },
    { q: "Walk me through a container's life, and name Docker's parts.", a: "The `docker` command is only a client. It talks over an API to the daemon, dockerd, which pulls images and creates and runs the containers. A container is created, then running, and it can be paused or restarting. When its main process ends it's exited, with an exit code, until somebody removes it. `docker ps -a` lists all of them with their state. [[d-engine d-ps]]" },
    { q: "A container keeps restarting. In which order do you look?", a: "From the outside in. `docker ps -a` shows if it runs, restarts or has stopped, and since when. `docker logs NAME` has its last words; an empty log means that the app never got that far, or writes into a file. `docker inspect NAME` shows the exit code, the memory flag, the variables, the ports and the volumes. If that isn't enough, start the same image with a shell and run the start command by hand. [[d-inspect d-runref]]" },
    { q: "Two containers on one host keep stopping. Should the customer just remove the memory limit?", a: "No. Without a limit, one leaking container can take the host's memory and hurt the others. Measure first: `docker stats` shows the memory of each container. Set the limit above the normal peak, with some room, and fix the leak if use keeps growing." }
  ], [
    "**Process 1 is special.** Linux ignores a signal for process 1 unless the program handles it. And the shell form, `CMD node server.js`, runs the app under `/bin/sh -c`, which doesn't pass the signal on. So use the exec form, `CMD [\"node\", \"server.js\"]`, or start the app with `exec` in the script. ECS waits 30 seconds by default before it kills the app (`stopTimeout`, at most 120 seconds on Fargate). So 137 after every deployment, with normal memory, points to the start command. [[d-ref d-runref]]",
    "**`--init`** adds a small process that passes signals to its direct child. It helps if your app is process 1 and doesn't handle them. It doesn't fix a shell in between. [[d-runref tini]]",
    "**Logs can fill the disk.** The default log driver doesn't rotate them. Set `max-size` and `max-file`. [[d-log d-json]]",
    "**There's no memory limit** unless you set one. [[d-mem]]",
    "**137, and `OOMKilled` is false.** The host itself may have run out of memory, and its kernel chose this process: `dmesg` shows it. Think of it first when two containers stop at the same moment. Also look at free disk space and at the log of the Docker daemon. `docker events --since 24h` shows stop and kill events with their times, and it still has the exit code after a restart. Docker returns only the last 256 events, so on a busy server the line may be gone. [[d-events]]",
    "**How do you look inside?** In a container that still runs, `docker exec -it NAME sh` opens a shell. Many small images have no shell. Then use `docker logs` and `docker inspect`, copy files out with `docker cp`, or start a second container with tools in the same network: `docker run -it --network container:NAME IMAGE`. [[d-runref]]"
  ]);
  add('dnet', [
    { q: "What's Docker Compose, and how does it work?", a: "One file, `compose.yaml`, describes the services of an app with their networks, volumes, configs and secrets, and `docker compose up` starts them together. Compose makes one network for the project, named after it. The containers find each other by service name, and they use the container's own port, not the one published on the host. [[d-compose d-composenet]]" },
    { q: "The app starts before its database is ready.", a: "`depends_on` alone waits only until the database container runs, not until it's ready. Give the database a healthcheck, and use `condition: service_healthy` on the app. The app should still retry, because the database can also go away later. [[d-order]]" },
    { q: "On the instance itself, curl gets the page. Why does that prove little, and what do you check in AWS?", a: "It depends on the address that curl used, because the container's own address exists only inside the machine. In `docker ps`, `0.0.0.0:8080->80/tcp` is open on every address of the machine, and `127.0.0.1:8080->80/tcp` only for the machine itself. No arrow means that the port was never published. In AWS, the security group must allow the machine's port, 8080, and not the container's port, 80. The instance also needs a public address or a load balancer in front. A timeout points to the security group or the route. Refused means that nothing is open on that port. [[aws-networking-networkmode-host]]" },
    { q: "The app container must talk to a database container on the same machine. How?", a: "Put both into a network that you create: `docker network create shop`, then `--network shop` on each container. There they find each other by name, and all their ports are open to each other, so the database needs no published port. The default bridge network has no such names. [[d-bridge]]" },
    { q: "Is a published port safe by default?", a: "No. Without an address in front, Docker publishes the port on every address of the machine. If only the machine itself should use it, write `-p 127.0.0.1:8080:80`. Keep a firewall outside the machine too, such as a security group, because Docker sends traffic for a published port around `ufw`. [[d-port d-pf]]" },
    { q: "What are Docker's bridge, host and none network modes, and when would you use each?", a: "Bridge is the default: each container gets a private address on a virtual network of the host, and you publish ports to let others in. Host shares the host's network: the container gets no address of its own, and `-p` is ignored. None gives the container only a loopback interface, for jobs that need no network. ECS on EC2 has the same ideas as bridge and host, plus `awsvpc`, where each task gets its own network interface. [[d-bridge d-host]]" }
  ], [
    "On a network that you created, Docker runs a small DNS server at `127.0.0.11`. [[d-net]]",
    "**To filter the traffic to a published port on the server itself,** put the rule into the `DOCKER-USER` chain. The rules that Docker makes for published ports come before those of `ufw`. [[d-pf]] This is the default setup with iptables. Docker's experimental nftables option has no such chain. [[d-nft]]"
  ]);

  // ---------------------------------------------------------------- Kubernetes
  add('pods', [
    { q: "What's a sidecar?", a: "A helper container in the same Pod, such as one that ships the logs. It shares the Pod's address and can share files. [[k-sidecar k-pods]]" },
    { q: "Two containers in one Pod, or two Pods?", a: "One Pod only if they have to run together on the same machine. Otherwise two, so each can grow by itself. [[k-pods]]" },
    { q: "If Docker already runs containers, why Kubernetes?", a: "Docker runs containers on one machine. Kubernetes runs them on many and keeps them the way you described: it restarts or replaces what fails, spreads the load behind one name, rolls a new version out and back, and adds copies when you scale. For one small app on one server, Compose may be enough. [[k-over]]" },
    { q: "Name the parts of a cluster and what each one does.", a: "The API server is the front door, and every tool and every part talks to it. etcd stores the whole state of the cluster. The scheduler picks a node for each new Pod. The controller manager runs the loops that make the real state match what you asked for. On each node, the kubelet starts containers through the container runtime, and kube-proxy sets up the Service addresses. [[k-comp]]" },
    { q: "The control plane goes down. What happens to the apps?", a: "The Pods that already run keep running. But nothing can change: no new Pods are scheduled, and a rollout or a scale-up waits. If etcd has lost most of its members for good, Kubernetes treats the cluster as failed, and you restore etcd from a snapshot with the API servers stopped. That's why etcd runs with an odd number of members, five being the advice for production, and why you back it up. [[k-etcd]]" },
    { q: "When do you use a Deployment, a StatefulSet, a DaemonSet or a Job?", a: "A Deployment for copies that are all the same and keep nothing, such as a web API. A StatefulSet when each Pod needs its own identity: a fixed name such as `db-0`, its own volume from `volumeClaimTemplates`, and a start in order. It needs a headless Service, which gives each Pod its own DNS name. A DaemonSet for one Pod on every node, such as a log collector. A Job for work that ends, and a CronJob starts one on a schedule. [[k-sts k-workloads k-job]]" }
  ], [
    "**etcd** holds everything the cluster knows. If you run the cluster yourself, back it up. [[k-arch]]",
    "**A Job** tries again up to 6 times by default. `backoffLimit` changes that. [[k-job]]",
    "**A dead node and a StatefulSet.** Its Pod stays `Terminating` and isn't replaced until the node comes back, or somebody removes the node, marks it as out of service, or force-deletes the Pod. [[k-nodeshut k-forcedel]]"
  ]);
  add('rollout', [
    { q: "What starts a rollout?", a: "Only a change in the Pod template, such as the image or a variable. Changing the number of copies doesn't. [[k-deploy]]" },
    { q: "How do you know that a canary is bad, and who decides?", a: "I compare it with the old version during the same minutes, on numbers such as the 5xx rate and the p99 response time. We write the limits down before we start. Alarms on them stop the release or roll it back, not a person who looks at graphs. [[w-canary]]" },
    { q: "A rollout hangs, and a colleague wants to delete the old Pods. What do you say?", a: "No. The old Pods are the only ones that serve users. The rollout waits for the new Pod to become ready, so look at why it isn't, in its events and its log. [[k-deploy]]" }
  ], [
    "**The rounding.** `maxUnavailable` rounds down and `maxSurge` rounds up, both from 25%. With 10 copies, at least 8 stay and at most 13 run. Pods that are still shutting down come on top. [[k-deploy]]",
    "**Shutdown.** Kubernetes sends SIGTERM and takes the Pod out of the Service at the same time. After 30 seconds, by default, it kills the container. [[k-term]]",
    "**History.** The last 10 versions are kept by default, and those are the ones you can go back to. [[k-deploy]]"
  ]);
  add('svc', [
    { q: "ClusterIP, NodePort or LoadBalancer?", a: "Inside the cluster only, a port on every node, or a cloud load balancer in front. [[k-svc]]" },
    { q: "A NetworkPolicy exists but changes nothing. Why?", a: "The cluster's network plug-in has to support it. Without that, the rule has no effect. [[k-netpol]]" },
    { q: "What are ExternalName and headless Services for?", a: "ExternalName gives a name inside the cluster to a name outside it: DNS answers with a CNAME, and nothing is proxied. A headless Service (`clusterIP: None`) has no cluster IP and kube-proxy leaves it alone, so DNS returns the Pods' own addresses. A StatefulSet uses that to give each Pod its own name. [[k-svc k-dns]]" },
    { q: "How does traffic to a cluster IP reach a Pod?", a: "The cluster IP isn't on any machine. kube-proxy on each node watches Services and EndpointSlices, and writes rules, with iptables by default, that send traffic for that IP and port to one of the Pods behind it, picked at random. If the EndpointSlice is empty, there's nowhere to send it. A NodePort adds the same port on every node in front, and a LoadBalancer adds a cloud load balancer in front of the NodePort. [[k-vip k-svc]]" },
    { q: "How does a Service name turn into an address?", a: "Each Service gets `NAME.NAMESPACE.svc.cluster.local`, where cluster.local is the usual cluster domain, and CoreDNS answers with the cluster IP. The short name works from the same namespace, because the Pod's resolv.conf has search domains. When names fail, I run nslookup from a test Pod, then check the CoreDNS Pods in kube-system, their logs, and the kube-dns Service's endpoints. [[k-dns k-dnsdebug]]" },
    { q: "What does Ingress add on top of a Service?", a: "One entry point for HTTP and HTTPS that sends each request to a Service by host name and path, and can end TLS there. It needs an Ingress controller running in the cluster. The newer Gateway API does the same job, and as of December 2026 the Kubernetes project recommends it instead. The Ingress NGINX controller was retired in March 2026 and gets no more fixes, so ask which controller a cluster runs. [[k-ing k-gw k-ingretire]]" },
    { q: "The Service works inside the cluster, but users outside cannot open the app. Where next?", a: "In front of the Service: the load balancer, the Ingress controller and the Ingress rules. An Ingress alone does nothing, so I check first that a controller runs. Then `kubectl describe ingress orders` shows the rules, the Services behind them and the events: do the host name and the path match? On EKS I also look at the target group of the load balancer and at the security groups. [[aws-aws-load-balancer-controller x6-eksalb]]" },
    { q: "How do you test the Service from inside the cluster?", a: "Start a short-lived pod with a shell, for example busybox. From there, `nslookup orders` tests the name. If it fails, try `orders.shop`, with the namespace. Then call the Service on its port, for example with `wget`. That tells you whether the fault is inside the cluster or in front of it. [[k-dbgsvc k-dns]]" },
    { q: "You add a network policy, and now other callers time out. Why?", a: "Once a policy for incoming traffic selects a pod, only the connections that some policy allows can reach it, and everything else is dropped. So the first policy turns \"all allowed\" into \"only these\". [[k-netpol]]" }
  ], [
    "**`ndots:5`.** A name with fewer than five dots is first tried with the cluster's own endings. So `api.example.com` causes some failed lookups before the real one. [[k-dns]]",
    "**A headless Service** (`clusterIP: None`) gives you the Pods' own addresses. StatefulSets use it to give each Pod a fixed name. [[k-svc k-sts]]",
    "**Two commands, two lists.** `kubectl describe svc` shows only ready Pods. `kubectl get endpointslices` shows all matching Pods, ready or not. [[k-src-desc k-src-print]]",
    "**In EKS**, you install a program called the AWS Load Balancer Controller. For an Ingress it creates an Application Load Balancer, and this load balancer carries out the rules itself. With the target type `ip` it sends straight to the pods. With `instance`, the default, it sends to a `NodePort` of the Service. For a Service of the type `LoadBalancer`, the controller creates a Network Load Balancer. [[x6-eksalb aws-aws-load-balancer-controller]]",
    "Without the controller, such a Service gets an old Classic Load Balancer by default, and an Ingress gets nothing. With EKS Auto Mode, AWS does this part for you. [[aws-aws-load-balancer-controller x6-eksalb]]",
    "A NodePort is normally between 30000 and 32767. On EKS, network policies work only after you switch them on. [[k-netpol aws-cni-network-policy]]",
    "**How the call fails is a hint.** A name that isn't found is DNS. Refused means that something answered and said no, so look at the port. No answer at all points to a network rule, or to a Pod that never replies. [[k-dbgsvc]]"
  ]);
  add('config', [
    { q: "How do you keep secrets out of Git?", a: "The value lives in a vault, and Git holds only a reference to it. [[k-secgood]]" },
    { q: "Someone committed a Secret file. What's first?", a: "Replace the password. Old copies of the repository still have it, whatever we delete now. [[g-remove k-secret]]" },
    { q: "How does a Pod log in to Vault?", a: "With its service account token. The Pod sends the token and a role name to Vault, Vault asks the Kubernetes TokenReview API whether the token is valid, and the role, tied to that service account and namespace, decides which policies apply. Vault answers with its own short-lived token. So no Vault password is stored in the Pod. [[vault-k8s]]" }
  ], [
    "One ConfigMap or Secret holds up to 1 MiB. [[k-cm k-secret]]",
    "A mounted file updates within about a minute, plus a delay for the cache. [[k-cm k-kubelet]]",
    "`immutable: true` stops changes made by mistake. To change it, you make a new one. [[k-cm]]"
  ]);
  add('probes', [
    { q: "The app calls an outside AI model. What goes in liveness?", a: "Only a check that the app itself answers. If the provider is down, a restart doesn't help. [[k-probes]]" },
    { q: "How do you choose the startup numbers?", a: "Take the slowest normal start and add some room. 30 tries, 10 seconds apart, give it 5 minutes. [[k-probes]]" }
  ], [
    "An HTTP probe passes on any status from 200 to 399. It follows a redirect on the same host, so a login page that answers 200 counts as healthy. [[k-probes]]",
    "The check runs from the node itself. A pass says nothing about the Service or the DNS in front of the Pod. [[k-probes]]",
    "A probe that runs a command starts a new process each time. With many Pods on a node, that adds up. [[k-probes]]"
  ]);
  add('res', [
    { q: "Where does `kubectl top` get its numbers?", a: "From metrics-server. The autoscaler needs it too. [[k-metrics]]" },
    { q: "One team's Pods push out everybody else.", a: "A quota for each namespace, and default values for containers that set nothing. [[k-quota k-limitrange]]" }
  ], [
    "**When a node runs low,** Pods that use more than they asked for go first, then those with a lower priority. [[k-evict]]",
    "**Three classes.** Guaranteed: requests equal limits for CPU and memory, in every container or once for the whole Pod. BestEffort: nothing is set. Burstable: the rest. [[k-qos]]",
    "**To see the slowing down,** compare `container_cpu_cfs_throttled_periods_total` with `container_cpu_cfs_periods_total`. [[cadvisor]]"
  ]);
  add('pull', [
    { q: "How does a Pod get the login for a private registry?", a: "From a Secret made with `kubectl create secret docker-registry`, named under `imagePullSecrets` in the Pod. The Secret has to be in the Pod's own namespace, so you make it once per namespace. To save repeating it, put `imagePullSecrets` on the service account, and every Pod that uses that account gets it. On EKS with ECR, the node's IAM role usually does the pulling instead. [[k-images a-ecrpull]]" },
    { q: "Which pull policy would you use?", a: "When you don't set one, Kubernetes picks `Always` for `:latest` or no tag, and `IfNotPresent` for any other tag or a digest. `IfNotPresent` pulls only if the node doesn't have the image. `Always` makes the runtime ask the registry for the tag's digest at every start, but it downloads only the layers the node lacks. `Never` uses only what's on the node. With a tag that's never reused, `IfNotPresent` is safe and spares the registry. [[k-images]]" },
    { q: "Many new nodes start at once and hit the registry's limit.", a: "Each node pulls on its own, so a big scale-up multiplies the pulls. Log in for the pulls, because Docker Hub allows more with an account, or keep the images in your own registry. A smaller image also pulls faster on every new node. [[d-hub k-images]]" }
  ], [
    "With `:latest` or no tag, Kubernetes asks the registry at every start. With any other tag, it uses the copy that's on the node. Since version 1.35, for a private image, the node also checks that this Pod's own login has pulled that image before. If the Pod brings a login the node hasn't used for it, such as a new pull secret, the node asks the registry again. So a bad login can fail even when the image is already on the node. [[k-images]]",
    "Once you've fixed the cause, delete the Pod if you don't want to wait for the next try. [[k-images]]"
  ]);
  add('crash', [
    { q: "The image has no shell. How do you look inside?", a: "`kubectl debug -it POD --image=busybox:1.28 --target=CONTAINER` puts a helper container next to it. [[k-dbgrun]]" },
    { q: "It says `Init:CrashLoopBackOff`.", a: "A container that has to finish before the app starts is failing. `kubectl logs POD -c NAME` shows why. [[k-dbginit]]" },
    { q: "`kubectl logs --previous` is empty too. Now what?", a: "Then the app died before it wrote anything, or it logs somewhere else. I read Last State in `kubectl describe pod`, with the exit code and the reason, and the events under it. Then the termination message, which Kubernetes reads from `/dev/termination-log`. If that's empty too, I make a copy of the Pod with a shell in place of the app, `kubectl debug POD -it --copy-to=POD-debug --container=APP -- sh`, and run the start command by hand. [[k-termmsg k-dbgrun]]" },
    { q: "The events say the liveness probe failed, but the app's log looks fine.", a: "Then the kubelet may be restarting a healthy app. A probe waits 1 second by default before it counts as failed, so an app that answers slowly under load, or starts slowly, gets killed again and again. I'd compare the probe's numbers with how long the app really needs, raise `timeoutSeconds`, add a startup probe for a slow start, and keep the liveness check to the process itself, not to the database behind it. [[k-cfgprobe k-probes]]" },
    { q: "The exit code is 137, but the reason isn't OOMKilled.", a: "137 is 128 plus 9, so the process got SIGKILL from somewhere else. Often it's the kubelet: after a failed liveness probe it sends SIGTERM, waits the grace period, then kills. It can also be a node shutting down, or a person. The events say which. [[k-life bash-exit]]" }
  ], [
    "The waiting time starts small again once the container has run for 10 minutes without a problem. [[k-life]]",
    "Exit 139 is 128 + 11. The program touched memory that isn't its own (a segmentation fault). [[bash-exit]]",
    "**The termination message.** With `terminationMessagePolicy: FallbackToLogsOnError`, Kubernetes uses the last lines of the log when `/dev/termination-log` is empty and the container failed. [[k-termmsg]]"
  ]);
  add('oomk', [
    { q: "How do you tell a kill at the limit from a node that ran out of memory?", a: "A kill at the limit shows on the container: Last State Terminated, Reason OOMKilled, exit code 137, and the Pod stays where it is and restarts. When the whole node runs low, the kubelet evicts Pods instead. They show `Evicted` with a message that names the resource, and their replacements go to other nodes. [[k-mem k-evict]]" },
    { q: "Should every container have a memory limit?", a: "In most teams, yes. CPU over its limit is only slowed down, but memory has no such brake, so one container without a limit can take the node's memory from the others. Set the request near normal use, and the limit with room above the peak. With requests equal to limits for both CPU and memory in every container, the Pod is in the Guaranteed class. [[k-res k-qos]]" },
    { q: "Memory climbs slowly for days. How do you show that it's a leak?", a: "Put the container's memory next to its restarts over a week. A saw tooth that drops only at restarts, whatever the traffic, points to a leak. Then I'd repeat it in a test with the same traffic and compare memory snapshots taken some time apart, to see which objects keep growing." }
  ], [
    "On current clusters (cgroup v2), all processes in the container are killed together. [[k-kubelet k-cgroups]]",
    "The kernel acts when memory gets tight, so a container can be over its limit for a moment before it's killed. [[k-res]]"
  ]);
  add('ingress', null, [
    "**What the Gateway API changes.** It has separate objects for the people who run the entry point and for the teams who add routes. The Ingress API is frozen but not removed. [[k-gw k-ing]]",
    "**Is Ingress NGINX still running?** `kubectl get pods --all-namespaces --selector app.kubernetes.io/name=ingress-nginx` finds it. It keeps working, but it gets no fixes after March 2026. [[k-ingretire]]",
    "**On AKS,** Microsoft's managed NGINX in the application routing add-on got only critical security patches, and only through November 2026. Microsoft points to the Gateway API, the Istio add-on, or Application Gateway for Containers. [[az-nginx]]"
  ]);
  add('scale', [
    { q: "The cloud bill for the cluster doubled. Where do you look?", a: "At what we reserve, before what we use. Nodes are bought for requests, so a request that's three times too high costs three nodes even when they sit idle. I'd compare requests with real use, and let the vertical autoscaler recommend numbers in its Off mode, where it changes nothing. Then I'd look for test clusters that run all night, and for the node autoscaler's lower limit. [[k-res k-vpa]]" },
    { q: "The HPA wants more Pods, but they stay Pending. Who adds nodes?", a: "A node autoscaler, such as Cluster Autoscaler or Karpenter. It adds nodes when Pods can't be scheduled, and it removes nodes that are underused. It decides by the Pods' requests, not by what they really use, so Pods without requests mislead it. The HPA and the node autoscaler work as a pair. [[k-nodeauto]]" },
    { q: "Why doesn't Cluster Autoscaler remove a node that looks empty?", a: "By default it looks at a node when the requests on it are below 50% of what it can hold, and removes it after 10 minutes of not being needed, but only if its Pods can move. A strict PodDisruptionBudget blocks it, and so do a Pod with no controller behind it, a Pod with local storage, or the annotation `cluster-autoscaler.kubernetes.io/safe-to-evict: \"false\"`. [[ca-faq]]" },
    { q: "Why do new Pods take so long to start at the peak?", a: "Add up the steps. The HPA notices only after the metric has risen, a new node may have to be created first, the image has to be pulled onto that node, and the app has to start and pass its readiness probe before it gets traffic. Each step has a fix: scale on an earlier signal, keep a little room free, make the image smaller, and make the start faster. [[k-hpa k-nodeauto k-images k-probes]]" }
  ]);
  add('drain', [
    { q: "How often does a cluster need an upgrade?", a: "At least once a year. A minor version gets patches for about a year, then two more months of only critical fixes, and a new one comes out about every four months. 1.38 came out on December 16, 2026, and is the newest as of December 2026. [[k-releases k-patchrel k-v138 az-aksver]]" },
    { q: "Can you go from 1.35 straight to 1.37?", a: "Not for the control plane. You go one minor version at a time, the control plane first and then the nodes. A kubelet may be up to three minor versions older than the API server, never newer. [[k-kubeadmup k-version a-eksupdate]]" }
  ], [
    "**EKS** can roll a control plane back to the previous minor version within 7 days. Plan as if you can't, and test on another cluster first. [[a-eksupdate]]",
    "**AKS** supports three minor versions at a time and about 12 months for each. From June 1, 2027 (planned as of December 2026), it upgrades a cluster by itself once it has stayed on an unsupported version past a 60-day grace period. That upgrade doesn't follow your maintenance window and can override a disruption budget. [[az-aksver]]"
  ]);

  // ---------------------------------------------------------------- Helm and pipelines
  add('helm', [
    { q: "How do you review what an upgrade will change?", a: "I compare `helm template` for the new version with `helm get manifest` for the running one. [[h-tmpl h-getman]]" },
    { q: "An upgrade failed. What state is it in?", a: "Without the rollback flag, some parts are new, some are old, and the release says `failed`. With it, Helm goes back. [[h-up h-status]]" },
    { q: "Terraform or Helm?", a: "Both, for different layers. Terraform makes the cloud parts, such as the network, the cluster and the database, and keeps state about them. Helm packages what runs inside the cluster, and keeps a history of each release so you can roll one back. Many teams build the cluster with Terraform and deploy the apps with Helm or a GitOps tool. [[t-purpose h-using]]" }
  ], [
    "Every revision is stored as a Secret in the release's namespace. [[h-adv]]",
    "Helm 3 gets security fixes only until February 10, 2027 (as of December 2026; the date has moved once already), so ask which version a team uses. [[h-eol]]",
    "`helm get values NAME --all` shows the values that a release really uses. And `helm rollback` brings an earlier revision back under a new number. [[h-getval h-rb]]"
  ]);
  add('pipe', [
    { q: "Roll back or fix forward?", a: "Roll back first, if the old version works with today's data. Fix forward when going back would do more harm, for example after a database change that can't be undone." },
    { q: "Which numbers show that delivery works well?", a: "The five DORA numbers: how often you deploy, how long a change takes, how often it fails, how fast you recover, and how much rework there is. [[dora]]" },
    { q: "What does continuous testing mean?", a: "Tests of every kind run all through delivery, not in one phase at the end. DORA's advice: the developers mainly own the tests, the fast ones give an answer in under ten minutes, they run in the pipeline on every change, and flaky tests aren't tolerated, because people stop trusting a red build. [[dora-test]]" },
    { q: "Fifty services need the same pipeline. How do you manage it over time?", a: "One shared definition in its own repository, which each service calls: a reusable workflow in GitHub Actions (`on: workflow_call`), a template in Azure Pipelines, a shared library in Jenkins. Each service pins the version it uses, by commit or tag, so a change to the shared part rolls out on purpose and can be taken back. GitHub calls a commit SHA the safest choice. [[g-reuse az-tmpl j-shared]]" },
    { q: "What's your branching strategy?", a: "Short branches that go into main at least once a day. DORA calls it trunk-based development, and advises three or fewer active branches. Small merges are easy, and main stays close to what we release. Work that isn't finished can go in behind a feature flag. [[ff-fowler]] The other way is a branch for each feature that lives for days or weeks. Its merge is bigger, needs more tests, and often brings bugs. [[dora-trunk]]" }
  ], [
    "A step fails when its command returns something other than 0. Everything else, such as red text in the log, doesn't count. [[g-syntax j-sh]]",
    "Move an image between stages by its digest, or by a tag that's never used twice. [[d-best]]"
  ]);
  add('cisecret', [
    { q: "How do you change a password with no downtime?", a: "Two valid ones for a while. Add the new one, switch, check that nobody uses the old one, remove it. AWS Secrets Manager can do this on a schedule, with two database users that take turns. Its simpler way changes one password, and then some calls can fail for a moment. [[sm-rotate sm-strat]]" },
    { q: "A pull request from a fork fails because a token is empty.", a: "That's on purpose, because anyone can open a fork. Run its tests without secrets, and the rest after a review. [[g-usesecrets g-secure]]" },
    { q: "How do you keep a CI/CD pipeline safe?", a: "Four habits cover most of it. No stored cloud keys, because with OIDC each run gets access that runs out by itself. The run's own token gets read access to the code, and one more right only for the job that needs it. Every action from outside is fixed to a full commit hash, or to a lockfile, because a tag can be moved. And a stranger's code never runs next to our secrets. If a key ever gets into a commit, I replace it first and clean up the history afterwards. [[g-oidc g-secure]]" }
  ], [
    "For repositories created, renamed or transferred after July 15, 2026, the token's subject has numbers in it: `repo:my-org@123456/my-repo@456789:ref:refs/heads/main`. An old trust policy doesn't match. [[g-oidc]]",
    "An environment's secret wins over the repository's, and that one wins over the organization's. [[g-secrets]]",
    "On the Free, Pro and Team plans, required reviewers work only in public repositories. [[g-env]]"
  ]);
  add('jenkins', [
    { q: "Failed or unstable?", a: "Failed: a step returned an error. Unstable: the build ran to the end, but something marked it down, usually a test report. [[j-file j-syntax]]" }
  ], [
    "Groovy code runs on the controller. Only steps such as `sh` run on the agent, so don't read a large file with Groovy. [[j-best]]",
    "**On AWS,** the CodeBuild plugin for Jenkins sends the build jobs to CodeBuild instead of to Jenkins agents.",
    "**A build waits in the queue.** Point at it, and Jenkins shows the reason: the agent is offline, or every agent it can use is busy."
  ]);

  // ---------------------------------------------------------------- infrastructure as code
  add('state', [
    { q: "Why not keep the state in Git?", a: "There's no lock, old copies are everywhere, and passwords end up in the history. [[t-state t-sens]]" },
    { q: "Are workspaces enough to separate test from production?", a: "Not if they need different access rights, because all workspaces share one place. [[t-ws t-cliws]]" },
    { q: "Someone deleted the state file.", a: "Nobody runs apply. Bring back the last version from the bucket, and check it with a plan. [[t-s3 t-recover]]" },
    { q: "How would you lay out Terraform for a large system in several Regions?", a: "Modules for the parts that repeat, each with main.tf, variables.tf and outputs.tf and a README, under a modules folder. Separate state for parts that change at different speeds or belong to different teams, such as the network, the data stores and each app, so a plan stays small and one mistake can't reach everything. For a second Region, a second provider block with an alias, such as `aws.west`, passed to the module through `providers`. [[t-modstruct t-wsbest t-provider]]" }
  ], [
    "If the state can't be saved at the end, Terraform writes `errored.tfstate` next to your code. Fix the access and push it. A pipeline that throws its folder away loses it. [[t-src-apply]]",
    "`.terraform.lock.hcl` is another kind of lock. It records the versions of the providers, and it does belong in Git. [[t-lockfile]]",
    "Ephemeral values and write-only arguments never reach the state. [[t-ephemeral t-sens]]",
    "**The state also records which thing depends on which.** Terraform needs that to destroy things in the right order when their code is already gone. [[t-purpose]]"
  ]);
  add('apply', [
    { q: "How do you protect the production database from a bad plan?", a: "`prevent_destroy`, deletion protection in the cloud, and a person who reads every plan with a destroy in it. [[t-life]]" },
    { q: "Who should run apply?", a: "The pipeline, from the main branch, after a review, with short-lived access and one run at a time. [[t-auto g-oidc]]" },
    { q: "A database is marked tainted, but it finished creating after Terraform stopped waiting. What does that mean, and what do you do?", a: "Tainted means that Terraform thinks the thing is damaged, and the next apply destroys it and makes it again. Check that the database is healthy. Then `terraform untaint ADDRESS` removes the mark. It changes only the state, nothing in the cloud. To ask for a replacement yourself, use `-replace=ADDRESS`, which took the place of the command `terraform taint`. [[t-taint]]" },
    { q: "Write five servers, each with its own name and size.", a: "A map and `for_each`: `for_each = { web = \"t3.small\", api = \"t3.medium\" }` with three more entries, then `instance_type = each.value` and a Name tag from `each.key`. Each server gets an address by its key, such as `aws_instance.app[\"web\"]`, so taking one out of the map removes only that one. With `count`, the addresses are numbers, so they depend on the position in a list. [[t-foreach t-count]]" },
    { q: "What does `terraform apply` do, step by step?", a: "It locks the state, so that no other run can write it. It plans: it reads the real values of what is in the state, compares them with the code, and lists what it will create, change, replace or destroy. It asks for approval, unless you give it a saved plan or `-auto-approve`. It works through the dependencies, so a resource that needs another one waits for it. Then it writes what it did into the state and unlocks it. [[t-apply t-plan t-lock]]" },
    { q: "In which order do you recover?", a: "Read the first error, not the last line, and fix its cause: a permission, a quota, a name that is taken. If the lock is stuck, make sure that no job or colleague is still running Terraform, then `terraform force-unlock LOCK_ID`. Run a plan. Import what exists but isn't in the state. If somebody changed things by hand, `terraform plan -refresh-only` shows it. Apply, and plan once more: \"No changes\" means that the real world matches the code. [[t-force t-import t-plan]]" },
    { q: "Why does Terraform not just roll back?", a: "It can't know the right earlier state of every object, and some steps can't be undone, such as a deleted database. To go back, revert the code, and run plan and apply again, so that the change back is reviewed too." }
  ], [
    "Terraform works on 10 things at a time by default, so several of them can be half done when it fails. `-parallelism=N` changes the number. [[t-apply]]",
    "A provider can give up waiting after the thing was made. Then it's in the state, marked as tainted. Look at it before you apply again. [[t-src-taint t-taint]]",
    "`create_before_destroy` makes the new one first. That works only if both can exist at the same time, so check the names. [[t-life]]",
    "`-target` is for emergencies. It skips the rest, and other differences pile up unseen. `-refresh=false` skips reading the real objects, so the plan can be wrong. [[t-plan]]",
    "**The failed resource is in one of three states.** It was never made, and the next plan makes it. It was made and is marked tainted, because a script on the new server failed or a database took too long. Or it was made and isn't in the state, because Terraform died before it wrote it down. [[t-src-taint t-taint]]",
    "**Made, but not in the state.** If the name must be unique, such as a bucket, the next apply fails with `already exists`. If not, such as a server, you get a second one, and the first one runs on with nobody tracking it. Find it and import it. Don't delete it. [[t-import]]"
  ]);
  add('cfn', [
    { q: "Where's the reason for a rollback?", a: "In the stack's events. The newest one is at the top, and older updates are in the same list. So I go down to the start of the last update and take its first FAILED line. Everything after it only shows the way back. [[a-status2 a-trouble]]" },
    { q: "Can CloudFormation keep the finished part?", a: "Yes, you can choose to keep what was created successfully. It isn't available for updates that replace something. [[a-fail]]" }
  ], [
    "`DeletionPolicy: Snapshot` takes a snapshot and then deletes the database. To keep the database itself, use `Retain`. [[a-del]]",
    "**A database that has to be replaced.** CloudFormation makes the new one first and deletes the old one only after the update has worked. Terraform destroys the old one first, unless you tell it not to. [[a-status2 a-rdsdb t-life]]",
    "**Express mode** calls a resource done as soon as the call that creates or changes it succeeds, so a stack can say complete while a server is still starting. It also turns rollback off unless you turn it back on. AWS says to use it while you develop, and the default mode for production. [[a-express]]"
  ]);

  // ---------------------------------------------------------------- monitoring and incidents
  add('mlt', [
    { q: "How can a monitoring system tell a missing metric from a late one?", a: "Late means the number comes, but after the check has run. Missing means it doesn't come at all, because the agent, the network or the app is down. In Prometheus, a series that a scrape stops returning is marked stale, and a query looks back at most 5 minutes by default. In Datadog, an evaluation delay makes a monitor wait for late data, and the no-data setting decides what a missing series means. [[p-basics dd-mon]]" },
    { q: "How do you write a first query in PromQL?", a: "A counter only goes up, so I look at its rate: `rate(http_requests_total[5m])` gives the requests per second over the last five minutes, one line for each series. Then I add up what belongs together: `sum by (status) (rate(http_requests_total[5m]))`. The rate comes first and the sum after it. `rate` notices when a counter starts at zero again after a restart, and a sum would hide that. [[p-func]]" },
    { q: "What does Grafana do, and how do you build a dashboard?", a: "Grafana draws the numbers that another tool has, such as Prometheus, and it can send alerts. I add Prometheus as a data source, add a visualization, write the query, choose the kind of graph and save. The first row shows what users feel: requests, errors and response times. Each graph has to answer a question, or it goes. [[p-grafana gr-first]]" }
  ], [
    "`rate` is the one for alerts. `irate` looks only at the last two points, so it's for graphs of fast changes. [[p-func]]",
    "Prometheus fetches the numbers from your app over HTTP. It isn't meant for exact counts, such as billing. [[p-over]]",
    "**Late or missing, in Datadog.** Cloud metrics often arrive minutes late, and 15 minutes is the advised evaluation delay for some of them. For a missing series, a monitor can show No Data, with or without a notification, count it as zero, keep the last known status, or show OK. [[dd-mon]]"
  ]);
  add('slo', [
    { q: "What's the difference between an SLI, an SLO and an SLA, and what's an error budget?", a: "An SLI is a measured number, such as the share of checkout requests that succeed in time. An SLO is the target for it over a time window. An SLA is a contract with a customer: ask what happens if you miss it, and if there's a price to pay, such as money back, it's an SLA. The error budget is what the target allows to fail, so 0.1% for 99.9%. [[s-slo w-slo s-risk]]" },
    { q: "Product wants to release, but the budget is gone.", a: "I show the number and the rule we agreed on. Urgent fixes go out, and new features wait. If they want an exception, somebody with that right decides it openly. [[w-budget]]" },
    { q: "How would you actually put that SLO in place?", a: "Start with one service and a few SLIs, measured where it costs the least work, such as the load balancer's numbers. Calculate the last four weeks, and set a starting target a little below that. Get product, the developers and the people on call to agree, also on what happens when the budget is gone. Then publish it, add a dashboard and burn-rate alerts, and compare it with outages and support tickets after a month. [[w-slo]]" },
    { q: "The service was down for 20 minutes this month, and the target is 99.9%. What do you tell the team?", a: "Nearly half of the budget is gone: 20 of 43 minutes. One more outage like this still fits, so it's a good time for small releases and for fixing the cause." }
  ], [
    "99.99% leaves about 13 minutes in three months. So the person on call has to react within minutes, and the way back has to be quick. 99.999% leaves about 80 seconds, and at that point the system may have to repair itself. [[s-oncall w-oncall]]",
    "**Where to measure.** The load balancer's numbers are often already there, and they're closer to the user than the app's own logs. [[w-slo]]"
  ]);
  add('alert', [
    { q: "When is an alert on a cause right?", a: "When it will hurt users soon and a person can still prevent it. A disk that will be full in four hours is a good one." },
    { q: "Tell me how alerts go wrong, and how you fix them.", a: "It rings forever, because it compares a counter with a number: use the rate. It never rings, because the app is gone and sends nothing: add an alert for missing data and a check from outside. It rings for the wrong thing, such as CPU during a backup: alert on what users feel. An average hides the slow requests: use a percentile. It gives no help: say what users notice, and link to the first three steps. [[p-types cw-missing p-hist p-alerting]]" }
  ], [
    "**A good start for 99.9% over 30 days:** wake somebody at burn rate 14.4 over 1 hour (2% of the budget) or 6 over 6 hours (5%). Open a ticket at 1 over 3 days (10%). [[w-alert]]",
    "**Add a short window,** such as 5 minutes next to the 1 hour. Then the alert stops soon after the errors stop. [[w-alert]]",
    "**Work out the burn rate.** Divide the errors that you have by the errors that you allow. With 0.5% errors and a target of 99.9% that is 5, so a budget for 30 days is gone in 6."
  ]);

  // ---------------------------------------------------------------- follow-ups added from the question bank map (2026-12-23)
  add('signals', [
    { q: "How would you monitor a Kubernetes cluster?", a: "Two kinds of numbers. Use: metrics-server reads CPU and memory per Pod and node from each kubelet, and `kubectl top` and the HPA use it. State: kube-state-metrics reads the API server and turns objects into metrics, such as Pods that aren't ready, restarts, and Deployments short of replicas. On top of both, the four signals for each service, and alerts on what users feel. [[k-resmon ksm]]" },
    { q: "A site goes down often. CPU, disk and I/O look fine. What else do you collect?", a: "The four signals for each service, especially latency at the 99th percentile and the error rate, not averages. Then what the service waits on: the database, other services, queues, connection pools. Saturation can sit in a place the host graphs don't show, such as a full pool of connections. Traces of slow requests show where the time went, and the logs around each outage show what happened first. [[s-mon o-traces]]" }
  ]);
  add('rbac', [
    { q: "How do people log in to a cluster with the company's single sign-on?", a: "Kubernetes has no user accounts of its own. With OIDC, the API server trusts tokens from an identity provider: you give it the issuer URL, the client ID, and which claims hold the user name and the groups. kubectl sends the ID token, and the API server checks its signature itself, without calling the provider. Then RBAC decides what that user and those groups may do. A token can't be revoked, so keep it short-lived. [[k-authn k-rbac]]" },
    { q: "Several teams share one cluster. How do you keep them apart?", a: "A namespace for each team or app, with RBAC so each team changes only its own. A ResourceQuota per namespace, so one team can't use up the cluster, which needs requests and limits on the Pods. NetworkPolicies, starting from deny all plus DNS. Taints and tolerations if a team needs its own nodes. For strict separation, a cluster per tenant, which costs more to run. [[k-tenancy k-quota k-netpol]]" },
    { q: "What's an operator, and how is it different from a controller?", a: "A controller is a loop that watches objects and changes the cluster until it matches them, such as the one that keeps a Deployment's copies running. An operator is a controller for a custom resource of your own, such as a database. You write what you want, and it does the steps a person would: create it, back it up, upgrade it. [[k-operator]]" }
  ]);
  add('gitops', [
    { q: "You run twenty clusters. Do you write twenty Argo CD Applications by hand?", a: "No. An ApplicationSet makes them from one template. A generator gives the list: a fixed list, every cluster Argo CD knows, or the folders and files in a Git repository. A new cluster then gets its apps without new files. [[argo-appset]]" },
    { q: "During an incident somebody fixed the cluster by hand. What does Argo CD do?", a: "It shows the app as out of sync with Git. If self-heal is on, it puts the cluster back to what Git says, so the hand fix is undone. So in an incident, make the fix in Git, or turn self-heal off on purpose and write that down. [[argo-self]]" }
  ]);
  add('git', [
    { q: "How do you delete a branch, here and on the server?", a: "`git branch -d NAME` deletes it locally. It refuses if commits are missing in its upstream branch, or, without an upstream, in the branch you are on. `-D` deletes it anyway. That doesn't touch the server: `git push origin --delete NAME` removes it there. [[git-branch git-push]]" },
    { q: "What's the difference between revert and reset?", a: "Revert adds a commit that does the opposite. Reset moves your branch back, as if the commit never happened. Use revert for work that others have, and reset for your own. [[git-revert git-reset]]" },
    { q: "You don't know which commit broke it. How do you find it?", a: "`git bisect` checks the middle of the list, then the middle of the bad half, so 1,000 commits take about ten tests. [[git-bisect]]" },
    { q: "When do you merge directly, and when do you ask for a review?", a: "On a shared project I always open a pull request, because main is what gets deployed, and a second person finds what I can't see. I merge directly only in a repository of my own. In an emergency I roll back first, and the fix still gets one quick review. A protected main branch makes this a rule: it blocks direct pushes and asks for a review and green checks. [[g-protect]]" }
  ]);
  add('ansible', [
    { q: "What goes in an inventory?", a: "The list of machines, in groups such as `[web]` and `[db]`, written in INI or YAML. Every host is also in the group `all`. Variables for a group or a host go in the folders `group_vars/` and `host_vars/`. [[an-inv]]" },
    { q: "Restart a service on fifty servers right now, without a playbook.", a: "An ad hoc command: `ansible web -m ansible.builtin.service -a \"name=httpd state=restarted\" --become`. It runs one module on every host in the group. For a real change I'd still write a playbook, so the next person can read it and run it again. [[an-adhoc]]" },
    { q: "What's a role?", a: "A fixed folder layout that packs the tasks, handlers, templates, files and variables for one job, such as nginx, so many playbooks can use it. Values in `defaults/` are meant to be overridden. Values in `vars/` are hard to override. [[an-roles]]" },
    { q: "The same variable is set in three places. Which one wins?", a: "Ansible has a fixed order of 22 levels. Extra vars on the command line, `-e`, always win, and role defaults lose to everything else. When a value surprises me, I look for a place higher in that order that sets it. [[an-vars]]" },
    { q: "When does a handler run?", a: "Only when a task that notifies it reports a change, and then once, after all the tasks of the play, however many tasks notified it. `meta: flush_handlers` runs the waiting handlers earlier. [[an-hand]]" }
  ]);
  add('azure', [
    { q: "System-assigned or user-assigned managed identity?", a: "A system-assigned identity belongs to one resource and is deleted with it. A user-assigned one is a resource of its own, so several resources can share it, and it outlives them. Either way the code gets a token without a stored secret. [[az-mi]]" },
    { q: "Design Azure Pipelines for an app made of many microservices.", a: "One pipeline per service, each with a path trigger, so a change under that service's folder runs only its pipeline. The shared steps live in templates in their own repository, referenced as `template: build.yml@templates` with the ref pinned. An extends template can make every pipeline use the approved steps, and environments with approvals guard production. [[az-trigger az-tmpl az-pipe]]" }
  ]);

  // ---------------------------------------------------------------- follow-ups for the other More important topics (2026-12-23)
  add('dfail', [
    { q: "`COPY` says not found, but the file is right there.", a: "Then it isn't in the build context, the folder that's sent to the builder. `COPY` can only take files from that folder, so a path such as `../shared` fails, and a name in `.dockerignore` is removed before the build starts. Build from the parent folder and name the Dockerfile with `-f`, or move the file. [[d-ctx]]" },
    { q: "The build machine says `no space left on device`.", a: "`docker system df` shows what uses the space: images, containers, local volumes and the build cache, and how much of each could be freed. Container logs are the other usual suspect, because the default log driver doesn't rotate them. Check what a volume holds before you remove it, because that's where data lives. [[d-df d-log]]" }
  ]);
  add('pending', [
    { q: "The event is about a volume claim.", a: "`kubectl describe pvc NAME` shows why it isn't bound: no StorageClass that matches, or no disk that fits. A disk lives in one zone, so a Pod tied to a disk in another zone has no node to go to. A StorageClass with `volumeBindingMode: WaitForFirstConsumer` makes the disk only once a Pod uses the claim, in a place that fits that Pod. [[k-sc k-pv]]" },
    { q: "It's a taint. Do you just add a toleration?", a: "Only if the Pod belongs on those nodes, such as nodes kept for GPUs or for one team. `kubectl describe node` shows the taints. A toleration only allows the Pod there, it doesn't send it there. To place it on those nodes, add a node selector or node affinity too. [[k-taint]]" },
    { q: "Can a Pod be Pending after it has a node?", a: "Yes. Pending also covers the time after the scheduler picked a node, while the images are still downloading. Then `describe` shows the node and pulling events, and a slow or big image is the thing to look at, not the scheduler. [[k-life]]" }
  ]);
  add('failed', [
    { q: "A test fails one run in ten. What do you do?", a: "Run it many times at the same commit to see how often it fails. Then look for what changes between runs: the time, the order of the tests, shared data, the network, two threads racing. Until it's fixed, mark it as flaky with an owner and a date rather than skip it quietly. DORA's advice is not to tolerate flaky tests, because people stop trusting a red build. [[dora-test]]" },
    { q: "The job was killed, and there's no error message.", a: "Something outside the program ended it. Exit code 137 is 128 plus 9, a SIGKILL, often because the runner ran out of memory. A job that stops at the same minute each time hit its `timeout-minutes`, which is 360 minutes unless the workflow sets another value. So I compare the memory and the run time with the last good build. [[bash-exit g-syntax]]" },
    { q: "How would you make a failed run explain itself?", a: "Print the versions of the tools at the start, check needed variables early and stop with a clear message, and keep the test reports as artifacts. In GitHub Actions, a step with `if: failure()` runs only when an earlier step failed, so it can upload the logs exactly when you need them. [[g-expr g-artifacts]]" }
  ]);
  add('post', [
    { q: "One person's command caused the outage. How do you keep it blameless?", a: "I write what that person knew and saw at the time, and ask why the system made that command so easy and its effect so hard to see. The fix goes into the tool or the process, such as a confirmation step or a dry run. Google's SRE book assumes everyone acted with good intentions on what they knew, and warns that where people are blamed, they stop bringing problems to light. [[s-post]]" },
    { q: "How do you make sure the actions get done?", a: "Few actions, each with one owner, a date and a ticket, and the ones that lower the risk most come first. Somebody reviews the postmortem, including whether the action plan fits. Google's SRE book says that a postmortem nobody reviewed might as well not exist. [[s-post]]" },
    { q: "Who should read it?", a: "More people than the team that was involved. The SRE book says to share it as widely as it would help, because another team may run the same thing and have the same failure waiting. Leave out customer data and secrets, so it can travel. [[s-post]]" },
    { q: "What would you tell a customer before they roll back?", a: "Code and data roll back separately. So ask first whether the old version can still read the data that the new one wrote. If not, the data needs its own way back, such as a backup or a migration." }
  ]);
  add('rounds', [
    { q: "You don't know the format of the next round. How do you prepare?", a: "I ask the recruiter, and I prepare the kinds of task that keep coming back in these reports: repair a broken system, explain how something works, review a file, write a small script. I practice each one out loud, with a clock, in a plain terminal." },
    { q: "In a live round you know the answer at once. Do you say it?", a: "I say how I'd get there, then the answer. One GitLab candidate was turned down for rushing to answers they remembered from an earlier try, so the path counts as much as the result. [[e-gd-gl]]" },
    { q: "They hand you a broken system and play the customer.", a: "Talk while you work, look before you change anything, change one thing at a time, and tell the customer what you found in plain words. Don't stop at the first fix: one Datadog report counts five faults in a single session. [[e-gd-dd]]" }
  ]);

  // ---------------------------------------------------------------- scripts
  add('script', [
    { q: "Now it's a CSV with three million rows, and some rows are broken. What changes?", a: "I'd use Python's `csv` module and read one row at a time, so the size doesn't matter. I check the header first, I skip the rows that have too many or too few fields, and I say at the end how many I skipped. [[py-csv]]" },
    { q: "Your script says \"0 rows\", without an error. What do you think?", a: "I don't believe it yet. I'd look at the first lines of the file. One quote that's never closed turns everything after it into a single field. When I tried that with a small file, the script read 0 rows and didn't complain. With a big one, Python stopped with `field larger than field limit`. So I'd look for the open quote." },
    { q: "Can you make it faster?", a: "\"I'd measure first, on the first million lines. Then do less work: filter early, and read the file once. If that's not enough, split the file, count the parts at the same time, and add the results.\"" },
    { q: "What if the file has 100 GB?", a: "The script keeps only the counts, so memory is fine. It takes time. To go faster, split the file, count the parts at the same time, and add the results." },
    { q: "How do you test it?", a: "With a small file whose answer you know: a normal line, a broken line, and an empty file. Then compare the total with `wc -l`." },
    { q: "Now give me the 95th percentile of the response times.", a: "That needs all values, or a method that estimates. For one page a list is fine. Across many servers you cannot average percentiles, so put the values together." },
    { q: "Make it run every minute.", a: "Remember how far you read, notice when the file is replaced, and decide what happens when the script itself stops." }
  ], [
    "**Row by row is fast enough.** In a test, three million rows (59 MB) took about 1.4 seconds and 15 MB of memory.",
    "**`csv.DictReader` doesn't stop at a broken row.** A field that's missing becomes `None`, and extra fields go into a list under the key `None`. So look for `None` before you count. [[py-csv]]",
    "**Which hour had the most errors?** For lines such as `2026-12-22 14:03:11 ERROR payment timed out`, keep the ERROR lines, take the hour, count, and show the largest: `awk '$3 == \"ERROR\" {print substr($2, 1, 2)}' app.log | sort | uniq -c | sort -rn | head -3`. In Python, `errors[parts[1][:2]] += 1` with a `Counter` does the same. The hours together must add up to all ERROR lines. Then compare with a normal hour, because 500 errors may be usual for this system.",
    "**What support interviews ask.** 12 of 17 saved support engineer postings ask for scripting or reading code, and 8 of those also name SQL. [[r_depth]] Of 15 support interview accounts, 4 had a coding task, 2 say that there was none, and 6 had questions about databases or SQL. [[c_sfj c_sfi c_cisco c_nx24]] In 2020, a Google candidate only had code to read and debug in the first round. [[c_gtx]] A senior role at ThousandEyes asked for a small command-line tool in 45 minutes. [[e-te]] An Amazon candidate wrote small shell scripts for everyday work on a server. [[e-amz20]]",
    "**Do these without looking them up.** Read a file line by line, count by a key, print the top three. In SQL: `JOIN`, `GROUP BY`, `HAVING`, a missing value, a duplicate, the newest row for each customer, customers with no orders, and a total that doubles after a `JOIN`.",
    "**If the posting names a language,** expect questions about the language itself. One Salesforce account is mostly Java, down to threads and collections. A Microsoft web apps candidate lists about 50 questions over two rounds, many of them on .NET. [[c_sfj c_ms2]]",
    "**Ask if you will write code or read it.** At Google, two employees gave different answers within two weeks in 2021. [[c_gq]] If you only have to read it, go line by line, and say what each line does.",
    "**At the end,** say what you'd add if it ran every day: a test, a log line, an alert.",
    "**Regular expressions in Python:** write them as raw strings, such as `r\"\\d+\"`. `re.search` looks everywhere in the text, `re.match` only at the start. `.*` takes as much as it can, and `.*?` as little as it can.",
    "**A JSON log:** use `json.loads(line)` inside a `try`, skip a bad line and count it, and print that number to standard error, so it does not mix with the result.",
    "**The last ten lines:** `deque(maxlen=10)` keeps a fixed number of lines, and each new one pushes out the oldest. One interviewer asked for this after the candidate had read the file line by line. [[py-coll]]"
  ]);
})();

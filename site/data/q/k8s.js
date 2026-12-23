// Quiz questions, primary topic Kubernetes and Helm. Original practice questions written from the source in s.
// Fields: as in the other question files, plus imp (how important the item is for a role: more, less or skip).
window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
    "id": "k8s-01",
    "t": "k8s",
    "topics": [
      "k8s"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "more"
    },
    "q": "A Pod stays `Pending` with this event, but the dashboard shows that the nodes use only 20% of their CPU. How can that be?",
    "x": "0/5 nodes are available: 5 Insufficient cpu.",
    "o": [
      "The scheduler counts what Pods request, not what they use",
      "The limits of the running Pods add up to more than the nodes have",
      "The dashboard is wrong, so metrics-server needs a restart",
      "The nodes have a taint that keeps this Pod away"
    ],
    "a": [
      0
    ],
    "e": "For the scheduler, a node is full when the requests add up to its size. Lower requests that are far too high, or add nodes. `kubectl describe node` shows the sum under `Allocated resources`.",
    "w": [
      "",
      "Limits may add up to more than a node has. The scheduler looks at requests.",
      "Both can be right at the same time: requested isn't used.",
      "Then the event would name the taint."
    ],
    "s": "https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/",
    "from": [
      "devops:k8s-01"
    ]
  },
  {
    "id": "k8s-02",
    "t": "k8s",
    "topics": [
      "k8s"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "more"
    },
    "q": "A new Pod shows `ImagePullBackOff`. The old Pods of the same Deployment run fine with the same image. What do you suspect first?",
    "o": [
      "The login to the registry, or the way to it",
      "The image itself, which must have been damaged",
      "The readiness probe, which checks the wrong port",
      "The memory of the node, which is used up"
    ],
    "a": [
      0
    ],
    "e": "With a normal tag, a node that has the image doesn't fetch it again. So an expired login or a blocked network often shows up only on a node that doesn't have the image yet. Since version 1.35, a node also asks the registry again for a private image when a Pod brings a login that the node hasn't used for that image, such as a new pull secret. The events have the exact reason.",
    "w": [
      "",
      "The old Pods run with it.",
      "A probe starts after the image is there.",
      "Too little memory has other names: `Pending`, `Evicted` or `OOMKilled`."
    ],
    "s": "https://kubernetes.io/docs/concepts/containers/images/",
    "from": [
      "devops:k8s-02"
    ]
  },
  {
    "id": "k8s-03",
    "t": "k8s",
    "topics": [
      "k8s"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "more"
    },
    "q": "Two Pods are in `CrashLoopBackOff`. One shows exit code 1. The other shows 137 with the reason `OOMKilled`. What's the difference?",
    "o": [
      "The first gave up by itself. The second was killed for its memory",
      "The first was killed by Kubernetes. The second has a typo in its command",
      "Both ran out of memory, but the second one took longer to do so",
      "There's none. Both codes mean that the health check failed"
    ],
    "a": [
      0
    ],
    "e": "An app picks a code such as 1 when it gives up, and the log usually says why. Code 137 comes from a kill, and the reason tells you which one. A killed app often has nothing in its log.",
    "w": [
      "",
      "It's the other way round for the kill, and a wrong command gives 127 or 128.",
      "Only the second one did.",
      "A failed liveness probe often ends in 137 or 143, and the events say so."
    ],
    "s": "https://kubernetes.io/docs/tasks/configure-pod-container/assign-memory-resource/",
    "from": [
      "devops:k8s-03"
    ]
  },
  {
    "id": "k8s-04",
    "t": "k8s",
    "topics": [
      "k8s"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "more"
    },
    "q": "At 9:02 the database gets slow. Two minutes later all API Pods restart at the same time, again and again. What's the most likely mistake?",
    "o": [
      "The liveness probe asks the database",
      "The readiness probe asks the database",
      "The memory limit is too low",
      "The Deployment has too many copies"
    ],
    "a": [
      0
    ],
    "e": "When a liveness probe fails, Kubernetes restarts the container. A restart can't repair a database, and all Pods fail together. Liveness should only check the app's own process.",
    "w": [
      "",
      "A failed readiness probe takes a Pod out of the traffic. It doesn't restart it.",
      "Then the reason would be `OOMKilled`, and not all at the same moment.",
      "More copies put more load on the database, but they don't restart by themselves."
    ],
    "s": "https://kubernetes.io/docs/concepts/workloads/pods/probes/",
    "from": [
      "devops:k8s-04"
    ]
  },
  {
    "id": "k8s-05",
    "t": "k8s",
    "topics": [
      "k8s"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "more"
    },
    "q": "An app needs up to 2 minutes to load its data. Kubernetes keeps restarting it before it's done. What's the right fix?",
    "o": [
      "A startup probe that allows more than 2 minutes",
      "No probes at all, because this app is slow",
      "A liveness probe that runs only every 10 minutes",
      "A higher CPU limit, so that it loads faster"
    ],
    "a": [
      0
    ],
    "e": "The other probes wait until the startup probe has passed once. So a slow start gets its time, and a real hang later is still found quickly.",
    "w": [
      "",
      "Then nobody notices when the app hangs.",
      "Then a real hang goes unseen for a long time.",
      "It may help a little, but the limit of time stays the same."
    ],
    "s": "https://kubernetes.io/docs/concepts/workloads/pods/probes/",
    "from": [
      "devops:k8s-05"
    ]
  },
  {
    "id": "k8s-06",
    "t": "k8s",
    "topics": [
      "k8s"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "more"
    },
    "q": "All Pods of an app are `Running`, but they show `0/1`, and nobody gets an answer through the Service. There are no restarts. What does that tell you?",
    "o": [
      "The readiness probe fails",
      "The liveness probe fails",
      "The image is still being fetched",
      "The Service has the wrong type"
    ],
    "a": [
      0
    ],
    "e": "Running means that the container was started. Ready means that its readiness probe passes. A Service sends traffic only to ready Pods, so it leaves these out. The events of the Pod show why the probe fails.",
    "w": [
      "",
      "Then you'd see restarts.",
      "Then the status would be `ContainerCreating` or `ImagePullBackOff`.",
      "The type decides who can reach the Service. It doesn't change `0/1`."
    ],
    "s": "https://kubernetes.io/docs/concepts/workloads/pods/probes/",
    "from": [
      "devops:k8s-06"
    ]
  },
  {
    "id": "k8s-07",
    "t": "k8s",
    "topics": [
      "k8s"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "more"
    },
    "q": "You changed a value in a ConfigMap. The app reads it as an environment variable and still shows the old value after an hour. What do you do?",
    "o": [
      "Restart the Deployment, so that it gets new Pods",
      "Wait until the cache of the ConfigMap has run out",
      "Delete the ConfigMap, and make it again with the new value",
      "Set `immutable: true`, so that the new value is fixed"
    ],
    "a": [
      0
    ],
    "e": "Variables are set once, when the container starts. `kubectl rollout restart` makes new Pods, step by step. A ConfigMap that's mounted as a file does update by itself, but the app also has to read the file again.",
    "w": [
      "",
      "That helps for mounted files, and never for variables.",
      "The running container keeps its old variables.",
      "That stops all later changes to the ConfigMap. The container keeps its old variables."
    ],
    "s": "https://kubernetes.io/docs/concepts/configuration/configmap/",
    "from": [
      "devops:k8s-07"
    ]
  },
  {
    "id": "k8s-08",
    "t": "k8s",
    "topics": [
      "k8s"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "more"
    },
    "q": "A Deployment with 4 copies uses `maxUnavailable: 0` and `maxSurge: 1`. The new version never becomes ready. What happens?",
    "o": [
      "The 4 old Pods keep serving, and the rollout waits",
      "A quarter of the requests fail until the new Pod is ready",
      "All requests fail until somebody goes back to the old version",
      "Kubernetes goes back to the old version after 10 minutes"
    ],
    "a": [
      0
    ],
    "e": "One new Pod is started and gets no traffic. After 10 minutes, by default, the rollout is marked as failed. Kubernetes doesn't go back by itself. `kubectl rollout undo` does that.",
    "w": [
      "",
      "The new Pod gets no traffic before it's ready, and no old one is stopped.",
      "The old Pods are all still there.",
      "It only marks the rollout. Going back is up to you or your pipeline."
    ],
    "s": "https://kubernetes.io/docs/concepts/workloads/controllers/deployment/",
    "from": [
      "devops:k8s-08"
    ]
  },
  {
    "id": "k8s-09",
    "t": "k8s",
    "topics": [
      "k8s"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "more"
    },
    "q": "A colleague says that passwords in a Kubernetes Secret are safe, because they're encrypted. What's right?",
    "o": [
      "They're only encoded. Anyone who may read the Secret gets them",
      "They're encrypted, but every node in the cluster has the key",
      "They're hashed, so not even an administrator can read them",
      "They're safe, as long as the app never writes them into its log"
    ],
    "a": [
      0
    ],
    "e": "Base64 can be turned back in a second. So limit with RBAC who may read Secrets, and turn on encryption at rest. Some managed clusters do the second part by default, such as newer ones on EKS.",
    "w": [
      "",
      "By default, there's no key at all.",
      "A hash couldn't be used to log in.",
      "Everybody with read access to Secrets in that namespace can see them."
    ],
    "s": "https://kubernetes.io/docs/concepts/configuration/secret/",
    "from": [
      "devops:k8s-09"
    ]
  },
  {
    "id": "k8s-10",
    "t": "k8s",
    "topics": [
      "k8s"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "more"
    },
    "q": "What happens to a container that reaches its CPU limit, and to one that goes over its memory limit?",
    "o": [
      "The first is slowed down. The second is killed",
      "The first is killed. The second is slowed down",
      "Both are killed, and Kubernetes starts them again",
      "Both are moved to a node that has more room"
    ],
    "a": [
      0
    ],
    "e": "CPU can be shared out again in the next moment, so the container just waits. Memory can't be taken back, so the kernel kills the process, and you see `OOMKilled`.",
    "w": [
      "",
      "It's the other way round. For memory, Kubernetes doesn't slow a container down unless somebody switches that on.",
      "Reaching the CPU limit never kills a container.",
      "Kubernetes doesn't move a running Pod because of its own limit."
    ],
    "s": "https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/",
    "from": [
      "devops:k8s-10"
    ]
  },
  {
    "id": "k8s-11",
    "t": "k8s",
    "topics": [
      "k8s"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "more"
    },
    "q": "Which objects fit these four: a web API, a database with its own disk, a log collector on every node, a report at 6 a.m.?",
    "o": [
      "Deployment, StatefulSet, DaemonSet, CronJob",
      "Deployment, DaemonSet, StatefulSet, Job",
      "StatefulSet, Deployment, CronJob, DaemonSet",
      "ReplicaSet, Deployment, Deployment, Job"
    ],
    "a": [
      0
    ],
    "e": "A Deployment runs copies that are all the same. A StatefulSet gives each Pod a fixed name and its own disk. A DaemonSet puts one on every node. A CronJob starts something at a set time.",
    "w": [
      "",
      "The second and third are swapped, and a Job runs only once.",
      "A web API needs no fixed names, and a log collector isn't a timed job.",
      "A Deployment doesn't put one Pod on every node."
    ],
    "s": "https://kubernetes.io/docs/concepts/workloads/",
    "from": [
      "devops:k8s-11"
    ]
  },
  {
    "id": "k8s-12",
    "t": "k8s",
    "topics": [
      "k8s"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "less",
      "devops": "less"
    },
    "q": "What does Helm add to a plain `kubectl apply`?",
    "o": [
      "Templates with values, and releases you can go back to",
      "A program in the cluster that undoes changes made by hand",
      "Encryption, so that Secrets can be kept in Git",
      "A scheduler that puts the Pods on the right nodes"
    ],
    "a": [
      0
    ],
    "e": "A chart is a set of templates, and a release is one installed copy with its own history. Helm works from your computer or your pipeline. A tool that keeps the cluster equal to Git is Argo CD or Flux.",
    "w": [
      "",
      "That's GitOps, with a tool such as Argo CD.",
      "Helm writes Secrets as they are. Other tools encrypt them.",
      "The scheduler belongs to Kubernetes."
    ],
    "s": "https://helm.sh/docs/intro/using_helm/",
    "from": [
      "devops:k8s-12"
    ]
  },
  {
    "id": "k8s-13",
    "t": "k8s",
    "topics": [
      "k8s"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "less",
      "devops": "less"
    },
    "q": "An autoscaler shows `<unknown>/60%` and never adds Pods. `kubectl top pods` works. What's the most likely cause?",
    "o": [
      "A container in the Pods has no CPU request",
      "metrics-server isn't installed in the cluster",
      "The nodes are full, so no Pod can be added",
      "The app uses too little CPU to be measured"
    ],
    "a": [
      0
    ],
    "e": "60% means 60% of the request. Without a request there's nothing to compare with, so the autoscaler does nothing.",
    "w": [
      "",
      "Then `kubectl top` wouldn't work either.",
      "Then it would add Pods, and they'd stay `Pending`.",
      "Then it would show a small number, and not `<unknown>`."
    ],
    "s": "https://kubernetes.io/docs/concepts/workloads/autoscaling/horizontal-pod-autoscale/",
    "from": [
      "devops:k8s-13"
    ]
  },
  {
    "id": "k8s-14",
    "t": "k8s",
    "topics": [
      "k8s"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "less",
      "devops": "less"
    },
    "q": "4 Pods run at 90% of their CPU request. The autoscaler's target is 60%, and the maximum is 10. How many Pods does it ask for?",
    "o": [
      "6",
      "5",
      "8",
      "10"
    ],
    "a": [
      0
    ],
    "e": "4 x 90 / 60 = 6. It rounds up if the result isn't a whole number.",
    "w": [
      "",
      "That would still leave 72% per Pod.",
      "It doesn't simply double.",
      "It takes only as many as the formula gives."
    ],
    "s": "https://kubernetes.io/docs/concepts/workloads/autoscaling/horizontal-pod-autoscale/",
    "from": [
      "devops:k8s-14"
    ]
  },
  {
    "id": "k8s-15",
    "t": "k8s",
    "topics": [
      "k8s"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "less",
      "devops": "less"
    },
    "q": "A training job asks for a GPU. Two GPU nodes are idle, and the event says `2 node(s) had untolerated taint(s)`. What's missing?",
    "o": [
      "A toleration in the Pod, for the taint of these nodes",
      "A label on the Pod with the type of the GPU",
      "A node selector for the two GPU nodes",
      "A higher number of GPUs in its limits"
    ],
    "a": [
      0
    ],
    "e": "A taint keeps Pods away from a node, and a toleration lets a Pod in. It only allows the Pod to go there. The GPU in its limits is what makes it need such a node.",
    "w": [
      "",
      "Taints look at tolerations, and not at labels.",
      "It points the Pod to these nodes, but it doesn't get the Pod past a taint.",
      "It already asks for a GPU. The taint keeps it away with any number."
    ],
    "s": "https://kubernetes.io/docs/concepts/scheduling-eviction/taint-and-toleration/",
    "from": [
      "devops:k8s-15"
    ]
  },
  {
    "id": "k8s-16",
    "t": "k8s",
    "topics": [
      "k8s"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "less",
      "devops": "less"
    },
    "q": "Five Pods serve gRPC calls behind a Service. One of them does most of the work. Why?",
    "o": [
      "gRPC keeps one connection open, and a Pod is picked per connection",
      "The Service always takes the first Pod in its list of addresses",
      "The other four aren't ready, so the Service leaves them out",
      "It has the highest CPU limit, and the Service looks at the limits first"
    ],
    "a": [
      0
    ],
    "e": "The choice is made once, when the connection opens. All calls on that connection go to the same Pod. Spread the calls in the client or in a proxy that understands them.",
    "w": [
      "",
      "It picks one at random by default.",
      "Then they'd do nothing at all, and `kubectl get pods` would show it.",
      "The Service doesn't look at limits."
    ],
    "s": "https://kubernetes.io/blog/2018/11/07/grpc-load-balancing-on-kubernetes-without-tears/",
    "from": [
      "devops:k8s-16"
    ]
  },
  {
    "id": "k8s-17",
    "t": "k8s",
    "topics": [
      "k8s"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "less",
      "devops": "less"
    },
    "q": "`helm upgrade` stops with `another operation (install/upgrade/rollback) is in progress`. Nobody else is working on it. What happened?",
    "o": [
      "An earlier run was cut off and left its mark",
      "Two people use different versions of Helm",
      "The chart has a mistake in one of its templates",
      "The cluster itself is being upgraded right now"
    ],
    "a": [
      0
    ],
    "e": "A pipeline that's stopped halfway leaves the release in a waiting state. Check `helm history`, make sure that nothing is running, then go back to the last good revision with `helm rollback`.",
    "w": [
      "",
      "The version of Helm doesn't matter here.",
      "Then you'd see a message about the template.",
      "Helm's mark is about this one release only."
    ],
    "s": "https://github.com/helm/helm/blob/main/pkg/action/action.go",
    "from": [
      "devops:k8s-17"
    ]
  },
  {
    "id": "k8s-18",
    "t": "k8s",
    "topics": [
      "k8s"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "less",
      "devops": "less"
    },
    "q": "Three nights a week an export job dies. Its Pod says `Evicted`, and its memory looks normal. What do you check?",
    "o": [
      "The message on the Pod, and how full the disk of the node is",
      "The exit code of the app, and the end of its log",
      "The image tag, because the image may have changed",
      "The liveness probe, because the job is busy then"
    ],
    "a": [
      0
    ],
    "e": "Kubernetes evicts Pods when a node runs low on memory or disk, and the message says which one. Files that a container writes into its own folder count as well. Use a volume or object storage, and set a request for `ephemeral-storage`.",
    "w": [
      "",
      "The app did nothing wrong. It was sent away.",
      "The image was fine for hours.",
      "A failed probe restarts the container. It doesn't evict the Pod."
    ],
    "s": "https://kubernetes.io/docs/concepts/scheduling-eviction/node-pressure-eviction/",
    "from": [
      "devops:k8s-18"
    ]
  },
  {
    "id": "k8s-19",
    "t": "k8s",
    "topics": [
      "k8s"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "less",
      "devops": "more"
    },
    "q": "A self-managed cluster lost two of its three etcd members for good. What do the apps see?",
    "o": [
      "Running Pods keep running, but nothing can change and no new Pods are scheduled",
      "Every Pod stops at once, because etcd holds the containers",
      "Nothing changes, because the API server keeps its own copy of the state",
      "Only the Pods on the two nodes that ran etcd stop"
    ],
    "a": [
      0
    ],
    "e": "With most etcd members gone, the cluster is considered failed: Kubernetes can't change its state, and no new Pods can be scheduled, though Pods already scheduled may keep running. To recover, stop the API servers, restore etcd from a snapshot, and start them again.",
    "w": [
      "",
      "etcd stores the cluster's state. The containers run on the nodes, under the kubelet.",
      "The API server reads and writes its state in etcd. It has no copy of its own to work from.",
      "etcd doesn't run the apps. Losing it stops changes everywhere, not Pods on some nodes."
    ],
    "s": "https://kubernetes.io/docs/tasks/administer-cluster/configure-upgrade-etcd/",
    "from": [
      "devops:k8s-19"
    ]
  },
  {
    "id": "k8s-20",
    "t": "k8s",
    "topics": [
      "k8s"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "less",
      "devops": "more"
    },
    "q": "A Service has `clusterIP: None`. What does a DNS lookup of its name return?",
    "o": [
      "The IP addresses of the ready Pods behind it",
      "One virtual IP that kube-proxy sends on to a Pod",
      "A CNAME to a name outside the cluster",
      "Nothing, because a Service without a cluster IP has no DNS name"
    ],
    "a": [
      0
    ],
    "e": "That's a headless Service. It gets no cluster IP, kube-proxy doesn't handle it, and DNS answers with the Pods' own addresses. StatefulSets use it so that each Pod has its own name, such as db-0.",
    "w": [
      "",
      "That's a normal ClusterIP Service. A headless one has no virtual IP.",
      "That's an ExternalName Service.",
      "It has a DNS name. The name returns Pod addresses instead of one cluster IP."
    ],
    "s": "https://kubernetes.io/docs/concepts/services-networking/service/",
    "from": [
      "devops:k8s-20"
    ]
  }
]);

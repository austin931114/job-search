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
      "The scheduler counts what Pods have requested, and not what they use",
      "The dashboard is broken, so restart metrics-server",
      "The Pod's CPU limit is too low",
      "The image is too large for the nodes"
    ],
    "a": [
      0
    ],
    "e": "For the scheduler, a node is full when the requests add up to its size. Lower requests that are far too high, or add nodes. `kubectl describe node` shows the sum under `Allocated resources`.",
    "w": [
      "",
      "Both can be right at the same time: requested isn't used.",
      "The scheduler looks at requests. The limit plays no part here.",
      "An image problem shows up after the Pod has a node."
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
      "The access to the registry. The other nodes already have a copy of the image",
      "The image is damaged",
      "The readiness probe is wrong",
      "The Deployment has too few copies"
    ],
    "a": [
      0
    ],
    "e": "With a normal tag, a node that has the image doesn't fetch it again. So an expired login or a blocked network often shows up only when a new node needs it. Since version 1.35, a changed login can also make the other nodes pull again. The events have the exact reason.",
    "w": [
      "",
      "The old Pods run with it.",
      "A probe starts after the image is there.",
      "The number of copies has nothing to do with pulling."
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
      "The first ended with an error of its own, so read its log. The second was killed for using too much memory",
      "Both ran out of memory",
      "The first was killed by Kubernetes. The second has a typo in its command",
      "There's none. Both codes mean a failed health check"
    ],
    "a": [
      0
    ],
    "e": "An app picks a code such as 1 when it gives up, and the log usually says why. Code 137 comes from a kill, and the reason tells you which one. A killed app often has nothing in its log.",
    "w": [
      "",
      "Only the second one did.",
      "It's the other way round for the kill, and a wrong command gives 127 or 128.",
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
      "No probes at all",
      "A liveness probe that runs only every 10 minutes",
      "A higher CPU limit"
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
      "The readiness probe fails, so the Service leaves the Pods out",
      "The liveness probe fails",
      "The image is still being fetched",
      "The Service has the wrong type"
    ],
    "a": [
      0
    ],
    "e": "Running means that the container was started. Ready means that its readiness probe passes. A Service sends traffic only to ready Pods. The events of the Pod show why the probe fails.",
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
      "Restart the Deployment with `kubectl rollout restart`",
      "Wait until the cache has run out",
      "Delete the ConfigMap and make it again",
      "Set `immutable: true`"
    ],
    "a": [
      0
    ],
    "e": "Variables are set once, when the container starts. A ConfigMap that's mounted as a file does update by itself, but the app also has to read the file again.",
    "w": [
      "",
      "That helps for mounted files, and never for variables.",
      "The running container keeps its old variables.",
      "That stops all later changes."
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
      "The 4 old Pods keep serving, and the rollout waits until somebody acts",
      "A quarter of the requests fail",
      "All requests fail until somebody goes back",
      "Kubernetes goes back to the old version after 10 minutes"
    ],
    "a": [
      0
    ],
    "e": "One new Pod is started and gets no traffic. After 10 minutes, by default, the rollout is marked as failed. Kubernetes doesn't go back by itself. `kubectl rollout undo` does that.",
    "w": [
      "",
      "No old Pod is stopped before a new one is ready.",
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
      "They're only encoded with base64. You have to limit who may read them, and turn on encryption at rest",
      "They're encrypted, and only the Pod has the key",
      "They're hashed, so nobody can turn them back",
      "They're safe as long as they aren't in a log"
    ],
    "a": [
      0
    ],
    "e": "Anyone who may read the Secret can decode it in a second. So limit access with RBAC, and encrypt the store. Some managed clusters do the second part by default, such as newer ones on EKS.",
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
      "Both are killed",
      "Both are slowed down",
      "Both are moved to another node"
    ],
    "a": [
      0
    ],
    "e": "CPU can be shared out again in the next moment, so the container just waits. Memory can't be taken back, so the kernel kills the process, and you see `OOMKilled`.",
    "w": [
      "",
      "Reaching the CPU limit never kills a container.",
      "That's true for CPU. For memory, Kubernetes doesn't slow a container down unless somebody switches that on.",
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
      "support": "more",
      "devops": "more"
    },
    "q": "What does Helm add to a plain `kubectl apply`?",
    "o": [
      "Templates with values for each environment, and a history of releases that you can go back to",
      "A scheduler of its own",
      "A program in the cluster that undoes changes made by hand",
      "Encryption for Secrets"
    ],
    "a": [
      0
    ],
    "e": "A chart is a set of templates, and a release is one installed copy with its own history. Helm works from your computer or your pipeline. A tool that keeps the cluster equal to Git is Argo CD or Flux.",
    "w": [
      "",
      "The scheduler belongs to Kubernetes.",
      "That's GitOps, with a tool such as Argo CD.",
      "Helm writes Secrets as they are."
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
      "metrics-server isn't installed",
      "The nodes are full",
      "The app uses too little CPU"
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
      "A toleration in the Pod for the taint of those nodes",
      "A label on the Pod",
      "A larger GPU limit",
      "A Service for the job"
    ],
    "a": [
      0
    ],
    "e": "A taint keeps Pods away from a node, and a toleration lets a Pod in. It only allows the Pod to go there. The GPU in its limits is what makes it need such a node.",
    "w": [
      "",
      "Taints look at tolerations, and not at labels.",
      "It already asks for a GPU. The taint stops it before that.",
      "A Service is for traffic to Pods that run."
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
      "The Service picks a Pod for each connection, and gRPC keeps one connection open for many calls",
      "The Service always takes the first Pod in the list",
      "The other four aren't ready",
      "The Pod has the highest CPU limit"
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
      "An earlier run was cut off and left its mark. Go back to the last good revision",
      "Two people have the same version of Helm",
      "The chart has a mistake in its YAML",
      "The cluster is being upgraded"
    ],
    "a": [
      0
    ],
    "e": "A pipeline that's stopped halfway leaves the release in a waiting state. Check `helm history`, make sure that nothing is running, then use `helm rollback`.",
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
      "The message on the Pod. Often the node ran low on disk, because the job writes large files",
      "The exit code of the app",
      "The image tag",
      "The Service in front of the job"
    ],
    "a": [
      0
    ],
    "e": "Kubernetes evicts Pods when a node runs low on memory or disk. Files that a container writes into its own folder count as well. Use a volume or object storage, and set a request for `ephemeral-storage`.",
    "w": [
      "",
      "The app did nothing wrong. It was sent away.",
      "The image was fine for hours.",
      "Traffic has nothing to do with it."
    ],
    "s": "https://kubernetes.io/docs/concepts/scheduling-eviction/node-pressure-eviction/",
    "from": [
      "devops:k8s-18"
    ]
  }
]);

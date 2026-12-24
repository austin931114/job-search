// Term cards, primary topic Kubernetes and Helm. Their sources are in the study guide section of the topic.
// Fields: as in the other term files, plus imp (how important the item is for a role: more, less or skip).
window.GLOSSARY = (window.GLOSSARY || []).concat([
  {
    "id": "k8s-control-plane",
    "term": "Control plane (Kubernetes)",
    "topic": "k8s",
    "match": [
      "control plane",
      "API server"
    ],
    "short": "The part of a cluster that decides: the API server, the scheduler, the controllers, and the store called etcd.",
    "more": "Running apps keep running for a while if it fails, but nothing new is placed or repaired. On EKS, AWS runs it for you.",
    "ex": "kubectl talks only to the API server.",
    "vs": "Nodes do the work. The control plane tells them what to run.",
    "test": "kubectl does not answer, but the website works: the control plane is the suspect.",
    "see": [
      "kubelet",
      "pod",
      "eks"
    ],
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
    "local": true,
    "from": [
      "devops:k8s-control-plane"
    ]
  },
  {
    "id": "kubelet",
    "term": "Kubelet",
    "topic": "k8s",
    "match": [
      "kubelet"
    ],
    "short": "The program on every node that starts the containers, runs the probes, and reports back.",
    "more": "If it stops, the node becomes NotReady, and after about 5 minutes the Pods of a Deployment are replaced elsewhere.",
    "ex": "journalctl -u kubelet on the node shows its log.",
    "vs": "The scheduler chooses the node. The kubelet does the work there.",
    "test": "Node NotReady: is the kubelet running, and does the node have disk and memory left?",
    "see": [
      "k8s-control-plane",
      "pod"
    ],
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
    "from": [
      "devops:kubelet"
    ]
  },
  {
    "id": "k8s-namespace",
    "term": "Namespace (Kubernetes)",
    "topic": "k8s",
    "match": [
      "Kubernetes namespace",
      "namespace"
    ],
    "short": "A named part of a cluster, such as shop or test, with its own objects, access rules and limits.",
    "more": "Secrets and ConfigMaps can only be used by Pods in the same namespace. A Linux namespace is something else: it limits what a process can see.",
    "ex": "kubectl get pods -n shop",
    "vs": "A namespace separates names and access. By itself, it does not block traffic.",
    "test": "It says not found, but you know that it exists: are you in the right namespace?",
    "see": [
      "k8s-rbac",
      "k8s-secret"
    ],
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
    "local": true,
    "from": [
      "devops:k8s-namespace"
    ]
  },
  {
    "id": "label-selector",
    "term": "Label and selector",
    "topic": "k8s",
    "match": [
      "label selector",
      "labels and selector",
      "selector"
    ],
    "short": "Labels are small tags on Pods, such as app=shop. A selector says which labels to look for.",
    "more": "A Service, a Deployment and a network policy all find their Pods in this way. One wrong letter, and they find none.",
    "ex": "kubectl get pods --show-labels",
    "vs": "A name belongs to one object. A label can be on many.",
    "test": "Service without endpoints: compare its selector with the labels of the Pods.",
    "see": [
      "k8s-service",
      "endpointslice"
    ],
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
    "local": true,
    "from": [
      "devops:label-selector"
    ]
  },
  {
    "id": "endpointslice",
    "term": "EndpointSlice",
    "topic": "k8s",
    "match": [
      "EndpointSlice"
    ],
    "short": "The list of Pod addresses behind a Service.",
    "more": "No address on it means that no Pod matches the selector. Pods that are not ready stay on it, but they get no traffic. kubectl describe service lists only the ready ones.",
    "ex": "kubectl get endpointslices -l kubernetes.io/service-name=shop",
    "vs": "The Service is the fixed name and address. The EndpointSlice says who is behind it now.",
    "test": "The Service does not answer: does this list have an address, and are those Pods ready?",
    "see": [
      "k8s-service",
      "label-selector",
      "readiness-probe"
    ],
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
    "from": [
      "devops:endpointslice"
    ]
  },
  {
    "id": "daemonset",
    "term": "DaemonSet",
    "topic": "k8s",
    "match": [
      "DaemonSet"
    ],
    "short": "Runs one copy of a Pod on every node, for example to collect logs.",
    "more": "New nodes get a copy by themselves. Nodes with a taint are left out unless the Pod tolerates it.",
    "ex": "kubectl get daemonset -A",
    "vs": "A Deployment runs as many copies as you say, anywhere.",
    "test": "Logs are missing from one node: does the agent run there?",
    "see": [
      "k8s-deployment",
      "taint"
    ],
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
    "from": [
      "devops:daemonset"
    ]
  },
  {
    "id": "statefulset",
    "term": "StatefulSet",
    "topic": "k8s",
    "match": [
      "StatefulSet"
    ],
    "short": "Runs Pods with a fixed name and a disk of their own, such as postgres-0. It is made for databases.",
    "more": "It never runs two Pods with the same name. So when a node dies, the replacement waits until the old Pod is confirmed gone.",
    "ex": "postgres-0 always gets the same disk back.",
    "vs": "Pods of a Deployment are all the same, and any of them can go.",
    "test": "A database Pod is Terminating for a long time: is its node dead?",
    "see": [
      "persistent-volume-claim",
      "k8s-deployment"
    ],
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
    "from": [
      "devops:statefulset"
    ]
  },
  {
    "id": "k8s-job",
    "term": "Job and CronJob",
    "topic": "k8s",
    "match": [
      "CronJob",
      "Kubernetes Job"
    ],
    "short": "A Job runs a Pod until it has finished. A CronJob starts a Job at set times.",
    "more": "A Job tries again 6 times by default. A CronJob lets runs overlap by default. Set concurrencyPolicy: Forbid if that hurts.",
    "ex": "schedule: \"0 6 * * *\" means every day at 6.",
    "vs": "A Deployment keeps something running. A Job wants it to end.",
    "test": "Two exports at the same time: look at concurrencyPolicy.",
    "see": [
      "pod"
    ],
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
    "from": [
      "devops:k8s-job"
    ]
  },
  {
    "id": "configmap",
    "term": "ConfigMap",
    "topic": "k8s",
    "match": [
      "ConfigMap"
    ],
    "short": "Settings that are kept outside the image, as names and values, or as files.",
    "more": "Used as a variable, a change arrives only after a restart. Used as a file, it arrives after about a minute.",
    "ex": "kubectl get configmap shop -o yaml",
    "vs": "A ConfigMap is for open settings, a Secret for passwords.",
    "test": "Old value after a change: is it read as a variable? Then restart the Deployment.",
    "see": [
      "k8s-secret",
      "pod"
    ],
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
    "from": [
      "devops:configmap"
    ]
  },
  {
    "id": "k8s-secret",
    "term": "Secret (Kubernetes)",
    "topic": "k8s",
    "match": [
      "Kubernetes Secret",
      "CreateContainerConfigError"
    ],
    "short": "An object for passwords and keys. By default it is only encoded with base64, and not encrypted.",
    "more": "Limit who may read it, and turn on encryption at rest. A Pod that asks for a key that is not there stays in CreateContainerConfigError.",
    "ex": "kubectl create secret generic db --from-literal=password=...",
    "vs": "Base64 is a way to write data. Anyone can turn it back.",
    "test": "CreateContainerConfigError: does this Secret, with this key, exist in this namespace?",
    "see": [
      "configmap",
      "k8s-rbac",
      "secrets-manager"
    ],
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
    "from": [
      "devops:k8s-secret"
    ]
  },
  {
    "id": "liveness-probe",
    "term": "Liveness probe",
    "topic": "k8s",
    "match": [
      "liveness probe"
    ],
    "short": "A check that asks if the app still works. If it fails several times, Kubernetes restarts the container.",
    "more": "It should only check the app itself. If it checks a database, one slow database restarts every Pod.",
    "ex": "By default it runs every 10 seconds and gives up after 3 failures.",
    "vs": "Readiness takes a Pod out of the traffic. Liveness restarts it.",
    "test": "All Pods restart together: what does the liveness probe ask?",
    "see": [
      "readiness-probe",
      "startup-probe",
      "crashloopbackoff"
    ],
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
    "from": [
      "devops:liveness-probe"
    ]
  },
  {
    "id": "startup-probe",
    "term": "Startup probe",
    "topic": "k8s",
    "match": [
      "startup probe"
    ],
    "short": "A check for slow starts. The other probes wait until it has passed once.",
    "more": "30 tries, 10 seconds apart, give the app 5 minutes to start.",
    "ex": "Useful for a service that loads a large AI model.",
    "vs": "A long delay on the liveness probe also hides real hangs. A startup probe does not.",
    "test": "Restarts always at the same second after the start: the app needs more time.",
    "see": [
      "liveness-probe",
      "readiness-probe"
    ],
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
    "from": [
      "devops:startup-probe"
    ]
  },
  {
    "id": "resource-requests",
    "term": "Requests and limits",
    "topic": "k8s",
    "match": [
      "requests and limits",
      "CPU request",
      "CPU requests",
      "memory request",
      "CPU limit",
      "memory limit"
    ],
    "short": "A request is what a container is promised. A limit is the most that it may use.",
    "more": "The scheduler adds up requests, so a node can be full while it looks idle. Over the CPU limit, the container is slowed down. Over the memory limit, it is killed.",
    "ex": "requests: cpu 250m, memory 256Mi; limits: memory 512Mi",
    "vs": "Request: for placing the Pod. Limit: for holding it back.",
    "test": "Pending with Insufficient cpu: look at the requests, and not at the graph.",
    "see": [
      "oomkilled",
      "pending-pod",
      "hpa"
    ],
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
    "from": [
      "devops:resource-requests"
    ]
  },
  {
    "id": "oomkilled",
    "term": "OOMKilled",
    "topic": "k8s",
    "match": [
      "OOMKilled",
      "OOM killed"
    ],
    "short": "The container used more memory than its limit, and the kernel killed it. The exit code is 137.",
    "more": "Look at the shape of the memory graph. A steady climb points to a leak. The same peak each time means that the limit is too low for the work.",
    "ex": "Last State: Terminated, Reason: OOMKilled, Exit Code: 137",
    "vs": "Evicted is different: there, usually the whole node ran low.",
    "test": "Before you double the limit: does memory climb without end?",
    "see": [
      "resource-requests",
      "oom-killer",
      "eviction"
    ],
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
    "from": [
      "devops:oomkilled"
    ]
  },
  {
    "id": "pending-pod",
    "term": "Pending (Pod)",
    "topic": "k8s",
    "match": [
      "Pending"
    ],
    "short": "The Pod has no node yet, or its image is still on the way. It has never run, so it has no logs.",
    "more": "The reason is in the events: not enough CPU or memory by request, a taint, or a disk in another zone.",
    "ex": "0/6 nodes are available: 3 Insufficient memory, ...",
    "vs": "Pending: never started. CrashLoopBackOff: starts and dies.",
    "test": "kubectl describe pod, and read each part of the message. One node can be counted in several parts.",
    "see": [
      "resource-requests",
      "taint",
      "persistent-volume-claim"
    ],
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
    "local": true,
    "from": [
      "devops:pending-pod"
    ]
  },
  {
    "id": "eviction",
    "term": "Eviction",
    "topic": "k8s",
    "match": [
      "Evicted",
      "node-pressure eviction"
    ],
    "short": "Kubernetes removes Pods from a node that runs low on memory or disk.",
    "more": "Pods that use more than they asked for go first. Large files in a container's own folder count as well.",
    "ex": "The node was low on resource: ephemeral-storage.",
    "vs": "OOMKilled is about one container's limit. Eviction is usually about the whole node, but a Pod that goes over its own limit for local storage is evicted too.",
    "test": "Read the message on the Pod. It names what ran out.",
    "see": [
      "oomkilled",
      "resource-requests"
    ],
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
    "local": true,
    "from": [
      "devops:eviction"
    ]
  },
  {
    "id": "hpa",
    "term": "Horizontal Pod Autoscaler (HPA)",
    "topic": "k8s",
    "match": [
      "Horizontal Pod Autoscaler",
      "HPA",
      "autoscaler"
    ],
    "short": "Changes the number of Pods by a measured value, such as CPU.",
    "more": "Wanted number = Pods now x value now / target. For a CPU target it needs CPU requests, and metrics-server for the numbers.",
    "ex": "4 Pods at 90% with a target of 60%: 4 x 90 / 60 = 6.",
    "vs": "The HPA adds copies. The VPA makes each one larger.",
    "test": "It shows <unknown>: does every container have a CPU request?",
    "see": [
      "vpa",
      "resource-requests",
      "asg"
    ],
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
    "local": true,
    "from": [
      "devops:hpa"
    ]
  },
  {
    "id": "vpa",
    "term": "Vertical Pod Autoscaler (VPA)",
    "topic": "k8s",
    "match": [
      "Vertical Pod Autoscaler",
      "VPA"
    ],
    "short": "Changes how much CPU and memory each Pod asks for. It is installed separately.",
    "more": "Many teams use it only for advice: it says what a Pod really needs. Changing a Pod can mean restarting it. On Kubernetes 1.33 or later, its InPlaceOrRecreate mode (generally available since VPA 1.6.0) changes a running Pod without a restart when it can, and recreates the Pod when it can't.",
    "ex": "updateMode: \"Off\" gives advice only.",
    "vs": "HPA: more copies. VPA: larger copies. Don't let both act on the same number.",
    "test": "Requests are guesses: let the VPA watch for a week.",
    "see": [
      "hpa",
      "resource-requests"
    ],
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
    "from": [
      "devops:vpa"
    ]
  },
  {
    "id": "taint",
    "term": "Taint and toleration",
    "topic": "k8s",
    "match": [
      "taints and tolerations",
      "untolerated taint",
      "taint",
      "toleration"
    ],
    "short": "A taint on a node keeps Pods away. A toleration on a Pod lets it in.",
    "more": "It only allows. To make a Pod go to a node, you also need a GPU request, a node selector or an affinity rule.",
    "ex": "2 node(s) had untolerated taint(s)",
    "vs": "A taint pushes away, and an affinity pulls.",
    "test": "A GPU job is Pending while the GPU nodes are idle: look for the taint.",
    "see": [
      "pending-pod",
      "daemonset"
    ],
    "topics": [
      "k8s",
      "containers",
      "deploy",
      "deploytrouble"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "less",
      "devops": "less"
    },
    "local": true,
    "from": [
      "devops:taint"
    ]
  },
  {
    "id": "node-drain",
    "term": "Cordon and drain",
    "topic": "k8s",
    "match": [
      "kubectl drain",
      "cordon",
      "drain a node"
    ],
    "short": "Cordon stops new Pods from going to a node. Drain also moves the ones that are there.",
    "more": "Drain respects disruption budgets. So it can wait forever if an app has only one copy and may not lose it.",
    "ex": "kubectl drain NODE --ignore-daemonsets",
    "vs": "Cordon: nothing new comes. Drain: everything leaves, except the Pods of DaemonSets.",
    "test": "A drain hangs: kubectl get pdb -A, and look for 0 allowed disruptions.",
    "see": [
      "pod-disruption-budget",
      "k8s-deployment"
    ],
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
    "from": [
      "devops:node-drain"
    ]
  },
  {
    "id": "sidecar",
    "term": "Sidecar",
    "topic": "k8s",
    "match": [
      "sidecar container",
      "sidecar"
    ],
    "short": "A helper container in the same Pod, for example one that ships the logs.",
    "more": "It shares the network address with the app and can share files. If it is not ready, the whole Pod is not ready.",
    "ex": "A Pod that shows 1/2 has one container that is not ready.",
    "vs": "An init container ends before the app starts. A sidecar keeps running next to it.",
    "test": "Pod shows 1/2: which of the two is it?",
    "see": [
      "pod",
      "init-container"
    ],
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
    "local": true,
    "from": [
      "devops:sidecar"
    ]
  },
  {
    "id": "init-container",
    "term": "Init container",
    "topic": "k8s",
    "match": [
      "init container",
      "Init:CrashLoopBackOff"
    ],
    "short": "A container that has to finish before the app starts, for example to wait for a database.",
    "more": "If it fails, the app never starts, and the status begins with Init:.",
    "ex": "kubectl logs POD -c NAME-OF-INIT",
    "vs": "A sidecar runs beside the app. An init container runs before it.",
    "test": "Init:CrashLoopBackOff: read the log of the init container, and not of the app.",
    "see": [
      "sidecar",
      "crashloopbackoff"
    ],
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
    "from": [
      "devops:init-container"
    ]
  },
  {
    "id": "k8s-rbac",
    "term": "RBAC (Kubernetes)",
    "topic": "k8s",
    "match": [
      "RBAC",
      "RoleBinding",
      "ClusterRole"
    ],
    "short": "The rules for who may do what in a cluster. A role lists the actions, and a binding gives it to somebody.",
    "more": "Forbidden means: we know who you are, and you may not. Unauthorized means: we do not know who you are.",
    "ex": "kubectl auth can-i list pods -n shop --as=system:serviceaccount:shop:deploy",
    "vs": "IAM decides who gets into an EKS cluster. RBAC can decide what they do inside.",
    "test": "Forbidden: read the account name in the message first.",
    "see": [
      "irsa",
      "access-entry",
      "k8s-namespace"
    ],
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
    "local": true,
    "from": [
      "devops:k8s-rbac"
    ]
  },
  {
    "id": "persistent-volume-claim",
    "term": "PersistentVolumeClaim (PVC)",
    "topic": "k8s",
    "match": [
      "PersistentVolumeClaim",
      "persistent volume",
      "PVC"
    ],
    "short": "A Pod's request for a disk. Kubernetes finds or makes one and connects it.",
    "more": "A cloud disk belongs to one zone, so the Pod can run only there. With WaitForFirstConsumer, the disk is made when the first Pod needs it.",
    "ex": "kubectl get pvc",
    "vs": "An emptyDir is gone when the Pod is gone. A claim stays.",
    "test": "Database Pod is Pending after a node died: in which zone is its disk?",
    "see": [
      "statefulset",
      "pending-pod"
    ],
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
    "from": [
      "devops:persistent-volume-claim"
    ]
  },
  {
    "id": "helm-chart",
    "term": "Helm chart",
    "topic": "k8s",
    "match": [
      "Helm chart",
      "chart"
    ],
    "short": "A package of Kubernetes files with blanks that are filled from a list of values.",
    "more": "One chart, and one values file for each environment. helm template shows the result without installing anything.",
    "ex": "helm upgrade --install shop ./chart -f values-prod.yaml",
    "vs": "The chart is the package. A release is one installed copy of it.",
    "test": "A wrong value in the cluster: helm get values RELEASE --all shows what was really used.",
    "see": [
      "helm",
      "helm-release"
    ],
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
    "local": true,
    "from": [
      "devops:helm-chart"
    ]
  },
  {
    "id": "helm-release",
    "term": "Helm release",
    "topic": "k8s",
    "match": [
      "Helm release",
      "helm rollback"
    ],
    "short": "One installed copy of a chart in a cluster, with a numbered history.",
    "more": "helm rollback brings back an older revision and gives it a new number. It brings back the Kubernetes objects, and not the data in a database.",
    "ex": "helm history shop",
    "vs": "A release is what runs. A chart is what you can install.",
    "test": "It says another operation is in progress: an earlier run was cut off.",
    "see": [
      "helm",
      "helm-chart",
      "rollback"
    ],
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
    "from": [
      "devops:helm-release"
    ]
  },
  {
    "id": "gitops",
    "term": "GitOps",
    "topic": "k8s",
    "match": [
      "GitOps",
      "Argo CD"
    ],
    "short": "Git says how the cluster should look, and a program in the cluster pulls the changes and applies them.",
    "more": "So nobody needs a key to the cluster in the pipeline, and changes made by hand show up as drift. Argo CD and Flux are the usual tools.",
    "ex": "Argo CD shows OutOfSync when the cluster differs from Git.",
    "vs": "Push: the pipeline changes the cluster. Pull: the cluster gets its changes.",
    "test": "A change made by hand disappears after some minutes: self-healing is on.",
    "see": [
      "config-drift",
      "helm",
      "iac"
    ],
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
    "from": [
      "devops:gitops"
    ]
  },
  {
    "id": "kube-proxy",
    "term": "kube-proxy",
    "topic": "k8s",
    "match": [
      "kube-proxy",
      "kube proxy"
    ],
    "short": "The program on each node that makes a Service's cluster IP work, by sending traffic for it to one of the Pods behind it.",
    "more": "It watches Services and EndpointSlices and writes rules on the node, with iptables by default, or nftables, which is planned to become the default later. The third mode, ipvs, has been deprecated since 1.35: as of December 2026 it is to be off by default from 1.40 and removed in 1.43. The cluster IP isn't on any machine: the rules catch traffic to it and pick a Pod at random. A headless Service has no cluster IP, so kube-proxy leaves it alone.",
    "ex": "A Service has the cluster IP 10.96.0.15. A request to 10.96.0.15:80 from any node goes to one of its three Pods.",
    "vs": "CoreDNS turns the Service's name into the cluster IP. kube-proxy gets the traffic from that IP to a Pod.",
    "test": "The Service resolves, but nothing answers, and its EndpointSlice is empty: kube-proxy has no Pod to send to, so look at the selector and readiness.",
    "see": [
      "endpointslice"
    ],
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
    "from": [
      "devops:kube-proxy"
    ]
  },
  {
    "id": "k8s-operator",
    "term": "Operator",
    "full": "Kubernetes operator",
    "topic": "k8s",
    "match": [
      "Kubernetes operator",
      "Kubernetes operators",
      "operator pattern"
    ],
    "short": "A program in the cluster that manages an app through a custom resource, doing the steps a person would, such as backups and upgrades.",
    "more": "It's a controller, a loop that watches objects and changes the cluster until it matches them, but for a kind of object you add yourself. You write what you want, such as a database with three copies, and the operator creates it, backs it up and upgrades it.",
    "ex": "You apply a resource of kind PostgresCluster with three instances, and the operator makes the StatefulSet, the Services and the backup jobs.",
    "vs": "A Helm chart installs an app once per command. An operator keeps watching and acting on it while it runs.",
    "test": "Say what makes an operator different from the controllers Kubernetes ships with: it acts on a custom resource.",
    "see": [
      "statefulset"
    ],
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
    "from": [
      "devops:k8s-operator"
    ]
  }
]);

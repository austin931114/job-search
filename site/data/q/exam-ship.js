// Quick quiz questions from certification objectives, course topics and the questions that learners ask most, 2026-12-23.
// Docker, Kubernetes, Git and Terraform.
// All original wording. Each fact was checked on the page in s. The ranking behind the choice: research/59-exam-and-course-questions-2026-12-23.md
window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
    "id": "xship-01",
    "t": "docker",
    "topics": ["docker"],
    "roles": ["support", "devops", "data-ai"],
    "imp": { "support": "more", "devops": "more", "data-ai": "less" },
    "q": "An app in a container connects to `localhost:5432` and gets `Connection refused`. PostgreSQL runs on the same laptop, but outside Docker. Why does it fail?",
    "o": [
      "Docker blocks port 5432 until you open it",
      "PostgreSQL lets in only one client at a time",
      "The container was started without `-p 5432:5432`",
      "`localhost` means the container itself"
    ],
    "a": [3],
    "e": "Each container has its own network, and nothing listens on 5432 in this one. With Docker Desktop, use `host.docker.internal` for the laptop. If the database runs in a container too, put both in one network and use the container's name.",
    "w": [
      "Containers may connect to any port outside by default.",
      "It lets in many, and a full server answers with an error message of its own.",
      "`-p` is for connections that come into the container. This one goes out.",
      ""
    ],
    "s": "https://docs.docker.com/desktop/features/networking/networking-how-tos/",
    "from": ["exam-course-2026-12-23:xship-01"]
  },
  {
    "id": "xship-02",
    "t": "docker",
    "topics": ["docker"],
    "roles": ["support", "devops"],
    "imp": { "support": "more", "devops": "more" },
    "q": "A Dockerfile ends with the two lines below. What does `docker run img --debug` start in the container?",
    "x": "ENTRYPOINT [\"python\", \"app.py\"]\nCMD [\"--port\", \"8080\"]",
    "o": [
      "`--debug`, which ends in an error",
      "`python app.py --port 8080 --debug`",
      "`python app.py --debug`",
      "`python app.py --port 8080`"
    ],
    "a": [2],
    "e": "`ENTRYPOINT` is the fixed part, and `CMD` holds the default arguments. Whatever you write after the name of the image takes the place of `CMD`, so the port is gone.",
    "w": [
      "This would happen if the image had only a `CMD` and no `ENTRYPOINT`.",
      "Your arguments replace `CMD`. They are not added to it.",
      "",
      "This runs when you write nothing after the image."
    ],
    "s": "https://docs.docker.com/reference/dockerfile/",
    "from": ["exam-course-2026-12-23:xship-02"]
  },
  {
    "id": "xship-03",
    "t": "docker",
    "topics": ["docker"],
    "roles": ["support", "devops"],
    "imp": { "support": "more", "devops": "more" },
    "q": "A Dockerfile has the line `EXPOSE 8080`. You start it with `docker run -d img`, and the app runs. Why can't your browser open `http://localhost:8080`?",
    "o": [
      "`EXPOSE` is only a note. `-p 8080:8080` opens the port",
      "`-d` runs the app in the background, without a network",
      "`EXPOSE` needs `/tcp` behind the number to work",
      "The port opens only after the image is built again"
    ],
    "a": [0],
    "e": "`EXPOSE` tells people and tools which port the app uses. Only `-p` (or `-P`) connects a port of the host to the container. In `-p 8080:80`, the first number is the host and the second is the container.",
    "w": [
      "",
      "`-d` only gives you your terminal back. The network is the same.",
      "TCP is the default, and the line still opens nothing.",
      "The image already holds this line. The run command lacks something."
    ],
    "s": "https://docs.docker.com/reference/dockerfile/",
    "from": ["exam-course-2026-12-23:xship-03"]
  },
  {
    "id": "xship-04",
    "t": "docker",
    "topics": ["docker", "linux"],
    "roles": ["support", "devops"],
    "imp": { "support": "less", "devops": "more" },
    "q": "A new colleague gets `permission denied` on the Docker socket of a server. You think of adding them to the group `docker`. What do you have to know first?",
    "o": [
      "Members of this group have rights inside containers only",
      "Members of this group can become root on the server",
      "Members of this group lose their right to use `sudo`",
      "Members of this group can only look at containers"
    ],
    "a": [1],
    "e": "Whoever may talk to the Docker daemon can start a container that mounts the whole disk of the server. So add only people to whom you would also give `sudo`. They have to sign in again before the group counts.",
    "w": [
      "A container can mount folders of the server, so the rights go further.",
      "",
      "One has nothing to do with the other.",
      "They can start, stop and delete all of them."
    ],
    "s": "https://docs.docker.com/engine/install/linux-postinstall/",
    "from": ["exam-course-2026-12-23:xship-04"]
  },
  {
    "id": "xship-05",
    "t": "docker",
    "topics": ["docker"],
    "roles": ["support", "devops"],
    "imp": { "support": "less", "devops": "more" },
    "q": "The image of a small Go service is 1.2 GB, because it holds the compiler and the source code. How do you ship only the finished program?",
    "o": [
      "Save the image with `docker save`, and compress it with `gzip`",
      "Delete the compiler and the source code in a last `RUN` line",
      "List the compiler in `.dockerignore`, so that it stays out",
      "Build in one stage, and copy the program into a small one"
    ],
    "a": [3],
    "e": "This is a multi-stage build: a Dockerfile with several `FROM` lines. Only what you fetch with `COPY --from=build` gets into the last stage. The image is smaller, starts sooner on a new server, and gives attackers less to use.",
    "w": [
      "The file gets smaller for the transport. The image itself doesn't.",
      "The older layers still hold them, so the image stays as large.",
      "That file is about your own folder. The compiler comes with the base image.",
      ""
    ],
    "s": "https://docs.docker.com/build/building/multi-stage/",
    "from": ["exam-course-2026-12-23:xship-05"]
  },
  {
    "id": "xship-06",
    "t": "docker",
    "topics": ["docker"],
    "roles": ["support", "devops"],
    "imp": { "support": "less", "devops": "more" },
    "q": "The Dockerfile has `COPY . .`, and on a fresh build server each `docker build .` spends two minutes on `transferring context: 3.1GB`. The app itself has 20 MB. What do you do?",
    "o": [
      "Move the line `COPY . .` to the end of the Dockerfile",
      "Add `--no-cache`, so that no old layers are loaded",
      "List what the app doesn't need in `.dockerignore`",
      "Split the build into two stages with two `FROM` lines"
    ],
    "a": [2],
    "e": "The build gets the folder that you name after `docker build`, apart from what `.dockerignore` leaves out. The same file also keeps `.env` files with passwords out of the image.",
    "w": [
      "This helps the layer cache. The 3.1 GB are still sent.",
      "Then every step runs again, and the build gets slower.",
      "",
      "The last image gets smaller, but the folder is sent as before."
    ],
    "s": "https://docs.docker.com/build/concepts/context/",
    "from": ["exam-course-2026-12-23:xship-06"]
  },
  {
    "id": "xship-07",
    "t": "k8s",
    "topics": ["k8s"],
    "roles": ["support", "devops"],
    "imp": { "support": "more", "devops": "more" },
    "q": "The pods are ready, and their app listens on port 8080. Each call to the Service `web` ends in `Connection refused`. What has to change?",
    "x": "kind: Service\nspec:\n  selector: { app: web }\n  ports:\n    - port: 80\n      targetPort: 80",
    "o": [
      "`targetPort` has to be 8080, the port of the app",
      "A line `nodePort: 8080` has to be added",
      "The selector has to name the pods one by one",
      "`port` has to be 8080, the port of the app"
    ],
    "a": [0],
    "e": "Clients call the Service on `port`, and the Service passes the call to `targetPort` on a pod. Without `targetPort`, Kubernetes takes the number of `port`. `kubectl get endpointslices` shows the address and port of each pod behind the Service.",
    "w": [
      "",
      "It is for access from outside, over the nodes, and 8080 isn't in its normal range.",
      "It finds pods by their label, and the calls do reach a pod.",
      "`port` is the Service's own number. It can stay 80, so that clients need no port in the address."
    ],
    "s": "https://kubernetes.io/docs/concepts/services-networking/service/",
    "from": ["exam-course-2026-12-23:xship-07"]
  },
  {
    "id": "xship-08",
    "t": "k8s",
    "topics": ["k8s"],
    "roles": ["support", "devops"],
    "imp": { "support": "more", "devops": "more" },
    "q": "You create a Service without a `type`. Pods in the cluster reach it, but a colleague's laptop outside doesn't. Why?",
    "o": [
      "The default type is ExternalName, which is only another DNS name",
      "The default type is ClusterIP, which works only inside the cluster",
      "The default type is NodePort, which needs a rule in the firewall",
      "The default type is LoadBalancer, which needs some minutes to start"
    ],
    "a": [1],
    "e": "Use an Ingress or a Service of the type LoadBalancer for users, and NodePort for tests. For a quick look, `kubectl port-forward svc/web 8080:80` leads one port to your own computer.",
    "w": [
      "It points to a name outside, and it has to be asked for.",
      "",
      "NodePort has to be asked for. It would open a port on every node.",
      "This type has to be asked for too."
    ],
    "s": "https://kubernetes.io/docs/concepts/services-networking/service/",
    "from": ["exam-course-2026-12-23:xship-08"]
  },
  {
    "id": "xship-09",
    "t": "k8s",
    "topics": ["k8s"],
    "roles": ["support", "devops"],
    "imp": { "support": "less", "devops": "more" },
    "q": "In a cluster that you built in your own server room, a Service of the type LoadBalancer has shown `EXTERNAL-IP <pending>` for hours. Why?",
    "o": [
      "Nothing in this cluster can create a load balancer",
      "The pods behind the Service are not ready yet",
      "The Service needs a `nodePort` in its file first",
      "The DNS server has not published the address yet"
    ],
    "a": [0],
    "e": "Kubernetes only asks for one. In the cloud, a controller of the provider creates it and writes the address into the Service. In your own server room, install something that does it, such as MetalLB, or use an Ingress controller with NodePort.",
    "w": [
      "",
      "The address doesn't depend on the pods. It would be there without them.",
      "Kubernetes gives it one by itself.",
      "`<pending>` means that there is no address yet. DNS comes after that."
    ],
    "s": "https://kubernetes.io/docs/concepts/services-networking/service/",
    "from": ["exam-course-2026-12-23:xship-09"]
  },
  {
    "id": "xship-10",
    "t": "k8s",
    "topics": ["k8s"],
    "roles": ["support", "devops"],
    "imp": { "support": "more", "devops": "more" },
    "q": "A pod in the namespace `web` calls `http://orders` and gets `could not resolve host`. The Service `orders` is in the namespace `shop`. Which address works?",
    "o": [
      "`http://orders.web`",
      "`http://orders:shop`",
      "`http://orders.shop`",
      "`http://shop.orders`"
    ],
    "a": [2],
    "e": "A short name is looked up only in the pod's own namespace. For another one, add its name. The full form is `orders.shop.svc.cluster.local`.",
    "w": [
      "This looks in the pod's own namespace again.",
      "Behind the colon belongs a port number.",
      "",
      "The name of the Service comes first, then the namespace."
    ],
    "s": "https://kubernetes.io/docs/concepts/services-networking/dns-pod-service/",
    "from": ["exam-course-2026-12-23:xship-10"]
  },
  {
    "id": "xship-11",
    "t": "k8s",
    "topics": ["k8s"],
    "roles": ["support", "devops"],
    "imp": { "support": "less", "devops": "more" },
    "q": "You deleted a PersistentVolumeClaim an hour ago, and it still shows `Terminating`. Its description has the line `Finalizers: [kubernetes.io/pvc-protection]`. What do you do?",
    "o": [
      "Restart the API server, because it lost the request",
      "Find the pod that still uses the claim, and delete it",
      "Remove the finalizer by hand, because it is a leftover",
      "Delete the claim again, this time with `--force`"
    ],
    "a": [1],
    "e": "A finalizer says: something has to happen before this object may go. This one holds the claim while a pod uses it, so that no data is lost. When the pod is gone, Kubernetes removes the line and the claim. With the reclaim policy `Delete`, the disk and its data go too.",
    "w": [
      "It didn't lose it. `Terminating` shows that the request is known.",
      "",
      "It is there on purpose. Take one away only when you know what it was for, and that this is done.",
      "The first request counts already. Force doesn't take away finalizers."
    ],
    "s": "https://kubernetes.io/docs/concepts/storage/persistent-volumes/",
    "from": ["exam-course-2026-12-23:xship-11"]
  },
  {
    "id": "xship-12",
    "t": "pipetools",
    "topics": ["pipetools"],
    "roles": ["support", "devops", "data-ai"],
    "imp": { "support": "less", "devops": "more", "data-ai": "less" },
    "q": "You add `config.env` to `.gitignore`, but `git status` still lists each change to that file. Why?",
    "o": [
      "`.gitignore` counts only after it has been committed and pushed",
      "`.gitignore` needs the full path, such as `/home/anna/app/config.env`",
      "`.gitignore` works only for folders, not for a single file",
      "`.gitignore` has no effect on a file that Git already tracks"
    ],
    "a": [3],
    "e": "`git rm --cached config.env` ends the tracking: it takes the file out of the next commit and leaves it on your disk. If it held a password, change that password: the old commits still have it.",
    "w": [
      "It counts at once, even before a commit.",
      "A name without a slash fits in every folder of the repository.",
      "It works for both.",
      ""
    ],
    "s": "https://git-scm.com/docs/gitignore",
    "from": ["exam-course-2026-12-23:xship-12"]
  },
  {
    "id": "xship-13",
    "t": "pipetools",
    "topics": ["pipetools"],
    "roles": ["support", "devops", "data-ai"],
    "imp": { "support": "less", "devops": "less", "data-ai": "less" },
    "q": "You want to see what your colleagues pushed to `main`, but your own files must not change yet. What do you run?",
    "o": [
      "`git status`, which asks the server for news",
      "`git fetch`, then `git log HEAD..origin/main`",
      "`git checkout origin/main`, then `git log`",
      "`git pull`, then `git log HEAD..origin/main`"
    ],
    "a": [1],
    "e": "`fetch` downloads the new commits and moves only Git's own copies of the server's branches, such as `origin/main`. `pull` does the same and then merges or rebases your branch, so your files change.",
    "w": [
      "It compares with your last fetch. It doesn't ask the server.",
      "",
      "It switches your files to another state, and an old one, because nothing was fetched.",
      "`pull` also brings the changes into your branch and your files."
    ],
    "s": "https://git-scm.com/docs/git-fetch",
    "from": ["exam-course-2026-12-23:xship-13"]
  },
  {
    "id": "xship-14",
    "t": "pipetools",
    "topics": ["pipetools"],
    "roles": ["support", "devops", "data-ai"],
    "imp": { "support": "less", "devops": "more", "data-ai": "less" },
    "q": "You rebased a branch onto `main`, but two colleagues also work on this branch. Now Git refuses your push. What is the safest way out?",
    "o": [
      "Ask both colleagues to rebase their copies in the same way",
      "Push with `--force`, so that the server has your version",
      "Undo the rebase, and merge `main` into the branch",
      "Delete the branch on the server, and push yours as new"
    ],
    "a": [2],
    "e": "A rebase replaces the old commits by new ones, and your colleagues still build on the old ones. `git reflog` shows the place before the rebase. Rebase work that only you have, and merge on a branch that you share.",
    "w": [
      "Each rebase makes commits of its own, so you would have three histories.",
      "Then your colleagues' work no longer fits, and commits of theirs can get lost.",
      "",
      "This does the same damage as a push with force."
    ],
    "s": "https://git-scm.com/docs/git-rebase",
    "from": ["exam-course-2026-12-23:xship-14"]
  },
  {
    "id": "xship-15",
    "t": "iac",
    "topics": ["iac"],
    "roles": ["support", "devops"],
    "imp": { "support": "more", "devops": "more" },
    "q": "A colleague commits `terraform.tfstate` to Git, so that the whole team has it. What is the biggest problem?",
    "o": [
      "It is too large for a Git repository",
      "It can't be read again after a `git clone`",
      "It can hold passwords and keys in plain text",
      "It has to be written by hand after each merge"
    ],
    "a": [2],
    "e": "Everybody who can read the repository can read them, and old commits keep them. Git also has no lock, so two people can run apply with different copies. Use a remote backend, such as S3 with encryption, versioning and a lock file. Change the secrets that were committed.",
    "w": [
      "A state file is usually small.",
      "It is plain JSON, and Terraform could read it.",
      "",
      "Nobody should write it by hand. Terraform does that at each apply."
    ],
    "s": "https://developer.hashicorp.com/terraform/language/manage-sensitive-data",
    "from": ["exam-course-2026-12-23:xship-15"]
  },
  {
    "id": "xship-16",
    "t": "iac",
    "topics": ["iac"],
    "roles": ["support", "devops"],
    "imp": { "support": "less", "devops": "more" },
    "q": "Your Terraform code needs the ID of a VPC that another team created and looks after. How do you get it without taking over the VPC?",
    "o": [
      "`terraform import`, so that the VPC is in your state",
      "The ID as fixed text, copied from the console",
      "A `data \"aws_vpc\"` block that finds it by its tag",
      "A `resource \"aws_vpc\"` block with the same address range"
    ],
    "a": [2],
    "e": "A data source only reads. Terraform looks the VPC up at each plan, and it never changes or deletes it. A `resource` block says the opposite: this code owns the thing.",
    "w": [
      "Then your code manages it, and `terraform destroy` would try to delete it.",
      "It works until the VPC is replaced or you use another account. Then the ID is wrong, and you learn it only when an apply fails.",
      "",
      "It creates a second VPC."
    ],
    "s": "https://developer.hashicorp.com/terraform/language/data-sources",
    "from": ["exam-course-2026-12-23:xship-16"]
  }
]);

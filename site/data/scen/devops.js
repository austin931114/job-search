// Scenario items for the DevOps role, of several types. Original practice items; basis original marks an item written without a source.
window.SCEN = (window.SCEN || []).concat([
  {
    "id": "dev-dbg-01",
    "type": "debug",
    "roles": [
      "devops"
    ],
    "topics": [
      "k8s"
    ],
    "title": "One Pod can't start on the new node",
    "area": "Kubernetes",
    "scenario": "To save money, the platform team added one node of another type to the cluster. Since then, one of three Pods of the reports service never starts. The other two are fine. The image was built last week on GitHub's standard machine.",
    "exhibit": "$ kubectl get pods -o wide\nNAME               READY   STATUS             NODE\nreports-6f7-2kd8   1/1     Running            node-a\nreports-6f7-9xw4   1/1     Running            node-b\nreports-6f7-h5tq   0/1     ImagePullBackOff   node-new\n\n$ kubectl get nodes -L kubernetes.io/arch\nNAME       STATUS   ARCH\nnode-a     Ready    amd64\nnode-b     Ready    amd64\nnode-new   Ready    arm64\n\n$ kubectl describe pod reports-6f7-h5tq\nFailed to pull image \"registry.example.com/reports:1.9\": ... no match for platform in manifest",
    "options": [
      {
        "t": "The image has no version for arm64. Build it for both types of CPU.",
        "why": "Right. The message says that the image has no version for this type of CPU, and the ARCH column shows the difference. A build with `--platform linux/amd64,linux/arm64` puts both under one tag. Until then, keep these Pods on amd64 nodes."
      },
      {
        "t": "The new node may not pull from the registry. Give it the pull secret.",
        "why": "Wrong. Then the message would say that access was denied. Here the registry answered, and the image has nothing for this CPU."
      },
      {
        "t": "Somebody deleted the tag 1.9 from the registry. Push the image again.",
        "why": "Wrong. For a missing tag, the message says only `not found`, and nothing about a platform. And the other nodes might still run it from their own copy, so the message is what counts."
      },
      {
        "t": "The new node is too small for this Pod. Give it a lower memory request.",
        "why": "Wrong. Then the Pod would be Pending and would have no node. It has one, and it fails while it pulls the image."
      }
    ],
    "a": 0,
    "src": "https://kubernetes.io/docs/concepts/containers/images/",
    "from": [
      "devops:dev-dbg-01"
    ]
  },
  {
    "id": "dev-dbg-02",
    "type": "debug",
    "roles": [
      "devops"
    ],
    "topics": [
      "k8s"
    ],
    "title": "The rollout stops at one of four",
    "area": "Kubernetes",
    "scenario": "A release of the orders API has been running for 8 minutes and doesn't finish. Users notice nothing. The team lead asks if they should delete the old Pods to make room.",
    "exhibit": "# strategy: maxSurge 1, maxUnavailable 0\n\n$ kubectl rollout status deployment/orders\nWaiting for deployment \"orders\" rollout to finish: 1 out of 4 new replicas have been updated...\n\n$ kubectl get pods\nNAME              READY   STATUS    RESTARTS   AGE\norders-old-1a     1/1     Running   0          9d\norders-old-2b     1/1     Running   0          9d\norders-old-3c     1/1     Running   0          9d\norders-old-4d     1/1     Running   0          9d\norders-new-7x     0/1     Running   0          8m\n\n$ kubectl describe pod orders-new-7x\nReadiness probe failed: HTTP probe failed with statuscode: 404\n\n# in the release notes: \"health page moved from /healthz to /health/ready\"",
    "options": [
      {
        "t": "The probe asks for a path that has moved. Go back, and release both changes together.",
        "why": "Right. The app runs, but the page that the probe asks for has moved, so the Pod never becomes ready. Put the new path into the Deployment in the same release as the code. Don't touch the old Pods, because they're the only ones that serve users."
      },
      {
        "t": "There's no room for the new Pods. Delete the old ones, so that the rollout can go on.",
        "why": "Wrong, and it would cause an outage. The rollout isn't waiting for room. It waits for the new Pod to become ready."
      },
      {
        "t": "The probe is too strict for this version. Take it out, so that the rollout can finish.",
        "why": "Wrong. Then every broken version would get traffic at once. The probe did its job here."
      },
      {
        "t": "The new Pod is too slow, so the probe gives up on it. Raise the memory limit.",
        "why": "Wrong. It answers quickly, with 404. A Pod without enough memory would restart."
      }
    ],
    "a": 0,
    "src": "https://kubernetes.io/docs/concepts/configuration/liveness-readiness-startup-probes/",
    "from": [
      "devops:dev-dbg-02"
    ]
  },
  {
    "id": "dev-dbg-03",
    "type": "debug",
    "roles": [
      "devops"
    ],
    "topics": [
      "iac"
    ],
    "title": "Taking one server out of the list",
    "area": "Terraform",
    "scenario": "The team no longer needs the first of three servers. A colleague removed its name from the list and expected `1 to destroy`. The plan says something else, and the other two servers are in use.",
    "exhibit": "variable \"names\" { default = [\"cart\", \"search\"] }   # was [\"old\", \"cart\", \"search\"]\n\nresource \"aws_instance\" \"app\" {\n  count             = length(var.names)\n  availability_zone = local.zones[count.index]\n  tags              = { Name = var.names[count.index] }\n}\n\n# aws_instance.app[0]  ~ tags Name \"old\"  -> \"cart\"\n# aws_instance.app[1]  ~ tags Name \"cart\" -> \"search\"\n# aws_instance.app[2]  - destroy (Name = \"search\")\nPlan: 0 to add, 2 to change, 1 to destroy.",
    "options": [
      {
        "t": "Don't apply. Change to `for_each` with `moved` blocks first, and then remove `old`.",
        "why": "Right. `count` knows the servers by number. `cart` moves from 1 to 0 and `search` from 2 to 1, so the last server goes, and that's the one that runs search. With `for_each`, each server is known by its name. The `moved` blocks connect the old numbers with the new names."
      },
      {
        "t": "Apply it. The tags of two servers change, and the old server goes, as planned.",
        "why": "Wrong. The server that goes is `app[2]`, and that's search, not old."
      },
      {
        "t": "Apply it with `-target=aws_instance.app[0]`, so that only the old server goes.",
        "why": "Wrong. That only gives the old server the name cart. Nothing is removed, and now two servers have the same name."
      },
      {
        "t": "Don't apply yet. Run `terraform refresh`, because the state is out of date.",
        "why": "Wrong. The state is right. The plan follows from the numbers."
      }
    ],
    "a": 0,
    "src": "https://developer.hashicorp.com/terraform/language/v1.10.x/meta-arguments/count",
    "from": [
      "devops:dev-dbg-03"
    ]
  },
  {
    "id": "dev-dbg-04",
    "type": "debug",
    "roles": [
      "devops"
    ],
    "topics": [
      "pipetools"
    ],
    "title": "Green pipeline, old version",
    "area": "GitHub Actions",
    "scenario": "A fix was merged at 10:02. The pipeline is green, and the deploy job says that it's done. Users still see the bug. The team has already merged the same fix a second time, and that didn't help either.",
    "exhibit": "jobs:\n  build:\n    steps:\n      - run: docker build -t registry.example.com/shop:latest .\n      - run: docker push registry.example.com/shop:latest\n  deploy:\n    needs: build\n    steps:\n      - run: kubectl apply -f k8s/deployment.yaml\n\n# log of the deploy job\ndeployment.apps/shop unchanged\n\n$ kubectl get pods\nshop-5c9d-abcd   1/1   Running   0   6d",
    "options": [
      {
        "t": "The tag is always `latest`, so nothing changed for Kubernetes. Use the commit as the tag.",
        "why": "Right. The log says `unchanged`, and the Pod is 6 days old. A new Pod starts only when the template changes. A tag for each commit does that. Also wait for `kubectl rollout status`, so that the job fails if the rollout does."
      },
      {
        "t": "The new image never got to the registry. Run the build job again, and then the deploy job.",
        "why": "Wrong. The build job is green, and the push is part of it. The registry has the new image, but nobody asked for it."
      },
      {
        "t": "The users' browsers show an old copy of the page. Ask them to reload it without the cache.",
        "why": "Wrong. The Pod is 6 days old, so the old version is really running."
      },
      {
        "t": "The deploy job ran before the build was done. Add a pause of two minutes between them.",
        "why": "Wrong. `needs: build` already makes it wait."
      }
    ],
    "a": 0,
    "src": "https://kubernetes.io/docs/concepts/workloads/controllers/deployment/",
    "from": [
      "devops:dev-dbg-04"
    ]
  },
  {
    "id": "dev-dbg-05",
    "type": "debug",
    "roles": [
      "devops"
    ],
    "topics": [
      "docker"
    ],
    "title": "It builds, and then a module is missing",
    "area": "Docker",
    "scenario": "A colleague changed the Dockerfile to a multi-stage build to make the image smaller. The build works, and the image is only 150 MB now. But the container stops at once.",
    "exhibit": "FROM python:3.13-slim AS build\nWORKDIR /app\nCOPY requirements.txt .\nRUN pip install -r requirements.txt\n\nFROM python:3.13-slim\nWORKDIR /app\nCOPY . .\nCMD [\"python\", \"server.py\"]\n\n$ docker logs shop\nModuleNotFoundError: No module named 'flask'",
    "options": [
      {
        "t": "The packages are only in the first stage. Copy them into the last one.",
        "why": "Right. Each `FROM` starts a new stage with only what its own base image has, and only the last stage becomes the image. So copy the packages with `COPY --from=build`, or install them in the last stage."
      },
      {
        "t": "The file `requirements.txt` doesn't list flask. Add it, and build again.",
        "why": "Possible in general, but the build installed the list, and the last stage has no install step at all. So even a complete list wouldn't be in the image."
      },
      {
        "t": "The image is too small to run Python. Use the full base image for both stages.",
        "why": "Wrong. Python runs. It says itself that a module is missing."
      },
      {
        "t": "An old layer is still in the cache. Build again with `--no-cache`.",
        "why": "Wrong. A clean build gives the same result, because the step is missing in the last stage."
      }
    ],
    "a": 0,
    "src": "https://docs.docker.com/build/building/multi-stage/",
    "from": [
      "devops:dev-dbg-05"
    ]
  },
  {
    "id": "dev-dbg-06",
    "type": "debug",
    "roles": [
      "devops"
    ],
    "topics": [
      "sre"
    ],
    "title": "The alert that stayed silent",
    "area": "Monitoring",
    "scenario": "The payment service was down for 40 minutes last night. The team has an alert for errors, but nobody was called. The alert rule has worked before.",
    "exhibit": "- alert: PaymentErrors\n  expr: rate(http_errors_total{service=\"payment\"}[5m])\n        / rate(http_requests_total{service=\"payment\"}[5m]) > 0.02\n  for: 5m\n  labels: { severity: page }\n\n# requests per second, payment\n01:50  42\n02:00  41\n02:05  (no data)\n02:40  (no data)\n02:45  39",
    "options": [
      {
        "t": "The app was gone, so there was no number to compare. Add an alert for missing data.",
        "why": "Right. A rule without data gives no result, and no result rings no bell. An alert on `absent()` or on the target being down catches this, and a check from outside that pays once a minute also catches what happens in front of the app."
      },
      {
        "t": "The limit of 2% is too high for a payment. Set it to 0.5%, so that it rings earlier.",
        "why": "Wrong. There was no number at all, so no limit would have helped."
      },
      {
        "t": "The alert waits for 5 minutes, and that's too long. Take the line with `for` out.",
        "why": "Wrong. 40 minutes are much longer than 5. And without it, short spikes wake people."
      },
      {
        "t": "The person on call slept through it. Let the alert call two people from now on.",
        "why": "Wrong. Nobody was called, because the alert never rang."
      }
    ],
    "a": 0,
    "src": "https://prometheus.io/docs/prometheus/latest/querying/functions/",
    "from": [
      "devops:dev-dbg-06"
    ]
  },
  {
    "id": "dev-rank-01",
    "type": "rank",
    "roles": [
      "support",
      "devops"
    ],
    "topics": [
      "k8s"
    ],
    "title": "Order the checks for a Service that doesn't answer",
    "scenario": "Calls to a Service inside a Kubernetes cluster fail. All Pods show `Running`. Put the checks in the order that finds the fault quickest.",
    "items": [
      {
        "t": "Ask how it fails: name not found, refused, or a timeout.",
        "why": "The kind of failure points to the layer, and it costs nothing."
      },
      {
        "t": "Look at the endpoints: `kubectl describe service`.",
        "why": "One command splits the problem. It lists the ready Pods behind the Service. No address points to the labels or to readiness. Addresses point to the way there."
      },
      {
        "t": "Call one Pod directly on its own address and port.",
        "why": "If the Pod answers, the app is fine and listens on the right address."
      },
      {
        "t": "Compare `targetPort` in the Service with the port of the app.",
        "why": "The Pod is healthy and on the list, so now the way from the Service to it is the suspect."
      },
      {
        "t": "Look for a network policy that blocks the traffic.",
        "why": "Less common, and slower to check, so it comes last."
      }
    ],
    "e": "Go from the cheapest check to the most expensive one, and let each answer cut the problem in half: the error, the list of Pods, the app, the port, the rules.",
    "src": "https://kubernetes.io/docs/tasks/debug/debug-application/debug-service/",
    "from": [
      "devops:dev-rank-01"
    ]
  },
  {
    "id": "dev-rank-02",
    "type": "rank",
    "roles": [
      "support",
      "devops"
    ],
    "topics": [
      "sre",
      "deploy"
    ],
    "title": "Take a bad release back",
    "scenario": "Errors went up right after a release. You're the one who released. Put these steps in order.",
    "items": [
      {
        "t": "Say in the team's channel that errors went up after your release and that you're looking at it.",
        "why": "It takes ten seconds, and nobody else releases into the problem."
      },
      {
        "t": "Go back to the last good version. While that runs, copy the logs of the new one.",
        "why": "It stops the harm, and you don't need the cause for it. The logs may be gone with the Pods, so take them along."
      },
      {
        "t": "Check on the same graph, and with a real request, that users are served again.",
        "why": "A finished rollback only says that the old version runs."
      },
      {
        "t": "Find the cause, and test the fix before the next release.",
        "why": "Now there's time to think."
      },
      {
        "t": "Change one thing in the process, so this mistake is caught earlier next time.",
        "why": "The last step, and the one people skip."
      }
    ],
    "e": "Tell people, stop the harm, prove it, understand it, prevent it. Evidence is worth a copy on the way, but nobody waits for it.",
    "src": "https://sre.google/sre-book/effective-troubleshooting/",
    "from": [
      "devops:dev-rank-02"
    ]
  },
  {
    "id": "dev-j-01",
    "type": "judge",
    "roles": [
      "support",
      "devops"
    ],
    "topics": [
      "k8s",
      "sre"
    ],
    "title": "Double the memory limit?",
    "scenario": "A service is killed with OOMKilled about every six hours. The memory graph climbs in a straight line and starts again after each restart. A teammate says: \"Just double the limit, then it's gone.\" It's Thursday, and the service is important.",
    "options": [
      {
        "t": "Raise the limit for now, say that it only buys time, and write a ticket for the leak.",
        "why": "Best. Users get fewer restarts now, and the real fault has an owner. The straight climb says that memory is never given back, so the graph belongs in the ticket."
      },
      {
        "t": "Double the limit, wait until the restarts stop, and then close the ticket.",
        "why": "The climb goes on. The service then dies every twelve hours, and next time nobody remembers why the limit is so high."
      },
      {
        "t": "Refuse to change the limit, because the real fault is the leak. Find that first.",
        "why": "The diagnosis is right, but users keep getting restarts for days, although a safe stopgap exists."
      },
      {
        "t": "Remove the memory limit, so that Kubernetes can't kill the service anymore.",
        "why": "The worst choice. The service can then use up the whole node and take other services down with it."
      }
    ],
    "best": 0,
    "worst": 3,
    "basis": "original",
    "from": [
      "devops:dev-j-01"
    ]
  },
  {
    "id": "dev-j-02",
    "type": "judge",
    "roles": [
      "support",
      "devops"
    ],
    "topics": [
      "iac"
    ],
    "title": "One destroy in the plan, and the release is in ten minutes",
    "scenario": "You review a Terraform plan ten minutes before a planned release. It says: 3 to add, 1 to change, 1 to destroy. The author writes: \"The destroy is surely just an old thing. Please approve, the customer is waiting.\"",
    "options": [
      {
        "t": "Open the plan and ask what gets destroyed. If nobody can say, release the rest without it.",
        "why": "Best. Reading one line takes a minute. You protect the data, and most of the release still goes out. Tell the customer when the last part follows."
      },
      {
        "t": "Approve it. The author knows this code better than you do, and the customer is waiting.",
        "why": "The worst choice. The word \"surely\" says that nobody has looked. If it's a database, the data is gone."
      },
      {
        "t": "Reject it, and write in the comment that plans with a destroy are never allowed.",
        "why": "Safe, but it helps nobody. A destroy can be right, and the author still doesn't know what to do."
      },
      {
        "t": "Ask in the team's channel if somebody knows what this line means, and wait for an answer.",
        "why": "Better than approving, but the plan already names the resource. Look yourself first."
      }
    ],
    "best": 0,
    "worst": 1,
    "basis": "original",
    "from": [
      "devops:dev-j-02"
    ]
  },
  {
    "id": "dev-des-01",
    "type": "design",
    "roles": [
      "devops"
    ],
    "topics": [
      "pipetools",
      "deploy"
    ],
    "title": "A delivery pipeline for a Python API",
    "area": "CI/CD",
    "scenario": "A team of six has a Python API with a Postgres database. Today, one person builds the image on a laptop and changes the version by hand, about once a week. They want to release several times a day without fear. Users are in the US, and the API runs in containers. Design the pipeline, from the pull request to production. Say what stops a bad change at each step, and how you go back.",
    "minutes": 20,
    "checks": [
      "Asks or states the limits first: team size, what hurts today, how much downtime is allowed, who may release.",
      "Fast checks on every pull request (lint, types, unit tests), with a target such as under 10 minutes, and a rule that main only takes green changes.",
      "One image per commit, tagged with the commit or used by its digest. The same image goes to staging and to production.",
      "Secrets: no keys in the image or in the workflow file. Short-lived access through OIDC, with rights for this one job.",
      "Staging looks like production, and a short test there acts like a user: log in, create, read, delete.",
      "Database changes work with the old and the new version of the code, and run as a step of their own before the new code.",
      "Production gets the change in steps (rolling with readiness, or a canary), with numbers that stop it by itself.",
      "Going back is one step, it's been tried, and it says what happens to the data.",
      "Says how they'll know: errors and slow answers after each release, and who looks.",
      "Names what's left out for now, and why, such as blue/green or a second region."
    ],
    "model": "First I'd ask what hurts most. Releasing by hand once a week, from one laptop, means that nobody dares to change anything. So the goal is small changes that one person can take back.\n\n1. Pull request. Lint, types and unit tests run at once, and I'd aim for under ten minutes. Main only takes green changes with one review.\n2. Build once. After the merge, the pipeline builds one image and tags it with the commit. A scan checks for known problems. This image is the one that goes everywhere.\n3. Staging. It deploys by itself. A short test acts like a user: log in, create an order, read it, delete it.\n4. Database. A change to the tables runs as its own step before the new code, and it has to work with the version that's running now. So we add a column first, and remove the old one some releases later.\n5. Production. A rolling update with a readiness check. For risky changes, a small share of the traffic goes first, and we compare errors and response times with the old version. Over a limit, it stops by itself.\n6. Going back. Deploy the last image again. I'd try that in the first week, on a normal afternoon.\n\nThe pipeline gets short-lived access to the cloud through OIDC, with rights for this one service. After each release, the person who released looks at errors and slow answers for ten minutes.\n\nWhat I'd leave out at first: blue/green, because it doubles the cost, and a second region. For six people, the first four steps bring most of the gain. I'd build them in this order and start with the image that's built only once.",
    "basis": "original",
    "from": [
      "devops:dev-des-01"
    ]
  },
  {
    "id": "dev-des-02",
    "type": "design",
    "roles": [
      "devops"
    ],
    "topics": [
      "sre"
    ],
    "title": "Monitoring for a checkout, from nothing",
    "area": "Monitoring",
    "scenario": "You take over the checkout of an online store. It has about 200,000 orders a month, runs in containers, and calls an outside payment provider. There's no monitoring except a CPU graph. Last month it was broken for three hours before a customer wrote. Say what you measure, which target you set, when somebody is woken up, and what you do in the first week.",
    "minutes": 20,
    "checks": [
      "Starts from the user: what does a working checkout mean, and how fast is fast enough?",
      "Defines an SLI as good requests divided by all requests, and says what counts as good.",
      "Sets a target with a time window, and turns it into minutes or into failed orders.",
      "Covers latency, traffic, errors and saturation, with an example for each.",
      "Splits the errors of the payment provider from the store's own.",
      "Wakes people for symptoms that burn the budget fast, and makes tickets for slow ones.",
      "Has a check from outside that places a test order, so that silence is noticed too.",
      "Says who is called, what they do first, and where the steps are written.",
      "Gives an order for the first week, with the smallest useful step first.",
      "Says what isn't measured yet, or what may be wrong with the target."
    ],
    "model": "I'd start with what a customer wants: the order goes through, and it doesn't take forever. So a good request is one that succeeds in under two seconds. The indicator is good requests divided by all requests.\n\nTarget. I don't know yet how good we are, so I'd measure for two weeks. My first proposal would be 99.9% over 30 days. With 200,000 orders, that allows 200 failed ones a month, or about 43 minutes of full outage. Then I'd ask the business if that's the right number.\n\nWhat I measure. Latency: the slowest 1%, and not only the average. Traffic: orders per minute, because a sudden drop is a sign too. Errors: failed orders, with the provider's errors apart from ours. Saturation: the database's connections, because I expect them to run out first.\n\nWho's called, and when. If the budget burns so fast that 2% of it goes in an hour, somebody is woken up. If it burns slowly, there's a ticket for the next day. High CPU alone wakes nobody. Each alert says what users feel and links to the first three steps.\n\nThe first week. Day one: a check from outside that places a test order every minute. That alone would have found last month's outage in two minutes. Then the four graphs on one page. Then the first alert, and one practice run with the team.\n\nWhat could be wrong: a test order doesn't cover every way to pay. And if the provider is down, our target suffers too. So I'd show both numbers and decide with the business who owns that part.",
    "src": "https://sre.google/workbook/implementing-slos/",
    "from": [
      "devops:dev-des-02"
    ]
  },
  {
    "id": "dev-des-03",
    "type": "design",
    "roles": [
      "devops"
    ],
    "topics": [
      "deploy",
      "iac"
    ],
    "title": "From one server to something that survives",
    "area": "Reliability",
    "scenario": "A small company runs its shop on one virtual server in AWS. The web app, the database and the uploaded pictures are all on it. Last month it was down for three hours. In spring they expect ten times as many visitors. There are two engineers, and nobody works at night. Say what you'd change, in which order, and why.",
    "minutes": 20,
    "checks": [
      "Asks first: what broke last month, how many requests come in the busiest hour, how long it may be down, how much data may be lost, and what it may cost.",
      "Moves the data off the server first: a managed database, and the pictures into object storage.",
      "Runs at least two copies of the app in two zones, behind a load balancer with a health check.",
      "Makes the copies equal: no sign-ins and no files that live on only one of them.",
      "Says what happens when one copy, one zone, or the database fails.",
      "Knows that a standby database isn't a backup, and plans a restore that has been tried.",
      "Looks for what gets slow first at ten times the load, with a test, and protects the database.",
      "Writes it as code, so that a server can be built again, and releases without an outage.",
      "Measures errors and slow answers from outside, and settles who gets the alert at night.",
      "Gives an order in which every step helps by itself, and says what's left out for now, such as Kubernetes or a second region."
    ],
    "model": "First I'd ask what broke last month. If it was a bad release, a second server wouldn't have helped. Then I'd ask for four numbers: requests in the busiest hour, how long they can be down, how much data they can lose, and the budget. With two people and nobody at night, I'd choose services that somebody else runs.\n\nStep one is the data, because it's the only thing we can't build again. The database moves to a managed one, with a standby in a second zone and automatic backups. The pictures go into object storage. A standby helps when a machine dies. It doesn't help when somebody deletes a table, so we restore a backup once and write down how long it takes.\n\nStep two. Now the server holds nothing important, so we can have two of them, in two zones, behind a load balancer that checks their health. Sign-ins can't live on one machine anymore, so they go into the database or a cache.\n\nStep three is the way we change things. The setup is written in Terraform, and the app is an image. A pipeline starts a new copy first, and then stops an old one, so there are never fewer than two.\n\nStep four is spring. I'd run a load test with ten times the traffic and see what gets slow first. My guess is the database, so I'd look at slow queries, a limit on connections, and a cache for pages that everybody sees. The number of copies grows with the load.\n\nFrom the first day, a check from outside places a test order every few minutes. The order has a mark, so it doesn't touch the stock, the payments or the sales numbers. And the two agree first who gets called at night, or that the shop may stay down until morning.\n\nI'd leave out Kubernetes and a second region. Two people would spend their time on the platform and not on the shop. If they had ten services, or if a whole region wasn't allowed to stop them, I'd think again.",
    "src": "https://docs.aws.amazon.com/wellarchitected/latest/framework/reliability.html",
    "from": [
      "devops:dev-des-03"
    ]
  },
  {
    "id": "dev-des-04",
    "type": "design",
    "roles": [
      "devops"
    ],
    "topics": [
      "pipetools",
      "k8s"
    ],
    "title": "Let 20 teams release without a ticket",
    "area": "Platform",
    "scenario": "You join a platform team of four people. Twenty product teams share one Kubernetes cluster. For every new service they open a ticket, and it takes about a week. Every team builds and releases in its own way. Say what you'd offer them, how you keep it safe, and how you get them to use it.",
    "minutes": 20,
    "checks": [
      "Talks to a few teams first and finds out what takes the week.",
      "Offers one easy way: a template with a Dockerfile, a pipeline, probes, limits and monitoring in it.",
      "Lets teams do it themselves with a pull request or a form, and with checks in place of a ticket.",
      "Keeps the shared pipeline in one place with versions, so that a fix reaches every team without 20 copies.",
      "Separates the teams: a namespace each, rights only there, a quota, and a network policy, so that one team can't use up the cluster or reach every other app.",
      "Has safe defaults, and checks that say what's wrong and how to repair it.",
      "Starts with one or two teams that want it, and keeps a way out for special cases.",
      "Treats the platform like a product: documentation, help, a target of its own, and somebody on call for it.",
      "Measures the result: time to the first release, number of tickets, and how many teams use it.",
      "Names a cost or a risk, such as a template that nobody updates, or a rule that blocks an urgent fix."
    ],
    "model": "I'd start with three teams and one question: what happened in that week? Usually it's waiting, and not work. Say it's two approvals, a namespace that somebody creates by hand, and a pipeline that's copied from another team and then repaired.\n\nSo I'd offer one easy way. A team starts from a template. It has a Dockerfile, a pipeline, probes, limits and a dashboard in it. They open a pull request with the name of the service and the owner. Checks run, and when it's merged, code creates everything the service needs. My target would be a first release on the same day.\n\nTo keep it safe, each team gets its own namespace, rights only in there, a quota, and a network policy. Without one, every Pod can reach every other Pod. The defaults are the safe ones: no root, limits set, images only from our registry. If a check stops something, the message says how to repair it.\n\nThe pipeline lives in one repository, with versions. Teams use it, they don't copy it. They point to a main version, such as v2, so a small repair reaches everybody at the next run. A change that could break something becomes v3, and each team moves when it's ready.\n\nI wouldn't force anybody. Two teams that want it go first, and we repair what annoys them. A team with special needs can do its own thing, and then it also looks after it.\n\nI'd measure three things: the time from the first pull request to the first release, the number of tickets, and how many teams use it. The risk I'd watch is the template. If nobody looks after it, twenty services will start with old settings. So it has an owner, and the platform has a target and somebody on call, like any other product.",
    "src": "https://kubernetes.io/docs/concepts/security/multi-tenancy/",
    "from": [
      "devops:dev-des-04"
    ]
  }
]);

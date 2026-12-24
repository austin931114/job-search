// Containers and pipelines interview guide, part 3: topics on Docker.
(function () {
  var G = window.INTERVIEW.devops;
  G.topics = (G.topics || []).concat([
    { id: "image", group: "docker", imp: "more", title: "Images, layers and the build cache",
      terms: ["image-layer", "build-cache", "multi-stage-build", "image-digest", "dockerfile"],
      why: "More important: Docker images come up in four reported DevOps and platform interviews from 2025 and 2026, at IBM, Siemens, dunnhumby and an unnamed employer, from multi-stage builds to image optimization. 55% of DevOps postings name containers.",
      what: "An image is a stack of read-only layers plus a few settings, such as which command to run. A container is a running copy with a thin writable layer on top. When you build again, Docker reuses the steps up to the first one that changed and runs everything below it. [[d-drv d-cache d-inval]] **Tag or digest:** a tag such as `1.4` is a name that somebody can move to a new image. A digest always means one exact image. [[d-best]]",
      short: "I'd measure first: the build log shows which steps came from the cache, and `docker history` shows which step is big. For the time, I'd copy the package list and install the packages before I copy the code, so a small change doesn't install everything again. For the size, I'd use two stages, so the final slim image takes only the result and leaves the build tools behind.",
      points: ["Measure first: the build log shows which steps used the cache, and `docker history` shows which step is big.", "Copy the package list and install the packages before you copy the code, so a code change reuses the install.", "In a pipeline, each job starts on a new machine with an empty cache, so the cache has to be saved somewhere.", "Use two stages, so the last one starts from a slim image and takes only the result.", "For a machine learning image, check the GPU libraries, because a service that only uses the CPU may not need them."],
      ex: { label: "A Dockerfile in the right order", code: "FROM python:3.13-slim AS build\nWORKDIR /app\nCOPY requirements.txt .\nRUN pip install --no-cache-dir --prefix=/install -r requirements.txt\n\nFROM python:3.13-slim\nWORKDIR /app\nCOPY --from=build /install /usr/local\nCOPY . .\nUSER 1000\nCMD [\"uvicorn\", \"main:app\", \"--host\", \"0.0.0.0\", \"--port\", \"8000\"]",
        note: "The package list is copied and installed before the code, so a change in the code doesn't install every package again. The second stage leaves the build leftovers behind. [[d-opt d-multi]]" },
      breaks: [
        "**Slow builds.** `COPY . .` stands above the install step, so any changed file runs the install again. [[d-opt]]",
        "**Huge images.** Build tools stay in the last stage, or files are deleted in a later step. A deleted file is still in the earlier layer. [[d-multi d-drv]]",
        "**Old packages.** `RUN apt-get update` can reuse a result from months ago, because Docker compares the text of the command and doesn't look for newer packages. [[d-inval]]",
        "**A leaked key.** A key that was copied in and deleted two lines later is still in the image. Replace the key, then pass it with a secret mount. [[d-drv d-secrets]]"
      ],
      cmds: [
        { c: "docker history IMAGE", m: "The size of every step, so you see which one is big. [[d-history]]" },
        { c: "docker build --no-cache .", m: "Builds every step again. If it fails now, the cache was hiding a problem. [[d-inval]]" }
      ],
      q: "An image is 3 GB, and every build takes 14 minutes. How do you improve both?",
      a: "I'd measure first. The build log shows which steps came from the cache, and docker history shows which step is big. For the time, I look at the order. Docker reuses steps until the first one that changed, so I copy the package list and install the packages before I copy the code. Then a one-line change doesn't install everything again. In a pipeline there's one more catch: each job starts on a new machine with an empty cache, so the cache has to be saved somewhere. For the size, I'd use two stages. The first one installs or compiles, and the last one starts from a slim image and takes only the result. If it's a machine learning image, I'd also check the GPU libraries, because a service that only uses the CPU may not need them. I use Docker every day, and the order of the steps is the first thing I look at in a Dockerfile.",
      basis: "work", own: "One image you made smaller or faster, with the numbers before and after.", s: "d-history d-opt d-multi g-understand" },

    { id: "dfail", group: "docker", imp: "more", title: "Build and start errors: what the message means",
      terms: ["build-cache", "daemon", "rate-limit", "published-port", "no-space-left"],
      why: "More important: a 2025 interview guide asks why a Pod works on your machine but fails in the cluster, much the same comparison. Troubleshooting is named in 61% of DevOps postings and 93% of support postings, and GitLab's support interview includes live break-fix work on a server.",
      what: "Ask which stage failed. A build error is in the build output. If the container never started, `docker run` itself prints the reason. If it started and died, the reason is in `docker logs`. [[d-exit d-runref]]",
      short: "I'd compare the inputs, because the Dockerfile is the same. The pipeline starts from a clean checkout with an empty cache, maybe on another CPU type. So I suspect a file that isn't in Git, a step my laptop has cached for months, or a package with no ready-made build for that CPU. To test it, I'd clone the repository into a new folder and build with `--no-cache`.",
      points: ["The Dockerfile is the same, so compare the inputs: a clean checkout, an empty cache, and maybe another CPU type.", "Suspect a file that's on the laptop but not in Git, for example because it's in the ignore list.", "Suspect a step that the laptop has cached for months, which hides a command that no longer works.", "Suspect a package that has no ready-made build for the pipeline's CPU type.", "Clone into a new folder and build with `--no-cache`: if that fails too, you can fix it on your own machine."],
      table: { head: ["You see", "It means", "Check first"], rows: [
        ["`failed to compute cache key`, `not found`", "`COPY` can't find the file in the build folder [[d-ctx]]", "The path, the folder you build from, and `.dockerignore`"],
        ["`Cannot connect to the Docker daemon`, or since version 29 also `failed to connect to the docker API`", "The `docker` command can't reach the Docker service [[d-src-req d-src-err]]", "Is it running? Is `DOCKER_HOST` set by mistake?"],
        ["`pull access denied`, or `requested access to the resource is denied`", "Wrong image name, or you aren't logged in [[oci-err]]", "The spelling, then `docker login`"],
        ["`toomanyrequests`", "Docker Hub's pull limit. As of December 2026: 100 pulls per 6 hours without login, 200 with a free account [[d-hub oci-err]]", "Log in, or pull from your own registry"],
        ["`port is already allocated`", "Another container holds that port on the host [[d-src-port]]", "`docker ps`"],
        ["`exec format error`", "The program was built for another CPU type [[man-execve d-plat]]", "`docker image inspect -f '{{.Architecture}}' IMAGE`"],
        ["`no space left on device`", "Images, build cache, volumes or logs filled the disk [[d-df d-log]]", "`docker system df`, then the size of the logs"]
      ] },
      breaks: [
        "**It builds on the laptop and fails in the pipeline.** The pipeline has a clean checkout and no cache. So look for a file that isn't in Git, or an old cached step that hides a broken command.",
        "**It runs on the laptop and stops at once on the server.** An image built on an Apple laptop is for ARM. Most servers need `linux/amd64`. [[d-plat]]"
      ],
      cmds: [
        { c: "docker buildx build --platform linux/amd64 -t REGISTRY/app:TAG --push .", m: "Builds for the server's CPU type and pushes the result. [[d-plat]]" }
      ],
      deep: [
        "**`exec format error` on the right CPU type.** Then the start script has no first line such as `#!/bin/sh`. [[man-execve]]"
      ],
      q: "The same Dockerfile builds on your laptop and fails in the pipeline. What do you compare?",
      a: "I compare the inputs, because the Dockerfile is the same. The pipeline starts from a clean checkout, with an empty cache, and maybe on another CPU type. So I have three suspects. First, a file that's on my laptop but not in Git, for example because it's in the ignore list. Second, a step that's been cached on my laptop for months. The command may be broken by now, and I'd never see it. Third, a package that has no ready-made build for that CPU. To test it, I clone the repository into a new folder and build with no cache. If that fails too, it was never a pipeline problem, and now I can fix it on my own machine, which is much faster. If it works, I compare the build arguments and the CPU type next.",
      basis: "know", c: ["docker build --no-cache ."], s: "d-inval d-plat d-ctx" },

    { id: "dexit", group: "docker", imp: "more", title: "A container that stops: read the exit code",
      terms: ["exit-status", "sigterm", "sigkill", "oomkilled", "restart-policy"],
      why: "More important: PwC (2025) asked what you do when a container starts and exits at once, Siemens (2026) asked you to walk through a container's life, and a 2026 prep guide lists a Pod with exit code 137 among the questions candidates reported for Google SRE.",
      what: "A container lives as long as its main process. When that process ends, the container stops and leaves an exit code. [[d-multisvc d-runref]]",
      short: "It tells me the process was killed: 137 is 128 plus 9, and 9 is the kill signal. It doesn't tell me who sent it. I'd check the `OOMKilled` flag for memory first. If that's false, a common cause is an app that ignores the stop signal, so Docker kills it, on Linux after 10 seconds by default, and in Kubernetes a failed liveness probe is a third case.",
      points: ["137 is 128 plus 9, so the process got the kill signal.", "The code doesn't say who sent the signal.", "Check the `OOMKilled` flag first: if it's true, the container ran out of memory.", "If it's false, think of a stop that took too long, or in Kubernetes a failed liveness probe.", "Save the logs and the flag before you restart anything, because the next start resets the flag."],
      table: { head: ["Code", "Meaning", "Look at"], rows: [
        ["0", "The process finished normally [[d-runref]]", "The start command: was it ever a long-running service, or did the server go to the background?"],
        ["1 or another small number", "The app stopped with its own error [[d-exit]]", "The last lines of `docker logs`"],
        ["125", "Docker itself failed, for example because the port was taken [[d-exit]]", "The message from `docker run`"],
        ["126 or 127", "The command can't be run, or doesn't exist [[d-exit]]", "Execute permission, spelling, base image"],
        ["137", "Killed: 128 + signal 9 [[bash-exit]]", "Memory first, then a stop that took too long [[d-stop]]"],
        ["143", "Asked to stop: 128 + signal 15 [[bash-exit]]", "Who or what stopped it [[d-stop]]"]
      ] },
      breaks: [
        "**A restart policy hides a crash.** `docker ps` says `Up`, but the container started 20 seconds ago. Each start also resets the exit code and the memory flag. [[d-restart d-src-state]]",
        "**`docker stop` always takes 10 seconds.** The app never gets the stop signal, often because a shell script starts it without `exec`. On Linux, Docker waits 10 seconds by default and then kills it, and requests in progress are lost. [[d-stop d-ref]]",
        "**A setting or a password is missing,** so the app stops right at the start. The last log lines say which one."
      ],
      cmds: [
        { c: "docker ps -a", m: "Stopped containers too, with their exit code." },
        { c: "docker inspect -f '{{.State.OOMKilled}} {{.RestartCount}}' NAME", m: "Was it memory, and how often has it restarted? [[d-inspect d-src-api]]" }
      ],
      q: "What does exit code 137 tell you, and what doesn't it tell you?",
      a: "It tells me the process was killed. 137 is 128 plus 9, and 9 is the kill signal. It doesn't tell me who sent the signal. Memory is my first guess, so I check the OOMKilled flag. If it's true, the container ran out of memory, and I compare the highest use with the limit before I raise anything. If it's false, something else killed it. A common case is a normal stop: Docker asks the app to stop, waits 10 seconds by default on Linux, and then kills it. So 137 after every deployment often means that the app ignores the stop signal. In Kubernetes there's a third case, a failed liveness probe. One thing I'd do before I restart anything is save the logs and the flag, because the next start resets the flag.",
      basis: "know", s: "bash-exit d-stop d-src-state k-probes" },

    { id: "dnet", group: "docker", imp: "more", title: "Docker networking: names and ports",
      why: "More important: 53% of DevOps postings name networking in general, and one reported interview, for a junior DevOps job in 2025, asked what Docker Compose is and how it works, a follow-up here. The same checks of port and address come back in Services and DNS: finding a Pod, which is More important.",
      what: "Containers on the same network that you created find each other by name. Containers on the default network don't. From outside, nothing gets in until you publish a port with `-p HOST:CONTAINER`. [[d-bridge d-port]]",
      short: "I'd check three things in order: whether the port is published, which address the app listens on, and whether it answers from inside. `docker ps` shows the published ports, the host port first. If the app listens on 127.0.0.1, only that container can reach it, so I'd change it to 0.0.0.0. If a request inside the container works, the app is fine, and the problem is the port, the address or a cloud firewall.",
      points: ["Check that the port is published: `docker ps` shows the host port first, then the container's port.", "Check the address: an app that listens on 127.0.0.1 can be reached only inside its own container, so it needs 0.0.0.0.", "Run a request inside the container: if that works and the outside doesn't, the app is fine.", "If it fails inside too, stop looking at the network and read the app's log.", "On a cloud server, also check the firewall around it, such as the security group."],
      breaks: [
        "**The app listens on `127.0.0.1`.** Inside a container, that means only this container can reach it. It has to listen on `0.0.0.0`. [[k-podapi man-netns]]",
        "**`EXPOSE` was taken for a published port.** It's only a note in the Dockerfile. [[d-ref]]",
        "**The wrong port between two services.** From one container to another, use the container's port, such as `db:5432`, even when the host port is different. [[d-composenet]]",
        "**`localhost` was used for another container.** It means the container itself. With Docker Desktop, the laptop is `host.docker.internal`. [[d-hostint]]",
        "**An open database.** `-p 5432:5432` opens the port on every address of the server, and Ubuntu's `ufw` firewall may not stop it. [[d-port d-pf]]",
        "Two containers want the same port of the machine. Only one can have it. [[aws-networking-networkmode-host]]"
      ],
      cmds: [
        { c: "docker ps", m: "The published ports, for example `0.0.0.0:8080->80/tcp`." },
        { c: "docker network inspect NAME", m: "Which containers are on this network. [[d-net]]" }
      ],
      q: "A container is running, but the browser can't reach it. What do you check?",
      a: "Three things, in this order. First, is the port published? Docker ps shows that, and it's easy to mix up the two numbers. The host port comes first, then the container's port. Second, which address does the app listen on? The log usually says it. If it's 127.0.0.1, only that container can reach it, and I change it to 0.0.0.0. Third, I test from the inside. I run a request in the container itself. If that works and the outside doesn't, the app is fine, and the problem is the port or the address. If it fails inside too, I stop looking at the network and read the app's log. On a cloud server I'd also check the firewall around the server, such as the security group.",
      basis: "know", s: "d-port d-concept d-runref" },

    { id: "dvol", group: "docker", imp: "less", title: "Volumes: where the data lives",
      why: "Less important: 1.5% of DevOps postings name persistent volumes or StatefulSets, and storage is 10% of the CKA exam, its smallest part. Two 2026 interview guides ask about StatefulSets, which build on the same idea, so know the main answer.",
      what: "Files that a container writes are gone when the container is removed. What has to last goes on a volume, which Docker keeps separately. A bind mount is different: it maps a folder of the host into the container, which is handy while you develop. [[d-storage d-vol d-bind]]",
      short: "Most likely the data was never on a volume with a name, so the new container started with an empty folder. I wouldn't clean anything up yet: the Postgres image makes a volume without a name, so the old data is often still on the disk. I'd look inside the volumes that no container uses, then put the data on a named volume and check that it survives a new container.",
      points: ["The data was most likely never on a named volume, so the new container started with an empty folder.", "Don't clean anything up: the Postgres image makes a volume without a name, so the old data may still be there.", "List the volumes that no container uses, and look inside the ones from the right date.", "Put the data on a named volume, then remove the container on purpose and check that the data stays.", "A volume isn't a backup, so a production database needs backups that somebody has restored at least once."],
      breaks: [
        "**The data is gone after an update.** Nobody gave the volume a name. The Postgres image then uses an anonymous volume, so the old data may still be there. [[d-pgimg d-volls]]",
        "**The new files don't show up.** A mounted folder hides what the image has in that place. A volume that was filled by version 1 keeps showing version 1. [[d-vol d-bind]]",
        "**`docker compose down -v`** deletes the named volumes too. Without `-v` they stay. [[d-down]]",
        "**A volume isn't a backup.** It's one copy on one machine."
      ],
      cmds: [
        { c: "docker inspect -f '{{json .Mounts}}' NAME", m: "What is mounted, and where. [[d-vol]]" },
        { c: "docker volume ls -f dangling=true", m: "Volumes that no container uses. Look here for lost data. [[d-volls]]" }
      ],
      q: "A database container was updated, and all its data is gone. What happened?",
      a: "Most likely the data was never on a volume with a name, so the new container started with an empty folder. I wouldn't panic yet, and I wouldn't clean anything up. The Postgres image creates a volume without a name for its data, so the old data is often still on the disk. I'd list the volumes that no container uses, and look inside the ones from the right date. If the old container was only stopped and not removed, its files are still there too. Once the data is back, I'd put the folder on a named volume, remove the container on purpose, start it again, and check that the data is still there. That test takes a minute. And I'd say that a volume isn't a backup. It protects me when the container goes, but not when the disk goes. For a production database I'd want real backups that somebody has restored at least once.",
      next: [
        { q: "What's the difference between a volume and a bind mount?", a: "A volume is storage that Docker keeps separately from the container, and a bind mount maps a folder of the host into it. A bind mount is handy while you develop. [[d-vol d-bind]]" },
        { q: "The new image has new files, but the site still shows the old ones. Why?", a: "A mounted volume hides what the image has in that place, and a volume that was filled by version 1 keeps showing version 1. `docker inspect -f '{{json .Mounts}}' NAME` shows what is mounted, and where. [[d-vol d-bind]]" },
        { q: "Is `docker compose down` safe on a server with a database?", a: "Named volumes stay unless you add `-v`, which deletes them too. But files that only the container wrote are gone with it, so check the mounts first. [[d-down d-storage]]" }
      ],
      basis: "know", s: "d-pgimg d-volls d-storage" },

    { id: "supply", group: "docker", imp: "less", title: "Image security: scan, list, sign",
      why: "Less important: about 8% of DevOps postings name a container registry, image builds or image scans (17% in Northern Virginia). Walmart's first DevOps round in 2024 covered Docker and security, and a 2026 interview guide for Fannie Mae asks how you build security into CI/CD.",
      what: "Four habits cover most of it. **Scan** the image for packages with known security problems. **Keep it small:** minimal images leave out the shell and the package manager. **List** what's inside in an SBOM (software bill of materials). **Sign** it, so others can check who built it and that nobody changed it. [[a-ecrscan d-dhi d-sbom sig-over]]",
      short: "I'd sort them, not fix 200 things one by one: which are serious, which have a fix, and which are in code we use. Often most of them come from the base image, so updating it or moving to a smaller one removes a large part in one step. Then I'd rebuild, test and scan again, write down why we accept the rest, and in the pipeline block only serious problems that have a fix.",
      points: ["Sort them first: which are serious, which have a fix, and which are in code you really use.", "Update the base image or move to a smaller one, because most of the problems often come from there.", "For the ones that stay, write down why you accept them and when you look again.", "In the pipeline, block only serious problems that have a fix, or people start to ignore the scanner.", "Keep scanning images that are already running, because the list of known problems grows while the image stays the same."],
      breaks: [
        "**Scanned once, then forgotten.** New problems are found every week in old packages. ECR's enhanced scanning keeps checking the images you've already pushed. [[a-ecrscan]]",
        "**Signed, but nobody checks.** A signature or an attestation (a signed statement about how something was built) helps only if someone verifies it before it runs. [[g-attest]]",
        "**Runs as root.** Set `USER` in the Dockerfile. In Kubernetes, also set `allowPrivilegeEscalation: false`, because it's allowed when you say nothing. [[d-best k-secctx]]"
      ],
      cmds: [
        { c: "docker scout cves IMAGE", m: "Known security problems in the image's packages. [[d-scout]]" },
        { c: "cosign verify IMAGE --certificate-identity=WHO --certificate-oidc-issuer=ISSUER", m: "Was it signed by the identity you expect? [[sig-verify]]" }
      ],
      q: "A scanner finds 200 problems in an image you ship. What do you do?",
      a: "I wouldn't try to fix 200 things one by one. First I'd sort them. Which ones are serious, which ones have a fix, and which ones are in code we really use? Often most of them come from the base image, so updating it, or moving to a smaller one, removes a large part in one step. A minimal image has no shell and no package manager, so there's less in it that can be wrong. Then I'd rebuild, run the tests, and scan again to compare. For the ones that stay, I'd write down why we accept them and when we look again. After that I'd put the scan in the pipeline. I'd block only serious problems that have a fix, because if every build fails, people start to ignore the scanner. And I'd keep scanning images that are already running, because the list of known problems grows while the image stays the same.",
      next: [
        { q: "Every image is signed. Is that enough?", a: "No, a signature helps only if someone verifies it before the image runs. `cosign verify` checks that it was signed by the identity you expect. [[g-attest sig-verify]]" },
        { q: "The image was clean when you shipped it. Why scan it again?", a: "New problems are found every week in old packages, while the image stays the same. ECR's enhanced scanning, for example, keeps checking the images you've already pushed. [[a-ecrscan]]" },
        { q: "How do you keep the app from running as root?", a: "Set `USER` in the Dockerfile. In Kubernetes, also set `allowPrivilegeEscalation: false`, because it's allowed when you say nothing. [[d-best k-secctx]]" }
      ],
      basis: "know", s: "d-dhi a-ecrscan d-scout" }
  ]);
})();

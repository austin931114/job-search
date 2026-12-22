// Quiz questions, primary topic Docker. Original practice questions written from the source in s.
// Fields: as in the other question files, plus imp (how important the item is for a role: more, less or skip).
window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
    "id": "dkr-01",
    "t": "docker",
    "topics": [
      "docker"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "more"
    },
    "q": "A Dockerfile copies the whole project first and installs the packages after that. Every small change in the code makes the build take 8 minutes. What fixes it?",
    "o": [
      "Copy the package list and install the packages first, then copy the code",
      "Build with `--no-cache`",
      "Put the copy and the install into one `RUN`",
      "Use a faster build machine"
    ],
    "a": [
      0
    ],
    "e": "Docker reuses the steps up to the first one that changed, and runs everything below it again. With the package list copied on its own, a change in the code leaves the install step in the cache.",
    "w": [
      "",
      "That runs every step again, so each build is slow.",
      "Then every change in the code runs the install too.",
      "The same work is still done for every change."
    ],
    "s": "https://docs.docker.com/build/cache/optimize/",
    "from": [
      "devops:dkr-01"
    ]
  },
  {
    "id": "dkr-02",
    "t": "docker",
    "topics": [
      "docker"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "more"
    },
    "q": "A Dockerfile copies in a 400 MB archive, unpacks it, and deletes it in the next step. The image is still 400 MB too big. Why?",
    "o": [
      "The archive is still in the earlier layer. The delete only hides it",
      "Docker keeps deleted files for a day",
      "An image can't be smaller than its base image",
      "The delete failed, because the build runs as root"
    ],
    "a": [
      0
    ],
    "e": "Each step makes a layer, and a later layer can't take anything out of an earlier one. Fetch, unpack and delete in the same step, or use a multi-stage build and copy only the result.",
    "w": [
      "",
      "There's no such waiting time.",
      "The base image isn't the problem. The 400 MB came later.",
      "Root may delete files. The file is gone from view, but its layer is still there."
    ],
    "s": "https://docs.docker.com/engine/storage/drivers/overlayfs-driver/",
    "from": [
      "devops:dkr-02"
    ]
  },
  {
    "id": "dkr-03",
    "t": "docker",
    "topics": [
      "docker"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "more"
    },
    "q": "A container stops with exit code 137, and `docker inspect` shows `OOMKilled: false`. What's the most likely reason?",
    "o": [
      "Something sent it SIGKILL, for example `docker stop` when the waiting time was over",
      "The app finished its work without an error",
      "The start command isn't in the image",
      "It ran out of memory, and Docker shows the wrong value"
    ],
    "a": [
      0
    ],
    "e": "137 is 128 + 9, and signal 9 is SIGKILL. Docker sends it when a container doesn't stop in time, by default after 10 seconds on Linux. A person or another program can send it too.",
    "w": [
      "",
      "That's exit code 0.",
      "That's exit code 127.",
      "Trust the field first, and look for who sent the signal."
    ],
    "s": "https://docs.docker.com/reference/cli/docker/container/stop/",
    "from": [
      "devops:dkr-03"
    ]
  },
  {
    "id": "dkr-04",
    "t": "docker",
    "topics": [
      "docker"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "more"
    },
    "q": "An image built on a new Mac runs there. On the Linux server, the container stops at once with `exec format error`. What's the most likely cause?",
    "o": [
      "The image was built for another type of CPU",
      "The start script has no right to run",
      "The server has too little memory",
      "The image is too old"
    ],
    "a": [
      0
    ],
    "e": "New Macs use ARM, and many servers use x86. Build for the server: `docker buildx build --platform linux/amd64`, or let the pipeline build it. A start script without a first line such as `#!/bin/sh` gives the same message.",
    "w": [
      "",
      "That message is `permission denied`.",
      "Then the kernel would kill it, with exit code 137.",
      "Age doesn't matter. The type of CPU does."
    ],
    "s": "https://docs.docker.com/build/building/multi-platform/",
    "from": [
      "devops:dkr-04"
    ]
  },
  {
    "id": "dkr-05",
    "t": "docker",
    "topics": [
      "docker"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "more"
    },
    "q": "A Postgres container was started without any volume option. Somebody removed it and started a new one, and all tables are gone. Where could the data still be?",
    "o": [
      "In a volume with a random name. The Postgres image asks for one by itself",
      "In another folder of the new container",
      "In the image",
      "Nowhere. Without a volume option, nothing can be left"
    ],
    "a": [
      0
    ],
    "e": "The image declares a volume for its data folder, so Docker makes one with a random name, and it stays when the container is removed. `docker volume ls` shows it. It's gone if somebody used `--rm` or `docker rm -v`, or cleaned up. Next time, give the volume a name.",
    "w": [
      "",
      "The new container starts from the image and never saw the old data.",
      "An image doesn't change when a container writes.",
      "True for many images. This one declares a volume."
    ],
    "s": "https://github.com/docker-library/docs/blob/master/postgres/content.md",
    "from": [
      "devops:dkr-05"
    ]
  },
  {
    "id": "dkr-06",
    "t": "docker",
    "topics": [
      "docker"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "more"
    },
    "q": "Two containers run on one machine, both started with a plain `docker run`. The app can't find the other one under its name, `db`. What's the usual fix?",
    "o": [
      "Put both on a network that you made with `docker network create`",
      "Publish the port of `db` with `-p 5432:5432`",
      "Restart Docker",
      "Write the IP address of `db` into the app"
    ],
    "a": [
      0
    ],
    "e": "Containers find each other by name only on networks that you create. On the default network they can only use addresses, and an address can change at the next start.",
    "w": [
      "",
      "That opens a port on the machine. The name is still unknown.",
      "The default network does the same after a restart.",
      "It works until the container gets another address."
    ],
    "s": "https://docs.docker.com/engine/network/drivers/bridge/",
    "from": [
      "devops:dkr-06"
    ]
  },
  {
    "id": "dkr-07",
    "t": "docker",
    "topics": [
      "docker"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "more"
    },
    "q": "A build needs a token to download a private package. Which way keeps the token out of the image?",
    "o": [
      "`RUN --mount=type=secret,id=token`",
      "`ARG TOKEN`, given with `--build-arg`",
      "`ENV TOKEN`, and `unset TOKEN` in the last step",
      "`COPY token.txt`, and `rm token.txt` two steps later"
    ],
    "a": [
      0
    ],
    "e": "A secret mount exists only while that one step runs. Build arguments and variables stay in the image's history, and a deleted file is still in its earlier layer. If a token has been in an image, replace it.",
    "w": [
      "",
      "`docker history` shows its value.",
      "The value stays in the image's settings. A later step can't take it out.",
      "The file is still in the layer that copied it."
    ],
    "s": "https://docs.docker.com/build/building/secrets/",
    "from": [
      "devops:dkr-07"
    ]
  },
  {
    "id": "dkr-08",
    "t": "docker",
    "topics": [
      "docker"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "more"
    },
    "q": "You start a container with `-p 8080:8000`. Its log says `listening on 127.0.0.1:8000`, and the browser gets no answer. What do you change?",
    "o": [
      "The address that the app listens on, to `0.0.0.0`",
      "The ports, to `-p 8000:8080`",
      "The firewall of the machine",
      "The restart policy"
    ],
    "a": [
      0
    ],
    "e": "Inside a container, `127.0.0.1` is the container itself. Traffic from outside arrives at the container's network address, so the app has to listen on all addresses.",
    "w": [
      "",
      "The order is right: port of the machine first, then port of the container.",
      "The connection gets as far as the container. There, nobody listens on that address.",
      "The container runs. It isn't restarting."
    ],
    "s": "https://man7.org/linux/man-pages/man7/network_namespaces.7.html",
    "from": [
      "devops:dkr-08"
    ]
  },
  {
    "id": "dkr-09",
    "t": "docker",
    "topics": [
      "docker"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "less",
      "devops": "less"
    },
    "q": "Which two features of the Linux kernel turn a normal process into a container?",
    "o": [
      "Namespaces, which limit what it sees, and cgroups, which limit what it can use",
      "A hypervisor and a small guest system",
      "`sudo` and a second root user",
      "A firewall and a swap file"
    ],
    "a": [
      0
    ],
    "e": "A container uses the kernel of its machine. Namespaces give it its own view of process IDs, network and files. Cgroups limit its CPU and memory. That's why it starts faster than a virtual machine.",
    "w": [
      "",
      "Those belong to virtual machines.",
      "They change who you are, and not what a process can see.",
      "A container needs neither of them."
    ],
    "s": "https://docs.docker.com/engine/security/",
    "from": [
      "devops:dkr-09"
    ]
  },
  {
    "id": "dkr-10",
    "t": "docker",
    "topics": [
      "docker"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "less",
      "devops": "less"
    },
    "q": "A server with three containers runs out of disk every two weeks. `docker system df` shows small images, and `/var/lib/docker/containers` is huge. What's growing?",
    "o": [
      "The log files of the containers. Set `max-size` and `max-file`",
      "The build cache",
      "Volumes that nobody uses",
      "Old images"
    ],
    "a": [
      0
    ],
    "e": "The default log driver writes a JSON file for each container and never cuts it. Set both options for each container, or in `/etc/docker/daemon.json` for all new ones.",
    "w": [
      "",
      "`docker system df` would show it.",
      "They'd show up in `docker system df`, and they're in another folder.",
      "They're small here."
    ],
    "s": "https://docs.docker.com/engine/logging/drivers/json-file/",
    "from": [
      "devops:dkr-10"
    ]
  },
  {
    "id": "dkr-11",
    "t": "docker",
    "topics": [
      "docker"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "less",
      "devops": "less"
    },
    "q": "A container runs with `--restart on-failure`. After a reboot of the server, it doesn't come back. Which policy fits a service that should always run, unless somebody has stopped it?",
    "o": [
      "`unless-stopped`",
      "`on-failure:10`",
      "`no`",
      "None, only the option `--rm`"
    ],
    "a": [
      0
    ],
    "e": "`on-failure` only acts when the app ends with an error, and not when Docker starts again. `always` and `unless-stopped` do. The difference: `unless-stopped` leaves a container alone that somebody has stopped.",
    "w": [
      "",
      "It's the same policy with a limit on the number of tries.",
      "That's the default: never start it again.",
      "`--rm` deletes the container when it stops."
    ],
    "s": "https://docs.docker.com/engine/containers/start-containers-automatically/",
    "from": [
      "devops:dkr-11"
    ]
  },
  {
    "id": "dkr-12",
    "t": "docker",
    "topics": [
      "docker"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "less",
      "devops": "less"
    },
    "q": "A container on Alpine Linux stops with `exec /start.sh: no such file or directory`. The file is in the image, and it may be executed. What's missing?",
    "o": [
      "The program named in its first line, such as `/bin/bash`",
      "The `EXPOSE` line",
      "A volume for the script",
      "The network"
    ],
    "a": [
      0
    ],
    "e": "The message is about the program that should run the script. Alpine has `/bin/sh`, but no Bash. Change the first line, or install Bash. Windows line endings in the script cause the same message.",
    "w": [
      "",
      "`EXPOSE` is only a note about ports.",
      "The script is in the image already.",
      "Nothing has been called yet. The start itself failed."
    ],
    "s": "https://man7.org/linux/man-pages/man2/execve.2.html",
    "from": [
      "devops:dkr-12"
    ]
  }
]);

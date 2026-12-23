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
      "Copy the package list first, install the packages, and copy the code after that",
      "Build with `--no-cache`, so that old layers can't get in the way",
      "Put the copy and the install into one step, to save a layer",
      "Use a multi-stage build, and leave the order as it is"
    ],
    "a": [
      0
    ],
    "e": "Docker reuses the steps up to the first one that changed, and runs everything below it again. With the package list copied on its own, a change in the code leaves the install step in the cache.",
    "w": [
      "",
      "That runs every step again, so each build is slow.",
      "Then every change in the code runs the install too.",
      "The image gets smaller, but every change in the code still runs the install."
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
      "The delete only hides it. The earlier layer still has it",
      "The delete ran as root, so the file went to root's trash folder",
      "Docker frees the space only after `docker system prune`",
      "The base image already has that size, so nothing can be saved"
    ],
    "a": [
      0
    ],
    "e": "Each step makes a layer, and a later layer can't take anything out of an earlier one. Fetch, unpack and delete in the same step, or use a multi-stage build and copy only the result.",
    "w": [
      "",
      "There's no trash folder. The file is gone from view, but its layer is still there.",
      "Prune removes images and layers that nobody uses. This layer is part of your image.",
      "The 400 MB came later, with your own step."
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
      "It didn't stop in time after `docker stop`, so it got SIGKILL",
      "The app finished its work and closed itself without an error",
      "The start command isn't in the image, or its path is wrong",
      "It reached its own memory limit, and Docker shows the wrong value"
    ],
    "a": [
      0
    ],
    "e": "137 is 128 + 9, and signal 9 is SIGKILL. Docker sends it when a container doesn't stop in time, by default after 10 seconds on Linux. A person or another program can send it too.",
    "w": [
      "",
      "That's exit code 0.",
      "That's exit code 127.",
      "When the container's own limit is the cause, the field says `true`. Look for who sent the signal."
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
      "The image was built for another type of CPU, such as ARM",
      "The start script has no right to be executed",
      "The server has too little memory for the image",
      "The version of Docker on the server is too old"
    ],
    "a": [
      0
    ],
    "e": "New Macs use ARM, and many servers use x86. Build for the server: `docker buildx build --platform linux/amd64`, or let the pipeline build it. A start script without a first line such as `#!/bin/sh` gives the same message.",
    "w": [
      "",
      "That message is `permission denied`.",
      "Then the kernel would kill it, with exit code 137.",
      "This message comes from the kernel, which can't run the file. Docker's version plays no part."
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
      "In a volume with a random name that Docker made",
      "In the image, because Postgres wrote into its layers",
      "In another folder of the container that runs now",
      "Nowhere. Without a volume option, nothing can be left"
    ],
    "a": [
      0
    ],
    "e": "The image declares a volume for its data folder, so Docker makes one with a random name, and it stays when the container is removed. `docker volume ls` shows it. It's gone if somebody used `--rm` or `docker rm -v`, or cleaned up. Next time, give the volume a name.",
    "w": [
      "",
      "An image doesn't change when a container writes.",
      "The new container starts from the image and never saw the old data.",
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
      "Start both on a network that you created yourself",
      "Publish the port of `db` with `-p 5432:5432`, so that the app sees it",
      "Write the IP address of `db` into the settings of the app",
      "Give the other container its name with `--hostname db`"
    ],
    "a": [
      0
    ],
    "e": "Containers find each other by name only on networks that you create. On the default network they can only use addresses, and an address can change at the next start.",
    "w": [
      "",
      "That opens a port on the machine. The name is still unknown.",
      "It works until the container gets another address.",
      "Only that container itself knows this name."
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
      "The address the app listens on, to `0.0.0.0`",
      "The order of the ports, to `-p 8000:8080`",
      "The firewall, so that it lets port 8000 through",
      "The network, to the one with the name `bridge`"
    ],
    "a": [
      0
    ],
    "e": "Inside a container, `127.0.0.1` is the container itself. Traffic from outside arrives at the container's network address, so the app has to listen on all addresses.",
    "w": [
      "",
      "The order is right: port of the machine first, then port of the container.",
      "The connection gets as far as the container. There, nobody listens on that address.",
      "That's the one it uses by default. The app still wouldn't listen there."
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
      "Namespaces and cgroups",
      "A hypervisor and a guest system",
      "`chroot` and a second root user",
      "Kernel modules and swap space"
    ],
    "a": [
      0
    ],
    "e": "A container uses the kernel of its machine. Namespaces limit what it can see: they give it its own view of process IDs, network and files. Cgroups limit what it can use, such as CPU and memory. That's why it starts faster than a virtual machine.",
    "w": [
      "",
      "Those belong to virtual machines.",
      "`chroot` only changes the top folder. The process still sees all other processes, and nothing limits it.",
      "Neither of them separates one process from the others."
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
      "The log files, because nothing limits their size",
      "The cache of images built on the server",
      "Volumes that no container uses anymore",
      "Files that the apps write into their containers"
    ],
    "a": [
      0
    ],
    "e": "The default log driver writes a JSON file for each container and never cuts it. Set `max-size` and `max-file` for each container, or in `/etc/docker/daemon.json` for all new ones.",
    "w": [
      "",
      "`docker system df` would show it.",
      "They'd show up in `docker system df`, and they're in another folder.",
      "Those are kept in another folder, next to the image layers."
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
      "The program that its first line names, such as `/bin/bash`",
      "The right to execute it, set with `chmod +x`",
      "The folder of the script in the variable `PATH`",
      "A volume that brings the script into the container"
    ],
    "a": [
      0
    ],
    "e": "The message is about the program that should run the script, such as `/bin/bash`. Alpine has `/bin/sh`, but no Bash. Change the first line, or install Bash. Windows line endings in the script cause the same message.",
    "w": [
      "",
      "It may be executed. Without that right, the message is `permission denied`.",
      "The full path is given, so `PATH` isn't used.",
      "The script is in the image already."
    ],
    "s": "https://man7.org/linux/man-pages/man2/execve.2.html",
    "from": [
      "devops:dkr-12"
    ]
  },
  {
    "id": "dkr-13",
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
      "devops": "more"
    },
    "q": "In Compose, the app has `depends_on: [db]`, yet it still fails at start because the database isn't ready. What fixes the start order?",
    "o": [
      "A healthcheck on db, and `condition: service_healthy` under the app's depends_on",
      "A restart policy of `always` on the database",
      "Putting db first in compose.yaml",
      "A user-defined network between the two services"
    ],
    "a": [
      0
    ],
    "e": "Plain depends_on waits only until the database container is running, not until it's ready. With a healthcheck and the condition service_healthy, Compose starts the app once the database reports healthy. The app should still retry, because the database can go away later.",
    "w": [
      "",
      "A restart policy acts after a container stops. It doesn't make the app wait.",
      "The order in the file doesn't decide the start order.",
      "Compose already puts both on one network. Reaching the database isn't the problem."
    ],
    "s": "https://docs.docker.com/compose/how-tos/startup-order/",
    "from": [
      "devops:dkr-13"
    ]
  }
]);

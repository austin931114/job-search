// Term cards, primary topic Docker. Their sources are in the study guide section of the topic.
// Fields: as in the other term files, plus imp (how important the item is for a role: more, less or skip).
window.GLOSSARY = (window.GLOSSARY || []).concat([
  {
    "id": "dockerfile",
    "term": "Dockerfile",
    "topic": "docker",
    "match": [
      "Dockerfile"
    ],
    "short": "The text file with the steps to build an image: start from this, copy that, run this, and how to start the app.",
    "more": "Order matters: put the steps that rarely change at the top, so the build can reuse them.",
    "ex": "FROM python:3.13-slim is the first line of many Python images.",
    "vs": "An image is the result. A Dockerfile is the recipe.",
    "test": "If a build got slow, look for a COPY of all code above the install step.",
    "see": [
      "container-image",
      "build-cache",
      "multi-stage-build"
    ],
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
    "from": [
      "devops:dockerfile"
    ]
  },
  {
    "id": "image-layer",
    "term": "Image layer",
    "topic": "docker",
    "match": [
      "image layer",
      "layer"
    ],
    "short": "The files that one step of a Dockerfile added or changed. An image is a stack of them, and they never change.",
    "more": "A later step can hide a file from an earlier layer, but the file is still in the image. So a deleted password can be read, and a deleted archive still takes space.",
    "ex": "docker history IMAGE shows the size of each step.",
    "vs": "A running container adds one thin layer of its own on top, which goes when the container is removed.",
    "test": "Large image: which step is big, and could it run in an earlier stage?",
    "see": [
      "container-image",
      "dockerfile",
      "build-cache"
    ],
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
    "local": true,
    "from": [
      "devops:image-layer"
    ]
  },
  {
    "id": "build-cache",
    "term": "Build cache",
    "topic": "docker",
    "match": [
      "build cache",
      "Docker cache"
    ],
    "short": "Results of earlier build steps that Docker uses again, up to the first step that changed.",
    "more": "COPY is compared by the content of the files, RUN only by its text. So RUN apt-get update can give you a result from months ago.",
    "ex": "Change one line of code, and everything below COPY . . runs again.",
    "vs": "The image is what you ship. The cache only saves time, and you may delete it.",
    "test": "docker build --no-cache tells you if an old step is hiding a problem.",
    "see": [
      "image-layer",
      "dockerfile"
    ],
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
    "from": [
      "devops:build-cache"
    ]
  },
  {
    "id": "docker-volume",
    "term": "Docker volume",
    "topic": "docker",
    "match": [
      "Docker volume",
      "named volume",
      "anonymous volume",
      "volume"
    ],
    "short": "Storage that Docker keeps outside the container, so the data survives when the container is replaced.",
    "more": "Without one, everything the app writes is lost when the container is removed. Some images ask for a volume by themselves, and Docker then gives it a random name.",
    "ex": "docker run -v pgdata:/var/lib/postgresql/data postgres:17",
    "vs": "A bind mount uses a folder of the machine that you choose. A volume is managed by Docker.",
    "test": "Data gone after an update: docker volume ls, before you clean up anything.",
    "see": [
      "bind-mount",
      "container-image"
    ],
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
    "local": true,
    "from": [
      "devops:docker-volume"
    ]
  },
  {
    "id": "bind-mount",
    "term": "Bind mount",
    "topic": "docker",
    "match": [
      "bind mount"
    ],
    "short": "A folder of the machine that is shown inside a container.",
    "more": "Good for development, because you edit files on your computer and the container sees them at once. It hides whatever the image had in that place.",
    "ex": "docker run -v \"$PWD\":/app myimage",
    "vs": "A volume is managed by Docker. A bind mount depends on the folders of this one machine.",
    "test": "Works on a laptop but not on the server: was a bind mount hiding a file that's missing in the image?",
    "see": [
      "docker-volume"
    ],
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
    "from": [
      "devops:bind-mount"
    ]
  },
  {
    "id": "image-digest",
    "term": "Image digest",
    "topic": "docker",
    "match": [
      "image digest",
      "digest"
    ],
    "short": "The exact fingerprint of an image, such as sha256:9f2c... It always means the same content.",
    "more": "A tag is a name that somebody can move to another image. That's why teams test one image and promote it by its digest.",
    "ex": "shop@sha256:9f2c...",
    "vs": "Tag: easy to read, can move. Digest: hard to read, never moves.",
    "test": "Two servers with the same tag behave differently: compare the digests.",
    "see": [
      "container-image",
      "build-artifact"
    ],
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
    "local": true,
    "from": [
      "devops:image-digest"
    ]
  },
  {
    "id": "docker-compose",
    "term": "Docker Compose",
    "topic": "docker",
    "match": [
      "Docker Compose",
      "Compose file"
    ],
    "short": "A tool and a file format to start several containers together, with their networks and volumes.",
    "more": "Containers of one project find each other by the name of the service. depends_on waits until the other container has started, and not until it is ready, unless you ask for a health check.",
    "ex": "docker compose up -d",
    "vs": "Compose is for one machine. Kubernetes runs containers on many.",
    "test": "App starts before its database is ready: add a health check, and wait for service_healthy.",
    "see": [
      "docker-volume",
      "docker-bridge"
    ],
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
    "from": [
      "devops:docker-compose"
    ]
  },
  {
    "id": "restart-policy",
    "term": "Restart policy",
    "topic": "docker",
    "match": [
      "restart policy",
      "restart policies"
    ],
    "short": "The rule for what Docker does when a container stops: no, on-failure, always or unless-stopped.",
    "more": "on-failure does not start a container after a reboot. always and unless-stopped do.",
    "ex": "docker run --restart unless-stopped myimage",
    "vs": "It repeats a start. It does not fix the reason for a crash.",
    "test": "A service that is gone after a reboot: which policy does it have?",
    "see": [
      "exit-status"
    ],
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
    "from": [
      "devops:restart-policy"
    ]
  }
]);

// Term cards, primary topic GitHub Actions, Jenkins and Git. Their sources are in the study guide section of the topic.
// Fields: as in the other term files, plus imp (how important the item is for a role: more, less or skip).
window.GLOSSARY = (window.GLOSSARY || []).concat([
  {
    "id": "github-actions",
    "term": "GitHub Actions",
    "topic": "pipetools",
    "match": [
      "GitHub Actions"
    ],
    "short": "GitHub's own pipelines. A file in .github/workflows says what starts a run and which jobs it has.",
    "more": "Every job runs on a machine of its own, and GitHub's machines are always fresh. So files have to be handed over as artifacts. Steps in one job share the machine.",
    "ex": "on: push, jobs: test, build, deploy",
    "vs": "A workflow has jobs, a job has steps, and a step runs a command or an action.",
    "test": "A job is skipped: read its if line, and what it needs.",
    "see": [
      "ci-cd",
      "matrix-build",
      "github-oidc"
    ],
    "topics": [
      "pipetools"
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
      "devops:github-actions"
    ]
  },
  {
    "id": "github-oidc",
    "term": "OIDC for pipelines",
    "topic": "pipetools",
    "match": [
      "OIDC",
      "AssumeRoleWithWebIdentity"
    ],
    "short": "A pipeline proves who it is with a short-lived token, and gets access for a short time, on AWS one hour by default. No key is stored.",
    "more": "AWS compares the subject in the token with the role's trust policy: which repository, which branch or environment.",
    "ex": "repo:acme/shop:ref:refs/heads/main for an older repository. A repository created, renamed or transferred after July 15, 2026 has IDs in it: repo:acme@123456/shop@456789:ref:refs/heads/main.",
    "vs": "A stored key works for anyone who finds it, until somebody deletes it. A token runs out by itself.",
    "test": "Not authorized to perform sts:AssumeRoleWithWebIdentity: compare the subject, letter by letter. A renamed repository now has ID numbers in it.",
    "see": [
      "trust-policy",
      "github-actions"
    ],
    "topics": [
      "pipetools"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "less",
      "devops": "more"
    },
    "local": true,
    "from": [
      "devops:github-oidc"
    ]
  },
  {
    "id": "matrix-build",
    "term": "Matrix build",
    "topic": "pipetools",
    "match": [
      "matrix build",
      "build matrix",
      "job matrix"
    ],
    "short": "One job that runs several times with other settings, such as three versions of Python.",
    "more": "By default, GitHub stops the other runs when one fails. Set fail-fast: false to see all results.",
    "ex": "strategy: matrix: python: [3.12, 3.13, 3.14]",
    "vs": "Three copies of a job have to be changed three times. A matrix, once.",
    "test": "Only one of the runs is red: what's special about that version?",
    "see": [
      "github-actions"
    ],
    "topics": [
      "pipetools"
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
      "devops:matrix-build"
    ]
  },
  {
    "id": "concurrency-group",
    "term": "Concurrency group",
    "topic": "pipetools",
    "match": [
      "concurrency group"
    ],
    "short": "A lock for workflows on GitHub: only one run of the group works at a time.",
    "more": "It keeps two deployments from overlapping. It does not promise the order, so the deploy step should check that its commit is still the newest.",
    "ex": "concurrency: deploy-production",
    "vs": "cancel-in-progress stops the older run halfway. That's good for tests and bad for deployments.",
    "test": "The old version came back: did an older run finish last?",
    "see": [
      "github-actions",
      "ci-cd"
    ],
    "topics": [
      "pipetools"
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
      "devops:concurrency-group"
    ]
  },
  {
    "id": "lock-file",
    "term": "Lock file (dependencies)",
    "topic": "pipetools",
    "match": [
      "lock file",
      "package-lock.json",
      "uv.lock"
    ],
    "short": "A file in Git with the exact version of every package, also of the ones your packages need.",
    "more": "It makes today's build the same as yesterday's. Without it, a new release of a package can break a build that nobody touched.",
    "ex": "package-lock.json, uv.lock, .terraform.lock.hcl",
    "vs": "A list such as requests>=2.0 is a wish. A lock file is a fact. Terraform's file covers the providers, and not the modules.",
    "test": "Same commit, other result: did a package change its version?",
    "see": [
      "build-artifact",
      "dependency-scanning"
    ],
    "topics": [
      "pipetools"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "less",
      "devops": "more"
    },
    "local": true,
    "from": [
      "devops:lock-file"
    ]
  },
  {
    "id": "flaky-test",
    "term": "Flaky test",
    "topic": "pipetools",
    "match": [
      "flaky test"
    ],
    "short": "A test that sometimes passes and sometimes fails with the same code.",
    "more": "Usual reasons are time zones, the order of tests, shared data, and a wait that's too short. Running it again until it's green hides real faults.",
    "ex": "It fails only between midnight and 5 a.m. UTC.",
    "vs": "A broken test fails every time.",
    "test": "List the failures by hour, machine and order. Is there a pattern?",
    "see": [
      "ci-cd"
    ],
    "topics": [
      "pipetools"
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
      "devops:flaky-test"
    ]
  },
  {
    "id": "merge-conflict",
    "term": "Merge conflict",
    "topic": "pipetools",
    "match": [
      "merge conflict"
    ],
    "short": "Two people changed the same lines, and Git can't decide. It marks the place and stops.",
    "more": "The upper part is your branch, and the lower part the one you merge in. Keep what's right, remove the three marker lines, then add and commit.",
    "ex": "<<<<<<< HEAD ... ======= ... >>>>>>> feature",
    "vs": "A merge without a conflict can still break the code, if one side renamed something the other side uses.",
    "test": "git merge --abort takes you back to before the merge.",
    "see": [
      "git-revert",
      "merge-request"
    ],
    "topics": [
      "pipetools"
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
      "devops:merge-conflict"
    ]
  },
  {
    "id": "git-reflog",
    "term": "Git reflog",
    "topic": "pipetools",
    "match": [
      "reflog"
    ],
    "short": "Git's own diary on your computer: where each branch was, step by step.",
    "more": "It finds commits that no branch points to anymore, for example after a wrong reset. It can't bring back what was never committed.",
    "ex": "git reflog, then git branch rescue HEAD@{2}",
    "vs": "git log shows the history of the project. The reflog shows your own moves.",
    "test": "Lost commits after reset --hard: look here first.",
    "see": [
      "git-reset",
      "git-revert"
    ],
    "topics": [
      "pipetools"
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
      "devops:git-reflog"
    ]
  },
  {
    "id": "jenkinsfile",
    "term": "Jenkinsfile",
    "topic": "pipetools",
    "match": [
      "Jenkinsfile",
      "Jenkins pipeline"
    ],
    "short": "The file in the repository that describes a Jenkins pipeline: which agent, which stages, which steps.",
    "more": "Its Groovy code runs on the controller. Steps such as sh run on the agent.",
    "ex": "stage('Test') { steps { sh 'pytest' } }",
    "vs": "GitHub Actions uses YAML. The ideas are the same: stages, steps, secrets, results.",
    "test": "Unstable is not failed: the build ended, but tests were red.",
    "see": [
      "jenkins-agent",
      "ci-cd"
    ],
    "topics": [
      "pipetools"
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
      "devops:jenkinsfile"
    ]
  },
  {
    "id": "jenkins-agent",
    "term": "Jenkins controller and agent",
    "topic": "pipetools",
    "match": [
      "Jenkins agent",
      "Jenkins controller",
      "Jenkins executor"
    ],
    "short": "The controller plans the work and shows the page. Agents are the machines that run the builds.",
    "more": "Each agent has a number of executors, which is how many builds it can run at once. Labels say what it can do.",
    "ex": "agent { label 'linux' }",
    "vs": "On GitHub, the word for an agent is runner.",
    "test": "A build waits in the queue: is an agent with that label online and free?",
    "see": [
      "jenkinsfile",
      "runner"
    ],
    "topics": [
      "pipetools"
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
      "devops:jenkins-agent"
    ]
  },
  {
    "id": "ansible",
    "term": "Ansible",
    "topic": "pipetools",
    "match": [
      "Ansible"
    ],
    "short": "A tool that sets up servers over SSH, from a list of tasks called a playbook. Nothing has to be installed on the servers first, except Python.",
    "more": "Most modules check the state and change only what's wrong, so you can run it twice. A plain shell command does not check.",
    "ex": "ansible-playbook site.yml --check --diff",
    "vs": "Terraform makes the server. Ansible sets it up.",
    "test": "One host failed: the others went on, so fix it and run it again with --limit.",
    "see": [
      "iac",
      "ssh",
      "config-drift"
    ],
    "topics": [
      "pipetools"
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
      "devops:ansible"
    ]
  },
  {
    "id": "git-branch",
    "term": "Git branch",
    "topic": "pipetools",
    "match": [
      "Git branch",
      "Git branches",
      "feature branch"
    ],
    "short": "A name that points to one commit, and moves along with each new commit you make on it.",
    "more": "A new branch is cheap, because Git stores only a name and the ID of one commit, and copies no project files. `HEAD` is Git's note of the branch you are on, and `git switch NAME` changes it and updates your files. `git merge NAME` brings the commits of that branch into the current one. Deleting a branch deletes no commits: those that another branch or a tag reaches stay, and the others can be brought back by their ID until Git's cleanup removes them.",
    "ex": "`git switch -c fix-login` creates a branch and moves you to it. After the merge, `git branch -d fix-login` deletes the name. If you deleted it too early with `-D`, Git printed the commit, as in `(was fcffd94)`, and `git branch fix-login fcffd94` brings the branch back.",
    "vs": "A tag points to a commit too, but a tag usually stays there, and the branch you are on moves with each new commit. The branch on the server is separate: `git push origin --delete fix-login` deletes it there.",
    "test": "Git's cleanup deletes only commits that no branch, tag or reflog reaches any more.",
    "see": [
      "merge-conflict",
      "git-reflog",
      "protected-branch",
      "merge-request"
    ],
    "topics": [
      "pipetools"
    ],
    "roles": [
      "support",
      "devops",
      "data-ai"
    ],
    "from": [
      "missing-concepts-2026-12-24:git-branch"
    ],
    "imp": {
      "support": "less",
      "devops": "more",
      "data-ai": "less"
    }
  }
]);

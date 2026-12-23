// Quiz questions, primary topic GitHub Actions, Jenkins and Git. Original practice questions written from the source in s.
// Fields: as in the other question files, plus imp (how important the item is for a role: more, less or skip).
window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
    "id": "pip-01",
    "t": "pipetools",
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
    "q": "Two pull requests are merged two minutes apart. Both deployments are green, but an hour later users see the older version. What happened?",
    "o": [
      "The older run finished last and put its version back",
      "GitHub merged the two pull requests in the wrong order",
      "The newer run was skipped, because one was already active",
      "The browsers still show a page from their own cache"
    ],
    "a": [
      0
    ],
    "e": "Two runs don't wait for each other. A `concurrency` group keeps them from overlapping, and the deploy step should also check that its commit is still the newest on main.",
    "w": [
      "",
      "The order of the merges was right. The order of the deployments wasn't.",
      "It was green, so it ran.",
      "Possible for one user, but not for all of them."
    ],
    "s": "https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/control-workflow-concurrency",
    "from": [
      "devops:pip-01"
    ]
  },
  {
    "id": "pip-02",
    "t": "pipetools",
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
    "q": "A pull request from a fork fails, because the secret `API_TOKEN` is empty. The same workflow works for your own branches. Why?",
    "o": [
      "GitHub doesn't give secrets to runs that come from a fork",
      "The secret has run out, and GitHub deleted it",
      "The name of the secret has a typo in the workflow",
      "The secret needs an approval from an administrator"
    ],
    "a": [
      0
    ],
    "e": "It's a protection. Anyone can open a pull request from a fork, and its code could print the secret. Run the tests that need no secret, and the rest after somebody has looked at the code.",
    "w": [
      "",
      "GitHub's secrets don't run out. If the token in one is too old, the other side refuses it.",
      "Then your own branches would fail too.",
      "Then the job would wait for the approval, and your own branches would wait too."
    ],
    "s": "https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/use-secrets",
    "from": [
      "devops:pip-02"
    ]
  },
  {
    "id": "pip-03",
    "t": "pipetools",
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
    "q": "The build job writes `app.zip`, and the deploy job can't find the file. Why?",
    "o": [
      "Each job runs on a machine of its own, with an empty disk",
      "The path to the file has to start with a slash",
      "The deploy job started before the file was done",
      "The file is in `.gitignore`, so the next job can't see it"
    ],
    "a": [
      0
    ],
    "e": "Jobs don't share a disk. Upload the file as an artifact in the first job, download it in the second, and use `needs` so they run in order.",
    "w": [
      "",
      "The path isn't the problem. The disk is another one.",
      "With `needs`, the second job waits. It still has an empty disk.",
      "Git plays no part here. The file was only on the first machine."
    ],
    "s": "https://docs.github.com/en/actions/tutorials/store-and-share-data",
    "from": [
      "devops:pip-03"
    ]
  },
  {
    "id": "pip-04",
    "t": "pipetools",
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
    "q": "A workflow has the line `uses: someone/tool@main`. What's the risk, and what's the fix?",
    "o": [
      "The code can change any day. Pin the full commit hash",
      "The branch may be deleted one day. Pin a version tag such as `v2`",
      "The newest version may be slower. Keep a copy as a ZIP file",
      "There's none, because an action can't see your secrets"
    ],
    "a": [
      0
    ],
    "e": "A branch or a tag can be moved to other code, and a full commit hash can't. Read the code once, pin the hash, and let a tool suggest updates. GitHub now also has a lockfile for workflows. It does this for every action, also for the ones inside other actions.",
    "w": [
      "",
      "That would only break the build. And a tag can be moved to other code, too.",
      "Speed isn't the risk. Changed code next to your secrets is.",
      "An action runs in your job and can read what the job can read."
    ],
    "s": "https://docs.github.com/en/actions/reference/security/secure-use",
    "from": [
      "devops:pip-04"
    ]
  },
  {
    "id": "pip-05",
    "t": "pipetools",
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
    "q": "A step runs `pytest || true`. The tests fail, and the job is green. Why?",
    "o": [
      "The line as a whole returns 0, so the step passes",
      "pytest doesn't return an error when tests fail",
      "The pipeline looks for the word ERROR in the log",
      "The step runs in the background, so nobody waits for it"
    ],
    "a": [
      0
    ],
    "e": "A step fails when its command returns something other than 0. `|| true` turns every failure into a success. Take it out, and mark a step as optional in the open if you mean it.",
    "w": [
      "",
      "It returns 1 when tests fail. The rest of the line hides it.",
      "It doesn't read the log.",
      "`||` doesn't do that. A single `&` at the end would."
    ],
    "s": "https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax",
    "from": [
      "devops:pip-05"
    ]
  },
  {
    "id": "pip-06",
    "t": "pipetools",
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
    "q": "You merge `feature` into main and see this. Which line comes from main, and what do you do?",
    "x": "<<<<<<< HEAD\ntimeout=30\n=======\ntimeout=60\n>>>>>>> feature",
    "o": [
      "`timeout=30`. Choose the right text, delete the markers, add and commit",
      "`timeout=60`. Choose the right text, delete the markers, add and commit",
      "Both. Leave the markers where they are, so that others can see the conflict",
      "Neither. Start the merge again, and Git takes the newer of the two lines"
    ],
    "a": [
      0
    ],
    "e": "The upper part is the branch you're on, and the lower part is the one you merge in. Often the right answer is neither line alone, so ask the person who made the other change.",
    "w": [
      "",
      "That one comes from `feature`. The steps after it are right.",
      "With the markers in it, the file is broken.",
      "Git stopped because it can't decide. It doesn't go by the time."
    ],
    "s": "https://git-scm.com/docs/gitmergeconflicts",
    "from": [
      "devops:pip-06"
    ]
  },
  {
    "id": "pip-07",
    "t": "pipetools",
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
    "q": "A repository was renamed. Since then, its deployments to AWS fail with `Not authorized to perform sts:AssumeRoleWithWebIdentity`. Where do you look?",
    "o": [
      "At the subject in the trust policy of the role",
      "At the rights that the role has for S3 and ECS",
      "At the age of the access key in the secrets",
      "At the region that's set in the workflow file"
    ],
    "a": [
      0
    ],
    "e": "With OIDC there's no stored key. AWS compares the subject in GitHub's token with the trust policy, and the policy still has the old name of the repository. Since July 2026, a renamed repository also gets ID numbers in its subject. So copy the exact new value, and don't use a wildcard.",
    "w": [
      "",
      "The job never got the role, so its rights don't matter yet.",
      "There's no access key in this setup.",
      "A wrong region gives another error."
    ],
    "s": "https://docs.github.com/en/actions/reference/security/oidc",
    "from": [
      "devops:pip-07"
    ]
  },
  {
    "id": "pip-08",
    "t": "pipetools",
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
    "q": "The cache key in a workflow is always `pip`. After a month, every run still downloads new packages. Why doesn't the cache help?",
    "o": [
      "A saved cache can't be changed, and the key is still the same",
      "The cache is deleted at the end of each run",
      "The cache works only for runs on the main branch",
      "pip looks into its cache only after the lock file has changed"
    ],
    "a": [
      0
    ],
    "e": "Every run gets the cache from the first day. Put a hash of the lock file into the key, so a change in the packages makes a new cache. A second key without the hash gives the run something to start with.",
    "w": [
      "",
      "A cache stays until it isn't used for some days, or until space runs out.",
      "Other branches can use the cache of main too.",
      "pip looks there every time. It just doesn't find the new packages."
    ],
    "s": "https://docs.github.com/en/actions/reference/workflows-and-actions/dependency-caching",
    "from": [
      "devops:pip-08"
    ]
  },
  {
    "id": "pip-09",
    "t": "pipetools",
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
    "q": "A Jenkins build has been waiting in the queue for 30 minutes. The Jenkins page loads fine. What do you check?",
    "o": [
      "If an agent with the job's label is online and free",
      "If the last commit compiles on your own computer",
      "If the tests take too long and should be split up",
      "If the webhook from GitHub gets through to the server"
    ],
    "a": [
      0
    ],
    "e": "A build waits when no agent fits. The agent can be offline, all its executors can be busy, or the label in the job has a typo.",
    "w": [
      "",
      "Nothing has been built yet.",
      "They haven't started.",
      "The build is already in the queue, so Jenkins knows about it."
    ],
    "s": "https://www.jenkins.io/doc/book/using/using-agents/",
    "from": [
      "devops:pip-09"
    ]
  },
  {
    "id": "pip-10",
    "t": "pipetools",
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
    "q": "Where does the code of a Jenkins pipeline run?",
    "o": [
      "The Groovy part on the controller, `sh` steps on the agent",
      "The Groovy part on the agent, `sh` steps on the controller",
      "All of it on the agent that the `agent` line names",
      "All of it on the controller, unless a step uses a container"
    ],
    "a": [
      0
    ],
    "e": "So don't read a large file or loop over thousands of rows in Groovy. That slows down the controller for everybody. Do heavy work in an `sh` step.",
    "w": [
      "",
      "It's the other way round.",
      "The controller runs the pipeline itself and hands out the steps.",
      "The controller should run no builds at all."
    ],
    "s": "https://www.jenkins.io/doc/book/pipeline/pipeline-best-practices/",
    "from": [
      "devops:pip-10"
    ]
  },
  {
    "id": "pip-11",
    "t": "pipetools",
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
    "q": "You ran `git reset --hard HEAD~2` and lost two commits. What brings them back?",
    "o": [
      "A branch from the old place, which `git reflog` shows",
      "`git pull`, because the server always has a copy",
      "`git revert HEAD`, because it undoes the reset",
      "Nothing, because `--hard` deletes commits at once"
    ],
    "a": [
      0
    ],
    "e": "Commits stay in the repository for a while, also when no branch points to them. What you never committed is gone, because `--hard` overwrites your files.",
    "w": [
      "",
      "Only if they had been pushed before.",
      "It undoes the last commit that's left, and not the reset.",
      "Git keeps them for some weeks."
    ],
    "s": "https://git-scm.com/docs/git-reflog",
    "from": [
      "devops:pip-11"
    ]
  }
]);

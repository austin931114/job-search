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
      "GitHub merged them in the wrong order",
      "The browser shows an old page",
      "The newer run was skipped"
    ],
    "a": [
      0
    ],
    "e": "Two runs don't wait for each other. A `concurrency` group keeps them from overlapping, and the deploy step should also check that its commit is still the newest on main.",
    "w": [
      "",
      "The order of the merges was right. The order of the deployments wasn't.",
      "Possible for one user, but not for all of them.",
      "It was green, so it ran."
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
    "q": "A pull request from a fork fails, because the secret `API_TOKEN` is empty. Why?",
    "o": [
      "GitHub doesn't give secrets to runs that come from a fork. That's protection",
      "The secret has run out",
      "The fork has a typo in its workflow",
      "The machine has no internet"
    ],
    "a": [
      0
    ],
    "e": "Anyone can open a pull request from a fork, and its code could print the secret. Run the tests that need no secret, and the rest after somebody has looked at the code.",
    "w": [
      "",
      "A secret that's too old is still there. It's refused by the other side.",
      "The same workflow works for branches in your own repository.",
      "Then more than one step would fail."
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
      "Each job runs on a machine of its own. Hand the file over as an artifact",
      "The path has to start with a slash",
      "The deploy job started one second too early",
      "The file is too large for Git"
    ],
    "a": [
      0
    ],
    "e": "Jobs don't share a disk. Upload the file as an artifact in the first job, download it in the second, and use `needs` so they run in order.",
    "w": [
      "",
      "The path isn't the problem. The disk is another one.",
      "With `needs`, the second job waits. It still has an empty disk.",
      "The file was never in Git."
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
      "The code behind `main` can change any day and runs next to your secrets. Use the full commit hash",
      "The action gets slower with every version. Use a tag",
      "The branch may be deleted. Copy it to a ZIP file",
      "There's no risk, because actions can't see secrets"
    ],
    "a": [
      0
    ],
    "e": "A branch or a tag can be moved to other code, and a full commit hash can't. Read the code once, pin the hash, and let a tool suggest updates. GitHub now also has a lockfile for workflows. It does this for every action, also for the ones inside other actions.",
    "w": [
      "",
      "Speed isn't the risk, and a tag can be moved too.",
      "That would only break the build. Changed code is worse.",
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
      "The result of the line is 0, and that's all the pipeline looks at",
      "pytest never reports failures",
      "The pipeline looks for the word ERROR in the log",
      "Green means that the job has started"
    ],
    "a": [
      0
    ],
    "e": "A step fails when its command returns something other than 0. `|| true` turns every failure into a success. Take it out, and mark a step as optional in the open if you mean it.",
    "w": [
      "",
      "It returns 1 when tests fail. The rest of the line hides it.",
      "It doesn't read the log.",
      "Green means that every step returned 0."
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
      "`timeout=30`. Decide what's right, delete the three marker lines, then add and commit",
      "`timeout=60`. Delete the file and merge again",
      "Both. Push with `--force`",
      "Neither. Git will take the newer one by itself"
    ],
    "a": [
      0
    ],
    "e": "The upper part is the branch you're on, and the lower part is the one you merge in. Often the right answer is neither line alone, so ask the person who made the other change.",
    "w": [
      "",
      "That one comes from `feature`.",
      "The two lines come from the two sides. A forced push solves nothing.",
      "Git stopped because it can't decide."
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
      "At the subject in the role's trust policy. It still has the old name",
      "At the role's rights for S3",
      "At the age of the access key",
      "At the region in the workflow"
    ],
    "a": [
      0
    ],
    "e": "With OIDC there's no stored key. AWS compares the subject in GitHub's token with the trust policy, and the subject contains the name of the repository. Since July 2026, a renamed repository also gets ID numbers in its subject. So copy the exact new value, and don't use a wildcard.",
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
      "A saved cache can't be changed, so every run gets the one from the first day",
      "The cache is deleted after each run",
      "pip can't use a cache",
      "The cache works only on main"
    ],
    "a": [
      0
    ],
    "e": "Put a hash of the lock file into the key, so a change in the packages makes a new cache. A second key without the hash gives the run something to start with.",
    "w": [
      "",
      "A cache stays until it isn't used for some days, or until space runs out.",
      "It can. You save its folder.",
      "Other branches can use the cache of main too."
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
      "If an agent with the label of the job is online and has a free executor",
      "If the last commit compiles",
      "If the tests are too slow",
      "If the browser is up to date"
    ],
    "a": [
      0
    ],
    "e": "A build waits when no agent fits. The agent can be offline, all its executors can be busy, or the label in the job has a typo.",
    "w": [
      "",
      "Nothing has been built yet.",
      "They haven't started.",
      "The page has nothing to do with the queue."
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
      "The Groovy part runs on the controller, and steps such as `sh` run on the agent",
      "All of it runs on the agent",
      "All of it runs on the controller",
      "It runs in the browser of the person who starts it"
    ],
    "a": [
      0
    ],
    "e": "So don't read a large file or loop over thousands of rows in Groovy. That slows down the controller for everybody. Do heavy work in an `sh` step.",
    "w": [
      "",
      "The controller runs the pipeline itself and hands out the steps.",
      "The controller should run no builds at all.",
      "Jenkins does the work on its servers."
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
      "`git reflog` shows where the branch was. Make a branch from that point",
      "`git pull`, in every case",
      "`git revert HEAD`",
      "Nothing. They were deleted at once"
    ],
    "a": [
      0
    ],
    "e": "Commits stay in the repository for a while, also when no branch points to them. What you never committed is gone, because `--hard` overwrites your files.",
    "w": [
      "",
      "Only if they had been pushed before.",
      "That undoes the commit that's left.",
      "Git keeps them for some weeks."
    ],
    "s": "https://git-scm.com/docs/git-reflog",
    "from": [
      "devops:pip-11"
    ]
  }
]);

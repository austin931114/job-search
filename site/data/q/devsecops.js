// Quiz questions, primary topic DevSecOps and CI/CD. Original practice questions written from the source in s.
// Fields: id, t (primary topic), topics, roles, q, x (exhibit), o (options), a (right option indexes), e (explanation),
// w (why each option is wrong, empty for right ones), s (source), from (old track:id of every source question).
window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
    "id": "dso-01",
    "t": "devsecops",
    "topics": [
      "devsecops"
    ],
    "roles": [
      "solutions"
    ],
    "q": "A customer's job has `tags: [docker, gpu]` and has sat in pending for 40 minutes. Their only project runner is online with tags `docker` and `linux`, and it runs other jobs fine. What is the cause?",
    "o": [
      "The runner is busy and will pick the job up when it finishes its queue",
      "The job needs the `needs` keyword before a runner can start it",
      "No runner has every tag the job lists, so no runner can take it",
      "Pending jobs wait for a Maintainer to approve them on project runners"
    ],
    "a": [
      2
    ],
    "e": "A runner takes a job only if it has all of the tags the job lists. This runner lacks `gpu`, so the job waits for a runner that never comes; GitLab drops a job pending with no matching runner after 1 hour. Fix it by adding the tag to a suitable runner or removing it from the job.",
    "w": [
      "A busy runner would still match the tags; this runner does not match, so it will never take the job.",
      "`needs` changes job order inside a pipeline and has nothing to do with runner selection.",
      "",
      "Runners do not wait for a role holder to approve ordinary jobs; only manual jobs wait for a person."
    ],
    "s": "https://docs.gitlab.com/ci/runners/configure_runners/",
    "from": [
      "solutions-prep:dso-01"
    ]
  },
  {
    "id": "dso-02",
    "t": "devsecops",
    "topics": [
      "devsecops"
    ],
    "roles": [
      "solutions"
    ],
    "q": "A deploy job reads `$DEPLOY_TOKEN`. It works in pipelines on `main`, but on the branch `feature/login` the same job fails with an authentication error. The variable is defined once, in project settings. What is the most likely cause?",
    "o": [
      "The variable is marked protected, and `feature/login` is not a protected branch",
      "The variable is masked, and masked values are hidden from jobs on other branches",
      "Project variables apply only to the default branch unless copied to each branch",
      "The runner caches variables from the first branch that used them"
    ],
    "a": [
      0
    ],
    "e": "A protected variable is passed only to pipelines that run on protected branches or protected tags. `main` is protected by default, so the job gets the value there and not on the feature branch. Either protect the branch, unprotect the variable, or keep deploys on protected branches on purpose.",
    "w": [
      "",
      "Masking only replaces the value with `[MASKED]` in job logs; the job still receives it.",
      "Project variables reach every branch unless the protected flag limits them.",
      "Runners do not cache CI/CD variables between pipelines; GitLab sends them with each job."
    ],
    "s": "https://docs.gitlab.com/ci/variables/",
    "from": [
      "solutions-prep:dso-02"
    ]
  },
  {
    "id": "dso-03",
    "t": "devsecops",
    "topics": [
      "devsecops",
      "pipetools"
    ],
    "roles": [
      "solutions",
      "devops"
    ],
    "imp": {
      "devops": "less"
    },
    "q": "A `build` job writes compiled files to `dist/` and lists `dist/` under `cache:paths`. A `test` job in the next stage sometimes finds `dist/` and sometimes does not. What should the customer change?",
    "o": [
      "Raise the cache size limit on the runner",
      "Save `dist/` as `artifacts` in the build job so later stages receive it",
      "Move both jobs into the same stage so they share a disk",
      "Add `when: always` to the cache so it is never skipped"
    ],
    "a": [
      1
    ],
    "e": "Artifacts are stored in GitLab and passed to jobs in later stages of the same pipeline. A cache lives on the runner, is meant for downloaded dependencies, and is an optimization that is not guaranteed to be there. Build outputs that a later job must have belong in artifacts.",
    "w": [
      "Size is not the problem; a cache can be missing whenever the next job lands on a different runner.",
      "",
      "Jobs in the same stage run in parallel, so the test job could start before the build exists.",
      "This changes when the cache is saved, not whether the next job can rely on finding it."
    ],
    "s": "https://docs.gitlab.com/ci/caching/",
    "from": [
      "solutions-prep:dso-03"
    ]
  },
  {
    "id": "dso-04",
    "t": "devsecops",
    "topics": [
      "devsecops",
      "pipetools"
    ],
    "roles": [
      "solutions",
      "devops"
    ],
    "imp": {
      "devops": "less"
    },
    "q": "A team lead says: \"Our merge request pipelines pass, but `main` breaks after merge because someone else merged first.\" They are on Premium. Which pipeline type tests what `main` will look like after the merge?",
    "o": [
      "A branch pipeline on the source branch",
      "A scheduled pipeline on `main` every hour",
      "A multi-project pipeline triggered from `main`",
      "A merged results pipeline"
    ],
    "a": [
      3
    ],
    "e": "A merged results pipeline runs on a temporary commit that combines the source branch with the current target branch, so it catches breakage from changes merged in the meantime. It needs Premium or Ultimate, merge request pipelines in `.gitlab-ci.yml`, and the setting turned on. Merge trains build on it to test queued merge requests against each other.",
    "w": [
      "A branch pipeline tests only the source branch, which is what already passes.",
      "An hourly run finds the break after it reaches `main`, not before the merge.",
      "A multi-project pipeline runs a pipeline in another project; it does not merge the two branches.",
      ""
    ],
    "s": "https://docs.gitlab.com/ci/pipelines/merged_results_pipelines/",
    "from": [
      "solutions-prep:dso-04"
    ]
  },
  {
    "id": "dso-05",
    "t": "devsecops",
    "topics": [
      "devsecops"
    ],
    "roles": [
      "solutions"
    ],
    "q": "A platform team has a monorepo whose `.gitlab-ci.yml` is 3,000 lines. They want the frontend jobs in their own file, run as a separate pipeline in the same project and commit. Which setup fits?",
    "o": [
      "A multi-project pipeline with `trigger:project`",
      "A merge train with merged results enabled",
      "A parent-child pipeline with `trigger:include`",
      "A scheduled pipeline that runs the frontend file nightly"
    ],
    "a": [
      2
    ],
    "e": "A parent-child pipeline starts a child pipeline in the same project, on the same ref and commit, from a config file named with `trigger:include`. A multi-project pipeline uses `trigger:project` to start a pipeline in a different project. Add `strategy: mirror` if the trigger job should show the child pipeline's status.",
    "w": [
      "`trigger:project` starts a pipeline in another project, and the team wants to stay in one project.",
      "A merge train orders merges; it does not split configuration into files.",
      "",
      "A schedule runs on a timer and would not run the frontend jobs on each commit."
    ],
    "s": "https://docs.gitlab.com/ci/pipelines/downstream_pipelines/",
    "from": [
      "solutions-prep:dso-05"
    ]
  },
  {
    "id": "dso-06",
    "t": "devsecops",
    "topics": [
      "devsecops"
    ],
    "roles": [
      "solutions"
    ],
    "q": "A customer tries to save a new CI/CD variable with visibility set to masked. The value is `x9Kp2q`. GitLab refuses to save it. Why?",
    "o": [
      "A masked value must be at least 8 characters long",
      "Masked variables can be created only through the API",
      "A masked value must start with a letter and end with a digit",
      "Masked variables require the Ultimate tier"
    ],
    "a": [
      0
    ],
    "e": "GitLab masks a value only if it is a single line with no spaces, at least 8 characters, and not the same as another variable name. The 6-character value fails the length rule. Masking also is not full protection: output that a process changes, such as escaped characters, can slip past it.",
    "w": [
      "",
      "The variables page in project settings can create masked variables.",
      "GitLab sets no rule about the first or last character of a masked value.",
      "Masking is a basic variable setting, not a feature of a paid tier."
    ],
    "s": "https://docs.gitlab.com/ci/variables/",
    "from": [
      "solutions-prep:dso-06"
    ]
  },
  {
    "id": "dso-07",
    "t": "devsecops",
    "topics": [
      "devsecops"
    ],
    "roles": [
      "solutions"
    ],
    "q": "A Premium customer added the SAST template. The job passes and produces a JSON report, but the security lead asks why no findings appear in the merge request or in a vulnerability report. What is the accurate answer?",
    "o": [
      "SAST needs a deployed application, so it found nothing to scan",
      "Showing new findings in merge requests and managing them in the vulnerability report are Ultimate features",
      "The template must be moved into the `deploy` stage to publish results",
      "Findings appear only after a Maintainer approves the SAST job"
    ],
    "a": [
      1
    ],
    "e": "On Free and Premium, SAST runs open source analyzers and gives a downloadable JSON report. Ultimate adds findings in the merge request and vulnerability management. This is a common upgrade conversation: the scan works on Premium, the workflow around findings is Ultimate.",
    "w": [
      "SAST reads source code and does not need the application running.",
      "",
      "SAST jobs need the `test` stage, and the stage does not control where results display.",
      "Scan jobs do not need a role holder to approve them before results show."
    ],
    "s": "https://docs.gitlab.com/user/application_security/sast/",
    "from": [
      "solutions-prep:dso-07"
    ]
  },
  {
    "id": "dso-08",
    "t": "devsecops",
    "topics": [
      "devsecops"
    ],
    "roles": [
      "solutions"
    ],
    "q": "An Ultimate customer had a cloud access key pushed to a repository last month. They want future pushes that contain a secret rejected before the commit lands in GitLab. What do you recommend, besides rotating the leaked key?",
    "o": [
      "Pipeline secret detection on the default branch",
      "Container scanning on every image build",
      "A protected branch rule on `main`",
      "Secret push protection"
    ],
    "a": [
      3
    ],
    "e": "Secret push protection checks commits at push time and blocks the push when it finds a secret. Pipeline secret detection scans after the commit is already in the repository, so it reports rather than prevents. Any secret that was exposed must be revoked and replaced, because removing it from history does not undo the exposure.",
    "w": [
      "Pipeline secret detection runs after the push, so the secret is already stored by then.",
      "Container scanning looks for known vulnerabilities in image packages, not credentials in commits.",
      "Protecting `main` limits who can push to it, but a secret can still be pushed to any other branch.",
      ""
    ],
    "s": "https://docs.gitlab.com/user/application_security/secret_detection/secret_push_protection/",
    "from": [
      "solutions-prep:dso-08"
    ]
  },
  {
    "id": "dso-09",
    "t": "devsecops",
    "topics": [
      "devsecops"
    ],
    "roles": [
      "solutions"
    ],
    "q": "A prospect wants to test their web app for cross-site scripting by sending real requests to it, the way an attacker would. Which GitLab scanner matches, and what does it need?",
    "o": [
      "SAST, which needs only the repository",
      "Dependency scanning, which needs a lock file",
      "DAST, which needs a running copy of the application to reach",
      "Container scanning, which needs a pushed image"
    ],
    "a": [
      2
    ],
    "e": "DAST runs automated penetration tests against an application while it is running, from the outside in, so it needs a reachable deployed target such as a review app. SAST reads source code without running it. DAST is an Ultimate feature.",
    "w": [
      "SAST reads code without running it, so it does not send requests to the app.",
      "Dependency scanning matches package versions to known advisories; it does not send attack requests.",
      "",
      "Container scanning checks image packages for known vulnerabilities and does not exercise the app."
    ],
    "s": "https://docs.gitlab.com/user/application_security/dast/",
    "from": [
      "solutions-prep:dso-09"
    ]
  },
  {
    "id": "dso-10",
    "t": "devsecops",
    "topics": [
      "devsecops"
    ],
    "roles": [
      "solutions"
    ],
    "q": "An Ultimate customer deploys several times a day, but the DORA deployment frequency chart shows zero. Their deploy job uses `environment: custom-portal`. What should you check first?",
    "o": [
      "Whether the runner that deploys has the `production` tag",
      "Whether the environment is in the production deployment tier",
      "Whether the deploy job saves its output as artifacts",
      "Whether the project uses merged results pipelines"
    ],
    "a": [
      1
    ],
    "e": "GitLab counts deployment frequency from successful deployments to environments in the production tier, or named production or prod. GitLab guesses a tier from the environment name, and `custom-portal` matches no pattern, so it gets the tier `other` and does not count. Setting `environment:deployment_tier: production` on the job fixes the data going forward.",
    "w": [
      "Runner tags pick which runner runs a job and do not mark a deployment as production.",
      "",
      "Artifacts hold job files and are not part of how DORA metrics count deployments.",
      "Merged results pipelines change what is tested before merge, not how deployments are counted."
    ],
    "s": "https://docs.gitlab.com/user/analytics/dora_metrics/",
    "from": [
      "solutions-prep:dso-10"
    ]
  },
  {
    "id": "dso-11",
    "t": "devsecops",
    "topics": [
      "devsecops"
    ],
    "roles": [
      "solutions"
    ],
    "q": "A bank says: \"We want GitLab to run and upgrade it for us, but we cannot share infrastructure with other customers, and our data must stay in one AWS region we pick.\" Which offering fits?",
    "o": [
      "GitLab Dedicated",
      "GitLab.com on the Ultimate tier",
      "GitLab Self-Managed on their own AWS account",
      "GitLab.com with a self-managed runner"
    ],
    "a": [
      0
    ],
    "e": "GitLab Dedicated is a single-tenant SaaS offering that GitLab hosts and maintains, deployed in an AWS region the customer chooses, and it requires Ultimate. GitLab.com is multi-tenant. Self-Managed is single-tenant but the customer runs and upgrades it.",
    "w": [
      "",
      "GitLab.com is multi-tenant on every tier, so the infrastructure is shared.",
      "Self-Managed puts installation and upgrades on the bank, which it does not want.",
      "A self-managed runner isolates job execution only; the GitLab application stays shared."
    ],
    "s": "https://docs.gitlab.com/subscriptions/gitlab_dedicated/",
    "from": [
      "solutions-prep:dso-11"
    ]
  },
  {
    "id": "dso-12",
    "t": "devsecops",
    "topics": [
      "devsecops"
    ],
    "roles": [
      "solutions"
    ],
    "q": "A product manager must create and edit epics, issues, milestones, and iterations, and does not need to push code. Which default role is designed for this?",
    "o": [
      "Guest",
      "Reporter",
      "Developer",
      "Planner"
    ],
    "a": [
      3
    ],
    "e": "As of December 2026, the Planner role, added in GitLab 17.7, is for planning work: it can create, update, and delete epics and manage issues, milestones, and iterations. It is a specialized role and does not include every permission of the roles listed below it. Developer is the first role that can push code, which the manager does not need.",
    "w": [
      "Guest can view and comment on issues and epics but is not meant to manage them.",
      "Reporter can also create and edit epics, but it is built for viewing code and reporting. Planner is the role built for planning, and of these four roles only Planner can delete any epic or issue, not just the ones the user wrote.",
      "Developer grants pushing code, which goes past what the manager needs.",
      ""
    ],
    "s": "https://docs.gitlab.com/user/permissions/",
    "from": [
      "solutions-prep:dso-12"
    ]
  },
  {
    "id": "dso-13",
    "t": "devsecops",
    "topics": [
      "devsecops"
    ],
    "roles": [
      "solutions"
    ],
    "q": "A Premium customer committed `.gitlab/CODEOWNERS` naming `@payments-team` for `/billing/`. Merge requests that change `/billing/` still merge without that team's approval. What is missing?",
    "o": [
      "The file must be named `CODEOWNERS.md`",
      "Each owner must have the Owner role on the project",
      "The target branch must be protected with code owner approval required",
      "Code owners work only on the Ultimate tier"
    ],
    "a": [
      2
    ],
    "e": "A `CODEOWNERS` file shows who owns which paths, but approval is enforced only when the target branch is protected and has code owner approval required. `.gitlab/CODEOWNERS` is a valid location, and the feature is in Premium and Ultimate.",
    "w": [
      "GitLab looks for a file named exactly `CODEOWNERS`, with no extension.",
      "Code owners need permission to approve, not the Owner role.",
      "",
      "Code owners are available on Premium as well as Ultimate."
    ],
    "s": "https://docs.gitlab.com/user/project/codeowners/",
    "from": [
      "solutions-prep:dso-13"
    ]
  },
  {
    "id": "dso-14",
    "t": "devsecops",
    "topics": [
      "devsecops"
    ],
    "roles": [
      "solutions"
    ],
    "q": "An account has 500 billable users and created 12,000 CI builds in the last 28 days. Using the CI adoption measure in GitLab's handbook, how does this account score?",
    "o": [
      "Red, because fewer than half of users ran a pipeline",
      "Yellow, at 24 builds per billable user",
      "Green, because any account above 10,000 builds is adopted",
      "It cannot be scored until 3 months after purchase"
    ],
    "a": [
      1
    ],
    "e": "The handbook scores CI as CI builds in the last 28 days divided by billable users: 2 or fewer is red, above 2 up to 40 is yellow, and above 40 is green. 12,000 divided by 500 is 24, so the account is yellow. Dividing by billable users makes accounts of different sizes comparable.",
    "w": [
      "The CI measure is builds per billable user, not the share of users who ran a pipeline.",
      "",
      "The measure is normalized per billable user, so a raw build count sets no threshold.",
      "The handbook gives a CI adoption timeline of 1 month after license purchase."
    ],
    "s": "https://handbook.gitlab.com/handbook/customer-experience/product-usage-data/use-case-adoption/",
    "from": [
      "solutions-prep:dso-14"
    ]
  }
]);

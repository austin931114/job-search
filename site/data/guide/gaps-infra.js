// Study guide sections for infrastructure and operations topics that the interview cards of 2026-12-23 found missing from the site
// (the "Missing from the site" lists in career-data/interview-prep/ and the three indexes there). Written 2026-12-23; sources, tags and
// what was left out are in research/49-gaps-infra-2026-12-23.md. Every section is data blocks with the same parts in the same order,
// named by each block's part: short, points, who, followups, trap (one block per trap), then deep (what it is, why the job needs it,
// how it works, a worked example, common mistakes, then more parts with their own tier). Sources are the sources list.
// Tags follow the owner's rule of 2026-12-23: More important when a round of an open application tests it or, with thin evidence,
// when an open posting names it; Less important otherwise; Can skip only with evidence. imp and the "who" block give the tag per role.
window.GUIDE = (window.GUIDE || []).concat([
  {
   "id": "ginf-ci",
   "title": "CI services and build machines: CircleCI, Bamboo, and Mac and Windows builds",
   "roles": [
    "support",
    "devops",
    "solutions",
    "data-ai"
   ],
   "topics": [
    "pipetools",
    "devsecops"
   ],
   "imp": {
    "support": "more",
    "devops": "more",
    "solutions": "less",
    "data-ai": "less"
   },
   "order": 75,
   "from": "research/49-gaps-infra-2026-12-23.md#ci",
   "sub": "How CircleCI runs a config, where its jobs run and get their secrets, how to read a red build, iOS signing on a Mac, Bamboo plans and deployment projects, and a .NET build on Windows. For the CircleCI support and Alarm.com DevOps interviews.",
   "when": "About 18 minutes",
   "blocks": [
    {
     "part": "short",
     "h": "Short answer",
     "tier": "more",
     "ask": "How does a CircleCI pipeline run, and how would you find out why a customer's build failed?",
     "p": "CircleCI reads `.circleci/config.yml`. A workflow orders jobs, and each job runs its steps on an executor (a Docker container, a Linux VM, a Mac or a Windows VM) whose resource class sets CPU and memory. Secrets come from project variables or from contexts, which admins can restrict. When a build is red, I find the job and the step that failed, read its exit code and first error, and compare with the last green run."
    },
    {
     "part": "points",
     "h": "Key points",
     "tier": "more",
     "ul": [
      "**Config.** `version: 2.1` adds orbs (shared packages of jobs, commands and executors), reusable commands and parameters. `circleci config validate` checks the file and `circleci config process` prints it with every orb expanded, so a config error shows before any job runs.",
      "**Where a job runs.** The job names `docker`, `machine` or `macos`, or a Windows executor from the Windows orb. Arm has no key of its own: you pick an Arm resource class such as `arm.medium`. Self-hosted runners run jobs on the customer's machines.",
      "**Three ways to keep files.** A cache makes later runs faster and never changes once saved. A workspace hands files to later jobs in the same workflow. An artifact keeps files for people after the job, 30 days by default.",
      "**Secrets.** A context reaches only jobs that name it and pass all its restrictions; otherwise the workflow fails with `Unauthorized`. Builds from forked pull requests get no secrets unless an admin turns that on, which CircleCI's advisory warns against.",
      "**A red build.** Config error or job error? Which step? Exit code 137 usually means memory ran out (the Resources tab shows it). `Too long with no output` means a step printed nothing for 10 minutes. Rerun with SSH to look inside."
     ]
    },
    {
     "part": "who",
     "p": "Who needs this. Cloud support: More important, CircleCI Support Engineer: the job is this product. The posting names CI/CD, self-hosted installs, support bundles, iOS testing and code signing, and Windows, macOS or Arm builds; the card expects a hands-on troubleshooting exercise (candidate reports, not the posting). Chainguard names CI/CD too. DevOps: More important, Alarm.com DevOps Engineer names Jenkins, Bamboo or GitHub Actions, C#, PowerShell and Windows Server (posting); Verisign names Jenkins and Inovalon Azure DevOps. Solutions engineer: Less important, ArmorCode names CI/CD, Jenkins and GitLab, and Chooch names GitHub Actions; no round is known to test a CI service. Data and AI: Less important, Boomi, Sovos and Evio name CI/CD or GitHub Actions; none names CircleCI or Bamboo."
    },
    {
     "part": "followups",
     "h": "Follow-up questions",
     "tier": "more",
     "ul": [
      "**How do CircleCI's words map to GitHub Actions and Jenkins?** Jobs and steps match. Executor plus resource class is `runs-on` or an agent label. An orb is a reusable action or shared library. A context is like organization secrets.",
      "**When does a customer need self-hosted runners?** When jobs must run on their own network or hardware, for example to reach a private database. The runner polls CircleCI over outbound HTTPS, so no inbound rule is needed.",
      "**An iOS build that signed fine for a year fails at signing. First check?** Expiry. A provisioning profile usually lasts a year or less and lists the certificates it accepts. Renew, then update the signing bundle or the fastlane match repository.",
      "**What is CircleCI server, and what do you ask for first?** CircleCI inside the customer's own Kubernetes cluster, with Nomad clients that run the Docker jobs. Ask for the version and a support bundle from `kubectl support-bundle`.",
      "**Will you still meet Bamboo?** Yes. Atlassian says Bamboo Data Center has no 2029 end of life. After March 28, 2029 it needs the Bitbucket Hybrid License, open to existing customers from early 2027.",
      "**How do you build .NET in CI?** `dotnet restore --locked-mode`, `dotnet build --no-restore -c Release`, `dotnet test --no-build -c Release`, `dotnet publish --no-build`. Locked mode fails when packages changed but `packages.lock.json` did not."
     ]
    },
    {
     "part": "trap",
     "h": "Trap",
     "tier": "more",
     "trap": "**Save the build output with `save_cache` so the deploy job can use it.** A cache is only for speed and may be missing. Hand build output to later jobs with `persist_to_workspace` and `attach_workspace`."
    },
    {
     "part": "trap",
     "h": "Trap",
     "tier": "more",
     "trap": "**I changed the dependencies, so the next `save_cache` updates the cache.** A saved cache never changes. Put `{{ checksum \"package-lock.json\" }}` in the key, or raise the prefix from `v1` to `v2`."
    },
    {
     "part": "trap",
     "h": "Trap",
     "tier": "more",
     "trap": "**Exit code 137 means a test failed.** 137 is 128 plus 9: the process was killed, usually because memory ran out. Check the Resources tab and the resource class first."
    },
    {
     "part": "trap",
     "h": "Trap",
     "tier": "more",
     "trap": "**The self-hosted runner needs an inbound port from CircleCI.** It polls CircleCI over outbound HTTPS. Nothing has to reach it from outside."
    },
    {
     "part": "trap",
     "h": "Trap",
     "tier": "more",
     "trap": "**Turn on secrets for forked pull requests so the fork's tests pass.** Then anyone who opens a pull request from a fork can read the project's secrets. Run fork tests without secrets, and deploy after the merge."
    },
    {
     "part": "deep",
     "h": "Deep dive: what it is",
     "tier": "more",
     "p": "CircleCI is a hosted CI/CD service. Each push, schedule or API call starts a pipeline: CircleCI reads `.circleci/config.yml` from the commit and runs its workflows. A workflow is a set of jobs with an order, and a job is a list of steps that run in order on one executor. CircleCI server is the same product installed in a customer's own Kubernetes cluster. Bamboo is Atlassian's self-managed CI/CD server, with plans for builds and deployment projects for releases."
    },
    {
     "part": "deep",
     "h": "Deep dive: why the job needs it",
     "tier": "more",
     "p": "CircleCI's Support Engineer posting names CI/CD, self-hosted installs, support bundles, iOS testing and code signing, and Windows, macOS and Arm builds, and the card expects a hands-on troubleshooting exercise (candidate reports, not the posting). Alarm.com's DevOps posting names Jenkins, Bamboo or GitHub Actions, C#, PowerShell and Windows Server. Pipelines: build, test, release already teaches GitHub Actions and Jenkins; this section maps CircleCI and Bamboo onto it."
    },
    {
     "part": "deep",
     "h": "Deep dive: how it works, step by step",
     "tier": "more",
     "ol": [
      "A push, a schedule or an API call starts a pipeline, with values such as `<< pipeline.git.branch >>` and `<< pipeline.number >>` that the config can read.",
      "CircleCI expands orbs and parameters. If that fails, no job starts; `circleci config validate` and `circleci config process` show the same error on a laptop.",
      "Each workflow schedules its jobs: a job waits for its `requires` list, an approval job (`type: approval`) waits for a person, and a job with a context must first pass the context's restrictions.",
      "The job gets an executor of its resource class: a container, a Linux or Windows VM, a Mac with a chosen Xcode, or a self-hosted runner.",
      "Steps run in order, usually `checkout`, `restore_cache`, `run`, `save_cache`, `store_test_results`, then `persist_to_workspace` or `store_artifacts`.",
      "A step that exits with a code other than 0 fails the job, and later steps are skipped unless they say `when: always` or `when: on_fail`, which is how logs get uploaded from a red run. A step that prints nothing for 10 minutes is stopped; `no_output_timeout` on the step changes the limit.",
      "You can rerun from the failed job, or rerun the job with SSH: the machine waits 10 minutes after the pipeline ends, and a session lasts up to two hours (one hour on the Free plan)."
     ]
    },
    {
     "part": "deep",
     "h": "Deep dive: a worked example, one config: web tests on Linux, a .NET API on Windows, an approval, then a deploy",
     "tier": "more",
     "p": "`test-web` runs in a Node container and caches npm downloads under a key that changes with `package-lock.json`, so a new lock file means a new cache. `build-api` runs on the Windows executor from the Windows orb, where PowerShell is the default shell, and builds the .NET API in four commands. It hands the published files to `deploy` through the workspace, not the cache. `hold` is an approval job, and `deploy` uses the `prod-deploy` context, which an admin restricted to the release team and the main branch. If the person who approves `hold` is not in the release team, `deploy` fails with `Unauthorized` and no secret is exposed."
    },
    {
     "part": "deep",
     "code": "version: 2.1\n\norbs:\n  win: circleci/windows@5.0          # the Windows orb; 5.0 takes patch releases\n\nexecutors:\n  node:\n    docker:\n      - image: cimg/node:24.16.0\n    resource_class: medium\n\njobs:\n  test-web:\n    executor: node\n    steps:\n      - checkout\n      - restore_cache:\n          keys:\n            - npm-v1-{{ checksum \"package-lock.json\" }}\n            - npm-v1-                  # fallback: the newest npm-v1 cache\n      - run: npm ci\n      - save_cache:\n          key: npm-v1-{{ checksum \"package-lock.json\" }}\n          paths:\n            - ~/.npm\n      - run: npm test                  # the test runner writes JUnit XML to reports/\n      - store_test_results:\n          path: reports\n\n  build-api:\n    executor: win/default              # PowerShell is the default shell here\n    steps:\n      - checkout\n      - run: dotnet restore --locked-mode\n      - run: dotnet build --no-restore -c Release\n      - run: dotnet test --no-build -c Release\n      - run: dotnet publish src/Api/Api.csproj --no-build -c Release -o out\n      - persist_to_workspace:\n          root: .\n          paths:\n            - out\n\n  deploy:\n    executor: node\n    steps:\n      - checkout\n      - attach_workspace:\n          at: .\n      - run: ./scripts/deploy.sh out   # reads its keys from the context\n\nworkflows:\n  build-and-ship:\n    jobs:\n      - test-web\n      - build-api\n      - hold:\n          type: approval\n          requires: [test-web, build-api]\n      - deploy:\n          requires: [hold]\n          context: prod-deploy"
    },
    {
     "part": "deep",
     "h": "Deep dive: common mistakes",
     "tier": "more",
     "ul": [
      "Passing build output through the cache, which can be missing, instead of the workspace.",
      "A cache key without a checksum of the lock file, so the first cache is restored for good.",
      "Reading the last red line instead of the first error, or blaming the tests for exit code 137.",
      "Removing a context restriction to fix `Unauthorized`, instead of asking who triggered or approved the job and on which branch.",
      "Pinning an orb to a major version only, so a new minor release changes the build without a commit.",
      "Opening inbound firewall ports for runners that only need outbound HTTPS."
     ]
    },
    {
     "part": "deep",
     "h": "CircleCI words next to GitHub Actions and Jenkins",
     "tier": "more",
     "table": {
      "head": [
       "CircleCI",
       "GitHub Actions",
       "Jenkins"
      ],
      "rows": [
       [
        "`.circleci/config.yml`",
        "`.github/workflows/*.yml`",
        "`Jenkinsfile`"
       ],
       [
        "Workflow of jobs, ordered with `requires`",
        "Workflow of jobs, ordered with `needs`",
        "Pipeline of stages"
       ],
       [
        "Executor and `resource_class`",
        "`runs-on` and the runner size",
        "`agent { label 'linux' }`"
       ],
       [
        "Orb: jobs, commands and executors",
        "Reusable action or reusable workflow",
        "Shared library"
       ],
       [
        "Context: organization variables, can be restricted",
        "Organization or environment secrets",
        "Credentials, global or per folder"
       ],
       [
        "Workspace: files for later jobs in the run",
        "Artifact uploaded and downloaded between jobs",
        "`stash` and `unstash`"
       ],
       [
        "Artifact: files kept for people",
        "Artifact kept after the run",
        "`archiveArtifacts`"
       ],
       [
        "Cache: `save_cache` and `restore_cache`",
        "`actions/cache`",
        "A plugin, or files kept on the agent"
       ],
       [
        "Approval job: `type: approval`",
        "Environment with required reviewers",
        "`input` step"
       ],
       [
        "Self-hosted runner, chosen by resource class",
        "Self-hosted runner, chosen by labels",
        "Agent, chosen by label"
       ]
      ]
     }
    },
    {
     "part": "deep",
     "h": "Caches, workspaces and artifacts",
     "tier": "more",
     "table": {
      "head": [
       "Kind",
       "Use it for",
       "How long it lasts",
       "Watch out"
      ],
      "rows": [
       [
        "Cache",
        "Speed: packages and downloads that later runs reuse",
        "15 days by default, also the most",
        "Saved once per key and never changed; it may be missing"
       ],
       [
        "Workspace",
        "Build output for later jobs in the same workflow",
        "15 days by default, also the most",
        "A job sees only what jobs it requires saved; two parallel jobs must not save the same file"
       ],
       [
        "Artifact",
        "Reports, logs and files that people open after the job",
        "30 days by default, also the most",
        "Not the way to pass files between jobs"
       ]
      ]
     }
    },
    {
     "part": "deep",
     "h": "Contexts, and who gets a secret",
     "tier": "more",
     "ul": [
      "When a name is set twice, the first of these wins: a variable set inline in the shell command, the step's `environment`, the job's `environment`, CircleCI's built-in variables, the context, the project variables.",
      "Restrictions: security groups (the person who triggered the pipeline must be in one), project restrictions, and expressions on pipeline values, such as `pipeline.git.branch == \"main\" and not job.ssh.enabled`. Every type that is set must pass, and only organization admins add them.",
      "After an approval job, the job that uses the context runs only if the person who approved is in the context's security group. Anyone in the project can press approve.",
      "Masking hides secret values in job output, but not values shorter than 4 characters, and not in test results or artifacts. An SSH session or `set -x` can still show them.",
      "Forked pull requests get no secrets by default. Turning on Pass secrets to builds from forked pull requests lets anyone who opens a fork's pull request read every project secret, so CircleCI's advisory points to OIDC and restricted contexts instead."
     ]
    },
    {
     "part": "deep",
     "h": "Self-hosted runners and CircleCI server",
     "tier": "more",
     "p": "The machine runner runs jobs straight on a VM or a physical machine (Linux, macOS, Windows Server and others); the container runner runs each job in its own pod in a Kubernetes cluster and adds to the machine runner rather than replacing it. Customers use them for jobs that must stay on their own network or need hardware CircleCI doesn't offer. Both poll CircleCI for work over outbound HTTPS and send back status, logs and artifacts, so nothing inbound is needed; caches, workspaces and artifacts also go over outbound HTTPS to CircleCI's storage, and `checkout` needs the Git host. The resource class names a pool, written `namespace/name`, not a size. Machine runners can't use Docker images, and container runner doesn't support `setup_remote_docker`. CircleCI server (4.10 as of December 2026) is the whole product inside the customer's Kubernetes cluster: Nomad runs Docker jobs on clients outside the cluster, a machine provisioner creates VMs, and artifacts go to object storage. For a server case, ask for the version, the job, the time and the exact error, then a support bundle: `kubectl krew install support-bundle`, then `kubectl support-bundle` with the spec file from CircleCI's server-scripts repository. `kubectl get pods -n NAMESPACE`, checking the READY column, comes first."
    },
    {
     "part": "deep",
     "h": "Reading a failed job, in order",
     "tier": "more",
     "ul": [
      "Did any job start? A config error stops the pipeline first: run `circleci config validate`, then `circleci config process` to see the expanded config. Without a token, only public orbs resolve.",
      "`Unauthorized` before any step: a context restriction failed. Check who triggered or approved, the branch, and whether it was an SSH rerun.",
      "Which step failed, with which exit code? Read the first error in that step, not the last line.",
      "Exit code 137: the process got SIGKILL, usually from the out-of-memory killer. The job's Resources tab shows memory. A Docker `medium` has 2 vCPUs and 4 GB and `large` has 4 vCPUs and 8 GB, so raise the `resource_class` or run fewer workers.",
      "`Too long with no output (exceeded 10m0s): context deadline exceeded`: a step printed nothing for 10 minutes. Fix a real hang, make the tool print (for Python, `PYTHONUNBUFFERED=1`), or set `no_output_timeout` on that step.",
      "Green yesterday, red today, same code: compare the image tag, the orb version, which cache was restored, and certificate dates.",
      "Still unclear: rerun the job with SSH and look at files, processes and paths. With parallelism, each parallel run gets its own machine. The machine stays up 10 minutes after the pipeline ends unless you cancel the job."
     ]
    },
    {
     "part": "deep",
     "h": "iOS code signing on a Mac",
     "tier": "more",
     "p": "Apple needs two things to sign an app. A certificate with its private key, exported as a `.p12` file, proves who signs: development certificates put apps on test devices, and distribution certificates upload to App Store Connect. A provisioning profile ties together who may sign, which app, which devices, when and with which entitlements, and it has an expiry date, usually no more than a year out. An expired distribution certificate leaves apps already in the App Store alone but blocks new uploads. CircleCI supports two methods. With the code signing API, which CircleCI recommends, you upload the certificate and profiles once and create a signing bundle that maps the certificate to its profiles (at most 100); the job lists the bundle under `code_signing` on the `macos` executor and runs the `install_signing_bundle` step, and CircleCI builds a temporary keychain that it removes after the job. Fastlane match keeps certificates and profiles encrypted, usually in a private Git repository that `MATCH_PASSWORD` unlocks (Google Cloud and S3 also work); on CircleCI, add `setup_circle_ci` to `before_all`, and run match in `readonly` mode so CI never creates new certificates. A Mac job looks like `macos: xcode: 27.1.0` with `resource_class: m4pro.medium` (6 cores, 28 GB). When signing breaks with no code change, check the dates first, then that the profile lists the certificate in use."
    },
    {
     "part": "deep",
     "h": "Bamboo: plans, agents and deployment projects",
     "tier": "more",
     "p": "A Bamboo plan has stages that run one after another; the jobs in a stage run in parallel on different agents, and the tasks in a job run in order on one agent. A job runs only on an agent whose capabilities (an executable such as MSBuild, a JDK, a Git client, or a custom key and value) match the job's requirements, and a job takes on the requirements of its tasks: choosing the MSBuild executable in an MSBuild task makes it a requirement. Agents are remote (their own process), elastic (on Amazon EC2) or ephemeral (short-lived, in Kubernetes, one build each), and every connected agent uses a license, even a disabled one. A deployment project takes artifacts from one plan as a release, a fixed snapshot with its commits, Jira issues and test builds, and deploys it to environments such as QA and Production, each with its own tasks, its own permission for who may deploy, and a history of releases. Bamboo Specs keep all of this in the repository, as YAML in `bamboo-specs/bamboo.yml` or as Java."
    },
    {
     "part": "deep",
     "h": "Bamboo's status as of December 2026",
     "tier": "less",
     "p": "The current documentation is for Bamboo Data Center 13.0. Atlassian ends most Data Center products on March 28, 2029: new customers could no longer buy them from March 30, 2026, and existing customers can buy until March 30, 2028. Bitbucket and Bamboo Data Center are the exception. Atlassian says they will not reach end of life and will continue after 2029, sold only through the Bitbucket Hybrid License, which bundles Bitbucket Data Center, Bamboo Data Center and Bitbucket Cloud. Existing Bamboo customers can move to it from early 2027. A Bamboo Data Center site without it turns read-only after March 28, 2029. Atlassian also offers the Bitbucket Pipelines Importer, a step-by-step path from Bamboo Data Center to Bitbucket Pipelines."
    },
    {
     "part": "deep",
     "h": "A Bamboo plan and deployment project in YAML Specs",
     "tier": "less",
     "code": "---\nversion: 2\nplan:\n  project-key: PNL\n  key: SVC\n  name: Panel service\nstages:\n  - Build and test:\n      - Build\nBuild:\n  tasks:\n    - script:\n        - dotnet restore --locked-mode\n        - dotnet build --no-restore -c Release\n        - dotnet test --no-build -c Release\n        - dotnet publish src/Panel/Panel.csproj --no-build -c Release -o out\n  requirements:\n    - windows-dotnet        # a custom capability the admin set on Windows agents\n  artifacts:\n    - name: panel-build\n      pattern: out/**\n      shared: true          # a deployment can only download shared artifacts\n---\nversion: 2\ndeployment:\n  name: Deploy panel service\n  source-plan: PNL-SVC\nrelease-naming:\n  next-version-name: 1.${bamboo.buildNumber}\nenvironments:\n  - Staging\n  - Production\nStaging:\n  tasks:\n    - clean\n    - artifact-download:\n        destination: /\n    - script:\n        - echo The deploy commands for Staging go here\nProduction:\n  tasks:\n    - clean\n    - artifact-download:\n        destination: /\n    - script:\n        - echo The deploy commands for Production go here"
    },
    {
     "part": "deep",
     "h": ".NET on a Windows build machine",
     "tier": "more",
     "ul": [
      "`dotnet restore` reads the package feeds from `nuget.config`. With `--locked-mode` it restores exactly what `packages.lock.json` lists, and fails if the project's package references changed after the lock file was written. Turn the lock file on with `RestorePackagesWithLockFile`, and commit it for apps, not for shared libraries.",
      "`dotnet build --no-restore -c Release`: the default configuration of `dotnet build` is Debug for most projects, so ask for Release.",
      "`dotnet test --no-build -c Release` runs the tests with VSTest by default; from the .NET 10 SDK, `global.json` can choose Microsoft.Testing.Platform instead.",
      "`dotnet publish --no-build -c Release -o out` puts the app and its dependencies in one folder, ready to deploy. With `-r win-x64`, also say `--self-contained` or `--no-self-contained`.",
      "Older .NET Framework projects are usually built with MSBuild on a Windows agent: `msbuild.exe -t:restore -p:RestoreLockedMode=true`, then the build.",
      "Pin the SDK in `global.json`, because another SDK version can change the packages it adds by itself and break locked mode.",
      "Supported as of December 2026: .NET 10 (LTS) and .NET 11 (STS, released November 10, 2026), both until November 14, 2028. .NET 8 and .NET 9 reached end of support on November 10, 2026."
     ]
    },
    {
     "part": "deep",
     "h": "CircleCI CLI commands for a support case",
     "tier": "less",
     "code": "circleci config validate                           # is .circleci/config.yml valid?\ncircleci config process .circleci/config.yml       # the config with every orb expanded\ncircleci run get --failure-report                  # short output of each failed step\ncircleci job output get JOB_ID --step-num 3        # full output of step 3\ncircleci workflow rerun WORKFLOW_ID --from-failed  # rerun only the failed jobs\ncircleci workflow rerun WORKFLOW_ID --ssh --job run-tests"
    }
   ],
   "check": [
    {
     "q": "A deploy job must ship the exact files that an earlier job built. Cache, workspace or artifact?",
     "a": "A workspace: `persist_to_workspace` in the build job, `attach_workspace` in the deploy job. A cache may be missing, and an artifact is for people after the job."
    },
    {
     "q": "A job fails at once with `Unauthorized`, before any step runs. What do you check?",
     "a": "The context. A job gets it only when every restriction passes, so compare the context's restrictions with who or what started this run."
    },
    {
     "q": "How do you read a red CircleCI build, in order?",
     "a": "Config error or job error? Which step, which exit code, which first error? Then compare with the last green run. Exit code 137 usually means memory ran out."
    }
   ],
   "sources": [
    {
     "title": "Configuration reference, CircleCI Docs",
     "url": "https://circleci.com/docs/reference/configuration-reference/",
     "why": "Keys, executors, resource classes, caches, workspaces, artifacts, approval jobs and contexts on jobs; last updated 2026-12-14. Read 2026-12-23."
    },
    {
     "title": "Using contexts, CircleCI Docs",
     "url": "https://circleci.com/docs/guides/security/contexts/",
     "why": "Restriction types, the Unauthorized status, the approver rule and expressions with job.ssh.enabled; updated 2026-12-16. Read 2026-12-23."
    },
    {
     "title": "Introduction to environment variables, CircleCI Docs",
     "url": "https://circleci.com/docs/guides/security/env-vars/",
     "why": "Order of precedence and secret masking; updated 2026-12-16. Read 2026-12-23."
    },
    {
     "title": "Caching dependencies, CircleCI Docs",
     "url": "https://circleci.com/docs/guides/optimize/caching/",
     "why": "Caches are immutable on write, key templates, fallback keys, 15 days; updated 2026-12-16. Read 2026-12-23."
    },
    {
     "title": "CircleCI self-hosted runner overview",
     "url": "https://circleci.com/docs/runner/runner-overview/",
     "why": "Machine and container runner, use cases, outbound polling only, platforms; updated 2026-12-16. Read 2026-12-23."
    },
    {
     "title": "Debug with SSH, CircleCI Docs",
     "url": "https://circleci.com/docs/guides/execute/ssh-access-jobs/",
     "why": "Rerun job with SSH, 10 minutes to connect, one or two hours per session; updated 2026-12-22. Read 2026-12-23."
    },
    {
     "title": "Code signing for iOS and macOS, CircleCI Docs",
     "url": "https://circleci.com/docs/guides/execute/ios-codesigning/",
     "why": "Code signing API with signing bundles, temporary keychain, and fastlane match on CircleCI; updated 2026-12-16. Read 2026-12-23."
    },
    {
     "title": "Troubleshooting and support, CircleCI Server 4.10",
     "url": "https://circleci.com/docs/server-admin/latest/operator/troubleshooting-and-support/",
     "why": "Support bundle with kubectl support-bundle and first kubectl checks; updated 2026-09-28. Read 2026-12-23."
    },
    {
     "title": "Bitbucket Hybrid License, Atlassian",
     "url": "https://www.atlassian.com/migration/bitbucket-hybrid-license",
     "why": "Bamboo Data Center continues past 2029 only under the hybrid license, from early 2027, read-only otherwise; no date shown. Read 2026-12-23."
    },
    {
     "title": "Understanding the Bamboo CI Server, Bamboo Data Center 13.0",
     "url": "https://confluence.atlassian.com/bamboo/understanding-the-bamboo-ci-server-289277285.html",
     "why": "Projects, plans, stages, jobs and tasks, and what runs in order or in parallel. Read 2026-12-23."
    },
    {
     "title": "NuGet PackageReference in project files, Microsoft Learn",
     "url": "https://learn.microsoft.com/en-us/nuget/consume-packages/package-references-in-project-files",
     "why": "Lock files, locked mode in CI, MSBuild restore, SDK pinning; updated 2026-08-15. Read 2026-12-23."
    },
    {
     "title": ".NET and .NET Core official support policy",
     "url": "https://dotnet.microsoft.com/en-us/platform/support/policy/dotnet-core",
     "why": "Release dates and end of support for .NET 8, 9, 10 and 11. Read 2026-12-23."
    },
    {
     "title": "Pull request build settings, CircleCI Docs",
     "url": "https://circleci.com/docs/guides/integration/pull-request-build-settings/",
     "why": "Forked pull requests get no secrets by default, the setting exists only for OAuth orgs, and OIDC tokens follow it; updated 2026-12-21. Read 2026-12-23."
    },
    {
     "title": "Security advisory: Secrets in builds from forked pull requests, CircleCI Discuss",
     "url": "https://discuss.circleci.com/t/security-advisory-secrets-in-builds-from-forked-pull-requests/54554",
     "why": "CircleCI's reminder of May 2, 2026: with both fork settings on, anyone who opens a fork's pull request can read every project secret. Read 2026-12-23."
    },
    {
     "title": "CircleCI CLI reference",
     "url": "https://cli.circleci.com/reference/",
     "why": "config validate and process, run get --failure-report, job output get, workflow rerun --from-failed and --ssh. Read 2026-12-23."
    },
    {
     "title": "MSBuild task, Bamboo Data Center",
     "url": "https://confluence.atlassian.com/bamboo/msbuild-289277044.html",
     "why": "The chosen executable becomes a requirement of the task and so of the job; PowerShell instead of cmd.exe. Read 2026-12-23."
    },
    {
     "title": "Bamboo licensing FAQ, Atlassian",
     "url": "https://www.atlassian.com/licensing/bamboo",
     "why": "Remote, elastic and ephemeral agents, JMS, connected agents use a license even when disabled, the 2029 Data Center dates; modified 2026-12-04. Read 2026-12-23."
    }
   ]
  },
  {
   "id": "ginf-dbrelease",
   "title": "Data fix scripts and database releases: SQL Server, Liquibase and Power BI",
   "roles": [
    "analyst",
    "data-ai",
    "bi-ae"
   ],
   "topics": [
    "databases",
    "sql",
    "bi"
   ],
   "imp": {
    "analyst": "more",
    "data-ai": "more",
    "bi-ae": "more"
   },
   "order": 75,
   "from": "research/49-gaps-infra-2026-12-23.md#dbrelease",
   "sub": "How to write a SQL Server data fix that is counted, recorded and can be undone, how Liquibase runs schema changes through a pipeline, how it compares with Flyway and dacpacs, and how Power BI content reaches production. For the PointClickCare, Vantage and Woolpert interviews.",
   "when": "About 17 minutes",
   "blocks": [
    {
     "part": "short",
     "h": "Short answer",
     "tier": "more",
     "ask": "How do you change production data or a production schema safely, and how would you release the change?",
     "p": "A safe data fix in SQL Server counts the rows first, copies them to a backup table, and runs in a transaction with `SET XACT_ABORT ON` and TRY...CATCH. OUTPUT records old and new values in an audit table, `@@ROWCOUNT` is checked against the expected count, and big changes go in batches. Schema changes go through Liquibase, a test and an approval. Power BI content moves through pipeline stages, with a data source rule per stage."
    },
    {
     "part": "points",
     "h": "Key points",
     "tier": "more",
     "ul": [
      "**Scope first.** A dry run counts the rows the WHERE clause matches; compare the count with the ticket before anything changes. Then copy those rows into a backup table with `SELECT ... INTO`.",
      "**All or nothing.** `SET XACT_ABORT ON` makes a run-time error roll back the whole transaction; with the default OFF, a failed statement can be skipped while COMMIT saves the rest. TRY...CATCH with `THROW` stops the script and reports the error.",
      "**Proof.** An `OUTPUT ... INTO` clause writes the old (`deleted`) and new (`inserted`) values to an audit table in the same statement. Save `@@ROWCOUNT` into a variable straight after the change, and roll back if it is above the expected count.",
      "**Batches.** One statement that takes more than about 5,000 locks on a table can escalate to a table lock and block everyone. `UPDATE TOP (1000)` in a loop, one transaction per batch, keeps locks and log use small.",
      "**Releases.** Liquibase runs each changeset once, in order, and records it in DATABASECHANGELOG with a checksum; a lock table stops two runs at once. The pipeline tests the rollback, shows the production SQL to an approver, tags, then updates."
     ]
    },
    {
     "part": "who",
     "p": "Who needs this. Analyst: More important, PointClickCare Database Analyst: the posting asks for SQL scripts for data fixes, imports and other data changes in SQL Server, and the Database Analyst reports on the card all include a SQL test (candidate reports, not rechecked). Data and AI: More important, Vantage Data Centers names approved schema changes and database deployments through change management and CI/CD, including Liquibase, with GitHub and Azure DevOps. BI and AE: More important, Woolpert BI Developer administers the Power BI service, including deployment pipelines, and prefers CI/CD for Power BI with Azure DevOps."
    },
    {
     "part": "followups",
     "h": "Follow-up questions",
     "tier": "more",
     "ul": [
      "**The dry run finds more rows than the ticket says. What now?** Stop. Find the extra rows and ask the requester before changing the WHERE clause or the expected count.",
      "**How do you undo a fix that already committed?** Join the audit table on the key and set the old values back, or use the backup table. Committed batches stay committed, so plan the undo before the fix runs.",
      "**Why not one transaction for 2 million rows?** It holds its locks to the end, may escalate to a table lock, and delays log truncation. Batches release locks and let the log space be reused.",
      "**What happens if someone edits a changeset that already ran?** Its checksum no longer matches the one in DATABASECHANGELOG, and the next update stops with a validation error. Put the text back and add a new changeset.",
      "**Liquibase, Flyway or a dacpac?** Liquibase and Flyway replay ordered changes and record each one. A dacpac describes the end state; SqlPackage works out the change and by default stops one that could lose data.",
      "**How do you keep test data out of production with Liquibase?** Mark those changesets `context:test` and always pass `--context-filter`. With no filter, Liquibase runs every changeset, test ones included.",
      "**How does a Power BI report reach production?** Through deployment pipeline stages, with rules that switch the data source per stage, or from Git. Azure DevOps can run the deploy through the REST API or an extension."
     ]
    },
    {
     "part": "trap",
     "h": "Trap",
     "tier": "more",
     "trap": "**The UPDATE is between BEGIN TRAN and COMMIT, so any failure rolls everything back.** Not with `XACT_ABORT` OFF, the default: a foreign key error ends only that statement, and COMMIT saves the rest. Turn it ON and use TRY...CATCH."
    },
    {
     "part": "trap",
     "h": "Trap",
     "tier": "more",
     "trap": "**Check `@@ROWCOUNT` at the end of the script.** PRINT, BEGIN TRANSACTION and COMMIT reset it to 0, and `SET @x = ...` sets it to 1. Save it into a variable on the line right after the change."
    },
    {
     "part": "trap",
     "h": "Trap",
     "tier": "more",
     "trap": "**Edit the applied changeset and run `clear-checksums` so the pipeline turns green.** Liquibase then accepts the new text without running it, so databases that ran the old one keep the old change. Add a new changeset."
    },
    {
     "part": "trap",
     "h": "Trap",
     "tier": "more",
     "trap": "**When a big fix fills the transaction log, shrink the log file.** An open transaction delays log truncation, so the space stays in use. Commit smaller batches instead."
    },
    {
     "part": "trap",
     "h": "Trap",
     "tier": "more",
     "trap": "**A deployment rule in Development will set Production's data source.** Rules can't be created in the development stage. The item's owner sets them on the Test and Production stages, then deploys again."
    },
    {
     "part": "deep",
     "h": "Deep dive: what it is",
     "tier": "more",
     "p": "A data fix changes rows in production to correct a mistake, such as a bad import. A schema change alters tables, views or procedures. Both need the same habits: know the scope before you start, make the change all or nothing, keep a record of what changed, and have a way back. A release pipeline runs schema changes the same way in every environment, with a test, an approval and a rollback plan. Power BI content has its own path to production: deployment pipelines, Git and the REST APIs."
    },
    {
     "part": "deep",
     "h": "Deep dive: why the job needs it",
     "tier": "more",
     "p": "PointClickCare's Database Analyst posting asks for scripts for data fixes, imports and other data changes in SQL Server, with transactions, error handling, backups, validation and batches, and the Database Analyst reports on the card all include a SQL test (candidate reports, not rechecked). Vantage names approved schema changes through change management and CI/CD, including Liquibase, with GitHub and Azure DevOps. Woolpert names deployment pipelines and prefers CI/CD for Power BI with Azure DevOps. \"Changing a table that is in use\" covers PostgreSQL and MySQL; this part is the SQL Server and release side."
    },
    {
     "part": "deep",
     "h": "Deep dive: how it works, step by step",
     "tier": "more",
     "ol": [
      "Read the ticket and write the WHERE clause. Run it as `SELECT COUNT(*)`, the dry run. If the count is not what the ticket expects, stop and ask.",
      "Copy the matching rows into a backup table with `SELECT ... INTO`, and create a plain audit table for old and new values.",
      "Run the change with `SET XACT_ABORT ON`, inside TRY...CATCH and a transaction, and write the audit rows with OUTPUT in the same statement.",
      "Save `@@ROWCOUNT` straight after the change, and roll back if the total goes above the expected count.",
      "For many rows, repeat in batches of about 1,000, one transaction each, until no rows match.",
      "Check that the audit count equals the expected count and that no rows still match. Have a colleague read the script before it runs, and keep it with the ticket.",
      "Schema changes go through the release pipeline instead: changesets in Git, a test run that also rolls back, the production SQL read by an approver, a tag, then the update."
     ]
    },
    {
     "part": "deep",
     "h": "Deep dive: a worked example, a batched data fix with a dry run, a backup, an audit table and a row count check",
     "tier": "more",
     "p": "A made-up ticket: an import loaded 3,120 day shifts at one facility as night shifts. The script counts first, copies the rows, then fixes 1,000 rows per transaction. OUTPUT writes each old and new value into the audit table inside the same transaction, so a batch and its audit rows commit or roll back together. If more rows match than the ticket says, THROW stops the script and the current batch rolls back. Batches already committed stay changed, so the audit table lists exactly what changed, and the undo query uses it. Each batch changes `ShiftCode`, so fixed rows stop matching the WHERE clause; that ends the loop, and a rerun picks up where it stopped."
    },
    {
     "part": "deep",
     "code": "-- Ticket 58213: import batch 9071 loaded facility 17's day shifts as 'N' (night).\n-- The requester expects 3,120 rows to change from 'N' to 'D'.\n\n-- 1. Dry run: count only. Stop and ask if this is not 3,120.\nSELECT COUNT(*) AS rows_to_fix\nFROM dbo.StaffShift\nWHERE FacilityId = 17 AND ImportBatchId = 9071 AND ShiftCode = 'N';\n\n-- 2. Backup copy of exactly those rows.\nSELECT *\nINTO dbo.bak_StaffShift_58213\nFROM dbo.StaffShift\nWHERE FacilityId = 17 AND ImportBatchId = 9071 AND ShiftCode = 'N';\n\n-- 3. Audit table: no triggers, foreign keys or CHECK constraints,\n--    because OUTPUT INTO cannot write to a table that has them.\nCREATE TABLE dbo.fix_audit_58213 (\n    StaffShiftId int       NOT NULL,\n    OldShiftCode char(1)   NOT NULL,\n    NewShiftCode char(1)   NOT NULL,\n    BatchNo      int       NOT NULL,\n    ChangedAt    datetime2 NOT NULL DEFAULT SYSUTCDATETIME()\n);\nGO\n\n-- 4. The fix, 1,000 rows per transaction.\nSET XACT_ABORT ON;\n\nDECLARE @expected int = 3120, @batch int = 1000,\n        @rows int = 1, @total int = 0, @batchNo int = 0;\n\nWHILE @rows > 0\nBEGIN\n    BEGIN TRY\n        BEGIN TRANSACTION;\n        SET @batchNo += 1;\n\n        UPDATE TOP (@batch) dbo.StaffShift\n        SET ShiftCode = 'D'\n        OUTPUT deleted.StaffShiftId, deleted.ShiftCode, inserted.ShiftCode, @batchNo\n            INTO dbo.fix_audit_58213 (StaffShiftId, OldShiftCode, NewShiftCode, BatchNo)\n        WHERE FacilityId = 17 AND ImportBatchId = 9071 AND ShiftCode = 'N';\n\n        SET @rows = @@ROWCOUNT;     -- read it first: most statements reset it\n        SET @total += @rows;\n\n        IF @total > @expected\n            THROW 50001, 'More rows matched than the ticket expects. This batch was rolled back.', 1;\n\n        COMMIT TRANSACTION;\n    END TRY\n    BEGIN CATCH\n        IF @@TRANCOUNT > 0 ROLLBACK TRANSACTION;\n        THROW;\n    END CATCH;\nEND;\n\n-- 5. Check: expect 3,120 and 0.\nSELECT COUNT(*) AS rows_changed FROM dbo.fix_audit_58213;\nSELECT COUNT(*) AS still_wrong\nFROM dbo.StaffShift\nWHERE FacilityId = 17 AND ImportBatchId = 9071 AND ShiftCode = 'N';\n\n-- Undo, only if the requester asks for it:\n-- UPDATE s SET s.ShiftCode = a.OldShiftCode\n-- FROM dbo.StaffShift AS s\n-- JOIN dbo.fix_audit_58213 AS a ON a.StaffShiftId = s.StaffShiftId;"
    },
    {
     "part": "deep",
     "h": "Deep dive: common mistakes",
     "tier": "more",
     "ul": [
      "Running the UPDATE before the dry run, or with a WHERE clause nobody else has read.",
      "Leaving `XACT_ABORT` OFF, so a failed statement is skipped and COMMIT saves the rest.",
      "Reading `@@ROWCOUNT` after a PRINT or SET, which overwrites it.",
      "One transaction for millions of rows: locks escalate and the log fills.",
      "A batch loop whose UPDATE doesn't change the filtered column, so it picks the same rows forever.",
      "Editing a Liquibase changeset that already ran, instead of adding a new one.",
      "Running Liquibase in production with no context filter, which also runs the test-data changesets."
     ]
    },
    {
     "part": "deep",
     "h": "A fix across several tables",
     "tier": "more",
     "p": "When a fix touches several tables, for example parent rows and their child rows, put all the statements in one transaction inside the same TRY block, in the order the foreign keys need: insert parents before children, and delete children before parents. With `XACT_ABORT ON`, an error in the second statement rolls back the first as well, and CATCH rolls back and rethrows. Give each table its own backup copy and audit rows, and check the counts for each table at the end. An uncommittable transaction (`XACT_STATE()` returns -1) can only be rolled back, so CATCH should not try to commit part of the work."
    },
    {
     "part": "deep",
     "h": "Batches, lock escalation and the log",
     "tier": "more",
     "p": "SQL Server locks rows or pages first. When one statement takes more than about 5,000 locks on a table, or lock memory runs high, it tries to swap them for one table lock, and other sessions then wait. Microsoft's fix is to break large operations into smaller transactions, as in its example that deletes old rows with `DELETE TOP(1000)` in a loop until fewer than 1,000 are left; Microsoft doesn't recommend turning escalation off. Batches help the transaction log too. A long open transaction delays log truncation, so one huge change can fill the log, while committed batches let the space be reused after a checkpoint (simple recovery model) or a log backup (full recovery model). Truncation frees space inside the file; it doesn't make the file smaller. TOP in an UPDATE or DELETE picks rows in no particular order, which is fine for batches but wrong for picking specific rows. For a log that is already full, see The server under the database; for blocking and isolation levels, see Locks and transactions."
    },
    {
     "part": "deep",
     "h": "Liquibase: changelog, changesets and two tables",
     "tier": "more",
     "ul": [
      "A changelog is the file, or tree of files, that lists changes in order. A changeset is one change in it, known by author and id (`--changeset data-team:billing-01`) plus the file path. By default each changeset runs once, as one transaction.",
      "Liquibase creates two tables in each database. DATABASECHANGELOG has a row for every changeset that ran, with its checksum (MD5SUM), how it ran (EXECTYPE: EXECUTED, FAILED, SKIPPED, RERAN or MARK_RAN) and any tag. DATABASECHANGELOGLOCK holds one lock, so only one Liquibase runs against the database at a time; after an unclean exit, `liquibase release-locks` sets LOCKED back to 0.",
      "`update` runs the changesets that haven't run. `update-sql` prints the SQL it would run, without checking that the SQL is correct. `status` lists what is pending. `tag` marks the current state, and `rollback --tag=...` goes back to it. `update-testing-rollback` updates, rolls the same changes back, then updates again.",
      "Preconditions check the database before a changeset runs. `onFail` can be HALT (the default: stop the whole update), CONTINUE (skip it and try again next time), MARK_RAN (skip it and record it as run) or WARN.",
      "Contexts tag a changeset with the environments it may run in, and the author chooses them. Labels group changesets, and the person deploying chooses which run with `--label-filter`. With no `--context-filter`, every changeset runs, test-only ones included.",
      "Checksums: if a changeset that already ran is edited, the next update fails validation, because the database may no longer match the changelog. Leave applied changesets alone and add a new one; `runOnChange:true` is for views and procedures that should run again when their text changes.",
      "As of December 2026, Liquibase Community 5.0 is under the FSL-1.1-ALv2 license: free for internal use, including production, but not for a competing product, and each release becomes Apache 2.0 after two years. Settings come from the command line, `LIQUIBASE_COMMAND_...` environment variables or a properties file, in that order of priority."
     ]
    },
    {
     "part": "deep",
     "h": "A changelog in formatted SQL",
     "tier": "more",
     "code": "--liquibase formatted sql\n\n--changeset data-team:billing-01\n--preconditions onFail:MARK_RAN\n--precondition-sql-check expectedResult:0 SELECT COUNT(*) FROM sys.columns WHERE object_id = OBJECT_ID('dbo.BillingLine') AND name = 'MeterRegion'\n--comment: Add the meter region to billing lines\nALTER TABLE dbo.BillingLine ADD MeterRegion varchar(20) NULL;\n--rollback ALTER TABLE dbo.BillingLine DROP COLUMN MeterRegion;\n\n--changeset data-team:billing-02 runOnChange:true\n--comment: Monthly totals; runs again whenever this text changes\nCREATE OR ALTER VIEW dbo.vBillingMonthly AS\nSELECT CustomerId, EOMONTH(BilledAt) AS BillMonth, SUM(Amount) AS Total\nFROM dbo.BillingLine\nGROUP BY CustomerId, EOMONTH(BilledAt);\n--rollback DROP VIEW dbo.vBillingMonthly;\n\n--changeset data-team:billing-03 context:test\n--comment: Sample rows for test databases only\nINSERT INTO dbo.BillingLine (CustomerId, BilledAt, Amount) VALUES (1, '2026-12-01', 10.00);\n--rollback DELETE FROM dbo.BillingLine WHERE CustomerId = 1 AND BilledAt = '2026-12-01';"
    },
    {
     "part": "deep",
     "h": "A database release in Azure Pipelines",
     "tier": "more",
     "code": "trigger:\n  branches:\n    include: [main]\n\npool:\n  name: db-agents                   # self-hosted agents with Java and Liquibase\n\nvariables:\n  LIQUIBASE_COMMAND_CHANGELOG_FILE: db/changelog.sql\n\nstages:\n- stage: Test\n  variables:\n  - group: billing-db-test          # LIQUIBASE_COMMAND_URL, LIQUIBASE_COMMAND_USERNAME, DbPassword (secret)\n  jobs:\n  - deployment: TestDb\n    environment: billing-db-test\n    strategy:\n      runOnce:\n        deploy:\n          steps:\n          - checkout: self            # a deployment job does not check out by itself\n          - script: |\n              liquibase validate\n              liquibase update-testing-rollback --context-filter=test\n            env:\n              LIQUIBASE_COMMAND_PASSWORD: $(DbPassword)   # secrets reach scripts only when mapped\n\n- stage: PlanProd\n  condition: and(succeeded(), eq(variables['Build.SourceBranch'], 'refs/heads/main'))\n  variables:\n  - group: billing-db-prod\n  jobs:\n  - job: Preview\n    steps:\n    - script: |\n        liquibase status --context-filter=prod\n        liquibase --output-file=$(Build.ArtifactStagingDirectory)/prod.sql update-sql --context-filter=prod\n      env:\n        LIQUIBASE_COMMAND_PASSWORD: $(DbPassword)\n    - publish: $(Build.ArtifactStagingDirectory)/prod.sql\n      artifact: prod-sql              # the approver reads this file\n\n- stage: Prod\n  condition: and(succeeded(), eq(variables['Build.SourceBranch'], 'refs/heads/main'))\n  variables:\n  - group: billing-db-prod\n  jobs:\n  - deployment: ProdDb\n    environment: billing-db-prod      # approval and exclusive lock are set on this environment\n    strategy:\n      runOnce:\n        deploy:\n          steps:\n          - checkout: self\n          - script: |\n              liquibase tag --tag=before-$(Build.BuildNumber)\n              liquibase update --context-filter=prod\n            env:\n              LIQUIBASE_COMMAND_PASSWORD: $(DbPassword)"
    },
    {
     "part": "deep",
     "h": "The rollback plan",
     "tier": "more",
     "ul": [
      "Schema change: `liquibase rollback --tag=before-BUILD` runs the `--rollback` lines of the changesets deployed after that tag. Preview it with `rollback-sql`. Roll back before anyone edits a changeset, or the checksums no longer match.",
      "Formatted SQL changesets roll back only if they have `--rollback` lines; `update-testing-rollback` in the test stage proves those lines work.",
      "A rollback that reverses a DROP, DELETE or TRUNCATE can't bring the data back. Liquibase's docs say to keep the data yourself, so copy it or take a backup first.",
      "Often the safer way back is forward: a new changeset that fixes the problem, through the same pipeline. \"Releases: strategy, failure and rollback\" covers expand and contract.",
      "Data fix: the audit table and the backup table are the way back."
     ]
    },
    {
     "part": "deep",
     "h": "Liquibase, Flyway and a dacpac",
     "tier": "less",
     "table": {
      "head": [
       "Question",
       "Liquibase",
       "Flyway",
       "SQL project (SSDT) and SqlPackage"
      ],
      "rows": [
       [
        "What you write",
        "Changesets in a changelog, in SQL, XML, YAML or JSON",
        "Numbered SQL files such as `V001.002__add_region.sql`, plus repeatable `R__` files",
        "The end state of every object, in a SQL project; the build makes a `.dacpac`"
       ],
       [
        "What it records",
        "A row per changeset in DATABASECHANGELOG, with a checksum",
        "A row per migration in `flyway_schema_history`, with a checksum",
        "Nothing to replay: each publish compares the dacpac with the live database"
       ],
       [
        "Preview",
        "`update-sql`",
        "Dry Run Script (Teams and Enterprise editions)",
        "`DeployReport` (XML) or `Script` (T-SQL)"
       ],
       [
        "Way back",
        "`rollback --tag`, using the rollback lines you wrote",
        "`undo` (Teams edition), or a new migration",
        "Publish the older dacpac; `BlockOnPossibleDataLoss`, on by default, stops any change that could lose data, even on an empty table"
       ],
       [
        "Editing a change that already ran",
        "Validation fails on the checksum; add a new changeset",
        "`validate` fails; `repair` realigns checksums; add a new migration",
        "Normal: edit the object, and the next publish works out the change"
       ]
      ]
     }
    },
    {
     "part": "deep",
     "h": "Releasing Power BI content",
     "tier": "more",
     "ul": [
      "Deployment rules make each stage use its own data. A data source rule switches the source to another of the same type, such as one SQL Server database to another; for other changes, use a parameter rule on a Power Query parameter. Semantic models and Gen1 dataflows take both kinds; paginated reports take data source rules only.",
      "Only the item's owner can create a rule, and not in the development stage. A rule takes effect the next time you deploy to that stage, an invalid rule makes the deployment fail, and unassigning a workspace loses its rules.",
      "Since February 12, 2026, deployment pipelines no longer support semantic models that haven't been upgraded to Enhanced Metadata.",
      "Azure DevOps can run the deployment: a PowerShell step that signs in with `Connect-PowerBIServiceAccount` and calls the Deploy all or Selective deploy API with `Invoke-PowerBIRestMethod`, or the open source Power BI automation tools extension. Microsoft recommends a service principal. One deployment takes at most 300 items.",
      "A service principal that deploys new semantic models or paginated reports becomes their owner, and Microsoft notes that a refresh can't be completed in that case. It also can't configure OAuth credentials or deploy dataflows.",
      "Git is the other path, starting from Power BI project (PBIP) files, which the topic Power BI explains. Fabric describes four ways: a Git branch per stage; one release commit or tag on the main branch, deployed with fabric-cicd or the APIs; deployment pipelines with Git only in development; and a pattern for software vendors. fabric-cicd is Microsoft's open source Python library; it deploys everything each time and reads per-environment values from `parameter.yml`. As of December 2026, Git integration works with Azure DevOps (cloud only), GitHub and GitHub Enterprise (cloud only), and semantic models in Git are still in preview."
     ]
    }
   ],
   "check": [
    {
     "q": "Which parts make a data fix safe to run?",
     "a": "A dry-run count, a backup copy of the rows, a transaction with `XACT_ABORT ON` and TRY...CATCH, an audit table, and a row count check before COMMIT."
    },
    {
     "q": "Where do you read `@@ROWCOUNT`, and why there?",
     "a": "Into a variable on the line right after the change. PRINT and COMMIT reset it to 0, and a SET that assigns a variable makes it 1."
    },
    {
     "q": "A changeset already ran, and its new column is too short. What do you do?",
     "a": "Leave that changeset as it is, because its checksum is recorded. Add a new changeset that widens the column."
    }
   ],
   "sources": [
    {
     "title": "SET XACT_ABORT (Transact-SQL), Microsoft Learn",
     "url": "https://learn.microsoft.com/en-us/sql/t-sql/statements/set-xact-abort-transact-sql?view=sql-server-ver17",
     "why": "ON rolls back the whole transaction; OFF lets a foreign key error end only one statement, with the example; updated 2026-09-21. Read 2026-12-23."
    },
    {
     "title": "TRY...CATCH (Transact-SQL), Microsoft Learn",
     "url": "https://learn.microsoft.com/en-us/sql/t-sql/language-elements/try-catch-transact-sql?view=sql-server-ver17",
     "why": "What CATCH catches and what it doesn't; uncommittable transactions; updated 2026-10-19. Read 2026-12-23."
    },
    {
     "title": "THROW (Transact-SQL), Microsoft Learn",
     "url": "https://learn.microsoft.com/en-us/sql/t-sql/language-elements/throw-transact-sql?view=sql-server-ver17",
     "why": "Error numbers from 50000, the semicolon rule, THROW honors XACT_ABORT; updated 2026-11-02. Read 2026-12-23."
    },
    {
     "title": "@@ROWCOUNT (Transact-SQL), Microsoft Learn",
     "url": "https://learn.microsoft.com/en-us/sql/t-sql/functions/rowcount-transact-sql?view=sql-server-ver17",
     "why": "Which statements set it and which reset it to 0, PRINT and COMMIT included; updated 2026-11-02. Read 2026-12-23."
    },
    {
     "title": "OUTPUT clause (Transact-SQL), Microsoft Learn",
     "url": "https://learn.microsoft.com/en-us/sql/t-sql/queries/output-clause-transact-sql?view=sql-server-ver17",
     "why": "OUTPUT INTO syntax and the limits on the target table (triggers, foreign keys, CHECK constraints); updated 2026-11-02. Read 2026-12-23."
    },
    {
     "title": "TOP (Transact-SQL), Microsoft Learn",
     "url": "https://learn.microsoft.com/en-us/sql/t-sql/queries/top-transact-sql?view=sql-server-ver17",
     "why": "With UPDATE or DELETE, TOP picks rows in no order; updated 2026-11-02. Read 2026-12-23."
    },
    {
     "title": "Resolve blocking problems caused by lock escalation, Microsoft Learn",
     "url": "https://learn.microsoft.com/en-us/troubleshoot/sql/database-engine/performance/resolve-blocking-problems-caused-lock-escalation",
     "why": "The 5,000-lock threshold, smaller transactions as the fix, the DELETE TOP(1000) loop; updated 2026-08-04. Read 2026-12-23."
    },
    {
     "title": "The transaction log (SQL Server), Microsoft Learn",
     "url": "https://learn.microsoft.com/en-us/sql/relational-databases/logs/the-transaction-log-sql-server?view=sql-server-ver17",
     "why": "Truncation after a checkpoint or log backup, delayed by long transactions, and not a shrink; updated 2026-11-18. Read 2026-12-23."
    },
    {
     "title": "What is a changeset checksum? Liquibase Community 5.0.5",
     "url": "https://docs.liquibase.com/community/user-guide-5-0-5/what-is-a-changeset-checksum",
     "why": "The validation error, why it stops the update, and the three ways to clear it; last updated August 12, 2026. Read 2026-12-23."
    },
    {
     "title": "What is the DATABASECHANGELOGLOCK table? Liquibase Community 5.0.5",
     "url": "https://docs.liquibase.com/community/user-guide-5-0-5/what-is-the-database-changelog-lock-table",
     "why": "One lock, LOCKED set to 1 during an update, release-locks after an unclean exit; last updated August 22, 2026. Read 2026-12-23."
    },
    {
     "title": "rollback, Liquibase Community 5.0.5",
     "url": "https://docs.liquibase.com/community/reference-guide-5-0-5/init-update-and-rollback-commands/rollback",
     "why": "Rollback to a tag, rollback-sql, destructive changes, roll back before editing; last updated August 21, 2026. Read 2026-12-23."
    },
    {
     "title": "What are contexts? Liquibase Community 5.0.5",
     "url": "https://docs.liquibase.com/community/reference-guide-5-0-5/changelog-attributes/what-are-contexts",
     "why": "Context filters, and every changeset runs when none is given; last updated August 12, 2026. Read 2026-12-23."
    },
    {
     "title": "Commands, Redgate Flyway documentation",
     "url": "https://documentation.red-gate.com/flyway/reference/commands",
     "why": "Validate, Repair and Migrate in Community; Undo in Teams; updated 16 Dec 2026. Read 2026-12-23."
    },
    {
     "title": "SqlPackage Publish, Microsoft Learn",
     "url": "https://learn.microsoft.com/en-us/sql/tools/sqlpackage/sqlpackage-publish?view=sql-server-ver17",
     "why": "Publish makes the target match the dacpac; BlockOnPossibleDataLoss is True by default; updated 2026-12-10. Read 2026-12-23."
    },
    {
     "title": "SQL Server Data Tools (SSDT), Microsoft Learn",
     "url": "https://learn.microsoft.com/en-us/sql/ssdt/sql-server-data-tools?view=sql-server-ver17",
     "why": "SSDT builds SQL projects in Visual Studio, and SqlPackage deploys them in CI/CD; SDK-style projects are in preview there; updated 2026-10-19. Read 2026-12-23."
    },
    {
     "title": "Create deployment rules for Fabric's ALM, Microsoft Learn",
     "url": "https://learn.microsoft.com/en-us/fabric/cicd/deployment-pipelines/create-rules",
     "why": "Data source and parameter rules, the same-type limit, owner only, not in development, next deployment; updated 2026-09-29. Read 2026-12-23."
    },
    {
     "title": "Automate your deployment pipeline by using APIs for Power BI items, Microsoft Learn",
     "url": "https://learn.microsoft.com/en-us/fabric/cicd/deployment-pipelines/pipeline-automation",
     "why": "Deploy all, Selective and Backward deploy, the Azure DevOps extension, service principal limits, 300 items; updated 2026-11-24. Read 2026-12-23."
    }
   ]
  },
  {
   "id": "ginf-frontend",
   "title": "Frontend basics for an AI engineer: a streamed answer, Angular, React and Node.js",
   "roles": [
    "data-ai",
    "solutions",
    "support"
   ],
   "topics": [
    "web",
    "webbase",
    "llm"
   ],
   "imp": {
    "data-ai": "more",
    "solutions": "more",
    "support": "less"
   },
   "order": 75,
   "from": "research/49-gaps-infra-2026-12-23.md#frontend",
   "sub": "How a single-page app sends a question to your backend and shows the AI answer as it streams, the Angular 22 pieces next to React, and the Node.js tools around them, for AI engineer, FDE and software interviews whose postings name React, Angular or Node.js.",
   "when": "About 15 minutes",
   "blocks": [
    {
     "part": "short",
     "h": "Short answer",
     "tier": "more",
     "ask": "What is the difference between local storage and session storage?",
     "p": "Both keep small pieces of text in the browser, for one origin: the same scheme, host and port. Local storage stays after the browser is closed, and every tab of that site shares it. Session storage belongs to one tab: a reload keeps it, and closing the tab deletes it. Unlike a cookie, neither goes to the server by itself. Any script on the page can read both, so I don't keep a sign-in token there."
    },
    {
     "part": "points",
     "h": "Key points",
     "tier": "more",
     "ul": [
      "Local storage: no end date. All tabs and windows of one origin share it.",
      "Session storage: one tab only. It survives a reload and ends with the tab.",
      "Both hold text, up to 5 MiB each for one origin. Objects go in as JSON.",
      "A cookie goes to the server with every request. These two stay in the browser.",
      "Any script on the page can read both, so no sign-in tokens and no secrets."
     ]
    },
    {
     "part": "who",
     "p": "Who needs this. Data and AI: More important, Navy Federal asks for front-end work with React or Angular and Node.js; Lumen builds prototypes across frontend, backend and API; Optum and EverHealth name React (postings). Solutions engineer: More important, Chooch FDE posting: the frontend is React, Vite and TypeScript on generated TypeScript API types. Cloud support: Less important, Canvas Medical asks support to read React and TypeScript code with AI help; building a UI goes deeper than that."
    },
    {
     "part": "followups",
     "h": "Follow-up questions",
     "tier": "more",
     "ul": [
      "**What do you use each one for?** Local storage for what should still be there next week, such as a theme or a draft. Session storage for one visit in one tab, such as the steps of a form. A sign-in goes into a cookie marked `HttpOnly`, because scripts can't read that one.",
      "**Does another tab notice a change?** With local storage, yes: the other tabs of the same origin get a `storage` event. The tab that made the change doesn't get one. With session storage, no other tab can see it.",
      "**Build a small web page for an AI feature. How does the answer reach the screen?** I keep the model key on a small backend and give the page one endpoint, such as `POST /api/ask`. The page sends the question with `fetch`, reads the reply body as a stream, and adds each piece of text as it arrives. It shows when it is loading or when something failed, and a Stop button aborts the request.",
      "**How do you show a streamed answer in the browser without flicker?** I add only the new text to one element, and don't draw the whole answer again for each piece. I collect many small pieces and show them once per frame, with `requestAnimationFrame`. I scroll down only when the reader is already at the end.",
      "**Compare Angular with React.** Angular is a full framework: it brings the parts for pages, forms and HTTP calls, and a command line tool, so its projects look alike. React is a library for the screen, and you choose the rest, often Next.js. In Angular I keep state in signals and the API call in a service. In React I use `useState`.",
      "**Why not call the model API straight from the browser?** Anything the browser downloads can be read, so the key would leak. The backend keeps the key, limits the input size, and stops the model when the user leaves.",
      "**When is `EventSource` the better choice?** For a GET feed with no body or custom headers, such as live job status. It parses events and reconnects by itself; a `retry:` line sets the delay.",
      "**How does the Stop button work?** Pass `controller.signal` from an `AbortController` to `fetch`. `controller.abort()` makes the pending read reject with a `DOMException` named `AbortError`, and the server sees the connection close."
     ]
    },
    {
     "part": "trap",
     "h": "Trap",
     "tier": "more",
     "trap": "**I'll keep the sign-in token in local storage, so people stay signed in.** An attacker's script can steal it there. Use a cookie marked `HttpOnly`."
    },
    {
     "part": "trap",
     "h": "Trap",
     "tier": "more",
     "trap": "**I'll show the answer with `innerHTML` so its formatting comes through.** Model output is untrusted text, and MDN calls `innerHTML` probably the most common path for cross-site scripting. Use `textContent`, or a sanitizer if you must render markup."
    },
    {
     "part": "trap",
     "h": "Trap",
     "tier": "more",
     "trap": "**I'll parse each value from `reader.read()` as JSON.** Chunks follow the network, not your messages. Buffer the text, split on the blank line that ends an event, and parse only complete events."
    },
    {
     "part": "trap",
     "h": "Trap",
     "tier": "more",
     "trap": "**`EventSource` can POST the question.** Its constructor takes a URL and one option, `withCredentials`. For a POST with a body, use `fetch` and read the stream."
    },
    {
     "part": "trap",
     "h": "Trap",
     "tier": "more",
     "trap": "**Calling `http.get(...)` in Angular sends the request.** HttpClient returns a cold Observable: no request goes out until something subscribes."
    },
    {
     "part": "deep",
     "tier": "more",
     "h": "Deep dive: local storage, session storage and cookies",
     "table": {
      "head": [
       "Question",
       "Local storage",
       "Session storage",
       "Cookie"
      ],
      "rows": [
       [
        "How long does it live?",
        "Until your code or the user deletes it",
        "Until the tab is closed",
        "Until its end date. Without one, until the browser ends the session"
       ],
       [
        "Who sees it?",
        "All tabs and windows of one origin",
        "One tab. A page opened with `window.open` starts with a copy",
        "The server too, with every request"
       ],
       [
        "Can a script read it?",
        "Yes",
        "Yes",
        "Not when it is marked `HttpOnly`"
       ],
       [
        "How much fits?",
        "5 MiB for one origin",
        "5 MiB for one origin",
        "Usually 4 KB for each cookie"
       ]
      ]
     }
    },
    {
     "part": "deep",
     "tier": "more",
     "h": "Local and session storage in code (tested in Chrome 159)",
     "code": "localStorage.setItem('draft', JSON.stringify({ text: 'Hello' }));  // only text fits\nconst draft = JSON.parse(localStorage.getItem('draft'));           // null when it isn't there\nsessionStorage.setItem('step', '2');                               // this tab only\nlocalStorage.removeItem('draft');\n\n// Runs in the other tabs of the same origin, not in the tab that made the change.\nwindow.addEventListener('storage', (e) => console.log(e.key, e.newValue));\n\ntry { localStorage.setItem('big', 'x'.repeat(6e6)); }              // 6 million letters\ncatch (e) { console.log(e.name); }                                 // QuotaExceededError"
    },
    {
     "part": "deep",
     "tier": "more",
     "h": "Three more questions for Angular and TypeScript jobs",
     "ul": [
      "**What makes a zoneless Angular view update?** Zoneless, the default since v21, means no ZoneJS library. The view updates after a template event or a change to a signal the template reads, so keep state in signals.",
      "**`ng serve` on port 4200 gets CORS errors from the API on port 3000. Fix?** Add `src/proxy.conf.json` that sends `/api/**` to `http://localhost:3000`, set it as `proxyConfig` on the serve target, and restart `ng serve`. The browser then sees one origin.",
      "**Does TypeScript check the JSON your API returns?** No. Types are removed at compile time, and a type assertion checks nothing at run time. Validate data at the boundary, or generate types and still handle errors."
     ]
    },
    {
     "part": "deep",
     "h": "Deep dive: what it is",
     "tier": "more",
     "p": "A frontend is the code that runs in the user's browser. Most AI prototypes are a single-page app (SPA): one HTML page whose JavaScript draws each screen and talks to a backend in JSON. The backend holds the model key and calls the model; the page sends the question and reads the answer as a stream, so words appear as the model writes them. The open postings name Angular and React for the page and Node.js for the backend and build tools."
    },
    {
     "part": "deep",
     "h": "Deep dive: why the job needs it",
     "tier": "more",
     "p": "Navy Federal's Associate AI Engineer posting asks for front-end and back-end work with React, Angular and Node.js, Django or Flask. Lumen's Software Engineer II, AI Native builds prototypes across frontend, backend and API, and its card expects a small build (inferred). Optum names React, Angular and Node.js, EverHealth small React UIs, and Chooch React, Vite and TypeScript. Canvas Medical has support read React and TypeScript code."
    },
    {
     "part": "deep",
     "h": "Deep dive: how it works, step by step",
     "tier": "more",
     "ol": [
      "The browser loads one HTML page and its script. The form's submit handler calls `event.preventDefault()`, so the page does not reload.",
      "The handler calls `fetch('/api/ask', { method: 'POST', ... })` with a JSON body and an `AbortController` signal, and shows a loading state.",
      "The backend checks the input, reads the model key from `process.env`, and calls the model's streaming API.",
      "It answers with `Content-Type: text/event-stream` and writes each piece as a server-sent event: a `data:` line, then a blank line. A named `event: done` marks the end.",
      "The page checks `res.ok` first. An error status comes with a JSON error, not a stream, so the page shows the message and stops.",
      "It reads `res.body` through a `TextDecoderStream`, buffers the text, cuts out each complete event at the blank line, and appends it with `textContent`.",
      "Stop calls `controller.abort()`: the read rejects with `AbortError`, the page shows Stopped, and the backend sees the connection close and stops calling the model."
     ]
    },
    {
     "part": "deep",
     "h": "Deep dive: a worked example, the smallest UI for an AI feature, tested on 2026-12-23",
     "tier": "more",
     "p": "Three files and no packages: `server.js` (the built-in `node:http`), `sse.js` (the stream reader) and `index.html`, served from one origin, so no CORS setup is needed. A fake model yields one word every 100 ms; a real one would use the key from `process.env`. A test script on Node.js 20.20.2 called the server the way the page does: a question streamed 16 events and then `done`; a blank question got `400` with a JSON error; aborting after 3 events raised `AbortError`, and the server logged `client left early`; an event split across two chunks still parsed. The page was not opened in a browser."
    },
    {
     "part": "deep",
     "code": "// ===== server.js =====\n// server.js: a tiny backend for an AI feature. Node.js built-ins only.\n// package.json has \"type\": \"module\", so this file is an ES module.\nimport { createServer } from \"node:http\";\nimport { readFile } from \"node:fs/promises\";\n\nconst PORT = Number(process.env.PORT ?? 3000);\n// A real app reads its model key here, on the server: process.env.MODEL_API_KEY.\n// The key never goes to the browser.\nconst FILES = { \"/\": [\"index.html\", \"text/html\"], \"/sse.js\": [\"sse.js\", \"text/javascript\"] };\n\nasync function* fakeModel(question) { // stands in for a provider's streaming API\n  for (const word of `You asked \"${question}\" and here is the answer, one word at a time.`.split(\" \")) {\n    await new Promise((resolve) => setTimeout(resolve, 100));\n    yield word + \" \";\n  }\n}\n\nasync function readJson(req) {\n  let body = \"\";\n  for await (const chunk of req) {\n    body += chunk;\n    if (body.length > 10_000) throw new Error(\"body too big\");\n  }\n  return JSON.parse(body);\n}\n\ncreateServer(async (req, res) => {\n  const file = FILES[req.url];\n  if (req.method === \"GET\" && file) {\n    res.writeHead(200, { \"Content-Type\": `${file[1]}; charset=utf-8` });\n    return res.end(await readFile(new URL(file[0], import.meta.url)));\n  }\n  if (req.method !== \"POST\" || req.url !== \"/api/ask\") return res.writeHead(404).end();\n  const question = await readJson(req).then((b) => String(b.question ?? \"\").trim(), () => \"\");\n  if (!question || question.length > 2000) {\n    res.writeHead(400, { \"Content-Type\": \"application/json\" });\n    return res.end(JSON.stringify({ error: \"Send a question of 1 to 2000 characters.\" }));\n  }\n  res.writeHead(200, { \"Content-Type\": \"text/event-stream\", \"Cache-Control\": \"no-cache\" });\n  let gone = false;\n  res.on(\"close\", () => { gone = true; }); // the page stopped reading\n  for await (const text of fakeModel(question)) {\n    if (gone) break; // stop paying for tokens nobody will read\n    res.write(`data: ${JSON.stringify({ text })}\\n\\n`);\n  }\n  if (!gone) res.end(\"event: done\\ndata: {}\\n\\n\");\n  console.error(gone ? \"client left early\" : \"answer sent\");\n}).listen(PORT, () => console.error(`listening on http://localhost:${PORT}`));\n\n// ===== sse.js =====\n// sse.js: turn a fetch() response body into events, one at a time.\n// Handles only what our own server sends: \"event:\" and one \"data:\" line per event.\nexport async function* readEvents(body) {\n  const reader = body.pipeThrough(new TextDecoderStream()).getReader();\n  let buffer = \"\";\n  while (true) {\n    const { done, value } = await reader.read();\n    if (done) return;\n    buffer += value; // a chunk can hold half an event, or several\n    let end;\n    while ((end = buffer.indexOf(\"\\n\\n\")) !== -1) { // a blank line ends an event\n      const block = buffer.slice(0, end);\n      buffer = buffer.slice(end + 2);\n      const event = { type: \"message\", data: \"\" };\n      for (const line of block.split(\"\\n\")) {\n        if (line.startsWith(\"event:\")) event.type = line.slice(6).trim();\n        if (line.startsWith(\"data:\")) event.data += line.slice(5).trim();\n      }\n      yield event;\n    }\n  }\n}\n\n<!-- ===== index.html ===== -->\n<!doctype html>\n<html lang=\"en\">\n<meta charset=\"utf-8\">\n<title>Ask the assistant</title>\n<form id=\"ask\">\n  <textarea name=\"question\" required maxlength=\"2000\"></textarea>\n  <button id=\"send\">Ask</button>\n  <button type=\"button\" id=\"stop\" disabled>Stop</button>\n</form>\n<p id=\"status\" role=\"status\"></p>\n<div id=\"answer\"></div>\n<script type=\"module\">\n  import { readEvents } from \"./sse.js\";\n  const [form, send, stop, status, answer] =\n    [\"#ask\", \"#send\", \"#stop\", \"#status\", \"#answer\"].map((s) => document.querySelector(s));\n  let controller;\n  const setBusy = (busy, text) => { send.disabled = busy; stop.disabled = !busy; status.textContent = text; };\n  stop.addEventListener(\"click\", () => controller?.abort());\n\n  form.addEventListener(\"submit\", async (event) => {\n    event.preventDefault(); // stay on the page: no full reload\n    controller = new AbortController();\n    answer.textContent = \"\";\n    setBusy(true, \"Thinking...\");\n    try {\n      const res = await fetch(\"/api/ask\", {\n        method: \"POST\",\n        headers: { \"Content-Type\": \"application/json\" },\n        body: JSON.stringify({ question: new FormData(form).get(\"question\") }),\n        signal: controller.signal,\n      });\n      if (!res.ok) {\n        const body = await res.json().catch(() => ({}));\n        throw new Error(body.error ?? `HTTP ${res.status}`);\n      }\n      for await (const ev of readEvents(res.body)) {\n        if (ev.type === \"done\") break;\n        answer.textContent += JSON.parse(ev.data).text; // textContent, never innerHTML\n      }\n      setBusy(false, \"\");\n    } catch (err) {\n      setBusy(false, err.name === \"AbortError\" ? \"Stopped.\" : `Could not answer: ${err.message}`);\n    }\n  });\n</script>\n</html>"
    },
    {
     "part": "deep",
     "h": "Deep dive: common mistakes",
     "tier": "more",
     "ul": [
      "Putting the model key in frontend code. Anything the browser downloads can be read.",
      "Parsing each network chunk as a whole message: it works on localhost and fails behind a proxy.",
      "Ignoring Stop on the server, so the model keeps generating, and billing, after the user leaves.",
      "Opening an `EventSource` in every tab over HTTP/1.1: browsers allow only 6 open per browser and domain, so the seventh tab hangs."
     ]
    },
    {
     "part": "deep",
     "h": "Angular 22 building blocks",
     "tier": "more",
     "table": {
      "head": [
       "Piece",
       "What it is and how it looks"
      ],
      "rows": [
       [
        "Standalone component",
        "A class with `@Component`: a `selector`, a `template` (or `templateUrl`) and styles. Standalone is the default since v19: a component lists the others it uses in `imports`."
       ],
       [
        "Template and binding",
        "HTML plus `{{ value }}` to show data, `[disabled]=\"busy()\"` to set a property, `(click)=\"send()\"` for events, and `@if` and `@for` for control flow; `@for` needs a `track` key, such as `track item.id`."
       ],
       [
        "Signal",
        "A value that tells Angular when it changes: `count = signal(0)`, read with `count()`, change with `set` or `update`; `computed()` derives a read-only one. Since v21 apps are zoneless by default: Angular no longer uses the ZoneJS library to notice changes, and a changed signal that a template reads triggers an update."
       ],
       [
        "Service and dependency injection",
        "A class for shared logic such as API calls. Angular creates it and hands it to whoever asks with `inject(AskService)`. The v22 docs show `@Service()`, a shorthand for `@Injectable({ providedIn: 'root' })`, which older code uses."
       ],
       [
        "Router",
        "A `Routes` array maps paths to components, such as `{path: 'admin', component: AdminPage}`, given to `provideRouter(routes)` in the app config. `user/:id` captures a parameter; a final `**` route catches the rest."
       ],
       [
        "HttpClient",
        "Angular's HTTP service, injectable by default since v21 and built on `fetch` by default since v22. It returns Observables (RxJS objects that deliver values to subscribers) of the response body, and no request goes out until you subscribe."
       ],
       [
        "Forms",
        "Reactive forms for central forms, template-driven forms for simple ones, and the newer Signal Forms (`form()` from `@angular/forms/signals`, bound with `[formField]`), marked New in the v22 docs."
       ],
       [
        "CLI",
        "`ng new my-app`, `ng serve --open` (at http://localhost:4200/), `ng generate service ask`, and `ng build`, which writes to `dist/` under the project name."
       ]
      ]
     }
    },
    {
     "part": "deep",
     "h": "The same page in Angular: a service and a component (written from the v22 docs, not compiled here)",
     "tier": "more",
     "code": "// ask.service.ts: the API call lives in a service.\nimport { Service } from '@angular/core';\nimport { readEvents } from './sse'; // sse.js saved as sse.ts, with body: ReadableStream<Uint8Array<ArrayBuffer>>\n\n@Service() // v22 shorthand for @Injectable({ providedIn: 'root' })\nexport class AskService {\n  async *ask(question: string, signal: AbortSignal) {\n    const res = await fetch('/api/ask', {\n      method: 'POST',\n      headers: { 'Content-Type': 'application/json' },\n      body: JSON.stringify({ question }),\n      signal,\n    });\n    if (!res.ok) throw new Error(`HTTP ${res.status}`);\n    yield* readEvents(res.body!);\n  }\n}\n\n// ask.ts: a standalone component; its state lives in signals.\nimport { Component, inject, signal } from '@angular/core';\nimport { AskService } from './ask.service';\n\n@Component({\n  selector: 'app-ask',\n  template: `\n    <textarea #q maxlength=\"2000\"></textarea>\n    <button (click)=\"send(q.value)\" [disabled]=\"busy()\">Ask</button>\n    <button (click)=\"stop()\" [disabled]=\"!busy()\">Stop</button>\n    @if (error()) { <p role=\"alert\">{{ error() }}</p> }\n    <p>{{ answer() }}</p>\n  `,\n})\nexport class Ask {\n  private api = inject(AskService);\n  answer = signal('');\n  error = signal('');\n  busy = signal(false);\n  private controller?: AbortController;\n\n  async send(question: string) {\n    this.controller = new AbortController();\n    this.answer.set('');\n    this.error.set('');\n    this.busy.set(true);\n    try {\n      for await (const ev of this.api.ask(question, this.controller.signal)) {\n        if (ev.type === 'done') break;\n        this.answer.update((a) => a + JSON.parse(ev.data).text);\n      }\n    } catch (e) {\n      if ((e as Error).name !== 'AbortError') this.error.set((e as Error).message);\n    } finally {\n      this.busy.set(false);\n    }\n  }\n\n  stop() {\n    this.controller?.abort();\n  }\n}"
    },
    {
     "part": "deep",
     "h": "React 19.3 for contrast",
     "tier": "less",
     "p": "React 19.3 (released 2026-09-09) is the latest version as of December 2026. The topic Languages in the posting that you do not use yet covers components, props and state, so here is only what differs from Angular. React has no router, HTTP client or dependency injection of its own; react.dev recommends a framework (Next.js App Router, React Router v7 or Expo), or a build tool such as Vite. In the page above, state moves to `useState`; the `fetch` and stream loop stay. For forms, pass a function to the form's `action` prop: React calls it with a `FormData` of the named inputs and resets uncontrolled fields when it succeeds, and `useFormStatus` gives a button inside the form a `pending` flag."
    },
    {
     "part": "deep",
     "h": "EventSource or fetch with a stream",
     "tier": "more",
     "table": {
      "head": [
       "Question",
       "EventSource",
       "fetch and res.body"
      ],
      "rows": [
       [
        "Method and body",
        "GET to a URL only, no body",
        "Any method and body, such as a JSON question"
       ],
       [
        "Headers",
        "None you can set; the only option is `withCredentials`",
        "Any, such as `Authorization`"
       ],
       [
        "Parsing",
        "Built in: `onmessage` and named events",
        "Yours: decode, buffer, split on blank lines"
       ],
       [
        "Reconnects",
        "Automatic; a `retry:` line sets the delay in ms",
        "Yours to write, if you need it"
       ],
       [
        "Stopping",
        "`close()`",
        "`AbortController`"
       ]
      ]
     }
    },
    {
     "part": "deep",
     "h": "Node.js beyond the event loop",
     "tier": "more",
     "ul": [
      "Versions: nodejs.org lists 26 (the newest), 24 and 22 as LTS (long-term support) lines in December 2026. From Node.js 27 on, every major version becomes LTS after six months as Current. Run an LTS line in production.",
      "Scripts: `npm run dev` runs the `dev` entry of `scripts` in `package.json`; `npm start` and `npm test` run theirs. `pre` and `post` scripts run around the script with the matching name, and npm puts `node_modules/.bin` on the PATH, so project tools such as `ng` run by name. `node --run dev` is faster but skips `pre` and `post` scripts on purpose.",
      "ES modules: `\"type\": \"module\"` in `package.json` makes `.js` files ES modules (`import` and `export`); a `.mjs` file is always an ES module and a `.cjs` file always CommonJS, the older `require` format. Set the field: without it Node.js guesses, which costs time.",
      "Settings: `node --env-file=.env server.js` loads the file into `process.env` (no longer experimental since 24.10 and 22.21). A variable already set in the environment wins, a missing file is an error, and `--env-file-if-exists` skips it. Keep `.env` out of git.",
      "`node --watch server.js` restarts when the entry file or anything it imports changes; watch mode is stable since 22.0 and 20.13.",
      "A small backend: the built-in `node:http`, as in the example, or Express 5, which adds routing and middleware: `app.get('/', (req, res) => { res.send('Hello World!'); })`, then `app.listen(3000)`."
     ]
    }
   ],
   "check": [
    {
     "q": "Why can `JSON.parse` fail on a streamed answer that the server sent correctly?",
     "a": "A network chunk is not a message, so one event can arrive in two pieces. Buffer the text and parse each event after its blank line."
    },
    {
     "q": "`fetch` or `EventSource` for a question sent by POST?",
     "a": "`fetch`, then read `res.body` as a stream. `EventSource` opens only a GET and cannot send a body or an auth header."
    },
    {
     "q": "Where does the model key live, and how does the page show the answer safely?",
     "a": "On the backend, in `process.env`. The page uses `textContent`, because model output is untrusted and `innerHTML` can open the door to cross-site scripting."
    }
   ],
   "sources": [
    {
     "title": "MDN: Window.sessionStorage",
     "url": "https://developer.mozilla.org/en-US/docs/Web/API/Window/sessionStorage",
     "why": "One tab, survives a reload, ends when the tab is closed; a page with an opener starts with a copy. Read 2026-12-24."
    },
    {
     "title": "MDN: Window.localStorage",
     "url": "https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage",
     "why": "No end date, one store for each origin. Read 2026-12-24."
    },
    {
     "title": "MDN: Storage quotas and eviction criteria",
     "url": "https://developer.mozilla.org/en-US/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria",
     "why": "5 MiB of local storage and 5 MiB of session storage per origin; QuotaExceededError. Read 2026-12-24."
    },
    {
     "title": "MDN: Using HTTP cookies",
     "url": "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies",
     "why": "HttpOnly, about 4 KB per cookie, session cookies. Read 2026-12-24."
    },
    {
     "title": "Angular versioning and releases",
     "url": "https://angular.dev/reference/releases",
     "why": "Angular 22 released 2026-06-03 and supported to 2028-06; 12-month majors from v22. Read 2026-12-23."
    },
    {
     "title": "Angular: Anatomy of components",
     "url": "https://angular.dev/guide/components",
     "why": "Standalone by default since 19.0.0, imports, selector and template. Read 2026-12-23."
    },
    {
     "title": "Angular: Signals",
     "url": "https://angular.dev/guide/signals",
     "why": "signal, set, update, computed and effect. Read 2026-12-23."
    },
    {
     "title": "Angular without ZoneJS (Zoneless)",
     "url": "https://angular.dev/guide/zoneless",
     "why": "Zoneless is the default in v21 and later; what triggers change detection. Read 2026-12-23."
    },
    {
     "title": "Angular: Creating and using services",
     "url": "https://angular.dev/guide/di/creating-and-using-services",
     "why": "@Service() as shorthand for @Injectable providedIn root, inject(), ng generate service. Read 2026-12-23."
    },
    {
     "title": "Angular: Making HTTP requests",
     "url": "https://angular.dev/guide/http/making-requests",
     "why": "HttpClient returns cold Observables; available by default since v21 and fetch by default (setup page). Read 2026-12-23."
    },
    {
     "title": "Angular: Serving Angular apps for development",
     "url": "https://angular.dev/tools/cli/serve",
     "why": "Proxy file for /api/** and the proxyConfig option; restart after changes. Read 2026-12-23."
    },
    {
     "title": "React: the form component",
     "url": "https://react.dev/reference/react-dom/components/form",
     "why": "Function passed to action gets FormData, resets uncontrolled fields; useFormStatus pending. Versions page: 19.3.0 on 2026-09-09. Read 2026-12-23."
    },
    {
     "title": "MDN: Using server-sent events",
     "url": "https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events/Using_server-sent_events",
     "why": "Event stream format, text/event-stream, reconnects, the limit of 6 connections over HTTP/1.1. EventSource constructor page: only withCredentials. Read 2026-12-23."
    },
    {
     "title": "MDN: AbortSignal",
     "url": "https://developer.mozilla.org/en-US/docs/Web/API/AbortSignal",
     "why": "Aborted fetch rejects with an AbortError DOMException; TimeoutError for AbortSignal.timeout. Read 2026-12-23."
    },
    {
     "title": "Node.js v26 command-line options",
     "url": "https://nodejs.org/api/cli.html",
     "why": "--env-file, --env-file-if-exists, --watch and --run, with their history. Packages page: the type field. Read 2026-12-23."
    },
    {
     "title": "npm Docs: scripts (npm 12)",
     "url": "https://docs.npmjs.com/cli/v12/using-npm/scripts",
     "why": "npm run, pre and post scripts, node_modules/.bin on the PATH. Read 2026-12-23."
    }
   ]
  },
  {
   "id": "ginf-django",
   "title": "Python web backends with Django: the request path, migrations, DRF and Celery",
   "roles": [
    "solutions",
    "support",
    "data-ai"
   ],
   "topics": [
    "python",
    "web",
    "api",
    "databases",
    "pipelines"
   ],
   "imp": {
    "solutions": "more",
    "support": "more",
    "data-ai": "more"
   },
   "order": 75,
   "from": "research/49-gaps-infra-2026-12-23.md#django",
   "sub": "How a request travels through Django to the database and back, how to read its tracebacks and count its queries, and the parts that FDE and support postings name: migration files, Django REST framework, Celery tasks and an OpenAPI contract with generated TypeScript types.",
   "when": "About 12 minutes",
   "blocks": [
    {
     "part": "short",
     "h": "Short answer",
     "tier": "more",
     "ask": "A customer says one page of your Django app is slow and another shows a server error. Walk me through how a request moves through Django, and where you would look for each problem.",
     "p": "Middleware runs first. Then Django matches the URL against `urlpatterns` and calls the view. The view reads the database through the ORM, Django's object-relational mapper, and returns a template or JSON. When a page fails, I read the traceback from the bottom to our own code. When it is slow, I count queries: one per row is N+1, fixed with `select_related` or `prefetch_related`. Migrations change the schema, and Celery workers run slow jobs."
    },
    {
     "part": "points",
     "h": "Key points",
     "tier": "more",
     "ul": [
      "Request path: middleware runs top-down in `MIDDLEWARE` order, the resolver tries `urlpatterns` in order and calls the first match's view with the captured values, and the response goes back through the middleware in reverse.",
      "QuerySets are lazy: building one runs no SQL; looping over it or printing it does. A serializer that reads `order.customer.name` on each row turns one query into 1 + N.",
      "Migrations: `makemigrations` writes a file from model changes, `migrate` applies it, `showmigrations` lists what ran, and `sqlmigrate` prints the SQL for review.",
      "DRF (Django REST framework): a serializer validates input and turns models into JSON, a `ModelViewSet` gives list, retrieve, create, update and destroy, and a router makes the URLs. The default permission is `AllowAny`, so set your own.",
      "Celery: the app puts task messages on a broker, a message queue such as Redis, RabbitMQ or SQS; workers run them, and one beat process sends scheduled tasks. Tasks can run twice, so make them idempotent: a second run changes nothing."
     ]
    },
    {
     "part": "who",
     "p": "Who needs this. Solutions engineer: More important, Chooch FDE posting: Django, DRF, the ORM and migrations, Celery schedules, and OpenAPI with drf-spectacular and generated TypeScript types. Cloud support: More important, Canvas Medical asks support to read Django code with AI co-pilots to find likely causes; its card lists the Django request path as missing. Data and AI: More important, Navy Federal names Django or Flask for back-end services."
    },
    {
     "part": "followups",
     "h": "Follow-up questions",
     "tier": "more",
     "ul": [
      "**A page returns 500 for an order ID that does not exist. What do you check?** The traceback's last line. `Order.DoesNotExist: Order matching query does not exist.` means the view called `get()` on a missing row. `get_object_or_404` raises `Http404` instead, so the user gets a 404.",
      "**How do you prove a page has an N+1 problem?** Count the queries. With `DEBUG` on, `connection.queries` lists each SQL statement and its time; in a test, `assertNumQueries` fails when the count changes. Then `explain()` shows the query's plan.",
      "**Why is `DEBUG = True` in production a problem?** Django's docs forbid it: error pages show details of your code and settings, and Django keeps every SQL query in memory. With `DEBUG` off, set `ALLOWED_HOSTS`.",
      "**Two branches both added a migration 0004. What happens?** `migrate` stops with a `CommandError` about multiple leaf nodes (two latest migrations). Run `makemigrations --merge`, read the merge migration it writes, run the tests, and commit it.",
      "**When does DRF return 401, and when 403?** 403 when the user is known but not allowed. With no credentials, 401 only if the first authentication class sends a `WWW-Authenticate` header; otherwise 403.",
      "**What does `acks_late=True` change in Celery?** The worker acknowledges after the task ends, so a crash of the whole worker reruns it. If only the child process dies, that needs `task_reject_on_worker_lost` too. Keep tasks idempotent."
     ]
    },
    {
     "part": "trap",
     "h": "Trap",
     "tier": "more",
     "trap": "**I'll import the model class in my data migration.** Use `apps.get_model(\"orders\", \"Order\")`, the model as it was at that migration. Django's docs warn that a direct import gives the wrong version."
    },
    {
     "part": "trap",
     "h": "Trap",
     "tier": "more",
     "trap": "**I'll fix a migration conflict by deleting the other branch's file.** Databases that already ran it still record it. Run `makemigrations --merge`, which writes a merge migration that depends on both."
    },
    {
     "part": "trap",
     "h": "Trap",
     "tier": "more",
     "trap": "**Running beat in every web container gives us redundancy.** Celery's docs say to run one scheduler per schedule, or you get duplicate tasks."
    },
    {
     "part": "trap",
     "h": "Trap",
     "tier": "more",
     "trap": "**`prefetch_related` and `select_related` do the same thing.** `select_related` joins a foreign key in the same SQL query; `prefetch_related` runs a separate query per relation and joins in Python, which also handles many-to-many."
    },
    {
     "part": "deep",
     "h": "Deep dive: what it is",
     "tier": "more",
     "p": "Django is a Python web framework with what a database-backed site needs: URL routing, views, an ORM (object-relational mapper: Python classes for tables, which writes the SQL for you), templates, an admin and migrations. Django REST framework (DRF) adds JSON APIs on top. Celery is a separate task queue for work that should not run inside a web request, such as daily rollups or calls to slow outside services. As of December 2026 the latest release is Django 6.1.4, 5.2 is the long-term support line (supported to April 2028), DRF 3.18 supports Django 5.2 to 6.1, and Celery's stable line is 5.7."
    },
    {
     "part": "deep",
     "h": "Deep dive: why the job needs it",
     "tier": "more",
     "p": "Chooch's Forward Deployed Engineer posting runs its backend on Django, DRF, Celery and PostgreSQL, asks for the ORM, migrations and data migrations, runs daily rollups on Celery schedules, and keeps an OpenAPI contract with drf-spectacular and generated TypeScript types; its card lists all of these as missing. Canvas Medical's Technical Support Specialist posting asks support to read Django code with AI co-pilots to find likely causes, and its card lists the Django request path as missing. Navy Federal's Associate AI Engineer posting names Django or Flask for back-end services."
    },
    {
     "part": "deep",
     "h": "Deep dive: how it works, step by step",
     "tier": "more",
     "ol": [
      "An application server hands the HTTP request to Django, which builds an `HttpRequest` object.",
      "Middleware (hooks around every request) runs top-down in the order of the `MIDDLEWARE` setting. A middleware can answer early, and then the view never sees the request.",
      "The URL resolver loads `ROOT_URLCONF` and tries each entry of `urlpatterns` in order; the first match wins. `path(\"orders/<int:pk>/\", views.order_detail)` calls the view with `pk` as an integer.",
      "The view builds QuerySets through the ORM. No SQL runs until a QuerySet is used, for example by a loop or by a serializer.",
      "The view returns an `HttpResponse`: a rendered template, or JSON from a DRF serializer.",
      "The response passes back up through the middleware in reverse order.",
      "When no pattern matches, or the view raises an exception, Django calls an error-handling view: a 404 for `Http404`, a 500 for an unhandled error such as `DoesNotExist`."
     ]
    },
    {
     "part": "deep",
     "h": "Deep dive: a worked example, a practice app: a model, a serializer, a viewset, a query-count test and a scheduled task",
     "tier": "more",
     "p": "This is the small app worth building before a Django technical round. The order list shows each order's customer name. Without `select_related`, the serializer's `customer.name` costs one more query per order, so 5 orders make 6 queries; the test pins the count at 1. A beat schedule runs a daily rollup at 7:30, and the task retries failed outside calls with backoff. Written from the Django 6.1, DRF 3.18 and Celery 5.7 docs and checked for Python syntax only: Django is not installed on this computer, so it was not run."
    },
    {
     "part": "deep",
     "code": "# orders/models.py\nfrom django.db import models\n\n\nclass Customer(models.Model):\n    name = models.CharField(max_length=200)\n\n\nclass Order(models.Model):\n    customer = models.ForeignKey(Customer, on_delete=models.CASCADE, related_name=\"orders\")\n    total = models.DecimalField(max_digits=10, decimal_places=2)\n    created = models.DateTimeField(auto_now_add=True)\n\n# orders/serializers.py\nfrom rest_framework import serializers\nfrom .models import Order\n\n\nclass OrderSerializer(serializers.ModelSerializer):\n    customer_name = serializers.CharField(source=\"customer.name\", read_only=True)\n\n    class Meta:\n        model = Order\n        fields = [\"id\", \"customer\", \"customer_name\", \"total\", \"created\"]\n\n# orders/views.py\nfrom rest_framework import viewsets\nfrom .models import Order\nfrom .serializers import OrderSerializer\n\n\nclass OrderViewSet(viewsets.ModelViewSet):\n    # select_related joins each order's customer into the same query.\n    # Without it, customer_name costs one more query per order: 1 + N.\n    queryset = Order.objects.select_related(\"customer\").order_by(\"-created\")\n    serializer_class = OrderSerializer\n\n# proj/urls.py\nfrom django.urls import include, path\nfrom rest_framework import routers\nfrom orders.views import OrderViewSet\n\nrouter = routers.DefaultRouter()\nrouter.register(r\"orders\", OrderViewSet)  # /api/orders/ and /api/orders/{pk}/\nurlpatterns = [path(\"api/\", include(router.urls))]\n\n# orders/tests.py\nfrom django.test import TestCase\nfrom .models import Customer, Order\n\n\nclass OrderListTest(TestCase):\n    def test_list_costs_one_query(self):\n        for i in range(5):\n            Order.objects.create(customer=Customer.objects.create(name=f\"c{i}\"), total=10)\n        with self.assertNumQueries(1):  # fails, showing 6 queries, if select_related is removed\n            self.client.get(\"/api/orders/\")\n\n# proj/celery.py\nimport os\nfrom celery import Celery\nfrom celery.schedules import crontab\n\nos.environ.setdefault(\"DJANGO_SETTINGS_MODULE\", \"proj.settings\")\napp = Celery(\"proj\")\napp.config_from_object(\"django.conf:settings\", namespace=\"CELERY\")\napp.autodiscover_tasks()\napp.conf.beat_schedule = {\n    \"daily-totals\": {\"task\": \"orders.tasks.rollup_yesterday\", \"schedule\": crontab(hour=7, minute=30)},\n}\n\n# proj/__init__.py: load the app with Django, so @shared_task uses it\nfrom .celery import app as celery_app\n\n__all__ = (\"celery_app\",)\n\n# orders/tasks.py\nfrom celery import shared_task\nfrom requests import RequestException\n\n\n@shared_task(autoretry_for=(RequestException,), retry_backoff=True, retry_kwargs={\"max_retries\": 5})\ndef rollup_yesterday():\n    # Replace yesterday's row in the report table, never add to it,\n    # so a retry or a second run leaves the same numbers.\n    ..."
    },
    {
     "part": "deep",
     "h": "Deep dive: common mistakes",
     "tier": "more",
     "ul": [
      "Calling `get()` with an ID from the URL without handling `DoesNotExist`, so a bad ID becomes a 500 instead of a 404.",
      "Testing with ten rows and missing the N+1 that shows up with ten thousand. Pin the query count with `assertNumQueries`.",
      "Leaving `DEBUG = True` in production.",
      "Combining schema changes and `RunPython` in one migration on PostgreSQL. Django's docs warn of errors such as `cannot ALTER TABLE \"mytable\" because it has pending trigger events`.",
      "Calling `task.delay()` inside a database transaction: the worker can start before the row is committed and not find it. Use `delay_on_commit()`."
     ]
    },
    {
     "part": "deep",
     "h": "Read a Django traceback",
     "tier": "more",
     "p": "Read it from the bottom. The last line names the exception and its message, and the frames above show where it was raised. Find the last frame in your own code, such as `orders/views.py`, and read that line first; the framework frames show how Django got there, not what went wrong. `Order.DoesNotExist: Order matching query does not exist.` means a `get()` found no row, and `MultipleObjectsReturned` means it found more than one. With `DEBUG = True` the browser shows a detailed error page; in production, read the traceback in the server log or the error tracker."
    },
    {
     "part": "deep",
     "h": "Slow pages: count the queries first",
     "tier": "more",
     "ul": [
      "Get the evidence: with `DEBUG = True`, `django.db.connection.queries` lists every SQL statement and its time, and `reset_queries()` clears the list. In tests, `with self.assertNumQueries(1):` fails when the count changes.",
      "One query per row is the N+1 problem, explained in the topic on slow queries. For a foreign key or one-to-one, `select_related(\"customer\")` adds a SQL join. For many-to-many or reverse relations, `prefetch_related(\"tags\")` runs one query per relation and joins in Python.",
      "In DRF, put the fix in the viewset's `queryset` or `get_queryset()`, because the serializer is what walks the relations.",
      "Then `print(Order.objects.filter(total__gt=100).explain())` shows the database's plan, such as a sequential scan that needs an index."
     ]
    },
    {
     "part": "deep",
     "h": "Migrations: the commands",
     "tier": "more",
     "table": {
      "head": [
       "Command",
       "What it does"
      ],
      "rows": [
       [
        "`makemigrations`",
        "Writes new migration files from your model changes. Review and commit them with the code."
       ],
       [
        "`migrate`",
        "Applies the migrations that have not run. `migrate orders 0003` moves the app to that migration, and `migrate orders zero` unapplies all of them."
       ],
       [
        "`showmigrations`",
        "Lists migrations and marks the applied ones with `[X]`."
       ],
       [
        "`sqlmigrate orders 0004`",
        "Prints the SQL that a migration will run, for review before production."
       ],
       [
        "`makemigrations --check`",
        "Exits with an error when models changed without a migration: a cheap CI check."
       ],
       [
        "`makemigrations --merge`",
        "Fixes a conflict: two migrations that follow the same parent."
       ],
       [
        "`migrate --fake`",
        "Marks migrations as applied without running their SQL. Only for repairing the record, never to skip a change."
       ]
      ]
     }
    },
    {
     "part": "deep",
     "h": "A data migration: fill a new column for old rows",
     "tier": "more",
     "code": "# orders/migrations/0003_fill_status.py\n# Made with: python manage.py makemigrations --empty --name fill_status orders\n# 0002 added a status field; this fills it for the orders that existed before.\nfrom django.db import migrations\n\n\ndef fill_status(apps, schema_editor):\n    Order = apps.get_model(\"orders\", \"Order\")  # the model as of this migration\n    Order.objects.filter(status=\"\").update(status=\"open\")\n\n\nclass Migration(migrations.Migration):\n    dependencies = [(\"orders\", \"0002_order_status\")]\n    operations = [migrations.RunPython(fill_status, migrations.RunPython.noop)]"
    },
    {
     "part": "deep",
     "h": "Django REST framework",
     "tier": "more",
     "ul": [
      "Serializer: turns model instances into JSON and checks input. `serializer.is_valid(raise_exception=True)` raises a `ValidationError`, which DRF returns as a 400 that lists each field's errors. A `ModelSerializer` builds its fields and validators from the model and has default `create()` and `update()`.",
      "ViewSet: one class per resource, with actions instead of `get()` and `post()`. A `ModelViewSet` has `list`, `retrieve`, `create`, `update`, `partial_update` and `destroy`; `@action` adds your own.",
      "Router: `DefaultRouter` makes the URLs, such as `orders/` (named `order-list`) and `orders/{pk}/` (`order-detail`), plus an API root. Give `basename` when the viewset has no `queryset` attribute.",
      "Scope data to the user in `get_queryset()`, such as `return self.request.user.accounts.all()`, so one customer cannot read another's rows.",
      "Permissions: the default is `AllowAny`, so set `DEFAULT_PERMISSION_CLASSES`, for example to `IsAuthenticated`. The topic on sign-in covers the tokens themselves."
     ]
    },
    {
     "part": "deep",
     "h": "Celery: background and scheduled tasks",
     "tier": "more",
     "ul": [
      "Parts: the app sends a task message to a broker (RabbitMQ, Redis and Amazon SQS are the stable choices), a worker (`celery -A proj worker -l INFO`) runs it, and beat (`celery -A proj beat`) sends tasks on a schedule, such as `crontab(hour=7, minute=30)`.",
      "Run one beat process per schedule. Celery's docs warn that two schedulers send duplicate tasks.",
      "Retries: `autoretry_for=(RequestException,)` retries on those errors; `retry_backoff=True` waits 1, 2, 4 seconds and so on, up to `retry_backoff_max` (600 seconds by default); `retry_jitter`, on by default, picks a random delay up to that value; `max_retries` defaults to 3.",
      "Acknowledgment: by default a worker acknowledges a message just before it runs the task, so a task cut off by a crash is not run again. `acks_late=True` acknowledges after the task ends, so a crash of the whole worker runs it again. If only the child process is killed, a rerun also needs `task_reject_on_worker_lost`. Either way, write tasks that are safe to run twice: replace a day's totals instead of adding to them.",
      "Transactions: `delay_on_commit()` (Celery 5.4 and later) sends the task only after the database transaction commits, so the worker finds the new row."
     ]
    },
    {
     "part": "deep",
     "h": "An OpenAPI contract and generated TypeScript types",
     "tier": "more",
     "code": "# settings.py\nINSTALLED_APPS = [..., \"rest_framework\", \"drf_spectacular\"]\nREST_FRAMEWORK = {\"DEFAULT_SCHEMA_CLASS\": \"drf_spectacular.openapi.AutoSchema\"}\n\n# proj/urls.py: serve the schema and a docs page\nfrom drf_spectacular.views import SpectacularAPIView, SpectacularSwaggerView\nurlpatterns += [\n    path(\"api/schema/\", SpectacularAPIView.as_view(), name=\"schema\"),\n    path(\"api/schema/swagger-ui/\", SpectacularSwaggerView.as_view(url_name=\"schema\"), name=\"swagger-ui\"),\n]\n\n# In CI: write the contract, then the TypeScript types, then type-check the frontend\npython manage.py spectacular --file schema.yml\nnpx openapi-typescript schema.yml -o src/api/schema.d.ts\n\n// In the React app: types come from the contract\nimport type { components } from \"./api/schema\";\ntype Order = components[\"schemas\"][\"Order\"];\n// A renamed serializer field now breaks the frontend build, not production.\n\n# drf-spectacular 0.30.0 (PyPI, July 2026) lists Django up to 6.0 and DRF up to 3.17:\n# check its changelog before pairing it with Django 6.1 or DRF 3.18.\n# openapi-typescript reads OpenAPI 3.0 and 3.1, so keep the schema at one of those."
    }
   ],
   "check": [
    {
     "q": "What happens between the request and the response in Django?",
     "a": "Middleware runs top-down, the first matching URL pattern picks the view, the view builds the response, and it goes back through the middleware in reverse."
    },
    {
     "q": "A page with 50 orders runs 51 queries. What is wrong, and what fixes it?",
     "a": "N+1: one query for the list and one more per row. Use `select_related` for a foreign key and `prefetch_related` for many-to-many."
    },
    {
     "q": "With `acks_late=True`, when does a Celery task run again?",
     "a": "When the whole worker crashes before the task ends. If only the child process dies, that also needs `task_reject_on_worker_lost`. So keep tasks idempotent."
    }
   ],
   "sources": [
    {
     "title": "Django: Download and supported versions",
     "url": "https://www.djangoproject.com/download/",
     "why": "6.1.4 is the latest release; 5.2 LTS supported to April 2028. Read 2026-12-23."
    },
    {
     "title": "Django 6.1: URL dispatcher",
     "url": "https://docs.djangoproject.com/en/6.1/topics/http/urls/",
     "why": "How Django processes a request: ROOT_URLCONF, urlpatterns in order, path converters, error views. Read 2026-12-23."
    },
    {
     "title": "Django 6.1: Middleware",
     "url": "https://docs.djangoproject.com/en/6.1/topics/http/middleware/",
     "why": "Request phase top-down, response phase in reverse, short-circuiting. Read 2026-12-23."
    },
    {
     "title": "Django 6.1: QuerySet API reference",
     "url": "https://docs.djangoproject.com/en/6.1/ref/models/querysets/",
     "why": "Lazy QuerySets, select_related, prefetch_related, explain(). Read 2026-12-23."
    },
    {
     "title": "Django 6.1: Testing tools",
     "url": "https://docs.djangoproject.com/en/6.1/topics/testing/tools/",
     "why": "assertNumQueries; the models FAQ adds connection.queries when DEBUG is on. Read 2026-12-23."
    },
    {
     "title": "Django 6.1: Settings",
     "url": "https://docs.djangoproject.com/en/6.1/ref/settings/",
     "why": "Never deploy with DEBUG on; DEBUG keeps every SQL query; ALLOWED_HOSTS. Read 2026-12-23."
    },
    {
     "title": "Django 6.1: django-admin and manage.py",
     "url": "https://docs.djangoproject.com/en/6.1/ref/django-admin/",
     "why": "makemigrations (--empty, --check, --merge), migrate (zero, --fake), showmigrations, sqlmigrate. Read 2026-12-23."
    },
    {
     "title": "Django 6.1: Migration operations",
     "url": "https://docs.djangoproject.com/en/6.1/ref/migration-operations/",
     "why": "RunPython, historical models, RunPython.noop, the PostgreSQL warning. Read 2026-12-23."
    },
    {
     "title": "Django REST framework: Permissions",
     "url": "https://www.django-rest-framework.org/api-guide/permissions/",
     "why": "AllowAny default, DEFAULT_PERMISSION_CLASSES, 401 or 403. Read with the Serializers, ViewSets and Routers pages. Read 2026-12-23."
    },
    {
     "title": "Celery 5.7 user guide: Tasks",
     "url": "https://docs.celeryq.dev/en/stable/userguide/tasks.html",
     "why": "autoretry_for, retry_backoff, retry_jitter, max_retries, acks_late and idempotent tasks. Read 2026-12-23."
    },
    {
     "title": "Celery 5.7 user guide: Periodic Tasks",
     "url": "https://docs.celeryq.dev/en/stable/userguide/periodic-tasks.html",
     "why": "beat, crontab schedules, and only one scheduler per schedule. Read 2026-12-23."
    },
    {
     "title": "drf-spectacular: Sane and flexible OpenAPI schema generation",
     "url": "https://drf-spectacular.readthedocs.io/en/latest/readme.html",
     "why": "Settings, the spectacular command and the schema views; openapi-ts.dev for the TypeScript side. Read 2026-12-23."
    }
   ]
  },
  {
   "id": "ginf-access",
   "title": "Access lifecycle: joiners, movers and leavers",
   "roles": [
    "support",
    "devops",
    "solutions",
    "data-ai",
    "analyst",
    "pm"
   ],
   "topics": [
    "itsupport",
    "api"
   ],
   "imp": {
    "support": "more",
    "devops": "more",
    "solutions": "more",
    "data-ai": "more",
    "analyst": "less",
    "pm": "less"
   },
   "order": 75,
   "from": "research/49-gaps-infra-2026-12-23.md#access",
   "sub": "How a hire, a job change and a departure flow from the HR system to the identity provider and every app, how to remove a leaver with proof, and how an access review runs. For IT help desk, DevOps, implementation and people engineering interviews.",
   "when": "About 14 minutes",
   "blocks": [
    {
     "part": "short",
     "h": "Short answer",
     "tier": "more",
     "ask": "Walk me through what happens to a person's access from their first day to their last.",
     "p": "Access follows the HR record. A hire gets an account and the standard access for the job; anything more needs someone else's approval. A mover gets the new job's access, and the old job's access goes after a short handover. For a leaver, we disable the account at the HR time, revoke sessions, and close apps outside single sign-on by hand. Access reviews and a timed record prove it."
    },
    {
     "part": "points",
     "h": "Key points",
     "tier": "more",
     "ul": [
      "**HR is the source.** Workday or Rippling sends hires, changes and departures with dates. The identity provider matches each worker by employee ID, never by name or email, and passes changes on to apps by SCIM.",
      "**Joiner:** the account exists before day one, often disabled until the start date. Birthright access comes by rule; anything else is a request approved by a manager or app owner, never by the requester.",
      "**Mover:** add the new job's access and remove the old job's after a short handover, or access piles up over the years (privilege creep).",
      "**Leaver:** disable the account and revoke sessions first, then groups, licenses, devices, data handover, apps without single sign-on, the person's API tokens and shared passwords. Delete only after the retention period.",
      "**Proof:** a ticket with a time on each step, and periodic access reviews where owners confirm or remove each person's access."
     ]
    },
    {
     "part": "who",
     "p": "Who needs this. Cloud support: More important, Sardine IT Helpdesk posting: follow offboarding procedures to revoke access and reclaim licenses; the card infers an offboarding walk-through. American Forests manages user access and permissions. DevOps: More important, Verisign SRE, AI Platform posting: user onboarding, access provisioning and access lifecycle; TherapyNotes asks for least privilege and auditability. Solutions engineer: More important, Torc Robotics card: joiner, mover and leaver flows from Workday into identity, as a likely exercise; Keeper Security posting names provisioning and directory services. Data and AI: More important, vCluster Labs People Engineer posting: automate the employee lifecycle from offer through onboarding to offboarding (Rippling, Notion, Slack, Google Workspace). Analyst: Less important, Deepgram People AI Operations names onboarding and an Okta identity stack as a plus; no round is known to test it, and only the identity part is here. Program manager: Less important, Alarm.com Program Manager, Corporate IT asks for audited environments (SOX, SOC 2, ISO 27001); access reviews are not named in the posting."
    },
    {
     "part": "followups",
     "h": "Follow-up questions",
     "tier": "more",
     "ul": [
      "**Why disable first and delete later?** A disabled account can return and keeps its data for handover. Okta's delete cannot be undone, and Google Workspace can restore a deleted user for only 20 days.",
      "**The account is disabled. Can the person still get in?** For a while. Access tokens last 60 to 90 minutes by default, though Exchange, SharePoint and Teams cut access sooner. Revoke sessions, and check apps that keep their own.",
      "**How does a new hire sign in on day one?** Entra's pre-hire workflow template runs 7 days before the hire date. It generates a Temporary Access Pass, a time-limited sign-in code, and emails it to the manager by default.",
      "**What about apps with no single sign-on or provisioning?** List them, each with an owner. Microsoft advises a set process for apps that need manual deprovisioning, such as a ticket raised for the app owner.",
      "**Someone moves from Finance to Sales. When does the Finance access go?** After a handover window. Entra's job change templates remove all of the person's access package assignments, after 15 days by default.",
      "**What does an auditor want to see for a leaver?** The HR termination time, the time each account was disabled, and the ticket. NIST SP 800-53 control PS-4 asks you to disable access within a set time of termination.",
      "**A service account's owner leaves. What then?** Name a new owner. Microsoft asks you to record each service account's owner, purpose, permissions and expected lifetime, and to confirm it on a schedule.",
      "**What does SCIM add, if a company already has single sign-on?** Single sign-on checks people at the door. SCIM keeps the guest list up to date, and takes names off it. The identity provider calls the app's SCIM API: GET `/Users` with a filter to find someone, POST to create, PATCH or PUT to change or switch off. Without it, a person who left can't sign in, but the account, its data and its API tokens may stay.",
      "**Someone who left still has access to one app. What do you check?** I treat it as urgent and switch the account off by hand first. Then I look for the cause in three steps. Did the identity provider send the change? Its provisioning log says so. Did the app act on `active=false`? An app can answer 200 and still ignore it. Did the open sessions and API tokens end too?"
     ]
    },
    {
     "part": "trap",
     "h": "Trap",
     "tier": "more",
     "trap": "**Delete the account on the last day.** Disable it first. Deleting loses files and calendar data a manager may need and cannot always be undone; delete after the retention period."
    },
    {
     "part": "trap",
     "h": "Trap",
     "tier": "more",
     "trap": "**Disabling the account ends every session.** Tokens already issued work until they expire, and apps keep their own sessions. Revoke sessions, and check the apps outside single sign-on."
    },
    {
     "part": "trap",
     "h": "Trap",
     "tier": "more",
     "trap": "**A mover just needs the new team's access.** Then the old access stays. Remove it after a short overlap, or the person ends up with the rights of two jobs."
    },
    {
     "part": "trap",
     "h": "Trap",
     "tier": "more",
     "trap": "**If reviewers ignore an access review, nothing changes.** It depends on the setting. In Entra, no response can mean Remove access, and with auto apply that removes everyone a silent reviewer was meant to check."
    },
    {
     "part": "trap",
     "h": "Trap",
     "tier": "more",
     "trap": "**A shared team login is fine if only a few people know it.** When one of them leaves, the password must change; NIST SP 800-53 AC-2 asks for that. A password vault limits who can see it."
    },
    {
     "part": "deep",
     "h": "Deep dive: what it is",
     "tier": "more",
     "p": "Access lifecycle management, also called joiner, mover, leaver (JML), gives a person access when they join, changes it when they move to another job, and removes it when they leave. The HR system (HRIS, the record of who works here, in which job, from when) is the trigger. The identity provider (IdP, the service people sign in through, such as Microsoft Entra ID or Okta) turns each HR event into an account, group memberships and app assignments, and pushes them to apps with SCIM (a standard API for creating and removing users). An access review is the periodic check that what people hold still fits their job."
    },
    {
     "part": "deep",
     "h": "Deep dive: why the job needs it",
     "tier": "more",
     "p": "Open applications in several job families name it. Sardine's IT Helpdesk Technician follows offboarding procedures to revoke access, reclaim licenses and track equipment returns, and its card infers an offboarding walk-through with the hiring manager. Verisign's SRE for the AI platform supports user onboarding, access provisioning and access lifecycle work; its card infers a question on onboarding an engineer and removing access. The Torc Robotics integration engineer card infers an exercise built on a new hire in HR, a changed record and a last day. vCluster Labs' People Engineer automates the lifecycle from offer to offboarding across Rippling, Notion, Slack and Google Workspace. TherapyNotes asks for least privilege and auditability, and Alarm.com's Corporate IT program manager for audited environments (SOX, SOC 2, ISO 27001)."
    },
    {
     "part": "deep",
     "h": "Deep dive: how it works, step by step",
     "tier": "more",
     "ol": [
      "**The event.** HR enters a hire, a change or a departure with an effective date. Hiring systems can start the flow earlier: Ashby, an applicant tracking system (ATS), sends a `candidateHire` webhook when a candidate is hired, with the start date in `offer.latestVersion.startDate`.",
      "**Matching.** The provisioning service links each HR record to one account by a stable key. Microsoft's Workday connector matches Workday's `WorkerID` to the Active Directory `EmployeeID` and writes that attribute only when it creates the account. A key such as name or email breaks at the first rename.",
      "**Joiner.** The account is made before the start date. Microsoft's planning guide asks you to decide whether future hires are created early, and whether enabled or disabled. The new email address and username can be written back to the HR record.",
      "**Birthright and requests.** Access that everyone in a department or job gets comes by rule, for example an Entra access package (a bundle of groups, apps and sites) with an automatic assignment policy `(user.department -eq \"Sales\")`. Anything else is a request with an approver who is not the requester: separation of duties.",
      "**Mover.** A new department, title or manager flows down the same way. The automatic policy removes access when the person no longer matches the rule, and can keep it for a set time for handover, such as seven days after leaving Sales. NIST SP 800-53 PS-5 asks you to review the ongoing need for access at each transfer.",
      "**Leaver.** When HR terminates a worker, Microsoft's connector disables the account in Active Directory and Entra ID. A rehire with the same worker ID gets the old account back; a new worker ID gets a new account. A change between employee and contractor creates a new account and disables the old one on the effective date.",
      "**Scope.** Scoping filters choose which HR records sync. Microsoft warns that by default users that go out of scope are disabled or deleted, so test a filter change with on-demand provisioning on a few users first.",
      "**Review.** On a schedule, owners or managers confirm or remove each person's access (NIST SP 800-53 AC-2 j and AC-6(7)). Accounts with no HR record, such as service accounts, shared logins and contractors outside HR, need a named owner, or no review will catch them."
     ]
    },
    {
     "part": "deep",
     "h": "Deep dive: a worked example, an offboarding runbook, with the record an auditor asks for",
     "tier": "more",
     "p": "Jordan Lee (made up; employee ID 10482) leaves on 2026-12-18. HR enters the termination at 16:02, effective 17:00, and ticket IT-5521 opens. The company runs Active Directory synced to Entra ID, plus Google Workspace and 13 other SaaS apps. Entra provisioning manages 11 of the 14 apps, including Google Workspace; 3 have no provisioning. At 17:00 IT disables the AD account and resets the password (Microsoft says reset it twice if the account may be compromised, against pass-the-hash, the reuse of a stolen password hash). Then it disables the user in Entra ID too, without waiting for the next directory sync, revokes the sessions and disables the two registered devices. Entra provisioning typically runs every 20 to 40 minutes. At 17:40 the 11 provisioned apps show the user deactivated; the 3 others get tasks to their owners. The team's shared social media password is changed in the vault. The laptop is locked and a return label goes out. When the retention period ends, a super admin transfers Jordan's Drive files and primary calendar to the manager while deleting the user. Every line has a time, so the record shows the disable at 17:00 against an HR time of 17:00."
    },
    {
     "part": "deep",
     "code": "Ticket IT-5521   Leaver: Jordan Lee (EmployeeID 10482)\nHR termination entered 2026-12-18 16:02, effective 17:00\n\nTime         Step                                          Evidence\n12-18 17:00  Disable-ADAccount -Identity jlee              console output saved\n12-18 17:01  Password reset (Set-ADAccountPassword)        done\n12-18 17:02  Entra user disabled (Update-MgUser)           done\n12-18 17:02  Revoke-MgUserSignInSession -UserId $User.Id   done\n12-18 17:03  Registered devices disabled (Update-MgDevice) 2 devices\n12-18 17:40  Provisioned apps: 11 of 11 deactivated        provisioning logs\n12-18 17:45  Apps without provisioning: 3 owner tasks      IT-5522, IT-5523, IT-5524\n12-18 18:05  Shared social login: password changed         vault record\n12-19 09:30  Laptop locked, return label sent              tracking number\n12-21 11:00  3 owner tasks closed                          owner replies\n01-17 10:00  Drive and primary calendar to manager,\n             Google user deleted                           admin audit log\n01-17 10:05  Ticket closed"
    },
    {
     "part": "deep",
     "h": "Deep dive: common mistakes",
     "tier": "more",
     "ul": [
      "Waiting for the next sync when the person must lose access now. Disable and revoke sessions by hand; the HR flow catches up later.",
      "Deleting the account on day one, which loses files and calendar data and the chance to undo a mistake.",
      "Forgetting access outside the identity provider: apps without single sign-on, API tokens and personal access tokens the person made, shared passwords, and scheduled jobs and service accounts they own.",
      "Matching HR records to accounts by name or email, so a rename creates a second account or links the wrong one.",
      "Changing a scoping filter on the live job. Users who fall out of scope are disabled or deleted by default.",
      "Rubber-stamp reviews: approving everyone, or setting no response to Remove access without reminders and a fallback reviewer."
     ]
    },
    {
     "part": "deep",
     "h": "The leaver checklist, in order",
     "tier": "more",
     "ul": [
      "**Cut sign-in first.** Disable the account where it lives (in a hybrid company, in Active Directory and then in Entra ID, without waiting for the sync), revoke sessions and disable registered devices. In Okta, deactivating a user ends all active Okta sessions and removes app assignments, but leaves the user in their groups.",
      "**A leave of absence is different.** Okta's suspend blocks sign-in and ends active sessions but keeps apps, groups, factors (sign-in methods) and admin roles, so the person comes back unchanged.",
      "**Then the apps.** Provisioned apps follow within a cycle. Apps without provisioning need a task to their owner. Entra cannot revoke a token an app issued itself, so revoke the person's API tokens in each tool.",
      "**Shared and owned things.** Change shared passwords, and give each service account and scheduled job the person owned a new owner.",
      "**Devices.** Lock or wipe the laptop and get it back. A wipe needs the device online, and data on the device cannot be recovered after it, so save what the company needs first. Rippling, for example, defaults to a full wipe and can send a box with a prepaid label.",
      "**Data.** In Google Workspace, transfer Drive files and the primary calendar while deleting the user; data owned only by that user and not transferred is deleted with the account.",
      "**Licenses and the record.** Remove licenses, delete after the retention period, and close the ticket with a time on each step."
     ]
    },
    {
     "part": "deep",
     "h": "Running an access review",
     "tier": "more",
     "ul": [
      "**Scope.** Pick the group or app, and whether to review everyone or guests only. Entra takes a snapshot of the members when each review starts, flattens nested groups, and can remove people only from direct membership.",
      "**Reviewers.** Group owners, chosen people, the users themselves, or each user's manager. Set a fallback reviewer for users with no manager in the directory and for groups with no owner.",
      "**Timing.** A duration in days and a repeat schedule. Entra sends reminders halfway through.",
      "**Help for reviewers.** Decision helpers flag users with no sign-in within 30 days, and you can require a justification for each decision.",
      "**When it ends.** Auto apply writes the decisions. The no-response setting can be No change, Remove access, Approve access or Take recommendations. Microsoft warns that Remove access or Take recommendations with auto apply can revoke all access to the resource if reviewers do not respond.",
      "**License.** As of December 2026, Entra access reviews need Microsoft Entra ID Governance or Microsoft Entra Suite.",
      "**The record.** Keep the decisions, who made them and when. That is the audit evidence."
     ]
    },
    {
     "part": "deep",
     "h": "HR and people systems by name",
     "tier": "less",
     "table": {
      "head": [
       "System",
       "What it is",
       "What it sends toward identity"
      ],
      "rows": [
       [
        "Workday",
        "HR and finance system (HCM, human capital management)",
        "Hires, changes and terminations, which Microsoft's Workday connector reads into Active Directory or Entra ID"
       ],
       [
        "Rippling",
        "HR and IT in one product",
        "Departures that revoke access now or at a set future time, lock or wipe the device, ship a return box, and pass Google Workspace data to a teammate"
       ],
       [
        "Ashby",
        "Applicant tracking system (ATS)",
        "A `candidateHire` webhook with the accepted offer and its start date"
       ],
       [
        "BambooHR",
        "HR system named in Deepgram's posting",
        "Not checked for this section"
       ]
      ]
     }
    },
    {
     "part": "deep",
     "h": "Service, shared and emergency accounts",
     "tier": "more",
     "p": "These accounts have no HR record, so the HR flow never removes them. Microsoft's guide to Active Directory service accounts says each service should have its own account, none should be in privileged groups, and each should be documented: owner, purpose, permission scope, risk profile, expected lifetime with a periodic attestation (the owner confirming it is still needed), and how its password is kept. A group managed service account, whose password Active Directory changes automatically, is covered in Windows administration: PowerShell scripts, Active Directory and Windows Server. NIST SP 800-53 AC-2(2) asks that temporary and emergency accounts be removed or disabled automatically after a set time, and AC-2 k asks that a shared account's password change when someone leaves the group."
    },
    {
     "part": "deep",
     "h": "NIST SP 800-53 controls behind the audit words",
     "tier": "less",
     "table": {
      "head": [
       "Control",
       "What it asks"
      ],
      "rows": [
       [
        "AC-2 e, f",
        "Approve requests to create accounts; create, enable, change, disable and remove them by policy"
       ],
       [
        "AC-2 h, l",
        "Tell account managers when a person leaves, moves or no longer needs an account; tie account work to the termination and transfer process"
       ],
       [
        "AC-2 j",
        "Review accounts at a set frequency"
       ],
       [
        "AC-2(3)",
        "Disable accounts that expired, have no user, break policy or sit inactive"
       ],
       [
        "AC-5",
        "Write down which duties must be split between people, and set access to match"
       ],
       [
        "AC-6(7)",
        "Review privileges and remove the ones no longer needed"
       ],
       [
        "PS-4",
        "At termination: disable access within a set time, revoke credentials, get company property back, keep access to the work the person controlled"
       ],
       [
        "PS-5",
        "At transfer: review the ongoing need for access and change it"
       ]
      ]
     }
    },
    {
      "h": "More to know",
      "ul": [
        "Okta and Entra ID do not send the same thing. Okta sends \"replace\" with `{\"active\": false}`. It never sends DELETE, and it sends nothing when a user is only suspended. By default, Entra ID sends \"Replace\" with a capital R and the text \"False\"; the flag `aadOptscim062020` in the address switches to the standard form. If most calls fail, Entra ID tries only once a day, and stops after more than four weeks.",
        "Three details for people who build or debug SCIM. Pages start at 1, not at 0. For a user that exists already, Okta expects a 409. And SCIM and SAML must name the user in the same way: on GitHub, the SCIM `userName` has to match the SAML `NameID`."
      ],
      "tier": "more",
      "part": "deep"
    }
   ],
   "check": [
    {
     "q": "Put the steps for a leaver in order.",
     "a": "Disable the account at the HR time and revoke sessions. Then groups, licenses, devices, apps outside single sign-on, API tokens and shared passwords. Delete only later."
    },
    {
     "q": "You disable an Entra account. How long can an access token still work?",
     "a": "60 to 90 minutes by default, but Exchange, SharePoint and Teams cut access sooner. Apps that keep their own sessions need a separate check."
    },
    {
     "q": "What goes wrong if a mover only gains access?",
     "a": "The old job's access stays and rights pile up, which is privilege creep. Remove it after a short handover, and let access reviews find the rest."
    }
   ],
   "sources": [
    {
     "title": "Plan cloud HR application to Microsoft Entra user provisioning",
     "url": "https://learn.microsoft.com/en-us/entra/identity/app-provisioning/plan-cloud-hr-provision",
     "why": "HR as the source of joiner, mover and leaver events; disable on termination; rehire and conversion outcomes; future-dated hires; P1 license per user. Page updated 2026-08-06. Read 2026-12-23."
    },
    {
     "title": "Configure Workday for automatic user provisioning with Microsoft Entra ID",
     "url": "https://learn.microsoft.com/en-us/entra/identity/saas-apps/workday-inbound-tutorial",
     "why": "WorkerID to EmployeeID matching, written on create; out-of-scope users disabled or deleted by default; on-demand provisioning to test. Page updated 2026-06-15. Read 2026-12-23."
    },
    {
     "title": "Lifecycle Workflows templates and categories",
     "url": "https://learn.microsoft.com/en-us/entra/id-governance/lifecycle-workflow-templates",
     "why": "Pre-hire Temporary Access Pass 7 days before the hire date; mover and leaver templates and their tasks; access package removal after 15 days by default. Page updated 2026-11-17. Read 2026-12-23."
    },
    {
     "title": "Configure an automatic assignment policy for an access package in entitlement management",
     "url": "https://learn.microsoft.com/en-us/entra/id-governance/entitlement-management-access-package-auto-assignment-policy",
     "why": "Rule-based access added and removed as attributes change, the department rule, and the option to keep access for a set time after leaving scope. Page updated 2026-10-09. Read 2026-12-23."
    },
    {
     "title": "Revoke user access in an emergency in Microsoft Entra ID",
     "url": "https://learn.microsoft.com/en-us/entra/identity/users/users-revoke-access",
     "why": "Disable, reset twice, revoke sessions, disable devices; access tokens rounded to 1 hour; app session tokens; provisioning every 20 to 40 minutes; manual deprovisioning; a wipe cannot be undone. Page updated 2026-06-19. Read 2026-12-23."
    },
    {
     "title": "Access tokens in the Microsoft identity platform",
     "url": "https://learn.microsoft.com/en-us/entra/identity-platform/access-tokens",
     "why": "Default lifetime is random, 60 to 90 minutes, 75 on average. Read 2026-12-23."
    },
    {
     "title": "Continuous access evaluation in Microsoft Entra",
     "url": "https://learn.microsoft.com/en-us/entra/identity/conditional-access/concept-continuous-access-evaluation",
     "why": "Exchange, SharePoint and Teams react to a disabled user in near real time. Read 2026-12-23."
    },
    {
     "title": "Create an access review of groups and applications",
     "url": "https://learn.microsoft.com/en-us/entra/id-governance/create-access-review",
     "why": "Scope, reviewers and fallback reviewers, duration, reminders, decision helpers, the no-response settings and the auto apply warning; license. Page updated 2026-12-08. Read 2026-12-23."
    },
    {
     "title": "Deactivate and delete user accounts",
     "url": "https://help.okta.com/en-us/content/topics/users-groups-profiles/usgp-deactivate-user-account.htm",
     "why": "Okta: what deactivate, suspend and delete do to sessions, apps, groups and factors; delete cannot be undone. No date on the page. Read 2026-12-23."
    },
    {
     "title": "NIST SP 800-53 Rev. 5, Security and Privacy Controls for Information Systems and Organizations",
     "url": "https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final",
     "why": "AC-2 (account management), AC-5 (separation of duties), AC-6(7) (privilege review), PS-4 (termination) and PS-5 (transfer), read in the release 5.2.0 catalog of August 27, 2025. Read 2026-12-23."
    },
    {
     "title": "Delete or remove a user from your organization",
     "url": "https://knowledge.workspace.google.com/admin/users/delete-or-remove-a-user-from-your-organization",
     "why": "Google Workspace: transfer Drive files and the primary calendar while deleting; data not transferred is deleted; restore within 20 days. No date on the page. Read 2026-12-23."
    },
    {
     "title": "candidateHire",
     "url": "https://developers.ashbyhq.com/reference/candidatehirewebhook",
     "why": "Ashby webhook sent when a candidate is hired, with the accepted offer and its start date. Page updated 2026-12-09. Read 2026-12-23."
    },
    {
     "title": "How Rippling runs IT: Ensuring smooth offboarding",
     "url": "https://www.rippling.com/blog/how-rippling-runs-it-ensuring-smooth-offboarding",
     "why": "Rippling's own account of revoking access now or at a set time, device lock and wipe with full wipe as the default, return shipping, and Google Workspace data handover. Updated April 10, 2025. Read 2026-12-23."
    },
    {
     "title": "Introduction to Active Directory service accounts",
     "url": "https://learn.microsoft.com/en-us/entra/architecture/service-accounts-on-premises",
     "why": "One account per service, no privileged groups, and what to document for each service account. Page updated 2026-02-26. Read 2026-12-23."
    },
    {
      "title": "Okta: scim 20",
      "url": "https://developer.okta.com/docs/api/openapi/okta-scim/guides/scim-20/"
    },
    {
      "title": "Microsoft: application provisioning config problem scim compatibility",
      "url": "https://learn.microsoft.com/en-us/entra/identity/app-provisioning/application-provisioning-config-problem-scim-compatibility"
    },
    {
      "title": "Microsoft: how provisioning works",
      "url": "https://learn.microsoft.com/en-us/entra/identity/app-provisioning/how-provisioning-works"
    },
    {
      "title": "RFC 7644: the SCIM protocol",
      "url": "https://www.rfc-editor.org/rfc/rfc7644.html"
    }
   ]
  },
  {
   "id": "ginf-k8s-self",
   "title": "Running Kubernetes yourself: RKE2 and Rancher against AKS, controllers, and support bundles",
   "roles": [
    "devops",
    "data-ai",
    "support",
    "solutions"
   ],
   "topics": [
    "k8s",
    "iac",
    "support"
   ],
   "imp": {
    "devops": "more",
    "data-ai": "more",
    "support": "more",
    "solutions": "less"
   },
   "order": 75,
   "from": "research/49-gaps-infra-2026-12-23.md#k8s-self",
   "sub": "Who runs the control plane, etcd backups, certificates and upgrades when you run the cluster (RKE2) and when Azure runs it (AKS), how a controller and Crossplane reconcile, and how to read a support bundle from a failing install, for DevOps, platform, software and support interviews.",
   "when": "About 14 minutes",
   "blocks": [
    {
     "part": "short",
     "h": "Short answer",
     "tier": "more",
     "ask": "We run clusters on both RKE2 and AKS. What is different for you on the RKE2 side?",
     "p": "On RKE2, SUSE Rancher's Kubernetes for machines you run, your team owns the control plane, etcd backups, certificates and upgrades. On AKS, Microsoft runs the control plane and backs up etcd, and you schedule upgrades and node images. On both, controllers compare the spec with what exists and close the gap; Crossplane builds cloud resources that way. When a self-hosted install fails, a support bundle collects state and logs to read offline."
    },
    {
     "part": "points",
     "h": "Key points",
     "tier": "more",
     "ul": [
      "**Who runs what.** On RKE2 you run the server nodes, which hold the control plane and an embedded etcd, and you own snapshots, restores, certificates and upgrades. On AKS, Azure publishes upgrades and node images, and you schedule them.",
      "**RKE2 in practice.** One binary runs as the `rke2-server` or `rke2-agent` service, configured in `/etc/rancher/rke2/config.yaml`, with logs in `journalctl -u rke2-server`. Etcd snapshots run every 12 hours by default, and 5 are kept per server.",
      "**Controllers.** A controller compares the desired state in an object's spec with the actual state, acts, and reports in the status. It must be idempotent (safe to run twice), because it runs again after every change and every error.",
      "**Crossplane.** A platform team defines its own API with an XRD (CompositeResourceDefinition), and a Composition turns each request into managed resources, such as an S3 bucket, through a pipeline of functions.",
      "**Support bundles.** Collect first, then read in order: version, nodes, pods that are not Running, their events, then the previous log of a crashing container. CircleCI server collects with the `kubectl support-bundle` plugin."
     ]
    },
    {
     "part": "who",
     "p": "Who needs this. DevOps: More important, Alarm.com DevOps Engineer: the posting says to work with Kubernetes (RKE2 and AKS) and ArgoCD, and the card expects 2 or 3 technical rounds on Kubernetes and troubleshooting (inferred from the posting). Verisign SRE operates Kubernetes on premises; its technical rounds test Kubernetes, and its card lists certificate rotation as missing. Data and AI: More important, Appian Software Engineer II: the posting says to build Crossplane compositions and lists Kubernetes controllers, operators or admission webhooks; the card expects the technical talk to touch them. Cloud support: More important, CircleCI Support Engineer: the posting asks for Helm and support bundles to find why an installation is failing, and kubectl to find why a cluster is failing; the practical exercise is the likely test (candidate reports, not the posting). YugabyteDB Anywhere makes support bundles too (product docs; the posting does not name them). Solutions engineer: Less important, Vultr FDE names Slurm or Kubernetes for AI workloads only as a plus; no solutions posting names RKE2, Crossplane or support bundles."
    },
    {
     "part": "followups",
     "h": "Follow-up questions",
     "tier": "more",
     "ul": [
      "**How do you back up and restore etcd on RKE2?** Scheduled snapshots, or `rke2 etcd-snapshot save`. To restore: stop all servers, run `--cluster-reset` with the snapshot on one, start it, back up and delete `db` on the others, start them.",
      "**Can you restore etcd on AKS?** No. Microsoft backs up etcd every 30 minutes, but you cannot use those backups. Keep manifests in Git and use AKS Backup for resources and disk volumes.",
      "**What order do you upgrade RKE2 in?** Servers first, one at a time, then agents, without skipping a minor version, by hand or with the system-upgrade-controller's `Plan` objects.",
      "**What happens when RKE2 certificates near expiry?** They last 365 days. RKE2 renews any within 120 days of expiry when it starts, and raises a `CertificateExpirationWarning` event. By hand: stop RKE2, run `rke2 certificate rotate`, start it.",
      "**Why must a reconcile function be idempotent?** It runs many times for one object and gets only its name and namespace, not what changed. So it reads the current state and must always reach the same result.",
      "**A customer's CircleCI server install fails. What do you ask for first?** A support bundle from `kubectl support-bundle` and CircleCI's published spec: cluster resources, events and pod logs, including the previous log of a crashing container, with known secrets redacted."
     ]
    },
    {
     "part": "trap",
     "h": "Trap",
     "tier": "more",
     "trap": "**Etcd backups are handled for us on both platforms.** Only on AKS, and you cannot restore from them. On RKE2 the snapshots are yours: check that they run, copy them off the node, and keep the server token for restores."
    },
    {
     "part": "trap",
     "h": "Trap",
     "tier": "more",
     "trap": "**A controller should handle create, update and delete events separately.** Reconcile is level-based: it gets only the name and namespace. Read the object and the world, then close the gap, whatever changed."
    },
    {
     "part": "trap",
     "h": "Trap",
     "tier": "more",
     "trap": "**Return `Requeue: true` to try again later.** As of December 2026, controller-runtime marks `Requeue` deprecated. Return an error to retry with backoff, or set `RequeueAfter`."
    },
    {
     "part": "trap",
     "h": "Trap",
     "tier": "more",
     "trap": "**In Crossplane v2 every composite resource needs a claim.** In v2, composite resources are namespaced by default and new ones do not use claims; claims remain only for legacy ones."
    },
    {
     "part": "trap",
     "h": "Trap",
     "tier": "more",
     "trap": "**The current container log is empty, so the bundle missed the error.** The container has just restarted. Its last error is usually in the previous container's log, a file ending in `-previous.log`."
    },
    {
     "part": "deep",
     "h": "Deep dive: what it is",
     "tier": "more",
     "p": "Running Kubernetes yourself means your team operates the control plane, not only the workloads. RKE2 is SUSE Rancher's Kubernetes distribution for this: one binary that runs the control plane as static pods (Pods the kubelet starts from files on disk), with containerd as the container runtime and an embedded etcd. Rancher is a separate management tool that creates, imports and governs many clusters. AKS is the other model, where Azure runs the control plane. Around both sit two skills these postings name: writing a controller, the loop that makes Kubernetes declarative, and reading a support bundle, the archive you ask for when a self-hosted install fails."
    },
    {
     "part": "deep",
     "h": "Deep dive: why the job needs it",
     "tier": "more",
     "p": "Alarm.com's DevOps Engineer posting says to work with Kubernetes (RKE2 and AKS) and ArgoCD, and its card expects 2 or 3 technical rounds on Kubernetes and troubleshooting (inferred from the posting). Verisign's SRE for its AI platform operates Kubernetes on premises; its technical rounds test Kubernetes, and its card lists certificate rotation as missing. Appian's Software Engineer II builds Crossplane compositions for its Stratus platform and lists Kubernetes controllers or operators; its card expects the technical talk to touch both. CircleCI's Support Engineer asks for Helm and support bundles to find why an installation is failing, and its practical exercise is the likely test (candidate reports, not the posting). YugabyteDB Anywhere makes support bundles too (product docs; the posting does not name them)."
    },
    {
     "part": "deep",
     "h": "Deep dive: how it works, step by step",
     "tier": "more",
     "ol": [
      "Install the first server with `curl -sfL https://get.rke2.io | sh -`, then `systemctl enable rke2-server.service` and `systemctl start rke2-server.service`. Settings go in `/etc/rancher/rke2/config.yaml`, which you create yourself; its keys match the command-line flags, and a flag wins over the file.",
      "Join more nodes with the token from `/var/lib/rancher/rke2/server/node-token`: each node's config gets `server: https://<server-address>:9345` and a `token:` line. Agents install with `INSTALL_RKE2_TYPE=\"agent\"` and run `rke2-agent`.",
      "For high availability, run an odd number of servers, 3 in most cases, so etcd keeps a majority, behind a fixed registration address: a layer 4 load balancer, round-robin DNS or a virtual IP.",
      "Reach the cluster with the tools in `/var/lib/rancher/rke2/bin/` and the kubeconfig `/etc/rancher/rke2/rke2.yaml`. To use it from another machine, copy it and replace `127.0.0.1` with the server's address.",
      "Protect etcd. Snapshots run on the cron schedule `0 */12 * * *` and 5 are kept per server, under `/var/lib/rancher/rke2/server/db/snapshots/`. Send copies to S3-compatible storage with access controls and encryption, and store the server token apart from them: RKE2 warns that a snapshot plus the token exposes encrypted secrets and the cluster's CA keys.",
      "Upgrade servers first, one at a time, then agents, one minor version at a time. Watch `journalctl -u rke2-server` and the node's kubelet log as each node comes back, and check `kubectl get nodes` before the next one.",
      "Renew certificates before day 365: RKE2 renews them when the service starts within 120 days of expiry, or you stop RKE2, run `rke2 certificate rotate` and start it again."
     ]
    },
    {
     "part": "deep",
     "h": "Deep dive: a worked example, rolling a 3-server RKE2 cluster back to a snapshot",
     "tier": "more",
     "p": "At 09:40 a bad change breaks cluster-wide objects on a production RKE2 cluster with servers N1, N2 and N3, and the 00:00 snapshot is good. First decide whether you need a restore at all. A restore rolls the whole cluster back to 00:00, so every change since then is lost; if only one namespace were broken, re-applying it from Git would be safer. Here the damage is cluster-wide, so you restore. On N1, list the snapshots and note the path. Stop `rke2-server` on all three servers. On N1, run the reset with the snapshot path, wait for the message that membership has been reset, and start the service: N1 is now the only etcd member, with the 00:00 data. On N2 and N3, back up and remove the old database folder, which also holds their snapshots, and start the service, so they join N1 as new members. Then check `kubectl get nodes` and the workloads. On new machines you would also pass the backed-up token with `--token`. On AKS the same failure has no etcd path: you would re-apply from Git or restore from AKS Backup."
    },
    {
     "part": "deep",
     "code": "# On N1, while it still runs: find the snapshot\nrke2 etcd-snapshot list\n\n# On N1, N2 and N3\nsystemctl stop rke2-server\n\n# On N1 only\nrke2 server \\\n  --cluster-reset \\\n  --cluster-reset-restore-path=<PATH-TO-SNAPSHOT>\n# RKE2 prints: Managed etcd cluster membership has been reset, restart without --cluster-reset flag now.\nsystemctl start rke2-server\n\n# On N2 and N3: first copy off db/snapshots/, because this deletes it too\nrm -rf /var/lib/rancher/rke2/server/db/\nsystemctl start rke2-server"
    },
    {
     "part": "deep",
     "h": "Deep dive: common mistakes",
     "tier": "more",
     "ul": [
      "Keeping etcd snapshots only on the server's own disk, where a lost node takes them with it.",
      "Losing the server token at `/var/lib/rancher/rke2/server/token`: RKE2 says you must restore that file, or pass its value in the `token` option, when you restore from a backup.",
      "Upgrading agents before servers, or going from 1.35 to 1.37 in one step.",
      "Restoring the whole cluster when only one namespace is broken, which throws away every other change since the snapshot.",
      "A reconcile loop that creates a resource each time it runs instead of checking first, so every retry makes another copy.",
      "Reading a support bundle from the top instead of starting with the pods that are not Running and their events."
     ]
    },
    {
     "part": "deep",
     "h": "Who does what: RKE2 against AKS",
     "tier": "more",
     "table": {
      "head": [
       "Task",
       "RKE2: your team",
       "AKS: Azure runs the control plane"
      ],
      "rows": [
       [
        "Control plane: API server, scheduler, controller manager",
        "Static pods on your server nodes; you size, patch and watch them",
        "Microsoft runs them; the Standard tier adds an uptime SLA of 99.95% with availability zones"
       ],
       [
        "etcd backup and restore",
        "Yours: scheduled snapshots, `rke2 etcd-snapshot save`, restore with `--cluster-reset`",
        "Microsoft backs up every 30 minutes; you cannot restore from those backups"
       ],
       [
        "Kubernetes upgrades",
        "Yours: servers, then agents, by hand or with the system-upgrade-controller",
        "Shared: you start or schedule them, or pick an auto-upgrade channel; AKS supports three GA minors (N to N-2)"
       ],
       [
        "Node OS and images",
        "Yours: patch the OS, then restart the service",
        "Shared: Azure publishes node images weekly; apply them within 90 days, because older images are not supported"
       ],
       [
        "Certificates",
        "Renewed at start within 120 days of expiry; `rke2 certificate rotate` by hand, with RKE2 stopped",
        "Cluster CA lasts 30 years for clusters made after May 2019; `az aks rotate-certs` by hand; kubelet certificates rotate on their own"
       ],
       [
        "Network plugin (CNI)",
        "Chosen at install: Canal by default, or Cilium, Calico or Flannel; it cannot change later",
        "Azure CNI Overlay is recommended; a CNI you bring yourself is yours to support"
       ],
       [
        "Cluster backup and disaster recovery",
        "Yours",
        "Yours; AKS Backup covers resources and disk volumes, not etcd"
       ]
      ]
     }
    },
    {
     "part": "deep",
     "h": "Where to look on an RKE2 node",
     "tier": "more",
     "code": "journalctl -u rke2-server -f       # rke2-agent on a worker\n/var/lib/rancher/rke2/agent/logs/kubelet.log\n/var/lib/rancher/rke2/agent/containerd/containerd.log\n/var/log/pods/                     # container logs\n/var/lib/rancher/rke2/agent/pod-manifests/   # static pods: etcd, kube-apiserver\n\n# When kubectl fails because the API server is down, ask containerd directly\nexport CONTAINER_RUNTIME_ENDPOINT=unix:///run/k3s/containerd/containerd.sock\n/var/lib/rancher/rke2/bin/crictl ps -a\n\n# Cluster view, on a server\n/var/lib/rancher/rke2/bin/kubectl --kubeconfig /etc/rancher/rke2/rke2.yaml get nodes\nkubectl get etcdsnapshotfile       # every snapshot the cluster knows of"
    },
    {
     "part": "deep",
     "h": "How a controller works",
     "tier": "more",
     "p": "A controller is a control loop: it watches objects through the API server, compares the desired state in each object's spec with the actual state, and acts to close the gap. Kubernetes's own controllers, such as the one behind Deployments, run inside kube-controller-manager. You write one when you add your own resource type: a CRD (CustomResourceDefinition) adds the type to the API, and your controller gives it meaning; together they are the operator pattern that the Kubernetes topic introduces. The user writes the spec and the controller writes the status, best as conditions. In controller-runtime, the Go library under kubebuilder (v0.25 as of December 2026), Reconcile receives only a name and namespace, so it is level-based: read the object, read the world, act, write the status. Return an error to retry with exponential backoff, set `RequeueAfter` to look again later, or wrap the error with `TerminalError` when a retry cannot help. Keep one controller per kind, as the kubebuilder book advises."
    },
    {
     "part": "deep",
     "h": "Start a controller with kubebuilder",
     "tier": "less",
     "code": "kubebuilder init --domain my.domain --repo my.domain/guestbook\nkubebuilder create api --group webapp --version v1 --kind Guestbook\nmake manifests   # generate the CRD and RBAC files from the Go types\nmake install     # install the CRD into the cluster in your kubeconfig\nmake run         # run the controller from your machine against that cluster"
    },
    {
     "part": "deep",
     "h": "Crossplane: your own API for cloud resources",
     "tier": "more",
     "p": "Crossplane calls itself a control plane framework for platform engineering. A platform team writes an XRD (CompositeResourceDefinition) that defines a new API, for example `AcmeBucket`, and Crossplane creates the matching CRD. A Composition says what to build for each request: `mode: Pipeline` with a list of steps, each calling a function such as `function-patch-and-transform`. The output is managed resources: custom resources that each stand for one thing in an outside system, such as an S3 `Bucket` from the AWS provider. On each reconcile, Crossplane observes the composite resource (XR), runs the functions in order, passing the desired state from one to the next, and applies the final desired state with server-side apply. The XR is ready when every composed resource is ready. As of December 2026 the latest release is v2.5. In v2, XRs are namespaced by default, new XRs do not use claims, and native patch and transform is gone, so composition runs only through functions."
    },
    {
     "part": "deep",
     "h": "Read a support bundle in this order",
     "tier": "more",
     "ul": [
      "Collect. CircleCI server: install Krew (the kubectl plugin manager), then `kubectl krew install support-bundle`, then `kubectl support-bundle https://raw.githubusercontent.com/CircleCI-Public/server-scripts/main/support/support-bundle.yaml`. Plain Kubernetes: `kubectl cluster-info dump --output-directory=DIR`; it covers only the current namespace and `kube-system` unless you add `--namespaces` or `-A`.",
      "Version: `cluster-info/cluster_version.json`, against the versions the product supports.",
      "Nodes: `cluster-resources/nodes.json`, for the conditions Ready, MemoryPressure, DiskPressure and PIDPressure.",
      "Pods and events: the pods under `cluster-resources/pods/` that are not Running, then their namespace's file under `cluster-resources/events/`.",
      "Logs: `cluster-resources/pods/logs/`, one folder per namespace and pod. For pods that crashed or keep restarting, the bundle keeps the current log and a `-previous.log` from the container before, each up to 5 MB.",
      "The product's own collectors: CircleCI's spec adds `nomad-status`, RabbitMQ queue lists, `df -h` on the data volumes (PostgreSQL, MongoDB, Vault, Redis, RabbitMQ) and the server version.",
      "Before you share it: redactors remove AWS keys, passwords, tokens and connection strings they recognize, and CircleCI's spec adds its own, but the Troubleshoot docs say the built-in redactors are not exhaustive. Check before a bundle leaves the customer."
     ]
    },
    {
     "part": "deep",
     "h": "Rancher in a few lines",
     "tier": "less",
     "p": "Rancher (docs v2.16 as of December 2026) deploys and runs clusters anywhere: it creates them through a hosted provider or on nodes it provisions, imports existing ones, centralizes authentication and RBAC, adds monitoring and alerting, connects a Helm app catalog, and includes Fleet, which deploys and upgrades workloads from Git. On RKE2 and K3s nodes, `rancher-system-agent` handles Kubernetes upgrades and etcd snapshots. Before a Kubernetes upgrade, its docs say to back up the cluster; a snapshot restore can bring back etcd alone, etcd and the Kubernetes version, or both plus the cluster configuration."
    },
    {
     "part": "deep",
     "h": "Versions, as of December 2026",
     "tier": "less",
     "p": "Upstream Kubernetes released 1.38.0 on December 16, 2026. RKE2's newest release is v1.37.4+rke2r1 from December 17, 2026, and SUSE ends maintenance for RKE2 1.35 on December 28, 2026. AKS supports 1.35, 1.36 and 1.37 as GA; its calendar planned a 1.38 preview for November 2026 and GA for February 2027. From RKE2 v1.36, new clusters get Traefik as the default ingress, because Ingress NGINX reached end of life in March 2026."
    }
   ],
   "check": [
    {
     "q": "Who backs up etcd on RKE2, and who on AKS?",
     "a": "On RKE2 you do: snapshots every 12 hours by default, 5 kept per server. On AKS Microsoft does, but you cannot restore from its backups."
    },
    {
     "q": "Before you delete the `db` folder on the other RKE2 servers, what do you copy, and why?",
     "a": "The snapshots, because they sit inside that folder and go with it. Also keep the server token, stored apart from the snapshots; a restore needs it."
    },
    {
     "q": "Reconcile runs twice for the same object. What must be true?",
     "a": "The result is the same. It gets only the name and namespace, reads the current state and closes the gap, so a second run changes nothing."
    }
   ],
   "sources": [
    {
     "title": "RKE2 Quick Start",
     "url": "https://docs.rke2.io/install/quickstart",
     "why": "Install commands, service names, the node token, agent config, the kubeconfig and tool paths; last updated Dec 21, 2026. Read 2026-12-23."
    },
    {
     "title": "RKE2 Etcd Backup and Restore",
     "url": "https://docs.rke2.io/datastore/backup_restore",
     "why": "Snapshot schedule, retention and folder, `rke2 etcd-snapshot`, restore steps for one and three servers, the token warning and the snapshot security note. Read 2026-12-23."
    },
    {
     "title": "RKE2 Manual Upgrades",
     "url": "https://docs.rke2.io/upgrades/manual",
     "why": "Servers first, one at a time, then agents; no skipped minor versions. Read 2026-12-23."
    },
    {
     "title": "RKE2 Certificate Management",
     "url": "https://docs.rke2.io/security/certificates",
     "why": "365-day certificates, renewal at start within 120 days, the warning event, `rke2 certificate rotate`, 10-year CAs. Read 2026-12-23."
    },
    {
     "title": "Support policies for Azure Kubernetes Service (AKS)",
     "url": "https://learn.microsoft.com/en-us/azure/aks/support-policies",
     "why": "Who runs what on AKS: etcd backups every 30 minutes that customers cannot use, node images within 90 days, customer-owned backup and recovery; updated 2026-10-20. Read 2026-12-23."
    },
    {
     "title": "Supported Kubernetes versions in Azure Kubernetes Service (AKS)",
     "url": "https://learn.microsoft.com/en-us/azure/aks/supported-kubernetes-versions",
     "why": "N to N-2 support; 1.35 to 1.37 GA; 1.38 preview planned for November 2026. Read 2026-12-23."
    },
    {
     "title": "Controllers, Kubernetes documentation",
     "url": "https://kubernetes.io/docs/concepts/architecture/controller/",
     "why": "Controllers as control loops that move the current state toward the desired state; built-in ones run in kube-controller-manager. Read 2026-12-23."
    },
    {
     "title": "controller-runtime, package reconcile",
     "url": "https://pkg.go.dev/sigs.k8s.io/controller-runtime/pkg/reconcile",
     "why": "Requests hold name and namespace, errors requeue with exponential backoff, `Requeue` is deprecated, `TerminalError`; v0.25.3. Read 2026-12-23."
    },
    {
     "title": "The Kubebuilder Book: Good Practices",
     "url": "https://book.kubebuilder.io/reference/good-practices",
     "why": "Idempotent reconcile loops, status conditions, one controller per kind. Read 2026-12-23."
    },
    {
     "title": "Crossplane documentation: Compositions",
     "url": "https://docs.crossplane.io/latest/composition/compositions/",
     "why": "Function pipelines, desired state passed between functions, server-side apply, readiness; docs v2.5. Read 2026-12-23."
    },
    {
     "title": "CircleCI server: Troubleshooting and support",
     "url": "https://circleci.com/docs/server-admin/latest/operator/troubleshooting-and-support/",
     "why": "Krew, the support-bundle plugin and CircleCI's bundle spec for server 4.10; last updated 2026-09-28. Read 2026-12-23."
    },
    {
     "title": "Troubleshoot docs: Cluster Resources collector",
     "url": "https://github.com/replicatedhq/troubleshoot.sh/blob/main/docs/collect/cluster-resources.md",
     "why": "Where a bundle stores nodes, pods, events and the current and previous container logs, with the 5 MB limit. Read 2026-12-23."
    }
   ]
  },
  {
   "id": "ginf-otel",
   "title": "OpenTelemetry by hand, sampling, and observability tools by name",
   "roles": [
    "solutions",
    "devops",
    "support",
    "data-ai"
   ],
   "topics": [
    "obs",
    "sre"
   ],
   "imp": {
    "solutions": "more",
    "devops": "less",
    "support": "more",
    "data-ai": "less"
   },
   "order": 75,
   "from": "research/49-gaps-infra-2026-12-23.md#otel",
   "sub": "Adding spans to Python code, keeping the traces that matter with head and tail sampling, and the parts of Datadog, Honeycomb and Dynatrace an interviewer names, for FDE, SRE and support rounds.",
   "when": "About 15 minutes",
   "blocks": [
    {
     "part": "short",
     "h": "Short answer",
     "tier": "more",
     "ask": "How would you add tracing to a Python service, and how would you keep the traces that matter without paying to store all of them?",
     "p": "I set up the OpenTelemetry SDK once at startup: a TracerProvider with a `service.name`, a batch span processor and an OTLP exporter. Library instrumentation makes the HTTP and database spans, and I add spans around the business steps, with failures recorded. For cost, I sample at the tail, in a Collector or Refinery: every error and slow trace, a share of the rest, and the sample rate recorded so counts stay right."
    },
    {
     "part": "points",
     "h": "Key points",
     "tier": "more",
     "ul": [
      "A span is one timed step with a name, a kind, attributes, events and a status. All spans of a request share a trace ID; the `traceparent` header carries it and the parent span's ID to the next service.",
      "Zero-code instrumentation (`opentelemetry-instrument`) patches common libraries and shows the edges of the app. Manual spans add what only your code knows, such as the order ID or the step that failed. You can use both at once.",
      "Use the stable HTTP names (`http.request.method`, `http.response.status_code`, `http.route`) and prefix your own attributes with your company or app. As of December 2026, Python instrumentations send the old names unless `OTEL_SEMCONV_STABILITY_OPT_IN` is set.",
      "Head sampling decides when a trace starts, before anyone knows it will fail. Tail sampling waits for the whole trace, so it can keep every error and slow trace, but all spans of a trace must reach the same node.",
      "If you keep 1 in N, the backend must know N. Honeycomb weighs each event by its `SampleRate`; Refinery's dynamic samplers set it, and with head sampling in the SDK you set it as a resource attribute."
     ]
    },
    {
     "part": "who",
     "p": "Who needs this. Solutions engineer: More important, Honeycomb FDE: the posting asks for hands-on observability work, a working grasp of tracing, SLOs and sampling, and instrumenting real apps; its bonus list names OpenTelemetry, Honeycomb and Refinery. DevOps: Less important, No open devops posting names OpenTelemetry or sampling. The Datadog part is More important: TherapyNotes uses Datadog for monitoring and observability. Cloud support: More important, CircleCI lists tracing and monitoring tools as a plus, and Nash asks you to watch Datadog dashboards, alerts and logs. Data and AI: Less important, Appian (software engineer) asks for observability work (metrics, logs, alerts, SLOs) with Prometheus and Grafana, not OpenTelemetry."
    },
    {
     "part": "followups",
     "h": "Follow-up questions",
     "tier": "more",
     "ul": [
      "**Traces stop at service B, which starts its own. Why?** The call carried no `traceparent` header, so B had no parent to join. Use an instrumented HTTP client, or inject the context into the headers yourself.",
      "**What does the Python SDK sample by default?** Everything: `parentbased_always_on` samples every new trace, and children follow their parent, which is what a tail sampler needs.",
      "**When is a span an error?** When its operation failed. A 5xx makes a server span an error; a 4xx leaves the server span unset but should make the client's span an error.",
      "**Why is tail sampling harder to run?** The Collector holds each trace in memory until it decides, 30 seconds by default. One instance needs all of a trace's spans, so big setups add a load balancing exporter.",
      "**What does a dynamic sampler do?** It keys on fields such as route and status code, samples busy keys hard and rare keys lightly, and starts new keys at rate 1, so rare failures are kept.",
      "**How do you find the checkout service's 500s in Datadog logs?** `service:checkout status:error @http.status_code:500`. Reserved attributes such as `service` take no `@`, others do, and a range like `[500 TO 599]` needs a facet."
     ]
    },
    {
     "part": "trap",
     "h": "Trap",
     "tier": "more",
     "trap": "**I'll keep 10 percent in the SDK; the tail sampler will still keep every error.** The tail sees only what the head kept, so about 90 percent of the errors are gone first. A head sampler only limits volume."
    },
    {
     "part": "trap",
     "h": "Trap",
     "tier": "more",
     "trap": "**I'll call my attribute `http.order_id`, next to the HTTP fields.** A future standard name inside `http.` could clash with it. Use a reverse domain, such as `com.example.order_id`, or your app's name, such as `checkout.order_id`."
    },
    {
     "part": "trap",
     "h": "Trap",
     "tier": "more",
     "trap": "**A 404 means my API failed, so its server span is an error.** The conventions leave a server span unset on 4xx; the client's span is the error. Marking 404s as errors burns your SLO for the callers' mistakes."
    },
    {
     "part": "trap",
     "h": "Trap",
     "tier": "more",
     "trap": "**Sampling ruins dashboards, because counts come out low.** Not if the backend knows the rate: with `SampleRate` on each event, Honeycomb scales COUNT, SUM, averages and percentiles back up. Only COUNT_DISTINCT is not corrected."
    },
    {
     "part": "trap",
     "h": "Trap",
     "tier": "more",
     "trap": "**Zero-code instrumentation is enough; manual spans are for apps you can't patch.** The reverse: zero-code is the quick start, and for code you can't change. Manual spans add business steps and IDs; OpenTelemetry calls them an essential complement."
    },
    {
     "part": "deep",
     "h": "Deep dive: what it is",
     "tier": "more",
     "p": "OpenTelemetry (OTel) is the open standard for producing traces, metrics and logs. In Python you install the API, the SDK and an exporter, set up one TracerProvider at startup, and create spans with a tracer. The SDK batches finished spans, and the exporter sends them over OTLP (the OpenTelemetry protocol) to a Collector or straight to a backend such as Honeycomb, Datadog or Dynatrace. Sampling decides which traces you keep: head sampling in the SDK when a trace starts, or tail sampling after it ends, in a Collector or in Honeycomb's Refinery. \"Monitoring, targets and alerts\" already explains what a trace is and why tail sampling keeps errors; this is the hands-on layer under it, plus the three tools by name."
    },
    {
     "part": "deep",
     "h": "Deep dive: why the job needs it",
     "tier": "more",
     "p": "The Honeycomb Forward Deployed Engineer posting asks for hands-on experience with observability tooling, a working understanding of distributed tracing, SLOs and sampling, and experience instrumenting real applications in a language such as Python; its bonus list names OpenTelemetry, Honeycomb and Refinery. No report covers this role's loop. Honeycomb's engineers get a timed coding challenge with a debrief by two team members, or a pull request review for SRE; the card expects missing spans and attributes there (inferred). Nash (support) asks you to watch Datadog dashboards, alerts and logs, and TherapyNotes (devops) uses Datadog for monitoring. Dynatrace appears only in a Navy Federal posting that the job feed no longer lists, so its part is Less important."
    },
    {
     "part": "deep",
     "h": "Deep dive: how it works, step by step",
     "tier": "more",
     "ol": [
      "Install `opentelemetry-api`, `opentelemetry-sdk` and an exporter such as `opentelemetry-exporter-otlp-proto-http`. As of December 2026 the SDK is at 1.46.2 (December 17, 2026) and needs Python 3.10 or newer.",
      "At startup, create a Resource with `service.name`, a TracerProvider that uses it, and a BatchSpanProcessor wrapping the exporter, then register it with `trace.set_tracer_provider`, once per process.",
      "Get a tracer with `trace.get_tracer(__name__)` and wrap each business step in `with tracer.start_as_current_span(\"name\") as span:`. The new span becomes the current one, so spans started inside it, by you or by instrumented libraries, become its children.",
      "Describe the work: `set_attribute` for facts you will filter or group by, `add_event` for a moment inside the span (since March 2026 OpenTelemetry advises log records in new code), and the status when it fails. An exception that escapes the `with` block is recorded and sets the status to Error by default.",
      "Choose the kind: SERVER for a request you receive, CLIENT for a call you make, INTERNAL (the default) for a local step, PRODUCER and CONSUMER for queued work.",
      "Let instrumentation libraries cover the framework and its clients; they also pass the context between services. Where a call is not instrumented, inject the context into the outgoing headers and extract it on the other side.",
      "Pick the head sampler. The default `parentbased_always_on` keeps every trace. `TraceIdRatioBased` (the spec now prefers `ProbabilitySampler`, but this one still works) keeps a share chosen from the trace ID; wrapped in `ParentBased`, children follow the root's decision, so a trace is never half kept.",
      "For tail sampling, send everything to a Collector with the `tail_sampling` processor, or to Refinery, and write policies: keep errors, keep slow traces, keep a share of the rest. Give it memory for the traces it holds, and route all spans of a trace to one instance.",
      "Check the result: one trace across every service, attributes you can group by, and counts that match real traffic."
     ]
    },
    {
     "part": "deep",
     "h": "Deep dive: a worked example, instrument a card charge, then keep every failure",
     "tier": "more",
     "p": "A Python checkout service calls a payment provider. Support says some charges fail, but nobody can tell which orders. You add a span named `charge_card` with the order ID, the amount and the provider as attributes. An exception now marks the span as an error and records it, and a declined charge, which raises no exception, sets the status by hand. The service exports to a local Collector on port 4318, which forwards every span to Refinery, and the SDK keeps its default sampler, so every trace arrives. Refinery's rules keep every trace with an error span or a 5xx status, every trace slower than 2 seconds, and sample the rest dynamically by route and status, aiming at 1 in 20. A query for error spans grouped by `checkout.payment_provider` then shows that the failures come from one provider, each with its order ID, while ordinary traffic costs about a twentieth of what it did."
    },
    {
     "part": "deep",
     "code": "# checkout/telemetry.py: run once at startup\nfrom opentelemetry import trace\nfrom opentelemetry.sdk.resources import SERVICE_NAME, Resource\nfrom opentelemetry.sdk.trace import TracerProvider\nfrom opentelemetry.sdk.trace.export import BatchSpanProcessor\nfrom opentelemetry.exporter.otlp.proto.http.trace_exporter import OTLPSpanExporter\nfrom opentelemetry.trace import Status, StatusCode\n\nresource = Resource.create(attributes={SERVICE_NAME: \"checkout\"})\ntracer_provider = TracerProvider(resource=resource)\ntracer_provider.add_span_processor(\n    BatchSpanProcessor(OTLPSpanExporter(endpoint=\"http://localhost:4318/v1/traces\"))\n)\ntrace.set_tracer_provider(tracer_provider)\ntracer = trace.get_tracer(__name__)\n\n# checkout/charge.py\ndef charge_card(order):\n    with tracer.start_as_current_span(\"charge_card\") as span:\n        span.set_attribute(\"checkout.order_id\", order.id)\n        span.set_attribute(\"checkout.amount_cents\", order.amount_cents)\n        span.set_attribute(\"checkout.payment_provider\", order.provider)\n        result = payments.charge(order)  # an exception here is recorded, status Error\n        if not result.approved:          # a decline is no exception: say so yourself\n            span.set_attribute(\"checkout.decline_code\", result.decline_code)\n            span.set_status(Status(StatusCode.ERROR))\n        else:\n            span.set_attribute(\"checkout.charge_id\", result.id)\n        return result\n\n# refinery rules.yaml: the Collector on port 4318 forwards every span to Refinery\nRulesVersion: 2\nSamplers:\n  __default__:\n    RulesBasedSampler:\n      Rules:\n        - Name: keep server errors\n          Conditions:\n            - Fields:\n                - http.response.status_code\n                - http.status_code\n              Operator: '>='\n              Value: 500\n              Datatype: int\n          SampleRate: 1\n        - Name: keep error spans\n          Conditions:\n            - Field: error\n              Operator: '='\n              Value: true\n              Datatype: bool\n          SampleRate: 1\n        - Name: keep slow traces\n          Conditions:\n            - Field: duration_ms\n              Operator: '>='\n              Value: 2000\n              Datatype: float\n          SampleRate: 1\n        - Name: everything else\n          Sampler:\n            EMADynamicSampler:\n              GoalSampleRate: 20\n              AdjustmentInterval: 60s\n              FieldList:\n                - http.route\n                - http.status_code\n                - http.response.status_code"
    },
    {
     "part": "deep",
     "h": "Deep dive: common mistakes",
     "tier": "more",
     "ul": [
      "Catching an exception, calling `record_exception`, and raising it again inside `start_as_current_span`: the context manager already records an escaping exception, so the span shows it twice.",
      "Using the URL path as a span name or group-by field (`/orders/81723`): every ID makes a new value. The conventions say not to default to the path; use the route template in the name and in `http.route`.",
      "Leaving out `service.name`, so every service reports as `unknown_service` and traces from different services can't be told apart.",
      "Head sampling at 10 percent in front of a tail sampler, then wondering why rare errors are missing.",
      "Running several Collector instances with tail sampling behind a plain round-robin load balancer: each one sees part of a trace and decides alone.",
      "Putting a catch-all sampling rule above the keep-errors rule in Refinery: the first match wins, so errors get sampled too."
     ]
    },
    {
     "part": "deep",
     "h": "Which open posting names which tool",
     "tier": "more",
     "table": {
      "head": [
       "Tool",
       "Named by (open applications)",
       "Tag"
      ],
      "rows": [
       [
        "Honeycomb, Refinery, OpenTelemetry",
        "Honeycomb FDE: tracing, SLOs, sampling, instrumentation",
        "More important (solutions)"
       ],
       [
        "Datadog",
        "Nash (support): dashboards, alerts, logs; TherapyNotes (devops); Spreedly uses it with Sentry (card)",
        "More important (support, devops)"
       ],
       [
        "Grafana, Prometheus",
        "Alarm.com, Vultr FDE, Appian, Databento",
        "Covered in Monitoring, targets and alerts"
       ],
       [
        "Dynatrace",
        "Only Navy Federal Platform Engineer, which has closed",
        "Less important"
       ]
      ]
     }
    },
    {
     "part": "deep",
     "h": "Zero-code first: let the libraries make the edge spans",
     "tier": "more",
     "code": "pip install opentelemetry-distro opentelemetry-exporter-otlp\nopentelemetry-bootstrap -a install      # finds your libraries, installs their instrumentation\nOTEL_SERVICE_NAME=checkout \\\nOTEL_TRACES_EXPORTER=console,otlp \\\nOTEL_METRICS_EXPORTER=console \\\nOTEL_EXPORTER_OTLP_TRACES_ENDPOINT=http://localhost:4317 \\\nopentelemetry-instrument python myapp.py"
    },
    {
     "part": "deep",
     "h": "Context propagation by hand",
     "tier": "more",
     "code": "from opentelemetry import trace\nfrom opentelemetry.trace.propagation.tracecontext import TraceContextTextMapPropagator\n\n# Service A, before calling B with a client that has no instrumentation\nheaders = {}\nTraceContextTextMapPropagator().inject(headers)   # adds traceparent for the current span\n# send headers with the request\n\n# Service B, when the request arrives\ncarrier = {key.lower(): value for key, value in request_headers.items()}\nctx = TraceContextTextMapPropagator().extract(carrier=carrier)\nwith tracer.start_as_current_span(\"POST /charges\", context=ctx, kind=trace.SpanKind.SERVER):\n    ...\n\n# What travels between them (W3C Trace Context):\n# traceparent: 00-4bf92f3577b34da6a3ce929d0e0e4736-00f067aa0ba902b7-01\n#              version, trace ID (32 hex), parent span ID (16 hex), flags (01 = sampled)"
    },
    {
     "part": "deep",
     "h": "Semantic conventions: the names to use",
     "tier": "more",
     "table": {
      "head": [
       "Old name",
       "Stable name",
       "Note"
      ],
      "rows": [
       [
        "`http.method`",
        "`http.request.method`",
        "Unknown methods become `_OTHER`"
       ],
       [
        "`http.status_code`",
        "`http.response.status_code`",
        "4xx: server span unset, client span Error; 5xx: Error"
       ],
       [
        "`http.url`",
        "`url.full`",
        "Client spans"
       ],
       [
        "`net.peer.name`",
        "`server.address`",
        "Client spans"
       ],
       [
        "(span name)",
        "`{method} {target}`",
        "Server target is `http.route`, such as `GET /orders/:id`; never the raw path"
       ],
       [
        "`OTEL_SEMCONV_STABILITY_OPT_IN`",
        "`http` or `http/dup`",
        "Python: `http` sends only the stable names, `http/dup` both; unset keeps the old ones"
       ]
      ]
     }
    },
    {
     "part": "deep",
     "h": "Head sampling in the SDK",
     "tier": "more",
     "code": "# In code\nfrom opentelemetry.sdk.trace import TracerProvider\nfrom opentelemetry.sdk.trace.sampling import ParentBased, TraceIdRatioBased\ntracer_provider = TracerProvider(resource=resource, sampler=ParentBased(root=TraceIdRatioBased(0.1)))\n\n# Or with environment variables (the default is parentbased_always_on)\nOTEL_TRACES_SAMPLER=parentbased_traceidratio\nOTEL_TRACES_SAMPLER_ARG=0.1\nOTEL_RESOURCE_ATTRIBUTES=\"SampleRate=10\"   # Honeycomb: N for a ratio of 1/N, a positive integer"
    },
    {
     "part": "deep",
     "h": "Tail sampling in the Collector, for any backend",
     "tier": "more",
     "code": "# OpenTelemetry Collector (contrib), tail sampling processor, stability beta\nprocessors:\n  tail_sampling:\n    decision_wait: 10s     # wait for late spans before deciding (default 30s)\n    num_traces: 50000      # traces held in memory (the default)\n    policies:\n      - name: keep-errors\n        type: status_code\n        status_code: {status_codes: [ERROR]}\n      - name: slow-traces\n        type: latency\n        latency: {threshold_ms: 5000}\n      - name: sample-10-percent\n        type: probabilistic\n        probabilistic: {sampling_percentage: 10}\n# A trace is kept when a policy votes to sample it and none votes to drop it.\n# Every span of a trace must reach the same Collector instance:\n# with several, put a layer with the load balancing exporter in front."
    },
    {
     "part": "deep",
     "h": "Refinery: what to say about Honeycomb's sampler",
     "tier": "more",
     "ul": [
      "It is a tail-based sampling proxy that decides per trace. Its samplers: deterministic, rules-based, dynamic and throughput-based. As of December 2026 the newest release is 3.5.1 (November 23, 2026).",
      "Rules are read in order and the first match wins; the last rule usually has no conditions. If no rule matches, the sample rate is 1, so the trace is kept.",
      "A rule can keep (`SampleRate: 1`), drop (`Drop: true`) or hand the trace to another sampler. `Scope: span` makes all conditions match on one span; the default, `trace`, looks across the trace.",
      "Dynamic samplers key on fields you list. Pick a few with few values (route, method, status code); Honeycomb warns against fields like `k8s.pod.id`. The EMA dynamic sampler suits most cases.",
      "The throughput sampler aims at a number of events a second per Refinery node; `UseClusterSize` makes it a total for the cluster."
     ]
    },
    {
     "part": "deep",
     "h": "Honeycomb's product: datasets, queries, BubbleUp, SLOs",
     "tier": "more",
     "ul": [
      "Structure: teams contain environments, and environments contain datasets. A dataset holds related events from one service or source, and is often named after `service.name`.",
      "Queries: SELECT (COUNT, SUM, AVG, P99, HEATMAP of a field), WHERE, GROUP BY, ORDER BY, LIMIT and HAVING. `root.` and `any.` prefixes filter on the root span or any span of the trace.",
      "BubbleUp: draw a box around outliers on a heatmap, such as the slowest requests. Each field gets a chart, with the selection in yellow and the rest (the baseline) in blue, so the field that sets them apart stands out.",
      "SLOs: the SLI is a calculated field that returns true (good), false (bad) or null (doesn't count) for each event. Burn alerts fire on Exhaustion Time (budget gone within N hours) or Budget Rate (a drop of X within a window).",
      "Triggers alert on a query result, checked over a duration at a frequency you set, to PagerDuty, Slack, Microsoft Teams, webhooks or email. Boards collect queries, SLOs and text for one goal."
     ]
    },
    {
     "part": "deep",
     "h": "Datadog: dashboards and log search",
     "tier": "more",
     "ul": [
      "More important for Nash and TherapyNotes. The Agent and log collection are in \"Monitoring, targets and alerts\".",
      "Search: `service:checkout status:error` uses reserved attributes (`host`, `source`, `status`, `service`, `trace_id`, `message`) without `@`. Other attributes take `@`: `@http.status_code:[500 TO 599]`, `@http.response_time:>100`. A space means AND, `OR` is written in capitals, and `-` excludes a term. `*:timeout` searches every attribute.",
      "Facets: tags and attributes you mark for filtering and grouping. Numeric comparisons and ranges need a facet. A new facet fills only for logs that arrive after you create it.",
      "Pipelines parse incoming logs with processors, such as the Grok parser and the status and date remappers. Integration pipelines can't be edited; clone them.",
      "Dashboards hold widgets (timeseries, query value, top list, table). Template variables such as `$service` filter or group the widgets, so one board serves every service.",
      "OpenTelemetry into Datadog: the Agent accepts OTLP, or a Collector uses the Datadog exporter. `service.name`, `deployment.environment.name` and `service.version` become the `service`, `env` and `version` tags."
     ]
    },
    {
     "part": "deep",
     "h": "Dynatrace: OneAgent, traces, problems and DQL",
     "tier": "less",
     "p": "Less important: only a closed posting named it. OneAgent is one agent per host; it finds the processes running there and instruments them without code changes. Dynatrace also takes OpenTelemetry spans and suggests using both. Smartscape holds what depends on what (hosts, processes, services), and Dynatrace groups events with the same root cause into one problem. As of December 2026 its AI is sold as Dynatrace Intelligence, launched January 28, 2026. Logs and spans live in its Grail store and are read with DQL, a pipe of commands that starts with `fetch`; the two queries below come from its docs."
    },
    {
     "part": "deep",
     "h": "Two DQL queries from Dynatrace's docs",
     "tier": "less",
     "code": "fetch logs\n| filter dt.entity.process_group==\"PROCESS_GROUP-802F3A32CECA0EA9\"\n| parse content, \"LD 'HTTP_STATUS ' INT:httpstatus\"\n| filter httpstatus >= 400\n| summarize count(), by:{httpstatus}\n\nfetch spans\n| filter request.is_root_span == true\n| filter request.is_failed == true\n| fields trace.id, span.id, start_time, response_time = duration, endpoint.name\n| limit 100"
    }
   ],
   "check": [
    {
     "q": "Head or tail sampling: which can keep every error, and what does it need?",
     "a": "Tail sampling, because it decides after the whole trace. All spans of a trace must reach the same node, and no head sampler may drop traces first."
    },
    {
     "q": "You keep 1 trace in 4. How does the backend show the right totals?",
     "a": "Each event records its `SampleRate`, here 4, and the backend weighs by it. In Honeycomb, only COUNT_DISTINCT is not corrected."
    },
    {
     "q": "A caller asks for an order that does not exist and gets a 404. Which span is the error?",
     "a": "The caller's client span. The server span stays unset on a 4xx, because the server did its job. A 5xx makes the server span an error."
    }
   ],
   "sources": [
    {
     "title": "OpenTelemetry: Python instrumentation",
     "url": "https://opentelemetry.io/docs/languages/python/instrumentation/",
     "why": "TracerProvider, spans, attributes, events, status, exceptions, and the OTEL_SEMCONV_STABILITY_OPT_IN values for Python. Read 2026-12-23."
    },
    {
     "title": "OpenTelemetry: Python exporters",
     "url": "https://opentelemetry.io/docs/languages/python/exporters/",
     "why": "OTLP exporter packages and imports, Resource with SERVICE_NAME. Read 2026-12-23."
    },
    {
     "title": "OpenTelemetry: Python context propagation",
     "url": "https://opentelemetry.io/docs/languages/python/propagation/",
     "why": "TraceContextTextMapPropagator inject and extract; instrumented frameworks propagate for you. Read 2026-12-23."
    },
    {
     "title": "opentelemetry.sdk.trace.sampling",
     "url": "https://opentelemetry-python.readthedocs.io/en/latest/sdk/trace.sampling.html",
     "why": "TraceIdRatioBased, ParentBased with root, sampler environment values and the parentbased_always_on default. Read 2026-12-23."
    },
    {
     "title": "opentelemetry.trace package",
     "url": "https://opentelemetry-python.readthedocs.io/en/latest/api/trace.html",
     "why": "start_as_current_span defaults record_exception and set_status_on_exception, and the span kinds. Read 2026-12-23."
    },
    {
     "title": "Semantic conventions for HTTP spans",
     "url": "https://opentelemetry.io/docs/specs/semconv/http/http-spans/",
     "why": "Stable HTTP attributes, span names, and span status for 4xx and 5xx. Read 2026-12-23."
    },
    {
     "title": "Semantic conventions: attribute naming",
     "url": "https://opentelemetry.io/docs/specs/semconv/general/naming/",
     "why": "Prefixes for company and application attributes. Read 2026-12-23."
    },
    {
     "title": "W3C Trace Context (Recommendation, 23 November 2021)",
     "url": "https://www.w3.org/TR/trace-context/",
     "why": "The traceparent header fields and the sampled flag. Read 2026-12-23."
    },
    {
     "title": "Tail sampling processor README",
     "url": "https://github.com/open-telemetry/opentelemetry-collector-contrib/blob/main/processor/tailsamplingprocessor/README.md",
     "why": "Policies, decision_wait and num_traces defaults, the same-instance rule, beta stability. Read 2026-12-23."
    },
    {
     "title": "Honeycomb: Refinery sampling methods",
     "url": "https://docs.honeycomb.io/manage-data-volume/sample/honeycomb-refinery/sampling-methods/",
     "why": "Dynamic, rules-based and throughput samplers, rule order, field choice. Read 2026-12-23."
    },
    {
     "title": "Honeycomb: sampled data in Honeycomb",
     "url": "https://docs.honeycomb.io/manage-data-volume/sample/sampled-data-in-honeycomb/",
     "why": "SampleRate weighting, which aggregates are corrected, Refinery sets it for dynamic samplers. Read 2026-12-23."
    },
    {
     "title": "Datadog: log search syntax",
     "url": "https://docs.datadoghq.com/logs/explorer/search_syntax/",
     "why": "Reserved attributes, @ attributes, operators, ranges and facets. Read 2026-12-23."
    }
   ]
  },
  {
   "id": "ginf-gpu",
   "title": "GPU infrastructure: health, fabrics, schedulers and sharing GPUs between teams",
   "roles": [
    "solutions",
    "pm",
    "dc-capacity",
    "data-ai",
    "support",
    "devops",
    "dc-tech"
   ],
   "topics": [
    "hardware",
    "diag",
    "k8s",
    "datacenter"
   ],
   "imp": {
    "solutions": "more",
    "pm": "more",
    "dc-capacity": "more",
    "data-ai": "more",
    "support": "less",
    "devops": "less",
    "dc-tech": "less"
   },
   "order": 75,
   "from": "research/49-gaps-infra-2026-12-23.md#gpu",
   "sub": "How to tell a sick GPU node from a busy one and what to do next, how GPU servers are wired together, how Slurm and Kubernetes hand out and share GPUs, and what goes into a GPU cluster build, for FDE, program, capacity, AI engineering and support interviews.",
   "when": "About 16 minutes",
   "blocks": [
    {
     "part": "short",
     "h": "Short answer",
     "tier": "more",
     "ask": "A customer says one node in their training job is slow and its GPU logs errors. Walk me through what you check and what you do.",
     "p": "A healthy GPU node shows every GPU to the driver and the scheduler, keeps its error counters quiet and passes DCGM's checks. When a GPU logs a serious Xid error, such as Xid 79 (the GPU has fallen off the bus), drain the node so no new work lands, run `nvidia-bug-report.sh`, and follow NVIDIA's action for that Xid: restart the app, reset the GPU, or open a case."
    },
    {
     "part": "points",
     "h": "Key points",
     "tier": "more",
     "ul": [
      "**Health signals.** Xid errors are the driver's error reports in the kernel log (`NVRM: Xid`). `nvidia-smi -q` shows ECC counts and row remapping. DCGM (Data Center GPU Manager) runs health watches during jobs, and diagnostics that need the GPUs to themselves.",
      "**Act by the Xid.** NVIDIA's catalog gives each Xid an action: restart the app (Xid 13, 94), reset the GPU (Xid 63, 95) or contact support (Xid 79). Drain first. NVIDIA says its field diagnostic is usually required before an RMA.",
      "**Fabrics.** NVLink and NVSwitch join the GPUs inside a server. Between servers, NVIDIA's DGX SuperPOD gives each server eight 400 Gb/s InfiniBand links on a rail-optimized, non-blocking fat tree, because steps such as all-reduce wait for the slowest link.",
      "**Scheduling and sharing.** Slurm hands out GPUs as GRES (`--gres=gpu:2`); Kubernetes uses the device plugin's `nvidia.com/gpu`, a whole-number resource with no overcommit. MIG cuts a GPU into up to seven isolated instances; time-slicing shares one with no memory or fault isolation.",
      "**Building a cluster.** Start from power and cooling (a DGX B200 draws up to 14.3 kW), then GPUs, the compute fabric, storage for data and checkpoints, and the management networks. Get dated lead times from suppliers."
     ]
    },
    {
     "part": "who",
     "p": "Who needs this. Solutions engineer: More important, Vultr Forward Deployed Engineer: the posting asks for GPU servers (NVIDIA HGX or DGX, AMD Instinct), nvidia-smi, DCGM, XID and ECC errors, link flaps, InfiniBand, RDMA or RoCE, and Slurm or Kubernetes as a plus; the card expects the peer round to walk GPU faults (inferred). Backblaze names GPU workloads and checkpointing. Program manager: More important, Vultr TPM, Data Center Architecture: the posting names hardware BOMs and data center design; the card expects a question on a GPU cluster BOM and its longest lead times (inferred). DC capacity: More important, Nebius Logistics Planning Specialist: the posting names exposure to GPU infrastructure or AI and ML compute environments. Data and AI: More important, Twilio Software Engineer L2: the posting names serving self-hosted LLMs on GPUs with vLLM or TGI, including scaling and inference cost; its published interview steps name system design. Cloud support: Less important, No support posting in an active application names GPUs, but the Vultr FDE card studies the support sheet, because the job is support shifts. DevOps: Less important, Verisign SRE runs an on-premises AI platform on Kubernetes; its card guesses a GPU pod stuck Pending, but the posting names no GPUs. DC technician: Less important, No open data center technician application; GPU server health fits the hands-on work, and the Vultr FDE card adds the technician sheet."
    },
    {
     "part": "followups",
     "h": "Follow-up questions",
     "tier": "more",
     "ul": [
      "**What is the difference between a DCGM health watch and a diagnostic?** Health watches (`dcgmi health`) are non-invasive and run beside jobs. Diagnostics (`dcgmi diag`) stress the GPUs and need exclusive access, so drain first; level 3 adds stress and power tests.",
      "**What is row remapping?** On Ampere and newer GPUs, a faulty memory row is swapped for a reserved one after a reset. A remapping failure flag, confirmed by the field diagnostic, means RMA.",
      "**How do you take a node out of service in Slurm?** `scontrol update NodeName=gpu-07 State=DRAIN Reason=\"Xid 79\"`. No new jobs start, running ones finish, then the node shows DRAINED. `sinfo -R` lists the reasons; `State=RESUME` brings it back.",
      "**Why not give every team time-sliced GPUs?** Time-slicing has no memory or fault isolation, so one team's job can break another's. MIG gives each instance its own memory and cache path, on supported GPUs such as H100.",
      "**How is RoCE different from InfiniBand?** RoCE carries RDMA (direct memory access between servers) over Ethernet; RoCEv2 runs over UDP and can be routed. It normally runs lossless, with PFC (priority flow control) on every hop."
     ]
    },
    {
     "part": "trap",
     "h": "Trap",
     "tier": "more",
     "trap": "**Any ECC error means a new GPU.** Single-bit errors are corrected and only counted. Uncorrectable errors, many single-bit errors (Xid 92) and failed remaps matter. NVIDIA's RMA test for memory rows is the remapping failure flag, confirmed by field diagnostic."
    },
    {
     "part": "trap",
     "h": "Trap",
     "tier": "more",
     "trap": "**Run `dcgmi diag -r 3` on the busy node to see what is wrong.** Diagnostics need exclusive access and fail when other processes use the GPU. Drain first, or use the non-invasive health watches while jobs run."
    },
    {
     "part": "trap",
     "h": "Trap",
     "tier": "more",
     "trap": "**Give a pod a GPU request of 1 and a limit of 2, like CPU.** GPUs belong in `limits`. If you also set requests, they must equal the limits, and Kubernetes cannot overcommit an extended resource."
    },
    {
     "part": "trap",
     "h": "Trap",
     "tier": "more",
     "trap": "**With 4 time-slicing replicas, each pod gets a quarter of the GPU's memory.** Pods only take turns. The node advertises 4 times as many GPUs, but nothing splits or protects memory; use MIG for fixed slices."
    },
    {
     "part": "trap",
     "h": "Trap",
     "tier": "more",
     "trap": "**The node answers ping, so its fabric is fine.** Ping uses the management or in-band Ethernet. The compute links are separate: check the InfiniBand or RoCE ports and DCGM's NVLink and ConnectX watches."
    },
    {
     "part": "deep",
     "h": "Deep dive: what it is",
     "tier": "more",
     "p": "GPU infrastructure is the layer under AI training and inference: servers that usually hold 8 GPUs, the fast links inside and between them, the schedulers that hand GPUs to jobs, and the power, cooling and storage around them. Running it well takes three habits: read the health signals (Xid errors, ECC and row remapping, DCGM), take a bad node out of service without killing more work than needed, and share a limited number of GPUs fairly between teams."
    },
    {
     "part": "deep",
     "h": "Deep dive: why the job needs it",
     "tier": "more",
     "p": "Vultr's Forward Deployed Engineer posting asks you to watch GPU health, XID and ECC errors and link flaps, to drain a node or open an RMA on your own, and to know nvidia-smi, DCGM, InfiniBand or RoCE, and Slurm or Kubernetes; its card expects the peer round to walk these faults (inferred). Vultr's TPM for data center architecture names hardware BOMs. Twilio names serving LLMs on GPUs with vLLM or TGI, Nebius GPU infrastructure, and Backblaze GPU workloads and checkpointing."
    },
    {
     "part": "deep",
     "h": "Deep dive: how it works, step by step",
     "tier": "more",
     "ol": [
      "See what the scheduler sees: `kubectl describe node` (the `nvidia.com/gpu` count under Allocatable; an unhealthy GPU stays in Capacity) or `sinfo -R` in Slurm. Fewer GPUs than the server holds usually means the device plugin marked one unhealthy.",
      "Read the kernel log: `sudo dmesg | grep -i xid`. Note the Xid number, the PCI address and the time, and look the number up in NVIDIA's Xid catalog.",
      "Check the GPU: `nvidia-smi -q -d ECC,ROW_REMAPPER` shows volatile ECC counts (since the driver loaded), aggregate counts (lifetime), and whether a row remap is pending or has failed.",
      "Drain before you test or reset. Kubernetes: `kubectl cordon`, then `kubectl drain`, which evicts the pods. Slurm: `State=DRAIN`, which lets running jobs finish and starts no new ones.",
      "Save evidence before any reset: `sudo nvidia-bug-report.sh` writes `nvidia-bug-report.log.gz`; send it with the Fabric Manager and DCGM logs to the system vendor.",
      "Act on the Xid's action: restart the app, reset the GPU with `nvidia-smi -r` (as root, with no processes on the GPU), reboot, or open a case. For Xid 79, NVIDIA's triage guide says drain, then report.",
      "Before an RMA, run the field diagnostic. After a repair, run `dcgmi diag -r 3` and return the node to service only when every test passes."
     ]
    },
    {
     "part": "deep",
     "h": "Deep dive: a worked example, one of 8 GPUs disappears from a Kubernetes node",
     "tier": "more",
     "p": "A customer's 8-GPU training job sits Pending. `gpu-node-1` should offer 8 GPUs but shows 7. The device plugin log shows why: it saw Xid 79 on one GPU and marked that GPU unhealthy, which takes it out of Allocatable. The kernel log confirms Xid 79, the GPU has fallen off the bus. NVIDIA's catalog gives Xid 79 the action `CONTACT_SUPPORT`, and the triage guide says to drain, then report. So you drain `gpu-node-1`, so the job can start on another node with 8 free GPUs, run `sudo nvidia-bug-report.sh`, and open a case with the system vendor. Whether the GPU goes back under RMA is decided by the field diagnostic. After the repair, run `dcgmi diag -r 3` with the node still cordoned, and uncordon only when every test shows `Pass`. The outputs are NVIDIA's examples from its GPU Operator troubleshooting page, shortened."
    },
    {
     "part": "deep",
     "code": "$ kubectl describe node gpu-node-1\nAllocatable:\n  nvidia.com/gpu:          7\n\n$ kubectl logs -n gpu-operator nvidia-device-plugin-daemonset-9bmvc -c nvidia-device-plugin\nI0624 22:58:05.486697       1 health.go:185] XidCriticalError: Xid=79 on Device=GPU-adb24b25-1db1-436e-d958-ddee5da83d07; marking device as unhealthy.\nI0624 22:58:05.486727       1 server.go:276] 'nvidia.com/gpu' device marked unhealthy: GPU-adb24b25-1db1-436e-d958-ddee5da83d07\n\n$ sudo dmesg | grep -i xid\nNVRM: Xid (PCI:0000:ca:00): 79, pid='<unknown>', name=<unknown>, GPU has fallen off the bus.\n\n$ kubectl cordon gpu-node-1\n$ kubectl drain gpu-node-1 --ignore-daemonsets\n$ sudo nvidia-bug-report.sh"
    },
    {
     "part": "deep",
     "h": "Deep dive: common mistakes",
     "tier": "more",
     "ul": [
      "Rebooting before saving the bug report and the Xid lines the vendor needs.",
      "Running DCGM diagnostics on a node that still runs jobs; they need the GPUs to themselves.",
      "Treating every Xid the same: Xid 13 and 94 call for an app restart, Xid 79 for the vendor.",
      "Leaving a pending row remap in place for weeks: it takes effect only after a GPU reset, so drain and reset at a convenient time.",
      "Using time-slicing where teams need isolation, or writing a GPU quota without the `requests.` prefix.",
      "Quoting lead times from memory instead of a dated supplier quote."
     ]
    },
    {
     "part": "deep",
     "h": "Xid errors to recognize",
     "tier": "more",
     "table": {
      "head": [
       "Xid",
       "What it means",
       "Action in NVIDIA's catalog"
      ],
      "rows": [
       [
        "13",
        "Graphics engine exception, usually an application fault",
        "`RESTART_APP`"
       ],
       [
        "43",
        "The GPU stopped processing",
        "`IGNORE` while running; `REPORT_ISSUE` if you investigate"
       ],
       [
        "48",
        "Double-bit (uncorrectable) ECC error",
        "`WORKFLOW_XID_DBE`: after Xid 63, drain and reset; after a failed remap (Xid 64), return it to the provider"
       ],
       [
        "63",
        "A memory row remapping was recorded",
        "`RESET_GPU_DEFERRED`: reset at a convenient time"
       ],
       [
        "64",
        "A memory row remapping failed",
        "`RESET_GPU` on its own; `RETURN_TO_PROVIDER` when it reports a failed remap after Xid 48"
       ],
       [
        "74",
        "NVLink error on A100 and H100 (Blackwell and newer use Xid 144 to 150)",
        "`WORKFLOW_NVLINK_ERR`; `REPORT_ISSUE` if you investigate"
       ],
       [
        "79",
        "The GPU has fallen off the bus",
        "`CONTACT_SUPPORT`"
       ],
       [
        "92",
        "High single-bit ECC error rate",
        "`IGNORE` while running; `CONTACT_SUPPORT` if you investigate"
       ],
       [
        "94",
        "Contained memory error: only the application that hit it is affected",
        "`RESTART_APP`"
       ],
       [
        "95",
        "Uncontained memory error",
        "`RESET_GPU`"
       ],
       [
        "154",
        "The GPU's recovery action changed",
        "Follow the action it names; it overrides the other Xids"
       ]
      ]
     }
    },
    {
     "part": "deep",
     "h": "ECC, row remapping and the RMA line",
     "tier": "more",
     "p": "ECC (error-correcting code) memory fixes single-bit errors and detects double-bit errors it cannot fix. In `nvidia-smi -q -d ECC`, volatile counts start at the last driver load (without persistence mode, Linux can reset them between jobs) and aggregate counts cover the GPU's life. On Ampere and newer GPUs, a row with an uncorrectable error, or with several correctable ones, is remapped to a reserved row in the same bank. The remap needs a GPU reset to take effect and then persists. `nvidia-smi -q -d ROW_REMAPPER` shows remaps by cause, whether one is Pending, and whether a Remapping Failure Occurred. NVIDIA's RMA criterion is the remapping failure flag, validated by the field diagnostic. The flag is set by an uncorrectable-error remap in a bank that already has eight such rows remapped, by a new failure in a row that was already remapped, or after 512 uncorrectable-error remaps in total. On Blackwell, a third remap in a bank can first trigger HBM channel repair."
    },
    {
     "part": "deep",
     "h": "DCGM in practice",
     "tier": "more",
     "code": "dcgmi group -c GPU_Group     # make a group; the reply gives its ID\ndcgmi health -g 1 -s mpi     # watch PCIe (p), memory (m) and InfoROM (i)\ndcgmi health -g 1 -c         # check the group's health\ndcgmi diag -r 1              # quick: software and deployment checks\ndcgmi diag -r 3              # long: adds stress, power, NVBandwidth and NCCL tests\n\n# A warning, as NVIDIA documents it for dcgmi health -c\nHealth Monitor Report\n+----------------------------------------------------------------------------+\n| Group 1          | Overall Health: Warning                                 |\n+==================+=========================================================+\n| GPU ID: 0        | Warning                                                 |\n|                  | PCIe system: Warning - Detected more than 8 PCIe        |\n|                  | replays per minute for GPU 0: 13                        |\n+------------------+---------------------------------------------------------+"
    },
    {
     "part": "deep",
     "h": "The links inside and between servers",
     "tier": "more",
     "table": {
      "head": [
       "Link",
       "Where",
       "What to know"
      ],
      "rows": [
       [
        "PCIe",
        "GPU to CPU, NICs and drives inside a server",
        "DCGM's PCIe watch flags replays, as in the warning above"
       ],
       [
        "NVLink and NVSwitch",
        "GPU to GPU inside a server, or across a rack in GB200 NVL72",
        "Per GPU: 1.8 TB/s in Blackwell (fifth generation), 3 TB/s in Rubin (sixth, preliminary); NVL72 joins 72 GPUs"
       ],
       [
        "InfiniBand",
        "Server to server: the compute fabric",
        "DGX SuperPOD B200 uses NDR400 links and Quantum QM9700 switches, managed with NVIDIA's UFM (Unified Fabric Manager)"
       ],
       [
        "RoCE",
        "Server to server or to storage, over Ethernet",
        "RDMA over Ethernet, normally lossless, with PFC on every host and switch; RoCEv2 runs over UDP and can be routed; NVIDIA's Spectrum-X is an Ethernet platform for AI built on it"
       ],
       [
        "In-band and out-of-band Ethernet",
        "Provisioning, management and the BMC",
        "Separate networks in a SuperPOD; a ping on them says nothing about the compute fabric"
       ]
      ]
     }
    },
    {
     "part": "deep",
     "h": "Rail-optimized and non-blocking, in plain words",
     "tier": "more",
     "p": "A training job spreads over many servers, and collective steps such as all-reduce (every GPU contributes its share and every GPU gets the combined result) finish only when every GPU has its part, so one slow link slows the whole job. The compute fabric is therefore built non-blocking: the switches can carry full speed on every port at once, with no oversubscription. In NVIDIA's DGX SuperPOD B200 design, each server has eight NDR400 links, spread over the leaf switches so that the same link on every server meets at the same leaf, a rail. Servers on one rail are one hop apart, and traffic between rails crosses the spine. A scalable unit (SU) is designed for 32 servers; the reference one-SU build lists 31 servers and 248 GPUs, with 8 leaf and 4 spine switches. The storage fabric, by contrast, runs at about 4:3 oversubscription."
    },
    {
     "part": "deep",
     "h": "How Slurm and Kubernetes hand out GPUs",
     "tier": "more",
     "table": {
      "head": [
       "Need",
       "Slurm",
       "Kubernetes"
      ],
      "rows": [
       [
        "Declare the GPUs",
        "`GresTypes=gpu`, and `gres=gpu:8` on the node line; gres.conf can use `AutoDetect=nvml`",
        "The NVIDIA device plugin, which the GPU Operator installs, advertises `nvidia.com/gpu`"
       ],
       [
        "Ask for GPUs",
        "`--gres=gpu:2`, or `--gpus`, `--gpus-per-node`, `--gpus-per-task` (these need `select/cons_tres`)",
        "`nvidia.com/gpu: 2` under `limits`; requests, if set, must equal the limits"
       ],
       [
        "Take a node out",
        "`scontrol update NodeName=gpu-07 State=DRAIN Reason=\"...\"`; running jobs finish",
        "`kubectl drain` cordons the node and evicts the pods"
       ],
       [
        "Share one GPU",
        "MIG instances as GRES (since Slurm 21.08); `shard` shares with no isolation by default",
        "MIG (`single` or `mixed` strategy) or time-slicing replicas"
       ],
       [
        "Share fairly between teams",
        "`priority/multifactor`: fair-share, QOS, age and more; `sprio` shows the factors",
        "A ResourceQuota on `requests.nvidia.com/gpu` per namespace; Kueue queues with a `nominalQuota`"
       ]
      ]
     }
    },
    {
     "part": "deep",
     "h": "Sharing GPUs between teams",
     "tier": "more",
     "p": "By default each GPU is one unit: the device plugin offers whole GPUs and cannot overcommit them. To share, MIG (Multi-Instance GPU) cuts a supported GPU into up to seven GPU instances, each with its own path through the cache and memory. An H100 80GB can be seven `1g.10gb` instances or two `3g.40gb`. With the GPU Operator, you label the node, for example `nvidia.com/mig.config=all-1g.10gb`, and the MIG manager applies the layout; with the `mixed` strategy, pods ask for a slice such as `nvidia.com/mig-1g.10gb`. Time-slicing instead lets pods take turns on one GPU: with `replicas: 4`, a node with two GPUs advertises eight, but with no memory or fault isolation. To cap teams, give each team a namespace with a ResourceQuota on `requests.nvidia.com/gpu`. Kueue adds queues: a ClusterQueue holds a `nominalQuota` of GPUs, each team's LocalQueue points to it, and a cohort lets one team borrow GPUs another team is not using."
    },
    {
     "part": "deep",
     "h": "What goes into a GPU cluster build",
     "tier": "more",
     "ul": [
      "Power and cooling first. A DGX B200 draws up to 14.3 kW, so three need up to 42.9 kW before switches and storage. GB200 NVL72 racks cool their GPUs and CPUs with liquid. The room side is in Data center power and cooling and in Capacity planning.",
      "Compute, counted in scalable units: 32 DGX B200 per SU in NVIDIA's reference design.",
      "The compute fabric: leaf and spine switches, NICs, cables and optics. The one-SU B200 build lists 252 compute and UFM cables and 256 spine-leaf cables.",
      "Storage and its fabric, sized by speed: NVIDIA's B200 guide gives 40 GBps reads and 20 GBps writes per SU (standard) up to 125 and 62 (enhanced).",
      "In-band and out-of-band networks, management servers, racks, PDUs and, for liquid cooling, coolant distribution.",
      "The bill of materials (BOM) lists every part with its quantity. Lead times change with the market, so ask each supplier and quote the date; see Lead times, stock, MRP and shortages."
     ]
    },
    {
     "part": "deep",
     "h": "Storage that feeds the GPUs",
     "tier": "more",
     "p": "Training reads data sets and writes checkpoints (saved copies of the model's state, so a failed job can resume instead of starting over). NVIDIA's DGX SuperPOD storage guide says checkpoints are written synchronously and halt training while they write, so write speed matters: it advises writes of at least half the read speed. For computer vision data sets over 30 TB, it plans 4 GBps per GPU."
    },
    {
     "part": "deep",
     "h": "Serving models on GPUs: TGI and vLLM",
     "tier": "more",
     "p": "Hugging Face's text-generation-inference (TGI) docs say it is now in maintenance mode, taking only minor fixes, and point to engines such as vLLM, SGLang, llama.cpp and MLX; the notice has no date (read 2026-12-23). vLLM serves models with PagedAttention and continuous batching, which \"How language models work\" explains. If a posting names TGI, as Twilio's does, know what it is, and design new services around a maintained engine."
    },
    {
     "part": "deep",
     "h": "The GPU Operator's parts",
     "tier": "less",
     "p": "On Kubernetes, the NVIDIA GPU Operator (v26.7 as of December 2026) installs the driver, the container toolkit, the device plugin, DCGM and DCGM Exporter, GPU Feature Discovery and the MIG manager, mostly as DaemonSets (one pod per GPU node). Check `kubectl get pods -n gpu-operator`: every pod should show Running or Completed, and `kubectl get clusterpolicy` should be ready."
    }
   ],
   "check": [
    {
     "q": "A node logs Xid 79. What do you do, in order?",
     "a": "Drain the node, run `nvidia-bug-report.sh` and open a case: the GPU has fallen off the bus. NVIDIA usually wants its field diagnostic before an RMA."
    },
    {
     "q": "Xid 48 is followed by Xid 63, or by a failed remap, Xid 64. What is the difference?",
     "a": "After 63, drain the node, let the work finish and reset the GPU. After a failed remap, return it to the provider."
    },
    {
     "q": "Two teams must share one H100 without hurting each other. MIG or time-slicing?",
     "a": "MIG: each instance has its own memory and cache path. With time-slicing, pods only take turns, with no memory or fault isolation."
    }
   ],
   "sources": [
    {
     "title": "NVIDIA Xid Errors: Analyzing the Xid Catalog",
     "url": "https://docs.nvidia.com/deploy/xid-errors/latest/analyzing-xid-catalog.html",
     "why": "Xid names with their in-operation and investigatory actions, and the `NVRM: Xid` log format; last updated Dec 22, 2026. Read 2026-12-23."
    },
    {
     "title": "NVIDIA GPU Debug Guidelines: GPU Node Triage",
     "url": "https://docs.nvidia.com/deploy/gpu-debug-guidelines/latest/gpu-node-triage.html",
     "why": "Drain then report for Xid 79, resets after Xid 48 with 63 or 64 (the newer Xid catalog sends a failed remap, 64, to the provider), DCGM levels, the field diagnostic before an RMA, what to send the vendor; updated Nov 11, 2026. Read 2026-12-23."
    },
    {
     "title": "NVIDIA GPU Memory Error Management",
     "url": "https://docs.nvidia.com/deploy/a100-gpu-mem-error-mgmt/latest/index.html",
     "why": "Row remapping, error containment, the RMA criterion and what sets the remapping failure flag; updated Nov 11, 2026. Read 2026-12-23."
    },
    {
     "title": "nvidia-smi documentation",
     "url": "https://docs.nvidia.com/deploy/nvidia-smi/index.html",
     "why": "The `-d` display types, volatile and aggregate ECC counts, the Row Remapper fields, `--gpu-reset`. Read 2026-12-23."
    },
    {
     "title": "NVIDIA DCGM User Guide: Feature Overview",
     "url": "https://docs.nvidia.com/datacenter/dcgm/latest/user-guide/feature-overview.html",
     "why": "Groups, health watches and their output, invasive diagnostics that need exclusive access. Read 2026-12-23."
    },
    {
     "title": "NVIDIA GPU Operator: Troubleshooting",
     "url": "https://docs.nvidia.com/datacenter/cloud-native/gpu-operator/latest/troubleshooting.html",
     "why": "The node that shows fewer GPUs, device plugin Xid log lines, the dmesg Xid line, taints and nouveau. Read 2026-12-23."
    },
    {
     "title": "NVIDIA GPU Operator: Time-Slicing GPUs in Kubernetes",
     "url": "https://docs.nvidia.com/datacenter/cloud-native/gpu-operator/latest/gpu-sharing.html",
     "why": "The time-slicing ConfigMap, replicas, and no memory or fault isolation between replicas. Read 2026-12-23."
    },
    {
     "title": "NVIDIA Multi-Instance GPU User Guide",
     "url": "https://docs.nvidia.com/datacenter/tesla/mig-user-guide/latest/index.html",
     "why": "Up to seven isolated GPU instances, supported GPUs and H100 profiles; updated Nov 4, 2026. Read 2026-12-23."
    },
    {
     "title": "Schedule GPUs, Kubernetes documentation",
     "url": "https://kubernetes.io/docs/tasks/manage-gpus/scheduling-gpus/",
     "why": "GPUs set in `limits`, with requests equal to limits if both are set. Read 2026-12-23."
    },
    {
     "title": "Slurm Generic Resource (GRES) Scheduling",
     "url": "https://slurm.schedmd.com/gres.html",
     "why": "`GresTypes`, gres.conf, `--gres` and `--gpus` options, `CUDA_VISIBLE_DEVICES`, MIG and shards; Slurm 26.11. Read 2026-12-23."
    },
    {
     "title": "NVIDIA DGX SuperPOD B200 Reference Architecture: Network Fabrics",
     "url": "https://docs.nvidia.com/dgx-superpod/reference-architecture-scalable-infrastructure-b200/latest/network-fabrics.html",
     "why": "Rail-optimized, non-blocking fat tree, eight NDR400 links per server, the one-SU switch and cable counts; updated Sep 2, 2026. Read 2026-12-23."
    },
    {
     "title": "Hugging Face: Text Generation Inference",
     "url": "https://huggingface.co/docs/text-generation-inference/index",
     "why": "The maintenance mode notice and the engines it points to; no date on the notice. Read 2026-12-23."
    }
   ]
  },
  {
   "id": "ginf-mcp",
   "title": "Building an MCP server, as a hands-on drill",
   "roles": [
    "data-ai",
    "solutions",
    "analyst"
   ],
   "topics": [
    "llm",
    "aitools",
    "python"
   ],
   "imp": {
    "data-ai": "more",
    "solutions": "more",
    "analyst": "more"
   },
   "order": 75,
   "from": "research/49-gaps-infra-2026-12-23.md#mcp",
   "sub": "Build the smallest MCP server twice, with only the Python standard library and with the official SDK, and learn what sits underneath: JSON-RPC over stdio, the stateless requests of version 2026-07-28, tool schemas, tool errors versus protocol errors, and the security rules.",
   "when": "About 13 minutes",
   "blocks": [
    {
     "part": "short",
     "h": "Short answer",
     "tier": "more",
     "ask": "Build the smallest MCP server you can, with one tool. Walk me through the messages, and tell me what you would do before giving it access to real data.",
     "p": "An MCP server offers tools, resources and prompts to an AI app over JSON-RPC 2.0. A local one runs over stdio, one message per line, with logs on stderr. Under version 2026-07-28 every request carries its version and capabilities in `_meta`; calling `server/discover` first is optional. The app lists tools, then calls one; bad input returns `isError: true`. Before real data: a read-only credential, input checks, call logs, and a person's approval for changes."
    },
    {
     "part": "points",
     "h": "Key points",
     "tier": "more",
     "ul": [
      "A server offers tools (functions the model can call, through `tools/list` and `tools/call`), resources (data the app can read) and prompts (templates a user picks).",
      "JSON-RPC 2.0: a request has `jsonrpc`, `id`, `method` and `params`; the reply has the same `id` and either `result` or `error`; a notification has no `id` and never gets a reply.",
      "Transports: stdio for a local process, newline-delimited, with nothing on stdout but MCP messages; Streamable HTTP for a remote server, one endpoint that takes POSTs. Streamable HTTP replaced the HTTP+SSE transport in version 2025-03-26.",
      "Version 2026-07-28 is stateless: no session, each request names its version in `_meta`, and results carry `resultType: \"complete\"`, with caching hints (`ttlMs`, `cacheScope`) on lists. A dual-era server, one that serves old and new clients, also answers the legacy `initialize` handshake.",
      "Tool descriptions and results reach the model as text, so give each tool least privilege, check every input on the server, and have the host ask a person before a tool changes data."
     ]
    },
    {
     "part": "who",
     "p": "Who needs this. Data and AI: More important, Sovos builds MCP servers on its APIs and vCluster MCP connections to HR systems; EverHealth and RFA name MCP (postings). Solutions engineer: More important, Adaption builds with MCP servers every day; Telnyx and Honeycomb each name MCP (postings). Analyst: More important, Deepgram People AI Operations asks for hands-on building with tool calling, webhooks or MCP (posting)."
    },
    {
     "part": "followups",
     "h": "Follow-up questions",
     "tier": "more",
     "ul": [
      "**Why must a stdio server never print to stdout?** stdout is the wire, and only valid MCP messages may go there. In the drill below, one stray `print()` made every reply arrive one request late. Log to stderr.",
      "**An argument fails your checks. Protocol error or tool error?** Tool error: a result with `isError: true` and a message the model can act on. Protocol errors are for an unknown tool, a malformed request or a server fault.",
      "**What changed in the official Python SDK?** Version 2 (2.0.0 on 2026-07-28, 2.4.1 as of December 2026) imports `MCPServer` from `mcp.server`. Version 1 code imports `FastMCP` from `mcp.server.fastmcp`, and FastMCP is now a separate project.",
      "**How do you test a server without an AI app?** MCP Inspector. `npx @modelcontextprotocol/inspector python3 ticket_server.py` opens a web UI, and `--cli` with `--method tools/list` scripts it for CI. With the SDK, `uv run mcp dev server.py` starts it.",
      "**How does a remote server know who is calling?** Over HTTP it is an OAuth 2.1 resource server: a missing token gets 401 with a metadata link, and only tokens issued for it pass. Stdio uses environment credentials.",
      "**Why keep data-changing tools apart from read-only ones?** So the host can ask a person before a data-changing call, and read-only tools can use a read-only credential. The spec wants a person able to deny any call."
     ]
    },
    {
     "part": "trap",
     "h": "Trap",
     "tier": "more",
     "trap": "**`readOnlyHint: true` lets the host skip asking the user.** Annotations are hints, untrusted unless the server is trusted. What a tool can really do depends on the credentials the server holds."
    },
    {
     "part": "trap",
     "h": "Trap",
     "tier": "more",
     "trap": "**Every MCP client starts with `initialize`.** Not under 2026-07-28: each request carries `_meta`, and over stdio a client that speaks both eras probes `server/discover` first and falls back to `initialize` only for a legacy server."
    },
    {
     "part": "trap",
     "h": "Trap",
     "tier": "more",
     "trap": "**My server keeps the user's cart in memory between calls.** A request must not rely on earlier ones. Store the state where every copy can read it, return a handle such as `basket_id`, and take it back as an argument."
    },
    {
     "part": "trap",
     "h": "Trap",
     "tier": "more",
     "trap": "**I'll pass the user's token through to the API behind my server.** Token passthrough is forbidden. Accept only tokens issued for your server, and call the API behind it with separate credentials issued for that API."
    },
    {
     "part": "deep",
     "h": "Deep dive: what it is",
     "tier": "more",
     "p": "MCP (Model Context Protocol) connects AI apps to tools and data. The AI app is the host; for each server it runs a client, and the server offers tools, resources and prompts. The messages are JSON-RPC 2.0, carried over stdio for a local server or Streamable HTTP for a remote one. The site already explains what MCP is and how to vet an outside server; this section builds one. The current version is 2026-07-28 (as of December 2026), and it is stateless: every request stands alone."
    },
    {
     "part": "deep",
     "h": "Deep dive: why the job needs it",
     "tier": "more",
     "p": "Sovos asks for internal agents and MCP servers on top of its APIs, and vCluster for MCP connections to its HR systems; both cards list building an MCP server as missing. Adaption expects building with Claude Code, agents and MCP servers every day. EverHealth names MCP servers that expose data to AI agents, Telnyx MCP servers, RFA MCP concepts, and Deepgram hands-on building with tool calling or MCP. Navy Federal was checked too: its posting does not name MCP."
    },
    {
     "part": "deep",
     "h": "Deep dive: how it works, step by step",
     "tier": "more",
     "ol": [
      "Pick one small, read-only tool with a clear input, such as `get_ticket_status(ticket_id)`.",
      "Define it: a `name`, a `description` the model reads, and an `inputSchema`, a JSON Schema object with `required` and `additionalProperties: false`.",
      "Read stdin line by line and parse each line as one JSON-RPC message. A message without an `id` is a notification: never reply to it.",
      "Check each modern request's `_meta`: a missing protocol version or missing client capabilities is error -32602, and an unsupported version is error -32022 with the supported list.",
      "Answer `server/discover`, `tools/list` and `tools/call`. Results carry `resultType: \"complete\"`; discovery and list results also carry `ttlMs` and `cacheScope`.",
      "Check the arguments yourself. Bad input is a result with `isError: true`; an unknown tool is error -32602.",
      "Write each reply as one line to stdout and flush; log to stderr; exit when stdin closes."
     ]
    },
    {
     "part": "deep",
     "h": "Deep dive: a worked example, the drill, part 1: a server with only the Python standard library",
     "tier": "more",
     "p": "`ticket_server.py` serves version 2026-07-28 and also the legacy `initialize` flow of 2025-11-25, so older clients work too. A small driver script started it the way a host does, wrote each message as one line to its stdin, and read its stdout. The two transcripts after the code are the real output of that run; the field names follow the 2026-07-28 specification and, for the legacy flow, the 2025-11-25 lifecycle page."
    },
    {
     "part": "deep",
     "code": "\"\"\"ticket_server.py: a tiny MCP server, Python standard library only.\n\nSpeaks MCP 2026-07-28 over stdio (one JSON-RPC message per line on stdin and\nstdout). It also answers the legacy initialize handshake (2025-11-25), so\nolder clients work. Logs go to stderr: stdout carries only MCP messages.\n\"\"\"\nimport json, logging, re, sys\n\nlogging.basicConfig(stream=sys.stderr, level=logging.INFO, format=\"%(levelname)s %(message)s\")\nlog = logging.getLogger(\"ticket-server\")\n\nMODERN, LEGACY = [\"2026-07-28\"], \"2025-11-25\"\nP = \"io.modelcontextprotocol/\"\nSERVER_INFO = {\"name\": \"ticket-server\", \"version\": \"0.1.0\"}\nTICKETS = {\"T-1001\": {\"status\": \"open\", \"title\": \"Login fails with 401\"},\n           \"T-1002\": {\"status\": \"closed\", \"title\": \"Invoice PDF is blank\"}}\nTOOL = {\"name\": \"get_ticket_status\", \"title\": \"Get ticket status\",\n        \"description\": \"Read-only. Look up one support ticket by its ID, such as T-1001.\",\n        \"inputSchema\": {\"type\": \"object\", \"required\": [\"ticket_id\"], \"additionalProperties\": False,\n                        \"properties\": {\"ticket_id\": {\"type\": \"string\", \"description\": \"Like T-1001\"}}},\n        \"annotations\": {\"readOnlyHint\": True}}\nlegacy_session = False  # set by initialize; legacy clients only\n\n\nclass RpcError(Exception):\n    def __init__(self, code, message, data=None):\n        super().__init__(message)\n        self.code, self.message, self.data = code, message, data\n\n\ndef tool_error(text):  # a tool execution error: the model can read it and retry\n    return {\"content\": [{\"type\": \"text\", \"text\": text}], \"isError\": True}\n\n\ndef call_tool(params):\n    args = params.get(\"arguments\", {})\n    if not isinstance(params.get(\"name\"), str) or not isinstance(args, dict):\n        raise RpcError(-32602, \"Invalid params: name must be a string, arguments an object\")\n    if params[\"name\"] != TOOL[\"name\"]:\n        raise RpcError(-32602, f\"Unknown tool: {params['name']}\")\n    ticket_id = args.get(\"ticket_id\")\n    if not isinstance(ticket_id, str) or not re.fullmatch(r\"T-\\d{4}\", ticket_id):\n        return tool_error(f\"Invalid ticket_id {ticket_id!r}: use the form T-1234.\")\n    if ticket_id not in TICKETS:\n        return tool_error(f\"No ticket {ticket_id}. Check the ID with the customer.\")\n    data = {\"ticket_id\": ticket_id, **TICKETS[ticket_id]}\n    return {\"content\": [{\"type\": \"text\", \"text\": json.dumps(data)}],\n            \"structuredContent\": data, \"isError\": False}\n\n\ndef handle(method, params):\n    global legacy_session\n    meta = params.get(\"_meta\") if isinstance(params.get(\"_meta\"), dict) else {}\n    if P + \"protocolVersion\" in meta:  # modern: the request carries all it needs\n        if P + \"clientCapabilities\" not in meta:\n            raise RpcError(-32602, f\"Missing required _meta field {P}clientCapabilities\")\n        if meta[P + \"protocolVersion\"] not in MODERN:\n            raise RpcError(-32022, \"Unsupported protocol version\",\n                           {\"supported\": MODERN, \"requested\": meta[P + \"protocolVersion\"]})\n        if method == \"server/discover\":\n            result = {\"supportedVersions\": MODERN, \"capabilities\": {\"tools\": {}},\n                      \"ttlMs\": 3600000, \"cacheScope\": \"public\"}\n        elif method == \"tools/list\":\n            result = {\"tools\": [TOOL], \"ttlMs\": 300000, \"cacheScope\": \"public\"}\n        elif method == \"tools/call\":\n            result = call_tool(params)\n        else:\n            raise RpcError(-32601, f\"Method not found: {method}\")\n        return {\"resultType\": \"complete\", **result, \"_meta\": {P + \"serverInfo\": SERVER_INFO}}\n    if method == \"initialize\":  # legacy handshake (2025-11-25 and earlier)\n        legacy_session = True\n        return {\"protocolVersion\": LEGACY, \"capabilities\": {\"tools\": {}}, \"serverInfo\": SERVER_INFO}\n    if legacy_session and method == \"tools/list\":\n        return {\"tools\": [TOOL]}\n    if legacy_session and method == \"tools/call\":\n        return call_tool(params)\n    if legacy_session:\n        raise RpcError(-32601, f\"Method not found: {method}\")\n    raise RpcError(-32602, f\"Missing required _meta field {P}protocolVersion\")\n\n\ndef send(message):  # one message per line, no embedded newlines\n    sys.stdout.write(json.dumps(message, separators=(\",\", \":\")) + \"\\n\")\n    sys.stdout.flush()\n\n\ndef main():\n    log.info(\"ticket-server ready on stdio\")  # stderr, never stdout\n    for line in sys.stdin:  # the loop ends when the client closes stdin\n        if not line.strip():\n            continue\n        try:\n            msg = json.loads(line)\n        except json.JSONDecodeError:\n            send({\"jsonrpc\": \"2.0\", \"error\": {\"code\": -32700, \"message\": \"Parse error\"}})\n            continue\n        if not isinstance(msg, dict) or msg.get(\"jsonrpc\") != \"2.0\" or not isinstance(msg.get(\"method\"), str):\n            send({\"jsonrpc\": \"2.0\", \"error\": {\"code\": -32600, \"message\": \"Invalid Request\"}})\n            continue\n        if \"id\" not in msg:  # a notification: never answer it\n            log.info(\"notification %s\", msg[\"method\"])\n            continue\n        params = msg.get(\"params\") or {}\n        try:\n            if msg[\"id\"] is None or not isinstance(params, dict):\n                raise RpcError(-32600, \"Invalid Request\")\n            send({\"jsonrpc\": \"2.0\", \"id\": msg[\"id\"], \"result\": handle(msg[\"method\"], params)})\n        except RpcError as e:\n            error = {\"code\": e.code, \"message\": e.message}\n            if e.data is not None:\n                error[\"data\"] = e.data\n            send({\"jsonrpc\": \"2.0\", \"id\": msg[\"id\"], \"error\": error})\n        except Exception:\n            log.exception(\"bug while handling %s\", msg[\"method\"])\n            send({\"jsonrpc\": \"2.0\", \"id\": msg[\"id\"], \"error\": {\"code\": -32603, \"message\": \"Internal error\"}})\n    log.info(\"stdin closed, exiting\")\n\n\nif __name__ == \"__main__\":\n    main()"
    },
    {
     "part": "deep",
     "h": "Deep dive: common mistakes",
     "tier": "more",
     "ul": [
      "A `print()` for debugging in a stdio server: it can reach the client as a broken message.",
      "Returning a protocol error for bad arguments, so the model never sees what to fix.",
      "A vague description: the model reads the name, description and schema to decide when and how to call a tool.",
      "One broad tool, such as `run_sql`, with a powerful credential, instead of narrow tools with least privilege."
     ]
    },
    {
     "part": "deep",
     "h": "Transcript: the modern flow (2026-07-28)",
     "tier": "more",
     "code": "# Run 2026-12-23 with Python 3.14.2: python3 -I drive.py modern\n# -> is a line the client wrote to the server's stdin; <- is a line the server wrote to its stdout.\n-> {\"jsonrpc\":\"2.0\",\"id\":1,\"method\":\"server/discover\",\"params\":{\"_meta\":{\"io.modelcontextprotocol/protocolVersion\":\"2026-07-28\",\"io.modelcontextprotocol/clientInfo\":{\"name\":\"drive.py\",\"version\":\"1.0.0\"},\"io.modelcontextprotocol/clientCapabilities\":{}}}}\n<- {\"jsonrpc\":\"2.0\",\"id\":1,\"result\":{\"resultType\":\"complete\",\"supportedVersions\":[\"2026-07-28\"],\"capabilities\":{\"tools\":{}},\"ttlMs\":3600000,\"cacheScope\":\"public\",\"_meta\":{\"io.modelcontextprotocol/serverInfo\":{\"name\":\"ticket-server\",\"version\":\"0.1.0\"}}}}\n-> {\"jsonrpc\":\"2.0\",\"id\":2,\"method\":\"tools/list\",\"params\":{\"_meta\":{\"io.modelcontextprotocol/protocolVersion\":\"2026-07-28\",\"io.modelcontextprotocol/clientInfo\":{\"name\":\"drive.py\",\"version\":\"1.0.0\"},\"io.modelcontextprotocol/clientCapabilities\":{}}}}\n<- {\"jsonrpc\":\"2.0\",\"id\":2,\"result\":{\"resultType\":\"complete\",\"tools\":[{\"name\":\"get_ticket_status\",\"title\":\"Get ticket status\",\"description\":\"Read-only. Look up one support ticket by its ID, such as T-1001.\",\"inputSchema\":{\"type\":\"object\",\"required\":[\"ticket_id\"],\"additionalProperties\":false,\"properties\":{\"ticket_id\":{\"type\":\"string\",\"description\":\"Like T-1001\"}}},\"annotations\":{\"readOnlyHint\":true}}],\"ttlMs\":300000,\"cacheScope\":\"public\",\"_meta\":{\"io.modelcontextprotocol/serverInfo\":{\"name\":\"ticket-server\",\"version\":\"0.1.0\"}}}}\n-> {\"jsonrpc\":\"2.0\",\"id\":3,\"method\":\"tools/call\",\"params\":{\"name\":\"get_ticket_status\",\"arguments\":{\"ticket_id\":\"T-1001\"},\"_meta\":{\"io.modelcontextprotocol/protocolVersion\":\"2026-07-28\",\"io.modelcontextprotocol/clientInfo\":{\"name\":\"drive.py\",\"version\":\"1.0.0\"},\"io.modelcontextprotocol/clientCapabilities\":{}}}}\n<- {\"jsonrpc\":\"2.0\",\"id\":3,\"result\":{\"resultType\":\"complete\",\"content\":[{\"type\":\"text\",\"text\":\"{\\\"ticket_id\\\": \\\"T-1001\\\", \\\"status\\\": \\\"open\\\", \\\"title\\\": \\\"Login fails with 401\\\"}\"}],\"structuredContent\":{\"ticket_id\":\"T-1001\",\"status\":\"open\",\"title\":\"Login fails with 401\"},\"isError\":false,\"_meta\":{\"io.modelcontextprotocol/serverInfo\":{\"name\":\"ticket-server\",\"version\":\"0.1.0\"}}}}\n-> {\"jsonrpc\":\"2.0\",\"id\":4,\"method\":\"tools/call\",\"params\":{\"name\":\"get_ticket_status\",\"arguments\":{\"ticket_id\":\"1001\"},\"_meta\":{\"io.modelcontextprotocol/protocolVersion\":\"2026-07-28\",\"io.modelcontextprotocol/clientInfo\":{\"name\":\"drive.py\",\"version\":\"1.0.0\"},\"io.modelcontextprotocol/clientCapabilities\":{}}}}\n<- {\"jsonrpc\":\"2.0\",\"id\":4,\"result\":{\"resultType\":\"complete\",\"content\":[{\"type\":\"text\",\"text\":\"Invalid ticket_id '1001': use the form T-1234.\"}],\"isError\":true,\"_meta\":{\"io.modelcontextprotocol/serverInfo\":{\"name\":\"ticket-server\",\"version\":\"0.1.0\"}}}}\n-> {\"jsonrpc\":\"2.0\",\"id\":5,\"method\":\"tools/call\",\"params\":{\"name\":\"delete_ticket\",\"arguments\":{\"ticket_id\":\"T-1001\"},\"_meta\":{\"io.modelcontextprotocol/protocolVersion\":\"2026-07-28\",\"io.modelcontextprotocol/clientInfo\":{\"name\":\"drive.py\",\"version\":\"1.0.0\"},\"io.modelcontextprotocol/clientCapabilities\":{}}}}\n<- {\"jsonrpc\":\"2.0\",\"id\":5,\"error\":{\"code\":-32602,\"message\":\"Unknown tool: delete_ticket\"}}\n-> {\"jsonrpc\":\"2.0\",\"id\":6,\"method\":\"tools/list\",\"params\":{}}\n<- {\"jsonrpc\":\"2.0\",\"id\":6,\"error\":{\"code\":-32602,\"message\":\"Missing required _meta field io.modelcontextprotocol/protocolVersion\"}}\n-> {\"jsonrpc\":\"2.0\",\"id\":7,\"method\":\"tools/list\",\"params\":{\"_meta\":{\"io.modelcontextprotocol/protocolVersion\":\"1900-01-01\",\"io.modelcontextprotocol/clientInfo\":{\"name\":\"drive.py\",\"version\":\"1.0.0\"},\"io.modelcontextprotocol/clientCapabilities\":{}}}}\n<- {\"jsonrpc\":\"2.0\",\"id\":7,\"error\":{\"code\":-32022,\"message\":\"Unsupported protocol version\",\"data\":{\"supported\":[\"2026-07-28\"],\"requested\":\"1900-01-01\"}}}\nserver stderr:\n   INFO ticket-server ready on stdio\n   INFO stdin closed, exiting\nserver exit code: 0"
    },
    {
     "part": "deep",
     "h": "Transcript: an older client (legacy initialize, 2025-11-25)",
     "tier": "more",
     "code": "# Run 2026-12-23 with Python 3.14.2: python3 -I drive.py legacy\n# -> is a line the client wrote to the server's stdin; <- is a line the server wrote to its stdout.\n-> {\"jsonrpc\":\"2.0\",\"id\":1,\"method\":\"initialize\",\"params\":{\"protocolVersion\":\"2025-11-25\",\"capabilities\":{},\"clientInfo\":{\"name\":\"old-client\",\"version\":\"0.9.0\"}}}\n<- {\"jsonrpc\":\"2.0\",\"id\":1,\"result\":{\"protocolVersion\":\"2025-11-25\",\"capabilities\":{\"tools\":{}},\"serverInfo\":{\"name\":\"ticket-server\",\"version\":\"0.1.0\"}}}\n-> {\"jsonrpc\":\"2.0\",\"method\":\"notifications/initialized\"}\n-> {\"jsonrpc\":\"2.0\",\"id\":2,\"method\":\"tools/list\"}\n<- {\"jsonrpc\":\"2.0\",\"id\":2,\"result\":{\"tools\":[{\"name\":\"get_ticket_status\",\"title\":\"Get ticket status\",\"description\":\"Read-only. Look up one support ticket by its ID, such as T-1001.\",\"inputSchema\":{\"type\":\"object\",\"required\":[\"ticket_id\"],\"additionalProperties\":false,\"properties\":{\"ticket_id\":{\"type\":\"string\",\"description\":\"Like T-1001\"}}},\"annotations\":{\"readOnlyHint\":true}}]}}\n-> {\"jsonrpc\":\"2.0\",\"id\":3,\"method\":\"tools/call\",\"params\":{\"name\":\"get_ticket_status\",\"arguments\":{\"ticket_id\":\"T-1002\"}}}\n<- {\"jsonrpc\":\"2.0\",\"id\":3,\"result\":{\"content\":[{\"type\":\"text\",\"text\":\"{\\\"ticket_id\\\": \\\"T-1002\\\", \\\"status\\\": \\\"closed\\\", \\\"title\\\": \\\"Invoice PDF is blank\\\"}\"}],\"structuredContent\":{\"ticket_id\":\"T-1002\",\"status\":\"closed\",\"title\":\"Invoice PDF is blank\"},\"isError\":false}}\nserver stderr:\n   INFO ticket-server ready on stdio\n   INFO notification notifications/initialized\n   INFO stdin closed, exiting\nserver exit code: 0"
    },
    {
     "part": "deep",
     "h": "The drill, part 2: the same tool with the official Python SDK (not run here)",
     "tier": "more",
     "code": "\"\"\"ticket_server_sdk.py: the same tool with the official MCP Python SDK, v2.\nNot run here (the SDK is not installed). Install: uv add \"mcp[cli]\"\nTry it in MCP Inspector: uv run mcp dev ticket_server_sdk.py\n\"\"\"\nimport logging\nimport re\nfrom typing import TypedDict\n\nfrom mcp.server import MCPServer\nfrom mcp.server.mcpserver.exceptions import ToolError\n\nlogging.basicConfig(level=logging.INFO)  # logs to stderr; on stdio, stdout is the wire\nmcp = MCPServer(\"ticket-server\")\n\nTICKETS = {\"T-1001\": {\"status\": \"open\", \"title\": \"Login fails with 401\"},\n           \"T-1002\": {\"status\": \"closed\", \"title\": \"Invoice PDF is blank\"}}\n\n\nclass Ticket(TypedDict):  # the return type becomes the tool's outputSchema\n    ticket_id: str\n    status: str\n    title: str\n\n\n@mcp.tool()\ndef get_ticket_status(ticket_id: str) -> Ticket:\n    \"\"\"Read-only. Look up one support ticket by its ID, such as T-1001.\"\"\"\n    if not re.fullmatch(r\"T-\\d{4}\", ticket_id):\n        raise ToolError(f\"Invalid ticket_id {ticket_id!r}: use the form T-1234.\")\n    if ticket_id not in TICKETS:\n        raise ToolError(f\"No ticket {ticket_id}. Check the ID with the customer.\")\n    return Ticket(ticket_id=ticket_id, **TICKETS[ticket_id])\n\n\nif __name__ == \"__main__\":\n    mcp.run()  # stdio by default"
    },
    {
     "part": "deep",
     "h": "What the SDK does for you",
     "tier": "more",
     "ul": [
      "Version 2 of the `mcp` package needs Python 3.11 or later; install it with `uv add \"mcp[cli]\"`. It serves both protocol eras.",
      "It reads the function's type hints and docstring to define the tool. A return type such as a `TypedDict` becomes the `outputSchema`, and results carry `structuredContent`.",
      "`raise ToolError(\"...\")` gives a result with `is_error` true and the text `Error executing tool get_ticket_status:` plus your message. Any other exception gives only `Error executing tool get_ticket_status`, and the traceback goes to the server log.",
      "For a protocol error, `raise MCPError(code=INVALID_PARAMS, message=\"...\")`. The SDK docs' test: could a smarter model have avoided this error? If yes, `ToolError`; if no, `MCPError`.",
      "`mcp.run()` serves stdio, `mcp.run(transport=\"streamable-http\", port=3001)` serves HTTP, and `uv run mcp dev ticket_server_sdk.py` opens it in MCP Inspector."
     ]
    },
    {
     "part": "deep",
     "h": "MCP Inspector: test without an AI app",
     "tier": "less",
     "code": "# Web UI: launches the server over stdio\nnpx @modelcontextprotocol/inspector python3 ticket_server.py\n\n# CLI, for scripts and CI\nnpx @modelcontextprotocol/inspector --cli python3 ticket_server.py --method tools/list\nnpx @modelcontextprotocol/inspector --cli python3 ticket_server.py \\\n  --method tools/call --tool-name get_ticket_status --tool-arg ticket_id=T-1001\n\n# A remote server over Streamable HTTP\nnpx @modelcontextprotocol/inspector --cli https://api.example.com/mcp --transport http --method tools/list\n\n# Needs Node.js 22.23.4+, 24.22.1+ or 26.12.1+. Not run here: this computer has Node.js 20."
    },
    {
     "part": "deep",
     "h": "Remote servers: Streamable HTTP and authorization",
     "tier": "less",
     "p": "Over HTTP the server has one endpoint, such as `/mcp`. The client POSTs each message with `Accept: application/json, text/event-stream` and the `MCP-Protocol-Version` and `Mcp-Method` headers, plus `Mcp-Name` on `tools/call`, `resources/read` and `prompts/get`; a notification gets `202 Accepted`. Check the `Origin` header and bind a local server to 127.0.0.1, so a web page cannot reach it. For authorization the server is an OAuth 2.1 resource server, the side that accepts tokens: with no token it answers 401 with `WWW-Authenticate: Bearer resource_metadata=\"...\"`, which points to its Protected Resource Metadata (RFC 9728). It checks that each token was issued for it, never passes a client's token on to another API, and reads the token only from the `Authorization` header, never the query string. The topic on sign-in covers OAuth itself."
    },
    {
     "part": "deep",
     "h": "Security for a server you build",
     "tier": "more",
     "ul": [
      "Tool descriptions, annotations and tool results all reach the model as text, and text in the data can carry instructions. The topic on agents covers this prompt injection.",
      "Least privilege: give the server a credential that can do only what its tools need, such as a read-only database user for read-only tools.",
      "Split tools that read from tools that change data, and have the host ask a person before a data-changing call.",
      "The spec puts these on the server: validate every input, check access on every call, rate-limit, and clean outputs. Log each call for audit, and keep secrets out of results and logs."
     ]
    }
   ],
   "check": [
    {
     "q": "What may a stdio MCP server write to stdout, and where do logs go?",
     "a": "Only valid MCP messages, one per line, go to stdout. Logs and debug output go to stderr."
    },
    {
     "q": "Under version 2026-07-28, must every client call `server/discover` first?",
     "a": "No, it is optional. Each request carries its version and capabilities in `_meta`. Over stdio, a client that speaks both eras sends it first as a probe."
    },
    {
     "q": "What do you set up before an MCP server touches real data?",
     "a": "A read-only credential, input checks on the server, a log of the calls, and a person's approval before a tool changes data."
    }
   ],
   "sources": [
    {
     "title": "MCP specification 2026-07-28: Overview",
     "url": "https://modelcontextprotocol.io/specification/2026-07-28",
     "why": "Hosts, clients and servers; stateless requests; the security principles on tool safety and consent. Read 2026-12-23."
    },
    {
     "title": "MCP 2026-07-28: Base protocol",
     "url": "https://modelcontextprotocol.io/specification/2026-07-28/basic",
     "why": "Request ids, resultType, the required _meta fields, error codes, statelessness. Read 2026-12-23."
    },
    {
     "title": "MCP 2026-07-28: Versioning",
     "url": "https://modelcontextprotocol.io/specification/2026-07-28/basic/versioning",
     "why": "Modern, legacy and dual-era; error -32022 with the supported list; server/discover required. Read 2026-12-23."
    },
    {
     "title": "MCP 2026-07-28: stdio transport",
     "url": "https://modelcontextprotocol.io/specification/2026-07-28/basic/transports/stdio",
     "why": "Newline-delimited messages, nothing but MCP on stdout, logs on stderr, shutdown, the discover probe. Read 2026-12-23."
    },
    {
     "title": "MCP 2026-07-28: Tools",
     "url": "https://modelcontextprotocol.io/specification/2026-07-28/server/tools",
     "why": "Tool fields, inputSchema, tools/call results, protocol errors versus tool execution errors, explicit handles, security. Read 2026-12-23."
    },
    {
     "title": "MCP 2026-07-28: Caching",
     "url": "https://modelcontextprotocol.io/specification/2026-07-28/server/utilities/caching",
     "why": "ttlMs and cacheScope on discovery and list results; the server/discover page shows its result. Read 2026-12-23."
    },
    {
     "title": "MCP 2026-07-28: Streamable HTTP transport",
     "url": "https://modelcontextprotocol.io/specification/2026-07-28/basic/transports/streamable-http",
     "why": "One endpoint, the request headers, 202 for notifications, Origin checks. Read 2026-12-23."
    },
    {
     "title": "MCP 2026-07-28: Authorization",
     "url": "https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization",
     "why": "OAuth 2.1 resource server, Protected Resource Metadata, token audience, no token passthrough. Read 2026-12-23."
    },
    {
     "title": "MCP 2025-11-25: Lifecycle",
     "url": "https://modelcontextprotocol.io/specification/2025-11-25/basic/lifecycle",
     "why": "The legacy initialize request and result and the initialized notification. Read 2026-12-23."
    },
    {
     "title": "JSON-RPC 2.0 Specification",
     "url": "https://www.jsonrpc.org/specification",
     "why": "Requests, notifications that get no reply, and the error codes -32700 to -32603. Read 2026-12-23."
    },
    {
     "title": "MCP Python SDK: Handling errors",
     "url": "https://py.sdk.modelcontextprotocol.io/servers/handling-errors/",
     "why": "ToolError versus MCPError; the structured output page and PyPI (mcp 2.4.1) back the rest. Read 2026-12-23."
    },
    {
     "title": "MCP Inspector",
     "url": "https://modelcontextprotocol.io/docs/2026-07-28/tools/inspector",
     "why": "Web UI, CLI mode with --method, remote servers, Node.js versions. Read 2026-12-23."
    }
   ]
  },
  {
   "id": "ginf-windows",
   "title": "Windows administration: PowerShell scripts, Active Directory and Windows Server",
   "roles": [
    "devops",
    "solutions",
    "data-ai",
    "analyst",
    "support"
   ],
   "topics": [
    "itsupport",
    "scripts",
    "osbasics",
    "netdeep"
   ],
   "imp": {
    "devops": "more",
    "solutions": "more",
    "data-ai": "more",
    "analyst": "less",
    "support": "less"
   },
   "order": 75,
   "from": "research/49-gaps-infra-2026-12-23.md#windows",
   "sub": "How to write a PowerShell admin script that is safe to run twice, run it on many servers, pick a service account, read and change Windows Firewall rules, and do routine Windows Server work. For DevOps, implementation and automation interviews that name Windows.",
   "when": "About 15 minutes",
   "blocks": [
    {
     "part": "short",
     "h": "Short answer",
     "tier": "more",
     "ask": "How would you write and run a PowerShell script that changes 500 Active Directory users, or touches 50 servers, safely?",
     "p": "A safe admin script reads its input from a CSV, finds exactly one object per row, skips what is already right, and changes the rest inside a ShouldProcess check, so `-WhatIf` shows the plan first. Every risky call gets `-ErrorAction Stop` inside `try`, and every row gets a result line. `Invoke-Command` runs it on many servers. Services run as a group managed service account, and in Windows Firewall an explicit block beats a conflicting allow."
    },
    {
     "part": "points",
     "h": "Key points",
     "tier": "more",
     "ul": [
      "**Rerunnable:** look each row up by a unique key, skip rows that are already right, write one result row per item with `Export-Csv`, and run with `-WhatIf` first.",
      "**Catchable errors:** most cmdlet errors are non-terminating, so `catch` never runs and the script reports success. `-ErrorAction Stop` on the call fixes that.",
      "**Many servers:** `Invoke-Command -ComputerName` runs one script block on many servers over WinRM. Reaching a third computer from there fails (the second hop) unless delegation is set up.",
      "**Accounts and secrets:** a group managed service account (gMSA) runs a service on several servers with a password the domain changes; API tokens come from a vault at run time, never from the script.",
      "**Firewall:** Windows Firewall blocks inbound traffic by default, applies a domain, private or public profile, and has no rule order: an explicit block beats any conflicting allow."
     ]
    },
    {
     "part": "who",
     "p": "Who needs this. DevOps: More important, TherapyNotes and Alarm.com postings name Windows Server and PowerShell, and Inovalon names PowerShell; TherapyNotes' timed test has two coding problems (one candidate report, on the card). Solutions engineer: More important, Zero Networks asks for Active Directory, PowerShell and Windows, and its hiring manager round has asked where a firewall works (two candidate reports, on the card); Keeper and AWS ProServe name PowerShell. Data and AI: More important, RFA Automation Engineer posting names PowerShell automation; its card asks for remoting, error handling, safe reruns and logging. Analyst: Less important, PointClickCare Database Analyst lists Bash or PowerShell as a plus; no round is known to test it. Cloud support: Less important, Amazon has one support job for Windows (10629573), three more of its postings name Windows Server and one names PowerShell (December 24, 2026); sign-in and account basics are in Windows accounts, PCs and the IT service desk."
    },
    {
     "part": "followups",
     "h": "Follow-up questions",
     "tier": "more",
     "ul": [
      "**Which PowerShell would you target?** As of December 2026, PowerShell 7.6 is the supported long-term release; 7.4 and 7.5 ended on November 10, 2026. Windows PowerShell 5.1 ships with Windows and is supported with it.",
      "**Your `try` and `catch` did not catch a failed `Copy-Item`. Why?** Its error was non-terminating. `-ErrorAction Stop` on the command, or `$ErrorActionPreference = 'Stop'` at the top, makes it one that `catch` sees.",
      "**A command works when you are signed in on the server but gets access denied through `Invoke-Command`. Why?** If it reaches a third computer, such as a file share, that is the second hop. Set resource-based Kerberos constrained delegation on the target, or pass a credential with `$Using:`.",
      "**How do you call a REST API with a token?** `Invoke-RestMethod -Authentication Bearer -Token $token` in PowerShell 6.0 and later, with `$token` a SecureString from a vault or `Read-Host -AsSecureString`. It refuses to send it over plain http.",
      "**Why a gMSA instead of a user account for a service?** Nobody knows or types its password. The domain changes it, every 30 days by default, and only the servers you allow can retrieve it.",
      "**What does a Windows Firewall rule match on?** IP addresses (network layer), protocol and ports (transport layer), and the program or service that owns the traffic, for a direction and one or more profiles.",
      "**What is Server Core?** A Windows Server install option with no desktop. Server Manager, Event Viewer and services.msc are not there, so you manage it remotely with PowerShell, RSAT or Windows Admin Center."
     ]
    },
    {
     "part": "trap",
     "h": "Trap",
     "tier": "more",
     "trap": "**`try` and `catch` around a cmdlet catch its errors.** Only terminating errors. Without `-ErrorAction Stop`, a failed cmdlet writes an error and the script carries on as if it worked."
    },
    {
     "part": "trap",
     "h": "Trap",
     "tier": "more",
     "trap": "**Move my allow rule above the block rule.** Windows Firewall has no rule order. An explicit block beats a conflicting allow; narrow the block or change it where it is set."
    },
    {
     "part": "trap",
     "h": "Trap",
     "tier": "more",
     "trap": "**Stop the firewall service to test.** Microsoft does not support stopping it, and parts of Windows such as the Start menu can break. Turn off a profile for a short test instead."
    },
    {
     "part": "trap",
     "h": "Trap",
     "tier": "more",
     "trap": "**Turn on CredSSP to fix the double hop.** CredSSP leaves your credentials on the middle server, where they can be stolen; Microsoft keeps it for the most trusted environments. Resource-based constrained delegation avoids that."
    },
    {
     "part": "trap",
     "h": "Trap",
     "tier": "more",
     "trap": "**Put the API token in the script so it runs unattended.** Anyone who reads the script or the repository has it. Read it at run time from a vault or the scheduler's secret store."
    },
    {
     "part": "deep",
     "h": "Deep dive: what it is",
     "tier": "more",
     "p": "In interviews, Windows administration means four things: PowerShell scripts that change many objects safely, PowerShell remoting to run them on many servers, the accounts that services run as, and Windows Firewall rules. PowerShell is Microsoft's shell and scripting language; a cmdlet (command-let) is one of its commands, such as `Get-ADUser`. Active Directory (AD) is the Windows directory of users, groups and computers, and Windows Server is the server edition of Windows that runs AD, file shares and many business apps."
    },
    {
     "part": "deep",
     "h": "Deep dive: why the job needs it",
     "tier": "more",
     "p": "Open applications name it in three job families. TherapyNotes' Cloud Systems Engineer and Alarm.com's DevOps Engineer list Windows Server and PowerShell, and Inovalon names PowerShell. TherapyNotes' timed test had multiple choice and two coding problems in about an hour and a half (a 2026 report from a developer candidate, card). Zero Networks' Customer Success Engineer asks for Active Directory, PowerShell and Windows, and its hiring manager round has asked at which network layer a firewall works (two 2024 reports, card). Keeper Security and AWS ProServe name PowerShell, and RFA's Automation Engineer names PowerShell automation; its card asks for remoting, error handling, safe reruns and logging. PointClickCare lists Bash or PowerShell as a plus."
    },
    {
     "part": "deep",
     "h": "Deep dive: how it works, step by step",
     "tier": "more",
     "ol": [
      "**Pick the shell.** Windows PowerShell 5.1 ships with Windows; PowerShell 7.6 is the supported long-term release as of December 2026. Features differ: `Invoke-RestMethod -Authentication` exists only in PowerShell 6.0 and later.",
      "**Declare inputs.** Start with `[CmdletBinding(SupportsShouldProcess)]` and a `param()` block; that gives the script `-WhatIf`, `-Confirm` and `-Verbose`. Read the input with `Import-Csv`, which returns every value as a string.",
      "**Find exactly one object.** Look each row up by a unique key, such as `Get-ADUser -Filter \"EmployeeID -eq '$id'\"`, wrap the result in `@()`, and skip the row unless the count is exactly 1.",
      "**Skip what is already right.** Compare the current values first. A script that changes only what differs can be run again after a failure and does only what is left.",
      "**Change inside ShouldProcess.** Call `$PSCmdlet.ShouldProcess($target, $operation)` inside the loop, right before each change. With `-WhatIf` it prints one `What if: Performing the operation ...` line per item.",
      "**Make errors catchable.** Most cmdlet errors are non-terminating: they are written, the script carries on, and `catch` does not run. Add `-ErrorAction Stop` to the call inside `try`, and record the error for that row in `catch`. A native program (an `.exe`) raises no PowerShell error by default; check `$LASTEXITCODE`.",
      "**Keep a record.** Emit one `[pscustomobject]` per row and pipe them to `Export-Csv`, with `Select-Object` before it if needed, never `Format-Table`. `Start-Transcript` records the commands and console output. Both support `-WhatIf` themselves, so give them `-WhatIf:$false`, or a dry run writes no record.",
      "**Run it on many servers.** `Invoke-Command -ComputerName` runs a script block on many computers, 32 at a time by default (`-ThrottleLimit`), and tags each result with `PSComputerName`. Pass local values in with `$Using:`."
     ]
    },
    {
     "part": "deep",
     "h": "Deep dive: a worked example, a rerunnable script: 500 users' department and title from HR's CSV",
     "tier": "more",
     "p": "HR sends `moves.csv` with 500 rows of `EmployeeID`, `Department` and `Title`. The script looks each user up by employee ID, skips users who already match, and changes the rest inside a ShouldProcess check. Every row ends as Updated, Skipped, NotFound, Ambiguous, WhatIf or Failed with the error message. The dry run, `.\\Set-UserJob.ps1 -Path C:\\Data\\moves.csv -WhatIf`, prints 482 What if lines and changes nothing; 12 users already match and 6 IDs are not found. The real run updates 480 users. Two fail because their accounts sit in an OU (organizational unit) the service desk group cannot write to. After the permission fix, the same command updates those 2, skips 492 and lists the 6 missing IDs again. The results file and the transcript go into the change ticket."
    },
    {
     "part": "deep",
     "code": "[CmdletBinding(SupportsShouldProcess)]\nparam(\n    [Parameter(Mandatory)] [string] $Path,\n    [string] $ResultPath = 'C:\\Logs\\Set-UserJob-results.csv'\n)\nImport-Module ActiveDirectory\nStart-Transcript -Path 'C:\\Logs\\Set-UserJob.txt' -Append -WhatIf:$false\n\n$results = foreach ($row in Import-Csv -Path $Path) {\n    $id = $row.EmployeeID\n    $user = @(Get-ADUser -Filter \"EmployeeID -eq '$id'\" -Properties Department, Title)\n    if ($user.Count -eq 0) { $status = 'NotFound' }\n    elseif ($user.Count -gt 1) { $status = 'Ambiguous' }\n    elseif ($user[0].Department -eq $row.Department -and $user[0].Title -eq $row.Title) {\n        $status = 'Skipped'\n    }\n    elseif ($PSCmdlet.ShouldProcess($user[0].SamAccountName, 'Set department and title')) {\n        try {\n            Set-ADUser -Identity $user[0] -Department $row.Department -Title $row.Title -ErrorAction Stop\n            $status = 'Updated'\n        }\n        catch { $status = \"Failed: $($_.Exception.Message)\" }\n    }\n    else { $status = 'WhatIf' }\n    Write-Verbose \"$id $status\"\n    [pscustomobject]@{ EmployeeID = $id; Status = $status }\n}\n$results | Export-Csv -Path $ResultPath -NoTypeInformation -WhatIf:$false\nStop-Transcript"
    },
    {
     "part": "deep",
     "h": "Deep dive: common mistakes",
     "tier": "more",
     "ul": [
      "Wrapping a cmdlet in `try` without `-ErrorAction Stop`, so a failure prints in red and the result file still says OK.",
      "Calling `ShouldProcess` once before the loop instead of once per item, so `-WhatIf` shows one line and nobody sees which objects would change.",
      "Trusting `-WhatIf` to reach functions from another script module; Microsoft says not to rely on it and to pass `-WhatIf:$WhatIfPreference` yourself.",
      "Keeping a password or token in the script, or in a text file next to it.",
      "Turning on CredSSP everywhere to fix the second hop, which leaves admin credentials on every middle server.",
      "Adding a local allow rule on a server whose firewall comes from Group Policy, then wondering why nothing changed."
     ]
    },
    {
     "part": "deep",
     "h": "PowerShell remoting and the second hop",
     "tier": "more",
     "ul": [
      "**What it is.** Remoting runs commands on other computers over WinRM (Windows Remote Management, Microsoft's version of the WS-Management standard). Windows Server 2012 and later have it on by default; `Enable-PSRemoting`, run as administrator, turns it on elsewhere.",
      "**Who may connect.** Your account must be in the Administrators or Remote Management Users group on the remote computer, or you give the credentials of one that is. Microsoft's pages differ on whether the second group works by default.",
      "**One or many.** `Enter-PSSession` opens a prompt on one server. `Invoke-Command` runs a script block on many and returns objects, not text.",
      "**Public networks.** On servers, the WinRM firewall rule for the public profile allows only the local subnet. Microsoft shows `Set-NetFirewallRule -Name \"WINRM-HTTP-In-TCP-PUBLIC\" -RemoteAddress Any` to widen it and notes that the rule name can differ.",
      "**IP addresses.** Kerberos cannot be used with an IP address, so connecting by address needs HTTPS or a TrustedHosts entry plus `-Credential`. Use the DNS name instead.",
      "**The second hop.** From a session on server B, reaching server C fails with access denied, because B cannot pass your credentials on. Resource-based Kerberos constrained delegation is set on C, needs no Domain Admin and works across domains, but does not cover a second hop over WinRM itself. Passing a credential with `$Using:cred` also works. A new delegation can be blocked for 15 minutes by a negative cache, which `klist purge -li 0x3e7` on B clears.",
      "**PowerShell 7 over SSH.** PowerShell 7 can also remote over SSH, which reaches Linux servers too."
     ]
    },
    {
     "part": "deep",
     "h": "Commands: many servers, the second hop and a REST call",
     "tier": "more",
     "code": "# One script block on many servers; each result is tagged with PSComputerName\n$servers = Get-Content -Path C:\\Lists\\web-servers.txt\nInvoke-Command -ComputerName $servers -ScriptBlock {\n    Get-Service -Name W3SVC | Select-Object Name, Status\n} | Select-Object PSComputerName, Name, Status\n\n# Second hop: let APP01 pass users on to FILES01 (set on FILES01's computer object)\n$ServerB = Get-ADComputer -Identity APP01\n$ServerC = Get-ADComputer -Identity FILES01\nSet-ADComputer -Identity $ServerC -PrincipalsAllowedToDelegateToAccount $ServerB\n# then on APP01, clear the 15-minute negative cache (or wait 15 minutes)\nklist purge -li 0x3e7\n\n# REST call with a bearer token that never sits in the script (PowerShell 6.0 and later)\n$token = Read-Host -Prompt 'API token' -AsSecureString\nInvoke-RestMethod -Uri 'https://inventory.example.com/api/v1/servers' -Authentication Bearer -Token $token -MaximumRetryCount 3 -RetryIntervalSec 5"
    },
    {
     "part": "deep",
     "h": "Service accounts: gMSA first, dMSA on Windows Server 2025",
     "tier": "more",
     "ul": [
      "**Why not a user account.** A computer account, a standalone managed service account or a virtual account cannot be shared across servers. A user account can, but nothing manages its password, so someone must change it and copy it to every server by hand. A gMSA solves both. Owners and records for service accounts are in Access lifecycle: joiners, movers and leavers.",
      "**gMSA.** A domain account that runs services on several servers without anyone managing its password: the domain controller manages it and the allowed hosts retrieve it. Services, IIS application pools and scheduled tasks can use it; failover clusters themselves cannot.",
      "**Setting one up.** A KDS root key (the domain's key for gMSA passwords) must exist first; event 4004 in the KdsSvc Operational log confirms it. Then `New-ADServiceAccount` with `-PrincipalsAllowedToRetrieveManagedPassword` set to a group of hosts, `Install-ADServiceAccount` on each host, and `Test-ADServiceAccount` to check. The password interval defaults to 30 days and can be set only at creation.",
      "**dMSA, as of December 2026.** Windows Server 2025 adds the delegated managed service account. It can be new or replace an existing service account, ties sign-in to the machines mapped to it, and on migration disables the old password, which Microsoft says helps prevent kerberoasting (an attacker asking for a service's Kerberos ticket and cracking its password offline).",
      "**dMSA limits.** You cannot migrate a gMSA or a standalone managed service account to a dMSA, every machine that uses the account must support dMSA, and Microsoft says to wait at least two ticket lifetimes (14 days) before completing a migration."
     ]
    },
    {
     "part": "deep",
     "h": "Windows Firewall: profiles, precedence and logs",
     "tier": "more",
     "ul": [
      "**Defaults.** On in every edition. Inbound traffic is blocked unless it answers a request the machine made or matches an allow rule; outbound is allowed unless a rule blocks it.",
      "**Profiles.** Domain applies by itself when a domain-joined machine finds a domain controller and cannot be chosen by hand; private is for networks like a home network; public is the default for unknown networks. `Get-NetConnectionProfile` shows which one applies. Microsoft advises creating a rule in all three profiles and enabling it only where it fits.",
      "**Precedence, not order.** An explicit allow beats the default block, an explicit block beats any conflicting allow, and a more specific rule beats a less specific one, except against an explicit block. You cannot reorder rules.",
      "**Group Policy.** A GPO (Group Policy object) can turn off local rule merging, and then rules a local admin adds are ignored. `Get-NetFirewallRule -PolicyStore ActiveStore -TracePolicyStore` lists the rules in force, and `PolicyStoreSourceType` shows whether each came from Local or GroupPolicy (`PolicyStoreSource` names the GPO).",
      "**Logs.** Dropped packets are not logged until you turn it on: `Set-NetFirewallProfile -LogBlocked True` writes them to `%windir%\\system32\\logfiles\\firewall\\pfirewall.log`, 4,096 KB by default.",
      "**Do not stop the service.** Stopping the firewall service is not supported and can break parts of Windows; turn off a profile for a short test instead."
     ]
    },
    {
     "part": "deep",
     "h": "Commands: read, add and log firewall rules",
     "tier": "more",
     "code": "# Inbound rules in force, and where each came from\nGet-NetFirewallRule -PolicyStore ActiveStore -TracePolicyStore -Direction Inbound -Enabled True |\n    Select-Object DisplayName, Action, Profile, PolicyStoreSourceType\n\n# Allow the backup agent's port from one subnet, domain profile only\nNew-NetFirewallRule -DisplayName \"Backup agent TCP 5000\" -Direction Inbound -Protocol TCP -LocalPort 5000 -RemoteAddress 10.20.0.0/16 -Profile Domain -Action Allow\n\n# Which profile is active, then log drops on it\nGet-NetConnectionProfile\nSet-NetFirewallProfile -Profile Domain -LogBlocked True -LogMaxSizeKilobytes 20480"
    },
    {
     "part": "deep",
     "h": "Why Zero Networks customers care",
     "tier": "more",
     "p": "Zero Networks segments networks with each host's own firewall (on Windows, Windows Firewall) and the existing network, learns the traffic before it enforces rules, and puts admin access behind just-in-time MFA (multi-factor authentication) without jump servers (the company's blog, February 25, 2025). So a customer success engineer there reads Windows Firewall rules, profiles and logs, knows which admin protocols a server needs (RDP, SMB, WinRM, WMI and RPC) and which service accounts and domain controllers a job talks to, and checks servers with PowerShell remoting. The card's practice case, a nightly backup job that fails after enforcement, needs exactly that: the job's service account, its protocol and port, and the drop in the firewall log."
    },
    {
     "part": "deep",
     "h": "Windows Server work by name",
     "tier": "less",
     "table": {
      "head": [
       "Task",
       "How",
       "Note"
      ],
      "rows": [
       [
        "Add a role or feature",
        "`Install-WindowsFeature -Name DNS -IncludeManagementTools`",
        "PowerShell leaves management tools out unless asked; `-Restart` restarts if needed"
       ],
       [
        "See what is installed",
        "`Get-WindowsFeature | Where-Object Installed -eq $true`",
        "Add `-ComputerName` for another server"
       ],
       [
        "Server Core",
        "No desktop; manage with PowerShell, RSAT or Windows Admin Center",
        "Locally there is PowerShell, regedit, Task Manager and `wevtutil`, but no Server Manager, Event Viewer or services.msc"
       ],
       [
        "Services and event logs",
        "`Get-Service`, `Get-WinEvent -FilterHashtable`",
        "Explained in Operating system basics"
       ],
       [
        "Updates",
        "Not covered here",
        "In Patch management: rings, pilots and compliance"
       ]
      ]
     }
    }
   ],
   "check": [
    {
     "q": "What makes a bulk Active Directory script safe to run twice?",
     "a": "It finds each user by a unique key, skips rows that are already right, writes one result per row, and shows the plan first with `-WhatIf`."
    },
    {
     "q": "A script reports success, but some calls inside `try` failed. Why?",
     "a": "Most cmdlet errors are non-terminating, so `catch` never ran. Add `-ErrorAction Stop` to the calls that matter."
    },
    {
     "q": "In Windows Firewall, an allow rule and a block rule match the same traffic. What happens?",
     "a": "The explicit block applies. There is no rule order, so moving the allow rule does nothing. Narrow the block or change it where it is set."
    }
   ],
   "sources": [
    {
     "title": "PowerShell Support Lifecycle",
     "url": "https://learn.microsoft.com/en-us/powershell/scripting/install/powershell-support-lifecycle",
     "why": "PowerShell 7.6 is the long-term release (end of support November 14, 2028); 7.4 and 7.5 ended November 10, 2026; Windows PowerShell 5.1 and the ActiveDirectory module follow the Windows lifecycle. Page updated 2026-09-09. Read 2026-12-23."
    },
    {
     "title": "about_Remote_Requirements",
     "url": "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_remote_requirements?view=powershell-7.6",
     "why": "WinRM and WS-Management, remoting on by default on Windows Server 2012 and later, administrator rights, the public profile rule limited to the local subnet, SSH remoting. Page updated 2025-11-07. Read 2026-12-23."
    },
    {
     "title": "Making the second hop in PowerShell Remoting",
     "url": "https://learn.microsoft.com/en-us/powershell/scripting/security/remoting/ps-remoting-second-hop",
     "why": "Why the second hop fails; CredSSP; resource-based Kerberos constrained delegation and its limits; the 15-minute negative cache; passing credentials with $Using. Page updated 2025-12-09. Read 2026-12-23."
    },
    {
     "title": "about_Error_Handling",
     "url": "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_error_handling?view=powershell-7.6",
     "why": "Non-terminating and terminating errors, catch not triggered by non-terminating errors, -ErrorAction Stop, native programs. Page updated 2026-07-02. Read 2026-12-23."
    },
    {
     "title": "Everything you wanted to know about ShouldProcess",
     "url": "https://learn.microsoft.com/en-us/powershell/scripting/learn/deep-dives/everything-about-shouldprocess",
     "why": "SupportsShouldProcess, where to call ShouldProcess, the What if output, ConfirmImpact, and passing -WhatIf into other script modules. Page updated 2026-05-27. Read 2026-12-23."
    },
    {
     "title": "Invoke-RestMethod (Microsoft.PowerShell.Utility)",
     "url": "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.utility/invoke-restmethod?view=powershell-7.6",
     "why": "-Authentication Bearer with a SecureString -Token (PowerShell 6.0 and later), no credentials over http unless forced, retries. Page updated 2026-06-16. Read 2026-12-23."
    },
    {
     "title": "Manage Group Managed Service Accounts",
     "url": "https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/group-managed-service-accounts/group-managed-service-accounts/manage-group-managed-service-accounts",
     "why": "What a gMSA is, the KDS root key and event 4004, New-ADServiceAccount, Install-ADServiceAccount and Test-ADServiceAccount, the 30-day default interval, failover clusters. Page updated 2026-04-21. Read 2026-12-23."
    },
    {
     "title": "Delegated Managed Service Accounts overview in Windows Server 2025",
     "url": "https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/delegated-managed-service-accounts/delegated-managed-service-accounts-overview",
     "why": "dMSA: new in Windows Server 2025, machine-bound, kerberoasting, no migration from gMSA or MSA, every machine must support it, the 14-day wait. Page updated 2026-02-16. Read 2026-12-23."
    },
    {
     "title": "Windows Firewall Rules",
     "url": "https://learn.microsoft.com/en-us/windows/security/operating-system-security/network-security/windows-firewall/rules",
     "why": "Rule precedence, no administrator-assigned order, local policy merge, rules in all three profiles. Page updated 2026-10-08. Read 2026-12-23."
    },
    {
     "title": "Windows Firewall",
     "url": "https://learn.microsoft.com/en-us/windows/security/operating-system-security/network-security/windows-firewall/",
     "why": "Default inbound and outbound behavior, what rules match on, the three profiles and how each is chosen, not stopping the service. Page updated 2026-11-17. Read 2026-12-23."
    },
    {
     "title": "What is Server Core?",
     "url": "https://learn.microsoft.com/en-us/windows-server/administration/server-core/what-is-server-core",
     "why": "The minimal install option, remote management, and which tools are available locally. Page updated 2025-10-31. Read 2026-12-23."
    },
    {
     "title": "How Microsegmentation Works: Benefits, Challenges, and Built-in Zero Trust",
     "url": "https://zeronetworks.com/blog/how-microsegmentation-works-benefits-challenges-zero-trust",
     "why": "Zero Networks' own account of segmenting with each host's firewall, learning before enforcing, and just-in-time MFA. Published February 25, 2025. Read 2026-12-23."
    }
   ]
  },
  {
   "id": "ginf-proxy",
   "title": "Proxy and SDK debugging on web and mobile",
   "roles": [
    "support",
    "analyst",
    "solutions"
   ],
   "topics": [
    "web",
    "webbase",
    "websec"
   ],
   "imp": {
    "support": "more",
    "analyst": "more",
    "solutions": "less"
   },
   "order": 75,
   "from": "research/49-gaps-infra-2026-12-23.md#proxy",
   "sub": "Seeing and changing what a browser, a phone app or a payment form really sends: Charles with SSL proxying, Chrome DevTools beyond the Network panel, payment iframes and hosted fields, and gateway transcripts, for support and QA analyst rounds.",
   "when": "About 15 minutes",
   "blocks": [
    {
     "part": "short",
     "h": "Short answer",
     "tier": "more",
     "ask": "An app or a page behaves differently on a customer's phone than on your laptop. How do you see what it really sends, and how do you test a fix without a new build?",
     "p": "I put a debugging proxy such as Charles between the device and the internet. The phone's Wi-Fi points at the proxy, I install and fully trust the proxy's root certificate, and I turn on SSL proxying only for the hosts I need. Then I compare the failing request with a working one and test my idea with a breakpoint, Rewrite or Map Local. In a browser, DevTools does the same with overrides and breakpoints."
    },
    {
     "part": "points",
     "h": "Key points",
     "tier": "more",
     "ul": [
      "An HTTPS debugging proxy is a man in the middle: it makes a certificate for each site on the fly and signs it with its own root. The device must trust that root, or it warns and refuses.",
      "On an iPhone, installing the certificate is not enough: turn on full trust in Settings, General, About, Certificate Trust Settings. Android apps that target 7.0 or later trust only system certificates, so you need a build, usually a debug build, that trusts user ones.",
      "Certificate pinning makes an app accept only its own server's keys, so it refuses the proxy even on a device that trusts it. Ask for a test build without pinning, or leave that host out of SSL proxying.",
      "A hosted card field is an iframe from the payment provider's origin. The merchant's page and logs never see the card number; you debug it through the provider's events, the iframe's console and its network calls.",
      "A gateway transcript is the exchange between the payment platform and the gateway, scrubbed of card data. It tells a decline by the card's bank apart from a setup problem such as wrong credentials or a missing field."
     ]
    },
    {
     "part": "who",
     "p": "Who needs this. Cloud support: More important, OpenX asks you to reproduce issues with browser tools and proxy tools such as Charles and to edit JavaScript and the DOM; Confiant and Spreedly name DevTools, SDK and API debugging. Analyst: More important, Testlio asks you to inspect traffic and API calls with Charles Proxy, Postman and browser dev tools; the card infers its hiring manager interview tests it. Solutions engineer: Less important, No open solutions posting names proxies or hosted fields; they come up when a customer's checkout or SDK call fails."
    },
    {
     "part": "followups",
     "h": "Follow-up questions",
     "tier": "more",
     "ul": [
      "**Charles shows the phone talking to the ad host, but you can't read the bodies. What's missing?** The host isn't on the SSL Proxying list, so Charles just forwards its encrypted traffic. Add it, or a wildcard, and reload.",
      "**The iPhone trusts Charles, but one app still fails through it while Safari works. Why?** Probably certificate pinning in that app. Ask for a test build without pinning, or take that host off SSL proxying so the app works while you watch the rest.",
      "**How do you test what the app does when the network is slow or the server answers badly?** Throttle bandwidth and latency in Charles, serve a saved response with Map Local, or hold the real response at a breakpoint and edit it.",
      "**In Chrome, how do you run code inside an ad's iframe?** Pick that frame in the Console's JavaScript context drop-down, which starts at `top`, the main page. Then `document` means the frame's own page.",
      "**How do you find the script that hides an ad slot?** In Elements, right-click the node, choose Break on, then node removal or attribute modifications. DevTools pauses on the line that makes the change.",
      "**A card form works in test but shows no fields in production. Where do you look first?** The Console. A Content Security Policy whose `frame-src` doesn't allow the provider blocks its iframes; Spreedly asks you to allow `https://*.spreedly.com/`."
     ]
    },
    {
     "part": "trap",
     "h": "Trap",
     "tier": "more",
     "trap": "**I'll turn on SSL proxying for every host with a wildcard and leave it on.** It works, but then you decrypt unrelated sign-ins and banking, and pinned apps fail. List only the hosts you need."
    },
    {
     "part": "trap",
     "h": "Trap",
     "tier": "more",
     "trap": "**The certificate is installed on the iPhone, so it's trusted.** Apple says a certificate installed with a profile isn't trusted for SSL until you turn on full trust in Certificate Trust Settings."
    },
    {
     "part": "trap",
     "h": "Trap",
     "tier": "more",
     "trap": "**To see the card number, I'll check the merchant's server logs.** With hosted fields the number goes from the provider's iframe straight to the provider, and the merchant gets a token. That is the whole point."
    },
    {
     "part": "trap",
     "h": "Trap",
     "tier": "more",
     "trap": "**The app ignores my proxy, so I'll reinstall the certificate.** If the device trusts the root and only one app fails, suspect pinning or, on Android, a release build that trusts only system certificates. A new certificate changes neither."
    },
    {
     "part": "trap",
     "h": "Trap",
     "tier": "more",
     "trap": "**A declined charge means our integration is broken.** Declines are normal answers from the card's bank and differ by card. A setup fault fails every card the same way on that gateway; read the transcript before you escalate."
    },
    {
     "part": "deep",
     "h": "Deep dive: what it is",
     "tier": "more",
     "p": "A debugging proxy sits between a device and the internet and shows every request and response that pass through it. Charles is the one OpenX and Testlio name; Proxyman, Fiddler and mitmproxy do the same job. For HTTPS it acts as a man in the middle: it makes a certificate for each site and signs it with its own root certificate, which you install and trust on the device. Then you can read traffic, pause it and change it. In a browser, Chrome DevTools covers much of the same ground without a proxy. Payment pages add one layer: the card fields live in an iframe from the payment provider, so you debug through the provider's events, and on the server side through the gateway transcript."
    },
    {
     "part": "deep",
     "h": "Deep dive: why the job needs it",
     "tier": "more",
     "p": "OpenX Support Engineer II asks you to reproduce issues with browser developer tools, proxy tools such as Charles and log analysis, and to read, debug and edit JavaScript, including DOM manipulation, across web, mobile, video and CTV. Testlio (Data Quality Analyst) asks you to inspect network traffic and API calls with Charles Proxy, Postman and browser dev tools, to confirm that events, parameters and payloads fire as specified; the card infers that its hiring manager interview tests it. Confiant names DevTools and HAR analysis and, as a nice to have, in-app SDK ad debugging. Spreedly wants SDK and API troubleshooting in web environments, and a troubleshooting expert for its Checkout SDK."
    },
    {
     "part": "deep",
     "h": "Deep dive: how it works, step by step",
     "tier": "more",
     "ol": [
      "Start Charles on the computer and note the computer's IP address and the Charles port, usually 8888. Put the phone on the same Wi-Fi network.",
      "On the iPhone, open Settings, Wi-Fi, tap the network, set HTTP Proxy to Manual, and enter the computer's IP as Server and the Charles port as Port, with Authentication off. Charles asks whether to allow the new device; allow it.",
      "In Safari on the phone, open `chls.pro/ssl` and install the certificate, then turn on full trust in Settings, General, About, Certificate Trust Settings. Each Charles installation makes its own root, so a certificate from another computer won't work.",
      "On Android, a user certificate helps only apps that trust user certificates. Apps that target Android 7.0 or later trust only system certificates unless their network security config adds `user` ones; the usual way is a debug build with `debug-overrides`.",
      "In Charles, add only the hosts you need, such as the ad or analytics host, to the SSL Proxying list. Other HTTPS traffic passes through unread.",
      "Reproduce the problem, filter the session to that host, and read the request: URL, query string, headers and body. Save the session, so you can compare it with a working run.",
      "Test your idea without a new build. A breakpoint holds a request or response so you can edit it, then Execute, Abort or Cancel. Rewrite changes headers, query parameters, URLs and bodies by rule; Map Local answers with a local file; throttling sets bandwidth and latency.",
      "When you finish, set the phone's proxy back to Off and turn off trust for the Charles root, so the phone stops accepting certificates that Charles signs."
     ]
    },
    {
     "part": "deep",
     "h": "Deep dive: a worked example, an ad that fills on the website but never in the QA app",
     "tier": "more",
     "p": "A publisher reports that a banner never shows in the QA build of its iPhone app, while the same ad unit fills on its website. You point the QA iPhone at Charles, trust the Charles root, and add the ad server's host to SSL Proxying. In the session, the SDK's ad request goes out and the server answers `204 No Content` every time. You capture the same request from the App Store build on a second iPhone: it gets `200` and an ad. The bodies differ in one field: the QA build sends the app ID `com.example.news.debug`, which the ad server has no setup for. To prove it, you set a breakpoint on the QA request, change the ID to `com.example.news`, and press Execute: the answer is `200` with an ad. Your write-up names the cause and the two ways out: set the QA app ID up as a test app, or test with the release ID. No SDK bug, and no code change on your side."
    },
    {
     "part": "deep",
     "code": "Charles session, host ads.example.com (SSL Proxying on)\n\nQA build, iPhone, app 5.2.0-qa\nPOST /v1/ad   204 No Content   0 B\n  {\"app\":{\"bundle\":\"com.example.news.debug\"},\"imp\":[{\"id\":\"1\",\"banner\":{\"w\":320,\"h\":50}}]}\n\nApp Store build, iPhone, app 5.2.0\nPOST /v1/ad   200 OK           2.1 KB\n  {\"app\":{\"bundle\":\"com.example.news\"},\"imp\":[{\"id\":\"1\",\"banner\":{\"w\":320,\"h\":50}}]}\n\nBreakpoint on the QA request: bundle changed to com.example.news, then Execute\nPOST /v1/ad   200 OK           2.1 KB"
    },
    {
     "part": "deep",
     "h": "Deep dive: common mistakes",
     "tier": "more",
     "ul": [
      "Turning on SSL proxying for every host and leaving it on, then wondering why sign-ins and pinned apps break.",
      "Installing the certificate on the iPhone without turning on full trust, so every HTTPS request that Charles decrypts fails.",
      "Testing an Android release build through Charles and concluding the app sends nothing, when it simply refuses user certificates.",
      "Leaving the phone's proxy pointed at the laptop after the session: once Charles closes, the phone's web traffic on that Wi-Fi has nowhere to go.",
      "Calling a DevTools edit a fix. Changes in Elements live in your open page, and overrides only in your browser; the site is unchanged for everyone else.",
      "Asking a customer for a card number to debug a hosted field. It is never needed, and it puts card data in your tickets."
     ]
    },
    {
     "part": "deep",
     "h": "Android: the debug build's network security config",
     "tier": "more",
     "code": "<!-- res/xml/network_security_config.xml, from Charles's SSL certificates page -->\n<network-security-config>\n  <debug-overrides>\n    <trust-anchors>\n      <!-- Trust user added CAs while debuggable only -->\n      <certificates src=\"user\" />\n    </trust-anchors>\n  </debug-overrides>\n</network-security-config>\n\n<!-- AndroidManifest.xml -->\n<application android:networkSecurityConfig=\"@xml/network_security_config\" ... >"
    },
    {
     "part": "deep",
     "h": "Why Android needs a debug build, and what pinning does",
     "tier": "more",
     "p": "Android's documentation says apps that target Android 7.0 (API level 24) or higher trust only the system's certificates by default; only apps that target 6.0 or lower also trust certificates the user added. `debug-overrides` applies only when the app is debuggable, and app stores don't accept debuggable apps, so the extra trust stays out of store builds. Certificate pinning lists the public keys a host may use, and a chain without one of them is refused, so a pinned app rejects Charles. Pins in the network security config are skipped for chains that use a `debug-overrides` trust anchor. Pinning built into the app's own code is another matter: mitmproxy's docs say such apps won't accept its certificates unless they are modified. Ask the developers for a build without it, or leave that host out of SSL proxying."
    },
    {
     "part": "deep",
     "h": "Chrome DevTools beyond the Network panel",
     "tier": "more",
     "table": {
      "head": [
       "Tool",
       "What it does",
       "Use it when"
      ],
      "rows": [
       [
        "Console, JavaScript context drop-down",
        "Runs your code in the frame you pick; the default, `top`, is the main page",
        "Reading or changing an ad's or a payment iframe's page"
       ],
       [
        "Elements: edit text and attributes, Edit as HTML, `$0`",
        "Changes the page you have open; `$0` in the Console is the node you selected",
        "Trying a markup fix, reading an ad tag"
       ],
       [
        "DOM change breakpoints (Break on)",
        "Pause on the code that changes a node's children or attributes, or removes it",
        "Finding the script that hides a slot or rewrites a link"
       ],
       [
        "XHR/fetch and event listener breakpoints",
        "Pause when a request URL contains a string, or on code that runs after an event such as `click`",
        "Finding which code sends a tracking call, or what a button really does"
       ],
       [
        "Local overrides",
        "Serve your saved copy of a file or its headers, kept across reloads; a purple dot next to the Response tab in Network marks it",
        "Testing a fixed script or a new header without a deploy"
       ],
       [
        "Network: Group by frame, Initiator, Request conditions",
        "Group each iframe's requests, show the call stack behind a request, block requests",
        "Finding which frame or script made a call, or what breaks without it"
       ]
      ]
     }
    },
    {
     "part": "deep",
     "h": "Payment iframes and hosted fields",
     "tier": "more",
     "p": "A hosted field is an input inside an iframe that the payment provider serves from its own origin (scheme, host and port). The same-origin policy gives the merchant's page only very limited access to a cross-origin frame, so its scripts can't read the card number and its logs never hold it. Windows on different origins talk with `postMessage`: MDN says a sender should name the exact target origin, not `*`, and a receiver should check `event.origin`. PCI SSC's FAQ 1438 says that for SAQ A, all elements of the payment page must come only and directly from a PCI DSS validated provider, and every field that captures card data must sit inside the iframe. The provider returns a token, and the merchant's server charges with the token. The keys involved are in the topic \"API key, HMAC key and client key\"."
    },
    {
     "part": "deep",
     "h": "Debugging a Spreedly card form",
     "tier": "more",
     "ul": [
      "Spreedly's iFrame puts only the card number and CVV in its own iframes; your page supplies the labels and other fields, and passes the environment key and the two element IDs to `Spreedly.init`.",
      "Keep the Pay button off until the `ready` event, which fires when the iframes are set up.",
      "Listen for `errors`: each error has an attribute, a key and a message. Examples: `errors.invalid_referrer` (the submission did not come from the Spreedly frame), `errors.environment_key_parameter_required` (no environment key passed to `init`), `errors.account_inactive` (a real card sent to a test account).",
      "`paymentMethod` hands you the token and the payment method's details; `validation` reports the state of the fields; `consoleError` reports a console error with its message, URL, line and column.",
      "If the fields never appear, check the Console for a blocked frame: Spreedly asks you to allow `https://*.spreedly.com/` in your Content Security Policy.",
      "With Enhanced Security on, every client-side tokenization needs a valid nonce, timestamp, certificate token and signature; your server generates the signature.",
      "As of December 2026, the legacy iFrame (version 1.140 and older) and non-secure tokenization have been deprecated since October 31, 2026, with end of life on December 31, 2028; the Secure iFrame remains supported. Spreedly recommends its Checkout SDK, with Hosted Fields or Express, on web, iOS, Android and React Native; on the web you listen for the `tokenGenerated` event."
     ]
    },
    {
     "part": "deep",
     "h": "Content Security Policy and frames",
     "tier": "more",
     "p": "A Content Security Policy (CSP) is a set of rules, usually sent as a response header, that tells the browser what the page may load; anything else is blocked and reported in the Console. `frame-src` lists where the page may load iframes from. If it is missing, the browser uses `child-src`, then `default-src`. `frame-ancestors` is the reverse: it lists which pages may embed this one. It works only as a header, not in a `meta` tag, and `frame-ancestors 'none'` acts like `X-Frame-Options: deny`. So when a payment or ad iframe stays blank on one site only, read that site's CSP header first."
    },
    {
     "part": "deep",
     "h": "Reading a gateway transcript (Spreedly)",
     "tier": "more",
     "ul": [
      "What it is: the exchange between Spreedly and the gateway or other receiver, scrubbed of sensitive information so you can send it to the gateway's support. Get it with `GET /v1/transactions/{transaction_token}/transcript`. Spreedly keeps it 90 days, and its format isn't meant for machines, so read it rather than parse it.",
      "Start with the transaction: `succeeded`, `state`, `message`, and the gateway's `response` with its own `success`, `message` and `error_code`.",
      "A decline: the gateway answered and said no. For some gateways Spreedly normalizes the reason in `failure_reason`, such as `do_not_honor` or `incorrect_cvv`, with the raw values beside it. Other cards on the same setup still go through.",
      "A setup or integration error: every card fails the same way on that gateway, often right after a change. The transcript shows the gateway rejecting the merchant or the request, not the card: credentials, the merchant account, or a field the gateway needs. Spreedly says problems with a new production gateway are almost always about required credentials.",
      "A timeout: a `408` sets the state to `gateway_processing_result_unknown`. Money may have moved, so check with the gateway before any retry."
     ]
    },
    {
     "part": "deep",
     "h": "Other debugging proxies, one line each",
     "tier": "less",
     "table": {
      "head": [
       "Tool",
       "What it is",
       "Note"
      ],
      "rows": [
       [
        "Proxyman",
        "A debugging proxy for desktop and mobile",
        "Supports macOS, iOS, Android, Windows and Linux"
       ],
       [
        "Fiddler Everywhere",
        "Captures, inspects and changes HTTP and HTTPS traffic",
        "Windows, macOS and Linux; Fiddler Classic remains for eligible non-commercial use"
       ],
       [
        "mitmproxy",
        "A free, open source interactive HTTPS proxy, with mitmweb as its browser interface and mitmdump for scripts",
        "Install its certificate from `mitm.it`; put pinned hosts in `ignore_hosts`"
       ]
      ]
     }
    }
   ],
   "check": [
    {
     "q": "What must be set before you can read an iPhone app's HTTPS calls in Charles?",
     "a": "The phone's Wi-Fi proxy points at Charles, the root certificate is installed and fully trusted, and the host is on the SSL Proxying list."
    },
    {
     "q": "The browser works through the proxy, but one app fails. What are the two likely causes?",
     "a": "Certificate pinning or, on Android, a release build that trusts only system certificates. Either way, ask for a test build."
    },
    {
     "q": "Every card fails the same way on a new production gateway. Decline or setup fault?",
     "a": "A setup fault, most likely the credentials. Declines come from the card's bank and differ by card. Read the gateway transcript before you escalate."
    }
   ],
   "sources": [
    {
     "title": "Charles: SSL Proxying",
     "url": "https://www.charlesproxy.com/documentation/proxying/ssl-proxying/",
     "why": "How Charles signs certificates with its own root, and that you list the hosts to decrypt. Read 2026-12-23."
    },
    {
     "title": "Charles: SSL Certificates",
     "url": "https://www.charlesproxy.com/documentation/using-charles/ssl-certificates/",
     "why": "chls.pro/ssl, iOS full trust, the per-installation root, and the Android network security config. Read 2026-12-23."
    },
    {
     "title": "Charles: using Charles from an iPhone",
     "url": "https://www.charlesproxy.com/documentation/faqs/using-charles-from-an-iphone/",
     "why": "Wi-Fi proxy settings, port usually 8888, the allow prompt. Read 2026-12-23."
    },
    {
     "title": "Charles: Breakpoints",
     "url": "https://www.charlesproxy.com/documentation/proxying/breakpoints/",
     "why": "Editing a request or response, and Execute, Abort and Cancel. Map Local, Rewrite and Throttling pages read the same day. Read 2026-12-23."
    },
    {
     "title": "Apple: trust manually installed certificate profiles in iOS, iPadOS and visionOS",
     "url": "https://support.apple.com/en-us/102390",
     "why": "Full trust under Certificate Trust Settings. Read 2026-12-23."
    },
    {
     "title": "Android: network security configuration",
     "url": "https://developer.android.com/privacy-and-security/security-config",
     "why": "Default trust by API level, debug-overrides, pinning and pin skipping for debug anchors. Read 2026-12-23."
    },
    {
     "title": "Chrome DevTools: pause your code with breakpoints",
     "url": "https://developer.chrome.com/docs/devtools/javascript/breakpoints",
     "why": "DOM change, XHR/fetch and event listener breakpoints. Console context, DOM editing, overrides and Network reference pages read the same day. Read 2026-12-23."
    },
    {
     "title": "MDN: Window.postMessage()",
     "url": "https://developer.mozilla.org/en-US/docs/Web/API/Window/postMessage",
     "why": "Target origin and checking event.origin. Read 2026-12-23."
    },
    {
     "title": "MDN: CSP frame-src",
     "url": "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/frame-src",
     "why": "Where a page may load iframes from, and the fallback order. Read 2026-12-23."
    },
    {
     "title": "PCI SSC FAQ 1438: payment page for SAQ A merchants using iframe",
     "url": "https://www.pcisecuritystandards.org/faqs/1438/",
     "why": "All payment page elements from a validated provider; card fields inside the iframe (September 2016). Read 2026-12-23."
    },
    {
     "title": "Spreedly: iFrame events",
     "url": "https://developer.spreedly.com/docs/iframe-events",
     "why": "Events, error keys, and the legacy iFrame deprecation dates. Read 2026-12-23."
    },
    {
     "title": "Spreedly: transaction transcript",
     "url": "https://developer.spreedly.com/reference/transcript-transactions",
     "why": "What a transcript is, scrubbing, 90-day retention, not machine parseable (page updated 2026-06-12). Read 2026-12-23."
    }
   ]
  },
  {
   "id": "ginf-vuln",
   "title": "Vulnerability management beyond ranking: EPSS, VEX, scanner counts and ASPM",
   "roles": [
    "support",
    "solutions",
    "devops",
    "data-ai"
   ],
   "topics": [
    "websec",
    "docker",
    "devsecops"
   ],
   "imp": {
    "support": "more",
    "solutions": "more",
    "devops": "more",
    "data-ai": "more"
   },
   "order": 75,
   "from": "research/49-gaps-infra-2026-12-23.md#vuln",
   "sub": "How to rank findings with KEV, EPSS and CVSS together, why two scanners count one image differently, how to answer \"is my image affected by this CVE\", and what ASPM and CSPM platforms do; for Chainguard and CircleCI support, ArmorCode FDE, TherapyNotes and RFA interviews.",
   "when": "About 15 minutes",
   "blocks": [
    {
     "part": "short",
     "h": "Short answer",
     "tier": "more",
     "ask": "Your scanner reports 300 findings on one service. How do you decide what to fix first, and what do you say when a second scanner reports a different number?",
     "p": "I rank in three passes. First, anything in CISA's KEV list of flaws known to be used in attacks. Next, EPSS, a daily probability of exploitation within 30 days, plus our context: is the flaw present and reachable? Then CVSS, the 0 to 10 severity score, breaks ties; I never multiply the two. When a second scanner disagrees, I compare package by package against the supplier's advisory and its VEX statement, a machine-readable verdict."
    },
    {
     "part": "points",
     "h": "Key points",
     "tier": "more",
     "ul": [
      "**EPSS is a probability, not a severity.** FIRST publishes a daily score from 0 to 1 for each published CVE: the chance of exploitation activity in the next 30 days. The percentile only ranks it against the other scores. The current model is EPSS v5, since June 15, 2026 (as of December 2026).",
      "**Never multiply EPSS by CVSS.** FIRST calls that score laundering. Keep the inputs apart: KEV says exploitation was seen, EPSS how likely it is soon, CVSS how bad a successful attack would be, and your own context whether the flaw is present and reachable.",
      "**Two scanners count differently** because they read different advisory data, match packages differently (Grype falls back to name matching against NVD for binaries, which may give false positives), filter unfixed findings differently, and may have scanned different digests.",
      "**\"Is my image affected?\"** Pin the digest and platform, confirm the package and version are in the image, check the supplier's advisory for the fixed version (it may be a backport), and read its VEX statement. Answer with that evidence, not with a scanner total.",
      "**ASPM and CSPM.** An ASPM platform (application security posture management) gathers findings from many scanners, removes duplicates, links each to an asset and an owner, ranks them and opens tickets. A CSPM tool (cloud security posture management) checks cloud settings, such as a public S3 bucket."
     ]
    },
    {
     "part": "who",
     "p": "Who needs this. Cloud support: More important, Chainguard gives bonus points for vulnerability scanning and its card expects a ticket on two scanners' counts; CircleCI names CVE triage. Solutions engineer: More important, ArmorCode FDE names SAST, DAST, SCA, CSPM, ASPM and remediation SLAs; its card expects an integration that merges scanner findings into tickets. DevOps: More important, TherapyNotes asks its cloud systems engineer to apply vulnerability remediation as part of Design Securely by Default. Data and AI: More important, RFA's automation engineer posting asks you to review known vulnerability findings and deploy automated remediations to client systems."
    },
    {
     "part": "followups",
     "h": "Follow-up questions",
     "tier": "more",
     "ul": [
      "**What is the difference between the EPSS score and its percentile?** The score is the probability: 0.10 means about a 1 in 10 chance of exploitation activity in 30 days. The percentile only ranks it against other scores.",
      "**A CVE is in KEV, but its EPSS score is low. Which do you trust?** KEV. It records exploitation that already happened, while EPSS is a forecast; FIRST says to treat a KEV entry as actively exploited whatever its EPSS score.",
      "**Grype flags a CVE that the image vendor says is fixed. What do you check?** In Chainguard's order: the scanned digest is current, the installed version has the fix, the scanner reads the vendor's advisories, and its database is newer than the advisory.",
      "**What must a VEX \"not affected\" statement include?** In OpenVEX, a justification or an impact statement. The five justifications range from the component not being present to the vulnerable code never running.",
      "**What does an ASPM platform add over the scanners themselves?** One list: findings in one model, duplicates merged, each tied to an asset and an owner, ranked with KEV, EPSS, reachability and business criticality, and tracked against an SLA.",
      "**What does a CSPM check look at?** Cloud settings, not code: whether the root user has MFA, whether S3 buckets block public access, and whether a security group opens admin ports to 0.0.0.0/0."
     ]
    },
    {
     "part": "trap",
     "h": "Trap",
     "tier": "more",
     "trap": "**Risk is EPSS times CVSS.** FIRST calls this score laundering: CVSS is an ordinal scale and EPSS a probability, so the product means nothing. Keep them as separate inputs."
    },
    {
     "part": "trap",
     "h": "Trap",
     "tier": "more",
     "trap": "**The scanner with more findings is the more thorough one.** Extra findings are often false matches, such as version-only checks that miss backported fixes. Compare the two lists package by package."
    },
    {
     "part": "trap",
     "h": "Trap",
     "tier": "more",
     "trap": "**An EPSS percentile of 90 means a 90% chance of attack.** The percentile is a rank. On FIRST's guide page the 90th percentile is about 0.04, a 4% chance in 30 days."
    },
    {
     "part": "trap",
     "h": "Trap",
     "tier": "more",
     "trap": "**Not affected in a VEX file means the package is not in the image.** That is one of five justifications. The package can be present while its vulnerable code is missing, never runs, or cannot be controlled by an attacker."
    },
    {
     "part": "deep",
     "h": "Deep dive: what it is",
     "tier": "more",
     "p": "Vulnerability management is the loop that finds known flaws in what you run, decides which matter, fixes them and proves it. Security and identity already explains a CVE (the public ID of one flaw), CISA's KEV catalog and an SBOM (a list of every component in a piece of software). This section adds the layer that interviews push on next: EPSS (the Exploit Prediction Scoring System, a daily forecast of exploitation from FIRST, the global forum of incident response teams), CVSS v4.0 (the Common Vulnerability Scoring System, a 0 to 10 severity score), VEX (Vulnerability Exploitability eXchange, a supplier's machine-readable statement of whether its product is affected), why scanners disagree, and the platforms above the scanners: ASPM for application findings and CSPM for cloud settings."
    },
    {
     "part": "deep",
     "h": "Deep dive: why the job needs it",
     "tier": "more",
     "p": "Chainguard's technical support posting gives bonus points for vulnerability scanning, and its card lists two scanners that report different counts for one image as a likely ticket. CircleCI's support engineer posting names CVE triage, and this section shows how to match a CVE to a customer's image. ArmorCode's forward deployed engineer posting names SAST, DAST, SCA, CSPM, ASPM and remediation SLAs, and its card expects technical rounds on an integration that pulls scanner findings, removes duplicates and opens Jira or ServiceNow tickets. TherapyNotes asks its cloud systems engineer for vulnerability remediation by default, and RFA asks its automation engineer to review known findings and deploy automated fixes. These rounds are inferred from the postings; no candidate report gives the questions."
    },
    {
     "part": "deep",
     "h": "Deep dive: how it works, step by step",
     "tier": "more",
     "ol": [
      "**Put KEV first.** A CVE in CISA's KEV catalog has been exploited, so it goes to the top. FIRST's own guide says to treat a KEV entry as actively exploited whatever its EPSS score.",
      "**Add EPSS and your own context.** Read the probability, not only the percentile. Then add what EPSS cannot know: whether the flaw is really present, whether an attacker can reach it, and whether a control already blocks it. FIRST says the best results come where a high score meets confirmed presence, reachability and high consequence.",
      "**Use CVSS for severity.** CVSS v4.0 names a score by the metric groups used: CVSS-B is the base score alone, and CVSS-BTE adds threat data and your environment. FIRST's user guide says the base score measures severity and should not be used alone to assess risk.",
      "**Prove the package is there.** Pin the image digest and platform, list the packages in an SBOM, and confirm the exact package and version that the finding names.",
      "**Read the supplier's verdict.** Check the distribution's or vendor's advisory for the fixed version, and its VEX statement if there is one. Distributions often backport a fix into an older version number, so a version-only match can be wrong.",
      "**Decide and record.** Fix (rebuild on a patched base image or upgrade the package), mitigate, or accept the risk with an owner and an end date. Record a not-affected decision as VEX with its justification, so the next scan and the next engineer see the reason.",
      "**Track it against the SLA.** Count findings fixed on time and report overdue ones by owner. Rescan after each fix, because EPSS scores change daily, KEV grows, and new CVEs land in old packages."
     ]
    },
    {
     "part": "deep",
     "h": "Deep dive: a worked example, ranking five findings (practice data, made up)",
     "tier": "more",
     "p": "A service image has five open findings, labeled A to E. Every number is made up for practice, and none belongs to a real CVE. The team uses an EPSS of 0.04, about the 90th percentile on FIRST's guide page, as its line for likely soon. Sorted by CVSS alone, A and B tie for first and C comes fourth. Ranked with KEV, EPSS and context, C comes first and B last, as the table under \"Five findings, ranked (practice data)\" shows. Say the reason for each place out loud. The interviewer is checking that you treat KEV as fact, EPSS as a forecast, CVSS as severity, and the supplier's VEX as evidence that can close a finding."
    },
    {
     "part": "deep",
     "h": "Deep dive: common mistakes",
     "tier": "more",
     "ul": [
      "Sorting the whole list by CVSS score. The base score measures severity, not the chance of attack.",
      "Reading the EPSS percentile as a probability, or comparing scores across a model change. Each new EPSS model shifted scores on the day it started publishing, so a jump on June 15, 2026 may be the model, not the flaw.",
      "Comparing two scanners by their totals. Compare package by package, on the same digest and platform, with both databases updated the same day.",
      "Closing a finding because \"we don't use that feature\" without writing it down. Record it as VEX with a justification, or as an accepted risk with an owner and an end date.",
      "Treating a CVE as fixed because a newer image exists. Confirm that the running workload uses the new digest, then rescan it."
     ]
    },
    {
     "part": "deep",
     "h": "Five findings, ranked (practice data)",
     "tier": "more",
     "table": {
      "head": [
       "Rank",
       "Finding and signals",
       "Context",
       "Why this place"
      ],
      "rows": [
       [
        "1",
        "C: in KEV; EPSS 0.02 (82nd); CVSS-B 6.5 Medium",
        "Web framework on the internet-facing service",
        "Exploitation has been seen. KEV comes first, and a low EPSS does not lower it."
       ],
       [
        "2",
        "A: not in KEV; EPSS 0.35 (98th); CVSS-B 9.3 Critical",
        "Library in the request path, internet-facing",
        "Likely soon, severe and reachable. Fix it this sprint."
       ],
       [
        "3",
        "D: not in KEV; EPSS 0.08 (94th); CVSS-B 7.5 High",
        "Internal batch job with no internet path",
        "Above the 0.04 line, but harder to reach. Fix it on the normal schedule."
       ],
       [
        "4",
        "E: not in KEV; EPSS 0.005 (42nd); CVSS-B 5.3 Medium",
        "No fixed version released yet",
        "Nothing to install yet. Mitigate if you can and watch for the fix."
       ],
       [
        "5",
        "B: not in KEV; EPSS 0.003 (25th); CVSS-B 9.3 Critical",
        "Supplier VEX: `not_affected`, `vulnerable_code_not_in_execute_path`",
        "Highest CVSS, but the supplier shows the code never runs here. Record the VEX and revisit it if the statement changes."
       ]
      ]
     }
    },
    {
     "part": "deep",
     "h": "Why two scanners count differently for one image",
     "tier": "more",
     "table": {
      "head": [
       "Cause",
       "What happens",
       "How to check"
      ],
      "rows": [
       [
        "Different advisory data",
        "Grype and Trivy both use the distribution's own feeds for OS packages, but each reads its own list of sources, and a database copy older than an advisory does not know the fix.",
        "Update both databases the same day; `grype db status` shows Grype's."
       ],
       [
        "Name matching against NVD",
        "For binaries and other packages it cannot tie to an ecosystem, Grype matches CPE names (standard product names) against NVD. Its docs say this may produce false positives, such as the Python package `docker` matched to flaws in the Docker runtime.",
        "Look for the match type `cpe-match` and check those rows by hand."
       ],
       [
        "Backported fixes",
        "A distribution can fix a flaw inside an older version number. Red Hat says tools that decide by version number alone give false positives.",
        "Read the distribution's advisory or VEX for that package, not the upstream version."
       ],
       [
        "Unfixed findings filtered or not",
        "Trivy's `--ignore-unfixed` hides findings with status affected, will_not_fix, fix_deferred and end_of_life. Grype's `--only-fixed` shows only findings with a fix. One pipeline filters and the other does not.",
        "Compare the flags in both pipelines."
       ],
       [
        "Not the same image",
        "A tag can move to a newer build, and a multi-platform tag points to a separate image for each platform, so the two scans may have read different digests.",
        "Scan by digest and name the platform, as in `--platform linux/amd64`."
       ],
       [
        "Binaries with no version data",
        "A Go binary built without release-version metadata shows as `(devel)`, and a scanner may then report every CVE known for that module, as Chainguard's docs describe.",
        "Look for `(devel)` in the version column, and build with version data."
       ],
       [
        "Different severity for one CVE",
        "Trivy takes severity from the vendor's data first and falls back to NVD. Red Hat rates flaws for its own builds and can differ from NIST.",
        "Compare where each severity came from, not just the label."
       ]
      ]
     }
    },
    {
     "part": "deep",
     "h": "Is my image affected by CVE-X? Commands",
     "tier": "more",
     "code": "# 1. Pin the exact image: the digest the tag points to now\ncrane digest cgr.dev/ORGANIZATION/IMAGE:TAG\n\n# 2. Scan that digest for the platform you run, and check the database date\ngrype registry:cgr.dev/ORGANIZATION/IMAGE@sha256:DIGEST --platform linux/amd64\ngrype db status\n\n# 3. List the packages (SBOM) and scan the list with a second tool\nsyft cgr.dev/ORGANIZATION/IMAGE@sha256:DIGEST -o spdx-json=./spdx.json\ntrivy sbom ./spdx.json\n\n# 4. Compare the installed version with the fixed one (Wolfi apk)\ndocker run --rm cgr.dev/chainguard/wolfi-base apk version -t INSTALLED_VERSION FIXED_VERSION\n\n# 5. Ask OSV.dev which advisories match one package version\ncurl -d '{\"package\": {\"purl\": \"pkg:pypi/jinja2@3.1.4\"}}' \"https://api.osv.dev/v1/query\"\n\n# 6. Read the EPSS score and percentile for one CVE\ncurl \"https://api.first.org/data/v1/epss?cve=CVE-2021-40438\"\n\n# 7. Rescan with the supplier's VEX file, and list what it hid\ngrype registry:cgr.dev/ORGANIZATION/IMAGE@sha256:DIGEST --vex vex-report.json\ntrivy image --vex supplier.csaf.vex --show-suppressed cgr.dev/ORGANIZATION/IMAGE@sha256:DIGEST"
    },
    {
     "part": "deep",
     "h": "VEX: the supplier's answer, in a file",
     "tier": "more",
     "ul": [
      "**Four statuses** in OpenVEX v0.2.0: `not_affected`, `affected`, `fixed` and `under_investigation`. An `affected` statement must carry an action statement that says how to fix or mitigate.",
      "**A `not_affected` statement** must include a justification or an impact statement, and the spec asks issuers to use the machine-readable justifications: `component_not_present`, `vulnerable_code_not_present`, `vulnerable_code_not_in_execute_path`, `vulnerable_code_cannot_be_controlled_by_adversary` and `inline_mitigations_already_exist`.",
      "**Products are named by purl** (package URL, a standard string for a package's type, name and version), such as `pkg:deb/debian/curl@7.50.3-1?arch=i386&distro=jessie`. The spec recommends purl and also recognizes CPE names.",
      "**CSAF VEX** is the other common format, used by Red Hat for per-CVE files. As of December 2026, since June 12, 2026 Red Hat no longer publishes CVE pages or VEX files generated solely from the CVE program's public data, and no longer generates \"not affected\" files from that data; files based on its own security data continue.",
      "**Scanners read VEX.** Grype takes `--vex` with an OpenVEX or CSAF file and moves `not_affected` and `fixed` findings to its ignored list. Trivy takes `--vex` too, and `--show-suppressed` lists what was hidden."
     ]
    },
    {
     "part": "deep",
     "h": "What an ASPM platform does with findings",
     "tier": "more",
     "ul": [
      "**Collect:** pull findings from each scanner through its API or a file import: SAST (reads source code), DAST (tests the running app), SCA (checks open source packages), container and cloud tools.",
      "**Normalize:** map every tool's fields into one model, such as asset, package, CVE, severity and status. ArmorCode says it normalizes findings into a common model.",
      "**Remove duplicates:** in ArmorCode's words, the same CVE from three scanners appears as a single issue with all three sources attached.",
      "**Link and rank:** tie each finding to an application, an asset and an owner, then rank it. ArmorCode's August 2026 post names KEV, EPSS, reachability (whether the vulnerable code can be reached from an entry point) and business criticality, such as an app that handles payment data.",
      "**Route and track:** open tickets in Jira or ServiceNow by rules you define, track the SLA and escalate when it is breached, and close the finding when a rescan shows the fix.",
      "**In the integration exercise,** say how you page through the scanner's API and handle rate limits and retries, which fields form the duplicate key (for example CVE, package and asset), and how a rerun updates the existing ticket instead of opening a second one."
     ]
    },
    {
     "part": "deep",
     "h": "What CSPM checks look at",
     "tier": "more",
     "table": {
      "head": [
       "Control in AWS Security Hub CSPM",
       "What it checks"
      ],
      "rows": [
       [
        "[IAM.4]",
        "The root user has no access key."
       ],
       [
        "[IAM.9]",
        "MFA is on for the root user."
       ],
       [
        "[IAM.22]",
        "IAM user credentials unused for 45 days are removed."
       ],
       [
        "[CloudTrail.1]",
        "CloudTrail has at least one multi-Region trail that records read and write management events."
       ],
       [
        "[S3.1]",
        "S3 general purpose buckets have Block Public Access settings on."
       ],
       [
        "[EC2.53]",
        "No security group allows 0.0.0.0/0 to remote server administration ports."
       ],
       [
        "[EC2.8]",
        "EC2 instances use IMDSv2 (the token-based version of the instance metadata service)."
       ],
       [
        "[RDS.2]",
        "RDS database instances are not publicly accessible."
       ],
       [
        "[KMS.4]",
        "Key rotation is on for KMS keys."
       ]
      ]
     }
    },
    {
     "part": "deep",
     "h": "How a CSPM tool works",
     "tier": "less",
     "p": "AWS Security Hub CSPM runs continuous account-level configuration checks against standards: AWS Foundational Security Best Practices, the CIS AWS Foundations Benchmark (versions 5.0.0, 3.0.0, 1.4.0 and 1.2.0; the controls in the table are from the 5.0.0 list), PCI DSS and NIST. It also receives findings from Amazon GuardDuty, Amazon Inspector and Amazon Macie, keeps them in one format, ASFF (the AWS Security Finding Format), and calculates security scores. A CSPM finding is a setting to change, so the fix is a configuration change, best made in the Terraform or CloudFormation code that created the resource, not a package upgrade."
    }
   ],
   "check": [
    {
     "q": "In what order do KEV, EPSS and CVSS enter your ranking?",
     "a": "KEV first, because exploitation was seen. Then EPSS with your own context, such as reachability. CVSS breaks ties. Never multiply EPSS by CVSS."
    },
    {
     "q": "A CVE has an EPSS score of 0.04, at the 90th percentile. What is the chance of exploitation activity?",
     "a": "About 4 percent in the next 30 days. The percentile is only a rank against the other scores."
    },
    {
     "q": "How do you show a customer that a CVE does not affect their image?",
     "a": "Pin the digest and platform, confirm the installed version, then read the supplier's advisory for a backported fix and its VEX statement."
    }
   ],
   "sources": [
    {
     "title": "FIRST: Using EPSS",
     "url": "https://www.first.org/epss/using-epss",
     "why": "Score laundering warning, KEV against EPSS, the 0.04 and 90th percentile anchor, what EPSS cannot know. Read 2026-12-23."
    },
    {
     "title": "FIRST: Probability, Percentiles, and Binning, how to understand and interpret EPSS scores",
     "url": "https://www.first.org/epss/articles/prob_percentile_bins",
     "why": "What the probability and the percentile mean; the 15.3% (92nd) format; 0.10 means about 1 in 10. Read 2026-12-23."
    },
    {
     "title": "FIRST: EPSS, get the data",
     "url": "https://www.first.org/epss/data",
     "why": "Model versions, EPSS v5 since 2026-06-15, and the score shift at each new model. Read 2026-12-23."
    },
    {
     "title": "FIRST: CVSS v4.0 User Guide",
     "url": "https://www.first.org/cvss/v4.0/user-guide",
     "why": "The base score measures severity, not risk; CVSS-BTE is closer to risk; Supplemental metrics do not change the score. Read 2026-12-23."
    },
    {
     "title": "OpenVEX Specification v0.2.0",
     "url": "https://github.com/openvex/spec/blob/main/OPENVEX-SPEC.md",
     "why": "Statuses, the five justifications, the not_affected and affected rules, purl identifiers. Read 2026-12-23."
    },
    {
     "title": "Anchore Grype docs: vulnerability data by ecosystem",
     "url": "https://oss.anchore.com/docs/guides/vulnerability/ecosystems/",
     "why": "Distribution feeds, GitHub advisories, the CPE fallback and its false positives, the cpe-match type. Read 2026-12-23."
    },
    {
     "title": "Anchore Grype docs: filter results",
     "url": "https://oss.anchore.com/docs/guides/vulnerability/filter-results/",
     "why": "--only-fixed, --ignore-states, --fail-on and --vex with OpenVEX or CSAF. Read 2026-12-23."
    },
    {
     "title": "Trivy docs: Filtering",
     "url": "https://trivy.dev/docs/latest/configuration/filtering/",
     "why": "Vulnerability statuses, --ignore-unfixed, .trivyignore, --vex and --show-suppressed. Read 2026-12-23."
    },
    {
     "title": "Chainguard docs: a scanner flags a CVE that Chainguard fixed",
     "url": "https://www.chainguard.dev/docs/chainguard/containers/security-and-compliance/vulnerability-management/scanner-flags-fixed-cve",
     "why": "The order of checks, the crane, grype and apk commands, and what to send support. Read 2026-12-23."
    },
    {
     "title": "Red Hat: Backporting Security Fixes",
     "url": "https://access.redhat.com/security/updates/backporting",
     "why": "Why version-only scanners give false positives; the PHP 5.3 example. Read 2026-12-23."
    },
    {
     "title": "ArmorCode blog: managing application security vulnerabilities (August 9, 2026)",
     "url": "https://www.armorcode.com/blog/managing-application-security-vulnerabilities",
     "why": "Normalizing, removing duplicates, routing by rules, SLA escalation, ranking factors. Read 2026-12-23."
    },
    {
     "title": "AWS: CIS AWS Foundations Benchmark in Security Hub CSPM",
     "url": "https://docs.aws.amazon.com/securityhub/latest/userguide/cis-aws-foundations-benchmark.html",
     "why": "Supported CIS versions and the control IDs and titles in the CSPM table. Read 2026-12-23."
    }
   ]
  },
  {
   "id": "ginf-patch",
   "title": "Patch management at scale: rings, pilot groups and compliance reports",
   "roles": [
    "devops",
    "data-ai",
    "support"
   ],
   "topics": [
    "itsupport",
    "deployops",
    "linux"
   ],
   "imp": {
    "devops": "more",
    "data-ai": "more",
    "support": "more"
   },
   "order": 75,
   "from": "research/49-gaps-infra-2026-12-23.md#patch",
   "sub": "The monthly patch cycle for Windows, Linux and Mac fleets: rings and pilot groups, deadlines, compliance reports, servers against laptops, and rollback; for TherapyNotes, Verisign, RFA and Sardine interviews.",
   "when": "About 15 minutes",
   "blocks": [
    {
     "part": "short",
     "h": "Short answer",
     "tier": "more",
     "ask": "How would you patch 2,000 laptops and 300 servers every month without breaking the business?",
     "p": "I run it as a monthly cycle in rings. Microsoft's update comes on Patch Tuesday, the second Tuesday. IT test devices install it that day, a representative 10% pilot the next day, and everyone else a day later. Deadlines force the restart, and a report counts who is current. Servers patch in maintenance windows, one half of each cluster at a time. If a ring breaks, I pause it, roll back and log the exception."
    },
    {
     "part": "points",
     "h": "Key points",
     "tier": "more",
     "ul": [
      "**The cycle.** Microsoft releases its monthly security update on the second Tuesday, usually at 10:00 AM Pacific, and each one is cumulative: it carries the earlier months' fixes too. Linux distributions have no shared release day, so you set your own schedule for Linux servers, such as a monthly window with urgent fixes in between.",
      "**Rings and pilot groups.** A test ring of IT devices first, then a pilot that represents every hardware model, key app and site, then the broad ring, with the most critical machines last. Microsoft notes that IT and lab devices usually are not a representative sample.",
      "**Deferrals, deadlines and grace periods.** A deferral delays the offer, a deadline forces the install, and a grace period is the last window before a forced restart. For monthly updates Microsoft advises a deferral under three days, a deadline of 0 or 1 day, and a grace period of 1 or 2 days.",
      "**Compliant means installed and restarted.** Count a pending restart, a failed install and a device that has not reported as not compliant. Report the share by ring and by day, and list exceptions with an owner and an end date.",
      "**Servers against laptops.** Laptops patch themselves on deadlines; servers patch in maintenance windows, a batch at a time, with a health check before the next batch. Rollback differs too: pause and uninstall on Windows, undo the package transaction or rebuild from the last good image on Linux."
     ]
    },
    {
     "part": "who",
     "p": "Who needs this. DevOps: More important, TherapyNotes asks you to manage patching and upgrades, and its card expects a question on patching Windows Server and RHEL without an outage; Verisign names maintenance under change management. Data and AI: More important, RFA names patching among the automations it runs through RMM platforms, and its card expects a rollout exercise with a pilot group, rings and rollback. Cloud support: More important, Sardine's IT helpdesk posting asks you to investigate failed updates and get Macs back into compliance in Jamf."
    },
    {
     "part": "followups",
     "h": "Follow-up questions",
     "tier": "more",
     "ul": [
      "**Who goes in the pilot ring?** A representative sample: every hardware model, the key apps, each site, and regular users. Microsoft says IT, lab devices and the newest hardware usually are not representative.",
      "**The pilot reports that the update breaks the VPN client on one model. What now?** Pause the broad ring before it installs, use Uninstall on the pilot ring, and log the issue. A pause applies at each device's next check-in, so some may install first.",
      "**How do you patch Linux servers without an outage?** In batches behind the load balancer: drain, install security updates, restart if `needs-restarting -r` says so, check health, move on. For image-built servers, replace them with a new image.",
      "**A device shows non-compliant although the patch installed. Why?** It is waiting for a restart. AWS Patch Manager reports it as `INSTALLED_PENDING_REBOOT`, which stays non-compliant until the node restarts and is scanned again.",
      "**Can servers skip restarts?** Partly. Windows hotpatch and Linux live patching apply many fixes in memory, but hotpatch still needs a baseline restart every three months, and live patches cover only some kernel fixes."
     ]
    },
    {
     "part": "trap",
     "h": "Trap",
     "tier": "more",
     "trap": "**Put IT in the pilot ring; they can handle problems.** IT devices belong in the first test ring. The pilot must represent real hardware and apps, and Microsoft says IT and lab devices usually do not."
    },
    {
     "part": "trap",
     "h": "Trap",
     "tier": "more",
     "trap": "**Installed means compliant.** Not until the device restarts. A pending restart leaves the old code running, and AWS Patch Manager, for one, counts it as non-compliant."
    },
    {
     "part": "trap",
     "h": "Trap",
     "tier": "more",
     "trap": "**Pausing the ring rolls back the devices that already installed.** A pause stops new installs only. In Windows Autopatch, devices that installed are not rolled back; in Intune, Uninstall removes the update and also pauses the ring."
    },
    {
     "part": "trap",
     "h": "Trap",
     "tier": "more",
     "trap": "**Live patching means our servers never need to restart.** Live patches cover selected kernel fixes only. Ubuntu says Livepatch is not a replacement for rebooting, and Red Hat still advises updating the on-disk kernel as often as practical."
    },
    {
     "part": "deep",
     "h": "Deep dive: what it is",
     "tier": "more",
     "p": "Patch management keeps every device and server on current security updates: learn what shipped, test it on a few machines, roll it out in rings, force the stragglers with deadlines, prove it with a compliance report, and undo it when an update breaks something. Rings (groups of devices that get an update in turn) and pilot groups (a small ring of real users that represents the fleet) limit the damage of a bad update. Windows accounts, PCs and the IT service desk covers Intune enrollment and change requests; this section covers the update cycle."
    },
    {
     "part": "deep",
     "h": "Deep dive: why the job needs it",
     "tier": "more",
     "p": "TherapyNotes asks its cloud systems engineer to manage patching and upgrades; its card expects a question on patching Windows Server and RHEL without an outage, with follow-ups on images against patching in place, rolling order and rollback. Verisign asks for routine maintenance under change management, and its sister posting names monthly patching in change windows. RFA names patching among the automations it runs through RMM platforms (remote monitoring and management software that runs many client networks, such as NinjaOne), and asks for Intune experience; its card's exercise pushes a vulnerability fix to 500 machines with a pilot group, rings and rollback. Sardine asks you to investigate failed updates and bring Macs back into compliance in Jamf. These rounds are inferred from the postings."
    },
    {
     "part": "deep",
     "h": "Deep dive: how it works, step by step",
     "tier": "more",
     "ol": [
      "**Know what shipped.** Microsoft's monthly security update comes on the second Tuesday, and out-of-band updates come when a flaw cannot wait. On RHEL, `dnf updateinfo --list security` lists the security advisories that apply to a server.",
      "**Sort the fleet into rings.** A test ring of IT devices first, a pilot ring that covers every hardware model, key app and site, then broad rings, with mission-critical machines last. Microsoft's deployment guide describes a common structure of three: Preview, Limited (pilot and validation) and Broad.",
      "**Set deferrals and deadlines per ring.** Windows Autopatch recommends, for monthly updates (deferral, deadline and grace period, in days): Test ring 0, 0, 0; Ring 1 1, 0, 1; Last ring 2, 1, 2. After the deadline and the grace period, the restart is forced.",
      "**Watch the pilot, then advance.** Microsoft says a red button (the update flows until someone stops it) beats a green button (each ring waits for sign-off) when speed is the goal. Set the stop rule in advance: a spike in crashes or tickets, or failed installs above a set share.",
      "**Patch servers in maintenance windows.** One group at a time: drain it from the load balancer, install, restart, check health, return it. On AWS this is Patch Manager with a patch baseline (the rules for which patches are approved); on Azure, Update Manager.",
      "**Report compliance.** Count devices installed and restarted on the current update, by ring and by day; a pending restart, a failed install or a silent device is non-compliant. List approved exceptions with an owner and an end date.",
      "**Roll back when needed.** On Windows, pause the ring and use Intune's Uninstall on the ring that installed it. On RHEL, `dnf history undo` reverses a package transaction, and a bad kernel is skipped by booting the previous one. Image-built servers are replaced from the last good image.",
      "**Close the month.** Record what was patched, what was excepted and why, and what broke. TherapyNotes' card lists patch records among the audit evidence for HIPAA and HITRUST, and the record shapes next month's rings."
     ]
    },
    {
     "part": "deep",
     "h": "Deep dive: a worked example, one month for 2,000 laptops and 300 servers (practice numbers, made up)",
     "tier": "more",
     "p": "Day 0 is Patch Tuesday. The laptops run Windows 11 in Intune with Autopatch's recommended quality update settings, so nearly every laptop that is switched on has installed and restarted by day 5. The 300 servers, half RHEL and half Windows Server, patch in three windows of under 4 hours on days 2, 4 and 5; production is split in two halves so every clustered service keeps one side running. In each window servers go in batches of 10, and the run stops if 2 in a batch fail their health check. The day 7 report (see \"The month in numbers (practice data)\"): 1,912 of 2,000 laptops (95.6%) against a target of 95%, and 296 of 300 servers (98.7%). The 88 laptops: 51 have not checked in for 7 days, 22 wait for a restart, 9 failed to install, and 6 are lab devices with an approved exception that ends next month. The 4 servers: 2 database nodes wait for a restart that needs a planned failover, 1 failed because `/var` was full, and 1 vendor appliance has an exception until its vendor certifies the update. Had the pilot broken the VPN client on day 1, you would pause the broad ring before day 2, use Uninstall on the pilot ring, and report day 7 as at most 40 of 2,000 (2%), with the reason."
    },
    {
     "part": "deep",
     "h": "Deep dive: common mistakes",
     "tier": "more",
     "ul": [
      "A pilot ring made of IT staff only. It misses the hardware, drivers and apps that real users have.",
      "Counting installed as compliant. A device waiting for a restart still runs the old code.",
      "Patching every node of a cluster in the same window, so the service goes down with the last one.",
      "No stop rule, so a bad update reaches the broad ring before anyone decides to pause.",
      "Exceptions with no owner or end date, and devices that never check in left out of the count. A report of 99% of reporting devices can hide 5% of the fleet."
     ]
    },
    {
     "part": "deep",
     "h": "The month in numbers (practice data)",
     "tier": "more",
     "table": {
      "head": [
       "Group",
       "Size",
       "Offered, and forced",
       "Compliant on day 7"
      ],
      "rows": [
       [
        "Test ring: IT devices",
        "40 laptops (2%)",
        "Day 0; deadline 0, grace 0",
        "40 of 40"
       ],
       [
        "Pilot ring: every model, key apps, two sites",
        "200 laptops (10%)",
        "Day 1; deadline 0, grace 1",
        "198 of 200"
       ],
       [
        "Broad ring",
        "1,760 laptops (88%)",
        "Day 2; deadline 1, grace 2",
        "1,674 of 1,760"
       ],
       [
        "Dev and test servers",
        "60 (30 RHEL, 30 Windows Server)",
        "Window on day 2, 10 PM",
        "60 of 60"
       ],
       [
        "Production servers, half A",
        "120 (one side of each cluster)",
        "Window on day 4, 10 PM",
        "118 of 120"
       ],
       [
        "Production servers, half B",
        "120 (the other side)",
        "Window on day 5, 10 PM",
        "118 of 120"
       ],
       [
        "Total",
        "2,000 laptops and 300 servers",
        "Day 0 to day 5",
        "1,912 laptops (95.6%); 296 servers (98.7%)"
       ]
      ]
     }
    },
    {
     "part": "deep",
     "h": "Windows: which tool does what, as of December 2026",
     "tier": "more",
     "table": {
      "head": [
       "Tool",
       "What it does",
       "Worth knowing"
      ],
      "rows": [
       [
        "Windows Update client policies",
        "Deferrals, deadlines and pauses set by policy; formerly called Windows Update for Business, and free with Pro, Education and Enterprise.",
        "Quality updates can be deferred up to 30 days and feature updates up to 365; either can be paused for up to 35 days."
       ],
       [
        "Intune update rings",
        "Assign those settings to device groups, one ring per stage such as test, pilot and production; pause, resume, extend, or uninstall the latest update.",
        "Uninstall also pauses the ring. Autopatch devices usually should not get custom rings."
       ],
       [
        "Windows Autopatch",
        "Microsoft runs the rings for Windows, Microsoft 365 Apps, Edge and Teams. Each group has a Test ring and a Last ring that cannot be removed, and up to 15 rings.",
        "Aims to keep at least 95% of the devices it counts as Up to Date (those that meet its prerequisites) on the latest quality update. Since April 2025 it also comes with Business Premium and A3 or higher."
       ],
       [
        "WSUS (Windows Server Update Services)",
        "A server role that downloads updates once and lets admins approve them for their own network.",
        "No longer actively developed but supported in Windows Server 2025; Windows Server 2028, now in preview, is set to remove the role."
       ],
       [
        "Hotpatch",
        "Installs security updates in memory without a restart, on Windows 11 24H2 or later, on the Azure Edition of Windows Server 2022 and 2025 in Azure or Azure Local, and on Windows Server 2025 connected through Azure Arc.",
        "A baseline update with a restart comes every three months, and there is no automatic rollback."
       ]
      ]
     }
    },
    {
     "part": "deep",
     "h": "Linux servers: the commands",
     "tier": "more",
     "code": "# RHEL and other dnf systems\ndnf updateinfo --list security       # security advisories that apply\ndnf upgrade --security               # install only security fixes\ndnf upgrade --advisory=ADVISORY_ID   # install one advisory\nneeds-restarting -r                  # exit code 1: restart needed; 0: not\ndnf history list                     # past package transactions\ndnf history undo TRANSACTION_ID      # reverse one transaction\n\n# Unattended security updates: /etc/dnf/automatic.conf\n[commands]\nupgrade_type = security\napply_updates = yes\nreboot = when-needed\n# then turn on the timer, in the shell\nsystemctl enable --now dnf-automatic.timer\n\n# Ubuntu: /etc/apt/apt.conf.d/20auto-upgrades\nAPT::Periodic::Update-Package-Lists \"1\";\nAPT::Periodic::Unattended-Upgrade \"1\";\n# present when Ubuntu needs a restart\nls /var/run/reboot-required"
    },
    {
     "part": "deep",
     "h": "Servers in the cloud: AWS Patch Manager and Azure Update Manager",
     "tier": "less",
     "ul": [
      "**`AWS-RunPatchBaseline`** runs a `Scan` or an `Install`. With `RebootOption` set to `RebootIfNeeded`, the default, it restarts the node whenever it installed something; with `NoReboot`, patches show as `INSTALLED_PENDING_REBOOT` and the node stays non-compliant until it restarts and is scanned again.",
      "**Patch baselines:** AWS's default Red Hat and Windows baselines approve Critical and Important security updates 7 days after release, so a faster rollout needs a custom baseline. Compliance means matching your baseline, which AWS notes does not by itself mean secure.",
      "**Patch policies** in Quick Setup are AWS's recommended way to patch across accounts and Regions.",
      "**Azure Update Manager** assesses Azure and Arc-connected machines every 24 hours when periodic assessment is on, and installs in maintenance configurations of at most 3 hours 55 minutes, which can recur monthly, such as the second Tuesday plus up to 6 days. For Azure VMs, set patch orchestration to Customer Managed Schedules first."
     ]
    },
    {
     "part": "deep",
     "h": "Rollback, by platform",
     "tier": "more",
     "table": {
      "head": [
       "Platform",
       "How to undo",
       "Watch out"
      ],
      "rows": [
       [
        "Windows with Intune",
        "Pause the ring, then Uninstall the latest quality or feature update for that ring; removal starts at once, and a needed restart cannot be delayed by the user.",
        "Devices install it again when the pause ends if it still applies, so fix or block it first."
       ],
       [
        "Windows Autopatch",
        "Pause the release for the affected groups.",
        "A pause revokes approval but does not roll back devices that already installed, and can take up to eight hours to apply."
       ],
       [
        "Hotpatch",
        "No automatic rollback: uninstall the hotpatch and install the last baseline, with a restart.",
        "Plan a restart window for it."
       ],
       [
        "RHEL",
        "`dnf history undo` for packages; for a kernel, boot the previous one, since DNF keeps the last 3 kernels by default.",
        "Undo refuses to run if the current package state makes it impossible."
       ],
       [
        "Servers built from images",
        "Replace the instances with ones built from the last good image.",
        "Keep the previous image until the new one has run a full cycle."
       ]
      ]
     }
    },
    {
     "part": "deep",
     "h": "Mac fleets: enforced updates in Jamf (Sardine #168)",
     "tier": "more",
     "p": "Macs take enforced updates through declarative device management (DDM, where the Mac gets the target and applies it itself): the management server sends a target version and a deadline in the device's local time. Before the deadline the user sees more and more notices, and in the last 24 hours Do Not Disturb no longer hides them. At the deadline macOS force quits all open apps, even with unsaved documents, and restarts; on Apple silicon it uses the bootstrap token (a key that authorizes updates) if one is available, or asks the user for their password. In Jamf Pro, managed software updates need macOS 14 or later to download and schedule an install, and a bootstrap token escrowed with Jamf to install without the user. Apple removed the old MDM software update commands and profile settings in macOS 27 (as of December 2026), and Jamf's blueprints replace them. For a Mac that failed its update, check that it is enrolled and checking in, open the Management tab of its inventory record to see the plan's status, and confirm that its bootstrap token is escrowed."
    },
    {
     "part": "deep",
     "h": "Deadlines by risk: the federal model as an SLA example",
     "tier": "less",
     "p": "A patch SLA is the time allowed from release to installed. CISA's BOD 26-04, issued June 10, 2026, revoked BOD 22-01 and sets each federal deadline by four variables: internet exposure, KEV status, whether exploitation can be fully automated, and whether it gives partial or total control. The shortest is three days, with forensic triage; the longest waits for the next major upgrade or rebuild. Taking an asset off the internet can extend a deadline, and a KEV addition shortens it. A company can copy the idea with its own numbers (made up): 3 days for a KEV flaw on an internet-facing system, 14 days for other critical updates, and the monthly cycle for the rest. Security and identity covers KEV and the federal deadlines."
    }
   ],
   "check": [
    {
     "q": "When do the test ring, the pilot and everyone else install?",
     "a": "IT test devices on Patch Tuesday, a representative 10 percent pilot the next day, and everyone else a day later."
    },
    {
     "q": "The pilot breaks. What does Pause do, and what does Uninstall do in Intune?",
     "a": "Pause stops new installs once each device checks in. Uninstall removes the update from devices that have it, and also pauses the ring."
    },
    {
     "q": "1,900 of 2,000 laptops installed the update, but 60 of them wait for a restart. How many are compliant?",
     "a": "1,840, or 92 percent. Compliant means installed and restarted, so the 60 do not count yet."
    }
   ],
   "sources": [
    {
     "title": "Microsoft Learn: Update release cycle for Windows clients (updated 2026-09-29)",
     "url": "https://learn.microsoft.com/en-us/windows/deployment/update/release-cycle",
     "why": "The second Tuesday release at 10:00 AM Pacific, cumulative updates, out-of-band updates. Read 2026-12-23."
    },
    {
     "title": "Microsoft Learn: Create a deployment plan (updated 2025-12-09)",
     "url": "https://learn.microsoft.com/en-us/windows/deployment/update/create-deployment-plan",
     "why": "Preview, Limited and Broad rings; who goes in the pilot; red button and green button. Read 2026-12-23."
    },
    {
     "title": "Microsoft Learn: Manage Windows Update Ring Policies, Intune (updated 2026-11-17)",
     "url": "https://learn.microsoft.com/en-us/intune/device-updates/windows/manage-update-rings",
     "why": "Rings for test, pilot and production; pause for 35 days; Uninstall; check-in timing. Read 2026-12-23."
    },
    {
     "title": "Microsoft Learn: Update Rings Policy Settings, Intune (updated 2026-11-13)",
     "url": "https://learn.microsoft.com/en-us/intune/device-updates/windows/ref-update-ring-settings",
     "why": "Deferral, deadline and grace period ranges and Microsoft's recommended values. Read 2026-12-23."
    },
    {
     "title": "Microsoft Learn: Windows Autopatch groups overview (updated 2026-10-28)",
     "url": "https://learn.microsoft.com/en-us/windows/deployment/windows-autopatch/deploy/windows-autopatch-groups-overview",
     "why": "Test and Last rings, up to 15 rings, recommended quality update settings per ring. Read 2026-12-23."
    },
    {
     "title": "Microsoft Learn: Features Removed or No Longer Developed in Windows Server (updated 2026-11-20)",
     "url": "https://learn.microsoft.com/en-us/windows-server/get-started/removed-deprecated-features-windows-server",
     "why": "WSUS no longer actively developed; removed in the Windows Server 2028 preview. Read 2026-12-23."
    },
    {
     "title": "Microsoft Learn: Hotpatch for Windows Server (updated 2026-09-08)",
     "url": "https://learn.microsoft.com/en-us/windows-server/get-started/hotpatch",
     "why": "Quarterly baselines, what hotpatch does not cover, Azure and Azure Arc, no automatic rollback. Read 2026-12-23."
    },
    {
     "title": "AWS Systems Manager: AWS-RunPatchBaseline",
     "url": "https://docs.aws.amazon.com/systems-manager/latest/userguide/patch-manager-aws-runpatchbaseline.html",
     "why": "Scan and Install, RebootIfNeeded and NoReboot, pending restarts and compliance. Read 2026-12-23."
    },
    {
     "title": "Microsoft Learn: Scheduling Recurring Updates in Azure Update Manager (updated 2026-11-29)",
     "url": "https://learn.microsoft.com/en-us/azure/update-manager/scheduled-patching",
     "why": "Maintenance configurations, the 3 hours 55 minutes limit, monthly offsets, Customer Managed Schedules. Read 2026-12-23."
    },
    {
     "title": "DNF Command Reference",
     "url": "https://dnf.readthedocs.io/en/latest/command_ref.html",
     "why": "updateinfo, upgrade --security and --advisory, history list and undo. Read 2026-12-23."
    },
    {
     "title": "DNF Automatic",
     "url": "https://dnf.readthedocs.io/en/latest/automatic.html",
     "why": "automatic.conf: upgrade_type, apply_updates, reboot, and the dnf-automatic timers. Read 2026-12-23."
    },
    {
     "title": "Jamf Pro Documentation: Updating macOS Using Managed Software Updates",
     "url": "https://learn.jamf.com/r/en-US/jamf-pro-documentation-current/Updating_macOS_Using_Managed_Software_Updates",
     "why": "macOS 14 or later, the escrowed bootstrap token, MDM update commands removed in macOS 27. Read 2026-12-23."
    }
   ]
  },
  {
   "id": "ginf-cloudcost",
   "title": "Cloud and storage cost: allocation, showback and chargeback, shared clusters, and commitments",
   "roles": [
    "analyst",
    "devops",
    "solutions",
    "data-ai"
   ],
   "topics": [
    "aws-core",
    "saas"
   ],
   "imp": {
    "analyst": "more",
    "devops": "more",
    "solutions": "more",
    "data-ai": "less"
   },
   "order": 75,
   "from": "research/49-gaps-infra-2026-12-23.md#cloudcost",
   "sub": "How to split a cloud bill and explain it: tags and their coverage, a shared Kubernetes cluster, Savings Plans and Reserved Instances, month-end accruals, anomaly alerts, a driver-based forecast, and storage egress. For FinOps analyst, DevOps and storage solutions interviews.",
   "when": "About 15 minutes",
   "blocks": [
    {
     "part": "short",
     "h": "Short answer",
     "tier": "more",
     "ask": "How would you allocate our cloud bill to products and teams, including a shared Kubernetes cluster and our Savings Plans?",
     "p": "I allocate on amortized cost, so a prepaid commitment lands in the months it covers. Tags and account rules assign most of the bill, and I report the untagged share. A shared cluster is split per pod by the larger of request and use, with idle capacity shown or spread by a written rule. Showback reports the result; chargeback also books it. Then I track commitment coverage and utilization, anomalies, and a driver-based forecast."
    },
    {
     "part": "points",
     "h": "Key points",
     "tier": "more",
     "ul": [
      "The invoice is cash basis: an All Upfront Savings Plan is billed in full in the month you buy it. The amortized view spreads the fee over the hours of the term, so allocate on amortized cost and reconcile to the invoice.",
      "Tag coverage is a number: untagged cost divided by total cost. The FinOps Foundation calls under 10 percent untagged a first goal. A tag added today does not tag yesterday's usage, so old gaps need account rules.",
      "A shared cluster is split hour by hour: each pod pays for the larger of the CPU and memory it reserved and used. Idle capacity is spread or shown on its own line.",
      "Commitments go on the steady base. Coverage is the share of eligible usage the plans cover; utilization is the share of the commitment used. An hour's unused commitment is lost."
     ]
    },
    {
     "part": "who",
     "p": "Who needs this. Analyst: More important, Acquia Cloud Financial Analyst: the posting is this topic (allocation, commitments, anomaly detection, accruals, a driver-based forecast, cost to serve, CloudZero and Cost Explorer), and the card expects the hiring manager and a case to test it. DevOps: More important, Inovalon Cloud Operations Engineer: the posting names cost efficiency, and the card's technical round expects a question on lowering the AWS bill without hurting reliability. Solutions engineer: More important, Backblaze Solutions Engineer: Backblaze sells B2 on predictable pricing and free egress, at a fraction of what AWS or Google charge, so the storage and egress part is what its rounds will use. The allocation parts are deeper detail for this role. Data and AI: Less important, Twilio names inference cost optimization and Bold Orange and Boomi name Snowflake cost; none names allocation, showback or commitments."
    },
    {
     "part": "followups",
     "h": "Follow-up questions",
     "tier": "more",
     "ul": [
      "**Showback or chargeback?** Same numbers. Showback reports cost to the owners; chargeback also moves it in the books. The FinOps Foundation says neither is more mature, and chargeback depends on the accounting policy.",
      "**Which Savings Plan fits EKS worker nodes?** A Compute Savings Plan: any EC2 family, size or Region, plus Fargate and Lambda, up to 66 percent off. EC2 Instance plans fix family and Region, up to 72 percent.",
      "**How do you close the month before the invoice comes?** Accrue from the daily cost data by owner, then true up when the invoice is issued. Invoices usually arrive 3 to 12 days after month end.",
      "**An anomaly alert fires. Then what?** Read its ranked root causes (service, account, Region, usage type), find the owner, ask what changed, then fix it or mark it expected and update the forecast.",
      "**How would you forecast next year?** Unit cost times volume: cost per customer or per transaction times the growth plan, plus roadmap items such as a new Region or an AI feature, minus savings already planned.",
      "**How do you cut the bill without hurting reliability?** Remove waste first, such as idle resources and oversized requests, then commit to the steady base. Keep the redundancy the service level needs, and watch error rates after each change."
     ]
    },
    {
     "part": "trap",
     "h": "Trap",
     "tier": "more",
     "trap": "**We will tag everything now, so last quarter gets fixed.** Tags count from the time a resource gets them. A backfill can apply a key's activation to up to 12 past months, but costs from before the tag stay untagged."
    },
    {
     "part": "trap",
     "h": "Trap",
     "tier": "more",
     "trap": "**Buy a Savings Plan for all of today's usage to get the biggest discount.** Commitments are hourly and unused hours are lost. Commit to the steady floor, in steps, and check utilization after each purchase."
    },
    {
     "part": "trap",
     "h": "Trap",
     "tier": "more",
     "trap": "**Split the cluster by pod requests.** Requests alone let a pod that bursts above its request ride free. OpenCost charges the larger of request and use; on EKS, AWS does so once you turn on a usage source."
    },
    {
     "part": "trap",
     "h": "Trap",
     "tier": "more",
     "trap": "**Cost Categories split charges will show up in our CUR export.** Split charge results appear only on the cost categories page, not in Cost Explorer or the Cost and Usage Report, so repeat the split in your own model."
    },
    {
     "part": "deep",
     "h": "Deep dive: what it is",
     "tier": "more",
     "p": "Cost allocation turns one cloud bill into costs per product, team or customer. The inputs are the provider's line items (on AWS, the Cost and Usage Report, delivered through Data Exports as CUR 2.0 or in the FOCUS format), tags and the account structure, and usage data from shared platforms such as Kubernetes. The outputs are a showback report, chargeback entries in the books, unit costs such as cost per customer, and a forecast. FinOps (cloud financial operations) is the practice around this; the FinOps Foundation's framework lists allocation, anomaly management, forecasting and rate optimization (paying less per unit through commitments) among its capabilities."
    },
    {
     "part": "deep",
     "h": "Deep dive: why the job needs it",
     "tier": "more",
     "p": "Acquia's Cloud Financial Analyst posting lists allocation, commitments, anomaly detection and optimization; month-end accruals for AWS, GCP and Snowflake; allocating usage-based costs on the first business day of the month; a forecast from usage, customer growth and roadmap drivers; Reserved Instance and Savings Plan reporting; cost to serve by customer; and CloudZero and AWS Cost Explorer by name. Its card expects the hiring manager to probe accruals, allocation and forecasts, and a case such as a cost rise or a shared cluster. Inovalon names cost efficiency. Backblaze sells storage on price and free egress against AWS."
    },
    {
     "part": "deep",
     "h": "Deep dive: how it works, step by step",
     "tier": "more",
     "ol": [
      "Get the line items: a CUR 2.0 export (or FOCUS 1.2 with AWS columns) to S3, queried with SQL. Cost Explorer is fine for views, but allocation needs line items.",
      "Pick the cost view: amortized (or net amortized, after discounts) for allocation; the invoice's cash view only to reconcile to the bill.",
      "Assign direct costs with activated cost allocation tags, then with Cost Categories rules for accounts that belong to one owner.",
      "Measure what is left: untagged cost over total cost, every month, with the largest untagged services and accounts named.",
      "Split shared platforms: for EKS and ECS, turn on split cost allocation data, which adds pod or task rows to the CUR priced from the instance's amortized cost. For other shared costs, choose a proportional, fixed or even split and write the rule down.",
      "Publish showback to every owner, and chargeback entries where finance wants them.",
      "Close the month: accrue from the daily data, then true up when the invoice is issued.",
      "Run the loop each month: anomalies, commitment coverage and utilization, unit costs, and the forecast."
     ]
    },
    {
     "part": "deep",
     "h": "Deep dive: a worked example, november's $100,000 bill, split across three products and a shared EKS cluster",
     "tier": "more",
     "p": "November 2026, amortized view, $100,000 in all. Tagged directly to a product: Search $28,000, Billing $18,000, Mobile $12,000. The shared EKS cluster: $30,000. Untagged: $12,000. Tag coverage is 88 percent by cost, so 12 percent is untagged, above the FinOps first goal of under 10 percent. The cluster figure includes $7,200 for a 1-year All Upfront Compute Savings Plan bought in September for $87,600, a commitment of $10 an hour for the 8,760 hours of a 365-day year. September's invoice carried all $87,600 and November's carries none of it; the amortized view gives November its 720 hours, $7,200. Split cost allocation data divides the cluster: the search namespace $12,000, billing $6,000, mobile $2,000, shared platform tools such as monitoring and ingress $3,000, and unused node capacity $7,000. The written rule spreads that $10,000 of platform and idle cost by each product's share of the cluster's workload cost: 60, 30 and 10 percent. The untagged $12,000 stays on its own line, with owners to chase, instead of hiding inside every team's total. Unit cost: Billing has 400 paying customers, so its cloud cost to serve is $27,000 / 400 = $67.50 per customer a month, or 22.5 percent of a $300 plan."
    },
    {
     "part": "deep",
     "h": "Deep dive: common mistakes",
     "tier": "more",
     "ul": [
      "Allocating on the invoice view, so the month a commitment is bought looks terrible and the other months look cheap.",
      "Spreading untagged cost silently into every team, which hides the tagging problem.",
      "Splitting a cluster by requests only, or by node count, so bursting pods ride free.",
      "Reporting Savings Plan utilization without coverage: a plan can be fully used while most eligible usage still pays on-demand rates."
     ]
    },
    {
     "part": "deep",
     "h": "The showback table from the example",
     "tier": "more",
     "table": {
      "head": [
       "Owner",
       "Direct and cluster",
       "Shared and idle",
       "Total"
      ],
      "rows": [
       [
        "Search",
        "$40,000",
        "$6,000",
        "$46,000"
       ],
       [
        "Billing",
        "$24,000",
        "$3,000",
        "$27,000"
       ],
       [
        "Mobile",
        "$14,000",
        "$1,000",
        "$15,000"
       ],
       [
        "Unallocated (untagged)",
        "$12,000",
        "none",
        "$12,000"
       ],
       [
        "Total",
        "$90,000",
        "$10,000",
        "$100,000"
       ]
      ]
     }
    },
    {
     "part": "deep",
     "h": "Tags: coverage and how to raise it",
     "tier": "more",
     "ul": [
      "Measure by spend, not by resource count: the FinOps KPI is untagged cost divided by total cost, times 100.",
      "User-defined tag keys must be activated in the management account (or a standalone account). A new key can take up to 24 hours to appear, and keys are case sensitive, so `Product` and `product` are two keys.",
      "A backfill applies a key's activation to the current month and up to 12 earlier months, one request at a time, at most once every 24 hours. It does not add tags to past usage.",
      "Where tags cannot reach, Cost Categories rules can match by account, service, charge type or tag, with Is absent for a missing tag and a default value. A category applies from the start of the current month.",
      "Make the engineers who build resources own the tags: put required tags in the templates and review the largest untagged lines in the monthly cost review."
     ]
    },
    {
     "part": "deep",
     "h": "Shared clusters: requests, use and idle",
     "tier": "more",
     "p": "AWS split cost allocation data works per hour. Each pod or task gets the larger of the CPU and memory it reserved and used (on EKS, only the reserved part until a usage source is on), with CPU and memory weighted 9 to 1 (from Fargate's prices), and pays its share of the instance's amortized cost. Capacity no pod used becomes unused cost, given to the pods in proportion but kept apart from their split cost, so you can spread it or show it. It covers EKS, ECS and AWS PCS, GPUs on EKS included; turn it on in Cost Management preferences (on EKS, use counts only with the Prometheus or CloudWatch option, and never on GPU nodes) and include it in the CUR export. The OpenCost specification uses the same rule, max(request, usage), defines idle as cluster asset cost minus workload cost, and spreads shared costs evenly, proportionally or by a custom metric such as bytes of egress. CloudZero counts an instance as fully used when its pods used or requested 75 percent or more of it on average; the rest goes to an Idle bucket."
    },
    {
     "part": "deep",
     "h": "Commitments: Savings Plans and Reserved Instances",
     "tier": "more",
     "table": {
      "head": [
       "Type",
       "Discount up to",
       "What it covers",
       "Term"
      ],
      "rows": [
       [
        "Compute Savings Plan",
        "66%",
        "EC2 of any family, size, Region, OS or tenancy, plus Fargate and Lambda",
        "1 or 3 years"
       ],
       [
        "EC2 Instance Savings Plan",
        "72%",
        "One instance family in one Region",
        "1 or 3 years"
       ],
       [
        "Database Savings Plan",
        "35%",
        "Aurora, RDS, DynamoDB, ElastiCache, DocumentDB, Neptune, OpenSearch and others",
        "1 year, no upfront (as of December 2026)"
       ],
       [
        "Standard Reserved Instance",
        "Larger than Convertible",
        "One instance setup; can be modified and sold on the RI Marketplace, not exchanged",
        "1 or 3 years"
       ],
       [
        "Convertible Reserved Instance",
        "Smaller",
        "Can be exchanged for another family, type, platform, scope or tenancy; cannot be sold",
        "1 or 3 years"
       ]
      ]
     }
    },
    {
     "part": "deep",
     "h": "Commitments: how much to buy",
     "tier": "more",
     "ul": [
      "Coverage = on-demand equivalent of covered usage / (that + eligible usage billed on demand). AWS's example: 9 of 10 identical instances covered is 90 percent.",
      "Utilization = used commitment / total commitment x 100. Each hour's commitment can be used only in that hour.",
      "Order of use: Reserved Instances first, then EC2 Instance Savings Plans, then Compute Savings Plans; the owner account first, then other accounts if sharing is on.",
      "Commit to the steady floor of usage, in purchases spread over the year, and prefer commitments that break even within 9 months (FinOps Foundation). Start from AWS's recommendations, which use past usage and the plans you already own.",
      "Savings Plans do not apply to Spot or to usage Reserved Instances already cover, cannot be cancelled (a plan of $100 an hour or less can be returned within 7 days, in the same calendar month), and their terms cannot change after purchase.",
      "Effective savings rate = 1 - (actual spend with discounts / the same usage at on-demand rates): coverage and discount depth in one number."
     ]
    },
    {
     "part": "deep",
     "h": "Month-end accruals",
     "tier": "more",
     "p": "AWS invoices monthly and issues the invoice when the period closes; until then the bill shows Pending with estimated charges. Billing data is cash basis, so one-time fees such as an All Upfront Reserved Instance are charged at once. The FinOps Foundation says invoices arrive 3 to 12 days after month end in most cases, so the close uses estimates that are later reconciled with journal entries. A routine that fits a first-business-day allocation: take month-to-date amortized cost by owner from the CUR, book it as the accrual, and when the invoice is issued compare by service and account and book the difference. Track the percent variance of estimates against actuals; it is one of the FinOps KPIs."
    },
    {
     "part": "deep",
     "h": "Anomalies: what to do with an alert",
     "tier": "more",
     "ul": [
      "AWS Cost Anomaly Detection runs machine learning on net unblended cost about three times a day and can take up to 24 hours to detect an anomaly. A new service needs 10 days of history.",
      "Each anomaly lists root causes ranked by dollar impact: service, account, Region and usage type. Start there.",
      "Find the owner through the account, tags or cost category, and ask what changed: a release, a test left running, more traffic, a new customer.",
      "Fix it (stop, scale down, roll back), or mark it expected and change the forecast and the budget.",
      "Record the cause and the cost avoided. The FinOps KPIs are time to detect, notify and resolve, and cost avoided.",
      "AWS Budgets is the other alarm: actual and forecasted alerts, updated up to three times a day, with optional budget actions such as applying an IAM policy."
     ]
    },
    {
     "part": "deep",
     "h": "A forecast from drivers, and unit cost",
     "tier": "more",
     "p": "Cost Explorer forecasts up to 18 months from history alone. The FinOps Foundation's most mature forecasting combines rolling, trend-based and driver-based methods. A driver-based forecast multiplies unit cost by volume: cost per thousand searches times the search volume the sales plan implies, plus roadmap items such as a new Region or an AI feature, minus commitments and savings already planned. Forecast accuracy is (forecast - actual) / forecast, and each company sets its own acceptable variance. Unit cost is spend divided by a business metric: CloudZero computes it from a metric you send as a telemetry stream, and the FinOps Foundation lists cost per tenant, cost per transaction and cost to serve, moving from direct costs to fully loaded costs as a practice matures."
    },
    {
     "part": "deep",
     "h": "Storage and egress: B2 against S3",
     "tier": "more",
     "p": "A storage bill has three parts: data stored, requests, and data transfer out to the internet (egress). Take 20 TB stored and 50 TB downloaded in a month. Backblaze B2 charges $6.95 per TB a month, so $139, and downloads are free up to three times the average data stored, so all 50 TB are free. S3 Standard in US East (N. Virginia) costs $0.023 per GB-month for the first 50 TB, so $460, and internet transfer out costs $0.09 per GB for the first 10 TB and $0.085 for the next 40 TB after 100 GB free each month (50 TB here is 50,000 GB; AWS's tiers count 1 TB as 1,024 GB): about $4,290. That is about $4,750 against $139, before requests (prices as of December 2026). Compare whole paths: transfer from S3 to CloudFront is free, but CloudFront then charges for its own transfer out after 1 TB a month free; B2 egress is free through partners such as Cloudflare and Fastly. AWS waives transfer-out charges for customers who move their data off AWS, on request through Support. Cloud, data centers and chips works out a B2 bill on its own."
    },
    {
     "part": "deep",
     "h": "Tools by name",
     "tier": "less",
     "table": {
      "head": [
       "Tool",
       "What it gives you",
       "Watch for"
      ],
      "rows": [
       [
        "AWS Cost Explorer",
        "Views by service, account and tag; 13 months of history; an 18-month forecast",
        "Refreshes at least once every 24 hours; the API costs $0.01 per paginated request"
       ],
       [
        "Data Exports: CUR 2.0 and FOCUS 1.2",
        "Line items delivered to S3, with the columns you choose",
        "The source of record for allocation models"
       ],
       [
        "Cost Categories",
        "Rules that map accounts, tags and services to owners, and split charges",
        "Splits show only on the categories page"
       ],
       [
        "CloudZero",
        "Named in the Acquia posting: allocation written in CostFormation, unit costs from telemetry",
        "Its default Real Cost is discounted amortized cost without unused commitments, tax and support"
       ],
       [
        "OpenCost and IBM Kubecost",
        "Kubernetes cost by namespace, workload and label; OpenCost is a CNCF incubating project, Kubecost is now an IBM product",
        "Ask how each treats requests, use, idle and shared cost"
       ],
       [
        "FOCUS 1.5",
        "The FinOps Foundation's common billing data format, ratified on December 3, 2026, adding AI model billing and an allocated service column",
        "AWS exports FOCUS 1.2 as of December 2026"
       ]
      ]
     }
    }
   ],
   "check": [
    {
     "q": "The invoice shows an All Upfront Savings Plan in one month. How do you allocate it?",
     "a": "On amortized cost, which spreads the fee over the hours of the term. Then reconcile the total to the invoice."
    },
    {
     "q": "A pod requested 1 CPU and used 3. What does it pay for?",
     "a": "3 CPUs: the larger of request and use. On EKS, AWS counts the use only once you turn on a usage source."
    },
    {
     "q": "Coverage is 90 percent and utilization is 70 percent. What does that tell you?",
     "a": "Plans cover 90 percent of the eligible usage, but 30 percent of the commitment goes unused, and unused hours are lost. Do not buy more."
    }
   ],
   "sources": [
    {
     "title": "AWS Cost Explorer: advanced options (cost types such as unblended, amortized and net amortized)",
     "url": "https://docs.aws.amazon.com/cost-management/latest/userguide/ce-advanced.html",
     "why": "Cost views; upfront fees as a spike unless amortized. Read 2026-12-23."
    },
    {
     "title": "AWS Billing: understanding your bill",
     "url": "https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/getting-viewing-bill.html",
     "why": "Cash basis billing, Pending and Issued invoices, an upfront plan billed in the month bought. Read 2026-12-23."
    },
    {
     "title": "AWS Billing: activating user-defined cost allocation tags",
     "url": "https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/activating-tags.html",
     "why": "Management account activation, 24 hours, case-sensitive keys. Read 2026-12-23."
    },
    {
     "title": "AWS Billing: managing cost categories",
     "url": "https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/manage-cost-categories.html",
     "why": "Rule types, Is absent, default value, effective from the start of the month. Read 2026-12-23."
    },
    {
     "title": "AWS Data Exports: understanding split cost allocation data",
     "url": "https://docs.aws.amazon.com/cur/latest/userguide/split-cost-allocation-data.html",
     "why": "EKS, ECS and PCS pod costs from amortized instance cost; how to turn it on. Read 2026-12-23."
    },
    {
     "title": "Savings Plans types",
     "url": "https://docs.aws.amazon.com/savingsplans/latest/userguide/plan-types.html",
     "why": "Compute, EC2 Instance, Database and SageMaker AI plans and their discounts. Read 2026-12-23."
    },
    {
     "title": "How Savings Plans apply to your AWS usage",
     "url": "https://docs.aws.amazon.com/savingsplans/latest/userguide/sp-applying.html",
     "why": "Order of application, sharing, hourly commitment not carried over. Read 2026-12-23."
    },
    {
     "title": "FinOps Foundation KPI: percentage of costs associated with untagged cloud resources",
     "url": "https://www.finops.org/wg/percentage-of-costs-associated-with-untagged-csp-cloud-resources/",
     "why": "Untagged cost KPI and the under 10 percent first goal (page updated 2026-03-17). Read 2026-12-23."
    },
    {
     "title": "FinOps Framework: Invoicing and Chargeback",
     "url": "https://www.finops.org/framework/capabilities/invoicing-chargeback/",
     "why": "Showback and chargeback, invoice timing of 3 to 12 days, estimates and journal entries. Read 2026-12-23."
    },
    {
     "title": "FinOps Framework: Rate Optimization",
     "url": "https://www.finops.org/framework/capabilities/rate-optimization/",
     "why": "Commitment utilization, 9-month break-even, effective savings rate. Read 2026-12-23."
    },
    {
     "title": "OpenCost specification",
     "url": "https://www.opencost.io/docs/specification",
     "why": "max(request, usage), idle cost, ways to spread shared cost. Read 2026-12-23."
    },
    {
     "title": "Backblaze B2 cloud storage pricing",
     "url": "https://www.backblaze.com/cloud-storage/pricing",
     "why": "$6.95 per TB a month, egress free up to three times data stored, CDN partners. Read 2026-12-23."
    }
   ]
  },
  {
   "id": "ginf-objstore",
   "title": "Object storage outside AWS: S3-compatible services and MinIO",
   "roles": [
    "solutions",
    "data-ai",
    "support"
   ],
   "topics": [
    "aws-core",
    "web"
   ],
   "imp": {
    "solutions": "more",
    "data-ai": "more",
    "support": "less"
   },
   "order": 75,
   "from": "research/49-gaps-infra-2026-12-23.md#objstore",
   "sub": "How to point the AWS SDK and CLI at Backblaze B2 and other S3-compatible stores, what breaks, how to test it fast, and when a team runs MinIO on premises, for the Backblaze solutions and FreeWheel data interviews.",
   "when": "About 14 minutes",
   "blocks": [
    {
     "part": "short",
     "h": "Short answer",
     "tier": "more",
     "ask": "A customer wants to move from Amazon S3 to Backblaze B2, or keep data on premises in MinIO. How do they point their code at it, and what might break?",
     "p": "An S3-compatible service speaks the Amazon S3 API at its own address, so the same SDK and CLI work once you change the endpoint URL, the keys and usually the region. What breaks is what the service leaves out, such as object tagging on Backblaze B2, and headers newer than the service, such as the checksums current AWS SDKs send by default. MinIO offers the same API on a company's own servers."
    },
    {
     "part": "points",
     "h": "Key points",
     "tier": "more",
     "ul": [
      "**Point the client.** Set the endpoint (`endpoint_url` in boto3, `--endpoint-url` in the CLI, or `AWS_ENDPOINT_URL_S3`), use the service's own keys, and set the region its endpoint names. A B2 endpoint looks like `https://s3.us-west-004.backblazeb2.com`, region `us-west-004`.",
      "**Keys differ.** In B2 the application key ID goes where the access key ID goes, and the application key where the secret goes. The master application key does not work with the S3 API, and a key limited to one bucket also needs `listAllBucketNames` to work with SDKs and integrations.",
      "**Partial APIs.** B2 does not support object tagging, IAM roles, website hosting or browser POST uploads, and its ACLs are only private or public-read per bucket. Its S3 lifecycle rules, added in December 2025, cannot change storage class.",
      "**Newer headers.** Since their releases of December 2024 and January 2025 (boto3 1.36.0 for Python), AWS SDKs add a CRC checksum to uploads and check downloads by default. A store that does not understand them rejects the request; `request_checksum_calculation` and `response_checksum_validation` set to `when_required` turn the optional ones off.",
      "**Money and place.** Compare egress (download) and request charges, not only the price per terabyte: Amazon S3 bills data sent out to the internet, and Cloudflare R2 bills no egress. MinIO runs the same API on your own servers, for data that must stay on site."
     ]
    },
    {
     "part": "who",
     "p": "Who needs this. Solutions engineer: More important, Backblaze Solutions Engineer: the posting sells B2 as S3-compatible object storage and asks for experience with object storage or the S3 API. Data and AI: More important, FreeWheel Data Engineer 2: the posting lists choosing storage on premises (minIO) or in the cloud (AWS S3) by data sensitivity and access needs. Cloud support: Less important, Fits cloud support, but no open support posting names S3-compatible storage; Amazon S3 itself is in \"Hosting a web app on AWS\"."
    },
    {
     "part": "followups",
     "h": "Follow-up questions",
     "tier": "more",
     "ul": [
      "**How do you test a new S3-compatible store in ten minutes?** Run the app's own calls: list, put, head, get, a large multipart copy, a presigned URL, delete. Then test extras such as lifecycle or tagging, and read every error body.",
      "**Path-style or virtual-hosted-style?** Virtual-hosted puts the bucket in the host name, path-style in the path. B2 accepts both. Use path style when DNS or the certificate does not cover the bucket's host name.",
      "**Does B2 support Object Lock through the S3 API?** Yes: compliance and governance modes, retention periods, legal hold and default bucket retention. For an existing bucket, send `x-amz-bucket-object-lock-token` with value 1 on Put Object Lock Configuration.",
      "**Why does a delete leave data behind on B2?** B2 buckets are versioned by default, so a delete by name only adds a delete marker, and every version stays. A lifecycle rule with noncurrent version expiration cleans them up.",
      "**What does an error from an S3-compatible store look like?** Like one from S3: a 4xx status and an XML body with a `Code` and `Message`, such as `NoSuchBucket`. boto3 raises `ClientError`; read `e.response['Error']['Code']`."
     ]
    },
    {
     "part": "trap",
     "h": "Trap",
     "tier": "more",
     "trap": "**S3-compatible means every S3 feature works.** It means the common calls work. Each vendor lists what it leaves out: B2 does not support object tagging or website configuration, and Cloudflare R2 does not implement the bucket policy calls."
    },
    {
     "part": "trap",
     "h": "Trap",
     "tier": "more",
     "trap": "**Use the master key; it can do everything.** B2's master application key does not work with the S3 API at all. Create an application key, limited to the bucket and prefix the app needs."
    },
    {
     "part": "trap",
     "h": "Trap",
     "tier": "more",
     "trap": "**Uploads broke after the SDK upgrade, so pin the old version forever.** The new SDK sends default checksums. Set `when_required` for that store, or upgrade the store, and keep getting SDK security fixes."
    },
    {
     "part": "trap",
     "h": "Trap",
     "tier": "more",
     "trap": "**Download the latest MinIO binary and run it; it stays patched.** As of December 2026 the community binaries get no updates and the repository is archived, so a source build gets no new fixes either. Plan for AIStor."
    },
    {
     "part": "deep",
     "h": "Deep dive: what it is",
     "tier": "more",
     "p": "Object storage keeps files as objects in buckets and serves them over HTTP. Many services besides Amazon S3 accept the S3 API at their own address: Backblaze B2, Cloudflare R2, Wasabi, Google Cloud Storage through its XML API, Ceph's Object Gateway, and MinIO, which a company runs itself. AWS SDKs and the CLI work with them because each request is an HTTP request signed with Signature Version 4 (SigV4: a signature over the request made from the secret key, the date, the region and the service name), and the SDKs let you replace the endpoint."
    },
    {
     "part": "deep",
     "h": "Deep dive: why the job needs it",
     "tier": "more",
     "p": "The Backblaze Solutions Engineer posting sells B2 as S3-compatible object storage with predictable pricing, free egress and no lock-in, and asks for experience with object storage or the S3 API. Its card expects the principal solutions architect round to ask, by inference from the posting, what multipart uploads, presigned URLs, lifecycle rules and egress mean for a customer moving off AWS S3. The FreeWheel Data Engineer 2 posting lists choosing storage on premises (minIO, Teradata) or in the cloud (AWS S3, Redshift) by data sensitivity and access needs. Support roles meet Amazon S3 itself in \"Hosting a web app on AWS\"; this section is the part outside AWS."
    },
    {
     "part": "deep",
     "h": "Deep dive: how it works, step by step",
     "tier": "more",
     "ol": [
      "**Find the endpoint and region.** A B2 bucket shows its endpoint, such as `s3.us-west-004.backblazeb2.com`, where `us-west-004` is the region; a B2 account lives in one region. R2 uses `https://ACCOUNT_ID.r2.cloudflarestorage.com` with region `auto`, Wasabi has one service URL per region, and Google Cloud Storage uses `https://storage.googleapis.com` with HMAC keys.",
      "**Make a key.** In B2, create an application key, not the master key, limited to a bucket, a file name prefix, read or write, and an expiry if you like. The key ID goes where the AWS access key ID goes, and the key where the secret goes. B2 shows the key only once.",
      "**Set the endpoint in one place.** For one command, pass `--endpoint-url`. For every S3 call of a profile, put `endpoint_url` under a `services` section of the AWS config file, or set `AWS_ENDPOINT_URL_S3`; boto3 reads these from version 1.28.0. In code, pass `endpoint_url` to `boto3.client`, which wins over the config file.",
      "**Choose the addressing style if needed.** Virtual-hosted style puts the bucket in the host name, path style in the path. boto3's default, `auto`, tries virtual and falls back to path if necessary; set `addressing_style` to `path` for a store whose DNS does not resolve bucket names as host names.",
      "**Run a smoke test.** List buckets; put, head, get and delete a small object; copy a file larger than the CLI's `multipart_threshold` to test multipart upload; make a presigned URL. Then test each extra the app relies on: lifecycle rules, Object Lock, CORS, versioning, tagging.",
      "**Read the error body.** A refused call returns an HTTP 4xx status and an XML body with `Code` and `Message`. boto3 raises `ClientError`, with the code in `e.response['Error']['Code']` and the status in `e.response['ResponseMetadata']['HTTPStatusCode']`.",
      "**Turn off what the store lacks.** If uploads fail on a checksum header, set `request_checksum_calculation` and `response_checksum_validation` to `when_required` (config file, the environment variables `AWS_REQUEST_CHECKSUM_CALCULATION` and `AWS_RESPONSE_CHECKSUM_VALIDATION`, or botocore `Config`). If a feature is missing, change the app."
     ]
    },
    {
     "part": "deep",
     "h": "Deep dive: a worked example, boto3 and the AWS CLI pointed at Backblaze B2",
     "tier": "more",
     "p": "A customer moves a nightly export from Amazon S3 to B2. They create an application key limited to the bucket `nightly-export`, with Allow List All Bucket Names on, and note its endpoint, `https://s3.us-west-004.backblazeb2.com`. The CLI check is one line: `aws s3 ls` with a profile that holds the B2 key and the endpoint. In Python they pass `endpoint_url`, the region from the endpoint, and the key from environment variables. The first run fails on one call only. The old code tags each upload with `Tagging='team=data'`, which boto3 sends as the `x-amz-tagging` header, and Backblaze documents that B2 rejects that header on Put Object and Copy Object, because it does not support object tagging. boto3 raises `ClientError` carrying B2's status, code and message; every other call works. The fix is in the app: drop the tag and put the label in the key prefix, `team=data/2026-12-23.csv`, which a lifecycle rule can also match. The script also pins the checksum settings to `when_required`. As of December 2026, Backblaze's SDK guides (updated July 2025) carry no checksum warning and its API reference (December 2025) documents the checksum headers, but no Backblaze page found says when that support arrived; the setting is a safe fallback until a test with the customer's own SDK version passes without it."
    },
    {
     "part": "deep",
     "code": "# AWS CLI: a named profile that holds the B2 application key\naws configure --profile b2\n#   AWS Access Key ID:     the B2 keyID\n#   AWS Secret Access Key: the B2 applicationKey\naws s3 ls --profile b2 --endpoint-url https://s3.us-west-004.backblazeb2.com\n\n# ~/.aws/config: the endpoint once, for S3 calls of this profile only\n[profile b2]\nservices = b2-s3\nrequest_checksum_calculation = when_required\nresponse_checksum_validation = when_required\n[services b2-s3]\ns3 =\n  endpoint_url = https://s3.us-west-004.backblazeb2.com\n\n# Python: boto3 1.36.0 or later, the release with the checksum settings\nimport os\nimport boto3\nfrom botocore.config import Config\nfrom botocore.exceptions import ClientError\n\ns3 = boto3.client(\n    \"s3\",\n    endpoint_url=\"https://s3.us-west-004.backblazeb2.com\",\n    region_name=\"us-west-004\",\n    aws_access_key_id=os.environ[\"B2_KEY_ID\"],\n    aws_secret_access_key=os.environ[\"B2_APP_KEY\"],\n    config=Config(\n        request_checksum_calculation=\"when_required\",\n        response_checksum_validation=\"when_required\",\n    ),\n)\ntry:\n    s3.put_object(Bucket=\"nightly-export\", Key=\"2026-12-23.csv\",\n                  Body=b\"id,total\\n1,20\\n\", Tagging=\"team=data\")\nexcept ClientError as e:\n    print(e.response[\"ResponseMetadata\"][\"HTTPStatusCode\"],\n          e.response[\"Error\"][\"Code\"], e.response[\"Error\"][\"Message\"])\n\n# The fix: no tag header; the label goes into the key prefix\ns3.put_object(Bucket=\"nightly-export\", Key=\"team=data/2026-12-23.csv\",\n              Body=b\"id,total\\n1,20\\n\")"
    },
    {
     "part": "deep",
     "h": "Deep dive: common mistakes",
     "tier": "more",
     "ul": [
      "Testing with a different SDK than the customer's. Defaults differ by SDK and version, such as the checksum algorithm, so test with their version and settings.",
      "Reading only the HTTP status. The XML `Code` and `Message` say whether the key, the signature or a missing feature is the problem.",
      "Copying lifecycle rules from AWS as they are. B2 answers storage class transitions, fixed dates, tag or size filters and disabled rules with 400 Bad Request and the code `NotSupported`; rewrite them as rules by days and prefix, and pair each `Expiration` rule with an `ExpiredObjectDeleteMarker` rule for the same prefix.",
      "Pricing only the storage. A data set downloaded many times a month can cost more in egress than in storage on a service that bills egress.",
      "Planning MinIO with low parity to save space. MinIO's AIStor docs say production needs parity EC:3 or higher."
     ]
    },
    {
     "part": "deep",
     "h": "Amazon S3 against Backblaze B2",
     "tier": "more",
     "table": {
      "head": [
       "Area",
       "Amazon S3",
       "Backblaze B2 (S3-compatible API)"
      ],
      "rows": [
       [
        "Address",
        "`s3.REGION.amazonaws.com`",
        "`s3.REGION.backblazeb2.com`, HTTPS only; one region per account"
       ],
       [
        "Keys",
        "IAM users and roles",
        "Application keys; no IAM roles; the master key is refused"
       ],
       [
        "Signing",
        "SigV4",
        "SigV4 only; v2 signatures are not supported"
       ],
       [
        "Access control",
        "Bucket policies, ACLs, IAM",
        "Bucket ACL private or public-read only; objects inherit it, and another object ACL gets 403"
       ],
       [
        "Versioning",
        "Off until you turn it on",
        "On by default; a delete by name only adds a delete marker"
       ],
       [
        "Lifecycle",
        "Expiry and storage class transitions",
        "Since December 2025: expiry by days, noncurrent versions, unfinished uploads; no transitions or dates"
       ],
       [
        "Tagging, website",
        "Supported",
        "Not supported; `x-amz-tagging` is rejected on Put and Copy Object"
       ],
       [
        "Encryption",
        "SSE-S3 by default; SSE-KMS, DSSE-KMS; SSE-C, off on new buckets since April 2026",
        "SSE-B2 and SSE-C; no SSE-KMS"
       ]
      ]
     }
    },
    {
     "part": "deep",
     "h": "The default checksum change, as of December 2026",
     "tier": "more",
     "ul": [
      "AWS turned on CRC-based checksums by default in its SDKs and the CLI: each upload carries a checksum that Amazon S3 checks before it stores the object, and downloads are checked against the stored one. SDK versions from before December 2024 do not do this.",
      "boto3 1.36.0 made it the default for Python (announced January 16, 2025). The default algorithm is CRC32 for boto3 and most SDKs, and CRC64NVME for AWS CLI v2. The announcement warned that new defaults may arrive before third-party S3 services support them.",
      "The switch: `request_checksum_calculation` and `response_checksum_validation` in the config file, or `AWS_REQUEST_CHECKSUM_CALCULATION` and `AWS_RESPONSE_CHECKSUM_VALIDATION`. The default is `WHEN_SUPPORTED`; `WHEN_REQUIRED` adds a checksum only when the operation requires one.",
      "Backblaze B2: the SDK guides, updated July 2025, carry no checksum caveat, and the Put Lifecycle Configuration reference of December 2025 documents `x-amz-sdk-checksum-algorithm` with CRC32, CRC32C, SHA1, SHA256 and CRC64NVME. No Backblaze page found says when support arrived, so test with the customer's SDK version.",
      "Cloudflare R2 lists CRC64NVME only as a full-object checksum and marks the checksum headers of some bucket calls as not implemented (page of November 2026)."
     ]
    },
    {
     "part": "deep",
     "h": "A ten-minute smoke test with the AWS CLI",
     "tier": "more",
     "code": "E=https://s3.us-west-004.backblazeb2.com\naws s3api list-buckets --profile b2 --endpoint-url \"$E\"\naws s3 cp ./small.txt s3://nightly-export/smoke/small.txt --profile b2 --endpoint-url \"$E\"\naws s3api head-object --bucket nightly-export --key smoke/small.txt --profile b2 --endpoint-url \"$E\"\naws s3 cp ./big.bin s3://nightly-export/smoke/big.bin --profile b2 --endpoint-url \"$E\"\naws s3 cp s3://nightly-export/smoke/small.txt ./back.txt --profile b2 --endpoint-url \"$E\"\naws s3 presign s3://nightly-export/smoke/small.txt --profile b2 --endpoint-url \"$E\"\naws s3api get-bucket-versioning --bucket nightly-export --profile b2 --endpoint-url \"$E\"\n# B2 buckets are versioned: this only adds delete markers, every version stays\naws s3 rm s3://nightly-export/smoke/ --recursive --profile b2 --endpoint-url \"$E\""
    },
    {
     "part": "deep",
     "h": "Other S3-compatible services in one line",
     "tier": "less",
     "table": {
      "head": [
       "Service",
       "Where it runs",
       "From its own docs"
      ],
      "rows": [
       [
        "Cloudflare R2",
        "Cloudflare",
        "Endpoint `https://ACCOUNT_ID.r2.cloudflarestorage.com`, region `auto`; no egress charges; no tagging, bucket policy or website calls"
       ],
       [
        "Wasabi",
        "Wasabi's regions",
        "Calls itself 100% bit-compatible with S3; one service URL per region, which must match the bucket's region"
       ],
       [
        "Google Cloud Storage",
        "Google Cloud",
        "Its XML API works with some S3 tools: endpoint `https://storage.googleapis.com` and HMAC keys"
       ],
       [
        "Ceph Object Gateway",
        "Your own servers",
        "An API compatible with the basic data access model of S3"
       ],
       [
        "MinIO",
        "Your own servers",
        "S3 API compatible, GNU AGPL v3; community repository archived in April 2026"
       ]
      ]
     }
    },
    {
     "part": "deep",
     "h": "MinIO on premises, as of December 2026",
     "tier": "more",
     "p": "MinIO is an S3-compatible object store that a company runs on its own servers, under the GNU AGPL v3 license. It groups drives into erasure sets of 2 to 16 drives and splits each object into data and parity shards with Reed-Solomon erasure coding, so lost shards can be rebuilt from the rest, like RAID spread over many servers. With 16 drives at EC:4, the default in MinIO's table, each object becomes 12 data and 4 parity shards: 4 drives can fail and reads still work, and 75% of the raw space is usable. MinIO's current docs, written for AIStor, say production needs parity EC:3 or higher. Recent changes matter for any plan: the README says the community edition is distributed as source code only and the old prebuilt binaries get no updates, and the GitHub repository was archived on April 25, 2026, with a note that it is no longer maintained. It points to AIStor Free, a standalone edition under a free license, and AIStor Enterprise, the distributed edition with commercial support. A team that picks the community edition today builds it from source and gets no more fixes from MinIO; the other path is AIStor. FreeWheel's posting puts minIO next to Teradata as the on-premises choice for sensitive data."
    },
    {
     "part": "deep",
     "h": "Egress and request charges, in principle",
     "tier": "less",
     "p": "Amazon S3 bills storage, requests and data retrievals, and data transfer, including data sent out to the internet beyond a free 100 GB a month across AWS services. Cloudflare R2 bills storage and two classes of operations, and nothing for egress. Cloud cost: allocation, commitments and egress works out a B2 against S3 egress bill, and Cloud, data centers and chips a whole B2 bill. For a customer, model the whole month: terabytes stored, requests, and terabytes downloaded, because a data set read many times can cost more in egress than in storage."
    }
   ],
   "check": [
    {
     "q": "Which settings point an S3 client at another service?",
     "a": "The endpoint URL, the service's own keys, and usually the region that the endpoint names."
    },
    {
     "q": "You delete a file by name on B2, but the storage bill does not fall. Why?",
     "a": "The delete only added a delete marker, so every version is still stored. Add a lifecycle rule that expires noncurrent versions."
    },
    {
     "q": "Uploads to an older S3-compatible store fail after a boto3 upgrade. What do you change?",
     "a": "Set `request_checksum_calculation` and `response_checksum_validation` to `when_required`. Newer SDKs add a CRC checksum by default, and the store may reject it."
    }
   ],
   "sources": [
    {
     "title": "Backblaze: Introduction to the S3-Compatible API",
     "url": "https://www.backblaze.com/apidocs/introduction-to-the-s3-compatible-api",
     "why": "Endpoint form, one region per account, master key refused, differences from S3, error format (updated December 11, 2025). Read 2026-12-23."
    },
    {
     "title": "Backblaze: S3-Compatible API",
     "url": "https://www.backblaze.com/docs/cloud-storage-s3-compatible-api",
     "why": "Unsupported features, ACLs, the rejected x-amz-tagging header (updated December 10, 2025). Read 2026-12-23."
    },
    {
     "title": "Backblaze: Call the S3-Compatible API",
     "url": "https://www.backblaze.com/docs/cloud-storage-call-the-s3-compatible-api",
     "why": "HTTPS only, both URL styles, v4 signatures only. Read 2026-12-23."
    },
    {
     "title": "Backblaze: Use the AWS CLI with Backblaze B2",
     "url": "https://www.backblaze.com/docs/cloud-storage-use-the-aws-cli-with-backblaze-b2",
     "why": "CLI profile, services section and endpoint, presigned URLs (updated July 15, 2026). Read 2026-12-23."
    },
    {
     "title": "Backblaze: S3 Put Lifecycle Configuration",
     "url": "https://www.backblaze.com/apidocs/s3-put-lifecycle-configuration",
     "why": "Supported and refused lifecycle features, and the checksum header it documents (updated December 11, 2025). Read 2026-12-23."
    },
    {
     "title": "AWS SDKs and Tools: Data Integrity Protections for Amazon S3",
     "url": "https://docs.aws.amazon.com/sdkref/latest/guide/feature-dataintegrity.html",
     "why": "Default checksums, settings and default algorithm per SDK. Read 2026-12-23."
    },
    {
     "title": "boto3: Announcement, S3 default integrity change",
     "url": "https://github.com/boto/boto3/issues/4392",
     "why": "boto3 1.36.0 made checksums the default; the warning about third-party services (January 16, 2025). Read 2026-12-23."
    },
    {
     "title": "AWS SDKs and Tools: Service-specific endpoints",
     "url": "https://docs.aws.amazon.com/sdkref/latest/guide/feature-ss-endpoints.html",
     "why": "endpoint_url, AWS_ENDPOINT_URL_S3 and the services section. Read 2026-12-23."
    },
    {
     "title": "Amazon S3: Virtual hosting of general purpose buckets",
     "url": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/VirtualHosting.html",
     "why": "Path style and virtual-hosted style; wildcard certificates and dots. Read 2026-12-23."
    },
    {
     "title": "MinIO repository and README",
     "url": "https://github.com/minio/minio",
     "why": "S3 compatible, AGPL v3, source-only distribution, archived April 25, 2026, AIStor editions. Read 2026-12-23."
    },
    {
     "title": "MinIO AIStor: Erasure coding",
     "url": "https://docs.min.io/aistor/operations/core-concepts/erasure-coding/",
     "why": "Erasure sets of 2 to 16 drives, data and parity shards, the parity table, EC:3 or higher in production. Read 2026-12-23."
    },
    {
     "title": "Cloudflare R2: S3 API compatibility",
     "url": "https://developers.cloudflare.com/r2/api/s3/api/",
     "why": "Region auto, endpoint form, unimplemented calls, checksum support (modified November 10, 2026). Read 2026-12-23."
    }
   ]
  },
  {
   "id": "ginf-distsql",
   "title": "Distributed SQL internals: shards, Raft, distributed plans and clocks",
   "roles": [
    "support",
    "data-ai"
   ],
   "topics": [
    "databases",
    "sql"
   ],
   "imp": {
    "support": "more",
    "data-ai": "less"
   },
   "order": 75,
   "from": "research/49-gaps-infra-2026-12-23.md#distsql",
   "sub": "How YugabyteDB and SingleStore split a table over many servers, keep the copies in step, plan a query across nodes and depend on clocks, for the Yugabyte and SingleStore support engineer interviews.",
   "when": "About 15 minutes",
   "blocks": [
    {
     "part": "short",
     "h": "Short answer",
     "tier": "more",
     "ask": "How does a distributed SQL database store a table, keep the copies in step, and run a query across servers?",
     "p": "A distributed SQL database splits each table into pieces, called tablets in YugabyteDB and partitions in SingleStore, by hashing or ordering a key, and spreads them over servers. YugabyteDB keeps the copies in step with Raft: a write counts once a majority has stored it. A query is fast when it touches one piece, and slow when a join must move rows. Clocks matter, because every read must know which writes came first."
    },
    {
     "part": "points",
     "h": "Key points",
     "tier": "more",
     "ul": [
      "**Sharding.** Hash sharding spreads rows evenly, but a range query must ask every tablet. Range sharding keeps rows in key order, so a key that only grows, such as a timestamp, sends every new write to the last tablet.",
      "**Raft per tablet.** The copies of a tablet form a Raft group with one leader. A write is applied once a majority has stored it, so 3 copies survive 1 lost server or zone, and 5 copies survive 2.",
      "**Distributed plans.** A join on the shard keys of both tables runs locally on each server. Any other join moves rows first; a SingleStore plan shows it as `Repartition` (hash the rows again and send them to other servers) or `Broadcast` (send a whole table to every server).",
      "**Clocks.** YugabyteDB orders writes with hybrid logical clocks and assumes no two servers differ by more than `max_clock_skew_usec`, 500 ms by default. It shuts down a server whose skew is larger, and a read near that window can fail with `Restart read required`.",
      "**Across regions.** One cluster stretched over regions copies synchronously: nothing committed is lost, but every write waits for a far majority. xCluster copies between two clusters asynchronously: writes stay fast, but changes not yet copied are lost in a disaster."
     ]
    },
    {
     "part": "who",
     "p": "Who needs this. Cloud support: More important, Yugabyte Technical Support Engineer: the posting promises live cases with distributed systems behaving unexpectedly and replication lag climbing. SingleStore Support Engineer: the posting asks you to dig into database internals and diagnose SQL query behavior. Both cards expect technical troubleshooting rounds. Data and AI: Less important, Fits data engineering and design rounds, but no open data or AI posting names a distributed SQL database; FreeWheel names MySQL and PostgreSQL."
    },
    {
     "part": "followups",
     "h": "Follow-up questions",
     "tier": "more",
     "ul": [
      "**One zone fails in a 3-zone YugabyteDB cluster with replication factor 3. What happens?** The two copies left are still a majority of 3, so they elect a new leader in about 3 seconds. Work goes on, but one more failure would stop writes.",
      "**Why can't every read go to the nearest copy?** Only the leader is sure to hold every committed write. Follower reads work in read-only transactions and return data as of `yb_follower_read_staleness_ms` ago, 30 seconds by default.",
      "**How do you find the slow step in a SingleStore query?** `EXPLAIN` shows the plan; `PROFILE` runs the query and `SHOW PROFILE` adds actual rows and time. Look for `Repartition`, `Broadcast`, and estimates far from the actual rows.",
      "**How do you check a SingleStore table for skew?** Compare the row counts per partition in `INFORMATION_SCHEMA.TABLE_STATISTICS`. SingleStore says skew under 10% should not hurt much. The fix is a better shard key: a new table and a reload.",
      "**Which YugabyteDB tool shows where each tablet's leader is?** `yb-admin list_tablets` prints each tablet with its leader's address. It lists 10 tablets unless you give a number, where 0 means all, and `include_followers` adds the other copies."
     ]
    },
    {
     "part": "trap",
     "h": "Trap",
     "tier": "more",
     "trap": "**Use replication factor 4 for more safety than 3.** Raft needs a majority. With 4 copies, 3 must agree, so it still survives only 1 failure, like 3 copies. Use 5 copies to survive 2."
    },
    {
     "part": "trap",
     "h": "Trap",
     "tier": "more",
     "trap": "**Raise `max_clock_skew_usec` when you see `Restart read required`.** A bigger value widens the window of writes whose order is unclear, so more reads land in it. Fix time sync with chrony, and let the app retry the transaction."
    },
    {
     "part": "trap",
     "h": "Trap",
     "tier": "more",
     "trap": "**The join is slow, so add an index on the join column.** The cost is often rows moving between servers. A shard key that matches the join, or a reference table, removes that. An index only speeds each server's work."
    },
    {
     "part": "trap",
     "h": "Trap",
     "tier": "more",
     "trap": "**xCluster gives zero data loss, like a stretched cluster.** xCluster is asynchronous, so a disaster loses the changes not yet copied, usually under a second of lag. Only a stretched cluster waits for other regions before it answers."
    },
    {
     "part": "deep",
     "h": "Deep dive: what it is",
     "tier": "more",
     "p": "Distributed SQL is a SQL database whose tables are split into pieces stored on many servers, with several copies of each piece, while clients still see one database. YugabyteDB has two query layers: YSQL, which reuses a fork of the PostgreSQL query layer (based on PostgreSQL 15 since v2025.1), and YCQL, which has its roots in the Cassandra Query Language. Both store rows in DocDB, a document store built on RocksDB. YB-Master servers keep the catalog (which tables and tablets exist) and run background tasks; YB-TServers hold the tablets and serve reads and writes. SingleStore splits the work between aggregators, which take queries, plan them and combine the results, and leaf nodes, which store the partitions and do most of the work."
    },
    {
     "part": "deep",
     "h": "Deep dive: why the job needs it",
     "tier": "more",
     "p": "Two open support applications test this directly. The Yugabyte Technical Support Engineer posting promises live cases with distributed systems behaving unexpectedly and replication lag climbing, and asks you to trace replication issues to the root cause; its card expects one or two troubleshooting rounds with logs, SQL and replication. The SingleStore Support Engineer posting asks you to dig into database internals and diagnose SQL query behavior, and its card reports technical rounds on databases, Linux, performance and distributed systems. A data engineer meets the same ideas in design rounds, but no open data posting names a distributed SQL database."
    },
    {
     "part": "deep",
     "h": "Deep dive: how it works, step by step",
     "tier": "more",
     "ol": [
      "**A key picks the piece.** YugabyteDB hashes the hash columns of the primary key into a 2-byte space (0x0000 to 0xFFFF), so a hash-sharded table has at most 64K tablets; a range-sharded table keeps key order and starts with one tablet. SingleStore hashes the shard key to pick a partition.",
      "**Pieces split as they grow.** YugabyteDB splits tablets on its own: over 128 MiB while a table has under 1 tablet per server, over 10 GiB up to 24 per server, and over 100 GiB after that. You can also presplit or run `yb-admin split_tablet`.",
      "**Copies form a Raft group.** A tablet has one copy (a peer) per replication factor, and the peers form a Raft group (Raft: servers agree on one ordered log of changes, and a majority decides). One peer leads; the others follow.",
      "**A write needs a majority.** The leader appends the write to its log and sends it to the followers; once a majority has stored it, the write is applied and the client gets its answer. Heartbeats go out every 500 ms; after 6 missed ones (3 seconds) a follower calls an election.",
      "**Leases keep reads honest.** A leader lease (2 seconds by default) is a period in which only one leader may serve. A new leader waits until any old lease has run out, so an old leader cut off by the network cannot answer with stale data.",
      "**Time orders the versions.** Each server keeps a hybrid logical clock (HLC: physical time plus a counter, passed along on every message), and every row version carries its hybrid timestamp. A read at time T cannot tell whether a write stamped between T and T plus the maximum skew came first.",
      "**Transactions across tablets.** A transaction writes provisional records (invisible drafts, kept in a separate store called IntentsDB) to every tablet it touches, and a transaction status tablet records pending, committed or aborted. At commit the drafts become normal rows with the commit time.",
      "**Plans span servers.** A filter on the whole shard key goes to one tablet or partition. A join on columns that are not the shard keys of both tables first moves rows over the network, and that move is usually the slow step."
     ]
    },
    {
     "part": "deep",
     "h": "Deep dive: a worked example, a slow join in SingleStore, read from its plan",
     "tier": "more",
     "p": "Take the sample tables from SingleStore's query plan docs: `t`, a small rowstore table with primary key `id`, and `ct`, a columnstore table with shard key `a`. Read `t` as customers and `ct` as orders, where `a` is the order and `b` the customer who placed it. The report joins them on the customer, `t.id = ct.b`. Read the plan from the bottom: SingleStore scans `ct`, then `Repartition ... shard_key:[b_2]` hashes every order again on the customer column and sends it to the leaf that holds that customer, because orders are stored by order. Then each leaf joins, and `Gather` brings the results to the aggregator. When the join column is not `t`'s key either (`t.b = ct.b`), the optimizer broadcasts the small `t` to every leaf instead. Fixes, cheapest first. One: profile the query; if `est_rows` and `actual_rows` are far apart, run `ANALYZE TABLE` and profile again. In SingleStore's own PROFILE example, fresh statistics turned a nested loop join over a broadcast into a hash join. Two: if customers is small and rarely changes, make it a reference table, so every leaf already holds every customer. Three: if both tables are large and the join runs all day, shard orders by customer (`SHARD KEY(b)`), so the join runs locally, like the documented self-join on `a` that shows a `MergeJoin` with no data movement. A shard key cannot be changed in place, so this means a new table and a reload, and lookups by order id no longer go to one partition."
    },
    {
     "part": "deep",
     "code": "-- SingleStore's own sample tables (query plan docs)\nCREATE ROWSTORE TABLE t(id INT PRIMARY KEY, a INT, b INT, KEY(a));\nCREATE TABLE ct(a INT, b INT, SORT KEY(a), SHARD KEY(a));\n\n-- 1. Join on t's key and a column of ct that is not ct's shard key\nEXPLAIN SELECT * FROM t,ct WHERE t.id = ct.b;\nProject [t.id, t.a, t.b, r0.a_1, r0.b_2]\nGather partitions:all est_rows:1\nProject [t.id, t.a, t.b, r0.a_1, r0.b_2] est_rows:1 est_select_cost:3\nNestedLoopJoin\n|---IndexSeek db1.t, PRIMARY KEY (id) scan:[id = r0.b_2] est_table_rows:1 est_filtered:1\nTableScan r0 storage:list stream:no\nRepartition [ct.a AS a_1, ct.b AS b_2] AS r0 shard_key:[b_2] est_rows:1\nColumnStoreScan db1.ct, KEY a (a) USING CLUSTERED COLUMNSTORE est_table_rows:1 est_filtered:1\n\n-- 2. No shard key in the join: the small side goes to every leaf\nEXPLAIN SELECT * FROM t, ct WHERE t.b = ct.b;   (part)\nHashJoin [r1.b = ct.b]\n|---Broadcast [t.id, t.a, t.b] AS r1 est_rows:1\n\n-- 3. Shard key on both sides: local, no data movement\nEXPLAIN SELECT * FROM ct t1, ct t2 WHERE t1.a = t2.a;   (part)\nMergeJoin condition:[t2.a = t1.a]\n\n-- Fixes, cheapest first\nANALYZE TABLE ct;\nPROFILE SELECT * FROM t,ct WHERE t.id = ct.b;\nSHOW PROFILE;\nCREATE REFERENCE TABLE customers_ref(id INT PRIMARY KEY, a INT, b INT);\nCREATE TABLE ct_by_customer(a INT, b INT, SORT KEY(a), SHARD KEY(b));\nINSERT INTO ct_by_customer SELECT a, b FROM ct;"
    },
    {
     "part": "deep",
     "h": "Deep dive: common mistakes",
     "tier": "more",
     "ul": [
      "Taking the primary key as the shard key out of habit. Pick the column the large joins and filters use, with many distinct values, so the rows spread evenly.",
      "Reading a distributed plan from the top. The top operator runs last; start at the bottom scans and find the first `Repartition` or `Broadcast`.",
      "Trusting the estimates. When `est_rows` and `actual_rows` differ a lot, run `ANALYZE TABLE` before you redesign anything.",
      "Treating clock sync as someone else's job. In YugabyteDB a drifting clock shuts the server down and causes read restarts; check `chronyc tracking` on every server.",
      "Calling xCluster zero data loss. It is asynchronous, so the data you can lose is the replication lag."
     ]
    },
    {
     "part": "deep",
     "h": "What survives, by replication factor (YugabyteDB)",
     "tier": "more",
     "table": {
      "head": [
       "Copies (RF)",
       "Must agree",
       "Failures survived",
       "Note"
      ],
      "rows": [
       [
        "3",
        "2",
        "1 server, zone or region",
        "The usual choice"
       ],
       [
        "4",
        "3",
        "1",
        "No safer than 3"
       ],
       [
        "5",
        "3",
        "2",
        "Needs 5 fault domains (servers, zones or regions)"
       ]
      ]
     }
    },
    {
     "part": "deep",
     "h": "Clocks, skew and the read restart error",
     "tier": "more",
     "p": "YugabyteDB expects every pair of servers to differ by at most `max_clock_skew_usec`, 500 ms by default, and shuts down a YB-TServer or YB-Master that detects more. Its docs prefer chrony pointed at the cloud provider's own time service, and support ClockBound (a service that reports a bound on the clock's error) on AWS and Google Cloud; check with `chronyc tracking` and `chronyc sources`. The skew also sets a window of doubt: a row committed after a read's time T, but before T plus the skew, may or may not be earlier. When a read meets one, YSQL raises `ERROR:  Query error: Restart read required`. YugabyteDB retries it for you for Read Committed statements, the first statement of a Repeatable Read transaction, and single statements, while no output has gone to the client yet (`ysql_output_buffer_size`). Later statements in a Repeatable Read transaction return the error, so the app must roll back and retry. The docs also offer `SERIALIZABLE READ ONLY DEFERRABLE` for long background reads, and `yb_read_after_commit_visibility` set to `deferred`, which waits out the skew window."
    },
    {
     "part": "deep",
     "h": "Across regions: stretched cluster, xCluster and read replicas",
     "tier": "more",
     "table": {
      "head": [
       "Setup",
       "A write waits for",
       "Risk",
       "Use"
      ],
      "rows": [
       [
        "One cluster stretched over 3 regions",
        "A majority of copies, across regions",
        "Slower writes; nothing committed is lost",
        "Data that must survive a lost region"
       ],
       [
        "xCluster, one direction",
        "The local cluster only",
        "The lag, typically under a second, is lost",
        "A standby for disaster recovery"
       ],
       [
        "xCluster, both directions",
        "The local cluster only",
        "The same loss; conflicting writes: last writer wins",
        "Two active sites"
       ],
       [
        "Read replicas",
        "Nothing: they do not vote in Raft",
        "Reads may lag; writes go on to the main cluster",
        "Fast reads far away"
       ]
      ]
     }
    },
    {
     "part": "deep",
     "h": "More YugabyteDB words",
     "tier": "less",
     "ul": [
      "**Follower reads:** `SET yb_read_from_followers = true` inside a read-only transaction reads the nearest copy, as of `yb_follower_read_staleness_ms` ago (30 seconds by default).",
      "**xCluster modes:** transactional mode (YSQL only) gives consistent reads on the target but no writes there; non-transactional mode allows writes on the target, with reads that may be inconsistent.",
      "**Row-level geo-partitioning** pins rows to a region by a column, such as the country, through table partitions placed with tablespaces, for low latency and data residency rules such as GDPR."
     ]
    },
    {
     "part": "deep",
     "h": "SingleStore's parts",
     "tier": "more",
     "table": {
      "head": [
       "Part",
       "What it does",
       "Detail"
      ],
      "rows": [
       [
        "Master aggregator",
        "Runs all DDL, watches the cluster, runs failover",
        "Exactly one per cluster"
       ],
       [
        "Child aggregators",
        "Take queries, plan them, combine the results",
        "Zero or more"
       ],
       [
        "Leaf nodes",
        "Store the data and do most of the work",
        "A typical ratio is 5 leaves per aggregator"
       ],
       [
        "Partitions",
        "Slices of a database, several on each leaf",
        "`PARTITIONS=X` per database, or leaves times `default_partitions_per_leaf`"
       ]
      ]
     }
    },
    {
     "part": "deep",
     "h": "SingleStore table kinds",
     "tier": "less",
     "ul": [
      "**Columnstore**, also called Universal Storage, is the default table type. It lives on disk and suits scans and sums over many rows.",
      "**Rowstore** lives in memory and suits many small updates and deletes, as in an order system.",
      "**Reference tables** (`CREATE REFERENCE TABLE`) are copied in full to every node. Writes to them are slow, so keep them to small tables that rarely change, at most a few million rows, each with a primary key.",
      "**Keyless sharding** (`SHARD KEY()`, the default when a table has neither a primary key nor a shard key) spreads rows at random: even, but no query can target one partition and no join is local."
     ]
    },
    {
     "part": "deep",
     "h": "High availability in SingleStore",
     "tier": "less",
     "p": "SingleStore puts leaves into at most two availability groups. With `redundancy_level` 2 in the `paired` mode, each leaf has a partner in the other group that keeps replicas of its partitions; when a leaf fails, those replicas become the primaries. With redundancy 1 a failed leaf's partitions stay offline until it comes back."
    },
    {
     "part": "deep",
     "h": "Where to look in a live case",
     "tier": "more",
     "table": {
      "head": [
       "Question",
       "YugabyteDB",
       "SingleStore"
      ],
      "rows": [
       [
        "Is the cluster healthy?",
        "The YB-Master web page on port 7000; `yb-admin list_all_masters` shows ALIVE or DEAD",
        "`SHOW LEAVES` on the master aggregator"
       ],
       [
        "Where are the rows, and who leads?",
        "`yb-admin list_tablets ysql.DBNAME TABLE 0`",
        "`INFORMATION_SCHEMA.TABLE_STATISTICS`, one row per partition"
       ],
       [
        "Why is this query slow?",
        "`EXPLAIN (ANALYZE, DIST)`: storage read requests and rows scanned",
        "`PROFILE`, then `SHOW PROFILE`: actual rows, time, network traffic"
       ],
       [
        "What ran recently?",
        "`yb_active_session_history` on each node; join `pg_stat_statements` for the text",
        "`MV_ACTIVITIES` on an aggregator; join `MV_QUERIES` for the text"
       ]
      ]
     }
    },
    {
     "part": "deep",
     "h": "YSQL joins: the batched nested loop",
     "tier": "less",
     "p": "In YSQL a plain nested loop join reads the inner table once for every outer row, and in a distributed database each read is a network round trip. The YB Batched Nested Loop Join sends many outer keys in one request; `yb_bnl_batch_size` sets how many and defaults to 1024. `EXPLAIN (ANALYZE, DIST)` prints lines such as `Storage Table Read Requests` and `Storage Rows Scanned`, so you can count the round trips a plan makes."
    },
    {
     "part": "deep",
     "h": "Versions, as of December 2026",
     "tier": "less",
     "p": "YugabyteDB's newest series is v2026.1, a standard-term support (STS) release of June 29, 2026; the newest long-term support (LTS) series is v2025.2, of December 11, 2025. SingleStore's newest self-managed version is 10, which added `MV_MEMORY_USAGE` to show the largest memory users, useful for the posting's memory questions."
    }
   ],
   "check": [
    {
     "q": "How many lost servers do 3, 4 and 5 copies survive under Raft?",
     "a": "1, 1 and 2. A write needs a majority: 2 of 3, 3 of 4, or 3 of 5."
    },
    {
     "q": "`Repartition` shows up in a SingleStore plan. What does it mean, and what removes it?",
     "a": "Rows are hashed again and sent to other servers, because the join is not on the shard keys. A matching shard key or a reference table removes it."
    },
    {
     "q": "When do YugabyteDB follower reads fit, and what do they return?",
     "a": "In read-only transactions that can accept older data. They return data as of 30 seconds ago by default."
    }
   ],
   "sources": [
    {
     "title": "YugabyteDB: Hash and range sharding",
     "url": "https://docs.yugabyte.com/stable/architecture/docdb-sharding/sharding/",
     "why": "Hash space 0x0000 to 0xFFFF, at most 64K tablets, drawbacks of each kind. Read 2026-12-23."
    },
    {
     "title": "YugabyteDB: Synchronous replication using Raft",
     "url": "https://docs.yugabyte.com/stable/architecture/docdb-replication/replication/",
     "why": "Tablet peers form a Raft group, majority writes, RF and fault tolerance, 3 second RTO for a zone. Read 2026-12-23."
    },
    {
     "title": "YugabyteDB: Single-row transactions",
     "url": "https://docs.yugabyte.com/stable/architecture/transactions/single-row-transactions/",
     "why": "Leader leases, and why they need no synchronized clocks. Read 2026-12-23."
    },
    {
     "title": "YugabyteDB: yb-tserver configuration reference",
     "url": "https://docs.yugabyte.com/stable/reference/configuration/yb-tserver/",
     "why": "Defaults: max_clock_skew_usec 500000, heartbeat 500 ms, 6 missed heartbeats, lease 2000 ms. Read 2026-12-23."
    },
    {
     "title": "YugabyteDB: System configuration",
     "url": "https://docs.yugabyte.com/stable/deploy/manual-deployment/system-config/",
     "why": "A server shuts down when skew passes the maximum; chrony and ClockBound. Read 2026-12-23."
    },
    {
     "title": "YugabyteDB: Read restart error",
     "url": "https://docs.yugabyte.com/stable/architecture/transactions/read-restart-error/",
     "why": "The error text, the ambiguity window, when it is retried for you, and the remedies. Read 2026-12-23."
    },
    {
     "title": "YugabyteDB: xCluster replication",
     "url": "https://docs.yugabyte.com/stable/architecture/docdb-replication/async-replication/",
     "why": "Asynchronous copies between clusters, modes, lag, last writer wins. Read 2026-12-23."
    },
    {
     "title": "SingleStore: Query plan operations",
     "url": "https://docs.singlestore.com/cloud/query-data/query-plan-operations",
     "why": "Gather, Repartition, Broadcast, the join types and the sample plans used here. Read 2026-12-23."
    },
    {
     "title": "SingleStore: PROFILE",
     "url": "https://docs.singlestore.com/cloud/reference/sql-reference/data-manipulation-language-dml/profile",
     "why": "SHOW PROFILE metrics and the example where ANALYZE TABLE fixed the plan. Read 2026-12-23."
    },
    {
     "title": "SingleStore: Shard keys",
     "url": "https://docs.singlestore.com/cloud/create-a-database/optimizing-table-data-structures/shard-keys",
     "why": "Shard key rules, local joins, keyless sharding and reference tables (page modified September 16, 2025). Read 2026-12-23."
    },
    {
     "title": "SingleStore: Detecting and resolving data skew",
     "url": "https://docs.singlestore.com/cloud/create-a-database/detecting-and-resolving-data-skew",
     "why": "TABLE_STATISTICS per partition, the 10% guide and the fix by a new table. Read 2026-12-23."
    },
    {
     "title": "In Search of an Understandable Consensus Algorithm (Raft paper, extended version)",
     "url": "https://raft.github.io/raft.pdf",
     "why": "Terms, elections by majority, commit once a majority has an entry, leases rely on bounded clock skew. Read 2026-12-23."
    }
   ]
  },
  {
   "id": "ginf-dcdata",
   "title": "Data center facility data and design stages: BMS, SCADA, meters and the design phases",
   "roles": [
    "data-ai",
    "pm",
    "dc-capacity",
    "dc-tech"
   ],
   "topics": [
    "datacenter",
    "power",
    "sql"
   ],
   "imp": {
    "data-ai": "more",
    "pm": "more",
    "dc-capacity": "less",
    "dc-tech": "less"
   },
   "order": 75,
   "from": "research/49-gaps-infra-2026-12-23.md#dcdata",
   "sub": "What the building and power systems record, how 15-minute meter data becomes a customer's power bill and what to check before it goes out, and what each design phase settles. For the Vantage utility billing data job and data center design program roles.",
   "when": "About 14 minutes",
   "blocks": [
    {
     "part": "short",
     "h": "Short answer",
     "tier": "more",
     "ask": "Customer power bills come from meter data in the BMS and a historian. How do you make sure a month of interval data is complete and right before it goes on a bill?",
     "p": "A BMS runs the mechanical plant, an EPMS watches the electrical system, and SCADA software such as Ignition gathers device values into a historian or SQL tables. For billing I treat the meter's 15-minute data as the record. I check that every interval arrived, remove duplicates, handle daylight saving, rollovers and meter swaps, and flag filled values. Then I compute kWh and the billed peak kW, and tie the total to the utility meters."
    },
    {
     "part": "points",
     "h": "Key points",
     "tier": "more",
     "ul": [
      "A point is one value with a name, a unit and a status: a supply air temperature, a setpoint, a breaker's state, a meter's kWh. BACnet models it as an object with a present value and units; Modbus as bits and 16-bit registers in the device's register map.",
      "A historian may not store every interval: with a deadband it stores a value only when it moves enough, and a query may interpolate across gaps. Bill from the meter's own interval or register data, and flag anything filled.",
      "A day has 96 fifteen-minute intervals, except on daylight saving days. In America/New_York, November 2026 has 2,884 intervals and March 2026 has 2,972. Store times in UTC and bill by the site's local month.",
      "kW for an interval is its kWh divided by its hours: times 4 for 15 minutes. The tariff sets the demand interval: PG&E's B-19 uses 15 minutes, Dominion's GS-4 uses 30."
     ]
    },
    {
     "part": "who",
     "p": "Who needs this. Data and AI: More important, Vantage Data Infrastructure and Systems Specialist: moving BMS and Ignition meter data into PostgreSQL and SQL Server for customer power bills is the job, and its card reports a technical interview with a case study. Program manager: More important, Vultr TPM, Data Center Architecture prefers familiarity with data center design processes and schedules design tasks across builds; Hilton coordinates design with architects. The design phase parts are the More important ones for this role. DC capacity: Less important, Power data feeds capacity reports, but CoreSite names drawings and inventory software, not BMS or meter data. DC technician: Less important, Fits technician work on BMS and power alarms, but no technician application is open."
    },
    {
     "part": "followups",
     "h": "Follow-up questions",
     "tier": "more",
     "ul": [
      "**How do a BMS, an EPMS and SCADA differ?** A BMS runs and records HVAC and other building systems. An EPMS monitors switchgear and UPS with millisecond event timing. SCADA software gathers data from many devices and controls them.",
      "**The meter gives a cumulative register. How do you get interval kWh?** Current reading minus previous reading, times the meter multiplier. A negative result is a rollover or a meter swap, and the work order says which.",
      "**Intervals are missing. What do you do?** List them, find the cause, and re-collect from the meter if it kept the data. Only then fill by the approved method, flagged, with an audit record.",
      "**Your total does not match the utility invoice. Where do you look?** The period and time zone, the utility's demand interval, multipliers, missing or duplicate intervals, and loads not on your meter list, such as house load.",
      "**What is settled in design development?** The schematic design gets its mechanical, electrical, plumbing, structural and architectural detail, with fully dimensioned plans, sections and elevations."
     ]
    },
    {
     "part": "trap",
     "h": "Trap",
     "tier": "more",
     "trap": "**A flat line in the historian means the load held steady.** With on-change storage and a deadband, a flat line can also mean no new data. Check the stored timestamps, the value quality and the maximum time between samples."
    },
    {
     "part": "trap",
     "h": "Trap",
     "tier": "more",
     "trap": "**A month has its days times 96 intervals.** The fall-back day has 100 intervals and the spring-forward day 92 on US Eastern time. Build the expected list from UTC timestamps."
    },
    {
     "part": "trap",
     "h": "Trap",
     "tier": "more",
     "trap": "**Peak demand is the highest 15-minute reading.** Only if the tariff or contract uses 15 minutes. Dominion's GS-4 bills the highest 30-minute average, which smooths a one-interval spike."
    },
    {
     "part": "trap",
     "h": "Trap",
     "tier": "more",
     "trap": "**Interpolate the gaps so the bill is complete.** Fill only by the approved method, flag each filled value and keep the original, because the customer may dispute it. The Vantage posting names approved interpolation or correction."
    },
    {
     "part": "deep",
     "h": "Deep dive: what it is",
     "tier": "more",
     "p": "The building management system (BMS, also called a building automation system) controls and records the building's systems: HVAC, fire, electrical, lighting and access. The electrical power monitoring system (EPMS) watches switchgear, UPS and power quality. SCADA (supervisory control and data acquisition) software gathers data from many devices and controls them from one center. A historian stores the time series. A utility billing team turns the meter data into each colocation customer's monthly power bill. Before any of it is built, the design passes through schematic design, design development and construction documents."
    },
    {
     "part": "deep",
     "h": "Deep dive: why the job needs it",
     "tier": "more",
     "p": "Vantage's Data Infrastructure and Systems Specialist posting is on the Utility Billing team. It moves physical meter data from the BMS and Ignition into PostgreSQL and Microsoft SQL Server, writes complex SQL for high-volume interval meter data, traces lineage from source meter tags, runs approved interpolation or correction for missing or inconsistent readings, and checks sample or mock bills. Its card reports a technical interview with a case study, likely on the job's own data. Vultr's TPM posting for data center architecture takes design requirements from customer contracts into a design queue, schedules design tasks across builds, and prefers familiarity with data center design processes."
    },
    {
     "part": "deep",
     "h": "Deep dive: how it works, step by step",
     "tier": "more",
     "ol": [
      "Map the points: each billing meter's tag in the BMS or SCADA system, its unit (Wh or kWh), its multiplier, and the customer and circuit it serves, with effective dates, because meters get swapped.",
      "Collect: SCADA or the BMS reads the meters (over BACnet, Modbus or OPC UA, for example) into a historian or SQL tables; know whether it stores on change or periodically, and any deadband.",
      "Land the raw values unchanged, in UTC, with the load time.",
      "Build the expected intervals for the site's local month and list the gaps and duplicates.",
      "Turn register reads into interval kWh: current minus previous, times the multiplier, and investigate every negative value.",
      "Fill gaps only by the approved method, flag each filled value, and record who changed what.",
      "Compute the billing quantities: kWh per customer, and the peak kW on the demand interval the contract or tariff uses.",
      "Tie out and review: customer meters plus house load against the utility meters, this month against last month, then the mock bill before release."
     ]
    },
    {
     "part": "deep",
     "h": "Deep dive: a worked example, a SQL check for gaps, duplicates and the monthly peak (PostgreSQL 16)",
     "tier": "more",
     "p": "Table `readings` holds one row per meter per 15-minute interval: `meter_id`, `interval_end` (a timestamptz marking the end of the interval), `kwh` and `loaded_at`. The site is in Ashburn, so the billing month is November 2026 in America/New_York. Run on test data in PostgreSQL 16.14, the queries found three missing intervals on meter M-101 during an acquisition outage on November 14, and one interval that M-102 loaded twice, where the later load wins. Each meter should have 2,884 intervals, because November 1 has 25 hours; M-101 has 2,881. M-101 peaked at 455 kWh in the 15 minutes ending 14:45 on November 18, which is 1,820 kW. On 30-minute intervals, the way Dominion's GS-4 measures demand, its peak is (455 + 430) x 2 = 1,770 kW, because the spike is averaged with its neighbor; the query assumes clock half hours, so confirm how the utility meter sets its intervals. Setting the session time zone makes the month bounds and the output local; the stored values stay absolute, and adding 15 minutes is not changed by daylight saving, while adding 1 day can be."
    },
    {
     "part": "deep",
     "code": "SET TimeZone = 'America/New_York';\n\n-- One row per meter and interval; the latest load wins.\nCREATE TEMP VIEW clean AS\nSELECT DISTINCT ON (meter_id, interval_end) meter_id, interval_end, kwh\nFROM readings\nWHERE interval_end > '2026-11-01 00:00' AND interval_end <= '2026-12-01 00:00'\nORDER BY meter_id, interval_end, loaded_at DESC;\n\n-- 1. Gaps: expected interval ends with no reading.\nSELECT m.meter_id, g.interval_end AS missing\nFROM meters m\nCROSS JOIN generate_series(timestamptz '2026-11-01 00:15', '2026-12-01 00:00',\n                           interval '15 minutes') AS g(interval_end)\nLEFT JOIN clean c ON c.meter_id = m.meter_id AND c.interval_end = g.interval_end\nWHERE c.meter_id IS NULL\nORDER BY 1, 2;\n\n-- 2. Intervals received and the 15-minute peak (kW = kWh x 4).\nSELECT DISTINCT ON (meter_id) meter_id,\n       count(*) OVER (PARTITION BY meter_id) AS intervals,\n       kwh * 4 AS peak_kw, interval_end AS peak_at\nFROM clean\nORDER BY meter_id, kwh DESC, interval_end;\n\n-- 3. Peak on 30-minute intervals (kW = kWh in the half hour x 2).\nSELECT meter_id, max(kw) AS peak_kw_30\nFROM (SELECT meter_id,\n             date_bin('30 minutes', interval_end - interval '15 minutes',\n                      timestamptz '2026-01-01') AS half_hour,\n             sum(kwh) * 2 AS kw, count(*) AS n\n      FROM clean GROUP BY 1, 2) h\nWHERE n = 2\nGROUP BY meter_id ORDER BY 1;\n\n-- 4. Duplicates in the raw table (the view keeps the later load).\nSELECT meter_id, interval_end, count(*)\nFROM readings\nGROUP BY 1, 2 HAVING count(*) > 1;\n\n meter_id |        missing\n M-101    | 2026-11-14 02:15:00-05\n M-101    | 2026-11-14 02:30:00-05\n M-101    | 2026-11-14 02:45:00-05\n\n meter_id | intervals | peak_kw  |        peak_at\n M-101    |      2881 | 1820.000 | 2026-11-18 14:45:00-05\n M-102    |      2884 | 1160.000 | 2026-11-20 15:00:00-05\n\n meter_id | peak_kw_30\n M-101    |   1770.000\n M-102    |   1120.000\n\n meter_id |      interval_end      | count\n M-102    | 2026-11-05 09:00:00-05 |     2"
    },
    {
     "part": "deep",
     "h": "Deep dive: common mistakes",
     "tier": "more",
     "ul": [
      "Storing local time without an offset, so the repeated hour on the fall-back day looks like duplicates and gets deleted.",
      "Summing both rows of a reload, which adds kWh and can create a false peak.",
      "Reading a meter swap as a register rollover, which turns the new meter's starting read into hundreds of thousands of kWh.",
      "Billing from historian values stored on change or interpolated, without saying so."
     ]
    },
    {
     "part": "deep",
     "h": "BMS, EPMS and SCADA: who watches what",
     "tier": "more",
     "table": {
      "head": [
       "System",
       "Watches and controls",
       "Typical data"
      ],
      "rows": [
       [
        "BMS (building management or automation system)",
        "HVAC, fire, electrical, lighting, access and other building systems; keeps conditions at their setpoints and raises alarms",
        "Temperatures, humidity, setpoints, fan and pump status, trends"
       ],
       [
        "EPMS (electrical power monitoring system)",
        "Switchgear, breakers, UPS and power quality; catches electrical events in milliseconds, faster than a BMS",
        "kW, kWh, voltage, current, breaker status, waveforms"
       ],
       [
        "SCADA (supervisory control and data acquisition)",
        "Software that gathers data from many field devices and controls them from a center, with alarms, trends and reports",
        "Tags from controllers, PLCs and meters; at Vantage the platform is Ignition"
       ]
      ]
     }
    },
    {
     "part": "deep",
     "h": "Points: names, units and protocols",
     "tier": "more",
     "ul": [
      "A point is one value: a measured input such as a supply air temperature, a setpoint that can be written, a status such as breaker open or closed, or a meter total.",
      "BACnet (ANSI/ASHRAE Standard 135, also an ISO standard) models each point as an object, such as an Analog Input, whose Present_Value is in engineering units, with Status_Flags (in alarm, fault, overridden, out of service) and a COV_Increment, the smallest change that triggers a change-of-value report.",
      "Modbus has four tables: discrete inputs (one bit, read-only), coils (one bit, read and write), input registers (16 bits, read-only) and holding registers (16 bits, read and write), sent most significant byte first. A kWh total too big for 16 bits spans registers, so the device's register map says how to join them and what scale to apply.",
      "Ignition, which the Vantage posting names, is built on SQL, Python, OPC UA and MQTT and connects plant equipment to SQL databases.",
      "Agree one naming pattern (site, building, room, equipment, measure), and keep a point map from each billing meter tag to its customer, circuit, unit, multiplier and dates.",
      "Security in one line: NIST SP 800-82 Rev. 3 (September 2023), NIST's guide to operational technology security, covers these systems and refers to the ISA/IEC 62443 series."
     ]
    },
    {
     "part": "deep",
     "h": "Trend logs and historians",
     "tier": "more",
     "p": "A BACnet Trend Log object records one property of one object, with its timestamp, into a buffer: periodically, on a change of value, or when triggered. A historian is the plant-wide store; NIST defines a data historian as a centralized database for analysis with statistical process control techniques. Historians save space by not storing every value. AVEVA's PI System filters with an exception deadband, then drops values that interpolation can recreate (swinging door compression). Ignition's Tag Historian stores on change, periodically or by tag group, with an analog or discrete deadband and a maximum time between samples, and it may interpolate across gaps when you query. For billing, read the meter's own interval or register values, or confirm the storage settings and the quality of each value."
    },
    {
     "part": "deep",
     "h": "Interval meter data and demand",
     "tier": "more",
     "ul": [
      "An interval reading is the energy used in a fixed window, stamped with its start or its end; know which before you assign it to a day.",
      "Utilities can share interval data in 15-minute, hourly, daily or monthly steps through Green Button, an XML format based on NAESB's ESPI standard, as a download (Download My Data) or through an app the customer authorizes (Connect My Data).",
      "kW = kWh / hours in the interval: times 4 for 15 minutes, times 2 for 30.",
      "PG&E's Schedule B-19 bills the highest 15-minute average in the month. Dominion's Schedule GS-4 (for usage from January 1, 2026) uses the highest 30-minute average; its distribution demand is the highest of the current and previous 11 months, and at least 500 kW. Cloud, data centers and chips explains Dominion's new minimum demand charges and load factor.",
      "Register meters: usage = (current reading - previous reading) x meter multiplier, as LG&E and KU explain for large commercial meters.",
      "Daylight saving starts at 2 a.m. on the second Sunday of March and ends at 2 a.m. on the first Sunday of November (15 U.S.C. 260a). In 2026 that is March 8, a day of 92 intervals, and November 1, a day of 100."
     ]
    },
    {
     "part": "deep",
     "h": "How colocation customers are billed for power",
     "tier": "more",
     "p": "Capacity planning explains the two models: flat-rate power bills the committed kW, and metered power bills the kWh used. Equinix's power reports mark each circuit and meter as used for billing or not (a circuit covered by a billing meter shows No, so filter on Yes), name the meter a circuit is measured at, and give kWh per circuit per day. Circuits come in primary and redundant pairs, and a cage's total kWh adds both. Equinix's metered invoices list Usage, Min Commit and Billable Usage, all in kWh, so read the contract for how the minimum applies. Vantage reports a global operating PUE of 1.36 for 2025, which matters wherever a contract adjusts energy by PUE."
    },
    {
     "part": "deep",
     "h": "Checks before a bill goes out",
     "tier": "more",
     "ul": [
      "Completeness: expected against received intervals for every meter, with the gaps listed.",
      "Duplicates: the same meter and interval twice after a reload; keep one by a rule, such as the latest load.",
      "Rollovers and swaps: a negative register difference is the register passing its maximum or a new meter; the work order decides.",
      "Units and multipliers: Wh against kWh, and the multiplier in force on each date.",
      "Time: UTC storage, the local month, and interval start or end.",
      "Filled values: by the approved method only, flagged, with the original kept and an audit trail.",
      "Tie-out: customer meters plus house load against the utility meters, and this month against last month and the committed capacity (see When two numbers disagree)."
     ]
    },
    {
     "part": "deep",
     "h": "Design phases: what each one settles",
     "tier": "more",
     "table": {
      "head": [
       "Phase",
       "What it settles",
       "Usual output"
      ],
      "rows": [
       [
        "Schematic design (SD)",
        "Goals and requirements (the program) and the concept: spatial relationships, scale and form; cost estimated from overall size",
        "Site plan, floor plans, sections, an elevation"
       ],
       [
        "Design development (DD)",
        "Mechanical, electrical, plumbing, structural and architectural details",
        "Plans, sections and elevations with full dimensions"
       ],
       [
        "Construction documents (CD)",
        "Everything a contractor needs to price and build, with specifications for details and materials",
        "The drawing set and specifications"
       ],
       [
        "Bidding or negotiation (Procurement in AIA B101-2017)",
        "Bid documents go out to contractors",
        "A construction contract"
       ],
       [
        "Construction administration",
        "The architect's role from the construction contract to the final certificate of payment",
        "The built project"
       ]
      ]
     }
    },
    {
     "part": "deep",
     "h": "Percent-complete reviews and a design schedule",
     "tier": "more",
     "p": "Owners review the design at set points. GSA's 2024 P100 Submittal Matrix, one public example, asks for Preliminary Concept, Concept Development and Final Concept submittals, design development at 100 percent, and construction documents at 65 percent, 95 percent and final, with a cost estimate among the items. For a data center the requirements come from the customer contract, and Vultr's TPM posting routes them into a design queue. A plan you can defend: one intake record per build, review dates for each phase on one calendar, architects and engineers assigned by specialty, and the decisions that equipment with long lead times depends on scheduled first. Data center construction and commissioning covers RFIs, submittals and the commissioning levels."
    }
   ],
   "check": [
    {
     "q": "How many 15-minute intervals does November 2026 have in New York time?",
     "a": "2,884: 30 days of 96 intervals, plus 4 for the extra hour on November 1."
    },
    {
     "q": "A meter was swapped during the day. How do you get that day's kWh?",
     "a": "Split the day at the swap. For each meter, take current minus previous, times its multiplier, and add the two parts."
    },
    {
     "q": "Two 15-minute readings in one half hour are 455 and 430 kWh. What is the peak on a 15-minute and on a 30-minute tariff?",
     "a": "On 15 minutes, 455 x 4 = 1,820 kW. On 30 minutes, (455 + 430) x 2 = 1,770 kW."
    }
   ],
   "sources": [
    {
     "title": "NIST SP 800-82 Rev. 3, Guide to Operational Technology (OT) Security (September 2023)",
     "url": "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-82r3.pdf",
     "why": "BAS functions, SCADA components, the data historian definition, ISA/IEC 62443. Read 2026-12-23."
    },
    {
     "title": "OPC UA for BACnet (OPC 30030), BACnetAnalogType",
     "url": "https://reference.opcfoundation.org/specs/OPC-30030/7.4",
     "why": "Present_Value in engineering units, Status_Flags, COV_Increment; Trend Log pages 7.21 and 7.22. Read 2026-12-23."
    },
    {
     "title": "MODBUS Application Protocol Specification V1.1b3",
     "url": "https://www.modbus.org/file/secure/modbusprotocolspecification.pdf",
     "why": "The four data tables and big-endian encoding. Read 2026-12-23."
    },
    {
     "title": "Ignition 8.3: Configuring Tag History",
     "url": "https://docs.inductiveautomation.com/docs/8.3/ignition-modules/tag-historian/configuring-tag-history",
     "why": "Sample modes, deadband styles, max time between samples, interpolation. Read 2026-12-23."
    },
    {
     "title": "AVEVA: Exception, Compression, and their Impacts on AVEVA PI System Performance (AVEVA World 2023)",
     "url": "https://cdn.osisoft.com/osi/presentations/2023-AVEVA-San-Francisco/UC23NA-3PGK04-AVEVA_Bregenzer_Brent-Exception-Compression-and-their-Impacts-On-PI-System-Performance.pdf",
     "why": "Exception deadband at the interface, swinging door compression. Read 2026-12-23."
    },
    {
     "title": "US Department of Energy: Green Button",
     "url": "https://www.energy.gov/data/green-button",
     "why": "15-minute to monthly interval data, ESPI, XML, Download My Data and Connect My Data (page updated 2026-05-14). Read 2026-12-23."
    },
    {
     "title": "Dominion Energy Virginia Schedule GS-4, Large General Service, Primary Voltage",
     "url": "https://www.dominionenergy.com/-/media/content/rates-and-tariffs/pdfs/virginia/large-business/schedule-gs4.pdf",
     "why": "30-minute demand, 11-month distribution demand, 500 kW minimum; effective for usage from 2026-01-01. Read 2026-12-23."
    },
    {
     "title": "PG&E Electric Schedule B-19",
     "url": "https://www.pge.com/tariffs/assets/pdf/tariffbook/ELEC_SCHEDS_B-19.pdf",
     "why": "Maximum demand as the highest 15-minute average in the billing month. Read 2026-12-23."
    },
    {
     "title": "LG&E and KU: Meter Multiplier",
     "url": "https://lge-ku.com/business/bill/meter-multiplier",
     "why": "Usage = (current reading - previous reading) x meter multiplier. Read 2026-12-23."
    },
    {
     "title": "Equinix: Power Consumption Report column definitions",
     "url": "https://docs.equinix.com/observability/reports/ecp-pwr-consumption-rept-column-definitions",
     "why": "Used for Billing, Metered At, daily kWh per circuit, primary and redundant totals. Read 2026-12-23."
    },
    {
     "title": "AIA Best Practice: Defining the architect's basic services (2023-11-30)",
     "url": "https://www.aia.org/resource-center/defining-the-architects-basic-services",
     "why": "What each design phase produces. Read 2026-12-23."
    },
    {
     "title": "GSA P100 Submittal Matrix (2024), Version 2.0",
     "url": "https://gsa.gov/system/files/2024%20P100%20Submittal%20Matrix.pdf",
     "why": "Concept, DD 100 percent, CD 65, 95 percent and final submittals. Read 2026-12-23."
    }
   ]
  }
 ]);

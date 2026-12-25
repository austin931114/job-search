// Containers and pipelines interview guide, part 5: topics on Helm and GitOps, pipelines, and infrastructure as code.
(function () {
  var G = window.INTERVIEW.devops;
  G.topics = (G.topics || []).concat([
    // ---------------------------------------------------------------- Helm and GitOps
    { id: "helm", group: "helm", imp: "more", title: "Helm: charts, values and a failed release",
      why: "More important: about 15% of DevOps postings name Helm (24% in Northern Virginia), and so do 3 of 35 saved support and infrastructure postings, one of them for installations that fail. The most repeated Helm question came up in 2 of 134 recorded DevOps interviews in a vendor's count. NVIDIA (2026) asked about Terraform against Helm.",
      what: "Helm fills in a set of Kubernetes files from your settings, installs them as one release, and numbers every version so you can go back. A chart is the set of files with placeholders. Values are the settings that fill them. [[h-using]]",
      short: "Probably not yet. Helm earns its place when you install the same thing more than once, such as three environments or ten services of the same shape: one chart, a small settings file for each, numbered versions, and one command to go back. For a single service, plain files do the job, and everybody can read them. Kustomize is a middle way: it changes plain files without templates, but it has no release history.",
      points: ["Probably not yet: for one service, plain files do the job, and everybody can read them.", "Helm earns its place when you install the same thing more than once, such as three environments.", "Then you get one chart with a small settings file for each, numbered versions, and one command to go back.", "The price is the templates, so keep them simple and render them in the pipeline.", "Kustomize is a middle way: it changes plain files without templates, but it has no release history."],
      breaks: [
        "**Taking Helm because everybody does.** The price is the templates, and one service gains nothing from them.",
        "**`another operation (install/upgrade/rollback) is in progress`.** A pipeline job was canceled in the middle, so the release still says `pending-upgrade`. Make sure nobody is deploying, then roll back to the last good revision. [[h-action h-status]]",
        "**Helm says `deployed`, but the Pods crash.** Without `--wait`, Helm 4 only checks that the cluster accepted the files. [[h-up]]",
        "**A new setting has no effect.** Changing a ConfigMap doesn't restart the Pods. Put a hash of it in a Pod annotation, and every change becomes a rollout. [[h-tips]]",
        "**The rollback brings back the files, not the data.** A database change stays."
      ],
      cmds: [
        { c: "helm upgrade --install NAME ./chart -n NS -f values-prod.yaml --rollback-on-failure --timeout 5m", m: "One command for the first install and every update. It goes back if the update fails. Helm 3 calls the flag `--atomic`. [[h-up h-v4]]" },
        { c: "helm template NAME ./chart -f values-prod.yaml", m: "Shows the finished files without touching the cluster. [[h-tmpl]]" },
        { c: "helm history NAME -n NS", m: "The revisions and their status. [[h-hist]]" }
      ],
      q: "Would you use Helm for one service with one environment?",
      a: "Probably not yet. Helm earns its place when you install the same thing more than once, such as three environments, or ten services with the same shape. Then I keep one chart and a small settings file for each, and I get numbered versions and one command to go back. With a single service, plain files do the job, and everybody can read them. The price of Helm is the templates. Once there are enough conditions in them, nobody can say what will end up in the cluster. So I keep the templates simple, I render them in the pipeline, and I read the difference before a risky release. There's also a middle way. Kustomize changes plain files without templates, but it has no release history. At Volvo Cars our microservices were deployed through Helm, so that's the setup I know from work.",
      basis: "work", s: "h-using h-tmpl h-hist" },

    { id: "gitops", group: "helm", imp: "more", title: "Push or pull: who deploys to the cluster",
      why: "More important: 22% of DevOps postings name GitOps, Argo CD or Flux (26% in Northern Virginia), and so do 2 of 35 saved support and infrastructure postings. One reported interview covers it: NVIDIA's platform rounds in 2026, with many clusters under Argo CD or Flux.",
      what: "With push, the pipeline logs in to the cluster and deploys. With pull, a program inside the cluster watches a Git repository and keeps the cluster equal to it. The second way is called GitOps, and Argo CD and Flux are the common tools. [[gitops argo-over flux]]",
      short: "Mainly for access. With push, the pipeline needs the right to change production, so anyone who can change the pipeline or steal its token can change production too. With pull, the pipeline only writes to Git, and a program inside the cluster applies it. Git also shows who changed what and when, and because the program keeps comparing, it notices changes made by hand.",
      points: ["With push, the pipeline needs the right to change production, so whoever steals its token has that right too.", "With pull, the pipeline only writes to Git, and nothing outside has to log in to the cluster.", "Git is the record of who changed what and when, and going back means reverting a commit.", "The program inside the cluster keeps comparing, so it notices when somebody changes the cluster by hand.", "It isn't free: there's one more system to run, and secrets can't just go into Git."],
      breaks: [
        "**Someone changes the cluster by hand.** Argo CD marks the app `OutOfSync`. It puts things back by itself only if self-heal is on. [[argo-over argo-self]]",
        "**You delete a file from Git, and the object stays.** Automatic sync deletes nothing unless you turn pruning on. [[argo-self]]",
        "**The pipeline is green, but the old version still runs.** The pipeline only changed Git. The cluster follows a little later, so look at the sync status too."
      ],
      cmds: [
        { c: "argocd app get NAME", m: "Sync status and health of one app. [[argo-get]]" }
      ],
      q: "Why would a team let the cluster pull its changes, when the pipeline could push them?",
      a: "The main reason is access. With push, the pipeline needs the right to change production. So anyone who can change the pipeline, or steal its token, can change production too. With pull, the pipeline only writes to Git. The program inside the cluster has the rights, and nothing outside has to log in. The second reason is the record. Git shows who changed what and when, and going back means reverting a commit. And because the program keeps comparing, it notices when somebody changes the cluster by hand. It isn't free, though. There's one more system to run, secrets can't just go into Git, and a release now ends some time after the pipeline says it's done. For one cluster and a small team, I'd push from the pipeline with short-lived access. With many clusters, or strict rules about who may touch production, I'd choose pull.",
      basis: "know", s: "gitops argo-over argo-self" },

    // ---------------------------------------------------------------- pipelines
    { id: "pipe", group: "cicd", imp: "more", title: "A pipeline, step by step",
      terms: ["ci-cd", "build-artifact", "image-digest", "canary-deployment", "dora-metrics"],
      why: "More important: CI/CD came up in half of 134 recorded DevOps interviews in a vendor's count, more than any other area, and 63% of DevOps postings name it. Reported interviews ask you to write a pipeline, walk through your own, design one for microservices (PwC, 2025), or say how you manage one over time (Optum, 2026).",
      what: "A pipeline takes every change through the same steps, so a release doesn't depend on who runs it. Build the image once and move that same image from staging to production. [[aws-once]] With **continuous delivery**, every good change is ready and a person approves production. With **continuous deployment**, it goes out by itself. [[aws-cd]]",
      short: "First I'd ask how often you release, how bad an hour of downtime is, and who approves. On a pull request, I'd run style, type and unit checks and a test build. After the merge, the image is built once, tagged with the commit, scanned, and deployed to staging for a few tests. After an approval, that same image goes to production in steps, and the pipeline goes back if checks or errors get worse.",
      points: ["Ask first how often you release, how bad an hour of downtime is, and who has to approve.", "On a pull request, run the quick checks: style, types, unit tests and a test build.", "After the merge, build the image once, tag it with the commit, scan it and push it.", "Deploy it to staging, and run a few tests against the real thing.", "After an approval, send that same image to production in steps, and go back if errors rise."],
      table: { head: ["Stage", "What runs", "What it stops"], rows: [
        ["Pull request", "Style and type checks, unit tests, a test build [[aws-ci]]", "Broken code in the main branch"],
        ["After the merge", "Build the image once, tag it with the commit, scan it, push it", "A build that nobody can trace"],
        ["Staging", "Deploy, then a few tests against the running app", "Wrong settings, broken connections"],
        ["Production", "Approval, release in steps, health checks [[g-env a-canary]]", "A bad release that reaches everyone"],
        ["Afterwards", "Watch errors and response times", "A slow failure that nobody sees"]
      ] },
      breaks: [
        "**Production gets its own build.** Then it runs something that nobody tested. [[aws-once]]",
        "**Two deployments at the same time.** Allow one at a time, and never cancel one that has started. [[g-conc]]",
        "**The database change breaks the old version.** Add the new column first, switch the code, remove the old one later."
      ],
      checks: ["Can you tell from the running app which commit it is? If not, tag the image with the commit and show the version on a status page."],
      q: "Design a delivery pipeline for a Python API that runs in containers.",
      a: "First I'd ask three things. How often do you release, how bad is an hour of downtime, and who has to approve? Then I go through it in order. On a pull request, the quick checks run: style, types, unit tests and a test build. After the merge, the image is built once, tagged with the commit, scanned and pushed. It goes to staging, and a few tests run against the real thing. Then a person approves, and that same image goes to production in steps. After each step, the pipeline looks at health checks and errors, and it goes back if they get worse. Access to the cloud is short-lived, so there's no stored key. At Proptimal I set this up for a team of four. Checks ran on every pull request, a push to main went to staging, and publishing a GitHub release went to production. So a person decided when, and every production release had a version.",
      basis: "work", own: "How long your pipeline took, and the one thing you'd improve in it.", s: "aws-ci aws-cd aws-once g-env" },

    { id: "failed", group: "cicd", imp: "more", title: "A failed build: sort it, then fix it",
      terms: ["lock-file", "flaky-test", "pipefail", "image-digest"],
      why: "More important: it joins two areas that came up often in a vendor's count of 134 recorded DevOps interviews: CI/CD in half of them, and debugging and production troubleshooting in 32%. 61% of DevOps postings name troubleshooting, and 63% name CI/CD.",
      what: "Read the first error, not the last one. Then put the failure in a group, because each group has a different first move.",
      short: "At everything around the code, because packages, the base image, the build machine, tokens and outside services can all move without a commit. I'd put today's log next to the last good one and go down line by line until they differ, usually at a version number. Then I'd get the build working again, and pin what moved, so the same surprise doesn't come back next month.",
      points: ["The build also uses packages, a base image, the build machine, tokens and outside services, and any of them can move without a commit.", "Compare today's log with the last good one, line by line, until they differ.", "A new version number means a package or the base image moved, and a 401 means a token ran out.", "Get the build working first, for example by going back to the old version.", "Then take away the surprise: a lock file, a digest for the base image, and a reminder before tokens run out."],
      table: { head: ["Group", "The clue", "First move"], rows: [
        ["The code", "The same test fails every time", "Run that test at that commit on your machine"],
        ["A dependency moved", "Nothing changed in Git", "Compare versions with the last good build, then pin them"],
        ["The environment", "Passes on the laptop, fails here", "Compare versions, variables, CPU type, files missing from Git"],
        ["Access", "401, 403, or an empty value", "Find out which identity the job used"],
        ["The machine", "Killed, disk full, timed out", "Memory, disk, run time"],
        ["An outside service", "A timeout or 5xx from a registry", "Try again with a wait, and keep a cache"],
        ["Chance", "Passes on a second run", "Write it down as a flaky test, with an owner"]
      ] },
      breaks: [
        "**Green build, broken tests.** `pytest | tee test.log` returns the result of `tee`, so a failed test looks like a success. Use `set -o pipefail`. In GitHub Actions, `shell: bash` turns it on. `|| true` after a test command hides a failed test too. [[bash-set g-syntax]]",
        "**Run it again until it's green.** One more run to test for chance is fine. After that you're hiding a problem.",
        "**Everything is green, and an older version is live.** Two runs overlapped, and the older one finished last. Use a `concurrency` group, and check that the commit is still the newest. [[g-conc]]"
      ],
      cmds: [
        { c: "gh run view RUN_ID --log-failed", m: "Only the steps that failed. [[gh-view]]" }
      ],
      deep: [
        "**Three messages and what they mean.** A file from an earlier job isn't there: the next job runs on another machine, so upload it as an artifact, download it there, and use `needs`. `Resource not accessible by integration`: the run's token lacks a right, so add that one under `permissions`. `Not authorized to perform sts:AssumeRoleWithWebIdentity`: the role's trust policy names another repository, branch or environment, so compare the subject letter by letter. [[g-artifacts g-token g-oidc]]",
        "**In CodeBuild,** the build details show which phase failed, such as DOWNLOAD_SOURCE, PRE_BUILD or BUILD. Besides packages and images, look at a secret or a parameter that got a new name, and at changes to the service role. Copy the public images you need into your own ECR repository, so that Docker Hub's pull limit (`toomanyrequests`) can't stop a build."
      ],
      q: "Nobody changed the code, but today's build fails. Where do you look?",
      a: "At everything around the code. The build also uses packages, a base image, the build machine, tokens and outside services, and any of those can move without a commit. The quickest way to find it is to put today's log next to the last good one and go down line by line until they differ. Usually that's a version number. A package got a new release last night, or the base image behind the tag was replaced. If the logs are the same up to a 401, a token ran out. If it's a timeout, I check the status page of the registry. Once I know, I do two things. I get the build working again, for example by going back to the old version. And I take away the surprise: a lock file for the packages, a digest for the base image, and a reminder before tokens run out. If I only do the first part, it happens again next month.",
      basis: "know", s: "d-best g-secure" },

    { id: "slow", group: "cicd", imp: "less", title: "A slow pipeline, and caches",
      why: "Less important: one question in the question bank covers it, from a 2025 interview guide: a pipeline has become five times slower, how do you find out why? It builds on A pipeline, step by step, which is More important, so study that one first.",
      what: "Measure first: which step takes the time, and which one only waits? Then cache, run jobs side by side, and run less. A cache makes later runs faster and can be gone at any time. An artifact is an output you want to keep, such as a test report. [[g-cache g-artifacts]]",
      short: "I'd take the skipping seriously, because a check that people avoid protects nobody. First I'd measure where the 40 minutes go, often in two or three steps. Then I'd cache the packages, save the image layers between runs, and run tests that don't depend on each other side by side. Slow end-to-end tests can run after the merge, because I'd aim for about ten minutes on a pull request.",
      points: ["Take the skipping seriously, because a check that people avoid protects nobody.", "Measure first, because often two or three steps take most of the time.", "Cache the packages, save the image layers between runs, and run independent tests side by side.", "Move slow end-to-end tests to after the merge, or run them only when the code they cover changes.", "Aim for about ten minutes on a pull request, and don't remove a test only because it's slow."],
      ex: { label: "A cache key that works", code: "key: pip-${{ runner.os }}-${{ hashFiles('requirements.txt') }}\nrestore-keys: pip-${{ runner.os }}-", note: "Same packages, same key. When the list changes, the key changes, and the second line finds the nearest older cache. [[g-cache]]" },
      breaks: [
        "**The cache never matches.** The key has the commit in it, so every commit gets a new one, and the 10 GB fill up. [[g-cache]]",
        "**New pull requests start cold.** They can read the main branch's cache. If the workflow never runs on main, there isn't one. [[g-cache]]",
        "**Docker builds start from zero.** Every job gets a new machine. Save the layers with `cache-to: type=gha,mode=max`. [[d-gha g-understand]]"
      ],
      checks: ["In GitHub Actions, open a run and compare the time of each step. Look for `Cache restored` or `Cache not found`."],
      q: "The pipeline takes 40 minutes, and people have started to skip it. What do you do?",
      a: "I'd take the skipping seriously, because a check that people avoid protects nobody. First I look at where the 40 minutes go. Often it's two or three steps: installing packages, building the image, and one long group of tests. Installing gets a cache, with a key that depends on the package list. For the image, I fix the order of the steps and save the layers between runs. Tests that don't depend on each other run side by side. Then I ask what has to run on every pull request. The slow end-to-end tests can run after the merge, or only when the code they cover changes. My target would be about ten minutes for the pull request, because people wait for that. I'd show the numbers before and after, and I'd keep an eye on them, because pipelines get slow one small step at a time. What I wouldn't do is remove a test only because it's slow.",
      next: [
        { q: "What's the difference between a cache and an artifact?", a: "A cache makes later runs faster and can be gone at any time, and an artifact is an output you want to keep, such as a test report. [[g-cache g-artifacts]]" },
        { q: "The cache never matches. Why?", a: "Usually the key has the commit in it, so every commit gets a new one. Use a hash of the package list in the key, and a second line that finds the nearest older cache. [[g-cache]]" },
        { q: "Docker builds in the pipeline start from zero every time. What do you do?", a: "Every job gets a new machine, so the layers have to be saved between runs. In GitHub Actions, `cache-to: type=gha,mode=max` saves them. [[d-gha g-understand]]" }
      ],
      basis: "know", s: "g-cache d-gha g-understand" },

    { id: "gha", group: "cicd", imp: "more", title: "GitHub Actions: how a workflow works",
      why: "More important: 18% of DevOps postings name GitHub Actions, and so do 2 of 35 saved support and infrastructure postings. In Northern Virginia only 7% do, and GitLab (27%) and Jenkins (22%) come up more. A junior DevOps interview in 2025 asked how Jenkins differs from it. It's an easy example when a question asks for a pipeline you know.",
      what: "A workflow is a YAML file in the repository. An event, such as a push, starts it. Each job runs its steps on a fresh machine, and jobs run side by side unless one `needs` another. [[g-understand g-syntax]]",
      short: "Our release workflow had three triggers: a pull request started the checks, a push to main deployed to staging, and publishing a release deployed to production, so a person chose the moment. In somebody else's workflow, I'd read four lines first: what the token may do, whether two deployments can run at once, whether production is an environment with its own secrets and an approval, and how it gets into the cloud.",
      points: ["Say what starts it: a pull request runs the checks, a push to main goes to staging, and a release goes to production.", "Every job starts on a clean machine, and the deployment waits until the tests pass.", "Check what the token may do: read access, and more only for the job that needs it.", "Check whether two deployments can run at once, and whether production has its own secrets and an approval.", "Check how it gets into the cloud: with a stored key, or with short-lived access."],
      ex: { label: "A deploy job", code: "deploy:\n  if: github.ref == 'refs/heads/main'\n  needs: test\n  runs-on: ubuntu-latest\n  environment: production    # its own secrets and approval\n  concurrency: production    # one deployment at a time\n  permissions:\n    contents: read\n    id-token: write          # may ask for an OIDC token\n  steps:\n    - uses: actions/checkout@v7\n    - uses: aws-actions/configure-aws-credentials@v6\n      with:\n        role-to-assume: ${{ vars.DEPLOY_ROLE_ARN }}\n        aws-region: us-east-1\n    - run: ./deploy.sh \"$GITHUB_SHA\"",
        note: "For an action from outside, use the full commit hash, or a lockfile, because a tag can be moved. [[g-syntax g-oidcaws g-conc g-env g-secure]] The action versions here are the newest as of December 2026, and `ubuntu-latest` has meant Ubuntu 26.04 since November 2026. [[g-ubu26]]" },
      breaks: [
        "**A stage is skipped, and nobody notices.** Look at the `if` line and at the event that started the run.",
        "**A waiting deployment disappears.** `concurrency` keeps one running and one waiting. A newer one takes the waiting place, unless you set `queue: max`. [[g-conc]]",
        "**A bot's commit starts nothing.** What a job does with the built-in `GITHUB_TOKEN` doesn't start other workflows, with a few exceptions. [[g-token]]"
      ],
      cmds: [
        { c: "gh run view RUN_ID --log-failed", m: "The log of the failed steps, without the browser. [[gh-view]]" }
      ],
      q: "Take a workflow you know well. How does it work, and which lines would you check first in somebody else's?",
      a: "I'll take our release process at Proptimal. It had three triggers. A pull request started the checks. A push to main deployed to staging. Publishing a release on GitHub deployed to production, so a person chose the moment. Every job starts on a clean machine, so the first steps are always the same: get the code, set up the language, install the packages. The deployment waits until the tests pass. In somebody else's workflow, I'd read four lines first. What is the token allowed to do? I want read access, and more only for the job that needs it. Can two deployments run at once? Is production an environment with its own secrets and an approval? And how does it get into the cloud, with a stored key or with short-lived access? Those four tell me how much damage one bad change could do.",
      next: [
        { q: "Is it safe to use an action from outside by its tag?", a: "No, because somebody can move the tag to other code. Use the full commit hash, or a lockfile. [[g-secure]]" },
        { q: "Three deployments start within a minute. What happens?", a: "With `concurrency`, the first one runs, and the third takes the second one's place in the queue, so the second never runs. Set `queue: max` if none of them may be dropped. [[g-conc]]" },
        { q: "A bot pushes a commit, and no workflow starts. Why?", a: "What a job does with the built-in `GITHUB_TOKEN` doesn't start other workflows, with a few exceptions. [[g-token]]" }
      ],
      basis: "work", s: "g-syntax g-conc g-env g-oidc" },

    { id: "cisecret", group: "cicd", imp: "more", title: "Secrets in a pipeline, and OIDC",
      terms: ["github-oidc", "trust-policy", "iam-role", "aws-sts", "secrets-manager"],
      why: "More important: a junior DevOps interview (2025) asked how you handle secrets in CI/CD, and a 2026 interview guide for Fannie Mae asks how you build security into it. 18% of DevOps postings name secrets management (20% in Northern Virginia).",
      what: "The safest secret is the one you don't store. With OIDC (OpenID Connect), the job shows a signed token that says which repository and branch it comes from. The cloud checks it and gives access that runs out by itself. On AWS, that's a role that trusts your repository. [[g-oidc g-oidcaws]] What's left goes in the tool's secret store, for one environment only. [[g-env]]",
      short: "I'd replace the key with short-lived access, because a key that old may have been copied anywhere, and it works until somebody turns it off. I'd have AWS trust tokens from GitHub, and make a role with only the rights the deployment needs, tied to our repository and the production environment. I'd run both ways for one release, then turn the old key off, and delete it a few days later.",
      points: ["An old key may have been copied anywhere, and it works until somebody turns it off.", "With OIDC, the job shows a token that AWS trusts and gets access that runs out by itself, so nothing is stored.", "The role has only the rights the deployment needs, and its trust policy names the repository and the production environment.", "On GitHub, let only the main branch deploy to that environment, because otherwise any branch could ask for it.", "Check when the old key was last used, run both ways for one release, then turn it off and delete it a few days later."],
      breaks: [
        "**The secret is empty.** GitHub gives an empty text and no error. The run came from a fork or from Dependabot, or the secret belongs to an environment that the job doesn't name. [[g-secrets g-usesecrets]]",
        "**The role refuses the job.** The trust policy doesn't match the token. If the job names an environment, the subject ends in `:environment:production`, and the branch isn't in it. [[g-oidc]]",
        "**It leaked, although the log shows stars.** Masking hides the exact value and a few encodings of it. Anything else gets through. [[g-secrets g-src-mask]]",
        "**A stranger's code runs with your secrets.** `pull_request_target` gives the run your secrets. It gets dangerous when the workflow also fetches and runs the code of the pull request. [[g-secure g-prtdoc]] Since December 2, 2026, GitHub blocks this trigger by default in public repositories on GitHub.com, not on GitHub Enterprise Server, and an owner can allow it again by policy. [[g-prtblog]]"
      ],
      cmds: [
        { c: "aws sts get-caller-identity", m: "Put it in the job to see which account and role it really has. [[sts-who]]" }
      ],
      q: "A workflow deploys to AWS with an access key that somebody created two years ago. What would you change?",
      a: "I'd replace the key with short-lived access. A key that's two years old may have been copied anywhere, and it works until somebody turns it off. The steps are clear. I tell AWS to trust tokens from GitHub. I create a role with only the rights the deployment needs. In its trust policy I name our repository and the production environment, so a fork can't use it. And on GitHub I let only the main branch deploy to that environment, because otherwise any branch could ask for it. Then the job asks for a token, gets access for a short time, and nothing is stored. I run both ways side by side for one release. When the new one works, I turn the old key off and wait a few days before I delete it, in case something else was using it. AWS shows when a key was last used, so I'd look at that first. And I'd check that the role can't do more than deploy, because a short-lived administrator is still an administrator.",
      basis: "know", s: "g-oidcaws g-oidc g-env" },

    { id: "jenkins", group: "cicd", imp: "more", title: "Jenkins, if you've used another tool",
      why: "More important: 3 DevOps interviews in the 2026 question bank ask about Jenkins: how it differs from GitHub Actions, how it is built, and scenario questions at a large bank. It is named in about 14% of DevOps postings (22% in Northern Virginia), so ask whether the team uses it.",
      what: "Jenkins is a build server that you run yourself. The controller plans the work, agents do it, and a `Jenkinsfile` in the repository describes the pipeline. [[j-nodes j-file]]",
      short: "I haven't run Jenkins at work, but the pipeline ideas carry over: stages, tests, one image, approvals, and a `Jenkinsfile` in the repository. What's new for me is that you run the server, with its plugins, its agents and its backups. In my first week I'd read one real `Jenkinsfile`, follow a build through the console output, ask who looks after the server, and take a small fix through to a release.",
      points: ["Say openly that you haven't run Jenkins at work.", "The ideas carry over: stages, tests, one image, approvals, and a `Jenkinsfile` that sits in the repository.", "What's new is that you run the server, with its plugins, its agents and its backups.", "In the first week, read one real `Jenkinsfile`, follow a build through the console output, and ask who looks after the server.", "When a build fails, find the first error and ask what changed since the last good one."],
      table: { head: ["GitHub Actions", "Jenkins"], rows: [
        ["Workflow file", "`Jenkinsfile` [[j-file]]"],
        ["Job and step", "Stage and step [[j-syntax]]"],
        ["Runner, `runs-on`", "Agent with a label [[j-glossary]]"],
        ["Secret", "Credential, used with `withCredentials` [[j-creds j-file]]"],
        ["Reusable workflow", "Shared library [[j-shared]]"],
        ["Action, a ready-made step", "Plugin"]
      ] },
      breaks: [
        "**Builds wait and never start.** No agent with that label is online. Jenkins takes an agent offline by itself when its disk is nearly full. [[j-nodes]]",
        "**A password shows up in the process list.** With double quotes, Groovy writes the value into the command. Use single quotes, and the shell reads it. [[j-file j-creds]]",
        "**Builds run on the controller.** Jenkins recommends 0 executors there, because a build could read the controller's own files. [[j-iso]]"
      ],
      checks: [
        "Open the build, then Console Output, and read from the first error.",
        "If nothing starts, open the agent's page. If Jenkins took it offline, the reason is there."
      ],
      q: "We use Jenkins, and you've used GitHub Actions. How would you get started here?",
      a: "I haven't run Jenkins at work, so I'll say what carries over and what doesn't. The pipeline ideas are the same: stages, tests, one image, approvals. A Jenkinsfile sits in the repository like a workflow file. What's new for me is that you run the server. Somebody has to update it and its plugins, look after the agents, and take backups. So in my first week I'd read one real Jenkinsfile from start to end, follow a build through the console output, and ask who looks after the server today. Then I'd take a small fix, so I learn the whole path from a change to a release. When a build fails, I'd do what I do now: find the first error, and ask what changed since the last good one. I've learned tools quickly before. At Volvo Cars I picked up Terraform, Helm and Kubernetes in two weeks, because the work needed it.",
      basis: "bridge", s: "j-nodes j-file" },

    { id: "git", group: "cicd", imp: "more", title: "Git: taking a change back",
      why: "More important: three reported interviews asked about Git. Siemens (2026) asked about revert against reset, the reflog and deleting a branch, and the reports from Leidos and Palo Alto Networks (2025) name Git without details. 12% of DevOps postings name Git, and 17% name Git or version control.",
      what: "Git keeps the history of your code as a chain of saved versions, called commits. A commit that seems lost can usually be found in the reflog, which records where your branch has been. [[git-reflog]]",
      short: "First I'd get production working again by deploying the last good version, which may not need Git at all. Then I'd take the change out of main with `git revert`, with `-m 1` for a merge commit. I wouldn't reset main and force a push, because my colleagues already have that commit. If the author fixes the same branch, they first have to revert my revert, because Git thinks it's already merged.",
      points: ["Get production working first, by deploying the last good version.", "Take the change out with `git revert`, which adds a new commit, so everybody's history still fits together.", "For a merge commit, add `-m 1` to say which side to keep.", "Don't reset main and force a push, because somebody's work could get lost.", "If the author fixes the same branch, they first have to revert your revert, or only the new commits come in."],
      ex: { label: "A merge conflict", code: "<<<<<<< HEAD\ntimeout=30\n=======\ntimeout=60\n>>>>>>> feature", note: "The upper part is your branch, and the lower part is the one you're merging in. Keep what's right, delete the three marker lines, then `git add` and `git commit`. [[git-conflict]]" },
      breaks: [
        "**A forced push over a colleague's work.** Use `--force-with-lease`, which stops if the branch has moved since your last fetch. Better still, protect the main branch. [[git-push g-protect]]",
        "**A clean merge, and the code is broken.** One side renamed a function, and the other side still calls the old name. Git can't see that. Tests can. [[git-conflict]]",
        "**`git reset --hard`** overwrites your files. Changes that you never committed are gone. [[git-reset]]",
        "**A committed password.** A new commit that deletes it doesn't help, because it's still in the history. Replace the password first. [[g-remove]]",
        "**The code is back, but the database change is still there.** Code and data need separate undo steps."
      ],
      checks: [
        "`git log --oneline -10` and `git show COMMIT` show what changed, and when. `git diff GOOD BAD -- path/` shows only the difference between the release that works and the broken one.",
        "Is the reverted code really live? Compare the commit on the server with the one you expect."
      ],
      cmds: [
        { c: "git revert COMMIT", m: "Undoes one commit with a new one. For a merge commit, add `-m 1` to keep the main side. [[git-revert]]" },
        { c: "git merge --abort", m: "Stops a merge with conflicts and goes back to before. [[git-merge]]" },
        { c: "git bisect start", m: "Finds the commit that broke something, by cutting the list in half again and again. [[git-bisect]]" },
        { c: "git reflog", m: "Where your branch was, step by step. [[git-reflog]]" }
      ],
      deep: [
        "**Undo by situation.** An edit that you haven't added yet: `git restore FILE` puts the saved version back, and your edit is gone. A local commit that nobody has seen: `git reset --soft HEAD~1` removes the commit and keeps your files. `--soft` keeps the changes staged, `--mixed`, the default, keeps them in your files, and `--hard` throws them away. [[git-reset]]",
        "**Why both steps?** Deploying the last good version is fast, because that build already exists. Reverting the code keeps the next build from shipping the bug again.",
        "**A commit hash** is the name of one commit, worked out from its content. `git log --oneline` shows its first characters, and they're enough for a command. `git switch --detach HASH` shows the files as they were then, and `git switch -` brings you back.",
        "`git restore --staged FILE` takes a file out of the next commit and keeps your edit. A change that you never committed is not in the reflog, so nothing brings it back."
      ],
      q: "The last merge to main broke production. How do you take it back?",
      a: "First I get production working again, by deploying the last good version. If the old image is still there, I don't need Git for that. Then I take the change out of main with git revert. It makes a new commit that does the opposite, so everybody's history still fits together. I wouldn't reset main and force a push, because my colleagues already have that commit, and somebody's work could get lost. If it was a merge commit, revert has to know which side to keep, so I add dash m 1. There's one catch. Git now thinks that this branch is already merged. If the author fixes the bug on the same branch and merges it again, only the new commits come in. So they first have to revert my revert. I'd tell them that in the ticket. And then I'd ask why the checks let it through, and add the test that would have stopped it.",
      basis: "know", s: "git-revert git-reset git-merge" },

    // ---------------------------------------------------------------- infrastructure as code
    { id: "state", group: "iac", imp: "more", title: "Terraform state and the lock",
      terms: ["terraform-state", "terraform-backend", "state-lock", "terraform-workspace"],
      why: "More important: PwC (2025) asked how Terraform state works and how you manage it in a team, NVIDIA's platform design round (2026) included it, and two interview guides ask how you'd lay out Terraform for a large system or several Regions. 58% of DevOps postings name Terraform.",
      what: "State is the record that links each line of your code to one real thing in the cloud. A team keeps it in one shared place, such as an S3 bucket with versions and encryption turned on. A lock stops two runs from changing it at the same time. [[t-purpose t-state t-lock t-s3]]",
      short: "I'd read the whole message, because two problems start with the same words. \"Access denied\" means the job's role can't write the lock file, so I'd fix the permission. A Lock Info part says who took the lock: if that run is still working, I'd wait, and if it was canceled, I'd read its log, tell the team, unlock with the ID, and run a plan to see what it left undone.",
      points: ["Read to the end: \"access denied\" means the role can't write the lock file, and unlocking doesn't help.", "A Lock Info part says who took the lock and when, so find that run in the pipeline's history.", "If the run is still working, wait.", "If it was canceled, read its log, tell the team, and unlock with the ID from the message.", "Run a plan to see what it left undone, then allow only one apply at a time."],
      ex: { label: "A shared state with a lock", code: "terraform {\n  backend \"s3\" {\n    bucket       = \"acme-tf-state\"\n    key          = \"orders/prod.tfstate\"\n    region       = \"us-east-1\"\n    encrypt      = true\n    use_lockfile = true\n  }\n}", note: "Locking through a DynamoDB table still works in Terraform 1.17 (December 2026), but it's deprecated. [[t-s3]]" },
      breaks: [
        "**`Error acquiring the state lock`.** Read to the end. With a Lock Info part, someone holds it, or a dead run left it. With \"access denied\", the role may not write the lock file, and unlocking doesn't help. [[t-src-lock t-src-s3]]",
        "**The plan wants to create everything.** Terraform opened an empty state: wrong folder, wrong workspace, wrong key. Don't apply. [[t-purpose t-ws]]",
        "**Passwords in plain text.** `sensitive = true` only hides them on the screen. They're still in the state file, and `terraform output -json` and `-raw` show them. [[t-sens]]"
      ],
      cmds: [
        { c: "terraform state list", m: "What Terraform thinks it owns. [[t-statecmd]]" },
        { c: "terraform state pull > backup.tfstate", m: "A copy before you do anything risky. It can hold passwords, so delete it afterwards. [[t-recover t-sens]]" },
        { c: "terraform force-unlock LOCK_ID", m: "Only when you know that the run is dead. [[t-lock t-force]]" }
      ],
      q: "Every Terraform job has failed for three hours with \"Error acquiring the state lock\". What do you do?",
      a: "I read the whole message, because two different problems start with the same words. If it says access denied, nobody has to hold the lock. The job's role just can't write the lock file, so I fix the permission. If there's a Lock Info part, it tells me who took the lock and when. I look for that run in the pipeline's history. If it's still working, I wait. If somebody canceled it three hours ago, the lock is left over. Before I remove it, I read the log of that run, because it may have changed half of its things already. I tell the team, unlock it with the ID from the message, and run a plan. The plan shows what the canceled run left undone. And then I'd fix the reason: one apply at a time, and a new run may not cancel one that has started.",
      basis: "know", own: "How you stored and locked the state at Volvo Cars, if you remember it.", s: "t-src-lock t-force t-s3 g-conc" },

    { id: "apply", group: "iac", imp: "more", title: "Plan, apply, and an apply that fails halfway",
      terms: ["terraform-plan", "tainted", "terraform-import", "terraform-state"],
      why: "More important: reported interviews from 2025 ask you to write Terraform for five servers, read a piece of it and explain it (Optum), and say what it does in particular situations (dunnhumby). 58% of DevOps postings name Terraform.",
      what: "Plan compares the code, the state and the real cloud, and shows what would change. Apply does it. If apply fails partway, Terraform keeps what's finished and records it. It doesn't go back. Things that don't depend on the failed part still get made. [[t-plan t-applytut t-src-walk]]",
      short: "Eight things exist, and Terraform wrote them down. The one that failed is missing or half made, what depends on it was never started, and nothing was undone. The error names the permission, so I'd fix that first through a reviewed change, and I wouldn't create the missing piece by hand. Then I'd run a new plan, which should show only the rest, apply it, and plan once more.",
      points: ["Terraform keeps the eight finished things and records them, and it undoes nothing.", "The failed one is missing or half made, and what depends on it was never started.", "Fix the permission from the error first, through a reviewed change.", "Don't create the missing piece by hand, because Terraform wouldn't know about it and would try to make a second one.", "Run a new plan, which should show only the rest, then apply, and plan once more to see that nothing is left."],
      table: { head: ["In the plan", "It means", "How careful"], rows: [
        ["`+`", "Create [[t-manage]]", "Check names and sizes"],
        ["`~`", "Change in place [[t-manage]]", "Does it cause a restart?"],
        ["`-`", "Destroy [[t-manage]]", "Stop and make sure"],
        ["`-/+`", "Destroy, then create again [[t-manage]]", "Stop. On a database, the data is gone"]
      ] },
      breaks: [
        "**A rename destroys and creates.** You gave a resource a new name in the code. A `moved` block tells Terraform that it's the same thing. [[t-moved]]",
        "**`already exists`.** The object is real, but the state doesn't know it. Import it. [[t-import]]",
        "**One removed from the middle, six others change.** With `count`, everything after it gets a new number. `for_each` uses names. [[t-count110 t-foreach]]",
        "**`Saved plan is stale`.** The state changed after the plan was saved. Make a new plan. [[t-src-stale]]"
      ],
      cmds: [
        { c: "terraform plan -out=tfplan", m: "Saves the plan, so apply does exactly what was reviewed. [[t-plan]]" },
        { c: "terraform apply tfplan", m: "Runs that plan and asks nothing. [[t-apply]]" }
      ],
      q: "An apply finishes 8 of 14 things and stops with an access error. What's true now, and what do you do?",
      a: "Eight things exist, and Terraform wrote them down. The one that failed isn't there, or it's half made. What depends on it was never started. Nothing was undone. So the environment is incomplete, but Terraform knows exactly what's missing, and that's good. The error names the permission, so I fix that first, through a reviewed change. I don't create the missing piece by hand, because Terraform wouldn't know about it and would try to make a second one. Then I run a new plan. It should show only the rest. If it shows more, I find out why before I go on. I apply, and I plan once more to see that nothing is left. If somebody is waiting, I'd tell them after each step: what's done, what's missing, and when I'll write again. I used Terraform for our Azure platform at Volvo Cars, and reading the plan first is the habit I'd bring.",
      basis: "work", s: "t-applytut t-src-walk t-import" },

    { id: "drift", group: "iac", imp: "more", title: "Drift and import",
      why: "More important: a saved DevOps posting requires CloudFormation work that includes drift, 6% of DevOps postings mention it, and NVIDIA's platform interview (2026) asked about it in its GitOps scenarios. The Terraform Associate exam covers both drift and import, so be ready to explain each in a sentence.",
      what: "Drift means that the real thing no longer matches the code, usually because somebody changed it by hand. Every plan checks for it. Import brings something that already exists under the code's control. [[t-drift t-plan t-import]]",
      short: "The same difference every day means that something keeps making it, and here it's most likely the autoscaler, which adds machines when there's load. So I wouldn't apply, because at a busy time that would cut the group from seven to four. The autoscaler should own the current count, and the code the lowest and highest, so I'd tell Terraform to ignore changes to that one setting.",
      points: ["The same difference every day means that something keeps making it, so it isn't somebody's mistake.", "Most likely it's the autoscaler, which adds machines when there's load.", "Don't apply, because at a busy time that would cut the group from seven machines to four.", "Decide who owns the number: the autoscaler the current count, and the code the lowest and the highest.", "Tell Terraform to ignore changes to that one setting with `ignore_changes`, and keep that list short."],
      table: { head: ["You want to", "Use"], rows: [
        ["Undo a change made by hand", "A normal `terraform apply` [[t-drift]]"],
        ["Keep it", "Put it in the code. The next plan is empty [[t-drift]]"],
        ["Let another tool own one setting", "`ignore_changes` [[t-life]]"],
        ["Take over something that exists", "An `import` block, then plan [[t-import]]"],
        ["Stop managing it, but keep it", "A `removed` block with `destroy = false` [[t-removed]]"]
      ] },
      breaks: [
        "**Last night's fix disappears, or stays forever.** Someone opened a port during an incident. If the rules are written inside the security group, the next apply closes it, because it was never in the code. If each rule is a resource of its own, Terraform doesn't see the extra one, and the port stays open. [[t-drift tf-sg]]",
        "**An import that also changes things.** The apply that imports makes every other change in the plan too. Go on only when you expect every one of them. [[t-stimport]]",
        "**Things Terraform doesn't know.** A server that was made by hand never shows up in a plan. [[t-purpose]]"
      ],
      cmds: [
        { c: "terraform plan -detailed-exitcode", m: "Returns 0 for no changes, 1 for an error and 2 for changes. Good for a nightly check. [[t-plan]]" }
      ],
      q: "The nightly check says that a server group has 7 machines and the code says 4. It says so every day. What's going on?",
      a: "If the same difference comes back every day, something keeps making it. Here it's most likely the autoscaler. It adds machines when there's load, and that's its job. So this isn't somebody's mistake, and the worst thing I could do is apply. At a busy time, Terraform would cut the group from seven machines to four. The real question is who owns that number. I'd say that the autoscaler owns the current count, and the code owns the lowest and the highest value. So I tell Terraform to ignore changes to that one setting. Then the nightly check is quiet, and when it does report something, people take it seriously. I'd keep that list of ignored settings short, because each one is something Terraform will never warn me about again.",
      next: [
        { q: "Somebody opened a port by hand during an incident. What happens at the next apply?", a: "If the rules are written inside the security group, the next apply closes it, because it was never in the code. If each rule is a resource of its own, Terraform doesn't see the extra one, and the port stays open. [[t-drift tf-sg]]" },
        { q: "How do you bring a server that was made by hand under Terraform?", a: "With an `import` block, and then a plan. The apply that imports also makes every other change in the plan, so go on only when you expect every one of them. [[t-import t-stimport]]" },
        { q: "How would a nightly job notice drift?", a: "`terraform plan -detailed-exitcode` returns 0 for no changes, 1 for an error and 2 for changes. A server that Terraform doesn't know about never shows up there. [[t-plan t-purpose]]" },
        { q: "What is configuration drift, and how do you deal with it?", a: "The real resource no longer matches its code, usually because someone changed it in the console during an incident. I find it with `terraform plan -refresh-only`, or with drift detection in CloudFormation. Then I decide which side is right. A change that was wanted goes into the code, and a normal `terraform apply` undoes the rest. In CloudFormation, deploying the same template again changes nothing, because a normal change set compares templates and not the real resources, so I use a drift-aware change set or change the resource back by hand. To prevent it, changes go through the pipeline, and most people can only read in the console. [[t-drift]]" }
      ],
      deep: [
        "**Two sides keep changing it back.** Every apply removes a security group rule, and the operations team adds it again by hand. CloudTrail shows who adds it (`AuthorizeSecurityGroupIngress`). Ask why they need it, and then put the rule into the code or stop the change by hand.",
        "**Immutable infrastructure** prevents drift on servers: you replace them with new ones built from a known image, and never change them in place."
      ],
      basis: "know", s: "t-life t-drift" },

    { id: "cfn", group: "iac", imp: "more", title: "CloudFormation next to Terraform",
      terms: ["cfn-stack", "change-set", "rollback-complete", "update-rollback-failed", "deletion-policy"],
      why: "More important for AWS jobs, such as an AWS support engineer whose interview covers deployment. For other DevOps jobs it's Less important: only about 10% of DevOps postings name CloudFormation (17% in Northern Virginia), against 58% for Terraform.",
      what: "CloudFormation is AWS's own tool. A template describes the resources, and a stack is the group made from it. The big difference shows when a change fails: CloudFormation goes back by default, except in its express mode, and Terraform keeps what worked. [[a-what a-fail a-express t-applytut]]",
      short: "Terraform stops and keeps what worked, and CloudFormation by default goes back to the last version that worked. So after a failed apply the environment is half done, and I'd fix the cause, plan again and apply. After a failed update it's usually back where it was, and I'd look for the reason in the stack's events. If the way back fails too, I'd fix that part and let the rollback continue.",
      points: ["Terraform stops and keeps what worked, so the environment is half done.", "CloudFormation goes back by default to the last version that worked.", "With Terraform, the next step is yours: fix the cause, plan again, and apply.", "With CloudFormation, find out why in the stack's events, and if the way back failed too, fix that part and let the rollback continue.", "Neither of them brings back rows in a table."],
      table: { head: ["Stack status", "What happened", "What you can do"], rows: [
        ["`ROLLBACK_COMPLETE`", "The first create failed and was cleaned up [[a-status2]]", "Read the events, delete the stack, create it again"],
        ["`UPDATE_ROLLBACK_COMPLETE`", "The update failed, and the old version is back [[a-status2]]", "Fix it and try again"],
        ["`UPDATE_ROLLBACK_FAILED`", "The update failed, and so did the way back [[a-cont]]", "Fix the cause, then continue the rollback"]
      ] },
      breaks: [
        "**Someone deleted a part by hand.** The update fails, CloudFormation wants to go back, and the part isn't there. [[a-cont a-trouble]]",
        "**The preview was fine, and the update still failed.** A change set shows what would change. It doesn't promise that it works. [[a-change]]",
        "**A skipped resource.** After `--resources-to-skip` it looks fine in the list, but it may not match the template. Repair it before the next update. [[a-cont]]"
      ],
      cmds: [
        { c: "aws cloudformation describe-stack-events --stack-name NAME", m: "The newest line comes first, and older updates are in the same list. So go down to the start of the last update, and read its first FAILED line. If the rollback failed too, read that failure separately. [[a-status2 a-trouble]]" },
        { c: "aws cloudformation continue-update-rollback --stack-name NAME", m: "Goes on with the way back, once the cause is fixed. [[a-cont]]" }
      ],
      q: "What's the difference between a failed Terraform apply and a failed CloudFormation update?",
      a: "Terraform stops and keeps what worked. CloudFormation goes back to the last version that worked. So after a failed apply, the environment is half done, and the next step is mine: fix the cause, plan again, apply. After a failed stack update, the environment is usually back where it was, and my work is to find out why, in the stack's events. Each one gets stuck in its own way. With Terraform, it's often a lock that was left behind, or something that exists but isn't in the state. With CloudFormation, it's the case where the way back fails too, often because someone changed or deleted a part by hand. Then I fix that part and let the rollback continue. Neither of them brings back rows in a table. To be open about it, I used Terraform on Azure at Volvo Cars, and I know CloudFormation from its documentation, so I'd say so if you asked for a detail I haven't seen.",
      basis: "know", s: "a-fail t-applytut a-cont" },

    { id: "ansible", group: "iac", imp: "more", title: "Ansible: setting up servers",
      terms: ["ansible", "configuration-management", "idempotent"],
      why: "More important: about 23% of DevOps postings name Ansible, and 34% in Northern Virginia. Of 35 saved support and infrastructure postings, one requires it and another names it. Two reported interviews from 2024 and 2026 asked about it, one of them in a shared-screen session. Be able to explain the inventory, the playbook, roles, handlers and check mode.",
      what: "Terraform creates the servers. Ansible sets them up: packages, files, users, services. It needs no agent on the server. It logs in over SSH and runs a playbook, which is a YAML file with tasks. [[an-intro an-play]] **Idempotent** means that a second run changes nothing if everything is already right. [[an-gloss an-intro]]",
      short: "Terraform makes the machine, and Ansible sets it up. Terraform is good at things you create and delete, such as networks, servers and databases, and it keeps a record of them. Ansible is good at what's inside a server, such as packages, files and services. It keeps no record like that, but looks at the server and changes only what's different.",
      points: ["Terraform makes the machine, and Ansible sets it up.", "Terraform keeps a record of what it made, such as networks, servers and databases.", "Ansible has no record like that: it looks at the server and changes only what's different.", "With containers there's less for Ansible to do, because the setup is already in the image.", "Run it in check mode on one server first, read the differences, and only then on all of them."],
      ex: { label: "A small playbook", code: "- name: Web servers\n  hosts: web\n  become: true\n  tasks:\n    - name: Write the nginx settings\n      ansible.builtin.template:\n        src: nginx.conf.j2\n        dest: /etc/nginx/nginx.conf\n      notify: Restart nginx\n  handlers:\n    - name: Restart nginx\n      ansible.builtin.service:\n        name: nginx\n        state: restarted", note: "The handler at the end runs only if the file really changed. [[an-hand]]" },
      breaks: [
        "**It changes something on every run.** Most modules check first, but not all of them. A plain shell command runs each time. [[an-play]]",
        "**One server is different now.** If a task fails on one server, Ansible leaves it out of the rest and goes on with the others. [[an-play]]",
        "**Passwords in the playbook.** Encrypt them with Ansible Vault, or read them from a secret store. [[an-vault]]"
      ],
      cmds: [
        { c: "ansible-playbook site.yml --check --diff --limit HOST", m: "Shows what would change on one server. Normally it changes nothing, but a task with `check_mode: false` still runs. [[an-check]]" }
      ],
      q: "Where would you stop using Terraform and start using Ansible?",
      a: "Terraform makes the machine, and Ansible sets it up. That's the short answer. If you'd like more: Terraform is good at things you create and delete, such as networks, servers and databases, and it keeps a record of them. Ansible is good at what's inside a server, such as packages, files and services. It has no record like that. It looks at the server and changes only what's different. With containers, there's less for Ansible to do, because the setup is already in the image. It still helps with older servers, with network devices, and with machines that you can't simply replace. I haven't used Ansible at work, so I know it from its documentation. The part that carries over is the habit. I'd run it in check mode on one server first, read the differences, and only then run it on all of them.",
      basis: "know", s: "an-intro an-play an-check" },

    // ---------------------------------------------------------------- Azure and Windows (added 2026-12-23)
    { id: "azure", group: "cloud", imp: "more", title: "Azure for a DevOps or platform job: AKS, Pipelines and Bicep",
      terms: ["azure-resource-manager", "managed-identity", "azure-rbac", "arm-what-if", "log-analytics-workspace"],
      why: "More important: about 31% of DevOps postings name Azure, and 39% in Northern Virginia. It's also in 6 of the 10 DevOps, SRE, platform and cloud operations postings saved for this search. If you know AWS and GitHub, learn the Azure name for each part, and the few places where Azure works differently.",
      what: "DevOps work on Azure has the same parts as on AWS, under other names. **AKS** runs Kubernetes, **ACR** (Azure Container Registry) holds the images, **Azure Pipelines** runs builds and releases, **Bicep** describes the resources, and **Azure Monitor** collects metrics and logs. Kubernetes itself is the same, so the other Kubernetes topics apply as they are. [[az-akspools az-acr az-pipe az-bicep az-k8smon]]",
      short: "Most of it carries over, because the ideas are the same and only the names change. On AKS I'd debug a Pod the way I do anywhere: the events first, then the log of the container that died. The cluster pulls images from ACR with its own identity, so a pull error is usually a missing role. I'd ask whether the team uses Terraform or Bicep, and learn KQL to search the logs.",
      points: ["The ideas carry over, and mostly the names change, such as AKS for EKS.", "Debug a Pod on AKS as anywhere: the events first, then the log of the container that died.", "A pull error is usually a missing role on the registry, and `az aks check-acr` tests that from the cluster.", "Workload ID for Pods, and a service connection with federation for the pipeline, mean that no key is stored.", "Ask whether the team uses Terraform or Bicep, and learn KQL early, because that's how you search the logs."],
      table: { head: ["On AWS or GitHub", "On Azure", "What's different"], rows: [
        ["EKS", "AKS [[az-akspools]]", "Nodes come in node pools. A system pool runs cluster parts such as CoreDNS, and user pools run your apps. In production, a single system pool needs at least two nodes, and three are recommended [[az-akspools]]"],
        ["ECR, and a node role that may pull", "ACR, joined with `az aks update --attach-acr` [[az-acr]]", "It gives the cluster's kubelet identity the AcrPull role on the registry [[az-acr]]"],
        ["IRSA or EKS Pod Identity", "Microsoft Entra Workload ID [[az-wid]]", "The service account gets an annotation with the identity's client ID, and the Pod needs the label `azure.workload.identity/use: \"true\"` [[az-wid az-widdeploy]]"],
        ["A GitHub Actions workflow", "An Azure Pipelines YAML file [[az-pipe]]", "Stages hold jobs, and jobs hold steps. Each job runs on an agent. An environment can hold a run until approvals and checks pass [[az-pipe]]"],
        ["GitHub OIDC to an AWS role", "A service connection with workload identity federation [[az-armconn]]", "Microsoft recommends it, because no secret is stored [[az-armconn]]"],
        ["CloudFormation, or Terraform", "Bicep, or Terraform [[az-bicep]]", "Bicep has no state file: Azure itself is the record. `what-if` shows what would change before you deploy [[az-bicep]]"],
        ["CloudWatch", "Azure Monitor [[az-k8smon]]", "Container logs go to a Log Analytics workspace, searched with KQL (Kusto Query Language). Cluster metrics can go to managed Prometheus, read with PromQL and Managed Grafana [[az-k8smon az-la]]"]
      ] },
      breaks: [
        "**The image doesn't pull on AKS.** The kubelet identity has no pull role on that registry, for example after a new registry or a new cluster. `az aks check-acr` tests it from the cluster. [[az-acr]]",
        "**A cluster on an old version.** AKS supports three minor versions, about 12 months each. From June 1, 2027 (planned as of December 2026), it upgrades a cluster by itself once the cluster has stayed on an unsupported version past a 60-day grace period. That upgrade doesn't wait for your maintenance window, and it can override a Pod Disruption Budget (the limit on how many Pods may be down at once) that blocks a node drain. Azure Linux 2.0 node images were removed on October 31, 2026, so node pools still on them can't scale. [[az-aksver]]",
        "**Ingress NGINX on AKS.** Microsoft's managed NGINX in the application routing add-on got only critical security patches, and only through November 2026. Plan the move to the Gateway API or another controller. [[az-nginx k-ingretire]]",
        "**A Pod loses its Azure access after a restart.** Without the `azure.workload.identity/use` label, Workload ID doesn't set the Pod up. [[az-wid]]"
      ],
      cmds: [
        { c: "az aks check-acr --resource-group RG --name CLUSTER --acr REGISTRY.azurecr.io", m: "Checks that the cluster can reach and pull from the registry. [[az-acr]]" },
        { c: "az aks get-upgrades --resource-group RG --name CLUSTER", m: "The versions this cluster can move to next. [[az-aksver]]" }
      ],
      q: "This team runs on Azure, and you've used AWS. How would you get productive here?",
      a: "Most of it carries over, because the ideas are the same and only the names change. Kubernetes is Kubernetes, so on AKS I'd debug a Pod the way I do anywhere: the events first, then the log of the container that died. The images live in Azure Container Registry, and the cluster pulls them with its own identity. So a pull error there is usually a missing role on the registry, and there's a command that checks it. For a Pod that needs Azure access, Workload ID works like IRSA on EKS: the Pod's service account is trusted, and no key is stored. In the pipeline, whether it's Azure Pipelines or GitHub Actions, I'd want a service connection with federation, not a stored secret. For the infrastructure I'd ask if the team uses Terraform or Bicep. I've used Terraform on Azure, and Bicep has no state file, which is one less thing to lose. In my first weeks I'd learn KQL, because that's how you search the logs.",
      basis: "bridge", s: "az-acr az-wid az-armconn az-bicep az-la" },

    { id: "windows", group: "cloud", imp: "less", title: "Windows Server and PowerShell, for a Linux person",
      terms: ["event-viewer", "test-netconnection", "active-directory", "rdp"],
      why: "Less important for most DevOps jobs: about 9% of DevOps postings name PowerShell, and 20% in Northern Virginia. Two reported DevOps interviews from 2025, at Leidos and PwC, asked about it. If a posting names Windows Server, IIS (Microsoft's web server) or Active Directory, make this More important.",
      what: "The questions are the same as on Linux: is the service running, what do the logs say, and can this machine reach that port? Only the commands differ. PowerShell passes objects from one command to the next, not lines of text, so you pick a field by its name instead of cutting columns. [[ps-pipe]]",
      short: "I'd ask the questions I ask on Linux and change only the commands. `Get-Service` shows whether it's running, `Get-WinEvent` reads the event logs, so I'd filter them to the hour around the failure, and `Test-NetConnection` with a port tells me if a connection opens. What I'd change is how I read output: PowerShell passes objects, so I'd filter by a field's name instead of cutting columns.",
      points: ["The questions are the same as on Linux: is it running, what do the logs say, and can the network reach it?", "`Get-Service` shows whether the service is running, for stopped services too.", "`Get-WinEvent` reads the event logs, newest first, so filter them to the hour around the failure.", "`Test-NetConnection` with a port tests the path, and `Get-NetTCPConnection` on the server shows what's listening.", "PowerShell passes objects, so filter by a field's name instead of cutting columns."],
      table: { head: ["On Linux", "In PowerShell", "Note"], rows: [
        ["`systemctl status NAME`", "`Get-Service NAME` [[ps-getsvc]]", "Shows running and stopped services [[ps-getsvc]]"],
        ["`journalctl`, `/var/log`", "`Get-WinEvent` [[ps-winevent]]", "Reads the System and Application logs, newest first [[ps-winevent]]"],
        ["`nc -zv HOST PORT`", "`Test-NetConnection HOST -Port PORT` [[ps-tnc]]", "Look for `TcpTestSucceeded : True` [[ps-tnc]]"],
        ["`ss -tln`", "`Get-NetTCPConnection -State Listen` [[ps-nettcp]]", "Add `-LocalPort 443` for one port [[ps-nettcp]]"],
        ["The exit status, `$?`", "`$LASTEXITCODE` [[ps-auto]]", "The exit code of the last program or script that ran [[ps-auto]]"],
        ["`ssh`", "`ssh`, or Remote Desktop [[win-ssh]]", "OpenSSH is installed but not turned on in Windows Server 2025. On 2019 and 2022, you add it as an optional feature [[win-ssh]]"]
      ] },
      breaks: [
        "**A script won't run.** On Windows servers the execution policy is RemoteSigned by default, so a script downloaded from the internet needs a signature. Microsoft says the policy isn't a security boundary, so don't count on it to stop anyone. [[ps-exec]]",
        "**Text tricks don't work.** The output is objects, so `grep` and column numbers don't fit. Filter with `Where-Object` and a field name. [[ps-pipe]]",
        "**The port test says False.** No TCP connection opened: a firewall, nothing listening, or the wrong address. On the server, check that something listens on that port. [[ps-tnc ps-nettcp]]"
      ],
      cmds: [
        { c: "Get-WinEvent -FilterHashtable @{ LogName='System'; StartTime=(Get-Date).AddHours(-2) } -MaxEvents 50", m: "The newest 50 events of the last two hours in the System log. [[ps-winevent]]" },
        { c: "Test-NetConnection web01 -Port 443", m: "Can this machine open a TCP connection to that port? [[ps-tnc]]" }
      ],
      q: "Our servers run Windows. How would you troubleshoot a service there, coming from Linux?",
      a: "I'd ask the questions I ask on Linux and change only the commands. First, is the service running? Get-Service shows that, for stopped services too. Second, what do the logs say? On Windows they're event logs, and Get-WinEvent reads the System and Application logs, newest first, so I'd filter them to the hour around the failure. Third, can the network reach it? Test-NetConnection with a port tells me if a TCP connection opens, and on the server Get-NetTCPConnection shows what's listening. The habit I'd change is how I read output. PowerShell passes objects, not text, so I filter by a field's name instead of cutting columns. Most of my work has been on Linux, so I'd say that openly, and in my first weeks I'd learn how the team connects to its servers and which tools it uses every day.",
      next: [
        { q: "A script from the internet won't run on the server. Why?", a: "On Windows servers the execution policy is RemoteSigned by default, so a script downloaded from the internet needs a signature. Microsoft says the policy isn't a security boundary, so don't count on it to stop anyone. [[ps-exec]]" },
        { q: "`Test-NetConnection` says `TcpTestSucceeded : False`. What now?", a: "No TCP connection opened: a firewall, nothing listening, or the wrong address. On the server, `Get-NetTCPConnection -State Listen` shows whether something listens on that port. [[ps-tnc ps-nettcp]]" },
        { q: "Can you use SSH to get into a Windows server?", a: "Yes, but OpenSSH isn't turned on by default: in Windows Server 2025 it's installed, and on 2019 and 2022 you add it as an optional feature. Otherwise it's Remote Desktop. [[win-ssh]]" }
      ],
      basis: "bridge", s: "ps-getsvc ps-winevent ps-tnc ps-nettcp ps-pipe" },

    // ---------------------------------------------------------------- added from the question bank map (2026-12-23)
    { id: "azvm", group: "cloud", imp: "less", title: "An Azure VM: create it, and get in when Remote Desktop fails",
      terms: ["rdp", "network-security-group", "managed-identity"],
      why: "Less important for most DevOps jobs. Two questions in Microsoft support interview reports from April 2024, possibly from one interview, asked how to deploy a VM and how to troubleshoot one you can't reach over Remote Desktop. Make it More important for an Azure support or cloud operations job.",
      what: "A VM in Azure lives in a resource group, with a network interface (NIC), a private and usually a public IP address, and a **network security group** (NSG): the firewall rules on the NIC or the subnet. `az vm create` builds the VM and these parts in one step. On a new Windows VM, only Remote Desktop (RDP, port 3389) is open from outside. [[az-vmcli az-rdp]]",
      short: "I'd go from the outside in and change as little as I can. First, is there a way in at all, such as a public IP or a VPN? Then I'd check whether a network security group rule blocks port 3389, and whether Windows came up, with Resource Health and the boot diagnostics screenshot. Resets come after that, and a redeploy last, because it wipes the temporary disk.",
      points: ["Go from the outside in, and change as little as you can at each step.", "If Connect is grayed out, the VM has no public IP, so they need a VPN or another way into the network.", "IP flow verify in Network Watcher shows whether a security group rule blocks port 3389 from their address.", "Resource Health and the boot diagnostics screenshot show whether Windows came up.", "Then come the resets and a restart, and last a redeploy, because it wipes the temporary disk."],
      breaks: [
        "**Connect is grayed out in the portal.** The VM has no public IP, and there's no VPN or ExpressRoute into its network. [[az-rdp]]",
        "**An NSG rule blocks port 3389,** on the subnet or on the NIC. IP flow verify in Network Watcher names the rule, and the effective security rules show both levels together. [[az-rdp]]",
        "**Windows itself didn't come up.** The boot diagnostics screenshot shows what the screen of the VM shows. [[az-rdp]]",
        "**Redeploy loses data.** It moves the VM to a new host, so the temporary disk is wiped and a dynamic IP address can change. Use it last. [[az-rdp]]"
      ],
      cmds: [
        { c: "az group create --name RG --location centralus", m: "Makes the resource group that holds the VM and its parts. [[az-vmcli]]" },
        { c: "az vm create --resource-group RG --name VM --image Win2022AzureEditionCore --public-ip-sku Standard --admin-username USER", m: "Creates a Windows Server 2022 VM with its network parts. It asks for the password. [[az-vmcli]]" },
        { c: "az vm open-port --port 80 --resource-group RG --name VM", m: "Opens port 80 from outside, for a web server. [[az-vmcli]]" },
        { c: "az vm run-command invoke -g RG -n VM --command-id RunPowerShellScript --scripts \"hostname\"", m: "Runs a PowerShell command inside the VM without logging in, which helps when Remote Desktop is the broken part. [[az-vmcli]]" }
      ],
      q: "A customer can't connect to their Windows VM in Azure over Remote Desktop. How do you work through it?",
      a: "I'd go from the outside in, and change as little as I can at each step. First, is there a way in at all? If Connect is grayed out in the portal, the VM has no public IP, so they need a VPN or another path into the network. Then the network security group: IP flow verify in Network Watcher tells me if a rule blocks port 3389 from their address, and the effective rules show the subnet's and the NIC's rules together. Then the VM itself: Resource Health, and the boot diagnostics screenshot, which shows whether Windows came up at all. If the VM looks fine, Remote Desktop inside it may be broken, and the portal can reset its configuration without a login. After that come the heavier steps: reset the NIC, restart, and as a last step redeploy to a new host, which wipes the temporary disk and can change a dynamic IP. And I'd check their side too: their own firewall has to let port 3389 out.",
      next: [
        { q: "How would you deploy a VM, and make it repeatable?", a: "For one VM, the CLI: a resource group, then `az vm create` with the image, the size and the admin user. For anything that has to exist twice, the same thing in Bicep or Terraform, kept in Git and run by a pipeline. If the VM has to reach other Azure services, it gets a managed identity, not a stored key. [[az-vmcli az-bicep az-mi]]" },
        { q: "The NSG allows 3389 and the VM is healthy, but it still fails.", a: "Then the path or the customer's side. Network Watcher's next hop shows whether traffic goes somewhere unexpected, such as a firewall appliance. The customer's own firewall has to let outbound 3389 through. And a reset of the password or the Remote Desktop settings from the portal fixes a wrong login or a broken setting inside Windows. [[az-rdp]]" }
      ],
      basis: "know", s: "az-rdp az-vmcli" }
  ]);
})();

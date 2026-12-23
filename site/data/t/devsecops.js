// Term cards, primary topic DevSecOps and CI/CD. A merged card keeps the other wording under also.
// Fields: id, term, full, topic, topics, roles, match (aliases), short, more, ex, vs, test, see, zh/py/zhTw/zhSrc (Mandarin), from.
window.GLOSSARY = (window.GLOSSARY || []).concat([
  {
    "id": "devsecops",
    "term": "DevSecOps",
    "full": "Development, security, and operations",
    "topic": "devsecops",
    "match": [
      "devsecops"
    ],
    "short": "A way of working where security checks run inside every stage of building and shipping software, not as a final gate.",
    "more": "GitLab sells itself as a DevSecOps platform: planning, source control, CI/CD, registries, and security scanning in one application. The phrase \"shift left\" means moving security checks earlier, to the commit and the merge request, where fixes are cheaper.",
    "ex": "A developer opens a merge request and sees two new SAST findings next to the diff before any reviewer looks at it.",
    "vs": "DevOps joins development and operations. DevSecOps adds security work to the same pipeline and the same people.",
    "test": "Name the use cases GitLab sells against (SCM, CI, CD, DevSecOps, Agile Planning) and say that the value is one platform, so findings land where developers already work.",
    "see": [
      "sast",
      "security-policy",
      "use-case-adoption"
    ],
    "topics": [
      "devsecops"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:devsecops"
    ]
  },
  {
    "id": "gitlab-ci-yml",
    "term": ".gitlab-ci.yml",
    "full": "",
    "topic": "devsecops",
    "match": [
      ".gitlab-ci.yml",
      "gitlab-ci.yml"
    ],
    "short": "The YAML file at the root of a repository that defines a project's CI/CD pipeline.",
    "more": "It lists jobs, the stage of each, and keywords such as `script`, `rules`, `needs`, `variables`, `artifacts`, and `include`. If no stages are defined, the defaults are `.pre`, `build`, `test`, `deploy`, `.post`, and a job with no stage goes to `test`. The pipeline editor validates the file and shows the full configuration with all includes expanded.",
    "ex": "`include:\n  - template: Jobs/SAST.gitlab-ci.yml\nunit:\n  stage: test\n  script: pytest`",
    "vs": "GitHub Actions uses many workflow files in `.github/workflows/`. GitLab uses one entry file that can pull in others with `include`.",
    "test": "When a pipeline will not start, open the pipeline editor or CI Lint first: a YAML or `rules` error stops the whole pipeline before any job runs.",
    "see": [
      "pipeline",
      "runner",
      "artifacts"
    ],
    "topics": [
      "devsecops"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:gitlab-ci-yml"
    ]
  },
  {
    "id": "pipeline",
    "term": "Pipeline",
    "full": "",
    "topic": "devsecops",
    "local": true,
    "match": [
      "pipeline",
      "pipelines"
    ],
    "short": "One run of the jobs defined in `.gitlab-ci.yml`, grouped into stages that run in order.",
    "more": "Jobs in the same stage run in parallel, and a stage starts after the previous one succeeds. `needs` lets a job start as soon as the jobs it names finish, ignoring stage order. Pipeline types include branch, tag, merge request, merged results, scheduled, and downstream pipelines.",
    "ex": "A push to `feature/login` starts a branch pipeline: `build` (1 job), then `test` (3 parallel jobs), then `deploy` (skipped by `rules`).",
    "vs": "A job is one unit of work run by one runner. A pipeline is the whole set of jobs for one commit or event.",
    "test": "Merge request pipelines do not run by default: jobs need a rule such as `if: $CI_PIPELINE_SOURCE == \"merge_request_event\"`.",
    "see": [
      "gitlab-ci-yml",
      "merged-results-pipeline",
      "downstream-pipeline"
    ],
    "topics": [
      "devsecops"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:pipeline"
    ]
  },
  {
    "id": "runner",
    "term": "Runner",
    "full": "GitLab Runner",
    "topic": "devsecops",
    "local": true,
    "match": [
      "runner",
      "runners"
    ],
    "short": "The agent program that picks up CI/CD jobs from GitLab and runs them.",
    "more": "GitLab-hosted runners exist on GitLab.com and GitLab Dedicated and give each job a fresh VM on Linux, Windows, or macOS. Self-managed runners run on the customer's machines and work with every offering. A runner can be scoped to the instance, a group, or one project. The executor is how a runner runs each job: Docker, Docker Autoscaler, Instance, and Kubernetes are under active development, and Docker Machine is deprecated.",
    "ex": "A Self-Managed customer installs a runner on a Kubernetes cluster with the tag `k8s` and scopes it to the `platform` group.",
    "vs": "The GitLab server stores code and schedules jobs. The runner only executes jobs; it can live in a different network.",
    "test": "Self-Managed has no GitLab-hosted runners, so a Self-Managed customer must install at least one runner before any pipeline can run.",
    "see": [
      "runner-tags",
      "pipeline",
      "artifacts"
    ],
    "topics": [
      "devsecops"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:runner"
    ]
  },
  {
    "id": "runner-tags",
    "term": "Runner tags",
    "full": "",
    "topic": "devsecops",
    "match": [
      "runner tags",
      "runner tag"
    ],
    "short": "Labels on runners and jobs that decide which runner may take which job.",
    "more": "A runner can take a job only if it has every tag the job lists. A runner also has a setting for whether it may run untagged jobs. A job that no runner matches waits in pending, and GitLab drops it after 1 hour.",
    "ex": "Job: `tags: [docker, gpu]`. Runner A has `docker, linux`; runner B has `docker, gpu, linux`. Only runner B can take the job.",
    "vs": "Git tags mark commits. Runner tags route CI jobs to runners; the two are unrelated.",
    "test": "For a job stuck in pending, compare its tags to the online runners' tags, check the untagged setting, and check whether the runner is protected while the branch is not.",
    "see": [
      "runner",
      "protected-branch"
    ],
    "topics": [
      "devsecops"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:runner-tags"
    ]
  },
  {
    "id": "artifacts",
    "term": "Artifacts",
    "full": "Job artifacts",
    "topic": "devsecops",
    "local": true,
    "match": [
      "artifact",
      "artifacts"
    ],
    "short": "Files a job saves to GitLab so later jobs, merge requests, or people can use them.",
    "more": "Jobs in later stages of the same pipeline receive artifacts from earlier stages. With `needs`, a job downloads artifacts only from the jobs it names. Scanner results are uploaded as report artifacts, which is how findings reach the merge request.",
    "ex": "`build:\n  script: npm run build\n  artifacts:\n    paths: [dist/]\n    expire_in: 1 week`",
    "vs": "A cache lives on the runner, holds downloaded dependencies, and may be missing. Artifacts are stored in GitLab and are reliable for passing build output.",
    "test": "Rule of thumb: dependencies go in `cache`, build outputs and reports go in `artifacts`. Mixing them up is a common cause of flaky pipelines.",
    "see": [
      "pipeline",
      "gitlab-ci-yml",
      "runner"
    ],
    "topics": [
      "devsecops"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:artifacts"
    ]
  },
  {
    "id": "protected-branch",
    "term": "Protected branch",
    "full": "",
    "topic": "devsecops",
    "match": [
      "protected branch",
      "protected branches"
    ],
    "short": "A branch with rules on who may push to it, merge into it, force push, or delete it.",
    "more": "The default branch is protected by default, and a new rule defaults to Maintainers for push and merge. Protected branches can require code owner approval. Protected variables and protected runners are only available to pipelines on protected branches or tags.",
    "ex": "`main`: Allowed to merge = Developers + Maintainers; Allowed to push and merge = No one; Allowed to force push = off.",
    "vs": "Approval rules decide how many reviewers must approve. Branch protection decides who may push or merge at all.",
    "test": "Many CI problems trace back to protection: a protected variable or runner works on `main` and silently does not on a feature branch.",
    "see": [
      "protected-variable",
      "code-owners",
      "merge-request"
    ],
    "topics": [
      "devsecops"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:protected-branch"
    ]
  },
  {
    "id": "protected-variable",
    "term": "Protected variable",
    "full": "",
    "topic": "devsecops",
    "match": [
      "protected variable",
      "protected variables"
    ],
    "short": "A CI/CD variable that GitLab passes only to pipelines running on protected branches or protected tags.",
    "more": "It keeps deploy credentials away from jobs that anyone with Developer access could change on a feature branch. Merge request pipelines can access protected variables only when both source and target branches are protected and in the same project. Project variables need the Maintainer role to manage; group variables need Owner.",
    "ex": "`PROD_DB_PASSWORD` is protected. The `deploy` job on `main` reads it; the same job on `fix/typo` gets no value.",
    "vs": "Masked controls whether the value shows in logs. Protected controls which pipelines receive the value at all.",
    "test": "Asked \"works on main, fails on my branch\", ask first whether the variable is protected.",
    "see": [
      "masked-variable",
      "protected-branch",
      "runner-tags"
    ],
    "topics": [
      "devsecops"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:protected-variable"
    ]
  },
  {
    "id": "masked-variable",
    "term": "Masked variable",
    "full": "",
    "topic": "devsecops",
    "match": [
      "masked variable",
      "masked variables"
    ],
    "short": "A CI/CD variable whose value GitLab replaces with `[MASKED]` in job logs.",
    "more": "The value must be one line with no spaces, at least 8 characters, and not the name of another variable. Since GitLab 18.3 new variables default to Masked (still the default as of December 2026). \"Masked and hidden\" also stops the value from being shown again in the UI, and can be set only when the variable is created.",
    "ex": "`echo $API_KEY` prints `[MASKED]` in the job log, while the job still uses the real key.",
    "vs": "A protected variable limits which branches get the value. Masking only hides the value from logs.",
    "test": "Say plainly that masking is not a security boundary: a job that transforms or encodes the value can still print it.",
    "see": [
      "protected-variable",
      "gitlab-ci-yml"
    ],
    "topics": [
      "devsecops"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:masked-variable"
    ]
  },
  {
    "id": "merge-request",
    "term": "Merge request",
    "full": "",
    "topic": "devsecops",
    "match": [
      "merge request",
      "merge requests"
    ],
    "short": "GitLab's request to merge one branch into another, with review, approvals, and pipeline results in one place.",
    "more": "On Free, users with at least Developer can approve, but approvals are optional. Premium and Ultimate add approval rules that block merging until met, plus code owner approvals. Ultimate shows new security findings in the merge request.",
    "ex": "Merge request 482: 2 of 2 approvals, pipeline passed, 1 new medium SAST finding, review app link \"View app\".",
    "vs": "GitHub calls the same thing a pull request.",
    "test": "In a demo, the merge request is the best single screen: diff, pipeline, security findings, approvals, and review app together.",
    "see": [
      "code-owners",
      "merged-results-pipeline",
      "review-app"
    ],
    "topics": [
      "devsecops"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:merge-request"
    ]
  },
  {
    "id": "merged-results-pipeline",
    "term": "Merged results pipeline",
    "full": "",
    "topic": "devsecops",
    "match": [
      "merged results pipeline",
      "merged results pipelines",
      "merged results"
    ],
    "short": "A merge request pipeline that tests the source branch merged with the latest target branch.",
    "more": "It runs on a temporary merge commit that exists in neither branch. It needs Premium or Ultimate, merge request pipelines in `.gitlab-ci.yml`, and the project setting on. If the branches conflict, GitLab runs a standard merge request pipeline instead.",
    "ex": "Branch `feature/a` passes alone, but merged with today's `main` a test fails, so the MR is blocked before it breaks `main`.",
    "vs": "A merge request pipeline tests only the source branch. A merge train queues merge requests and tests each against the ones ahead of it.",
    "test": "When a customer says \"main breaks after green MRs\", recommend merged results pipelines, then merge trains.",
    "see": [
      "pipeline",
      "merge-request",
      "downstream-pipeline"
    ],
    "topics": [
      "devsecops"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:merged-results-pipeline"
    ]
  },
  {
    "id": "downstream-pipeline",
    "term": "Downstream pipeline",
    "full": "",
    "topic": "devsecops",
    "match": [
      "downstream pipeline",
      "downstream pipelines",
      "parent-child pipeline",
      "parent-child pipelines",
      "child pipeline",
      "multi-project pipeline",
      "multi-project pipelines"
    ],
    "short": "A pipeline started by a trigger job in another pipeline, either in the same project or in a different one.",
    "more": "A parent-child pipeline uses `trigger:include` and runs in the same project on the same ref and commit. A multi-project pipeline uses `trigger:project` and runs in another project. `strategy: mirror` makes the trigger job show the downstream pipeline's status.",
    "ex": "`frontend:\n  trigger:\n    include: frontend/.gitlab-ci.yml\n    strategy: mirror`",
    "vs": "`include` merges YAML into one pipeline. A trigger starts a separate pipeline.",
    "test": "Parent-child splits a large monorepo config; multi-project chains separate repositories, such as an app that triggers a deploy project.",
    "see": [
      "pipeline",
      "gitlab-ci-yml",
      "merged-results-pipeline"
    ],
    "topics": [
      "devsecops"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:downstream-pipeline"
    ]
  },
  {
    "id": "review-app",
    "term": "Review app",
    "full": "",
    "topic": "devsecops",
    "match": [
      "review app",
      "review apps"
    ],
    "short": "A temporary environment that CI/CD deploys for each branch or merge request so people can try the change.",
    "more": "It uses a dynamic environment name such as `review/$CI_COMMIT_REF_SLUG`. A stop job named in `on_stop` tears it down when the branch is deleted or the MR merges, and `auto_stop_in` stops it after a set time. The merge request shows a \"View app\" link.",
    "ex": "`environment:\n  name: review/$CI_COMMIT_REF_SLUG\n  url: https://$CI_COMMIT_REF_SLUG.review.example.com\n  on_stop: stop_review\n  auto_stop_in: 1 week`",
    "vs": "A static environment such as `staging` is reused by every deploy. A review app exists for one branch and then stops.",
    "test": "Review apps give DAST a running target and let product managers check a change without a local setup.",
    "see": [
      "environment",
      "dast",
      "merge-request"
    ],
    "topics": [
      "devsecops"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:review-app"
    ]
  },
  {
    "id": "environment",
    "term": "Environment",
    "full": "",
    "topic": "devsecops",
    "local": true,
    "match": [
      "environment",
      "environments",
      "deployment tier",
      "deployment tiers"
    ],
    "short": "A named deployment target in GitLab, such as `staging` or `production`, that records each deployment to it.",
    "more": "Each environment has a deployment tier: `production`, `staging`, `testing`, `development`, or `other`. GitLab guesses the tier from the name unless the job sets `environment:deployment_tier`. DORA metrics count only production-tier environments.",
    "ex": "`deploy:\n  environment:\n    name: custom-portal\n    deployment_tier: production`",
    "vs": "A CI/CD variable can hold a target URL, but only an environment gives deployment history and DORA data.",
    "test": "If DORA charts are empty, check the deployment tier of the production environment.",
    "see": [
      "review-app",
      "dora-metrics",
      "protected-branch"
    ],
    "topics": [
      "devsecops"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:environment"
    ]
  },
  {
    "id": "code-owners",
    "term": "Code owners",
    "full": "",
    "topic": "devsecops",
    "match": [
      "code owners",
      "code owner",
      "codeowners"
    ],
    "short": "A `CODEOWNERS` file that maps paths to the users or groups responsible for them.",
    "more": "GitLab reads the first file it finds at `CODEOWNERS`, `docs/CODEOWNERS`, or `.gitlab/CODEOWNERS`. Approval is enforced only when the target branch is protected with code owner approval required. It is a Premium and Ultimate feature.",
    "ex": "`/billing/ @payments-team\n*.tf @platform-team`",
    "vs": "An approval rule asks for a number of approvals from a list. Code owners pick approvers by which files changed.",
    "test": "\"The file exists but nothing is enforced\" almost always means the branch protection setting is off.",
    "see": [
      "protected-branch",
      "merge-request"
    ],
    "topics": [
      "devsecops"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:code-owners"
    ]
  },
  {
    "id": "sast",
    "term": "SAST",
    "full": "Static application security testing",
    "topic": "devsecops",
    "match": [
      "sast"
    ],
    "short": "A scan of source code for security flaws, without running the program.",
    "more": "Add the `Jobs/SAST.gitlab-ci.yml` template or the SAST component; the pipeline needs a `test` stage. Free and Premium get open source analyzers and a downloadable JSON report. Ultimate adds Advanced SAST, findings in the merge request, and vulnerability management.",
    "ex": "A finding: \"SQL query built with string concatenation\" in `app/db.py` line 42, severity High.",
    "vs": "DAST attacks a running app from the outside. SAST reads code and needs no deployment.",
    "test": "Expect the Premium question \"why don't I see findings in the MR?\": that view is Ultimate.",
    "see": [
      "dast",
      "vulnerability-report",
      "security-policy"
    ],
    "topics": [
      "devsecops"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:sast"
    ]
  },
  {
    "id": "dast",
    "term": "DAST",
    "full": "Dynamic application security testing",
    "topic": "devsecops",
    "match": [
      "dast"
    ],
    "short": "Automated attack testing of a running web application or API from the outside.",
    "more": "It looks for issues such as cross-site scripting, SQL injection, and CSRF by sending requests to a live target. It is an Ultimate feature. The proxy-based analyzer was removed in GitLab 17.3.",
    "ex": "A DAST job scans `https://review-482.example.com` and reports a reflected XSS on `/search?q=`.",
    "vs": "SAST reads source code. DAST needs a deployed, reachable app, often a review app.",
    "test": "Ask where DAST will point: without a review app or staging environment, there is nothing to scan.",
    "see": [
      "sast",
      "review-app",
      "vulnerability-report"
    ],
    "topics": [
      "devsecops"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:dast"
    ]
  },
  {
    "id": "secret-push-protection",
    "term": "Secret push protection",
    "full": "",
    "topic": "devsecops",
    "match": [
      "secret push protection",
      "secret detection"
    ],
    "short": "An Ultimate feature that blocks a Git push when the commits contain secrets such as keys or tokens.",
    "more": "It checks commits at push time and rejects the push with the file, line, and secret type. Users can skip it with a push option or a commit message marker, and each skip is logged in audit events. Pipeline secret detection is a separate scan that runs after the push and works on all tiers.",
    "ex": "`git push` returns \"PUSH BLOCKED: Secrets detected in code changes\" for an AWS access key in `config/settings.py`.",
    "vs": "Pipeline secret detection finds a secret already in the repository. Push protection stops it from getting there.",
    "test": "Any secret that was exposed must be revoked and rotated; removing it from Git history is not enough.",
    "see": [
      "sast",
      "vulnerability-report",
      "security-policy"
    ],
    "topics": [
      "devsecops"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:secret-push-protection"
    ]
  },
  {
    "id": "dependency-scanning",
    "term": "Dependency scanning",
    "full": "",
    "topic": "devsecops",
    "match": [
      "dependency scanning",
      "container scanning"
    ],
    "short": "A scan that finds known vulnerabilities in the packages a project depends on, including transitive ones.",
    "more": "It is an Ultimate feature. Dependency scanning using SBOM is the recommended method, and the Gemnasium-based analyzer is deprecated since GitLab 17.9 and, as of December 2026, proposed for removal in GitLab 20.0. Container scanning is a separate scan, using Trivy, that checks container images for vulnerable operating system packages and is available on all tiers with extra features in Ultimate.",
    "ex": "`requests 2.19.0` in `poetry.lock` matches a known advisory; the finding suggests upgrading to a fixed version.",
    "vs": "Dependency scanning reads your application's lock files. Container scanning reads the packages inside your built image.",
    "test": "Ask what the customer ships: libraries need dependency scanning, images also need container scanning.",
    "see": [
      "sbom",
      "sast",
      "vulnerability-report"
    ],
    "topics": [
      "devsecops"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:dependency-scanning"
    ]
  },
  {
    "id": "vulnerability-report",
    "term": "Vulnerability report",
    "full": "",
    "topic": "devsecops",
    "match": [
      "vulnerability report",
      "vulnerability reports"
    ],
    "short": "An Ultimate page that lists vulnerabilities found on the default branch so teams can triage and track them.",
    "more": "It collects results from successful security scans on the default branch. Each vulnerability has a status: Needs triage, Confirmed, Dismissed, or Resolved. New findings on a feature branch show in the merge request instead.",
    "ex": "Filter: severity Critical, status Needs triage, scanner Dependency Scanning. 7 results.",
    "vs": "The merge request shows findings that a change introduces. The vulnerability report shows what is already on the default branch.",
    "test": "Explain the flow: scan in the pipeline, review new findings in the MR, track what remains in the vulnerability report.",
    "see": [
      "sast",
      "security-policy",
      "dependency-scanning"
    ],
    "topics": [
      "devsecops"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:vulnerability-report"
    ]
  },
  {
    "id": "security-policy",
    "term": "Security policy",
    "full": "",
    "topic": "devsecops",
    "match": [
      "security policy",
      "security policies",
      "scan execution policy",
      "merge request approval policy",
      "pipeline execution policy"
    ],
    "short": "An Ultimate rule, stored in a separate security policy project, that enforces scans, jobs, or approvals across many projects.",
    "more": "Types include scan execution policies (force scans to run), merge request approval policies (require approval based on scan results), pipeline execution policies (inject CI/CD jobs), vulnerability management policies, and dependency firewall policies. Policies live in `.gitlab/security-policies/policy.yml` and sync when a merge request to that project merges.",
    "ex": "A merge request approval policy: any new Critical finding requires approval from `@appsec` before merge.",
    "vs": "An approval rule is set per project. A policy is set once by a security team and applied to many projects.",
    "test": "For a central security team, policies are the answer to \"how do we make sure every team scans?\"",
    "see": [
      "vulnerability-report",
      "sast",
      "devsecops"
    ],
    "topics": [
      "devsecops"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:security-policy"
    ]
  },
  {
    "id": "sbom",
    "term": "SBOM",
    "full": "Software bill of materials",
    "topic": "devsecops",
    "match": [
      "sbom",
      "sboms",
      "dependency list"
    ],
    "short": "A list of every component and version inside a piece of software.",
    "more": "In GitLab, the dependency list is the project's SBOM: component, packager, location, license, and risk. It is an Ultimate feature built from scans of the default branch and from CycloneDX reports. A project's list can be exported as JSON, CSV, or CycloneDX.",
    "ex": "Component `lodash 4.17.20`, packager npm, location `package-lock.json`, license MIT, 1 vulnerability.",
    "vs": "A vulnerability report lists problems. An SBOM lists everything you ship, problems or not.",
    "test": "Customers selling to regulated buyers often must deliver an SBOM; CycloneDX export answers that.",
    "see": [
      "dependency-scanning",
      "vulnerability-report"
    ],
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
    "from": [
      "solutions-prep:sbom"
    ]
  },
  {
    "id": "dora-metrics",
    "term": "DORA metrics",
    "full": "DevOps Research and Assessment metrics",
    "topic": "devsecops",
    "match": [
      "dora",
      "dora metrics",
      "four keys"
    ],
    "short": "Measures of software delivery performance: how fast changes ship and how often they fail.",
    "more": "GitLab shows four: deployment frequency, lead time for changes, time to restore service, and change failure rate, in Ultimate on the value streams dashboard and CI/CD analytics. dora.dev now describes five metrics, renaming MTTR to failed deployment recovery time and adding deployment rework rate.",
    "ex": "Deployment frequency 3.2 per day, lead time for changes 18 hours, change failure rate 4%.",
    "vs": "Use case adoption scores measure how much of GitLab a customer uses. DORA measures how well they deliver software.",
    "test": "Tie adoption to outcomes: more CI and CD usage should show up as higher deployment frequency and shorter lead time.",
    "see": [
      "environment",
      "use-case-adoption",
      "devsecops"
    ],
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
    "from": [
      "solutions-prep:dora-metrics"
    ]
  },
  {
    "id": "gitlab-dedicated",
    "term": "GitLab Dedicated",
    "full": "",
    "topic": "devsecops",
    "match": [
      "gitlab dedicated",
      "dedicated"
    ],
    "local": true,
    "short": "A single-tenant GitLab instance that GitLab hosts and runs for one customer in an AWS region the customer chooses.",
    "more": "It requires Ultimate. GitLab.com is the multi-tenant SaaS offering. GitLab Self-Managed is installed and upgraded by the customer on their own infrastructure.",
    "ex": "\"We need isolation and data residency in eu-west, and we do not want to run upgrades ourselves.\"",
    "vs": "Self-Managed is also single-tenant, but the customer operates it.",
    "test": "Match offering to the two questions: who must operate it, and must the infrastructure be isolated.",
    "see": [
      "runner",
      "use-case-adoption"
    ],
    "topics": [
      "devsecops"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:gitlab-dedicated"
    ]
  },
  {
    "id": "use-case-adoption-devsecops",
    "term": "Use case adoption",
    "full": "",
    "topic": "devsecops",
    "match": [
      "use case adoption",
      "adoption score",
      "adoption scores"
    ],
    "short": "GitLab Customer Success scoring of how much an account uses each use case: SCM, CI, CD, and Security (DevSecOps).",
    "more": "Each score divides a usage count over the last 28 days by billable users and maps it to red, yellow, or green. For example SCM is green above 33% of billable users doing Git operations, and CI is green above 40 CI builds per billable user. Security scores apply only to Ultimate customers.",
    "ex": "500 billable users, 12,000 CI builds in 28 days: 24 per user, CI is yellow.",
    "vs": "License utilization measures seats in use. Use case adoption measures depth of use per seat.",
    "test": "Explain why scores are per billable user: it lets you compare a 50-seat and a 5,000-seat account on the same scale.",
    "see": [
      "dora-metrics",
      "devsecops",
      "gitlab-dedicated"
    ],
    "topics": [
      "devsecops"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:use-case-adoption-devsecops"
    ]
  },
  {
    "id": "gitlab-duo",
    "term": "GitLab Duo",
    "full": "",
    "topic": "devsecops",
    "match": [
      "gitlab duo",
      "duo",
      "duo agent platform"
    ],
    "local": true,
    "short": "GitLab's set of AI features, split into the agentic Duo Agent Platform and older non-agentic add-on features.",
    "more": "The Agent Platform became generally available in GitLab 18.8 and, as of December 2026, is paid with GitLab Credits; it offers agents, flows such as Fix CI/CD Pipeline, and Agentic Chat. Non-agentic features such as Code Suggestions need Premium or Ultimate plus the Duo Pro or Duo Enterprise add-on. Root Cause Analysis needs Premium or Ultimate plus Duo Enterprise; Duo Pro does not include it.",
    "ex": "A developer runs the Fix CI/CD Pipeline flow on a failed job and gets a proposed change to `.gitlab-ci.yml`.",
    "vs": "Duo Pro and Duo Enterprise are per-seat add-ons. The Agent Platform is billed by GitLab Credits used.",
    "test": "Say that Duo naming and packaging change often, and check the current docs before quoting a feature or price.",
    "see": [
      "devsecops",
      "use-case-adoption"
    ],
    "topics": [
      "devsecops"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:gitlab-duo"
    ]
  }
]);

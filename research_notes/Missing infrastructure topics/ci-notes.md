# Notes for drafts/ci.json (CI services and build machines: CircleCI, Bamboo, and Mac and Windows builds)

Written 2026-12-23. Every page below was opened and read on 2026-12-23. Dates in brackets are the page's own "updated" or "last modified" date where it shows one.

## Status

- `node validate.js drafts/ci.json` printed `OK: 6 questions, 8 terms, 2 exercises, quick review 673 words, deep dive 2424 words.`
- Soon after, the lead merged this draft into the site (`site/data/subjects.js` now has the subject `ci`, with questions `ginf-ci-01` to `06`). Since then the validator reports one problem only: `subject id ci exists`. That is the merge itself, not a fault in the draft.
- The deep dive is above the 2000-word aim but under the 2600 limit. If it must be shorter, cut the Bamboo YAML Specs code part first (Less important, about 120 words), then the CLI code part.
- `minutes` counts the quick review and the deep dive, code included, at 180 words a minute.

## Sources opened (all read 2026-12-23)

CircleCI
- https://circleci.com/docs/reference/configuration-reference/ [2026-12-14]: top-level keys; `docker`, `machine`, `macos` and named executors; resource class tables (Docker `small` 1 vCPU 2 GB up to `2xlarge+` 20 vCPUs 40 GB, `medium` 2 vCPUs 4 GB, `large` 4 vCPUs 8 GB; Arm `arm.medium` to `arm.2xlarge`; cloud-only gen2 classes); step `when` (`always`, `on_success`, `on_fail`, default `on_success`); `no_output_timeout` default 10 minutes; `<< pipeline.number >>` in a logic example; save_cache keys are immutable; approval jobs, `context`, `requires`.
- https://circleci.com/docs/guides/security/contexts/ [2026-12-16]: security group, project and expression restrictions; all set types must pass; only org admins add them; the approver must be in the group after an approval job; `Unauthorized`; the example `pipeline.git.branch == "main" and not job.ssh.enabled and not (pipeline.trigger.type starts-with "api")`.
- https://circleci.com/docs/guides/security/env-vars/ [2026-12-16]: order of precedence (inline shell, step, job, built-in, context, project); masking skips values under 4 characters and true or false; "Secrets masking will only prevent values from appearing in your job output"; `-x` can log secrets; test results, artifacts and SSH are not masked.
- https://circleci.com/docs/guides/optimize/caching/ [2026-12-16]: immutable caches, `{{ checksum }}`, prefix matching of fallback keys, 15 days.
- https://circleci.com/docs/guides/orchestrate/workspaces/ [2026-12-16]: one workspace per workflow, additive, upstream jobs only, 15 days.
- https://circleci.com/docs/guides/optimize/artifacts/: 30 days, the Artifacts tab.
- https://circleci.com/docs/orbs/use/orb-concepts/ [2026-12-16]: registry, URL (org allow list) and inline orbs; pin levels; "Pinning the full version ... is recommended."
- https://circleci.com/docs/guides/integration/pull-request-build-settings/ [2026-12-21]: forked PRs get no secrets by default (app variables, deploy and user keys, passphraseless SSH keys, AWS files); the setting is only for OAuth orgs; OIDC tokens are made for forks only when it is on.
- https://discuss.circleci.com/t/security-advisory-secrets-in-builds-from-forked-pull-requests/54554 [May 2, 2026]: with both fork settings on, every project secret is readable by anyone who opens a PR from a fork; advises OIDC, restricted contexts and rotating secrets.
- https://circleci.com/docs/runner/runner-overview/ [2026-12-16] and https://circleci.com/docs/guides/execute/run-jobs-on-self-hosted-runners/ [2026-12-16]: machine and container runner; outbound HTTPS to runner.circleci.com and circleci-binary-releases.s3.amazonaws.com, "No inbound"; caches, workspaces and artifacts need outbound HTTPS to CircleCI's S3 bucket; checkout needs the VCS; resource class is `namespace/name`.
- https://circleci.com/docs/guides/execute/ssh-access-jobs/ [2026-12-22]: Rerun job with SSH; 10 minutes after the pipeline; one hour on Free, two hours otherwise; one machine per parallel run.
- https://circleci.com/docs/guides/execute/ios-codesigning/ [2026-12-16]: code signing API recommended, fastlane match supported; signing bundles, at most 100 profiles; `code_signing` under `macos`; `install_signing_bundle`; temporary keychain removed after the job; admins can restrict signing management.
- https://circleci.com/docs/guides/execute/using-macos/ and https://circleci.com/docs/guides/execute/resource-class-overview/: `m4pro.medium` 6 cores 28 GB, `m4pro.large` 12 cores 56 GB, `xcode: 27.1.0` in examples.
- https://circleci.com/docs/guides/execute/using-windows/ [2026-12-16]: `circleci/windows@5.0`, `win/default`, PowerShell default, Server 2019 and 2022 images.
- https://circleci.com/docs/guides/optimize/java-oom/ [2026-12-16]: exit 137 = 128 + 9, the OOM killer; the Resources tab.
- https://support.circleci.com/hc/en-us/articles/360045268074-Build-Fails-with-Too-long-with-no-output-exceeded-10m0s-context-deadline-exceeded: the exact message.
- https://circleci.com/docs/server-admin/latest/overview/circleci-server-overview/ [2026-12-11]: server 4.10 in the customer's Kubernetes cluster, Nomad control plane inside and clients outside, machine provisioner, object storage.
- https://circleci.com/docs/server-admin/latest/operator/troubleshooting-and-support/ [2026-09-28]: `kubectl krew install support-bundle`, `kubectl support-bundle` with the server-scripts spec URL.
- https://cli.circleci.com/reference/ [no date]: `config validate` and `config process` (without a token only public orbs resolve), `run get --failure-report`, `job output get --step-num`, `workflow rerun --from-failed`, `--ssh --job`.

Atlassian
- https://confluence.atlassian.com/bamboo/understanding-the-bamboo-ci-server-289277285.html (Bamboo Data Center 13.0): plans, stages in order, jobs in parallel, tasks in order on one agent.
- https://confluence.atlassian.com/bamboo/agents-and-capabilities-289277114.html [May 24, 2016]: capabilities against requirements; jobs inherit task requirements.
- https://confluence.atlassian.com/bamboo/msbuild-289277044.html [Mar 4, 2024]: the chosen executable becomes the task's and the job's requirement; PowerShell option.
- https://confluence.atlassian.com/bamboo/configuring-tasks-289277036.html [Oct 6, 2021].
- https://confluence.atlassian.com/bamboo/deployment-projects-338363438.html [June 15, 2021]: deployment project, environment, release.
- https://confluence.atlassian.com/bamboo/bamboo-yaml-specs-938844479.html [Aug 9, 2024] and https://confluence.atlassian.com/bamboo/bamboo-specs-894743906.html: the plan and deployment YAML the example follows (`requirements: - isRocketFuel` style, artifacts, `source-plan`, `release-naming`, environment tasks).
- https://www.atlassian.com/licensing/bamboo [2026-12-04]: remote, elastic, ephemeral agents; JMS; a disabled agent that is connected still uses a license; Data Center end of life March 28, 2029 and the hybrid license.
- https://www.atlassian.com/migration/bitbucket-hybrid-license [2026-12-10]: "Bitbucket and Bamboo Data Center will not end of life"; upgrade in early 2027; read-only after March 28, 2029 without it; Bitbucket Pipelines Importer.
- https://www.atlassian.com/licensing/data-center-end-of-life and https://www.atlassian.com/blog/announcements/atlassian-ascend [Sept 8, 2025]: new-customer sales ended March 30, 2026; existing customers can buy until March 30, 2028.

Microsoft
- https://learn.microsoft.com/en-us/dotnet/core/tools/dotnet-build [2026-05-27], https://learn.microsoft.com/en-us/dotnet/core/tools/dotnet-publish [2026-07-27], https://learn.microsoft.com/en-us/dotnet/core/tools/dotnet-test [2026-11-11], https://learn.microsoft.com/en-us/dotnet/core/tools/dotnet-restore [2026-11-11].
- https://learn.microsoft.com/en-us/nuget/consume-packages/package-references-in-project-files [2026-08-15]: lock files, `--locked-mode`, `RestoreLockedMode`, commit for apps not libraries, global.json rollForward disable because implicit SDK packages change.
- https://dotnet.microsoft.com/en-us/platform/support/policy/dotnet-core: .NET 10 LTS and .NET 11 STS until November 14, 2028; .NET 8 and 9 ended November 10, 2026.

Apple and fastlane
- https://developer.apple.com/documentation/technotes/tn3125-inside-code-signing-provisioning-profiles: who, what, where, when, how; expiry; DeveloperCertificates.
- https://developer.apple.com/support/certificates/: development against distribution; what an expired distribution certificate does.
- https://docs.fastlane.tools/actions/match/: `readonly` on CI, git, Google Cloud or S3 storage, `MATCH_PASSWORD`.

Jenkins (for the mapping table only)
- https://www.jenkins.io/doc/pipeline/steps/workflow-basic-steps/ (`stash`, `archiveArtifacts`) and https://www.jenkins.io/doc/pipeline/steps/pipeline-input-step/ (`input`).

## What the site already had

- `pipeline` (Pipelines: build, test, release): the stage table, exit 137 as 128 + 9, `pipefail`, flaky tests, OIDC, fork secrets on GitHub, cache keys with `hashFiles`, cache against artifact, GitHub Actions against Jenkins, shared library and reusable workflow, GitLab runners, a build waiting for an agent label. Nothing on CircleCI, Bamboo, iOS signing or .NET builds.
- `azure`: Azure Pipelines next to GitHub Actions, environments with approvals and checks, service connections.
- `docker`, `k8s-bad` and `load` explain containers, pod states and the OOM killer; the draft links to them instead of repeating them.
- Terms used in `see`: pipeline, runner, runner-tags, jenkins-agent, github-oidc, environment, artifacts, certificate.

## What the draft adds

CircleCI config 2.1 and the run order; executors and resource classes (Docker, machine, macOS, Windows, Arm); caches, workspaces and artifacts; contexts, restrictions and precedence; fork secrets; machine and container runners; CircleCI server and the support bundle; reading a failed job; iOS signing with the API or match; Bamboo plans, agents, deployment projects, YAML Specs and its status as of December 2026; a .NET build on Windows with NuGet locked mode. One table maps CircleCI words onto GitHub Actions and Jenkins. Two exercises: an SSH rerun blocked by a context expression, and fork pull requests without secrets.

## Proposals and choices

- New subject `ci` in group `ship`, after `pipeline`. Sheets: support/live More (the CircleCI card's hands-on exercise), support/tech Less, devops/tools More.
- Quiz topics `pipetools` (main) and `devsecops`.
- data-analyst and other data roles are not tiered More: none of their open postings names CircleCI or Bamboo.
- changesToExisting: the `jenkins-agent` term in `site/data/t/pipetools.js` matches the bare word "executor", which would underline CircleCI's executor as a Jenkins term. The new `circleci-executor` term avoids the bare word.

## Left out, and why

- CVE triage of a customer image and SSO or OAuth (on the CircleCI card): not CI service topics.
- Dynamic config (`setup: true`), matrix jobs, Docker layer caching, the Machine Runner Orchestrator, GPU classes and the new `type: release` jobs: deeper than the postings ask.
- Bitbucket Pipelines and GitLab CI in depth: no open posting here makes them the main tool.

## Not confirmed

- The brief says about 27 open postings name a CI service or CI/CD. I counted 21 open ones: support 22, 36; devops 39, 75, 110; data-ai 3, 44, 47, 49, 82, 84, 106, 149, 159, 186; solutions 140, 146, 156; analyst 86; bi-ae 66. "Bamboo" in the open postings 98 and 158 is BambooHR, not the CI server; only 110 names Bamboo the CI server.
- The container runner's Helm install steps: not checked, so the draft gives none.
- The end-of-support date of Bamboo Server (not Data Center): not checked, so the draft speaks only of Data Center.
- The exact text CircleCI shows for exit code 137, and Xcode's signing error strings: not on a primary page I could read, so the draft names exit codes, tabs and dates instead of quoting errors.

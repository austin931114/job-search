# Findings: review of the missing infrastructure topics (2026-12-23)

Files reviewed: `gaps-infra.js` in `site/data/guide/`, `q/`, `t/` and `scen/`, and `research/49-gaps-infra-2026-12-23.md`. Six checkers read the 17 sections against primary sources, a second reader confirmed each fix, and a third pass applied them.

## Counts

| Part | Claims checked | Wrong | Outdated | Unsupported | Unconfirmed (checkers) | Fixes applied | Kept as it was |
|---|---|---|---|---|---|---|---|
| 1 | 251 | 8 | 0 | 4 | 4 | 54 | 0 |
| 2 | 437 | 12 | 3 | 4 | 5 | 61 | 3 |
| 3 | 180 | 8 | 6 | 5 | 6 | 45 | 0 |
| 4 | 354 | 8 | 2 | 0 | 3 | 75 | 0 |
| 5 | 258 | 3 | 1 | 6 | 2 | 50 | 0 |
| 6 | 210 | 8 | 2 | 4 | 1 | 56 | 0 |
| **All** | 1690 | 47 | 14 | 23 | 21 | 341 | 3 |

Most of the other fixes are format fixes: answers over the word limit, quiz options whose length gave the answer away, and term spellings that never opened the card. One wrong fact can need several fixes, because it stood in several places.

## Confirmed fixes, one line each

The reason, then the source.

### Part 1

- `ginf-dbrelease` blocks[5].trap (wrong): Microsoft's page says SET <option> resets the count to 0, but SET @local_variable always sets it to 1. Source: https://learn.microsoft.com/en-us/sql/t-sql/functions/rowcount-transact-sql?view=sql-server-ver17
- `ginf-dbrelease` blocks[14].ul[2] (wrong): A SET that assigns a variable sets the count to 1, not 0. Source: https://learn.microsoft.com/en-us/sql/t-sql/functions/rowcount-transact-sql?view=sql-server-ver17
- `ginf-dbrelease-02` e (wrong): The page lists only SET <option> among the statements that reset to 0; SET @local_variable sets 1. Source: https://learn.microsoft.com/en-us/sql/t-sql/functions/rowcount-transact-sql?view=sql-server-ver17
- `ginf-dbrelease` blocks[19].code (wrong): The production preview runs status with no context filter, so it also lists the test-only changesets that this release will not run; status accepts --context-filter. Source: https://docs.liquibase.com/community/reference-guide-5-0-5/changelog-attributes/what-are-contexts
- `ginf-dbrelease` blocks[17].ul[6] (unsupported): The license bars a Competing Use, so free to use without a limit says too much. Source: https://fsl.software/FSL-1.1-ALv2.template.md
- `ginf-dbrelease` blocks[16].p (unsupported): The page uses the word workaround for holding a table lock on another connection; it says it does not recommend disabling escalation. Source: https://learn.microsoft.com/en-us/troubleshoot/sql/database-engine/performance/resolve-blocking-problems-caused-lock-escalation
- `ginf-dbrelease-03` w[2] (unsupported): The page says it does not recommend disabling escalation and never calls the trace flags a workaround. Source: https://learn.microsoft.com/en-us/troubleshoot/sql/database-engine/performance/resolve-blocking-problems-caused-lock-escalation
- `ginf-frontend-02` e (wrong): The v21 page says XMLHttpRequest is the default there; the v22 page says fetch is. Source: https://angular.dev/guide/http/setup
- `ginf-frontend` blocks[14].table.rows[5][1] (unsupported): The sentence reads as if both defaults came with v21, but v21 still used XMLHttpRequest by default. Source: https://angular.dev/guide/http/setup
- `ginf-frontend` blocks[15].code (wrong): Checked with TypeScript 5.9.3 in strict mode against a stub of @angular/core: importing sse.js fails with TS7016, renaming it fails with TS7006, and typing the parameter compiles. Source: https://www.typescriptlang.org/tsconfig/noImplicitAny.html
- `ginf-ci` blocks[20].p (wrong): With Google Cloud storage the files are encrypted with Google managed keys, not with the match passphrase. Source: https://docs.fastlane.tools/actions/match/
- `input-schema` match[1] (rule): The card is not local, so this spelling opens the MCP card on the input schema of a dataset recipe in site/data/guide/dsml.js. Source: https://modelcontextprotocol.io/specification/2026-07-28/server/tools.md
- `ginf-ci-01` o[2] (cue): The right option has 104 characters and the longest wrong one has 74, so its length gives it away. Source: https://circleci.com/docs/reference/configuration-reference/
- `ginf-ci-02` o[0] (cue): The right option has 154 characters and the longest wrong one has 86, so its length gives it away. Source: https://circleci.com/docs/guides/optimize/caching/
- `ginf-ci-03` o[3] (cue): The right option has 160 characters and the longest wrong one has 62, so its length gives it away. Source: https://circleci.com/docs/runner/runner-overview/
- `ginf-ci-04` o[1] (cue): The right option has 90 characters and the longest wrong one has 62, so its length gives it away. Source: https://circleci.com/docs/guides/security/env-vars/
- `ginf-ci-05` o[2] (cue): The right option has 77 characters and the longest wrong one has 73, so its length gives it away. Source: https://developer.apple.com/documentation/technotes/tn3125-inside-code-signing-provisioning-profiles
- `ginf-ci-06` o[0] (cue): The right option has 169 characters and the longest wrong one has 61, so its length gives it away. Source: https://confluence.atlassian.com/bamboo/msbuild-289277044.html
- `ginf-ci-s1` options[2].t (cue): The right option has 201 characters and the longest wrong one has 65, so its length gives it away. Source: https://circleci.com/docs/guides/security/contexts/
- `ginf-ci-s2` options[1].t (wrong): With the setting off, a fork build gets no variables or contexts, so a review or a restricted context does not make the AWS tests pass on it; the option is also three times as long as the others. Source: https://discuss.circleci.com/t/security-advisory-secrets-in-builds-from-forked-pull-requests/54554
- `ginf-dbrelease-02` o[3] (cue): The right option has 120 characters and the longest wrong one has 62, so its length gives it away. Source: https://learn.microsoft.com/en-us/sql/t-sql/functions/rowcount-transact-sql?view=sql-server-ver17
- `ginf-dbrelease-03` o[0] (cue): The right option has 147 characters and the longest wrong one has 70, so its length gives it away. Source: https://learn.microsoft.com/en-us/troubleshoot/sql/database-engine/performance/resolve-blocking-problems-caused-lock-escalation
- `ginf-dbrelease-04` o[2] (cue): The right option has 105 characters and the longest wrong one has 68, so its length gives it away. Source: https://docs.liquibase.com/community/user-guide-5-0-5/what-is-a-changeset-checksum
- `ginf-dbrelease-05` o[1] (cue): The right option has 142 characters and the longest wrong one has 69, so its length gives it away. Source: https://docs.liquibase.com/community/reference-guide-5-0-5/database-inspection-change-tracking-and-utility-commands/release-locks
- `ginf-dbrelease-06` o[3] (cue): The right option has 126 characters and the longest wrong one has 87, so its length gives it away. Source: https://learn.microsoft.com/en-us/fabric/cicd/deployment-pipelines/create-rules
- `ginf-dbrelease-s1` options[1].t (cue): The right option has 159 characters and the longest wrong one has 46, so its length gives it away. Source: https://learn.microsoft.com/en-us/sql/t-sql/queries/output-clause-transact-sql?view=sql-server-ver17
- `ginf-dbrelease-s2` options[2].t (cue): The right option has 133 characters and the longest wrong one has 61, so its length gives it away. Source: https://learn.microsoft.com/en-us/sql/t-sql/queries/top-transact-sql?view=sql-server-ver17
- `ginf-frontend-01` o[2] (cue): The right option has 112 characters and the longest wrong one has 80, so its length gives it away. Source: https://developer.mozilla.org/en-US/docs/Web/API/EventSource/EventSource
- `ginf-frontend-02` o[1] (cue): The right option has 90 characters and the longest wrong one has 68, so its length gives it away. Source: https://angular.dev/guide/http/making-requests
- `ginf-frontend-03` o[3] (cue): The right option has 67 characters and the longest wrong one has 56, so its length gives it away. Source: https://angular.dev/guide/signals
- `ginf-frontend-04` o[0] (cue): The right option has 128 characters and the longest wrong one has 44, so its length gives it away. Source: https://nodejs.org/api/cli.html
- `ginf-frontend-05` o[2] (cue): The right option has 157 characters and the longest wrong one has 71, so its length gives it away. Source: https://angular.dev/tools/cli/serve
- `ginf-frontend-s1` options[1].t (cue): The right option has 116 characters and the longest wrong one has 86, so its length gives it away. Source: https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events/Using_server-sent_events
- `ginf-ci-03` e (cue): Keeps a detail that the shortened right option no longer holds. Source: https://circleci.com/docs/runner/runner-overview/
- `ginf-ci-s1` options[2].why (cue): Keeps a detail that the shortened right option no longer holds. Source: https://circleci.com/docs/guides/security/contexts/
- `ginf-ci-s2` options[1].why (cue): Keeps a detail that the shortened right option no longer holds. Source: https://discuss.circleci.com/t/security-advisory-secrets-in-builds-from-forked-pull-requests/54554
- `ginf-dbrelease-05` e (cue): Keeps a detail that the shortened right option no longer holds. Source: https://docs.liquibase.com/community/user-guide-5-0-5/what-is-the-database-changelog-lock-table
- `ginf-dbrelease-s1` options[1].why (cue): Keeps a detail that the shortened right option no longer holds. Source: https://learn.microsoft.com/en-us/sql/t-sql/queries/output-clause-transact-sql?view=sql-server-ver17
- `ginf-dbrelease-s2` options[2].why (cue): Keeps a detail that the shortened right option no longer holds. Source: https://learn.microsoft.com/en-us/sql/t-sql/queries/top-transact-sql?view=sql-server-ver17
- `ginf-frontend-04` e (cue): Keeps a detail that the shortened right option no longer holds. Source: https://nodejs.org/api/cli.html
- `ginf-frontend-05` e (cue): Keeps a detail that the shortened right option no longer holds. Source: https://angular.dev/tools/cli/serve
- `ginf-ci` blocks[3].ul[0] (rule): The follow-up answer has 43 words; the limit is 30. Source: https://circleci.com/docs/reference/configuration-reference/
- `ginf-ci` blocks[3].ul[4] (rule): The follow-up answer has 33 words; the limit is 30. Source: https://www.atlassian.com/licensing/bamboo
- `ginf-dbrelease` blocks[3].ul[2] (rule): The follow-up answer has 33 words; the limit is 30. Source: https://learn.microsoft.com/en-us/sql/relational-databases/logs/the-transaction-log-sql-server?view=sql-server-ver17
- `ginf-dbrelease` blocks[3].ul[4] (rule): The follow-up answer has 35 words; the limit is 30. Source: https://learn.microsoft.com/en-us/sql/tools/sqlpackage/sqlpackage-publish?view=sql-server-ver17
- `ginf-dbrelease` blocks[3].ul[6] (rule): The follow-up answer has 34 words; the limit is 30. Source: https://learn.microsoft.com/en-us/fabric/cicd/deployment-pipelines/pipeline-automation
- `ginf-frontend` blocks[3].ul[0] (rule): The follow-up answer has 33 words; the limit is 30. Source: https://developer.mozilla.org/en-US/docs/Web/API/AbortSignal
- `ginf-frontend` blocks[3].ul[1] (rule): The follow-up answer has 34 words; the limit is 30. Source: https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events/Using_server-sent_events
- `ginf-frontend` blocks[3].ul[3] (rule): The follow-up answer has 47 words; the limit is 30. Source: https://angular.dev/guide/zoneless
- `ginf-frontend` blocks[3].ul[5] (rule): The follow-up answer has 34 words; the limit is 30. Source: https://www.typescriptlang.org/docs/handbook/2/everyday-types.html
- `ginf-dbrelease` blocks[0].p (rule): The short answer has 82 words; the limit is 75. The new text brings it to 75. Source: https://learn.microsoft.com/en-us/fabric/cicd/deployment-pipelines/create-rules
- `ginf-frontend` blocks[0].p (rule): The short answer has 83 words; the limit is 75. The new text brings it to 75. Source: https://angular.dev/guide/signals
- `ginf-dbrelease-04` w[1] (wrong): In this section's own changelog, billing-01 has a precondition with onFail:MARK_RAN, so when the column exists Liquibase skips the changeset and records it as run instead of failing. Source: https://docs.liquibase.com/community/reference-guide-5-0-5/changelog-attributes/what-are-preconditions
- `ginf-dbrelease-04` w[3] (wrong): In this section's own changelog, billing-01 has a precondition with onFail:MARK_RAN, so when the column exists Liquibase skips the changeset and records it as run instead of failing. Source: https://docs.liquibase.com/community/reference-guide-5-0-5/changelog-attributes/what-are-preconditions

### Part 2

- `ginf-django` blocks[0].p (wrong): The spoken answer puts URL matching before middleware; Django runs middleware first (it can even replace the URLconf or answer early), as the section's own steps say. The old answer is also 86 words, over the 75-word limit. Source: https://docs.djangoproject.com/en/6.1/topics/http/middleware/
- `ginf-django` blocks[3].ul[5] (wrong): Celery still acknowledges the message when only the child process running the task is killed (for example by the out-of-memory killer), even with acks_late, unless task_reject_on_worker_lost is set. Source: https://docs.celeryq.dev/en/stable/userguide/configuration.html
- `ginf-django` blocks[19].ul[3] (wrong): Same point: the docs say the message is acknowledged when the child process is terminated by a signal or sys.exit(), even with acks_late. Source: https://docs.celeryq.dev/en/stable/userguide/configuration.html
- `celery` more (wrong): A task whose child process is killed is not rerun by acks_late alone. Source: https://docs.celeryq.dev/en/stable/userguide/configuration.html
- `ginf-django` blocks[12].code (wrong): The example leaves out the import that Celery's Django guide requires; without it the web process does not load this app and its CELERY settings for @shared_task. Source: https://docs.celeryq.dev/en/stable/django/first-steps-with-django.html
- `ginf-django` blocks[17].code (wrong): Without --name Django writes a generated file name, not 0003_fill_status.py. Source: https://docs.djangoproject.com/en/6.1/ref/django-admin/
- `ginf-django` blocks[15].ul[3] (wrong): Django creates an index on a ForeignKey automatically, so customer_id is a poor example of a scan that needs an index; total has none. Source: https://docs.djangoproject.com/en/6.1/ref/models/fields/
- `ginf-access` blocks[12].p (wrong): The runbook leaves out Microsoft's Entra disable step (Update-MgUser -AccountEnabled:$false). Entra Connect syncs every 30 minutes by default, so until then Entra can still show the account as enabled. Source: https://learn.microsoft.com/en-us/entra/identity/users/users-revoke-access
- `ginf-access` blocks[13].code (wrong): The record needs the Entra disable step that Microsoft lists before the session revoke. Update-MgUser also takes -UserId $User.Id; the line is shortened to fit the column. Source: https://learn.microsoft.com/en-us/entra/identity/users/users-revoke-access
- `ginf-access` blocks[12].p (arithmetic): 40 minutes after the 17:02 Entra step is 17:42, and a 30-minute directory sync could add more, so 17:40 is what the log shows, not what follows from the interval. Source: https://learn.microsoft.com/en-us/entra/identity/users/users-revoke-access
- `ginf-access` blocks[15].ul[0] (wrong): Microsoft's hybrid steps disable the user in Active Directory and also in Entra ID; the default sync interval is 30 minutes. Source: https://learn.microsoft.com/en-us/entra/identity/hybrid/connect/how-to-connect-sync-feature-scheduler
- `ginf-access` blocks[3].ul[1] (outdated): Microsoft's access token reference (updated 2026-12-16) gives a random 60 to 90 minutes, 75 on average; its older revoke page rounds this to 1 hour. Continuous access evaluation ends access to Exchange, SharePoint and Teams in near real time. Source: https://learn.microsoft.com/en-us/entra/identity/conditional-access/concept-continuous-access-evaluation
- `ginf-access` blocks[3].ul[2] (unsupported): The answer reads as if the new hire gets the email; Microsoft's task sends the pass to the user's manager unless you change the recipient to the user. Source: https://learn.microsoft.com/en-us/entra/id-governance/lifecycle-workflow-tasks
- `ginf-k8s-self` blocks[13].code (wrong): The default snapshot folder is inside server/db, so the command also deletes that server's own etcd snapshots; RKE2's message says to back up the folder before deleting it. Source: https://raw.githubusercontent.com/rancher/rke2-docs/main/docs/datastore/backup_restore.md
- `ginf-k8s-self` blocks[12].p (wrong): Same point: removing the folder without a copy destroys the other snapshots. Source: https://raw.githubusercontent.com/rancher/rke2-docs/main/docs/datastore/backup_restore.md
- `ginf-k8s-self` blocks[3].ul[0] (rule): The old answer is 39 words, over the 30-word limit, and it clears the db folder without the backup RKE2 asks for. Source: https://raw.githubusercontent.com/rancher/rke2-docs/main/docs/datastore/backup_restore.md
- `ginf-k8s-self` blocks[12].p (arithmetic): RKE2's default schedule, which the section teaches, takes snapshots at 00:00 and 12:00, so there is no 06:00 snapshot. Source: https://docs.rke2.io/datastore/backup_restore
- `ginf-k8s-self` blocks[12].p (arithmetic): RKE2's default schedule, which the section teaches, takes snapshots at 00:00 and 12:00, so there is no 06:00 snapshot. Source: https://docs.rke2.io/datastore/backup_restore
- `ginf-k8s-self` blocks[12].p (arithmetic): RKE2's default schedule, which the section teaches, takes snapshots at 00:00 and 12:00, so there is no 06:00 snapshot. Source: https://docs.rke2.io/datastore/backup_restore
- `ginf-k8s-self` blocks[22].p (unsupported): Microsoft's page, last updated in October 2026, gives planned dates only; upstream 1.38.0 came out on December 16, and the newest AKS release notes on GitHub (2026-10-25) announce no 1.38 preview. Source: https://api.github.com/repos/Azure/AKS/releases
- `ginf-k8s-self` sources[5].why (unsupported): Same point as the versions block. Source: https://learn.microsoft.com/en-us/azure/aks/supported-kubernetes-versions
- `ginf-k8s-self` blocks[3].ul[3] (unsupported): RKE2's steps stop the service before rotate and start it after; the old answer leaves that out. Source: https://docs.rke2.io/security/certificates
- `ginf-k8s-self` sources[11].url (outdated): The old address returns 404; the file moved from docs/source/collect to docs/collect. Source: https://raw.githubusercontent.com/replicatedhq/troubleshoot.sh/main/docs/collect/cluster-resources.md
- `ginf-k8s-self-s1` src (outdated): The old address returns 404; the file moved. Source: https://raw.githubusercontent.com/replicatedhq/troubleshoot.sh/main/docs/collect/cluster-resources.md
- `ginf-access` blocks[0].p (rule): The old answer is 84 words; the limit is 75. Source: file: study-modes-format-2026-12-23.md
- `ginf-k8s-self` blocks[0].p (rule): The old answer is 79 words; the limit is 75. Source: https://learn.microsoft.com/en-us/azure/aks/support-policies
- `ginf-django` blocks[3].ul[1] (rule): The answer is 32 words; the limit is 30. Source: file: study-modes-format-2026-12-23.md
- `ginf-django` blocks[3].ul[2] (rule): The answer is 35 words; the limit is 30. Source: file: study-modes-format-2026-12-23.md
- `ginf-django` blocks[3].ul[3] (rule): The answer is 34 words; the limit is 30. Source: https://docs.djangoproject.com/en/6.1/ref/django-admin/
- `ginf-access` blocks[3].ul[0] (rule): The answer is 31 words; the limit is 30. Source: https://help.okta.com/en-us/content/topics/users-groups-profiles/usgp-deactivate-user-account.htm
- `ginf-k8s-self` blocks[3].ul[4] (rule): The answer is 35 words; the limit is 30. Source: https://pkg.go.dev/sigs.k8s.io/controller-runtime/pkg/reconcile
- `ginf-django-02` o[3] (cue): The right option has 72 characters and the longest wrong one 56 (29 percent longer), so length gives it away. Source: https://docs.djangoproject.com/en/6.1/ref/models/querysets/
- `ginf-django-04` o[2] (cue): The right option has 101 characters and the longest wrong one 61 (66 percent longer), so length gives it away. Source: https://docs.celeryq.dev/en/stable/django/first-steps-with-django.html
- `ginf-django-05` o[1] (cue): The right option has 125 characters and the longest wrong one 52 (140 percent longer), so length gives it away. Source: https://openapi-ts.dev/introduction
- `ginf-django-s1` options[3].t (cue): The right option has 94 characters and the longest wrong one 85 (11 percent longer), so length gives it away. Source: https://docs.djangoproject.com/en/6.1/ref/django-admin/
- `ginf-django-s2` options[1].t (cue): The right option has 110 characters and the longest wrong one 44 (150 percent longer), so length gives it away. Source: https://docs.celeryq.dev/en/stable/userguide/periodic-tasks.html
- `ginf-django-s2` options[0].t (cue): Lengthens a wrong option so that the shortened right one is not the longest; it stays wrong, because acks_late can add runs. Source: https://docs.celeryq.dev/en/stable/userguide/tasks.html
- `ginf-access-03` o[0] (cue): The right option has 60 characters and the longest wrong one 56 (7 percent longer), so length gives it away. Source: https://learn.microsoft.com/en-us/entra/identity/saas-apps/workday-inbound-tutorial
- `ginf-access-04` o[3] (cue): The right option has 63 characters and the longest wrong one 57 (11 percent longer), so length gives it away. Source: https://learn.microsoft.com/en-us/entra/id-governance/create-access-review
- `ginf-access-05` o[0] (cue): The right option has 122 characters and the longest wrong one 68 (79 percent longer), so length gives it away. Source: https://learn.microsoft.com/en-us/entra/id-governance/entitlement-management-access-package-auto-assignment-policy
- `ginf-access-06` o[2] (cue): The right option has 97 characters and the longest wrong one 67 (45 percent longer), so length gives it away. Source: https://raw.githubusercontent.com/usnistgov/oscal-content/main/nist.gov/SP800-53/rev5/json/NIST_SP-800-53_rev5_catalog.json
- `ginf-access-s1` options[2].t (cue): The right option has 172 characters and the longest wrong one 81 (112 percent longer), so length gives it away. Source: https://help.okta.com/en-us/content/topics/users-groups-profiles/usgp-deactivate-user-account.htm
- `ginf-access-s2` options[1].t (cue): The right option has 122 characters and the longest wrong one 79 (54 percent longer), so length gives it away. Source: https://learn.microsoft.com/en-us/entra/identity/users/users-revoke-access
- `ginf-k8s-self-01` o[1] (cue): The right option has 146 characters and the longest wrong one 91 (60 percent longer), so length gives it away. Source: https://learn.microsoft.com/en-us/azure/aks/support-policies
- `ginf-k8s-self-03` o[3] (cue): The right option has 151 characters and the longest wrong one 82 (84 percent longer), so length gives it away. Source: https://book.kubebuilder.io/reference/good-practices
- `ginf-k8s-self-04` o[0] (cue): The right option has 129 characters and the longest wrong one 110 (17 percent longer), so length gives it away. Source: https://kubernetes.io/docs/reference/kubectl/generated/kubectl_cluster-info/kubectl_cluster-info_dump/
- `ginf-k8s-self-05` o[2] (cue): The right option has 118 characters and the longest wrong one 97 (22 percent longer), so length gives it away. Source: https://docs.crossplane.io/latest/composition/compositions/
- `ginf-k8s-self-s1` options[2].t (cue): The right option has 97 characters and the longest wrong one 80 (21 percent longer), so length gives it away. Source: https://raw.githubusercontent.com/replicatedhq/troubleshoot.sh/main/docs/collect/cluster-resources.md
- `rke2` match (rule): gloss.js ignores the case of the first letter only, so these lowercase spellings never open the card on the name as people write it. Source: file: site/gloss.js, its build() and pattern() rules run in Node over all live term cards
- `mig` match (rule): gloss.js ignores the case of the first letter only, so these lowercase spellings never open the card on the name as people write it. Source: file: site/gloss.js, its build() and pattern() rules run in Node over all live term cards
- `wsus` match (rule): gloss.js ignores the case of the first letter only, so these lowercase spellings never open the card on the name as people write it. Source: file: site/gloss.js, its build() and pattern() rules run in Node over all live term cards
- `queryset` match (rule): gloss.js ignores the case of the first letter only, so these lowercase spellings never open the card on the name as people write it. Source: file: site/gloss.js, its build() and pattern() rules run in Node over all live term cards
- `openapi` match (rule): gloss.js ignores the case of the first letter only, so these lowercase spellings never open the card on the name as people write it. Source: file: site/gloss.js, its build() and pattern() rules run in Node over all live term cards
- `databasechangelog` match (rule): gloss.js ignores the case of the first letter only, so these lowercase spellings never open the card on the name as people write it. Source: file: site/gloss.js, its build() and pattern() rules run in Node over all live term cards
- `powershell-remoting` match (rule): gloss.js ignores the case of the first letter only, so these lowercase spellings never open the card on the name as people write it. Source: file: site/gloss.js, its build() and pattern() rules run in Node over all live term cards
- `gmsa` match (rule): gloss.js ignores the case of the first letter only, so these lowercase spellings never open the card on the name as people write it. Source: file: site/gloss.js, its build() and pattern() rules run in Node over all live term cards
- `drf-serializer` match (rule): gloss.js ignores the case of the first letter only, so these lowercase spellings never open the card on the name as people write it. Source: file: site/gloss.js, its build() and pattern() rules run in Node over all live term cards
- `s3-endpoint-url` match (rule): gloss.js ignores the case of the first letter only, so these lowercase spellings never open the card on the name as people write it. Source: file: site/gloss.js, its build() and pattern() rules run in Node over all live term cards
- `gpu-time-slicing` match (rule): gloss.js ignores the case of the first letter only, so these lowercase spellings never open the card on the name as people write it. Source: file: site/gloss.js, its build() and pattern() rules run in Node over all live term cards
- `ginf-access` blocks[3].ul[4] (wrong): The template's task is Remove all access package assignments for user. It does not pick out the old job's ones, so "old" is wrong. Source: https://learn.microsoft.com/en-us/entra/id-governance/lifecycle-workflow-tasks
- `gpu-device-plugin` vs (wrong): Dynamic resource allocation became stable in 1.34. In 1.35 its feature gate was locked on, and the concept page shows that later stage. Source: https://raw.githubusercontent.com/kubernetes/website/main/content/en/docs/reference/command-line-tools-reference/feature-gates/DynamicResourceAllocation.md

### Part 3

- `ginf-otel` blocks[12].p (wrong): The rules shown keep only 5xx and slow traces, so a declined charge marked Error with no 5xx is sampled at about 1 in 20, against the heading 'keep every failure'. Source: https://raw.githubusercontent.com/honeycombio/husky/main/otlp/traces.go
- `ginf-otel` blocks[13].code (wrong): Honeycomb's OTLP translator sets the field error to true on spans with Error status, and without a rule on it Refinery samples declined charges away. Source: https://raw.githubusercontent.com/honeycombio/refinery/main/rules.md
- `ginf-otel` blocks[11].ol[3] (outdated): OpenTelemetry announced on March 17, 2026 that it is deprecating the span event API and that new code should write events as logs; existing span events keep working. Source: https://opentelemetry.io/blog/2026/deprecating-span-events/
- `ginf-otel` blocks[13].code (outdated): New code should not add span events, and a charge ID is a fact to search by, so an attribute fits. Source: https://opentelemetry.io/blog/2026/deprecating-span-events/
- `ginf-otel` blocks[11].ol[6] (outdated): The trace SDK specification marks TraceIdRatioBased deprecated in favor of ProbabilitySampler and keeps its behavior until at least January 1, 2027. Source: https://opentelemetry.io/docs/specs/otel/trace/sdk/
- `ginf-otel` blocks[16].code (wrong): The Python gRPC exporter uses plain text only for an http:// address or with the insecure setting on, so this address makes it try TLS against a plain local Collector. Source: https://raw.githubusercontent.com/open-telemetry/opentelemetry-python/main/exporter/opentelemetry-exporter-otlp-proto-grpc/src/opentelemetry/exporter/otlp/proto/grpc/exporter.py
- `ginf-otel` blocks[20].code (unsupported): 100 is the README's sample value; with a 10 second wait it fills at about 10 new traces a second, and older traces are then evicted before the decision. Source: https://raw.githubusercontent.com/open-telemetry/opentelemetry-collector-contrib/main/processor/tailsamplingprocessor/README.md
- `ginf-otel` blocks[13].code (wrong): Python instrumentations send http.status_code by default (the packet's own ginf-otel-04), so the dynamic rule as written cannot tell their status codes apart. Source: https://opentelemetry.io/docs/languages/python/instrumentation/
- `ginf-otel` blocks[10].p (unsupported): The source describes Honeycomb's engineering hiring in 2025, not this posting, and the site's own card says no one has reported this loop. Source: https://deepengineering.net/p/sre-hiring-interviews-measure-depreciating-skills
- `ginf-otel` blocks[0].p (rule): The answer has 83 words and the limit is 75. Source: computed from the packet
- `ginf-otel` blocks[3].ul[3] (rule): The answer has 35 words and the limit is 30. Source: computed from the packet
- `ginf-otel-01` o[1] (cue): The right option is the longest, 93 characters against at most 71. Source: https://opentelemetry.io/docs/specs/semconv/http/http-spans/
- `ginf-otel-02` o[2] (cue): The right option is the longest, 111 characters against at most 79. Source: https://opentelemetry.io/docs/specs/otel/trace/sdk/
- `ginf-otel-03` o[0] (cue): The right option is the longest, 78 characters against at most 67. Source: https://docs.honeycomb.io/send-data/python/opentelemetry-sdk/
- `ginf-otel-04` o[3] (cue): The right option is the longest, 117 characters against at most 66. Source: https://opentelemetry.io/docs/languages/python/instrumentation/
- `ginf-otel-06` o[1] (cue): The right option is the longest, 133 characters against at most 68. Source: https://raw.githubusercontent.com/open-telemetry/opentelemetry-collector-contrib/main/processor/tailsamplingprocessor/README.md
- `ginf-otel-s1` options[2].t (cue): The right option has 130 characters and the longest other has 72. Source: https://opentelemetry.io/docs/languages/python/propagation/
- `ginf-gpu` blocks[15].table.rows[2][2] (wrong): The catalog's workflow sends an Xid 64 that reports a row remap failure to the provider; the rule 'drain, wait, reset for 63 or 64' comes from the triage guide, not this column's source. Source: https://docs.nvidia.com/deploy/xid-errors/analyzing-xid-catalog.html
- `ginf-gpu` blocks[18].table.rows[1][2] (outdated): NVIDIA's NVLink page now lists a sixth generation at 3 TB/s per GPU for Vera Rubin. Source: https://www.nvidia.com/en-us/data-center/vera-rubin-nvl72/
- `ginf-gpu` blocks[11].ol[0] (wrong): Kubernetes says an unhealthy device lowers the allocatable count while the capacity count does not change. Source: https://kubernetes.io/docs/concepts/extend-kubernetes/compute-storage-net/device-plugins/
- `ginf-gpu` blocks[13].code (wrong): A GPU marked unhealthy by the device plugin leaves Capacity at 8, so showing 7 there contradicts the explanation; NVIDIA's sample page prints 7. Source: https://docs.nvidia.com/datacenter/cloud-native/gpu-operator/latest/troubleshooting.html
- `ginf-gpu` blocks[15].table.rows[5][1] (outdated): The catalog applies Xid 74 to the A100 and H100 generations and reports NVLink faults on Blackwell with Xid 144 to 150. Source: https://docs.nvidia.com/deploy/xid-errors/analyzing-xid-catalog.html
- `ginf-gpu` blocks[4].trap (unsupported): NVIDIA's RMA policy has a second criterion, an SRAM error threshold flag, so the remapping flag is the test for memory rows only. Source: https://docs.nvidia.com/deploy/a100-gpu-mem-error-mgmt/latest/rma-policy-thresholds-for-row-remapping.html
- `ginf-gpu` blocks[20].table.rows[3][1] (outdated): Slurm 26.11 can limit a shard's device memory with ConstrainDeviceMemory=yes. Source: https://slurm.schedmd.com/gres.html
- `ginf-gpu` blocks[25].p (wrong): In NVIDIA's sample output the operator validator pod shows Running, and only the CUDA validator shows Completed. Source: https://docs.nvidia.com/datacenter/cloud-native/gpu-operator/latest/getting-started.html
- `ginf-gpu` blocks[18].table.rows[3][2] (unsupported): NVIDIA's Cumulus Linux also documents a lossy RoCE mode with ECN and no PFC. Source: https://docs.nvidia.com/networking/display/nvidiawinof2documentationv26150000/ethernet-network
- `ginf-gpu` blocks[3].ul[4] (unsupported): A lossless network is the normal setup, not a need: Cumulus Linux documents a lossy mode with ECN only. The answer also has 38 words and the limit is 30. Source: https://docs.nvidia.com/networking/display/nvidiawinof2documentationv26150000/ethernet-network
- `ginf-gpu` blocks[0].p (rule): The answer has 88 words and the limit is 75, and its last sentence does not answer the question asked. Source: computed from the packet
- `ginf-gpu` blocks[3].ul[0] (rule): The answer has 35 words and the limit is 30. Source: https://docs.nvidia.com/datacenter/dcgm/latest/user-guide/dcgm-diagnostics.html
- `ginf-gpu` blocks[3].ul[1] (rule): The answer has 42 words and the limit is 30. Source: https://docs.nvidia.com/deploy/a100-gpu-mem-error-mgmt/latest/row-remapping.html
- `ginf-gpu` blocks[3].ul[2] (rule): The answer has 31 words and the limit is 30. Source: https://slurm.schedmd.com/scontrol.html
- `ginf-gpu` blocks[3].ul[3] (rule): The answer has 35 words and the limit is 30. Source: https://docs.nvidia.com/datacenter/tesla/mig-user-guide/latest/supported-mig-profiles.html
- `ginf-gpu-01` o[2] (cue): The right option is the longest, 110 characters against at most 96. Source: https://docs.nvidia.com/deploy/gpu-debug-guidelines/gpu-node-triage.html
- `ginf-gpu-02` o[0] (cue): The right option is the longest, 109 characters against at most 82. Source: https://docs.nvidia.com/deploy/xid-errors/analyzing-xid-catalog.html
- `ginf-gpu-03` o[1] (cue): The right option is the longest, 106 characters against at most 72. Source: https://docs.nvidia.com/datacenter/tesla/mig-user-guide/latest/supported-mig-profiles.html
- `ginf-gpu-05` o[0] (cue): The right option is the longest, 90 characters against at most 80. Source: https://docs.nvidia.com/dgx/dgxb200-user-guide/introduction-to-dgxb200.html
- `ginf-gpu-s1` options[1].t (cue): The right option has 233 characters and the longest other has 79. Source: https://docs.nvidia.com/datacenter/dcgm/latest/user-guide/feature-overview.html
- `ginf-otel` blocks[2].p (wrong): CircleCI's Support Engineer posting, an open application, lists experience with tracing and monitoring tools under nice to have. Source: career-data/jds/022-2026-12-17_circleci_support-engineer.md (saved posting)
- `ginf-otel` imp.support (rule): The CircleCI support posting names tracing, so the Less important tag breaks the owner's tag rule. Source: career-data/jds/022-2026-12-17_circleci_support-engineer.md (saved posting)
- `ginf-gpu` blocks[1].ul[1] (wrong): The catalog sends an Xid 64 that reports a failed row remap after Xid 48 to the provider, so Xid 64 is a bad example of a plain reset; Xid 63 is a deferred reset. Source: https://docs.nvidia.com/deploy/xid-errors/analyzing-xid-catalog.html
- `ginf-gpu` blocks[15].table.rows[4][2] (wrong): The catalog's combined rules come before the single-Xid table, and Xid 48 with 64 is RETURN_TO_PROVIDER. Source: https://docs.nvidia.com/deploy/xid-errors/analyzing-xid-catalog.html
- `ginf-gpu-06` e (outdated): The triage guide still says 63 or 64, but the newer catalog sends a failed remap (64) to the provider, and the question is about Xid 63. Source: https://docs.nvidia.com/deploy/gpu-debug-guidelines/gpu-node-triage.html
- `ginf-gpu` blocks[0].p (wrong): The script is run, and it writes the log file that you save. Source: https://docs.nvidia.com/deploy/gpu-debug-guidelines/gpu-node-triage.html
- `ginf-gpu` blocks[2].p (unsupported): Twilio's page says its interviews focus on coding, system design and architecture, but it does not describe this role's final loop. Source: https://www.twilio.com/en-us/careers/candidate-resources
- `ginf-otel-s2` options[0].t (cue): The right option is the longest, 56 characters against at most 51. Source: computed from the packet

### Part 4

- `ginf-mcp` blocks[0].p (wrong): The spec makes `server/discover` optional for clients, and the old answer has 106 words (limit 75) and never says what to do before giving access to real data. Source: https://modelcontextprotocol.io/specification/2026-07-28/basic/versioning
- `ginf-mcp` blocks[5].trap (wrong): The probe is the stdio rule; over HTTP the client sends a modern request and reads the error body. Source: https://modelcontextprotocol.io/specification/2026-07-28/basic/transports/stdio
- `server-discover` more (wrong): The probe is the stdio rule; over HTTP the client sends a modern request and reads the error body. Source: https://modelcontextprotocol.io/specification/2026-07-28/server/discover
- `ginf-mcp` blocks[3].ul[0] (rule): The follow-up answer has 39 words; the limit is 30. Source: https://modelcontextprotocol.io/specification/2026-07-28/basic/transports/stdio
- `ginf-mcp` blocks[3].ul[1] (rule): The follow-up answer has 31 words; the limit is 30. Source: https://modelcontextprotocol.io/specification/2026-07-28/server/tools
- `ginf-mcp` blocks[3].ul[4] (rule): The follow-up answer has 40 words; the limit is 30. Source: https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization
- `ginf-mcp` blocks[3].ul[5] (rule): The follow-up answer has 35 words; the limit is 30. Source: https://modelcontextprotocol.io/specification/2026-07-28/server/tools
- `ginf-mcp-05` w[0] (outdated): The official Python SDK v2 diverts flushed stdout output to stderr while serving, so the old reason is not always true. Source: https://py.sdk.modelcontextprotocol.io/run/
- `ginf-mcp` blocks[13].ul[0] (outdated): SDK v2 diverts flushed prints to stderr while serving; prints before serving or left in the buffer still reach stdout. Source: https://py.sdk.modelcontextprotocol.io/run/
- `ginf-mcp` blocks[18].code (wrong): Each CLI run invokes the one request named with `--method`, and the page's own remote example includes it. Source: https://modelcontextprotocol.io/docs/2026-07-28/tools/inspector/cli
- `ginf-windows` blocks[12].p (arithmetic): 500 rows are 2 updated + 492 already matching (12 + 480) + 6 not found; the 6 are not skipped. Source: Recomputed: 482 + 12 + 6 = 500, then 2 + 492 + 6 = 500
- `ginf-windows` blocks[0].p (rule): The short answer has 77 words; the limit is 75. Source: Recounted from the packet
- `ginf-proxy` blocks[0].p (rule): The short answer has 80 words; the limit is 75. Source: Recounted from the packet
- `roce` more (wrong): NVIDIA's own switch guide offers a lossy RoCE mode (ECN on, PFC off) beside the lossless one, so lossless is the usual choice, not a requirement. Source: https://networking-docs.nvidia.com/onyxum/3104006/rdma-over-converged-ethernet-roce
- `roce` vs (wrong): NVIDIA's own switch guide offers a lossy RoCE mode (ECN on, PFC off) beside the lossless one, so lossless is the usual choice, not a requirement. Source: https://networking-docs.nvidia.com/onyxum/3104006/rdma-over-converged-ethernet-roce
- `infiniband` vs (wrong): NVIDIA's own switch guide offers a lossy RoCE mode (ECN on, PFC off) beside the lossless one, so lossless is the usual choice, not a requirement. Source: https://networking-docs.nvidia.com/onyxum/3104006/rdma-over-converged-ethernet-roce
- `ginf-mcp` blocks[2].p (wrong): The old words read as if Telnyx asks for a product called Honeycomb MCP; the Telnyx posting never mentions Honeycomb, whose own posting names MCP. Source: https://boards-api.greenhouse.io/v1/boards/honeycomb/jobs/5492289008
- `ginf-mcp-01` o[2] (cue): The right option has 105 characters and the longest wrong one 54, 94 percent more; the shorter wording keeps the same answer. Source: https://modelcontextprotocol.io/specification/2026-07-28/basic
- `ginf-mcp-03` o[1] (cue): The right option has 144 characters and the longest wrong one 87, 66 percent more; the shorter wording keeps the same answer. Source: https://modelcontextprotocol.io/specification/2026-07-28/server/tools
- `ginf-mcp-04` o[3] (cue): The right option has 143 characters and the longest wrong one 99, 44 percent more; the shorter wording keeps the same answer. Source: https://modelcontextprotocol.io/specification/2026-07-28/server/tools
- `ginf-mcp-05` o[2] (cue): The right option has 86 characters and the longest wrong one 58, 48 percent more; the shorter wording keeps the same answer. Source: https://modelcontextprotocol.io/specification/2026-07-28/basic/transports/stdio
- `ginf-mcp-s1` options[1].t (cue): The right option has 162 characters and the longest wrong one 65, 149 percent more; the shorter wording keeps the same answer. Source: https://modelcontextprotocol.io/specification/2026-07-28/basic/transports/stdio
- `ginf-mcp-s2` options[0].t (cue): The right option has 177 characters and the longest wrong one 72, 146 percent more; the shorter wording keeps the same answer. Source: https://modelcontextprotocol.io/specification/2026-07-28/server/tools
- `ginf-windows-01` o[1] (cue): The right option has 80 characters and the longest wrong one 61, 31 percent more; the shorter wording keeps the same answer. Source: https://learn.microsoft.com/en-us/powershell/scripting/security/remoting/ps-remoting-second-hop
- `ginf-windows-02` o[3] (cue): The right option has 90 characters and the longest wrong one 57, 58 percent more; the shorter wording keeps the same answer. Source: https://learn.microsoft.com/en-us/powershell/scripting/learn/deep-dives/everything-about-shouldprocess
- `ginf-windows-03` o[0] (cue): The right option has 120 characters and the longest wrong one 79, 52 percent more; the shorter wording keeps the same answer. Source: https://learn.microsoft.com/en-us/windows/security/operating-system-security/network-security/windows-firewall/rules
- `ginf-windows-04` o[2] (cue): The right option has 72 characters and the longest wrong one 62, 16 percent more; the shorter wording keeps the same answer. Source: https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/group-managed-service-accounts/group-managed-service-accounts/manage-group-managed-service-accounts
- `ginf-windows-05` o[3] (cue): The right option has 150 characters and the longest wrong one 80, 88 percent more; the shorter wording keeps the same answer. Source: https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.utility/invoke-restmethod?view=powershell-7.6
- `ginf-windows-06` o[0] (cue): The right option has 146 characters and the longest wrong one 59, 147 percent more; the shorter wording keeps the same answer. Source: https://learn.microsoft.com/en-us/powershell/module/netsecurity/set-netfirewallprofile
- `ginf-windows-s1` options[1].t (cue): The right option has 119 characters and the longest wrong one 53, 125 percent more; the shorter wording keeps the same answer. Source: https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_error_handling?view=powershell-7.6
- `ginf-windows-s2` options[2].t (cue): The right option has 139 characters and the longest wrong one 50, 178 percent more; the shorter wording keeps the same answer. Source: https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_remote_troubleshooting?view=powershell-7.6
- `ginf-proxy-01` o[0] (cue): The right option has 95 characters and the longest wrong one 61, 56 percent more; the shorter wording keeps the same answer. Source: https://support.apple.com/en-us/102390
- `ginf-proxy-02` o[1] (cue): The right option has 138 characters and the longest wrong one 62, 123 percent more; the shorter wording keeps the same answer. Source: https://developer.android.com/privacy-and-security/security-config
- `ginf-proxy-03` o[2] (cue): The right option has 84 characters and the longest wrong one 63, 33 percent more; the shorter wording keeps the same answer. Source: https://developer.chrome.com/docs/devtools/console/reference
- `ginf-proxy-04` o[3] (cue): The right option has 85 characters and the longest wrong one 66, 29 percent more; the shorter wording keeps the same answer. Source: https://developer.spreedly.com/docs/iframe-payment-form
- `ginf-proxy-05` o[1] (cue): The right option has 127 characters and the longest wrong one 67, 90 percent more; the shorter wording keeps the same answer. Source: https://developer.spreedly.com/docs/troubleshooting
- `ginf-proxy-s1` options[1].t (cue): The right option has 91 characters and the longest wrong one 65, 40 percent more; the shorter wording keeps the same answer. Source: https://developer.spreedly.com/docs/iframe-payment-form
- `ginf-proxy-s2` options[2].t (cue): The right option has 85 characters and the longest wrong one 59, 44 percent more; the shorter wording keeps the same answer. Source: https://www.charlesproxy.com/documentation/proxying/ssl-proxying/
- `readable-stream` match[0] (rule): `site/gloss.js` ignores case only for the first letter, so `readablestream` never marks `ReadableStream`, the way the site writes it. Source: site/gloss.js (read; its pattern was run over the site text in Node)
- `readable-stream` match[2] (rule): `site/gloss.js` ignores case only for the first letter, so `textdecoderstream` never marks `TextDecoderStream`, the way the site writes it. Source: site/gloss.js (read; its pattern was run over the site text in Node)
- `readable-stream` match[3] (rule): `site/gloss.js` ignores case only for the first letter, so `getreader` never marks `getReader`, the way the site writes it. Source: site/gloss.js (read; its pattern was run over the site text in Node)
- `urlconf` match[0] (rule): `site/gloss.js` ignores case only for the first letter, so `urlconf` never marks `URLconf`, the way the site writes it. Source: site/gloss.js (read; its pattern was run over the site text in Node)
- `urlconf` match[2] (rule): `site/gloss.js` ignores case only for the first letter, so `root_urlconf` never marks `ROOT_URLCONF`, the way the site writes it. Source: site/gloss.js (read; its pattern was run over the site text in Node)
- `mcp-inspector` match[0] (rule): `site/gloss.js` ignores case only for the first letter, so `mcp inspector` never marks `MCP Inspector`, the way the site writes it. Source: site/gloss.js (read; its pattern was run over the site text in Node)
- `joiner-mover-leaver` match[3] (rule): `site/gloss.js` ignores case only for the first letter, so `jml` never marks `JML`, the way the site writes it. Source: site/gloss.js (read; its pattern was run over the site text in Node)
- `infiniband` match[0] (rule): `site/gloss.js` ignores case only for the first letter, so `infiniband` never marks `InfiniBand`, the way the site writes it. Source: site/gloss.js (read; its pattern was run over the site text in Node)
- `infiniband` match[1] (rule): `site/gloss.js` ignores case only for the first letter, so `ndr400` never marks `NDR400`, the way the site writes it. Source: site/gloss.js (read; its pattern was run over the site text in Node)
- `roce` match[0] (rule): `site/gloss.js` ignores case only for the first letter, so `roce` never marks `RoCE`, the way the site writes it. Source: site/gloss.js (read; its pattern was run over the site text in Node)
- `roce` match[1] (rule): `site/gloss.js` ignores case only for the first letter, so `rocev2` never marks `RoCEv2`, the way the site writes it. Source: site/gloss.js (read; its pattern was run over the site text in Node)
- `roce` match[2] (rule): `site/gloss.js` ignores case only for the first letter, so `roce v2` never marks `RoCE v2`, the way the site writes it. Source: site/gloss.js (read; its pattern was run over the site text in Node)
- `roce` match[3] (rule): `site/gloss.js` ignores case only for the first letter, so `rdma over converged ethernet` never marks `RDMA over Converged Ethernet`, the way the site writes it. Source: site/gloss.js (read; its pattern was run over the site text in Node)
- `shouldprocess` match[0] (rule): `site/gloss.js` ignores case only for the first letter, so `shouldprocess` never marks `ShouldProcess`, the way the site writes it. Source: site/gloss.js (read; its pattern was run over the site text in Node)
- `shouldprocess` match[1] (rule): `site/gloss.js` ignores case only for the first letter, so `supportsshouldprocess` never marks `SupportsShouldProcess`, the way the site writes it. Source: site/gloss.js (read; its pattern was run over the site text in Node)
- `abortcontroller` match[0] (rule): `site/gloss.js` ignores case only for the first letter, so `abortcontroller` never marks `AbortController`, the way the site writes it. Source: site/gloss.js (read; its pattern was run over the site text in Node)
- `abortcontroller` match[1] (rule): `site/gloss.js` ignores case only for the first letter, so `abortsignal` never marks `AbortSignal`, the way the site writes it. Source: site/gloss.js (read; its pattern was run over the site text in Node)
- `abortcontroller` match[2] (rule): `site/gloss.js` ignores case only for the first letter, so `aborterror` never marks `AbortError`, the way the site writes it. Source: site/gloss.js (read; its pattern was run over the site text in Node)
- `ssl-proxying` match[0] (rule): `site/gloss.js` ignores case only for the first letter, so `ssl proxying` never marks `SSL proxying`, the way the site writes it. Source: site/gloss.js (read; its pattern was run over the site text in Node)
- `ssl-proxying` match[1] (rule): `site/gloss.js` ignores case only for the first letter, so `https interception` never marks `HTTPS interception`, the way the site writes it. Source: site/gloss.js (read; its pattern was run over the site text in Node)
- `csp` match[0] (rule): `site/gloss.js` ignores case only for the first letter, so `content security policy` never marks `Content Security Policy`, the way the site writes it. Source: site/gloss.js (read; its pattern was run over the site text in Node)
- `csp` match[1] (rule): `site/gloss.js` ignores case only for the first letter, so `csp` never marks `CSP`, the way the site writes it. Source: site/gloss.js (read; its pattern was run over the site text in Node)
- `cvss` match[0] (rule): `site/gloss.js` ignores case only for the first letter, so `cvss` never marks `CVSS`, the way the site writes it. Source: site/gloss.js (read; its pattern was run over the site text in Node)
- `cvss` match[1] (rule): `site/gloss.js` ignores case only for the first letter, so `cvss score` never marks `CVSS score`, the way the site writes it. Source: site/gloss.js (read; its pattern was run over the site text in Node)
- `cvss` match[2] (rule): `site/gloss.js` ignores case only for the first letter, so `cvss scores` never marks `CVSS scores`, the way the site writes it. Source: site/gloss.js (read; its pattern was run over the site text in Node)
- `cvss` match[3] (rule): `site/gloss.js` ignores case only for the first letter, so `cvss v4` never marks `CVSS v4`, the way the site writes it. Source: site/gloss.js (read; its pattern was run over the site text in Node)
- `cvss` match[4] (rule): `site/gloss.js` ignores case only for the first letter, so `cvss v4.0` never marks `CVSS v4.0`, the way the site writes it. Source: site/gloss.js (read; its pattern was run over the site text in Node)
- `cvss` match[5] (rule): `site/gloss.js` ignores case only for the first letter, so `cvss-b` never marks `CVSS-B`, the way the site writes it. Source: site/gloss.js (read; its pattern was run over the site text in Node)
- `cvss` match[6] (rule): `site/gloss.js` ignores case only for the first letter, so `cvss-bte` never marks `CVSS-BTE`, the way the site writes it. Source: site/gloss.js (read; its pattern was run over the site text in Node)
- `cvss` match[7] (rule): `site/gloss.js` ignores case only for the first letter, so `common vulnerability scoring system` never marks `Common Vulnerability Scoring System`, the way the site writes it. Source: site/gloss.js (read; its pattern was run over the site text in Node)
- `ginf-proxy` blocks[14].ul[1] (wrong): Charles decrypts only the hosts on the SSL Proxying list; it forwards the rest untouched, so they still work. Source: https://www.charlesproxy.com/documentation/proxying/ssl-proxying/
- `ginf-proxy-01` q (wrong): Charles decrypts only the listed hosts, so "every HTTPS page" would need a wildcard that the question does not mention. Source: https://www.charlesproxy.com/documentation/proxying/ssl-proxying/
- `ginf-windows-06` w[1] (wrong): An empty log can also mean that logging is on and nothing was dropped; it proves neither. Source: https://learn.microsoft.com/en-us/powershell/module/netsecurity/set-netfirewallprofile
- `ginf-proxy` blocks[21].ul[3] (wrong): The guide says this about adding a production connection after the test gateway, not about all production problems. Source: https://developer.spreedly.com/docs/troubleshooting
- `ginf-proxy-05` e (wrong): The guide says this about adding a production connection after the test gateway, not about all production problems. Source: https://developer.spreedly.com/docs/troubleshooting
- `ginf-mcp` blocks[7].trap (imprecise): The spec asks for a separate token issued by the upstream authorization server; "the server's own" can sound like one shared admin key. Source: https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization/security-considerations
- `ginf-windows` blocks[15].ul[1] (incomplete): The requirements page names both groups, while it and the WinRM security page say the default allows only Administrators. Source: https://learn.microsoft.com/en-us/powershell/scripting/security/remoting/winrm-security

### Part 5

- `ginf-patch` blocks[11].p (arithmetic): Uninstall rolls the update back on the 200 pilot laptops, so only the 40 test laptops can still have it. Source: https://learn.microsoft.com/en-us/intune/device-updates/windows/manage-update-rings
- `ginf-cloudcost-06` q (wrong): AWS counts EKS use only with the Prometheus or CloudWatch Container Insights option; with the resource requests option the answer is the option marked wrong, A 1 and B 1. Source: https://docs.aws.amazon.com/cur/latest/userguide/enabling-split-cost-allocation-data.html
- `ginf-cloudcost-06` e (unsupported): The maximum rule holds on EKS only when a usage source is turned on. Source: https://docs.aws.amazon.com/cur/latest/userguide/example-split-cost-allocation-data.html
- `ginf-cloudcost` blocks[15].p (unsupported): The page says each pod gets the larger of reserved and used, but the EKS resource requests option ignores use, and GPU nodes always use requests. Source: https://docs.aws.amazon.com/cur/latest/userguide/split-cost-allocation-data-cloudwatch.html
- `ginf-cloudcost` blocks[6].trap (unsupported): AWS offers a requests-only option for EKS, so it does not always charge the larger of the two. Source: https://docs.aws.amazon.com/cur/latest/userguide/enabling-split-cost-allocation-data.html
- `ginf-cloudcost` blocks[17].ul[4] (wrong): AWS lets you return a small, recent plan for a full refund of upfront charges. Source: https://docs.aws.amazon.com/savingsplans/latest/userguide/return-sp.html
- `savings-plan` more (wrong): AWS accepts returns of plans of $100 an hour or less within 7 days in the same calendar month. Source: https://docs.aws.amazon.com/savingsplans/latest/userguide/return-sp.html
- `kernel-live-patching` more (unsupported): Red Hat includes 6 months in a standard subscription and asks for an extended one after that. Source: https://access.redhat.com/solutions/2206511
- `ginf-vuln-01` w[3] (unsupported): NIST's notice ties the change to CVEs that already have a submitter's score, not to most CVEs. Source: https://nvd.nist.gov/general/news
- `ginf-patch` blocks[14].table.rows[3][2] (unsupported): Microsoft says a listed removal may still be present in preview builds and can change before release. Source: https://learn.microsoft.com/en-us/windows-server/get-started/removed-deprecated-features-windows-server
- `ginf-cloudcost` blocks[21].p (arithmetic): The $4,290 result uses 50,000 GB; with 1,024 GB a TB, 50 TB costs about $4,394. Source: https://pricing.us-east-1.amazonaws.com/offers/v1.0/aws/AWSDataTransfer/current/us-east-1/index.csv
- `ginf-vuln` blocks[9].p (outdated): This section now shows how to do that, so the sentence is no longer true of the site. Source: site/data/card/circleci-support-engineer.js (local file) and the live CircleCI posting on boards-api.greenhouse.io
- `self-hosted-runner` short (rule): The match spelling self-hosted runner is also GitHub's own term, so a CircleCI-only definition can open on GitHub text; setting local to true is the other fix. Source: https://circleci.com/docs/runner/runner-overview/
- `ginf-vuln-01` o[1] (cue): The right option is at least 30 percent longer than every other option, so its length gives it away; the explanation already holds the removed detail. Source: https://www.first.org/epss/using-epss
- `ginf-vuln-02` o[2] (cue): The right option is at least 30 percent longer than every other option, so its length gives it away; the explanation already holds the removed detail. Source: https://oss.anchore.com/docs/guides/vulnerability/ecosystems/
- `ginf-vuln-03` o[0] (cue): The right option is at least 30 percent longer than every other option, so its length gives it away; the explanation already holds the removed detail. Source: https://access.redhat.com/security/updates/backporting
- `ginf-vuln-04` o[3] (cue): The right option is at least 30 percent longer than every other option, so its length gives it away; the explanation already holds the removed detail. Source: https://raw.githubusercontent.com/openvex/spec/main/OPENVEX-SPEC.md
- `ginf-vuln-05` o[1] (cue): The right option is at least 30 percent longer than every other option, so its length gives it away; the explanation already holds the removed detail. Source: computed from the packet (lengths and words counted again)
- `ginf-patch-01` o[1] (cue): The right option is at least 30 percent longer than every other option, so its length gives it away; the explanation already holds the removed detail. Source: https://learn.microsoft.com/en-us/windows/deployment/update/create-deployment-plan
- `ginf-patch-02` o[3] (cue): The right option is at least 30 percent longer than every other option, so its length gives it away; the explanation already holds the removed detail. Source: https://docs.aws.amazon.com/systems-manager/latest/userguide/patch-manager-aws-runpatchbaseline.html
- `ginf-patch-05` o[1] (cue): The right option is at least 30 percent longer than every other option, so its length gives it away; the explanation already holds the removed detail. Source: computed from the packet (lengths and words counted again)
- `ginf-patch-06` o[3] (cue): The right option is at least 30 percent longer than every other option, so its length gives it away; the explanation already holds the removed detail. Source: https://learn.microsoft.com/en-us/windows-server/administration/windows-server-update-services/get-started/windows-server-update-services-wsus
- `ginf-cloudcost-01` o[1] (cue): The right option is at least 30 percent longer than every other option, so its length gives it away; the explanation already holds the removed detail. Source: https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/splitcharge-cost-categories.html
- `ginf-cloudcost-02` o[3] (cue): The right option is at least 30 percent longer than every other option, so its length gives it away; the explanation already holds the removed detail. Source: https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/cost-allocation-backfill.html
- `ginf-cloudcost-03` o[0] (cue): The right option is at least 30 percent longer than every other option, so its length gives it away; the explanation already holds the removed detail. Source: computed from the packet (lengths and words counted again)
- `ginf-cloudcost-04` o[2] (cue): The right option is at least 30 percent longer than every other option, so its length gives it away; the explanation already holds the removed detail. Source: https://docs.aws.amazon.com/savingsplans/latest/userguide/ce-sp-cr-metrics.html
- `ginf-cloudcost-05` o[1] (cue): The right option is at least 30 percent longer than every other option, so its length gives it away; the explanation already holds the removed detail. Source: https://docs.aws.amazon.com/cost-management/latest/userguide/manage-ad.html
- `ginf-cloudcost-06` o[2] (cue): The right option is at least 30 percent longer than every other option, so its length gives it away; the explanation already holds the removed detail. Source: https://docs.aws.amazon.com/cur/latest/userguide/example-split-cost-allocation-data.html
- `ginf-vuln-s1` options[2].t (cue): The right option is at least 30 percent longer than every other option; move the removed detail to its why text. Source: https://www.chainguard.dev/docs/chainguard/containers/security-and-compliance/vulnerability-management/scanner-flags-fixed-cve
- `ginf-patch-s1` options[2].t (cue): The right option is at least 30 percent longer than every other option; move the removed detail to its why text. Source: https://learn.microsoft.com/en-us/windows/deployment/update/create-deployment-plan
- `ginf-cloudcost-s1` options[2].t (cue): The right option is at least 30 percent longer than every other option; move the removed detail to its why text. Source: computed from the packet (lengths and words counted again)
- `ginf-cloudcost-s2` options[1].t (cue): The right option is at least 30 percent longer than every other option; move the removed detail to its why text. Source: https://docs.aws.amazon.com/cur/latest/userguide/example-split-cost-allocation-data.html
- `ginf-vuln` blocks[0].p (rule): The short answer has 82 words and the limit is 75; with every cut listed for this field it has 74. Source: https://www.first.org/epss/using-epss
- `ginf-patch` blocks[0].p (rule): The short answer has 98 words and the limit is 75; with every cut listed for this field it has 73. Source: https://learn.microsoft.com/en-us/windows/deployment/windows-autopatch/deploy/windows-autopatch-groups-overview
- `ginf-patch` blocks[0].p (rule): The short answer has 98 words and the limit is 75; with every cut listed for this field it has 73. Source: computed from the packet (lengths and words counted again)
- `ginf-patch` blocks[0].p (rule): The short answer has 98 words and the limit is 75; with every cut listed for this field it has 73. Source: computed from the packet (lengths and words counted again)
- `ginf-cloudcost` blocks[0].p (rule): The short answer has 84 words and the limit is 75; with every cut listed for this field it has 73. Source: https://docs.aws.amazon.com/cost-management/latest/userguide/ce-advanced.html
- `ginf-vuln` blocks[3].ul[0] (rule): The follow-up answer has 39 words and the limit is 30. Source: https://www.first.org/epss/articles/prob_percentile_bins
- `ginf-vuln` blocks[3].ul[2] (rule): The follow-up answer has 37 words and the limit is 30. Source: https://www.chainguard.dev/docs/chainguard/containers/security-and-compliance/vulnerability-management/scanner-flags-fixed-cve
- `ginf-vuln` blocks[3].ul[4] (rule): The follow-up answer has 32 words and the limit is 30. Source: computed from the packet (lengths and words counted again)
- `ginf-vuln` blocks[3].ul[5] (rule): The follow-up answer has 36 words and the limit is 30. Source: https://docs.aws.amazon.com/securityhub/latest/userguide/cis-aws-foundations-benchmark.html
- `ginf-patch` blocks[3].ul[0] (rule): The follow-up answer has 31 words and the limit is 30. Source: https://learn.microsoft.com/en-us/windows/deployment/update/create-deployment-plan
- `ginf-patch` blocks[3].ul[1] (rule): The follow-up answer has 44 words and the limit is 30. Source: https://learn.microsoft.com/en-us/intune/device-updates/windows/manage-update-rings
- `ginf-patch` blocks[3].ul[2] (rule): The follow-up answer has 37 words and the limit is 30. Source: https://dnf-plugins-core.readthedocs.io/en/latest/needs_restarting.html
- `ginf-patch` blocks[3].ul[3] (rule): The follow-up answer has 31 words and the limit is 30. Source: https://docs.aws.amazon.com/systems-manager/latest/userguide/patch-manager-aws-runpatchbaseline.html
- `ginf-patch` blocks[3].ul[4] (rule): The follow-up answer has 32 words and the limit is 30. Source: https://learn.microsoft.com/en-us/windows-server/get-started/hotpatch
- `ginf-cloudcost` blocks[3].ul[1] (rule): The follow-up answer has 42 words and the limit is 30. Source: https://docs.aws.amazon.com/savingsplans/latest/userguide/plan-types.html
- `ginf-patch-03` o[0] (cue): The right option is the longest: 82 characters against 71 for the next one. Source: https://learn.microsoft.com/en-us/intune/device-updates/windows/manage-update-rings
- `ginf-patch-04` o[2] (cue): The right option is the longest: 88 characters against 75 for the next one. Source: https://dnf-plugins-core.readthedocs.io/en/latest/needs_restarting.html
- `ginf-patch` blocks[15].code (wrong): The systemctl command follows the settings with no break, so it reads as a line of automatic.conf. Source: https://dnf.readthedocs.io/en/latest/automatic.html

### Part 6

- `ginf-objstore` blocks[3].ul[3] (wrong): Backblaze says a DeleteObject call with no versionId inserts a delete marker that becomes the current version; it removes no data. Source: https://www.backblaze.com/apidocs/s3-delete-object
- `ginf-objstore` blocks[14].table.rows[4][2] (wrong): Same error in the table: a delete with no version ID adds a marker and removes no version. Source: https://www.backblaze.com/apidocs/s3-delete-object
- `ginf-objstore` blocks[16].code (wrong): Same error in the code comment: the command sends deletes with no version ID. Source: https://www.backblaze.com/apidocs/s3-delete-object
- `ginf-objstore` blocks[13].ul[2] (unsupported): B2 requires S3 expiration rules in pairs for each prefix, so a rule by days alone is not enough. Source: https://www.backblaze.com/apidocs/s3-put-lifecycle-configuration
- `ginf-objstore` blocks[11].p (unsupported): The example then runs `aws s3 ls`, and Backblaze says a key limited to one bucket needs the listAllBucketNames capability to list buckets. Source: https://www.backblaze.com/docs/cloud-storage-create-and-manage-app-keys
- `split-cost-allocation-data` short (outdated): The feature now also splits an S3 bucket's cost by prefix, and it splits AWS PCS cost by job. Source: https://docs.aws.amazon.com/cur/latest/userguide/split-cost-allocation-data.html
- `ginf-distsql` blocks[23].p (wrong): Yugabyte expands STS as standard-term support. Source: https://docs.yugabyte.com/stable/architecture/transactions/read-restart-error/
- `ginf-distsql` blocks[3].ul[1] (wrong): A follower read runs at the current time minus the setting, so the data is 30 seconds old by design, not at most 30 seconds old. Source: https://docs.yugabyte.com/stable/explore/going-beyond-sql/follower-reads-ysql/
- `ginf-distsql` blocks[17].ul[0] (wrong): The setting fixes the read time; it is not an upper limit. Source: https://docs.yugabyte.com/stable/explore/going-beyond-sql/follower-reads-ysql/
- `ginf-distsql-s1` options[3].why (wrong): The setting fixes the read time; it is not an upper limit. Source: https://docs.yugabyte.com/stable/explore/going-beyond-sql/follower-reads-ysql/
- `ginf-distsql-s2` options[3].why (wrong): 150,000,000 is the stale estimate in SingleStore's sample, not the table size; after ANALYZE the same scan of orders shows 12,503 rows. Source: https://docs.singlestore.com/cloud/reference/sql-reference/data-manipulation-language-dml/profile
- `ginf-distsql` blocks[10].ol[1] (unsupported): The low phase applies only while each node has fewer than tablet_split_low_phase_shard_count_per_node shards, which is 1 by default; "few" suggests more. Source: https://docs.yugabyte.com/stable/architecture/docdb-sharding/tablet-splitting/
- `ginf-distsql` blocks[21].table.rows[3][1] (unsupported): The row asks what ran recently, but `collect_logs` only packs log files; pg_stat_statements lists the queries with their calls and time. Source: https://docs.yugabyte.com/stable/launch-and-manage/monitor-and-alert/active-session-history-monitor/
- `ginf-dcdata` blocks[18].p (outdated): Vantage's 2024-2025 Sustainability Report gives a global operating PUE of 1.36 for 2025 (North America 1.34); under 1.3 is still on its power page but does not match the measured figure. Source: https://vantage-dc.com/wp-content/uploads/2026/11/2024-2025-Sustainability-Report_Vantage.pdf
- `output-clause` match[1] (rule): The card is not local, so this spelling opens the SQL Server card on ordinary words, such as "Split the output into more, smaller files" in site/data/q/cloud.js line 545. Remove this spelling. Source: site/gloss.js and site/data/q/cloud.js:545
- `ginf-objstore` blocks[0].p (rule): The short answer has 80 words and the limit is 75; the new text has 72. Source: https://docs.aws.amazon.com/sdkref/latest/guide/feature-dataintegrity.html
- `ginf-distsql` blocks[0].p (rule): The short answer has 78 words and the limit is 75; the new text has 73. Source: study-modes-format-2026-12-23.md (local format note)
- `ginf-dcdata` blocks[0].p (rule): The short answer has 87 words and the limit is 75; the new text has 74. Source: study-modes-format-2026-12-23.md (local format note)
- `ginf-objstore` blocks[3].ul[0] (rule): The answer has 40 words and the limit is 30. Source: study-modes-format-2026-12-23.md (local format note)
- `ginf-objstore` blocks[3].ul[1] (rule): The answer has 45 words and the limit is 30. Source: study-modes-format-2026-12-23.md (local format note)
- `ginf-objstore` blocks[3].ul[4] (rule): The answer has 31 words and the limit is 30. Source: https://www.backblaze.com/apidocs/s3-put-lifecycle-configuration
- `ginf-distsql` blocks[3].ul[0] (rule): The answer has 39 words and the limit is 30. Source: https://docs.yugabyte.com/stable/architecture/docdb-replication/replication/
- `ginf-distsql` blocks[3].ul[2] (rule): The answer has 34 words and the limit is 30. Source: https://docs.singlestore.com/cloud/reference/sql-reference/data-manipulation-language-dml/profile
- `ginf-distsql` blocks[3].ul[3] (rule): The answer has 35 words and the limit is 30. Source: https://docs.singlestore.com/cloud/create-a-database/detecting-and-resolving-data-skew
- `ginf-dcdata` blocks[3].ul[0] (rule): The answer has 38 words and the limit is 30. Source: study-modes-format-2026-12-23.md (local format note)
- `ginf-dcdata` blocks[3].ul[2] (rule): The answer has 32 words and the limit is 30. Source: study-modes-format-2026-12-23.md (local format note)
- `ginf-objstore-01` o[2] (cue): The right option is the longest, 1.70 times the longest wrong one; the explanation already gives the reason. Source: https://www.backblaze.com/apidocs/introduction-to-the-s3-compatible-api
- `ginf-objstore-02` o[0] (cue): The right option is the longest, 1.80 times the longest wrong one; the explanation already gives the reason. Source: https://docs.aws.amazon.com/sdkref/latest/guide/feature-dataintegrity.html
- `ginf-objstore-03` o[3] (cue): The right option is the longest, 1.57 times the longest wrong one; the explanation already gives the reason. Source: computed from the packet
- `ginf-objstore-04` o[1] (cue): The right option is the longest, 2.81 times the longest wrong one; the explanation already gives the reason. Source: https://docs.min.io/aistor/operations/core-concepts/erasure-coding/
- `ginf-objstore-05` o[2] (cue): The right option is the longest, 2.61 times the longest wrong one; the explanation already gives the reason. Source: computed from the packet
- `ginf-distsql-01` o[1] (cue): The right option is the longest, 1.09 times the longest wrong one; the explanation already gives the reason. Source: https://docs.yugabyte.com/stable/architecture/docdb-replication/replication/
- `ginf-distsql-02` o[2] (cue): The right option is the longest, 1.79 times the longest wrong one; the explanation already gives the reason. Source: https://docs.yugabyte.com/stable/deploy/manual-deployment/system-config/
- `ginf-distsql-03` o[0] (cue): The right option is the longest, 2.31 times the longest wrong one; the explanation already gives the reason. Source: https://docs.singlestore.com/cloud/query-data/query-plan-operations
- `ginf-distsql-04` o[0] (cue): The right key is the longest option, 1.58 times the longest wrong one; a longer wrong key fixes it, and w[0] stays right. Source: https://docs.yugabyte.com/stable/api/ysql/the-sql-language/statements/ddl_create_table/
- `ginf-distsql-05` o[1] (cue): The right option is the longest, 1.48 times the longest wrong one; the explanation already gives the reason. Source: https://docs.yugabyte.com/stable/architecture/docdb-replication/async-replication/
- `ginf-dcdata-04` o[2] (cue): The right option is the longest, 2.87 times the longest wrong one; the explanation already gives the reason. Source: https://docs.inductiveautomation.com/docs/8.3/ignition-modules/tag-historian/configuring-tag-history
- `ginf-dcdata-05` o[3] (cue): The right option is the longest, 1.55 times the longest wrong one; the explanation already gives the reason. Source: https://www.aia.org/resource-center/defining-the-architects-basic-services
- `ginf-objstore-s1` options[2].t (cue): The right option is 3.21 times the longest wrong one; move the detail that is cut into options[2].why. Source: https://www.backblaze.com/docs/cloud-storage-s3-compatible-api
- `ginf-objstore-s2` options[1].t (cue): The right option is 2.22 times the longest wrong one; move the detail that is cut into options[1].why. Source: https://github.com/minio/minio
- `ginf-distsql-s1` options[1].t (cue): The right option is 3.45 times the longest wrong one; move the detail that is cut into options[1].why. Source: https://docs.yugabyte.com/stable/architecture/transactions/read-restart-error/
- `ginf-distsql-s2` options[2].t (cue): The right option is 4.41 times the longest wrong one; move the detail that is cut into options[2].why. Source: https://docs.singlestore.com/cloud/reference/sql-reference/data-manipulation-language-dml/profile
- `ginf-dcdata-s1` options[2].t (cue): The right option is 3.85 times the longest wrong one; move the detail that is cut into options[2].why. Source: computed from the exhibit
- `ginf-dcdata-s2` options[1].t (cue): The right option is 3.89 times the longest wrong one; move the detail that is cut into options[1].why. Source: computed from the packet
- `design-phases` ex (wrong): The AIA page says a set that is not 100 percent complete can go out for bid if the set notes it. Source: https://www.aia.org/resource-center/defining-the-architects-basic-services
- `ginf-dcdata-05` q (wrong): Same AIA passage: an unfinished set can go out for bid, so the phase does not have to be finished. Source: https://www.aia.org/resource-center/defining-the-architects-basic-services
- `ginf-objstore` blocks[7].trap (wrong): The trap is about staying patched, but its advice to build from source gives no patches: the README says the repository is no longer maintained. The old trap also had 45 words, over the limit of 40. Source: https://github.com/minio/minio
- `ginf-distsql` blocks[6].trap (rule): The trap has 48 words and the limit is 40. Source: study-modes-format-2026-12-23.md (local format note)
- `ginf-objstore-02` e (cue): The shorter right option no longer names the two settings. Source: https://docs.aws.amazon.com/sdkref/latest/guide/feature-dataintegrity.html
- `ginf-distsql-03` e (cue): The shorter right option no longer gives the fix. Source: https://docs.singlestore.com/cloud/query-data/query-plan-operations
- `ginf-objstore-s1` options[2].why (cue): The shorter right option cuts a detail that the reader needs after answering. Source: https://www.backblaze.com/docs/cloud-storage-s3-compatible-api
- `ginf-objstore-s2` options[1].why (cue): The shorter right option cuts a detail that the reader needs after answering. Source: https://github.com/minio/minio
- `ginf-distsql-s1` options[1].why (cue): The shorter right option cuts a detail that the reader needs after answering. Source: https://docs.yugabyte.com/stable/architecture/transactions/read-restart-error/
- `ginf-distsql-s2` options[2].why (cue): The shorter right option cuts a detail that the reader needs after answering. Source: https://docs.singlestore.com/cloud/reference/sql-reference/data-manipulation-language-dml/profile
- `ginf-dcdata-s1` options[2].why (cue): The shorter right option cuts a detail that the reader needs after answering. Source: computed from the exhibit
- `ginf-dcdata-s2` options[1].why (cue): The shorter right option cuts a detail that the reader needs after answering. Source: computed from the packet

## Found while applying

The same wrong fact in other words, and what a further source settled:

- `lock-escalation` card: it still called the trace flag a workaround. Microsoft does not recommend turning escalation off. Source: the lock escalation page in part 1.
- `wsus` card: the preview is set to remove the role, and plans can change. Source: part 5.
- `split-cost-allocation-data` card and `ginf-cloudcost` blocks[15]: on EKS, use counts only once a usage source is on. Source: part 5.
- `ginf-k8s-self` step 7 and its table: rotating certificates by hand needs RKE2 stopped. Source: https://docs.rke2.io/security/certificates (part 2)
- `ginf-gpu` Xid table: Xid 64 goes to the provider when it reports a failed remap after Xid 48; one that says a remap is already pending needs no action. Source: https://docs.nvidia.com/deploy/xid-errors/analyzing-xid-catalog.html
- `ginf-access` sources: added the pages behind the 60 to 90 minute token lifetime. Sources: https://learn.microsoft.com/en-us/entra/identity-platform/access-tokens and https://learn.microsoft.com/en-us/entra/identity/conditional-access/concept-continuous-access-evaluation
- `ginf-ci` Bamboo YAML: added `shared: true` to the artifact, because the Artifact Download task copies shared artifacts. The other keys match the Specs reference. Source: https://docs.atlassian.com/bamboo-specs-docs/10.2.0/specs.html?yaml
- `epms` card: energy cost by tenant or department is confirmed; the waveform analysis claim was cut. Source: https://www.productinfo.schneider-electric.com/esxp_digital_apps_nema/ca/English/0100DB2320_Cost_Allocation.pdf
- `ginf-k8s-self`: support bundles are in YugabyteDB Anywhere's product docs, not in the posting, and the text now says so. Source: https://docs.yugabyte.com/stable/yugabyte-platform/troubleshoot/universe-issues/
- `ginf-gpu-06`: one more right option was the longest, by one character.
- `ginf-proxy` first trap: an asterisk inside bold text showed raw marks on the page. Reworded.
- 7 traps were over 40 words and are now 40 or fewer.
- 30 more term cards got spellings with the capitals people write, so that they open: `circleci-executor`, `circleci-context`, `bamboo-plan`, `xact-abort`, `output-clause`, `angular-signal`, `es-module`, `hr-driven-provisioning`, `composite-resource-definition`, `crossplane-composition`, `custom-resource-definition`, `bubbleup`, `dql`, `dcgm`, `json-rpc`, `streamable-http`, `input-schema`, `charles-proxy`, `postmessage`, `epss`, `vex`, `patch-tuesday`, `savings-plan`, `reserved-instance`, `focus-spec`, `sigv4-signing`, `minio`, `xcluster`, `scada`, `bms-point`.
- Each of the 17 sections got `ask` on the short answer and 3 self-test questions in `check`.

## Confirmed on a second try

Live postings opened on 2026-12-23 that support the text: Navy Federal Associate AI Engineer, American Forests, RFA, TherapyNotes, Inovalon, Sovos, EverHealth, Telnyx, Adaption, Deepgram, vCluster Labs, Keeper Security, Alarm.com DevOps, Testlio, Confiant, OpenX and PointClickCare.

## Still unconfirmed

- PointClickCare: the SQL test comes from candidate reports on the card. The text says they were not rechecked.
- CircleCI: the hands-on exercise comes from candidate reports. The posting does not describe the interview, and the text says so.
- Interview rounds that the cards infer (Sardine, Torc, Verisign, Alarm.com, Appian, Testlio, Vultr). The text marks them as inferred or as what the card expects.
- TherapyNotes' timed test and Zero Networks' firewall question: candidate reports, named as such in the text.
- The closed Navy Federal posting that named Dynatrace. The text says that the job feed no longer lists it.
- Postings compared with saved copies only: Verisign, Spreedly (the page refused the request) and Zero Networks (the page loads its text with a script). Other employers' postings were read by the checkers or in saved copies.
- AKS and Kubernetes 1.38: Microsoft's calendar planned a preview for November 2026. The text gives the plan and does not say that it is out.
- Remote PowerShell: Microsoft's own pages differ on whether Remote Management Users works by default. The text says so.
- GPU postings: no support posting in an active application names GPUs. Vultr's Customer Reliability Engineer posting does, but that application is on hold.

## Exception

- `ginf-gpu-04`: the right option, `requests.nvidia.com/gpu: 4`, is 2 characters longer than the next one. It is exact syntax, so it stays.

## Code that was not run

The Python in the Django, OpenTelemetry and MCP sections passed a syntax check. These were checked against the docs only:

- ginf-ci blocks[13] (CircleCI config, checked against CircleCI docs) (part 1)
- ginf-ci blocks[23] (Bamboo YAML Specs, checked against Atlassian's example) (part 1)
- ginf-ci blocks[25] (CircleCI CLI, checked against the CLI reference) (part 1)
- ginf-dbrelease blocks[13] (T-SQL data fix, checked against Microsoft Learn) (part 1)
- ginf-dbrelease blocks[18] (Liquibase formatted SQL, checked against Liquibase docs) (part 1)
- ginf-dbrelease blocks[19] (Azure Pipelines YAML; the Liquibase commands were checked against Liquibase docs) (part 1)
- ginf-dbrelease-01 (part 1)
- ginf-dbrelease-02 (part 1)
- ginf-dbrelease-s1 (part 1)
- ginf-frontend blocks[15] (Angular: type-checked with TypeScript 5.9.3 against a stub, not built or run) (part 1)
- ginf-frontend blocks[12] index.html (server.js and sse.js were run on Node.js 20.20.2; the page was not opened in a browser) (part 1)
- ginf-django blocks[12]: checked line by line against the Django, DRF and Celery docs; the 6 queries against 1 count was reproduced with sqlite3 only (part 2)
- ginf-django blocks[17] (part 2)
- ginf-django blocks[20] (part 2)
- ginf-access blocks[13] (part 2)
- ginf-k8s-self blocks[13] (part 2)
- ginf-k8s-self blocks[16] (part 2)
- ginf-k8s-self blocks[18] (part 2)
- powershell-remoting (part 2)
- gmsa (part 2)
- databasechangelog (part 2)
- s3-endpoint-url (part 2)
- ginf-otel (part 3)
- ginf-gpu (part 3)
- ginf-otel-02 (part 3)
- ginf-gpu-06 (part 3)
- ginf-otel-s2 (part 3)
- ginf-mcp blocks[16] (part 4)
- ginf-mcp blocks[18] (part 4)
- ginf-windows blocks[13] (part 4)
- ginf-windows blocks[16] (part 4)
- ginf-windows blocks[19] (part 4)
- ginf-windows blocks[21] (part 4)
- ginf-windows-s1 (part 4)
- ginf-windows-03 (part 4)
- ginf-proxy blocks[13] (part 4)
- ginf-proxy blocks[15] (part 4)
- ginf-vuln blocks[15] (crane, grype, syft, trivy and docker commands; the two curl commands ran) (part 5)
- ginf-patch blocks[15] (dnf, needs-restarting, systemctl and apt commands) (part 5)
- ginf-objstore blocks[12].code (part 6)
- ginf-objstore blocks[16].code (part 6)
- ginf-distsql blocks[12].code (part 6)
- ginf-objstore-s1 exhibit (part 6)
- ginf-distsql-s1 exhibit (part 6)

## Changes that other files need

- `site/data/card/circleci-support-engineer.js`: The CVE entry in the missing list still says no subject teaches whether a customer's build image is affected by a CVE; ginf-vuln now does. Remove that entry. Change the source card in career-data/interview-prep, then regenerate.
- `site/data/card/chainguard-technical-support-engineer.js`: The missing list still says no subject explains why two scanners disagree; ginf-vuln now does.
- `site/data/card/armorcode-forward-deployed-engineer.js`: The missing list still says no page mentions ASPM or CSPM; ginf-vuln now covers both.
- `site/data/card/inovalon-cloud-operations-engineer.js`: The missing list still says no site text mentions rightsizing or Savings Plans; ginf-cloudcost now covers Savings Plans and names oversized requests, but does not teach EC2 rightsizing. Narrow the entry to rightsizing.
- `check-data.js`: Add a warning when no `match` spelling of a term card marks the card's own `term` or `full`, with the same pattern as `site/gloss.js`. A failure would also stop cards whose title is only worded differently.
- `site/data/paths.js`: The `otel` entry on the support round gives only Nash as the reason. CircleCI's support posting also lists tracing and monitoring tools as a plus, and the section is now More important for support.

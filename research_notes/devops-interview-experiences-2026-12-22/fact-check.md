# Fact-check of the DevOps role and its guide

On 2026-12-22, five AI reviewers who had not written the material each took one part and tried to prove it wrong. They compared it with the cited pages and with the source code of Docker 29.9.2, Kubernetes 1.38.0, containerd, Terraform, Helm 4.3.3, Jenkins and GitHub's runner. All findings below are corrected. The evidence for the larger ones was opened again before the text was changed.

| Part | Compared | Findings |
|---|---|---|
| Docker and Kubernetes in the guide | about 220 of 266 cited statements | 13 |
| Pipelines, Git, Jenkins, Terraform, CloudFormation, Ansible in the guide | 191 of 192 cited statements | 20 |
| Monitoring, incidents, live rounds, short questions in the guide | about 190 of 208 cited statements | 21 |
| Quiz, term cards, study sections, scenarios | 61 questions, 58 of 59 cards, 12 scenarios | 22, and 10 better sources. No answer key was wrong |
| Rounds, coding, design, the small scripts, the role page, note 30 and its counts | every counted account read again, every script run | 20 |

**What was run, and what was only read.** Docker, Git, Python, `awk`, CSV and CronJob timing examples were run. Commands and files for Kubernetes, Helm, Terraform, CloudFormation, Ansible, GitHub Actions, Jenkins and Prometheus were compared with documentation and source code. Nobody ran them.

Each line says what the text said first, and what it says now.

## Wrong statements

1. **Connections during a rollout.** Said that 7 copies with 10 connections each fit under a limit of 97. Old Pods that are still shutting down come on top, and Kubernetes doesn't count them. Now: a smaller pool, and count all Pods that can exist at the same moment.
2. **`actions/checkout@v4` and code from strangers.** Said that `v4` doesn't refuse it. Since July 20, 2026, the moving tags refuse it too. Only a step pinned to an older version still does it.
3. **A security group in the Terraform review.** Said that anybody can reach the database. The group isn't attached to it, and the review now says so first.
4. **OIDC and environments.** Said that a branch can't use the role. Any branch whose job names the environment can, unless GitHub lets only `main` deploy to it.
5. **The first FAILED line in CloudFormation.** The list shows the newest event first. Now: look for the FAILED event with the earliest time.
6. **Masked secrets.** Said that GitHub misses a secret inside JSON. It replaces the exact value anywhere. It misses parts of a secret that was stored as one JSON block, and changed forms.
7. **How Jenkins picks an agent.** Said "the one that ran the job last". It goes by the job's name.
8. **`prevent_destroy` after a rename (quiz explanation).** Said the plan stops with an error. The old block is gone, and its protection with it, so the server is destroyed.
9. **Endpoints of a Service (ranking task).** Said that an empty EndpointSlice can mean "not ready". Pods that aren't ready stay on that list. `kubectl describe service` shows only the ready ones.
10. **A failed liveness probe.** Said that each new Pod opened connections. The container restarts, and the Pod stays.
11. **`curl -s` in a test.** It hides the error message that the step talks about. Now `-sS`.
12. **Helm's lock message.** The quote was shortened. Now in full.

13. **An account was missing from the count.** A complete report about Meta (December 2024) was on the list and wasn't counted. Now 19 accounts, 12 from people with experience.
14. **"Most often a practical script."** 7 were counted, but only 4 accounts describe one. 3 only use the word "scripting". An algorithm puzzle came up in 7 of 12. The role page now has a step for puzzles.
15. **A design round that wasn't one.** One Meta account names system design only as preparation. The number is 7 of 12, with the added account.
16. **One person appeared as two.** The post on Blind and the Apple account from 2024 are by the same person. The guide and the note now say so.
17. **Script: one timeline from three logs.** It took a line such as `5000 rows returned` for a time, and it glued lines together when a file didn't end with a line break. Both are repaired and tested.
18. **Script: what has to start first.** The one-line version printed a generator object, and it didn't notice a circle. Now with `list(...)`.

## Misleading statements, by area

**Docker and Kubernetes:** a changed registry login can make a node pull an image again (beta, on by default since 1.35). A redirect on the same host is followed by a probe. Guaranteed Pods can also be set up with values for the whole Pod (stable since 1.38). A crashing Pod reads a corrected ConfigMap at its next try, without a restart. Exit code 128 with `StartError` means any failed start. A cloud provider's update may not wait for a disruption budget forever. A Pod on EKS without a role of its own may use the role of the node. An eviction can also come from the Pod's own storage limit. Memory isn't slowed down by default. In a Pending message, one node can be counted twice.

**Pipelines and Terraform:** `pull_request_target` is dangerous only together with a checkout of the stranger's code. CloudTrail's event history covers 90 days, one Region, and no reads of files in S3. Drift in a security group closes by itself only if its rules are written inside the group. The signal of a canceled job goes to the shell, and Terraform may never get it. A role that lets one app read a bucket doesn't stop others in the account. GitHub now has a lockfile for workflows and puts it before pinning. Since May 2026, a concurrency group can keep a queue. Since July 2026, renamed repositories have ID numbers in their OIDC subject. CloudFormation's express mode doesn't roll back by default. A rollback in Helm gets a new, higher number. Ansible's check mode has exceptions.

**Monitoring and rounds:** Red Hat allows AI tools only in some technical interviews, and never in business or panel interviews. Alertmanager calls it inhibition when one alert suppresses others. `kubectl logs deployment/NAME` reads one Pod. At 99.99%, a person can still react in time. At 99.999% the system may have to repair itself. In a large file, an open quote stops Python with an error. A usual access log has no host name. Nobody can test a normal Pod on a cordoned node. `kubectl cp` needs `tar`. "Networking comes up in every area" was one person's view. A sentence that many live rounds end with writing had no source and is gone. Google's figure for "users can't tell" is 99.999%.

**Rounds and design:** the coding table mixed what candidates report with my own advice, and its heading now says that it's advice. The design tasks now ask what broke last month, start a new copy before an old one stops, mark the test orders, and add a network policy. Sizing now covers the loss of a whole zone. Two quotes from interviewers were changed back to their own words. Linux against Kubernetes in postings now uses the numbers for the Washington area.

## Sources

About 25 links now point to the page that really says it, for example Docker's page on disk use, the Postgres image, Terraform 1.10 on `count`, GitHub's two changelog posts on `pull_request_target`, and Atlassian on updates for customers.

## Not settled

- Whether a shell-form `ENTRYPOINT` always hides the stop signal. It depends on the shell and the command, so the text says "may".
- Which message `curl` prints when an app listens only on `127.0.0.1` behind a published port. The text names both.
- How much free disk GitHub's machines show. Their page says 14 GB.
- Whether a semicolon breaks a Jenkinsfile. The card doesn't use one.
- Everything from Glassdoor, Taro, Blind and PracHub. The sites refuse automated readers, so only the text in search results was read.

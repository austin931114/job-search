# Fact-check of the containers and pipelines guide

On 2026-12-22, four AI reviewers who had not seen the guide each took one area and tried to prove it wrong, using the cited pages and the source code of Docker 29.9.2, Kubernetes 1.38.0, containerd, Terraform, Helm 4.3.3 and Jenkins. They reported 76 problems: 11 wrong statements, 35 misleading ones and 30 small ones. Nearly all of the findings below were checked again at the source before the text was changed. Nothing was run on a real cluster, and no container, Terraform, Helm or Jenkins job was started.

Each line says what the guide said first, and what it says now.

## Wrong statements

1. **`--init` and stop signals (Docker).** Said `--init` fixes a shell-form `ENTRYPOINT`. It doesn't: tini passes a signal only to its direct child. Now: use the exec form or `exec`.
2. **DNS test in the network policy scenario (Kubernetes).** `nslookup orders` from another namespace always fails, so it proved nothing. Now the full name is used.
3. **`initialDelaySeconds` on a liveness probe (Kubernetes).** Said it delays every start. It delays only the first check.
4. **CPU throttling (Kubernetes).** The explanation would have given 100% average use, not the 40% in the scenario. Now the bursts fill only some of the 100 ms periods.
5. **`helm get values` (Helm).** Shows only the values you passed. Now with `--all`.
6. **`helm upgrade --dry-run=server` (Helm).** Said it can catch everything. It stops before it sends the objects, so admission rules, quotas and fields that can't change can still fail.
7. **Jenkins masking.** Said a base64 copy of a secret isn't masked. Since 2023 it is.
8. **Rollback and a replaced database (CloudFormation).** Said neither tool brings the data back. CloudFormation deletes the old database only after a successful update, so after a failed one it is normally still there.
9. **Import (Terraform).** Said importing is harmless and the danger is the next apply. With an `import` block, the same apply also makes every other change in the plan.
10. **"Access denied" on a state lock (Terraform).** Said this means nobody holds the lock. It says nothing about that.
11. **`terraform state list` on an empty state.** It ends with an error and doesn't print an empty list.

## Misleading statements, by area

**Docker:** the GitHub Actions cache needs `docker/setup-buildx-action` first. A restart keeps the logs and resets the exit code and the OOMKilled flag. Changes to `daemon.json` need a Docker restart. `docker run --rm` deletes anonymous volumes. Postgres data without a named volume is often still in an anonymous one. A new, empty volume gets a copy of the image's files. The memory sum in the model server scenario holds only if each worker handles one request at a time. Compose loads `compose.override.yaml` by itself.

**Kubernetes:** a missing Secret that is mounted as a volume gives `ContainerCreating` and `FailedMount`. A command that doesn't exist gives exit 128 and `StartError`, not 127. A load balancer's 503 means no registered or used targets, not unhealthy ones. Network policies must allow both the outgoing and the incoming side. EKS encrypts Secrets by default. A StatefulSet's Pod on a dead node stays `Terminating`. `Evicted` can come from the Pod's own storage limit. The 15% image-disk limit comes before the 10% limit when both are one disk. The autoscaler maximum in the database scenario has to count the extra Pods of a rollout. Port-forward reaches the app through localhost, so test the Pod's IP address too. A wrong image name can also give "denied". GitHub says the history usually doesn't need rewriting after a leaked key is replaced.

**Helm and CI/CD:** `date.today()` uses the machine's time zone. In the example Jenkinsfile a failing test gives "failed", not "unstable". A `concurrency` group doesn't guarantee the order of deploys. GitHub now blocks `pull_request_target` by default in public repositories. `when { branch 'main' }` needs a multibranch Pipeline. `docker system prune` keeps tagged images without `-a`. GitHub recommends a lockfile for actions. Jenkins prefers the same agent for the same job.

**Terraform and CloudFormation:** a plan on a pull request is for review, and a fresh saved plan is applied after the merge. Moving the state to a new key has to start from a folder that knows the old key. A plan needs write access to the lock file. Terraform prints no errors for things it skipped, and it finishes everything that doesn't depend on the failed resource. A run that got past a leftover lock means that the lock was removed or that locking is off. A deleted security group can't be repaired by creating it again, because the new one has another ID.

## Small corrections

Link targets (Docker exit codes, the Docker daemon, Helm value order, tainted resources, `count`), the rounding rule for Pods that are still shutting down, the wording of taint messages before 1.35, cgroup v1 on current versions, the pull policy for private images, cache lookup order, plan limits for approvals, `--force-rollback`, drift-aware change sets, the time in a Terraform lock, a rename that looks like a replacement, copying old rows in a column change, and the counts of repeated interview questions.

## Suspected, not confirmed

- Whether a failed first CloudFormation create leaves a final database snapshot behind. The guide says to check for one.
- Whether GitHub's machines run on UTC. No official page was found, so the guide doesn't say it.
- What an app that listens only on 127.0.0.1 answers through Docker's port proxy on the same machine. Read in the source code, not tried.

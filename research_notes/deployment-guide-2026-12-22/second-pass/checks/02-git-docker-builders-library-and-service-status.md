# Fact-check: deployment troubleshooting claims (agent B)

Checked 2026-12-22. Official sources only. Each quote is 30 words or fewer and copied exactly; "/" separates two quotes.

---

## Git

### 1. git revert vs git reset
- **Verdict:** Confirmed.
- **Quotes:** git-revert: "git revert is used to record some new commits to reverse the effect of some earlier commits (often only a faulty one)." / git-reset: "git reset [<mode>] <commit> changes which commit HEAD points to."
- **URLs read:** https://git-scm.com/docs/git-revert, https://git-scm.com/docs/git-reset, https://git-scm.com/book/en/v2/Git-Tools-Advanced-Merging
- **Dates on page:** git-revert says "last updated in 2.98.0", and its change list dates that version 2026-12-21. The version label looks odd, but that is what the site shows. git-reset says "last updated in 2.54.0" (2026-04-20).
- **Nuances:**
  - The man pages never say "safe" or "shared branch". The Pro Git book does: "it's rewriting history, which can be problematic with a shared repository" / "if other people have the commits you're rewriting, you should probably avoid reset."
  - git-reset's own example warns: "Do **not** do this if you have already given these commits to somebody else."
  - revert needs a clean working tree. It makes one new commit for each reverted commit; `-n`/`--no-commit` applies the changes without committing.
  - reset modes: `--soft` keeps the index and working tree. `--mixed` (the default) resets the index. `--hard` overwrites the working tree and discards uncommitted work. A reset only rewrites shared history once it is force-pushed.

### 2. Reverting a merge commit (`-m`)
- **Verdict:** Confirmed.
- **Quotes (git-revert, `-m parent-number` / `--mainline`):** "This option specifies the parent number (starting from 1) of the mainline and allows revert to reverse the change relative to the specified parent." / "Reverting a merge commit declares that you will never want the tree changes brought in by the merge." / "later merges will only bring in tree changes introduced by commits that are not ancestors of the previously reverted merge."
- **URLs read:** https://git-scm.com/docs/git-revert, https://git-scm.com/book/en/v2/Git-Tools-Advanced-Merging
- **Dates on page:** see claim 1. No date noted on the Pro Git page.
- **Nuances:**
  - Without `-m`, git cannot choose a side: "Usually you cannot revert a merge because you do not know which side of the merge should be considered the mainline."
  - Pro Git: "The `-m 1` flag indicates which parent is the 'mainline' and should be kept."
  - If you merge again after the revert, git says `Already up-to-date.` If the branch gets new commits and is merged again, only the changes made *after* the revert come in.
  - The fix, from Pro Git: "The best way around this is to un-revert the original merge, since now you want to bring in the changes that were reverted out, then create a new merge commit". In commands: `git revert <revert-commit>`, then merge.
  - git-scm.com's "revert-a-faulty-merge How-To" link now redirects to the git source repository on GitHub. I did not read it because GitHub is not on the allowed list.

---

## Docker

### 3. Multi-stage builds
- **Verdict:** Confirmed.
- **Quotes:** "Each `FROM` instruction can use a different base, and each of them begins a new stage of the build." / "You can selectively copy artifacts from one stage to another, leaving behind everything you don't want in the final image."
- **URL read:** https://docs.docker.com/build/building/multi-stage/
- **Date on page:** none shown.
- **Nuances:**
  - The page also says: "None of the build tools required to build the application are included in the resulting image."
  - Name stages with `FROM … AS <NAME>`. `COPY --from=0` by index works, but it breaks if the stages are reordered.
  - `COPY --from` can also copy from an outside image, for example `COPY --from=nginx:latest /etc/nginx/nginx.conf /nginx.conf`.
  - `--target` stops the build at one stage, which is handy for debug or test images.
  - BuildKit "only builds the stages that the target stage depends on". The legacy builder processes every stage up to `--target`.

### 4. CMD vs ENTRYPOINT; shell-form ENTRYPOINT and signals
- **Verdict:** Confirmed.
- **Quotes:** "It also starts your `ENTRYPOINT` as a subcommand of `/bin/sh -c`, which does not pass signals." / "This means that the executable will not be the container's `PID 1`, and will not receive Unix signals."
- **Supporting quotes:** "The purpose of a CMD is to provide defaults for an executing container." / "If the user specifies arguments to docker run then they will override the default specified in CMD" / "An ENTRYPOINT allows you to configure a container that will run as an executable." / "In this case, your executable doesn't receive a `SIGTERM` from `docker stop <container>`."
- **URL read:** https://docs.docker.com/reference/dockerfile/
- **Date on page:** none seen. I read about 100k of the page's 127k characters.
- **Nuances:**
  - A shell-form ENTRYPOINT also "ignores any `CMD` or `docker run` command line arguments".
  - With an exec-form ENTRYPOINT, `docker run` arguments "will be appended after all elements in an exec form ENTRYPOINT, and will override all elements specified using CMD." When CMD supplies default arguments for ENTRYPOINT, write both in exec form.
  - Three fixes:
    - Use the exec form (the docs call it "the preferred form").
    - Start the process with `exec` (docs: "To ensure that docker stop will signal any long running ENTRYPOINT executable correctly, you need to remember to start it with exec").
    - Use `docker run --init` ("Run an init inside the container that forwards signals and reaps processes"; docs.docker.com/reference/cli/docker/container/run/).
  - A shell-form CMD goes through a shell too ("instructions using the shell form always use a command shell"), so it can have the same problem.
  - Support symptom (general knowledge, not from these pages): the stop hangs for the whole timeout, then the container exits with code 137 (SIGKILL).

### 5. docker stop: SIGTERM, wait, then SIGKILL
- **Verdict:** Confirmed. The 10-second default applies to Linux; Windows containers get 30 seconds.
- **Quote:** "If no default is configured for the container, the Daemon determines the default, and is 10 seconds for Linux containers, and 30 seconds for Windows containers."
- **Where documented:** the `docker container stop` reference (alias `docker stop`), section "Stop container with timeout (-t, --timeout)". The options table leaves the default column empty. The page also says: "The main process inside the container will receive `SIGTERM`, and after a grace period, `SIGKILL`."
- **URL read:** https://docs.docker.com/reference/cli/docker/container/stop/
- **Date on page:** none shown.
- **Nuances:**
  - Change the first signal with `STOPSIGNAL` or `--stop-signal`.
  - Set a per-container default with `--stop-timeout` on `run`/`create`, or override it per call with `-t`. `-t -1` waits indefinitely.
  - **ECS is different.** The StopTask API reference (docs.aws.amazon.com/AmazonECS/latest/APIReference/API_StopTask.html) says StopTask issues "the equivalent of `docker stop`… This results in a stop signal value and a default 30-second timeout, after which the `SIGKILL` value is sent".
  - The container `stopTimeout` (API_ContainerDefinition.html) defaults to 30 s on Fargate, with a 120 s maximum. On EC2 it falls back to `ECS_CONTAINER_STOP_TIMEOUT`, then to 30 s.
  - Windows containers on ECS get `CTRL_SHUTDOWN_EVENT`, not POSIX signals.

### 6. Build cache and layer order
- **Verdict:** Confirmed. The ordering advice is on a sub-page, not on /build/cache/.
- **Quotes:** "Once a layer changes, then all downstream layers need to be rebuilt as well." (cache page) / "try to make expensive steps appear near the beginning of the Dockerfile." / "Steps that change often should appear near the end of the Dockerfile" (optimize page)
- **URLs read:** https://docs.docker.com/build/cache/, https://docs.docker.com/build/cache/optimize/, https://docs.docker.com/build/cache/invalidation/
- **Date on page:** none shown.
- **Nuances:**
  - Docker's example order is `COPY package.json yarn.lock .`, then `RUN npm install`, then `COPY . .`.
  - `RUN` steps are cached by their command string only: "The cache for `RUN` instructions isn't invalidated automatically between builds." A cached `apt-get update` can therefore serve stale packages.
  - `COPY`/`ADD` cache uses a checksum of file metadata, and mtime is ignored.
  - The optimize page also covers keeping the context small with `.dockerignore`, cache mounts (`RUN --mount=type=cache`), bind mounts and external caches.

---

## Amazon Builders' Library

Both `aws.amazon.com/builders-library/...` URLs now return **301** to AWS Builder Center (builder.aws.com). Update the links in the guide.

### 7. "Automating safe, hands-off deployments"
- **Verdict:** Corrected (minor). One-box, waves of growing size, bake time, alarm-driven automatic rollback and one AZ at a time are all right. "One Region at a time" is wrong for later waves.
- **Quotes:** "Deployments to each production wave start with a one-box stage." / "grouping deployments into “waves” of increasing size" / "The wave deploys to only one Availability Zone (or cell) at a time within that Region." / "we can deploy to more and more Regions in parallel in the same wave" / "The deployment system actively monitors an alarm to determine if it needs to automatically roll back a deployment."
- **URL read:** https://builder.aws.com/content/3ErTKQOTKc5NIw031UePBPxTQ6I/automating-safe-hands-off-deployments
- **Date on page:** "Published Jun 18, 2020", "Last modified Jun 18, 2020".
- **Correct version:**
  - Every production wave starts with a one-box stage. "Typically, the one box serves at most ten percent of overall requests for the Region or Availability Zone."
  - The wave then goes out one AZ (or cell) at a time.
  - The first wave goes to "a Region with a low number of requests". Later waves cover more Regions in parallel.
  - Rollback is automatic when the team's high-severity aggregate alarm fires.
- **Nuances:**
  - Bake times: "A typical pipeline waits at least one hour after each one-box stage, at least 12 hours after the first regional wave," then 2 to 4 h after each later wave.
  - "Time windows" control when a deployment may start. Teams avoid nights, weekends and holidays, and many also exclude Fridays and late afternoons.
  - Pre-production runs alpha, beta and gamma stages. Some teams add a "zeta" backward-compatibility stage.
  - The article notes that going one at a time through "24 Regions or 76 Availability Zones" carries the least risk but is too slow, which is why it uses waves.

### 8. "Ensuring rollback safety during deployments"
- **Verdict:** Confirmed. The article names the two phases **Prepare** and **Activate**.
- **Quotes:** "In this phase, we prepare all the servers to read JSON (in addition to XML) but they continue to write XML." / "we activate the servers to use JSON format for writing."
- **URL read:** https://builder.aws.com/content/3F04j2yRAAMBuPSPs50xwXZqg01/ensuring-rollback-safety-during-deployments
- **Date on page:** "Published Dec 5, 2019", "Last modified Dec 5, 2019".
- **Nuances:**
  - Why rollback is safe: "The servers that have yet to pick up this change can still read JSON because they were prepared in the first phase."
  - "the most common reason for not being able to roll back is a change of protocol."
  - AWS checks rollback with "upgrade-downgrade testing" in multi-server test environments that use the production deployment configuration.

---

## AWS developer services: status on 2026-12-22

Lifecycle lists in the AWS General Reference (GR): Maintenance https://docs.aws.amazon.com/general/latest/gr/maintenance_services.html, Sunset …/sunset_services.html, and Full Shutdown …/full_shutdown_services.html. `aws.amazon.com/products/lifecycle/` returns 301 to …/service-lifecycle.html. Definition from that page: "**Maintenance:** Customers can't on-board to these services and features. Customers already using these services and features can continue to do so."

### 9. AWS CodeCommit
- **Verdict:** Confirmed. The July 2024 closure was reversed in November 2025, and CodeCommit is open to new customers today.
- **Quotes:** blog: "CodeCommit is returning to full General Availability, effective immediately." / "New customer sign-ups are open as of today." / doc history: "AWS CodeCommit is now available to new customers. Existing customers of AWS CodeCommit can continue to use the service as normal."
- **URLs read:**
  - https://docs.aws.amazon.com/codecommit/latest/userguide/history.html
  - Blog "The Future of AWS CodeCommit", https://aws.amazon.com/blogs/devops/aws-codecommit-returns-to-general-availability/. The post page showed only navigation to the fetch tool, so I read the post text through the feed https://aws.amazon.com/blogs/devops/tag/aws-codecommit/feed/.
  - https://docs.aws.amazon.com/codecommit/latest/userguide/welcome.html
  - https://aws.amazon.com/codecommit/pricing/
- **Dates:**
  - Closure in the doc history: July 25, 2024 ("AWS CodeCommit is no longer available to new customers.").
  - Blog pubDate: Mon, 24 Nov 2025.
  - Reopening in the doc history: November 25, 2025.
- **Nuances:**
  - The blog says: "Back in July 2024, we announced plans to de-emphasize AWS CodeCommit based on adoption patterns". Its roadmap lists "Git LFS Support (Q1 2026)" and new Regions eu-south-2 and ca-west-1.
  - I found no official notice that Git LFS shipped. The newest doc-history entry is still Nov 25, 2025.
  - CodeCommit is on no GR lifecycle list, and the user guide has no banner.
  - **The pricing page still says "AWS CodeCommit is no longer available to new customers."** That text is out of date and conflicts with the docs and the blog.

### 10. AWS OpsWorks (all three variants)
- **Verdict:** Confirmed. All three ended in 2024:
  - **OpsWorks for Puppet Enterprise:** March 31, 2024.
  - **OpsWorks for Chef Automate:** May 5, 2024 (see the caveat below).
  - **OpsWorks Stacks:** May 26, 2024.
- **Quotes:**
  - Puppet, from the editor's note on an AWS end-user computing (EUC) blog post: "Existing customers will be unaffected until March 31, 2024 at which time the service will become unavailable."
  - Stacks, from an AWS Cloud Operations blog post of Apr 11, 2024: "before it reaches End of Life on May 26, 2024."
  - All variants, from the SDK for SAP ABAP OpsWorks CM page: "The OpsWorks services have reached end of life and have been disabled for both new and existing customers."
- **URLs read:**
  - Feed https://aws.amazon.com/blogs/desktop-and-application-streaming/category/management-tools/aws-ops-works/feed/ (post "Managing Amazon Linux 2 Amazon WorkSpaces with AWS OpsWorks for Puppet Enterprise").
  - Feed https://aws.amazon.com/blogs/mt/category/management-tools/aws-ops-works/feed/ (post "Seamlessly off-board from AWS OpsWorks Stacks by detaching resources").
  - https://docs.aws.amazon.com/sdk-for-sap-abap/v1/api/latest/owc/index.html
  - https://docs.aws.amazon.com/general/latest/gr/full_shutdown_services.html
- **Caveats:**
  - I could not read the source for the Chef Automate date myself. The OpsWorks User Guide pages now return 404, and aws.amazon.com/opsworks/ shows the AWS home page. The date comes from the user-guide notice as quoted in search results: "AWS OpsWorks for Chef Automate reached end of life on May 5, 2024 and has been disabled for both new and existing customers."
  - The GR "Services in Full Shutdown" table gives a **different date**. It lists OpsWorks, OpsWorks for Chef Automate, OpsWorks for Puppet Enterprise and OpsWorks Stacks all with an "End of Support Date" of **May 1, 2024**. Use the per-service dates as the end-of-life dates, and cite May 1, 2024 only as the date in that table.
- **Nuances:**
  - For Stacks, AWS described two exits: migrate to Systems Manager (blog "Migrate your AWS OpsWorks Stacks to AWS Systems Manager", Jan 2023), or detach the stacks, layers and instances so they run as plain EC2.
  - For Chef Automate, the user-guide notice in search results pointed customers to Chef SaaS. I did not read that page directly.

### 11. Amazon CodeCatalyst
- **Verdict:** Confirmed. Closed to new customers since **Nov 7, 2025**, announced Oct 13, 2025.
- **Quotes:** "we have made the decision to close new customer access to Amazon CodeCatalyst, effective November 7, 2025." / What's New: "Services moving to maintenance will no longer be accessible to new customers starting Nov 7, 2025."
- **URLs read:** https://docs.aws.amazon.com/codecatalyst/latest/userguide/migration.html, https://aws.amazon.com/about-aws/whats-new/2025/10/aws-service-availability/ (posted Oct 13, 2025), and the GR Maintenance list ("Amazon CodeCatalyst | November 7, 2025").
- **Nuances:**
  - The product's name is *Amazon* CodeCatalyst, not AWS CodeCatalyst.
  - Existing customers keep their spaces but "will not be able to create new spaces". AWS keeps up security and availability but adds no features.
  - CodeCatalyst is in maintenance, so there is no end-of-support date.
  - AWS suggests GitLab Duo with Amazon Q as a destination.

### 12. AWS Proton
- **Verdict:** Confirmed. End of support was **Oct 7, 2026**. That date has passed, and Proton is now listed under Full Shutdown.
- **Quotes:** "On October 7, 2026, AWS will discontinue support for AWS Proton." / "After this date, you will no longer be able to access the AWS Proton console or AWS Proton resources." / "Your deployed infrastructure will remain intact."
- **URLs read:** https://aws.amazon.com/proton/, the GR Full Shutdown table ("AWS Proton | October 7, 2026"), and https://aws.amazon.com/about-aws/whats-new/2025/10/aws-service-availability/ (posted Oct 13, 2025, where Proton is listed under "The following services are entering sunset").
- **Nuances:**
  - The Proton docs (proton-end-of-support.html, doc-history.html) now return 404.
  - Search snippets of those docs say new sign-ups stopped Oct 7, 2025 and data is deleted after the end date. I could not read the pages, so treat both as unverified.
  - Deployed CloudFormation stacks keep running. Only the management through Proton is gone.

### 13. AWS App Runner
- **Verdict:** Confirmed. App Runner is **closed to new customers since Apr 30, 2026** (announced Mar 31, 2026).
- **Quotes:** "AWS App Runner will no longer be open to new customers starting April 30, 2026." / "Existing AWS App Runner customers can continue to use the service as normal, including creating new resources and services."
- **URLs read:** https://docs.aws.amazon.com/apprunner/latest/relnotes/relnotes.html (banner), https://docs.aws.amazon.com/apprunner/latest/dg/apprunner-availability-change.html, and the GR Maintenance list ("AWS App Runner | March 31, 2026", the announcement date).
- **Nuances:**
  - App Runner is in maintenance, not sunset, so it has no end-of-support date. AWS "continues to invest in security and availability… but we do not plan to introduce new features."
  - AWS recommends **Amazon ECS Express Mode** instead.
  - The migration guide shifts traffic with Route 53 weighted records: 10/90, then 25/75, 50/50, 75/25 and 100/0. It keeps App Runner running for 24 to 48 h so you can roll back.
  - App Runner services built from source code must be containerized first.

### 14. AWS Cloud9
- **Verdict:** Confirmed. Closed to new customers since **Jul 25, 2024**, and still closed.
- **Quote:** "AWS Cloud9 is no longer available to new customers. Existing customers of AWS Cloud9 can continue to use the service as normal."
- **URLs read:** https://docs.aws.amazon.com/cloud9/latest/user-guide/welcome.html (banner), https://docs.aws.amazon.com/cloud9/latest/user-guide/history.html (entry dated July 25, 2024), and the GR Maintenance list ("AWS Cloud9 | July 25, 2024").
- **Nuances:**
  - I found no reversal like CodeCommit's.
  - AWS's migration post is "How to migrate from AWS Cloud9 to AWS IDE Toolkits or AWS CloudShell".
  - July 25, 2024 was a batch date. The CodeCommit closure, CodeStar's full shutdown, S3 Select and CloudSearch all share it.

### 15. AWS Elastic Beanstalk
- **Verdict:** Confirmed. Beanstalk is fully available. It is on no GR lifecycle list, and its docs carry no availability banner.
- **Quotes:** "When a component of a supported platform branch is marked End of Life (EOL) by its supplier, Elastic Beanstalk marks the platform branch as retired." / "Elastic Beanstalk is retiring these platform branches because Amazon Linux 2 has reached its End of Life (EOL) on June 30, 2026."
- **URLs read:**
  - https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/Welcome.html
  - https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/platforms-support-policy.html
  - https://docs.aws.amazon.com/elasticbeanstalk/latest/relnotes/release-2026-08-06-al2-08-2026-retire.html
  - https://docs.aws.amazon.com/elasticbeanstalk/latest/relnotes/release-2026-09-17-cluster-mode.html
  - https://aws.amazon.com/about-aws/whats-new/2025/01/aws-elastic-beanstalk-ec2-launch-template-environments/
- **Recent changes:**
  - **Aug 6, 2026:** all remaining Amazon Linux 2 platform branches were retired (Docker, ECS, Go, Corretto 8/11/17, Tomcat, .NET Core).
  - **Sep 17, 2026:** Cluster Mode launched. "Elastic Beanstalk now offers two deployment modes." Standard Mode is the existing EC2 experience and continues. Cluster Mode runs several applications on shared infrastructure backed by Amazon EKS.
  - **Jan 23, 2025:** new environments use EC2 launch templates by default "after the deprecation of EC2 Launch Configuration".
- **What "retired" means:**
  - The branch gets no maintenance or security updates and no technical support.
  - New environments can't use it, and it no longer appears in the console. Existing customers can still reach it through the CLI and API.
  - Existing customers get a 90-day grace period. Environments are never deleted.

### 16. Amazon ECS built-in deployment strategies
- **Verdict:** Confirmed.
  - **Built-in blue/green:** What's New posted **Jul 17, 2025**.
  - **Built-in linear and canary:** posted **Oct 30, 2025**.
- **Quotes:** "Amazon ECS now supports a built-in blue/green deployment strategy" / "Amazon Elastic Container Service (Amazon ECS) announces support for linear and canary deployment strategies"
- **URLs read:** https://aws.amazon.com/about-aws/whats-new/2025/07/amazon-ecs-built-in-blue-green-deployments/, https://aws.amazon.com/about-aws/whats-new/2025/10/amazon-ecs-built-in-linear-canary-deployments/
- **Follow-up announcements:**
  - Feb 4, 2026: Network Load Balancer (NLB) support for linear and canary (…/whats-new/2026/02/amazon-ecs-nlb-linear-canary-deployments/).
  - Oct 2, 2026: Amazon VPC Lattice support for blue/green, linear and canary (…/whats-new/2026/10/amazon-ecs-vpc-lattice-blue-green-deployments/).
- **Nuances:**
  - Blue/green launched for ALB, NLB or ECS Service Connect. Linear and canary launched for ALB or Service Connect only, and NLB came later.
  - Both include lifecycle hooks and "deployment bake time that waits after all production traffic has shifted". CloudWatch alarms can "automatically detect failures and trigger rollbacks."
  - Before 2025, these strategies on ECS needed AWS CodeDeploy. Canary and linear through CodeDeploy were announced Feb 6, 2020 (…/whats-new/2020/02/amazon-elastic-container-service-support-canary-deployments/), and that route still exists.

---

## Not verified or limited
- Git's "revert-a-faulty-merge" How-To now redirects to GitHub, which is outside the allowed sources. I used the Pro Git book on git-scm.com instead.
- The OpsWorks User Guide and the Proton docs now return 404. Two facts therefore come only from search snippets and are unconfirmed: Chef Automate's end-of-life date of May 5, 2024, and Proton's sign-up cutoff of Oct 7, 2025.
- On AWS blog post pages the fetch tool saw only navigation, so I read the post text through each blog's RSS feed.
- re:Post question pages returned 403. They are community content in any case, so I did not use them.
- The git-revert page's "2.98.0" version label is reported exactly as displayed.

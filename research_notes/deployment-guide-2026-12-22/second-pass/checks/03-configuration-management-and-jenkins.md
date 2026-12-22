# Fact-check C: configuration management and Jenkins (checked 2026-12-22)

General notes
- Ansible docs have moved. `docs.ansible.com/ansible/latest/...` now returns a 301 redirect to `docs.ansible.com/projects/ansible/latest/...`, so the guide should use the new paths, which are listed below. Every Ansible page read shows "Last updated on Dec 21, 2026".
- The AWS OpsWorks user guide is gone. `docs.aws.amazon.com/opsworks/latest/userguide/*` returns 404, including the migration guide and the EOL FAQ. Don't link to it.
- AWS doc pages show no dates. Where a date appears below, it was printed on the page itself.

---

### 1. Ansible is agentless and pushes; Chef and Puppet use agents that pull
- **Verdict:** Confirmed.
- **Quotes:**
  - Ansible: heading "Agent-less architecture", followed by "Low maintenance overhead by avoiding the installation of additional software across IT infrastructure." Also: "Ansible is also decentralized, using SSH with existing OS credentials to access remote machines."
  - Ansible glossary: "Push mode is the default mode of Ansible."
  - Windows: "Windows nodes can also use SSH but historically they use WinRM as the connection transport."
  - Chef: "Chef Infra Client operates on a pull-based model where nodes periodically contact Chef Infra Server to retrieve their configuration policies."
  - Puppet: "Managed nodes run the Puppet agent application, usually as a background service." A sentence later: "Periodically, the agent sends facts to a primary server and requests a catalog."
- **URLs:** https://docs.ansible.com/projects/ansible/latest/getting_started/introduction.html · https://docs.ansible.com/projects/ansible/latest/reference_appendices/glossary.html · https://docs.ansible.com/projects/ansible/latest/os_guide/intro_windows.html · https://docs.chef.io/client/19/ · https://help.puppet.com/pe/2025.11.2/topics/the_puppet_agent.htm · https://help.puppet.com/core/current/Content/PuppetCore/architecture.htm
- **Dates:** Ansible pages: Dec 21, 2026. Chef Infra Client 19 page: last modified May 18, 2026. Puppet Enterprise 2025.11.2 page: published Sep 07, 2026. Puppet Core 9.1.5 architecture page: published Dec 07, 2026.
- **Nuances:**
  - "Agentless" still has requirements. The managed node "does not require Ansible to be installed, but requires Python to run Ansible-generated Python code". Network modules are an exception ([install guide](https://docs.ansible.com/projects/ansible/latest/installation_guide/intro_installation.html)).
  - Ansible also has a pull mode, `ansible-pull`.
  - On Windows, the `psrp` and `winrm` plugins both run over WinRM. SSH on Windows has worked since 2.8, but "official support was only added in version 2.18."
  - Chef Infra Client 19 has an Agentless Mode, which runs the client "over SSH without having Chef Infra Client installed". The page says "Agentless Mode supports the SSH Train protocol. The other Train protocols are experimental." ([page](https://docs.chef.io/client/19/features/agentless/), modified Sep 11, 2026)
  - Puppet's standalone `puppet apply` model is no longer recommended by Puppet ("challenging to maintain and secure").
  - Default run interval is 30 minutes for both. Chef: `--interval` "Default value: 1800" seconds, plus a random `--splay`. Puppet: the agent "retrieves and applies its configuration every 30 minutes".

### 2. Ansible check mode and diff mode
- **Verdict:** Confirmed.
- **Quotes (docs wording):**
  - "In check mode, Ansible runs without making any changes on remote systems."
  - "Modules that do not support check mode report nothing and do nothing."
  - "When you run in diff mode, any module that supports diff mode reports the changes made or, if used with --check, the changes that would have been made."
- **URL:** https://docs.ansible.com/projects/ansible/latest/playbook_guide/playbooks_checkmode.html
- **Date:** Dec 21, 2026.
- **Nuances:**
  - "Check mode is just a simulation. It will not generate output for tasks that use conditionals based on registered variables (results of prior tasks)."
  - `--diff` works alone too. On a real run it shows the changes that were made. Diff "is most common in modules that manipulate files (for example, the template module)", but others such as `user` also show before and after.
  - Diff output is large, so the docs suggest using it on one host at a time (`--check --diff --limit host`). It can leak secrets; set `diff: false` per task to prevent that.
  - `check_mode: true/false` forces a task's behaviour, and the `ansible_check_mode` variable lets you skip tasks in check mode.
  - `command` and `shell` have only "partial" check-mode support. Without `creates`/`removes`, "the task will return changed=False", meaning the command is not run.

### 3. Idempotence; command and shell
- **Verdict:** Corrected (minor).
- **Quotes:**
  - "Most Ansible modules check whether the desired final state has already been achieved and exit without performing any actions if that state has been achieved." / "However, not all playbooks and not all modules behave this way."
  - `command` module, `creates`: "If a matching file already exists, this step will not be run." `removes`: "If a matching file exists, this step will be run."
  - `changed_when` "lets you determine, based on return codes or output, whether a change should be reported in Ansible statistics and whether a handler should be triggered".
  - ansible-lint: "You should always use the changed_when clause on tasks that do not naturally detect if a change has occurred or not."
- **URLs:** https://docs.ansible.com/projects/ansible/latest/playbook_guide/playbooks_intro.html · https://docs.ansible.com/projects/ansible/latest/collections/ansible/builtin/command_module.html · https://docs.ansible.com/projects/ansible/latest/playbook_guide/playbooks_error_handling.html · https://docs.ansible.com/projects/lint/rules/no-changed-when/
- **Date:** Dec 21, 2026 for the Ansible pages. The lint page shows no date.
- **Correct version:** *Most* modules are idempotent, not all. `command` and `shell` run every time, because Ansible can't tell what they change.
  - `creates`/`removes` (or a `when:` condition) **skip** the command.
  - `changed_when` only fixes what gets *reported* and whether handlers fire. The command still runs every time.
- **Nuance:** The docs never use the words "not idempotent" for command/shell. That idea comes from the lint rule and the modules' "partial" check-mode support.

### 4. A failure stops that host; other hosts continue
- **Verdict:** Confirmed.
- **Quote:** "When Ansible receives a non-zero return code from a command or a failure from a module, by default it stops executing on that host and continues on other hosts."
- **URLs:** https://docs.ansible.com/projects/ansible/latest/playbook_guide/playbooks_error_handling.html · https://docs.ansible.com/projects/ansible/latest/playbook_guide/playbooks_intro.html
- **Date:** Dec 21, 2026.
- **Nuances:**
  - The failed host is dropped for the whole playbook, not just the play: "Ansible removes that host from the rotation for the rest of the playbook."
  - `any_errors_fatal`: Ansible "finishes the fatal task on all hosts in the current batch and then stops executing the play on all hosts."
  - `max_fail_percentage` applies per `serial` batch. "The percentage set must be exceeded, not equaled."
  - Hosts are left half done, and there is a worse case. By default, notified handlers don't run on a host whose later task failed. The docs' example: "the configuration file might be changed but the service will not be restarted". The fix is `--force-handlers` or `force_handlers: True`.
  - `ignore_errors` does not cover connection failures or undefined variables. Use `ignore_unreachable` for unreachable hosts.

### 5. Chef why-run and Puppet noop
- **Verdict:** Confirmed.
  - Chef: `chef-client -W` / `--why-run`.
  - Puppet: `puppet agent --test --noop` (`-t --noop`).
- **Quotes:**
  - Chef: "Run the executable in why-run mode, which is a type of Chef Infra Client run that does everything except modify the system."
  - Puppet: "Use 'noop' mode where the daemon runs in a no-op or dry-run mode. This is useful for seeing what changes Puppet would make without actually executing the changes."
- **URLs:** https://docs.chef.io/client/19/reference/ctl_chef_client/ (the version 18 page has identical text) · https://help.puppet.com/core/9/Content/PuppetCore/Markdown/agent.htm
- **Dates:** Chef page last modified Apr 24, 2026. Puppet Core 9.1.5 page published Dec 07, 2026.
- **Nuances:**
  - Chef's why-run makes assumptions:
    - `not_if`/`only_if` guards still execute, because they are assumed "safe to run".
    - If a service's status command can't be found, why-run assumes the service is not running.
    - It "isn't a replacement for running cookbooks in a test environment".
  - Puppet `--test` turns on "'onetime', 'verbose', 'no-daemonize', 'no-usecacheonfailure', 'detailed-exitcodes', 'no-splay', and 'show_diff'".
  - Puppet exit codes: 0 = no changes, 1 = failed *or another run already in progress*, 2 = changes, 4 = failures, 6 = changes and failures.
  - `noop` can also be set in puppet.conf.

### 6. SSM State Manager, Ansible and Chef documents, status and history
- **Verdict:** Confirmed.
- **Quotes:**
  - "State Manager is a secure and scalable configuration management service that automates the process of keeping your managed nodes and other AWS resources in a state that you define."
  - "An association specifies a schedule for when to apply the configuration and the targets for the association."
  - "You can create State Manager associations that run Ansible playbooks by using the `AWS-ApplyAnsiblePlaybooks` SSM document." The Chef page uses the same sentence with "Chef recipes" and `AWS-ApplyChefRecipes`.
- **URLs:**
  - https://docs.aws.amazon.com/systems-manager/latest/userguide/systems-manager-state.html
  - https://docs.aws.amazon.com/systems-manager/latest/userguide/state-manager-about.html
  - https://docs.aws.amazon.com/systems-manager/latest/userguide/systems-manager-state-manager-ansible.html
  - https://docs.aws.amazon.com/systems-manager/latest/userguide/systems-manager-state-manager-chef.html
  - https://docs.aws.amazon.com/systems-manager/latest/userguide/state-manager-associations-history.html
  - https://docs.aws.amazon.com/cli/latest/reference/ssm/describe-instance-associations-status.html
- **Date:** none shown.
- **How to check status and history:**
  - **Console:** Systems Manager → State Manager → choose the association → **View details** → **Execution history** tab → execution ID. The **Association execution targets** page shows each node; choose a resource ID for details. **Apply association now** re-runs the association.
  - **CLI:**
    - `aws ssm describe-association --association-id ID` shows overall status.
    - `aws ssm describe-association-executions --association-id ID` lists runs; filter with `Key=CreatedTime…`/`Key=Status…`.
    - `aws ssm describe-association-execution-targets --association-id ID --execution-id EID --filters Key=Status,Value=Failed` shows which nodes failed.
    - `aws ssm describe-instance-associations-status --instance-id i-…` shows per-node status, ExecutionSummary, ErrorCode and OutputUrl.
    - `aws ssm start-associations-once --association-id ID` re-runs the association.
- **Nuances:**
  - A schedule is optional (the console offers "No schedule").
  - An association runs immediately when created (status "Pending"), then on its schedule. It also runs after association or document edits, and when a node comes online after missing a run.
  - A new run that starts while an earlier one is still going makes the earlier one time out.
  - With more than 1,000 targets, status counts are aggregated hourly and may be inaccurate.
  - "API operations that are initiated by the SSM document during an association run are not logged in AWS CloudTrail."
  - `AWS-RunAnsiblePlaybook` is deprecated; use `AWS-ApplyAnsiblePlaybooks`. Its `InstallDependencies` option installs Ansible on each node. That means Ansible runs locally on every node through SSM Agent, not pushed over SSH from a control node (my inference from the page).
  - `AWS-ApplyChefRecipes`:
    - Targets Linux nodes and supports Chef 11 through 18. The page doesn't list 19.
    - Installs the Chef client unless the version is set to `None`.
    - Cookbooks must work without a Chef server.
    - Has an optional `WhyRun` setting and `Custom:Chef` compliance reporting to S3.
  - Neither document is supported on macOS.
  - Rate control has an **error threshold**. Once it is reached, State Manager stops running the association on more targets, much like `max_fail_percentage`.
  - Send output to S3 or CloudWatch Logs; the docs recommend this for troubleshooting. Writes to S3 use the *instance profile's* permissions.

### 7. OpsWorks end of life; Systems Manager as the path
- **Verdict:** Confirmed, but the date differs between AWS sources (see nuances).
- **Quotes:**
  - AWS blog: "off-board their stacks, layers, and instances from AWS OpsWorks Stacks before it reaches End of Life on May 26, 2024."
  - Same blog, on the blue/green migration path: "a new architecture that leverages AWS CloudFormation, AWS Systems Manager, and Amazon EC2 Auto Scaling groups. While this is still a recommended approach…"
  - SDK reference: "The OpsWorks services have reached end of life and have been disabled for both new and existing customers."
- **URLs:**
  - https://aws.amazon.com/blogs/mt/seamlessly-off-board-from-aws-opsworks-stacks-by-detaching-resources/ (dated 11 APR 2024)
  - https://docs.aws.amazon.com/general/latest/gr/full_shutdown_services.html
  - https://docs.aws.amazon.com/sdk-for-sap-abap/v1/api/latest/owc/index.html
  - https://aws.amazon.com/blogs/mt/migrate-your-aws-opsworks-stacks-to-aws-systems-manager/ (byline shows 01 JAN 2023)
- **Nuances:**
  - AWS's "Services in Full Shutdown" table gives **May 1, 2024** as the end-of-support date for AWS OpsWorks, OpsWorks for Chef Automate, OpsWorks for Puppet Enterprise and OpsWorks Stacks. The April 2024 blog says **May 26, 2024** for Stacks. Safest wording: "reached end of life in 2024 (May 2024)."
  - The migration tool builds a CloudFormation-based parallel app in Systems Manager **Application Manager**. Detaching instances was a second option.

### 8. Jenkins controller and agents; Jenkinsfile
- **Verdict:** Confirmed.
- **Quotes:**
  - "The Jenkins controller administers the Jenkins agents and orchestrates their work, including scheduling jobs on agents and monitoring agents."
  - "The definition of a Jenkins Pipeline is written into a text file (called a Jenkinsfile) which in turn can be committed to a project's source control repository." The next sentence: "This is the foundation of 'Pipeline-as-code'".
- **URLs:** https://www.jenkins.io/doc/book/using/using-agents/ · https://www.jenkins.io/doc/book/pipeline/ · https://www.jenkins.io/doc/book/managing/nodes/
- **Date:** none shown.
- **Nuances:**
  - The controller *can* run builds on its "built-in node", but this "is discouraged for security, performance, and scalability reasons". Set its executors to 0.
  - "An executor is a slot for the execution of tasks". Executors per node = concurrent builds on that node.
  - A Pipeline can also be defined in the web UI. A Jenkinsfile in source control is the documented "best practice".
  - Jenkinsfiles come in two syntaxes, Declarative and Scripted.

### 9. Why builds wait in the queue
- **Verdict:** Confirmed. jenkins.io documents both causes.
- **Quotes:**
  - "Agents are offline: your build needs to run on a particular agent, but the agent is offline."
  - "Waiting for an available executor on a label: all the agents that have the given label are fully busy doing other things. It is time to add more agents."
  - "If the expression does not match any configured or provisionable agent, update the job's label expression or configure an agent with the required labels."
- **URLs:** https://www.jenkins.io/doc/book/using/executor-starvation/ · https://www.jenkins.io/doc/book/using/using-agents/ ("Troubleshooting builds waiting for an agent") · https://www.jenkins.io/doc/book/managing/built-in-node-migration/ · https://www.jenkins.io/changelog/
- **Date:** doc pages show none. Changelog entry for 2.595: Dec 15, 2026.
- **Nuances:**
  - Hover over the queued item; per the docs the tooltip "should tell you exactly why it is not building".
  - Label expressions are exact. `linux && docker` needs both labels, so check "spelling, capitalization, and the expression operators".
  - An agent whose usage is set to only accept matching label expressions refuses other jobs.
  - For cloud agents, check the cloud configuration and provisioning logs.
  - In 2.307 the controller's node was renamed from "master" to "built-in", which also changed its implicit label. Old `master` label references can break.
  - Weekly release 2.595 added a **Build Queue** page under Nodes "that shows what is waiting to be built, why, and what each executor is doing".
  - The UI strings people quote ("Waiting for next available executor…", "There are no nodes with the label…") come from Jenkins core. They are not on jenkins.io/doc, so I could not check them against an allowed source.

### 10. Running Jenkins builds on AWS CodeBuild
- **Verdict:** Confirmed.
- **Quote:** "Instead of sending your build jobs to Jenkins build nodes, you use the plugin to send your build jobs to CodeBuild." The next sentence: "This eliminates the need for you to provision, configure, and manage Jenkins build nodes."
- **URL:** https://docs.aws.amazon.com/codebuild/latest/userguide/jenkins-plugin.html
- **Date:** none shown.
- **Nuances:**
  - Setup:
    - Create a CodeBuild project first.
    - Install the plugin; in Plugin Manager it is listed as "CodeBuild Plugin for Jenkins".
    - Freestyle jobs use the build step "Run build on AWS CodeBuild", with either project source or Jenkins source.
    - Pipelines use the `awsCodeBuild projectName: …, region: …, sourceControlType: 'jenkins'` step.
  - The IAM policy in the doc needs:
    - `codebuild:StartBuild`, `BatchGetBuilds` and `BatchGetProjects`
    - `logs:GetLogEvents`
    - S3 access to the input and output buckets
  - The doc creates an IAM user with access keys. On EC2, a role is better practice; that is my note, not the doc's.
  - The integration also works the other way. CodePipeline can call Jenkins as a build or test action through the "CodePipeline Plugin for Jenkins" ([integrations page](https://docs.aws.amazon.com/codepipeline/latest/userguide/integrations-action-type.html)). That same page still lists OpsWorks deploy actions and links to the removed OpsWorks guide.

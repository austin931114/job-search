// Term cards for infrastructure and operations topics the interview cards of 2026-12-23 found missing (guide: data/guide/gaps-infra.js).
// Fields: id, term, full, topic, match (aliases), local, short, more, ex, vs, test, see, topics, roles, imp, from.
window.GLOSSARY = (window.GLOSSARY || []).concat([
  {
   "id": "circleci-orb",
   "term": "Orb (CircleCI)",
   "full": "",
   "topic": "pipetools",
   "match": [
    "orb",
    "orbs",
    "circleci orb",
    "circleci orbs"
   ],
   "local": true,
   "short": "A shareable package of CircleCI config: jobs, commands and executors that a project imports by name and version.",
   "more": "You declare it under `orbs:`, for example `win: circleci/windows@5.0`, and use its parts through the alias, such as `executor: win/default`. Orbs come from the registry, from a URL on an allow list, or inline in the file. CircleCI advises pinning the full version, because a major-only pin takes new minor and patch releases.",
   "ex": "`circleci/windows@5.0` gives a Windows executor, so a .NET job needs only `executor: win/default`.",
   "vs": "Like a reusable GitHub action or a Jenkins shared library, but an orb can also carry executors.",
   "test": "How do you see what an orb really runs? (`circleci config process` prints the config with every orb expanded.)",
   "see": [
    "pipeline"
   ],
   "topics": [
    "pipetools",
    "devsecops"
   ],
   "roles": [
    "support",
    "devops"
   ],
   "imp": {
    "support": "more",
    "devops": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:circleci-orb"
   ]
  },
  {
   "id": "circleci-executor",
   "term": "Executor (CircleCI)",
   "full": "",
   "topic": "pipetools",
   "match": [
    "Docker executor",
    "machine executor",
    "macOS executor",
    "Windows executor",
    "CircleCI executor"
   ],
   "local": true,
   "short": "The kind of machine a CircleCI job runs on: a Docker container, a Linux VM, a Mac or a Windows VM.",
   "more": "A job names `docker`, `machine` or `macos`, or a named executor, such as one from an orb. Windows runs through the Windows orb or a Windows `machine` image. Arm has no key of its own: you pick an Arm resource class. Machine runners can't use Docker images.",
   "ex": "`macos: xcode: 27.1.0` with `resource_class: m4pro.medium` gives a Mac with 6 cores and 28 GB.",
   "vs": "The executor is the kind of machine; the resource class is its size.",
   "test": "How do you get an Arm build? (Pick an Arm resource class such as `arm.medium` on the Docker or machine executor.)",
   "see": [
    "runner"
   ],
   "topics": [
    "pipetools"
   ],
   "roles": [
    "support",
    "devops"
   ],
   "imp": {
    "support": "more",
    "devops": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:circleci-executor"
   ]
  },
  {
   "id": "resource-class",
   "term": "Resource class (CircleCI)",
   "full": "",
   "topic": "pipetools",
   "match": [
    "resource class",
    "resource classes",
    "resource_class"
   ],
   "local": false,
   "short": "The size of the machine a CircleCI job gets, set with `resource_class`.",
   "more": "Each executor has its own list: `medium` or `large` for Docker, `arm.medium` for Arm, `m4pro.medium` for macOS, `windows.medium` for Windows. A job that runs out of memory is often killed with exit code 137, and the job's Resources tab shows its CPU and memory use. On a self-hosted runner, the resource class names a pool of runners, not a size.",
   "ex": "A test job that dies with 137 on `medium`, with memory at the top of the Resources tab, needs a larger class or fewer test workers.",
   "vs": "The executor says what kind of machine; the resource class says how big, or on runners, which pool.",
   "test": "What does the resource class mean on a self-hosted runner? (A namespace and pool name, not a size.)",
   "see": [],
   "topics": [
    "pipetools"
   ],
   "roles": [
    "support",
    "devops"
   ],
   "imp": {
    "support": "more",
    "devops": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:resource-class"
   ]
  },
  {
   "id": "circleci-context",
   "term": "Context (CircleCI)",
   "full": "",
   "topic": "devsecops",
   "match": [
    "CircleCI context",
    "CircleCI contexts",
    "restricted context",
    "restricted contexts"
   ],
   "local": false,
   "short": "A named set of environment variables for the whole organization, given to the jobs that list it under `context:`.",
   "more": "Admins can restrict a context by security group, by project, and by expressions on pipeline values such as `pipeline.git.branch == \"main\"`. Every restriction type that is set must pass; when one fails, the workflow fails with `Unauthorized`. After an approval job, the check uses the person who approved.",
   "ex": "A `prod-deploy` context restricted to the release team and the main branch keeps the AWS keys away from feature-branch jobs.",
   "vs": "Project variables belong to one project and can't be restricted; when both set a name, the context's value wins.",
   "test": "Who must be in the security group when a deploy job follows an approval job? (The person who approves.)",
   "see": [
    "github-oidc"
   ],
   "topics": [
    "devsecops",
    "pipetools"
   ],
   "roles": [
    "support",
    "devops"
   ],
   "imp": {
    "support": "more",
    "devops": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:circleci-context"
   ]
  },
  {
   "id": "self-hosted-runner",
   "term": "Self-hosted runner (CircleCI)",
   "full": "",
   "topic": "pipetools",
   "match": [
    "self-hosted runner",
    "self-hosted runners",
    "machine runner",
    "container runner"
   ],
   "local": false,
   "short": "An agent that runs CI jobs on the customer's own machines or Kubernetes cluster; this card covers CircleCI's.",
   "more": "The machine runner runs jobs on a VM or a physical machine with Linux, macOS or Windows. The container runner runs each job in its own pod in a Kubernetes cluster. Both poll CircleCI for work over outbound HTTPS, so no inbound port is needed. Caches, workspaces and artifacts also travel over outbound HTTPS, to CircleCI's storage.",
   "ex": "A bank runs a machine runner inside its network so jobs can reach a database that has no public address.",
   "vs": "Like a GitHub self-hosted runner or a Jenkins agent; in CircleCI the resource class picks which pool runs the job.",
   "test": "What must the firewall allow? (Outbound HTTPS to CircleCI's runner and download hosts; nothing inbound.)",
   "see": [
    "runner",
    "runner-tags"
   ],
   "topics": [
    "pipetools",
    "devsecops"
   ],
   "roles": [
    "support",
    "devops",
    "solutions"
   ],
   "imp": {
    "support": "more",
    "devops": "less",
    "solutions": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:self-hosted-runner"
   ]
  },
  {
   "id": "provisioning-profile",
   "term": "Provisioning profile",
   "full": "",
   "topic": "pipetools",
   "match": [
    "provisioning profile",
    "provisioning profiles",
    "mobileprovision"
   ],
   "local": false,
   "short": "An Apple file that says which certificates may sign which app, for which devices, and until when.",
   "more": "In Apple's words, a profile answers who may sign code, which apps, where they can run, when, and with which entitlements. It lists the allowed certificates and has an expiry date, usually no more than a year out. A CI job needs the signing certificate with its private key (a `.p12` file) and the profile; on CircleCI you upload them as a signing bundle through the API or fetch them with fastlane match.",
   "ex": "An ad hoc build for testers needs an ad hoc profile that lists the testers' registered devices.",
   "vs": "The certificate proves who signs; the profile says what that signature may do.",
   "test": "A release build that worked for a year fails at signing. What do you check? (The profile's and the certificate's expiry dates.)",
   "see": [
    "certificate"
   ],
   "topics": [
    "pipetools"
   ],
   "roles": [
    "support"
   ],
   "imp": {
    "support": "more"
   },
   "from": [
    "gaps-infra-2026-12-23:provisioning-profile"
   ]
  },
  {
   "id": "bamboo-plan",
   "term": "Plan (Bamboo)",
   "full": "",
   "topic": "pipetools",
   "match": [
    "Bamboo plan",
    "Bamboo plans",
    "Bamboo Specs",
    "Bamboo agent",
    "Bamboo agents"
   ],
   "local": false,
   "short": "Bamboo's build definition: stages that run in order, jobs in a stage that run in parallel, and tasks in a job that run in order on one agent.",
   "more": "A job runs on an agent whose capabilities match the job's requirements, and a job takes on the requirements of its tasks. Agents are remote, elastic (on Amazon EC2) or ephemeral (in Kubernetes, one build each). Plans can live in the repository as Bamboo Specs, in YAML at `bamboo-specs/bamboo.yml` or in Java.",
   "ex": "A .NET Framework job with an MSBuild task waits in the queue until a Windows agent with MSBuild is connected.",
   "vs": "A plan builds and tests; a deployment project takes a plan's artifacts as a release and deploys it.",
   "test": "Why does a job wait while agents are idle? (No idle agent has the capabilities the job requires.)",
   "see": [
    "jenkins-agent"
   ],
   "topics": [
    "pipetools"
   ],
   "roles": [
    "devops"
   ],
   "imp": {
    "devops": "more"
   },
   "from": [
    "gaps-infra-2026-12-23:bamboo-plan"
   ]
  },
  {
   "id": "bamboo-deployment-project",
   "term": "Deployment project (Bamboo)",
   "full": "",
   "topic": "pipetools",
   "match": [
    "deployment project",
    "deployment projects",
    "bamboo release"
   ],
   "local": false,
   "short": "Bamboo's container for deploying one piece of software: it takes artifacts from a build plan as a release and deploys that release to environments.",
   "more": "A release is a snapshot of artifacts with its commits, Jira issues and the builds that tested it. Each environment, such as QA or Production, has its own tasks, its own permission for who may deploy, and a history of the releases on it.",
   "ex": "Release 1.482 goes to Staging, QA signs it off, and only the release team may deploy it to Production.",
   "vs": "Like an environment with approvals in GitHub or Azure Pipelines, but Bamboo keeps the release as a named, fixed set of artifacts.",
   "test": "What does a deployment project give you that a plan doesn't? (Which release is in which environment, who may deploy, and the changes between releases.)",
   "see": [
    "environment",
    "artifacts"
   ],
   "topics": [
    "pipetools"
   ],
   "roles": [
    "devops"
   ],
   "imp": {
    "devops": "more"
   },
   "from": [
    "gaps-infra-2026-12-23:bamboo-deployment-project"
   ]
  },
  {
   "id": "xact-abort",
   "term": "SET XACT_ABORT",
   "full": "",
   "topic": "sql",
   "match": [
    "XACT_ABORT",
    "SET XACT_ABORT"
   ],
   "local": false,
   "short": "A SQL Server setting: when ON, a run-time error ends the batch and rolls back the whole transaction.",
   "more": "OFF is the default in T-SQL. Then some errors, such as a foreign key violation, roll back only the failing statement, the transaction goes on, and COMMIT saves the rest. Compile errors, such as a syntax error, are not affected. `THROW` honors the setting; `RAISERROR` does not.",
   "ex": "`SET XACT_ABORT ON;` as the first line of every data fix script.",
   "vs": "TRY...CATCH decides what runs after an error; XACT_ABORT decides how much is rolled back.",
   "test": "With XACT_ABORT OFF, an INSERT fails on a foreign key and the next UPDATE succeeds. What does COMMIT save? (The UPDATE.)",
   "see": [
    "transaction"
   ],
   "topics": [
    "sql",
    "databases"
   ],
   "roles": [
    "analyst",
    "data-ai"
   ],
   "imp": {
    "analyst": "more",
    "data-ai": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:xact-abort"
   ]
  },
  {
   "id": "output-clause",
   "term": "OUTPUT clause (SQL Server)",
   "full": "",
   "topic": "sql",
   "match": [
    "OUTPUT clause",
    "OUTPUT deleted",
    "OUTPUT inserted"
   ],
   "local": false,
   "short": "Part of an INSERT, UPDATE, DELETE or MERGE that returns the changed rows as they were before (`deleted`) and after (`inserted`).",
   "more": "`OUTPUT ... INTO` a table writes them in the same statement, so audit rows commit or roll back with the change. The target table can't have enabled triggers, take part in a foreign key on either side, or have CHECK constraints. Columns left out of the list need a default or must allow NULL. The rows come back in no guaranteed order.",
   "ex": "`OUTPUT deleted.ShiftCode, inserted.ShiftCode INTO dbo.fix_audit (OldCode, NewCode)`",
   "vs": "A trigger records every change from any session; OUTPUT records only this statement's changes.",
   "test": "Why can't the audit table have a foreign key to the table you fix? (An OUTPUT INTO target can't be on either side of a foreign key.)",
   "see": [
    "audit-log"
   ],
   "topics": [
    "sql"
   ],
   "roles": [
    "analyst",
    "data-ai"
   ],
   "imp": {
    "analyst": "more",
    "data-ai": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:output-clause"
   ]
  },
  {
   "id": "lock-escalation",
   "term": "Lock escalation",
   "full": "",
   "topic": "databases",
   "match": [
    "lock escalation",
    "lock escalations"
   ],
   "local": false,
   "short": "SQL Server swapping many row or page locks for one table lock, to save memory.",
   "more": "It starts when one statement takes more than about 5,000 locks on a table, or when lock memory runs high. The table lock then blocks other sessions. Microsoft's fix is smaller transactions, such as batches of 1,000 rows; Microsoft doesn't recommend turning escalation off.",
   "ex": "A single DELETE of 2 million rows escalates to a table lock, and the application waits.",
   "vs": "A deadlock is two sessions each waiting for the other; escalation is one session taking a bigger lock.",
   "test": "How do you avoid it in a big fix? (Batches with TOP in a loop, one transaction each.)",
   "see": [
    "transaction"
   ],
   "topics": [
    "databases",
    "sql"
   ],
   "roles": [
    "analyst",
    "data-ai"
   ],
   "imp": {
    "analyst": "more",
    "data-ai": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:lock-escalation"
   ]
  },
  {
   "id": "liquibase-changeset",
   "term": "Changeset (Liquibase)",
   "full": "",
   "topic": "databases",
   "match": [
    "changeset",
    "changesets",
    "liquibase changeset"
   ],
   "local": true,
   "short": "One change in a Liquibase changelog, known by its author, id and file, that Liquibase runs once and records.",
   "more": "By default a changeset runs as one transaction and never runs again, unless it has `runOnChange` or `runAlways`. Liquibase stores its checksum; if a changeset that already ran is edited, the next update stops with a validation error. Attributes such as `context:test` and `labels:` choose where and when it runs.",
   "ex": "`--changeset data-team:billing-01` in a formatted SQL file, followed by one `ALTER TABLE` and its `--rollback` line.",
   "vs": "Flyway's unit is a versioned file such as `V001.002__add_region.sql`; in Liquibase one file can hold many changesets.",
   "test": "How does Liquibase know a changeset already ran? (Its row in DATABASECHANGELOG, by author, id and file.)",
   "see": [
    "db-migration"
   ],
   "topics": [
    "databases"
   ],
   "roles": [
    "data-ai",
    "analyst"
   ],
   "imp": {
    "data-ai": "more",
    "analyst": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:liquibase-changeset"
   ]
  },
  {
   "id": "databasechangelog",
   "term": "DATABASECHANGELOG table",
   "full": "",
   "topic": "databases",
   "match": [
    "DATABASECHANGELOG",
    "DATABASECHANGELOGLOCK"
   ],
   "local": false,
   "short": "The table Liquibase creates in each database to record every changeset it has run, with a checksum.",
   "more": "One row per changeset, by id, author and file name, with columns such as EXECTYPE (EXECUTED, FAILED, SKIPPED, RERAN, MARK_RAN), MD5SUM, TAG, CONTEXTS and LABELS. Its partner DATABASECHANGELOGLOCK sets LOCKED to 1 while an update runs, so two runs can't change the database at once; after an unclean exit, `liquibase release-locks` clears it.",
   "ex": "`liquibase tag --tag=before-release` marks the current state here, and `liquibase rollback --tag=before-release` goes back to it.",
   "vs": "Flyway keeps the same kind of record in `flyway_schema_history`.",
   "test": "LOCKED is 1 but nothing is running. What happened? (A run didn't exit cleanly; check, then `release-locks`.)",
   "see": [
    "db-migration"
   ],
   "topics": [
    "databases"
   ],
   "roles": [
    "data-ai"
   ],
   "imp": {
    "data-ai": "more"
   },
   "from": [
    "gaps-infra-2026-12-23:databasechangelog"
   ]
  },
  {
   "id": "dacpac",
   "term": "Dacpac and SqlPackage",
   "full": "",
   "topic": "databases",
   "match": [
    "dacpac",
    "dacpacs",
    "sqlpackage"
   ],
   "local": false,
   "short": "A dacpac is the built form of a SQL project: the end state of a SQL Server database's objects. SqlPackage compares it with a database and makes the database match.",
   "more": "The project is built in Visual Studio with SQL Server Data Tools (SSDT), or with the SDK-style `Microsoft.Build.Sql` project that Microsoft advises for new work. `/Action:Publish` changes the target to match, `DeployReport` lists the changes as XML, and `Script` writes the T-SQL without running it. `BlockOnPossibleDataLoss` is True by default and stops any change that could lose data, even when the table is empty.",
   "ex": "`sqlpackage /Action:Publish /SourceFile:Billing.dacpac /TargetConnectionString:...` brings the target up to the project's state.",
   "vs": "Liquibase and Flyway replay ordered changes; a dacpac describes the end state, and the tool works out the change each time.",
   "test": "Why did a publish stop when a column was removed from the project? (Dropping a column could lose data, and `BlockOnPossibleDataLoss` is on by default.)",
   "see": [
    "db-migration"
   ],
   "topics": [
    "databases"
   ],
   "roles": [
    "data-ai",
    "analyst"
   ],
   "imp": {
    "data-ai": "less",
    "analyst": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:dacpac"
   ]
  },
  {
   "id": "deployment-rule",
   "term": "Deployment rule (Fabric and Power BI)",
   "full": "",
   "topic": "bi",
   "match": [
    "deployment rule",
    "deployment rules",
    "data source rule",
    "data source rules",
    "parameter rule",
    "parameter rules"
   ],
   "local": false,
   "short": "A setting on one stage of a deployment pipeline that changes an item's data source or parameter when content is deployed to that stage.",
   "more": "Data source rules switch to another source of the same type; parameter rules set a Power Query parameter. Semantic models and Gen1 dataflows take both; paginated reports take data source rules only. Only the item's owner can create a rule, not in the development stage, and it takes effect at the next deployment to that stage.",
   "ex": "The Production stage's rule points the Billing model at the production SQL Server database, so a deployment from Test never brings test data along.",
   "vs": "Git integration keeps item definitions in a branch; deployment rules change connections between pipeline stages.",
   "test": "You added a rule but Production still shows test data. Why? (Rules take effect at the next deployment to that stage.)",
   "see": [
    "pbi-workspace-role"
   ],
   "topics": [
    "bi"
   ],
   "roles": [
    "bi-ae",
    "analyst"
   ],
   "imp": {
    "bi-ae": "more",
    "analyst": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:deployment-rule"
   ]
  },
  {
   "id": "server-sent-events",
   "term": "Server-sent events (SSE)",
   "full": "Server-sent events",
   "topic": "web",
   "match": [
    "server-sent events",
    "server-sent event",
    "text/event-stream",
    "eventsource"
   ],
   "local": false,
   "short": "A one-way stream of text events from a server to the browser over one long HTTP response.",
   "more": "The server answers with `Content-Type: text/event-stream` and writes each event as lines: `data:` holds the payload, `event:` names it, `id:` and `retry:` help with reconnects, and a blank line ends the event. The browser's `EventSource` reads such a stream, fires `message` or named events, and reconnects by itself, but it can only open a GET.",
   "ex": "`data: {\"text\":\"Hello \"}` and a blank line, repeated for each piece of the answer, then `event: done`.",
   "vs": "SSE is one-way, server to browser. A WebSocket carries messages both ways.",
   "test": "Ask why `EventSource` cannot send the question, or how the page knows where one event ends.",
   "see": [
    "websocket",
    "spa"
   ],
   "topics": [
    "web",
    "llm"
   ],
   "roles": [
    "data-ai",
    "solutions",
    "support"
   ],
   "imp": {
    "data-ai": "more",
    "solutions": "more",
    "support": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:server-sent-events"
   ]
  },
  {
   "id": "readable-stream",
   "term": "ReadableStream (a response body)",
   "full": "",
   "topic": "web",
   "match": [
    "ReadableStream",
    "readable stream",
    "TextDecoderStream",
    "getReader"
   ],
   "local": true,
   "short": "The object `fetch` gives you as `res.body`, which lets you read a reply piece by piece while it downloads.",
   "more": "Call `getReader()` and loop on `read()`, which resolves to `{ done, value }` with bytes; pipe the body through a `TextDecoderStream` first to get strings. Chunks follow the network, so one chunk can hold part of an event or several events. Aborting the fetch also stops the read.",
   "ex": "`res.body.pipeThrough(new TextDecoderStream()).getReader()`, then `await reader.read()` in a loop.",
   "vs": "`await res.json()` waits for the whole body; a reader sees the body as it arrives.",
   "test": "Ask how to show an AI answer word by word, or why parsing each chunk as JSON fails.",
   "see": [],
   "topics": [
    "web",
    "llm"
   ],
   "roles": [
    "data-ai",
    "solutions"
   ],
   "imp": {
    "data-ai": "more",
    "solutions": "more"
   },
   "from": [
    "gaps-infra-2026-12-23:readable-stream"
   ]
  },
  {
   "id": "abortcontroller",
   "term": "AbortController",
   "full": "",
   "topic": "web",
   "match": [
    "AbortController",
    "AbortSignal",
    "AbortError"
   ],
   "local": false,
   "short": "An object in browsers and Node.js that cancels a `fetch` or other async work through its `signal`.",
   "more": "Create one, pass `controller.signal` to `fetch`, and call `controller.abort()` to cancel: the fetch promise, or a read of its body, rejects with a `DOMException` named `AbortError`. `AbortSignal.timeout(5000)` makes a signal that fires by itself; the error is then named `TimeoutError`.",
   "ex": "A Stop button calls `controller.abort()`, and the page shows Stopped instead of an error message.",
   "vs": "An `EventSource` stops with its own `close()` method; AbortController is for `fetch`.",
   "test": "Ask how the Stop button in a streaming chat works, or how to tell a user's cancel from a timeout.",
   "see": [],
   "topics": [
    "web"
   ],
   "roles": [
    "data-ai",
    "solutions"
   ],
   "imp": {
    "data-ai": "more",
    "solutions": "more"
   },
   "from": [
    "gaps-infra-2026-12-23:abortcontroller"
   ]
  },
  {
   "id": "angular-signal",
   "term": "Signal (Angular)",
   "full": "",
   "topic": "web",
   "match": [
    "Angular signal",
    "Angular signals",
    "computed signal",
    "writable signal"
   ],
   "local": true,
   "short": "A value wrapper in Angular that tells the framework when the value changes, so the view can update.",
   "more": "Create it with `signal(0)`, read it by calling it (`count()`), and change it with `set` or `update`. `computed()` derives a read-only signal from others, and `effect()` runs side effects. Since Angular 21 apps are zoneless by default, and a change to a signal that a template reads is one of the main triggers for updating the view.",
   "ex": "`answer = signal('')`, then `this.answer.update(a => a + text)` for each streamed piece.",
   "vs": "A Linux signal, such as SIGTERM, is a notice sent to a process; an Angular signal is a reactive value in the browser.",
   "test": "Ask what updates the view in a zoneless app, or how a computed signal differs from a writable one.",
   "see": [
    "signal"
   ],
   "topics": [
    "web"
   ],
   "roles": [
    "data-ai",
    "solutions"
   ],
   "imp": {
    "data-ai": "more",
    "solutions": "more"
   },
   "from": [
    "gaps-infra-2026-12-23:angular-signal"
   ]
  },
  {
   "id": "dependency-injection",
   "term": "Dependency injection (DI)",
   "full": "Dependency injection",
   "topic": "web",
   "match": [
    "dependency injection",
    "injector"
   ],
   "local": true,
   "short": "A design in which the framework creates the objects a class needs and hands them over, instead of the class creating them.",
   "more": "In Angular, an injector creates a service and gives it to any component that asks with `inject(AskService)`. A service declared with `@Injectable({ providedIn: 'root' })`, or `@Service()` in the v22 docs, is one shared instance for the whole app. Tests can hand the component a fake service instead.",
   "ex": "`private api = inject(AskService);` in a component, and `this.api.ask(question, signal)` in its click handler.",
   "vs": "Importing and calling `new AskService()` ties the component to one implementation; injection lets the app or a test choose it.",
   "test": "Ask where an Angular app keeps its API calls, or how you would test a component without a real backend.",
   "see": [],
   "topics": [
    "web"
   ],
   "roles": [
    "data-ai",
    "solutions"
   ],
   "imp": {
    "data-ai": "more",
    "solutions": "more"
   },
   "from": [
    "gaps-infra-2026-12-23:dependency-injection"
   ]
  },
  {
   "id": "npm-scripts",
   "term": "npm scripts",
   "full": "",
   "topic": "web",
   "match": [
    "npm scripts",
    "npm script",
    "npm run",
    "node --run"
   ],
   "local": false,
   "short": "Named commands saved in the `scripts` field of `package.json` and run with `npm run`, such as `npm run dev`.",
   "more": "`npm start` and `npm test` run the `start` and `test` scripts. Scripts named `pre...` or `post...` run before and after the script with the matching name. npm puts `node_modules/.bin` on the PATH, so project tools such as `ng` run by name. `node --run dev` runs a script faster but skips `pre` and `post` scripts.",
   "ex": "`\"dev\": \"node --watch --env-file-if-exists=.env server.js\"`, started with `npm run dev`.",
   "vs": "A command typed in your shell runs only on your machine; a script is saved with the project, so teammates and CI run the same thing.",
   "test": "Ask how a new teammate starts the project, or why `ng` works inside a script but not in your shell.",
   "see": [
    "lock-file"
   ],
   "topics": [
    "web",
    "pipetools"
   ],
   "roles": [
    "data-ai",
    "solutions"
   ],
   "imp": {
    "data-ai": "more",
    "solutions": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:npm-scripts"
   ]
  },
  {
   "id": "es-module",
   "term": "ES module (ESM)",
   "full": "ECMAScript module",
   "topic": "web",
   "match": [
    "ES module",
    "ES modules",
    "ESM",
    "CommonJS"
   ],
   "local": true,
   "short": "JavaScript's standard module format, which uses `import` and `export`.",
   "more": "In Node.js, `.mjs` files are always ES modules and `.cjs` files always CommonJS, the older `require()` format. A `.js` file follows the nearest `package.json`: `\"type\": \"module\"` makes it an ES module. With no type field, Node.js runs it as CommonJS first and retries as an ES module when it finds `import` syntax, which costs time.",
   "ex": "`import { createServer } from \"node:http\";` in `server.js`, with `\"type\": \"module\"` in `package.json`.",
   "vs": "CommonJS uses `require()` and `module.exports`, and is what a `.js` file gets with `\"type\": \"commonjs\"`.",
   "test": "Ask what the `type` field in `package.json` does, or what a `.mjs` file is.",
   "see": [],
   "topics": [
    "web"
   ],
   "roles": [
    "data-ai",
    "solutions"
   ],
   "imp": {
    "data-ai": "more",
    "solutions": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:es-module"
   ]
  },
  {
   "id": "urlconf",
   "term": "URLconf",
   "full": "URL configuration",
   "topic": "web",
   "match": [
    "URLconf",
    "urlpatterns",
    "ROOT_URLCONF"
   ],
   "local": false,
   "short": "The Python module that maps URL paths to views in Django, through its `urlpatterns` list.",
   "more": "Django loads the module named in `ROOT_URLCONF`, tries each pattern in order, and calls the view of the first match with the captured values, such as `pk` from `orders/<int:pk>/`. `include()` hands a prefix to another URLconf. When nothing matches, Django answers 404.",
   "ex": "`path(\"orders/<int:pk>/\", views.order_detail)` sends `/orders/42/` to `order_detail(request, pk=42)`.",
   "vs": "A DRF router writes URL patterns for a viewset; the URLconf is where you include them.",
   "test": "Ask how Django finds the code for a URL, or why a new page returns 404.",
   "see": [],
   "topics": [
    "web",
    "python"
   ],
   "roles": [
    "solutions",
    "support",
    "data-ai"
   ],
   "imp": {
    "solutions": "more",
    "support": "more",
    "data-ai": "more"
   },
   "from": [
    "gaps-infra-2026-12-23:urlconf"
   ]
  },
  {
   "id": "middleware",
   "term": "Middleware",
   "full": "",
   "topic": "web",
   "match": [
    "middleware"
   ],
   "local": true,
   "short": "Code that a web framework runs around every request: before the view on the way in, and after it on the way out.",
   "more": "In Django the `MIDDLEWARE` setting lists the classes in order. On the way in they run top-down, and on the way out bottom-up. A middleware can answer by itself, and then the view and the middleware below it never see the request.",
   "ex": "A middleware that checks an API key returns 401 before any view runs.",
   "vs": "A decorator such as `login_required` wraps one view; middleware wraps every request.",
   "test": "Ask in what order middleware runs, or why a view never received a request.",
   "see": [],
   "topics": [
    "web",
    "python"
   ],
   "roles": [
    "solutions",
    "support",
    "data-ai"
   ],
   "imp": {
    "solutions": "less",
    "support": "more",
    "data-ai": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:middleware"
   ]
  },
  {
   "id": "queryset",
   "term": "QuerySet",
   "full": "",
   "topic": "databases",
   "match": [
    "QuerySet",
    "QuerySets"
   ],
   "local": false,
   "short": "A Django query built in Python, such as `Order.objects.filter(status=\"open\")`, which runs as SQL only when you use its results.",
   "more": "QuerySets are lazy: filtering and ordering only build the query, and the database is hit when you loop over it, call `len()` or `list()` on it, or print it. Reading a related object on each row can add one query per row. `explain()` returns the database's plan for the query.",
   "ex": "`q = Order.objects.filter(total__gt=100)` runs nothing; `for o in q:` runs one SELECT.",
   "vs": "A model is the class for a table; a QuerySet is a query over its rows.",
   "test": "Ask when Django actually runs the SQL, or why a loop made hundreds of queries.",
   "see": [
    "n-plus-1-query",
    "explain"
   ],
   "topics": [
    "databases",
    "python"
   ],
   "roles": [
    "solutions",
    "support",
    "data-ai"
   ],
   "imp": {
    "solutions": "more",
    "support": "more",
    "data-ai": "more"
   },
   "from": [
    "gaps-infra-2026-12-23:queryset"
   ]
  },
  {
   "id": "select-related",
   "term": "select_related and prefetch_related",
   "full": "",
   "topic": "databases",
   "match": [
    "select_related",
    "prefetch_related"
   ],
   "local": false,
   "short": "Two Django QuerySet methods that load related rows up front, so a loop does not run one query per row.",
   "more": "`select_related(\"customer\")` follows a foreign key or one-to-one in the same query, with a SQL join. `prefetch_related(\"tags\")` runs one more query per relation and joins the results in Python, so it also handles many-to-many and reverse relations. In DRF, put them in the viewset's queryset, because the serializer walks the relations.",
   "ex": "100 orders that show `customer.name`: 101 queries without `select_related`, 1 with it.",
   "vs": "An index makes one query faster; these cut the number of queries.",
   "test": "Ask how to fix an N+1 in Django, or which method fits a many-to-many field.",
   "see": [
    "n-plus-1-query",
    "db-index"
   ],
   "topics": [
    "databases",
    "python"
   ],
   "roles": [
    "solutions",
    "support",
    "data-ai"
   ],
   "imp": {
    "solutions": "more",
    "support": "more",
    "data-ai": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:select-related"
   ]
  },
  {
   "id": "data-migration",
   "term": "Data migration",
   "full": "",
   "topic": "databases",
   "match": [
    "data migration",
    "data migrations",
    "runpython"
   ],
   "local": true,
   "short": "A migration that changes rows instead of the schema, such as filling a new column for old records.",
   "more": "In Django, start an empty file with `python manage.py makemigrations --empty orders` and add a `RunPython` operation. Its function gets historical models: `apps.get_model(\"orders\", \"Order\")` is the model as it was at that migration. Give a reverse function, or `RunPython.noop`, or the migration cannot be unapplied. On PostgreSQL, keep schema changes and `RunPython` in separate migrations.",
   "ex": "0002 adds a `status` column; 0003 sets `status` to `open` on every older order.",
   "vs": "A schema migration changes tables and columns; a data migration changes the rows in them.",
   "test": "Ask how to fill a new column for old rows, or why a data migration should not import the model.",
   "see": [
    "db-migration",
    "backfill"
   ],
   "topics": [
    "databases",
    "python",
    "deploy"
   ],
   "roles": [
    "solutions",
    "support",
    "data-ai"
   ],
   "imp": {
    "solutions": "more",
    "support": "less",
    "data-ai": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:data-migration"
   ]
  },
  {
   "id": "drf-serializer",
   "term": "Serializer (Django REST framework)",
   "full": "",
   "topic": "api",
   "match": [
    "serializer",
    "serializers",
    "ModelSerializer"
   ],
   "local": true,
   "short": "A DRF class that turns model instances into JSON and checks incoming JSON before it is saved.",
   "more": "A `ModelSerializer` builds its fields and validators from the model and has default `create()` and `update()`. `is_valid()` runs the checks; with `raise_exception=True`, errors become a 400 that lists each field's problem. A field with `source=\"customer.name\"` reads through a relation, which is where N+1 queries start.",
   "ex": "`OrderSerializer(order).data` gives a dict ready for JSON; `OrderSerializer(data=request.data)` checks input.",
   "vs": "DRF's docs compare serializers to Django's `Form` and `ModelForm`, which do the same job for HTML forms.",
   "test": "Ask where an API checks its input, or why a list endpoint got slow after a field was added.",
   "see": [
    "http-400",
    "rest-api"
   ],
   "topics": [
    "api",
    "python"
   ],
   "roles": [
    "solutions",
    "support",
    "data-ai"
   ],
   "imp": {
    "solutions": "more",
    "support": "less",
    "data-ai": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:drf-serializer"
   ]
  },
  {
   "id": "celery",
   "term": "Celery",
   "full": "",
   "topic": "python",
   "match": [
    "celery",
    "celery beat",
    "celery worker",
    "acks_late"
   ],
   "local": false,
   "short": "A Python task queue: the app sends task messages to a broker, and separate worker processes run them.",
   "more": "Brokers include RabbitMQ, Redis and Amazon SQS. Workers start with `celery -A proj worker`, and one `celery -A proj beat` process sends scheduled tasks. Tasks can retry with `autoretry_for` and `retry_backoff`. With `acks_late=True`, a task lost when the whole worker crashes runs again, so tasks should be idempotent.",
   "ex": "A daily rollup on `crontab(hour=7, minute=30)` that replaces that day's totals, so a second run changes nothing.",
   "vs": "cron runs a command on one machine; beat puts a task on a queue that any worker can take.",
   "test": "Ask what happens when a worker crashes in the middle of a task, or why a scheduled job ran twice.",
   "see": [
    "message-queue",
    "at-least-once",
    "pipe-idempotency",
    "cron",
    "exponential-backoff"
   ],
   "topics": [
    "python",
    "pipelines"
   ],
   "roles": [
    "solutions",
    "support",
    "data-ai"
   ],
   "imp": {
    "solutions": "more",
    "support": "less",
    "data-ai": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:celery"
   ]
  },
  {
   "id": "openapi",
   "term": "OpenAPI",
   "full": "OpenAPI Specification",
   "topic": "api",
   "match": [
    "OpenAPI",
    "OpenAPI schema",
    "OpenAPI spec",
    "drf-spectacular",
    "openapi-typescript"
   ],
   "local": false,
   "short": "A standard format, in YAML or JSON, that describes an HTTP API: its paths, parameters, request bodies and responses.",
   "more": "The latest version is 3.2.1 (September 2026). Tools read the file to make docs pages, clients and types. drf-spectacular generates it from DRF views and serializers, and openapi-typescript turns an OpenAPI 3.0 or 3.1 file into TypeScript types, so a renamed field becomes a compile error in the frontend.",
   "ex": "`python manage.py spectacular --file schema.yml`, then `npx openapi-typescript schema.yml -o src/api/schema.d.ts`.",
   "vs": "A JSON Schema describes one data shape; an OpenAPI file describes a whole API and uses schemas for its bodies.",
   "test": "Ask how the frontend team learns that the API changed, or how to generate a typed client.",
   "see": [
    "rest-api",
    "content-type"
   ],
   "topics": [
    "api",
    "web"
   ],
   "roles": [
    "solutions",
    "support",
    "data-ai"
   ],
   "imp": {
    "solutions": "more",
    "support": "less",
    "data-ai": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:openapi"
   ]
  },
  {
   "id": "joiner-mover-leaver",
   "term": "Joiner, mover, leaver",
   "full": "JML",
   "topic": "itsupport",
   "match": [
    "joiner, mover, leaver",
    "joiners, movers and leavers",
    "joiner-mover-leaver",
    "JML"
   ],
   "local": false,
   "short": "The three events that change a person's access: joining, moving to another job, and leaving.",
   "more": "HR records each event with an effective date, and the identity provider turns it into account changes in every app. A joiner gets an account and birthright access, a mover gets new access and loses the old, and a leaver is disabled, then removed. Microsoft's guide to HR provisioning uses the same three words.",
   "ex": "Workday marks a worker terminated at 17:00; Entra disables the AD account, and provisioned apps deactivate the user within a cycle.",
   "vs": "Onboarding and offboarding are the joiner and leaver ends of it; JML adds the mover, the event most often missed.",
   "test": "They ask what happens to old access when someone changes teams.",
   "see": [
    "scim",
    "system-of-record",
    "entra-connect",
    "revoke-sessions"
   ],
   "topics": [
    "itsupport",
    "api"
   ],
   "roles": [
    "support",
    "devops",
    "solutions",
    "data-ai",
    "analyst",
    "pm"
   ],
   "imp": {
    "support": "more",
    "devops": "more",
    "solutions": "more",
    "data-ai": "more",
    "analyst": "less",
    "pm": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:joiner-mover-leaver"
   ]
  },
  {
   "id": "hr-driven-provisioning",
   "term": "HR-driven provisioning",
   "full": "",
   "topic": "itsupport",
   "match": [
    "HR-driven provisioning",
    "inbound provisioning",
    "HR provisioning"
   ],
   "local": false,
   "short": "Accounts created, changed and disabled from the HR system's records instead of by hand.",
   "more": "A provisioning service reads hires, changes and terminations from the HR system (Workday, SuccessFactors, or any system of record through an API), matches each worker to an account by employee ID, and writes the change to Active Directory or Entra ID. From there, app provisioning passes it on. As of December 2026, Entra needs a P1 license or higher for each user it brings in this way.",
   "ex": "A Workday hire starting 2027-01-04 creates a disabled AD account a week early, and the new email address is written back to Workday.",
   "vs": "SCIM provisioning goes outbound, from the identity provider to apps; HR-driven provisioning comes inbound, from HR to the identity provider.",
   "test": "They ask where accounts come from, and which key links an HR record to an account.",
   "see": [
    "scim",
    "system-of-record",
    "entra-connect",
    "active-directory"
   ],
   "topics": [
    "itsupport",
    "api"
   ],
   "roles": [
    "solutions",
    "data-ai",
    "support",
    "analyst"
   ],
   "imp": {
    "solutions": "more",
    "data-ai": "more",
    "support": "less",
    "analyst": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:hr-driven-provisioning"
   ]
  },
  {
   "id": "birthright-access",
   "term": "Birthright access",
   "full": "",
   "topic": "itsupport",
   "match": [
    "birthright access",
    "birthright"
   ],
   "local": true,
   "short": "The access everyone in a job, department or location gets automatically on day one.",
   "more": "It is granted by rule from HR attributes, so nobody files a request for email, chat or the team's shared drive. In Entra, an access package with an automatic assignment policy adds and removes it as the attributes change, much like a dynamic group. Anything beyond it should be a request with an approver.",
   "ex": "The rule `(user.department -eq \"Sales\")` gives every Sales hire the CRM and the sales channel; a person who moves out of Sales loses them.",
   "vs": "Requested access is asked for and approved person by person; birthright access needs no request and goes away when the attribute changes.",
   "test": "They ask how a new hire gets the right access on day one without twenty tickets.",
   "see": [
    "role-based-access",
    "ad-security-group"
   ],
   "topics": [
    "itsupport"
   ],
   "roles": [
    "support",
    "solutions",
    "data-ai"
   ],
   "imp": {
    "support": "more",
    "solutions": "more",
    "data-ai": "more"
   },
   "from": [
    "gaps-infra-2026-12-23:birthright-access"
   ]
  },
  {
   "id": "access-review",
   "term": "Access review",
   "full": "",
   "topic": "itsupport",
   "match": [
    "access review",
    "access reviews",
    "access certification",
    "access certifications",
    "user access review",
    "user access reviews"
   ],
   "local": false,
   "short": "A periodic check in which owners or managers confirm or remove each person's access to a group or app.",
   "more": "A review has a scope, reviewers, a duration and a repeat schedule. Reviewers approve or deny each user, and the results are applied at the end, by hand or automatically. The decisions and their dates are audit evidence; NIST SP 800-53 AC-2 j asks for account reviews at a set frequency.",
   "ex": "Each quarter, managers review who can open the payroll app; denied users are removed when the review ends.",
   "vs": "An audit log records what people did; an access review checks what they are still allowed to do.",
   "test": "They ask what happens when a reviewer does not answer.",
   "see": [
    "audit-log",
    "soc-2-report",
    "role-based-access"
   ],
   "topics": [
    "itsupport"
   ],
   "roles": [
    "devops",
    "support",
    "pm"
   ],
   "imp": {
    "devops": "more",
    "support": "less",
    "pm": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:access-review"
   ]
  },
  {
   "id": "privilege-creep",
   "term": "Privilege creep",
   "full": "",
   "topic": "itsupport",
   "match": [
    "privilege creep",
    "access creep",
    "permission creep"
   ],
   "local": false,
   "short": "The slow build-up of access a person no longer needs, usually from job changes that added access but never removed any.",
   "more": "Each move adds the new team's access. If the old access is not removed, a long-serving employee ends up with the rights of several jobs. Removing old access at each transfer (NIST SP 800-53 PS-5) and reviewing privileges on a schedule (AC-6(7)) are the fixes.",
   "ex": "An engineer who moved from support to the platform team two years ago can still edit customer billing records.",
   "vs": "Scope creep is a project growing beyond its plan; privilege creep is one person's access growing beyond their job.",
   "test": "They ask what should happen to old access when someone moves teams.",
   "see": [
    "least-privilege-agent",
    "role-based-access",
    "scope-creep"
   ],
   "topics": [
    "itsupport"
   ],
   "roles": [
    "support",
    "devops",
    "solutions",
    "data-ai"
   ],
   "imp": {
    "support": "more",
    "devops": "more",
    "solutions": "more",
    "data-ai": "more"
   },
   "from": [
    "gaps-infra-2026-12-23:privilege-creep"
   ]
  },
  {
   "id": "orphaned-account",
   "term": "Orphaned account",
   "full": "",
   "topic": "itsupport",
   "match": [
    "orphaned account",
    "orphaned accounts",
    "orphan account",
    "orphan accounts"
   ],
   "local": false,
   "short": "An account that still works although its owner has left or nobody owns it.",
   "more": "It happens when an app sits outside the HR and identity flow, when a leaver's account in an app without single sign-on is never closed, or when a service account's owner leaves. NIST SP 800-53 AC-2(3) asks you to disable accounts that are no longer associated with a user.",
   "ex": "A former contractor's admin login to an old reporting tool still works a year later, because the tool keeps its own user list.",
   "vs": "A disabled account is kept on purpose, for handover or a rehire; an orphaned account is active by accident.",
   "test": "They ask how you would find accounts that HR does not know about.",
   "see": [
    "audit-log",
    "revoke-sessions"
   ],
   "topics": [
    "itsupport"
   ],
   "roles": [
    "support",
    "devops",
    "pm"
   ],
   "imp": {
    "support": "more",
    "devops": "more",
    "pm": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:orphaned-account"
   ]
  },
  {
   "id": "separation-of-duties",
   "term": "Separation of duties",
   "full": "SoD",
   "topic": "itsupport",
   "match": [
    "separation of duties",
    "segregation of duties"
   ],
   "local": false,
   "short": "Splitting a sensitive task between people so that no one person can do it alone, such as requesting and approving their own access.",
   "more": "NIST SP 800-53 AC-5 asks you to write down which duties must be split and to set access to match. In access work it means the requester is never the approver, and the person who grants access does not also review it. A common finance example: the person who creates a vendor should not also pay it.",
   "ex": "An engineer requests admin access to production; the service owner approves it, and the request tool does not let the engineer approve their own request.",
   "vs": "Least privilege limits how much access one person has; separation of duties limits which combinations one person may hold.",
   "test": "They ask who should approve an access request, or what goes wrong when one admin can both grant and review access.",
   "see": [
    "least-privilege-agent",
    "cab",
    "role-based-access"
   ],
   "topics": [
    "itsupport"
   ],
   "roles": [
    "pm",
    "devops",
    "solutions",
    "support"
   ],
   "imp": {
    "pm": "less",
    "devops": "less",
    "solutions": "less",
    "support": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:separation-of-duties"
   ]
  },
  {
   "id": "rke2",
   "term": "RKE2",
   "full": "",
   "topic": "k8s",
   "match": [
    "RKE2"
   ],
   "local": false,
   "short": "SUSE Rancher's Kubernetes distribution that you install and run on machines you manage.",
   "more": "One binary runs as `rke2-server` on control plane nodes, with the control plane as static pods and an embedded etcd, or as `rke2-agent` on workers. Its container runtime is containerd. Your team owns etcd snapshots, certificates and upgrades.",
   "ex": "Alarm.com's DevOps posting runs workloads on RKE2 and on AKS.",
   "vs": "AKS is managed: Azure runs the control plane and etcd. RKE2 leaves all of that to you.",
   "test": "Asked who backs up etcd on RKE2, and how you would restore it.",
   "see": [
    "k8s-control-plane",
    "kubelet",
    "rancher"
   ],
   "topics": [
    "k8s"
   ],
   "roles": [
    "devops",
    "support"
   ],
   "imp": {
    "devops": "more",
    "support": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:rke2"
   ]
  },
  {
   "id": "rancher",
   "term": "Rancher",
   "full": "",
   "topic": "k8s",
   "match": [
    "rancher",
    "rancher manager"
   ],
   "local": true,
   "short": "A management tool from SUSE that creates, imports and governs many Kubernetes clusters from one place.",
   "more": "Rancher can create clusters through a hosted provider or on nodes it provisions, import existing ones, and give one place for sign-in, RBAC, monitoring, a Helm app catalog and Fleet for GitOps. It is separate from RKE2: RKE2 is a cluster, Rancher manages clusters.",
   "ex": "A platform team creates RKE2 clusters from Rancher and imports an existing cluster, so one RBAC setup covers both.",
   "vs": "RKE2 is the Kubernetes distribution; Rancher is the manager that can run on top of it and look after other clusters too.",
   "test": "Asked what Rancher adds if you already run RKE2.",
   "see": [
    "rke2",
    "k8s-rbac",
    "gitops"
   ],
   "topics": [
    "k8s"
   ],
   "roles": [
    "devops"
   ],
   "imp": {
    "devops": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:rancher"
   ]
  },
  {
   "id": "crossplane",
   "term": "Crossplane",
   "full": "",
   "topic": "iac",
   "match": [
    "crossplane"
   ],
   "local": false,
   "short": "A control plane framework for platform engineering: Kubernetes controllers that build cloud resources from your own APIs and keep them matching.",
   "more": "A platform team defines an API with an XRD and maps it to managed resources with a Composition. Crossplane's controllers then reconcile the outside system to match, again and again, not only when someone runs a command.",
   "ex": "Appian is moving its customer VPN service onto Stratus, a platform built on Crossplane and Kubernetes.",
   "vs": "Terraform keeps a state file and changes resources when you run apply. Crossplane keeps the desired state in Kubernetes objects and reconciles all the time.",
   "test": "Asked how a request for a bucket becomes a real bucket, and what happens if someone changes it by hand.",
   "see": [
    "composite-resource-definition",
    "crossplane-composition",
    "reconcile-loop",
    "k8s-operator"
   ],
   "topics": [
    "iac",
    "k8s"
   ],
   "roles": [
    "data-ai",
    "devops"
   ],
   "imp": {
    "data-ai": "more",
    "devops": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:crossplane"
   ]
  },
  {
   "id": "composite-resource-definition",
   "term": "XRD (CompositeResourceDefinition)",
   "full": "CompositeResourceDefinition",
   "topic": "iac",
   "match": [
    "XRD",
    "XRDs",
    "CompositeResourceDefinition",
    "CompositeResourceDefinitions"
   ],
   "local": false,
   "short": "The Crossplane object that defines a new API, such as `AcmeBucket`, for a platform's users.",
   "more": "An XRD names the new kind and its fields, and Crossplane creates the matching CRD so the API server accepts the new objects. In Crossplane v2 its API is `apiextensions.crossplane.io/v2`, and the composite resources it defines are namespaced by default.",
   "ex": "An XRD named `mydatabases.example.org` lets a team ask for a database without knowing the cloud details.",
   "vs": "A CRD is plain Kubernetes and needs your own controller. An XRD makes a CRD whose controller Crossplane provides, driven by a Composition.",
   "test": "Asked what you wrote first when you built a self-service API on Crossplane.",
   "see": [
    "crossplane",
    "crossplane-composition",
    "custom-resource-definition"
   ],
   "topics": [
    "iac",
    "k8s"
   ],
   "roles": [
    "data-ai",
    "devops"
   ],
   "imp": {
    "data-ai": "more",
    "devops": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:composite-resource-definition"
   ]
  },
  {
   "id": "crossplane-composition",
   "term": "Composition (Crossplane)",
   "full": "",
   "topic": "iac",
   "match": [
    "Crossplane composition",
    "Crossplane compositions",
    "composition function",
    "composition functions"
   ],
   "local": false,
   "short": "The Crossplane template that says which resources to create for each composite resource.",
   "more": "In v2 a Composition is a pipeline (`mode: Pipeline`) of steps, each calling a function such as `function-patch-and-transform`. Each function receives the desired state, adds or changes resources and passes it on; Crossplane applies the final desired state with server-side apply.",
   "ex": "A Composition for `AcmeBucket` creates an S3 `Bucket` managed resource in `us-east-2`.",
   "vs": "The XRD defines what users may ask for. The Composition defines what gets built when they ask.",
   "test": "Asked why a resource disappeared after you changed one function in a pipeline.",
   "see": [
    "crossplane",
    "composite-resource-definition"
   ],
   "topics": [
    "iac",
    "k8s"
   ],
   "roles": [
    "data-ai",
    "devops"
   ],
   "imp": {
    "data-ai": "more",
    "devops": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:crossplane-composition"
   ]
  },
  {
   "id": "custom-resource-definition",
   "term": "CRD (CustomResourceDefinition)",
   "full": "CustomResourceDefinition",
   "topic": "k8s",
   "match": [
    "CRD",
    "CRDs",
    "CustomResourceDefinition",
    "CustomResourceDefinitions",
    "custom resource definition",
    "custom resource definitions",
    "custom resource",
    "custom resources"
   ],
   "local": true,
   "short": "A Kubernetes object that adds a new resource type to the API, which the API server then stores and serves like a built-in one.",
   "more": "After you create a CRD, you can `kubectl apply` objects of the new kind, checked against its OpenAPI v3 schema. A CRD alone only stores data; a controller watching the new kind gives it behavior. The status subresource lets the user write the spec and the controller write the status.",
   "ex": "Kubebuilder's quick start creates a `Guestbook` kind in the group `webapp`, version `v1`, and `make install` puts its CRD into the cluster.",
   "vs": "A CRD adds the type; a controller adds the behavior. Together they make an operator.",
   "test": "Asked what happens to your custom objects if the controller is not running.",
   "see": [
    "k8s-operator",
    "reconcile-loop",
    "k8s-control-plane"
   ],
   "topics": [
    "k8s"
   ],
   "roles": [
    "devops",
    "data-ai"
   ],
   "imp": {
    "devops": "less",
    "data-ai": "more"
   },
   "from": [
    "gaps-infra-2026-12-23:custom-resource-definition"
   ]
  },
  {
   "id": "reconcile-loop",
   "term": "Reconcile loop",
   "full": "",
   "topic": "k8s",
   "match": [
    "reconcile loop",
    "reconcile loops",
    "reconciliation loop",
    "reconciler",
    "control loop",
    "control loops"
   ],
   "local": true,
   "short": "The function a Kubernetes controller runs again and again to move the actual state toward the desired state in an object's spec.",
   "more": "In controller-runtime, Reconcile receives only the object's name and namespace. It reads the object and the real world, acts, and writes the status. An error makes it run again with exponential backoff, and `RequeueAfter` schedules another look. It must be idempotent, because it runs many times for one change.",
   "ex": "A reconcile for a `Database` object checks whether the cloud database exists, creates it only if it does not, and sets a Ready condition once it answers.",
   "vs": "An event handler reacts to one change. A reconcile loop ignores what changed and compares the whole desired state with the whole actual state.",
   "test": "Asked what happens if your reconcile stops halfway through, and how the next run recovers.",
   "see": [
    "k8s-operator",
    "custom-resource-definition",
    "crossplane"
   ],
   "topics": [
    "k8s"
   ],
   "roles": [
    "data-ai",
    "devops"
   ],
   "imp": {
    "data-ai": "more",
    "devops": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:reconcile-loop"
   ]
  },
  {
   "id": "support-bundle",
   "term": "Support bundle",
   "full": "",
   "topic": "support",
   "match": [
    "support bundle",
    "support bundles",
    "kubectl support-bundle"
   ],
   "local": false,
   "short": "An archive of a system's state, settings and logs that a customer collects and sends to the vendor's support team.",
   "more": "For Kubernetes products, the Troubleshoot plugin (`kubectl support-bundle`) runs collectors from a spec the vendor publishes: cluster version, nodes, pods, events, logs and product commands. Redactors hide the secrets they recognize, but not every kind, so check before sharing.",
   "ex": "CircleCI server's bundle adds `nomad-status`, RabbitMQ queue lists and disk use on its data volumes.",
   "vs": "`kubectl cluster-info dump` is built into kubectl and covers less; a support bundle is shaped by the vendor for its own product.",
   "test": "Asked what you open first in a bundle from an install whose pods keep restarting.",
   "see": [
    "crashloopbackoff",
    "log-redaction",
    "troubleshoot"
   ],
   "topics": [
    "support",
    "k8s"
   ],
   "roles": [
    "support",
    "devops"
   ],
   "imp": {
    "support": "more",
    "devops": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:support-bundle"
   ]
  },
  {
   "id": "span",
   "term": "Span",
   "full": "",
   "topic": "obs",
   "match": [
    "span",
    "spans",
    "root span",
    "child span"
   ],
   "local": true,
   "short": "One timed step of a request: a name, a start and end time, attributes, events and a status.",
   "more": "Every span carries its trace ID and its parent's span ID, so a backend can draw the tree. Its kind says what it is: SERVER for a request received, CLIENT for a call made, INTERNAL for a local step, PRODUCER and CONSUMER for queued work. The first span, with no parent, is the root span.",
   "ex": "`POST /checkout` (SERVER) has the children `charge_card` (INTERNAL) and the call to the payment provider (CLIENT).",
   "vs": "A trace is the whole tree for one request; a span is one node in it.",
   "test": "Asked what you'd put on a span, name the IDs you will search by as attributes, the failure as Error status with the exception, and the right kind.",
   "see": [
    "trace",
    "opentelemetry"
   ],
   "topics": [
    "obs",
    "sre"
   ],
   "roles": [
    "solutions",
    "devops",
    "support",
    "data-ai"
   ],
   "imp": {
    "solutions": "more",
    "devops": "less",
    "support": "less",
    "data-ai": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:span"
   ]
  },
  {
   "id": "context-propagation",
   "term": "Context propagation",
   "full": "",
   "topic": "obs",
   "match": [
    "context propagation",
    "traceparent",
    "trace context"
   ],
   "local": false,
   "short": "Passing the trace ID and the parent span ID from one service to the next, so both join one trace.",
   "more": "OpenTelemetry's default propagators are W3C Trace Context and baggage. The `traceparent` header holds a version, the 32-hex-digit trace ID, the 16-hex-digit parent span ID and flags, whose last bit says the caller sampled the trace. Instrumented frameworks and HTTP clients inject and extract it for you.",
   "ex": "`traceparent: 00-4bf92f3577b34da6a3ce929d0e0e4736-00f067aa0ba902b7-01` means version 00, that trace ID, that parent span, sampled.",
   "vs": "Baggage travels the same way but carries your own key and value pairs, not the trace's identity.",
   "test": "Asked why a trace breaks at a service boundary, say that `traceparent` didn't reach the next service, and check the request headers it received.",
   "see": [
    "trace",
    "span"
   ],
   "topics": [
    "obs",
    "sre"
   ],
   "roles": [
    "solutions",
    "devops",
    "data-ai"
   ],
   "imp": {
    "solutions": "more",
    "devops": "less",
    "data-ai": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:context-propagation"
   ]
  },
  {
   "id": "semantic-conventions",
   "term": "Semantic conventions",
   "full": "OpenTelemetry semantic conventions (semconv)",
   "topic": "obs",
   "match": [
    "semantic conventions",
    "semconv"
   ],
   "local": false,
   "short": "OpenTelemetry's agreed names for attributes, spans and metrics, such as `http.request.method`.",
   "more": "Shared names let one query or board work across services and tools. The HTTP names are stable: `http.method` became `http.request.method`, `http.status_code` became `http.response.status_code` and `http.url` became `url.full`. Your own attributes take a reverse domain or your app's name as a prefix, so a future standard name can't clash.",
   "ex": "A board grouped by `http.route` covers every service only if they all send that name.",
   "vs": "Datadog's unified service tagging agrees on three tags (env, service, version); semantic conventions name hundreds of attributes.",
   "test": "Asked where an order ID goes, say an attribute such as `checkout.order_id`, not a name inside `http.`.",
   "see": [
    "opentelemetry",
    "unified-service-tagging"
   ],
   "topics": [
    "obs",
    "sre"
   ],
   "roles": [
    "solutions",
    "devops",
    "data-ai"
   ],
   "imp": {
    "solutions": "more",
    "devops": "less",
    "data-ai": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:semantic-conventions"
   ]
  },
  {
   "id": "sample-rate",
   "term": "Sample rate",
   "full": "",
   "topic": "obs",
   "match": [
    "sample rate",
    "samplerate"
   ],
   "local": true,
   "short": "The N in keeping 1 of every N events; the backend multiplies by it to get the real counts back.",
   "more": "Honeycomb reads a `SampleRate` field on each event: an event with rate 10 stands for 10 in COUNT, SUM, averages and percentiles, while COUNT_DISTINCT is not corrected. Refinery sets it automatically for its dynamic samplers. With head sampling in the SDK, you set it as a resource attribute.",
   "ex": "Two kept traces with `SampleRate` 10 show as a COUNT of 20.",
   "vs": "A sampling ratio is the share kept (0.1); the sample rate is its inverse (10).",
   "test": "Asked why a sampled dashboard still shows the right request count, explain the rate carried on each event.",
   "see": [
    "trace-sampling"
   ],
   "topics": [
    "obs",
    "sre"
   ],
   "roles": [
    "solutions",
    "devops"
   ],
   "imp": {
    "solutions": "more",
    "devops": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:sample-rate"
   ]
  },
  {
   "id": "dynamic-sampling",
   "term": "Dynamic sampling",
   "full": "",
   "topic": "obs",
   "match": [
    "dynamic sampling",
    "dynamic sampler",
    "dynamic samplers"
   ],
   "local": false,
   "short": "Sampling that keeps more of what is rare and less of what is common, judged by the values of fields you choose.",
   "more": "The sampler builds a key from fields such as route and status code. Busy keys get high sample rates and rare keys low ones, and a key never seen before starts at rate 1. Honeycomb warns against fields with many values, such as `k8s.pod.id`.",
   "ex": "Health checks, thousands a minute, are kept rarely; a rare `POST /refunds` with status 500 is kept almost every time.",
   "vs": "A fixed ratio keeps the same share of everything, so rare errors stay rare in the sample.",
   "test": "Asked which fields to sample on, name a few that describe the outcome and have few values: route, method, status code.",
   "see": [
    "trace-sampling",
    "sample-rate"
   ],
   "topics": [
    "obs",
    "sre"
   ],
   "roles": [
    "solutions",
    "devops"
   ],
   "imp": {
    "solutions": "more",
    "devops": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:dynamic-sampling"
   ]
  },
  {
   "id": "refinery",
   "term": "Refinery",
   "full": "Honeycomb Refinery",
   "topic": "obs",
   "match": [
    "refinery"
   ],
   "local": true,
   "short": "Honeycomb's tail-based sampling proxy: it gathers the spans of a trace, then keeps or drops the whole trace.",
   "more": "Its samplers are deterministic, rules-based, dynamic and throughput-based. Rules are read in order and the first match wins, so keep-errors rules go above the rule that samples the rest. As of December 2026 the newest release is 3.5.1 (November 23, 2026).",
   "ex": "A rule keeps every trace with a status code of 500 or more at `SampleRate: 1`; the last rule hands the rest to an `EMADynamicSampler` with `GoalSampleRate: 20`.",
   "vs": "The Collector's tail sampling processor does a similar job inside the OpenTelemetry Collector; Refinery is Honeycomb's own service in front of Honeycomb.",
   "test": "Asked when you'd use it, say: when every error and slow trace must be kept, but keeping everything else costs too much.",
   "see": [
    "trace-sampling",
    "sample-rate",
    "dynamic-sampling"
   ],
   "topics": [
    "obs",
    "sre"
   ],
   "roles": [
    "solutions"
   ],
   "imp": {
    "solutions": "more"
   },
   "from": [
    "gaps-infra-2026-12-23:refinery"
   ]
  },
  {
   "id": "bubbleup",
   "term": "BubbleUp",
   "full": "Honeycomb BubbleUp",
   "topic": "obs",
   "match": [
    "BubbleUp"
   ],
   "local": false,
   "short": "A Honeycomb tool that compares the events you select on a chart with all the others and shows which field values differ.",
   "more": "You draw a box around outliers on a heatmap, such as the slowest requests. BubbleUp draws a chart for each field, with the selection in yellow and the baseline (everything outside the box) in blue, so the field that sets the outliers apart stands out.",
   "ex": "Box the slow band on a `duration_ms` heatmap, and BubbleUp shows that most of it comes from one endpoint.",
   "vs": "GROUP BY splits results by a field you already suspect; BubbleUp checks every field for you.",
   "test": "Asked how you'd find why some requests are slow, describe boxing them on a heatmap and reading the fields BubbleUp puts first.",
   "see": [
    "trace"
   ],
   "topics": [
    "obs",
    "sre"
   ],
   "roles": [
    "solutions"
   ],
   "imp": {
    "solutions": "more"
   },
   "from": [
    "gaps-infra-2026-12-23:bubbleup"
   ]
  },
  {
   "id": "datadog-facet",
   "term": "Facet (Datadog)",
   "full": "",
   "topic": "obs",
   "match": [
    "facet",
    "facets"
   ],
   "local": true,
   "short": "A log tag or attribute that Datadog indexes for filtering and grouping; a numeric one is called a measure.",
   "more": "You can search any attribute without a facet, but numeric comparisons and ranges, such as `@http.response_time:>100`, need one. A new facet fills only for logs that arrive after you create it, so make it before the incident, not during.",
   "ex": "Make `@http.status_code` a measure, then search `@http.status_code:[500 TO 599]` and group the result by `service`.",
   "vs": "A tag such as `env:prod` describes where the data came from; an attribute is a field inside the log; a facet is either one, marked for search.",
   "test": "Asked why a range search on a field finds nothing, say it needs a facet, and that only new logs fill it.",
   "see": [
    "datadog-agent",
    "unified-service-tagging",
    "structured-log"
   ],
   "topics": [
    "obs",
    "sre"
   ],
   "roles": [
    "support",
    "devops"
   ],
   "imp": {
    "support": "more",
    "devops": "more"
   },
   "from": [
    "gaps-infra-2026-12-23:datadog-facet"
   ]
  },
  {
   "id": "dql",
   "term": "DQL",
   "full": "Dynatrace Query Language",
   "topic": "obs",
   "match": [
    "DQL",
    "Dynatrace Query Language"
   ],
   "local": false,
   "short": "Dynatrace's query language for the logs, spans and other data kept in its Grail store.",
   "more": "A query starts with `fetch` and pipes the result through commands such as `filter`, `parse`, `fieldsAdd`, `summarize`, `sort` and `limit`.",
   "ex": "`fetch spans | filter request.is_root_span == true | filter request.is_failed == true | limit 100` lists failed requests.",
   "vs": "Datadog's log search is a filter typed in a search box; DQL is a pipeline that can parse, group and count.",
   "test": "Asked to count errors by status code, describe `fetch logs`, a `parse` into a number, a `filter`, then `summarize count(), by:{...}`.",
   "see": [],
   "topics": [
    "obs",
    "sre"
   ],
   "roles": [
    "devops",
    "support"
   ],
   "imp": {
    "devops": "less",
    "support": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:dql"
   ]
  },
  {
   "id": "xid-error",
   "term": "Xid error",
   "full": "",
   "topic": "diag",
   "match": [
    "xid",
    "xids",
    "xid error",
    "xid errors"
   ],
   "local": false,
   "short": "An error report from the NVIDIA driver, written to the kernel log with a number that says what kind of fault it was.",
   "more": "Search the log for `NVRM: Xid`; each line has the GPU's PCI address and the Xid number. NVIDIA's Xid catalog gives each number an action, such as `RESTART_APP`, `RESET_GPU` or `CONTACT_SUPPORT`. NVIDIA's Kubernetes device plugin also watches for critical Xids and marks the GPU unhealthy.",
   "ex": "`NVRM: Xid (PCI:0000:5a:00): 79, GPU has fallen off the bus.`",
   "vs": "An ECC count in nvidia-smi is a counter you read; an Xid is an event the driver logs when something happens.",
   "test": "Asked what you do first after seeing Xid 79 on one GPU of a busy node.",
   "see": [
    "ecc",
    "rma",
    "dcgm"
   ],
   "topics": [
    "diag",
    "hardware"
   ],
   "roles": [
    "solutions",
    "support",
    "dc-tech"
   ],
   "imp": {
    "solutions": "more",
    "support": "less",
    "dc-tech": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:xid-error"
   ]
  },
  {
   "id": "dcgm",
   "term": "DCGM",
   "full": "Data Center GPU Manager",
   "topic": "diag",
   "match": [
    "DCGM",
    "dcgmi",
    "Data Center GPU Manager"
   ],
   "local": false,
   "short": "NVIDIA's tools for watching and testing the GPUs in a cluster, used through the `dcgmi` command.",
   "more": "Health watches (`dcgmi health`) are non-invasive and run during jobs: PCIe, memory, InfoROM, thermal and power, NVLink and more. Diagnostics (`dcgmi diag -r 1` to `-r 4`) stress the GPUs and need exclusive access. DCGM Exporter turns its data into metrics for monitoring.",
   "ex": "After a repair, `dcgmi diag -r 3` passes on every GPU before the node returns to service.",
   "vs": "nvidia-smi shows one GPU's state right now; DCGM watches groups of GPUs over time and runs stress tests.",
   "test": "Asked why a diagnostic failed on a node that still had jobs running.",
   "see": [
    "xid-error",
    "ecc"
   ],
   "topics": [
    "diag",
    "hardware"
   ],
   "roles": [
    "solutions",
    "support",
    "dc-tech"
   ],
   "imp": {
    "solutions": "more",
    "support": "less",
    "dc-tech": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:dcgm"
   ]
  },
  {
   "id": "row-remapping",
   "term": "Row remapping",
   "full": "",
   "topic": "diag",
   "match": [
    "row remapping",
    "row remap",
    "row remaps",
    "row remapper",
    "remapped rows",
    "remapping failure"
   ],
   "local": false,
   "short": "How Ampere and newer NVIDIA GPUs move a faulty memory row to a reserved row in the same bank.",
   "more": "A row is remapped after one uncorrectable error or several correctable ones. The remap needs a GPU reset to take effect and then persists. `nvidia-smi -q -d ROW_REMAPPER` shows remaps by cause, a pending remap, and whether a remapping failure occurred; that failure flag, validated by NVIDIA's field diagnostic, meets the RMA criterion.",
   "ex": "Xid 63 records a remap; NVIDIA's action is `RESET_GPU_DEFERRED`, a reset at a convenient time.",
   "vs": "Older GPUs retired whole memory pages, up to 64; row remapping allows up to 512 remaps.",
   "test": "Asked when a GPU with remapped rows needs an RMA.",
   "see": [
    "ecc",
    "rma",
    "hbm",
    "xid-error"
   ],
   "topics": [
    "diag",
    "hardware"
   ],
   "roles": [
    "solutions",
    "dc-tech",
    "support"
   ],
   "imp": {
    "solutions": "more",
    "dc-tech": "less",
    "support": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:row-remapping"
   ]
  },
  {
   "id": "mig",
   "term": "MIG (Multi-Instance GPU)",
   "full": "Multi-Instance GPU",
   "topic": "hardware",
   "match": [
    "MIG",
    "Multi-Instance GPU",
    "MIG instance",
    "MIG instances"
   ],
   "local": true,
   "short": "A way to cut one supported NVIDIA GPU into up to seven isolated GPU instances, each with its own memory and cache path.",
   "more": "Profiles name the slice, such as `1g.10gb` or `3g.40gb` on an H100 80GB. Supported GPUs include A100, A30, H100, H200, B200 and GB200. In Kubernetes, the GPU Operator's MIG manager applies a layout from a node label, and pods ask for `nvidia.com/gpu` (single strategy) or a named slice such as `nvidia.com/mig-1g.10gb` (mixed strategy).",
   "ex": "An H100 80GB split into seven `1g.10gb` instances serves seven small models, each with its own memory.",
   "vs": "Time-slicing lets pods take turns on a whole GPU with no memory or fault isolation; MIG gives fixed, isolated slices.",
   "test": "Asked how you would let two teams share a GPU without one hurting the other.",
   "see": [
    "gpu-time-slicing",
    "gpu-device-plugin"
   ],
   "topics": [
    "hardware",
    "k8s"
   ],
   "roles": [
    "data-ai",
    "devops",
    "solutions"
   ],
   "imp": {
    "data-ai": "more",
    "devops": "less",
    "solutions": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:mig"
   ]
  },
  {
   "id": "gpu-time-slicing",
   "term": "GPU time-slicing",
   "full": "",
   "topic": "k8s",
   "match": [
    "time-slicing",
    "GPU time-slicing",
    "time-sliced GPU",
    "time-sliced GPUs"
   ],
   "local": false,
   "short": "A GPU Operator setting that lets several pods take turns on one GPU, by advertising each GPU several times.",
   "more": "A ConfigMap sets `replicas` for `nvidia.com/gpu`; with 4 replicas, a node with two GPUs advertises eight. There is no memory or fault isolation between replicas, so one pod can use up the memory the others need.",
   "ex": "Four notebook pods share one GPU for light experiments, where an occasional slowdown is fine.",
   "vs": "MIG splits a GPU into isolated slices with their own memory; time-slicing only shares turns.",
   "test": "Asked why a time-sliced pod ran out of GPU memory although it asked for one GPU.",
   "see": [
    "mig",
    "gpu-device-plugin"
   ],
   "topics": [
    "k8s",
    "hardware"
   ],
   "roles": [
    "data-ai",
    "devops"
   ],
   "imp": {
    "data-ai": "more",
    "devops": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:gpu-time-slicing"
   ]
  },
  {
   "id": "gpu-device-plugin",
   "term": "Device plugin (GPU)",
   "full": "",
   "topic": "k8s",
   "match": [
    "device plugin",
    "device plugins",
    "nvidia device plugin",
    "nvidia.com/gpu"
   ],
   "local": false,
   "short": "A kubelet add-on that tells Kubernetes which special devices a node has, such as GPUs as `nvidia.com/gpu`.",
   "more": "The plugin registers with the kubelet and advertises the devices as an extended resource. Extended resources are whole numbers and cannot be overcommitted, so a pod gets whole GPUs, set in `limits`. NVIDIA's plugin also watches for critical Xids and marks a GPU unhealthy, which takes it out of the node's Allocatable count.",
   "ex": "An 8-GPU node shows `nvidia.com/gpu: 7` after the plugin marked one GPU unhealthy.",
   "vs": "DRA (dynamic resource allocation, stable since Kubernetes 1.34) is the newer way to ask for devices, with claims and device classes.",
   "test": "Asked why a node offers fewer GPUs than it has.",
   "see": [
    "taint",
    "kubelet",
    "pending-pod"
   ],
   "topics": [
    "k8s"
   ],
   "roles": [
    "devops",
    "data-ai",
    "solutions"
   ],
   "imp": {
    "devops": "less",
    "data-ai": "less",
    "solutions": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:gpu-device-plugin"
   ]
  },
  {
   "id": "infiniband",
   "term": "InfiniBand",
   "full": "",
   "topic": "netdeep",
   "match": [
    "InfiniBand",
    "NDR400"
   ],
   "local": false,
   "short": "A separate high-speed network, with its own switches and adapters, used to connect GPU servers for training.",
   "more": "In NVIDIA's DGX SuperPOD B200 design, each server has eight 400 Gb/s NDR links into Quantum switches, on a rail-optimized, non-blocking fat tree. It carries RDMA, so servers exchange data memory to memory without going through the remote CPU.",
   "ex": "A 31-server scalable unit uses 8 leaf and 4 spine InfiniBand switches.",
   "vs": "RoCE carries the same kind of RDMA traffic over Ethernet, which is usually set up as lossless, with flow control.",
   "test": "Asked what one flapping compute link does to a training job that spans many servers.",
   "see": [
    "roce"
   ],
   "topics": [
    "netdeep",
    "hardware"
   ],
   "roles": [
    "solutions",
    "pm",
    "dc-tech"
   ],
   "imp": {
    "solutions": "more",
    "pm": "less",
    "dc-tech": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:infiniband"
   ]
  },
  {
   "id": "roce",
   "term": "RoCE (RDMA over Converged Ethernet)",
   "full": "RDMA over Converged Ethernet",
   "topic": "netdeep",
   "match": [
    "RoCE",
    "RoCEv2",
    "RoCE v2",
    "RDMA over Converged Ethernet"
   ],
   "local": false,
   "short": "RDMA carried over Ethernet instead of InfiniBand, used for GPU and storage traffic.",
   "more": "RoCEv2 runs over UDP and can be routed. RoCE is usually run on a lossless network: NVIDIA's guide sets priority flow control (PFC) on every host and switch. NVIDIA's Spectrum-X is an Ethernet platform for AI built on it.",
   "ex": "NVIDIA's GB200 NVL72 SuperPOD uses RoCE for its storage network.",
   "vs": "InfiniBand is a separate fabric built for RDMA; RoCE reuses Ethernet but is usually set up so it does not drop packets.",
   "test": "Asked what you check first when RDMA over Ethernet slows down under load.",
   "see": [
    "infiniband"
   ],
   "topics": [
    "netdeep"
   ],
   "roles": [
    "solutions",
    "pm"
   ],
   "imp": {
    "solutions": "more",
    "pm": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:roce"
   ]
  },
  {
   "id": "json-rpc",
   "term": "JSON-RPC 2.0",
   "full": "JSON remote procedure call, version 2.0",
   "topic": "llm",
   "match": [
    "JSON-RPC",
    "jsonrpc"
   ],
   "local": false,
   "short": "A small standard for calling methods with JSON messages: requests, replies and notifications.",
   "more": "A request has `jsonrpc: \"2.0\"`, an `id`, a `method` and `params`. The reply has the same `id` and either `result` or `error`, with codes such as -32700 (parse error), -32600 (invalid request), -32601 (method not found) and -32602 (invalid params). A notification has no `id`, and the receiver must not reply. MCP uses it for every message.",
   "ex": "`{\"jsonrpc\":\"2.0\",\"id\":2,\"method\":\"tools/list\",...}` gets back `{\"jsonrpc\":\"2.0\",\"id\":2,\"result\":{...}}`.",
   "vs": "REST names resources by URL and uses HTTP methods; JSON-RPC names a method inside the message, so it works over stdio as well as HTTP.",
   "test": "Ask how a client matches a reply to its request, or why a notification gets no answer.",
   "see": [
    "mcp",
    "rest-api"
   ],
   "topics": [
    "llm",
    "api"
   ],
   "roles": [
    "data-ai",
    "solutions",
    "analyst"
   ],
   "imp": {
    "data-ai": "more",
    "solutions": "more",
    "analyst": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:json-rpc"
   ]
  },
  {
   "id": "stdio-transport",
   "term": "stdio transport (MCP)",
   "full": "",
   "topic": "llm",
   "match": [
    "stdio transport",
    "stdio"
   ],
   "local": true,
   "short": "The way a local MCP server talks to its host: the host starts it as a child process and they exchange JSON lines over stdin and stdout.",
   "more": "Each message is one line with no embedded newlines. The server must write nothing to stdout that is not an MCP message; it may log to stderr. To stop it, the host closes stdin, waits, and then sends SIGTERM and SIGKILL if needed. Credentials come from the environment, not from OAuth.",
   "ex": "A stray `print(\"ready\")` makes the client read `ready` as a reply.",
   "vs": "Streamable HTTP serves remote clients over the network; stdio serves one host on the same machine.",
   "test": "Ask why a server's debug print breaks the client, or how a host shuts a server down.",
   "see": [
    "stdout-stderr",
    "mcp",
    "sigterm"
   ],
   "topics": [
    "llm",
    "aitools"
   ],
   "roles": [
    "data-ai",
    "solutions",
    "analyst"
   ],
   "imp": {
    "data-ai": "more",
    "solutions": "more",
    "analyst": "more"
   },
   "from": [
    "gaps-infra-2026-12-23:stdio-transport"
   ]
  },
  {
   "id": "streamable-http",
   "term": "Streamable HTTP (MCP)",
   "full": "",
   "topic": "llm",
   "match": [
    "Streamable HTTP",
    "HTTP+SSE"
   ],
   "local": false,
   "short": "The MCP transport for remote servers: one HTTP endpoint that takes each message as a POST.",
   "more": "It arrived in version 2025-03-26 and replaced the older HTTP+SSE transport. The client sends `MCP-Protocol-Version` and `Mcp-Method` headers, plus `Mcp-Name` when a call names a tool, resource or prompt, and the reply is JSON or an SSE stream. The server must check `Origin`, should bind to 127.0.0.1 when local, and uses OAuth 2.1 for authorization.",
   "ex": "`POST /mcp` with a `tools/call` body and `Accept: application/json, text/event-stream`.",
   "vs": "The HTTP+SSE transport of 2024-11-05 opened with a long-lived GET for the server's messages; Streamable HTTP takes each message as a POST to one endpoint.",
   "test": "Ask how a remote MCP server is reached and secured, or what replaced HTTP+SSE.",
   "see": [
    "mcp",
    "loopback-address",
    "oauth-2"
   ],
   "topics": [
    "llm",
    "aitools"
   ],
   "roles": [
    "data-ai",
    "solutions",
    "analyst"
   ],
   "imp": {
    "data-ai": "more",
    "solutions": "more",
    "analyst": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:streamable-http"
   ]
  },
  {
   "id": "server-discover",
   "term": "server/discover",
   "full": "",
   "topic": "llm",
   "match": [
    "server/discover"
   ],
   "local": false,
   "short": "The MCP request, new in version 2026-07-28, that tells a client which protocol versions and capabilities a server supports.",
   "more": "Every server must answer it. The result has `supportedVersions`, `capabilities`, optional `instructions`, and caching hints (`ttlMs`, `cacheScope`). Over stdio, a client that speaks both eras sends it first: a discovery result or a recognized modern error means a modern server; any other error or a timeout means a legacy server, so the client falls back to `initialize`.",
   "ex": "A reply with `\"supportedVersions\":[\"2026-07-28\"]` and `\"capabilities\":{\"tools\":{}}`.",
   "vs": "The legacy `initialize` handshake agreed on a version once per connection; `server/discover` answers a question and keeps no state.",
   "test": "Ask how a client learns what a server supports when there is no handshake.",
   "see": [
    "mcp"
   ],
   "topics": [
    "llm"
   ],
   "roles": [
    "data-ai",
    "solutions",
    "analyst"
   ],
   "imp": {
    "data-ai": "more",
    "solutions": "less",
    "analyst": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:server-discover"
   ]
  },
  {
   "id": "input-schema",
   "term": "inputSchema (MCP tool)",
   "full": "",
   "topic": "llm",
   "match": [
    "inputSchema",
    "tool input schema"
   ],
   "local": false,
   "short": "The JSON Schema object in an MCP tool's definition that says which arguments the tool takes.",
   "more": "It must be a valid JSON Schema object (dialect 2020-12 by default). A tool with no arguments should use `{\"type\":\"object\",\"additionalProperties\":false}`. List required fields and turn off extra properties so the model cannot invent arguments, and still check the input in your own code: the schema describes, the server enforces. An optional `outputSchema` describes the `structuredContent` of results.",
   "ex": "`{\"type\":\"object\",\"required\":[\"ticket_id\"],\"properties\":{\"ticket_id\":{\"type\":\"string\"}},\"additionalProperties\":false}`.",
   "vs": "A description tells the model when to use a tool; the input schema tells it how to call it.",
   "test": "Ask how a model knows what to pass to a tool, or what the server must still check.",
   "see": [
    "tool-use",
    "mcp",
    "structured-outputs"
   ],
   "topics": [
    "llm",
    "aitools"
   ],
   "roles": [
    "data-ai",
    "solutions",
    "analyst"
   ],
   "imp": {
    "data-ai": "more",
    "solutions": "more",
    "analyst": "more"
   },
   "from": [
    "gaps-infra-2026-12-23:input-schema"
   ]
  },
  {
   "id": "mcp-inspector",
   "term": "MCP Inspector",
   "full": "",
   "topic": "aitools",
   "match": [
    "MCP Inspector"
   ],
   "local": false,
   "short": "The official tool for testing an MCP server by hand or in scripts, without an AI app.",
   "more": "`npx @modelcontextprotocol/inspector` followed by the command that starts your server opens a web UI that lists tools and calls them. `--cli` with `--method tools/list` or `--method tools/call` gives machine-readable output for CI, and `--transport http` reaches a remote server. The Python SDK's `mcp dev` command starts it for you.",
   "ex": "`npx @modelcontextprotocol/inspector --cli python3 ticket_server.py --method tools/list`.",
   "vs": "An AI app decides when to call your tool; the Inspector lets you call it yourself and see the raw reply.",
   "test": "Ask how you checked your server before connecting it to a model.",
   "see": [
    "mcp"
   ],
   "topics": [
    "aitools",
    "llm"
   ],
   "roles": [
    "data-ai",
    "solutions",
    "analyst"
   ],
   "imp": {
    "data-ai": "more",
    "solutions": "more",
    "analyst": "more"
   },
   "from": [
    "gaps-infra-2026-12-23:mcp-inspector"
   ]
  },
  {
   "id": "powershell-remoting",
   "term": "PowerShell remoting",
   "full": "",
   "topic": "itsupport",
   "match": [
    "PowerShell remoting",
    "WinRM",
    "Windows Remote Management",
    "Invoke-Command",
    "Enter-PSSession"
   ],
   "local": false,
   "short": "Running PowerShell commands on other computers, over WinRM by default.",
   "more": "WinRM (Windows Remote Management) is Microsoft's version of the WS-Management standard. `Enter-PSSession` opens an interactive prompt on one computer; `Invoke-Command` runs a script block on many at once and tags each result with `PSComputerName`. Windows Server 2012 and later have it on by default, and PowerShell 7 can also remote over SSH.",
   "ex": "`Invoke-Command -ComputerName (Get-Content C:\\Lists\\web.txt) -ScriptBlock { Get-Service -Name W3SVC }` checks a service on 50 servers, 32 at a time.",
   "vs": "Remote Desktop gives you the whole desktop of one server; remoting runs commands on many servers and returns objects.",
   "test": "They ask how you would check a setting on 200 servers, or why a command fails only when run remotely.",
   "see": [
    "rdp",
    "kerberos",
    "test-netconnection"
   ],
   "topics": [
    "itsupport",
    "scripts"
   ],
   "roles": [
    "devops",
    "solutions",
    "data-ai",
    "support"
   ],
   "imp": {
    "devops": "more",
    "solutions": "more",
    "data-ai": "more",
    "support": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:powershell-remoting"
   ]
  },
  {
   "id": "double-hop",
   "term": "Second hop (double hop)",
   "full": "",
   "topic": "itsupport",
   "match": [
    "double hop",
    "double-hop",
    "second hop",
    "second-hop"
   ],
   "local": false,
   "short": "The access denied you get when a remote session tries to reach a third computer with your credentials.",
   "more": "Your machine to server B is the first hop. When a command on B reaches server C, such as a file share, B cannot pass your credentials on, so C says access denied. Microsoft lists fixes including resource-based Kerberos constrained delegation set on C, passing a credential with `$Using:`, Just Enough Administration, and CredSSP, which it keeps for the most trusted environments.",
   "ex": "`Invoke-Command -ComputerName APP01 -ScriptBlock { Get-ChildItem \\\\FILES01\\share }` fails, while the same `Get-ChildItem` typed on APP01 works.",
   "vs": "Access denied on the first hop is a rights or group problem on B; on the second hop, the same user works when signed in on B directly.",
   "test": "They ask why a script works on the server but not through `Invoke-Command`.",
   "see": [
    "kerberos",
    "smb"
   ],
   "topics": [
    "itsupport",
    "scripts"
   ],
   "roles": [
    "devops",
    "solutions",
    "data-ai"
   ],
   "imp": {
    "devops": "more",
    "solutions": "more",
    "data-ai": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:double-hop"
   ]
  },
  {
   "id": "gmsa",
   "term": "Group managed service account",
   "full": "gMSA",
   "topic": "itsupport",
   "match": [
    "gMSA",
    "gMSAs",
    "group managed service account",
    "group managed service accounts"
   ],
   "local": false,
   "short": "A domain account for services, usable on several servers, whose password Active Directory manages and changes.",
   "more": "The domain controller manages the password and only the hosts you allow can retrieve it, so nobody knows or types it. It changes every 30 days by default. Services, IIS application pools and scheduled tasks can run as one; failover clusters themselves cannot. A KDS root key must exist in the domain first.",
   "ex": "`New-ADServiceAccount -Name svc-report -DNSHostName svc-report.corp.example.com -PrincipalsAllowedToRetrieveManagedPassword ReportServers` makes one for the three report servers.",
   "vs": "A standalone managed service account works on one server only; a gMSA works on many.",
   "test": "They ask how a service on three servers can share an account without a shared password.",
   "see": [
    "active-directory",
    "managed-identity",
    "kerberos"
   ],
   "topics": [
    "itsupport"
   ],
   "roles": [
    "devops",
    "solutions",
    "support"
   ],
   "imp": {
    "devops": "more",
    "solutions": "more",
    "support": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:gmsa"
   ]
  },
  {
   "id": "dmsa",
   "term": "Delegated managed service account",
   "full": "dMSA",
   "topic": "itsupport",
   "match": [
    "dmsa",
    "delegated managed service account",
    "delegated managed service accounts"
   ],
   "local": false,
   "short": "A Windows Server 2025 account type that replaces an old service account and ties its sign-in to chosen machines.",
   "more": "Migration moves a traditional service account to a machine account with managed, random keys and disables the old password. Its secret cannot be retrieved anywhere but on the domain controller, and Microsoft says it helps prevent kerberoasting. As of December 2026, every machine that uses the account must support dMSA, and a gMSA or standalone MSA cannot be migrated to one.",
   "ex": "`Start-ADServiceAccountMigration` begins moving an old `svc-sql` user account to a dMSA; `Complete-ADServiceAccountMigration` finishes it at least 14 days later.",
   "vs": "A gMSA password is machine-generated but not bound to a machine, so it can still be stolen; a dMSA's secret is bound to the machines mapped to it.",
   "test": "They ask what is new for service accounts in Windows Server 2025.",
   "see": [
    "active-directory",
    "kerberos"
   ],
   "topics": [
    "itsupport"
   ],
   "roles": [
    "devops",
    "solutions"
   ],
   "imp": {
    "devops": "less",
    "solutions": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:dmsa"
   ]
  },
  {
   "id": "service-account",
   "term": "Service account",
   "full": "",
   "topic": "itsupport",
   "match": [
    "service account",
    "service accounts"
   ],
   "local": true,
   "short": "An account that a program or service signs in as, not a person.",
   "more": "On Windows, a service, scheduled task or IIS application pool runs as it. Microsoft's guidance: one account per service, never in privileged groups, a managed account (gMSA) where possible, and a written owner, purpose, permission scope and lifetime for each. With no HR record behind it, it outlives the people who made it unless someone owns it.",
   "ex": "`svc-backup` runs the nightly backup on three file servers and needs read access to the shares, nothing more.",
   "vs": "A user account belongs to a person and follows HR; a service account belongs to a system and follows its owner.",
   "test": "They ask who owns a service account, or why it should not be a Domain Admin.",
   "see": [
    "active-directory",
    "managed-identity",
    "least-privilege-agent"
   ],
   "topics": [
    "itsupport"
   ],
   "roles": [
    "devops",
    "solutions",
    "support",
    "data-ai"
   ],
   "imp": {
    "devops": "more",
    "solutions": "more",
    "support": "less",
    "data-ai": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:service-account"
   ]
  },
  {
   "id": "shouldprocess",
   "term": "ShouldProcess and -WhatIf",
   "full": "",
   "topic": "scripts",
   "match": [
    "ShouldProcess",
    "SupportsShouldProcess"
   ],
   "local": false,
   "short": "The PowerShell feature that gives a script `-WhatIf` and `-Confirm`, so it can show what it would change before changing it.",
   "more": "Add `[CmdletBinding(SupportsShouldProcess)]`, then wrap each change in `if ($PSCmdlet.ShouldProcess($target, $operation))` inside the loop. With `-WhatIf` it prints `What if: Performing the operation ... on target ...` and changes nothing; with `-Confirm` it asks per item; `ConfirmImpact = 'High'` makes it ask by default.",
   "ex": "`.\\Disable-Stale.ps1 -WhatIf` lists the 37 accounts it would disable and disables none.",
   "vs": "A dry-run switch you write yourself works only in your own code; with ShouldProcess, `-WhatIf` also reaches the cmdlets your script calls, such as `Export-Csv`.",
   "test": "They ask how you would test a bulk change before running it.",
   "see": [
    "dry-run",
    "execution-policy"
   ],
   "topics": [
    "scripts",
    "itsupport"
   ],
   "roles": [
    "devops",
    "data-ai",
    "solutions"
   ],
   "imp": {
    "devops": "more",
    "data-ai": "more",
    "solutions": "more"
   },
   "from": [
    "gaps-infra-2026-12-23:shouldprocess"
   ]
  },
  {
   "id": "non-terminating-error",
   "term": "Non-terminating error",
   "full": "",
   "topic": "scripts",
   "match": [
    "non-terminating error",
    "non-terminating errors",
    "terminating error",
    "terminating errors"
   ],
   "local": false,
   "short": "A PowerShell error that is reported but does not stop the command, so `catch` does not see it.",
   "more": "Most cmdlet failures are non-terminating: the error is written, `$?` turns false, and the script goes on. `-ErrorAction Stop` on the call, or `$ErrorActionPreference = 'Stop'`, makes it terminating so `try` and `catch` work. Native programs raise no PowerShell error by default; check `$LASTEXITCODE`, or set `$PSNativeCommandUseErrorActionPreference` in PowerShell 7.4 and later.",
   "ex": "`Get-Item -Path C:\\NoSuchFile.txt -ErrorAction Stop` inside `try` jumps to `catch`; without `-ErrorAction Stop` it prints the error and carries on.",
   "vs": "A terminating error stops the statement or the script and triggers `catch`; a non-terminating error is only written.",
   "test": "They show a script with `try` and `catch` that reports success after a failure and ask why.",
   "see": [],
   "topics": [
    "scripts",
    "itsupport"
   ],
   "roles": [
    "devops",
    "data-ai",
    "solutions",
    "analyst"
   ],
   "imp": {
    "devops": "more",
    "data-ai": "more",
    "solutions": "more",
    "analyst": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:non-terminating-error"
   ]
  },
  {
   "id": "firewall-profile",
   "term": "Firewall profile",
   "full": "",
   "topic": "netdeep",
   "match": [
    "firewall profile",
    "firewall profiles",
    "domain profile",
    "private profile",
    "public profile"
   ],
   "local": true,
   "short": "One of Windows Firewall's three sets of settings, domain, private and public, chosen by the network a machine is on.",
   "more": "The domain profile applies by itself when a domain-joined machine finds a domain controller and cannot be set by hand; private is for networks like a home network; public is the default for unknown networks. A rule can apply to one, two or all three profiles, so a rule that works in the office can fail on another network.",
   "ex": "A server whose network shows as Public in `Get-NetConnectionProfile` ignores an allow rule made for the Domain profile only.",
   "vs": "A profile decides which rules apply; a rule decides which traffic is allowed or blocked.",
   "test": "They ask why a rule works on one network and not another, or how to check which profile is active.",
   "see": [
    "host-firewall",
    "group-policy",
    "firewall"
   ],
   "topics": [
    "netdeep",
    "itsupport"
   ],
   "roles": [
    "solutions",
    "devops",
    "support"
   ],
   "imp": {
    "solutions": "more",
    "devops": "more",
    "support": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:firewall-profile"
   ]
  },
  {
   "id": "ssl-proxying",
   "term": "SSL proxying",
   "full": "HTTPS interception by a debugging proxy",
   "topic": "web",
   "match": [
    "SSL proxying",
    "HTTPS interception",
    "man-in-the-middle proxy"
   ],
   "local": false,
   "short": "A debugging proxy reads HTTPS by posing as each site, with certificates signed by its own root that the device trusts.",
   "more": "Charles makes a certificate for each server on the fly and signs it with its root certificate. A client that doesn't trust that root warns or refuses to connect. You list the hosts to decrypt; the rest passes through unread.",
   "ex": "Add `ads.example.com` to Charles's SSL Proxying list, trust the Charles root on the phone, and the ad request's JSON body becomes readable.",
   "vs": "An office proxy that inspects TLS does the same for every user, for security; a debugging proxy is yours, for chosen hosts.",
   "test": "Asked why an app fails once SSL proxying is on, name an untrusted root, Android's system-only default, or pinning.",
   "see": [
    "certificate",
    "certificate-authority",
    "cert-pinning",
    "proxy"
   ],
   "topics": [
    "web",
    "webbase"
   ],
   "roles": [
    "support",
    "analyst"
   ],
   "imp": {
    "support": "more",
    "analyst": "more"
   },
   "from": [
    "gaps-infra-2026-12-23:ssl-proxying"
   ]
  },
  {
   "id": "charles-proxy",
   "term": "Charles Proxy",
   "full": "",
   "topic": "web",
   "match": [
    "Charles Proxy",
    "Charles session"
   ],
   "local": false,
   "short": "A desktop debugging proxy that shows, pauses and changes the HTTP and HTTPS traffic of browsers, phones and apps.",
   "more": "Devices reach it through their proxy settings, usually on port 8888. Its tools: SSL proxying to read HTTPS, breakpoints to edit a request or response, Rewrite rules, Map Local to answer from a local file, and throttling for slow networks. As of December 2026 the current version is 5.2.4 (December 19, 2026).",
   "ex": "A tester points the iPhone's Wi-Fi proxy at the Mac, plays a video, and checks that the analytics call fires once with the right parameters.",
   "vs": "DevTools shows what one browser tab sends; Charles sees any device or app that uses it as a proxy.",
   "test": "Asked to set it up for a phone, list the proxy setting, the root certificate with full trust, SSL proxying for the host, and pinning as the usual blocker.",
   "see": [
    "ssl-proxying",
    "devtools",
    "har"
   ],
   "topics": [
    "web",
    "webbase"
   ],
   "roles": [
    "support",
    "analyst"
   ],
   "imp": {
    "support": "more",
    "analyst": "more"
   },
   "from": [
    "gaps-infra-2026-12-23:charles-proxy"
   ]
  },
  {
   "id": "network-security-config",
   "term": "Network security configuration",
   "full": "Android network security config",
   "topic": "web",
   "match": [
    "network security config",
    "network security configuration",
    "network_security_config",
    "debug-overrides"
   ],
   "local": false,
   "short": "An Android app's XML file that says which certificates the app trusts, per domain, including debug-only extras.",
   "more": "Apps that target Android 7.0 (API level 24) or higher trust only system certificates by default. `debug-overrides` adds trust anchors only when the app is debuggable, which app stores don't accept, so a debug build can trust a proxy's root while the release can't. The same file holds pins and the plain HTTP rules.",
   "ex": "A `debug-overrides` block that trusts `user` certificates lets the debug build trust the Charles root installed on the phone.",
   "vs": "Certificate pinning narrows trust to chosen keys; trust anchors decide which roots count at all.",
   "test": "Asked why a release Android app refuses Charles, say it trusts only system certificates, and that a debug build with `debug-overrides` fixes it for testing.",
   "see": [
    "cert-pinning",
    "certificate-authority"
   ],
   "topics": [
    "web",
    "websec"
   ],
   "roles": [
    "support",
    "analyst"
   ],
   "imp": {
    "support": "less",
    "analyst": "more"
   },
   "from": [
    "gaps-infra-2026-12-23:network-security-config"
   ]
  },
  {
   "id": "iframe",
   "term": "iframe",
   "full": "Inline frame",
   "topic": "webbase",
   "match": [
    "iframe",
    "iframes",
    "inline frame",
    "inline frames"
   ],
   "local": false,
   "short": "A web page inside another web page, with its own document and often its own origin.",
   "more": "Ads and payment fields often run in cross-origin iframes, which keeps the pages apart: the same-origin policy gives a page and a cross-origin frame very limited access to each other. They talk with `postMessage`. In DevTools, pick the frame in the Console's context drop-down to work inside it.",
   "ex": "A checkout page shows the card number field in an iframe from the payment provider; the page's own scripts can't read what the buyer types.",
   "vs": "A script tag runs third-party code inside your page with full access; an iframe keeps it in a page of its own.",
   "test": "Asked why the merchant's logs can't show the card number, explain that it was typed into the provider's iframe.",
   "see": [
    "origin-web",
    "devtools",
    "cors"
   ],
   "topics": [
    "webbase",
    "web"
   ],
   "roles": [
    "support",
    "analyst",
    "solutions"
   ],
   "imp": {
    "support": "more",
    "analyst": "less",
    "solutions": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:iframe"
   ]
  },
  {
   "id": "postmessage",
   "term": "postMessage",
   "full": "Window.postMessage()",
   "topic": "webbase",
   "match": [
    "postMessage"
   ],
   "local": false,
   "short": "The browser function that lets windows and frames from different origins send each other messages safely.",
   "more": "The sender calls `postMessage(message, targetOrigin)` on the other window; MDN says to give an exact target origin, not `*`. The receiver gets a `message` event with `data`, `origin` and `source`, and should check the origin before trusting it.",
   "ex": "A payment iframe tells the checkout page that the card number is valid; the page acts on it only if `event.origin` is the provider's origin.",
   "vs": "CORS lets a page read another origin's HTTP response; postMessage passes messages between windows already open in the browser.",
   "test": "Asked how a page and an iframe on another origin talk, name postMessage and the origin check on both sides.",
   "see": [
    "iframe",
    "origin-web",
    "cors"
   ],
   "topics": [
    "webbase",
    "websec"
   ],
   "roles": [
    "support",
    "solutions"
   ],
   "imp": {
    "support": "less",
    "solutions": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:postmessage"
   ]
  },
  {
   "id": "csp",
   "term": "Content Security Policy",
   "full": "CSP",
   "topic": "websec",
   "match": [
    "Content Security Policy",
    "CSP",
    "frame-src",
    "frame-ancestors"
   ],
   "local": false,
   "short": "A set of rules, usually a response header, that tells the browser which sources a page may load scripts, frames and other content from.",
   "more": "Anything not allowed is blocked, and the Console reports it. `frame-src` lists where the page may load iframes from, falling back to `child-src`, then `default-src`. `frame-ancestors` lists which pages may embed this one; it works only as a header, and `'none'` acts like `X-Frame-Options: deny`.",
   "ex": "`Content-Security-Policy: frame-src https://*.spreedly.com/` lets a checkout page load Spreedly's card field iframes.",
   "vs": "CORS is a server letting other origins read its responses; CSP is a page limiting what it loads itself.",
   "test": "Asked why a payment iframe stays blank after a security change, check the Console for a `frame-src` block.",
   "see": [
    "xss",
    "iframe",
    "cors"
   ],
   "topics": [
    "websec",
    "webbase"
   ],
   "roles": [
    "support",
    "solutions"
   ],
   "imp": {
    "support": "more",
    "solutions": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:csp"
   ]
  },
  {
   "id": "hosted-fields",
   "term": "Hosted fields",
   "full": "",
   "topic": "web",
   "match": [
    "hosted fields",
    "hosted field",
    "hosted card fields"
   ],
   "local": false,
   "short": "Card inputs that the payment provider serves in iframes, so the card number goes straight to the provider and the merchant gets a token.",
   "more": "The merchant's page places the fields and listens for the provider's events, such as ready, errors and the token. PCI SSC's FAQ 1438 says that for SAQ A every field that captures card data must be inside the iframe. Spreedly's iFrame hosts only the number and CVV; its Checkout SDK offers Hosted Fields and Express.",
   "ex": "On Spreedly's iFrame, the `paymentMethod` event hands the page a token; the server then charges with the token, never the number.",
   "vs": "A redirect sends the buyer to the provider's own payment page; hosted fields keep the buyer on the merchant's page, with only the inputs from the provider.",
   "test": "Asked how to debug a tokenization failure, name the provider's error events, the frame's console and its network calls, never the card number itself.",
   "see": [
    "iframe",
    "client-key"
   ],
   "topics": [
    "web",
    "websec"
   ],
   "roles": [
    "support",
    "solutions"
   ],
   "imp": {
    "support": "more",
    "solutions": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:hosted-fields"
   ]
  },
  {
   "id": "gateway-transcript",
   "term": "Transaction transcript",
   "full": "Spreedly gateway transcript",
   "topic": "api",
   "match": [
    "transaction transcript",
    "gateway transcript"
   ],
   "local": false,
   "short": "Spreedly's record of what it sent to the gateway and what came back for one transaction, scrubbed of sensitive data.",
   "more": "Get it with `GET /v1/transactions/{transaction_token}/transcript`; Spreedly keeps it for 90 days. It is for people, not parsers, and you can send it to the gateway's support. It shows whether the gateway declined the card or rejected the request itself, for example over credentials or a missing field.",
   "ex": "Every card fails on one gateway after a credential change, and the transcript shows the gateway rejecting the merchant's credentials, not the cards.",
   "vs": "The transaction's `message` and `response` fields are the summary; the transcript is the raw exchange behind them.",
   "test": "Asked how you'd find why payments fail on one gateway, say you'd read the transcript before escalating, and attach it.",
   "see": [],
   "topics": [
    "api",
    "web"
   ],
   "roles": [
    "support",
    "solutions"
   ],
   "imp": {
    "support": "more",
    "solutions": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:gateway-transcript"
   ]
  },
  {
   "id": "epss",
   "term": "EPSS (Exploit Prediction Scoring System)",
   "full": "Exploit Prediction Scoring System",
   "topic": "websec",
   "match": [
    "EPSS",
    "Exploit Prediction Scoring System",
    "EPSS score",
    "EPSS scores",
    "EPSS percentile"
   ],
   "local": false,
   "short": "A daily probability from 0 to 1 that a CVE will see exploitation activity in the next 30 days, published by FIRST for every published CVE.",
   "more": "The score is the probability itself; the percentile only ranks it against all other scores, so it moves when they change. Scores are recomputed daily, and each new model version shifted scores on its first day; EPSS v5 has published since June 15, 2026 (as of December 2026). EPSS knows nothing about your environment, so add presence, exposure and reachability yourself.",
   "ex": "A score of 0.10 means about a 1 in 10 chance of exploitation activity within 30 days; FIRST writes a score with its percentile, as in 15.3% (92nd).",
   "vs": "CVSS rates how severe a flaw is; EPSS forecasts how likely it is to be exploited soon; KEV records that exploitation already happened. FIRST says not to multiply EPSS by CVSS.",
   "test": "Asked to rank findings, say KEV first, then a high EPSS on a reachable system, with CVSS for severity, and say why you never multiply the two scores.",
   "see": [
    "kev",
    "cve",
    "cvss"
   ],
   "topics": [
    "websec",
    "devsecops"
   ],
   "roles": [
    "support",
    "solutions",
    "devops",
    "data-ai"
   ],
   "imp": {
    "support": "less",
    "solutions": "more",
    "devops": "less",
    "data-ai": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:epss"
   ]
  },
  {
   "id": "cvss",
   "term": "CVSS (Common Vulnerability Scoring System)",
   "full": "Common Vulnerability Scoring System",
   "topic": "websec",
   "match": [
    "CVSS",
    "CVSS score",
    "CVSS scores",
    "CVSS v4",
    "CVSS v4.0",
    "CVSS-B",
    "CVSS-BTE",
    "Common Vulnerability Scoring System"
   ],
   "local": false,
   "short": "FIRST's 0 to 10 score for how severe a vulnerability is, with ratings from Low to Critical.",
   "more": "CVSS v4.0 has Base, Threat, Environmental and Supplemental metric groups, and a score is named by the groups used: CVSS-B is the base score alone, CVSS-BTE adds threat data and your environment. FIRST's user guide says the base score measures severity and should not be used alone to assess risk. Supplemental metrics such as Automatable never change the score.",
   "ex": "A flaw rated CVSS-B 9.3 Critical whose vulnerable code never runs in your image matters less than a 6.5 Medium flaw that is in KEV.",
   "vs": "EPSS is a probability of exploitation soon; CVSS is severity. NIST, the vendor and your own environment can give different scores for the same CVE.",
   "test": "Expect: why not sort by CVSS alone? Say it measures how bad a successful attack would be, not how likely an attack is, and name what you add.",
   "see": [
    "epss",
    "kev",
    "cve"
   ],
   "topics": [
    "websec",
    "devsecops"
   ],
   "roles": [
    "support",
    "solutions",
    "devops",
    "data-ai"
   ],
   "imp": {
    "support": "more",
    "solutions": "more",
    "devops": "more",
    "data-ai": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:cvss"
   ]
  },
  {
   "id": "vex",
   "term": "VEX (Vulnerability Exploitability eXchange)",
   "full": "Vulnerability Exploitability eXchange",
   "topic": "websec",
   "match": [
    "VEX",
    "VEX statement",
    "VEX statements",
    "VEX file",
    "VEX files",
    "VEX document",
    "OpenVEX",
    "CSAF VEX"
   ],
   "local": false,
   "short": "A supplier's machine-readable statement of whether its product is affected by a CVE: not affected, affected, fixed or under investigation.",
   "more": "In OpenVEX, a not_affected statement must carry a justification or an impact statement, and an affected statement must say what to do. Products are named by purl. Scanners such as Grype and Trivy read VEX files and hide the findings they cover, so a supplier's VEX can cut a noisy scan down to what matters.",
   "ex": "An image ships a library with a known flaw in a function the product never calls; the supplier's VEX says not_affected with the justification `vulnerable_code_not_in_execute_path`.",
   "vs": "An SBOM lists what is inside; VEX says whether one CVE matters for it. A scanner ignore file hides a finding with no supplier evidence.",
   "test": "Asked why a scanner still shows a CVE the vendor calls not affected, explain the justification and show how to pass the VEX file to the scanner.",
   "see": [
    "sbom",
    "cve",
    "purl"
   ],
   "topics": [
    "websec",
    "docker",
    "devsecops"
   ],
   "roles": [
    "support",
    "solutions",
    "devops"
   ],
   "imp": {
    "support": "more",
    "solutions": "more",
    "devops": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:vex"
   ]
  },
  {
   "id": "aspm",
   "term": "ASPM (application security posture management)",
   "full": "application security posture management",
   "topic": "devsecops",
   "match": [
    "aspm",
    "application security posture management"
   ],
   "local": false,
   "short": "A platform that gathers the findings of many security scanners into one list, removes duplicates and ranks them by risk.",
   "more": "It pulls results from SAST, DAST, SCA, container and cloud tools, maps them into one model, merges the same flaw found by several tools, links each finding to an application, an asset and an owner, and opens and tracks tickets against SLAs. ArmorCode, which sells one, names KEV, EPSS, reachability and business criticality as ranking inputs.",
   "ex": "The same CVE reported by three scanners becomes one issue with three sources attached, routed to the team that owns the service.",
   "vs": "A scanner finds flaws in one kind of target; ASPM sits above all the scanners and manages their findings. CSPM checks cloud settings, not application findings.",
   "test": "Expect to design the integration: page through a scanner API, normalize, pick a duplicate key, and update one ticket per flaw on a rerun.",
   "see": [
    "sast",
    "dast",
    "dependency-scanning",
    "remediation-sla",
    "cspm"
   ],
   "topics": [
    "devsecops",
    "websec"
   ],
   "roles": [
    "solutions",
    "devops",
    "support"
   ],
   "imp": {
    "solutions": "more",
    "devops": "less",
    "support": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:aspm"
   ]
  },
  {
   "id": "cspm",
   "term": "CSPM (cloud security posture management)",
   "full": "cloud security posture management",
   "topic": "devsecops",
   "match": [
    "cspm",
    "cloud security posture management",
    "security hub cspm"
   ],
   "local": false,
   "short": "A tool that checks cloud account settings against security standards, such as public storage, a root user without MFA, or open admin ports.",
   "more": "It runs continuous checks of settings, not code, against standards such as the CIS AWS Foundations Benchmark, and reports each failed control as a finding. On AWS the service is Security Hub CSPM; its controls include [IAM.9], MFA for the root user, and [S3.1], Block Public Access on S3 buckets. The fix is a configuration change, best made in the infrastructure code.",
   "ex": "Security Hub CSPM's control [EC2.53] fails because a security group allows 0.0.0.0/0 to SSH.",
   "vs": "ASPM manages findings from application scanners; CSPM finds risky cloud settings. Amazon Inspector scans workloads for known CVEs.",
   "test": "Asked what posture tools check, name three settings and say how you would fix one in Terraform instead of by hand.",
   "see": [
    "aspm",
    "amazon-inspector"
   ],
   "topics": [
    "devsecops",
    "aws-core"
   ],
   "roles": [
    "solutions",
    "devops",
    "support"
   ],
   "imp": {
    "solutions": "more",
    "devops": "less",
    "support": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:cspm"
   ]
  },
  {
   "id": "backporting",
   "term": "Backporting (a security fix)",
   "full": "",
   "topic": "linux",
   "match": [
    "backport",
    "backports",
    "backported",
    "backporting"
   ],
   "local": true,
   "short": "Copying a security fix from a newer release of a package into the older version a Linux distribution ships, without changing that version's number.",
   "more": "Distributions such as Red Hat keep a package at one version for the life of a release and apply fixes to it. Red Hat says tools that judge only by version number give false positives as a result. The distribution's advisory or VEX file says whether the shipped package is fixed.",
   "ex": "Red Hat kept PHP 5.3 in RHEL 6 after upstream retired it, and backported the fix for CVE-2014-3670 into those PHP 5.3 packages.",
   "vs": "An upgrade moves to a newer upstream version; a backport keeps the old version number with the fix inside.",
   "test": "Asked why a scanner flags a RHEL package that is fully patched, explain backporting and point to the vendor's advisory.",
   "see": [
    "cve",
    "package-manager",
    "vex"
   ],
   "topics": [
    "linux",
    "websec",
    "docker"
   ],
   "roles": [
    "support",
    "devops"
   ],
   "imp": {
    "support": "more",
    "devops": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:backporting"
   ]
  },
  {
   "id": "purl",
   "term": "purl (package URL)",
   "full": "package URL",
   "topic": "devsecops",
   "match": [
    "purl",
    "purls",
    "package url",
    "package urls"
   ],
   "local": false,
   "short": "A standard string that names one package version, such as `pkg:pypi/django@1.11.1`.",
   "more": "The form is scheme, type, namespace, name, version, qualifiers and subpath. OpenVEX recommends it for naming products, and the OSV.dev API accepts it in a query, so tools can match the same package across sources without guessing from names.",
   "ex": "`pkg:deb/debian/curl@7.50.3-1?arch=i386&distro=jessie` names one Debian build of curl for one architecture.",
   "vs": "A CPE name identifies a product for NVD and is matched by name, which Grype's docs say can give false positives; a purl names a package in its own ecosystem.",
   "test": "In an integration exercise, using the purl in the duplicate key shows you know how findings from two tools are matched.",
   "see": [
    "sbom",
    "vex"
   ],
   "topics": [
    "devsecops",
    "websec"
   ],
   "roles": [
    "support",
    "solutions",
    "data-ai"
   ],
   "imp": {
    "support": "less",
    "solutions": "less",
    "data-ai": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:purl"
   ]
  },
  {
   "id": "update-ring",
   "term": "Update ring (deployment ring)",
   "full": "",
   "topic": "itsupport",
   "match": [
    "update ring",
    "update rings",
    "deployment ring",
    "deployment rings"
   ],
   "local": false,
   "short": "A group of devices that gets an update at its own time, so a bad update reaches a few devices before it reaches everyone.",
   "more": "Rings run in order, for example test, pilot and broad. Each ring has its own deferral (how long before the update is offered), deadline (how long before the install is forced) and grace period (a last window before a forced restart). In Intune, an update ring policy holds these settings for a device group and can be paused for up to 35 days.",
   "ex": "A test ring of 40 IT laptops on day 0, a pilot of 200 representative laptops on day 1, and the other 1,760 on day 2.",
   "vs": "A canary deployment sends a small share of traffic to a new version of a service; an update ring sends an operating system update to a group of devices.",
   "test": "Asked how you would patch a fleet safely, name the rings, who is in the pilot, what stops the rollout, and the deadlines.",
   "see": [
    "canary-deployment",
    "bake-time",
    "intune"
   ],
   "topics": [
    "itsupport",
    "deploy"
   ],
   "roles": [
    "devops",
    "data-ai",
    "support"
   ],
   "imp": {
    "devops": "less",
    "data-ai": "more",
    "support": "more"
   },
   "from": [
    "gaps-infra-2026-12-23:update-ring"
   ]
  },
  {
   "id": "patch-tuesday",
   "term": "Patch Tuesday",
   "full": "",
   "topic": "itsupport",
   "match": [
    "Patch Tuesday"
   ],
   "local": false,
   "short": "The second Tuesday of each month, when Microsoft releases its monthly security update, usually at 10:00 AM Pacific.",
   "more": "Each monthly security update is cumulative, so a device needs only the latest one. An optional preview update with no new security fixes comes in the fourth week, and out-of-band updates come when a flaw cannot wait. A monthly patch plan can count its days from Patch Tuesday: day 0, day 1 and so on.",
   "ex": "Rings offered on Patch Tuesday (day 0), day 1 and day 2, with server windows on days 2, 4 and 5.",
   "vs": "An out-of-band update is released outside the monthly schedule for an urgent problem; it is cumulative too.",
   "test": "Asked when you patch, say the cycle starts on Patch Tuesday and give the day each ring and server group follows.",
   "see": [
    "update-ring"
   ],
   "topics": [
    "itsupport"
   ],
   "roles": [
    "devops",
    "data-ai",
    "support"
   ],
   "imp": {
    "devops": "less",
    "data-ai": "more",
    "support": "more"
   },
   "from": [
    "gaps-infra-2026-12-23:patch-tuesday"
   ]
  },
  {
   "id": "windows-autopatch",
   "term": "Windows Autopatch",
   "full": "",
   "topic": "itsupport",
   "match": [
    "windows autopatch",
    "autopatch"
   ],
   "local": false,
   "short": "A Microsoft cloud service that runs update rings for Windows, Microsoft 365 Apps, Edge and Teams through Intune.",
   "more": "Devices go into Autopatch groups; each group has a Test ring and a Last ring that cannot be removed, and up to 15 rings. Microsoft recommends deferrals and deadlines per ring and aims to keep at least 95% of the devices it counts as Up to Date (those that meet its prerequisites) on the latest quality update. Since April 2025 it also comes with Microsoft 365 Business Premium and A3 or higher (as of December 2026).",
   "ex": "Recommended quality update settings in days (deferral, deadline, grace): Test ring 0, 0, 0; Ring 1 1, 0, 1; Last ring 2, 1, 2.",
   "vs": "Intune update rings are settings you manage yourself; Autopatch manages the rings and reports for you, and Microsoft says admins typically should not give Autopatch devices custom update rings.",
   "test": "Expect: what Autopatch automates, and what you still own, such as group membership, pauses and exceptions.",
   "see": [
    "update-ring",
    "intune"
   ],
   "topics": [
    "itsupport"
   ],
   "roles": [
    "support",
    "data-ai"
   ],
   "imp": {
    "support": "less",
    "data-ai": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:windows-autopatch"
   ]
  },
  {
   "id": "hotpatch",
   "term": "Hotpatch (Windows)",
   "full": "",
   "topic": "itsupport",
   "match": [
    "hotpatch",
    "hotpatches",
    "hotpatching"
   ],
   "local": false,
   "short": "A Windows security update that patches code in memory, so the device does not restart that month.",
   "more": "Every three months a baseline update with a restart comes first; the two months after it are hotpatch months. Hotpatch covers security fixes only, not drivers, firmware or .NET. It runs on Windows 11 24H2 or later with the right license, on the Azure Edition of Windows Server 2022 and 2025 in Azure or Azure Local, and on Windows Server 2025 connected through Azure Arc. There is no automatic rollback: uninstall it and install the last baseline, with a restart.",
   "ex": "A server takes the January baseline with a restart, then the February and March hotpatches without one.",
   "vs": "Kernel live patching on Linux also avoids restarts, but only for selected kernel fixes.",
   "test": "Asked how to cut restarts on servers, mention hotpatch and its quarterly restart, and say what it does not cover.",
   "see": [
    "kernel-live-patching",
    "patch-tuesday"
   ],
   "topics": [
    "itsupport",
    "deployops"
   ],
   "roles": [
    "devops",
    "data-ai",
    "support"
   ],
   "imp": {
    "devops": "less",
    "data-ai": "less",
    "support": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:hotpatch"
   ]
  },
  {
   "id": "kernel-live-patching",
   "term": "Kernel live patching (kpatch, Livepatch)",
   "full": "",
   "topic": "linux",
   "match": [
    "kernel live patching",
    "live patching",
    "kpatch",
    "livepatch"
   ],
   "local": false,
   "short": "Applying a fix to the running Linux kernel without a restart; Red Hat's tool is kpatch, and Ubuntu's is Livepatch.",
   "more": "Under the policy Red Hat announced in June 2024, live patches for Critical and Important CVEs come only for selected kernels (about one a quarter), for up to a year after each (past 6 months needs an extended support subscription), and they do not cover every fix, so Red Hat still recommends updating the on-disk kernel as often as practical. Ubuntu Livepatch covers critical and high kernel flaws, not user-space libraries such as OpenSSL or glibc, and Canonical says it is not a replacement for rebooting. Livepatch is part of Ubuntu Pro, free for up to 5 machines for personal use.",
   "ex": "A database server takes a live patch for an urgent kernel flaw tonight, and the full kernel update in next month's window.",
   "vs": "A Windows hotpatch updates Windows code in memory; a Linux live patch changes only the kernel.",
   "test": "Asked whether live patching ends restarts, say no: it buys time for kernel fixes, and you still restart on a schedule.",
   "see": [
    "hotpatch"
   ],
   "topics": [
    "linux"
   ],
   "roles": [
    "devops",
    "support"
   ],
   "imp": {
    "devops": "less",
    "support": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:kernel-live-patching"
   ]
  },
  {
   "id": "patch-baseline",
   "term": "Patch baseline (AWS Systems Manager)",
   "full": "",
   "topic": "deployops",
   "match": [
    "patch baseline",
    "patch baselines"
   ],
   "local": false,
   "short": "The rules in AWS Systems Manager Patch Manager that decide which patches are approved for a set of nodes, and when.",
   "more": "AWS provides a predefined baseline per operating system, which you cannot change; custom baselines give more control over which patches are approved or rejected, and can assign compliance levels, which the predefined ones leave Unspecified. The default Red Hat baseline approves Critical and Important security fixes and bug fixes 7 days after release; the default Ubuntu baseline approves security patches at once. Compliance means a node matches its baseline, which AWS notes does not by itself mean it is secure.",
   "ex": "A custom Windows baseline approves Critical and Important security updates after 2 days instead of the default 7, so the pilot servers get them in the first window.",
   "vs": "A patch group (a tag on the node) picks which baseline applies; patch policies in Quick Setup are the newer way and do not use patch groups.",
   "test": "Asked why a node shows compliant but missed this week's fix, check the baseline's auto-approval delay.",
   "see": [
    "systems-manager",
    "run-command",
    "state-manager"
   ],
   "topics": [
    "deployops",
    "linux"
   ],
   "roles": [
    "devops",
    "support"
   ],
   "imp": {
    "devops": "less",
    "support": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:patch-baseline"
   ]
  },
  {
   "id": "wsus",
   "term": "WSUS (Windows Server Update Services)",
   "full": "Windows Server Update Services",
   "topic": "itsupport",
   "match": [
    "WSUS",
    "Windows Server Update Services"
   ],
   "local": false,
   "short": "A Windows Server role that downloads Microsoft updates once and lets admins approve them for the computers on their own network.",
   "more": "As of December 2026 Microsoft lists WSUS as no longer actively developed, with existing features and content still available and support in Windows Server 2025 for its lifecycle; Windows Server 2028, now in preview, is set to remove the role. Critical out-of-band updates reach WSUS automatically, but noncritical ones only the Microsoft Update Catalog.",
   "ex": "A county approves the monthly update in WSUS for a test group on Tuesday and for all PCs the next week.",
   "vs": "Windows Update client policies and Intune rings control updates that devices download from Microsoft directly; WSUS keeps the approval and the download on your own server.",
   "test": "Asked about WSUS, say what it does, that it still works but is no longer developed, and what you would move to.",
   "see": [
    "update-ring",
    "patch-tuesday"
   ],
   "topics": [
    "itsupport"
   ],
   "roles": [
    "support",
    "devops"
   ],
   "imp": {
    "support": "less",
    "devops": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:wsus"
   ]
  },
  {
   "id": "maintenance-window",
   "term": "Maintenance window",
   "full": "",
   "topic": "deployops",
   "match": [
    "maintenance window",
    "maintenance windows",
    "change window",
    "change windows"
   ],
   "local": true,
   "short": "An agreed time slot when a system may be patched or restarted, so planned work does not surprise its users.",
   "more": "Servers are patched in windows, one group at a time, often under a change request. Tools enforce them: Azure Update Manager runs maintenance configurations of at most 3 hours 55 minutes. If a window runs out, it lets a running update finish but does not attempt the rest, and it skips a needed restart when less than 10 minutes are left on Windows. AWS Systems Manager has maintenance windows and patch policies for the same job.",
   "ex": "Production half A on day 4 after Patch Tuesday and half B on day 5, each from 10 PM and under 4 hours.",
   "vs": "A change freeze bans changes for a period; a maintenance window is when planned changes are allowed.",
   "test": "Asked how you patch without an outage, say which servers go in which window, in what order, and how you size the window so updates and the restart fit.",
   "see": [
    "cab",
    "patch-baseline"
   ],
   "topics": [
    "deployops",
    "itsupport"
   ],
   "roles": [
    "devops",
    "data-ai",
    "support"
   ],
   "imp": {
    "devops": "more",
    "data-ai": "less",
    "support": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:maintenance-window"
   ]
  },
  {
   "id": "showback",
   "term": "Showback",
   "full": "",
   "topic": "aws-core",
   "match": [
    "showback",
    "showbacks"
   ],
   "local": false,
   "short": "A report that shows each team, product or customer the cloud cost assigned to it, without moving money in the books.",
   "more": "Showback uses the same allocation as chargeback: tags, account rules and splits of shared costs. The FinOps Foundation says showback is always needed and that neither is more mature than the other. It works when owners read it monthly and the unallocated line is shown, not hidden.",
   "ex": "A monthly table: Search $46,000, Billing $27,000, Mobile $15,000, Unallocated $12,000, on a $100,000 amortized bill.",
   "vs": "Chargeback books the same amounts against each owner's budget or cost center.",
   "test": "Asked to explain the difference, say that the numbers are the same and only the accounting step differs.",
   "see": [
    "chargeback",
    "amortized-cost",
    "unit-economics"
   ],
   "topics": [
    "aws-core",
    "saas"
   ],
   "roles": [
    "analyst",
    "devops"
   ],
   "imp": {
    "analyst": "more",
    "devops": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:showback"
   ]
  },
  {
   "id": "chargeback",
   "term": "Chargeback (cloud cost)",
   "full": "",
   "topic": "aws-core",
   "match": [
    "chargeback",
    "chargebacks",
    "cloud chargeback"
   ],
   "local": true,
   "short": "Billing the allocated cloud cost back to each team's budget or cost center through accounting entries.",
   "more": "Whether a company does chargeback depends on its accounting policy, says the FinOps Foundation. It needs allocation that owners accept, a rule for shared and untagged costs, and a check of chargeback accuracy each month.",
   "ex": "On the first business day, finance books Billing's $27,000 share of November's cloud cost to the Billing cost center.",
   "vs": "In payments, a chargeback is a card payment the bank reverses after a dispute. That meaning has nothing to do with cloud cost.",
   "test": "Say what you would do with the untagged share before you charge it back: chase owners, or spread it by a rule everyone agreed to.",
   "see": [
    "showback"
   ],
   "topics": [
    "aws-core",
    "saas"
   ],
   "roles": [
    "analyst",
    "devops"
   ],
   "imp": {
    "analyst": "more",
    "devops": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:chargeback"
   ]
  },
  {
   "id": "amortized-cost",
   "term": "Amortized cost",
   "full": "",
   "topic": "aws-core",
   "match": [
    "amortized cost",
    "amortized view",
    "net amortized cost"
   ],
   "local": true,
   "short": "Cost with upfront and recurring commitment fees spread over the hours they cover, instead of shown on the day they were charged.",
   "more": "AWS bills on a cash basis, so an All Upfront Savings Plan or Reserved Instance is charged in full in the month it is bought. The amortized view in Cost Explorer and the CUR spreads that fee across the term. Net amortized cost also subtracts discounts.",
   "ex": "A $87,600 one-year All Upfront Savings Plan is $10 an hour, so a 30-day month carries $7,200 of it.",
   "vs": "Unblended cost is what was charged on each day, so the fee shows as one spike.",
   "test": "Asked which view to use for monthly showback, say amortized, and reconcile to the invoice separately.",
   "see": [
    "savings-plan",
    "reserved-instance"
   ],
   "topics": [
    "aws-core",
    "saas"
   ],
   "roles": [
    "analyst",
    "devops"
   ],
   "imp": {
    "analyst": "more",
    "devops": "more"
   },
   "from": [
    "gaps-infra-2026-12-23:amortized-cost"
   ]
  },
  {
   "id": "savings-plan",
   "term": "Savings Plan (AWS)",
   "full": "",
   "topic": "aws-core",
   "match": [
    "Savings Plan",
    "Savings Plans",
    "Compute Savings Plan",
    "EC2 Instance Savings Plan"
   ],
   "local": true,
   "short": "An AWS commitment to spend a set amount per hour for 1 or 3 years, in return for lower prices on eligible usage.",
   "more": "Compute Savings Plans cover EC2 of any family, size or Region, plus Fargate and Lambda, for up to 66 percent off; EC2 Instance Savings Plans fix one family in one Region for up to 72 percent. Database and SageMaker AI plans exist too. Each hour's commitment is used in that hour or lost, and a plan cannot be cancelled, apart from a 7-day return window for plans of $100 an hour or less.",
   "ex": "A $10 an hour Compute Savings Plan covers $10 of discounted EKS node usage every hour, whichever instance types the nodes use.",
   "vs": "A Reserved Instance discounts one instance setup; a Savings Plan is a dollar commitment.",
   "test": "Explain coverage and utilization, and why you commit only to the steady base.",
   "see": [
    "reserved-instance",
    "amortized-cost"
   ],
   "topics": [
    "aws-core"
   ],
   "roles": [
    "devops",
    "analyst"
   ],
   "imp": {
    "devops": "more",
    "analyst": "more"
   },
   "from": [
    "gaps-infra-2026-12-23:savings-plan"
   ]
  },
  {
   "id": "reserved-instance",
   "term": "Reserved Instance",
   "full": "RI",
   "topic": "aws-core",
   "match": [
    "Reserved Instance",
    "Reserved Instances",
    "Standard Reserved Instance",
    "Convertible Reserved Instance"
   ],
   "local": true,
   "short": "A 1 or 3 year EC2 billing discount for a given instance setup, Standard or Convertible.",
   "more": "Standard RIs give the bigger discount, can be modified, and can be sold on the RI Marketplace, but cannot be exchanged. Convertible RIs can be exchanged for another family, type, platform, scope or tenancy, and cannot be sold. RIs apply before any Savings Plan.",
   "ex": "A fleet that will stay on one instance family for three years fits Standard RIs; one that may change family fits Convertible RIs or a Compute Savings Plan.",
   "vs": "A Savings Plan commits dollars per hour and follows usage across instance types.",
   "test": "Name which RI type can be sold and which can be exchanged.",
   "see": [
    "savings-plan",
    "ddb-reserved-capacity"
   ],
   "topics": [
    "aws-core"
   ],
   "roles": [
    "devops",
    "analyst"
   ],
   "imp": {
    "devops": "less",
    "analyst": "more"
   },
   "from": [
    "gaps-infra-2026-12-23:reserved-instance"
   ]
  },
  {
   "id": "cost-allocation-tag",
   "term": "Cost allocation tag",
   "full": "",
   "topic": "aws-core",
   "match": [
    "cost allocation tag",
    "cost allocation tags",
    "tag coverage",
    "untagged cost"
   ],
   "local": false,
   "short": "A resource tag key that is activated for billing, so cost reports can group charges by its values.",
   "more": "User-defined keys must be activated in the management account, take up to 24 hours to appear, and are case sensitive. Tag coverage is the share of cost that carries the tags; the FinOps Foundation's KPI is untagged cost / total cost, with under 10 percent as a first goal. A backfill applies activation to up to 12 past months but never tags past usage.",
   "ex": "88 percent of November's $100,000 carries a `product` tag, so 12 percent is untagged.",
   "vs": "A Cost Categories rule can assign cost by account or service where no tag exists.",
   "test": "Say how you would measure tag coverage and raise it.",
   "see": [
    "showback"
   ],
   "topics": [
    "aws-core",
    "saas"
   ],
   "roles": [
    "analyst",
    "devops"
   ],
   "imp": {
    "analyst": "more",
    "devops": "more"
   },
   "from": [
    "gaps-infra-2026-12-23:cost-allocation-tag"
   ]
  },
  {
   "id": "split-cost-allocation-data",
   "term": "Split cost allocation data",
   "full": "",
   "topic": "aws-core",
   "match": [
    "split cost allocation data",
    "idle cost",
    "cluster idle cost"
   ],
   "local": true,
   "short": "AWS line items that split a shared resource's cost among its users, such as EKS pods, ECS tasks, PCS jobs or S3 prefixes.",
   "more": "Per hour, each pod gets the CPU and memory it reserved or, once a usage source is on, the larger of reserved and used, with CPU and memory weighted 9 to 1, priced from the instance's amortized cost. Unused capacity is computed as unused cost and given to the pods in proportion. You turn it on in Cost Management preferences and include it in the CUR export.",
   "ex": "A $30,000 cluster splits into $20,000 for three product namespaces, $3,000 for platform tools and $7,000 of unused capacity.",
   "vs": "Cost Categories split charges divide whole costs by a rule and appear only on the categories page.",
   "test": "Explain why a pod that requests 1 vCPU and uses 0.1 still pays for 1.",
   "see": [
    "amortized-cost"
   ],
   "topics": [
    "aws-core",
    "k8s"
   ],
   "roles": [
    "devops",
    "analyst"
   ],
   "imp": {
    "devops": "more",
    "analyst": "more"
   },
   "from": [
    "gaps-infra-2026-12-23:split-cost-allocation-data"
   ]
  },
  {
   "id": "focus-spec",
   "term": "FOCUS",
   "full": "FinOps Open Cost and Usage Specification",
   "topic": "aws-core",
   "match": [
    "FOCUS data",
    "FOCUS specification",
    "FinOps Open Cost and Usage Specification"
   ],
   "local": true,
   "short": "A common format for cloud and SaaS billing data, published by the FinOps Foundation.",
   "more": "Version 1.5 was ratified on December 3, 2026. It adds AI model billing, a principal ID and an allocated service column for split shared costs, and removes or renames no columns. As of December 2026 AWS, Azure and Google Cloud list FOCUS 1.2 support, and Snowflake and Databricks list 1.3.",
   "ex": "An AWS Data Exports job can deliver FOCUS 1.2 with AWS columns to S3, next to a CUR 2.0 export.",
   "vs": "The CUR is AWS's own format with AWS-only columns.",
   "test": "Say why a company with three clouds and Snowflake would build its showback on FOCUS.",
   "see": [
    "showback"
   ],
   "topics": [
    "aws-core",
    "saas",
    "industry"
   ],
   "roles": [
    "analyst",
    "devops"
   ],
   "imp": {
    "analyst": "less",
    "devops": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:focus-spec"
   ]
  },
  {
   "id": "s3-compatible",
   "term": "S3-compatible storage",
   "full": "",
   "topic": "aws-core",
   "match": [
    "s3-compatible",
    "s3 compatible",
    "s3-compatible api"
   ],
   "local": false,
   "short": "An object store that accepts the Amazon S3 API at its own address, so S3 tools work after you change the endpoint and keys.",
   "more": "Each vendor implements the common calls (buckets, put, get, list, multipart uploads, presigned URLs) and lists what it leaves out. Backblaze B2, Cloudflare R2, Wasabi, Google Cloud Storage's XML API, Ceph's Object Gateway and MinIO are examples.",
   "ex": "The AWS CLI lists B2 buckets with `aws s3 ls --endpoint-url https://s3.us-west-004.backblazeb2.com`.",
   "vs": "Amazon S3 is the service itself; S3-compatible means another vendor's service that speaks its API, usually not all of it.",
   "test": "Asked what breaks when a customer moves from S3 to another provider.",
   "see": [
    "presigned-url",
    "multipart-upload"
   ],
   "topics": [
    "aws-core",
    "web"
   ],
   "roles": [
    "solutions",
    "data-ai",
    "support"
   ],
   "imp": {
    "solutions": "more",
    "data-ai": "more",
    "support": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:s3-compatible"
   ]
  },
  {
   "id": "s3-endpoint-url",
   "term": "Endpoint URL (custom S3 endpoint)",
   "full": "",
   "topic": "aws-core",
   "match": [
    "endpoint_url",
    "--endpoint-url",
    "AWS_ENDPOINT_URL_S3"
   ],
   "local": true,
   "short": "The setting that sends an AWS SDK or the CLI to another address instead of the AWS default, such as a B2 or MinIO server.",
   "more": "Pass `--endpoint-url` to one CLI command or `endpoint_url` to `boto3.client`, or set it once with `AWS_ENDPOINT_URL_S3` or `endpoint_url` under a `services` section of the config file. A value in code or on the command line wins over the config file.",
   "ex": "`aws s3 ls --profile b2 --endpoint-url https://s3.us-west-004.backblazeb2.com`",
   "vs": "The region still matters: Backblaze's guides set it to the region the endpoint names.",
   "test": "Asked how to point an existing script at a new store without changing its code.",
   "see": [
    "s3-compatible"
   ],
   "topics": [
    "aws-core",
    "python"
   ],
   "roles": [
    "solutions",
    "data-ai",
    "support"
   ],
   "imp": {
    "solutions": "more",
    "data-ai": "more",
    "support": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:s3-endpoint-url"
   ]
  },
  {
   "id": "s3-addressing-style",
   "term": "Path-style and virtual-hosted-style URLs",
   "full": "",
   "topic": "aws-core",
   "match": [
    "path-style",
    "virtual-hosted-style",
    "addressing_style"
   ],
   "local": true,
   "short": "Two ways to name the bucket in an S3 request: in the host name (virtual-hosted) or in the path (path-style).",
   "more": "Virtual-hosted: `https://BUCKET.s3.REGION.amazonaws.com/KEY`. Path-style: `https://s3.REGION.amazonaws.com/BUCKET/KEY`. Amazon S3 still accepts both. boto3's default, `auto`, tries virtual first; set `path` for a store whose DNS does not resolve bucket names as host names, or for bucket names with dots, which a wildcard certificate does not match.",
   "ex": "B2 accepts both `https://bucketname.s3.us-east-005.backblazeb2.com` and `https://s3.us-east-005.backblazeb2.com/bucketname`.",
   "vs": "The addressing style changes only the URL; the signing method stays SigV4.",
   "test": "Asked why HTTPS fails for a bucket named `logs.example.com`.",
   "see": [
    "s3-endpoint-url"
   ],
   "topics": [
    "aws-core",
    "web"
   ],
   "roles": [
    "solutions",
    "data-ai",
    "support"
   ],
   "imp": {
    "solutions": "more",
    "data-ai": "more",
    "support": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:s3-addressing-style"
   ]
  },
  {
   "id": "sigv4-signing",
   "term": "Signature Version 4 (SigV4)",
   "full": "AWS Signature Version 4",
   "topic": "aws-core",
   "match": [
    "SigV4",
    "Signature Version 4",
    "AWS4-HMAC-SHA256"
   ],
   "local": false,
   "short": "How AWS-style requests are signed: a signature over the request, made from the secret key, the date, the region and the service.",
   "more": "The `Authorization` header starts with `AWS4-HMAC-SHA256 Credential=KEYID/DATE/REGION/s3/aws4_request`. S3 requests also carry `x-amz-content-sha256`, the payload hash or a value such as `UNSIGNED-PAYLOAD`. A wrong secret, region or changed header breaks the signature.",
   "ex": "B2 accepts only v4 signatures; v2 signatures are not supported.",
   "vs": "SigV4A, with the algorithm `AWS4-ECDSA-P256-SHA256`, leaves region-specific information out of the signature.",
   "test": "Asked why a request signed for the wrong region fails.",
   "see": [
    "presigned-url"
   ],
   "topics": [
    "aws-core",
    "api"
   ],
   "roles": [
    "solutions",
    "data-ai",
    "support"
   ],
   "imp": {
    "solutions": "more",
    "data-ai": "more",
    "support": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:sigv4-signing"
   ]
  },
  {
   "id": "s3-default-checksums",
   "term": "Default S3 checksums (AWS SDKs)",
   "full": "",
   "topic": "aws-core",
   "match": [
    "request_checksum_calculation",
    "response_checksum_validation",
    "when_required",
    "x-amz-checksum-crc32"
   ],
   "local": true,
   "short": "Since the SDK releases of December 2024 and January 2025, AWS SDKs and the CLI add a CRC checksum to each upload and check downloads by default.",
   "more": "Both `request_checksum_calculation` and `response_checksum_validation` default to `WHEN_SUPPORTED`. Set them to `when_required` in the config file, with `AWS_REQUEST_CHECKSUM_CALCULATION` and `AWS_RESPONSE_CHECKSUM_VALIDATION`, or in botocore `Config`, when an S3-compatible store rejects the new headers.",
   "ex": "boto3 1.36.0 turned it on; its default algorithm is CRC32, and AWS CLI v2 uses CRC64NVME.",
   "vs": "It is not Object Lock or versioning: it checks that the bytes arrived intact, it does not protect them later.",
   "test": "Asked why uploads to a non-AWS store broke after an SDK upgrade.",
   "see": [
    "s3-compatible"
   ],
   "topics": [
    "aws-core",
    "python"
   ],
   "roles": [
    "solutions",
    "data-ai",
    "support"
   ],
   "imp": {
    "solutions": "more",
    "data-ai": "more",
    "support": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:s3-default-checksums"
   ]
  },
  {
   "id": "egress-fee",
   "term": "Egress fee",
   "full": "",
   "topic": "aws-core",
   "match": [
    "egress fee",
    "egress fees",
    "data transfer out"
   ],
   "local": true,
   "short": "What a cloud charges when data leaves it, such as downloads to the internet.",
   "more": "Amazon S3 bills data sent out to the internet beyond a free 100 GB a month across AWS services. Cloudflare R2 bills no egress. For data read often, egress can cost more than storage.",
   "ex": "100 TB stored and 300 TB downloaded a month: compare storage, requests and egress together.",
   "vs": "Request charges are per call, such as each put or get; egress is per gigabyte sent out.",
   "test": "Asked how a customer's bill changes if they move a busy media library.",
   "see": [
    "s3-compatible"
   ],
   "topics": [
    "aws-core"
   ],
   "roles": [
    "solutions",
    "data-ai",
    "support"
   ],
   "imp": {
    "solutions": "more",
    "data-ai": "less",
    "support": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:egress-fee"
   ]
  },
  {
   "id": "minio",
   "term": "MinIO",
   "full": "",
   "topic": "aws-core",
   "match": [
    "MinIO",
    "AIStor"
   ],
   "local": false,
   "short": "An S3-compatible object store that a company runs on its own servers, under the GNU AGPL v3 license.",
   "more": "It spreads each object over drives with erasure coding. As of December 2026 the community edition is source only, and its GitHub repository has been archived since April 25, 2026; MinIO points users to AIStor Free and AIStor Enterprise.",
   "ex": "A data team keeps sensitive raw files in MinIO in its own data center and the cleaned, shareable data in Amazon S3.",
   "vs": "Ceph's Object Gateway is another on-premises store with an S3-compatible API, part of the Ceph storage system.",
   "test": "Asked when you would keep data on premises instead of in S3, and what running MinIO takes in 2026.",
   "see": [
    "s3-compatible",
    "erasure-coding"
   ],
   "topics": [
    "aws-core",
    "storage"
   ],
   "roles": [
    "data-ai",
    "solutions",
    "support"
   ],
   "imp": {
    "data-ai": "more",
    "solutions": "less",
    "support": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:minio"
   ]
  },
  {
   "id": "erasure-coding",
   "term": "Erasure coding",
   "full": "",
   "topic": "storage",
   "match": [
    "erasure coding",
    "erasure set",
    "parity shard"
   ],
   "local": true,
   "short": "Splitting each object into data shards and parity shards on different drives, so lost shards can be rebuilt from the rest.",
   "more": "In MinIO, the N drives of an erasure set hold K data and M parity shards (N = K + M), and a read needs K shards. More parity survives more failures and leaves less usable space; MinIO's AIStor docs ask for EC:3 or more in production.",
   "ex": "16 drives at EC:4: 12 data and 4 parity shards per object, 75% of the space usable, and 4 drives can fail.",
   "vs": "RAID protects the drives inside one server; MinIO's erasure sets spread the shards over drives on many servers.",
   "test": "Asked how many drives can fail, and what the parity costs in space.",
   "see": [
    "raid",
    "minio"
   ],
   "topics": [
    "storage",
    "aws-core"
   ],
   "roles": [
    "data-ai",
    "solutions",
    "support"
   ],
   "imp": {
    "data-ai": "more",
    "solutions": "less",
    "support": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:erasure-coding"
   ]
  },
  {
   "id": "yb-tablet",
   "term": "Tablet (YugabyteDB)",
   "full": "",
   "topic": "databases",
   "match": [
    "tablet",
    "tablets",
    "tablet peer",
    "tablet leader"
   ],
   "local": true,
   "short": "One piece of a YugabyteDB table: a range of hash values or of keys, stored as several copies on different servers.",
   "more": "YugabyteDB splits each table into tablets by its primary key and keeps one copy per replication factor. The copies form a Raft group with one leader. Large tablets split on their own, and a hash-sharded table can have at most 64K tablets.",
   "ex": "A table with replication factor 3 and 12 tablets has 36 tablet copies, 12 of them leaders.",
   "vs": "SingleStore calls its pieces partitions and copies them to a paired leaf instead of using Raft.",
   "test": "Asked what `yb-admin list_tablets` shows, or why one tablet is hot.",
   "see": [
    "consistent-hashing",
    "mongodb-shard-key",
    "raft-consensus"
   ],
   "topics": [
    "databases"
   ],
   "roles": [
    "support",
    "data-ai"
   ],
   "imp": {
    "support": "more",
    "data-ai": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:yb-tablet"
   ]
  },
  {
   "id": "raft-consensus",
   "term": "Raft",
   "full": "Raft consensus algorithm",
   "topic": "databases",
   "match": [
    "raft",
    "raft group",
    "raft log"
   ],
   "local": true,
   "short": "A way for a group of servers to agree on one ordered log of changes: a leader proposes, and a majority makes each entry final.",
   "more": "Time is split into terms, and each term starts with an election; a candidate needs votes from a majority to lead. The leader appends each change to its log and copies it to the followers, and an entry is committed once a majority has it. Five servers survive two failures.",
   "ex": "In a YugabyteDB tablet with 3 copies, a write is acknowledged once the leader and one follower have stored it.",
   "vs": "KRaft is Raft for Kafka's own metadata; YugabyteDB runs one Raft group per tablet.",
   "test": "Asked why replication factor 4 survives no more failures than 3.",
   "see": [
    "kraft",
    "read-write-quorum"
   ],
   "topics": [
    "databases"
   ],
   "roles": [
    "support",
    "data-ai"
   ],
   "imp": {
    "support": "more",
    "data-ai": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:raft-consensus"
   ]
  },
  {
   "id": "leader-lease",
   "term": "Leader lease",
   "full": "",
   "topic": "databases",
   "match": [
    "leader lease",
    "leader leases"
   ],
   "local": true,
   "short": "A short period, 2 seconds by default in YugabyteDB, during which only the current tablet leader may serve reads and writes.",
   "more": "A new leader must wait until any old leader's lease has run out before it serves. So an old leader cut off by the network cannot answer reads with stale data while a new leader takes writes.",
   "ex": "After a network split, the new leader waits for the old leader's 2-second lease to run out, so clients see a short pause.",
   "vs": "A lease needs no synchronized clocks across servers, only clocks that drift at a bounded rate; the max clock skew setting is about ordering writes.",
   "test": "Asked how a database stops two leaders from answering at the same time.",
   "see": [
    "raft-consensus"
   ],
   "topics": [
    "databases"
   ],
   "roles": [
    "support",
    "data-ai"
   ],
   "imp": {
    "support": "more",
    "data-ai": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:leader-lease"
   ]
  },
  {
   "id": "hybrid-logical-clock",
   "term": "Hybrid logical clock",
   "full": "HLC",
   "topic": "databases",
   "match": [
    "hybrid logical clock",
    "hybrid logical clocks",
    "hybrid timestamp"
   ],
   "local": true,
   "short": "A timestamp made of the physical time and a counter, which YugabyteDB uses to order row versions across servers.",
   "more": "Each server's HLC only moves forward. Servers send their HLC on every message, and the one with the lower value moves up to match. Each row version carries the hybrid timestamp of its write.",
   "ex": "A read at hybrid time T sees every version stamped up to T, as long as no two clocks differ by more than the maximum clock skew.",
   "vs": "NTP and chrony keep the physical clocks close; the HLC builds on those clocks to order events.",
   "test": "Asked why clock skew matters to a database's consistency.",
   "see": [
    "ntp",
    "clock-skew"
   ],
   "topics": [
    "databases"
   ],
   "roles": [
    "support",
    "data-ai"
   ],
   "imp": {
    "support": "more",
    "data-ai": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:hybrid-logical-clock"
   ]
  },
  {
   "id": "clock-skew",
   "term": "Clock skew",
   "full": "",
   "topic": "databases",
   "match": [
    "clock skew",
    "max_clock_skew_usec",
    "restart read required"
   ],
   "local": true,
   "short": "How far two servers' clocks differ. YugabyteDB assumes at most `max_clock_skew_usec`, 500 ms by default.",
   "more": "A server that finds more skew than that is shut down. Within the window, a read cannot tell whether a write stamped just after its read time came first, so YSQL may raise `Restart read required`, which it retries for you in some cases.",
   "ex": "If a server's clock runs 700 ms ahead, past the 500 ms default, YugabyteDB shuts that server down until chrony fixes the clock.",
   "vs": "Replication lag is how far a copy is behind in data; clock skew is how far apart the clocks are.",
   "test": "Shown `Restart read required` and asked what causes it and what the app must do.",
   "see": [
    "ntp",
    "hybrid-logical-clock"
   ],
   "topics": [
    "databases",
    "linux"
   ],
   "roles": [
    "support",
    "data-ai"
   ],
   "imp": {
    "support": "more",
    "data-ai": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:clock-skew"
   ]
  },
  {
   "id": "xcluster",
   "term": "xCluster",
   "full": "xCluster replication",
   "topic": "databases",
   "match": [
    "xCluster"
   ],
   "local": false,
   "short": "YugabyteDB's asynchronous copy of data from one cluster to another, in one direction or both.",
   "more": "Writes commit on the source without waiting for the target, so they stay fast, and a disaster loses the changes not yet copied, typically under a second. Transactional mode gives consistent reads on the target but allows no writes there.",
   "ex": "A standby cluster in a second region receives every change from the main cluster and takes over if the main region fails.",
   "vs": "A cluster stretched across regions copies synchronously with Raft: slower writes, and no loss of committed data.",
   "test": "Asked to choose between xCluster and a stretched cluster for a given recovery point.",
   "see": [
    "asynchronous-replication",
    "synchronous-replication"
   ],
   "topics": [
    "databases"
   ],
   "roles": [
    "support",
    "data-ai"
   ],
   "imp": {
    "support": "more",
    "data-ai": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:xcluster"
   ]
  },
  {
   "id": "reference-table",
   "term": "Reference table",
   "full": "",
   "topic": "databases",
   "match": [
    "reference table",
    "reference tables"
   ],
   "local": true,
   "short": "A small SingleStore table copied in full to every node, so joins to it never move rows.",
   "more": "Created with `CREATE REFERENCE TABLE`. Writes go synchronously to the aggregators and asynchronously to the leaves, so they are slow. SingleStore advises them for small dimension tables that change slowly, at most a few million rows, each with a primary key.",
   "ex": "A 200-row `countries` table that every sales query joins.",
   "vs": "Redshift's ALL distribution style is the same idea: a full copy of a small table on every node.",
   "test": "Asked how to make a join to a small lookup table local without changing the large table.",
   "see": [
    "spark-broadcast-join",
    "singlestore-aggregator"
   ],
   "topics": [
    "databases",
    "sql"
   ],
   "roles": [
    "support",
    "data-ai"
   ],
   "imp": {
    "support": "more",
    "data-ai": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:reference-table"
   ]
  },
  {
   "id": "singlestore-aggregator",
   "term": "Aggregator and leaf (SingleStore)",
   "full": "",
   "topic": "databases",
   "match": [
    "master aggregator",
    "child aggregator",
    "child aggregators",
    "leaf node",
    "leaf nodes"
   ],
   "local": true,
   "short": "SingleStore's two kinds of node: aggregators take queries and combine results, leaves store the partitions and do the work.",
   "more": "There is exactly one master aggregator, which runs all DDL and failover, and zero or more child aggregators. A typical cluster has about 5 leaves per aggregator.",
   "ex": "A query with an equality filter on the whole shard key goes from the aggregator to one partition; a `GROUP BY` on other columns runs on every leaf, and `Gather` brings the results back.",
   "vs": "Redshift's leader node and compute nodes play the same two roles.",
   "test": "Asked where DDL runs, or what `Gather` means in a plan.",
   "see": [
    "reference-table"
   ],
   "topics": [
    "databases"
   ],
   "roles": [
    "support",
    "data-ai"
   ],
   "imp": {
    "support": "more",
    "data-ai": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:singlestore-aggregator"
   ]
  },
  {
   "id": "bms",
   "term": "BMS",
   "full": "Building management system",
   "topic": "datacenter",
   "match": [
    "bms",
    "building management system",
    "building management systems",
    "building automation system",
    "building automation systems"
   ],
   "local": false,
   "short": "The system that controls and records a building's HVAC, fire, electrical, lighting and access systems.",
   "more": "NIST lists keeping conditions at setpoints, saving energy, recording history such as temperature and humidity, and alarming on equipment faults among its jobs. In a data center it also holds many meter points, which billing teams read.",
   "ex": "A supply air temperature rises above its setpoint, and the controller opens a valve or raises a fan speed; the BMS trends both values.",
   "vs": "An EPMS watches the electrical system in far more detail; DCIM keeps the inventory of space, power, cooling and connections.",
   "test": "Name three kinds of points a BMS holds and what a setpoint is.",
   "see": [
    "epms",
    "scada",
    "dcim"
   ],
   "topics": [
    "datacenter",
    "power"
   ],
   "roles": [
    "data-ai",
    "dc-tech",
    "dc-capacity",
    "pm"
   ],
   "imp": {
    "data-ai": "more",
    "dc-tech": "less",
    "dc-capacity": "less",
    "pm": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:bms"
   ]
  },
  {
   "id": "epms",
   "term": "EPMS",
   "full": "Electrical power monitoring system",
   "topic": "datacenter",
   "match": [
    "epms",
    "electrical power monitoring system",
    "power monitoring system"
   ],
   "local": false,
   "short": "Software and meters that monitor a site's electrical distribution: switchgear, breakers, UPS and power quality.",
   "more": "It records kW, kWh, voltage, current and breaker states, and it captures electrical events at millisecond resolution, faster than a BMS. Schneider Electric's EcoStruxure Power Monitoring Expert is one product; it can also feed reports that split energy cost by tenant or department.",
   "ex": "After a breaker trip, the EPMS event log shows which breaker opened first and the voltage sag before it.",
   "vs": "A BMS runs the mechanical plant and trends slower values.",
   "test": "Say which system you would open first after a power event, and why.",
   "see": [
    "bms",
    "kw",
    "kwh"
   ],
   "topics": [
    "datacenter",
    "power"
   ],
   "roles": [
    "data-ai",
    "dc-tech",
    "dc-capacity"
   ],
   "imp": {
    "data-ai": "less",
    "dc-tech": "less",
    "dc-capacity": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:epms"
   ]
  },
  {
   "id": "scada",
   "term": "SCADA",
   "full": "Supervisory control and data acquisition",
   "topic": "datacenter",
   "match": [
    "SCADA"
   ],
   "local": false,
   "short": "Software that gathers data from many field devices and applies control from a central place.",
   "more": "NIST lists a control server, operator screens (HMI), engineering workstations and a data historian in the control center, with alarming, trends and reports. Ignition, named in the Vantage posting, is a SCADA platform built on SQL, Python, OPC UA and MQTT that writes plant data to SQL databases.",
   "ex": "Ignition polls 400 meters every minute and writes their kWh tags to a SQL historian table that the billing team reads.",
   "vs": "A BMS is one building's control system; SCADA is the general pattern of central collection and control.",
   "test": "Explain how a meter value travels from the device to a SQL table.",
   "see": [
    "historian",
    "mqtt",
    "bms"
   ],
   "topics": [
    "datacenter",
    "power"
   ],
   "roles": [
    "data-ai",
    "dc-tech"
   ],
   "imp": {
    "data-ai": "more",
    "dc-tech": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:scada"
   ]
  },
  {
   "id": "historian",
   "term": "Historian",
   "full": "Data historian",
   "topic": "datacenter",
   "match": [
    "historian",
    "historians",
    "data historian",
    "tag historian"
   ],
   "local": true,
   "short": "A time-series database that stores values from control systems over time.",
   "more": "NIST defines it as a centralized database for analysis with statistical process control techniques. To save space, historians store a value only when it changes past a deadband (AVEVA PI's exception and compression tests, Ignition's deadband), and queries may interpolate across gaps.",
   "ex": "A kW tag set to store on change shows one value from 01:00 to 07:00; the meter's own interval data shows whether the load really held steady.",
   "vs": "A meter's interval data has one value per fixed interval; a historian may not.",
   "test": "Explain why a flat line in a historian may not be a steady load.",
   "see": [
    "scada",
    "interval-data"
   ],
   "topics": [
    "datacenter",
    "power",
    "sql"
   ],
   "roles": [
    "data-ai",
    "dc-tech"
   ],
   "imp": {
    "data-ai": "more",
    "dc-tech": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:historian"
   ]
  },
  {
   "id": "interval-data",
   "term": "Interval meter data",
   "full": "",
   "topic": "power",
   "match": [
    "interval data",
    "interval meter data",
    "interval reading",
    "interval readings"
   ],
   "local": true,
   "short": "Energy readings for fixed time windows, such as each 15 minutes, from a meter.",
   "more": "Each value is the kWh used in one window, so the average kW is kWh divided by the window's hours. Utilities share it in 15-minute to monthly steps through Green Button. Billing checks count the intervals against the expected list, which changes on daylight saving days.",
   "ex": "A 15-minute value of 455 kWh is an average of 1,820 kW for those 15 minutes.",
   "vs": "A register read is a running total; interval kWh is the difference between two reads, times the multiplier.",
   "test": "Say how many 15-minute intervals a meter on US Eastern time has on November 1, 2026 (100).",
   "see": [
    "kwh",
    "kw",
    "billing-demand"
   ],
   "topics": [
    "power",
    "datacenter",
    "sql"
   ],
   "roles": [
    "data-ai",
    "dc-capacity"
   ],
   "imp": {
    "data-ai": "more",
    "dc-capacity": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:interval-data"
   ]
  },
  {
   "id": "billing-demand",
   "term": "Billing demand",
   "full": "",
   "topic": "power",
   "match": [
    "billing demand",
    "demand interval",
    "demand ratchet",
    "peak demand"
   ],
   "local": true,
   "short": "The kW a utility bills for demand, set by the highest average kW in the tariff's demand interval.",
   "more": "The tariff sets the interval and any floor or look-back. PG&E's B-19 uses the highest 15-minute average in the month. Dominion's GS-4 uses 30-minute averages, and its distribution demand is the highest of the current and previous 11 months, at least 500 kW.",
   "ex": "Readings of 455 and 430 kWh in one half hour give 1,770 kW of demand under GS-4.",
   "vs": "Energy (kWh) is the total used; demand (kW) is the highest rate of use.",
   "test": "Compute a 30-minute demand from two 15-minute readings.",
   "see": [
    "minimum-demand-charge",
    "kw"
   ],
   "topics": [
    "power",
    "datacenter"
   ],
   "roles": [
    "data-ai",
    "dc-capacity"
   ],
   "imp": {
    "data-ai": "more",
    "dc-capacity": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:billing-demand"
   ]
  },
  {
   "id": "bms-point",
   "term": "Point (BMS or SCADA)",
   "full": "",
   "topic": "datacenter",
   "match": [
    "BMS point",
    "BMS points",
    "point mapping",
    "point map",
    "meter tag",
    "meter tags"
   ],
   "local": true,
   "short": "One named value in a control system, such as a temperature, a setpoint, a breaker status or a meter's kWh, with its unit and status.",
   "more": "BACnet models a point as an object with a present value in engineering units and status flags; Modbus as bits and 16-bit registers in a register map; SCADA platforms call them tags. Billing needs a point map from each meter tag to its customer, circuit, unit, multiplier and dates.",
   "ex": "Tag SITE1.HALL2.PDU4.KWH maps to customer 1042, circuit 4A, unit kWh, multiplier 1, from 2026-03-01.",
   "vs": "A trend is the stored history of a point.",
   "test": "Say what you need to know about a meter tag before you bill from it.",
   "see": [
    "bms",
    "scada"
   ],
   "topics": [
    "datacenter",
    "power"
   ],
   "roles": [
    "data-ai",
    "dc-tech"
   ],
   "imp": {
    "data-ai": "more",
    "dc-tech": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:bms-point"
   ]
  },
  {
   "id": "design-phases",
   "term": "Design phases (SD, DD, CD)",
   "full": "Schematic design, design development, construction documents",
   "topic": "datacenter",
   "match": [
    "schematic design",
    "design development",
    "construction documents"
   ],
   "local": false,
   "short": "The architect's design stages: schematic design, design development and construction documents, followed by bidding and construction administration.",
   "more": "Schematic design sets the program and the concept. Design development adds the mechanical, electrical, plumbing, structural and architectural detail. Construction documents hold everything a contractor needs to price and build. Owners review at set points, such as GSA's DD at 100 percent and CD at 65 percent, 95 percent and final.",
   "ex": "A data hall's electrical package usually goes to bid once its construction documents are ready.",
   "vs": "Commissioning tests what was built against the owner's requirements; the design phases decide what to build.",
   "test": "Say what is decided in each phase and where the reviews fall.",
   "see": [
    "construction-rfi",
    "submittal"
   ],
   "topics": [
    "datacenter"
   ],
   "roles": [
    "pm",
    "dc-capacity"
   ],
   "imp": {
    "pm": "more",
    "dc-capacity": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:design-phases"
   ]
  }
 ]);

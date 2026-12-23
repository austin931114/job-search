// Quiz questions on infrastructure and operations topics the interview cards of 2026-12-23 found missing (guide: data/guide/gaps-infra.js).
// Original practice questions written from the source in s. Fields: id, t (primary topic), topics, roles, imp, q, x (exhibit), o (options),
// a (right option indexes), e (explanation), w (why each option is wrong, empty for right ones), s (source), from.
window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
   "id": "ginf-ci-01",
   "t": "pipetools",
   "topics": [
    "pipetools"
   ],
   "roles": [
    "support",
    "devops"
   ],
   "imp": {
    "support": "more",
    "devops": "more"
   },
   "q": "In one workflow, the `build` job compiles a binary, and `integration-test` must test that exact binary. How should `build` hand it over?",
   "o": [
    "`save_cache` in `build` and `restore_cache` in `integration-test`",
    "`store_artifacts` in `build`, then download the file in `integration-test`",
    "`persist_to_workspace` in `build` and `attach_workspace` in `integration-test`, which `requires` `build`",
    "Commit the binary to a branch and check it out in `integration-test`"
   ],
   "a": [
    2
   ],
   "e": "A workspace passes files from a job to the jobs after it in the same workflow. A job sees only what its upstream jobs saved, so `integration-test` must require `build`.",
   "w": [
    "A cache is for speed: it is keyed, saved once, may be missing, and could hold another run's binary.",
    "Artifacts keep files for people after the job; the tool for later jobs is the workspace.",
    "",
    "It puts build output into Git and slows every clone; the workspace already does this."
   ],
   "s": "https://circleci.com/docs/guides/orchestrate/workspaces/",
   "from": [
    "gaps-infra-2026-12-23:ginf-ci-01"
   ]
  },
  {
   "id": "ginf-ci-02",
   "t": "pipetools",
   "topics": [
    "pipetools"
   ],
   "roles": [
    "support",
    "devops"
   ],
   "imp": {
    "support": "more",
    "devops": "more"
   },
   "q": "The team updated packages in `package-lock.json`, but jobs on `main` still restore the old packages. Why?",
   "x": "- restore_cache:\n    keys:\n      - deps-v1-{{ .Branch }}\n- run: npm ci\n- save_cache:\n    key: deps-v1-{{ .Branch }}\n    paths:\n      - ~/.npm",
   "o": [
    "The key changes only with the branch, and a saved cache is never overwritten, so the first copy stays. Add `{{ checksum \"package-lock.json\" }}` to the key",
    "CircleCI keeps caches for one day, so this cache must be from today's first run",
    "`restore_cache` takes the newest cache from any branch, so another branch's cache wins",
    "`npm ci` ignores the cache unless `save_cache` runs before it"
   ],
   "a": [
    0
   ],
   "e": "CircleCI caches are immutable on write: a `save_cache` with a key that already exists keeps the old cache. Put a checksum of the lock file in the key, or raise the `v1` prefix.",
   "w": [
    "",
    "Caches last 15 days by default.",
    "This key names the branch, and keys match as prefixes in the order they are listed.",
    "Saving after `npm ci` is the normal order; the problem is the key."
   ],
   "s": "https://circleci.com/docs/guides/optimize/caching/",
   "from": [
    "gaps-infra-2026-12-23:ginf-ci-02"
   ]
  },
  {
   "id": "ginf-ci-03",
   "t": "pipetools",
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
    "devops": "more",
    "solutions": "less"
   },
   "q": "A bank wants CircleCI jobs to run on machine runners in its own data center. Its network team asks which inbound ports to open from the internet. What do you tell them?",
   "o": [
    "Port 22, so CircleCI can open an SSH session to start each job",
    "Port 443, so CircleCI can push each job to the runner",
    "A site-to-site VPN from CircleCI into the data center",
    "None: the runner polls CircleCI over outbound HTTPS. It needs outbound access to CircleCI's runner, download and storage hosts, and to the Git host for checkout"
   ],
   "a": [
    3
   ],
   "e": "CircleCI's runner overview says the runner polls CircleCI for work over outbound HTTPS and that no inbound connectivity is required.",
   "w": [
    "The runner starts jobs itself after it polls; SSH reruns are a separate debugging feature.",
    "Work is pulled by the runner, not pushed to it.",
    "Not needed: outbound HTTPS is enough.",
    ""
   ],
   "s": "https://circleci.com/docs/runner/runner-overview/",
   "from": [
    "gaps-infra-2026-12-23:ginf-ci-03"
   ]
  },
  {
   "id": "ginf-ci-04",
   "t": "devsecops",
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
   "q": "Which region does the step use?",
   "x": "Project variable      AWS_REGION=us-west-2\nContext aws-prod      AWS_REGION=us-east-1\n\njobs:\n  deploy:                 # the workflow gives it context: aws-prod\n    environment:\n      AWS_REGION: eu-west-1\n    steps:\n      - run: aws s3 ls --region \"$AWS_REGION\"",
   "o": [
    "us-east-1, because a context is set for the whole organization",
    "eu-west-1, because the job's `environment` key comes before contexts and project variables",
    "us-west-2, because project settings override the config file",
    "None: the job fails because the name is set in three places"
   ],
   "a": [
    1
   ],
   "e": "CircleCI's order is: a variable set inline in the shell command, then the step's `environment`, then the job's `environment`, then built-in variables, then contexts, then project variables. The job's value wins.",
   "w": [
    "A context comes after the job's `environment` key in the order.",
    "",
    "Project variables come last in the order.",
    "Setting a name in several places is allowed; the order decides the value."
   ],
   "s": "https://circleci.com/docs/guides/security/env-vars/",
   "from": [
    "gaps-infra-2026-12-23:ginf-ci-04"
   ]
  },
  {
   "id": "ginf-ci-05",
   "t": "pipetools",
   "topics": [
    "pipetools"
   ],
   "roles": [
    "support"
   ],
   "imp": {
    "support": "more"
   },
   "q": "An iOS release job on a macOS executor signed builds fine for eleven months. Today it fails at the signing step, and nobody changed the config or the code. What do you check first?",
   "o": [
    "Whether signing needs the larger `m4pro.large` resource class",
    "Whether the npm cache key changed",
    "The expiry dates of the distribution certificate and the provisioning profile",
    "Whether the context that holds the signing password lost its restrictions"
   ],
   "a": [
    2
   ],
   "e": "Something that worked for months and broke with no change points to time. Apple's provisioning profiles carry an expiry date, usually no more than a year out, and list the certificates they accept. Renew, then update the signing bundle or the match repository.",
   "w": [
    "Signing does not depend on the size of the machine.",
    "A cache changes speed, not signing.",
    "",
    "Losing restrictions would give more people access; it would not break signing."
   ],
   "s": "https://developer.apple.com/documentation/technotes/tn3125-inside-code-signing-provisioning-profiles",
   "from": [
    "gaps-infra-2026-12-23:ginf-ci-05"
   ]
  },
  {
   "id": "ginf-ci-06",
   "t": "pipetools",
   "topics": [
    "pipetools"
   ],
   "roles": [
    "devops"
   ],
   "imp": {
    "devops": "more"
   },
   "q": "In Bamboo, a new job builds a .NET Framework solution with an MSBuild task. It waits in the queue while the Linux agents sit idle. What is the most likely cause?",
   "o": [
    "No connected agent has the capabilities the job requires: choosing the MSBuild executable in the task made it a requirement, and only a Windows agent with MSBuild has it",
    "Bamboo runs only one job of a plan at a time",
    "The deployment project has not approved a release yet",
    "Elastic agents must be stopped before remote agents take jobs"
   ],
   "a": [
    0
   ],
   "e": "An agent can run a job only if its capabilities match the job's requirements, and a job takes on the requirements of its tasks. Bamboo's MSBuild page says the executable you choose becomes a requirement of the task, and so of the job.",
   "w": [
    "",
    "Jobs in one stage run in parallel on several agents where agents are free.",
    "Deployment projects deploy releases made from builds; they don't hold back build jobs.",
    "Agent types work side by side; there is no such rule."
   ],
   "s": "https://confluence.atlassian.com/bamboo/msbuild-289277044.html",
   "from": [
    "gaps-infra-2026-12-23:ginf-ci-06"
   ]
  },
  {
   "id": "ginf-dbrelease-01",
   "t": "sql",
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
   "q": "This script runs with the default settings. The INSERT fails with a foreign key error, because ticket 9 is not in `dbo.Tickets`. What is in the database afterwards?",
   "x": "BEGIN TRANSACTION;\nINSERT INTO dbo.fix_log (TicketId, OrderId, OldStatus)\nSELECT 9, OrderId, Status FROM dbo.Orders WHERE BatchId = 77;\nUPDATE dbo.Orders SET Status = 'Closed' WHERE BatchId = 77;\nCOMMIT TRANSACTION;",
   "o": [
    "Nothing changed: an error inside a transaction always rolls the whole transaction back",
    "The orders are closed, and `dbo.fix_log` has no rows for them",
    "The orders are closed, and `dbo.fix_log` has the rows, because the error came after they were written",
    "The transaction stays open, waiting for someone to run ROLLBACK"
   ],
   "a": [
    1
   ],
   "e": "With `SET XACT_ABORT OFF`, the default, some run-time errors such as a foreign key violation roll back only the failing statement, and the batch goes on, so COMMIT saves the UPDATE. Microsoft's example on the SET XACT_ABORT page shows exactly this. `SET XACT_ABORT ON` and TRY...CATCH make the whole transaction roll back.",
   "w": [
    "With XACT_ABORT OFF, a foreign key error ends only that statement; the other statements run and the transaction commits.",
    "",
    "The failing statement itself is rolled back, so none of its rows are there.",
    "COMMIT still runs, because the batch goes on after a statement-level error."
   ],
   "s": "https://learn.microsoft.com/en-us/sql/t-sql/statements/set-xact-abort-transact-sql?view=sql-server-ver17",
   "from": [
    "gaps-infra-2026-12-23:ginf-dbrelease-01"
   ]
  },
  {
   "id": "ginf-dbrelease-02",
   "t": "sql",
   "topics": [
    "sql"
   ],
   "roles": [
    "analyst",
    "data-ai",
    "bi-ae"
   ],
   "imp": {
    "analyst": "more",
    "data-ai": "less",
    "bi-ae": "less"
   },
   "q": "The UPDATE changes exactly 3,120 rows, yet this script always rolls back. Why?",
   "x": "BEGIN TRANSACTION;\nUPDATE dbo.StaffShift SET ShiftCode = 'D'\nWHERE FacilityId = 17 AND ImportBatchId = 9071 AND ShiftCode = 'N';\nPRINT 'Update finished';\nIF @@ROWCOUNT <> 3120\n    ROLLBACK TRANSACTION;\nELSE\n    COMMIT TRANSACTION;",
   "o": [
    "`@@ROWCOUNT` counts only the rows of the last SELECT",
    "An UPDATE inside a transaction reports 0 rows until it commits",
    "The ELSE branch can't run inside a transaction",
    "PRINT resets `@@ROWCOUNT` to 0, so the check compares 0 with 3,120. Save it into a variable on the line after the UPDATE"
   ],
   "a": [
    3
   ],
   "e": "Microsoft's @@ROWCOUNT page lists PRINT, SET, BEGIN TRANSACTION and COMMIT TRANSACTION among the statements that reset it to 0. Read it into a variable straight after the statement you want to count.",
   "w": [
    "It reports the rows of the last statement of any kind, and here that is PRINT.",
    "It reports the rows affected at once, inside or outside a transaction.",
    "IF...ELSE works the same inside a transaction.",
    ""
   ],
   "s": "https://learn.microsoft.com/en-us/sql/t-sql/functions/rowcount-transact-sql?view=sql-server-ver17",
   "from": [
    "gaps-infra-2026-12-23:ginf-dbrelease-02"
   ]
  },
  {
   "id": "ginf-dbrelease-03",
   "t": "databases",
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
   "q": "A cleanup deletes 2 million old rows from a busy SQL Server table in one DELETE. Other sessions wait for minutes, and the log file keeps growing. Which change helps most?",
   "o": [
    "Delete in batches, for example `DELETE TOP (1000)` in a loop, so each transaction takes fewer locks and the log space can be reused between batches",
    "Wrap the DELETE in an explicit BEGIN TRANSACTION so it finishes faster",
    "Turn off lock escalation for the whole server with a trace flag",
    "Shrink the log file while the DELETE runs"
   ],
   "a": [
    0
   ],
   "e": "One statement that takes more than about 5,000 locks on a table can escalate to a table lock and block other sessions. Microsoft's fix is to break large operations into smaller transactions, as in its `DELETE TOP(1000)` loop. Smaller transactions also let log space be reused after a checkpoint or log backup.",
   "w": [
    "",
    "A longer transaction holds its locks and its log space longer.",
    "Microsoft calls the trace flags a workaround; the fix it gives is smaller transactions.",
    "An open transaction delays log truncation, so the space is still in use; the fix is to commit smaller pieces."
   ],
   "s": "https://learn.microsoft.com/en-us/troubleshoot/sql/database-engine/performance/resolve-blocking-problems-caused-lock-escalation",
   "from": [
    "gaps-infra-2026-12-23:ginf-dbrelease-03"
   ]
  },
  {
   "id": "ginf-dbrelease-04",
   "t": "databases",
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
   "q": "A developer edited changeset `data-team:billing-01` after it had run in test and production, to make `MeterRegion` `varchar(40)`. Now every `liquibase update` stops with `Validation Failed: 1 change sets check sum`. What is the safest fix?",
   "o": [
    "Run `liquibase clear-checksums` so Liquibase accepts the edited file",
    "Delete the changeset's row from DATABASECHANGELOG so it runs again",
    "Put billing-01 back as it was, and add a new changeset billing-04 that widens the column to `varchar(40)`",
    "Rename the changeset id to billing-01b so Liquibase treats it as new"
   ],
   "a": [
    2
   ],
   "e": "Liquibase knows a changeset by author, id and file, and compares its checksum with the stored one. After an edit, the database may differ from what the changelog says, so the update stops. The three ways Liquibase gives to clear the error (a null MD5SUM, `validCheckSum`, `clear-checksums`) only accept the new text; none of them runs it.",
   "w": [
    "Liquibase then stores the new checksum without running the changeset again, so databases that ran it keep `varchar(20)`.",
    "It would try to add a column that already exists, and the record of what ran is lost.",
    "",
    "The new id runs the edited ADD COLUMN again, which fails because the column exists."
   ],
   "s": "https://docs.liquibase.com/community/user-guide-5-0-5/what-is-a-changeset-checksum",
   "from": [
    "gaps-infra-2026-12-23:ginf-dbrelease-04"
   ]
  },
  {
   "id": "ginf-dbrelease-05",
   "t": "databases",
   "topics": [
    "databases"
   ],
   "roles": [
    "data-ai"
   ],
   "imp": {
    "data-ai": "more"
   },
   "q": "A pipeline agent was killed in the middle of `liquibase update`. Every run since sits waiting for the changelog lock. What do you do?",
   "o": [
    "Drop the DATABASECHANGELOGLOCK table, since Liquibase makes a new one",
    "Check that no other Liquibase run is working on that database (the LOCKEDBY column says who took the lock), then run `liquibase release-locks`",
    "Run `liquibase clear-checksums`, which also clears the lock",
    "Wait, because the lock clears itself after an hour"
   ],
   "a": [
    1
   ],
   "e": "DATABASECHANGELOGLOCK sets LOCKED to 1 while an update runs, so two runs never change the database at once. If Liquibase does not exit cleanly, the row can stay locked; `liquibase release-locks` runs `UPDATE DATABASECHANGELOGLOCK SET LOCKED=0`. Check first that nothing is still running.",
   "w": [
    "Too blunt: if another update is running, it loses its protection. Liquibase has a command for this.",
    "",
    "It clears the checksums in DATABASECHANGELOG, not the lock.",
    "Liquibase's docs say the lock may be left locked after an unclean exit, and that `release-locks` clears it."
   ],
   "s": "https://docs.liquibase.com/community/user-guide-5-0-5/what-is-the-database-changelog-lock-table",
   "from": [
    "gaps-infra-2026-12-23:ginf-dbrelease-05"
   ]
  },
  {
   "id": "ginf-dbrelease-06",
   "t": "bi",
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
   "q": "After a deployment from Test to Production, the Production report shows test data. Its semantic model connects to a SQL Server database by server and database name. What fixes it?",
   "o": [
    "Create a data source rule in the Development stage that points to the production server",
    "Edit the connection by hand in Production after every deployment",
    "Turn on Git integration for the Production workspace",
    "As the model's owner, add a data source rule on the Production stage that points to the production database, then deploy again"
   ],
   "a": [
    3
   ],
   "e": "A data source rule on the target stage switches the source to another of the same type, here SQL Server to SQL Server. Only the item's owner can create it, and a rule takes effect the next time you deploy to that stage.",
   "w": [
    "Rules can't be created in the development stage, and a rule belongs to the stage it is set on.",
    "It is easy to forget, and it is the job deployment rules are for.",
    "Git integration syncs a workspace with a branch; it doesn't switch data sources between stages.",
    ""
   ],
   "s": "https://learn.microsoft.com/en-us/fabric/cicd/deployment-pipelines/create-rules",
   "from": [
    "gaps-infra-2026-12-23:ginf-dbrelease-06"
   ]
  },
  {
   "id": "ginf-frontend-01",
   "t": "web",
   "topics": [
    "web",
    "webbase"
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
   "q": "A page must send the user's question as a POST with a JSON body and an `Authorization` header, and show the AI answer while it streams. Which client code fits?",
   "o": [
    "`new EventSource('/api/ask?q=' + question)`, with the token added to the URL too",
    "`new EventSource('/api/ask', { headers: { Authorization: token } })`",
    "`fetch('/api/ask', { method: 'POST', headers, body })`, then read `res.body` with a reader and append each event",
    "`fetch('/api/ask', ...)`, then `await res.json()` and show the result"
   ],
   "a": [
    2
   ],
   "e": "Only `fetch` can POST a body with custom headers and still read the reply as it arrives, through `res.body`. `EventSource` opens a GET to a URL, and the only option its constructor takes is `withCredentials`.",
   "w": [
    "`EventSource` cannot POST, and a token in a URL ends up in logs and browser history.",
    "The constructor has no `headers` option; its only option is `withCredentials`.",
    "",
    "`res.json()` waits for the whole body, so nothing shows until the answer is finished."
   ],
   "s": "https://developer.mozilla.org/en-US/docs/Web/API/EventSource/EventSource",
   "from": [
    "gaps-infra-2026-12-23:ginf-frontend-01"
   ]
  },
  {
   "id": "ginf-frontend-02",
   "t": "web",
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
   "q": "In an Angular 22 component, `ngOnInit()` runs `this.http.get('/api/history');` but the browser's Network tab shows no request at all. What is the most likely reason?",
   "o": [
    "HttpClient was never provided, so the call failed silently",
    "Nothing subscribes to the Observable, and HttpClient sends no request until something does",
    "Zoneless change detection blocks HTTP calls made in `ngOnInit`",
    "The fetch backend cannot send GET requests, so `withXhr()` is needed"
   ],
   "a": [
    1
   ],
   "e": "HttpClient produces cold Observables: no request happens until the Observable is subscribed, for example with `.subscribe(...)` or the `async` pipe. Since Angular 21, HttpClient can be injected by default, and it uses `fetch`.",
   "w": [
    "Since Angular 21 HttpClient is available for injection by default, so a missing provider is not the cause.",
    "",
    "Zoneless change detection decides when views update; it does not block requests.",
    "The default fetch backend sends any method; `withXhr()` only switches to XMLHttpRequest."
   ],
   "s": "https://angular.dev/guide/http/making-requests",
   "from": [
    "gaps-infra-2026-12-23:ginf-frontend-02"
   ]
  },
  {
   "id": "ginf-frontend-03",
   "t": "web",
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
   "q": "An Angular 22 app uses the default zoneless change detection. A component appends streamed text to a plain field, `this.answer += text`, inside an `async` loop that a button click starts. The text shows up only when the user clicks again. What fixes it?",
   "o": [
    "Wrap each update in `setTimeout`",
    "Show the text with `innerHTML` instead of `{{ answer }}`",
    "Call `fetch` again after each chunk",
    "Make `answer` a signal and call `this.answer.update(a => a + text)`"
   ],
   "a": [
    3
   ],
   "e": "In a zoneless app Angular checks the view after notifications such as a change to a signal that the template reads, or a template event handler running. A plain field changed later, after an `await`, sends no notification; a signal does.",
   "w": [
    "A timer is not one of the notifications that start change detection in a zoneless app.",
    "An `[innerHTML]` binding also updates only when change detection runs, and it opens a path for cross-site scripting.",
    "Another request does not tell Angular that a field changed.",
    ""
   ],
   "s": "https://angular.dev/guide/zoneless",
   "from": [
    "gaps-infra-2026-12-23:ginf-frontend-03"
   ]
  },
  {
   "id": "ginf-frontend-04",
   "t": "web",
   "topics": [
    "web",
    "webbase"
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
   "q": "Your Node.js 24 backend reads `process.env.MODEL_API_KEY`. The key is in a `.env` file next to `server.js`, yet the value is `undefined` when you start the server with `node server.js`. Why?",
   "o": [
    "Node.js reads `.env` only when you start it with `--env-file=.env` (or `--env-file-if-exists`), or when your code loads the file",
    "`process.env` works only in CommonJS files",
    "Environment variable names must be lowercase",
    "Node.js reads `.env` only in production mode"
   ],
   "a": [
    0
   ],
   "e": "`--env-file` loads variables from a file into `process.env`; since Node.js 24.10 and 22.21 the flag is no longer experimental. Without it, Node.js does not read the file. A variable already set in the environment wins over the file.",
   "w": [
    "",
    "`process.env` exists in ES modules and CommonJS alike.",
    "Names are case-sensitive on Linux and macOS, and uppercase names work.",
    "Node.js has no production mode that loads `.env`."
   ],
   "s": "https://nodejs.org/api/cli.html",
   "from": [
    "gaps-infra-2026-12-23:ginf-frontend-04"
   ]
  },
  {
   "id": "ginf-frontend-05",
   "t": "web",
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
   "q": "During development the Angular app runs with `ng serve` at `http://localhost:4200`, and the Node.js API at `http://localhost:3000`. Calls to the API fail with a CORS error in the console. What is the simplest fix for development?",
   "o": [
    "Turn off CORS checks in your browser",
    "Put the model key in the Angular app, so it can call the model directly",
    "Add `src/proxy.conf.json` that forwards `/api/**` to `http://localhost:3000`, set it as `proxyConfig` for `ng serve`, and call `/api/ask` with a relative URL",
    "Start the API on port 4200 as well, while `ng serve` is running"
   ],
   "a": [
    2
   ],
   "e": "The Angular CLI dev server can proxy requests: a proxy file maps `/api/**` to the backend, `proxyConfig` points the serve target at it, and `ng serve` must restart to pick up changes. The browser then talks to one origin, so CORS never applies.",
   "w": [
    "That hides the problem on your machine only, and it weakens the browser's protection.",
    "That sends the key to every user's browser.",
    "",
    "Two programs cannot listen on the same port at once."
   ],
   "s": "https://angular.dev/tools/cli/serve",
   "from": [
    "gaps-infra-2026-12-23:ginf-frontend-05"
   ]
  },
  {
   "id": "ginf-django-01",
   "t": "python",
   "topics": [
    "python",
    "web"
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
   "q": "A customer reports that opening an old link to a deleted order shows a server error page. Your log has this traceback. What is the best fix?",
   "x": "Traceback (most recent call last):\n  ... (framework lines trimmed)\n  File \"/app/orders/views.py\", line 8, in order_detail\n    order = Order.objects.get(pk=pk)\n  ... (framework lines trimmed)\norders.models.Order.DoesNotExist: Order matching query does not exist.",
   "o": [
    "Wrap the whole view in `try` and `except Exception`, and return an empty page",
    "Use `get_object_or_404(Order, pk=pk)`, so a missing order returns a 404",
    "Turn on `DEBUG` in production, so the customer sees the details",
    "Replace `get()` with `filter().first()` and let the template show nothing when it is `None`"
   ],
   "a": [
    1
   ],
   "e": "The last line says `get()` found no row, and an unhandled exception becomes a 500. Django's `get_object_or_404` calls `get()` but raises `Http404` instead of the model's `DoesNotExist`, so a missing order gets the honest answer: 404 Not Found.",
   "w": [
    "That hides every other bug too, and answers 200 for a record that does not exist.",
    "",
    "Django's docs say never to deploy with `DEBUG` on: it shows code and settings to anyone.",
    "The page would answer 200 with an empty page, so clients and monitors cannot tell that the order is gone."
   ],
   "s": "https://docs.djangoproject.com/en/6.1/topics/http/shortcuts/",
   "from": [
    "gaps-infra-2026-12-23:ginf-django-01"
   ]
  },
  {
   "id": "ginf-django-02",
   "t": "python",
   "topics": [
    "python",
    "databases"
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
   "q": "A DRF endpoint lists 100 orders, and its serializer shows each order's customer name through `source=\"customer.name\"`. `connection.queries` shows 101 queries for one request. What fixes it?",
   "o": [
    "Add a database index on the customer table's primary key",
    "Cache the whole response for five minutes",
    "Paginate the endpoint to 10 orders per page",
    "Set the viewset's queryset to `Order.objects.select_related(\"customer\")`"
   ],
   "a": [
    3
   ],
   "e": "One query for the orders plus one per order for its customer is the N+1 problem. `select_related` follows a foreign key with a SQL join, so the customers arrive in the same query and the count drops to 1.",
   "w": [
    "A primary key already has an index; the problem is the number of queries, not the speed of each.",
    "The first request after each expiry still makes 101 queries, and the data goes stale.",
    "Each page still makes one query per order; it only hides the problem in smaller pieces.",
    ""
   ],
   "s": "https://docs.djangoproject.com/en/6.1/ref/models/querysets/",
   "from": [
    "gaps-infra-2026-12-23:ginf-django-02"
   ]
  },
  {
   "id": "ginf-django-03",
   "t": "python",
   "topics": [
    "python",
    "databases"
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
   "q": "Before a release, your reviewer wants to see the exact SQL that migration `0005_order_status` will run on the production database. Which command shows it?",
   "o": [
    "`python manage.py sqlmigrate orders 0005`",
    "`python manage.py showmigrations orders`",
    "`python manage.py makemigrations --dry-run`",
    "`python manage.py migrate orders 0005 --fake`"
   ],
   "a": [
    0
   ],
   "e": "`sqlmigrate` prints the SQL for the named migration without running it, so a reviewer can check for a table rewrite or a long lock before production.",
   "w": [
    "",
    "It lists migrations and marks the applied ones; it shows no SQL.",
    "It shows what migrations would be made from model changes, not the SQL of an existing one.",
    "It marks the migration as applied without running it, which leaves the schema out of step with the record."
   ],
   "s": "https://docs.djangoproject.com/en/6.1/ref/django-admin/",
   "from": [
    "gaps-infra-2026-12-23:ginf-django-03"
   ]
  },
  {
   "id": "ginf-django-04",
   "t": "python",
   "topics": [
    "python",
    "pipelines"
   ],
   "roles": [
    "solutions",
    "data-ai"
   ],
   "imp": {
    "solutions": "more",
    "data-ai": "less"
   },
   "q": "A view creates an order inside `transaction.atomic()` and calls `send_receipt.delay(order.id)` in the same block. Now and then the Celery worker logs `Order.DoesNotExist` for an order that exists a second later. What is the best fix?",
   "o": [
    "Set `acks_late=True` on the task",
    "Add `autoretry_for=(Order.DoesNotExist,)` with a long backoff",
    "Call `send_receipt.delay_on_commit(order.id)`, so the task is sent only after the transaction commits",
    "Run more worker processes, so the task starts sooner"
   ],
   "a": [
    2
   ],
   "e": "The worker can pick up the task before the view's transaction commits, so it does not see the row yet. `delay_on_commit()`, added in Celery 5.4, sends the task after the commit.",
   "w": [
    "Late acknowledgment controls redelivery after a crash; the task still starts before the commit.",
    "Retries may hide the race, but every receipt waits for a failure first, and a rolled-back order is retried for nothing.",
    "",
    "Starting sooner makes the race worse."
   ],
   "s": "https://docs.celeryq.dev/en/stable/django/first-steps-with-django.html",
   "from": [
    "gaps-infra-2026-12-23:ginf-django-04"
   ]
  },
  {
   "id": "ginf-django-05",
   "t": "python",
   "topics": [
    "python",
    "api"
   ],
   "roles": [
    "solutions"
   ],
   "imp": {
    "solutions": "more"
   },
   "q": "A backend change renamed the serializer field `customer_name` to `customer_label`. The React app still compiled, and the order list showed blank names in production. Which practice would have caught this before release?",
   "o": [
    "Turn on TypeScript's strict mode in the frontend",
    "In CI, regenerate the OpenAPI schema with drf-spectacular and the types with openapi-typescript, then type-check the frontend",
    "Run `makemigrations --check` in CI",
    "Add a backend unit test that the serializer is valid"
   ],
   "a": [
    1
   ],
   "e": "With types generated from the contract, the frontend's use of `customer_name` stops compiling as soon as the field is renamed. Strict mode cannot help when the hand-written types still say the old name.",
   "w": [
    "Strict mode checks code against the types it has; the types were out of date.",
    "",
    "That checks database migrations, and a serializer field rename changes no table.",
    "The serializer is valid; the break is between the backend and the frontend."
   ],
   "s": "https://openapi-ts.dev/introduction",
   "from": [
    "gaps-infra-2026-12-23:ginf-django-05"
   ]
  },
  {
   "id": "ginf-access-01",
   "t": "itsupport",
   "topics": [
    "itsupport"
   ],
   "roles": [
    "support",
    "devops",
    "solutions"
   ],
   "imp": {
    "support": "more",
    "devops": "more",
    "solutions": "more"
   },
   "q": "An employee starts four months of parental leave on Monday and will return to the same job. The manager asks IT to make sure nobody can sign in as them meanwhile, and that everything works again on their return. The company uses Okta. What do you do?",
   "o": [
    "Deactivate the user now and reactivate it on return",
    "Delete the user now and create a new one on return",
    "Suspend the user now and unsuspend it on return",
    "Reset the password and keep the new one in the ticket"
   ],
   "a": [
    2
   ],
   "e": "Okta's suspend blocks sign-in and ends active sessions, but keeps the user's app assignments, groups, factors and admin roles, so the person comes back unchanged.",
   "w": [
    "Deactivation removes app assignments and deprovisions apps where that is turned on; after reactivation, apps may need to be assigned again.",
    "Deletion cannot be undone and removes groups and factors, so the person would come back as a stranger to every app.",
    "",
    "A password kept in a ticket can be used by anyone who reads the ticket. It changes who can sign in; it does not block sign-in."
   ],
   "s": "https://help.okta.com/en-us/content/topics/users-groups-profiles/usgp-deactivate-user-account.htm",
   "from": [
    "gaps-infra-2026-12-23:ginf-access-01"
   ]
  },
  {
   "id": "ginf-access-02",
   "t": "itsupport",
   "topics": [
    "itsupport",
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
   "q": "A contractor who left in March is rehired in December as an employee, and HR gives them a new worker ID in Workday. Microsoft's Workday connector matches workers to accounts by worker ID. What does provisioning do?",
   "o": [
    "It finds the old account by display name and enables it",
    "It creates a new account; the old one stays disabled",
    "It deletes the old account and creates a new one",
    "It enables the old account and gives it the new worker ID"
   ],
   "a": [
    1
   ],
   "e": "The match key is the worker ID. Microsoft's planning guide says a rehire with the same ID enables the existing account, and a rehire with a new ID gets a new account. Agree with HR before go-live which way rehires work, and clean up or link the old account.",
   "w": [
    "Matching is by the worker ID, not by name; that is the point of a stable key.",
    "",
    "Nothing deletes the old account; it stays disabled until someone cleans it up.",
    "The connector writes the employee ID only when it creates an account, so it does not move a new worker ID onto an old account."
   ],
   "s": "https://learn.microsoft.com/en-us/entra/identity/app-provisioning/plan-cloud-hr-provision",
   "from": [
    "gaps-infra-2026-12-23:ginf-access-02"
   ]
  },
  {
   "id": "ginf-access-03",
   "t": "itsupport",
   "topics": [
    "itsupport",
    "api"
   ],
   "roles": [
    "solutions",
    "data-ai",
    "devops"
   ],
   "imp": {
    "solutions": "more",
    "data-ai": "more",
    "devops": "less"
   },
   "q": "To pilot Workday provisioning, an engineer edits the live job's scoping filter so that only workers in the Sales department are in scope. What happens on the next cycle to the 900 workers in other departments who already have accounts?",
   "o": [
    "They are disabled or deleted, because they went out of scope",
    "Nothing, because scoping filters apply only to new hires",
    "They stay enabled but stop getting attribute updates",
    "Their accounts become guest accounts until HR moves them"
   ],
   "a": [
    0
   ],
   "e": "Microsoft's Workday tutorial warns that the provisioning engine by default disables or deletes users that go out of scope. Test a scope change with on-demand provisioning on a few users before touching a live job.",
   "w": [
    "",
    "The filter decides who is in scope on every cycle, not only for new hires.",
    "Microsoft says the default for users who go out of scope is to disable or delete them, not to leave them alone.",
    "Provisioning does not turn employees into guests; there is no such step."
   ],
   "s": "https://learn.microsoft.com/en-us/entra/identity/saas-apps/workday-inbound-tutorial",
   "from": [
    "gaps-infra-2026-12-23:ginf-access-03"
   ]
  },
  {
   "id": "ginf-access-04",
   "t": "itsupport",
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
   "q": "A quarterly Entra access review of the Finance app uses managers as reviewers, with auto apply on and the no-response setting at Remove access. Two managers are away for the whole review. What happens to their staff?",
   "o": [
    "The fallback reviewer gets their decisions automatically",
    "Nothing, because unanswered decisions keep current access",
    "The review stays open until every manager answers",
    "Their staff lose access to the Finance app when the review ends"
   ],
   "a": [
    3
   ],
   "e": "With Remove access and auto apply, users that nobody reviewed lose access when the review ends. Microsoft warns that this setting can revoke all access to the resource if reviewers do not respond. Reminders go out halfway, and the fallback reviewer covers only users with no manager in the directory.",
   "w": [
    "The fallback reviewer is for users who have no manager in the directory, not for managers who are away.",
    "That describes the No change setting, not Remove access.",
    "A review has a set duration and ends on its end date.",
    ""
   ],
   "s": "https://learn.microsoft.com/en-us/entra/id-governance/create-access-review",
   "from": [
    "gaps-infra-2026-12-23:ginf-access-04"
   ]
  },
  {
   "id": "ginf-access-05",
   "t": "itsupport",
   "topics": [
    "itsupport"
   ],
   "roles": [
    "support",
    "devops",
    "solutions",
    "data-ai",
    "analyst"
   ],
   "imp": {
    "support": "more",
    "devops": "more",
    "solutions": "more",
    "data-ai": "more",
    "analyst": "less"
   },
   "q": "An analyst moves from Finance to Sales. They ask to keep their Finance access just in case, because they still answer a few old questions. What should the access lifecycle do?",
   "o": [
    "Remove the Finance access after a short handover; if a real need remains, they request it with an approver and an end date",
    "Keep it, since the analyst is the same person with the same employer",
    "Keep it until the next yearly access review catches it",
    "Remove all of their access and set them up again as a new hire"
   ],
   "a": [
    0
   ],
   "e": "Adding new access without removing the old is how privilege creep happens. NIST SP 800-53 PS-5 asks you to review the ongoing need for access at each transfer, and an Entra automatic assignment policy can keep access for a set time after the person leaves the rule's scope, for handover.",
   "w": [
    "",
    "Access follows the job, not the person; a new job needs a new check.",
    "The review may be months away, and the old access stays open until then.",
    "That breaks the access the new job needs and adds needless work."
   ],
   "s": "https://learn.microsoft.com/en-us/entra/id-governance/entitlement-management-access-package-auto-assignment-policy",
   "from": [
    "gaps-infra-2026-12-23:ginf-access-05"
   ]
  },
  {
   "id": "ginf-access-06",
   "t": "itsupport",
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
   "q": "A marketing coordinator left yesterday. Their account is disabled and their sessions are revoked. The team's social media account uses one shared login that the coordinator knew. What is the next step?",
   "o": [
    "Nothing, because the coordinator's account is disabled",
    "Ask the coordinator to confirm in writing that they will not use it",
    "Change the shared password, keep it in the team's vault, and note the change in the leaver ticket",
    "Delete the social media account and open a new one"
   ],
   "a": [
    2
   ],
   "e": "The shared login does not go through the coordinator's account, so disabling that account changes nothing there. NIST SP 800-53 AC-2 k asks that shared account passwords be changed when someone leaves the group, and the ticket line is the record.",
   "w": [
    "The shared login does not use the coordinator's account at all, so disabling it does not protect the shared login.",
    "A promise is not a control, and the password still works.",
    "",
    "That loses the followers and history for no reason; changing the password is enough."
   ],
   "s": "https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final",
   "from": [
    "gaps-infra-2026-12-23:ginf-access-06"
   ]
  },
  {
   "id": "ginf-k8s-self-01",
   "t": "k8s",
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
   "q": "Someone deleted a namespace by mistake an hour ago, on one RKE2 cluster and on one AKS cluster. The rest of each cluster is fine. What is the best recovery on each?",
   "o": [
    "Restore the last etcd snapshot on both, since every cluster keeps its state in etcd.",
    "Re-apply the namespace from Git or a backup on both; on RKE2 a full etcd restore is possible but would undo every other change since the snapshot.",
    "Ask Microsoft support to restore AKS's 30-minute etcd backup, and restore an RKE2 snapshot.",
    "Run `kubectl rollout undo` in the namespace on both clusters."
   ],
   "a": [
    1
   ],
   "e": "On RKE2, `rke2 server --cluster-reset --cluster-reset-restore-path` brings back the whole cluster as it was at the snapshot, so it is a last resort when only one namespace is broken. On AKS there is no etcd restore at all: Microsoft backs up etcd every 30 minutes, but the backups are not available to customers and on-demand restore is not a feature. Your own copies, such as manifests in Git or AKS Backup, are the way back.",
   "w": [
    "AKS offers no etcd restore, and on RKE2 a full restore also throws away every other change made since the snapshot.",
    "",
    "Microsoft's support policy says its etcd backups are not available to anyone and restore is not offered as a feature.",
    "`kubectl rollout undo` rolls a Deployment back to an earlier revision; it cannot bring back deleted objects."
   ],
   "s": "https://learn.microsoft.com/en-us/azure/aks/support-policies",
   "from": [
    "gaps-infra-2026-12-23:ginf-k8s-self-01"
   ]
  },
  {
   "id": "ginf-k8s-self-02",
   "t": "k8s",
   "topics": [
    "k8s"
   ],
   "roles": [
    "devops"
   ],
   "imp": {
    "devops": "more"
   },
   "q": "A cluster has 3 RKE2 servers and 10 agents on v1.35. You must reach v1.37. Which plan follows RKE2's upgrade rules?",
   "o": [
    "Upgrade the 10 agents to v1.37 first, so the workloads see the new kubelet, then the 3 servers together.",
    "Upgrade the 3 servers straight to v1.37, one at a time, then the agents.",
    "Upgrade the servers to v1.36 one at a time, then the agents; then do the same again for v1.37.",
    "Upgrade all 13 nodes to v1.37 at once in a maintenance window, so the versions never differ."
   ],
   "a": [
    2
   ],
   "e": "RKE2's manual upgrade page says to upgrade the server nodes first, one at a time, and the agents only after all servers are done. It also says the plan must not skip intermediate minor versions, so v1.35 goes to v1.36 on every node before any node goes to v1.37.",
   "w": [
    "RKE2 says servers first, then agents, and one server at a time.",
    "This skips v1.36, and RKE2 says not to skip intermediate minor versions.",
    "",
    "RKE2 says one server at a time; stopping all three servers at once takes the whole control plane down."
   ],
   "s": "https://docs.rke2.io/upgrades/manual",
   "from": [
    "gaps-infra-2026-12-23:ginf-k8s-self-02"
   ]
  },
  {
   "id": "ginf-k8s-self-03",
   "t": "k8s",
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
   "q": "Your controller creates a cloud database for each `Database` object. Once, the cloud API created the database but timed out before answering. Reconcile returned an error, and now the account has two databases for one object. What is the right fix?",
   "o": [
    "Return `Requeue: true` instead of the error, so controller-runtime does not retry.",
    "Turn off retries for the controller, so each change runs Reconcile only once.",
    "Watch only create events, so updates never call Reconcile.",
    "Before creating, look for a database that already belongs to this object, for example by a name built from the object, and record its ID in the status."
   ],
   "a": [
    3
   ],
   "e": "Reconcile can run many times for one object: controller-runtime requeues the request with exponential backoff after an error, and Reconcile receives only the name and namespace, not the event. The kubebuilder book says the loop must be idempotent, so it must read the actual state first and create only what is missing.",
   "w": [
    "`Requeue` is deprecated, and requeueing would run the same create again anyway.",
    "Retries are how a controller recovers from errors; without them, a failed create would never be fixed.",
    "Reconcile is level-based and is not told which event fired; any later run would create a second copy again.",
    ""
   ],
   "s": "https://book.kubebuilder.io/reference/good-practices",
   "from": [
    "gaps-infra-2026-12-23:ginf-k8s-self-03"
   ]
  },
  {
   "id": "ginf-k8s-self-04",
   "t": "k8s",
   "topics": [
    "k8s",
    "support"
   ],
   "roles": [
    "support",
    "devops"
   ],
   "imp": {
    "support": "more",
    "devops": "less"
   },
   "q": "A customer runs your product in the `acme-app` namespace and sends the output of `kubectl cluster-info dump --output-directory=/tmp/dump`. Nothing from `acme-app` is in it. What do you tell them?",
   "o": [
    "Run it again with `--namespaces acme-app,kube-system` or `-A`; by default it covers only the current namespace and `kube-system`.",
    "Run it again without `--output-directory`, because pod logs go only to the screen.",
    "Install the support-bundle plugin first, because `cluster-info dump` cannot read namespaces it did not create.",
    "Nothing is wrong: the dump lists nodes only, so ask for `kubectl logs` from each pod instead."
   ],
   "a": [
    0
   ],
   "e": "kubectl's reference says `cluster-info dump` covers only the current namespace and `kube-system` unless you pass `--namespaces` or `-A` (`--all-namespaces`). It prints to standard output unless you set `--output-directory`, and it includes the logs of the pods it dumps.",
   "w": [
    "",
    "`--output-directory` only changes where the dump is written; pod logs are included either way.",
    "`cluster-info dump` reads any namespace you name; the support-bundle plugin is a separate tool, not a requirement.",
    "The dump includes pods and their logs for the namespaces it covers, not only nodes."
   ],
   "s": "https://kubernetes.io/docs/reference/kubectl/generated/kubectl_cluster-info/kubectl_cluster-info_dump/",
   "from": [
    "gaps-infra-2026-12-23:ginf-k8s-self-04"
   ]
  },
  {
   "id": "ginf-k8s-self-05",
   "t": "iac",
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
   "q": "A Crossplane v2 Composition has two function steps. The first composes an S3 bucket. You change the second step so that it returns only the IAM role it adds. On the next reconcile, the bucket is deleted. Why?",
   "o": [
    "In v2, a composed resource without a claim is garbage collected.",
    "Functions run in parallel, and the last one to finish replaces the others' output.",
    "Each function must pass on the desired state it received; whatever is missing from the final desired state is deleted.",
    "The first step must be a native patch and transform block, not a function, to keep its resources."
   ],
   "a": [
    2
   ],
   "e": "Crossplane runs the pipeline steps in order. Each function receives the desired state built by the steps before it and returns it with its changes, and Crossplane applies the final desired state with server-side apply. The docs warn that functions must pass along desired state they do not change, or Crossplane deletes it.",
   "w": [
    "New v2 composite resources do not use claims at all, and nothing is deleted for lacking one.",
    "Steps run one after another, in the order listed.",
    "",
    "v2 removed native patch and transform; composition runs only through functions."
   ],
   "s": "https://docs.crossplane.io/latest/composition/compositions/",
   "from": [
    "gaps-infra-2026-12-23:ginf-k8s-self-05"
   ]
  },
  {
   "id": "ginf-otel-01",
   "t": "obs",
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
   "q": "Your API marks its server spans as Error whenever a client asks for an order that does not exist and gets a 404. The error-rate SLO is burning. What do the OpenTelemetry HTTP conventions say?",
   "o": [
    "Mark 4xx server spans as Error, because the request did not succeed",
    "Leave the server span's status unset for a 4xx; the calling client's span should be the error",
    "Mark 4xx server spans as Ok, so they count as good events",
    "Drop 4xx spans in the Collector, because they are the clients' mistakes"
   ],
   "a": [
    1
   ],
   "e": "The HTTP span conventions say a server span's status MUST stay unset for 4xx codes, and a client span SHOULD be set to Error. A 5xx makes the span an error. So a missing order counts against the caller, not against your service's error rate, and an instrumentation that marks 404s as errors makes the SLO burn for other people's mistakes.",
   "w": [
    "That counts the client's mistake as your failure, which is exactly what the rule avoids.",
    "",
    "OpenTelemetry says it is rarely necessary to set Ok; unset already means no error was recorded.",
    "Dropping them hides real traffic and skews counts; the status rule is enough."
   ],
   "s": "https://opentelemetry.io/docs/specs/semconv/http/http-spans/",
   "from": [
    "gaps-infra-2026-12-23:ginf-otel-01"
   ]
  },
  {
   "id": "ginf-otel-02",
   "t": "obs",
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
   "q": "A team sets the variables below in every service, then adds a Collector whose tail sampling policy keeps every trace with an error. Most failed checkouts still have no trace. Why?",
   "x": "OTEL_TRACES_SAMPLER=parentbased_traceidratio\nOTEL_TRACES_SAMPLER_ARG=0.1",
   "o": [
    "The policy needs a longer `decision_wait` to see the errors",
    "The Collector cannot read span status from OTLP data",
    "The SDK keeps about 1 trace in 10, chosen when each trace starts, so most failed ones never reach the Collector",
    "`parentbased_traceidratio` samples by status, so errors need an argument of 1.0"
   ],
   "a": [
    2
   ],
   "e": "Head sampling decides when a trace starts, from its trace ID, before anyone knows it will fail. With a ratio of 0.1 the SDKs export about one trace in ten, and the tail sampler can only keep the errors among those. Leave the SDK at its default, `parentbased_always_on`, and let the tail decide.",
   "w": [
    "`decision_wait` is how long the Collector waits for a trace's spans; it cannot bring back traces that were never sent.",
    "Span status is part of OTLP data, and the `status_code` policy reads it.",
    "",
    "The ratio sampler looks only at the trace ID and knows nothing about errors."
   ],
   "s": "https://opentelemetry-python.readthedocs.io/en/latest/sdk/trace.sampling.html",
   "from": [
    "gaps-infra-2026-12-23:ginf-otel-02"
   ]
  },
  {
   "id": "ginf-otel-03",
   "t": "obs",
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
   "q": "A customer keeps 1 trace in 4 in the OpenTelemetry SDK (`OTEL_TRACES_SAMPLER_ARG=0.25`) and sends them to Honeycomb. Their request count there is about a quarter of the load balancer's. What fixes the count?",
   "o": [
    "Add the resource attribute `SampleRate=4`, so Honeycomb weighs each event as 4",
    "Divide every COUNT by 4 in a calculated field",
    "Use COUNT_DISTINCT of `trace.trace_id`, which corrects for sampling",
    "Raise the dataset's retention, so Honeycomb keeps every event"
   ],
   "a": [
    0
   ],
   "e": "Honeycomb weighs sampled data by its sample rate. For a `TraceIdRatioBased` sampler of 1/N, its Python guide says to create a resource attribute `SampleRate` with the value N, a positive integer, for example `OTEL_RESOURCE_ATTRIBUTES=\"SampleRate=4\"`. Then counts, sums and percentiles are scaled back up.",
   "w": [
    "",
    "Dividing makes the count smaller still; it has to be multiplied by 4, which Honeycomb does once it knows the rate.",
    "Honeycomb says COUNT_DISTINCT does not compensate for the sample rate.",
    "Retention is how long data is kept; the dropped traces were never sent."
   ],
   "s": "https://docs.honeycomb.io/send-data/python/opentelemetry-sdk/",
   "from": [
    "gaps-infra-2026-12-23:ginf-otel-03"
   ]
  },
  {
   "id": "ginf-otel-04",
   "t": "obs",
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
   "q": "A board groups spans by `http.response.status_code`. Spans from one team, who set that attribute by hand, fill it. Spans from the Python services, which use the Flask instrumentation, have only `http.status_code`. What explains it?",
   "o": [
    "Flask spans don't record status codes, so add them by hand",
    "The backend renames attributes per dataset",
    "`http.status_code` is the stable name, and the other team is wrong",
    "Python instrumentations keep the older names unless `OTEL_SEMCONV_STABILITY_OPT_IN` is set, for example to `http/dup`"
   ],
   "a": [
    3
   ],
   "e": "As of December 2026, the OpenTelemetry Python docs say that when the variable is unset, instrumentations keep emitting the previous experimental conventions. `http` switches to the stable names and stops the old ones; `http/dup` sends both, which helps while boards and alerts move to the new names.",
   "w": [
    "The status code is there, under the older name `http.status_code`.",
    "The backend stores the names it receives; the two services send different names.",
    "The stable name is `http.response.status_code`; `http.status_code` is the old one.",
    ""
   ],
   "s": "https://opentelemetry.io/docs/languages/python/instrumentation/",
   "from": [
    "gaps-infra-2026-12-23:ginf-otel-04"
   ]
  },
  {
   "id": "ginf-otel-05",
   "t": "obs",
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
   "q": "An alert says errors are up. In Datadog's Log Explorer you want the checkout service's error logs whose attribute `http.status_code` is 503. Which query fits?",
   "o": [
    "`@service:checkout @status:error http.status_code:503`",
    "`service=checkout AND status=error AND http.status_code=503`",
    "`service:checkout status:error @http.status_code:503`",
    "`checkout error 503`, because free text searches every attribute"
   ],
   "a": [
    2
   ],
   "e": "In Datadog's search syntax, reserved attributes such as `service` and `status` are written without `@`, other attributes take an `@` prefix, and a space means AND. Free text searches the message and a few fields, not every attribute; `*:503` would search all attributes.",
   "w": [
    "It has the prefixes backwards: reserved attributes take no `@`, and other attributes need one.",
    "The syntax is `key:value` with a colon, not `=`.",
    "",
    "Free text looks at the message and some fields, so a 503 held only in an attribute can be missed."
   ],
   "s": "https://docs.datadoghq.com/logs/explorer/search_syntax/",
   "from": [
    "gaps-infra-2026-12-23:ginf-otel-05"
   ]
  },
  {
   "id": "ginf-otel-06",
   "t": "sre",
   "topics": [
    "sre",
    "obs"
   ],
   "roles": [
    "devops",
    "solutions"
   ],
   "imp": {
    "devops": "less",
    "solutions": "more"
   },
   "q": "An SRE runs three Collector instances behind a round-robin load balancer, each with the same tail sampling policy that keeps traces with errors. Kept error traces often lack spans from some services. What is the fix?",
   "o": [
    "Raise `num_traces`, so each instance holds more traces",
    "Put a first layer of Collectors with the load balancing exporter, which sends all spans of a trace to the same tail sampling instance",
    "Change the policy from `status_code` to `probabilistic`",
    "Lower `decision_wait`, so each instance decides before spans move on"
   ],
   "a": [
    1
   ],
   "e": "The tail sampling processor needs every span of a trace on the same Collector instance. Round robin spreads one trace over three instances, and each decides on its own fragment. The processor's README suggests two layers: the load balancing exporter in front, which routes by trace ID, and the tail samplers behind it.",
   "w": [
    "More room helps when traces are evicted for lack of memory; it does not bring the missing spans to the right instance.",
    "",
    "A probabilistic policy also decides per instance, and it would stop keeping every error.",
    "A shorter wait makes it more likely that late spans miss the decision."
   ],
   "s": "https://github.com/open-telemetry/opentelemetry-collector-contrib/blob/main/processor/tailsamplingprocessor/README.md",
   "from": [
    "gaps-infra-2026-12-23:ginf-otel-06"
   ]
  },
  {
   "id": "ginf-gpu-01",
   "t": "diag",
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
   "q": "At 02:10 a customer's 16-node training job slows down. On node `gpu-07` the kernel log shows the line below, and the scheduler now offers 7 of its 8 GPUs. What do you do first?",
   "x": "NVRM: Xid (PCI:0000:ca:00): 79, pid='<unknown>', name=<unknown>, GPU has fallen off the bus.",
   "o": [
    "Run `dcgmi diag -r 3` on the node right away, while the job still runs, to confirm the fault.",
    "Restart the customer's application on the same node, since Xid 79 is usually an application bug.",
    "Drain the node so no new work lands, save `sudo nvidia-bug-report.sh`, and open a case with the system vendor.",
    "Leave it until the next maintenance window, since the other 7 GPUs still work."
   ],
   "a": [
    2
   ],
   "e": "Xid 79 means the GPU has fallen off the bus. NVIDIA's Xid catalog gives it the action `CONTACT_SUPPORT`, and its triage guide says to drain the node, then report. Save the bug report before any reset or reboot, because the vendor asks for it.",
   "w": [
    "DCGM diagnostics are invasive and need exclusive access to the GPUs; run them after draining.",
    "NVIDIA's catalog sends Xid 79 to support; restarting the app is the action for faults such as Xid 13.",
    "",
    "NVIDIA's action for Xid 79 is to contact support, and leaving the node in service lets new jobs land on a faulty server."
   ],
   "s": "https://docs.nvidia.com/deploy/gpu-debug-guidelines/gpu-node-triage.html",
   "from": [
    "gaps-infra-2026-12-23:ginf-gpu-01"
   ]
  },
  {
   "id": "ginf-gpu-02",
   "t": "diag",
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
   "q": "On an A100 node, `nvidia-smi -q -d ROW_REMAPPER` shows one row remapped after an uncorrectable error, a remap still pending, and no remapping failure. Jobs still run. What is the right plan?",
   "o": [
    "Drain the node when convenient, let the work finish, and reset the GPU so the remap takes effect; no RMA yet.",
    "Open an RMA now, because any uncorrectable error means the GPU is bad.",
    "Do nothing: remaps take effect on their own without a reset.",
    "Reboot the node at once, even mid-job, because a pending remap corrupts every job."
   ],
   "a": [
    0
   ],
   "e": "Row remapping points the faulty row to a reserved one, but the GPU must be reset for the remap to take effect; NVIDIA's catalog gives the remap event (Xid 63) the action `RESET_GPU_DEFERRED`. The RMA criterion is the remapping failure flag, validated by the field diagnostic, and here it is not set.",
   "w": [
    "",
    "NVIDIA's RMA criterion is a set remapping failure flag confirmed by the field diagnostic, not one remapped row.",
    "nvidia-smi's docs say the GPU must be reset for a pending remap to go into effect.",
    "A deferred reset is enough: NVIDIA's triage guide keeps the node running until a convenient time when only a remap was recorded."
   ],
   "s": "https://docs.nvidia.com/deploy/a100-gpu-mem-error-mgmt/index.html",
   "from": [
    "gaps-infra-2026-12-23:ginf-gpu-02"
   ]
  },
  {
   "id": "ginf-gpu-03",
   "t": "k8s",
   "topics": [
    "k8s",
    "hardware"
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
   "q": "Two teams share an 8-GPU H100 80GB node for small inference models. Team A's job sometimes fills most of a GPU's memory, and Team B must not be hurt when that happens. Which setup fits?",
   "o": [
    "Time-slicing with `replicas: 4`, so each pod gets a quarter of each GPU.",
    "MIG, for example two `3g.40gb` instances per GPU, so each team's pods get their own memory and cache path.",
    "Set `nvidia.com/gpu: 0.5` in each pod's limits.",
    "Give both teams whole GPUs and let the device plugin overcommit them."
   ],
   "a": [
    1
   ],
   "e": "MIG splits a supported GPU into up to seven GPU instances with isolated paths through the cache and memory; an H100 80GB can be two `3g.40gb` instances. Time-slicing only takes turns, with no memory or fault isolation between replicas.",
   "w": [
    "Time-slicing gives no memory or fault isolation, so Team A can still use up memory that Team B needs.",
    "",
    "Extended resources such as `nvidia.com/gpu` are whole numbers only; a fraction is not allowed.",
    "Kubernetes cannot overcommit extended resources such as `nvidia.com/gpu`."
   ],
   "s": "https://docs.nvidia.com/datacenter/tesla/mig-user-guide/index.html",
   "from": [
    "gaps-infra-2026-12-23:ginf-gpu-03"
   ]
  },
  {
   "id": "ginf-gpu-04",
   "t": "k8s",
   "topics": [
    "k8s"
   ],
   "roles": [
    "devops",
    "data-ai"
   ],
   "imp": {
    "devops": "less",
    "data-ai": "less"
   },
   "q": "Each team has its own namespace on a shared GPU cluster, and Team A must never hold more than 4 GPUs at once. Which line in Team A's ResourceQuota does it?",
   "o": [
    "`limits.nvidia.com/gpu: 4`",
    "`nvidia.com/gpu: 4`",
    "`count/nvidia.com/gpu: 4`",
    "`requests.nvidia.com/gpu: 4`"
   ],
   "a": [
    3
   ],
   "e": "For extended resources such as GPUs, Kubernetes allows only quota items with the `requests.` prefix, because extended resources cannot be overcommitted. A pod that would take Team A past 4 GPUs is rejected with a 403 error.",
   "w": [
    "Kubernetes allows only the `requests.` prefix for extended resources in a quota.",
    "Without the `requests.` prefix, the quota item is not allowed for an extended resource.",
    "The `count/` form counts API objects such as pods, not devices.",
    ""
   ],
   "s": "https://kubernetes.io/docs/concepts/policy/resource-quotas/",
   "from": [
    "gaps-infra-2026-12-23:ginf-gpu-04"
   ]
  },
  {
   "id": "ginf-gpu-05",
   "t": "capacity",
   "topics": [
    "capacity",
    "power",
    "hardware"
   ],
   "roles": [
    "pm",
    "dc-capacity",
    "solutions"
   ],
   "imp": {
    "pm": "more",
    "dc-capacity": "more",
    "solutions": "less"
   },
   "q": "A customer wants 3 DGX B200 servers in one cabinet rated for 30 kW. What is the first problem to raise?",
   "o": [
    "Three DGX B200 can draw up to 42.9 kW, more than the cabinet's 30 kW, before any switches.",
    "DGX B200 needs a liquid cooling loop, so the cabinet must be converted first.",
    "Each server needs 10 InfiniBand links, so the cabinet runs out of switch ports.",
    "Three servers are fewer than one scalable unit, so NVIDIA does not support them."
   ],
   "a": [
    0
   ],
   "e": "The DGX B200 user guide gives a maximum power of 14.3 kW per system, so three can draw up to 42.9 kW. Plan the cabinet, its PDUs and the cooling for that peak, or spread the servers over more cabinets.",
   "w": [
    "",
    "The DGX B200 user guide gives an airflow figure, 1,550 CFM, for cooling by air; the blocking issue here is power.",
    "Each DGX B200 has 8 ConnectX-7 ports for the compute fabric plus 2 BlueField-3 cards; ports are a switch question, not the cabinet's limit.",
    "A scalable unit is NVIDIA's building block for large clusters, not a minimum size for running servers."
   ],
   "s": "https://docs.nvidia.com/dgx/dgxb200-user-guide/introduction-to-dgxb200.html",
   "from": [
    "gaps-infra-2026-12-23:ginf-gpu-05"
   ]
  },
  {
   "id": "ginf-gpu-06",
   "t": "diag",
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
   "q": "A Slurm node's GPU logged Xid 48 (a double-bit ECC error) and then Xid 63 during a job. You want the running job to finish, no new jobs to start, and then a GPU reset. Which command comes first?",
   "o": [
    "`scontrol update NodeName=gpu-07 State=DOWN Reason=\"Xid 48\"`",
    "`scontrol update NodeName=gpu-07 State=DRAIN Reason=\"Xid 48\"`",
    "`scontrol update NodeName=gpu-07 State=RESUME`",
    "`sinfo -R`"
   ],
   "a": [
    1
   ],
   "e": "Slurm's DRAIN means no new jobs may start on the node while existing jobs run to completion, and the node shows DRAINED once they finish. NVIDIA's triage guide says that after Xid 48 followed by Xid 63 or 64, you drain the node, wait for the work to finish and reset the GPU.",
   "w": [
    "DOWN stops all running and suspended jobs on the node, which kills the job you want to keep.",
    "",
    "RESUME returns a drained or down node to service; it does not take it out.",
    "`sinfo -R` lists why nodes are down or drained; it changes nothing."
   ],
   "s": "https://slurm.schedmd.com/scontrol.html",
   "from": [
    "gaps-infra-2026-12-23:ginf-gpu-06"
   ]
  },
  {
   "id": "ginf-mcp-01",
   "t": "llm",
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
   "q": "Your MCP server speaks only version 2026-07-28. It receives the request below and replies with error -32602. What is wrong with the request?",
   "x": "{\"jsonrpc\":\"2.0\",\"id\":6,\"method\":\"tools/list\",\"params\":{}}",
   "o": [
    "`tools/list` needs a `cursor` parameter",
    "The `id` must be a string, not a number",
    "It has no `_meta` with the protocol version and the client's capabilities, which every request must carry",
    "The client must send `notifications/initialized` first"
   ],
   "a": [
    2
   ],
   "e": "Under 2026-07-28 each request carries `io.modelcontextprotocol/protocolVersion` and `io.modelcontextprotocol/clientCapabilities` in `params._meta`, and a server must reject a request that lacks them with -32602 (Invalid params).",
   "w": [
    "The cursor is optional; it asks for the next page of a long list.",
    "An id may be a string or an integer; it must not be null.",
    "",
    "Version 2026-07-28 has no handshake; that notification belongs to the legacy `initialize` flow."
   ],
   "s": "https://modelcontextprotocol.io/specification/2026-07-28/basic",
   "from": [
    "gaps-infra-2026-12-23:ginf-mcp-01"
   ]
  },
  {
   "id": "ginf-mcp-02",
   "t": "llm",
   "topics": [
    "llm",
    "aitools"
   ],
   "roles": [
    "data-ai",
    "solutions"
   ],
   "imp": {
    "data-ai": "less",
    "solutions": "less"
   },
   "q": "Your client speaks both protocol eras. It starts a local server and sends `server/discover`. The reply is `{\"code\": -32601, \"message\": \"Method not found\"}`. What should the client do next?",
   "o": [
    "Treat it as a legacy server and fall back to the `initialize` handshake",
    "Stop: a server without `server/discover` is broken",
    "Send `server/discover` again with protocol version 2025-11-25 in `_meta`",
    "Send the same request again with a new id"
   ],
   "a": [
    0
   ],
   "e": "The stdio transport says a client that speaks both eras probes `server/discover` first. A discovery result or a recognized modern error, such as -32022 with a supported list, means a modern server. Any other error or a timeout means legacy, so fall back to `initialize`; the fallback must not depend on one error code.",
   "w": [
    "",
    "Legacy servers, version 2025-11-25 and earlier, have no `server/discover`; the client should fall back, not give up.",
    "Legacy versions do not read per-request `_meta`; they expect the `initialize` handshake.",
    "A repeat gets the same answer, and the error already tells the client that the server is legacy."
   ],
   "s": "https://modelcontextprotocol.io/specification/2026-07-28/basic/transports/stdio",
   "from": [
    "gaps-infra-2026-12-23:ginf-mcp-02"
   ]
  },
  {
   "id": "ginf-mcp-03",
   "t": "llm",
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
   "q": "You are building a first MCP server so that a People team can ask an AI app about employee records in the HR system. Which design should you start with?",
   "o": [
    "One `run_api_request` tool that takes any HTTP method and path, with an admin API key",
    "Read-only tools such as `find_employee` and `get_time_off_balance`, with a read-only service account, input checks and an audit log of each call",
    "Put the employee data into the tool descriptions, so the model never has to call a tool",
    "Read-write tools, all marked `readOnlyHint: true`, so that hosts do not interrupt users"
   ],
   "a": [
    1
   ],
   "e": "Start narrow and read-only: each tool does one thing, the credential can only read, the server checks every input, and each call is logged. Tools that change data can come later, with a person approving each call.",
   "w": [
    "One tool with an admin key lets any steered model do anything the key can do.",
    "",
    "Descriptions go to every user's model and are not access-controlled, so this leaks the data.",
    "Annotations are only hints; false ones defeat the host's checks, and the key can still write."
   ],
   "s": "https://modelcontextprotocol.io/specification/2026-07-28/server/tools",
   "from": [
    "gaps-infra-2026-12-23:ginf-mcp-03"
   ]
  },
  {
   "id": "ginf-mcp-04",
   "t": "llm",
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
   "q": "Your MCP server runs as three copies behind a load balancer, on version 2026-07-28. A `start_export` tool begins a long export, and a later `get_export` call must return it. How should `get_export` find the export?",
   "o": [
    "Keep it in the memory of the copy that started it, and turn on sticky sessions at the load balancer",
    "Look it up by the `Mcp-Session-Id` header",
    "Have the model keep the export's contents in the conversation",
    "Return an opaque `export_id` from `start_export`, store the export where every copy can read it, and take the ID as an argument of `get_export`"
   ],
   "a": [
    3
   ],
   "e": "Version 2026-07-28 says a request must not rely on earlier ones. State lives behind an explicit handle that the tool returns and later calls pass back, and the server checks the caller's authorization on each call.",
   "w": [
    "Any copy may get the next call, and the protocol does not promise that requests stay together.",
    "Version 2026-07-28 has no sessions, and servers ignore that header.",
    "The model's context is neither storage nor access control.",
    ""
   ],
   "s": "https://modelcontextprotocol.io/specification/2026-07-28/server/tools",
   "from": [
    "gaps-infra-2026-12-23:ginf-mcp-04"
   ]
  },
  {
   "id": "ginf-mcp-05",
   "t": "llm",
   "topics": [
    "llm",
    "python"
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
   "q": "You want your Python MCP server, which runs over stdio, to log every tool call. Which change is safe?",
   "o": [
    "`print(f\"called {name}\")` at the top of each tool",
    "`sys.stdout.write(f\"called {name}\\n\")` in the request loop",
    "`logging.basicConfig(level=logging.INFO)` once, then `logging.info(\"called %s\", name)`",
    "Add the log line to the text of every tool result"
   ],
   "a": [
    2
   ],
   "e": "On stdio, stdout carries only MCP messages, and the spec lets the server write logs to stderr. Python's `logging.basicConfig()` sends records to stderr by default.",
   "w": [
    "`print()` writes to stdout, so the client reads the line as a broken message.",
    "Same problem: anything on stdout must be a valid MCP message.",
    "",
    "The text reaches the model, wastes its context, and can leak details."
   ],
   "s": "https://modelcontextprotocol.io/specification/2026-07-28/basic/transports/stdio",
   "from": [
    "gaps-infra-2026-12-23:ginf-mcp-05"
   ]
  },
  {
   "id": "ginf-windows-01",
   "t": "itsupport",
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
    "data-ai": "more"
   },
   "q": "From your laptop you run `Invoke-Command -ComputerName APP01 -ScriptBlock { Get-ChildItem \\\\FILES01\\reports }`. Signed in on APP01 itself, the same `Get-ChildItem` works, but through `Invoke-Command` it fails with access denied. What is the best fix?",
   "o": [
    "Turn on CredSSP on every server so credentials always pass on",
    "Set resource-based Kerberos constrained delegation on FILES01 so it trusts APP01",
    "Add APP01 to the laptop's TrustedHosts list",
    "Raise `-ThrottleLimit` so the command gets more time"
   ],
   "a": [
    1
   ],
   "e": "This is the second hop: the session on APP01 cannot pass your credentials on to FILES01. Resource-based Kerberos constrained delegation is set on FILES01, needs no Domain Admin, and works for a file share. Microsoft's example is `Set-ADComputer -Identity $ServerC -PrincipalsAllowedToDelegateToAccount $ServerB`, here with FILES01 as ServerC and APP01 as ServerB. Passing a credential with `$Using:cred` also works.",
   "w": [
    "CredSSP works, but it leaves your credentials on APP01, where they can be stolen; Microsoft keeps it for the most trusted environments.",
    "",
    "TrustedHosts matters when Kerberos cannot be used, such as connecting by IP address; the first hop already works here.",
    "The throttle limit sets how many computers run at once; it has nothing to do with credentials."
   ],
   "s": "https://learn.microsoft.com/en-us/powershell/scripting/security/remoting/ps-remoting-second-hop",
   "from": [
    "gaps-infra-2026-12-23:ginf-windows-01"
   ]
  },
  {
   "id": "ginf-windows-02",
   "t": "scripts",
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
   "q": "A script disables 300 stale accounts. It has `[CmdletBinding(SupportsShouldProcess)]` and calls `$PSCmdlet.ShouldProcess('300 accounts', 'Disable')` once, before the `foreach` loop. A colleague runs it with `-WhatIf` and sees one line. What should change?",
   "o": [
    "Nothing; one line is enough for a review",
    "Replace the call with `Read-Host` asking for yes or no",
    "Set `$WhatIfPreference = $false` at the top of the script",
    "Call it inside the loop, with each account as the target, right before `Disable-ADAccount`"
   ],
   "a": [
    3
   ],
   "e": "Microsoft's ShouldProcess guide says to call it inside the loop, once per item and close to the change. Then `-WhatIf` prints one `What if:` line per account, `-Confirm` asks per account, and a real run with `-Verbose` writes the same line as verbose output.",
   "w": [
    "A reviewer cannot see which 300 accounts would be disabled, and `-Confirm` would ask only once for all of them.",
    "`Read-Host` breaks unattended runs and gives no `-WhatIf` or `-Confirm`.",
    "That turns off the dry run the colleague asked for.",
    ""
   ],
   "s": "https://learn.microsoft.com/en-us/powershell/scripting/learn/deep-dives/everything-about-shouldprocess",
   "from": [
    "gaps-infra-2026-12-23:ginf-windows-02"
   ]
  },
  {
   "id": "ginf-windows-03",
   "t": "netdeep",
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
   "q": "After a policy update, a server's backup agent on TCP 5000 stopped answering. A local admin added an allow rule, with no effect. The rules in force are below. What explains it, and what is the fix?",
   "x": "PS> Get-NetFirewallRule -PolicyStore ActiveStore -TracePolicyStore -Direction Inbound |\n      Where-Object DisplayName -like '*5000*' |\n      Select-Object DisplayName, Action, Enabled, PolicyStoreSourceType\n\nDisplayName              Action Enabled PolicyStoreSourceType\n-----------              ------ ------- ---------------------\nAllow backup agent 5000  Allow  True    Local\nBlock legacy ports 5000  Block  True    GroupPolicy",
   "o": [
    "An explicit block beats any conflicting allow, and this block comes from Group Policy, so narrow or remove it in the GPO",
    "Move the allow rule above the block rule",
    "Restart the firewall service so it loads the new rule",
    "Create the same allow rule inside the GPO, so both rules come from Group Policy"
   ],
   "a": [
    0
   ],
   "e": "Windows Firewall has no rule order. An explicit block beats a conflicting allow wherever the allow lives, and `PolicyStoreSourceType` shows the block comes from Group Policy. Change the block in the GPO, for example by scoping it so it no longer matches the backup traffic.",
   "w": [
    "",
    "There is no rule order to change; Windows Firewall applies precedence, not position.",
    "Stopping or restarting the firewall service is not a supported fix, and the active store shows the rule is already in force.",
    "An allow rule in the GPO still loses to the explicit block."
   ],
   "s": "https://learn.microsoft.com/en-us/windows/security/operating-system-security/network-security/windows-firewall/rules",
   "from": [
    "gaps-infra-2026-12-23:ginf-windows-03"
   ]
  },
  {
   "id": "ginf-windows-04",
   "t": "itsupport",
   "topics": [
    "itsupport"
   ],
   "roles": [
    "devops",
    "solutions"
   ],
   "imp": {
    "devops": "more",
    "solutions": "more"
   },
   "q": "A reporting service runs on three Windows Server 2022 hosts under a user account whose password has not changed in four years. The security team wants a managed account now. Which fits?",
   "o": [
    "A delegated managed service account (dMSA)",
    "A standalone managed service account shared by the three hosts",
    "A group managed service account (gMSA) that the three hosts may retrieve",
    "A new user account with a 30-character password"
   ],
   "a": [
    2
   ],
   "e": "A gMSA runs a service on several servers without anyone managing its password; the hosts in the allowed group retrieve it, and the domain changes it every 30 days by default. A dMSA is new in Windows Server 2025, and every machine that uses it must support dMSA, so it does not fit these hosts.",
   "w": [
    "dMSA arrived with Windows Server 2025, and every machine that uses the account must support it; these hosts run 2022.",
    "A standalone managed service account is limited to one server, so three hosts cannot share it.",
    "",
    "A long password still has to be stored, shared and changed by people; the problem stays."
   ],
   "s": "https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/group-managed-service-accounts/group-managed-service-accounts/manage-group-managed-service-accounts",
   "from": [
    "gaps-infra-2026-12-23:ginf-windows-04"
   ]
  },
  {
   "id": "ginf-windows-05",
   "t": "scripts",
   "topics": [
    "scripts",
    "api"
   ],
   "roles": [
    "devops",
    "solutions",
    "data-ai"
   ],
   "imp": {
    "devops": "more",
    "solutions": "more",
    "data-ai": "more"
   },
   "q": "A nightly PowerShell 7 job pulls the asset list from an inventory API that takes a bearer token. How should the job pass the token?",
   "o": [
    "Put the token in the script as a string, since the repository is private",
    "Save the token in a text file next to the script and add it with `-Headers`",
    "Call the API over http inside the company network, since that traffic is trusted",
    "Read the token at run time from the job's secret store as a SecureString, and call `Invoke-RestMethod -Authentication Bearer -Token $token` over https"
   ],
   "a": [
    3
   ],
   "e": "`-Authentication Bearer` with `-Token` takes a SecureString and sends the `Authorization: Bearer` header. `Invoke-RestMethod` refuses to send it over plain http unless you add `-AllowUnencryptedAuthentication`, which Microsoft does not recommend. Reading the token at run time keeps it out of the script and the repository.",
   "w": [
    "Anyone who can read the repository, its history or a copy of the script has the token.",
    "A text file next to the script is the same secret on disk, readable by anyone who can read the folder.",
    "`Invoke-RestMethod` refuses to send credentials over http unless forced, and the token would cross the network in clear.",
    ""
   ],
   "s": "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.utility/invoke-restmethod?view=powershell-7.6",
   "from": [
    "gaps-infra-2026-12-23:ginf-windows-05"
   ]
  },
  {
   "id": "ginf-windows-06",
   "t": "netdeep",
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
   "q": "A server drops connections from a new monitoring tool. You open `%windir%\\system32\\logfiles\\firewall\\pfirewall.log` and it is empty. What next?",
   "o": [
    "Turn on logging of dropped packets for the active profile with `Set-NetFirewallProfile -LogBlocked True`, reproduce the failure, then read the log",
    "Conclude that the firewall is not dropping anything",
    "Stop the firewall service and see whether the tool connects",
    "Search the Security log for event 4740"
   ],
   "a": [
    0
   ],
   "e": "Windows Firewall does not log dropped packets until you turn it on. Find the active profile with `Get-NetConnectionProfile`, set `-LogBlocked True` on it, reproduce, and look for the tool's address and port. If Group Policy manages the firewall, the setting may have to come from the GPO.",
   "w": [
    "",
    "An empty log means logging is off, not that nothing was dropped.",
    "Microsoft does not support stopping the firewall service; turn off a profile for a short test if you must.",
    "Event 4740 is an account lockout, not a firewall drop."
   ],
   "s": "https://learn.microsoft.com/en-us/powershell/module/netsecurity/set-netfirewallprofile",
   "from": [
    "gaps-infra-2026-12-23:ginf-windows-06"
   ]
  },
  {
   "id": "ginf-proxy-01",
   "t": "web",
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
   "q": "A tester set the iPhone's Wi-Fi proxy to Charles and installed the Charles certificate from `chls.pro/ssl`. Now every HTTPS page in Safari shows a certificate warning, and the app's calls fail. What step is missing?",
   "o": [
    "Turn on full trust for the Charles root in Settings, General, About, Certificate Trust Settings",
    "Change the proxy port from 8888 to 443, so HTTPS goes through",
    "Turn off SSL proxying in Charles, because iOS can't use it",
    "Install the certificate again from another computer's Charles"
   ],
   "a": [
    0
   ],
   "e": "Apple says a certificate installed with a profile isn't trusted for SSL until you turn on full trust under Certificate Trust Settings. Charles's steps for iOS end with the same switch.",
   "w": [
    "",
    "The port is where Charles listens, and HTTPS already goes through it; changing it does nothing for trust.",
    "SSL proxying works on iOS once the root is trusted. Turning it off stops the warnings only because Charles no longer reads the traffic.",
    "Each Charles installation makes its own root, so another computer's certificate wouldn't match this Charles."
   ],
   "s": "https://support.apple.com/en-us/102390",
   "from": [
    "gaps-infra-2026-12-23:ginf-proxy-01"
   ]
  },
  {
   "id": "ginf-proxy-02",
   "t": "web",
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
   "q": "Your team's Android app shows decrypted HTTPS in Charles when you run the debug build. The release build on the same phone fails every call to the same API host while Charles is on. Nothing else changed. Why?",
   "o": [
    "The release build's host is missing from the SSL Proxying list",
    "`debug-overrides` apply only when the app is debuggable, so the release build trusts only system certificates and refuses the Charles root",
    "Release builds can't use a Wi-Fi proxy",
    "The Charles root expired between the two runs"
   ],
   "a": [
    1
   ],
   "e": "Android's network security config ignores `debug-overrides` when `android:debuggable` is false. Apps that target Android 7.0 (API level 24) or higher trust only the pre-installed system certificates by default, so the release build rejects the certificate Charles signed.",
   "w": [
    "The list is about hosts, not builds, and both builds call the same host.",
    "",
    "Both builds use the phone's proxy setting; the release build reaches Charles and then rejects its certificate.",
    "The debug build trusts the same root at the same time, so the root is fine."
   ],
   "s": "https://developer.android.com/privacy-and-security/security-config",
   "from": [
    "gaps-infra-2026-12-23:ginf-proxy-02"
   ]
  },
  {
   "id": "ginf-proxy-03",
   "t": "webbase",
   "topics": [
    "webbase",
    "web"
   ],
   "roles": [
    "support",
    "analyst"
   ],
   "imp": {
    "support": "more",
    "analyst": "less"
   },
   "q": "A creative runs in a cross-origin iframe on a publisher's page. In Chrome's Console, `document.title` returns the publisher's title, not the creative's. How do you run code inside the creative's frame?",
   "o": [
    "Type `window.parent.document` in the Console",
    "Read `iframe.contentWindow.document` from the main page",
    "Pick the iframe in the Console's JavaScript context drop-down, which starts at `top`",
    "Turn on Preserve log, so the Console keeps the frame's messages"
   ],
   "a": [
    2
   ],
   "e": "Chrome's Console runs code in the context chosen in its JavaScript context drop-down, which is `top`, the main document, by default. Choosing the ad's browsing context lets you inspect and change its DOM. From the main page itself, the same-origin policy gives only very limited access to a cross-origin frame.",
   "w": [
    "`window.parent` points up from a frame; in the main page it is the main page itself.",
    "The same-origin policy blocks reading a cross-origin frame's document from the parent.",
    "",
    "Preserve log keeps messages across page loads; it does not change where your code runs."
   ],
   "s": "https://developer.chrome.com/docs/devtools/console/reference",
   "from": [
    "gaps-infra-2026-12-23:ginf-proxy-03"
   ]
  },
  {
   "id": "ginf-proxy-04",
   "t": "websec",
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
   "q": "After a security review, a merchant's checkout sends the header below. The Spreedly script loads, but the card number and CVV fields are blank boxes, and the Console reports a CSP violation. What fixes it?",
   "x": "Content-Security-Policy: script-src 'self' https://*.spreedly.com/; frame-src 'self'",
   "o": [
    "Add `frame-ancestors https://*.spreedly.com/` to the checkout page",
    "Remove `'self'` from `script-src`",
    "Ask Spreedly to send `X-Frame-Options: deny` on its frames",
    "Add `https://*.spreedly.com/` to `frame-src`, so the page may load Spreedly's iframes"
   ],
   "a": [
    3
   ],
   "e": "`frame-src` lists the sources a page may load iframes from, and an iframe from anywhere else is blocked. The header allows Spreedly's script but only the page's own origin for frames. Spreedly asks merchants to include `https://*.spreedly.com/` as a valid domain for its iFrame.",
   "w": [
    "`frame-ancestors` says who may embed the checkout page, not what the page may embed.",
    "The script already loads; removing `'self'` would block the merchant's own scripts.",
    "That header would forbid framing Spreedly's pages at all.",
    ""
   ],
   "s": "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/frame-src",
   "from": [
    "gaps-infra-2026-12-23:ginf-proxy-04"
   ]
  },
  {
   "id": "ginf-proxy-05",
   "t": "api",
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
   "q": "A merchant says every payment through one gateway has failed since 9:00, for every card, right after they rotated that gateway's API credentials. Another gateway in the same Spreedly account works. What do you check first?",
   "o": [
    "Ask buyers to try another card, because issuers are declining",
    "One failed transaction's transcript: a gateway reply about authentication or the merchant account points to the new credentials",
    "Retry each failed payment on the same gateway until it goes through",
    "Spreedly's rate limit, because many calls failed at once"
   ],
   "a": [
    1
   ],
   "e": "Spreedly's troubleshooting guide says production issues are almost always about required credentials, and that the best way to debug is the transcript of what Spreedly exchanged with the gateway. It is scrubbed of sensitive data, so you can attach it for the gateway's support. Every card failing on one gateway right after a credential change is a setup error, not a decline.",
   "w": [
    "Declines differ by card and bank; here every card fails on one gateway only, right after a change.",
    "",
    "A setup error fails the same way on every retry.",
    "Nothing points to a rate limit; the failures began with the credential change, on one gateway."
   ],
   "s": "https://developer.spreedly.com/docs/troubleshooting",
   "from": [
    "gaps-infra-2026-12-23:ginf-proxy-05"
   ]
  },
  {
   "id": "ginf-proxy-06",
   "t": "web",
   "topics": [
    "web",
    "webbase"
   ],
   "roles": [
    "analyst",
    "support"
   ],
   "imp": {
    "analyst": "more",
    "support": "more"
   },
   "q": "Testers say the app's video ads time out only on slow cellular networks. You are in the office on fast Wi-Fi, with the phone already going through Charles. How do you reproduce it?",
   "o": [
    "Map Local the ad response to a saved file",
    "Set a breakpoint on every ad request and wait before pressing Execute",
    "Turn on throttling with a low bandwidth and a high latency",
    "Add a Rewrite rule that puts a `Retry-After` header on the responses"
   ],
   "a": [
    2
   ],
   "e": "Charles can set the bandwidth to any number of bytes a second and the latency to any number of milliseconds, so fast Wi-Fi behaves like a weak network for everything that passes through it.",
   "w": [
    "Map Local answers from a local file, so the delay goes away instead of growing.",
    "A breakpoint holds requests one at a time by hand; it doesn't make the whole connection slow.",
    "",
    "Rewrite changes content, not speed, and the player may ignore that header."
   ],
   "s": "https://www.charlesproxy.com/documentation/proxying/throttling/",
   "from": [
    "gaps-infra-2026-12-23:ginf-proxy-06"
   ]
  },
  {
   "id": "ginf-vuln-01",
   "t": "websec",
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
    "data-ai": "more"
   },
   "q": "A customer's dashboard shows two open findings on an internet-facing service. Finding 1 has a CVSS base score of 9.3 and an EPSS score of 0.002. Finding 2 has a CVSS base score of 6.5 and is in CISA's KEV catalog. Their security lead wants to sort all findings by CVSS times EPSS. What do you advise?",
   "o": [
    "Sort by CVSS times EPSS; it combines severity and likelihood into one risk number.",
    "Fix finding 2 first because it is in KEV, and keep CVSS and EPSS as separate inputs instead of multiplying them.",
    "Fix finding 1 first, because a Critical CVSS score always outranks a Medium one.",
    "Wait for NVD to publish its own score for both findings, then sort by that."
   ],
   "a": [
    1
   ],
   "e": "KEV records exploitation that has already happened, and FIRST's guide says to treat a KEV entry as actively exploited whatever its EPSS score. FIRST also warns that multiplying EPSS by an ordinal score such as CVSS gives a number with no meaning, which it calls score laundering.",
   "w": [
    "FIRST calls this score laundering: CVSS is an ordinal severity scale and EPSS a probability, so their product has no meaning.",
    "",
    "The CVSS base score measures severity, not the chance of attack, and finding 2 is already being exploited.",
    "Since April 2026 NIST no longer routinely adds its own severity scores to most CVEs, and waiting leaves a KEV finding open."
   ],
   "s": "https://www.first.org/epss/using-epss",
   "from": [
    "gaps-infra-2026-12-23:ginf-vuln-01"
   ]
  },
  {
   "id": "ginf-vuln-02",
   "t": "websec",
   "topics": [
    "websec",
    "docker"
   ],
   "roles": [
    "support",
    "devops"
   ],
   "imp": {
    "support": "more",
    "devops": "more"
   },
   "q": "A customer runs Trivy and Grype on the same Debian-based image. Trivy reports 41 findings and Grype 63 (practice numbers). Most of Grype's extra rows have the match type `cpe-match`. What is the most likely reason for the gap?",
   "o": [
    "Grype has a newer database, so the extra rows are real flaws that Trivy has not learned about yet.",
    "Trivy hides every High and Critical finding unless you pass a flag.",
    "Grype fell back to matching CPE names against NVD for those packages, which its docs say may produce false positives; check each one against the advisory for that package.",
    "The two tools scanned different image tags."
   ],
   "a": [
    2
   ],
   "e": "Grype uses distribution feeds for OS packages and GitHub advisories for language packages, and falls back to CPE matching against NVD for binaries and other packages. Its docs say CPE matches may produce false positives and mark them with the match type `cpe-match`, such as the Python package `docker` matched to flaws in the Docker runtime.",
   "w": [
    "A newer database adds rows with the normal match types; `cpe-match` marks the name-matching fallback, not newer data.",
    "Trivy has no such default. It hides unfixed findings only when someone sets `--ignore-unfixed`.",
    "",
    "Different tags would change the package list itself; the `cpe-match` type points to how the packages were matched."
   ],
   "s": "https://oss.anchore.com/docs/guides/vulnerability/ecosystems/",
   "from": [
    "gaps-infra-2026-12-23:ginf-vuln-02"
   ]
  },
  {
   "id": "ginf-vuln-03",
   "t": "docker",
   "topics": [
    "docker",
    "linux",
    "websec"
   ],
   "roles": [
    "support",
    "devops"
   ],
   "imp": {
    "support": "more",
    "devops": "more"
   },
   "q": "A CircleCI customer asks whether their build image is affected by a new OpenSSL CVE. The image is built on a Red Hat Enterprise Linux base, and its installed `openssl` package has a lower version number than the upstream release that fixed the flaw. What do you check before you answer?",
   "o": [
    "Red Hat's advisory or VEX data for that CVE and package, because Red Hat often backports fixes into the older versions it ships.",
    "Nothing more: a version lower than the upstream fix means the image is affected.",
    "The CVE's EPSS score, since a low score means the image is not affected.",
    "Whether the image has a shell, because an image without a shell cannot be affected."
   ],
   "a": [
    0
   ],
   "e": "Red Hat says tools that judge only by version number give false positives, because it backports security fixes into the older package versions it ships. Its advisory and its VEX data say whether the shipped package is fixed.",
   "w": [
    "",
    "That is the version-only check Red Hat warns about; the fix may have been backported into the version it ships.",
    "EPSS estimates the chance of exploitation in the wild; it says nothing about whether this package in this image is vulnerable.",
    "No shell reduces what an attacker can do after getting in, but a vulnerable library is still vulnerable."
   ],
   "s": "https://access.redhat.com/security/updates/backporting",
   "from": [
    "gaps-infra-2026-12-23:ginf-vuln-03"
   ]
  },
  {
   "id": "ginf-vuln-04",
   "t": "websec",
   "topics": [
    "websec",
    "docker",
    "devsecops"
   ],
   "roles": [
    "support",
    "solutions"
   ],
   "imp": {
    "support": "more",
    "solutions": "more"
   },
   "q": "A customer writes: \"Your VEX file says not_affected for this CVE, but my scanner still shows it, and the package is clearly in the image.\" What is the best reply?",
   "o": [
    "The scanner is right and the VEX file is wrong, because a scanner reads the package list directly.",
    "Add the CVE to `.trivyignore` with no expiry date so it stops showing up.",
    "Not affected means a fix is planned for the next release, so the finding will clear then.",
    "Not affected can be true with the package present: the justification may say the vulnerable code is not present or is never run. Point to the justification, and show how to pass the VEX file to the scanner with `--vex`."
   ],
   "a": [
    3
   ],
   "e": "OpenVEX allows not_affected with the component present: four of its five justifications describe a component that is there but whose vulnerable code is absent, never runs, cannot be controlled by an attacker, or is blocked by built-in mitigations. A not_affected statement must carry a justification or an impact statement. Grype and Trivy both accept a `--vex` file and then hide the findings it covers.",
   "w": [
    "A scanner sees that the package is present; VEX adds what the scanner cannot see, such as whether the vulnerable code runs.",
    "An ignore entry with no expiry hides the finding with no reason on record. The supplier's VEX already carries the reason, and the scanner can read it.",
    "Not affected means no fix is needed. A planned fix is status affected, with an action statement, until the fix ships.",
    ""
   ],
   "s": "https://github.com/openvex/spec/blob/main/OPENVEX-SPEC.md",
   "from": [
    "gaps-infra-2026-12-23:ginf-vuln-04"
   ]
  },
  {
   "id": "ginf-vuln-05",
   "t": "devsecops",
   "topics": [
    "devsecops",
    "api"
   ],
   "roles": [
    "solutions",
    "data-ai"
   ],
   "imp": {
    "solutions": "more",
    "data-ai": "less"
   },
   "q": "An integration you built for a customer pulls findings from three scanners into Jira. After the first sync, Jira has three tickets for the same CVE in the same package of the same service, one per scanner. What should the integration do?",
   "o": [
    "Keep three tickets, so each scanner's team can close its own.",
    "Normalize each finding into one model, merge findings that share the flaw and the asset into one issue that lists all three sources, and open one ticket for the owner.",
    "Drop the findings from two of the scanners and keep only the one with the highest severity.",
    "Open a ticket only when all three scanners agree on a finding."
   ],
   "a": [
    1
   ],
   "e": "ArmorCode describes the same CVE from several scanners appearing as a single issue with all the sources attached, after it normalizes findings into a common model and removes duplicates. One issue per flaw and asset, routed to one owner, also keeps SLA counts honest.",
   "w": [
    "Three tickets for one fix triple the work and make the SLA counts wrong; the owner fixes the flaw once.",
    "",
    "Dropping sources loses evidence: a later scan by one tool may be the only one that sees the fix or a regression.",
    "Scanners often disagree on real flaws, so waiting for all three to agree hides true findings."
   ],
   "s": "https://www.armorcode.com/blog/managing-application-security-vulnerabilities",
   "from": [
    "gaps-infra-2026-12-23:ginf-vuln-05"
   ]
  },
  {
   "id": "ginf-vuln-06",
   "t": "devsecops",
   "topics": [
    "devsecops",
    "aws-core"
   ],
   "roles": [
    "solutions",
    "devops"
   ],
   "imp": {
    "solutions": "more",
    "devops": "less"
   },
   "q": "A prospect asks what a CSPM tool would have caught in their AWS account last quarter. Which finding is a CSPM check, not a code or package scan?",
   "o": [
    "A SQL injection flaw in the login form.",
    "A vulnerable version of a logging library inside a container image.",
    "A security group that allows 0.0.0.0/0 to SSH on port 22.",
    "A password committed to a Git repository."
   ],
   "a": [
    2
   ],
   "e": "CSPM checks cloud account settings against standards. AWS Security Hub CSPM's control [EC2.53] flags security groups that allow ingress from 0.0.0.0/0 to remote server administration ports, and it is in the CIS AWS Foundations Benchmark 5.0.0 list.",
   "w": [
    "That is a flaw in application code, found by SAST (reading source code) or DAST (testing the running app).",
    "That is a known flaw in a package, found by SCA or an image scanner.",
    "",
    "That is found by secret scanning of the repository, not by checking cloud settings."
   ],
   "s": "https://docs.aws.amazon.com/securityhub/latest/userguide/cis-aws-foundations-benchmark.html",
   "from": [
    "gaps-infra-2026-12-23:ginf-vuln-06"
   ]
  },
  {
   "id": "ginf-patch-01",
   "t": "itsupport",
   "topics": [
    "itsupport"
   ],
   "roles": [
    "support",
    "data-ai",
    "devops"
   ],
   "imp": {
    "support": "more",
    "data-ai": "more",
    "devops": "less"
   },
   "q": "You are setting up update rings for 2,000 Windows laptops. Which pilot ring will tell you the most before the broad rollout?",
   "o": [
    "The 40 IT staff laptops, because IT can fix problems themselves.",
    "About 200 laptops chosen to cover every hardware model, the key business apps and each site, used daily by ordinary staff.",
    "The 200 newest laptops, because they are the most likely to take the update well.",
    "A random 1% of laptops, picked again each month."
   ],
   "a": [
    1
   ],
   "e": "Microsoft's deployment plan says the pilot (its Limited ring) needs a representative sample of devices and applications, used regularly enough to give data, and warns that the IT department, lab devices and users with the newest hardware usually do not have a representative set of apps and drivers.",
   "w": [
    "IT devices belong in the first test ring. They rarely have the apps and drivers ordinary users have.",
    "",
    "The newest hardware is what Microsoft names as not representative; older models and their drivers are where problems hide.",
    "A random 1% of 2,000 is 20 laptops, which can miss a model or an app that only a few users have."
   ],
   "s": "https://learn.microsoft.com/en-us/windows/deployment/update/create-deployment-plan",
   "from": [
    "gaps-infra-2026-12-23:ginf-patch-01"
   ]
  },
  {
   "id": "ginf-patch-02",
   "t": "deployops",
   "topics": [
    "deployops",
    "linux"
   ],
   "roles": [
    "devops",
    "support"
   ],
   "imp": {
    "devops": "more",
    "support": "less"
   },
   "q": "Last night a Patch Manager run of `AWS-RunPatchBaseline`, with `Operation` set to `Install` and `RebootOption` set to `NoReboot`, succeeded on 40 Linux nodes. This morning the compliance view shows all 40 as non-compliant. What is the most likely reason?",
   "o": [
    "The patches failed to install and were rolled back.",
    "The nodes lost their SSM Agent after the update.",
    "Compliance data takes a week to refresh after an install.",
    "The patches are installed but wait for a restart, which Patch Manager reports as `INSTALLED_PENDING_REBOOT`, a non-compliant state."
   ],
   "a": [
    3
   ],
   "e": "With `NoReboot`, Patch Manager installs the patches but does not restart, so they show as `INSTALLED_PENDING_REBOOT`, and the node counts as non-compliant until it restarts and a new scan runs. With the default, `RebootIfNeeded`, it restarts the node when it installed anything.",
   "w": [
    "A failed install shows as `FAILED`, and the run would not have succeeded.",
    "Then the nodes would stop reporting, rather than report as non-compliant.",
    "Compliance is a snapshot from the last scan or install, with its capture time; it does not wait a week.",
    ""
   ],
   "s": "https://docs.aws.amazon.com/systems-manager/latest/userguide/patch-manager-aws-runpatchbaseline.html",
   "from": [
    "gaps-infra-2026-12-23:ginf-patch-02"
   ]
  },
  {
   "id": "ginf-patch-03",
   "t": "itsupport",
   "topics": [
    "itsupport"
   ],
   "roles": [
    "support",
    "data-ai"
   ],
   "imp": {
    "support": "more",
    "data-ai": "more"
   },
   "q": "On Wednesday afternoon the pilot ring reports that this month's update breaks the VPN client on one laptop model. The broad ring is set to be offered the update on Thursday. In Intune, what do you do first?",
   "o": [
    "Pause quality updates on the broad ring now, then use Uninstall on the pilot ring.",
    "Delete the update ring policies so no device gets the update.",
    "Wait until Thursday to see whether the broad ring has the same problem.",
    "Set the broad ring's deadline to 0 days so a fix arrives faster."
   ],
   "a": [
    0
   ],
   "e": "A pause stops quality updates on a ring for up to 35 days and reaches devices at their next check-in, so set it before the broad ring is offered the update. Uninstall rolls back the latest update for a whole ring at once, restarting devices without a delay option if needed, and also pauses that ring.",
   "w": [
    "",
    "That throws away the ring settings you need next month; a pause is Intune's documented way to stop a ring.",
    "That turns a pilot problem into a fleet outage; stopping the rollout is the reason the pilot exists.",
    "A shorter deadline forces the bad update faster, and there is no fix to deliver yet."
   ],
   "s": "https://learn.microsoft.com/en-us/intune/intune-service/protect/windows-10-update-rings",
   "from": [
    "gaps-infra-2026-12-23:ginf-patch-03"
   ]
  },
  {
   "id": "ginf-patch-04",
   "t": "linux",
   "topics": [
    "linux",
    "deployops"
   ],
   "roles": [
    "devops",
    "support"
   ],
   "imp": {
    "devops": "more",
    "support": "less"
   },
   "q": "After `dnf upgrade --security` on a RHEL web server, a script must decide whether this server restarts in tonight's window. Which check answers that?",
   "o": [
    "`uptime`, because a server up for more than 30 days always needs a restart.",
    "`systemctl status`, because failed services mean a restart is needed.",
    "`needs-restarting -r`, which exits with 1 when a restart is needed and 0 when it is not.",
    "`dnf history list`, because any new transaction means a restart."
   ],
   "a": [
    2
   ],
   "e": "`needs-restarting -r` only reports whether a reboot is required, with exit code 1 for yes and 0 for no, so a script or a patch job can decide server by server.",
   "w": [
    "Uptime says how long since the last restart, not whether the updated packages need one.",
    "Service status shows what is running now; it does not compare the installed packages with what is loaded.",
    "",
    "History lists what changed, but most package updates do not need a full restart."
   ],
   "s": "https://dnf-plugins-core.readthedocs.io/en/latest/needs_restarting.html",
   "from": [
    "gaps-infra-2026-12-23:ginf-patch-04"
   ]
  },
  {
   "id": "ginf-patch-05",
   "t": "itsupport",
   "topics": [
    "itsupport",
    "deployops"
   ],
   "roles": [
    "data-ai",
    "support",
    "devops"
   ],
   "imp": {
    "data-ai": "more",
    "support": "more",
    "devops": "less"
   },
   "q": "Your monthly report says 99% of laptops are compliant. A manager asks whether that is the whole fleet. Intune knows 2,000 laptops; 1,900 have checked in this month, and 1,881 of those run the current update. What do you report?",
   "o": [
    "99% compliant, since that is what the dashboard shows.",
    "1,881 of 2,000, about 94%, with the 100 laptops that have not checked in listed separately so someone chases them.",
    "100%, because laptops that have not checked in cannot be measured.",
    "1,881 of 1,900, about 99%, after dropping the 100 silent laptops from the fleet count."
   ],
   "a": [
    1
   ],
   "e": "Compliance counts against the whole fleet: 1,881 / 2,000 = 94.05%. The 100 laptops that have not checked in are unknown, not compliant, so they get their own line and an owner. Autopatch's reports, for example, describe each device's quality update status as Up to Date, Not up to Date or Not Ready.",
   "w": [
    "The 99% is measured only over laptops that reported, so it hides the 100 that did not.",
    "",
    "A laptop you cannot see may be the one that is unpatched; unknown is not compliant.",
    "Dropping laptops from the count makes the number look better and leaves them unpatched; they still exist and still connect."
   ],
   "s": "https://learn.microsoft.com/en-us/windows/deployment/windows-autopatch/monitor/windows-autopatch-windows-quality-and-feature-update-reports-overview",
   "from": [
    "gaps-infra-2026-12-23:ginf-patch-05"
   ]
  },
  {
   "id": "ginf-patch-06",
   "t": "itsupport",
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
   "q": "A county IT team approves Windows updates in WSUS on Windows Server 2022. Their manager read that WSUS was removed and wants it shut down this week. What is accurate as of December 2026?",
   "o": [
    "WSUS stopped receiving updates in 2025, so the PCs are already unpatched.",
    "WSUS was renamed Windows Autopatch and now updates PCs by itself.",
    "WSUS is still fully developed and gets new features every year.",
    "WSUS is no longer actively developed, but its features and content are still available and supported on current Windows Server releases; the Windows Server 2028 preview removes the role, so plan a move without a rushed shutdown."
   ],
   "a": [
    3
   ],
   "e": "Microsoft's Windows Server list says WSUS is no longer actively developed and that all existing capabilities and content continue to be available. Its Windows Server 2028 preview list removes the WSUS role and says WSUS stays supported in earlier releases, including Windows Server 2025, for each release's support lifecycle.",
   "w": [
    "Existing capabilities and content continue to be available, so WSUS still delivers updates.",
    "Autopatch is a separate cloud service that runs rings through Intune; it is not WSUS renamed.",
    "Microsoft lists it as no longer actively developed, so no new features are coming.",
    ""
   ],
   "s": "https://learn.microsoft.com/en-us/windows-server/get-started/removed-deprecated-features-windows-server",
   "from": [
    "gaps-infra-2026-12-23:ginf-patch-06"
   ]
  },
  {
   "id": "ginf-cloudcost-01",
   "t": "aws-core",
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
   "q": "Finance set up a Cost Categories split charge rule that spreads the shared networking account across three teams in proportion to their spend. The split looks right on the cost categories page, but your CUR 2.0 query and Cost Explorer still show the networking account unsplit. Why?",
   "o": [
    "The rule needs 24 hours to process, and then the CUR will show the split",
    "Split charge results appear only on the cost categories page; they do not change Cost Explorer or the CUR, so the split must be repeated in your own model",
    "Split charges work only on tags, and the networking account has no tags",
    "The CUR does not hold amortized cost, and split charges need it"
   ],
   "a": [
    1
   ],
   "e": "AWS says split charge results appear on the cost categories details page and do not appear in, or change, the Cost and Usage Report or Cost Explorer. For showback built on the CUR, apply the same proportional rule in your own SQL or tool.",
   "w": [
    "Waiting does not help: the split never reaches the CUR or Cost Explorer.",
    "",
    "Split charges work on cost category values, and categories can be defined by account, not only by tag.",
    "The CUR has the Savings Plan and reservation columns that amortized cost is built from; the cost type is not why the split is missing."
   ],
   "s": "https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/splitcharge-cost-categories.html",
   "from": [
    "gaps-infra-2026-12-23:ginf-cloudcost-01"
   ]
  },
  {
   "id": "ginf-cloudcost-02",
   "t": "aws-core",
   "topics": [
    "aws-core"
   ],
   "roles": [
    "analyst",
    "devops"
   ],
   "imp": {
    "analyst": "more",
    "devops": "more"
   },
   "q": "On November 16 the platform team added the tag `product` to every resource and activated the key. Finance wants all of November allocated by product, so you request a cost allocation tag backfill from November 1. What will November show?",
   "o": [
    "Every November cost allocated by product, because the backfill copies the new tags onto earlier usage",
    "Nothing new, because a backfill only covers months before the current one",
    "An error, because a key can be backfilled only 24 hours after activation",
    "Usage from November 16 on allocated by product; usage from November 1 to 15 still untagged, so it needs an account rule or a documented split"
   ],
   "a": [
    3
   ],
   "e": "A backfill applies the tag key's current activation status to past months, from the first day of the current month or of up to 12 earlier months. It does not add tags to past usage: costs from before a resource had the tag stay untagged.",
   "w": [
    "The backfill changes activation status, not the tags on past usage.",
    "A backfill can start on the first day of the current month.",
    "There is no such wait; the limit is one backfill request at a time, at most once every 24 hours.",
    ""
   ],
   "s": "https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/cost-allocation-backfill.html",
   "from": [
    "gaps-infra-2026-12-23:ginf-cloudcost-02"
   ]
  },
  {
   "id": "ginf-cloudcost-03",
   "t": "saas",
   "topics": [
    "saas",
    "aws-core"
   ],
   "roles": [
    "analyst",
    "devops"
   ],
   "imp": {
    "analyst": "more",
    "devops": "less"
   },
   "q": "In Cost Explorer's default view, the platform account shows $87,600 on September 3 for a 1-year All Upfront Savings Plan and almost nothing for it afterwards. Product managers ask why their September cost tripled. Which cost view should the monthly showback use?",
   "o": [
    "Amortized cost, which spreads upfront and recurring commitment fees across the term",
    "Unblended cost, because it matches the invoice line by line",
    "Blended cost, which averages rates across the organization",
    "Net unblended cost, which subtracts discounts"
   ],
   "a": [
    0
   ],
   "e": "Billing data is cash basis, so AWS charges a one-year All Upfront Savings Plan in full in the month you buy it. The amortized view spreads it over the term, so each month carries the hours it covers: $87,600 / 8,760 hours = $10 an hour, about $7,200 in a 30-day month.",
   "w": [
    "",
    "Unblended keeps the whole fee in September, which is the complaint.",
    "Blended cost averages rates across the accounts of an organization; it is not the view that spreads an upfront fee.",
    "Net unblended is cost after discounts; it still shows the fee when it was charged."
   ],
   "s": "https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/invoice.html",
   "from": [
    "gaps-infra-2026-12-23:ginf-cloudcost-03"
   ]
  },
  {
   "id": "ginf-cloudcost-04",
   "t": "aws-core",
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
   "q": "Last month's Compute Savings Plan reports show utilization of 100 percent and coverage of 40 percent. Compute usage has been steady for six months, and no migration is planned. What does this tell you?",
   "o": [
    "The plan is too big, and unused commitment is wasted",
    "Coverage under 50 percent means the plan is not being applied, so open a support case",
    "The plan is fully used, but 60 percent of eligible usage still pays on-demand rates, so a further commitment on the steady base may save money",
    "Nothing: utilization is the only number that matters"
   ],
   "a": [
    2
   ],
   "e": "Utilization is the share of the commitment used. Coverage is the on-demand equivalent of covered usage divided by all eligible usage, covered or billed on demand. Full use with low coverage on steady usage is the case for buying more, in steps.",
   "w": [
    "At 100 percent utilization no commitment is wasted.",
    "Low coverage means there is more eligible usage than commitment, not a fault.",
    "",
    "Coverage shows how much eligible usage still pays on-demand rates, so both numbers matter."
   ],
   "s": "https://docs.aws.amazon.com/savingsplans/latest/userguide/ce-sp-cr-metrics.html",
   "from": [
    "gaps-infra-2026-12-23:ginf-cloudcost-04"
   ]
  },
  {
   "id": "ginf-cloudcost-05",
   "t": "aws-core",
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
   "q": "This Cost Anomaly Detection alert arrives on Thursday morning. What is the best first step?",
   "x": "Anomaly: about $1,850 a day above normal since Tuesday\nRoot cause 1: service EC2 - Other, account data-pipeline-prod, Region us-east-1, usage type NatGateway-Bytes",
   "o": [
    "Buy a Compute Savings Plan to cover the new spend",
    "Ask the owner of data-pipeline-prod what changed on Tuesday, such as a job that now sends its traffic through a NAT gateway",
    "Raise the monitor's threshold so the alert stops",
    "Wait for the month's invoice to confirm the cost"
   ],
   "a": [
    1
   ],
   "e": "Each anomaly lists root causes ranked by dollar impact, by service, account, Region and usage type. Cost Explorer puts NAT gateways under EC2 - Other, and NatGateway-Bytes is data the gateway processed, so find the account's owner and Tuesday's change, then fix it or mark it expected.",
   "w": [
    "A Compute Savings Plan applies to EC2 instance, Fargate and Lambda usage, not to NAT gateway data, and the cause is still unknown.",
    "",
    "A higher threshold hides a real $1,850 a day.",
    "Waiting costs about $1,850 for every day the cause keeps running."
   ],
   "s": "https://docs.aws.amazon.com/cost-management/latest/userguide/manage-ad.html",
   "from": [
    "gaps-infra-2026-12-23:ginf-cloudcost-05"
   ]
  },
  {
   "id": "ginf-cloudcost-06",
   "t": "aws-core",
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
   "q": "On a shared EKS node, pod A requests 1 vCPU and uses 0.1, and pod B requests 1 vCPU and uses 1.9. With split cost allocation data, how much vCPU is each pod charged for in that hour?",
   "o": [
    "A 0.1 and B 1.9, by use only",
    "A 1 and B 1, by requests only",
    "A 1 and B 1.9, the larger of request and use",
    "Half the node each, split evenly"
   ],
   "a": [
    2
   ],
   "e": "AWS allocates each pod the maximum of its reserved and used CPU and memory, hour by hour, and prices that from the instance's amortized cost. The OpenCost specification uses the same rule, max(request, usage).",
   "w": [
    "By use alone, pod A pays almost nothing while its request blocks capacity others cannot use.",
    "By requests alone, pod B's use above its request rides free.",
    "",
    "An even split ignores what each pod reserved and used."
   ],
   "s": "https://docs.aws.amazon.com/cur/latest/userguide/example-split-cost-allocation-data.html",
   "from": [
    "gaps-infra-2026-12-23:ginf-cloudcost-06"
   ]
  },
  {
   "id": "ginf-objstore-01",
   "t": "aws-core",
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
    "data-ai": "less",
    "support": "less"
   },
   "q": "A customer points boto3 at Backblaze B2 for the first time. Every call is refused, while the same code still works on Amazon S3. They copied the keys of the B2 account's master application key. What do you tell them?",
   "o": [
    "Switch to path-style addressing, because B2 refuses the bucket in the host name.",
    "Sign with Signature Version 2, because B2 does not accept SigV4.",
    "Create an application key in B2 and use its key ID and key, because the master application key does not work with the S3-compatible API.",
    "Set the region to `us-east-1`, because B2 accepts no other region."
   ],
   "a": [
    2
   ],
   "e": "Backblaze: the master application key is not supported in the S3-compatible API; create an application key, whose key ID is the access key ID and whose key is the secret. Limit it to the bucket the app needs.",
   "w": [
    "B2 accepts the bucket both in the host name and in the path.",
    "It is the other way round: B2 supports only v4 signatures.",
    "",
    "Backblaze's own guides set the region from the endpoint, such as `us-west-004`."
   ],
   "s": "https://www.backblaze.com/docs/cloud-storage-s3-compatible-app-keys",
   "from": [
    "gaps-infra-2026-12-23:ginf-objstore-01"
   ]
  },
  {
   "id": "ginf-objstore-02",
   "t": "aws-core",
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
   "q": "After a routine upgrade of boto3 from a 1.35 release to a 1.36 release, uploads from a data pipeline to an older S3-compatible store in the company's data center fail with a 400 error that names a checksum header. Uploads to Amazon S3 from the same code still work. What is the best fix?",
   "o": [
    "Set `request_checksum_calculation` and `response_checksum_validation` to `when_required` for that store's profile, and plan the store's upgrade.",
    "Pin boto3 at the 1.35 release for good, so the pipeline never sends new headers.",
    "Turn on path-style addressing for the store.",
    "Switch the client to Signature Version 2."
   ],
   "a": [
    0
   ],
   "e": "boto3 1.36.0 made checksums on uploads and checks on downloads the default. AWS documents `WHEN_REQUIRED` as the way to add a checksum only when the operation requires one, and the boto3 announcement warned that third-party services may lag behind new defaults.",
   "w": [
    "",
    "Pinning works today but freezes security fixes; the setting keeps the new SDK and turns off only the optional checksums.",
    "Addressing style decides where the bucket name goes, not which headers are sent.",
    "boto3 lists Signature Version 2 for S3 as deprecated, and the error names a checksum header, not the signature."
   ],
   "s": "https://docs.aws.amazon.com/sdkref/latest/guide/feature-dataintegrity.html",
   "from": [
    "gaps-infra-2026-12-23:ginf-objstore-02"
   ]
  },
  {
   "id": "ginf-objstore-03",
   "t": "aws-core",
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
   "q": "A media customer stores 100 TB, and its viewers download about 300 TB a month. They compare storage providers only by the price per terabyte stored. What do you point out first?",
   "o": [
    "Storage price is the whole bill for object storage; requests and downloads are free everywhere.",
    "They should move to MinIO, which costs nothing.",
    "They should choose the provider with the most regions.",
    "Many services bill downloads (egress) and requests separately, and here downloads are three times the data stored, so compare the whole monthly bill."
   ],
   "a": [
    3
   ],
   "e": "Amazon S3 bills storage, requests and data sent out to the internet, and Cloudflare R2 bills nothing for egress. With 300 TB going out a month, egress can decide the choice; Cloud cost: allocation, commitments and egress works out a B2 against S3 bill.",
   "w": [
    "Amazon S3 bills requests and data out to the internet as well as storage.",
    "MinIO moves the cost to your own servers, drives, power and staff, and it is not free to run.",
    "The number of regions does not change this bill; the download volume does.",
    ""
   ],
   "s": "https://aws.amazon.com/s3/pricing/",
   "from": [
    "gaps-infra-2026-12-23:ginf-objstore-03"
   ]
  },
  {
   "id": "ginf-objstore-04",
   "t": "aws-core",
   "topics": [
    "aws-core",
    "storage"
   ],
   "roles": [
    "data-ai",
    "solutions"
   ],
   "imp": {
    "data-ai": "more",
    "solutions": "less"
   },
   "q": "In December 2026 a team plans MinIO on premises for sensitive data. Their draft says: 16 drives, parity EC:2 for more space, and the latest prebuilt binary from the old release page. What is the biggest problem?",
   "o": [
    "MinIO cannot put 16 drives in one erasure set.",
    "Both choices: MinIO's AIStor docs require parity EC:3 or higher in production, and the community edition is now source only, with the old prebuilt binaries no longer updated.",
    "MinIO does not speak the S3 API, so their tools will not work.",
    "Erasure coding needs exactly half of the drives as parity."
   ],
   "a": [
    1
   ],
   "e": "MinIO's erasure coding docs, now written for AIStor, say production deployments must use EC:3 or higher. The README says the community edition is distributed as source code only and the legacy binaries will not receive updates; the repository was archived on April 25, 2026.",
   "w": [
    "Erasure sets hold 2 to 16 drives by default, so 16 is fine.",
    "",
    "MinIO is S3 API compatible.",
    "Parity can be set anywhere from 0 to half of the erasure set."
   ],
   "s": "https://docs.min.io/aistor/operations/core-concepts/erasure-coding/",
   "from": [
    "gaps-infra-2026-12-23:ginf-objstore-04"
   ]
  },
  {
   "id": "ginf-objstore-05",
   "t": "aws-core",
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
   "q": "A customer's backup tool uses virtual-hosted-style URLs, and its bucket names have dots, such as `logs.example.com`. HTTPS calls fail with a certificate error. What fixes it with the least work?",
   "o": [
    "Rename every bucket to remove the dots.",
    "Turn off certificate checks in the tool.",
    "Switch the tool to path-style addressing, so the bucket goes in the path and the host name matches the certificate.",
    "Sign the requests with Signature Version 4A."
   ],
   "a": [
    2
   ],
   "e": "A wildcard TLS certificate matches only bucket names without dots in a virtual-hosted host name. Path style keeps one fixed host name, such as `s3.us-west-004.backblazeb2.com`, and puts the bucket in the path; boto3 calls the setting `addressing_style`.",
   "w": [
    "It works, but it means copying all the data to new buckets; path style fixes it in the configuration.",
    "Turning off certificate checks opens the traffic to interception.",
    "",
    "SigV4A changes how requests are signed, not which host name the certificate must match."
   ],
   "s": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/VirtualHosting.html",
   "from": [
    "gaps-infra-2026-12-23:ginf-objstore-05"
   ]
  },
  {
   "id": "ginf-distsql-01",
   "t": "databases",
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
   "q": "A YugabyteDB cluster has replication factor 3, with one copy of every tablet in each of 3 zones. One zone goes dark. What happens to the tablets whose leader was in that zone?",
   "o": [
    "They stop taking writes until the zone comes back, because every tablet has lost a copy.",
    "The two copies left elect a new leader about 3 seconds after the heartbeats stop, and reads and writes go on.",
    "The followers keep taking writes without a leader and merge them when the zone returns.",
    "Each tablet switches to asynchronous copying, so a write needs only one copy until the zone returns."
   ],
   "a": [
    1
   ],
   "e": "Two copies of three are still a majority, so Raft elects a new leader. A follower calls an election after 6 missed heartbeats of 500 ms, and Yugabyte gives 3 seconds as the recovery time for a zone outage. One more failure now would leave no majority.",
   "w": [
    "Two copies of three are a majority, so Raft keeps going.",
    "",
    "Raft never takes writes without a leader; a write needs the leader and a majority.",
    "Raft has no asynchronous mode; every write needs a majority of the copies."
   ],
   "s": "https://docs.yugabyte.com/stable/architecture/docdb-replication/replication/",
   "from": [
    "gaps-infra-2026-12-23:ginf-distsql-01"
   ]
  },
  {
   "id": "ginf-distsql-02",
   "t": "databases",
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
   "q": "In a 3-server YugabyteDB cluster, one YB-TServer shuts itself down a few minutes after every restart. The other two are fine. That server was built by hand last week, outside the usual image. What do you check first?",
   "o": [
    "Free disk space on the server's data drive.",
    "Move the tablet leaders off it with `yb-admin master_leader_stepdown`.",
    "Its time sync, with `chronyc tracking`, because YugabyteDB shuts down a server whose clock skew passes `max_clock_skew_usec`.",
    "Raise `max_clock_skew_usec` on all servers so this one stays up."
   ],
   "a": [
    2
   ],
   "e": "YugabyteDB shuts down a YB-TServer or YB-Master when it detects clock skew larger than `max_clock_skew_usec` (500 ms by default). A server built outside the image may lack the chrony setup the others have. Fix its time source, then restart it.",
   "w": [
    "A disk check is fine later, but one hand-built server that fails on a timer points to its clock first.",
    "That command moves the YB-Master leader, not tablet leaders, and it does not fix the clock.",
    "",
    "A larger value hides the drift and widens the window of uncertain reads for every query; fix the clock instead."
   ],
   "s": "https://docs.yugabyte.com/stable/deploy/manual-deployment/system-config/",
   "from": [
    "gaps-infra-2026-12-23:ginf-distsql-02"
   ]
  },
  {
   "id": "ginf-distsql-03",
   "t": "databases",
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
   "q": "A SingleStore customer says a join of two tables is slow. Here is the plan; read it from the bottom up. What does it tell you?",
   "x": "EXPLAIN SELECT * FROM t,ct WHERE t.id = ct.b;\nProject [t.id, t.a, t.b, r0.a_1, r0.b_2]\nGather partitions:all est_rows:1\nProject [t.id, t.a, t.b, r0.a_1, r0.b_2] est_rows:1 est_select_cost:3\nNestedLoopJoin\n|---IndexSeek db1.t, PRIMARY KEY (id) scan:[id = r0.b_2] est_table_rows:1 est_filtered:1\nTableScan r0 storage:list stream:no\nRepartition [ct.a AS a_1, ct.b AS b_2] AS r0 shard_key:[b_2] est_rows:1\nColumnStoreScan db1.ct, KEY a (a) USING CLUSTERED COLUMNSTORE est_table_rows:1 est_filtered:1",
   "o": [
    "The rows of `ct` are hashed again on `b` and sent to other leaves, because `ct` is stored by `a`; sharding `ct` on `b`, or a small reference table on the other side, would make the join local.",
    "`t` has no index on `id`, so every leaf scans all of `t`; add an index on `t.id`.",
    "The aggregator sorts the whole result; drop the sort to speed it up.",
    "`ct` is a rowstore table in memory, and it must be written to disk before the join."
   ],
   "a": [
    0
   ],
   "e": "`Repartition ... AS r0 shard_key:[b_2]` means SingleStore redistributes `ct` so it is hash-partitioned on the join column. That happens because the shard key of `ct` is `a`. Tables joined on their shard keys join locally, with no data movement.",
   "w": [
    "",
    "`IndexSeek db1.t, PRIMARY KEY (id)` shows the lookup already uses the primary key.",
    "There is no sort in the plan: no `ORDER BY` and no `GatherMerge`. `Repartition` moves rows; it does not sort them.",
    "`ColumnStoreScan` shows that `ct` is a columnstore table."
   ],
   "s": "https://docs.singlestore.com/cloud/query-data/query-plan-operations",
   "from": [
    "gaps-infra-2026-12-23:ginf-distsql-03"
   ]
  },
  {
   "id": "ginf-distsql-04",
   "t": "databases",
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
   "q": "An `orders` table in YugabyteDB YSQL takes heavy inserts all day. Most queries ask for one customer's orders from the last week. Which primary key fits best?",
   "o": [
    "`PRIMARY KEY (created_at ASC)`",
    "`PRIMARY KEY (order_id HASH)`",
    "`PRIMARY KEY (created_at HASH)`",
    "`PRIMARY KEY (customer_id HASH, created_at DESC)`"
   ],
   "a": [
    3
   ],
   "e": "Hashing on the customer spreads the inserts over all tablets, and rows that share a customer are stored in order of `created_at`, so one customer's week is one short ordered read. YSQL hashes the HASH columns and keeps rows with the same hash columns in the order of the range column.",
   "w": [
    "Range sharding on a time that only grows sends every new insert to the last tablet, a hot spot.",
    "Writes spread well, but nothing in the key finds one customer's week, so the query asks every tablet.",
    "Hashing a time spreads the writes, but a time range then needs every tablet, because hash sharding makes range queries inefficient.",
    ""
   ],
   "s": "https://docs.yugabyte.com/stable/api/ysql/the-sql-language/statements/ddl_create_table/",
   "from": [
    "gaps-infra-2026-12-23:ginf-distsql-04"
   ]
  },
  {
   "id": "ginf-distsql-05",
   "t": "databases",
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
   "q": "A bank runs YugabyteDB and must not lose a committed payment if a whole region fails. It accepts slower writes. Which setup fits?",
   "o": [
    "Two clusters with xCluster replication in one direction.",
    "One cluster stretched over three regions, with replication factor 3 and one copy in each region.",
    "One cluster in one region, with read replicas in a second region.",
    "Two clusters with xCluster replication in both directions."
   ],
   "a": [
    1
   ],
   "e": "In a stretched cluster every write waits for a majority of copies across regions, so a lost region loses nothing committed; the price is a round trip to another region on every write. xCluster is asynchronous and loses the changes not yet copied.",
   "w": [
    "xCluster is asynchronous; its lag, typically under a second, is lost in a disaster.",
    "",
    "Read replicas copy asynchronously and do not vote in Raft; they speed up far reads but do not protect writes.",
    "Both directions are still asynchronous, and conflicting writes are settled by last writer wins."
   ],
   "s": "https://docs.yugabyte.com/stable/architecture/docdb-replication/async-replication/",
   "from": [
    "gaps-infra-2026-12-23:ginf-distsql-05"
   ]
  },
  {
   "id": "ginf-dcdata-01",
   "t": "sql",
   "topics": [
    "sql",
    "power"
   ],
   "roles": [
    "data-ai",
    "dc-capacity"
   ],
   "imp": {
    "data-ai": "more",
    "dc-capacity": "less"
   },
   "q": "A meter at a site in Ashburn, Virginia reports 15-minute intervals. How many intervals should it have for November 2026, billed by the site's local month?",
   "o": [
    "2,880",
    "2,884",
    "2,876",
    "2,976"
   ],
   "a": [
    1
   ],
   "e": "Daylight saving time ends at 2 a.m. on the first Sunday of November, which in 2026 is November 1. That day has 25 hours, so the month has 30 x 96 + 4 = 2,884 intervals.",
   "w": [
    "That is 30 days of 96 and misses the extra hour on November 1.",
    "",
    "That takes an hour away; November gains one.",
    "That is 31 days of 96, the count for October or December."
   ],
   "s": "https://www.law.cornell.edu/uscode/text/15/260a",
   "from": [
    "gaps-infra-2026-12-23:ginf-dcdata-01"
   ]
  },
  {
   "id": "ginf-dcdata-02",
   "t": "power",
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
   "q": "The two 15-minute readings in the half hour from 14:30 to 15:00 are 455 kWh and 430 kWh, the highest half hour of the month. The site is billed under Dominion's Schedule GS-4. What demand does that half hour set?",
   "o": [
    "1,820 kW",
    "885 kW",
    "3,540 kW",
    "1,770 kW"
   ],
   "a": [
    3
   ],
   "e": "GS-4 bills the highest average kW measured in any 30-minute interval. 885 kWh in half an hour is an average of 1,770 kW. The 15-minute peak of 1,820 kW would count under a tariff that uses 15-minute averages, such as PG&E's B-19.",
   "w": [
    "That is the 15-minute peak, 455 x 4; GS-4 averages over 30 minutes.",
    "That is the half hour's energy in kWh, not its demand in kW.",
    "That multiplies the half hour's energy by 4 instead of 2.",
    ""
   ],
   "s": "https://www.dominionenergy.com/-/media/content/rates-and-tariffs/pdfs/virginia/large-business/schedule-gs4.pdf",
   "from": [
    "gaps-infra-2026-12-23:ginf-dcdata-02"
   ]
  },
  {
   "id": "ginf-dcdata-03",
   "t": "datacenter",
   "topics": [
    "datacenter",
    "power"
   ],
   "roles": [
    "dc-tech",
    "data-ai",
    "dc-capacity"
   ],
   "imp": {
    "dc-tech": "less",
    "data-ai": "less",
    "dc-capacity": "less"
   },
   "q": "After a breaker trip, the facility team needs the exact order of electrical events, to the millisecond, across the switchgear and the UPS. Which system is built for that?",
   "o": [
    "The EPMS",
    "The BMS",
    "The utility's 15-minute interval data",
    "The CMMS"
   ],
   "a": [
    0
   ],
   "e": "An EPMS monitors the electrical distribution system and power quality and captures electrical events at millisecond resolution, faster than a BMS alone.",
   "w": [
    "",
    "A BMS runs and records HVAC and other building systems, and it is slower for electrical events.",
    "15-minute averages cannot show the order of events within a second.",
    "A CMMS tracks maintenance work orders, not live electrical events."
   ],
   "s": "https://www.siemens.com/en-us/industries/data-centers/bms-epms-integration/",
   "from": [
    "gaps-infra-2026-12-23:ginf-dcdata-03"
   ]
  },
  {
   "id": "ginf-dcdata-04",
   "t": "datacenter",
   "topics": [
    "datacenter",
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
   "q": "A customer's kW trend from the Ignition historian is perfectly flat from 01:00 to 07:00, then moves again. The tag stores on change with a deadband. What should you check before you bill those hours?",
   "o": [
    "Nothing: a flat line means the load held steady",
    "Whether the BMS setpoint changed at 01:00",
    "Whether values were stored at all: the stored timestamps, the quality of each value, the maximum time between samples, and the meter's own interval data",
    "Whether daylight saving moved the readings by an hour"
   ],
   "a": [
    2
   ],
   "e": "With on-change storage a value is stored only when it moves past the deadband, Max Time Between Samples forces a store when nothing changes for that long, and a query may interpolate across gaps. So a flat line can be real or missing data; check what was stored and compare with the meter's interval data.",
   "w": [
    "A flat line can also be the historian holding or interpolating across a gap.",
    "A setpoint change does not explain a flat recorded load.",
    "",
    "A daylight saving change shifts one hour; it does not flatten six."
   ],
   "s": "https://docs.inductiveautomation.com/docs/8.3/ignition-modules/tag-historian/configuring-tag-history",
   "from": [
    "gaps-infra-2026-12-23:ginf-dcdata-04"
   ]
  },
  {
   "id": "ginf-dcdata-05",
   "t": "datacenter",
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
   "q": "Procurement wants to bid the electrical work for a new data hall. Which design phase has to be finished for contractors to price it?",
   "o": [
    "Schematic design, because it sets the program and the concept",
    "Design development, because it lays out the electrical system",
    "Construction administration, because it starts with the contract",
    "Construction documents, because they hold all the information a contractor needs to price and build"
   ],
   "a": [
    3
   ],
   "e": "The AIA describes construction documents as a set of drawings with all the information a contractor needs to price and build, including specifications for details and materials. Bidding or negotiation follows and ends with a construction contract.",
   "w": [
    "Schematic design gives a concept and a cost estimate from overall size, not a priceable set.",
    "Design development adds the system details but not the full drawings and specifications a bid needs.",
    "Construction administration comes after the contract is signed.",
    ""
   ],
   "s": "https://www.aia.org/resource-center/defining-the-architects-basic-services",
   "from": [
    "gaps-infra-2026-12-23:ginf-dcdata-05"
   ]
  }
 ]);

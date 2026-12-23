# Notes for drafts/dbrelease.json (Data fix scripts and database releases: SQL Server, Liquibase and Power BI)

Written 2026-12-23. Every page below was opened and read on 2026-12-23. Dates in brackets are the page's own "updated" or "last updated" date where it shows one.

## Status

- `node validate.js drafts/dbrelease.json` printed `OK: 6 questions, 7 terms, 2 exercises, quick review 697 words, deep dive 2328 words.`
- The deep dive is above the 2000-word aim but under the 2600 limit. If it must be shorter, cut the comparison table (Less important) first, then the third changeset in the changelog example.
- `minutes` counts the quick review and the deep dive, code included, at 180 words a minute.
- No SQL Server was available, so the T-SQL was not run. Each statement was checked against the Microsoft Learn pages below. The three YAML examples in this draft and in `ci.json` parse with Ruby's YAML library (syntax only).

## Sources opened (all read 2026-12-23)

SQL Server (Microsoft Learn)
- https://learn.microsoft.com/en-us/sql/t-sql/statements/set-xact-abort-transact-sql?view=sql-server-ver17 [2026-09-21]: ON rolls back the whole transaction; OFF is the default and lets some errors end only the statement; the foreign key example where the other statements commit; compile errors unaffected; THROW honors it, RAISERROR doesn't.
- https://learn.microsoft.com/en-us/sql/t-sql/language-elements/try-catch-transact-sql?view=sql-server-ver17 [2026-10-19]: severity above 10, compile errors not caught at the same level, uncommittable transactions.
- https://learn.microsoft.com/en-us/sql/t-sql/language-elements/throw-transact-sql?view=sql-server-ver17 [2026-11-02]: error numbers 50000 and up, the semicolon rule, THROW without parameters only in CATCH.
- https://learn.microsoft.com/en-us/sql/t-sql/functions/xact-state-transact-sql?view=sql-server-ver17 [2026-10-19] and https://learn.microsoft.com/en-us/sql/t-sql/functions/trancount-transact-sql?view=sql-server-ver17 [2026-10-19].
- https://learn.microsoft.com/en-us/sql/t-sql/functions/rowcount-transact-sql?view=sql-server-ver17 [2026-11-02]: the statements that reset it to 0 (USE, SET, PRINT, RAISERROR, BEGIN TRANSACTION, COMMIT TRANSACTION and others).
- https://learn.microsoft.com/en-us/sql/t-sql/queries/output-clause-transact-sql?view=sql-server-ver17 [2026-11-02]: OUTPUT INTO syntax, `scalar_expression` allowed in the list (the worked example puts `@batchNo` there), target limits (enabled triggers, either side of a foreign key, CHECK constraints), omitted columns need NULL or a default, no guaranteed order.
- https://learn.microsoft.com/en-us/sql/t-sql/queries/top-transact-sql?view=sql-server-ver17 [2026-11-02]: TOP with UPDATE or DELETE takes rows in no order.
- https://learn.microsoft.com/en-us/troubleshoot/sql/database-engine/performance/resolve-blocking-problems-caused-lock-escalation [2026-08-04]: more than 5,000 locks, the memory threshold, smaller transactions, the `DELETE TOP(1000)` loop, trace flags as a workaround.
- https://learn.microsoft.com/en-us/sql/relational-databases/logs/the-transaction-log-sql-server?view=sql-server-ver17 [2026-11-18]: truncation after a checkpoint or log backup, delayed by long transactions, not a shrink.
- https://learn.microsoft.com/en-us/sql/tools/sqlpackage/sqlpackage?view=sql-server-ver17 and https://learn.microsoft.com/en-us/sql/tools/sqlpackage/sqlpackage-publish?view=sql-server-ver17 [2026-12-10]: Publish, DeployReport, Script, Extract, DriftReport; `BlockOnPossibleDataLoss` True by default, terminating even when the target holds no data; `BackupDatabaseBeforeChanges` False by default.
- https://learn.microsoft.com/en-us/sql/tools/sql-database-projects/sql-database-projects?view=sql-server-ver17 [2026-10-19] and https://learn.microsoft.com/en-us/sql/ssdt/sql-server-data-tools?view=sql-server-ver17 [2026-10-19]: the build makes a dacpac; `Microsoft.Build.Sql` for new work; SSDT in Visual Studio, SDK-style projects in preview there; SqlPackage in CI/CD.

Liquibase (Community 5.0.5 docs)
- https://docs.liquibase.com/community/user-guide-5-0-5/what-is-a-changeset [Aug 21, 2026]: author, id and file path; one transaction by default; runAlways and runOnChange.
- https://docs.liquibase.com/community/user-guide-5-0-5/what-is-a-changeset-checksum [Aug 12, 2026]: the `Validation Failed` message, why Liquibase halts, the three ways to accept a changed checksum, and that `clear-checksums` recalculates checksums without rerunning deployed changesets.
- https://docs.liquibase.com/community/user-guide-5-0-5/what-is-the-databasechangelog-table [Aug 22, 2026] and https://docs.liquibase.com/community/user-guide-5-0-5/what-is-the-database-changelog-lock-table [Aug 22, 2026]: the columns, EXECTYPE values, LOCKED and LOCKEDBY, `release-locks`.
- Commands: https://docs.liquibase.com/community/reference-guide-5-0-5/init-update-and-rollback-commands/update [Oct 7, 2026], .../update-sql [Nov 25, 2026] (`--output-file` is a global parameter; no SQL check), .../rollback [Aug 21, 2026] (tags, `rollback-sql`, destructive changes, roll back before editing), .../update-testing-rollback [Aug 21, 2026] (accepts `--context-filter`), https://docs.liquibase.com/community/reference-guide-5-0-5/database-inspection-change-tracking-and-utility-commands/status [Aug 21, 2026] and .../tag [Oct 7, 2026].
- https://docs.liquibase.com/community/user-guide-5-0-5/what-are-preconditions [Aug 21, 2026]: onFail values and the formatted SQL syntax, `--comment:` after the precondition.
- https://docs.liquibase.com/community/reference-guide-5-0-5/changelog-attributes/what-are-contexts [Aug 12, 2026], .../what-are-labels [Aug 12, 2026] and https://docs.liquibase.com/community/user-guide-5-0-5/when-should-i-use-context-and-label-attributes [Aug 21, 2026]: with no context filter every changeset runs; author chooses contexts, the person deploying chooses labels.
- https://docs.liquibase.com/community/reference-guide-5-0-5/changelog-attributes/runonchange [Aug 12, 2026].
- https://docs.liquibase.com/community/user-guide-5-0-5/what-are-liquibase-environment-variables [Aug 21, 2026] and https://docs.liquibase.com/community/reference-guide-5-0-5/parameters/working-with-command-parameters [Oct 8, 2026]: `LIQUIBASE_COMMAND_<option-name>`, global parameters before the command, command line over environment variables over the properties file. The docs search pages for `LIQUIBASE_COMMAND_URL` and `LIQUIBASE_COMMAND_PASSWORD` confirm those two names.
- https://www.liquibase.com/blog/liquibase-community-for-the-future-fsl [2025-09-30]: FSL-1.1-ALv2 from 5.0, production use free, Apache 2.0 after two years.

Flyway (Redgate)
- https://documentation.red-gate.com/flyway/reference/commands [16 Dec 2026]: Validate, Repair, Migrate in Community; Undo in Teams.
- https://documentation.red-gate.com/flyway/learn-more-about-flyway/feature-summary [15 Dec 2026]: Dry Run Script in Teams and Enterprise.
- https://documentation.red-gate.com/fd/versioned-migrations-273973333.html [23 Dec 2024], https://documentation.red-gate.com/fd/repeatable-migrations-273973335.html [20 June 2025], https://documentation.red-gate.com/fd/migrations-271585107.html. The Repair page's address served an unrelated page, so the Repair wording comes from the commands page.

Azure Pipelines
- https://learn.microsoft.com/en-us/azure/devops/pipelines/process/deployment-jobs?view=azure-devops [2026-05-07]: no automatic checkout, `checkout: self`, runOnce.
- https://learn.microsoft.com/en-us/azure/devops/pipelines/process/set-secret-variables?view=azure-devops [2026-01-14]: secrets must be mapped with `env:`.
- https://learn.microsoft.com/en-us/azure/devops/pipelines/process/approvals?view=azure-devops [2026-12-03]: approvals and checks on environments, the exclusive lock check.

Fabric and Power BI
- https://learn.microsoft.com/en-us/fabric/cicd/deployment-pipelines/create-rules [2026-09-29]: rule kinds per item, the same-type limit, owner only, not in development, next deployment, lost on unassign.
- https://learn.microsoft.com/en-us/fabric/cicd/deployment-pipelines/intro-to-deployment-pipelines [2026-12-09]: Enhanced Metadata retirement from February 12, 2026.
- https://learn.microsoft.com/en-us/fabric/cicd/deployment-pipelines/pipeline-automation [2026-11-24]: Deploy all, Selective and Backward deploy, PowerShell with `Connect-PowerBIServiceAccount` and `Invoke-PowerBIRestMethod`, the Power BI automation tools extension, service principal limits, 300 items.
- https://learn.microsoft.com/en-us/fabric/cicd/git-integration/intro-to-git-integration [2026-12-09]: providers; semantic models in preview.
- https://learn.microsoft.com/en-us/fabric/cicd/manage-deployment [2026-10-19]: the four CI/CD options.
- https://microsoft.github.io/fabric-cicd/latest/ [no date]: full deployment each time, `parameter.yml`.

## What the site already had

- `db-change` (Moves, upgrades and table changes): PostgreSQL and MySQL DDL, `lock_timeout`, batches for big table changes, DMS. No SQL Server fix scripts and no Liquibase.
- `release` (Release strategies and rollback): expand and contract, rollback after a migration, RDS point-in-time restore.
- `azure` (Azure operations): Azure Pipelines next to GitHub Actions, environments with approvals and checks, service connections, templates.
- `powerbi` (Power BI): deployment pipelines with 2 to 10 stages, PBIP generally available since September 2026, TMDL and PBIR, PBIP to Git to a dev workspace to a pipeline. No deployment rules and no Azure DevOps release.
- `db-server` has the full transaction log case (9002); `db-locks` has blocking and isolation levels. A search of the site texts found no lock escalation text and no SQL Server fix script.
- Terms used in `see`: transaction, audit-log, db-migration, pbi-workspace-role.

## What the draft adds

A SQL Server data fix that is correct T-SQL: dry run, `SELECT INTO` backup, plain audit table, `SET XACT_ABORT ON`, TRY...CATCH with THROW, `UPDATE TOP` batches with OUTPUT INTO, a `@@ROWCOUNT` check, checks after, and the undo. Fixes across related tables. Lock escalation and the log. Liquibase: changelog, changesets, the two tables, commands, preconditions, contexts and labels, checksums, license as of December 2026. A formatted SQL changelog. An Azure Pipelines release (test with rollback, production SQL preview for the approver, tag, update) and a rollback plan. A comparison of Liquibase, Flyway and a dacpac. Releasing Power BI content: deployment rules, the Enhanced Metadata retirement, the REST API and Azure DevOps extension, service principal limits, the four Fabric CI/CD options and fabric-cicd.

## Proposals and choices

- New subject `db-release` in group `db`, after `db-change`. I did not fold it into `db-change`: that subject is about moves, upgrades and big table changes on PostgreSQL and MySQL, and its "can" would no longer fit.
- Sheets: data-analyst/test More (the lead suggested data-analyst/tech; PointClickCare's card says every Database Analyst report found has a SQL test, and a data fix is the likely task there), data-analyst/tech Less, data-eng/tech More (Vantage), analytics-eng/tools More (Woolpert).
- Quiz topics `databases` (main), `sql` and `bi`.
- changesToExisting lists two interview cards whose gap notes become out of date once this is merged: the Woolpert card (no Power BI release pipeline on the site) and the Vantage card (checksums not on the cited page).

## Left out, and why

- Liquibase Secure features (policy checks, drift reports): the postings name Liquibase, not an edition.
- Flyway and SqlPackage commands beyond the table: no open posting names them.
- PostgreSQL versions of the changesets: same idea; `db-change` covers PostgreSQL locks.
- SSIS, SSRS and SQL Server Agent (PointClickCare card): other tools.
- PBIP, TMDL and PBIR formats and Git setup steps: `powerbi` covers them.
- MERGE for fixes: works with OUTPUT, but separate statements are easier to review and count.

## Not confirmed

- `IF ... THROW ...;` as the body of an IF: THROW is a statement and the semicolon rule is met, but the THROW page's examples don't show it inside an IF.
- `LIQUIBASE_COMMAND_USERNAME` and `LIQUIBASE_COMMAND_CHANGELOG_FILE` follow the documented `LIQUIBASE_COMMAND_<option-name>` pattern; only the URL and PASSWORD names were seen spelled out.
- The Azure Pipelines `condition:` expression and the `publish:` step are standard syntax, but I did not open their reference pages this session.
- What Liquibase does when it gives up waiting for a lock: not checked, so the question only says the runs sit waiting.
- That a deployment without rules copies the source stage's connection is how the rules page frames the problem; it is not quoted as a sentence.

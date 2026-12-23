# Sweep of the places the four fixer logs left open

Log name: sweep. Done on 2026-12-23, from about 13:40 to 13:55. Input: the "Same words in other files" sections and the skipped rows of `_fixes-quiz-terms.md`, `_fixes-interview.md`, `_fixes-guides.md` and `_fixes-research.md`, the coordinator's list of 9 facts to check and of as-of dates to add, and the 8 topic notes in this folder for the facts and sources.

Scope: `site/data/q/*.js`, `t/*.js`, `guide/*.js`, `interview/*.js`, `scen/*.js`, `media.js`, and `research/01` to `research/34`. Not touched: `guide/changes.js`, `guide/support-chains-*.js`, `q/chains-*.js`, the new guides (industry, hire, aieng, analytics, dataeng, `pm-rounds.js`, `posting-skills.js`), `research/35` and higher, `subjects.js`, `paths.js`, `topics.js`, `picks.js`, `files.js` and `site/roles/`.

How: before each file, its last change was checked with `git log -1 --format=%cr`, `stat` and `date`. At the start, `guide/support.js` (changed 13:31), `interview/network-topics-3.js` (13:31), `guide/data-ai.js` (13:40) and `q/cost.js` (13:39) were busy. The free files were done first. By 13:49 `guide/support.js`, `interview/devops-topics-3.js` and `interview/web-topics-2.js` were more than 15 minutes old, so they were done then. `network-topics-3.js`, `data-ai.js` and `cost.js` needed no change. Each region was read again with the Read tool right before its edit, and each edit was one small Edit tool change. Every `[[...]]` tag and source field was kept, no new source key was needed, and no answer key changed. The auto-sync hook of another session committed the edits.

## Counts

| What | Count |
|---|---|
| Places checked | 52 |
| Fixed (a fact corrected, completed or given its numbers) | 7 |
| As-of or rename dates added | 14 |
| Already fine (already fixed by a fixer, already dated, or correct as written) | 31 |
| Deferred | 0 |

The 21 edits are in 15 files: `guide/support.js` (2), `guide/devops.js`, `interview/bi-topics-3.js`, `interview/devops-scenarios.js`, `interview/devops-topics-3.js`, `interview/incident-sources.js`, `interview/web-topics-2.js`, `q/analytics.js` (2), `q/deploytrouble.js`, `t/analytics.js` (2), `t/support.js`, `research/02`, `research/20`, `research/23` (4) and `research/26`. Seven of the 21 come from the fixer logs' lists but were not on the coordinator's lists (marked "Extra" below): the same claim was already dated in other files.

## Every change

| # | File | Item id and field | Old text (short) | New text (short) | Source URL | Date of change | Kind |
|---|---|---|---|---|---|---|---|
| 1 | site/data/guide/support.js | sup-ml, "Model access" bullet | "... and an IAM policy or SCP that denies the model still blocks it." | adds "Anthropic models older than Claude Opus 4.7 also need a one-time use case form." The bullet already said, dated, that most models are enabled on first use. | https://docs.aws.amazon.com/bedrock/latest/userguide/model-access.html ; https://aws.amazon.com/about-aws/whats-new/2025/10/amazon-bedrock-automatic-enablement-serverless-foundation-models | First-use enablement 2025-10-15; AWS gives no date for the form rule (Opus 4.7 2026-04-16) | Fix (completed) |
| 2 | site/data/interview/bi-topics-3.js | service, deep "If the posting names Fabric" | "learn three words ... Direct Lake lets Power BI load those tables without a scheduled import. ... The PL-300 skills list dated April 20, 2026 includes Direct Lake too." | "learn two words" (OneLake, lakehouse), then "**Direct Lake**, which lets Power BI load those tables without a scheduled import, matters for any Power BI role. ... The PL-300 skills list dated April 20, 2026 asks you to choose between Direct Lake, DirectQuery and Import." Now matches t/bi.js `direct-lake`. | https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/pl-300 | 2026-04-20 | Fix |
| 3 | site/data/interview/devops-scenarios.js | cs-rename, step "What does the token say now?", tells | "A renamed repository gets ID numbers in its subject now." | "A repository created, renamed or transferred after July 15, 2026 gets ID numbers in its subject." The ID form was already shown. | https://github.blog/changelog/2026-04-23-immutable-subject-claims-for-github-actions-oidc-tokens ; https://docs.github.com/en/actions/reference/security/oidc (key g-oidc) | Announced 2026-04-23; in force 2026-07-15 | Fix |
| 4 | research/23-containers-and-pipelines-2026-12-22.md | Scenario 15, check step 2 (line 2411) | "The first part of it is shown in the repository's settings." | adds "(Added 2026-12-23: GitHub uses this form for repositories created, renamed or transferred after July 15, 2026 ([OIDC reference][g-oidc]).)" | same as row 3 | 2026-07-15 | Fix |
| 5 | site/data/q/deploytrouble.js | dtr-04, e | "\"toomanyrequests\" is Docker Hub's pull rate limit, which shared build hosts reach ..." | "... pull rate limit (as of December 2026, 100 pulls per 6 hours without logging in and 200 with a free account), which shared build hosts reach ..." Answer key unchanged. | https://docs.docker.com/docker-hub/usage/ | Limits as of 2026-12-23; the stricter plan for April 2025 was dropped on 2025-04-08 | Fix (numbers, dated) |
| 6 | research/23-containers-and-pipelines-2026-12-22.md | Docker error table, `toomanyrequests` row (line 453) | "Docker Hub's pull limit" | "Docker Hub's pull limit: as of December 2026, 100 pulls per 6 hours without logging in and 200 with a free account" | https://docs.docker.com/docker-hub/usage/ | as row 5 | Fix (numbers, dated) |
| 7 | research/23-containers-and-pipelines-2026-12-22.md | ImagePullBackOff table, `429` row (line 1081) | "The registry's pull limit" | "The registry's pull limit. On Docker Hub, as of December 2026: 100 pulls per 6 hours without logging in and 200 with a free account" | https://docs.docker.com/docker-hub/usage/ | as row 5 | Fix (numbers, dated) |
| 8 | site/data/interview/incident-sources.js | source key opsagent, title | "AWS Ops Agent (formerly DevOps Agent)" | "AWS Ops Agent (called DevOps Agent until December 2026)". Key and link unchanged. | https://aws.amazon.com/ops-agent/faqs/ ; https://aws.amazon.com/about-aws/whats-new/2026/12/ops-agent-code-change-analysis/ | 2026-12-02 | Rename date |
| 9 | research/02-amazon-support-engineer-ii.md | Unified Operations list (line 132) | "The bundled AI agent is \"AWS Ops Agent (formerly DevOps Agent)\"." | quote kept; adds "It was called DevOps Agent until December 2026 (added 2026-12-23; [Ops Agent FAQ](...))." | https://aws.amazon.com/ops-agent/faqs/ | 2026-12-02 | Rename date |
| 10 | site/data/guide/support.js | sup-db, "High CPU" bullet | "(it replaced the Performance Insights dashboard in mid-2026, and the Performance Insights API still works)" | "(... in mid-2026, and as of December 2026 the Performance Insights API still works)". "mid-2026" kept, because AWS pages give 2026-06-30 and 2026-07-31. | https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_DatabaseInsights.html | As of 2026-12-23 | As-of |
| 11 | site/data/t/support.js | unified-operations, test | "Business-critical system down: 5 minutes on Unified Operations, the fastest target." | "... 5 minutes on Unified Operations (as of December 2026), the fastest target." | https://aws.amazon.com/premiumsupport/plans/ ; https://docs.aws.amazon.com/awssupport/latest/user/case-management.html | Plans since 2025-12-02; as of 2026-12-23 | As-of |
| 12 | site/data/q/analytics.js | an-32, e | "A shard accepts 1 MB or 1,000 records per second." | "... per second (as of December 2026)." Answer key unchanged. | https://docs.aws.amazon.com/streams/latest/dev/service-sizes-and-limits.html | As of 2026-12-23 (shard limits unchanged; records may now be up to 10 MiB) | As-of |
| 13 | site/data/q/analytics.js | an-38, e | "Ordinary consumers share 2 MB per second for each shard," | "... for each shard (as of December 2026)," Answer key unchanged. | same as row 12 | As of 2026-12-23 | As-of |
| 14 | site/data/t/analytics.js | shard, more | "... serves up to 2 MB per second of reads, and the partition key's hash picks it." | "... of reads (as of December 2026), and ..." | same as row 12 | As of 2026-12-23 | As-of |
| 15 | site/data/t/analytics.js | enhanced-fan-out, more | "all consumers of a shard share its 2 MB per second and poll" | "... its 2 MB per second (as of December 2026) and poll" | same as row 12 | As of 2026-12-23 | As-of |
| 16 | research/26-linux-interview-coverage-2026-12-22.md | "Confirmed" bullet (line 83) | "Amazon Linux 2027 is a preview with SELinux enforcing." | adds "(a preview since September 3, 2026, with no release date as of December 2026; [AWS](...))" | https://aws.amazon.com/about-aws/whats-new/2026/09/announcing-amazon-linux-2027/ | 2026-09-03 | As-of |
| 17 | research/20-light-system-design-2026-12-22.md | Math paragraph (line 1513) | "(A plain page of 500 words is roughly 900 tokens on a current Claude model.)" | "(... on a current Claude model, as of December 2026.)" | https://platform.claude.com/docs/en/build-with-claude/pdf-support | As of 2026-12-23 | As-of |
| 18 | site/data/interview/devops-topics-3.js | state, ex note | "Locking through a DynamoDB table still works, but it's deprecated." | "... still works in Terraform 1.17 (December 2026), but it's deprecated." | https://developer.hashicorp.com/terraform/language/backend/s3 ; https://github.com/hashicorp/terraform/releases | Terraform 1.17 (2026-10-21; patch 1.17.3 on 2026-12-02) | As-of (Extra) |
| 19 | research/23-containers-and-pipelines-2026-12-22.md | S3 backend locking bullet (line 1686) | "Locking through DynamoDB still works but is deprecated." | "... is deprecated (still so in Terraform 1.17, December 2026)." | same as row 18 | as row 18 | As-of (Extra) |
| 20 | site/data/guide/devops.js | dev-k8s, "On EKS ... On AKS" bullet | "from June 1, 2027, AKS upgrades a cluster by itself" | "from June 1, 2027 (planned as of December 2026), AKS upgrades a cluster by itself" | https://learn.microsoft.com/en-us/azure/aks/supported-kubernetes-versions | Page updated 2026-10-21; plan starts 2027-06-01 | As-of (Extra) |
| 21 | site/data/interview/web-topics-2.js | lam-limits, what | "(3 seconds by default, 30 minutes at most for a function that runs on demand)" | "(..., 30 minutes at most for a function that runs on demand, as of December 2026)" | https://aws.amazon.com/about-aws/whats-new/2026/11/aws-lambda-30-minute-ondemand-event-functions/ | 2026-11-19 (was 15 minutes) | As-of (Extra) |

## Already fine

Checked as they stand on 2026-12-23 and left alone:

1. `interview/network-topics-3.js` `review` (checks and spoken answer): says "Business Support+ or a higher plan" and is dated. That matches the lineup since 2025-12-02 (Basic, Business Support+, Enterprise Support, Unified Operations), where Business Support+ and the two plans above it get all checks.
2. `interview/bi-topics-1.js` `sql`, deep QUALIFY: the interview session already added "Apache Spark SQL has it from version 4.2.0 (July 2026)" with key spark-420.
3. `t/dsml.js` `external-model` and 4. `q/dsml.js` `ds-13`: both already add the Gemini Enterprise Agent Platform sentence. The `short` field of `external-model` is a list of vendor names and stays.
5. `t/llm.js` `microsoft-foundry`: has no Foundry IQ wording, and its rename text is dated.
6. to 9. The old Foundry IQ wording: no place in scope still says "Foundry IQ (called Azure AI Search until November 2026)". `guide/data-ai.js` `dai-llm` and `interview/design-topics-3.js` `rag` already say "Foundry IQ (Azure AI Search)". `research/20` line 729 and `research/34` line 98 keep their old words with a "Corrected 2026-12-23" note, in the research notes' style. (`q/llm.js` and `media.js` also use the new form.)
10. `research/34` line 100: already says CloudTrail Lake is closed to new customers since May 31, 2026.
11. `guide/support-deploy.js` `sup-dep-core` and `sup-dep-iam`: both already say Lake takes no new customers since May 31, 2026.
12. `media.js` line 426: same.
13. `research/23` line 1465: already gives the OIDC rule with the July 15, 2026 date.
14. `guide/support-interviews.js` `sup-websec`: the Shield Response Team sentence is already dated.
15. `t/databases.js` `database-insights`, 16. `q/databases.js` `db-24`, 17. `research/22` line 287: already dated.
18. `research/02` line 129 (response targets): its section opens with "All from Amazon's pages, checked 2026-12-15", so it is dated.
19. `guide/data-ai.js` `dai-llm`, Chunk step: the text-embedding-3-small limit is already dated.
20. `guide/analyst.js` `ana-bi` and 21. `t/bi.js` `rls`: Tableau Data Management already dated.
22. `q/cost.js` `cost-15`: Procore levels already dated.
23. `t/webbase.js` `third-party-cookie`: already dated, and "In April 2025 Google decided to keep it that way and not add a new prompt" matches the note (decision of April 22, 2025, confirmed in Google's Privacy Sandbox post of October 17, 2025).
24. `research/19` line 81: states when Terraform deprecated DynamoDB locking, with no "still works" claim to date.
25. `research/23` line 2682: the Kubernetes and Helm 3 dates sit in its "Verification, 2026-12-23" section, which is dated.
26. `research/13` line 63: the embedding limit is in a note titled "research, 2026-12-16", so it is dated.
27. `interview/incident-topics.js` `inc-sev`: the response times table is already dated.
28. `interview/db-topics-4.js` line 44: already dated.
29. `t/support.js` `business-support-plus`, `legacy-support-plans` and `govcloud`: the 2027-01-01 end dates are already dated.
30. `guide/support.js` `sup-sup`: "Prices and features as of December 2026" is already there.
31. `interview/devops-topics-3.js` `cisecret` and `interview/devops-scenarios.js` `rv-flow`: the `pull_request_target` wording for GitHub.com and the lockfile as-of are already there.

## Not done, and why

- Skipped on the coordinator's instruction: the API Gateway 29-second timeout (unchanged), and the "dbt freshness" and dbt v1.12 claims (unconfirmed).
- Outside my files, so not touched: `guide/support-chains-deploy.js` line 69 ("It still works, but DynamoDB locking is deprecated", with no Terraform version or date), the `guide/changes.js` lines named in the fixer logs (Procore "Recycled", TLS lifetimes, CloudTrail Lake), `research/35` line 92 (Bedrock model access), and `posting-skills.js` line 252 (Copilot Studio).
- Rows the fixers skipped that need new items, and new items need a subject in `subjects.js` and a rebuild of `picks.js`: the passkey card, the Excel GROUPBY, PIVOTBY and Agent Mode items, and the Agentforce, Data 360 and Flex Credits cards. Rows skipped because the change is not confirmed: Chrome 154 asking before an HTTP page, the root zone KSK, Proton's shutdown date.
- The private versions of the guides are not on this computer (`private/` holds one unrelated file), so they were not searched.

## check-data result

`node check-data.js` from the repository, last run at 13:54: 46 problems, none in a file edited here. They come from other sessions' work in progress: 7 files not listed in `data/files.js` (`guide/changes.js` and six `dataeng-*` files), 32 `coding#...` topics that belong to no subject, and 6 "named by two shared items" entries for `coverage-pm-controls` and `coverage-pm-implementation` (in `q/planning.js`). An earlier run at about 13:53 had 19 problems, all files missing from `data/files.js`.

Because problems remain, check-data skipped its check of `picks.js`. These edits add words to guide sections, topics, questions and terms, and `picks.js` holds reading times and picks worked out from that text, so `node tools/subject-picks.js` and then `node check-data.js` need to run once the other sessions are done. This session did not run `subject-picks.js`.

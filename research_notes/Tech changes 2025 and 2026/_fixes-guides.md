# Fixes log: study guides, media lists, diagrams and work simulations (log name: guides)

Done on 2026-12-23, from the 8 notes in this folder. Scope: `site/data/guide/*.js` except `guide/changes.js`, plus `site/data/media.js`, `site/data/diagrams.js` and `site/data/scen/*.js`. No note has a row for `diagrams.js` or `scen/*.js`.

## Counts

- Rows taken (note rows that name a file, section or subject in this scope): 58. Some facts appear in two notes, so a few rows overlap.
- Rows applied in whole or in part: 45, in 44 edits to 10 files.
- Facts fixed: 18. That is 8 corrections (a wrong or incomplete statement changed) and 10 additions (a new fact that a note gave with an official source).
- As-of dates added: 26 (including 1 sentence reworded so that it reads correctly before and after January 1, 2027).
- Skipped: 13 rows in whole, 3 rows in part. Reasons are below.
- Deferred: 0.

Files edited: `guide/support-deploy.js`, `guide/support.js`, `guide/support-interviews.js`, `guide/solutions.js`, `guide/analyst.js`, `guide/pm.js`, `guide/devops.js`, `guide/data-ai.js`, `guide/dc-tech.js` and `media.js`.

How: before each file, the last change was checked with `git log -1 --format=%cr`, `stat` and `date`. Each region was read with the Read tool right before its edit, and every edit was a small Edit tool replacement. Each file was loaded with node after its edits. `guide/support.js` was busy: another session changed sup-db at 13:09 and sup-linux at 13:15. Its rows waited until 13:30:41, more than 15 minutes after that change. `guide/dc-tech.js` was busy at 13:08 and clear by 13:24.

## Changes

"As-of" in the source column means the change only dates a fact that the note confirmed; the section's own source links already cover it.

| # | File | Section | Old text (short) | New text (short) | Source | Date of the change | Note |
|---|---|---|---|---|---|---|---|
| 1 | guide/support-deploy.js | sup-dep-incident | "can investigate across metrics, logs and the history of API changes, and keep a timeline" | "can investigate an incident by correlating telemetry, code and deployment data" | https://aws.amazon.com/about-aws/whats-new/2026/03/aws-devops-agent-generally-available/ | 2026-03-31 (GA); rename 2026-12-02 | aws-services-limits |
| 2 | guide/support-deploy.js | sup-dep-incident, sources | one link, "AWS Ops Agent" | two links: "DevOps Agent launch: incident investigations" (new) and "Ops Agent: new name and code checks" (the old link, kept) | the URL above; https://aws.amazon.com/about-aws/whats-new/2026/12/ops-agent-code-change-analysis/ | 2026-03-31, 2026-12-02 | aws-services-limits |
| 3 | guide/support-deploy.js | sup-dep-lambda | "Limits that settle a diagnosis:" | "Limits that settle a diagnosis (as of December 2026):" | As-of | n/a | aws-services-limits |
| 4 | guide/support-deploy.js | sup-dep-lambda, SnapStart | "(Java 11 and later, Python 3.12 and later, .NET 8 and later) ... It works only on published versions" | adds "as of December 2026" to the runtimes; "It works with .zip packages and, since September 2026, container images, but only on published versions"; "The managed .NET 8 runtime was deprecated on November 10, 2026, so new .NET functions should use .NET 10." | https://docs.aws.amazon.com/lambda/latest/dg/snapstart.html ; https://docs.aws.amazon.com/lambda/latest/dg/lambda-releases.html ; https://docs.aws.amazon.com/lambda/latest/dg/runtime-support-policy.html | 2026-09-02 (images); 2026-11-10 (.NET 8) | aws-services-limits |
| 5 | guide/support-deploy.js | sup-dep-lambda, 504 row | "For REST APIs the default limit is 29 seconds" | "As of December 2026, the default limit for REST APIs is 29 seconds" | As-of | n/a | aws-services-limits |
| 6 | guide/support-deploy.js | sup-dep-beanstalk | "Dates to know:" | "Dates to know (as of December 2026):" | As-of | n/a | aws-services-limits |
| 7 | guide/support-deploy.js | sup-dep-eks | (none) | "As of December 2026, versions 1.35 to 1.37 are in standard support and 1.32 to 1.34 in extended support." | https://docs.aws.amazon.com/eks/latest/userguide/kubernetes-versions.html | 1.34 left standard support 2026-12-02 | aws-services-limits |
| 8 | guide/support-deploy.js | sup-dep-terraform | "still works but is deprecated." | "is deprecated, but it still works in Terraform 1.17, the newest version in December 2026." | https://developer.hashicorp.com/terraform/language/backend/s3 | December 2026 | containers-devops |
| 9 | guide/support.js | sup-sup, spoken answer | "On Enterprise Support they can change the severity themselves, and on other plans I write the real impact into the case." | "On Enterprise Support and Unified Operations they can change the severity themselves. On Business Support+ they can't, so I write the real impact into the case." | https://docs.aws.amazon.com/awssupport/latest/user/case-management.html | 2025-12-02 | aws-certs-support-azure-gcp |
| 10 | guide/support.js | sup-sup, Plans | (no date) | a line under the heading: "Prices and features as of December 2026." (covers $29, $5,000 from $15,000 and Countdown Premium) | As-of | n/a | aws-certs-support-azure-gcp |
| 11 | guide/support.js | sup-sup, note under the severity table | "Both end on 2027-01-01 ... Enterprise On-Ramp ends the same day, and its customers are moved to Enterprise Support during 2026." | "Both end on January 1, 2027 ... Enterprise On-Ramp ends on the same date, and its customers move to Enterprise Support during 2026." Reads correctly before and after that date. | https://docs.aws.amazon.com/awssupport/latest/user/support-plans-eos.html | 2027-01-01 | aws-services-limits |
| 12 | guide/support.js | sup-net, TLS step | "... TLS 1.2 in two." | adds "Since March 15, 2026, a public certificate (one from an authority that browsers trust) can last at most 200 days. The limit falls to 100 days on March 15, 2027 and to 47 days on March 15, 2029, so renewal must be automatic (CA/Browser Forum)." | https://cabforum.org/2025/04/11/ballot-sc081v3-introduce-schedule-of-reducing-validity-and-data-reuse-periods/ | 2026-03-15 | linux-network-web |
| 13 | guide/support.js | sup-net, root servers | "more than 2,000 such instances." | "more than 2,000 such instances (2,060 on December 23, 2026)." | https://root-servers.org/ | count of 2026-12-23 | linux-network-web |
| 14 | guide/support.js | sup-netdeep, Rule limits | "Rule limits: a security group has 60 inbound ..." | "Rule limits (as of December 2026): ..." plus "Since December 18, 2026, a security group can also carry its own rule limit (MaxRules). Then the rules of all the groups on one network interface must stay within a new limit, 300 by default and up to 1,000." | https://docs.aws.amazon.com/vpc/latest/userguide/amazon-vpc-limits.html (already linked) | 2026-12-18 | aws-services-limits |
| 15 | guide/support.js | sup-an | "Kinesis capacity:" | "Kinesis capacity (as of December 2026):" | As-of | n/a | aws-services-limits |
| 16 | guide/support.js | sup-ml | "Model access:" | "Model access (as of December 2026):" | As-of (https://docs.aws.amazon.com/bedrock/latest/userguide/model-access.html) | first-use enablement 2025-10-15 | ai-models-mcp-agents |
| 17 | guide/support-interviews.js | sup-websec | "Help from AWS's own response team also needs Business or Enterprise Support" | "As of December 2026, help from AWS's own response team also needs Business or Enterprise Support" | https://docs.aws.amazon.com/waf/latest/developerguide/ddos-srt-support.html | n/a | aws-certs-support-azure-gcp |
| 18 | guide/support-interviews.js | sup-aitools | "AWS Ops Agent, called DevOps Agent before," | "AWS Ops Agent, called DevOps Agent until December 2, 2026," | https://aws.amazon.com/ops-agent/ | 2026-12-02 | aws-certs-support-azure-gcp |
| 19 | guide/solutions.js | sol-dsml, External models row | "... models" | adds "Since April 2026, Google delivers Vertex AI through its Gemini Enterprise Agent Platform (Google)." | https://cloud.google.com/blog/products/ai-machine-learning/introducing-gemini-enterprise-agent-platform | 2026-04-22 | ai-models-mcp-agents; aws-certs-support-azure-gcp |
| 20 | guide/solutions.js | sol-products | "AI: Omni plus research, ..." | "AI names as of December 2026: Omni plus research, ..." | As-of | n/a | business-tools |
| 21 | guide/analyst.js | ana-bi | "(needs Data Management; ..." | "(needs Data Management, as of December 2026; ..." | As-of | n/a | bi-excel |
| 22 | guide/analyst.js | ana-excel | (none) | new heading "Newer features in Microsoft 365" (Less important), with an evidence line: GROUPBY and PIVOTBY only in Microsoft 365, not in Excel 2021 or 2024; Python in Excel generally available on business and enterprise plans, a preview on Family, Personal and Education, not on iPad, iPhone or Android; the COPILOT() function was only a preview and was removed on September 14, 2026 | https://support.microsoft.com/en-us/excel/what-s-new-in-excel-2024-for-windows-and-mac ; https://support.microsoft.com/en-US/excel/functions/pivotby-function ; https://support.microsoft.com/en-us/excel/python/python-in-excel-availability ; https://support.microsoft.com/en-us/excel/copilot-function | 2026-09-14 (COPILOT removed) | bi-excel |
| 23 | guide/pm.js | pm-procore, Project templates and tool setup | "and a status: Draft, Open, Closed, Closed-Draft or Recycled." | "and a status, such as Draft, Open or Closed. An RFI closed straight from Draft gets Closed-Draft. Since January 27, 2025, an RFI moved to the Recycle Bin keeps its status, so an Open RFI stays Open. RFIs deleted before then can still show Recycled. To find deleted RFIs, filter on the Recycle Bin." | https://support.procore.com/products/online/user-guide/project-level/rfi | 2025-01-27 | business-tools |
| 24 | guide/pm.js | pm-procore | "The levels are None, Read Only, Standard and Admin." | "As of December 2026, the levels are None, Read Only, Standard and Admin." | As-of | n/a | business-tools |
| 25 | guide/pm.js | pm-procore, Certification | "Procore's admin certification is ..." | "As of December 2026, Procore's admin certification is ..." | As-of | n/a | business-tools |
| 26 | guide/pm.js | pm-procore | (none) | new block "Procore's AI tools" (Less important): Procore Helix, Procore Assist, and Agent Builder (open beta since October 2025), with the term "agent" explained; plus a source entry | https://www.procore.com/press/procore-advances-the-future-of-construction-with-new-ai-innovations | 2025-10-15 | business-tools |
| 27 | guide/pm.js | pm-p6, sources | "Oracle Primavera P6 EPPM help: scheduling options", https://docs.oracle.com/cd/G18294_01/p6help/en/90519.htm | "Oracle Primavera P6 EPPM help, Version 26: scheduling options", https://docs.oracle.com/cd/G48897_01/p6help/en/90519.htm ; its note adds "Version 26 is the current help library in December 2026; 25.12 was the on-premises release of December 2025" | https://docs.oracle.com/cd/G48897_01/p6help/en/90519.htm (opened 2026-12-23: same settings page, last published 2026-04-23) | Version 26 library 2026-01 | business-tools |
| 28 | guide/pm.js | pm-p6, sources | note of the F51303_01 link: "Retained logic, progress override, actual dates, critical activity settings" | adds "An older help library, last published January 2023" | As-of (URL unchanged) | n/a | business-tools |
| 29 | media.js | line 426, CloudTrail guide | "... trails, and CloudTrail Lake." | "... trails, and CloudTrail Lake, which takes no new customers since May 31, 2026." | https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-lake-service-availability-change.html | 2026-05-31 | aws-services-limits |
| 30 | media.js | line 593 | "The plans since December 2025:" | "The plans since December 2025, unchanged as of December 2026:" | As-of | n/a | aws-certs-support-azure-gcp |
| 31 | guide/devops.js | dev-k8s, Upgrading the cluster | "Version 1.38 came out on December 16, 2026, and the project now keeps 1.38, 1.37 and 1.36." | "Version 1.38 came out on December 16, 2026. The project keeps release branches for the three newest versions, 1.38, 1.37 and 1.36, and 1.35 gets only critical fixes from December 28, 2026 until its end of life on February 28, 2027." | https://kubernetes.io/releases/ ; https://kubernetes.io/releases/patch-releases/ | 2026-12-28 (1.35 maintenance mode) | containers-devops |
| 32 | guide/devops.js | dev-pipe | "which GitHub now recommends." | "which GitHub recommends as of December 2026." | As-of | n/a | containers-devops |
| 33 | guide/devops.js | dev-pipe | "That's the danger of pull_request_target." | adds "Since December 2, 2026, GitHub blocks that trigger by default in public repositories on GitHub.com, though not on GitHub Enterprise Server, and an owner can allow it again with a policy." | https://blog.github.com/changelog/2026-11-02-pull_request_target-blocked-by-default-december-2/ (already linked) | 2026-12-02 | containers-devops |
| 34 | guide/data-ai.js | dai-sql, main text | "... Amazon Redshift and DuckDB. PostgreSQL (still missing in version 19) and SQLite do not have it." | "... Apache Spark SQL 4.2.0 and later, Amazon Redshift and DuckDB. PostgreSQL (still missing in version 19, the newest in December 2026), SQLite and Spark 4.1 or older (such as the engines in AWS Glue 5.x and 6.x) do not have it." | https://spark.apache.org/releases/spark-release-4-2-0.html | 2026-07-14 | data-platforms |
| 35 | guide/data-ai.js | dai-sql, code comment, spoken answer, Check yourself | QUALIFY lists without Spark | "Spark 4.2+", "Spark 4.2 or later" and "Spark 4.2 and later" added to the lists that have it; "older Spark" and "Spark 4.1 and older" to the lists that lack it | same as above | 2026-07-14 | data-platforms |
| 36 | guide/data-ai.js | dai-py | "What changed in pandas 3.0:" | "What changed in pandas 3.0 (the newest release is 3.1.2, as of December 2026):" | https://pandas.pydata.org/docs/whatsnew/index.html | 3.1.2 on 2026-11-30 | data-platforms |
| 37 | guide/data-ai.js | dai-pipe | "dbt v2 adds dbt freshness" | "As of December 2026, dbt v2 adds dbt freshness" | As-of | n/a | data-platforms |
| 38 | guide/data-ai.js | dai-dbt | "dbt v1.12 has active support until 2027-07-15." | adds "Mind the package names: pip install dbt-core still installs v1 (1.12.8, PyPI, checked 2026-12-23), and v2 comes from the dbt or dbt-oss package." | https://pypi.org/project/dbt-core/#history | 2026-12-03 (PyPI) | data-platforms |
| 39 | guide/data-ai.js | dai-llm, heading | "RAG on Foundry IQ (called Azure AI Search until November 2026)" | "RAG on Foundry IQ (Azure AI Search)" | https://learn.microsoft.com/en-us/azure/search/search-what-is-azure-search | page updated 2026-11-17; no official rename date | ai-models-mcp-agents |
| 40 | guide/data-ai.js | dai-llm, names table | "Page titles read Foundry IQ (Azure AI Search)" | adds "Microsoft's docs print both names together, so expect either name" | same as above | same | ai-models-mcp-agents |
| 41 | guide/data-ai.js | dai-llm, names table header | "Current name in Microsoft Learn" | "Current name in Microsoft Learn (December 2026)" | As-of | n/a | aws-certs-support-azure-gcp; ai-models-mcp-agents |
| 42 | guide/data-ai.js | dai-llm, Chunk step | "(8,191 in the Azure docs, 8,192 in OpenAI's guide)" | "(8,191 in the Azure docs, 8,192 in OpenAI's guide, as of December 2026)" | As-of | n/a | ai-models-mcp-agents |
| 43 | guide/dc-tech.js | it-m365, Key terms | "License: what gives a user Teams, Outlook and the other apps." | "License: what gives a user Outlook and the other apps, and Teams when the suite includes it. A suite sold without Teams needs a separate Teams license." | https://www.microsoft.com/en-us/licensing/news/2026-M365-Packaging-Pricing-Updates | EU decision 2025-09-12; price list with and without Teams from 2026-07-01 | business-tools |
| 44 | guide/dc-tech.js | it-m365 | (none) | new heading "Skype and Teams Free" (Less important): "Microsoft retired Skype on May 5, 2025, and moved its users to Microsoft Teams Free, the free version of Teams. That notice was about Skype itself, not Skype for Business." The link is also added to the section's Sources list | https://support.microsoft.com/en-us/skype/skype-is-retiring-in-may-2025-what-you-need-to-know-2a7d2501-427f-485e-8be0-2068a9f90472 | 2025-05-05 | business-tools |

## Skipped rows

Skipped in whole:

1. linux-network-web, sup-net DNSSEC bullet (root zone key KSK-2024): the note's only source is a search result.
2. aws-certs-support-azure-gcp, media.js line 1597 title "(classic)": media.js links https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/quota. Opened on 2026-12-23, that page's title has no "(classic)" (page updated 2026-08-13). The note read the `foundry-classic` page, which is a different URL. The title is right for its link.
3. containers-devops, dev-k8s "1.39 is due around April 2027": the note gives no source. The 1.38 release date is already dated.
4. containers-devops, dev-docker: the note says the pinned Docker sources are fine.
5. containers-devops, sup-dep-eks "14 months of standard and 12 of extended support": long-standing AWS policy, not re-checked. The new sentence in row 7 dates the current versions.
6. aws-services-limits, sup-dep-compare: already dated.
7. aws-certs-support-azure-gcp, sup-dep-compare: same as item 6.
8. aws-services-limits, sup-dep-core and sup-dep-iam (CloudTrail Lake): already correct and dated.
9. data-platforms, dai-strm: already dated ("checked on 2026-12-23 against Spark 4.3.0, Kafka 4.4 and Flink 2.4.0").
10. bi-excel, ana-excel PivotTable Auto Refresh: already dated.
11. ai-models-mcp-agents, the Lambda timeout check in sup-dep-lambda: aws-services-limits confirms the 30-minute timeout since November 2026, and the text is already dated.
12. business-tools "Missing on the site", row for `it-desk` and the incident guide (Atlassian Data Center end of life, Opsgenie end of support): the Data Center dates were read only through search summaries (the note says so). Opsgenie is an on-call alerting tool and fits the incident guide, which is not in this scope, better than the help desk ticket sections (it-accounts, it-pc, it-tickets) that the `it-desk` subject reads.
13. business-tools "Missing on the site", row for `reply` and `it-desk` (how ticket tools sell AI): the ServiceNow part rests on community and secondary sources, and the Rovo limits were read through a search summary. Vendor pricing is also unlikely in these interviews.

Skipped in part:

- bi-excel, ana-bi: the as-of date was added, but the list of Tableau editions that include Data Management was not, because it comes from a search snippet.
- bi-excel, ana-excel additions: Copilot Agent Mode in Excel was left out, because the note has only snippets for it.
- ai-models-mcp-agents and aws-certs-support-azure-gcp, dai-llm: the names table got its date. The temperature note already says "Checked 2026-12-23".

Rows that name no file in this scope (not counted as taken):

- aws-certs-support-azure-gcp, "Also worth adding": Azure mandatory MFA for CLI, PowerShell and IaC sign-ins; the end of Amazon Q Developer and the move to Kiro; the Incident Detection and Response case settings. No file is named. The Azure MFA fact could go in `guide/dc-tech.js` it-m365 (MFA list), if the coordinator wants it.
- ai-models-mcp-agents, "Topics the AI pages do not cover yet" (AgentCore and Strands, eval tools, prefill, MCP sign-in changes, S3 Vectors search): no file named and no sources in that list.
- business-tools "Missing on the site" rows for `crm-data`, `revops`, `se` and `vendors`: other files.

Left as they are on purpose:

- Spoken answers that repeat a fact which is dated a few lines above (sup-dep-lambda, pm-procore summary, tip, key terms and check answer).
- dai-dbt "dbt v1.12 has active support until 2027-07-15" and dai-pipe "dbt v2 adds dbt freshness": the note could not confirm them (docs.getdbt.com was rate-limited), so they were dated, not changed.
- sup-dep-eks "Rollback, new in July 2026": aws-services-limits cites the What's New post of 2026-07-01, which the section links. containers-devops calls the July 2026 date unconfirmed in `q/containers.js` and `t/containers.js`. The two notes disagree; see below.

## Deferred rows

None. `guide/support.js` and `guide/dc-tech.js` were busy at first, and both were done once 15 minutes had passed since another session's last change.

## For the coordinator

- In January 2027, check whether the Shield Response Team page (https://docs.aws.amazon.com/waf/latest/developerguide/ddos-srt-support.html) names Business Support+. If it does, change sup-websec in `guide/support-interviews.js` and `aws-shield` in `t/web.js` line 1778.
- The EKS rollback date: the notes disagree (aws-services-limits: confirmed by the What's New post of 2026-07-01; containers-devops: unconfirmed). One of them should be corrected.
- The private guides are not on this computer (`private/` holds one file and none of the guide folders), so the AGENTS.md rule to search the private version of a guide for corrected facts could not be followed here. On the computer that has them, search `private/support-engineer-guide/` for the old severity sentence (row 9) and the old plan sentence (row 11), and `private/networking-guide/` for the TLS certificate lifetime (row 12).

## Same words in other files

Not edited; they are outside this scope. `guide/changes.js` (another agent's new file) is listed where it matched, but was not read closely.

- Ops Agent rename without a date (row 18): `site/data/interview/incident-topics.js:541` ("which used to be called DevOps Agent"), `site/data/interview/incident-sources.js:79`, `research/02-amazon-support-engineer-ii.md:132` ("formerly DevOps Agent"). `site/data/t/incident.js:276` is already dated.
- Ops Agent wording "history of API changes" (row 1): no other match.
- Severity sentence (row 9): `site/data/t/support.js:17` and `research/28-support-interview-topics-2026-12-22.md:159` already say it correctly.
- Old plans end on 2027-01-01 (row 11): `site/data/t/support.js:246`, `:331`, `:479`; `research/28-support-interview-topics-2026-12-22.md:156` (the same sentence as the old site text, "ends the same day, and its customers are moved to Enterprise Support during 2026"); `research/17-knowledge-verification-2026-12-16.md:38`; `research/06-repo-overview.md:249`; `research/02-amazon-support-engineer-ii.md:133`. The note asks for past tense in `t/support.js` after January 1, 2027.
- API Gateway REST timeout of 29 seconds, undated (row 5): `site/data/interview/web-topics-1.js:130`, `web-topics-2.js:140`, `:195`, `:203`, `:207`, `:412`, `:465`, `:498`, `web-practice.js:58`, `web-review.js:23`, `web-scenarios.js:38`, `network-topics-2.js:521`, `network-topics-3.js:689`, `:709`; `site/data/q/serverless.js:186`, `:196`, `:199`; `site/data/q/chains-web.js:230`; `site/data/t/api.js:1049`, `:1050`. Some may already carry a date.
- Terraform DynamoDB locking (row 8): `site/data/interview/devops-topics-3.js:173` ("still works, but it's deprecated"), `site/data/q/iac.js:352`, `site/data/t/iac.js:49` (named in the note), `research/23-containers-and-pipelines-2026-12-22.md:1686`, `research/19-deployment-interview-guide-2026-12-22.md:81`.
- Kubernetes versions kept (row 31): `research/23-containers-and-pipelines-2026-12-22.md:2682` ("1.38, 1.37 and 1.36 are maintained"), `site/data/interview/devops-deep.js:109`.
- pull_request_target block and workflow lockfile (rows 32 and 33): `site/data/interview/devops-topics-3.js:118`, `site/data/interview/devops-scenarios.js:536`, `research/23-containers-and-pipelines-2026-12-22.md:1465` and `:1468`.
- Vertex AI note (row 19): `site/data/t/dsml.js:802`, `site/data/q/dsml.js:396`.
- Tableau Data Management (row 21): `site/data/t/bi.js:199`.
- Procore permission levels (row 24): `site/data/q/cost.js:464`.
- Procore RFI status "Recycled" (row 23): `site/data/guide/changes.js:1814`. The other matches for "Recycled" are about Azure managed identities and are unrelated.
- QUALIFY list without Spark 4.2 (rows 34 and 35): `research/13-data-ai-engineer-hiring.md:62`, `site/data/interview/bi-topics-1.js:59` (named in the note). `site/data/t/sql.js:1097` is already updated.
- Foundry IQ heading (row 39): `site/data/interview/design-topics-3.js:440` and `site/data/q/llm.js:876` already use "Foundry IQ (Azure AI Search)". `site/data/t/llm.js:888` is named in the note.
- Embedding input limit (row 42): `site/data/q/llm.js:270` is already dated; `research/13-data-ai-engineer-hiring.md:63` is not.
- dbt freshness (row 37): `site/data/t/pipelines.js:804`, `:810`; `site/data/interview/bi-topics-2.js:275`, `:316`, `:317`; `research/13-data-ai-engineer-hiring.md:60`.
- Kinesis shard limits (row 15): `site/data/q/analytics.js:744`, `site/data/t/analytics.js:1511`.
- Bedrock model access (row 16): `site/data/t/aiml.js:1700`, `research/17-knowledge-verification-2026-12-16.md:176`, `research/35-support-infra-verification-2026-12-23.md:92`.
- TLS certificate lifetime of 200 days (row 12): `site/data/interview/network-topics-1.js:579`, `research/24-web-fundamentals-interviews-2026-12-22.md:634`, `site/data/guide/changes.js:473` and `:481`.
- CloudTrail Lake (row 29): `site/data/t/aws-core.js:1923`, `research/34-study-map-and-knowledge-check-2026-12-22.md:100`, `site/data/guide/changes.js:213` to `:243`.
- License and Teams (row 43): `site/data/q/itsupport.js:436` ("it still needs a license before Teams and the mailbox work"), which the note also lists. The spoken answer in it-m365 ("without one there is no Teams and no mailbox") is still true and was kept.

## check-data result

`node check-data.js` was run from the repository after the last edit, at about 13:36 and again at 13:39. Both runs exit with 1, and no problem is in a file edited here. The 13:39 run reports 12 problems, all of one kind: "not listed in data/files.js, so no page loads it", for files that other sessions are creating right now:

- `data/guide/changes.js` (the other agent's new file, outside this scope) and `data/guide/pm-rounds.js` (created by another session at 13:38:39, while this log was being written).
- `data/interview/aieng-review.js`, `aieng-sources.js`, `aieng-topics-1.js`, `aieng-topics-2.js`, `analytics-review.js`, `analytics-sources.js`, `analytics-topics-1.js`, `analytics-topics-2.js`, `dataeng-review.js` and `dataeng-sources.js`.

Adding them to `data/files.js` is outside this scope. The sessions that made them, or the coordinator, should do it.

An earlier run at about 13:17 reported 22 problems, also none in this scope: two interview files missing from `files.js`, and 20 items with no subject in the linux, network, devops, support and db interview guides. Those were gone by the 13:36 run.

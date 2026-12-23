# Coordinator: changes applied to shared files, 2026-12-23

These are the changes the coordinator made after the slices reported. Each came from a slice's "Shared file changes for the coordinator" section, unless marked "coordinator".

## Shared files

| File | Change | From | Why |
|---|---|---|---|
| site/data/subjects.js | subject `os`: deeper now `dct-cli devops#windows` | devops slice | The new Windows interview topic needed a subject |
| site/data/subjects.js | subject `azure`: read now `dai-ops devops#azure` | devops slice | The new Azure interview topic needed a subject |
| site/data/subjects.js | subject `stories`: term `star-method` | support process slice | New term card on a fitting subject |
| site/data/subjects.js | subject `tests`: term `work-style-assessment work-sample-simulation` | support process slice | New term cards on a fitting subject |
| site/data/subjects.js | subject `rounds-support`: term `interview-loop` | support process slice | New term card on a fitting subject |
| site/data/subjects.js | subject `dns`: link to the new Less important topic "DNS at a company that runs DNS: zone transfers, DNSSEC, anycast" in sup-net | networking slice | Makes the new topic findable from the DNS page |
| site/data/subjects.js | subject `stream`: sup-hadoop moved from deeper to read | AWS core and data slice | The owner's assessment asked detailed Hadoop questions |
| site/data/subjects.js | subject `cdn`: term `url-rewrite`; subject `browser`: term `source-map` | web and DB key terms editor | New cards had landed on unrelated subjects through the fallback |
| site/data/subjects.js | new subjects `rounds-it`, `it-desk`, `it-analyst` | data center and IT slice | The 6 new IT sections needed subjects |
| site/data/topics.js | new topic `itsupport` ("Windows, Active Directory and the IT service desk") | data center and IT slice | Topic of the new IT sections and quiz |
| site/data/files.js | added data/q/itsupport.js and data/t/itsupport.js | data center and IT slice | New quiz and term files |
| site/data/paths.js | devops family, round `tools`: `azure` moved from less to more, with the reason "Named in 39% of Northern Virginia DevOps postings and in 6 of the 10 saved ones." | devops slice | Posting evidence for the owner's actual applications |
| site/data/paths.js | new job family `it-gov` ("IT technician or IT analyst, as at a county"), placed before `support` and added to the group "Support and operations". Rounds: application and supplemental questions; panel interview; exercise, typing or skills test | data center and IT slice, merged with the Linux slice's `it-support` proposal (the coordinator added `dns`, `explain` and `angry` to the panel's Less list from the Linux proposal) | Help desk and county IT titles used to get the software support sheet |
| site/data/paths.js | dc-tech family, round `tech`: `linux-short` moved from less to more ("Linux came up in 5 to 8 reports."), new `what` and `sure` text | data center and IT slice | Counted candidate reports |
| site/roles/support.js | new topic `itsupport` (tier less, 150 minutes, guide it-accounts plus 5 more), new plan step `itdesk` (tier less), `itsupport` added to "Redo your misses" | data center and IT slice | New IT material reachable from the support role |
| site/roles/dc-tech.js | topic `linuxnet` and plan step `cli`: tier less to more; background row "Candidate reports" rewritten with counts (tag "Candidate reports" instead of "Forum only") | data center and IT slice | Linux in 5 to 8 reports |
| site/data/diagrams.js | `linux-perms` caption: "~/.ssh needs 700 and authorized_keys needs 600" now says sshd ignores them when other users can write to them, so use 700 and 600. Source: https://man7.org/linux/man-pages/man8/sshd.8.html | Linux slice | Fact fix (too strict before) |
| site/data/diagrams.js | `lp-star` caption: "Amazon calls STAR one way to structure an answer, not a rule." now "Amazon's interview guide calls STAR the cornerstone of its behavioral interviews, with answers of 2 to 3 minutes." Source: https://www.aboutamazon.com/news/workplace/amazon-interview-guide | support process slice | Fact fix (the old quote's page can't be read any more) |
| site/data/t/analytics.js | card `opensearch-cluster-health`: "A single-node domain is always yellow" now "stays yellow while its indexes ask for replicas, because a replica can't sit on the same node as its primary." | support process slice | Fact fix (the card's next sentence already contradicted "always") |
| site/data/t/databases.js | card for Database Insights: "replaced Performance Insights, which ended on July 31, 2026" now "replaced the Performance Insights dashboard in mid-2026. The Performance Insights API still works." Source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PerfInsights.Overview.html | AWS core and data slice | Fact fix (imprecise: only the dashboard ended) |
| site/data/picks.js | regenerated with node tools/subject-picks.js | all | Required after any change |

## Site files outside the slices

| File | Change | From |
|---|---|---|
| site/data/guide/support-deploy.js, sup-dep-basics | Typo fixes: "blue/green,canary" to "blue/green, canary"; "errors inproduction" to "errors in production" | deployment runtime slice found them |
| site/data/guide/support-deploy.js, sup-dep-basics | New Less important topic "Putting a deployment together on AWS" with a Likely question ("What would you consider when you design how an app is deployed on AWS?"), a 60-second model answer and a Key terms line. Evidence: one candidate account (research note 19, section 9) | coordinator, from the deployment runtime slice's gap |
| site/data/guide/support-interviews.js, sup-osbasics | One sentence linking the help desk topic to the new sections it-accounts, it-pc and it-hire | data center and IT slice |
| research/19-deployment-interview-guide-2026-12-22.md | "46 customer scenarios" now notes 48 after this check | deployment runtime slice |

## Key terms on interview guide topics (second round, coordinator started)

The slices found that four interview guides had no Key terms on their More important topics. Two editors added `terms` lists (3 to 6 term card ids each):
- network guide 54 of 54, Linux guide 26 of 26, with 10 new term cards (see key-terms-network-linux.md)
- web guide 62 of 62, database guide 15 of 15, with 12 new term cards (see key-terms-web-db.md)
The devops, support and incident guides got theirs from their slices. So every More important topic in the 7 interview guides of this family now has Key terms.

## Not applied, and why

- New subject `aws-data` (Athena, Glue, Kinesis, OpenSearch) proposed by the AWS core and data slice: the content exists in sup-an and is reachable through `warehouse`; the owner's interviews are now Deployment and Web and Mobile, so this was left as an optional follow-up.
- Items in the solutions area (se-topics-2.js topic `tam`, t/seloop.js card `bar-raiser`): not this family's files. A hand-over note was left for the solutions session in the shared notes folder.
- `research/04-preparation-method.md` line 66: no change needed.
- Interview guide `why` lines with evidence counts on network topics: optional, not done.
- A subject and topic for debugging a customer's SDK or client library (Spreedly and Canvas Medical postings name it): proposed by the web slice, not written.

## Checks run by the coordinator

- node check-data.js on the repository: the only problems left are 14 in another session's dcc-* sections (supply chain), which were being written at the time. None come from this family's files.
- The same check on a scratch copy with the study-map checks forced on: no problem from this family's files (only picks.js out of date because another session had edited after the last regeneration).
- node tests/serve-test.js: 42 passed, 0 failed.

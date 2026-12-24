# 17. Knowledge verification, 2026-12-16

Every quiz question, scenario, guide section, term card and employer entry in the shared knowledge base (`site/data/`) was checked against its source on 2026-12-16. Wrong and outdated items were fixed in place with their ids kept, so saved progress still works. This note records what was checked, every change, the items still flagged, and what was not checked.

## Summary

- **Checked:** all 2,227 items: 732 questions, 156 scenarios, 63 guide sections, 1,246 term cards and 30 employers.
- **Correct as written:** 2,129 items (95.6%).
- **Fixed:** 84 items. 51 had a wrong or outdated fact, number, answer reason or quote; 33 only needed a better source link.
- **Flagged:** 4 items whose facts look right but whose cited source does not say so, and no primary source was found.
- **Source unreadable:** 10 items whose cited page blocks automated readers (HTTP 403). In 7 of them the fact was confirmed on another primary page. In 3 (cs-09, sol-cs-08, sol-cs, all resting on GitLab's blocked support page) only search snippets of that page agree.
- **No answer key was wrong** in any question. Every fix was to an explanation, an option's reason, a number in a distractor or scenario, a dated fact, or a source.
- `node check-data.js`: "No problems found". `node tests/serve-test.js`: 41 passed, 0 failed.

### Support role first (Amazon Support Engineer II assessment)

The support role had the most checking: one full pass on all 727 support items, then a second, adversarial pass on all its questions, scenarios and guide sections that assumed errors remained. Ten support items changed. None changes a keyed answer.

| Item | What was wrong | Now |
|---|---|---|
| net-40 (question) | The reason for option D said a public NAT gateway belongs in a public subnet. | Only a zonal NAT gateway does. AWS now also offers regional NAT gateways, which need no public subnet. |
| nat (term) | The test line said to check that the NAT gateway is in a public subnet. | Same correction: zonal needs a public subnet, regional does not. |
| an-19 (question) | "External tables do not accept UPDATE or DELETE." | Plain external tables over CSV or Parquet files are read-only, but Redshift now runs UPDATE, DELETE and MERGE on Apache Iceberg external tables. The key is unchanged. |
| bd-11 (question) | "The NameNode stores no logs." | "The NameNode stores no application logs." It does keep its own EditLog of metadata changes. |
| lin-29 (question) | Said `vmstat` has no per-device view. | Plain `vmstat 1` has none; `vmstat -d` does report per disk. The key (`iostat -x 1`) is unchanged. |
| ml-21 (question) | Quoted a Bedrock error text no readable AWS page has, and said the context window covers only the prompt and documents. | The window includes the reply. Input longer than the window is rejected with a 400 validation error, so retrying never helps. Source is now Anthropic's context window page. |
| net-06 (question) | Cited RFC 9293, which covers TCP only. | Cites RFC 1122, which covers both TCP and UDP. Facts unchanged. |
| bedrock-model-access (term) | Example said the first call to a third-party model returns AccessDeniedException. | Calls can succeed for a few minutes while the background subscription is set up, then fail with AccessDeniedException if a prerequisite is missing. |
| emr-termination-protection (term) | Listed a failed terminate-action step as ending a protected cluster. | With protection on, such a step ends the cluster only if the cluster is also set to end after its steps. |
| amazon (employer) | Job 10624392 was called "Cloud Support Engineer II"; the assessment lengths were single figures. | Title is "Support Engineer II, AWS Support Engineering". The text gives Amazon's general ranges (10 to 20 minutes; 20 minutes to one hour). |

Also confirmed for the support role, against Amazon's and AWS's own pages on 2026-12-16:

- Job 10624392 is live: "Support Engineer II, AWS Support Engineering", posted 2026-12-09, Seattle, Herndon and Dallas, base pay $95,600 to $160,000 in all three. It has 7 basic qualifications, and "building with AI and AI agents" is one of them.
- The 16 Leadership Principles and their exact names, including the two added on 2021-07-01. "Have Backbone; Disagree and Commit" is one principle.
- Amazon's two common assessment types (work style assessment, work sample simulation) and what the simulation may ask: read a chart, answer a customer, choose how to resolve an issue, multitask, find information in several sources.
- The Bar Raiser is a neutral interviewer from outside the hiring team who decides together with the hiring manager. Amazon's pages do not describe a solo veto.
- AWS Support plans: Basic, Business Support+, Enterprise Support and Unified Operations are current; Developer, Business and Enterprise On-Ramp end on 2027-01-01 (except AWS GovCloud). The site already teaches this.
- Severity first-response targets: General guidance 24 hours, System impaired 12 hours, Production system impaired 4 hours, Production system down 1 hour; Business-critical system down under 30 minutes on Business Support+, under 15 minutes on Enterprise Support, 5 minutes on Unified Operations.
- The AWS Lambda maximum timeout is 1,800 seconds (30 minutes), raised from 900 seconds on about 2026-11-19. Two newer limits exist that the site does not cover: Lambda Managed Instances can run up to 5,400 seconds for asynchronous or event source invocations, and the new Lambda Web Functions have a separate request timeout of 3 to 900 seconds (30 by default).

Not confirmed for the support role: the module table on the support start page is tagged "Amazon", but no public Amazon page gives these times for this job. An invitation is the final word.

## How the checking was done

1. **Item checks.** Each data item went into a batch of 4 to 50 items from the same data file (122 batches). One agent per batch opened each cited source, judged the item and returned a verdict: correct, wrong, outdated, unsupported by the cited source, or source unreadable. Every calculation was recomputed with a Python or Node script, and every SQL exercise was run in SQLite. Term cards cite no source, so they were checked against official docs or the standard.
2. **Adversarial verify.** Every proposed fix went to a second agent told to refute it with primary sources. A fix was applied only if that agent accepted it or amended it; 5 were rejected because the original was right.
3. **Second pass on the support role.** All 166 support questions, 29 scenarios and 9 guide sections were checked again by agents told that errors remained and to look hardest at ambiguous distractors, 2025 and 2026 AWS changes, exact limits and names. This found 4 errors the first pass missed (an-19, bd-11, lin-29, net-40). The gap pass below then corrected ml-21.
4. **Gap pass.** 32 items left unsupported or unreadable in the first pass (several first-pass agents ran out of web search budget) got a third agent to find a readable primary source. Most were settled with a new source, a reworded claim or a confirmation; the rest are listed below as flagged or unreadable.
5. **Deep research.** Six deep-research workflows (search, fetch, 3-vote adversarial check per claim, synthesis) covered: employer values and hiring stages in three groups, dated facts that may have changed, the Amazon Support Engineer II research (notes 02 to 07), and the role hiring research (notes 01, 10 to 16). The notes on the dated facts are in `research_notes/Dated facts recheck 2026 12`. The notes on the other groups were deleted on 2026-12-24, and [their last version](https://github.com/austin931114/job-search/tree/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/research_notes) is on GitHub: `Employer values verification A`, `B`, `C`, `Amazon support research recheck` and `Role hiring research recheck`. Because those workflows check a sample of claims, every employer entry was then also checked one by one (15 agents, 2 employers each), with the same verify step.
6. **Rule for "wrong".** A fact counted as wrong only when the cited source or a better primary source (official docs, the standard, the regulator, the employer's own page) said otherwise. Forums and blogs did not overrule a primary source.

## Counts

By item type (each item counted once):

| Item type | In the site | Checked | Correct | Fixed | Flagged | Source unreadable |
|---|---|---|---|---|---|---|
| question | 732 | 732 | 694 | 28 | 2 | 8 |
| scenario | 156 | 156 | 136 | 18 | 1 | 1 |
| guide | 63 | 63 | 55 | 7 | 0 | 1 |
| term | 1246 | 1246 | 1232 | 13 | 1 | 0 |
| employer | 30 | 30 | 12 | 18 | 0 | 0 |

By role (an item tagged with several roles is counted under each; 26 questions, 79 terms and 5 employers are shared):

| Role | Item type | Checked | Correct | Fixed | Flagged | Source unreadable |
|---|---|---|---|---|---|---|
| support | question | 166 | 157 | 6 | 0 | 3 |
| support | scenario | 29 | 29 | 0 | 0 | 0 |
| support | guide | 9 | 9 | 0 | 0 | 0 |
| support | term | 523 | 520 | 3 | 0 | 0 |
| support | employer | 1 | 0 | 1 | 0 | 0 |
| pm | question | 84 | 83 | 1 | 0 | 0 |
| pm | scenario | 21 | 21 | 0 | 0 | 0 |
| pm | guide | 9 | 8 | 1 | 0 | 0 |
| pm | term | 114 | 113 | 1 | 0 | 0 |
| pm | employer | 8 | 5 | 3 | 0 | 0 |
| analyst | question | 89 | 78 | 9 | 1 | 1 |
| analyst | scenario | 23 | 17 | 6 | 0 | 0 |
| analyst | guide | 12 | 10 | 2 | 0 | 0 |
| analyst | term | 65 | 65 | 0 | 0 | 0 |
| analyst | employer | 5 | 0 | 5 | 0 | 0 |
| solutions | question | 134 | 129 | 3 | 0 | 2 |
| solutions | scenario | 25 | 20 | 5 | 0 | 0 |
| solutions | guide | 10 | 7 | 2 | 0 | 1 |
| solutions | term | 243 | 240 | 2 | 1 | 0 |
| solutions | employer | 8 | 2 | 6 | 0 | 0 |
| data-ai | question | 139 | 139 | 0 | 0 | 0 |
| data-ai | scenario | 20 | 19 | 1 | 0 | 0 |
| data-ai | guide | 9 | 8 | 1 | 0 | 0 |
| data-ai | term | 240 | 236 | 4 | 0 | 0 |
| data-ai | employer | 4 | 0 | 4 | 0 | 0 |
| dc-capacity | question | 74 | 64 | 7 | 1 | 2 |
| dc-capacity | scenario | 21 | 14 | 5 | 1 | 1 |
| dc-capacity | guide | 7 | 7 | 0 | 0 | 0 |
| dc-capacity | term | 105 | 103 | 2 | 0 | 0 |
| dc-capacity | employer | 7 | 4 | 3 | 0 | 0 |
| dc-tech | question | 75 | 73 | 2 | 0 | 0 |
| dc-tech | scenario | 17 | 16 | 1 | 0 | 0 |
| dc-tech | guide | 7 | 6 | 1 | 0 | 0 |
| dc-tech | term | 51 | 49 | 2 | 0 | 0 |
| dc-tech | employer | 4 | 1 | 3 | 0 | 0 |

"Fixed" includes items whose only change was a better source link. "Flagged" items are listed below and were not changed. "Source unreadable" items keep their link (the pages work in a browser) and are listed below with the page that confirmed them.

## Dated facts rechecked

| Fact in the site | Result on 2026-12-16 | Source |
|---|---|---|
| AWS Lambda maximum timeout 1,800 seconds | Correct. Raised from 900 seconds on about 2026-11-19. | AWS Lambda quotas and timeout pages |
| FHFA 2027 one-unit conforming loan limit $855,400, announced 2026-11-24, up from $832,750 | Correct. The high-cost ceiling is $1,283,100. | FHFA news release |
| Eighth Circuit upheld vacating the Regulation II 21-cent debit cap on 2026-10-26 | The item (pay-08) was checked against its cited source and found correct. The Fed's 2023 proposal to lower the cap is neither final nor withdrawn; the Fed lists it as a long-term action. Whether the court's mandate has issued was not confirmed. | Federal Reserve proposal page; Unified Agenda |
| GitLab replaced CREDIT with three operating principles "in November 2026" | **Wrong date, fixed.** Announced 2026-05-11, page added 2026-06-10, old values page removed 2026-10-30. November 2 is only the page's last edit. | GitLab handbook and its git history |
| Micron added Speed as a sixth value | Correct. micron.com lists People, Innovation, Tenacity, Collaboration, Customer Focus, Speed; 2025 copies of the page list only the first five. | micron.com/about/company |
| RDS Performance Insights dashboard end of life 2026-07-31, replaced by CloudWatch Database Insights | Correct. The console ended; the Performance Insights API is still documented. Update 2026-12-23: later checks found AWS pages that give both 2026-06-30 and 2026-07-31, so the site now says mid-2026 ([note 22](22-database-troubleshooting-2026-12-22.md)). | AWS docs |
| MCP sampling deprecated as of protocol version 2026-07-28 | Correct. Deprecated, not removed; removal no earlier than 2027-07-28. Added 2026-12-23: roots and logging are deprecated in the same version, which also dropped the `initialize` handshake and protocol sessions (`Mcp-Session-Id`) ([deprecated features](https://modelcontextprotocol.io/specification/2026-07-28/deprecated), [changelog](https://modelcontextprotocol.io/specification/2026-07-28/changelog)). | MCP specification changelog |
| Airflow 3 catchup default False | Correct. | Airflow 3 upgrade guide |
| 2026 NEC continuous load change, CBRE H1 2026 Northern Virginia vacancy 0.24%, Uptime 2026 outage figures (59%, 36%) | Each item (pw-04, cp-12, sf-12) was checked against its cited source and found correct. The deep-research run did not reach them. | Cited sources |

## Employer values and hiring stages

All 30 employers were checked against their own values, careers and hiring pages. 12 were fully correct; 18 changed, mostly to cite the page that actually holds a claim. Fact corrections:

- **Amazon:** support post title and assessment lengths (above).
- **GitLab:** the operating principles date (above), in the behavioral data, the pm guide, the pm role page and research notes 10, 12 and 16.
- **Capital One:** "Responsible" sits under Excellence, not "Do the right thing"; "Vulnerable" now matches the page (courage: show up as yourself, speak your truth, share your ideas); "Strategically Bold" says "breakout innovation".
- **Schneider Electric:** the six IMPACT values now carry the careers page's own one-line texts; two said "Not read on a Schneider page".
- **Freddie Mac:** postings JR17693 and JR17762 were still open on 2026-12-16; the note said they were gone.
- **Google:** "emergent leadership" now uses re:Work's current definition (initiative, working across teams, drive to keep developing).
- **Dataiku, Coinbase, Vantage:** wording brought in line with their pages; Vantage's two requisitions are open on its own job board.

Confirmed and unchanged include Amazon's Program Manager steps (phone screen, writing assessment 2 days before a loop of five 55-minute interviews), Microsoft's 7 hiring steps and 4 cultural attributes, Google's 6 to 8 week process, Fairfax County's posting 5450585 (closes 2026-12-18) and its Referred List process, Coinbase's 10 tenets, Comcast's 4 values, CoreSite's 6 values and posting, ePlus Req #1380, and Micron's JR114945 posting.

Not settled: Cisco's three Guiding Principles carry placeholder texts ("Cisco's first Guiding Principle"), which are not wrong but say nothing; no Cisco page with one-line definitions was read.

## Research notes

- Notes 10, 11, 12 and 16 were corrected (GitLab date, Capital One's Responsible value, Freddie Mac postings), each with a dated "corrected 2026-12-16" note.
- Note 02's job facts (title, three cities, pay, AI agents as a basic qualification) were confirmed.
- Note 11's Fairfax County and Capital One hiring facts were confirmed, with one caution: Capital One's mini-case, Power Day and coding-test descriptions come from student and campus pages, so do not assume them for experienced-hire roles.

## Every change

Grouped by role; an item tagged support is listed under support. "Finding" is what the checker found; the source is the page that settled it. 84 items, in commits 8ecef68, 63aadee, 6c55fdd, 1bb055f, cde4e16, 9742741, c88ec93 and 0230869.

### support

- **amazon** (employer; pm, support, dc-tech). Finding: posts.1.title: Amazon job 10624392 (live on amazon.jobs) is titled "Support Engineer II, AWS Support Engineering", not "Cloud Support Engineer II". about.1.text: the cited assessments page gives ranges, not single times: work style assessments "typically take 10 to 20 minutes" and work sample simulations "20 minutes to one hour"; the rest (two-statement choice, extent a statement fits, decisions based on the Leade...
  - `posts.1.title`: "Cloud Support Engineer II (online assessment)" became "Support Engineer II, AWS Support Engineering (online assessment)"
  - `about.1.text`: the length of the work styles survey now has Amazon's general range, 10 to 20 minutes
  - `about.1.text`: the length of the work simulation now has Amazon's general range, 20 minutes to one hour
  - Source: https://atoz.amazon/en-us/jobs/job/10624392 ; https://atoz.amazon/en-us/jobs/hiring-process/assessments (page JSON: "typically take 10 to 20 minutes to complete", "typically take 20 minutes to one hour to complete") ; https://atoz.amazon/en-us/jobs/job/10592198 ; repo site/roles/support.js module...
- **an-19** (question; support). Finding: The key (option 0) is still right, but the absolute claim that external tables never accept UPDATE or DELETE is now out of date. Redshift's Iceberg writes page says 'You can also modify existing data using DELETE, UPDATE, and MERGE commands' on Iceberg tables in external schemas. That makes option 3 partly defensible. The fixes narrow the claim to plain file-based external tables such as CSV or Parquet.
  - `o.3`: "Update and delete rows in S3 files through external tables" became "Update and delete rows in plain CSV or Parquet files in S3 through external tables"
  - `e`: "External tables do not accept UPDATE or DELETE." became "Plain external tables over files such as CSV or Parquet do not accept UPDATE or DELETE. Only Apache Iceberg tables accept them. Iceberg is an open table format that keeps a record of which files make up the table."
  - `w.3`: "Redshift cannot run UPDATE or DELETE on external tables. The files in S3 must be rewritten instead." became "Redshift cannot run UPDATE or DELETE on plain external tables. The files in S3 must be rewritten instead. Only Apache Iceberg tables accept these writes."
  - Source: https://docs.aws.amazon.com/redshift/latest/dg/iceberg-writes-sql-syntax.html ; https://docs.aws.amazon.com/redshift/latest/dg/c-spectrum-considerations.html ; https://docs.aws.amazon.com/redshift/latest/dg/r_UPDATE.html
- **bd-11** (question; support). Finding: Key is right, but the w entry for option C says "The NameNode stores no logs." HdfsDesign says "The NameNode uses a transaction log called the EditLog" to record every metadata change. So the claim is only true of application logs.
  - `w.2`: "The NameNode stores no logs." became "The NameNode stores no application logs."
  - Source: https://hadoop.apache.org/docs/stable/hadoop-project-dist/hadoop-hdfs/HdfsDesign.html (section The Persistence of File System Metadata)
- **lin-29** (question; support). Finding: The key ('iostat -x 1') is right: iostat -x reports r/s, w/s, await and aqu-sz per device. One detail in the vmstat reason is wrong. vmstat(8) documents "-d, --disk Report disk statistics", so vmstat can break stats down by disk. Only the plain 'vmstat 1' in the option has no per-device breakdown. The fix limits the reason to 'vmstat 1'.
  - `w.1`: "'vmstat' shows I/O wait for the whole system" became "'vmstat 1' shows I/O wait for the whole system"
  - Source: https://man7.org/linux/man-pages/man8/vmstat.8.html
- **ml-21** (question; support). Finding: the cited re:Post page is blocked and no readable AWS page has the quoted error text. Anthropic's context window page says the window holds the prompt and the reply, and that input alone longer than the window gets a 400 error on every model; on Bedrock a 400 for invalid input is a ValidationException.
  - `s`: "https://repost.aws/knowledge-center/bedrock-validation-exception-errors" became "https://platform.claude.com/docs/en/build-with-claude/context-windows"
  - `e`: "The context window is the most tokens a model takes in one request, prompt and documents together." became "The context window is the most tokens a model can handle in one request: the prompt, the documents and the reply together."
  - `e`: "On Amazon Bedrock, a text model rejects longer input with a 'ValidationException' such as "Input is too long for requested model", so retrying never helps." became "On Amazon Bedrock, a Claude request whose input alone is longer than the window is rejected with a 400 validation error ('ValidationException'), so retrying never helps."
  - Source: https://platform.claude.com/docs/en/build-with-claude/context-windows (also https://docs.aws.amazon.com/bedrock/latest/userguide/claude-messages-extended-thinking.html and https://docs.aws.amazon.com/bedrock/latest/userguide/troubleshooting-api-error-codes.html)
- **net-06** (question; support), source only. Finding: RFC 9293 supports the TCP claims (reliable, in-order, retransmits lost segments), but it never discusses UDP, and a grep of the full text found no UDP coverage. RFC 768 supports the UDP side: UDP is "transaction oriented", delivery is not guaranteed, its header has source and destination ports, and it sends applications that need ordered, reliable delivery to TCP.
  - `s`: "https://www.rfc-editor.org/rfc/rfc9293" became "https://www.rfc-editor.org/rfc/rfc1122"
  - Source: https://www.rfc-editor.org/rfc/rfc1122 (sections 1.1.3, 4.1.1, 4.2.1); checked against https://www.rfc-editor.org/rfc/rfc768 and https://www.rfc-editor.org/rfc/rfc9293
- **net-40** (question; support). Finding: The key is right: 'Connections must always be initiated from within the VPC containing the NAT gateway', and 'You can't associate a security group with a NAT gateway.' But the reason for option D says a public NAT gateway belongs in a public subnet. That holds only for zonal NAT gateways. The regional NAT gateways page says 'with a regional NAT Gateway, you don't need to create a public subnet to host it.'
  - `w.3`: "A public NAT gateway belongs in a public subnet; wherever it sits, it never accepts connections that start outside." became "A zonal public NAT gateway sits in a public subnet, and a regional one needs no subnet at all; wherever it sits, it never accepts connections that start outside."
  - Source: https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateways-regional.html ; https://docs.aws.amazon.com/vpc/latest/userguide/vpc-nat-gateway.html
- **bedrock-model-access** (term; support). Finding: Short, more and test are right: models are enabled on first use, a valid payment method is needed, setup takes up to 15 minutes, and Anthropic models before Opus 4.7 need the use case form (added 2026-12-23: except when called through the `bedrock-mantle` endpoint, per the [model access page](https://docs.aws.amazon.com/bedrock/latest/userguide/model-access.html)). The example is off. Docs say that while the subscription is being set up 'your API calls may succeed temporarily'. If prerequisites are missing, the subscription attempt fails and later calls return AccessDeniedException. So th...
  - `ex`: "A new account's first 'InvokeModel' call to a third-party model returns 'AccessDeniedException'." became "A new account's calls to a third-party model may work for a few minutes, then return 'AccessDeniedException'."
  - `ex`: "so the subscription never started." became "so the background subscription failed."
  - Source: https://docs.aws.amazon.com/bedrock/latest/userguide/model-access.html (Understanding automatic model access; Prerequisites; Where the first invocation has to come from)
- **emr-termination-protection** (term; support). Finding: Docs table: with termination protection on and termination after steps disabled, a step that fails with TERMINATE_CLUSTER leaves the cluster running ('Cluster continues'). The test line lists a terminate-action step failure as a cause for a protected cluster ending, without that condition. Other claims (Spot not protected, termination after steps overrides protection, HDFS data can be lost, terminate-clusters fail...
  - `test`: "or lost its primary node." became "or lost its primary node. With protection on, a step that fails with the terminate action ends the cluster only if the cluster is also set to end after its steps."
  - Source: https://docs.aws.amazon.com/emr/latest/ManagementGuide/UsingEMR_TerminationProtection.html (section 'Termination protection and termination after step execution', TERMINATE_CLUSTER table); https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-auto-termination-policy.html
- **nat** (term; support). Finding: The test line says to check that the NAT gateway sits in a public subnet. That holds for zonal public NAT gateways, but AWS now offers regional NAT gateways: 'you don't need to create a public subnet to host it.' Rest of the card is correct.
  - `test`: "and that the NAT gateway sits in a public subnet." became "and that a zonal NAT gateway sits in a public subnet. A regional NAT gateway needs no public subnet."
  - Source: https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateways-regional.html

### pm

- **gitlab** (employer; solutions, pm). Finding: The three principle names and the value texts match the operating principles page: "Move fast, learn faster", "The people closest to the work make the decisions about it, and they own the result", "It is never someone else's problem", and "what changes for the customer, not by the activity on our side". The page also keeps CREDIT ("remain part of who we are") and names Culture of Excellence as the foundation. post...
  - `values.0.also.0.text`: "replaced the CREDIT values in November 2026." became "replaced the CREDIT values in 2026."
  - `about.1.text`: "three operating principles in November 2026." became "three operating principles in 2026."
  - `about.0.text`: "CREDIT values were set aside in late 2026 in favor" became "CREDIT values were set aside in 2026 in favor"
  - `about.0.src`: "["https://handbook.gitlab.com/handbook/company/operating-principles/"]" became "["https://handbook.gitlab.com/handbook/hiring/conducting-a-gitlab-interview/", "https://handbook.gitlab.com/handbook/company/operating-principles/"]"
  - `conflicts.0.text`: "When GitLab replaced the CREDIT values: "November 2026" in the program manager role, "late 2026" in the solutions role. Both cite the handbook's operating principles page." became "When GitLab replaced the CREDIT values: earlier drafts said "November 2026" (program manager role) and "late 2026" (solutions role). The page itself gives no date. The handbook's git history shows the operating principles page was added on 2026-06-10 and the old values page was deleted on 2026-10-30, so both roles n..."
  - Source: https://handbook.gitlab.com/handbook/company/operating-principles/; GitLab API commits for content/handbook/company/operating-principles/_index.md and content/handbook/values/_index.md in gitlab-com/content-sites/handbook; https://handbook.gitlab.com/handbook/hiring/conducting-a-gitlab-interview/
- **google** (employer; dc-capacity, pm, dc-tech). Finding: values.5.text says Google's research guide defines emergent leadership as 'stepping up when needed, stepping back when someone else is better placed'. The current re:Work guide (Updated March 2026) defines it as 'the ability to take initiative, work collaboratively across teams, and a consistent drive for self-development', and says nothing about stepping back. The cited interview-tips page does not use the term e...
  - `values.5.text`: "stepping up when needed, stepping back when someone else is better placed." became "taking initiative, working well across teams, and a steady drive to keep developing."
  - Source: https://rework.withgoogle.com/intl/en/guides/a-guide-to-structured-interviewing-for-better-hiring-practices ; https://www.google.com/about/careers/applications/interview-tips/
- **pm-hiring** (guide; pm).
  - `html table`: "Three operating principles since November 2026" became "Three operating principles since mid-2026"
  - Source: https://gitlab.com/gitlab-com/content-sites/handbook/commit/7c0a88b0
- **dc-14** (question; pm), source only. Finding: I rechecked the maths with a script. Power allows 75 cabinets, cooling allows 62 (500/8 = 62.5). 62 x 8 = 496 kW, leaving 104 kW of power and 38 positions unused, and 100 cabinets would need 800 kW. The keyed answer and all the reasons are right. The cited Data Center Knowledge article talks about "lost capacity" and never says "stranded". Schneider Electric White Paper 150 does: stranded capacity "cannot be used ...
  - `s`: "https://www.datacenterknowledge.com/business/a-forgotten-data-center-cost-lost-capacity" became "https://download.se.com/files?p_Doc_Ref=SPD_NRAN-6C25XM_EN"
  - Source: https://download.se.com/files?p_Doc_Ref=SPD_NRAN-6C25XM_EN
- **supplier-scorecard** (term; dc-capacity, pm). Finding: The CIPS glossary defines OTIF as 'The complete delivery of the whole order in line with the promised delivery date and time'. It says nothing about defects, so the card puts words in CIPS's mouth. The rest is fine.
  - `more`: "CIPS defines OTIF as deliveries on the agreed date with no short shipments or defects." became "CIPS defines OTIF as delivery of the whole order on the promised date and time."
  - Source: https://www.cips.org/intelligence-hub/glossary-of-terms

### analyst

- **capitalone** (employer; analyst). Finding: Six value names and texts match the How We Work page, except values.3.text: the page says vulnerability "isn't weakness. It's courage", meaning showing up as yourself, speaking your truth and sharing ideas. It does not mention admitting what you do not know. about.0.text: the cited page supports one or two job fit interviews, behavioral 'Tell me about a time' questions, and problem solving, influence and results f...
  - `values.3.text`: "Treats admitting what you do not know as courage, not weakness." became "Treats vulnerability as courage, not weakness: show up as yourself, speak your truth, and share your ideas."
  - `about.0.src`: "["https://www.capitalonecareers.com/what-to-expect-during-your-capital-one-interview-students-101"]" became "["https://www.capitalonecareers.com/cracking-the-business-analyst-interview-students-101-cdev", "https://www.capitalonecareers.com/what-to-expect-during-your-capital-one-interview-students-101"]"
  - `about.1.src`: "["https://www.capitalonecareers.com/how-we-work","https://www.capitalonecareers.com/what-to-expect-during-your-capital-one-interview-students-101"]" became "["https://www.capitalonecareers.com/how-we-work", "https://www.capitalonecareers.com/cracking-the-business-analyst-interview-students-101-cdev", "https://www.capitalonecareers.com/what-to-expect-during-your-capital-one-interview-students-101"]"
  - `values.2.name`: "Do the right thing: Responsible" became "Excellence: Responsible"
  - `values.0.text`: "Breakout ideas and entrepreneurial thinking" became "Breakout innovation and entrepreneurial thinking"
  - Source: https://www.capitalonecareers.com/how-we-work ; https://www.capitalonecareers.com/what-to-expect-during-your-capital-one-interview-students-101 ; https://www.capitalonecareers.com/cracking-the-business-analyst-interview-students-101-cdev
- **cisco** (employer; analyst), source only. Finding: values.3.src: the 'From the posting' text (process optimization, program execution, communication and presentation, licensing and order support, SOPs and training) is not on the cited employee-experience page. It does match live posting 2023574 (Sales Operations Analyst, Workspace for Government team, Reston VA, posted 2026-12-01), so the src is replaced with the posting URL. Everything else checks. The three Guid...
  - `values.3.src`: "https://www.cisco.com/c/m/en_us/about/purpose/reporting-hub/people/employee-experience.html" became "https://careers.cisco.com/global/en/job/2023574"
  - Source: https://careers.cisco.com/global/en/job/2023574
- **fairfax** (employer; analyst), source only. Finding: Posting 26-01265 is live (opened 12/12/2026, closes 12/18/2026) and says "SELECTION PROCEDURE: Panel Interview and may include exercise". The HR hiring-process page supports the about.0 steps (Referred List of 10 to 15, at least half plus one interviewed, panels of three or more). The division values (values.2) match the DSVS strategic plan word for word. Problems: values.0.src and values.1.src cite the DSVS plan,...
  - `values.0.src`: "https://www.fairfaxcounty.gov/familyservices/domestic-and-sexual-violence-services/strategic-plan" became "https://www.fairfaxcounty.gov/topics/one-fairfax"
  - `values.1.src`: "https://www.fairfaxcounty.gov/familyservices/domestic-and-sexual-violence-services/strategic-plan" became "https://www.fairfaxcounty.gov/strategicplan/effective-efficient-government"
  - `about.0.src`: "["https://www.fairfaxcounty.gov/hr/hiring-process-overview"]" became "["https://www.fairfaxcounty.gov/hr/hiring-process-overview", "https://www.governmentjobs.com/careers/fairfaxcounty/jobs/5450585/statistical-and-data-specialist-ii"]"
  - Source: https://www.fairfaxcounty.gov/topics/one-fairfax; https://www.fairfaxcounty.gov/strategicplan/effective-efficient-government; https://www.fairfaxcounty.gov/hr/hiring-process-overview; https://www.governmentjobs.com/careers/fairfaxcounty/jobs/5450585/statistical-and-data-specialist-ii; https://www...
- **freddiemac** (employer; analyst). Finding: The four values and five competencies match the values-and-competencies page. The four-step process, the technical questions, the specific examples and the behavioral questions tied to values and competencies all match the recruitment-process article. about.0.text: that article does not mention STAR. Freddie Mac's 'What is Competency-Based Interviewing?' article does ("not formally used at Freddie Mac, it can be e...
  - `about.1.text`: "Both postings showed as no longer posted on 2026-12-16; their text was still in the page source." became "Both postings were still open on Freddie Mac's Workday job site on 2026-12-16."
  - `about.0.src`: "["https://careers.freddiemac.com/us/en/blogarticle/understanding-freddie-macs-recruitment-process"]" became "["https://careers.freddiemac.com/us/en/blogarticle/understanding-freddie-macs-recruitment-process", "https://careers.freddiemac.com/us/en/blogarticle/ask-the-talent-team-what-is-competency-based-interviewing"]"
  - Source: https://freddiemac.wd5.myworkdayjobs.com/wday/cxs/freddiemac/External/job/McLean-VA/Credit-Risk-Data-Analyst-Professional_JR17693 ; https://freddiemac.wd5.myworkdayjobs.com/wday/cxs/freddiemac/External/job/McLean-VA/Quantitative-Analytics-Professional_JR17762 ; https://careers.freddiemac.com/us/e...
- **navyfederal** (employer; analyst, data-ai), source only. Finding: posts.0.title: System Analyst (34692) is gone. The careers API returns count 0 for that ID on 2026-12-16, so that part of the post is outdated. The entry is kept, and about.1 already says the job could not be found. Technical Product Analyst 32243 is live (Vienna VA, hybrid, closes 2026-12-18) and says 'An assessment may be required to compete for this position'. Associate AI Engineer 34618 is live (Vienna VA, hyb...
  - `values.1.src`: "https://jobs.navyfederal.org/hcmUI/CandidateExperience/en/sites/nfcu/pages/working-at-navy-federal" became "https://jobs.navyfederal.org/hcmUI/CandidateExperience/en/sites/nfcu/job/32243"
  - Source: https://jobs.navyfederal.org/hcmRestApi/resources/latest/recruitingCEJobRequisitionDetails?expand=all&onlyData=true&finder=ById;Id=%2232243%22,siteNumber=CX_1001
- **ana-ba** (guide; analyst). Finding: Scrum Guide confirms three accountabilities, the PO orders the backlog, Sprints of one month or less, and Done per the Definition of Done. NCUA 2022 letter confirms thresholds (low above 7% and below 40%, moderate 4% up to 7% or 40% to 65%, high below 4% or above 65%) and removal of extreme. But it does not talk about a downgrade. It says "A DOR is not required for any NEV Test or ENT risk classification alone" an...
  - `html`: "and a high rating does not automatically mean a downgrade." became "and a high classification alone does not require a Document of Resolution or a plan of action."
  - Source: https://ncua.gov/regulation-supervision/letters-credit-unions-other-guidance/updates-interest-rate-risk-supervisory-framework-0 (2022 NCUA supervisory letter); the cover letter at .../updates-interest-rate-risk-supervisory-framework also says 'removing any presumed need for a DOR based on an IRR ...
- **ana-behav** (guide; analyst). Finding: Freddie Mac's competency-based interviewing blog confirms STAR "is not formally used at Freddie Mac" but can be effective. OPM's structured interviews page confirms same questions in the same order but does not mention STAR. OPM's structured interview training deck says "Use the STAR Model" under tips for writing interview questions. That advice is for interviewers, not a recommendation to candidates.
  - `html`: "The US Office of Personnel Management recommends STAR to candidates for structured interviews, where every candidate gets the same questions in the same order." became "The US Office of Personnel Management's structured interview training tells interviewers to write questions around the STAR model. In a structured interview, every candidate gets the same questions in the same order."
  - Source: https://www.opm.gov/policy-data-oversight/assessment-and-selection/structured-interviews/structured-interviews.pdf (text extracted with pdftotext, slides 4 and 12); https://www.opm.gov/policy-data-oversight/assessment-and-selection/structured-interviews/
- **bi-03** (question; analyst), source only. Finding: The cited Measures page does not discuss calculated columns, refresh-time computation or storage. Microsoft's calculation options page supports every claim: calculated columns are DAX, computed at data refresh, results saved, row context; measures are DAX, computed on demand, filter context, not stored.
  - `s`: "https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-measures" became "https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-calculations-options"
  - Source: https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-calculations-options
- **cr-06** (question; analyst), source only. Finding: The cited URL now redirects (301) to the CRE standard index page, which has no formula. The same chapter is at its new URL. CRE35.2-35.3 says EL = PD x LGD, and the EL amount is EL multiplied by EAD, which confirms the item. Recomputed: $1,500; PD x EAD = $5,000; LGD x EAD = $75,000.
  - `s`: "https://www.bis.org/basel_framework/chapter/CRE/35.htm" became "https://www.bis.org/committees/bcbs/basel-framework/standard/cre/35/inforce/2023-01-01/published/2020-03-27"
  - Source: https://www.bis.org/committees/bcbs/basel-framework/standard/cre/35/inforce/2023-01-01/published/2020-03-27
- **cs-03** (question; analyst). Finding: The cited Capital One page gives no profit formula and no advice on finding the cause first. Yale's Office of Career Services page does: "Profit is defined as Revenues - Costs", with costs split into fixed and variable. That supports the keyed answer and the logic. No primary source says that jumping to a fix is "the most common case mistake", so the fix replaces the source and softens that sentence to a plain rule.
  - `s`: "https://www.capitalonecareers.com/7-tips-to-ace-your-case-interview-101" became "https://ocs.yale.edu/channels/the-case-interview/"
  - `e`: "Proposing a fix before you know the cause is the most common case mistake." became "Find the cause before you propose a fix."
  - Source: https://ocs.yale.edu/channels/the-case-interview/
- **cs-04** (question; analyst). Finding: Recomputed: the keyed $2,400,000 is right ($15M balances, $3M interest, $600K losses). Distractor D is inconsistent with its reason. 4% of the $3,000,000 interest is $120,000, which gives $2,880,000, not $60,000 and $2,940,000.
  - `o.3`: "$2,940,000" became "$2,880,000"
  - `w.3`: "$60,000" became "$120,000"
  - Source: Arithmetic recomputed in /private/tmp/claude-501/s/039181715419/scratchpad/calc/cs04.py; item source https://www.capitalonecareers.com/en/cracking-the-business-analyst-interview-students-101-cdev
- **cs-05** (question; analyst), source only. Finding: The Capital One page has no content on percent versus percentage points. The EU data visualisation guide says the simple difference between two percentages is "a percentage point difference" and percent change is relative to the initial value, which supports the item. Math rechecked by script: 25-20 = 5 points, 5/20 = 25% relative, and 5% relative of 20% gives 21%. Key and all option reasons are right.
  - `s`: "https://www.capitalonecareers.com/en/cracking-the-business-analyst-interview-students-101-cdev" became "https://data.europa.eu/apps/data-visualisation-guide/percentages-versus-percentage-points"
  - Source: https://data.europa.eu/apps/data-visualisation-guide/percentages-versus-percentage-points ; https://www.capitalonecareers.com/en/cracking-the-business-analyst-interview-students-101-cdev ; script /private/tmp/claude-501/s/039181715419/scratchpad/calc/gap02_cs05_cs06.py
- **cs-06** (question; analyst), source only. Finding: The Capital One tips page has no lifetime value math. Wharton Executive Education gives "Customer lifetime value = Customer value x average customer lifespan", which supports $100 x 4 years. It does not state lifespan = 1/churn; that is the mean of a geometric distribution (1/0.25 = 4), checked by script ($400; $133 = 100/0.75; $75 = 100 x 0.75). One caveat: if the first margin is counted only after a retention ch...
  - `s`: "https://www.capitalonecareers.com/7-tips-to-ace-your-case-interview-101" became "https://executiveeducation.wharton.upenn.edu/thought-leadership/wharton-online-insights/why-customer-lifetime-value-matters/"
  - Source: https://executiveeducation.wharton.upenn.edu/thought-leadership/wharton-online-insights/why-customer-lifetime-value-matters/ ; https://www.capitalonecareers.com/7-tips-to-ace-your-case-interview-101 ; script /private/tmp/claude-501/s/039181715419/scratchpad/calc/gap02_cs05_cs06.py
- **st-08** (question; analyst). Finding: The cited NIST p-value page does not discuss practical vs statistical significance or large samples. Greenland et al. 2016 (peer-reviewed guide, PMC) says that especially in large studies very minor effects can be significant and that one must look at the confidence interval for effect size; this supports the item.
  - `s`: "https://www.itl.nist.gov/div898/handbook/prc/section1/prc131.htm" became "https://pmc.ncbi.nlm.nih.gov/articles/PMC4877414/"
  - `q`: "2 million users" became "20 million users"
  - Source: https://pmc.ncbi.nlm.nih.gov/articles/PMC4877414/ ; https://www.itl.nist.gov/div898/handbook/prc/section1/prc131.htm ; /private/tmp/claude-501/s/039181715419/scratchpad/calc/st08_ztest.py
- **st-09** (question; analyst), source only. Finding: The cited NIST page on linear least squares does not explain how to read a slope. Duke's regression notes (R. Nau) state the coefficient "is the change in the predicted value of Y per unit of change in Xi", which supports the item. The causation point is standard and not contradicted.
  - `s`: "https://www.itl.nist.gov/div898/handbook/pmd/section1/pmd141.htm" became "https://people.duke.edu/~rnau/regintro.htm"
  - Source: https://people.duke.edu/~rnau/regintro.htm ; https://www.itl.nist.gov/div898/handbook/pmd/section1/pmd141.htm
- **st-10** (question; analyst), source only. Finding: The cited NIST page does not discuss repeated looks or early stopping. FDA adaptive design guidance says performing each of multiple interim efficacy tests at the conventional level "would inflate the Type I error probability" and that boundaries must be set in advance, which supports the item.
  - `s`: "https://www.itl.nist.gov/div898/handbook/prc/section1/prc131.htm" became "https://www.fda.gov/media/78495/download"
  - Source: https://www.fda.gov/media/78495/download
- **ana-c04** (scenario; analyst), source only. Finding: All math rechecked by script: 7 equivalents, quota $1,714,286, new rep about $857,143, pipeline $6,857,143 (4x), 68.6 rounds up to 69. The cited Trailhead page covers forecast setup and quotas only; it does not mention win rate or coverage. HubSpot's pipeline coverage page states 'The coverage you need comes from your win rate: 1 ÷ win rate', which gives 4x at 25%. The ramp factor is a scenario assumption, not a s...
  - `src`: "https://trailhead.salesforce.com/content/learn/modules/sales-forecasting/configure-sales-forecasting-in-salesforce" became "https://www.hubspot.com/startups/resources/know-your-numbers/what-is-pipeline-coverage"
  - Source: https://www.hubspot.com/startups/resources/know-your-numbers/what-is-pipeline-coverage
- **ana-m02** (scenario; analyst), source only. Finding: The cited NIST page (prc131) only covers critical values and p-values. It says nothing about testing a split against 50%. NIST prc24 gives the one-sample proportion test z = (p_hat - p0)/sqrt(p0(1-p0)/N). Computed by script: N=95,160, the treatment share is 0.4724, z is about -17 and chi-square is about 291. The SD per group is about 154, so a true 50/50 split keeps the groups within about 600 of each other at 95%...
  - `src`: "https://www.itl.nist.gov/div898/handbook/prc/section1/prc131.htm" became "https://www.itl.nist.gov/div898/handbook/prc/section2/prc24.htm"
  - Source: https://www.itl.nist.gov/div898/handbook/prc/section2/prc24.htm
- **ana-m05** (scenario; analyst), source only. Finding: The cited ACS page only lists ACS response rates and does not discuss nonresponse bias. The Census Bureau Statistical Quality Standards define nonresponse bias as coming from 'differences between respondents and nonrespondents'. They also require a nonresponse bias analysis when the unit response rate falls below 80 percent, which supports the item. Rates checked: 480/1200 = 40% and 150/1250 = 12%.
  - `src`: "https://www.census.gov/programs-surveys/acs/methodology/sample-size-and-data-quality/response-rates.html" became "https://www2.census.gov/about/policies/quality/quality-standards.pdf"
  - Source: https://www2.census.gov/about/policies/quality/quality-standards.pdf
- **ana-q05** (scenario; analyst). Finding: The DENSE_RANK result is right (checked in sqlite3), and so is the RANK claim (Ann gets 3). The ROW_NUMBER claim is wrong. ROW_NUMBER gives Lee and Raj rows 1 and 2, in an order the docs call unspecified, and Ann gets row 3. So Ann drops out, not one of Lee or Raj. Confirmed in sqlite3: Raj 1, Lee 2, Ann 3.
  - `e`: "With ROW_NUMBER, one of Lee or Raj would be cut at random." became "With ROW_NUMBER, Lee and Raj would get 1 and 2 in no set order, and Ann would get 3 and drop out."
  - Source: https://www.postgresql.org/docs/current/functions-window.html (Table 9.68 and the peer-group note); sqlite3 recomputation
- **ana-r01** (scenario; analyst). Finding: The cited '7 tips' page supports the recommendation ('what steps the business owner should take and why') and talking through your thinking, but says nothing about clarifying questions, structure, math or risks. Capital One's Strategy interviewing page supports every step: 'Don't be afraid to ask clarifying questions', 'lay out a structure', 'there will be a quantitative element', 'bring us along through your thou...
  - `src`: "https://www.capitalonecareers.com/7-tips-to-ace-your-case-interview-101" became "https://www.capitalonecareers.com/strategy-interviewing"
  - `items.0.why`: "Capital One says strong candidates ask clarifying questions." became "Capital One tells candidates not to be afraid to ask clarifying questions."
  - `items.2.why`: "Capital One expects a good deal of math and wants to hear how you think." became "Capital One says there will be a quantitative element and asks you to bring them along through your thought process."
  - `items.3.why`: "Capital One says the answer should be a recommendation on what the business owner should do and why." became "Capital One says to lead with a recommendation on the best path, then support it with evidence."
  - Source: https://www.capitalonecareers.com/strategy-interviewing
- **ana-w02** (scenario; analyst). Finding: The numbers do not fit together. I recomputed the 95% CI for 61.0% vs 62.1% with 40,000 applicants split 20,000 per arm: it is about +0.15 to +2.05 points. That excludes zero, so the result would be significant, which contradicts the item's key point. With 20,000 applicants (10,000 per arm) the CI is -0.25 to +2.45, which matches the stated -0.2 to +2.4. Doubling that sample to 40,000 narrows the interval to about...
  - `scenario`: "40,000 applicants" became "20,000 applicants"
  - Source: https://www.itl.nist.gov/div898/handbook/prc/section1/prc15.htm; recomputed in /private/tmp/claude-501/s/039181715419/scratchpad/calc/ana_w02_ci.py

### solutions

- **dataiku** (employer; solutions). Finding: values.2.text: the careers page describes Accountable camaraderie as 'trusting and supporting each other regardless of function'. It never says 'hold each other to account', so that phrase was made up. The other five values match the page. about.0 is accurate: the page gives no interview stages or scoring, and Dataiku's Greenhouse board lists 'Sales Engineer (East)' (job 6275323004, US Remote) with no Sales Engine...
  - `values.2.text`: "and hold each other to account." became "trusting and supporting each other."
  - Source: https://www.dataiku.com/careers/ ; https://boards-api.greenhouse.io/v1/boards/dataiku/jobs
- **outreach** (employer; solutions), source only. Finding: values.0 to values.2 match the Outreach values page. about.0.text is true, but its only source (the values page) does not support the posting claims. Those claims are the 'Embodies our core values' line and the KPI list (on-time go-live, budget and margin, utilization, customer sign-off, AI Agent adoption at handoff). Both appear in the live Lever posting 'Forward Deployed Engineer, Onboarding Services (Profession...
  - `about.0.src`: "["https://www.outreach.ai/company/values"]" became "["https://www.outreach.ai/company/values", "https://jobs.lever.co/outreach/752b3b1a-dcee-4c74-844d-c17705f46f37"]"
  - Source: https://jobs.lever.co/outreach/752b3b1a-dcee-4c74-844d-c17705f46f37 ; https://www.outreach.ai/company/values
- **ramp** (employer; solutions), source only. Finding: All six value names and texts match https://ramp.com/about-us ('Our values'): Grow without fear, We win when customers win ('Ramp succeeds when our customers succeed'), Amp it up ('Speed matters.'), We're one team ('If we want to go far, we must go together'), Ramp is built for everyone, Take ownership (values.5.text is a loose paraphrase; the page speaks of ownership of one's work and caring a lot, acceptable for...
  - `about.0.src.0`: "https://ramp.com/about-us" became "https://ramp.com/careers"
  - Source: https://ramp.com/careers; https://ramp.com/about-us
- **rescale** (employer; solutions), source only. Finding: All four values (Growth Mindset Gets to Great, Run Fast, Own The Outcome, Iterate to Innovate, Team Over Self) and their texts match https://rescale.com/company/about/. about.0.src.0: the about page has no hiring process; the stages (human resume review, recruiter interview, 45-minute hiring manager interview, final team interviews that may include an assessment) are on https://rescale.com/company/careers/ under '...
  - `about.0.src.0`: "https://rescale.com/company/about/" became "https://rescale.com/company/careers/"
  - Source: https://rescale.com/company/careers/; https://rescale.com/company/about/
- **schneider** (employer; solutions). Finding: careers.se.com now opens with a normal browser user agent (HTTP 200), and it gives a one-line note for each IMPACT value. Its words: "Inclusion makes every voice heard. Mastery drives excellence. Purpose gives meaning to our work. Action turns ideas into results. Curiosity sparks innovation. And teamwork brings it all together." Problems: values.1.text ("Rely on expertise and know-how"), values.3.text ("Act with a...
  - `values.0.text`: "Every voice is heard." became "Makes every voice heard."
  - `values.1.text`: "Rely on expertise and know-how." became "Drives excellence."
  - `values.2.text`: "Not read on a Schneider page." became "Gives meaning to our work."
  - `values.3.text`: "Act with accountability and speed, with the customer in mind." became "Turns ideas into results."
  - `values.4.text`: "Curiosity sparks new ideas." became "Curiosity sparks innovation."
  - `values.5.text`: "Not read on a Schneider page." became "Brings it all together."
  - `about.0.text`: "Not confirmed on a page opened by the research: the careers site refused automated reads. Value names come from search-index text of the careers page. The one-line notes below are plain readings of each name, not Schneider's wording. Open the careers page i..." became "The careers page names six IMPACT values and gives one line for each. The notes below use that wording. The page does not say how interview answers are judged."
  - Source: https://careers.se.com/ (redirects to https://careers.se.com/life-at-schneider), fetched 2026-12-16
- **sol-products** (guide; solutions). Finding: Two Outreach claims conflict with the cited Outreach Salesforce guide. (1) It says sync error logs export "the last 10,000 errors or the errors that occurred in the last 90 days (whichever is fewer)", not 30 days. (2) It says "Pushed changes are usually seen in 30-45 seconds" and pushes happen in real time; no 60-second batching hold is documented. Confirmed against the cited pages: Outreach sequence states (OOTO ...
  - `html`: "Last 30 days or 10,000 errors, whichever is smaller." became "Last 90 days or 10,000 errors, whichever is smaller."
  - Source: https://support.outreach.io/hc/en-us/articles/13056326486427 ; https://support.outreach.io/hc/en-us/articles/204659768
  - Update 2026-12-23: Outreach's Auditing CRM Sync Errors article (September 2026) gives the last 30 days or 10,000 errors, so Outreach's own pages differ. The site now gives both windows. Source: https://support.outreach.io/support/solutions/articles/159000426524-auditing-crm-sync-errors
  - Update 2026-12-23: the 60-second hold is documented after all. Outreach's CRM Connection Overview says "Outreach waits 60 seconds before sending an update", so the site's 60 seconds stands. The Salesforce guide's 30 to 45 seconds is how soon a pushed change usually shows. Source: https://support.outreach.io/support/solutions/articles/159000426014-outreach-crm-connection-overview
- **sol-values** (guide; solutions). Finding: One date is wrong. GitLab's commit history shows the operating principles page was added on 2026-06-10, and that first version already had the 'Acknowledging CREDIT' section. So the change came in mid-2026, not 'late 2026'. Only the old values page deletion (2026-10-30) was late in the year. Everything else checks against the cited pages: STAR answers, the Strong Yes/Yes/No/Strong No scale, Pros and Cons on every ...
  - `html`: "Since late 2026 its handbook names three operating principles" became "Since mid-2026 its handbook names three operating principles"
  - `html`: "They replaced the six CREDIT values as GitLab's stated framework in late 2026." became "They replaced the six CREDIT values as GitLab's stated framework in mid-2026."
  - Source: https://gitlab.com/api/v4/projects/gitlab-com%2Fcontent-sites%2Fhandbook/repository/commits?path=content/handbook/company/operating-principles.md and the diff of commit 7c0a88b0a2; https://handbook.gitlab.com/handbook/company/operating-principles/
- **cs-14** (question; solutions). Finding: The answer +35 is right. SurveyMonkey defines NPS as % Promoters (9-10) minus % Detractors (0-6), and a script gives 55 - 20 = 35. The reason for option D is wrong. Counting passives as promoters and still subtracting detractors gives 80 - 20 = 60, not 80. The +80 figure is promoters plus passives (160/200) with no detractors subtracted.
  - `w.3`: "This counts passives as promoters (160 of 200), but passives are neither." became "This adds passives to promoters (160 of 200) and subtracts no detractors. Passives count in the total but are neither."
  - Source: https://help.surveymonkey.com/en/surveymonkey/create/net-promoter-score/
- **dso-12** (question; solutions). Finding: Planner is still the right answer (added in 17.7, 'Create and manage issues, epics, milestones, and iterations'). But the Reporter reason is wrong. The permissions table shows Reporter can also create and update epics and manage epic boards. Only Planner and Owner can delete any epic; other roles 'can only delete the epics they authored.'
  - `w.1`: "Reporter can view code and create issues, but managing epics is a Planner permission." became "Reporter can also create and edit epics, but it is built for viewing code and reporting. Planner is the role built for planning, and of these four roles only Planner can delete any epic or issue, not just the ones the user wrote."
  - Source: https://docs.gitlab.com/user/permissions/ (raw source: gitlab-org/gitlab doc/user/permissions.md, Group planning table lines 244-259, Delete issues row and footnote lines 752 and 762, role table line 61)
- **pa-12** (question; solutions).
  - `w.1`: "Downloading a report does not change the customer's loan; the refund is withheld from the merchant's next settlement on its own." became "Downloading a report does not change the customer's loan."
  - Source: https://docs.affirm.com/payments/docs/checkout-status-definitions
- **sol-j01** (scenario; solutions), source only. Finding: The judgment is sound, but the cited Command of the Message page now holds only value drivers, differentiators and links. Its body says content moved to GitLab's internal handbook, and it says nothing about discovery before a demo. GitLab's public Effective Discovery playbook supports the item. It says discovery is critical to understanding customer needs, and it tells you to be prepared rather than wing it. The f...
  - `src`: "https://handbook.gitlab.com/handbook/sales/command-of-the-message/" became "https://handbook.gitlab.com/handbook/sales/playbook/discovery/"
  - Source: https://handbook.gitlab.com/handbook/sales/playbook/discovery/ (checked against https://handbook.gitlab.com/handbook/sales/command-of-the-message/)
- **sol-r01** (scenario; solutions), source only. Finding: The cited Command of the Message page now holds only value drivers and differentiators. Its content moved to the internal handbook, and it says nothing on how to order a discovery call. GitLab's public Effective Discovery page covers the parts: plan an agenda and next steps, ask open-ended questions about the current situation, explore impact ('How big is the problem?'), find the decision process, and do not 'prem...
  - `src`: "https://handbook.gitlab.com/handbook/sales/command-of-the-message/" became "https://handbook.gitlab.com/handbook/sales/playbook/discovery/"
  - Source: https://handbook.gitlab.com/handbook/sales/playbook/discovery/ ; https://handbook.gitlab.com/handbook/sales/command-of-the-message/
- **sol-w01** (scenario; solutions). Finding: The model answer fails its own check 'Proposes a specific next step with a date or time'. The regex allows only 80 characters between 'demo' and the day, but the model has about 180 characters between 'demo' and 'Thursday at 2:00 pm' (tested in node with the site's runChecks logic). Widening the gap to 250 makes the model pass. The cited GitLab page is now a short public summary of value drivers and differentiator...
  - `checks.3.re`: "{0,80}(monday" became "{0,250}(monday"
  - Source: site/scenarios.html runChecks logic (line 373); node test in /private/tmp/claude-501/s/039181715419/scratchpad/calc/sc04_checks.js
- **sol-w02** (scenario; solutions), source only. Finding: The cited Direct API overview covers checkout and authorization only and does not mention refunds. It only says to store the transaction_id for post-purchase actions. Affirm's 'Read, Void, Refund, and Update Transactions' page supports the item. It covers full and partial refunds, refunds sent by the Refund Transaction request or the Merchant Dashboard, and reading a transaction's status by its ID. The model's lin...
  - `src`: "https://docs.affirm.com/payments/docs/direct-api-overview" became "https://docs.affirm.com/developers/docs/read-void-refund-and-update-transactions"
  - Source: https://docs.affirm.com/developers/docs/read-void-refund-and-update-transactions ; https://docs.affirm.com/payments/docs/direct-api-overview
- **sol-w03** (scenario; solutions). Finding: The model answer adds a fact the scenario never gives: 'the sponsor has asked twice for an update'. That is misleading for a model, and it breaks the item's own rubric item 'Does it separate facts from your guesses?'. All its automatic checks pass (tested in node). The cited GitLab page covers account health ratings (red, yellow, green) and risk triage. It loosely fits the renewal-risk context and has no claims th...
  - `model`: "the account renews in 6 weeks at $420,000 a year, and the sponsor has asked twice for an update." became "the account renews in 6 weeks at $420,000 a year."
  - Source: Item scenario text; node test in /private/tmp/claude-501/s/039181715419/scratchpad/calc/sc04_checks.js; https://handbook.gitlab.com/handbook/customer-experience/csm/health-score-triage/
- **gitlab-duo** (term; solutions). Finding: The Agent Platform was 'Generally available in GitLab 18.8' and uses GitLab Credits, which is correct. The Duo feature summary lists Root Cause Analysis as 'No' for Duo Pro and available only with Duo Enterprise (or Duo with Amazon Q). It does not come with either add-on. Code Suggestions does need Premium or Ultimate plus Duo Pro or Enterprise.
  - `more`: "Non-agentic features such as Code Suggestions and Root Cause Analysis need Premium or Ultimate plus the Duo Pro or Duo Enterprise add-on." became "Non-agentic features such as Code Suggestions need Premium or Ultimate plus the Duo Pro or Duo Enterprise add-on. Root Cause Analysis needs Premium or Ultimate plus Duo Enterprise; Duo Pro does not include it."
  - Source: https://docs.gitlab.com/user/gitlab_duo/feature_summary/ ; https://docs.gitlab.com/user/gitlab_duo_chat/examples/#troubleshoot-failed-cicd-jobs-with-root-cause-analysis ; https://docs.gitlab.com/user/duo_agent_platform/
- **kaia** (term; solutions).
  - `more`: "about a minute before start; one platform per org." became "about a minute before start."
  - Source: Outreach help pages on the Kaia assistant

### data-ai

- **coinbase** (employer; data-ai). Finding: All 10 value names and quotes match the Mission and Culture page word for word (Wayback copy of 2026-09-27; the live site returns 403). Several quotes are only the first or last sentences of longer tenets, which is fine. The posting is live on Greenhouse as job 8447396, Data Analytics Engineer, Remote - USA, Governance and Analytics team within IT. Problem: about.0.text cites Coinbase's hiring blog for the recruit...
  - `about.0.src`: "["https://www.coinbase.com/mission"]" became "["https://www.coinbase.com/mission", "https://www.coinbase.com/blog/how-to-interview-at-coinbase"]"
  - `about.0.text`: "the recruiter screen asks how you align" became "the recruiter screen may ask how you align"
  - Source: https://web.archive.org/web/20251108000115/https://www.coinbase.com/blog/how-to-interview-at-coinbase and https://web.archive.org/web/20260927/https://www.coinbase.com/mission
- **comcast** (employer; data-ai), source only. Finding: The four Code of Conduct values (names and quotes) match the cited page word for word. Posting R450338 is live: Data Engineer 2, Reston, FreeWheel, posted 2026-12-14, Workday 'End Date: January 15, 2027'. R450344 returns 0 results on jobs.comcast.com and Workday, so it is closed (the internal-only limit can no longer be checked). The posting lists 'Employees at all levels are expected to' with 'Own the customer ex...
  - `values.4.src`: "https://corporate.comcast.com/values/integrity/our-code-of-conduct/who-we-are" became "https://jobs.comcast.com/job/reston/data-engineer-2-reston-va-freewheel/45483/104610282464"
  - `values.5.src`: "https://corporate.comcast.com/values/integrity/our-code-of-conduct/who-we-are" became "https://jobs.comcast.com/job/reston/data-engineer-2-reston-va-freewheel/45483/104610282464"
  - `values.6.src`: "https://corporate.comcast.com/values/integrity/our-code-of-conduct/who-we-are" became "https://jobs.comcast.com/job/reston/data-engineer-2-reston-va-freewheel/45483/104610282464"
  - `about.0.src`: "["https://corporate.comcast.com/values/integrity/our-code-of-conduct/who-we-are"]" became "["https://corporate.comcast.com/values/integrity/our-code-of-conduct/who-we-are", "https://jobs.comcast.com/job/reston/data-engineer-2-reston-va-freewheel/45483/104610282464"]"
  - Source: https://corporate.comcast.com/values/integrity/our-code-of-conduct/who-we-are ; https://jobs.comcast.com/job/reston/data-engineer-2-reston-va-freewheel/45483/104610282464
- **eplus** (employer; data-ai), source only. Finding: The posting is live: Cloud Operations Engineer, Req #1380, Herndon VA, Azure production support with an on-call rotation. The four Corporate Values names and quotes, and the line 'At ePlus, we believe technology is a people business.', match the posting word for word. values.4 ('Customer First', quote about a 'customer-first mentality') cites the posting, which does not contain it. The quote is on https://www.eplu...
  - `values.4.src`: "https://job-boards.greenhouse.io/eplusinc/jobs/4375334009" became "https://www.eplus.com/who-we-are"
  - `about.0.src`: "["https://job-boards.greenhouse.io/eplusinc/jobs/4375334009"]" became "["https://job-boards.greenhouse.io/eplusinc/jobs/4375334009", "https://www.eplus.com/who-we-are"]"
  - Source: https://job-boards.greenhouse.io/eplusinc/jobs/4375334009 ; https://www.eplus.com/who-we-are
- **dai-py** (guide; data-ai). Finding: One problem: the merge row lists how= values as left, right, outer, inner (default), cross, but pandas 3.0 added anti joins; the current pandas merge docs list 'left', 'right', 'outer', 'inner', 'cross', 'left_anti', 'right_anti'. Since the guide itself teaches pandas 3.0, the list is now incomplete. Everything else checks: GIL 'always released when doing I/O' (Python glossary), Path.glob 'returned in no particula...
  - `html`: "<code>inner</code> (default), <code>cross</code>." became "<code>inner</code> (default), <code>cross</code>, and since pandas 3.0 <code>left_anti</code> and <code>right_anti</code>."
  - Source: https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.merge.html ; https://pandas.pydata.org/docs/whatsnew/v3.0.0.html
- **dai-sql-s05** (scenario; data-ai). Finding: Model query output matches the expected output in sqlite3. Two problems in the notes. First, without the calendar the day 7 window has only 6 rows over 7 days (days 1 to 7). The window that has 7 rows over 8 days is day 8. Second, RANGE BETWEEN 6 PRECEDING keeps the span to 7 days, but on the raw table it averages only the days that have rows. Day 5 is skipped instead of counted as 0, which breaks the stated busin...
  - `notes`: "so without the calendar join the day 7 window would reach back to day 1 across the gap" became "so without the calendar join the day 8 window would reach back to day 1 across the gap"
  - `notes`: "RANGE BETWEEN 6 PRECEDING AND CURRENT ROW over day_num is another fix, because RANGE offsets compare values, not row counts." became "RANGE BETWEEN 6 PRECEDING AND CURRENT ROW over day_num keeps the window to 7 calendar days, because RANGE offsets compare values, not row counts. But without the calendar it skips day 5 instead of counting it as 0, so it does not follow this business rule."
  - Source: https://www.postgresql.org/docs/current/sql-expressions.html (Window Function Calls, frame_start/frame_end offset text); sqlite3 3.54 runs of the model query and of ROWS vs RANGE frames on the raw table
- **airflow-deadline-alert** (term; data-ai). Finding: Deadline Alerts doc (Airflow 3.4.1) confirms 'new in Airflow 3.1' and experimental, but the built-in references now also include AVERAGE_RUNTIME, so the three-item list reads as complete when it is not.
  - `more`: "('DAGRUN_QUEUED_AT', 'DAGRUN_LOGICAL_DATE', or 'FIXED_DATETIME')" became "(such as 'DAGRUN_QUEUED_AT', 'DAGRUN_LOGICAL_DATE', 'FIXED_DATETIME', or 'AVERAGE_RUNTIME')"
  - Source: https://airflow.apache.org/docs/apache-airflow/stable/howto/deadline-alerts.html
- **dq-checks** (term; data-ai). Finding: dbt generic tests and pass/fail rule match the docs. The example query has no date filter, so it counts the whole table, not a day; 'fails when the day is too small' is misleading.
  - `ex`: "fails when the day is too small" became "fails when the table has fewer than 1,000 rows"
  - Source: https://docs.getdbt.com/docs/build/data-tests
- **snowflake-dynamic-table** (term; data-ai). Finding: Docs list REFRESH_MODE = { AUTO | FULL | INCREMENTAL | ADAPTIVE | CUSTOM_INCREMENTAL }, and the default is AUTO. The card's list leaves out the default.
  - `more`: "Refresh mode can be INCREMENTAL, FULL, or ADAPTIVE" became "Refresh mode can be AUTO (the default), INCREMENTAL, FULL, or ADAPTIVE"
  - Source: https://docs.snowflake.com/en/sql-reference/sql/create-dynamic-table
- **sql-null-ordering** (term; data-ai). Finding: PostgreSQL and BigQuery claims are correct (BigQuery: NULLS FIRST default for ascending, NULLS LAST for descending). Databricks docs say NULLs 'sort first if sort order is ASC' and 'sort last if sort order is DESC', so 'places NULLs first by default' is wrong for DESC.
  - `more`: "Databricks SQL places NULLs first by default." became "Databricks SQL works the same way: NULLs first for ASC and last for DESC."
  - Source: https://docs.databricks.com/aws/en/sql/language-manual/sql-ref-syntax-qry-select-orderby ; https://docs.cloud.google.com/bigquery/docs/reference/standard-sql/query-syntax ; https://www.postgresql.org/docs/current/queries-order.html

### dc-capacity

- **microsoft** (employer; dc-capacity, dc-tech), source only. Finding: The values and the interview tips claims (STAR(R) with Reflection, stating assumptions, asking clarifying questions, assessing fundamental knowledge, capability and learning potential, Growth mindset, One Microsoft, Customer obsession, and respect, integrity and accountability) match the interview tips page. about.0.src: the text says 'Its hiring page says' interviews are 2 to 4 conversations of up to an hour, wit...
  - `about.0.src`: "["https://careers.microsoft.com/v2/global/en/hiring-tips/interview-tips"]" became "["https://careers.microsoft.com/v2/global/en/hiring-tips/interview-tips", "https://careers.microsoft.com/v2/global/en/hiring-tips"]"
  - `about.1.src`: "["https://careers.microsoft.com/v2/global/en/hiring-tips/interview-tips"]" became "["https://careers.microsoft.com/v2/global/en/hiring-tips", "https://apply.careers.microsoft.com/careers/job/1970393557070157"]"
  - Source: https://careers.microsoft.com/v2/global/en/hiring-tips ; https://careers.microsoft.com/v2/global/en/hiring-tips/interview-tips ; https://apply.careers.microsoft.com/careers/job/1970393557070157 and https://apply.careers.microsoft.com/api/pcsx/position_details?position_id=1970393557070157&domain=m...
- **vantage** (employer; dc-capacity). Finding: Values (names and paraphrased texts) match the Vantage careers page (TRUST, ACCOUNTABILITY, RESPECT, AGILITY), and the "No Ego and No Arrogance" quote matches the posting. Problems: about.0.text says requisitions R24371 and R25496 "could not be opened on 2026-12-16", but both are live on Vantage's own Workday board today (R24371 = Senior Procurement Analyst, NA, Ashburn, posted 2026-08-24, accepting applications; ...
  - `about.0.text`: "The two requisition numbers in the job list (R24371, R25496) could not be opened on 2026-12-16." became "On 2026-12-16 both requisitions in the job list were open on Vantage's own job board: R24371 is this Senior Procurement Analyst role in Ashburn, and R25496 is a Senior Sustainability Specialist role."
  - `about.1.text`: "(read on a Built In mirror)" became "(read on Vantage's own job board, requisition R24371)"
  - `about.1.src.0`: "https://builtin.com/job/senior-procurement-analyst-na/8936185" became "https://vantagedc.wd1.myworkdayjobs.com/Vantage/job/Ashburn-Virginia/Senior-Procurement-Analyst--NA_R24371"
  - Source: https://vantagedc.wd1.myworkdayjobs.com/wday/cxs/vantagedc/Vantage/job/Ashburn-Virginia/Senior-Procurement-Analyst--NA_R24371 (JSON behind https://vantagedc.wd1.myworkdayjobs.com/Vantage/job/Ashburn-Virginia/Senior-Procurement-Analyst--NA_R24371), plus a search of the Vantage Workday board for R2...
- **cl-06** (question; dc-capacity). Finding: Cold aisle definition and hot-aisle rating of power gear are supported. But w[3] calls a corridor "a grey area outside the controlled environment"; the paper defines grey areas as spaces dedicated to IT support equipment and controlled to a broader range, so they are not outside the controlled environment.
  - `w.3`: "A corridor is a grey area outside the controlled environment." became "A corridor is outside the data hall. It is not an aisle between rows of racks."
  - Source: https://www.ashrae.org/File%20Library/Technical%20Resources/Bookstore/ASHRAE_TC0909_Power_White_Paper_22_June_2016_REVISED.pdf (pp.5-6, grey area definition and Table 1)
- **cl-10** (question; dc-capacity). Finding: DOE guide supports the hybrid quote. But w[0] says "Only full immersion" removes nearly all heat; the guide says only that "some liquid-cooled solutions capture practically all the heat load without the use of any fans", and fanless direct liquid systems exist. Softened the overstatement.
  - `w.0`: "Only full immersion approaches remove nearly all heat by liquid. Direct-to-chip leaves a share in the air." became "Only some approaches, such as full immersion, remove practically all heat by liquid. Typical direct-to-chip leaves a share in the air."
  - Source: https://www.energy.gov/sites/default/files/2024-07/best-practice-guide-data-center-design.pdf (Section 5, liquid cooling, pp. on CDU and cold plate / immersion classes)
- **dcc-an-05** (question; dc-capacity), source only. Finding: The cited forecasting reference only says the functions use Exponential Triple Smoothing; it does not mention the AAA version or automatic seasonality. The FORECAST.ETS function page says it uses "the AAA version of the Exponential Smoothing (ETS) algorithm" and that the default value of 1 means Excel detects seasonality automatically. Content is accurate; source replaced.
  - `s`: "https://support.microsoft.com/en-us/office/forecasting-functions-reference-897a2fe9-6595-4680-a0b0-93e0308d5f6e" became "https://support.microsoft.com/en-us/office/forecast-ets-function-15389b8b-677e-4fbd-bd95-21d464333f41"
  - Source: https://support.microsoft.com/en-us/office/forecast-ets-function-15389b8b-677e-4fbd-bd95-21d464333f41
- **pw-03** (question; dc-capacity), source only. Finding: Cited Vertiv page returns 403 (also the en-in copy). Schneider Electric FAQ FA156194 gives 'Total Power = (Total Three Phase Current) x (208V) x [sqrt(3)]' and says UL mandates de-rating to 80% continuous load. Recomputed: 208 x 24 x 1.732 / 1000 = 8.65 kVA; distractors 10.81, 6.24 and 4.99 match their stated reasons. Keyed answer and explanation are correct.
  - `s`: "https://www.vertiv.com/en-us/support/faqs/power-distribution/power-definitions-and-terms/" became "https://www.se.com/ca/en/faqs/FA156194/"
  - Source: https://www.se.com/ca/en/faqs/FA156194/
- **pw-10** (question; dc-capacity), source only. Finding: The cited se.com page shows only the title and metadata of a white paper on UPS design configurations. It says nothing about bridging to the generator. Schneider White Paper 92 (Comparison of Static and Rotary UPS) says a data center static UPS 'typically has a battery backup time (runtime) of 5 to 30 minutes'. It says the batteries are sized to support the load while the source shifts from utility to a standby ge...
  - `s`: "https://www.se.com/us/en/download/document/SPD_SADE-5TPL8X_EN/" became "https://download.se.com/files?p_Doc_Ref=SPD_DBOY-78KRZE_EN&p_File_Name=DBOY-78KRZE_R2_EN.pdf"
  - Source: https://download.se.com/files?p_Doc_Ref=SPD_DBOY-78KRZE_EN&p_File_Name=DBOY-78KRZE_R2_EN.pdf (Schneider Electric White Paper 92 Rev 2, p.4 and the flywheel section); also checked https://www.se.com/us/en/download/document/SPD_SADE-5TPL8X_EN/ (title page only)
- **su-02** (question; dc-capacity). Finding: CIPS glossary returns 403 and no CIPS definition was found. Arithmetic recomputed: 96-6-10-60 = 20; distractors 36, 30, 26 match their reasons. NC State SCM page gives the APICS definition of lead time as 'the time between recognition of the need for an order and the receipt of goods', which is broader than the item's last sentence. Proposed a source swap and a small wording change so the definition matches the so...
  - `s`: "https://www.cips.org/intelligence-hub/glossary-of-terms" became "https://scm.ncsu.edu/scm-articles/article/lead-times-cycle-times"
  - `e`: "Lead time is the time from placing the order to delivery." became "Here the lead time runs from placing the order to delivery. APICS defines lead time more broadly, from recognizing the need for an order to receiving the goods."
  - Source: https://scm.ncsu.edu/scm-articles/article/lead-times-cycle-times
- **su-04** (question; dc-capacity). Finding: The eCampusOntario page returns HTTP 403, and no other source could be opened. A script confirms EOQ = sqrt(2 x 250000 x 150 / 12) = 2500, with 100 orders a year and ordering cost $15,000 = holding cost $15,000. One error: the reason for 5,000 is half wrong. Dropping the 2 gives sqrt(250000 x 150 / 12), about 1,768, not 5,000. Only doubling the EOQ gives 5,000.
  - `w.2`: "That forgets the 2 in the formula or doubles the result." became "That doubles the EOQ."
  - Source: https://ecampusontario.pressbooks.pub/fundamentalsopsmgmt/chapter/8-5-inventory-models-for-certain-demand-economic-order-quantity-eoq-model/ (HTTP 403); recomputed with /private/tmp/claude-501/s/039181715419/scratchpad/calc/su04_eoq.py using the standard formula EOQ = sqrt(2DS/H)
- **dcc-c01** (scenario; dc-capacity). Finding: The cited Vertiv page returns HTTP 403, and no other primary source could be opened to confirm the formulas because the web search budget ran out. The math checks by script: 208 x 24 x sqrt(3) / 1000 = 8.646 kVA, x 0.95 = 8.214 kW, / 0.75 = 10.95, so 10 servers. One small inconsistency: the why text says 8.2 / 0.75 = 10.95, but 8.2 / 0.75 is 10.93. Only the unrounded 8.21 gives 10.95.
  - `parts.2.why`: "8.2 ÷ 0.75 = 10.95" became "8.21 ÷ 0.75 = 10.95"
  - Source: https://www.vertiv.com/en-us/support/faqs/power-distribution/power-definitions-and-terms/ (HTTP 403); recomputed in /private/tmp/claude-501/s/039181715419/scratchpad/calc/dcc_c01_review.py
- **dcc-c05** (scenario; dc-capacity), source only. Finding: The cited eCampusOntario page returns 403. Math rechecked by script: ROP 20 x 6 + 30 = 150; EOQ sqrt(2 x 1040 x 200 / 25) = sqrt(16640) = 129.0; with a 10-week lead time ROP = 230. The LibreTexts Saylor BUS300 page confirms 'EOQ = square root of (2DS)/H', the assumptions of steady demand and a lead time that does not vary, and ROP = d x LT, with safety stock as a buffer. LibreTexts 2.08 (Western Technical College)...
  - `src`: "https://ecampusontario.pressbooks.pub/fundamentalsopsmgmt/chapter/8-5-inventory-models-for-certain-demand-economic-order-quantity-eoq-model/" became "https://biz.libretexts.org/Courses/Lumen_Learning/Book:_Saylor_BUS300:_Operations_Management_(Lumen)/09:_Inventory/9.04:_Inventory_Control"
  - Source: https://biz.libretexts.org/Courses/Lumen_Learning/Book:_Saylor_BUS300:_Operations_Management_(Lumen)/09:_Inventory/9.04:_Inventory_Control
- **dcc-c06** (scenario; dc-capacity), source only. Finding: The Vertiv page returns 403. Schneider Electric's FAQ confirms the model: UPS efficiency is "the ratio between the output electrical power and the input electrical power", and the rest is lost as heat. So loss = 800/efficiency - 800 is right. Recomputed with a script: A losses 51.06 kW, $35,786 a year, 10-year total $937,855. B losses 29.02 kW, $20,334 a year, 10-year total $783,341. The difference is $154,514 and...
  - `src`: "https://www.vertiv.com/en-us/support/faqs/power-distribution/power-definitions-and-terms/" became "https://se.com/uk/en/faqs/FAQ000244215"
  - Source: https://se.com/uk/en/faqs/FAQ000244215
- **dcc-m01** (scenario; dc-capacity), source only. Finding: The CIPS page returns 403. FAR 15.305(a) says proposals are evaluated "solely on the factors and subfactors specified in the solicitation", with a quantitative ranking against those factors. That supports the weighted scorecard and supports option D being wrong. Recomputed: X 3.7, Y 4.0, Z 3.5. The work already says the exhibit's 3.7 for Z is wrong on purpose. Lead-time numbers check out (72 is 12 weeks late, 56 l...
  - `src`: "https://www.cips.org/intelligence-hub/supplier-relationship-management/performance" became "https://www.acquisition.gov/far/15.305"
  - Source: https://www.acquisition.gov/far/15.305
- **dcc-w03** (scenario; dc-capacity), source only. Finding: The CIPS page returns 403. FAR 15.304(d) says all evaluation factors and their relative importance "shall be stated clearly in the solicitation", which supports the rubric point that weights are set before the bids. The model's facts match the scorecard item: Y 4.0, X 3.7, Z 3.5, 56 weeks against a 60-week need, X 72 weeks, Z 48 weeks. The model has 139 words. Tested in node with the site's case-insensitive regex:...
  - `src`: "https://www.cips.org/intelligence-hub/supplier-relationship-management/performance" became "https://www.acquisition.gov/far/15.304"
  - Source: https://www.acquisition.gov/far/15.304
- **crah** (term; dc-capacity). Finding: The Vantage Senior Procurement Analyst posting lists "CRAH's, chillers, generators, UPS's" as equipment procurement handles RFIs and RFQs for. It does not call them long-lead equipment. The rest of the card is correct.
  - `more`: "Vantage names CRAHs among long-lead equipment." became "Vantage lists CRAHs among the equipment its procurement team buys."
  - Source: https://builtin.com/job/senior-procurement-analyst-na/8936185

### dc-tech

- **dct-hire** (guide; dc-tech). Finding: The first pass confirmed every claim except the Server+ sentence. The cited CompTIA Server+ page shows only SK0-005. CompTIA's own blog backs the sentence. It says the Server+ beta runs from November 12, 2026 to February 4, 2027, links the 'SK0-006 draft exam objectives', and says the new exam launches in Summer 2027. The blog also labels the beta exam code 'SK1-006', but the objectives it links are SK0-006, so th...
  - `html`: "CompTIA Server+</a>.</p>" became "CompTIA Server+</a>, <a href="https://www.comptia.org/en/blog/help-shape-the-next-comptia-server-certification/" target="_blank" rel="noopener">CompTIA Server+ beta</a>.</p>"
  - Source: https://www.comptia.org/en/blog/help-shape-the-next-comptia-server-certification/ ; https://www.comptia.org/en-us/certifications/server/
- **dg-10** (question; dc-tech), source only. Finding: The cited Dell KB returns 403 in every region. The same Dell content on Dell's own community site says the coin cell powers the real-time clock and the chassis intrusion feature while main power is off. Intel and Oracle server docs confirm the battery keeps the RTC and that a failed battery loses time when powered off. The Server+ claim could not be checked: the official SK0-005 objectives PDF would not open, and ...
  - `s`: "https://www.dell.com/support/kbdoc/en-us/000227413/poweredge-coin-cell-cmos-battery-changes" became "https://www.dell.com/community/en/conversations/poweredge-hardware-general/14g-intel-poweredge-coin-cell-battery-changes/675171dfe3abe2116e829c94"
  - Source: https://www.dell.com/community/en/conversations/poweredge-hardware-general/14g-intel-poweredge-coin-cell-battery-changes/675171dfe3abe2116e829c94 ; https://lecbyo.files.cmp.optimizely.com/download/1eba6d54bef111ef9480da43816a42bf (CompTIA Server+ SK0-005 V5 exam objectives, 4.2)
- **rk-12** (question; dc-tech), source only. Finding: Belden blog returns 403 (also cn.belden.com). L-com, a connector vendor, says 'a green connector body means APC and a blue body means UPC', that APC is polished at an angle, that 'an APC connector never mates with a UPC connector', and that the air gap adds loss and 'can chip both end faces'. The keyed answer and explanation hold. L-com says UPC is flat with a slight dome, which is a fine simplification.
  - `s`: "https://www.belden.com/blog/upc-or-apc" became "https://www.l-com.com/resources/blog/apc-vs-upc-fiber-connectors"
  - Source: https://www.l-com.com/resources/blog/apc-vs-upc-fiber-connectors
- **dct-m03** (scenario; dc-tech), source only. Finding: The cited kernel md admin guide does not explain the /proc/mdstat format. The archived kernel RAID wiki Mdstat page does: (F) marks a failed device, [n/m] gives expected and current devices, and in [U_] U means up and _ means down. The item is correct by that page, so only the source is replaced.
  - `src`: "https://www.kernel.org/doc/html/latest/admin-guide/md.html" became "https://archive.kernel.org/oldwiki/raid.wiki.kernel.org/index.php/Mdstat.html"
  - Source: https://archive.kernel.org/oldwiki/raid.wiki.kernel.org/index.php/Mdstat.html ; https://www.kernel.org/doc/html/latest/admin-guide/md.html
- **heatsink** (term; dc-tech). Finding: Lenovo says four dots 'while each dot consists of about 0.1 ml', and only when 'replacing the processor and reusing the heat sink'; 'a new heat sink comes with thermal grease and you do not need to apply new thermal grease'. The example reads as 0.1 ml total and applies it to a new heat sink.
  - `ex`: "Lenovo applies about 0.1 ml of grease in four dots before fitting a new heat sink." became "Lenovo's guide: when you fit a new processor to a reused heat sink, put four dots of grease on top of the processor, each about 0.1 ml. A new heat sink comes with grease already applied."
  - Source: https://pubs.lenovo.com/sr650-v3/install_the_microprocessor
- **rebuild** (term; dc-tech). Finding: Supermicro's SYS-822GA-NGR3 manual confirms red status LED 'Blinking at 1 Hz' means 'Rebuild drive with RSTe support' (added the RSTe condition). No HPE primary document found stating 'wait for 100% before rebooting'; only HPE Community forum posts advise against rebooting during a rebuild, and HPE support pages did not render. Removed the HPE attribution and kept the advice as plain guidance. Other claims (array ...
  - `more`: "HPE says wait for 100% before rebooting." became "Wait until it reaches 100% before rebooting."
  - `ex`: "red LED blinking 1 Hz means rebuild." became "red LED blinking 1 Hz means rebuild (drives with RSTe support)."
  - Source: https://www.supermicro.com/en/support/manuals/product/system/sys-822ga-ngr3/Content/drive-carrier-leds.htm; HPE Smart Array SR Gen10 Controller User Guide, Edition 12 (HPE part 30-F5AC2861-012, copy hosted at https://itpfdoc.hitachi.co.jp/manuals/ha8000v/hard/Gen10/SA/30-F5AC2861-012.pdf), sectio...

## Flagged items

The facts look right, but neither the cited source nor any primary source found states them. They were left unchanged.

- **cs-07** (question; analyst). The Capital One page has no card fee or margin content; it only says to expect math such as break-even. This is a pure arithmetic case drill that no primary source states. Script check: margin 0.30 x 40 = $12, fee 0.02 x 40 = $0.80, share 0.80/12 = 6.67%, and 2% x 30% = 0.6%. The key and every option reason are arithmetically correct. No primary source found, so no fix; flag the citation.
- **cp-07** (question; dc-capacity). CoreSite supports the definition (physical or virtual links to partners, carriers, cloud) but only says cross connects "may incur additional fees"; it does not say operators charge a one-time install fee plus a monthly fee, nor anything on revenue share. The CREFC primer supports the revenue share (cross-connect fees 10 to 20% of colocation revenue) but not the fee structure. No primary source found for the one-time plus monthly fee claim (web search budget was exhausted).
- **dcc-r02** (scenario; dc-capacity). The RICS page is a general piece on owner-furnished contractor-installed procurement. It only says manufacturing or shipping delays 'can affect the construction programme'. It gives no response steps, no critical path test, no recovery options, no scorecard and no remedies. The order given (facts, effect, options, decision and message, record) is a generic practice rule. The PMI articles that discuss critical path checks and recovery returned 403, and no open primary source states this sequence. No fix: flag the item.
- **delivery-block** (term; solutions). Credit-block part is supported by SAP KBA 3743394 (order stays blocked for delivery with credit status not approved after a credit limit change because of an existing documented credit decision; fix via Manage Documented Credit Decisions). But the claim that a delivery block can sit on the item level could not be confirmed: in standard SAP SD the delivery block exists at header and schedule line level (billing block at header and item). SAP Help pages would not load to confirm either way, so flagged for review, no fix.

## Source unreadable

The cited page returned HTTP 403 to automated readers; it opens in a browser. The link was kept.

- **ml-08** (question; support). The cited re:Post page returns HTTP 403 to automated fetches; the link itself is not dead, so the URL is kept. The facts were confirmed elsewhere. The AWS General Reference lists per-instance, per-usage quotas such as 'ml.g5.xlarge for endpoint usage' (default 1 per Region). The SageMaker quotas page says increases are requested in the Service Quotas console. Checked against: https://docs.aws.amazon.com/general/latest/gr/sagemaker.html
- **bd-04** (question; support). The re:Post Knowledge Center page returned 403 to the fetcher. Confirmed the core fact from the Spark configuration docs: the container size for an executor is the sum of spark.executor.memory, spark.executor.memoryOverhead and other memory settings, and overhead is supported on YARN. The fixes (more memory or overhead, fewer cores, more partitions) are standard and consistent with this. No fix given since the lin... Checked against: https://spark.apache.org/docs/latest/configuration.html
- **bd-19** (question; support). The cited AWS Knowledge Center page returns 403, and the aws.amazon.com/premiumsupport URL redirects to the same blocked page. The link still works for people, so I gave no fix. The keyed answer is confirmed by AWS's SageMaker docs on EMR clusters: "Containers killed due to out-of-memory errors typically exit with a code of 137." AWS's ECS docs say 137 means the container got SIGKILL. 143 = 128 + 15 (SIGTERM) is t... Checked against: https://docs.aws.amazon.com/sagemaker/latest/dg/studio-notebooks-emr-troubleshooting.html
- **gv-03** (question; analyst). The HHS page returned 403 Access Denied to the fetcher (bot block, not a dead link). Confirmed the Safe Harbor ZIP rule from the regulation text, 45 CFR 164.514(b)(2)(i)(B): first three ZIP digits allowed only if the area contains more than 20,000 people. The item is accurate. Checked against: https://www.law.cornell.edu/cfr/text/45/164.514
- **sol-cs-08** (question; solutions). The cited GitLab Support page returns HTTP 403, and so do about.gitlab.com/support (it redirects there) and the Definitions article. The handbook emergency workflow page loaded only navigation. The US Government support page is a separate offering, so it cannot confirm the standard Priority Support terms. Search snippets of the blocked page agree with the item: Priority Support is included with Premium and Ultimat... Checked against: https://support.gitlab.com/hc/en-us/articles/11626483177756-GitLab-Support
- **cs-09** (question; solutions). The cited GitLab Support page returns HTTP 403, and so does the GitLab Definitions article. Search snippets of both blocked pages say the SLA times listed are the time frames in which to expect the first response. They also show Highly Degraded (Sev 2) at 4 hours and Medium (Sev 3) at 8 hours, which matches the item. I could not open a primary source to confirm this. The claim about who sets severity (customer's c... Checked against: https://support.gitlab.com/hc/en-us/articles/11626416629660-Definitions
- **su-08** (question; dc-capacity). The cited NMFTA help page returns HTTP 403. The NMFTA NMFC page confirms the facts: freight class runs "from 50 to 500, based on four key transportation characteristics", which are density, handling, stowability and liability. The link is blocked, not dead, so I gave no URL fix. https://nmfta.org/nmfc/ would work as a replacement. Checked against: https://nmfta.org/nmfc/
- **su-13** (question; dc-capacity). eCFR redirects to a bot-block page. I confirmed the text of 49 CFR 373.101 on Cornell LII: every motor carrier "shall issue a receipt or bill of lading" showing consignor and consignee, origin and destination, number of packages and a description of the freight. That matches the item. The link is blocked, not dead, so I gave no fix. Checked against: https://www.law.cornell.edu/cfr/text/49/373.101
- **dcc-c07** (scenario; dc-capacity). The cited help.nmfta.org article returns HTTP 403. The NMFTA's own NMFC page confirms the claims: classes run 'from 50 to 500', density is one of four characteristics, and 'The denser and easier to move, the lower the class'. A script confirms the numbers: 66.67 cubic feet, 6.75 lb per cubic foot, and $1.42 per pound. Checked against: https://nmfta.org/standards/classification/nmfc/
- **sol-cs** (guide; solutions). The first pass confirmed every claim except the support severity table. The cited support.gitlab.com article returns 403. about.gitlab.com/support redirects to it, and the support.gitlab.com Definitions article also returns 403. Handbook pages were searched: Setting ticket priority, Performance Indicators, STAR, Emergency Exception, and Working on tickets. They say SLAs are first replies based on the customer's pl... Checked against: https://handbook.gitlab.com/handbook/support/workflows/setting_ticket_priority/

## Rejected corrections

These proposed fixes were refuted by the verifier, so the original stays:

- **back-charge, ofci** (terms): the first checker read a removed Built In copy of the Vantage posting; Vantage's own job board still has the posting (R24371) with the quoted text.
- **sol-disc** (guide): the "Coach versus Champion" trap matches the cited GitLab MEDDICC page nearly word for word.
- **demo** (term) and **sol-demo** (guide): GitLab's Solutions Architects handbook says demonstrations "aim to address at least 3 specific pain points" from discovery.
- **dcc-r01** (scenario): the CIPS page loads in a browser and supports the order given.

## What was not checked

- **Diagrams (44) and media lists (37).** Their links are checked by `check-data.js`, but their content was not read against sources.
- **Behavioral prompts (97), choice drills (55) and work styles items.** These are original practice with no factual claims, apart from the employer data, which was checked.
- **Role page text** in `site/roles/` (study plans, background, checklists) was checked only where it repeats a fact corrected elsewhere (the GitLab date). The support start page's module table is listed above as not confirmed.
- **Research notes** were checked only for the claims the site depends on. Not covered: the study-method claims in note 04 against their cited papers, Amazon's assessment pause and AI-use rules (note 05 and the report on pausing), certification exam details and fees (CompTIA, BICSI, CDCP, PMP), and BLS and CBRE figures in notes 13 to 15. Hiring stages for program manager, solutions engineer and data center roles at employers other than those in the behavioral data were not checked.
- **The Regulation II mandate:** whether the Eighth Circuit's mandate has issued was not confirmed. Added 2026-12-24: on 2026-12-10 the Fed asked for a new hearing, and the mandate waits until the court has decided on that ([law firm report](https://www.consumerfinancemonitor.com/2026/12/24/federal-reserve-seeks-en-banc-rehearing-of-eighth-circuit-decision-invalidating-debit-card-interchange-fee-cap/)).
- **Depth of term checks:** term cards were checked at about one source page per card, lighter than questions (about two pages per question). The support role's terms had one pass, not two.
- **One checker's output** (term batch 12) was flagged by the session's safety check. Its only finding was the delivery-block flag above, and nothing from it was applied.

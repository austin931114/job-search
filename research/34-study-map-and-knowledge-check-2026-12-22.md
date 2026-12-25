# 34. All study material on one map, and a second check of its facts, 2026-12-22

More than ten research sessions added material in a few days: 10 interview guides, 118 study guide sections, 1,526 quiz questions, 300 exercises and 1,870 term cards. Every session placed its own part well, but nobody had put the parts together. This note says how they are organized now, what a second fact check found, and what is still missing.

**To study, you don't need this note. Open [the start page](../site/index.html).** It asks which interview is coming up.

## The short version

- **Start from the interview, not from the material.** Choose the job or type its title, then the round. You get one study sheet with the subjects in order of importance, the time for each one, and what to ask the recruiter. There are 16 job families and 97 sheets.
- **Every subject has one page.** 153 subjects, such as DNS or window functions. Each page starts with what you should be able to do. Then it shows the best text, the cases, the quiz, the exercises and the terms, from all guides together.
- **Nothing has to be read twice.** Where two guides explain the same thing, the page shows the better text and only links to the other one.
- **The facts are in good shape.** Seven AI checkers compared 2,541 claims with the pages that own them. 70 texts needed a change. None of them was serious, 20 were medium and 50 were details. All are corrected, each one after I had read the source again.
- **The usual mistake was age or a missing condition,** not a wrong idea: a product with a new name, a default that changed in 2026, or a sentence that is true for PostgreSQL and was written as if it were true for every database.
- **Some jobs have only a borrowed sheet.** There is no interview guide of its own for data engineers, data scientists, AI engineers and software engineers. Their sheets take the parts that fit from other guides, and say so.

## When an interview comes up

| You hear | Open on the start page | What you get |
|---|---|---|
| "The next round is technical, and it is about deployment" (cloud support) | Cloud support engineer, then "Your own area: Deployment" | 19 subjects, from "a release that broke something" to CloudFormation, ECS and pipelines |
| "Please do this small task at home" (BI or analytics) | Analytics engineer or BI engineer, then "Take-home task" | 7 subjects: how take-homes are graded, SQL, checks, and how to present the result |
| "You will present to a customer, played by us" | Solutions engineer, then "Demo, presentation or role play" | 8 subjects: discovery, the demo, objections, and the follow-ups |
| "One hour, live, on a broken server" | Support engineer or DevOps engineer, then the round with the broken system | 15 or 16 subjects, and cases that open one step at a time |
| Only "a technical interview" | Your job family, then the questions under "Ask the recruiter" | Ask first. The rounds differ too much to study for all of them |

A tick stays in the browser, and [Study next](../site/study.html) shows how far the last sheet is. If a word is all you have, type it into the search field of the start page or of [All subjects](../site/subjects.html). It searches the names, the guides, the cases, the terms and the quiz questions.

## How it is organized

| Level | What it is | Where it is kept |
|---|---|---|
| Job family | 16, in four groups, found by the title of the job | `site/data/paths.js` |
| Round | A study sheet: what to expect, how long, the subjects in order, what to ask | `site/data/paths.js` |
| Subject | One page: the goal, what to read, cases, more if there is time, terms, sources | `site/data/subjects.js` |
| Item | A topic, a case, a guide section, a question, an exercise or a term card | the data files, unchanged |

The 16 groups of subjects: the interview itself, working with customers, troubleshooting and incidents, networking, Linux, web and sign-in, AWS and cloud, deployment and containers, SQL and databases, data and analytics, AI systems, coding, system design, projects, data centers, and business knowledge.

**How I chose the best text for a subject.** Three rules, in this order:

1. A text that was written for an interview, with a spoken answer and a source for each fact, goes before a short summary in the older study guide.
2. If two guides explain the same thing, the more complete one is shown. The other one is a link under "Also explained in".
3. Longer or older texts stay closed at the end, under "More, if there is time".

**How the order in a sheet was made.** From the counts in the earlier notes: what candidates report, what employers print and what postings name. Each job family says on its page how sure that order is. For cloud support, solutions, forward deployed and BI jobs it rests on counts. For data scientists, software engineers and business operations it is weak, and the page says so.

**What did not change.** The guides, the quiz, the exercises, the study plan of each role and all old links still work. Recorded answers keep their ids.

## The fact check

Seven AI checkers each read one part from start to end. Their rules are in [rules.md](../research_notes/knowledge-check-2026-12-22/rules.md): compare each claim with the documentation, the standard, the man page, the source code or the vendor's announcement, not with a blog and not from memory. Assume that errors are left. Try to refute your own finding before you write it down. After that I read the source of each finding again, and only then changed the text.

| Part | Claims checked | Needed a change | Medium | Details | Nobody could settle |
|---|---|---|---|---|---|
| Web and mobile apps, incidents and customer advice | 315 | 6 | 2 | 4 | 2 |
| Networking, in general and on AWS | 344 | 5 | 2 | 3 | 2 |
| Linux, containers, Kubernetes, pipelines, Terraform | 375 | 10 | 3 | 7 | 0 |
| AWS deployment (study guide) | 374 | 23 | 7 | 16 | 0 |
| Databases, BI and analytics engineering | 389 | 8 | 2 | 6 | 1 |
| System design, solutions and forward deployed | 470 | 7 | 1 | 6 | 11 |
| Contradictions between all guides, quizzes, cases and terms | 274 | 11 | 3 | 8 | 0 |
| **Together** | **2,541** | **70** | **20** | **50** | **16** |

**What kind of mistakes.** 34 sentences were too simple or true only in some cases, 21 were out of date, 7 said something else than another place on the site, 4 were wrong, and in 4 cases the named source did not say it.

**How strict it was.** A claim holds if the page says the same, or if the text is a fair simplification that would not mislead you in an interview. The checkers read everything in their part, but not every sentence has a row: simple sentences and advice were left out.

## The corrections worth knowing

These could come up in an interview. The complete list has the old and the new words: [corrections.csv](../research_notes/knowledge-check-2026-12-22/corrections.csv).

| Subject | What is right | Source |
|---|---|---|
| Load balancers | A new target gets traffic after one passed health check. Only a target that was unhealthy needs five in a row. | [ALB health checks][alb] |
| Ansible | After a half-done run, running the playbook again does not restart the service. The file no longer changes, so nothing calls the handler. Restart it yourself, or use `--force-handlers`. | [Ansible handlers][ansible] |
| Drift | In CloudFormation, deploying the same template again does not undo a change made by hand. In Terraform, a normal apply does. | [Drift-aware change sets][drift] |
| StackSets | `OUTDATED` marks the accounts that failed and also those that were never reached. | [StackSets concepts][stacksets] |
| ECR | Deletions are copied to another Region only if the replication rule turns that on. | [ECR replication][ecr] |
| EKS | When the cluster's certificate authority changes, managed node groups are the customer's job too. | [EKS CA rotation][eksca] |
| Transit gateway | Two networks with the same address range can now talk through its own 1:1 NAT (since October 2026). | [Transit gateway NAT][tgw] |
| Interface endpoints | An endpoint in one zone serves the whole VPC, until that zone fails. | [AWS PrivateLink][pl] |
| API Gateway | For a path that doesn't exist, a REST API answers 403 and an HTTP API answers 404. An HTTP API has no execution logs. | [HTTP API routes][routes], [comparison][httprest] |
| S3 | Expired credentials get a 400 from S3, not a 403. | [S3 errors][s3err] |
| Lambda logs | No log line doesn't prove that the function never ran. New lines can take minutes, and the role may lack the right to write them. | [Lambda troubleshooting][lambda] |
| CloudFront | A policy that forwards every header to API Gateway or Lambda must leave out `Host`. | [Origin request policies][cf] |
| Docker | `docker events` shows past events only with `--since`. | [docker system events][events] |
| Linux | Ubuntu 26.04 has no `last`, so use `journalctl --list-boots`. Since systemd 259 the journal survives a restart by default. | [util-linux in Ubuntu][last], [systemd news][systemd] |
| Indexes | A plain `CREATE INDEX` stops writes in PostgreSQL. In MySQL (InnoDB), reads and writes go on. | [MySQL online DDL][ddl] |
| Isolation | Two transactions that each check what the other one changes: Serializable stops that in PostgreSQL. In Oracle both can commit. | [Oracle on serializable][oracle] |
| MySQL plans | Since 9.5, plain `EXPLAIN` prints a tree and no longer `type: ALL`. | [MySQL 9.5 notes][mysql95] |

**New names.** Say the new one, and know the old one:

| Now | Before | Since |
|---|---|---|
| [AWS Ops Agent][opsagent] | AWS DevOps Agent | December 2026 |
| [Route 53 VPC Resolver][r53] | Route 53 Resolver | |
| [Foundry IQ][foundry] | Azure AI Search | November 2026. Corrected 2026-12-24: Microsoft's list of news names the rename under this month ([Microsoft](https://learn.microsoft.com/en-us/azure/search/whats-new)). An earlier version of this line said that no date was found. The docs print both names together, "Foundry IQ (Azure AI Search)" |
| [OpenTelemetry][xray] for new work | X-Ray SDKs, which get only security fixes now | February 2026 |
| [A trail for data events][lake] | CloudTrail Lake, closed to new customers | May 31, 2026 |

## What nobody could check

- **Candidate reports** on Glassdoor, Blind, Taro, PracHub, LinkedIn and interview.tw. These sites refuse automated reading, and nobody looked for copies. The site labels such statements as reports.
- **16 claims stay open.** Most of them rest on those sites. Two Salesforce guides and one page of the SEC refuse automated reading as well.
- **What only a real system shows.** Nobody had an AWS account, a cluster, Terraform, Helm, Ansible, Power BI, Tableau or Looker here. Those commands, formulas and outputs were compared with the documentation or the source code. SQL and Python examples were run.
- **Our own counts,** such as "14 of 45 reports". The checkers could only see that the numbers agree with each other. The solutions guide and the design guide count different sets of reports, so their numbers differ a little. The design guide says that now.
- **The older quizzes, cases and terms** of the roles data and AI, project management, analyst and data center. The last full check of those was on 2026-12-16 ([note 17](17-knowledge-verification-2026-12-16.md)). This time one checker read them for contradictions and for numbers that change, and compared about 50 of their facts with a source.

## What is still missing

| Gap | Why it matters | What to do |
|---|---|---|
| No interview guide for data engineer, AI engineer, data scientist and software engineer | Their sheets are put together from other guides. The order is a guess. | If such an interview comes up, ask the recruiter for the topics, and ask an assistant for research on that one round. |
| Algorithm puzzles | Only one topic and a few questions | Practice on a site made for it, if the recruiter says that such a round comes. |
| Business operations, project management, data centers | Good on content, thin on what is really asked | Read the line "How sure is this order?" on the job's page. |
| Long right answers in older quizzes | In five roles the right option is often the longest one, so you can guess it | The owner decides if these should be rewritten. |

## If you add something

1. Write the topic, question or term into its data file, as before.
2. Give it a place: add the topic or section to one subject in `site/data/subjects.js`. Questions, exercises and terms find their subject by their topic and by words in the text.
3. Run `node tools/subject-picks.js`, then `node check-data.js`. The check fails if a topic, case, section, question, exercise or term belongs to no subject, or if a text is shown twice.
4. A new job or round goes into `site/data/paths.js`.
5. In a text, name another topic by its title. Don't write "the next topic" or "part 4", because on a subject page the order is another one.

## Evidence

All in [research_notes/knowledge-check-2026-12-22](../research_notes/knowledge-check-2026-12-22/):

| File | What it holds |
|---|---|
| `claims-1` to `claims-7` | Every claim that was checked, with the result and the page |
| `findings.csv` | The 70 findings with the words before, the reason, the source and the proof on that page |
| `corrections.csv` | Every place that changed, with the old and the new words. One finding can have several places |
| `rules.md` | The instructions for the checkers |

[alb]: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/target-group-health-checks.html
[ansible]: https://docs.ansible.com/projects/ansible/latest/playbook_guide/playbooks_handlers.html
[drift]: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/drift-aware-change-sets.html
[stacksets]: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-concepts.html
[ecr]: https://docs.aws.amazon.com/AmazonECR/latest/userguide/replication-delete.html
[eksca]: https://docs.aws.amazon.com/eks/latest/userguide/certificate-authority-rotation.html
[tgw]: https://docs.aws.amazon.com/vpc/latest/tgw/tgw-nat.html
[pl]: https://docs.aws.amazon.com/vpc/latest/privatelink/privatelink-access-aws-services.html
[routes]: https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-routes.html
[httprest]: https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-vs-rest.html
[s3err]: https://docs.aws.amazon.com/AmazonS3/latest/API/API_Error.html
[lambda]: https://docs.aws.amazon.com/lambda/latest/dg/troubleshooting-execution.html
[cf]: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-managed-origin-request-policies.html
[events]: https://docs.docker.com/reference/cli/docker/system/events/
[last]: https://changelogs.ubuntu.com/changelogs/pool/main/u/util-linux/util-linux_2.41.3-3ubuntu2/changelog
[systemd]: https://github.com/systemd/systemd/blob/main/NEWS
[ddl]: https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/innodb-online-ddl-operations.html
[oracle]: https://docs.oracle.com/en/database/oracle/oracle-database/19/adfns/sql-processing-for-application-developers.html
[mysql95]: https://docs.oracle.com/cd/E17952_01/mysql-9.7-relnotes-en/news-9-5-0.html
[opsagent]: https://aws.amazon.com/about-aws/whats-new/2026/12/ops-agent-code-change-analysis/
[r53]: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver.html
[foundry]: https://learn.microsoft.com/en-us/azure/search/whats-new
[xray]: https://docs.aws.amazon.com/xray/latest/devguide/xray-sdk-daemon-timeline.html
[lake]: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-lake-service-availability-change.html

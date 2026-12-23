# Checked claims, part 6: design guide and solutions guide

`own calculation` and `run in Python 3 or sqlite3` mean that I worked it out or ran it myself.

| id | claim in short | holds / wrong / outdated / unclear | source link |
| --- | --- | --- | --- |
| design/idea 1 | Palantir and Qualtrics give the same advice: understand the problem first, then build, then look at failures | holds | https://www.qualtrics.com/articles/qualtrics-life/tips-candidates-system-design-interview-qualtrics/ |
| design/idea 1 | Palantir: a working idea first, then more | holds | https://www.palantir.com/careers/getting-hired/navigating-open-ended-questions/ |
| design/idea 2 | WorkOS gives ten minutes to the questions at the start and assesses customer understanding | holds | https://github.com/workos/se-live-interview |
| design/idea 4 | Simplest solution first, an agent only when needed | holds | https://www.anthropic.com/engineering/building-effective-agents |
| design/idea 4 | An agent needs a limit on its rounds | holds | https://learn.microsoft.com/en-us/azure/architecture/ai-ml/guide/ai-agent-design-patterns |
| design/idea 5 | Search, then rank again, then answer: the steps of the article | holds | https://www.anthropic.com/research/contextual-retrieval |
| design/idea 5 | Rights belong inside the search: the filter runs at query time | holds | https://learn.microsoft.com/en-us/azure/search/search-document-level-access-overview |
| design/idea 6 | Algolia has a debrief and a mock call after the exercise | holds | https://github.com/algolia/solutions-hiring-assignment/blob/master/interview-next-steps.md |
| design/idea 7 | HubSpot lets you set a rule for each field | holds | https://knowledge.hubspot.com/salesforce/map-hubspot-properties-to-salesforce-fields |
| design/idea 8 | Palantir asks open questions with several possible solutions | holds | https://www.palantir.com/careers/getting-hired/navigating-open-ended-questions/ |
| design/idea 10 | Google's order for finding a fault fits: report, examine, guess, test | holds | https://sre.google/sre-book/effective-troubleshooting/ |
| design/idea 11 | Diagrid asks what production would need | holds | https://github.com/diagrid-labs/diagrid-solns-eng-take-home |
| design/idea 12 | Answer a webhook quickly, before the slow work | holds | https://docs.stripe.com/webhooks |
| design/idea 12 | A standard queue delivers at least once, so repeats are normal | holds | https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/standard-queues.html |
| design/idea 13 | 429 means too many requests and may carry Retry-After | holds | https://www.rfc-editor.org/rfc/rfc6585 |
| design/idea 13 | The key is saved in the same step as the change | holds | https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/ |
| design/idea 13 | Retry only what is safe to repeat, with longer waits and an end | holds | https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/ |
| design/idea 13 | After a set number of tries the message goes to a dead-letter queue | holds | https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-dead-letter-queues.html |
| design/idea 14 | 20 to 50 real cases are a good start | holds | https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents |
| design/idea 14 | Check the result in the system, not only the text | holds | https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents |
| design/idea 15 | WorkOS and Cassi both name access rights or tenant separation among the things they judge | holds | https://github.com/workos/se-live-interview |
| design/idea 16 | Cassi: show the gap, do not edit the numbers until they match | holds | https://github.com/cassi-home/pawtrack-integration-challenge |
| design/idea 17 | One prep site lists 17 design questions for architects, about nine of them on a web or cloud app | holds | https://www.aced.io/questions?role=solutions-architect&type=system-design |
| design/idea 19 | A canary is a partial and time-limited release | holds | https://sre.google/workbook/canarying-releases/ |
| design/idea 20 | A candidate at Amazon says that they should have shown more business impact | holds | https://www.aced.io/experiences/amazon-senior-forward-deployed-engineer-interview-ed3136 |
| design/symptom 1 | Rights are checked on the server for every request | holds | https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html |
| design/symptom 1 | The search itself enforces the rights | holds | https://learn.microsoft.com/en-us/azure/search/search-document-level-access-overview |
| design/symptom 3 | Failed messages are kept in one place, the dead-letter queue | holds | https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-dead-letter-queues.html |
| design/symptom 4 | A stable ID makes the second request harmless | holds | https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/ |
| design/symptom 5 | Compare for each day and list the differences | holds | https://github.com/cassi-home/pawtrack-integration-challenge |
| design/symptom 6 | The customer's ID comes from verified data, and each customer has limits | holds | https://cheatsheetseries.owasp.org/cheatsheets/Multi_Tenant_Security_Cheat_Sheet.html |
| design/symptom 7 | Give the model a way out, and test with a set of cases | holds | https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents |
| design/symptom 8 | Few tools, limits outside the model, approval for actions with high impact | holds | https://genai.owasp.org/llmrisk/llm062025-excessive-agency/ |
| design/symptom 10 | Look at what users feel first, then at the cause | holds | https://sre.google/sre-book/monitoring-distributed-systems/ |
| design/symptom 12 | A CDN serves pages from places near the users | holds | https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Introduction.html |
| design/symptom 13 | Palantir: a working idea first, then more | holds | https://www.palantir.com/careers/getting-hired/navigating-open-ended-questions/ |
| design/symptom 14 | Diagrid wants to hear about security and resilience in production | holds | https://github.com/diagrid-labs/diagrid-solns-eng-take-home |
| design/symptom 17 | Slow hash for passwords: Argon2id first | holds | https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html |
| design/symptom 19 | PrivateLink connects without the public internet | holds | https://docs.aws.amazon.com/vpc/latest/privatelink/what-is-privatelink.html |
| design/symptom 20 | A backup counts only when a restore was tried | holds | https://docs.aws.amazon.com/wellarchitected/latest/framework/rel13-bp02.html |
| design#t-structure | One Google candidate ran out of time because of the questions | holds | https://www.aced.io/experiences/google-forward-deployed-engineer-interview-1019ab |
| design#t-structure | Qualtrics: juniors may get direction, senior candidates should lead | holds | https://www.qualtrics.com/articles/qualtrics-life/tips-candidates-system-design-interview-qualtrics/ |
| design#t-structure | The plan for a 30-minute round adds up to 30 minutes | holds | own calculation |
| design#t-kinds | Databricks: a very vague problem in the decomposition round | holds | https://www.aced.io/experiences/databricks-forward-deployed-engineer-interview-51f23a |
| design#t-kinds | Google: "synchronize customer data with our internal system" as a design task | holds | https://www.aced.io/experiences/google-forward-deployed-engineer-interview-1019ab |
| design#t-kinds | OpenAI architect interview had a chatbot or assistant to design | holds | https://www.aced.io/experiences/openai-solutions-architect-interview-c08920 |
| design#t-kinds | AWS architect interview had an AI agent question | holds | https://www.aced.io/experiences/aws-solutions-architect-interview-ebf222 |
| design#t-kinds | Microsoft architect interview had a cloud app (ride hailing) to design | holds | https://www.aced.io/experiences/microsoft-solutions-architect-interview-206a20 |
| design#t-kinds | Cohere has a debugging round | holds | https://gaijineer.co/cohere-forward-deployed-engineer-interview-process |
| design#t-kinds | Palantir has a re-engineering round (a bug that sends alerts twice) | holds | https://www.aced.io/experiences/palantir-forward-deployed-engineer-interview-6248d6 |
| design#t-kinds | GitLab panel is a role-play with a customer | holds | https://gitlab-com.gitlab.io/customer-success/solutions-architecture/sa-candidate-experience/panel_instructions/ |
| design#t-kinds | Algolia plays a customer call with CTO and product lead | holds | https://github.com/algolia/solutions-hiring-assignment/blob/master/interview-next-steps.md |
| design#t-kinds | Coframe has a build exercise around connecting systems | holds | https://github.com/Coframe/fde-take-home |
| design#t-kinds | One Cohere candidate was told AI design and got a backend design | holds | https://www.aced.io/experiences/cohere-staff-forward-deployed-engineer-interview-829459 |
| design#t-kinds | Amazon: some teams give a written work sample, a broken template and a proposal | holds | https://www.aced.io/guides/amazon-solutions-architect-interview |
| design#t-kinds | A former AWS architect: three of five final rounds are behavioral, plus a design and a depth round | holds | https://sabootcamp.kit.com/posts/the-aws-interview-process-changed-in-2026-here-is-what-nobody-is-telling-you |
| design#t-kinds | Anthropic allows no AI help in live interviews or take-homes unless it says so | holds | https://www.anthropic.com/candidate-ai-guidance |
| design#t-kinds | OpenAI: the rule on AI tools differs by interview, ask the recruiter | holds | https://openai.com/interview-guide/ |
| design#t-kinds | Algolia, Diagrid and WorkOS: build something small, then talk about it | holds | https://github.com/diagrid-labs/diagrid-solns-eng-take-home |
| design#t-kinds | Palantir: a broad problem such as late deliveries (Blind post) | unclear | https://www.teamblind.com/post/palantir-fdse-interview-7jn1gwxw |
| design#t-kinds | AWS or Google: an AI system as the prompt (Blind post) | unclear | https://www.teamblind.com/post/tvnq1sl4 |
| design#t-kinds | Databricks: a commenter on the forward deployed design round (Blind post) | unclear | https://www.teamblind.com/post/fde-interview-at-databricks-4b2y5fqe |
| design#t-kinds | Google L4: role-play with a CTO, and coding. Confirmed by a second source, but not the 60 minutes | holds | https://fdeprep.dev/forward-deployed-engineer-interview |
| design#t-kinds | Google: short scenarios one after another, without a drawing (PracHub) | unclear | https://prachub.com/interview-experiences/google-forward-deployed-engineer-scenarios-on-chatbots-and-data-lookup-35652 |
| design#t-clarify | GitLab lists discovery skills as one of seven criteria for its panel | holds | https://gitlab-com.gitlab.io/customer-success/solutions-architecture/sa-candidate-experience/panel_instructions/ |
| design#t-clarify | Survey of 103 pre-sales managers (2023): discovery 8.44, solution design 8.22 | holds | https://www.brightdynamics.co.uk/wp-content/uploads/2023/05/Bright-Dynamics-global-PreSales-hiring-survey.pdf |
| design#t-numbers | 100,000 records a day is about 1.2 a second, about 12 at ten times | holds | own calculation |
| design#t-numbers | 10 a second x 0.5 seconds = 5 busy workers (Little's law); 20 a second = 10 busy workers | holds | own calculation |
| design#t-numbers | 600,000 records / 100 / 10 a second = 10 minutes; 1 million x 2 KB = 2 GB | holds | own calculation |
| design#t-numbers | AI cost: $200 for input and $60 for output with the numbers in the table | holds | own calculation |
| design#t-numbers | 10 minutes x 50 people x 20 days = 167 hours; 12 people x 1 hour a day = about 250 hours; about 160 saved | holds | own calculation |
| design#t-numbers | Claude Sonnet 5.6 costs $2 for input and $10 for output per million tokens | holds | https://platform.claude.com/docs/en/models/overview |
| design#t-numbers | 500 words are roughly 900 tokens on a current Claude model | holds | https://platform.claude.com/docs/en/models/overview |
| design#t-numbers | A PDF page is 1,500 to 3,000 tokens plus up to about 1,600 for its picture | holds | https://platform.claude.com/docs/en/build-with-claude/pdf-support |
| design#t-numbers | Thinking tokens are billed as output | holds | https://platform.claude.com/docs/en/build-with-claude/thinking/pricing |
| design#t-numbers | Amazon sets timeouts from a latency percentile, not from the average | holds | https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/ |
| design#t-numbers | 99.9% allows 8 hours 45 minutes a year, 99.95% allows 4 hours 22 minutes | holds | https://docs.aws.amazon.com/wellarchitected/latest/framework/rel-availability-and-recovery-objectives.html |
| design#t-numbers | 99.9% in 30 days is 43 minutes; five parts in a row at 99.9% give 99.5%, 3.6 hours down in 30 days | holds | own calculation |
| design#t-pushback | Cresta wanted "I looked at three options, here's why this one wins..." | holds | https://richcareers.substack.com/p/an-engineer-passed-the-technical |
| design#t-pushback | "Don't list components. List decisions." | holds | https://dev.to/djinn/i-hired-aws-sas-for-5-years-now-that-ive-left-i-can-tell-you-the-truth-138o |
| design#t-pushback | One Amazon candidate reports a design round without a diagram | holds | https://www.aced.io/experiences/amazon-senior-solutions-architect-interview-c833dc |
| design#t-pushback | A recruiting lead calls a dogmatic candidate a warning sign | holds | https://review.firstround.com/so-you-want-to-hire-a-forward-deployed-engineer/ |
| design#t-graded | Qualtrics: missing requirements "significantly lowers your chances of passing" | holds | https://www.qualtrics.com/articles/qualtrics-life/tips-candidates-system-design-interview-qualtrics/ |
| design#t-graded | Qualtrics: "Anticipate various production failure scenarios" | holds | https://www.qualtrics.com/articles/qualtrics-life/tips-candidates-system-design-interview-qualtrics/ |
| design#t-graded | Palantir: "Deliver a functioning idea first, then expand it afterwards" | holds | https://www.palantir.com/careers/getting-hired/navigating-open-ended-questions/ |
| design#t-graded | Cassi: "tell a one-off from a missing platform feature, and scope a build honestly" | holds | https://github.com/cassi-home/pawtrack-integration-challenge |
| design#t-graded | OpenAI: "communicate your reasoning" | holds | https://openai.com/interview-guide/ |
| design#t-graded | WorkOS: "verification and communication" | holds | https://github.com/workos/se-live-interview |
| design#t-graded | Diagrid: "Future production considerations", with scale, resilience and security | holds | https://github.com/diagrid-labs/diagrid-solns-eng-take-home |
| design#t-graded | An Amazon candidate: the value did not come through | holds | https://www.aced.io/experiences/amazon-senior-forward-deployed-engineer-interview-ed3136 |
| design#t-graded | A Palantir candidate: too much background before the recommendation | holds | https://www.aced.io/experiences/palantir-deployment-strategist-interview-19071e |
| design#t-graded | GitLab interviewers write pros and cons and vote from Strong Yes to Strong No, without seeing the others | holds | https://handbook.gitlab.com/handbook/hiring/conducting-a-gitlab-interview/ |
| design#t-graded | A Databricks candidate: three rounds of yes, no strong yes, rejected | holds | https://www.fastprep.io/experience/databricks-forward-deployed-engineer-interviews-7-experiences-2iy56qg6in |
| design#t-graded | The Cresta recruiter: an unsure interviewer means no | holds | https://richcareers.substack.com/p/an-engineer-passed-the-technical |
| design#t-graded | Ramp: engineering is a bar to pass, then drive, care for customers and communication | holds | https://builders.ramp.com/post/forward-deployed-engineering |
| design#t-graded | Scale is on none of the four lists (GitLab, Algolia, WorkOS, Ramp) | holds | https://gitlab-com.gitlab.io/customer-success/solutions-architecture/sa-candidate-experience/panel_instructions/ |
| design#t-graded | Qualtrics, writing for software engineers, does grade scale | holds | https://www.qualtrics.com/articles/qualtrics-life/tips-candidates-system-design-interview-qualtrics/ |
| design#t-graded | Survey: demos 9.11 of 10 in importance | holds | https://www.brightdynamics.co.uk/wp-content/uploads/2023/05/Bright-Dynamics-global-PreSales-hiring-survey.pdf |
| design#t-graded | A candidate over-engineered and ran out of time (Blind post) | unclear | https://www.teamblind.com/post/lessons-learned-from-a-failed-anthropic-interview-and-what-role-ai-played-in-prep-nzwtuar1 |
| design#t-graded | Datadog: a sales talk to a technical panel, over time (PracHub, also in design#t-defense) | unclear | https://prachub.com/interview-experiences/datadog-solutions-engineer-interview-with-a-presentation-format-and-time-limit-mismatch-38596 |
| design#t-crm | Salesforce counts API calls over the last 24 hours | holds | https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/salesforce_app_limits_cheatsheet.pdf |
| design#t-crm | Enterprise Edition: 100,000 calls plus 1,000 per license; 35 licenses make 135,000 | holds | https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/salesforce_app_limits_cheatsheet.pdf |
| design#t-crm | Bulk API 2.0 is recommended above 2,000 records | holds | https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/salesforce_app_limits_cheatsheet.pdf |
| design#t-crm | 25 long requests at the same time | holds | https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/salesforce_app_limits_cheatsheet.pdf |
| design#t-crm | A batch call can answer 200 while single records failed | holds | https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/api_rest.pdf |
| design#t-crm | Up to 200 records in one collections call | holds | https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/api_rest.pdf |
| design#t-crm | Upsert creates a record when the external ID is not found | holds | https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/api_rest.pdf |
| design#t-crm | High-volume platform events are kept for 72 hours | holds | https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/integration_patterns_and_practices.pdf |
| design#t-crm | Six pattern names, from request and reply to data virtualization | holds | https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/integration_patterns_and_practices.pdf |
| design#t-crm | HubSpot: 100 contacts in one batch call | holds | https://developers.hubspot.com/docs/api-reference/latest/crm/objects/contacts/guide |
| design#t-crm | HubSpot: 110 requests in 10 seconds for marketplace apps | holds | https://developers.hubspot.com/docs/developer-tooling/platform/usage-guidelines |
| design#t-crm | 5 types of records each minute are 7,200 calls a day, about 5% of 135,000 | holds | own calculation |
| design#t-crm | Salesforce's guide starts with avoiding copies (also design/pattern why/w-copy) | unclear | https://architect.salesforce.com/docs/architect/decision-guides/guide/data-integration.html |
| design#t-sync | "Changed since" misses deleted records and changes that do not move the cursor | holds | https://docs.airbyte.com/platform/using-airbyte/core-concepts/sync-modes/incremental-append-deduped |
| design#t-sync | Loops, marks on own writes, and three conflict patterns | holds | https://docs.virtuous.org/crm/workflows/build-a-two-way-sync |
| design#t-sync | Microsoft Graph change tokens for directory objects last 7 days | holds | https://learn.microsoft.com/en-us/graph/delta-query-overview |
| design#t-sync | HubSpot's Salesforce sync has a rule for each field | holds | https://knowledge.hubspot.com/salesforce/map-hubspot-properties-to-salesforce-fields |
| design#t-sync | Outbox pattern: one transaction, a second process sends, repeats are possible | holds | https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html |
| design#t-sync | Salesforce keeps high-volume events for 72 hours | holds | https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/integration_patterns_and_practices.pdf |
| design#t-webhooks | Slack wants an answer in 3 seconds and tries 3 more times | holds | https://docs.slack.dev/apis/events-api/ |
| design#t-webhooks | Shopify: 5 seconds, up to 8 tries in 4 hours, then the subscription is removed | holds | https://shopify.dev/docs/apps/build/webhooks/troubleshooting-webhooks |
| design#t-webhooks | Shopify: do not rely on webhooks alone, run a comparison job | holds | https://shopify.dev/docs/apps/build/webhooks/best-practices |
| design#t-webhooks | HubSpot: 5 seconds, up to 10 tries over 24 hours | holds | https://developers.hubspot.com/docs/api-reference/latest/webhooks/guide |
| design#t-webhooks | Stripe tries for up to 3 days in live mode | holds | https://docs.stripe.com/webhooks |
| design#t-webhooks | Stripe does not promise the order of events | holds | https://docs.stripe.com/webhooks |
| design#t-webhooks | GitHub does not send again on its own; redelivery within 3 days | holds | https://docs.github.com/en/webhooks/using-webhooks/handling-failed-webhook-deliveries |
| design#t-webhooks | GitHub: redelivery works for the past 3 days | holds | https://docs.github.com/en/webhooks/testing-and-troubleshooting-webhooks/redelivering-webhooks |
| design#t-webhooks | Signatures: raw body, constant time, about 5 minutes; GitHub signs only the body | holds | https://cheatsheetseries.owasp.org/cheatsheets/Webhook_Security_Cheat_Sheet.html |
| design#t-webhooks | Store a large event and queue only a pointer: this is called a claim check | holds | https://learn.microsoft.com/en-us/azure/architecture/patterns/claim-check |
| design#t-webhooks | Salesforce names two cases against events | unclear | https://architect.salesforce.com/docs/architect/decision-guides/guide/event-driven.html |
| design#t-reconcile | AWS Entity Resolution matches by rules, by machine learning or through a data provider | holds | https://docs.aws.amazon.com/entityresolution/latest/userguide/what-is-service.html |
| design#t-reconcile | AWS DMS can compare rows after a move | holds | https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Validating.html |
| design#t-tenants | AWS uses the names silo, pool and bridge | holds | https://docs.aws.amazon.com/wellarchitected/latest/saas-lens/silo-pool-and-bridge-models.html |
| design#t-tenants | A signed-in and authorized user can still reach another tenant's data | holds | https://docs.aws.amazon.com/whitepapers/latest/saas-architecture-fundamentals/tenant-isolation.html |
| design#t-tenants | PostgreSQL row security: default deny; owners, superusers and BYPASSRLS skip it | holds | https://www.postgresql.org/docs/current/ddl-rowsecurity.html |
| design#t-tenants | OWASP: a tenant ID from the client is untrusted; set it from verified data; fail closed | holds | https://cheatsheetseries.owasp.org/cheatsheets/Multi_Tenant_Security_Cheat_Sheet.html |
| design#t-tenants | Set the tenant again in each transaction because of pooled connections | holds | https://cheatsheetseries.owasp.org/cheatsheets/Multi_Tenant_Security_Cheat_Sheet.html |
| design#t-security | AWS secures the cloud, the customer secures what is in it | holds | https://aws.amazon.com/compliance/shared-responsibility-model/ |
| design#t-security | SOC reports are independent third-party examination reports | holds | https://aws.amazon.com/compliance/soc-faqs/ |
| design#t-security | SOC 2: Type 2 covers a period, Type 1 one date | holds | https://learn.microsoft.com/en-us/compliance/regulatory/offering-soc-2 |
| design#t-security | There is no HIPAA certification for a cloud provider; a BAA is needed | holds | https://aws.amazon.com/compliance/hipaa-compliance/ |
| design#t-security | FedRAMP is a program "to assess and authorize cloud services for agencies" | outdated (see findings) | https://www.fedramp.gov/2026/agencies/use/ |
| design#t-queue | An SNS topic can send a copy to a queue for each team | holds | https://docs.aws.amazon.com/sns/latest/dg/welcome.html |
| design#t-queue | Kafka keeps events 7 days by default | holds | https://github.com/apache/kafka/blob/trunk/config/server.properties |
| design#t-queue | Kafka: same key, same partition, read in the order written | holds | https://github.com/apache/kafka/blob/trunk/docs/getting-started/introduction.md |
| design#t-queue | SQS: 4 days by default, 14 at most, messages up to 1 MiB | holds | https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/quotas-messages.html |
| design#t-queue | SQS FIFO: 300 calls a second for each action, 3,000 messages in batches; more in high throughput mode | holds | https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/quotas-messages.html |
| design#t-queue | SQS hides a message for 30 seconds by default, 12 hours at most | holds | https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-visibility-timeout.html |
| design#t-queue | A standard queue can deliver twice and out of order | holds | https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/standard-queues.html |
| design#t-queue | A FIFO queue keeps the order within a message group | holds | https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/FIFO-queues-understanding-logic.html |
| design#t-queue | A FIFO queue ignores a second send for 5 minutes | holds | https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/FIFO-queues-exactly-once-processing.html |
| design#t-queue | An hour at 50 a second is 180,000 messages; at 80 a second it takes 100 minutes | holds | own calculation |
| design#t-queue | To clear an hour within the next hour you need twice the capacity | holds | https://aws.amazon.com/builders-library/avoiding-insurmountable-queue-backlogs/ |
| design#t-queue | Amazon describes moving an old backlog aside | holds | https://aws.amazon.com/builders-library/avoiding-insurmountable-queue-backlogs/ |
| design#t-queue | On a standard queue a message keeps its old age in the dead-letter queue | holds | https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-dead-letter-queues.html |
| design#t-queue | The age metric leaves out messages received three times or more | holds | https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-available-cloudwatch-metrics.html |
| design#t-queue | Other queues give a message to another worker when the connection is gone (RabbitMQ) | holds | https://www.rabbitmq.com/docs/confirms |
| design#t-idempotency | The SQL with ON CONFLICT DO NOTHING adds one row, and none the second time | holds | run in Python 3 or sqlite3 |
| design#t-idempotency | Stripe API v1: first result kept (also a 500), 255 characters, removed after 24 hours, other values give an error | holds | https://docs.stripe.com/api/idempotent_requests |
| design#t-idempotency | After a 500 from Stripe, look up what happened first | holds | https://docs.stripe.com/error-low-level |
| design#t-idempotency | GET, PUT and DELETE are idempotent, POST is not | holds | https://www.rfc-editor.org/rfc/rfc9110 |
| design#t-idempotency | Amazon: caller sends the ID, saved with the change, a late repeat gets an equivalent answer | holds | https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/ |
| design#t-idempotency | A Gusto posting names idempotency | holds | https://job-boards.greenhouse.io/gusto/jobs/8248374 |
| design#t-retries | Some APIs send 403 when a limit is used up (GitHub) | holds | https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api |
| design#t-retries | 429 means too many requests, and may carry Retry-After | holds | https://www.rfc-editor.org/rfc/rfc6585 |
| design#t-retries | Three layers with three tries are 27 calls; the listed waits end after 123 seconds | holds | own calculation |
| design#t-retries | Amazon: five layers with three tries give 243 times the load | holds | https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/ |
| design#t-retries | Google: 3 tries for a request, 10% for a client, about 1.1 times the load | holds | https://sre.google/sre-book/handling-overload/ |
| design#t-retries | AWS Lambda tries a failed asynchronous call twice more | holds | https://docs.aws.amazon.com/lambda/latest/dg/invocation-async-error-handling.html |
| design#t-retries | Circuit breaker: closed, open, half-open | holds | https://learn.microsoft.com/en-us/azure/architecture/patterns/circuit-breaker |
| design#t-retries | Retry-After is a number of seconds or a date | holds | https://www.rfc-editor.org/rfc/rfc9110 |
| design#t-retries | 401: the sign-in is missing or no longer valid | holds | https://www.rfc-editor.org/rfc/rfc9110 |
| design#t-retries | 403: understood, but refused | holds | https://www.rfc-editor.org/rfc/rfc9110 |
| design#t-retries | 409: a conflict with the current state | holds | https://www.rfc-editor.org/rfc/rfc9110 |
| design#t-retries | 422: understood, but the content can not be processed | holds | https://www.rfc-editor.org/rfc/rfc9110 |
| design#t-retries | 503: overload or maintenance, may carry Retry-After | holds | https://www.rfc-editor.org/rfc/rfc9110 |
| design#t-rag | Text can leak through a link or a picture after prompt injection | holds | https://genai.owasp.org/llmrisk/llm01-prompt-injection/ |
| design#t-rag | Anthropic (2024): under about 200,000 tokens, send it all | holds | https://www.anthropic.com/research/contextual-retrieval |
| design#t-rag | Missed passages: 5.7%, then 2.9%, then 1.9% | holds | https://www.anthropic.com/research/contextual-retrieval |
| design#t-rag | Twenty passages worked better than five or ten | holds | https://www.anthropic.com/research/contextual-retrieval |
| design#t-rag | 200,000 tokens are about 220 pages of 500 words on a current model | holds | own calculation |
| design#t-rag | Most current Claude models accept 1 million tokens | holds | https://platform.claude.com/docs/en/models/overview |
| design#t-rag | Microsoft suggests starting with 512 tokens and 25% overlap | holds | https://learn.microsoft.com/en-us/azure/search/vector-search-how-to-chunk-documents |
| design#t-rag | For some sources the index keeps a copy of the permissions, so a change waits for a new run | holds | https://learn.microsoft.com/en-us/azure/search/search-document-level-access-overview |
| design#t-rag | The product is called Azure AI Search | outdated (see findings) | https://learn.microsoft.com/en-us/azure/search/whats-new |
| design#t-rag | Microsoft's example: groundedness 0.9, correctness 0.4 | holds | https://learn.microsoft.com/en-us/azure/architecture/ai-ml/guide/rag/rag-llm-evaluation-phase |
| design#t-rag | Algolia's exercise is about a search that shows a list | holds | https://github.com/algolia/solutions-hiring-assignment |
| design#t-rag | OWASP lists leaks between tenants in a shared vector store | holds | https://genai.owasp.org/llmrisk/llm082025-vector-and-embedding-weaknesses/ |
| design#t-rag | 500,000 tokens cost $1, about 5 cents from the cache; 20 passages of 500 tokens cost 2 cents | holds | https://platform.claude.com/docs/en/build-with-claude/prompt-caching |
| design#t-agents | Anthropic: find the simplest solution, add complexity only when needed | holds | https://www.anthropic.com/engineering/building-effective-agents |
| design#t-agents | Anthropic's words on workflows and agents (two quotes) | holds | https://www.anthropic.com/engineering/building-effective-agents |
| design#t-agents | Microsoft: one agent with tools is "often the right default for enterprise use cases"; set iteration limits | holds | https://learn.microsoft.com/en-us/azure/architecture/ai-ml/guide/ai-agent-design-patterns |
| design#t-agents | Agents use about 4 times the tokens of a chat, several agents about 15 times | holds | https://www.anthropic.com/engineering/multi-agent-research-system |
| design#t-agents | strict: true makes tool calls follow the schema | holds | https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview |
| design#t-agents | MCP is an open standard for connecting AI applications to other systems | holds | https://modelcontextprotocol.io/docs/getting-started/intro |
| design#t-agents | Authorization in MCP is optional | holds | https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization |
| design#t-agents | 0.95 to the power of 10 is 0.60; 0.99 to the power of 10 is 0.90 | holds | own calculation |
| design#t-guardrails | OWASP: too much functionality, permissions and autonomy; approval and rate limits help | holds | https://genai.owasp.org/llmrisk/llm062025-excessive-agency/ |
| design#t-guardrails | OWASP quote on authorization in downstream systems | holds | https://genai.owasp.org/llmrisk/llm062025-excessive-agency/ |
| design#t-guardrails | Prompt injection can hide in a page or a file | holds | https://genai.owasp.org/llmrisk/llm01-prompt-injection/ |
| design#t-guardrails | OWASP calls it denial of wallet; quotas and limits help | holds | https://genai.owasp.org/llmrisk/llm102025-unbounded-consumption/ |
| design#t-guardrails | 2,000 x 3 minutes = 100 hours; no error in 30 allows up to 10%, in 300 about 1% | holds | own calculation |
| design#t-guardrails | One prep site describes the same launch ladder | holds | https://fdeprep.dev/blog/agentic-system-design-interview |
| design#t-aieval | "20-50 simple tasks drawn from real failures is a great start" | holds | https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents |
| design#t-aieval | The outcome is whether the flight booking exists in the database | holds | https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents |
| design#t-aieval | 75% for one try gives 42% for three in a row | holds | https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents |
| design#t-aieval | Two kinds of tests: hard ones to improve, old ones to protect | holds | https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents |
| design#t-aieval | OpenAI lists "vibe-based evals" as an anti-pattern | holds | https://developers.openai.com/api/docs/guides/evaluation-best-practices |
| design#t-aieval | Score the search and the answer on their own | holds | https://learn.microsoft.com/en-us/azure/architecture/ai-ml/guide/rag/rag-llm-evaluation-phase |
| design#t-aieval | OpenAI's forward deployed engineers build evaluations to see if a solution works | holds | https://newsletter.eng-leadership.com/p/inside-openais-forward-deployed-engineer |
| design#t-app | RDS with one standby switches in 60 to 120 seconds, longer after a large transaction | holds | https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.MultiAZ.Failover.html |
| design#t-app | RDS with two readable standbys needs less than 35 seconds | holds | https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/multi-az-db-clusters-concepts-failover.html |
| design#t-app | Static stability: enough servers in the other zones before the failure | holds | https://docs.aws.amazon.com/wellarchitected/latest/framework/rel11-bp05.html |
| design#t-app | Target tracking: a metric and a target value, new servers need time to warm up | holds | https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-scaling-target-tracking.html |
| design#t-app | Spread a popular key over several keys and add them up | holds | https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/bp-partition-key-sharding.html |
| design#t-app | DynamoDB: 1,000 writes a second for one partition with items up to 1 KB | holds | https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/bp-partition-key-design.html |
| design#t-app | A presigned link lasts up to 7 days, or until the credentials expire | holds | https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-presigned-url.html |
| design#t-app | Multipart upload: up to 10,000 parts, a failed part is sent again alone | holds | https://docs.aws.amazon.com/AmazonS3/latest/userguide/mpuoverview.html |
| design#t-app | 99.99% allows 52 minutes a year; three in a row give 99.97% | holds | https://docs.aws.amazon.com/wellarchitected/latest/framework/rel-availability-and-recovery-objectives.html |
| design#t-app | A read replica follows a little behind | holds | https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ReadRepl.html |
| design#t-app | 1,250 a second at 65 for each server is twenty servers | holds | own calculation |
| design#t-debug | Google's golden signals: latency, traffic, errors, saturation | holds | https://sre.google/sre-book/monitoring-distributed-systems/ |
| design#t-debug | Google separates symptoms from causes | holds | https://sre.google/sre-book/monitoring-distributed-systems/ |
| design#t-debug | A trace is the path of one request through all parts | holds | https://opentelemetry.io/docs/concepts/signals/traces/ |
| design#t-debug | Google's order: report, triage, examine, diagnose, test, cure; stop the damage first | holds | https://sre.google/sre-book/effective-troubleshooting/ |
| design#t-debug | Eight steps need three looks; 99 fast and one slow request average about 200 ms | holds | own calculation |
| design#t-debug | A post about a Google interview names agents that get stuck (Blind post) | unclear | https://www.teamblind.com/post/tvnq1sl4 |
| design#t-golive | Canary: partial and time-limited release plus a judgment; 5% x 20% = 1% | holds | https://sre.google/workbook/canarying-releases/ |
| design#t-golive | Blue/green: two equal environments, traffic moves over and back | holds | https://docs.aws.amazon.com/whitepapers/latest/blue-green-deployments/introduction.html |
| design#t-golive | AWS: plan before the change how to return to a known good state | holds | https://docs.aws.amazon.com/wellarchitected/latest/framework/ops04-bp02.html |
| design#t-golive | A runbook is a written process for one result | holds | https://docs.aws.amazon.com/wellarchitected/latest/framework/ops05-bp01.html |
| design#t-golive | An SLO is a target, an SLA is a contract with consequences | holds | https://sre.google/sre-book/service-level-objectives/ |
| design#t-golive | 1 in 10 shows up among 12 people with 72%, among 30 with 96% | holds | own calculation |
| design#t-productize | "See the topic One system, many customers in this guide" | wrong (contradiction, see findings) | the text itself: no topic has this title, design#t-tenants is "Many customers, one product" |
| design#t-defense | Algolia: 20 to 25 minutes for the debrief, a 45-minute customer call | holds | https://github.com/algolia/solutions-hiring-assignment/blob/master/interview-next-steps.md |
| design#t-defense | Algolia: "challenge some of your choices" | holds | https://github.com/algolia/solutions-hiring-assignment/blob/master/interview-next-steps.md |
| design#t-defense | Algolia welcomes AI tools if you can explain every setting | holds | https://github.com/algolia/solutions-hiring-assignment |
| design#t-defense | Diagrid: demo of 20 to 30 minutes, what it grades, extra credit | holds | https://github.com/diagrid-labs/diagrid-solns-eng-take-home |
| design#t-defense | GitLab panel: 60 to 90 minutes (the linked page says 60, the page above it says 90) | holds | https://gitlab-com.gitlab.io/customer-success/solutions-architecture/sa-candidate-experience/ |
| design#t-defense | Cognition candidate: "all the why questions" | holds | https://www.aced.io/experiences/cognition-ai-forward-deployed-engineer-interview-0f2ca2 |
| design#t-defense | OpenAI candidate: explaining decisions and tying them to customer needs counted | holds | https://www.aced.io/experiences/openai-forward-deployed-engineer-interview-0b9c09 |
| design#t-defense | Twenty minutes at 140 words a minute are 2,800 words | holds | own calculation |
| design#t-defense | Palantir candidate: too much context before the recommendation | holds | https://www.aced.io/experiences/palantir-deployment-strategist-interview-19071e |
| design#t-verify | The HTTP standard allows 404 to hide that something exists | holds | https://www.rfc-editor.org/rfc/rfc9110 |
| design#t-verify | WorkOS welcomes AI tools in its exercise | holds | https://github.com/workos/se-live-interview |
| design#t-verify | Ambit: clean data is not the same as complete data | holds | https://github.com/Ambit-RD/ambit-implementation-case-study |
| design#t-verify | Anthropic: no AI in take-homes and live interviews unless they say so | holds | https://www.anthropic.com/candidate-ai-guidance |
| design#t-files | AWS Transfer Family: SFTP, FTPS, FTP and AS2, into S3 or EFS | holds | https://docs.aws.amazon.com/transfer/latest/userguide/what-is-aws-transfer-family.html |
| design#t-files | Microsoft Entra: above the limit an admin must approve deletions | holds | https://learn.microsoft.com/en-us/entra/identity/app-provisioning/accidental-deletions |
| design#t-files | A spreadsheet drops leading zeros and rounds long numbers | holds | https://support.microsoft.com/en-us/excel/keeping-leading-zeros-and-large-numbers |
| design#t-apidesign | Google: page size optional, fewer results allowed, opaque page token | holds | https://google.aip.dev/158 |
| design#t-apidesign | Stripe lists: 10 by default, 100 at most, starting_after and ending_before | holds | https://docs.stripe.com/api/pagination |
| design#t-apidesign | GitHub supports the old REST version for at least 24 months | holds | https://docs.github.com/en/rest/about-the-rest-api/api-versions |
| design#t-apidesign | Stripe: monthly versions without breaking changes, two major ones a year | holds | https://docs.stripe.com/api/versioning |
| design#t-apidesign | Google has a standard shape for long operations | holds | https://google.aip.dev/151 |
| design#t-apidesign | With GraphQL the client asks for exactly what it needs | holds | https://graphql.org/ |
| design#t-signin | OpenID Connect sits on OAuth 2.0 and adds identity as a signed token | holds | https://openid.net/developers/how-connect-works/ |
| design#t-signin | OWASP: deny by default, check permissions on every request | holds | https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html |
| design#t-signin | Argon2id first, scrypt second, bcrypt for older systems, no SHA-256 | holds | https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html |
| design#t-signin | NIST: 15 characters alone, 8 with a second factor, no symbol rules, no change by date, a blocklist | holds | https://pages.nist.gov/800-63-4/sp800-63b.html |
| design#t-signin | Session: ID in a cookie with HttpOnly, Secure and SameSite, new ID after sign-in | holds | https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html |
| design#t-signin | Reset link: same answer for all, works once, ends soon | holds | https://cheatsheetseries.owasp.org/cheatsheets/Forgot_Password_Cheat_Sheet.html |
| design#t-signin | OWASP calls a second factor the best defense against stolen password lists | holds | https://cheatsheetseries.owasp.org/cheatsheets/Credential_Stuffing_Prevention_Cheat_Sheet.html |
| design#t-signin | SCIM creates, changes and switches off accounts in many apps | holds | https://developer.okta.com/docs/concepts/scim/ |
| design#t-network | PrivateLink needs no internet gateway, NAT device, public IP or VPN | holds | https://docs.aws.amazon.com/vpc/latest/privatelink/what-is-privatelink.html |
| design#t-network | Amazon Bedrock can be reached through PrivateLink | holds | https://docs.aws.amazon.com/bedrock/latest/userguide/vpc-interface-endpoints.html |
| design#t-network | External ID: made by you, not secret, different for each customer, test with and without it | holds | https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_common-scenarios_third-party.html |
| design#t-ratelimits | Stripe: 100 a second for a live account, 25 for most endpoints | holds | https://docs.stripe.com/rate-limits |
| design#t-ratelimits | Anthropic: 60 requests a minute may be enforced as 1 a second | holds | https://platform.claude.com/docs/en/api/rate-limits |
| design#t-ratelimits | Claude API: tier spending cap gives 429, a lower limit of your own gives 400 | holds | https://platform.claude.com/docs/en/api/rate-limits |
| design#t-ratelimits | Microsoft Graph keeps counting calls while you are slowed down | holds | https://learn.microsoft.com/en-us/graph/throttling |
| design#t-ratelimits | Claude batches: 100,000 requests, half price, most within an hour, ends after 24 hours | holds | https://platform.claude.com/docs/en/build-with-claude/batch-processing |
| design#t-ratelimits | 50,000 records / 100 / 10 a second = 50 seconds | holds | own calculation |
| design#t-ratelimits | A Celonis posting names rate limits and loading only changes | holds | https://job-boards.greenhouse.io/celonis/jobs/8037540003?gh_jid=8037540003 |
| design#t-ratelimits | HubSpot: 110 requests in 10 seconds for marketplace apps | holds | https://developers.hubspot.com/docs/developer-tooling/platform/usage-guidelines |
| design#t-ratelimits | Salesforce counts over 24 hours and for all tools together | holds | https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/salesforce_app_limits_cheatsheet.pdf |
| design#t-ratelimits | Token bucket: each call takes a token, a full bucket allows a burst | holds | https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-request-throttling.html |
| design#t-cache | Cache-aside: update the source first, then remove the copy | holds | https://learn.microsoft.com/en-us/azure/architecture/patterns/cache-aside |
| design#t-cache | A cache miss takes three trips | holds | https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/Strategies.html |
| design#t-cache | Soft and hard expiry; keep "not found" too | holds | https://aws.amazon.com/builders-library/caching-challenges-and-strategies/ |
| design#t-cache | Claude prompt cache: 5 minutes, write 1.25x, read a tenth or less, 1 hour at 2x | holds | https://platform.claude.com/docs/en/build-with-claude/prompt-caching |
| design#t-cache | If the cache answered 90%, the source gets ten times its load without it | holds | own calculation |
| design#t-batch | Airflow: same result on each run, no plain insert, a fixed slice of data | holds | https://airflow.apache.org/docs/apache-airflow/stable/best-practices.html |
| design#t-batch | Fivetran syncs every 6 hours by default | holds | https://fivetran.com/docs/core-concepts/syncoverview |
| design#t-batch | Snowpipe usually loads within a minute, without a guarantee | holds | https://docs.snowflake.com/en/user-guide/data-load-snowpipe-intro |
| design#t-batch | Snowpipe Streaming can show rows after 5 seconds at best | holds | https://docs.snowflake.com/en/user-guide/snowpipe-streaming/data-load-snowpipe-streaming-overview |
| design#t-batch | 720, 180 and 30 hours a month | holds | own calculation |
| design#t-batch | A watermark says how long late data is still accepted, and old state is then dropped | holds | https://spark.apache.org/docs/latest/streaming/apis-on-dataframes-and-datasets.html |
| design#t-basics | NoSQL: design the table for questions you know | holds | https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/bp-general-nosql-design.html |
| design#t-basics | Object, block and file storage | holds | https://docs.aws.amazon.com/decision-guides/latest/storage-on-aws-how-to-choose/choosing-aws-storage-service.html |
| design#t-basics | A load balancer sends requests only to healthy servers | holds | https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/how-elastic-load-balancing-works.html |
| design#t-basics | PostgreSQL's usual setting lets two transactions read the same old number | holds | https://www.postgresql.org/docs/current/transaction-iso.html |
| design#t-basics | DynamoDB has conditional writes | holds | https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/WorkingWithItems.html |
| design#t-basics | A security group remembers connections, a network ACL does not | holds | https://docs.aws.amazon.com/vpc/latest/userguide/infrastructure-security.html |
| design#t-basics | 18,000 bookings a day are one every 4.8 seconds; one update keeps a class at 20 | holds | run in Python 3 or sqlite3 |
| design#t-basics | A CDN keeps copies near the users | holds | https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Introduction.html |
| design#t-basics | A read replica can be a little behind | holds | https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ReadRepl.html |
| design#t-basics | TCP delivers everything in order | holds | https://www.rfc-editor.org/rfc/rfc9293 |
| design#t-basics | UDP skips that | holds | https://www.rfc-editor.org/rfc/rfc768 |
| design#t-modelcost | Opus 5.6 $4 and $20, Sonnet 5.6 $2 and $10, Haiku 5.5 from $0.10 and $0.50 | holds | https://platform.claude.com/docs/en/models/overview |
| design#t-modelcost | Haiku is 20 times cheaper than Sonnet for short prompts; output costs five times the input | holds | https://platform.claude.com/docs/en/about-claude/pricing |
| design#t-modelcost | Batch: half price, up to 100,000 requests, most within an hour, ends after 24 hours | holds | https://platform.claude.com/docs/en/build-with-claude/batch-processing |
| design#t-modelcost | Thinking tokens count as output | holds | https://platform.claude.com/docs/en/build-with-claude/thinking/pricing |
| design#t-modelcost | Claude limits requests, input tokens and output tokens per minute | holds | https://platform.claude.com/docs/en/api/rate-limits |
| design#t-clouds | Load balancer: ELB; Load Balancer, Application Gateway, Front Door; Cloud Load Balancing | holds | https://docs.cloud.google.com/docs/get-started/aws-azure-gcp-service-comparison |
| design#t-clouds | CDN: CloudFront, Front Door, Cloud CDN | holds | https://docs.cloud.google.com/docs/get-started/aws-azure-gcp-service-comparison |
| design#t-clouds | Files: S3, Blob Storage, Cloud Storage | holds | https://docs.cloud.google.com/docs/get-started/aws-azure-gcp-service-comparison |
| design#t-clouds | SQL: RDS and Aurora; SQL Database and Database for PostgreSQL; Cloud SQL | holds | https://docs.cloud.google.com/docs/get-started/aws-azure-gcp-service-comparison |
| design#t-clouds | Documents: DynamoDB, Cosmos DB, Firestore | holds | https://docs.cloud.google.com/docs/get-started/aws-azure-gcp-service-comparison |
| design#t-clouds | Queues: SQS, SNS, EventBridge; Service Bus, Queue Storage; Pub/Sub, Cloud Tasks | holds | https://docs.cloud.google.com/docs/get-started/aws-azure-gcp-service-comparison |
| design#t-clouds | Functions: Lambda, Azure Functions, Cloud Run functions | holds | https://docs.cloud.google.com/docs/get-started/aws-azure-gcp-service-comparison |
| design#t-clouds | Containers: Fargate, Container Apps, Cloud Run | holds | https://docs.cloud.google.com/docs/get-started/aws-azure-gcp-service-comparison |
| design#t-clouds | Sign-in for users: Cognito, Entra External ID, Identity Platform | holds | https://docs.cloud.google.com/docs/get-started/aws-azure-gcp-service-comparison |
| design#t-clouds | Secrets: Secrets Manager, Key Vault, Secret Manager | holds | https://docs.cloud.google.com/docs/get-started/aws-azure-gcp-service-comparison |
| design#t-clouds | Numbers and logs at Google Cloud: Cloud Monitoring only | wrong (misleading, see findings) | https://docs.cloud.google.com/docs/get-started/aws-azure-gcp-service-comparison |
| design#t-clouds | Models by API: Bedrock, Foundry, Model Garden | holds | https://docs.cloud.google.com/docs/get-started/aws-azure-gcp-service-comparison |
| design#t-recovery | Four ways with their ranges for data loss and downtime | holds | https://docs.aws.amazon.com/wellarchitected/latest/framework/rel13-bp02.html |
| design#t-recovery | RDS backups can go back to about the last 5 minutes | holds | https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PIT.html |
| design#t-recovery | A pilot light can't answer requests until you act, a warm standby can | holds | https://docs.aws.amazon.com/wellarchitected/latest/framework/rel13-bp02.html |
| design#t-recovery | Quote: replication copies corruption and deletion too | holds | https://docs.aws.amazon.com/wellarchitected/latest/framework/rel13-bp02.html |
| design#t-recovery | RPO is about data, RTO is about time | holds | https://docs.aws.amazon.com/wellarchitected/latest/framework/rel13-bp01.html |
| design#t-recovery | RDS copies each write to the standby at once (synchronous) | holds | https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.MultiAZSingleStandby.html |
| design#t-migrate | AWS lists seven strategies and advises against refactoring in a large migration | holds | https://docs.aws.amazon.com/prescriptive-guidance/latest/large-migration-guide/migration-strategies.html |
| design#t-migrate | Strangler fig: take out one feature after the other | holds | https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/strangler-fig.html |
| design#t-migrate | AWS DMS is not real time, the delay can reach several minutes or more | holds | https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Task.CDC.html |
| design#t-migrate | DMS can't check a table without a primary key or unique index | holds | https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Validating.html |
| design#t-datamodel | A partial unique index allows one open loan for each tool | holds | https://www.postgresql.org/docs/current/indexes-partial.html |
| design#t-datamodel | At the usual setting two transactions can read the same old value | holds | https://www.postgresql.org/docs/current/transaction-iso.html |
| design#t-datamodel | An index on two columns helps most when the first column is in the question | holds | https://www.postgresql.org/docs/current/indexes-multicolumn.html |
| design#t-datamodel | One open loan for each tool, as a unique index over a part of the rows | holds | https://www.postgresql.org/docs/current/indexes-partial.html |
| design#t-pipeline | Databricks: bronze, silver, gold, called the medallion architecture | holds | https://docs.databricks.com/aws/en/lakehouse/medallion |
| design#t-pipeline | Kimball: the grain is "a binding contract on the design" | holds | https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/grain/ |
| design#t-pipeline | dbt has four tests: unique, not_null, accepted_values, relationships | holds | https://docs.getdbt.com/docs/build/data-tests |
| design#t-pipeline | A join of one order with two payments doubles the total | holds | run in Python 3 or sqlite3 |
| design#t-pipeline | Airflow: no plain insert in a task that may run again, a fixed slice of data | holds | https://airflow.apache.org/docs/apache-airflow/stable/best-practices.html |
| design/pattern vague/v-ai-support | Simplest solution first, no agent that changes orders | holds | https://www.anthropic.com/engineering/building-effective-agents |
| design/pattern vague/v-one-view | AWS Entity Resolution matches records of the same customer | holds | https://docs.aws.amazon.com/entityresolution/latest/userguide/what-is-service.html |
| design/pattern vague/v-trust | Tests such as unique and not_null run on the tables | holds | https://docs.getdbt.com/docs/build/data-tests |
| design/pattern vague/v-connect | One rule for each field when two systems share a record | holds | https://knowledge.hubspot.com/salesforce/map-hubspot-properties-to-salesforce-fields |
| design/pattern breaks/b-api-down | 50 orders an hour for two hours are about 100 | holds | own calculation |
| design/pattern breaks/b-twice | Some senders make two events for one change (Stripe) | holds | https://docs.stripe.com/webhooks |
| design/pattern breaks/b-order | Events do not always come in order | holds | https://docs.stripe.com/webhooks |
| design/pattern breaks/b-crash | A queue only hides a message for some time, then it appears again | holds | https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-visibility-timeout.html |
| design/pattern breaks/b-crash | After five failed tries the message goes to the dead-letter queue, if you set it so | holds | https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-dead-letter-queues.html |
| design/pattern breaks/b-crash | The same key gives back the first result, and keys may be gone after a day | holds | https://docs.stripe.com/api/idempotent_requests |
| design/pattern breaks/b-key | A queue keeps messages longer than a weekend: 4 days by default, 14 at most | holds | https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/quotas-messages.html |
| design/pattern breaks/b-key | An expired key gives a 401 | holds | https://www.rfc-editor.org/rfc/rfc9110 |
| design/pattern breaks/b-silent | Alert when a job has not succeeded recently | holds | https://prometheus.io/docs/practices/alerting/ |
| design/pattern breaks/b-ai-wrong | Look at the search and the answer on their own | holds | https://learn.microsoft.com/en-us/azure/architecture/ai-ml/guide/rag/rag-llm-evaluation-phase |
| design/pattern breaks/b-flood | Amazon SQS has fair queues for many tenants | holds | https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-fair-queues.html |
| design/pattern why/w-poll | 400 hotels every five minutes are 115,200 calls a day; one call a minute is 1,440 | holds | own calculation |
| design/pattern why/w-onedb | The owner of a table skips the row rules, so the app must not use that account | holds | https://www.postgresql.org/docs/current/ddl-rowsecurity.html |
| design/pattern why/w-onedb | Set the customer again for each transaction | holds | https://cheatsheetseries.owasp.org/cheatsheets/Multi_Tenant_Security_Cheat_Sheet.html |
| design/pattern why/w-finetune | Training is for style and format, and does not replace search for facts that change | holds | https://learn.microsoft.com/en-us/azure/foundry/fine-tuning/overview |
| design/pattern why/w-copy | The daily limit is shared by all tools | holds | https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/salesforce_app_limits_cheatsheet.pdf |
| design/pattern why/w-copy | Salesforce gives the same advice: no copy without a good reason (also design/pattern why/w-buy) | unclear | https://architect.salesforce.com/docs/architect/decision-guides/guide/data-integration.html |
| design/pattern why/w-human | A person approves actions with high impact | holds | https://genai.owasp.org/llmrisk/llm062025-excessive-agency/ |
| design/pattern why/w-small | A working idea first, then more | holds | https://www.palantir.com/careers/getting-hired/navigating-open-ended-questions/ |
| design/pattern change/c-100x | 200,000 orders a day, twenty a second at noon, ten workers, one call for 100 every five seconds | holds | own calculation |
| design/pattern change/c-health | Vendors that touch health data need an agreement | holds | https://aws.amazon.com/compliance/hipaa-compliance/ |
| design/pattern change/c-bothsides | Latest wins, one owner for each field, or one side in charge; and a guard against loops | holds | https://docs.virtuous.org/crm/workflows/build-a-two-way-sync |
| design/pattern change/c-budget | Only a backup in the second region: back after hours, and some data is lost | holds | https://docs.aws.amazon.com/wellarchitected/latest/framework/rel13-bp02.html |
| se/idea 1 | Working code after 30 minutes and still a no, because questions were missing | holds | https://richcareers.substack.com/p/an-engineer-passed-the-technical |
| se/idea 2 | About 71% of the managers call a demo exercise a strong or good sign (read from the chart on page 7) | holds | https://www.brightdynamics.co.uk/wp-content/uploads/2023/05/Bright-Dynamics-global-PreSales-hiring-survey.pdf |
| se/idea 2 | Eightfold: people with flawless interviews often failed the presentation | holds | https://www.presalescollective.com/content/2022-pslc-symposium-hiring-101-102-disrupting-the-pipeline-how-to-source-and-retain-amazing-candidates |
| se/idea 3 | A forward deployed engineer works inside the customer and writes production code | holds | https://review.firstround.com/so-you-want-to-hire-a-forward-deployed-engineer/ |
| se/idea 3 | The work is "mostly after" the sale. First Round describes both, before and after. The rest is the owner's own research | unclear | https://review.firstround.com/so-you-want-to-hire-a-forward-deployed-engineer/ |
| se/idea 4 | OpenAI: formats differ by team | holds | https://openai.com/interview-guide/ |
| se/idea 6 | AWS asks for metrics or data in answers | holds | https://aws.amazon.com/careers/how-we-hire/ |
| se/idea 8 | Bluffing is worse than a gap | holds | https://www.kore1.com/sales-engineer-interview-questions/ |
| se/idea 9 | Eightfold: refusing the practice run is a red flag | holds | https://www.presalescollective.com/content/2022-pslc-symposium-hiring-101-102-disrupting-the-pipeline-how-to-source-and-retain-amazing-candidates |
| se/idea 9 | One scorecard calls coachability the best single predictor | holds | https://leadingpresales.com/blog/presales-hiring-scorecard |
| se/idea 11 | Palantir: a working idea first, more afterwards | holds | https://www.palantir.com/careers/getting-hired/navigating-open-ended-questions/ |
| se/idea 12 | Demo panels play a technical evaluator, a buyer and a skeptic | holds | https://www.quotacrushersagency.com/post/sales-engineer-hiring-guide/ |
| se/idea 13 | Stripe presses hard on "why" | holds | https://www.aced.io/experiences/stripe-forward-deployed-engineer-interview-5498d0 |
| se/idea 13 | Palantir presses hard on "why" (this report shows it; the linked list page does not) | holds | https://www.aced.io/experiences/palantir-forward-deployed-engineer-interview-6248d6 |
| se/idea 14 | Palantir: behavioral questions sit inside the technical rounds | holds | https://www.aced.io/guides/palantir-forward-deployed-engineer-interview |
| se/idea 14 | A former AWS architect: three of five rounds are behavioral | holds | https://sabootcamp.kit.com/posts/the-aws-interview-process-changed-in-2026-here-is-what-nobody-is-telling-you |
| se/idea 15 | Pilot: two to four weeks, three or four written tests, one judge, a decision date | holds | https://www.kore1.com/sales-engineer-interview-questions/ |
| se/idea 16 | Google allows no AI tools in interviews | holds | https://www.google.com/about/careers/applications/how-we-hire/ |
| se/idea 16 | Snowflake allows no AI live, at home or in form answers unless it says so | holds | https://careers.snowflake.com/us/en/blogarticle/ai-cheat-sheet-how-and-when-to-use-ai-in-your-snowflake-interview |
| se/idea 16 | Sierra wants its software engineers to use AI tools | holds | https://sierra.ai/blog/the-ai-native-interview |
| se/idea 19 | Ask for the split of base and variable pay and how many reached it | holds | https://www.presalescollective.com/content/what-to-know-about-compensation-plans |
| se/symptom 3 | PostHog does not care what you demo | holds | https://posthog.com/handbook/people/hiring-process/sales-cs-hiring |
| se/symptom 7 | Asking about size, budget and what exists beats a list of products | holds | https://dev.to/djinn/i-hired-aws-sas-for-5-years-now-that-ive-left-i-can-tell-you-the-truth-138o |
| se/symptom 14 | The question about a release you never heard of tests for bluffing | holds | https://www.kore1.com/sales-engineer-interview-questions/ |
| se/symptom 16 | The price belongs to the account executive | holds | https://www.quotain.com/blog/sales-engineer-demo-practice |
| se#t-pilot | GitLab: a pilot is a test with a limited set of users | holds | https://handbook.gitlab.com/handbook/solutions-architects/playbooks/pov/ |
| se#t-pilot | GitLab: one to three goals, 30 days, a weekly check, a recorded result | holds | https://handbook.gitlab.com/handbook/solutions-architects/playbooks/pov/ |
| se#t-pilot | GitLab: win, loss or inconclusive | holds | https://handbook.gitlab.com/handbook/solutions-architects/playbooks/pov/ |
| se#t-pilot | Backblaze asks about a proof of concept you ran | holds | https://job-boards.greenhouse.io/backblaze/jobs/5456407008 |
| se#t-pilot | The Redshift playbook starts with goals for the test | holds | https://docs.aws.amazon.com/redshift/latest/dg/proof-of-concept-playbook.html |
| se#t-pilot | Sourcegraph: goal 30 days, took 49; goal 80%, result 77% | holds | https://github.com/sourcegraph/handbook/blob/main/content/departments/people-talent/talent/process/types_of_interviews.md |
| se#t-pilot | Sourcegraph: "The page has no date". The same numbers are in its handbook since 18 January 2023 | outdated (see findings) | https://github.com/sourcegraph/handbook/blob/e3a35b60f2/content/departments/people-talent/talent/process/types_of_interviews.md |
| se#t-pilot | A staffing firm: two to four weeks, three or four criteria, a named judge, a decision date | holds | https://www.kore1.com/sales-engineer-interview-questions/ |
| se#t-sales | Salespeople may interview you, and their yes helps | holds | https://www.presalescollective.com/content/inside-the-presales-hiring-process |
| se#t-sales | Working in account teams 9.15 of 10, demos 9.11, the two highest | holds | https://www.brightdynamics.co.uk/wp-content/uploads/2023/05/Bright-Dynamics-global-PreSales-hiring-survey.pdf |
| se#t-sales | This skill is often tested with only a few general questions | holds | https://www.brightdynamics.co.uk/wp-content/uploads/2023/05/Bright-Dynamics-global-PreSales-hiring-survey.pdf |
| se#t-sales | A sales engineer wrote in 2026 that all depends on the account executive | holds | https://news.ycombinator.com/item?id=46922007 |
| se#t-sales | Four account executives for each engineer, written in 2023 without a source | holds | https://www.presalescollective.com/content/9-key-technical-sales-metrics-your-team-needs-to-know |
| se#t-sales | Sourcegraph: three account executives for each solutions engineer. True for January 2023, the text says it as if it were today | outdated (see findings) | https://github.com/sourcegraph/handbook/blob/e3a35b60f2/content/departments/people-talent/talent/process/types_of_interviews.md |
| se#t-screen | GitLab's peer round has three parts | holds | https://gitlab-com.gitlab.io/customer-success/solutions-architecture/sa-candidate-experience/peer_instructions/ |
| se#t-screen | Databricks guide of 2025: storing data, pipelines, scale, cloud, customers | holds | https://www.databricks.com/sites/default/files/2025-04/field-engineering-careers-site-interview-prep-april-2025-002.pdf |
| se#t-coding | Databricks prints a design interview and live coding for solutions engineers | holds | https://databricks.com/company/careers/open-positions/job?gh_jid=8918561002 |
| se#t-coding | Databricks prints live coding for solutions architects too | holds | https://databricks.com/company/careers/open-positions/job?gh_jid=8819053002 |
| se#t-coding | A Databricks candidate called the coding round practical | holds | https://www.aced.io/experiences/databricks-forward-deployed-engineer-interview-51f23a |
| se#t-coding | Anthropic: one task that grows in steps | holds | https://www.aced.io/guides/anthropic-forward-deployed-engineer-interview |
| se#t-coding | OpenAI: one task that grows in steps | holds | https://www.aced.io/guides/openai-forward-deployed-engineer-interview |
| se#t-coding | Stripe guide: know how JavaScript and React behave in the browser | holds | https://www.aced.io/guides/stripe-forward-deployed-engineer-interview |
| se#t-coding | ClickHouse: SQL live, without AI tools | holds | https://jobs.ashbyhq.com/clickhouse/c3a55a5b-479c-409c-b5c5-8e0eec6b25f2 |
| se#t-coding | Cresta recruiter: solutions engineers often fail the technical round | holds | https://richcareers.substack.com/p/an-engineer-passed-the-technical |
| se#t-coding | Palantir: think about edge cases and what each library call costs | holds | https://www.palantir.com/careers/getting-hired/writing-good-code/ |
| se#t-design | One AWS report: no diagram, and the requirements kept changing | holds | https://www.aced.io/experiences?role=solutions-architect |
| se#t-design | Two former AWS hiring people disagree: breadth | holds | https://sabootcamp.kit.com/posts/the-aws-interview-process-changed-in-2026-here-is-what-nobody-is-telling-you |
| se#t-design | Two former AWS hiring people disagree: depth | holds | https://dev.to/djinn/i-hired-aws-sas-for-5-years-now-that-ive-left-i-can-tell-you-the-truth-138o |
| se#t-design | Databricks prints a design and architecture interview for solutions engineers | holds | https://databricks.com/company/careers/open-positions/job?gh_jid=8918561002 |
| se#t-design | A prep guide describes Amazon's design round as a talk, often without a diagram | holds | https://www.aced.io/guides/amazon-solutions-architect-interview |
| se#t-design | The guide "rests on the same report". The guide names no source for this, so it is a guess | wrong (source does not say it, see findings) | https://www.aced.io/guides/amazon-solutions-architect-interview |
| se#t-design | The research address of the agents article works and has the same text | holds | https://www.anthropic.com/research/building-effective-agents |
| se#t-value | 120 hours, $3,600, 84 hours, $2,520, $1,620 left, four months; with 35%: $360 left, 17 months | holds | own calculation |
| se#t-value | 52% used a business case exercise, 42% a discovery exercise (read from the chart) | holds | https://www.brightdynamics.co.uk/wp-content/uploads/2023/05/Bright-Dynamics-global-PreSales-hiring-survey.pdf |
| se#t-value | Mistral: 45 minutes on business sense for both kinds of job | holds | https://jobs.ashbyhq.com/mistral.ai/196d6d6c-94fc-4bea-af95-0f410da90ff7 |
| se#t-rfp | Ask about the security review on the first call; five areas | holds | https://www.presalescollective.com/content/how-presales-teams-can-handle-security-questionnaires-and-close-deals-faster |
| se#t-rfp | Order of a written answer: answer, context, gap | holds | https://www.presalescollective.com/content/the-presales-playbook-for-rfis-rfqs-and-rfps-what-to-do-at-every-stage |
| se#t-rfp | Survey: this part of the job is second lowest with 5.8 | holds | https://www.brightdynamics.co.uk/wp-content/uploads/2023/05/Bright-Dynamics-global-PreSales-hiring-survey.pdf |
| se#t-rfp | AI questions come up in nearly every enterprise security review | holds | https://www.kore1.com/sales-engineer-interview-questions/ |
| se#t-algo | 100,000 rows: sorting 1.7 million steps, all pairs 5 billion; 10,000 rows: 50 million pairs | holds | own calculation |
| se#t-algo | The eight patterns in the table work as written | holds | run in Python 3 or sqlite3 |
| se#t-algo | Palantir: just try something; a new problem is rarely unique | holds | https://www.palantir.com/careers/getting-hired/solving-technical-problems/ |
| se#t-algo | Palantir: know the cost in time and memory, and what faster code changes in real life | holds | https://www.palantir.com/careers/getting-hired/analyzing-the-efficiency-of-code/ |
| se#t-algo | Puzzle at OpenAI: easy | holds | https://www.aced.io/experiences/openai-forward-deployed-engineer-interview-0b9c09 |
| se#t-algo | Puzzle at Cresta: medium, and the candidate did not get through | holds | https://www.aced.io/experiences/cresta-senior-forward-deployed-engineer-interview-77fb8e |
| se#t-algo | Puzzle at Scale AI: hard | holds | https://www.aced.io/experiences/scale-ai-forward-deployed-engineer-interview-f232b4 |
| se#t-algo | Puzzle at Palantir: in the first technical screen | holds | https://www.aced.io/experiences/palantir-forward-deployed-engineer-interview-2d15ae |
| se#t-algo | One person had two hard ones at Databricks | holds | https://www.fastprep.io/experience/databricks-forward-deployed-engineer-interviews-7-experiences-2iy56qg6in |
| se#t-algo | fdeprep lists a medium one at Google in July 2026 | holds | https://fdeprep.dev/forward-deployed-engineer-interview |
| se#t-algo | A person with a Palantir loop behind them says: working first, not clever and unfinished (now on page 4 of the linked list) | holds | https://www.aced.io/experiences/palantir-forward-deployed-engineer-interview-6b1d4a |
| se#t-aicoding | Amazon guide: no AI in interviews | holds | https://www.aced.io/guides/amazon-solutions-architect-interview |
| se#t-aicoding | Palantir guide: AI use is prohibited | holds | https://www.aced.io/guides/palantir-forward-deployed-engineer-interview |
| se#t-aicoding | Datadog: not live unless announced; hidden use can end the application | holds | https://careers.datadoghq.com/candidate-experience/interviewing-at-datadog-ai-guidelines/ |
| se#t-aicoding | Stripe guide: AI allowed in the last coding round | holds | https://www.aced.io/guides/stripe-forward-deployed-engineer-interview |
| se#t-aicoding | Provectus: 90 minutes, AI expected and judged | holds | https://jobs.lever.co/provectus/5c0f91d1-9a44-49db-a3a8-248bb0522074 |
| se#t-aicoding | Clicks Health welcomes AI if you say how you used it | holds | https://www.ycombinator.com/companies/clicks-health/jobs/YsqWAXA-forward-deployed-strategist |
| se#t-aicoding | Snowflake holds one coding interview in person | holds | https://careers.snowflake.com/us/en/blogarticle/ai-cheat-sheet-how-and-when-to-use-ai-in-your-snowflake-interview |
| se#t-aicoding | Matic asks for at least one case where you corrected the tool | holds | https://github.com/Matic-Tribe-AB/matic-take-home-assignment |
| se#t-aicoding | Polar and Coframe allow or expect AI, or ask for a record | holds | https://github.com/polar-analytics/solutions-engineer-case |
| se#t-aicoding | A Stripe candidate: breaking down, steering and reviewing counted | holds | https://www.aced.io/experiences/stripe-forward-deployed-engineer-interview-5498d0 |
| se#t-aicoding | Cassi asks for written decisions and what you checked in AI fixes | holds | https://github.com/cassi-home/pawtrack-integration-challenge |
| se#t-aicoding | Anthropic: not live and not at home unless it says otherwise | holds | https://www.anthropic.com/candidate-ai-guidance |
| se#t-aicoding | Google: no AI tools in interviews | holds | https://www.google.com/about/careers/applications/how-we-hire/ |
| se#t-aicoding | OpenAI says for each round what is allowed | holds | https://openai.com/interview-guide/ |
| se#t-aicoding | WorkOS welcomes AI tools | holds | https://github.com/workos/se-live-interview |
| se#t-aicoding | Sierra: software engineers use coding agents in the interview | holds | https://sierra.ai/blog/the-ai-native-interview |
| se#t-aicoding | Algolia: AI is fine if you understand every setting | holds | https://github.com/algolia/solutions-hiring-assignment |
| se#t-unfamiliar | Palantir: reject the urge to rewrite; more time on existing code | holds | https://www.palantir.com/careers/getting-hired/working-inside-existing-systems/ |
| se#t-unfamiliar | The five steps and the usual faults follow an open guide | holds | https://github.com/design-gurus/forward-deployed-engineer-interview |
| se#t-unfamiliar | Cassi asks for a test and a written decision | holds | https://github.com/cassi-home/pawtrack-integration-challenge |
| se#t-evals | The research address of the evals article works and has the same text | holds | https://www.anthropic.com/research/demystifying-evals-for-ai-agents |
| se#t-evals | Glean: every candidate does an exercise or talk about AI use | holds | https://job-boards.greenhouse.io/gleanwork/jobs/4755859005 |
| se#t-tam | AWS: assessment, one-hour screen, four to five final interviews, no coding | holds | https://prepfully.com/interview-guides/aws-technical-account-manager |
| se#t-tam | MongoDB 2021: role-play and list of accounts, or a 20-minute case and a first meeting | holds | https://www.mongodb.com/company/blog/culture/recruiting-tips/preparing-your-customer-success-interview-mongodb |
| se#t-tam | PostHog: pitch and scenarios, 15 to 20 minute demo, paid day | holds | https://posthog.com/handbook/people/hiring-process/sales-cs-hiring |
| se#t-tam | PostHog: did the customer set it up; look into it before you raise a ticket | holds | https://posthog.com/blog/hiring-technical-csms |
| se#t-tam | PostHog funnel: about 6,000, then 479, 187, 41 and 12 | holds | https://posthog.com/blog/hiring-technical-csms |
| se#t-tam | PostHog: a bill cut by a fifth, later signed again for about double | holds | https://posthog.com/blog/hiring-technical-csms |
| se#t-tam | ClickHouse account manager: 4 to 5 hours at home, SQL live, no AI (public posting feed) | holds | https://api.ashbyhq.com/posting-api/job-board/clickhouse |
| se#t-tam | A customer success manager at Amazon works with vendors | holds | https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/customer-success-manager |
| se#t-tam | One AWS loop: four one-hour rounds over two days, a quiz over six areas | holds | https://newsletter.bigtechcareers.com/p/the-aws-loop-interview-experience |
| se#t-impl | MeridianLink: the video interview may include an exercise | holds | https://www.meridianlink.com/careers/ |
| se#t-impl | Agave: 30-minute mock onboarding call | holds | https://www.ycombinator.com/companies/agave/jobs/CU8TDs5-customer-solutions-engineer |

## How the check was done

- I read the whole part five times. Every link in the text, apart from those to the owner's own repository, was looked at. Four of them are not in the last column above: the FedRAMP home page (its row shows the page with the exact rule), the changing list of Palantir reports, the Sourcegraph page on Notion and one Blind post. The last three are explained below.
- Each row with a link, apart from the unclear ones, was tested by a script: the words that prove it are on the page that I downloaded on 2026-12-22. I also read those words.
- 248 numbers stand in sentences with a link. A script looked up each one on the linked page, and I read the 54 that are not there word for word. They are sums, rounded values, dates, status codes, made-up examples or the owner's own counts. Two cases are different: the 60 minutes at Google (unclear, see below), and the Sourcegraph numbers, which I found at another address.
- There is no part that I did not reach.
- An earlier finding on se#t-algo (the advice from a person with a Palantir loop) is gone. The linked list has several pages, and the report with this advice is on page 4 now. The claim holds.

## What could not be checked, and why

- **The owner's own counts.** They rest on the owner's own repository, and I may not read that folder. That means: 18, 14, 12, 8 and 7 of 56, the four of 16 exercises, the shares of the 269 postings, the 69, 76 and 99 reports, the 45, 24, 55 and 26 reports by role, the 552 postings and the table made from them, the 54 jobs, the 49 rejected, the 28 postings for implementation roles, and the search summary about Adyen.
- **Numbers of the owner that look odd next to each other.** They may come from different samples. Coding is in "21 of 55 forward deployed reports, none of the 26 for architects" (design#t-kinds) and in "at least 14 of 45, none of the 24" (se#t-coding). Proofs of concept are in 68% of the solutions postings (design#t-kinds) and in 60% (se#t-pilot). A design round is in 42 of 99 reports (se#t-design), and the design guide counts 56 reports and exercises. design#t-kinds says that no exercise is for implementation roles, and se#t-impl describes one from professional services.
- **architect.salesforce.com** refuses automated reading. Open: "starts with avoiding copies" (design#t-crm, also in the practice questions w-copy and w-buy) and "names two cases" (design#t-webhooks). I found no other Salesforce page that says the same.
- **teamblind.com** and **prachub.com** refuse automated reading. Open: the Palantir, Databricks, Anthropic and Google posts in design#t-kinds, design#t-graded, design#t-debug and design#t-defense. The Google role-play with a CTO is confirmed by a second source, only its 60 minutes are not.
- **"Mostly after the sale"** (se/idea 3). First Round describes forward deployed work before and after the sale. The rest is the owner's own research.
- **Pointers to other places on the site.** I had only this text. So I can't say if these are right: "part 2, How to answer" and "the topic Cloud app" (design#t-structure), "The next topic has the names at Azure and Google Cloud" (design#t-app), "The next topic is about those" (se#t-coding), "It is called Solution design" (se#t-design), the Terms part, the Scenarios page with eleven tasks, the guide on incidents, and the prompt about the power company.

## Parts with less proof

- **The long answers at the end of each topic.** I read all of them and checked the sums in them. Their facts repeat the topic, so I did not give each of them a row.
- **Blocks without a row** hold advice, made-up examples or only the owner's own counts, so there was no outside fact to look up: design/idea 3, design/idea 9, design/idea 18, design/pattern line 1, design/pattern line 2, design/pattern line 3, design/pattern line 4, design/symptom 2, design/symptom 9, design/symptom 11, design/symptom 15, design/symptom 16, design/symptom 18, design/symptom 21, design#t-production, design#t-ownproject, design/pattern vague/v-onboarding, design/pattern vague/v-unused, design/pattern why/w-buy, design/pattern change/c-twoweeks, se/idea 5, se/idea 7, se/idea 10, se/idea 17, se/idea 18, se/pattern line 1, se/pattern line 2, se/pattern line 3, se/symptom 1, se/symptom 2, se/symptom 4, se/symptom 5, se/symptom 6, se/symptom 8, se/symptom 9, se/symptom 10, se/symptom 11, se/symptom 12, se/symptom 13, se/symptom 15, se/symptom 17, se/symptom 18.

## Links that could be better, although the claim holds

- se#t-algo, the Palantir advice: https://www.aced.io/experiences/palantir-forward-deployed-engineer-interview-6b1d4a (the list in the text changes)
- se/idea 13, "why" at Palantir: https://www.aced.io/experiences/palantir-forward-deployed-engineer-interview-6248d6
- se#t-design, the AWS report without a diagram: https://www.aced.io/experiences/amazon-senior-solutions-architect-interview-c833dc
- se#t-coding, live coding for solutions architects at Databricks: https://databricks.com/company/careers/open-positions/job?gh_jid=8819053002 (the link in the text is only for solutions engineers)
- se#t-pilot and se#t-sales, Sourcegraph: https://github.com/sourcegraph/handbook/blob/e3a35b60f2/content/departments/people-talent/talent/process/types_of_interviews.md (the Notion page is empty without JavaScript)
- design#t-defense, a panel of 90 minutes at GitLab: https://gitlab-com.gitlab.io/customer-success/solutions-architecture/sa-candidate-experience/ (the linked page says 60 minutes)

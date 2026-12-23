# Light system design round: fact check of the study material

Checked on 2026-12-23 against primary sources (vendor docs, standards, employer pages). Scope: the solutions and forward deployed design guide (`site/interview.html?guide=design`).

How to read the table:

- Files: T1 to T4 = `site/data/interview/design-topics-1.js` to `design-topics-4.js`. R = `design-review.js`. SRC = `design-sources.js`. Q = `site/data/q/design.js`. S = `site/data/scen/solution-design.js`.
- A location like `T2 crm.deep[0]` means topic `crm`, field `deep`, item 0.
- Every topic tagged imp "more" (27 of 41) was read in full and its checkable claims were checked. The 14 "less" topics were spot-checked. All 53 quiz items were read; the 11 with a number or a vendor fact behind the right answer were checked.
- Verdicts: Correct, Wrong, Outdated, Partly right, Cannot verify.
- "Changed in 2026" marks a fact that moved this year.
- Candidate reports, forum threads and other candidates' work were not opened, on purpose: they are secondary, and some carry leaked interview questions. No leaked questions are recorded here.

## Key Question 1: Are the vendor limits and behaviors right and current?

### Takeaway

Yes. Every Salesforce, HubSpot, Stripe, GitHub, Slack, Shopify, Amazon SQS, Microsoft Graph and Kafka number in the guide matches the vendor's own page on 2026-12-23. Two SQS sentences are true only for standard queues or blur two meanings of "age"; both need a small rewording (D-31, D-32). The guide states no Lambda timeout, Lambda payload or API Gateway timeout, which is lucky: the Lambda limit changed (see Inferences).

### Cited Findings

| ID | File and topic or question id | Claim as written (short) | Verdict | Correct statement | Source | Checked |
|---|---|---|---|---|---|---|
| D-1 | T2 crm.deep[0] | Salesforce Enterprise: 100,000 calls plus 1,000 per license in 24 hours; 35 licenses = 135,000 | Correct | Enterprise Edition: 100,000 plus 1,000 per Salesforce license per 24 hours, for all tools together. 35 licenses gives 135,000. (Unlimited and Performance: 5,000 per license.) Cheat sheet updated 2026-12-18, numbers unchanged. | [Source](https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/salesforce_app_limits_cheatsheet.pdf) | 2026-12-23 |
| D-2 | T2 crm.breaks[2] | Salesforce counts the last 24 hours, so calls come back bit by bit | Correct | The allocation is a rolling 24-hour window. Salesforce may let calls run a little over the allocation before a hard stop (not in the guide, harmless). | [Source](https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/salesforce_app_limits_cheatsheet.pdf) | 2026-12-23 |
| D-3 | T2 crm.deep[2] | Up to 200 records in one collections call | Correct | sObject Collections take up to 200 records. A well-formed request returns 200 OK with a result for each record, so each one must be checked. | [Source](https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/api_rest.pdf) | 2026-12-23 |
| D-4 | T2 crm.deep[2] | Salesforce points to Bulk API 2.0 above 2,000 records | Correct | Bulk API 2.0 is named the better choice above about 2,000 records. | [Source](https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/salesforce_app_limits_cheatsheet.pdf) | 2026-12-23 |
| D-5 | T2 crm.table row 3, crm.deep[4]; Q design-07 | Write by an external ID so a second send updates; if you only ever update, say so in the call | Correct | Upsert by external ID: no match creates a record, one match updates it, several matches return an error (300). The `updateOnly` parameter stops creation. | [Source](https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/api_rest.pdf) | 2026-12-23 |
| D-6 | Q design-10 | A "what changed since" sync usually misses deletes | Correct | Deleted records come from a separate resource (Get Deleted Records) for a limited window, not from a "changed since" query. | [Source](https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/api_rest.pdf) | 2026-12-23 |
| D-7 | T2 crm.deep[3], sync.deep[2] | Salesforce keeps high-volume events for 72 hours | Correct | High-volume platform events: 72 hours. The legacy standard-volume kind: 24 hours. | [Source](https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/platform_events.pdf) | 2026-12-23 |
| D-8 | T2 crm.deep[5] | Salesforce has six pattern names (request and reply, fire and forget, batch data synchronization, remote call-in, UI update based on data changes, data virtualization) | Correct | The same six names. | [Source](https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/integration_patterns_and_practices.pdf) | 2026-12-23 |
| D-9 | T2 crm.more[0], webhooks.deep[4] | Salesforce starts with avoiding copies; events are wrong when a person waits or the data changes rarely | Correct | Data integration guide: "Avoid unnecessary data replication" and consider Salesforce Connect. Event-driven guide: not for a synchronous human response, and not when the data changes so rarely that batch is enough. | [Source](https://architect.salesforce.com/docs/architect/decision-guides/guide/data-integration.html), [Source](https://architect.salesforce.com/docs/architect/decision-guides/guide/event-driven.html) | 2026-12-23 |
| D-10 | T2 crm.deep[2]; T3 ratelimits.table row 1 | HubSpot takes 100 in a batch and allows 110 requests in 10 seconds for marketplace apps | Correct | Public (marketplace) apps: 110 requests per 10 seconds for each installing account; the limit increase pack does not raise it, and CRM search has its own limit. Private apps: 100 to 250 per 10 seconds and 250,000 to 1,000,000 a day, by tier. Batch: 100 records. | [Source](https://developers.hubspot.com/docs/developer-tooling/platform/usage-guidelines), [Source](https://developers.hubspot.com/docs/api-reference/latest/crm/objects/contacts/guide) | 2026-12-23 |
| D-11 | T2 webhooks.deep[0] | HubSpot gives 5 seconds and up to 10 tries over 24 hours | Correct | 5 second timeout, up to 10 retries over 24 hours, up to 100 events in one request. | [Source](https://developers.hubspot.com/docs/api-reference/latest/webhooks/guide) | 2026-12-23 |
| D-12 | T2 webhooks.deep[0] | Slack wants an answer in 3 seconds and tries 3 more times | Correct | Up to 3 retries: at once, after 1 minute, after 5 minutes. Slack turns events off if more than 95% fail within 60 minutes. | [Source](https://docs.slack.dev/apis/events-api/) | 2026-12-23 |
| D-13 | T2 webhooks.deep[0] | Shopify gives 5 seconds, tries up to 8 times in 4 hours, then removes the subscription | Correct | The same. | [Source](https://shopify.dev/docs/apps/build/webhooks/troubleshooting-webhooks) | 2026-12-23 |
| D-14 | T2 webhooks.deep[2] | Shopify says not to rely on webhooks alone and to run a comparison job | Correct | "Implement reconciliation jobs": the app should not rely on webhooks, because delivery is not always guaranteed. | [Source](https://shopify.dev/docs/apps/build/webhooks/best-practices) | 2026-12-23 |
| D-15 | T2 webhooks.deep[1] | Stripe tries for up to 3 days in live mode | Correct | Live mode: up to 3 days with exponential backoff. Sandbox: 3 times over a few hours. | [Source](https://docs.stripe.com/webhooks) | 2026-12-23 |
| D-16 | T2 webhooks.deep[2] | Stripe does not promise the order | Correct | No order guarantee. Stripe also says to return a 2xx before any complex logic. | [Source](https://docs.stripe.com/webhooks) | 2026-12-23 |
| D-17 | T2 webhooks.deep[3] | When the time is signed (Stripe), refuse calls more than about 5 minutes off | Correct | Default tolerance 5 minutes. The v1 signature is HMAC SHA-256 over the timestamp, a dot and the raw body. | [Source](https://docs.stripe.com/webhooks) | 2026-12-23 |
| D-18 | T2 webhooks.deep[3], webhooks.next[1] | Use the raw body, because rewriting JSON changes it; compare in constant time | Correct | Stripe and GitHub both say to use the raw payload and a constant-time compare. | [Source](https://docs.stripe.com/webhooks), [Source](https://docs.github.com/en/webhooks/using-webhooks/validating-webhook-deliveries) | 2026-12-23 |
| D-19 | T2 webhooks.deep[1] | GitHub does not send again on its own | Correct | No automatic redelivery. GitHub waits 10 seconds for an answer; you can redeliver deliveries from the past 3 days by hand or by API. | [Source](https://docs.github.com/en/webhooks/using-webhooks/handling-failed-webhook-deliveries), [Source](https://docs.github.com/en/webhooks/testing-and-troubleshooting-webhooks/redelivering-webhooks) | 2026-12-23 |
| D-20 | T2 webhooks.deep[3] | GitHub signs only the body, so you rely on work that is safe to repeat | Correct | `X-Hub-Signature-256` is an HMAC SHA-256 of the payload; no timestamp is signed. The cited OWASP sheet says the same: "GitHub signs the raw body only". | [Source](https://docs.github.com/en/webhooks/using-webhooks/validating-webhook-deliveries), [Source](https://cheatsheetseries.owasp.org/cheatsheets/Webhook_Security_Cheat_Sheet.html) | 2026-12-23 |
| D-21 | T3 idempotency.deep[1] | Stripe v1: the first result for a key is saved, also a 500; keys up to 255 characters, may be removed after 24 hours; same key with other values gives an error | Correct | The same for v1. The v2 API works differently (a 30-day window), and the guide already limits the claim to version 1. | [Source](https://docs.stripe.com/api/idempotent_requests) | 2026-12-23 |
| D-22 | Q design-21; T3 idempotency.ex | Build the key from the business action (member plus month); Stripe may forget it after 24 hours, so keep your own record | Correct | The same. After a 500, Stripe advises treating the result as unknown and checking before you send a new key. | [Source](https://docs.stripe.com/api/idempotent_requests), [Source](https://docs.stripe.com/error-low-level) | 2026-12-23 |
| D-23 | T2 apidesign.deep[0] | Stripe lists give 10 by default and 100 at most, with `starting_after` and `ending_before` | Correct | `limit` from 1 to 100, default 10; use `starting_after` or `ending_before`, not both. v2 lists page differently. | [Source](https://docs.stripe.com/api/pagination) | 2026-12-23 |
| D-24 | T2 apidesign.deep[1] | Stripe ships monthly versions without breaking changes and two major releases a year | Correct | The rule since 2024-09-30.acacia. The current version on 2026-12-23 is 2026-12-16.endive. | [Source](https://docs.stripe.com/api/versioning) | 2026-12-23 |
| D-25 | T3 ratelimits.deep[0] | Stripe allows 100 a second for an account in live mode, 25 a second for most single endpoints | Correct | Global limit 100 requests a second in live mode (25 in a sandbox); most endpoints 25 a second unless noted; a 429 carries a `Stripe-Rate-Limited-Reason` header. | [Source](https://docs.stripe.com/rate-limits) | 2026-12-23 |
| D-26 | T2 apidesign.deep[1] | GitHub supports the previous REST version for at least 24 months after a new one | Correct | "API versions are supported for 24 months after a newer API version is released." | [Source](https://docs.github.com/en/rest/about-the-rest-api/api-versions) | 2026-12-23 |
| D-27 | T3 queue.deep[0] | SQS keeps a message 4 days by default and 14 at most, up to 1 MiB each | Correct | Retention 60 seconds to 14 days, default 4 days. Largest message 1 MiB (1,048,576 bytes); it was 256 KiB until AWS raised it in 2025. | [Source](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/quotas-messages.html) | 2026-12-23 |
| D-28 | T3 queue.deep[0]; Q design-20 | SQS hides a message 30 seconds by default and 12 hours at most; a job slower than that gets a second worker | Correct | Default 30 seconds, most 12 hours, counted from the first receive. Extending the timeout does not reset the 12 hours. | [Source](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-visibility-timeout.html) | 2026-12-23 |
| D-29 | T3 queue.deep[0] | A standard queue can deliver twice and out of order | Correct | "At-least-once" delivery; more than one copy may arrive, sometimes out of order. | [Source](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/standard-queues.html) | 2026-12-23 |
| D-30 | T3 queue.deep[1] | FIFO keeps order within a group, ignores a second send for 5 minutes, allows 300 calls a second per action or 3,000 messages in batches of ten; high throughput allows far more | Correct | The same. High throughput mode reaches up to 70,000 transactions a second per action in some regions. | [Source](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/FIFO-queues-exactly-once-processing.html), [Source](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/quotas-messages.html) | 2026-12-23 |
| D-31 | T3 queue.deep[4] | On a standard queue, a message "keeps its old age" when it moves to the dead-letter queue; give that queue a longer life | Partly right | The advice is right: expiry keeps the original send time, so a short dead-letter retention deletes messages early. But "age" is the word the guide uses for the age metric, and the age metric of the dead-letter queue starts at the move. FIFO queues reset the send time. | [Source](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-dead-letter-queues.html) | 2026-12-23 |
| D-32 | T3 queue.next[0].a | Amazon SQS leaves out of the age metric the messages that came back three times | Partly right | True for standard queues only: a message received three or more times and not deleted moves to the back, and the metric shows the next message, even with a redrive policy. FIFO queues do not reorder, so there the stuck message stays in the number. | [Source](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-available-cloudwatch-metrics.html) | 2026-12-23 |
| D-33 | T3 queue.table row 6 | Kafka keeps messages 7 days by default | Correct | `log.retention.hours=168` in the broker config. | [Source](https://github.com/apache/kafka/blob/trunk/config/server.properties) | 2026-12-23 |
| D-34 | T2 sync.deep[2] | Microsoft Graph change tokens for directory objects last 7 days | Correct | "For directory objects, the limit is seven days." | [Source](https://learn.microsoft.com/en-us/graph/delta-query-overview) | 2026-12-23 |
| D-35 | T3 ratelimits.deep[3] | Microsoft Graph keeps counting your calls while you are slowed down | Correct | "Avoid immediate retries, because all requests accrue against your usage limits." | [Source](https://learn.microsoft.com/en-us/graph/throttling) | 2026-12-23 |

### Inferences

- Asked about but not claimed anywhere in the guide, quiz or scenarios (checked so the owner is not caught out). Changed in 2026, as far as can be told: the AWS Lambda quotas page now gives a function timeout of 1,800 seconds (30 minutes), and 5,400 seconds for Lambda Managed Instances with asynchronous calls or most event source mappings. The old 900 second (15 minute) figure is no longer on the page; the exact date of the change was not found. Payloads: 6 MB each way for synchronous calls, 200 MB for a streamed response, 1 MB for asynchronous calls ([Source](https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html)). Asynchronous calls get two more tries by default, 1 and then 2 minutes apart, and throttled events are retried for up to 6 hours ([Source](https://docs.aws.amazon.com/lambda/latest/dg/invocation-async-error-handling.html)). API Gateway REST integrations time out between 50 milliseconds and 29 seconds, and Regional and private APIs can ask for more ([Source](https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-execution-service-limits-table.html)). If anyone adds Lambda numbers to the guide, use these and not the older 15 minutes.
- The guide's "T2 clouds.breaks[1]" line (limits differ: message size, how long a function may run) stays true without numbers.

### Gaps

- Not checked: HubSpot's per-field sync rules (`hs_map`), AWS DMS change capture delay (`dms_cdc`), Kafka key ordering (`kafka`), Builders' Library advice on moving an old backlog aside (`bl_backlog`; only the backlog math was checked).

## Key Question 2: Are the protocol facts and named patterns right?

### Takeaway

Yes. The HTTP standard (RFC 9110, RFC 6585), OAuth 2.0 and OpenID Connect wording, the retry budget and 243x figures, circuit breaker states, outbox duplicates, NIST password rules, FedRAMP and the MCP authorization rule all match their primary sources. The MCP spec the guide cites (2026-07-28) is new this year and still makes authorization optional.

### Cited Findings

| ID | File and topic or question id | Claim as written (short) | Verdict | Correct statement | Source | Checked |
|---|---|---|---|---|---|---|
| D-36 | T3 idempotency.deep[2] | PUT and DELETE are safe to repeat by definition; POST is not | Correct | RFC 9110: PUT, DELETE and the safe methods are idempotent; POST is not. | [Source](https://www.rfc-editor.org/rfc/rfc9110) | 2026-12-23 |
| D-37 | T3 retries.deep[5] | `Retry-After` has two forms: seconds or a date | Correct | HTTP-date or delay-seconds. | [Source](https://www.rfc-editor.org/rfc/rfc9110) | 2026-12-23 |
| D-38 | T3 retries.a, retries.table; R ideas[12] | A timeout, a 429 or a 503 may work next time, so retry if the call is safe to repeat | Correct | 429 means too many requests in a given time and MAY carry `Retry-After`; RFC 6585 does not say how a server counts. 503 is temporary and may carry `Retry-After`. | [Source](https://www.rfc-editor.org/rfc/rfc6585), [Source](https://www.rfc-editor.org/rfc/rfc9110) | 2026-12-23 |
| D-39 | T3 retries.deep[1] | Amazon: five layers with three tries each can put 243 times the load on the last one | Correct | A five-deep stack with three tries at each layer multiplies the database load 243 times. | [Source](https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/) | 2026-12-23 |
| D-40 | T3 retries.deep[2] | Google caps tries at 3 per request and retries at 10% of a client's traffic; in an overload the load grows about 1.1 times, not 3 times | Correct | "A per-request retry budget of up to three attempts", a per-client retry ratio below 10%, which "reduces the growth to just 1.1x in the general case". | [Source](https://sre.google/sre-book/handling-overload/) | 2026-12-23 |
| D-41 | T3 retries.deep[4] | Circuit breaker states: closed, open, half-open | Correct | The same three states. | [Source](https://learn.microsoft.com/en-us/azure/architecture/patterns/circuit-breaker) | 2026-12-23 |
| D-42 | T2 sync.deep[4] | The outbox saves both in one transaction, a second process sends the event, and it can send twice | Correct | AWS: the sender may send duplicates, so make the consumer idempotent. | [Source](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html) | 2026-12-23 |
| D-43 | T3 queue.more[0], idempotency.next[2] | Most queues deliver at least once; you get a once-only effect by making repeats harmless | Correct | SQS standard queues are at-least-once; even FIFO can hand a worker the same message twice. | [Source](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/standard-queues.html) | 2026-12-23 |
| D-44 | T3 ratelimits.deep[1] | Anthropic says 60 requests a minute may be enforced as 1 a second | Correct | The same. | [Source](https://platform.claude.com/docs/en/api/rate-limits) | 2026-12-23 |
| D-45 | T3 ratelimits.deep[2] | Reaching the monthly spend cap returns 429 and retrying keeps failing; a lower limit you set yourself returns 400 | Correct | The same (`rate_limit_error` with no retry-after for the cap; `invalid_request_error` for your own limit). | [Source](https://platform.claude.com/docs/en/api/rate-limits) | 2026-12-23 |
| D-46 | T2 signin.deep[0] | OAuth 2.0 lets an app act with limited rights; OpenID Connect sits on top and adds who the person is, as a signed token | Correct | RFC 6749: an app "obtain[s] limited access to an HTTP service". OIDC: "a simple identity layer on top of the OAuth 2.0 protocol"; the ID token is a JWT that must be signed. (Client credentials, RFC 6749 section 4.4, is not in the guide.) | [Source](https://www.rfc-editor.org/rfc/rfc6749), [Source](https://openid.net/specs/openid-connect-core-1_0.html) | 2026-12-23 |
| D-47 | T2 signin.deep[3] | At least 15 characters for a password used alone, 8 with a second factor; no symbol rules, no change by date, a check against known bad passwords | Correct | SP 800-63B-4: the same, with a blocklist check. | [Source](https://pages.nist.gov/800-63-4/sp800-63b.html) | 2026-12-23 |
| D-48 | T2 signin.ex.note | Microsoft tells admins to let a run finish for 20 to 40 minutes | Correct | It is a step in testing deletion prevention: let the provisioning job run for 20 to 40 minutes, then look. It is not a promised sync time. | [Source](https://learn.microsoft.com/en-us/entra/identity/app-provisioning/accidental-deletions) | 2026-12-23 |
| D-49 | T2 files.deep[2] | Microsoft Entra has a limit for accidental deletions; above it an admin must approve | Correct | Above the threshold the job goes into quarantine until an admin allows or rejects the deletes. | [Source](https://learn.microsoft.com/en-us/entra/identity/app-provisioning/accidental-deletions) | 2026-12-23 |
| D-50 | T2 security.deep[3] | FedRAMP checks and certifies cloud services; each agency still authorizes its own use | Correct | "Each agency still authorizes its own federal information systems." The 2026 FedRAMP site uses "certification" wording, which the guide already follows. | [Source](https://www.fedramp.gov/2026/agencies/use/) | 2026-12-23 |
| D-51 | T3 agents.deep[3] | MCP describes how to sign in, but that part is optional | Correct | Spec version 2026-07-28 (changed in 2026): "Authorization is OPTIONAL". HTTP transports SHOULD follow it, STDIO SHOULD NOT. It builds on the OAuth 2.1 draft, prefers Client ID Metadata Documents and marks Dynamic Client Registration as deprecated. | [Source](https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization) | 2026-12-23 |
| D-52 | T4 app.deep[1] | Static stability: run enough servers in the other zones already | Correct | REL11-BP05: capacity is provisioned before the failure, not requested during it. | [Source](https://docs.aws.amazon.com/wellarchitected/latest/framework/rel11-bp05.html) | 2026-12-23 |

### Inferences

- The guide never tells the owner to trust an `X-Hub-Signature-256` for replay protection, which is right, since GitHub signs no timestamp (D-20).

### Gaps

- The OWASP sign-in cheat sheets cited in T2 signin and tenants (`owasp_authz`, `owasp_pass`, `owasp_session`, `owasp_reset`, `owasp_stuff`, `owasp_tenant`) were not opened. Their claims are standard OWASP advice, but they were not checked today.

## Key Question 3: Are the AI and LLM facts current?

### Takeaway

Yes, as of 2026-12-23. The guide names the current Claude models (Opus 5.6, Sonnet 5.6, Haiku 5.5, all with 1 million token context) at the prices on the docs. Cache, batch, rate limit, PDF and thinking costs match. Anthropic's retrieval and eval numbers, Microsoft's chunking, evaluation and agent advice, and the OWASP LLM risks all match. Microsoft renamed Azure AI Search to Foundry IQ in November 2026, and the guide already says so. Prices change often, so the "Prices on 2026-12-22" labels are the right safeguard.

### Cited Findings

| ID | File and topic or question id | Claim as written (short) | Verdict | Correct statement | Source | Checked |
|---|---|---|---|---|---|---|
| D-53 | T1 numbers.more[0]; T3 modelcost.deep[0], modelcost.ex | Prices on 2026-12-22 per million in and out: Opus 5.6 $4 and $20, Sonnet 5.6 $2 and $10, Haiku 5.5 from $0.10 and $0.50 | Correct | The same (changed in 2026: new models). Fable 5.2 is $8 and $40. Haiku 5.5 prompts over 100,000 tokens cost $0.50 and $2.50. | [Source](https://platform.claude.com/docs/en/models/overview) | 2026-12-23 |
| D-54 | T3 modelcost.deep[0] | The small model is about 20 times cheaper than Sonnet for short prompts | Correct | $0.10 against $2 in, $0.50 against $10 out. | [Source](https://platform.claude.com/docs/en/models/overview) | 2026-12-23 |
| D-55 | T3 rag.more[0] | Most current Claude models accept 1 million tokens | Correct | All four current models: 1 million context, 128,000 output. Older Opus 4.5 and Haiku 4.5: 200,000. | [Source](https://platform.claude.com/docs/en/models/overview) | 2026-12-23 |
| D-56 | T1 numbers.deep[4] | A page of 500 words is roughly 900 tokens on a current model | Correct | Docs: 1 million tokens is roughly 555,000 words on the newer tokenizer (Claude 4.7 and later use about 30% more tokens). 500 words is then about 900 tokens. | [Source](https://platform.claude.com/docs/en/models/overview) | 2026-12-23 |
| D-57 | T1 numbers.deep[4] | A PDF page is 1,500 to 3,000 tokens, plus up to about 1,600 for its picture | Correct | 1,500 to 3,000 text tokens a page; the page image is at most 1,568 tokens. | [Source](https://platform.claude.com/docs/en/build-with-claude/pdf-support) | 2026-12-23 |
| D-58 | T3 cache.deep[4] | The cached start of a prompt stays 5 minutes and each use renews it; a one-hour version costs twice the input price to write | Correct | 5-minute write 1.25 times input, 1-hour write 2 times. | [Source](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) | 2026-12-23 |
| D-59 | T3 cache.deep[4], modelcost.table row 4, modelcost.ex, rag.deep[6] | Reading from the cache costs a tenth or less; $0.10 per million on Sonnet 5.6; about 5 cents for the cached RAG prompt | Correct | Cache reads: 0.05 times input on Opus and Sonnet 5.5 and 5.6 ($0.10 on Sonnet 5.6), 0.025 times on Fable 5.1 and 5.2, 0.1 times on the rest. | [Source](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) | 2026-12-23 |
| D-60 | T3 modelcost.ex; T1 numbers.ex, numbers.table row 5 | $480 a month, about $252 with caching; 170 million tokens = $340; 300 x $10 per million x 20,000 = $60 | Correct | Recomputed: 180 million in = $360, 12 million out = $120; cached 120 million at $0.10 = $12, so $12 + $120 + $120 = $252 plus cache writes. 900 x 21 x 3 x 3,000 = 170.1 million. 6 million tokens x $10 = $60. | [Source](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) | 2026-12-23 |
| D-61 | T3 ratelimits.deep[4], modelcost.deep[1] | Batch: half price, up to 100,000 requests, most finish within an hour, ends after 24 hours | Correct | The same. | [Source](https://platform.claude.com/docs/en/build-with-claude/batch-processing) | 2026-12-23 |
| D-62 | T3 agents.deep[3] | The Claude API can force tool calls to follow your schema with `strict: true` | Correct | Strict tool use does this. | [Source](https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview) | 2026-12-23 |
| D-63 | T1 numbers.more[0]; T3 modelcost.deep[2], modelcost.ex.note | Tokens the model uses to think count as output, even when you do not see them | Correct | "You pay for all thinking as output tokens, whether or not you see it." | [Source](https://platform.claude.com/docs/en/build-with-claude/thinking) | 2026-12-23 |
| D-64 | T3 rag.deep[0] | Anthropic 2024: right passage missing from the best 20 in 5.7% with meaning only, 2.9% with context lines and keywords, 1.9% with a reranker | Correct | Contextual Retrieval (2024-09-19): 5.7%, 3.7% with contextual embeddings, 2.9% adding contextual BM25, 1.9% adding reranking. | [Source](https://www.anthropic.com/research/contextual-retrieval) | 2026-12-23 |
| D-65 | T3 rag.deep[1] | Microsoft suggests starting with 512 tokens and 25% overlap | Correct | "Start with a chunk size of 512 tokens ... and an initial overlap of 25%, which equals 128 tokens." Page updated 2026-11-17. | [Source](https://learn.microsoft.com/en-us/azure/search/vector-search-how-to-chunk-documents) | 2026-12-23 |
| D-66 | T3 rag.deep[2] | Foundry IQ (called Azure AI Search until November 2026) keeps a copy of the permissions for some sources, so a change does not count at once | Correct | Changed in 2026: "Azure AI Search is renamed to Foundry IQ", listed under November 2026, shown as "Foundry IQ (Azure AI Search)", and some APIs keep the old name. Indexed permissions are snapshots (ADLS ACLs refresh about daily), and refresh "doesn't provide immediate revocation". | [Source](https://learn.microsoft.com/en-us/azure/search/search-document-level-access-overview), [Source](https://learn.microsoft.com/en-us/azure/search/whats-new) | 2026-12-23 |
| D-67 | T3 rag.deep[3] | Microsoft shows groundedness 0.9 and correctness 0.4: right source, wrong conclusion | Correct | The same example. | [Source](https://learn.microsoft.com/en-us/azure/architecture/ai-ml/guide/rag/rag-llm-evaluation-phase) | 2026-12-23 |
| D-68 | T3 rag.deep[5] | OWASP lists leaks between customers in a shared vector store as a risk of its own | Correct | LLM08:2025, risk 2, "Cross-Context Information Leaks" in multi-tenant vector databases. | [Source](https://genai.owasp.org/llmrisk/llm082025-vector-and-embedding-weaknesses/) | 2026-12-23 |
| D-69 | T3 rag.breaks[4] | An assistant that only answers can still leak text through a link or a picture | Correct | LLM01 scenario: injected text makes the model add an image link that sends out the conversation. | [Source](https://genai.owasp.org/llmrisk/llm01-prompt-injection/) | 2026-12-23 |
| D-70 | T3 agents.deep[1] | Microsoft calls one agent with tools "often the right default for enterprise use cases" and says to set iteration limits | Correct | The same, in the complexity table (page updated 2026-12-09). | [Source](https://learn.microsoft.com/en-us/azure/architecture/ai-ml/guide/ai-agent-design-patterns) | 2026-12-23 |
| D-71 | T3 agents.deep[2] | Agents use about 4 times the tokens of a chat; several agents about 15 times | Correct | Anthropic, 2025-06-13. | [Source](https://www.anthropic.com/engineering/multi-agent-research-system) | 2026-12-23 |
| D-72 | T3 agents.deep[5] | 0.95 to the power of 10 is 0.60; at 99% it is 0.90 | Correct | 0.599 and 0.904. | Math | 2026-12-23 |
| D-73 | T3 guardrails.why, deep[0], deep[1] | OWASP: too much freedom is a top risk; approval for high-impact actions; rate limits; "Implement authorization in downstream systems rather than relying on an LLM to decide if an action is allowed or not" | Correct | LLM06:2025 Excessive Agency says all of this, quote exact. | [Source](https://genai.owasp.org/llmrisk/llm062025-excessive-agency/) | 2026-12-23 |
| D-74 | T3 guardrails.deep[4] | No error in 30 cases still allows a true error rate up to 10%; none in 300 means very likely under 1% | Correct | 95% upper bounds: 9.5% and 0.99% (the rule of three). | Math | 2026-12-23 |
| D-75 | T3 aieval.deep[0] | Anthropic: "20-50 simple tasks drawn from real failures is a great start" | Correct | Quote exact (post of 2026-01-09). | [Source](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents) | 2026-12-23 |
| D-76 | T3 aieval.deep[2]; Q design-33 | 75% for one try means three in a row all work 42% of the time | Correct | 0.75 cubed is 0.42. | [Source](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents) | 2026-12-23 |
| D-77 | T3 aieval.deep[4] | OpenAI lists "vibe-based evals" as an anti-pattern and says to check automatic scores against people | Correct | Anti-patterns: "Vibe-based evals" and "Ignoring human feedback: Not calibrating your automated metrics against human evals." | [Source](https://developers.openai.com/api/docs/guides/evaluation-best-practices) | 2026-12-23 |
| D-78 | T3 aieval.why | The lead of OpenAI's forward deployed team: a first version, "create an evaluation to measure how well it's working", then improve | Correct | Said by OpenAI's head of forward deployed engineering, as relayed in a newsletter dated 2026-08-15 (a secondary source). | [Source](https://newsletter.eng-leadership.com/p/inside-openais-forward-deployed-engineer) | 2026-12-23 |
| D-79 | Q design-18 | Under HIPAA each company in the chain needs a business associate agreement, the AI provider too | Cannot verify | The HHS page refused automated access, so it was not checked today. It matches how HHS usually states the subcontractor rule. | [Source](https://www.hhs.gov/hipaa/for-professionals/privacy/guidance/business-associates/index.html) | 2026-12-23 |

### Inferences

- No outdated model claim found. The guide names no retired model, and every token, price and limit figure is dated 2026-12-22.
- The rename also shows in the sources list: SRC titles the source "Foundry IQ (Azure AI Search)", which matches Microsoft's own pages.

### Gaps

- The thinking pricing page itself (`claude_think`) was not opened; the claim was checked on the main thinking page instead.

## Key Question 4: Do the sources back the claims about who gives a design round, and what kind?

### Takeaway

Where the guide cites an employer's own page (Qualtrics, Palantir, GitLab, WorkOS, Algolia, Diagrid, Cassi, Coframe, Gusto, Celonis, Ramp, OpenAI, Anthropic), the quotes are exact and the readings are fair. Two need softer wording: the Ramp line says more than Ramp does (D-94), and "Cohere calls one of its rounds" rests on a candidate's blog, not on Cohere (D-97). The round shapes "reported at" Google, Databricks, Palantir, OpenAI, AWS, Microsoft and Cohere rest only on candidate reports; the table's column title ("Reported at") and the source list already say so.

### Cited Findings

| ID | File and topic or question id | Claim as written (short) | Verdict | Correct statement | Source | Checked |
|---|---|---|---|---|---|---|
| D-80 | T1 graded.table row 1, structure.why | Qualtrics: missing the requirements "significantly lowers your chances of passing"; order: requirements, a first design, then details | Correct | "Designing a system that fails to meet specified requirements significantly lowers your chances of passing the interview." Deep dives come after "an initial version". | [Source](https://www.qualtrics.com/articles/qualtrics-life/tips-candidates-system-design-interview-qualtrics/) | 2026-12-23 |
| D-81 | T1 graded.table row 4; T3 queue.why, retries.why | Qualtrics: "Anticipate various production failure scenarios"; its example of a choice to explain is a queue instead of an API | Correct | Both on the page ("if you opt for a message queue instead of a REST API, be prepared to explain your reasoning"). | [Source](https://www.qualtrics.com/articles/qualtrics-life/tips-candidates-system-design-interview-qualtrics/) | 2026-12-23 |
| D-82 | T1 structure.deep[3], graded.deep[2] | Qualtrics: junior candidates may get direction, senior ones should lead; Qualtrics grades scale and writes for software engineers | Correct | The same; scalability is one of its key areas. | [Source](https://www.qualtrics.com/articles/qualtrics-life/tips-candidates-system-design-interview-qualtrics/) | 2026-12-23 |
| D-83 | T1 graded.table row 3, structure.why | Palantir: "Deliver a functioning idea first, then expand it afterwards" | Correct | Quote exact. | [Source](https://www.palantir.com/careers/getting-hired/navigating-open-ended-questions/) | 2026-12-23 |
| D-84 | T1 clarify.deep[4], graded.table row 2; T2 security.why | GitLab lists "Discovery Skills" as one of seven criteria; its case is about risk and automated compliance at a financial company | Correct | Seven criteria: Preparation, Discovery Skills, Value Articulation, Customer Engagement, Industry Application, Demo Effectiveness, Remote Presence. The case is a Fortune 100 financial services firm after a security incident, with "Automate compliance processes" among its goals. | [Source](https://gitlab-com.gitlab.io/customer-success/solutions-architecture/sa-candidate-experience/panel_instructions/) | 2026-12-23 |
| D-85 | T1 graded.deep[0] | GitLab interviewers write pros and cons, can't see each other's scorecards, and vote from Strong Yes to Strong No | Correct | "Every scorecard must include Pros and Cons"; interviewers "are not able to see another Interviewer's scorecard"; Strong Yes to Strong No. | [Source](https://handbook.gitlab.com/handbook/hiring/conducting-a-gitlab-interview/) | 2026-12-23 |
| D-86 | T4 defense.table, defense.more[0] | Debrief 20 to 25 minutes then questions; mock customer call 45 minutes; agent demo 20 to 30 minutes; panel 60 to 90 minutes | Correct | Algolia: 20 to 25 minutes to explain, then questions; a 45-minute call where two interviewers play the CTO and CPO. Diagrid: a 20 to 30 minute live demo. GitLab: the panel page says 60 minutes and the candidate overview says 90, so the range covers both pages. | [Source](https://github.com/algolia/solutions-hiring-assignment/blob/master/interview-next-steps.md), [Source](https://github.com/diagrid-labs/diagrid-solns-eng-take-home), [Source](https://gitlab-com.gitlab.io/customer-success/solutions-architecture/sa-candidate-experience/) | 2026-12-23 |
| D-87 | T4 defense.table, column "Who listens" | The debrief is for engineers; the Diagrid demo is for engineers and sales | Cannot verify | Neither Algolia nor Diagrid says who sits in; Diagrid says only "a scheduled interview panel call". The column reads as the guide's own guess. | [Source](https://github.com/diagrid-labs/diagrid-solns-eng-take-home) | 2026-12-23 |
| D-88 | T1 clarify.why, graded.table row 7; T2 signin.why, tenants.why | WorkOS gives 10 of its 60 live minutes to questions; it assesses "organization-scoped authorization" and "verification and communication" | Correct | About 10 minutes clarifying, 35 building, 15 verifying. It assesses "customer understanding, organization-scoped authorization, technical ownership, verification and communication". Docs, search and AI are welcome in the live part. | [Source](https://github.com/workos/se-live-interview), [Source](https://github.com/workos/se-live-interview/blob/main/LIVE.md) | 2026-12-23 |
| D-89 | T1 pushback.why, graded.deep[2] | Algolia will challenge some of your choices in the debrief; scale is not on the GitLab, Algolia, WorkOS or Ramp lists | Correct | "We will then ask questions ... and challenge some of your choices." None of the GitLab, Algolia or WorkOS lists names scale; the Ramp list was read only through a summary. Algolia also encourages AI tools, as long as you can explain every setting. | [Source](https://github.com/algolia/solutions-hiring-assignment/blob/master/interview-next-steps.md), [Source](https://github.com/algolia/solutions-hiring-assignment) | 2026-12-23 |
| D-90 | T4 production.why, defense.deep[1], graded.deep[2]; T3 retries.why | Diagrid grades "Future production considerations (scalability, resiliency, security, etc.)"; extra credit for "failure scenarios and recovery" | Correct | Both exact. The grading list also names framework use, business value, clear presentation and code quality, as the guide says. | [Source](https://github.com/diagrid-labs/diagrid-solns-eng-take-home) | 2026-12-23 |
| D-91 | T2 tenants.why, webhooks.why; T1 graded.table row 5, graded.deep[4]; T4 productize.why | Cassi grades "Multi-tenant isolation" and "replayed / out-of-order events", asks if totals match and a re-run is safe, and wants you to "tell a one-off from a missing platform feature, and scope a build honestly" | Correct | All exact in its rubric (a 90-minute exercise with a "Prove it" step). | [Source](https://github.com/cassi-home/pawtrack-integration-challenge) | 2026-12-23 |
| D-92 | T4 productize.why | Coframe wants to know how the design would work for other customers | Correct | The video must cover productionization: "how would you make this work for other customers?" | [Source](https://github.com/Coframe/fde-take-home) | 2026-12-23 |
| D-93 | T3 idempotency.why, ratelimits.why | Gusto's posting names "idempotency, and failure modes, not just happy-path builds"; Celonis asks for "pagination, rate limits, and incremental (delta) loads" | Correct | Both postings were live on 2026-12-23 with this wording. | [Source](https://job-boards.greenhouse.io/gusto/jobs/8248374), [Source](https://job-boards.greenhouse.io/celonis/jobs/8037540003?gh_jid=8037540003) | 2026-12-23 |
| D-94 | T1 graded.deep[3] | Ramp treats engineering skill as a bar to pass, not to maximize; "After that, drive, care for the customer and clear communication decide" | Partly right | First sentence right: Ramp sees "technical performance as a bar to pass but avoid[s] optimizing it further", and checks fundamentals including system design. The second sentence goes further than the post: Ramp names drive first, as "the single best predictor of real-world performance", and lists customer empathy and communication as other axes, but never says they decide. | [Source](https://builders.ramp.com/post/forward-deployed-engineering) | 2026-12-23 |
| D-95 | T1 graded.table row 6, kinds.next[1] | OpenAI: "communicate your reasoning"; OpenAI says to ask the recruiter about AI | Correct | Both on the page: AI rules vary by interview and are explained in the prep materials; "If you're unsure, please ask your recruiter before the interview." | [Source](https://openai.com/interview-guide/) | 2026-12-23 |
| D-96 | T1 kinds.next[1] | Anthropic allows no AI help in live interviews or take-homes unless it says otherwise | Correct | Take-homes: "Complete these without Claude unless we indicate otherwise." Live interviews: "no AI assistance unless we indicate otherwise." Page last updated 2025-07-10. | [Source](https://www.anthropic.com/candidate-ai-guidance) | 2026-12-23 |
| D-97 | T4 debug.why | "Cohere calls one of its rounds 'System Design Debugging'" | Partly right | The round name is a heading in one candidate's blog (updated 2026-04-10), which SRC itself files under "Candidates, interviewers and prep sites". Cohere publishes no such name. | [Source](https://gaijineer.co/cohere-forward-deployed-engineer-interview-process) | 2026-12-23 |
| D-98 | T1 kinds.table rows 1, 3, 4, 5 and 8, kinds.more[0], graded.deep[1] | Round shapes reported at Palantir, Databricks, OpenAI, AWS, Google, Microsoft and Cohere | Cannot verify | These rest on candidate reports, forum threads and a former hiring manager's blog (SRC keys starting `a_` and `b_`, plus `djinn` and `fastprep`). Not opened, on purpose. Rows 2, 6 and 7 are backed by employer pages (D-84, D-86, D-88 to D-92), and Palantir's own page (D-83) also supports shape 1. | SRC | 2026-12-23 |
| D-99 | T1 clarify.why; R ideas[7]; T2 apidesign.why | Counts such as "16 employer exercises", "7 of our 56", "16% of the 269 postings" | Cannot verify | The owner's own tallies (SRC group "Our counts"); no outside source exists. | SRC | 2026-12-23 |

### Inferences

- The "Reported at" column in T1 kinds.table could also cite Palantir's own page for shape 1 (`[[palantir]]`). That swaps a forum thread for an employer page. This is optional; nothing in the row is wrong.
- No tracked file names or links an exercise that only a candidate published. These notes add none either.

### Gaps

- The Ramp post is a client-side page; it was read through a page-fetch summary that quoted the two key sentences, not as raw HTML. The post shows no date (SRC says August 2025).

## Key Question 5: Spot check of the "less" topics on cloud and data

### Takeaway

All the spot-checked numbers are right.

### Cited Findings

| ID | File and topic or question id | Claim as written (short) | Verdict | Correct statement | Source | Checked |
|---|---|---|---|---|---|---|
| D-100 | T4 app.deep[0] | RDS with one standby: the switch typically takes 60 to 120 seconds, longer after a large transaction | Correct | AWS gives 60 to 120 seconds as the typical failover time; large transactions or a long recovery add time. | [Source](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.MultiAZ.Failover.html) | 2026-12-23 |
| D-101 | T4 app.deep[0] | The kind with two readable standbys typically needs less than 35 seconds | Correct | Multi-AZ DB cluster: "typically under 35 seconds". | [Source](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/multi-az-db-clusters-concepts-failover.html) | 2026-12-23 |
| D-102 | T4 app.deep[3] | DynamoDB: 1,000 writes a second for one partition, for items up to 1 KB | Correct | 1,000 write units and 3,000 read units a second for each partition; one write unit is one write a second of up to 1 KB. | [Source](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/bp-partition-key-design.html) | 2026-12-23 |
| D-103 | T4 app.deep[4] | A presigned link can last up to 7 days, but ends earlier if the credentials behind it expire | Correct | 7 days with IAM user credentials and Signature Version 4; temporary credentials cap it. | [Source](https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-presigned-url.html) | 2026-12-23 |
| D-104 | T3 batch.deep[1] | Fivetran syncs every 6 hours unless you change it | Correct | "By default, Fivetran syncs your data ... every six hours." | [Source](https://fivetran.com/docs/core-concepts/syncoverview) | 2026-12-23 |
| D-105 | T3 batch.deep[1] | Snowpipe usually loads a file within a minute, without a guarantee | Correct | "Typically within a minute"; "Snowflake doesn't guarantee load latency." | [Source](https://docs.snowflake.com/en/user-guide/data-load-snowpipe-intro) | 2026-12-23 |
| D-106 | T1 numbers.deep[2], numbers.deep[3]; T4 app.deep[5] | 99.9% = 43 minutes in 30 days, 8 h 45 min a year; 99.95% = 4 h 22 min; 99.99% = 52 minutes; five parts at 99.9% = 99.5% = 3.6 hours in 30 days; three parts at 99.99% = 99.97% | Correct | All recomputed (0.999 to the 5th is 0.995; 720 hours x 0.005 = 3.6). | Math | 2026-12-23 |

### Gaps

- Not checked: DynamoDB conditional writes (`ddb_items`), PostgreSQL partial unique indexes (`pg_partial`), the AWS availability page (`aws_avail`; only its math), Google's canary definition and golden signals (`sre_monitor`), and the cross-account role advice in T2 network.

## Key Question 6: Is the math in the examples, quiz and scenarios right?

### Takeaway

Yes. Every sum that was recomputed is right, and every quiz answer that rests on a number or a vendor fact is right.

### Cited Findings

| ID | File and topic or question id | Claim as written (short) | Verdict | Correct statement | Source | Checked |
|---|---|---|---|---|---|---|
| D-107 | T1 numbers.table, structure.deep[4]; T2 crm.deep[1], sync.deep[5], webhooks.ex, basics.ex; T3 queue.ex, queue.deep[2], ratelimits.ex, retries.ex; T4 app.ex, golive, pilot lines | Worked sums | Correct | 5 record types every minute = 7,200 calls a day, about 5% of 135,000. 600,000 / 100 / 10 = 10 minutes. 18,000 backlog cleared within the hour. 42,000 waiting, empty by about 9:56. 180,000 at 80 against 50 arriving = 100 minutes. Backoff 1 + 2 + 4 + 8 + 16 + 32 + 60 = 123 seconds. 1,250 / 65 = 20 servers in each zone. 18,000 a day is one every 5 seconds. Canary 5% x 20% = 1%. Pilot 1 minus 0.9 to the 12th = 72%, to the 30th = 96%. The 30-minute round adds up to 30. | Math | 2026-12-23 |
| D-108 | Q design-07, -10, -12, -19, -20, -21, -22, -23, -25, -33, -41 | Right answers | Correct | design-12: 1,420 + 110 = 1,530. design-19: 36,000 / (30 minus 20) = 1 hour. design-22: 3 x 3 x 3 = 27. design-23: 2,400 calls at 5.5 a second, about 7 minutes. design-25: the database gets 10 times its load. design-33: 42%. design-41: 1%. design-07, -10, -20 and -21: see D-5, D-6, D-28, D-22. | See the rows named | 2026-12-23 |
| D-109 | S sol-des-03, sol-des-04, sol-des-05 | Scenario sums | Correct | 400 buses every 20 seconds = 20 positions a second. 20,000 x 4 / 3,600 = 22 requests a second; times 5 = 110; at 65 per server, 2 per zone lets one zone carry it all. 5,000 x 4 = 20,000 rows a day. | Math | 2026-12-23 |

### Gaps

- The other 42 quiz items are judgment questions with no number or vendor fact to check; they were read but not scored.
- R (`design-review.js`) was checked only where its lines repeat a topic claim (ideas[7], ideas[12], ideas[13]).

## Fixes needed

Only the Partly right rows. No row is Wrong or Outdated. Each fix gives the text as it stands and the text to use instead.

1. D-32, `site/data/interview/design-topics-3.js`, topic `queue`, `next[0].a`.
   - Now: "The age of the oldest message, because it says how far behind we are. Amazon SQS leaves out messages that already came back three times, so I also count failed tries and the dead-letter queue."
   - Use: "The age of the oldest message, because it says how far behind we are. On a standard queue, Amazon SQS leaves out messages that came back three times or more, so I also count failed tries and the dead-letter queue."
   - Optional: add a source for it, the SQS metrics page https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-available-cloudwatch-metrics.html
   - The research note behind it already says "On an SQS standard queue" (`research/20-light-system-design-2026-12-22.md`, line 843), so only the site text needs the change.

2. D-31, `site/data/interview/design-topics-3.js`, topic `queue`, `deep[4]`.
   - Now: "**A trap with dead letters.** On an SQS standard queue, a message keeps its old age when it moves to the dead-letter queue. Give that queue a longer life, or the message is gone before anyone looks [[sqs_dlq]]."
   - Use: "**A trap with dead letters.** On an SQS standard queue, a message keeps its first send time when it moves to the dead-letter queue, and it expires by that time. The age metric of the dead-letter queue starts again at the move, so the message looks younger than it is. Give that queue a longer life, or the message is gone before anyone looks [[sqs_dlq]]."
   - Same wording in `research/20-light-system-design-2026-12-22.md`, line 846 ("keeps its original age"). Change it there too.

3. D-94, `site/data/interview/design-topics-1.js`, topic `graded`, `deep[3]`.
   - Now: "**A bar to pass.** Ramp treats engineering skill, design included, as a bar to pass and not as something to maximize. After that, drive, care for the customer and clear communication decide [[ramp]]."
   - Use: "**A bar to pass.** Ramp treats technical skill, system design included, as a bar to pass, and does not try to push it higher. It names drive first, as its best sign of how someone will do on the job, and also looks for care for the customer and clear communication [[ramp]]."
   - Same claim in `research/33-design-rounds-second-pass-2026-12-22.md`, line 63 (the Ramp row: "Then drive, care for the customer..."). Change it there too, and in the private version of the guide if it carries the line.

4. D-97, `site/data/interview/design-topics-4.js`, topic `debug`, `why`.
   - Now: "Cohere calls one of its rounds "System Design Debugging" [[gaij_cohere]]."
   - Use: "One candidate's account of a Cohere interview names a round "System Design Debugging" [[gaij_cohere]]."
   - In the JS file the inner quotes are escaped (`\"System Design Debugging\"`); keep them escaped. The research notes do not carry this sentence.

After a change, the repository rules ask for `node tools/subject-picks.js` and then `node check-data.js`, and for a search of `research/20-light-system-design-2026-12-22.md` and `research/33-design-rounds-second-pass-2026-12-22.md` for the same wording.

## Count

- Claims checked: 109 rows (D-1 to D-109). Several rows group two to ten closely linked numbers from the same source.
- Correct: 101.
- Wrong or outdated: 0. (Partly right: 4, rows D-31, D-32, D-94, D-97.)
- Cannot verify: 4 (D-79, D-87, D-98, D-99).
- Changed in 2026 and already right in the guide: Claude models and prices (D-53), the Foundry IQ rename (D-66), the MCP spec version (D-51), and Stripe's current version name (D-24, not named in the guide). Changed and not in the guide: the AWS Lambda timeout (Key Question 1, Inferences).

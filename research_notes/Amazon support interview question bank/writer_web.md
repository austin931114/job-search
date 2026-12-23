# Hand-over: follow-up chains for Web and Mobile Development (2026-12-23)

Area: Web and Mobile Development, also called Developer and Mobile Services (Serverless), in the AWS Support Engineer II technical interviews.

Files written:
- `site/data/guide/support-chains-web.js`: 9 guide sections, 33 chains, 77 follow-ups.
- `site/data/q/chains-web.js`: 20 quiz questions, chw-01 to chw-20.

The brief asked for 24 to 32 chains. There are 33, because the coordinator asked for two more chains, for B066 and B076.

Each chain has:
- a tier tag
- an opening question with a spoken answer of 142 to 163 words
- 2 or 3 follow-ups that go one level down each time: a definition, then a failure, then the layer below, then the exact setting, command or number
- key terms
- sources

There are no candidate details, no recruiter names and no online assessment text.

## Sections and chains

The bank ids are the row ids in `bank_scores_before.md`.

### sup-ch-lambda: subject lambda, topic serverless

| Chain (opening question) | Follow-ups | Tag | Bank ids |
|---|---|---|---|
| A function fails on some calls only | 3 | More | B060, B059, B061 |
| The exact name of the concurrency setting (resume check) | 3 | More | B057, B062 |
| One bad SQS message makes good ones repeat | 2 | More | B067 |
| One bad record blocks a stream (Kinesis or DynamoDB) | 3 | More | B066 (was Shallow) |
| Events from S3 are lost without an error | 3 | More | B064 |
| Cold starts: what are your options? | 3 | Less | none exact (B058 is near) |

### sup-ch-apigw: subject apigw, topic serverless

| Chain (opening question) | Follow-ups | Tag | Bank ids |
|---|---|---|---|
| 502, 504 or 500: what each one tells you | 3 | More | B068, B069 |
| 403 Missing Authentication Token with no authentication | 2 | More | B070 |
| 429 at peak hours | 2 | More | B071, B062 |
| A CORS error in the browser, but Postman works | 2 | More | B072, B073 |

### sup-ch-apifault: subject api-fault, topic web

| Chain (opening question) | Follow-ups | Tag | Bank ids |
|---|---|---|---|
| It works from the laptop and fails from the server | 2 | More | B055, B073 |
| 200, but no resource, while your own test works | 3 | More | B054 |
| A slow API: where do the seconds go? | 3 | More | B053, B087 |
| Random 502s behind a load balancer | 2 | More | B056, B012 |
| S3 answers 503 Slow Down | 3 | Less (one vendor list is the only evidence) | B076 (was Shallow), B074 |

### sup-ch-messages: subject messages, topic web

| Chain (opening question) | Follow-ups | Tag | Bank ids |
|---|---|---|---|
| Customers charged twice | 2 | More | B065 |
| Messages pile up in a dead-letter queue | 2 | More | B067 |
| A message or event that never arrives (SNS to SQS, EventBridge) | 2 | Less | none exact (B047 is near) |
| A Step Functions execution failed | 2 | Less | none |

### sup-ch-dynamo: subject dynamo, topic web

| Chain (opening question) | Follow-ups | Tag | Bank ids |
|---|---|---|---|
| Throttling with capacity left | 2 | More | B086, B074 |
| A write refused on purpose (conditional writes, transactions) | 2 | Less | B065, in part |

DynamoDB streams are covered by the stream chain in sup-ch-lambda. The dynamo section links to that chain by its title.

### sup-ch-iam-app: subject iam, topic web

| Chain (opening question) | Follow-ups | Tag | Bank ids |
|---|---|---|---|
| AccessDenied when the app writes to S3 | 2 | More | B077, B075 |
| The SDK picked the wrong credentials (AccessDenied or ExpiredToken) | 2 | More | B077 |
| Reading a bucket in another account | 2 | More | B077 |

### sup-ch-signin: subject signin, topic api

| Chain (opening question) | Follow-ups | Tag | Bank ids |
|---|---|---|---|
| 401 after a while, and sometimes 403 | 2 | More | B070, B085 |
| User pools and identity pools | 2 | Less | B085 |

### sup-ch-web-basics: subject open, topic webbase

| Chain (opening question) | Follow-ups | Tag | Bank ids |
|---|---|---|---|
| Type a URL and press Enter, then HTTPS | 3 | More | B092, B049, B106, B078 |
| What makes an API RESTful | 2 | More | B048, B052 |
| Cookies, sessions and random logouts | 2 | Less | B085 |

### sup-ch-code: subject code-data, topic web

code-data is the closest fit, because it reads web#code-python. The Git chain would also fit the subject `git`, and the chmod chain the subject `process`. The parent may want to add sup-ch-code to their `deeper` lists. I kept to one subject per section, as the brief asked.

| Chain (opening question) | Follow-ups | Tag | Bank ids |
|---|---|---|---|
| Undo a bad commit on a shared branch | 2 | More (reported first-hand) | B082 |
| chmod 777 as a fix | 2 | More (reported first-hand) | B135 |
| A memory leak in a long-running service | 3 | More (reported first-hand) | B084 |
| Processes, threads and the GIL | 2 | Less | B083, B127 |

## Quiz questions (q/chains-web.js)

Every question is a symptom to diagnose, and each wrong option has a reason. None repeats an existing question; I checked for overlap with webaws-07, 08, 09, 10, 29, 34, 37, sls-05 to 07 and core-22.

| Id | Topic | Tag | What it tests |
|---|---|---|---|
| chw-01 | serverless | more | cold start shown by Init Duration |
| chw-02 | serverless | less | SnapStart copies init state into every environment |
| chw-03 | serverless | more | most you can reserve (unreserved minus 100) |
| chw-04 | serverless | more | provisioned concurrency unused because the call goes to $LATEST |
| chw-05 | serverless | more | stream batch response ignored without ReportBatchItemFailures |
| chw-06 | serverless | more | receipt handle used as itemIdentifier fails the whole batch |
| chw-07 | serverless, streaming | more | SQS on-failure destination holds only metadata; records expired |
| chw-08 | serverless | more | reserved concurrency 0 drops async events when there is no destination |
| chw-09 | serverless | less | destination against DLQ for error details |
| chw-10 | serverless, web | more | edge-optimized REST API can't raise 29 s |
| chw-11 | serverless, web | more | non-proxy integration returns Lambda errors as 200 |
| chw-12 | web, aws-core | more | environment variable keys win over the instance role |
| chw-13 | web, aws-core | more | pasted temporary credentials expire |
| chw-14 | web, databases | more | wrong Region gives ResourceNotFoundException |
| chw-15 | web, api | less | identity pool authenticated role lacks s3:PutObject |
| chw-16 | web, databases | less | TransactionCanceledException: nothing written |
| chw-17 | web, databases | less | stream view type can't be edited |
| chw-18 | web | more | FIFO group blocked by one message |
| chw-19 | web | less | content-based dedup with a timestamp in the body |
| chw-20 | web, aws-core | less | S3 503 Slow Down under one date prefix |

Where each question lands (from `node tools/subject-picks.js`):
- lambda: chw-01 to 09, 11, 14, 17
- apigw: chw-04, 10, 11
- api-fault: chw-10, 20
- messages: chw-07, 17, 18, 19
- dynamo: chw-14, 16, 17
- iam: chw-12, 13, 15
- signin: chw-13, 15
- http: chw-10, 11, 20

## Edits to site/data/subjects.js

Each edit is on one line, inside an existing subject.
- `open`: deeper `sup-web sup-web-path` becomes `sup-web sup-web-path sup-ch-web-basics`.
- `api-fault`: added `deeper: 'sup-ch-apifault', q: 'chw-20'`.
- `apigw`: added `deeper: 'sup-ch-apigw'`.
- `signin`: deeper `sup-auth` becomes `sup-auth sup-ch-signin`.
- `lambda`: deeper `sup-dep-lambda` becomes `sup-dep-lambda sup-ch-lambda`, and I added `q: 'chw-04 chw-07'`. Without that q, find patterns in other subjects took these two questions.
- `messages`: added `deeper: 'sup-ch-messages'`.
- `dynamo`: added `deeper: 'sup-ch-dynamo'`.
- `iam`: deeper becomes `sup-dep-iam sup-dep-ssm sup-ch-iam-app`.
- `code-data`: deeper becomes `sol-code dai-py sup-ch-code`.

## Facts checked, with sources

Every page below was fetched on 2026-12-23, except for two cases:
- Two re:Post pages could not be fetched (HTTP 403). The earlier research notes had read them: malformed-502-api-gateway and api-gateway-cors-errors.
- One fact was not fetched, as marked in the list.

**Lambda**
- Reserved concurrency: set with PutFunctionConcurrency, field ReservedConcurrentExecutions.
  - It is both the minimum and the maximum, at no extra charge.
  - You can reserve at most the unreserved concurrency minus 100.
  - Setting it to 0 throttles the function.
  - Source: https://docs.aws.amazon.com/lambda/latest/dg/configuration-concurrency.html
- Provisioned concurrency: not on $LATEST, and it costs extra.
  - It cannot be higher than reserved concurrency.
  - About a 10 percent buffer is suggested.
  - Related names: LambdaProvisionedConcurrencyUtilization and AWS_LAMBDA_INITIALIZATION_TYPE.
  - Source: https://docs.aws.amazon.com/lambda/latest/dg/provisioned-concurrency.html
- Logs:
  - The REPORT fields and the Logs Insights queries for timeouts, memory, cold-start share and top billed duration.
  - Source: https://docs.aws.amazon.com/lambda/latest/dg/monitoring-cloudwatchlogs-view.html
- Init:
  - Init is limited to 10 seconds and is retried at the first call.
  - INIT_REPORT shows Status: timeout.
  - Source: https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtime-environment.html
- The error text "Sandbox.Timedout": https://docs.aws.amazon.com/lambda/latest/dg/troubleshooting-invocation.html
- 1,769 MB gives the equivalent of one vCPU: https://docs.aws.amazon.com/lambda/latest/dg/configuration-memory.html
- Metric names: https://docs.aws.amazon.com/lambda/latest/dg/monitoring-metrics-types.html
- Through API Gateway, a Lambda throttle gives 500 and a function error gives 502: https://docs.aws.amazon.com/lambda/latest/dg/services-apigateway-errors.html
- SQS partial batch responses:
  - The batchItemFailures shape, and the cases that count as complete failure or complete success.
  - Throwing an error fails the whole batch.
  - The FIFO rule.
  - Source: https://docs.aws.amazon.com/lambda/latest/dg/services-sqs-errorhandling.html
- Visibility timeout at least 6 times the function timeout, maxReceiveCount at least 5: https://docs.aws.amazon.com/lambda/latest/dg/services-sqs-configure.html
- MaximumConcurrency 2 to 1,000, and FIFO concurrency is capped by the number of message groups: https://docs.aws.amazon.com/lambda/latest/dg/services-sqs-scaling.html
- Streams:
  - The sequence number is the itemIdentifier, and Lambda checkpoints at the lowest failure.
  - The response is ignored without ReportBatchItemFailures.
  - Sources: https://docs.aws.amazon.com/lambda/latest/dg/services-ddb-batchfailurereporting.html and https://docs.aws.amazon.com/lambda/latest/dg/services-kinesis-batchfailurereporting.html
- With default settings, a bad record can block a DynamoDB stream shard for up to one day: https://docs.aws.amazon.com/lambda/latest/dg/services-dynamodb-errors.html
- Kinesis:
  - A bad record can block a shard for up to one week.
  - An SQS or SNS destination gets only metadata (shardId, startSequenceNumber, endSequenceNumber, streamArn). An S3 destination also gets the payload.
  - Source: https://docs.aws.amazon.com/lambda/latest/dg/kinesis-on-failure-destination.html
- MaximumRetryAttempts: -1 (the default, no limit) to 10,000.
  - MaximumRecordAgeInSeconds: -1 (the default), or 60 to 604,800.
  - BisectBatchOnFunctionError is false by default.
  - Source: https://docs.aws.amazon.com/lambda/latest/api/API_CreateEventSourceMapping.html
- Async calls:
  - 2 retries by default, after 1 minute and then 2 minutes.
  - Throttles are retried for up to 6 hours.
  - Retries can be set from 0 to 2, and the event age from 60 to 21,600 seconds.
  - Sources: https://docs.aws.amazon.com/lambda/latest/dg/invocation-async-configuring.html and https://docs.aws.amazon.com/lambda/latest/api/API_PutFunctionEventInvokeConfig.html
- Dead-letter queue against destinations:
  - What each one holds, and the destination types.
  - DeadLetterErrors and DestinationDeliveryFailures.
  - With reserved concurrency 0, events go straight to the DLQ or destination.
  - Source: https://docs.aws.amazon.com/lambda/latest/dg/invocation-async-retain-records.html
- SnapStart:
  - The runtimes it supports and where it can't be used.
  - The uniqueness problem and the cost.
  - Restore Duration in the REPORT line.
  - Sources: https://docs.aws.amazon.com/lambda/latest/dg/snapstart.html and https://docs.aws.amazon.com/lambda/latest/dg/snapstart-monitoring.html
- X-Ray subsegments, and sampling of 1 per second plus 5 percent: https://docs.aws.amazon.com/lambda/latest/dg/services-xray.html

**API Gateway**
- REST integration timeout:
  - 50 ms to 29 s.
  - Regional and private APIs can raise it, possibly with a lower throttle quota.
  - Edge-optimized APIs cannot.
  - Source: https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-execution-service-limits-table.html
- HTTP API: 30 s at most: https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-quotas.html
- 10,000 rps with a burst of 5,000. The burst is not adjustable, and some Regions are lower: https://docs.aws.amazon.com/apigateway/latest/developerguide/limits.html
- Gateway response types and their status codes: https://docs.aws.amazon.com/apigateway/latest/developerguide/supported-gateway-response-types.html
- Access log variables:
  - $context.integration.status is the function code's status for a Lambda proxy integration.
  - $context.integration.integrationStatus is the Lambda service's status.
  - Source: https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-variables-for-access-logging.html
- An HTTP API ignores backend CORS headers when CORS is configured on it: https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-cors.html
- In a non-proxy integration, Lambda errors come back as 200 by default, and the selection pattern matches errorMessage: https://docs.aws.amazon.com/apigateway/latest/developerguide/handle-errors-in-lambda-integration.html
- A private API needs a resource policy, and a VPC endpoint policy can also limit it: https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-private-api-create.html
- An HTTP API with no matching route returns {"message":"Not Found"}: https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-routes.html
- "Don't use API keys for authentication or authorization": https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-api-usage-plans.html

**SQS, SNS, EventBridge, Step Functions**
- Pages fetched:
  - sqs-dead-letter-queues
  - sqs-configure-dead-letter-queue-redrive
  - API_StartMessageMoveTask: DestinationArn blank means the original source queues; at most 500 messages per second
  - FIFO-queues-exactly-once-processing
  - using-messagededuplicationid-property: "acknowledged but not delivered"
  - FIFO-queues-understanding-logic
  - sqs-visibility-timeout
  - sqs-available-cloudwatch-metrics
  - sns subscribe-sqs-queue-to-sns-topic
  - sqs-key-management
  - sns-message-filtering-scope
  - sns-monitoring-using-cloudwatch
  - eb-troubleshooting
  - eb-monitoring
  - S3 EventBridge
  - step-functions concepts-error-handling: Retry defaults 1 s, 3 tries, rate 2.0; States.Permissions
  - redrive-executions: Standard only, 14 days
  - sfn-best-practices: retry Lambda.ServiceException
- Powertools idempotency stores its records in DynamoDB (or Valkey or Redis): https://docs.aws.amazon.com/powertools/python/latest/utilities/idempotency/

**DynamoDB**
- Pages fetched:
  - TroubleshootingThrottling: the throttling reasons
  - Programming.Errors: ResourceNotFoundException means the table doesn't exist or is still being created
  - contributorinsights_HowItWorks
  - on-demand-capacity-mode: double the peak, and the 30 minutes
  - WorkingWithItems
  - Expressions.ConditionExpressions
  - BestPractices_ImplementingVersionControl
  - transaction-apis
  - API_TransactWriteItems: the reasons are in action order; None and ConditionalCheckFailed
  - Streams: view types, and that the view type can't be edited
  - HowItWorks.ReadConsistency
- These two are from the research notes and were not fetched again:
  - Partition limits of 3,000 RCU and 1,000 WCU: bp-partition-key-design
  - GSI back pressure: gsi-throttling

**IAM, SDK, S3, Cognito**
- IAM troubleshoot_access-denied: the message names the policy type.
- STS DecodeAuthorizationMessage.
- STS GetCallerIdentity: no permissions needed; returns Account, Arn and UserId.
- boto3 credentials: the search order.
- EC2 instance-metadata-security-credentials: credentials are rotated, with new ones at least 5 minutes before the old ones expire. The page iam-roles-for-amazon-ec2 does not say this.
- S3 example-walkthroughs-managing-access-example2.
- S3 about-object-ownership: Bucket owner enforced covers existing objects too.
- S3 consistency model.
- S3 optimizing-performance: 3,500 writes and **11,000** reads per second per partitioned prefix.
- S3 optimizing-performance-design-patterns: 503 while S3 scales gradually; the SDKs retry with exponential backoff.
- S3 LogFormat: the Error Code field.
- S3 metrics-dimensions: 5xxErrors.
- The S3 ErrorResponses page would not render, so the code name SlowDown rests on the site's existing text and common use.
- Cognito role-trust-and-permissions.
- Cognito access and ID tokens: 5 minutes to 1 day. The 1-hour default was not verified and is not stated.
- Cognito refresh token: 30 days by default, 60 minutes to 10 years.
- Cognito token-revocation.

**HTTP, TLS, browser**
- RFC 9110: sections 9.2 (method properties), 15.5.2 (401) and 15.5.4 (403).
- RFC 8446, section 1.
- RFC 6066, section 3 (SNI).
- MDN Set-Cookie.
- MDN CORS guide: no * wildcard when credentials are sent.
- MDN Access-Control-Allow-Credentials: credentials "include".
- curl manual: the -w times are measured from the start.
- ALB load-balancer-troubleshooting: the 502 causes.
- ALB load-balancer-access-logs: elb_status_code and target_status_code.
- ALB edit-load-balancer-attributes: idle timeout of 60 s.
- CloudFront cnames-and-https-requirements: the certificate must be in us-east-1.

**Python, Git, Linux**
- docs.python.org:
  - glossary: GIL, generator, immutable
  - threading
  - free-threading howto
  - what's new in 3.14 (PEP 779)
  - compound_stmts: default values
  - tracemalloc
  - gc
  - FAQ: i = i+1 is not atomic
  - asyncio-dev: blocking code
  - tutorial: looping over a file is memory efficient
- git-scm:
  - revert
  - reset: --mixed is the default
  - reflog
  - restore: --staged
  - push: --force-with-lease
- man7:
  - chmod: x means search for directories; the restricted deletion flag
  - namei: -l

Not stated anywhere, because I could not verify them:
- the exact message of a resource-policy deny in API Gateway
- the wording of the 429 message
- the text "Invalid permissions on Lambda function"
- the default lifetime of Cognito tokens
- the default expiry of an AppSync API key
- how SQS behaves when ReportBatchItemFailures is off and the function returns normally (the page does not say)

## Existing site facts that look wrong, or need a look

I did not edit any of these files.
1. **S3 read rate.** The S3 performance page now says 11,000 GET or HEAD requests per second per partitioned prefix, not the older 5,500. I searched site/data, research and reports for 5,500 next to S3 or prefix, and found nothing. If a private guide or a note outside those folders says 5,500, it is out of date.
2. **RFC 8446** is marked as obsoleted by RFC 9846. Pages that cite RFC 8446 for TLS 1.3, including my own section, are still accurate on the points they cite. A later pass may want to cite RFC 9846.
3. **Possible candidate detail in sup-dep-lambda** (guide/support-deploy.js, owned by another session). Its model answer starts with a first-person claim about the candidate's own experience and bridges from a named past project. That may be a candidate detail in a public file. Please have the owner of that file check it against the privacy rule.
4. Checked and consistent with primary sources:
   - the 500 for a throttled Lambda function in sup-dep-lambda
   - the SnapStart limits
   - the 5-minute FIFO deduplication interval
   - the X-Ray sampling rule
   - the 30-minute Lambda timeout since November 2026

## Checks

- `node tools/subject-picks.js` wrote site/data/picks.js: 198 subjects, 1096 places.
- `node tools/subject-picks.js --check` said: site/data/picks.js is up to date.
- The last lines of `node check-data.js`:

```
Note: interview guide hire: 33 topics, 33 model answers, 0 scenarios, 45 practice questions, 145 sources
Note: study map: 198 subjects, 23 job families, 143 study sheets. On no sheet: db-server
No problems found.
```

An earlier run showed 4 problems in other sessions' sections: sup-ch-route, sup-ch-hybrid, sup-ch-aws-path and sup-ch-ec2 belonged to no subject. They were gone by the final run.

Render test:
- I served the site with a scratch answer log: `ANSWERS_FILE=<scratchpad>/answers-test.jsonl node serve.js 8391`.
- Pages viewed: subject.html?id=lambda and guide.html#sup-ch-apifault.
- The chains, callouts, follow-up boxes and links render, and the console shows no errors.
- No answers were written, and the server is stopped.

## Corrections after the second review, 2026-12-23

- sup-ch-lambda: "Function times out during Init phase (Sandbox.Timedout)" is a heading in the Lambda troubleshooting guide, not the logged text. The caller gets "Task timed out after N seconds". Source: https://docs.aws.amazon.com/lambda/latest/dg/troubleshooting-invocation.html
- "Cold starts: what are your options?" is now More important, because cold starts are in study-first topic 8 of research/43.

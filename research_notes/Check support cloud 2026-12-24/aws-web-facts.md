# AWS and web: facts checked in the texts older than 2026-12-23 23:35

Facts compared with a source or by a command: 595 (right 589, partly 4, wrong 2). Errors reported: 6.

## Errors

### E1 low web#api-codes
File: site/data/interview/web-topics-2.js
Field: next[3].a (the question about 502 and 504)
Now: "A crash gives a 502 too. The execution log then says \"Execution failed due to configuration error\"."
Correct: "A crash gives a 502 too. In the execution log, a badly shaped reply shows as \"Execution failed due to configuration error\", and a crash as \"Lambda execution failed with status 200 due to customer function error\"."
Why: The quoted line belongs to a reply with the wrong shape. After a crash the log names the customer's function, so the sentence sends the reader to the wrong line.
Source: https://repost.aws/knowledge-center/malformed-502-api-gateway | "Lambda execution failed with status 200 due to customer function error: [Errno 13] Permission denied: '/var/task/lambda_function.py'."
Also in: nowhere else (searched for both log lines).
Sure: quite sure. AWS shows both lines as the two examples of a 502. The sentences before it in the same answer are new, only the last one is old.

### E2 medium gp3
File: site/data/t/aws-core.js
Field: ex and test (word gp3)
Now: "A customer moves a 2 TiB volume from gp2 to gp3 and disk I/O gets slower. gp2 gave 6,144 IOPS (3 per GiB); gp3 starts at 3,000. They must provision at least 6,144 IOPS on gp3." and "Changing gp2 to gp3 needs no detach; for a large gp2 volume, provision at least the IOPS it had."
Correct: ex: "A customer restores a snapshot of a 2 TiB gp2 volume as a new gp3 volume, and disk I/O gets slower. gp2 gave 6,144 IOPS (3 per GiB), and a new gp3 volume starts at 3,000. They must set at least 6,144 IOPS." test: "Changing gp2 to gp3 needs no detach. If you leave IOPS empty in that change, EBS keeps at least the IOPS the volume had. On a new gp3 volume, set them yourself."
Why: When the type of an existing volume is changed and no IOPS are given, EBS sets the old performance or the gp3 baseline, whichever is higher. The example says the opposite, so it blames a cause that AWS prevents. It can still happen when a new volume is made, or when someone writes 3,000 into the change.
Source: https://docs.aws.amazon.com/ebs/latest/userguide/ebs-modify-volume.html | "If you change the volume type from gp2 to gp3 without specifying IOPS or throughput performance, Amazon EBS automatically provisions performance. It uses either the equivalent performance of the source gp2 volume or the baseline gp3 performance, whichever is higher."
Also in: nowhere else (searched for 6,144 and for gp2 with gp3; site/data/guide/changes.js, chg-disk, is fine).
Sure: fairly sure. The API page of ModifyVolume still says that the default is 3,000 after a change to gp3, so two AWS pages disagree. The user guide is the more exact one, with an example. A test volume in an AWS account would settle it.

### E3 low web#trail
File: site/data/interview/web-topics-3.js
Field: next[0].a (What doesn't CloudTrail's event history show?)
Now: "For those, set up a trail or an event data store."
Correct: "For those, set up a trail. (An event data store in CloudTrail Lake can do it too, but Lake takes no new customers since May 31, 2026.)"
Why: A customer who never used CloudTrail Lake can't create an event data store any more. The site says so in two other places.
Source: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-lake-service-availability-change.html | "AWS CloudTrail Lake will no longer be open to new customers starting on May 31, 2026."
Also in: nowhere else. site/data/t/aws-core.js (word CloudTrail) and site/data/guide/support-deploy.js already have the limit.
Sure: sure.

### E5 low web#devicefarm
File: site/data/interview/web-topics-3.js
Field: next question "The app calls an internal server that the test phone can't reach. What can you do?" (line 710)
Now: "If the server is in a VPC, your private network on AWS, connect Device Farm to that VPC. Otherwise allow Device Farm's published address range, or test against a copy that's reachable from the internet."
Correct: "If the server is in a VPC, Device Farm can join that VPC, but only with private or virtual devices, and private devices must be requested from AWS. With the shared public phones, allow Device Farm's published address range, or test against a copy that's reachable from the internet."
Why: The usual public phones can't join a VPC. The text gives it as the first step for everybody.
Source: https://docs.aws.amazon.com/devicefarm/latest/developerguide/vpc-eni.html | "This feature is only available on private devices and on virtual devices. To request private device use on your AWS account, contact us."
Also in: nowhere else (11 places name Device Farm, none of the others speaks about a VPC).
Sure: sure.

### E6 low sup-chd-auto
File: site/data/guide/support-chains-deploy.js
Field: html, the second paragraph of the answer (line 114)
Now: "a CloudWatch alarm can act directly: stop, terminate, reboot or recover the instance, notify through SNS, or open an OpsItem or an incident."
Correct: "a CloudWatch alarm can act directly: stop, terminate, reboot or recover the instance, notify through SNS, or open an OpsItem. (Opening an incident works only for accounts that already use Systems Manager Incident Manager, which takes no new customers since November 7, 2025.)"
Why: The action "incident" belongs to Incident Manager. A new customer can't use it, and the text offers it to everybody.
Source: https://docs.aws.amazon.com/incident-manager/latest/userguide/incident-manager-availability-change.html | "AWS has made the decision to stop accepting new customers to AWS Systems Manager Incident Manager beginning on November 7, 2025, and will no longer be adding any new features or capabilities to Incident Manager going forward."
Also in: nowhere else (searched for OpsItem and Incident Manager).
Sure: sure.

### E7 medium platform-branch, cicd-12, web#eb
File: site/data/t/cicd.js
Field: test of the word "Platform branch (Elastic Beanstalk)" (line 472)
Now: "Move off a retired branch with a cloned environment and a blue/green URL swap."
Correct: "Move off a retired branch with a blue/green move: create a new environment on a supported branch, deploy and test the app there, then swap the URLs. A clone doesn't help, because it stays on the same branch."
Why: Beanstalk can clone an environment only to another version of the same branch. Whoever says this in a Deployment interview and tries it gets a second environment on the retired branch.
Source: https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/using-features.managing.clone.html | "You can only clone an environment to a different platform version of the same platform branch. A different platform branch isn't guaranteed to be compatible. To use a different platform branch, you have to manually create a new environment, deploy your application code, and make any necessary changes in code and options to ensure your application works correctly on the new platform branch."
Also in: site/data/q/cicd.js line 366, explanation of cicd-12 ("Suggest moving to a supported branch, tested in a cloned environment, with a blue/green URL swap"; the marked answer itself is right); site/data/interview/web-topics-3.js line 352, web#eb, a newer text ("Move to a supported branch: test it in a cloned environment, then swap the addresses").
Sure: sure. Changing the branch in place is also possible (update platform version, or the AWS CLI), but AWS names the new environment with a URL swap as best practice.

## Checked

- lambda-timeout, lam-limits | Lambda timeout: 3 s default, 1,800 s (30 min) maximum | right | https://docs.aws.amazon.com/lambda/latest/dg/configuration-timeout.html
- lambda-managed-instances | Managed Instances: 5,400 s for async and event source mappings, except Amazon MQ and DocumentDB | right | https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html
- lam-limits | Memory 128 MB to 10,240 MB in 1 MB steps | right | https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html
- lam-limits, sup-ch-lambda | 1,769 MB has the equivalent of one vCPU | right | https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html
- lam-conc, lambda | Default 1,000 concurrent executions per Region, shared by all functions | right | https://docs.aws.amazon.com/lambda/latest/dg/lambda-concurrency.html
- lam-conc | A new account may start with a lower concurrency quota | right | https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html
- lam-conc | One function grows by at most 1,000 environments every 10 seconds | right | https://docs.aws.amazon.com/lambda/latest/dg/scaling-behavior.html
- lam-sometimes, webaws-16 | Synchronous call: 6 MB in and 6 MB out | right | https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html
- chg-lambda | Asynchronous event 1 MB | right | https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html
- chg-lambda | Streamed response 200 MB | right | https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html
- sup-dep-lambda | .zip uploaded directly 50 MB, unzipped with layers 250 MB, container image 10 GB | right | https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html
- sup-dep-lambda | /tmp 512 MB by default, up to 10,240 MB | right | https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html
- lam-pack, sup-dep-lambda | At most 5 layers per function | right | https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html
- core-31, chg-lambda | A MicroVM runs up to 8 hours | right | https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html
- lam-web | Web Function: 64 requests at once per copy, up to 128 | right | https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html
- lam-web | Web Function: request timeout 30 s by default, 15 minutes at most | right | https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html
- chg-lambda | Node.js 20 runtime deprecated April 30, 2026 | right | https://docs.aws.amazon.com/lambda/latest/dg/runtime-support-policy.html
- chg-lambda | provided.al2 deprecated July 31, 2026 | right | https://docs.aws.amazon.com/lambda/latest/dg/runtime-support-policy.html
- chg-lambda | Python 3.10 deprecated October 31, 2026 | right | https://docs.aws.amazon.com/lambda/latest/dg/runtime-support-policy.html
- chg-lambda | .NET 8 deprecated November 10, 2026 | right | https://docs.aws.amazon.com/lambda/latest/dg/runtime-support-policy.html
- chg-lambda | Blocks for most of these on July 29, 2027 (create) and August 31, 2027 (update) | right | https://docs.aws.amazon.com/lambda/latest/dg/runtime-support-policy.html
- chg-lambda | Notice at least 180 days ahead, block create 30 days and update 60 days after deprecation at the earliest | right | https://docs.aws.amazon.com/lambda/latest/dg/runtime-support-policy.html
- chg-lambda | Newest runtimes: Node.js 26, Python 3.15, Java 25, .NET 10, Ruby 4.0 | right | https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html
- lam-conc, webaws-32 | Reserved concurrency is a share and also the maximum, and free | right | https://docs.aws.amazon.com/lambda/latest/dg/lambda-concurrency.html
- chw-03, sup-ch-lambda | You can reserve the unreserved concurrency minus 100 | right | https://docs.aws.amazon.com/lambda/latest/dg/configuration-concurrency.html
- lam-conc | Reserved concurrency 0 stops the function | right | https://docs.aws.amazon.com/lambda/latest/dg/configuration-concurrency.html
- chw-08 | At reserved concurrency 0 async events go to the DLQ or destination without retries | right | https://docs.aws.amazon.com/lambda/latest/dg/invocation-async-retain-records.html
- chw-04, sup-ch-lambda | Provisioned concurrency never works on $LATEST | right | https://docs.aws.amazon.com/lambda/latest/dg/provisioned-concurrency.html
- sup-ch-lambda, chw-04 | AWS suggests a 10 percent buffer for provisioned concurrency | right | https://docs.aws.amazon.com/lambda/latest/dg/provisioned-concurrency.html
- sup-ch-lambda | Application Auto Scaling metric LambdaProvisionedConcurrencyUtilization | right | https://docs.aws.amazon.com/lambda/latest/dg/provisioned-concurrency.html
- lam-async, webaws-07 | Failed async event: two more tries, after 1 minute and 2 minutes | right | https://docs.aws.amazon.com/lambda/latest/dg/invocation-async-error-handling.html
- lam-async, lam-sometimes | Throttled async events are tried for up to 6 hours | right | https://docs.aws.amazon.com/lambda/latest/dg/invocation-async-error-handling.html
- chw-09, sup-ch-lambda | DLQ attributes RequestID, ErrorCode, first 1 KB of ErrorMessage | right | https://docs.aws.amazon.com/lambda/latest/dg/invocation-async-retain-records.html
- chw-09 | Async destinations: SQS, SNS, S3 (failure only), Lambda, EventBridge | right | https://docs.aws.amazon.com/lambda/latest/dg/invocation-async-retain-records.html
- chw-09 | Invocation record holds request, response, condition (RetriesExhausted) and number of tries | right | https://docs.aws.amazon.com/lambda/latest/dg/invocation-async-retain-records.html
- chw-09 | FIFO queue is not supported as a DLQ of a function | right | https://docs.aws.amazon.com/lambda/latest/dg/invocation-async-retain-records.html
- chw-07 | SQS/SNS destination of a stream gets only metadata; S3 also gets the whole event | right | https://docs.aws.amazon.com/lambda/latest/dg/kinesis-on-failure-destination.html
- webaws-08, sup-ch-messages | Visibility timeout at least 6 times the function timeout | right | https://docs.aws.amazon.com/lambda/latest/dg/services-sqs-configure.html
- sup-ch-messages | maxReceiveCount at least 5 | right | https://docs.aws.amazon.com/lambda/latest/dg/services-sqs-configure.html
- webaws-09 | By default a failed batch returns to the queue as a whole | right | https://docs.aws.amazon.com/lambda/latest/dg/services-sqs-configure.html
- webaws-09 | FIFO with partial batch response: stop at the first failure and return the rest | right | https://docs.aws.amazon.com/lambda/latest/dg/services-sqs-errorhandling.html
- sup-ch-lambda | SQS maximum concurrency 2 to 1,000, not higher than reserved concurrency | right | https://docs.aws.amazon.com/lambda/latest/dg/services-sqs-scaling.html
- sup-ch-lambda | Stream mapping: retries and record age -1 (no limit) by default, bisect false | right | https://docs.aws.amazon.com/lambda/latest/dg/services-ddb-params.html
- sup-ch-lambda | MaximumRetryAttempts up to 10,000, MaximumRecordAgeInSeconds up to 604,800 | right | https://docs.aws.amazon.com/lambda/latest/dg/services-ddb-params.html
- webaws-34 | DynamoDB stream record retried until it is a day old | right | https://docs.aws.amazon.com/lambda/latest/dg/services-ddb-params.html
- chw-05 | ReportBatchItemFailures must be set in FunctionResponseTypes | right | https://docs.aws.amazon.com/lambda/latest/dg/services-ddb-params.html
- sup-ch-lambda | SnapStart only on published versions; not with provisioned concurrency, EFS or /tmp above 512 MB | right | https://docs.aws.amazon.com/lambda/latest/dg/snapstart.html
- sup-ch-lambda | SnapStart for Python and .NET: caching charge of at least 3 hours plus a restore charge | right | https://docs.aws.amazon.com/lambda/latest/dg/snapstart.html
- chw-02 | All SnapStart copies start from one snapshot, so init-time unique values repeat | right | https://docs.aws.amazon.com/lambda/latest/dg/snapstart.html
- lam-url | New function URLs since October 2025 need InvokeFunctionUrl and InvokeFunction | right | https://docs.aws.amazon.com/lambda/latest/dg/urls-auth.html
- lam-url | A function URL points to $LATEST or an alias, not a numbered version | right | https://docs.aws.amazon.com/lambda/latest/dg/urls-configuration.html
- lam-url | Reserved concurrency 0 turns a function URL off with 429 | right | https://docs.aws.amazon.com/lambda/latest/dg/urls-configuration.html
- lam-vpc | After 14 idle days Lambda reclaims the network interface and sets the function to Inactive | right | https://docs.aws.amazon.com/lambda/latest/dg/configuration-vpc.html
- lam-how | Init limited to 10 seconds, then run again in the first call under the function timeout | right | https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtime-environment.html
- lam-how | Reset after a failure does not clear /tmp | right | https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtime-environment.html
- lam-signs, r02 | New log format: REPORT line ends with Status: timeout | right | https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtime-environment.html
- lam-how | Cold starts typically occur in under 1% of calls, and take from under 100 ms to over 1 second | right | https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtime-environment.html
- lam-how | Lambda replaces busy copies every few hours too | right | https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtime-environment.html
- lam-web | A Web Function copy takes 1 to 128 requests at once, 64 by default (maxConcurrencyPerEnvironment) | right | https://docs.aws.amazon.com/lambda/latest/dg/web-functions-how-it-works.html
- lam-web | Active state does not prove that the server starts | right | https://docs.aws.amazon.com/lambda/latest/dg/web-functions-how-it-works.html
- lam-web | App on localhost or the wrong port gives a 502 on the first request; it must use AWS_LAMBDA_HTTP_ENDPOINT | right | https://docs.aws.amazon.com/lambda/latest/dg/web-functions-troubleshooting.html
- lam-web | 404 when CloudFront passes the visitor's Host header | right | https://docs.aws.amazon.com/lambda/latest/dg/web-functions-networking.html
- lam-web | Error header prefixes Platform, Runtime and Application; no header for authorization failures | right | https://docs.aws.amazon.com/lambda/latest/dg/web-functions-troubleshooting.html
- lam-web | 429 from the request rate, the number of environments or the account limits | right | https://docs.aws.amazon.com/lambda/latest/dg/web-functions-troubleshooting.html
- lam-web | Lambda adds no CORS headers for Web Functions | right | https://docs.aws.amazon.com/lambda/latest/dg/web-functions-networking.html
- lam-web | No custom domain and no direct WAF on the endpoint; CloudFront goes in front | right | https://docs.aws.amazon.com/lambda/latest/dg/web-functions-networking.html
- lam-web | Runtimes: Node.js supported, python3.15 in preview and not for production | right | https://docs.aws.amazon.com/lambda/latest/dg/web-functions-runtimes.html
- lam-web | Deployed as a .zip package | right | https://docs.aws.amazon.com/lambda/latest/dg/web-functions-deploying.html
- lam-web | A revision is immutable; roll back by routing traffic to an earlier one | right | https://docs.aws.amazon.com/lambda/latest/dg/web-functions-revisions.html
- lam-conc | Error reasons ConcurrentInvocationLimitExceeded (account) and ReservedFunctionConcurrentInvocationLimitExceeded (function) | right | https://docs.aws.amazon.com/lambda/latest/api/API_Invoke.html
- lam-async | An async call is answered with 202 | right | https://docs.aws.amazon.com/lambda/latest/api/API_Invoke.html
- lam-signs | Throttled calls count neither as Invocations nor as Errors | right | https://docs.aws.amazon.com/lambda/latest/dg/monitoring-metrics-types.html
- lam-signs | Errors carries the time of the invocation, not of the error | right | https://docs.aws.amazon.com/lambda/latest/dg/monitoring-metrics-types.html
- lam-signs | Duration leaves out the cold start | right | https://docs.aws.amazon.com/lambda/latest/dg/monitoring-metrics-types.html
- lam-signs | IteratorAge, AsyncEventsDropped, DeadLetterErrors and ConcurrentExecutions (use Maximum) mean what the table says | right | https://docs.aws.amazon.com/lambda/latest/dg/monitoring-metrics-types.html
- lam-perm, lam-signs | Logs can take 5 to 10 minutes to appear | right | https://docs.aws.amazon.com/lambda/latest/dg/troubleshooting-execution.html
- lam-perm | AWSLambdaBasicExecutionRole gives the right to write logs | right | https://docs.aws.amazon.com/lambda/latest/dg/troubleshooting-execution.html
- lam-sometimes | S3 sends the object key URL-encoded, so a name with a space gives NoSuchKey | right | https://docs.aws.amazon.com/lambda/latest/dg/troubleshooting-execution.html
- lam-pack | Wrong function name: "Handler 'x' missing on module 'y'"; missing file: Unable to import module | right | https://docs.aws.amazon.com/lambda/latest/dg/troubleshooting-deployment.html
- lam-pack | .zip is unpacked into /var/task, which Python searches first; handler and libraries at the root | right | https://docs.aws.amazon.com/lambda/latest/dg/python-package.html
- lam-pack | Python 3.12 and later: --platform manylinux_2_28_x86_64 or manylinux_2_28_aarch64 | right | https://docs.aws.amazon.com/lambda/latest/dg/python-package.html
- lam-pack | Layers are unpacked into /opt; Python looks in /opt/python | right | https://docs.aws.amazon.com/lambda/latest/dg/python-package.html
- lam-vpc | A public subnet gives a function no internet access; it needs a private subnet with a NAT gateway | right | https://docs.aws.amazon.com/lambda/latest/dg/configuration-vpc-internet.html
- lam-vpc | IPv6: ::/0 to an egress-only internet gateway | right | https://docs.aws.amazon.com/lambda/latest/dg/configuration-vpc-internet.html
- lam-vpc | No route to the internet shows as "Task timed out" | right | https://docs.aws.amazon.com/lambda/latest/dg/configuration-vpc-internet.html
- lab, lam-url | Url4xxCount and Url5xxCount count the 4xx and 5xx answers of a function URL | right | https://docs.aws.amazon.com/lambda/latest/dg/urls-monitoring.html
- apigw-throttle | Account limit 10,000 requests a second and a burst of 5,000 in most Regions, shared by all APIs | right | https://docs.aws.amazon.com/apigateway/latest/developerguide/limits.html
- apigw-throttle | Order: usage plan, stage and method, account, AWS Regional limit | right | https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-request-throttling.html
- apigw-throttle | Throttles and quotas are best effort, targets and not a ceiling | right | https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-request-throttling.html
- apigw-throttle | Token bucket: rate adds tokens, burst is the size of the bucket | right | https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-request-throttling.html
- api-compare | Header limits: 20,480 bytes on a REST API, 10,240 bytes for request line and headers on an HTTP API | right | https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-execution-service-limits-table.html
- api-compare, chw-13 | Payload limit 10 MB on REST and HTTP APIs | right | https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-quotas.html
- apigw-timeout | REST API: 29 s by default; Regional and private APIs can ask for more, edge-optimized cannot | right | https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-execution-service-limits-table.html
- apigw-timeout | A longer limit may lower the account's throttle quota | right | https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-execution-service-limits-table.html
- apigw-timeout | HTTP API: at most 30 s, cannot be raised | right | https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-quotas.html
- apigw-timeout | REST APIs stream a reply for up to 15 minutes | right | https://docs.aws.amazon.com/apigateway/latest/developerguide/response-transfer-mode.html
- web-styles | WebSocket API: closed after 10 idle minutes and after 2 hours in any case | right | https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-execution-service-websocket-limits-table.html
- web-styles | WebSocket: 128 KB a message, 32 KB a frame, close code 1009 for a larger frame | right | https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-execution-service-websocket-limits-table.html
- api-compare, api-codes | 403 Missing Authentication Token for a wrong path or method on a REST API | right | https://docs.aws.amazon.com/apigateway/latest/developerguide/supported-gateway-response-types.html
- api-codes | 413 above 10 MB, 415 for an unsupported media type, 429 for THROTTLED and QUOTA_EXCEEDED | right | https://docs.aws.amazon.com/apigateway/latest/developerguide/supported-gateway-response-types.html
- api-codes | 500 for an API configuration error or a failed authorizer, 504 for integration failure and timeout | right | https://docs.aws.amazon.com/apigateway/latest/developerguide/supported-gateway-response-types.html
- apigw-auth | Cognito authorizer without scopes expects an ID token, with scopes an access token | right | https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-enable-cognito-user-pool.html
- apigw-auth | Cognito authorizer: a missing scope gives 401 | right | https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-enable-cognito-user-pool.html
- apigw-auth | JWT authorizer: 401 for a missing, expired or untrusted token, 403 for a missing scope | right | https://docs.aws.amazon.com/apigateway/latest/developerguide/rest-api-jwt-authorizer.html
- apigw-auth, api-codes | The www-authenticate header of the reply gives the reason of a JWT authorizer's 401 | right | https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-troubleshooting-jwt.html
- apigw-auth | Lambda authorizer: missing identity source 401, denied 403, cached policy reused | right | https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-use-lambda-authorizer.html
- web#news | A REST API can check a token itself with a JWT authorizer | right | https://docs.aws.amazon.com/apigateway/latest/developerguide/rest-api-jwt-authorizer.html
- api-codes, apigw-integrations | Lambda refuses the call: 500; the function crashes or answers in the wrong shape: 502 | right | https://docs.aws.amazon.com/lambda/latest/dg/services-apigateway-errors.html
- lam-sometimes | API Gateway never retries a Lambda call | right | https://docs.aws.amazon.com/lambda/latest/dg/services-apigateway-errors.html
- api-codes | HTTP API answers 503 and a REST API 500 when Lambda throttles the function | right | https://repost.aws/knowledge-center/api-gateway-troubleshoot-throttle-error
- api-codes | HTTP API: a missing permission shows as "Internal Server Error", the reason is in $context.integrationErrorMessage | right | https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-troubleshooting-lambda.html
- api-codes | $context.integration.requestId, .status, .integrationStatus and $context.authorizer.error mean what the item says | right | https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-logging-variables.html
- api-codes | A crash writes "Execution failed due to configuration error" in the execution log | wrong | https://repost.aws/knowledge-center/malformed-502-api-gateway
- api-codes | Latency is the whole call, IntegrationLatency the backend's part | right | https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-metrics-and-dimensions.html
- sqs, sqs-queue | Default visibility timeout 30 s | right | https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-visibility-timeout.html
- sqs, sup-ch-messages | ChangeMessageVisibility extends up to 12 hours from the first receive | right | https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-visibility-timeout.html
- sqs | Messages are kept 4 days by default and 14 days at most | right | https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/quotas-messages.html
- sqs, chg-messages | An SQS message can be up to 1 MiB | right | https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/quotas-messages.html
- sup-ch-messages | Standard queue: retention counts from the first send, also in the dead-letter queue | right | https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-dead-letter-queues.html
- sup-ch-messages | Redrive goes to the source queue or another queue of the same type, up to 500 messages a second | right | https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-configure-dead-letter-queue-redrive.html
- sup-ch-messages, sqs | FIFO removes copies sent within 5 minutes; content-based ID is a SHA-256 of the body only | right | https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/FIFO-queues-exactly-once-processing.html
- sup-ch-messages, webaws-26 | Encrypted queue: SNS needs kms:Decrypt and kms:GenerateDataKey on a customer managed key | right | https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-key-management.html
- sns | SNS retries SQS and Lambda over 23 days (100,015 attempts) | right | https://docs.aws.amazon.com/sns/latest/dg/sns-message-delivery-retries.html
- sns | SNS retries email, SMS and mobile push 50 times over 6 hours | right | https://docs.aws.amazon.com/sns/latest/dg/sns-message-delivery-retries.html
- sns | After the last try the message is dropped unless the subscription has a dead-letter queue | right | https://docs.aws.amazon.com/sns/latest/dg/sns-message-delivery-retries.html
- chg-messages, webaws-43 | SNS: 1 MiB only after MaximumMessageSize is raised; default 256 KiB | right | https://docs.aws.amazon.com/sns/latest/dg/large-message-payloads.html
- chg-messages, webaws-43 | Above 256 KiB: only SQS, Data Firehose and Lambda, at most 100 subscriptions | right | https://docs.aws.amazon.com/sns/latest/dg/large-message-payloads.html
- chg-messages | Publishing too large a message fails with InvalidParameter | right | https://docs.aws.amazon.com/sns/latest/dg/large-message-payloads.html
- sup-ch-messages | A filter policy can look at attributes or at the body (FilterPolicyScope) | right | https://docs.aws.amazon.com/sns/latest/dg/sns-message-filtering.html
- events, webaws-24 | EventBridge rule: 24 hours and up to 185 tries, then dropped without a dead-letter queue | right | https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-rule-retry-policy.html
- events | Missing permission on the target is not retried | right | https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-rule-dlq.html
- events | Dead-letter message has the rule, the target and ERROR_CODE, for example NO_PERMISSIONS | right | https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-rule-dlq.html
- events | Newer custom bus: by default 5 retries or 300 seconds | right | https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-custom-bus-retry.html
- events | Newer custom bus: subscribers in place of rules, keeps events 1 to 365 days | right | https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-custom-bus-what-is.html
- events | A classic bus keeps nothing without an archive | right | https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-custom-bus-what-is.html
- sup-ch-messages | S3 sends events to EventBridge only after it is turned on for the bucket | right | https://docs.aws.amazon.com/AmazonS3/latest/userguide/EventBridge.html
- sfn | Standard run up to 1 year, Express run up to 5 minutes | right | https://docs.aws.amazon.com/step-functions/latest/dg/service-quotas.html
- sfn | Standard: exactly once; Express: async at least once, sync at most once | right | https://docs.aws.amazon.com/step-functions/latest/dg/choosing-workflow-type.html
- sfn, chg-messages | 256 KiB between steps and 25,000 history events | right | https://docs.aws.amazon.com/step-functions/latest/dg/service-quotas.html
- sfn, sup-ch-messages | Redrive for Standard runs within 14 days, same input and same definition | right | https://docs.aws.amazon.com/step-functions/latest/dg/redrive-executions.html
- sup-ch-messages | Retry defaults: 1 second, 3 tries, wait doubles | right | https://docs.aws.amazon.com/step-functions/latest/dg/concepts-error-handling.html
- sup-ch-messages | States.Timeout, States.Permissions and States.TaskFailed mean what the text says | right | https://docs.aws.amazon.com/step-functions/latest/dg/concepts-error-handling.html
- iot | Policy changes take 6 to 8 minutes | right | https://docs.aws.amazon.com/iot/latest/developerguide/iot-policies.html
- iot | Disconnected after 1.5 times the keep-alive time | right | https://docs.aws.amazon.com/iot/latest/developerguide/life-cycle-events.html
- iot | Same client ID: the newer connection wins, reason DUPLICATE_CLIENTID | right | https://docs.aws.amazon.com/iot/latest/developerguide/mqtt.html
- iot | No QoS 2; QoS 0 can arrive more than once in IoT Core | right | https://docs.aws.amazon.com/iot/latest/developerguide/mqtt.html
- iot | Persistent session: one hour by default | right | https://docs.aws.amazon.com/iot/latest/developerguide/mqtt.html
- iot | Certificate must be registered and active; describe-endpoint with iot:Data-ATS | right | https://docs.aws.amazon.com/iot/latest/developerguide/diagnosing-connectivity-issues.html
- ddb-throttle, ddb-keys | One partition: 3,000 read units and 1,000 write units a second | right | https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/bp-partition-key-design.html
- ddb-throttle | Up to 5 minutes of unused capacity is saved for bursts | right | https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/burst-adaptive-capacity.html
- ddb-throttle | Read unit 4 KB strong or two eventual reads, write unit 1 KB | right | https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/bp-partition-key-design.html
- ddb-throttle | Adaptive capacity can give a busy item its own partition, up to the partition limit | right | https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/burst-adaptive-capacity.html
- ddb-keys | A Query page holds at most 1 MB; LastEvaluatedKey says that there may be more | right | https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Query.Pagination.html
- sup-core | Standard-IA and One Zone-IA: at least 30 days and 128 KB | right | https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage-class-intro.html
- sup-core | Glacier Instant and Flexible: at least 90 days; Deep Archive: 180 days | right | https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage-class-intro.html
- s3-durability | S3 Standard: 11 nines durability, 99.99% availability | right | https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage-class-intro.html
- read-after-write-consistency, core-30 | S3 is strongly consistent for PUT, DELETE and lists | right | https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html
- read-after-write-consistency | Bucket settings are eventually consistent | right | https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html
- sse-kms | Every new object is encrypted at least with SSE-S3 | right | https://docs.aws.amazon.com/AmazonS3/latest/userguide/default-bucket-encryption.html
- s3-block-public-access | Four settings, on by default for new buckets; BlockPublicPolicy rejects a public policy | right | https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-control-block-public-access.html
- sup-core, web#news | S3 access denied text names the type of policy; no ARN for a bucket policy | right | https://docs.aws.amazon.com/AmazonS3/latest/userguide/troubleshoot-403-errors.html
- sup-core | "with an explicit deny in" and "because no identity-based policy allows" | right | https://docs.aws.amazon.com/AmazonS3/latest/userguide/troubleshoot-403-errors.html
- status-check, sup-core | Five types of status check; three run on every instance, application checks are opt-in | right | https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/monitoring-system-instance-status-check.html
- status-check | Checks run every minute; attached EBS metric only on Nitro instances | right | https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/monitoring-system-instance-status-check.html
- system-status-check | System check: AWS side; stop and start moves an EBS-backed instance to a new host in most cases | right | https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/monitoring-system-instance-status-check.html
- instance-status-check | Instance check: ARP request to the network interface; causes as listed, a full disk is not on the list | right | https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/monitoring-system-instance-status-check.html
- instance-store | Data survives a reboot and is lost on stop, hibernate, terminate or a failed disk; only attached at launch | right | https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-store-lifetime.html
- stop-and-start | Stop and start: usually a new host and a new public IPv4 address; only instances with an EBS root volume can stop | right | https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Stop_Start.html
- ebs-snapshot | Snapshots are incremental after the first | right | https://docs.aws.amazon.com/ebs/latest/userguide/how_snapshots_work.html
- gp3 | Baseline 3,000 IOPS and 125 MiB/s, up to 80,000 IOPS and 2,000 MiB/s, no burst credits | right | https://docs.aws.amazon.com/ebs/latest/userguide/general-purpose.html
- gp3 | Up to 20% cheaper per GiB than gp2 | right | https://docs.aws.amazon.com/ebs/latest/userguide/general-purpose.html
- gp2, core-27 | 3 IOPS per GiB, 100 to 16,000, below 1 TiB bursts to 3,000 with credits | right | https://docs.aws.amazon.com/ebs/latest/userguide/general-purpose.html
- gp3 | A change from gp2 to gp3 leaves a 2 TiB volume at 3,000 IOPS unless the customer provisions 6,144 | partly | https://docs.aws.amazon.com/ebs/latest/userguide/ebs-modify-volume.html
- sup-core | Multi-AZ volumes for gp3 and io2: synchronous copy in a second zone | right | https://docs.aws.amazon.com/ebs/latest/userguide/ebs-multi-az-volumes.html
- sup-dep-asg, webaws-44 | Grace period: 300 s by default in the console, 0 from the CLI or an SDK | right | https://docs.aws.amazon.com/autoscaling/ec2/userguide/health-check-grace-period.html
- sup-dep-asg | Default health check is EC2; Elastic Load Balancing checks must be added | right | https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-health-checks.html
- sup-dep-asg | Launch configurations: no instance types released since 2023; accounts from 2024-10-01 on can't create them | right | https://docs.aws.amazon.com/autoscaling/ec2/userguide/launch-configurations.html
- sup-dep-asg | Instance refresh: minimum healthy percentage is 90 percent by default | right | https://docs.aws.amazon.com/autoscaling/ec2/userguide/understand-instance-refresh-default-values.html
- sup-dep-asg | Rollback needs a desired configuration and a numbered launch template version, not $Latest or $Default | right | https://docs.aws.amazon.com/autoscaling/ec2/userguide/instance-refresh-rollback.html
- sup-dep-asg | A finished refresh can't be rolled back; a running one can, by hand or automatically | right | https://docs.aws.amazon.com/autoscaling/ec2/userguide/instance-refresh-rollback.html
- sup-dep-asg | Lifecycle hook: Pending:Wait and Terminating:Wait, 1 hour by default, heartbeat restarts the time | right | https://docs.aws.amazon.com/autoscaling/ec2/userguide/lifecycle-hooks-overview.html
- sup-dep-asg | Heartbeat timeout from 30 to 7,200 s; default result ABANDON | right | https://docs.aws.amazon.com/autoscaling/ec2/APIReference/API_PutLifecycleHook.html
- sup-dep-asg | Warm pool: stopped, hibernated or running; it doesn't wait for user data; no weights, no Spot in mixed groups; ECS needs an agent setting | right | https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-warm-pools.html
- sup-dep-asg | Suspending ReplaceUnhealthy keeps an unhealthy instance | right | https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-suspend-resume-processes.html
- web#eb | All at once is the default; the EB CLI uses rolling for a scalable environment | right | https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/using-features.rolling-version-deploy.html
- web#eb | Rolling: some instances run the old version while others already run the new one | right | https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/using-features.rolling-version-deploy.html
- web#eb | Immutable: new instances in a separate Auto Scaling group; terminated if they fail | right | https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/using-features.rolling-version-deploy.html
- web#eb | Traffic splitting: a share of the traffic for a test time, then back on failure | right | https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/using-features.rolling-version-deploy.html
- status-check | Performance checks only on P5, P5e, P5en, P6-B200 and P6-B300 | right | https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/monitoring-system-instance-status-check.html
- web#eb | nginx forwards port 80 to port 5000, changed with the PORT property | right | https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/platforms-linux-extend.proxy.html
- web#eb | Health colors: yellow and red for failures, grey for no data | right | https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/health-enhanced-status.html
- sup-dep-asg | Client.InternalError: the service-linked role may not use the KMS key | right | https://docs.aws.amazon.com/autoscaling/ec2/userguide/ts-as-instancelaunchfailure.html
- iam, sup-dep-iam | Everything is denied by default, an allow is needed, an explicit deny wins | right | https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic_policy-eval-denyallow.html
- sup-dep-iam | Role chaining: the session lasts at most 1 hour | right | https://docs.aws.amazon.com/STS/latest/APIReference/API_AssumeRole.html
- sup-dep-iam | IAM is eventually consistent: a new role can fail at first | right | https://docs.aws.amazon.com/IAM/latest/UserGuide/troubleshoot.html
- web#sdk-creds, sup-dep-iam | get-caller-identity shows who the code runs as (and needs no permission) | right | https://docs.aws.amazon.com/STS/latest/APIReference/API_GetCallerIdentity.html
- web#sdk-creds | Boto3 reads AWS_DEFAULT_REGION, others AWS_REGION; no default Region | right | https://docs.aws.amazon.com/sdkref/latest/guide/feature-region.html
- chg-iam | Root MFA for every account type, within 14 days of the first sign-in attempt | right | https://docs.aws.amazon.com/IAM/latest/UserGuide/enable-mfa-for-root.html
- chg-iam | AWS recommends passkeys or security keys | right | https://docs.aws.amazon.com/IAM/latest/UserGuide/enable-mfa-for-root.html
- chg-iam | aws login: AWS CLI 2.32.0 or later, up to 12 hours | right | https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-sign-in.html
- chg-iam | aws login: credentials change every 15 minutes | right | https://aws.amazon.com/blogs/security/simplified-developer-access-to-aws-with-aws-login/
- chg-iam | aws login needs the SignInLocalDevelopmentAccess policy | right | https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-sign-in.html
- chg-iam | Shared OIDC providers: trust policies must check claims since June 2025; existing roles until the next edit; MalformedPolicyDocument | right | https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_providers_oidc_secure-by-default.html
- chg-iam | GitHub Actions: job_workflow_ref in place of sub since May 2026 | right | https://docs.aws.amazon.com/IAM/latest/UserGuide/document-history.html
- chg-iam | Internal access analyzers since June 2025; preview of agent and workload identity in December 2026 | right | https://docs.aws.amazon.com/IAM/latest/UserGuide/document-history.html
- chg-iam | S3 403 messages with policy type and reason: same account since August 2024, same organization since June 2025 | right | https://docs.aws.amazon.com/AmazonS3/latest/userguide/WhatsNew.html
- chg-iam | For an explicit deny, the S3 403 message gives the policy's ARN | right | https://docs.aws.amazon.com/AmazonS3/latest/userguide/troubleshoot-403-errors.html
- sup-dep-iam, web#trail | Event history: 90 days of management events for each Region, no data events | right | https://docs.aws.amazon.com/awscloudtrail/latest/userguide/view-cloudtrail-events.html
- sup-dep-iam | Events arrive about 5 minutes after the call on average, not guaranteed | right | https://docs.aws.amazon.com/awscloudtrail/latest/userguide/how-cloudtrail-works.html
- sup-dep-iam | The console hides read events until the filter is cleared | right | https://docs.aws.amazon.com/awscloudtrail/latest/userguide/view-cloudtrail-events-console.html
- sup-dep-iam, chg-watch | CloudTrail Lake: no new customers since May 31, 2026; AWS points to CloudWatch; only critical and security fixes | right | https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-lake-service-availability-change.html
- web#trail | For data events and older events "set up a trail or an event data store" | partly (new customers can't create an event data store) | https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-lake-service-availability-change.html
- web#xray | Default sampling: the first request each second and 5 percent of the rest | right | https://docs.aws.amazon.com/xray/latest/devguide/xray-console-sampling.html
- web#xray, chg-watch | X-Ray SDKs and daemon: only security fixes since February 2026, AWS points to OpenTelemetry | right | https://docs.aws.amazon.com/xray/latest/devguide/xray-sdk-daemon-timeline.html
- web#xray | HTTP APIs don't support X-Ray, REST APIs do | right | https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-vs-rest.html
- web#lam-url, web#api-compare | Only REST APIs have API keys, limits per client, request validation, WAF, private endpoints | right | https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-vs-rest.html
- web#xray | Trace header X-Amzn-Trace-Id with trace ID and sampling decision | right | https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html
- web#rum | RUM data is kept for 30 days; web and mobile apps; a share of the sessions | right | https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-RUM.html
- web#rum | Canaries in Node.js, Python or Java; browser only in Node.js and Python; as often as once a minute | right | https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries.html
- cw-logs | Logs are kept forever unless a retention time is set | right | https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/Working-with-log-groups-and-streams.html
- network#mon | Four network monitors and what each one watches | right | https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-Network-Monitoring-Sections.html
- network#mon | Infrastructure Performance shows past delay between zones and Regions without a monitor | right | https://docs.aws.amazon.com/network-manager/latest/infrastructure-performance/what-is-nmip.html
- network#mon | Network Flow Monitor needs an agent and has a network health indicator | right | https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-NetworkFlowMonitor.html
- network#mon, web#trail | AWS Health Dashboard: every customer, no extra cost, no setup | right | https://docs.aws.amazon.com/health/latest/ug/what-is-aws-health.html
- sup-chd-auto | An alarm acts only when its state changes; alarms with Auto Scaling actions are the exception | right | https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Alarms.html
- sup-chd-auto | Config remediation: 5 attempts and 60 seconds by default | right | https://docs.aws.amazon.com/config/latest/APIReference/API_RemediationConfiguration.html
- sup-chd-auto | Auto remediation can start for resources that are already compliant | right | https://docs.aws.amazon.com/config/latest/developerguide/setup-autoremediation.html
- chg-watch | DevOps Guru ends on September 29, 2027 | right (AWS's general list says September 29; the service's own page says September 30, 2027) | https://docs.aws.amazon.com/devops-guru/latest/userguide/devops-guru-end-of-support.html
- chg-watch | DevOps Agent is called AWS Ops Agent now | right | https://docs.aws.amazon.com/devopsagent/latest/userguide/about-aws-devops-agent.html
- sup-dep-ssm | Endpoints ssm and ssmmessages, ec2messages only for agents before 3.3.40.0; port 443 on the endpoint's security group | right | https://docs.aws.amazon.com/systems-manager/latest/userguide/setup-create-vpc.html
- sup-dep-ssm | Run Command: 50 nodes at a time and an error threshold of 0 by default | right | https://docs.aws.amazon.com/systems-manager/latest/userguide/send-commands-multiple.html
- sup-dep-ssm | Nodes that already run the command still finish | right | https://docs.aws.amazon.com/systems-manager/latest/userguide/send-commands-multiple.html
- sup-dep-ssm | Parameter Store: 4 KB free, 8 KB advanced with a charge, no way back to standard | right | https://docs.aws.amazon.com/systems-manager/latest/userguide/parameter-store-advanced-parameters.html
- sup-dep-ssm | Parameter Store: 40 calls a second for the three Get calls together | right | https://docs.aws.amazon.com/systems-manager/latest/userguide/parameter-store-throughput.html
- chg-aws-core | Free Tier: $100 at sign-up and up to $100 more on either plan; free plan ends after 6 months or when the credits run out | right | https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/free-tier-plans.html
- chg-aws-core | AWS keeps the content for 90 days, an upgrade in that time keeps the account | right | https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/free-tier-plans.html
- chg-aws-core | Cloud9, CloudSearch and Kendra are in maintenance | right | https://docs.aws.amazon.com/general/latest/gr/maintenance_services.html
- chg-aws-core | WorkMail ends on March 31, 2027 | right | https://docs.aws.amazon.com/general/latest/gr/sunset_services.html
- chg-aws-core | CloudOps Engineer Associate SOA-C03 since September 2025 | right | https://aws.amazon.com/certification/coming-soon/
- chg-aws-core | Machine Learning Specialty: last exam day March 31, 2026 | right | https://aws.amazon.com/certification/certified-machine-learning-specialty/
- chg-aws-core | Advanced Networking Specialty retires on December 31, 2026 | right | https://aws.amazon.com/certification/certified-advanced-networking-specialty/
- chg-aws-core | Fees $150 for associate and $300 for professional and specialty exams | right | https://aws.amazon.com/certification/certified-solutions-architect-professional/
- web#eb, chg-aws-core | App Runner takes no new customers since April 30, 2026; AWS suggests ECS Express Mode | right | https://aws.amazon.com/apprunner/
- ginf-cloudcost, ginf-cloudcost-01 | Split charge results show only on the cost categories page, not in CUR or Cost Explorer | right | https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/splitcharge-cost-categories.html
- ginf-cloudcost, ginf-cloudcost-02 | Tag backfill: activation for up to 12 past months, one request every 24 hours, adds no tags to past usage | right | https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/cost-allocation-backfill.html
- ginf-cloudcost | A cost category applies from the start of the current month; there is an Is absent rule | right | https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/manage-cost-categories.html
- ginf-cloudcost | A new tag key can take up to 24 hours to appear; the management or a standalone account activates it | right | https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/activating-tags.html
- ginf-cloudcost, ginf-cloudcost-06 | Split cost allocation: the higher of request and use with a usage source, else requests only; CPU to memory 9 to 1 | right | https://docs.aws.amazon.com/cur/latest/userguide/example-split-cost-allocation-data.html
- ginf-cloudcost | Split cost allocation covers EKS, ECS and AWS PCS, GPUs included | right | https://docs.aws.amazon.com/cur/latest/userguide/split-cost-allocation-data.html
- ginf-cloudcost | Compute Savings Plan up to 66 percent, any family, size and Region, Fargate and Lambda too; EC2 Instance plan up to 72 percent | right | https://docs.aws.amazon.com/savingsplans/latest/userguide/plan-types.html
- ginf-cloudcost | Database Savings Plan: 1 year, no upfront, Aurora, RDS, DynamoDB, ElastiCache and others | right | https://aws.amazon.com/savingsplans/database-pricing/
- ginf-cloudcost | Order: Reserved Instances, EC2 Instance plans, Compute plans; the owner's account first | right | https://docs.aws.amazon.com/savingsplans/latest/userguide/sp-applying.html
- ginf-cloudcost | Return: $100 an hour or less, within 7 days, same calendar month | right | https://docs.aws.amazon.com/savingsplans/latest/userguide/return-sp.html
- ginf-cloudcost | Anomaly detection: about three times a day, net unblended cost, up to 24 hours, 10 days of history | right | https://docs.aws.amazon.com/cost-management/latest/userguide/manage-ad.html
- ginf-cloudcost | Cost Explorer: 13 months back, 18-month forecast, refresh at least once every 24 hours | right | https://docs.aws.amazon.com/cost-management/latest/userguide/ce-what-is.html
- ginf-cloudcost | Cost Explorer API: $0.01 a request | right | https://aws.amazon.com/aws-cost-management/aws-cost-explorer/pricing/
- ginf-cloudcost | S3 Standard in us-east-1: $0.023 per GB for the first 50 TB | right | https://b0.p.awsstatic.com/pricing/2.0/meteredUnitMaps/s3/USD/current/s3.json
- ginf-cloudcost | Transfer to the internet: $0.09 for the first 10 TB, $0.085 for the next 40 TB | right | https://b0.p.awsstatic.com/pricing/2.0/meteredUnitMaps/datatransfer/USD/current/datatransfer.json
- ginf-cloudcost | 100 GB of transfer out free each month over all services | right | https://aws.amazon.com/s3/pricing/
- ginf-cloudcost | The worked example: 20 TB stored and 50 TB out cost about $4,750 on S3 and $139 on B2 | right | arithmetic with the prices above
- ginf-cloudcost | CloudFront: 1 TB a month free, then its own transfer price | right | https://aws.amazon.com/cloudfront/pricing/pay-as-you-go/
- ginf-cloudcost, ginf-objstore | Backblaze B2: $6.95 per TB a month, egress free up to 3 times the average stored | right | https://www.backblaze.com/cloud-storage/pricing
- ginf-cloudcost | OpenCost: max(request, usage); idle is asset cost minus workload cost | right | https://www.opencost.io/docs/specification/
- ginf-cloudcost | FinOps Foundation: neither showback nor chargeback is more mature | right | https://www.finops.org/framework/capabilities/invoicing-chargeback/
- ginf-cloudcost | FOCUS 1.5 is the latest version | right | https://focus.finops.org/focus-specification/
- chg-azure | MFA for create, update and delete with CLI, PowerShell, IaC tools and REST since October 1, 2025; reads don't need it | right | https://learn.microsoft.com/en-us/entra/identity/authentication/concept-mandatory-multifactor-authentication
- chg-azure, devops#azure | AKS upgrades unsupported clusters by itself from June 1, 2027, after a 60-day grace period, outside the maintenance window | right | https://learn.microsoft.com/en-us/azure/aks/supported-kubernetes-versions
- chg-azure, devops#azure | Azure Linux 2.0 node images removed on October 31, 2026; node pools can't scale | right | https://learn.microsoft.com/en-us/azure/aks/use-azure-linux
- chg-azure | AZ-204, AI-102, AZ-500 and DP-100 retired in 2026; AZ-400 retires on February 1, 2027 | right | https://learn.microsoft.com/en-us/credentials/support/retired-certification-exams
- devops#azure | Managed NGINX in app routing: only critical patches, through November 2026 | right | https://learn.microsoft.com/en-us/azure/aks/app-routing
- devops#azure | A single system pool in production: at least two nodes, three recommended | right | https://learn.microsoft.com/en-us/azure/aks/use-system-pools
- devops#azure | The Pod needs the label azure.workload.identity/use: "true" | right | https://learn.microsoft.com/en-us/azure/aks/workload-identity-overview
- devops#azvm | Steps when RDP fails: security group rules, Resource Health, reset, restart, redeploy last | right | https://learn.microsoft.com/en-us/troubleshoot/azure/virtual-machines/windows/troubleshoot-rdp-connection
- dai-ops, ops-07 | Activity log: 90 days; requests rejected at authorization leave no entry | right | https://learn.microsoft.com/en-us/azure/azure-monitor/platform/activity-log
- dai-ops, ops-04 | NSG: default rules at 65000, 65001 and 65500 | right | https://learn.microsoft.com/en-us/azure/virtual-network/network-security-groups-overview
- dai-ops | Removing an NSG rule affects only new connections | right | https://learn.microsoft.com/en-us/azure/virtual-network/network-security-groups-overview
- dai-ops | Cost data after 8 to 24 hours, up to 72 hours for pay-as-you-go | right | https://learn.microsoft.com/en-us/azure/cost-management-billing/costs/understand-cost-mgt-data
- dai-ops | Budgets don't stop resources; they are checked every 24 hours | right | https://learn.microsoft.com/en-us/azure/cost-management-billing/costs/tutorial-acm-create-budgets
- dai-ops | Backup soft delete: always on in public regions, 14 days free, up to 180 days | right | https://learn.microsoft.com/en-us/azure/backup/secure-by-default
- dai-ops | New key vaults use Azure RBAC by default since API version 2026-02-01 | right | https://learn.microsoft.com/en-us/azure/key-vault/general/access-control-default
- dai-ops | Stateless and stateful alerts | right | https://learn.microsoft.com/en-us/azure/azure-monitor/alerts/alerts-overview
- dai-ops | Policy: 24-hour compliance cycle, an explicit deny system | right | https://learn.microsoft.com/en-us/azure/governance/policy/overview
- dai-ops | User-assigned identities are the type that Microsoft recommends for Microsoft services | right | https://learn.microsoft.com/en-us/entra/identity/managed-identities-azure-resources/overview
- psk-gcp | Organizations created on or after May 3, 2024 block new service account keys by default | right | https://docs.cloud.google.com/resource-manager/docs/manage-baseline-constraints
- psk-gcp | The VPC network, its routes and firewall rules are global; new projects get a default network in auto mode | right | https://docs.cloud.google.com/vpc/docs/vpc
- psk-gcp | An IAM change typically takes 2 minutes, potentially 7 or longer | right | https://docs.cloud.google.com/iam/docs/access-change-propagation
- psk-gcp | Lambda to Cloud Run functions, ECS Express Mode and Fargate to Cloud Run, Redshift and Athena to BigQuery | right | https://docs.cloud.google.com/docs/get-started/aws-azure-gcp-service-comparison
- psk-gcp | Glue, EMR, Kinesis, Step Functions, SageMaker, Bedrock Guardrails and their matches | right | https://docs.cloud.google.com/docs/get-started/aws-azure-gcp-service-comparison
- ginf-objstore, ginf-objstore-01 | B2: the master application key doesn't work with the S3 API | right | https://www.backblaze.com/docs/cloud-storage-s3-compatible-app-keys
- ginf-objstore | B2: a key limited to a bucket also needs listAllBucketNames | right | https://www.backblaze.com/docs/cloud-storage-s3-compatible-app-keys
- ginf-objstore | B2: no object tagging, IAM roles, website or POST uploads; x-amz-tagging is rejected on Put and Copy Object | right | https://www.backblaze.com/docs/cloud-storage-s3-compatible-api
- ginf-objstore | B2: ACL only private or public-read, for the whole bucket | right | https://www.backblaze.com/docs/cloud-storage-s3-compatible-api
- ginf-objstore | B2: signature version 4 only, HTTPS only, one region for each account, versioned by default, no SSE-KMS | right | https://www.backblaze.com/apidocs/introduction-to-the-s3-compatible-api
- ginf-objstore | R2: region auto, no egress charge, no bucket policy, tagging or website calls | right | https://developers.cloudflare.com/r2/api/s3/api/
- ginf-objstore, ginf-objstore-04 | MinIO's community repository was archived on April 25, 2026 | right | https://github.com/minio/minio
- ginf-objstore, ginf-objstore-04 | AIStor: production needs parity EC:3 or higher; erasure sets of 2 to 16 drives by default | right | https://docs.min.io/enterprise/aistor-object-store/operations/core-concepts/erasure-coding/
- ginf-objstore, ginf-objstore-02 | boto3 1.36.0 added checksums by default (January 16, 2025); WHEN_REQUIRED turns the optional ones off | right | https://github.com/boto/boto3/issues/4392
- ginf-objstore | Default algorithm: CRC64NVME for AWS CLI v2, CRC32 for boto3 and most SDKs | right | https://docs.aws.amazon.com/sdkref/latest/guide/feature-dataintegrity.html
- ginf-objstore | SSE-C is off for new S3 buckets since April 2026 | right | https://docs.aws.amazon.com/AmazonS3/latest/userguide/default-s3-c-encryption-setting-faq.html
- web#web-oauth | RFC 9700 (January 2025): PKCE is a must for public clients | right | https://www.rfc-editor.org/rfc/rfc9700.txt
- web#web-oauth | An authorization code works once; using it twice is refused | right | https://www.rfc-editor.org/rfc/rfc6749.txt
- web#web-oauth, web#cog-login | After a wrong redirect address the server doesn't send the browser back | right | https://www.rfc-editor.org/rfc/rfc6749.txt
- web#sso | Cognito refuses a replayed SAML assertion | right | https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pools-saml-idp-things-to-know.html
- web#sso | A new NameID makes Cognito see a new user | right | https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pools-saml-idp-things-to-know.html
- web#sso | AWS calls sign-in that starts at the app the better security practice | right | https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pools-SAML-session-initiation.html
- web#cog-login, cognito-trigger | A Cognito trigger must answer within 5 seconds | right | https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pools-working-with-lambda-triggers.html
- web#cog-tokens | Refresh token: 30 days by default | right | https://docs.aws.amazon.com/cognito/latest/developerguide/amazon-cognito-user-pools-using-the-refresh-token.html
- web#cog-tokens | Access token: from 5 minutes to 1 day | right | https://docs.aws.amazon.com/cognito/latest/developerguide/amazon-cognito-user-pools-using-the-access-token.html
- web#web-rest | Idempotent methods: PUT, DELETE and the safe ones; POST isn't | right | https://www.rfc-editor.org/rfc/rfc9110.txt
- web#sso, saml-metadata | Cognito keeps SAML metadata from a URL for up to six hours; publish old and new certificates together | right | https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pools-saml-idp-things-to-know.html
- web#sso | Addresses: https://DOMAIN/saml2/idpresponse and urn:amazon:cognito:sp:POOL_ID | right | https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pools-saml-idp-things-to-know.html
- web#cog-login | Error names redirect_mismatch, UserNotConfirmedException, NEW_PASSWORD_REQUIRED, SECRET_HASH, USER_PASSWORD_AUTH, Attempt limit | right | https://docs.aws.amazon.com/cognito/latest/developerguide/troubleshooting.html
- web#cog-pools | Texts "Invalid identity pool configuration" and "Token is not from a supported provider" | right | https://docs.aws.amazon.com/cognito/latest/developerguide/troubleshooting.html
- web#cog-tokens | Cognito signs ID and access tokens with different keys; kid names the key | right | https://docs.aws.amazon.com/cognito/latest/developerguide/amazon-cognito-user-pools-using-tokens-verifying-a-jwt.html
- web#web-oauth | OAuth 2.1 is still an IETF draft (draft 18, expires June 14, 2027) | right | https://datatracker.ietf.org/doc/draft-ietf-oauth-v2-1/
- web#web-cookies, third-party-cookie | Chrome keeps third-party cookies, blocks them in Incognito; no new prompt (April 22, 2025) | right | https://privacysandbox.google.com/blog/privacy-sandbox-next-steps
- web#web-cookies, third-party-cookie | Safari blocks third-party cookies; Firefox gives each site its own jar | right | https://developer.mozilla.org/en-US/docs/Web/Privacy/Guides/Third-party_cookies
- web#web-cookies, samesite | SameSite None needs Secure; Lax lets a normal link or redirect with GET through, not a POST | right | https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Set-Cookie
- web#web-cors, preflight | JSON body, Authorization header, PUT, PATCH and DELETE cause a preflight; the script can't see the reason of a CORS error | right | https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS
- sup-api | GitHub REST: 60 requests an hour without a login, 5,000 with one; at most 100 at once; 403 or 429 | right | https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api
- sup-api | Stripe: 100 requests a second live, 25 in a sandbox; a 429 without Stripe-Rate-Limited-Reason isn't a rate limit | right | https://docs.stripe.com/rate-limits
- sup-api, api-15 | Stripe returns the first saved result, also a 500, and keeps keys at least 24 hours; other parameters give an error | right | https://docs.stripe.com/api/idempotent_requests
- sup-api | Stripe webhooks: up to three days of retries; redirects count as failures; the wrong secret is the most common cause | right | https://docs.stripe.com/events/manage-webhook-endpoints
- sup-api, sol-ch-auth | Stripe: 5 minutes tolerance; old secret up to 7 days; created isn't for order or repeats | right | https://docs.stripe.com/webhooks
- sup-api | Stripe's API returns events of the last 30 days | right | https://docs.stripe.com/api/events
- sup-api | Stripe pages: 1 to 100 items, 10 by default | right | https://docs.stripe.com/api/pagination
- sup-api, web#s-webhook | GitHub webhooks: answer within 10 seconds; X-GitHub-Delivery for repeats | right | https://docs.github.com/en/webhooks/using-webhooks/best-practices-for-using-webhooks
- sup-api | GitHub: X-Hub-Signature-256; compare in constant time, never with == | right | https://docs.github.com/en/webhooks/using-webhooks/validating-webhook-deliveries
- sup-api | Slack: 3 seconds; three retries, at once, after 1 minute, after 5 minutes | right | https://docs.slack.dev/apis/events-api/
- sup-api | Slack: refuse a timestamp more than five minutes off | right | https://docs.slack.dev/authentication/verifying-requests-from-slack/
- sup-api | curl --retry: timeouts, 408, 429, 500, 502, 503, 504, 522, 524; obeys Retry-After | right | https://curl.se/docs/manpage.html
- sup-api | Claude API: 60 a minute may count as 1 a second | right | https://platform.claude.com/docs/en/api/rate-limits
- sup-api | Claude API: a monthly spend cap gives 429 without retry-after; an own spend limit gives 400; the SDK waits 0.5 to 8 seconds, 2 retries | right | https://platform.claude.com/docs/en/api/errors
- sup-api | Idempotency-Key and rate limit headers are still IETF drafts (they expire in May 2027); 400, 409, 422 | right | https://datatracker.ietf.org/doc/draft-ietf-httpapi-idempotency-key-header/
- web#web-rest | SOAP 1.1 uses text/xml, SOAP 1.2 application/soap+xml | right | https://www.w3.org/TR/soap12-part2/
- sup-api | PATCH isn't idempotent by definition | right | https://www.rfc-editor.org/rfc/rfc5789.txt
- web#sdk-retry | AWS SDKs: 3 attempts by default, 4 for DynamoDB, waits up to 20 seconds, a retry budget (default since November 2026) | right | https://docs.aws.amazon.com/boto3/latest/guide/retries.html
- ginf-access | Entra access tokens last 60 to 90 minutes by default | right | https://learn.microsoft.com/en-us/entra/identity-platform/access-tokens
- ginf-access | Entra access reviews need ID Governance or the Entra Suite (some parts work with P2) | right | https://learn.microsoft.com/en-us/entra/id-governance/access-reviews-overview
- ginf-access | Pre-hire template 7 days before; job change templates remove access packages after 15 days by default | right | https://learn.microsoft.com/en-us/entra/id-governance/lifecycle-workflow-templates
- ginf-access | Reset an AD password twice against pass-the-hash | right | https://learn.microsoft.com/en-us/entra/identity/users/users-revoke-access
- sol-ch-auth, group-claim | Entra sends at most 150 groups in SAML and 200 in a JWT, nested ones included, and leaves all out above that | right | https://learn.microsoft.com/en-us/entra/identity/hybrid/connect/how-to-connect-fed-group-claims
- ginf-access | Reviews: a snapshot at the start; no answer can mean Remove access, with a warning about auto apply | right | https://learn.microsoft.com/en-us/entra/id-governance/create-access-review
- ginf-access | An automatic assignment policy can keep access for seven days after leaving a department | right | https://learn.microsoft.com/en-us/entra/id-governance/entitlement-management-access-package-auto-assignment-policy
- ginf-access-03 | Provisioning disables or deletes users who fall out of scope by default | right | https://learn.microsoft.com/en-us/entra/identity/saas-apps/workday-inbound-tutorial
- ginf-access | Google Workspace restores a deleted user for only 20 days | right | https://knowledge.workspace.google.com/admin/users/restore-a-recently-deleted-user
- ginf-access, ginf-access-01 | Okta: deactivating removes the apps, not the groups; suspend keeps the app assignments | right | https://help.okta.com/en-us/content/topics/users-groups-profiles/usgp-deactivate-user-account.htm
- ginf-access | Entra decision helpers flag users with no sign-in for 30 days | right | https://learn.microsoft.com/en-us/entra/id-governance/review-recommendations-access-reviews
- web#waf, web#s-waf | The common rule set blocks bodies over 8 KB (SizeRestrictions_BODY) | right | https://docs.aws.amazon.com/waf/latest/developerguide/aws-managed-rule-groups-baseline.html
- web#waf | Sampled requests cover the last 3 hours | right | https://docs.aws.amazon.com/waf/latest/developerguide/web-acl-testing-view-sample.html
- web#waf | Rate rule: windows of 1, 2, 5 or 10 minutes, 5 by default | right | https://docs.aws.amazon.com/waf/latest/developerguide/waf-rule-statement-type-rate-based-high-level-settings.html
- web#waf | On a REST API, WAF runs before authorizers and resource policies | right | https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-control-access-aws-waf.html
- aws-shield | The Shield Response Team needs Business or Enterprise Support | right | https://docs.aws.amazon.com/waf/latest/developerguide/ddos-srt-support.html
- web#web-attacks | AWS puts a quarantine policy on a leaked key | right | https://docs.aws.amazon.com/aws-managed-policy/latest/reference/AWSCompromisedKeyQuarantineV3.html
- web#crypto | SignatureDoesNotMatch and "Signature expired" as the two signing errors | right | https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_sigv-troubleshooting.html
- ginf-vuln, epss | EPSS v5 publishes since June 15, 2026; every new model shifts the scores | right | https://www.first.org/epss/data
- ginf-vuln | The 90th EPSS percentile is about 0.04; a KEV entry counts as exploited whatever its EPSS score | right | https://www.first.org/epss/using-epss
- ginf-vuln, vex, ginf-vuln-04 | OpenVEX: not_affected needs a justification or an impact statement; affected needs an action statement | right | https://github.com/openvex/spec/blob/main/OPENVEX-SPEC.md
- ginf-vuln, cspm | Security Hub CSPM supports CIS 5.0.0, 3.0.0, 1.4.0 and 1.2.0; names of IAM.4, EC2.8, EC2.53, CloudTrail.1 | right | https://docs.aws.amazon.com/securityhub/latest/userguide/cis-aws-foundations-benchmark.html
- web#push | Apple push certificates expire after one year; a signing key doesn't, works for several apps and for test and live | right | https://docs.aws.amazon.com/sns/latest/dg/sns-apple-authentication-methods.html
- web#mobile-links | assetlinks.json: application/json, HTTPS, no redirect; with Play App Signing the local fingerprint usually differs | right | https://developer.android.com/training/app-links/configure-assetlinks
- network-security-config, ginf-proxy-02 | Android: only system certificates from target 7.0 on; debug-overrides only when debuggable | right | https://developer.android.com/privacy-and-security/security-config
- ginf-proxy | Spreedly's old iFrame (1.140 and older) deprecated October 31, 2026, end of life December 31, 2028 | right | https://developer.spreedly.com/docs/iframe-events
- web#devicefarm | Device Farm can join a VPC (the site leaves out: only with private or virtual devices) | partly (E5) | https://docs.aws.amazon.com/devicefarm/latest/developerguide/vpc-eni.html
- web#amp-host, web#amp-backend | New Amplify (Gen 3) next to Amplify Hosting; Postgres, sign-in and Data API with one command | right | https://docs.aws.amazon.com/amplify/latest/userguide/welcome.html
- web#amp-host | The new Amplify doesn't store private or cookie-setting responses at the edge | right | https://docs.aws.amazon.com/amplify/latest/userguide/caching.html
- web#amp-host | _BUILD_TIMEOUT, at least 5 minutes | right | https://docs.aws.amazon.com/amplify/hosting/userguide/environment-variables.html
- web#s3-upload, web#s-presign | A presigned URL dies with the credentials that signed it; 7 days only with long-term keys | right | https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-presigned-url.html
- web#s3-upload | Multipart from about 100 MB; part numbers 1 to 10,000 | right | https://docs.aws.amazon.com/AmazonS3/latest/userguide/mpuoverview.html
- web#s3-web | S3 website endpoints have no HTTPS; dash or dot before the Region name | right | https://docs.aws.amazon.com/AmazonS3/latest/userguide/WebsiteEndpoints.html
- web#email, webaws-25 | SES sandbox: verified recipients only, 200 messages in 24 hours, separate for each Region | right | https://docs.aws.amazon.com/ses/latest/dg/request-production-access.html
- web#email | Suppression list: SES accepts the message and doesn't send it; only hard bounces | right | https://docs.aws.amazon.com/ses/latest/dg/sending-email-suppression-list.html
- web#email | Cognito's own sender has a daily limit below production needs | right | https://docs.aws.amazon.com/cognito/latest/developerguide/user-pool-email.html
- chg-hosting | One GET returns at most 5 TB, more gives 405; Transfer Manager reads in parts | right | https://docs.aws.amazon.com/AmazonS3/latest/userguide/download-objects.html
- chg-hosting | S3 Object Lambda takes no new customers since November 7, 2025 | right | https://docs.aws.amazon.com/AmazonS3/latest/userguide/amazons3-ol-change.html
- chg-hosting | S3 Select is closed to new customers | right | https://docs.aws.amazon.com/AmazonS3/latest/userguide/selecting-content-from-objects.html
- chg-hosting, web#s-amplify | Node.js 20 is out of support; 22, 24 and 26 are supported; from 27 on one line a year, all LTS | right | https://nodejs.org/en/about/previous-releases
- web#news | ACM public certificates last 198 days since February 18, 2026 (395 before) | right | https://aws.amazon.com/about-aws/whats-new/2026/02/aws-certificate-manager-updates-default/
- web#news | Cognito copies in a second Region (June 4), password hash import (July 15) | right | https://aws.amazon.com/about-aws/whats-new/2026/06/amazon-cognito-multi-region/
- web#news | CloudFront Functions can make network calls (November 18, 2026) | right | https://aws.amazon.com/about-aws/whats-new/2026/11/cloudfront-functions-network-calls/
- web#news | ALB logs go to CloudWatch Logs too (July 23, 2026) | right | https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-access-logs.html
- web#news | ALB can rewrite host and path (transforms) | right | https://docs.aws.amazon.com/elasticloadbalancing/latest/application/doc-history.html
- web#news | RDS: choose the key while restoring or creating a replica (December 16, 2026) | right | https://aws.amazon.com/about-aws/whats-new/2026/12/amazon-rds-simplifies-encryption-changes-cross-account-snapshot-restores/
- web#news | Route 53 health checks for private endpoints (November 19, 2026) | right | https://aws.amazon.com/about-aws/whats-new/2026/11/route-53-private-endpoint-health-checks/
- web#news | Direct Connect: 100 routes by default, up to 1,000 | right | https://docs.aws.amazon.com/directconnect/latest/UserGuide/limits.html
- web#news | API Gateway execution logs up to 1 MB since September 10, 2026 | right | https://aws.amazon.com/about-aws/whats-new/2026/09/amazon-api-gateway-1-mb-execution-logs/
- web#news | The new Amplify arrived on November 30, 2026; old apps go on | right | https://aws.amazon.com/about-aws/whats-new/2026/11/reintroducing-aws-amplify-for-web-apps/
- sup-core | Intelligent-Tiering has no minimum storage time | right | https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage-class-intro.html
- chg-hosting | S3: 3,500 writes and 11,000 reads a second for each partitioned prefix | right | https://docs.aws.amazon.com/AmazonS3/latest/userguide/optimizing-performance.html
- chg-hosting | Parts of 5 MiB to 5 GiB, objects up to 50 TB | right | https://docs.aws.amazon.com/AmazonS3/latest/userguide/qfacts.html
- sup-core | Multi-AZ volumes: the customer starts the failover to the standby zone | right | https://docs.aws.amazon.com/ebs/latest/userguide/ebs-multi-az-volumes.html
- chg-aws-core | An AWS certification lasts 3 years | right | https://aws.amazon.com/certification/recertification/
- sup-dep-iam | AssumeRole: 1 hour by default, 1 to 12 hours as the maximum of the role | right | https://docs.aws.amazon.com/STS/latest/APIReference/API_AssumeRole.html
- alb-idle-timeout, webaws-16 | ALB idle timeout: 60 seconds by default, 1 to 4,000; the app's timeout must be longer, else 502 | right | https://docs.aws.amazon.com/elasticloadbalancing/latest/application/edit-load-balancer-attributes.html
- alb-idle-timeout | ALB: no connection to the target within 10 seconds gives 504 | right | https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-troubleshooting.html
- alb-listener-certificate, webaws-38 | ALB 503: no registered targets or all unused | right | https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-troubleshooting.html
- trusted-advisor | Basic Support: service limit checks and some security and fault tolerance checks; all checks with Business Support+, Enterprise, Unified Operations | right | https://docs.aws.amazon.com/awssupport/latest/user/trusted-advisor.html
- secrets-manager, sup-dep-ssm | Rotation as often as every four hours; labels AWSCURRENT, AWSPENDING, AWSPREVIOUS | right | https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotate-secrets_schedule.html
- secrets-manager | ECS tasks keep the old value after a rotation | right | https://docs.aws.amazon.com/AmazonECS/latest/developerguide/secrets-envvar-secrets-manager.html
- systems-manager, sup-dep-ssm | Default Host Management Configuration needs IMDSv2 | right | https://docs.aws.amazon.com/systems-manager/latest/userguide/fleet-manager-default-host-management-configuration.html
- data-key, web#crypto | KMS encrypts up to 4,096 bytes itself, more needs a data key | right | https://docs.aws.amazon.com/kms/latest/APIReference/API_Encrypt.html
- web#ddb-keys, db-12 | DynamoDB updates sizes and item counts about every six hours | right | https://docs.aws.amazon.com/amazondynamodb/latest/APIReference/API_TableDescription.html
- chw-06 | itemIdentifier must be the message ID; an unknown ID fails the whole batch; an empty list is a success; NumberOfMessagesDeleted drops to 0 | right | https://docs.aws.amazon.com/lambda/latest/dg/services-sqs-errorhandling.html
- webaws-27 | A second connection with the same client ID cuts off the first | right | https://docs.aws.amazon.com/iot/latest/developerguide/mqtt.html
- cicd-12 | Retired Beanstalk branch: runs on, no updates or support, hidden in the console, 90 days of grace, nothing deleted | right | https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/platforms-support-policy.html
- chd-09 | CodeDeploy: scale-out during a deployment gets the old revision, then a follow-on deployment | right | https://docs.aws.amazon.com/codedeploy/latest/userguide/integrations-aws-auto-scaling.html
- cicd-09 | Immutable (and traffic splitting) leave the old instances untouched when health checks fail | right | https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/using-features.rolling-version-deploy.html
- db-12 | 8 KB strongly consistent = 2 read units; eventual 1; transactional 4 | right | https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/read-write-operations.html
- db-27 | GSI back pressure: too little write capacity on the index throttles the table | right | https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/gsi-throttling.html
- db-28 | Reads from a GSI are always eventually consistent | right | https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.ReadConsistency.html
- db-70 | Redis AOF everysec can lose about one second | right | https://redis.io/docs/latest/operate/oss_and_stack/management/persistence/
- db-71 | 16,384 hash slots; hash tags put keys into one slot | right | https://redis.io/docs/latest/operate/oss_and_stack/reference/cluster-spec/
- db-72 | At least three Sentinels, majority for a failover, replication stays asynchronous | right | https://redis.io/docs/latest/operate/oss_and_stack/management/sentinel/
- dops-09 | Run Command error threshold stops sending to more nodes and undoes nothing | right | https://docs.aws.amazon.com/systems-manager/latest/userguide/send-commands-multiple.html
- dops-16 | State Manager association with AWS-ApplyAnsiblePlaybooks | right | https://docs.aws.amazon.com/systems-manager/latest/userguide/systems-manager-state-manager-ansible.html
- webaws-38 | WebSocket API: 10 minutes idle, 2 hours in all | right | https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-execution-service-websocket-limits-table.html
- web-33 | KMS Encrypt takes at most 4,096 bytes, so envelope encryption | right | https://docs.aws.amazon.com/kms/latest/APIReference/API_Encrypt.html
- web-35 | Cloudflare 522: no SYN+ACK in 19 seconds or no data in 90; blocked address ranges are the most common cause | right | https://developers.cloudflare.com/support/troubleshooting/http-status-codes/cloudflare-5xx-errors/error-522/
- chw-13 | Instance role credentials: new ones at least five minutes before the old ones end | right | https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-metadata-security-credentials.html
- chw-19 | Content-based deduplication hashes the body only (SHA-256), 5-minute interval | right | https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/FIFO-queues-exactly-once-processing.html
- api-21 | BatchWriteItem returns UnprocessedItems, PutRecords returns FailedRecordCount | right | https://docs.aws.amazon.com/kinesis/latest/APIReference/API_PutRecords.html
- api-30 | Okta: 30 seconds of grace by default when refresh tokens rotate; reuse is detected | right | https://developer.okta.com/docs/guides/refresh-tokens/main/
- api-sol-04 | GitHub supports the previous API version for at least 24 months; adding a field is no breaking change | right | https://docs.github.com/en/rest/about-the-rest-api/api-versions
- api-sol-06 | LDAP signing rejects unsigned SASL binds and simple binds on a clear text connection, "Strong Authentication Required" | right | https://learn.microsoft.com/en-us/troubleshoot/windows-server/active-directory/enable-ldap-signing-in-windows-server
- sol-ch-auth, ldap | New Windows Server 2025 domains require LDAP signing by default | right | https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/ldap-signing
- api-38 | Provision on demand doesn't cover accounts that were disabled or deleted in Entra | right | https://learn.microsoft.com/en-us/entra/identity/app-provisioning/provision-on-demand
- sec-02 | Shield Standard: the common network and transport layer attacks | right | https://docs.aws.amazon.com/waf/latest/developerguide/ddos-standard-summary.html
- api-sol-03 | SOAP 1.2: Sender means the message is not to be resent without change, Receiver could succeed later | right | https://www.w3.org/TR/soap12-part1/
- api-38 | Entra sends SCIM changes about every 40 minutes | right | https://learn.microsoft.com/en-us/entra/identity/app-provisioning/use-scim-to-provision-users-and-groups
- ginf-access | Entra app provisioning typically runs every 20 to 40 minutes | right | https://learn.microsoft.com/en-us/entra/identity/users/users-revoke-access
- ginf-access | Access review reminders are sent halfway through | right | https://learn.microsoft.com/en-us/entra/id-governance/create-access-review
- ops-01 | Contributor can't assign roles; RBAC Administrator can, but not through other ways such as Azure Policy | right | https://learn.microsoft.com/en-us/azure/role-based-access-control/built-in-roles/privileged
- ops-02 | Azure Policy blocks a non-compliant create even with access; explicit deny system; subscopes can be excluded | right | https://learn.microsoft.com/en-us/azure/governance/policy/overview
- ops-03 | User-assigned identity: own life cycle, shared, fits workloads that are recycled often | right | https://learn.microsoft.com/en-us/entra/identity/managed-identities-azure-resources/overview
- ops-05 | Azure Storage network rules: 403 for a subnet without a rule; authorization still counts | right | https://learn.microsoft.com/en-us/azure/storage/common/storage-network-security
- ops-06 | A private endpoint is reachable from on-premises over VPN or ExpressRoute and doesn't close the public endpoint | right | https://learn.microsoft.com/en-us/azure/private-link/private-endpoint-overview
- ops-08 | Resource Health: non-platform events are user actions; Unknown after 10 minutes without data | right | https://learn.microsoft.com/en-us/azure/service-health/resource-health-overview
- ops-09 | A budget doesn't stop resources; forecasted alerts; action groups | right | https://learn.microsoft.com/en-us/azure/cost-management-billing/costs/tutorial-acm-create-budgets
- ops-10 | Azure guidance: assume that the change is the likely cause and roll it back | right | https://learn.microsoft.com/en-us/azure/well-architected/design-guides/incident-management
- tool-20 | Kinesis Data Streams to Pub/Sub, S3 to Cloud Storage, Athena to BigQuery; Kinesis with Flink to Dataflow; RDS to Cloud SQL | right | https://docs.cloud.google.com/docs/get-started/aws-azure-gcp-service-comparison
- tool-21 | Cloud Run: stateless containers without a cluster | right | https://docs.cloud.google.com/run/docs/overview/what-is-cloud-run
- tool-22 | Cloud Run uses a service account; the default account may have the Editor role and should be replaced | right | https://docs.cloud.google.com/run/docs/securing/service-identity
- tool-23 | A VPC network is global, subnets are regional, internal addresses work across regions, incoming traffic needs a rule | right | https://docs.cloud.google.com/vpc/docs/vpc
- tool-24 | Allow policies of folder and organization are inherited; Policy Troubleshooter shows the policies | right | https://docs.cloud.google.com/iam/docs/resource-hierarchy-access-control
- cloudfront, cloudfront-origin | CloudFront 502: TLS failure to the origin, expired or self-signed certificate, name mismatch with origin domain or Host header, ports | right | https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/http-502-bad-gateway.html
- cloudfront | CloudFront 504: firewall or security group blocks the traffic, or the origin is slow | right | https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/http-504-gateway-timeout.html
- cloudfront-invalidation | AWS recommends versioned file names for files that change often | right | https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Invalidation.html
- alternate-domain-name | The attached trusted certificate must cover the alternate name (exact or wildcard) | right | https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/cnames-and-https-requirements.html
- traffic-shifting | ECS has built-in linear and canary deployments since October 2025, without CodeDeploy | right | https://aws.amazon.com/about-aws/whats-new/2025/10/amazon-ecs-built-in-linear-canary-deployments/
- traffic-shifting | Canary10Percent5Minutes: 10 percent, then the rest after 5 minutes | right | https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-configurations.html
- web#s-eb | Beanstalk: port 5000 by default, 8000 on the Python platform | right | https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/python-configuration-procfile.html
- platform-branch, web#eb | The last Amazon Linux 2 branches retired on August 6, 2026 | right | https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/platforms-schedule.html
- web#eb | Next: PHP 8.2, .NET 9 and .NET 8 on March 31, 2027; Ruby 3.3 and Node.js 22 on July 31, 2027 | right | https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/platforms-schedule.html
- support#s-role | An Azure role assignment can take up to 10 minutes | right | https://learn.microsoft.com/en-us/azure/role-based-access-control/troubleshooting
- dops-16 | OpsWorks is gone since May 2024 | right | https://docs.aws.amazon.com/general/latest/gr/full_shutdown_services.html
- chg-aws-core and the whole site | No text of the two areas recommends a service from the AWS lists Maintenance, Sunset or Full Shutdown without its state (50 names searched) | right | https://docs.aws.amazon.com/general/latest/gr/maintenance_services.html
- cloudwatch | EC2 metrics every 5 minutes by default, 1 minute with detailed monitoring | right | https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/manage-detailed-monitoring.html
- ginf-frontend, ginf-frontend-03, angular-signal | Zoneless is the default since Angular v21; v22 is the current version | right | https://angular.dev/guide/zoneless
- ginf-frontend | HttpClient is injectable by default since v21 and uses fetch by default (v22; withFetch is deprecated) | right | https://angular.dev/guide/http/setup
- ginf-frontend | @Service() marks a class as a service that is available through dependency injection | right | https://angular.dev/api/core/Service
- ginf-frontend | React 19.3, released September 9, 2026, is the latest version | right | https://react.dev/blog
- ginf-frontend, ginf-frontend-04 | node --env-file is no longer experimental since 24.10 and 22.21 | right | https://nodejs.org/api/cli.html
- ginf-django | Django 6.1.4 is the latest release; 5.2 is the LTS line | right | https://www.djangoproject.com/download/
- ginf-django | DRF 3.18 supports Django 5.2 to 6.1 | right | https://pypi.org/pypi/djangorestframework/json
- ginf-django | Celery's stable line is 5.7 | right | https://pypi.org/pypi/celery/json
- ginf-django | drf-spectacular 0.30.0 (July 2026) lists Django up to 6.0 | right | https://pypi.org/pypi/drf-spectacular/json
- ginf-django | DRF: default permission is AllowAny | right | https://www.django-rest-framework.org/api-guide/permissions/
- ginf-django | Celery: max_retries 3, retry_backoff_max 600 seconds, acknowledged just before it runs, acks_late | right | https://docs.celeryq.dev/en/stable/userguide/tasks.html
- openapi | OpenAPI 3.2.1, September 10, 2026 | right | https://spec.openapis.org/oas/latest.html
- openapi | openapi-typescript supports OpenAPI 3.0 and 3.1 | right | https://openapi-ts.dev/introduction
- support#s-quota | Azure OpenAI checks the request rate over 1 or 10 seconds; 600 a minute means 10 in each second | right | https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/quota
- chg-apigw | Response streaming for REST APIs since November 19, 2025: up to 15 minutes, over 10 MB, only HTTP_PROXY or AWS_PROXY | right | https://docs.aws.amazon.com/apigateway/latest/developerguide/response-transfer-mode.html
- chg-apigw | Streaming ends after 5 idle minutes (Regional, private) or 30 idle seconds (edge-optimized) | right | https://docs.aws.amazon.com/apigateway/latest/developerguide/response-transfer-mode.html
- chg-apigw | No caching, content encoding or mapping templates with streaming | right | https://docs.aws.amazon.com/apigateway/latest/developerguide/response-transfer-mode.html
- chg-apigw | JWT authorizers for REST APIs since November 17, 2026 | right | https://docs.aws.amazon.com/apigateway/latest/developerguide/history.html
- chg-apigw | Private integration with an Application Load Balancer for REST APIs since November 21, 2025 | right | https://docs.aws.amazon.com/apigateway/latest/developerguide/history.html
- chg-apigw | Dual-stack endpoints March 2025, routing rules June 2025, developer portals November 2025 | right | https://docs.aws.amazon.com/apigateway/latest/developerguide/history.html
- chg-apigw | Integration timeout 50 ms to 29 s; headers 20,480 bytes, 8,000 for private APIs | right | https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-execution-service-limits-table.html
- web#apigw-ws | Built-in routes $connect, $disconnect, $default; $default takes messages without a match and messages that aren't JSON | right | https://docs.aws.amazon.com/apigateway/latest/developerguide/websocket-api-develop-routes.html
- web#apigw-ws | $disconnect is best effort | right | https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-route-keys-connect-disconnect.html
- web#apigw-cors | HTTP API with a $default route and an authorizer: preflight needs an OPTIONS /{proxy+} route without authorization | right | https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-cors.html
- web#apigw-stages | A stage is part of the URL; an HTTP API can have a $default stage at the base of the URL | right | https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-stages.html
- support#s-hundred | GitHub reduces per_page above 100 to 100 and returns no error | right | https://docs.github.com/en/rest/using-the-rest-api/using-pagination-in-the-rest-api
- web#apigw-ws | API Gateway closes an idle (10 minutes) or old (2 hours) WebSocket with code 1001 | right | https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-overview.html
- api-key | GitLab OAuth tokens last two hours by default | right | https://docs.gitlab.com/integration/oauth_provider/
- hr-driven-provisioning | Entra needs a P1 license or higher for every user it brings in from the HR app | right | https://learn.microsoft.com/en-us/entra/identity/app-provisioning/plan-cloud-hr-provision
- backporting | Red Hat: PHP 5.3 in RHEL 6 kept, fix for CVE-2014-3670 backported | right | https://access.redhat.com/security/updates/backporting
- csp | frame-src falls back to child-src, then default-src | right | https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/frame-src
- gateway-transcript | Spreedly keeps transcripts for 90 days; GET /v1/transactions/{token}/transcript | right | https://developer.spreedly.com/reference/transcript-transactions
- web-waf, rate-based-rule | A blocked request gets a 403 by default | right | https://docs.aws.amazon.com/waf/latest/developerguide/waf-rule-action.html
- sec-03 | CloudFront's default cache key is the distribution's domain name and the path, without the query string | right | https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/understanding-the-cache-key.html
- orphaned-account, ginf-access | NIST SP 800-53 AC-2(3): disable accounts that expired, have no user, break policy or are inactive | right | https://raw.githubusercontent.com/usnistgov/oscal-content/main/nist.gov/SP800-53/rev5/json/NIST_SP-800-53_rev5_catalog-min.json
- backporting | Red Hat: tools that judge only by version number give false positives | right | https://access.redhat.com/security/updates/backporting
- purl | scheme:type/namespace/name@version?qualifiers#subpath | right | https://github.com/package-url/purl-spec
- jwt | A small leeway, usually no more than a few minutes, for clock skew | right | https://www.rfc-editor.org/rfc/rfc7519.txt
- rate-based-rule | WAF evaluation window of five minutes (the default) | right | https://docs.aws.amazon.com/waf/latest/developerguide/waf-rule-statement-type-rate-based-high-level-settings.html
- ginf-access-02 | Workday rehire: same ID enables the old account, a new ID creates a new account | right | https://learn.microsoft.com/en-us/entra/identity/app-provisioning/plan-cloud-hr-provision
- ginf-access-04 | No answer plus Remove access plus auto apply: access can be revoked; the fallback reviewer covers users without a manager | right | https://learn.microsoft.com/en-us/entra/id-governance/create-access-review
- ginf-access-05 | NIST PS-5: review the need for access at a transfer; an Entra automatic policy can keep access for hours or days | right | https://learn.microsoft.com/en-us/entra/id-governance/entitlement-management-access-package-auto-assignment-policy
- ginf-access-06 | NIST AC-2 k: change shared account passwords when someone leaves the group | right | https://raw.githubusercontent.com/usnistgov/oscal-content/main/nist.gov/SP800-53/rev5/json/NIST_SP-800-53_rev5_catalog-min.json
- ginf-vuln-01, ginf-vuln | FIRST: treat a KEV entry as actively exploited whatever its EPSS score; EPSS times CVSS is "score laundering" | right | https://www.first.org/epss/using-epss
- ginf-vuln-02 | Grype falls back to CPE matching against NVD, which may give false positives (the PyPI package docker) | right | https://oss.anchore.com/docs/guides/vulnerability/ecosystems/
- ginf-vuln-05 | ArmorCode: the same CVE from several scanners is a single issue with all sources attached | right | https://www.armorcode.com/blog/managing-application-security-vulnerabilities
- ginf-django-03 | sqlmigrate prints the SQL of a named migration | right | https://docs.djangoproject.com/en/6.1/ref/django-admin/
- ginf-django-04 | delay_on_commit came with Celery 5.4 and sends the task after the commit | right | https://docs.celeryq.dev/en/stable/django/first-steps-with-django.html
- web#s-saml | A Cognito user pool accepts several signing certificates in the SAML metadata | right | https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pools-saml-idp-things-to-know.html
- ginf-cloudcost-03 | $87,600 for one year is $10 an hour and $7,200 in 30 days | right | arithmetic
- ginf-cloudcost, focus-spec | FOCUS 1.5 was ratified on December 3, 2026 | right | https://www.finops.org/insights/introducing-focus-1-5/
- chg-aws-core | SAP-C02 can be taken until November 16, 2026 and DVA-C02 until November 30, 2026, so the C03 versions start on November 17 and December 1 | right | https://aws.amazon.com/blogs/training-and-certification/register-now-updated-developer-associate-and-solutions-architect-professional-exams/
- ginf-cloudcost, cost-allocation-tag | FinOps Foundation: under 10 percent untagged cost as a first goal | right | https://www.finops.org/wg/percentage-of-costs-associated-with-untagged-csp-cloud-resources/
- ginf-cloudcost | Invoices arrive 3 to 12 days after the end of the month in most cases | right | https://www.finops.org/framework/capabilities/invoicing-chargeback/
- ginf-cloudcost | Commitments with a break-even within 9 months | right | https://www.finops.org/framework/capabilities/rate-optimization/
- ginf-cloudcost | AWS Budgets information is updated up to three times a day | right | https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-managing-costs.html
- ginf-objstore, ginf-cloudcost | Free transfer out when leaving AWS goes through AWS Support | right | https://aws.amazon.com/blogs/aws/free-data-transfer-out-to-internet-when-moving-out-of-aws/
- ginf-objstore | B2: x-amz-bucket-object-lock-token with the value 1 turns Object Lock on for an existing bucket | right | https://www.backblaze.com/docs/cloud-storage-enable-object-lock-with-the-s3-compatible-api
- ginf-objstore | boto3 reads endpoint_url from the config file and the environment since 1.28.0 | right | https://raw.githubusercontent.com/boto/boto3/develop/CHANGELOG.rst
- ginf-vuln | NIST gives no routine separate severity score any more when the submitter gave one (April 2026) | right | https://www.nist.gov/news-events/news/2026/04/nist-updates-nvd-operations-address-record-cve-growth
- ginf-proxy, hosted-fields | PCI FAQ 1438: for SAQ A all payment page elements come directly from a validated provider, card fields inside the iframe | right | https://www.pcisecuritystandards.org/faqs/1438/
- sol-ch-auth, ldap | LDAP result codes: 49 invalidCredentials, 50 insufficientAccessRights, 8 strongerAuthRequired | right | https://www.rfc-editor.org/rfc/rfc4511.txt
- ginf-objstore | B2 lifecycle rules through the S3 API: no transitions, dates, tag or size filters or disabled rules (400) | right | https://www.backblaze.com/apidocs/s3-put-lifecycle-configuration
- sup-chd-auto | A CloudWatch alarm can open an incident | partly (E6: only for existing Incident Manager customers) | https://docs.aws.amazon.com/incident-manager/latest/userguide/incident-manager-availability-change.html
- web#web-mobile, network-security-config | Plain HTTP is allowed by default only up to Android 8.1, so Android 9 apps refuse it | right | https://developer.android.com/privacy-and-security/security-config
- web#devicefarm | Published address range 54.244.50.32 to 54.244.50.63; all devices have internet access | right | https://aws.amazon.com/device-farm/faqs/
- launch-template | A launch without a version number uses the default version | right | https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/manage-launch-template-versions.html
- support plans (guide/support.js) | Developer Support, Business Support and Enterprise On-Ramp end on January 1, 2027, except in GovCloud | right | https://docs.aws.amazon.com/awssupport/latest/user/aws-support-plans.html
- ginf-vuln | Red Hat: since June 12, 2026 no CVE pages or VEX files made only from the CVE program's data | right | https://access.redhat.com/articles/5554431
- ginf-frontend-03, ginf-frontend | Angular zoneless: change detection runs after notifications such as a signal update or markForCheck; zoneless is the default since v21 | right | https://angular.dev/guide/zoneless
- ginf-frontend-04, ginf-frontend | Node --env-file: a value from the environment wins over the file | right | https://nodejs.org/api/cli.html
- ginf-frontend | Angular components are standalone by default since v19; @Service() is a shorthand for @Injectable({ providedIn: 'root' }) | right | https://angular.dev/guide/components and https://angular.dev/guide/di/creating-and-using-services
- ginf-django | Django 5.2 LTS gets security fixes until April 2028 | right | https://www.djangoproject.com/download/
- support#s-hour | Google Cloud: a group change typically takes several minutes and can take hours, a policy change typically 2 minutes | right | https://docs.cloud.google.com/iam/docs/access-change-propagation
- sup-dep-ssm | DHMC: IMDSv2 only, SSM Agent 3.2.582.0 or later, up to 30 minutes until the instances use the role | right | https://docs.aws.amazon.com/systems-manager/latest/userguide/fleet-manager-default-host-management-configuration.html
- ginf-access | Okta suspended: no sign-in to apps or dashboard, app assignments stay | right | https://help.okta.com/en-us/content/topics/users-groups-profiles/usgp-end-user-states.htm
- dops-10 | An AMI copy does not take over launch permissions; own tags only when chosen | right | https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/CopyingAMIs.html
- web#news, chg-tls (guide/changes.js), network-scenarios.js | ACM: no new e-mail-validated certificates from March 31, 2027 and no renewals from September 30, 2027 | right | https://aws.amazon.com/about-aws/whats-new/2026/08/AWS-Certificate-Manager-Email-DNS-Switch/
- web#news | Client VPN can attach directly to a transit gateway | right | https://docs.aws.amazon.com/vpn/latest/clientvpn-admin/what-is.html
- web#news | Regional NAT gateway since November 19, 2025 | right | https://docs.aws.amazon.com/vpc/latest/userguide/WhatsNew.html
- web#news, alb rewrite | ALB rewrites host name and path (transforms) since October 15, 2025 | right | https://docs.aws.amazon.com/elasticloadbalancing/latest/application/doc-history.html
- web#news | Transit gateway 1:1 NAT since October 22, 2026; Client VPN attachment since April 20, 2026 | right | https://docs.aws.amazon.com/vpc/latest/tgw/doc-history.html
- web#news | Private hosted zone hides the public name by default; an ADVANCED tier zone can fall back to public DNS (November 20, 2026) | right | https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/History.html
- web#news | Direct Connect: 100 routes each for IPv4 and IPv6 by default, up to 1,000 with prefix controls | right | https://docs.aws.amazon.com/directconnect/latest/UserGuide/limits.html
- web#news | Direct Connect: 1,000 routes per address family since August 20, 2026 | right | https://aws.amazon.com/about-aws/whats-new/2026/08/aws-direct-connect-new-prefix-controls/
- web#appsync | AppSync sign-in kinds: API key, Lambda, IAM, OpenID Connect, Cognito user pools; one default plus others per type or field | right | https://docs.aws.amazon.com/appsync/latest/devguide/security-authz.html
- web#appsync | Subscribers get the selection set of the mutation | right | https://docs.aws.amazon.com/appsync/latest/devguide/aws-appsync-real-time-data.html
- web#appsync | Unit resolver: one request and one response handler against one data source; pipeline resolver: several functions in order | right | https://docs.aws.amazon.com/appsync/latest/devguide/resolver-components.html
- web#appsync | A null field without an error can have no resolver; "The provided key element does not match the schema" is a wrong DynamoDB key | right | https://docs.aws.amazon.com/appsync/latest/devguide/troubleshooting-and-common-mistakes.html
- web#appsync | Field-level logs in CloudWatch show each field's resolver | right | https://docs.aws.amazon.com/appsync/latest/devguide/monitoring.html
- ddb-item, dynamodb, web#ddb-throttle | A DynamoDB item is at most 400 KB, attribute names included | right | https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Constraints.html
- dynamodb-streams | Stream records are removed after 24 hours | right | https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Streams.html
- web#cache-app | A serverless Valkey cache can have a public endpoint, controlled by IAM and TLS and not by security groups | right | https://aws.amazon.com/elasticache/faqs/
- web#cache-app | Metrics CacheHits and CacheMisses, and GetHits and GetMisses on Memcached nodes | right | https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/CacheMetrics.Memcached.html
- web#cache-app | Lazy loading keeps only requested data and can go stale; write-through stays fresh and stores unread data | right | https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/Strategies.html
- web#s3-upload | One PUT holds up to 5 GB; multipart from about 100 MB; parts 1 to 10,000 | right | https://docs.aws.amazon.com/AmazonS3/latest/userguide/upload-objects.html and s3/qfacts
- oac, web#s3-web | OAC lets CloudFront read a private bucket, with a bucket policy that names the distribution | right | https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html
- web#amp-host, web#s3-web | A CloudFront custom error response can answer 403 or 404 with index.html and status 200 | right | https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/GeneratingCustomErrorResponses.html
- events, sup-ch-messages | FailedInvocations counts only invocations that failed permanently, not the ones that are tried again; RetryInvocationAttempts counts the retries | right | https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-monitoring.html
- webhook-signature | GitLab 19.0: signing token, webhook-signature header with HMAC-SHA256; X-Gitlab-Token is plain text and weaker | right | https://docs.gitlab.com/user/project/integrations/webhooks/
- ip-allowlist | GitLab group restriction covers UI, API and Git over SSH and HTTP; IPv4 and IPv6 ranges in CIDR notation | right | https://docs.gitlab.com/user/group/access_and_permissions/
- support#s-texts | Twilio 21610: the person answered STOP, needs START; 30034: number without an approved A2P 10DLC campaign | right | https://www.twilio.com/docs/api/errors/30034 and https://www.twilio.com/docs/api/errors/21610
- client-key | Adyen client key: public, starts with test_ or live_, only from allowed origins, not for API requests | right | https://docs.adyen.com/development-resources/client-side-authentication/
- ginf-access-s1 | Okta suspend: sessions are stopped, factors and groups stay; delete removes factors and groups | right | https://help.okta.com/en-us/content/topics/users-groups-profiles/usgp-deactivate-user-account.htm
- sup-r06 | Exposed key: deactivate first (can be undone), then revoke temporary credentials, short delay only for a narrow key and a customer-facing outage | right | https://repost.aws/articles/ARTdf-AQfbTy--wzQmf2JOOg/managing-exposed-aws-access-keys-part-3-recovery-responding-to-an-exposed-aws-access-key
- platform-branch, web#eb, cicd-12 | A cloned Beanstalk environment helps to move off a retired platform branch | wrong (E7) | https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/using-features.managing.clone.html
- sup-ch-lambda | A function's dead-letter queue is set on the function; versions use the setting of $LATEST | right | https://docs.aws.amazon.com/lambda/latest/dg/invocation-async-retain-records.html
- sup-ch-lambda | Init over 10 seconds: Lambda runs it again at the first call; named Sandbox.Timedout in the troubleshooting guide | right | https://docs.aws.amazon.com/lambda/latest/dg/troubleshooting-invocation.html
- sup-ch-lambda | Provisioned concurrency: 10 percent buffer; AWS_LAMBDA_INITIALIZATION_TYPE names the kind of start | right | https://docs.aws.amazon.com/lambda/latest/dg/provisioned-concurrency.html
- sup-ch-lambda | Partial batch: an empty or null list is a full success, a wrong or empty itemIdentifier a full failure | right | https://docs.aws.amazon.com/lambda/latest/dg/services-sqs-errorhandling.html
- s3-default-checksums | SDKs since December 2024 add a CRC checksum by default | right | https://docs.aws.amazon.com/sdkref/latest/guide/feature-dataintegrity.html
- focus-spec | AWS, Azure and Google Cloud list FOCUS 1.2; Snowflake and Databricks 1.3 (Azure and Google as preview) | right | https://focus.finops.org/docs/implementation/get-started/get-started-with-focus-datasets/
- s3-default-checksums | Default algorithm: CRC32 in Boto3, CRC64NVME in AWS CLI v2 | right | https://docs.aws.amazon.com/sdkref/latest/guide/feature-dataintegrity.html
- cost-allocation-tag, ginf-cloudcost | S3 data: AWS CUR and a FOCUS 1.2 export side by side in Data Exports | right | https://docs.aws.amazon.com/cur/latest/userguide/table-dictionary-focus-1-2-aws.html
- web#crypto | A signed AWS request must arrive within five minutes of its time stamp in most cases | right | https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_sigv.html
- sup-api | Slack: three retries, almost at once, after 1 minute and after 5 minutes; refuse time stamps older than five minutes | right | https://docs.slack.dev/apis/events-api/ and https://docs.slack.dev/authentication/verifying-requests-from-slack/
- ginf-objstore | B2 answers unsupported lifecycle rules with 400 and the code NotSupported | right | https://www.backblaze.com/apidocs/s3-put-lifecycle-configuration
- ginf-cloudcost | CloudZero: an instance counts as fully used from 75 percent on, the rest is Idle | right | https://docs.cloudzero.com/docs/container-cost-track
- sol-m04 | Outreach pulls new records and updates from Salesforce every 10 minutes by default | right | https://support.outreach.io/support/solutions/articles/159000426522-salesforce-configuration-for-outreach-end-to-end-guide-best-practice
- web#iam-role | Instance role credentials are renewed automatically, the new ones at least five minutes before the old ones expire | right | https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-metadata-security-credentials.html
- chg-iam, web#news | Since August 2026 the S3 403 message names the policy ARN for an explicit deny (SCP, RCP, identity-based, session policy, permissions boundary) | right | https://aws.amazon.com/about-aws/whats-new/2026/08/s3-additional-policy-details-access-denied-error-messages/
- web#r04 | Chrome checks the CORS headers of a preflight first, and its status after that | right | https://raw.githubusercontent.com/chromium/chromium/main/services/network/cors/preflight_controller.cc
- web#s-white | The new Amplify keeps an open page on its own release until the user loads a page again (skew protection) | right | https://docs.aws.amazon.com/amplify/latest/userguide/skew-protection.html
- azure-budget | Cost data after 8 to 24 hours, up to 72 hours on pay-as-you-go accounts | right | https://learn.microsoft.com/en-us/azure/cost-management-billing/costs/understand-cost-mgt-data
- azure-budget | Budgets are evaluated every 24 hours | right | https://learn.microsoft.com/en-us/azure/cost-management-billing/costs/tutorial-acm-create-budgets
- authorization-code-grant, api-29 | An authorization code should live 10 minutes at most | right | https://www.rfc-editor.org/rfc/rfc6749.txt
- authorization-code-grant | A code works only once; a second use must be refused | right | https://www.rfc-editor.org/rfc/rfc6749.txt
- savings-plan | A plan of $100 an hour or less can be returned within 7 days (AWS adds: in the same calendar month) | right | https://docs.aws.amazon.com/savingsplans/latest/userguide/return-sp.html
- network#nsc-50 | Health check grace period: 0 seconds with the CLI, 300 in the console | right | https://docs.aws.amazon.com/autoscaling/ec2/userguide/health-check-grace-period.html
- s3-object-ownership | Bucket owner enforced is the default and turns ACLs off | right | https://docs.aws.amazon.com/AmazonS3/latest/userguide/about-object-ownership.html
- s3-versioning, core-29 | A simple delete adds a delete marker; versioning can be suspended | right | https://docs.aws.amazon.com/AmazonS3/latest/userguide/Versioning.html
- s3-addressing-style | The wildcard certificate doesn't match bucket names with dots; path-style URLs still work | right | https://docs.aws.amazon.com/AmazonS3/latest/userguide/VirtualHosting.html
- scp | An SCP sets the maximum and grants nothing | right | https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps.html
- azure-policy | Existing resources are evaluated again every 24 hours and after an assignment | right | https://learn.microsoft.com/en-us/azure/governance/policy/how-to/get-compliance-data
- azure-activity-log | Kept for 90 days | right | https://learn.microsoft.com/en-us/azure/azure-monitor/platform/activity-log
- well-architected | Six pillars, with sustainability | right | https://docs.aws.amazon.com/wellarchitected/latest/framework/definitions.html
- reserved-instance | A billing discount; Standard can be sold and not exchanged, Convertible can be exchanged and not sold | right | https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/reserved-instances-types.html
- ginf-django-02, queryset | select_related joins in SQL, prefetch_related does a separate lookup | right | https://docs.djangoproject.com/en/6.1/ref/models/querysets/

## Not counted as errors

These are not errors. They are listed so that nobody checks them a second time.

- **chg-watch, DevOps Guru** (was E4, taken out, because two AWS pages differ): the site says that it ends on September 29, 2027. AWS's general list says the same, and the page of the service says September 30, 2027 (https://docs.aws.amazon.com/devops-guru/latest/userguide/devops-guru-end-of-support.html). The site doesn't say that new customers have been shut out since October 29, 2026, which is on the same page. That could be added.
- **EBS volume types**: the EBS guide now also lists the adaptive types gp3a and io2a. The site doesn't name them.
- **WAF body size**: WAF inspects 16 KB of the body by default on CloudFront, API Gateway and Cognito, and 8 KB on an Application Load Balancer. The rule of the common rule set that the site names is still 8 KB, so the text is right.
- **SDK retries**: the SDK guide still calls the new retry behavior something to switch on, while the announcement says that it is the default since November 2026. The site follows the announcement.
- **AsyncEventsDropped** also counts events that went to a dead-letter queue. The site's "events thrown away" is a fair short form.

Hints for the list of gaps:

- **An Application Load Balancer can check tokens itself** since November 21, 2025 (JWT validation), and it can sign users in with OpenID Connect or Cognito. A search of the site found no place that says so.
- **API Portal** of API Gateway (November 23, 2026) isn't on the site. Low value for an interview.

## Could not confirm

- ip-allowlist (site/data/t/api.js, line 767) | "a blocked user may simply see a 404" in GitLab | GitLab's page about access by IP address says what the limit covers (web pages, API and Git), and its page about group problems says nothing about a status code. No source found, so neither right nor wrong.
- gp3 (error E2) | What EBS does when a gp2 volume is changed to gp3 without a number for IOPS | Two AWS pages disagree. The user guide says that the old performance is kept, with an example. The API page of ModifyVolume says that the default is 3,000. A test volume in an AWS account would settle it. I had none.
- chg-watch | The day on which DevOps Guru ends | AWS's general list says September 29, 2027, the service's own page September 30. Not counted as an error.

Judged by reading only, because they are sums or logic and no page can prove them: the quiz questions ginf-cloudcost-04, ginf-cloudcost-05 and ginf-objstore-03, and the made-up numbers in tasks (for example ginf-cloudcost-s1, ginf-cloudcost-s2, sup-m17, sup-m20). The numbers fit together.

Not tested, only compared with documentation: everything that needs an AWS, Azure or Google Cloud account, such as the exact words of an error in the console, the new Amplify and Lambda Web Functions.

## What I read

**All items of both areas that hold older text, in full, not only a sample.** For each item I read every older line. "Read" means that I looked for wrong facts, wrong order, wrong cause and bad advice. It doesn't mean that each sentence has a line in the list "Checked".

| Area | Items in the list | With older text, read in full | Not read |
|---|---|---|---|
| aws | 336 | 317 | 19 |
| web | 306 | 302 | 4 |

- 32 of the 37 topics of aws and 40 of the 44 topics of web (the questions with long answers) were read twice. The others, read once: web#aws-storage, web#compute, linux#launch, devops#azure, devops#azvm, coding#jsloop, coding#closure, coding#react, coding#semhtml.
- Quizzes: all 93 older questions of aws and all 76 older questions of web, with every option and every explanation. Every marked answer is right, and in none of them is a second option right too. (The explanation of cicd-12 is part of E7. Its marked answer is right.)

**Not read, because the task said to skip what is newer than 2026-12-23 23:35:**

- aws, 16 quiz questions: xaws-01, -02, -04, -05, -06, -09, -10, -11, -12, -15, -16, -17, -18, -19, -20, -24.
- aws, 3 words that hold only newer text: aws-sts, sqs-queue, sns-topic.
- web, 4 quiz questions: xaws-08, xcode-14, xcode-15, xcode-16.
- In the items above that I did read: all lines marked [N], 859 in aws and 1,125 in web. I judged none of them, also where I saw them. E7 names one newer line, because it repeats an older mistake.

**Read, but without a line of their own in the list "Checked":** 77 of the 218 aws items and 57 of the 152 web items that the lists of claims name. Their facts are repeats of a fact that stands under another item, numbers of a made-up case, or plain explanations.

**The sample that step 5 asks for** (every 8th item, counted from 0; all of them are part of the full reading):

- aws: sup-core, core-29, ginf-cloudcost-03, (xaws-01, new, skipped), (xaws-20, new, skipped), iam, kms, s3-block-public-access, status-check, gp3 (E2), alb-listener-certificate, cloudtrail, multi-site-active-active, amortized-cost, s3-addressing-style, web#lam-async, web#s-throttle, sls-07, webaws-32, chw-07, lambda-timeout, web#lam-limits, lambda-version, web#appsync, an-06, dlq, web#s-hot, db-70, dynamodb, sup-dep-iam, support#s-hour, webaws-15, resource-policy, chg-watch, web#eb (E7), dops-16, asg, ginf-cloudcost, ops-04, azure-management-group, azure-private-endpoint, arm-what-if.
- web: web#web-cookies, web#b04, web-35, cookie, coding#jsloop, abortcontroller, web#web-styles, api-18, authorization-code-grant, oauth-state, ginf-django-s1, celery, web#s-leak, web#apigw-timeout, chg-apigw, webaws-16, usage-plan, web#s-saml, api-29, api-38, chw-15, oidc, token-scope, ginf-access, ginf-access-s2, web#web-attacks, web-32, sec-09, sup-j03, sql-injection, postmessage, purl, web#s-cell, web#s3-upload, web#s-upload, etag, callback-url, event-loop, mqtt.

Web searches used: 10 of 20. No page that sells or leaks test questions was opened.

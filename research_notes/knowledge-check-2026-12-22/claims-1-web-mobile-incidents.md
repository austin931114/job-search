# Checked claims, part 1: web and mobile apps, incidents and customer advice

Checked on 2026-12-22 by fact checker 1. Input: `1_web_incident.txt`, read completely.

The table has 315 claims. Each one was compared with the page in the last column, as it was on that day. Some were also computed or run offline, and the row says so.
"holds" means that the page says the same, or that the text is a fair simplification of it. "unclear" means that no page I could read settles it.
The texts that need a change are in `findings_1.jsonl`, with the proof and the new words.

| id | claim in short | verdict | source link |
|---|---|---|---|
| web/idea 4 | The access log can record both request IDs | holds | https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-logging-variables.html |
| web/idea 6 | Async Lambda and SQS can deliver the same event twice | holds | https://docs.aws.amazon.com/lambda/latest/dg/invocation-async-error-handling.html |
| web/idea 7 | Errors includes timeouts; throttles count neither as errors nor as invocations | holds | https://docs.aws.amazon.com/lambda/latest/dg/monitoring-metrics-types.html |
| web/idea 8 | Memory and /tmp stay for the next call in the same environment | holds | https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtime-environment.html |
| web/idea 9 | REST API: 502 crash or wrong shape, 504 slow or unreachable, 29 s | holds | https://docs.aws.amazon.com/lambda/latest/dg/services-apigateway-errors.html https://docs.aws.amazon.com/apigateway/latest/developerguide/supported-gateway-response-types.html |
| web/idea 10 | 403 "Missing Authentication Token" means wrong path or method | holds | https://docs.aws.amazon.com/apigateway/latest/developerguide/supported-gateway-response-types.html |
| web/idea 11 | CORS is enforced only by browsers | holds | https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS |
| web/idea 12 | User pool gives tokens, identity pool gives AWS credentials | holds | https://docs.aws.amazon.com/cognito/latest/developerguide/what-is-amazon-cognito.html |
| web/idea 13 | A function in a VPC needs a private subnet and a NAT gateway for the internet | holds | https://docs.aws.amazon.com/lambda/latest/dg/configuration-vpc-internet.html |
| web/idea 14 | An invalidation doesn't empty the browser's cache | holds | https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Invalidation.html |
| web/idea 15 | The posting asks for people who lead the fix and find the root cause | holds | https://atoz.amazon/en-us/jobs/job/10624392 |
| web/symptom 3 | cut, tr and base64 print the claims of a token | holds (run offline with 9 tokens) | https://docs.aws.amazon.com/cognito/latest/developerguide/amazon-cognito-user-pools-using-tokens-verifying-a-jwt.html |
| web/symptom 5 | 413 for a body above 10 MB | holds | https://docs.aws.amazon.com/apigateway/latest/developerguide/supported-gateway-response-types.html |
| web/symptom 7 | 500 without a log line: missing permission or throttled function | holds | https://docs.aws.amazon.com/lambda/latest/dg/services-apigateway-errors.html |
| web/symptom 13 | redirect_mismatch: callback URL not on the list exactly as sent | holds | https://docs.aws.amazon.com/cognito/latest/developerguide/troubleshooting.html |
| web/symptom 15 | S3 answers 403 for a missing file without the list right | holds | https://docs.aws.amazon.com/AmazonS3/latest/API/API_GetObject.html |
| web/symptom 16 | CloudFront 502: TLS or certificate problem with the origin | holds | https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/http-502-bad-gateway.html |
| web/symptom 17 | CloudFront 504: firewall or a slow origin | holds | https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/http-504-gateway-timeout.html |
| web/symptom 22 | A fixed IPv4 address in the app fails on IPv6-only cellular networks | holds | https://developer.apple.com/library/archive/documentation/NetworkingInternetWeb/Conceptual/NetworkingOverview/UnderstandingandPreparingfortheIPv6Transition/UnderstandingandPreparingfortheIPv6Transition.html |
| web/symptom 24 | Causes of an import error after a deployment | holds | https://docs.aws.amazon.com/lambda/latest/dg/troubleshooting-deployment.html |
| web/symptom 25 | Memory of an EC2 server needs the CloudWatch agent | holds | https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/servicelens_resource_health.html |
| web/command 2 (curl -w) | Names of the timing variables; each number is a running total | holds | https://curl.se/docs/manpage.html |
| web/command 1 (aws logs tail) | No line for a call means that it never ran | wrong (contradicts three topics) | https://docs.aws.amazon.com/lambda/latest/dg/troubleshooting-execution.html |
| web/command 2 (get-policy) | A missing entry in the function's policy gives a 500 at the API | holds | https://docs.aws.amazon.com/lambda/latest/dg/services-apigateway-errors.html |
| web/command 4 | A reserved number is also a maximum | holds | https://docs.aws.amazon.com/lambda/latest/dg/configuration-concurrency.html |
| web/command 1 (get-deployments) | A method added after the deployment isn't live | holds | https://docs.aws.amazon.com/apigateway/latest/developerguide/how-to-deploy-api.html |
| web/command 2 (get-routes) | HTTP API without a matching route answers 404 | holds | https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-routes.html |
| web/command 1 (head-object) | A missing file shows as 403 without the list right | holds | https://docs.aws.amazon.com/AmazonS3/latest/API/API_HeadObject.html |
| web/command 3 (create-invalidation) | `/` can be a separate copy next to /index.html | holds | https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/DefaultRootObject.html |
| web/command 1 (nc -zv) | A port test finds a blocked database port | holds | https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_Troubleshooting.html |
| web#t-web-methods | Which methods are idempotent | holds | https://developer.mozilla.org/en-US/docs/Glossary/Idempotent |
| web#t-web-methods | A CloudFront behavior with only GET and HEAD refuses POST with a 403 | holds | https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/http-403-invalid-method.html |
| web#t-web-headers | CloudFront removes Authorization on GET and HEAD by default, keeps it on POST | holds | https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/RequestAndResponseBehaviorCustomOrigin.html https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/http-401-unauthorized.html |
| web#t-web-status | A non-proxy REST integration returns a function error as 200 | holds | https://docs.aws.amazon.com/apigateway/latest/developerguide/handle-errors-in-lambda-integration.html |
| web#t-web-status | X-Cache "Error from cloudfront" also appears on passed-on errors | holds | https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/http-502-bad-gateway.html |
| web#t-web-status | DynamoDB sends throttling as a 400 that is worth a retry | holds | https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Programming.Errors.html |
| web#t-web-status | Meaning of 304, 401, 415, 502 and 504 | holds | https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status |
| web#t-web-status | FastAPI sends 422 when a field has the wrong type | holds | https://fastapi.tiangolo.com/tutorial/handling-errors/ |
| web#t-web-cookies | SameSite=None needs Secure | holds | https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Set-Cookie |
| web#t-web-cookies | Safari blocks third-party cookies, Chrome only in Incognito | holds | https://developer.mozilla.org/en-US/docs/Web/Privacy/Guides/Third-party_cookies |
| web#t-web-cookies | CloudFront drops cookies unless told to forward them | holds | https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-origin-requests.html |
| web#t-web-jwt | A Cognito access token has client_id and normally no aud | holds | https://docs.aws.amazon.com/cognito/latest/developerguide/amazon-cognito-user-pools-using-tokens-verifying-a-jwt.html |
| web#t-web-oauth | Causes of invalid_grant and invalid_client | holds | https://docs.aws.amazon.com/cognito/latest/developerguide/troubleshooting.html |
| web#t-web-oauth | Which errors come back to the callback address | holds | https://docs.aws.amazon.com/cognito/latest/developerguide/authorization-endpoint.html |
| web#t-web-oauth | PKCE protects against a stolen code | holds | https://www.rfc-editor.org/rfc/rfc7636.html |
| web#t-web-oauth | A secret inside a mobile app isn't a secret | holds | https://www.rfc-editor.org/rfc/rfc8252.html |
| web#t-web-rest | SOAP 1.1 uses text/xml, SOAP 1.2 uses application/soap+xml, Fault with 500 | holds | https://www.w3.org/TR/soap12-part2/ https://www.w3.org/TR/2000/NOTE-SOAP-20000508/ |
| web#t-web-rest | SOAP is a strict protocol with an envelope and a WSDL, REST is a style | holds | https://aws.amazon.com/compare/the-difference-between-soap-rest/ |
| web#t-web-cors | What triggers a preflight; no `*` with credentials; Vary: Origin | holds | https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS |
| web#t-web-cors | Error replies that API Gateway makes itself lack CORS headers | holds | https://docs.aws.amazon.com/apigateway/latest/developerguide/how-to-cors-console.html |
| web#t-web-cache | Header that Next.js sends for pages | holds | https://nextjs.org/docs/app/guides/self-hosting |
| web#t-web-cache | A minimum TTL above 0 overrides no-store and private | holds | https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/DownloadDistValuesCacheBehavior.html |
| web#t-web-render | Hydration mismatch | holds | https://react.dev/reference/react-dom/client/hydrateRoot |
| web#t-web-render | Public variables are built into the page at build time | holds | https://docs.aws.amazon.com/amplify/latest/userguide/environment-variables.html |
| web#t-web-devtools | Sanitized HAR, Preserve log, Disable cache, Timing, Socket filter, blocked cookies filter | holds | https://developer.chrome.com/docs/devtools/network/reference |
| web#t-no-tool | --log-type Tail returns up to 4 KB of the log in base64 | holds | https://docs.aws.amazon.com/lambda/latest/dg/monitoring-cloudwatchlogs-view.html |
| web#t-web-mobile | Android 9 and later refuse plain HTTP by default | holds | https://developer.android.com/privacy-and-security/security-config |
| web#t-web-mobile | Phones trust only root certificates, so a missing intermediate one fails | holds | https://developer.android.com/privacy-and-security/security-ssl |
| web#t-web-attacks | The quarantine policy must not be removed before the key is dealt with | holds | https://docs.aws.amazon.com/aws-managed-policy/latest/reference/AWSCompromisedKeyQuarantineV3.html |
| web#t-web-attacks | Rate rule: 5 minutes by default, 1 minute at the shortest, not exact | holds | https://docs.aws.amazon.com/waf/latest/developerguide/waf-rule-statement-type-rate-based-high-level-settings.html |
| web#t-web-attacks | Event history: 90 days, per Region, no reads of single S3 files | holds | https://docs.aws.amazon.com/awscloudtrail/latest/userguide/view-cloudtrail-events-console.html |
| web#t-web-attacks | Switch a leaked key off first, delete it later | holds | https://aws.amazon.com/blogs/security/what-to-do-if-you-inadvertently-expose-an-aws-access-key/ |
| web#t-web-200 | SNS delivery logs show the answer of Apple or Google | holds | https://docs.aws.amazon.com/sns/latest/dg/sns-msg-status.html |
| web#t-api-slow | EXPLAIN ANALYZE really runs the query | holds | https://www.postgresql.org/docs/current/using-explain.html |
| web#t-api-slow | CREATE INDEX blocks writes unless CONCURRENTLY is used | holds | https://www.postgresql.org/docs/current/sql-createindex.html |
| web#t-alb | Causes of 502, 503, 504; 10 s to connect; keep-alive; deregistration delay | holds | https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-troubleshooting.html |
| web#t-alb | Fail-open when all targets are unhealthy; 200 is the default success code | holds | https://docs.aws.amazon.com/elasticloadbalancing/latest/application/target-group-health-checks.html |
| web#t-alb | Separate metrics for errors of the load balancer and of the targets | holds | https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-cloudwatch-metrics.html |
| web#t-alb | A network load balancer has fixed addresses and doesn't read the request | holds | https://docs.aws.amazon.com/elasticloadbalancing/latest/network/introduction.html |
| web#t-crypto | Argon2id, scrypt or bcrypt for passwords | holds (OWASP keeps bcrypt for older systems) | https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html |
| web#t-crypto | A signed request must arrive within 5 minutes | holds | https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_sigv.html |
| web#t-crypto | KMS gives out a data key and encrypts it | holds | https://docs.aws.amazon.com/kms/latest/developerguide/data-keys.html |
| web#t-api-compare | Header limits 10,240 and 20,480 bytes | holds | https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-execution-service-limits-table.html https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-quotas.html |
| web#t-api-compare | 10 MB at API Gateway, 6 MB at Lambda | holds | https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html |
| web#t-api-compare | A missing API key gives 403 | holds | https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-api-key-source.html |
| web#t-api-compare | When an allow from one policy is enough and when both must allow | holds | https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-authorization-flow.html |
| web#t-api-compare | A scope on the method needs the access token, else the ID token | holds | https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-enable-cognito-user-pool.html |
| web#t-api-compare | A cached authorizer policy is used for other paths too | holds | https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-lambda-authorizer-output.html |
| web#t-api-compare | No line after a few minutes means that the call stopped before the function | misleading (logs can take 5 to 10 minutes) | https://docs.aws.amazon.com/lambda/latest/dg/troubleshooting-execution.html |
| web#t-api-codes | A wrong body gives 400 only if a validator is set | holds | https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-method-request-validation.html |
| web#t-api-codes | Authorizer failure 500, WAF 403, throttle and quota 429 on a REST API | holds | https://docs.aws.amazon.com/apigateway/latest/developerguide/supported-gateway-response-types.html |
| web#t-api-codes | A disabled default endpoint answers 403 | holds | https://docs.aws.amazon.com/apigateway/latest/developerguide/how-to-custom-domains.html |
| web#t-api-codes | HTTP API hides the reason; integrationErrorMessage shows it | holds | https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-troubleshooting-lambda.html |
| web#t-api-codes | HTTP API stops at 30 s, not raisable, code not documented | holds | https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-quotas.html |
| web#t-api-codes | An HTTP API can send 503 for a throttled function (public test, October 2026) | holds (the cited test says so, AWS doesn't document it) | https://github.com/floci-io/floci/pull/5935 |
| web#t-apigw-types | Features only REST APIs have; auto-deploy only on HTTP APIs | holds | https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-vs-rest.html |
| web#t-apigw-types | Payload format 2.0 or 1.0 on HTTP APIs | holds | https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-lambda.html |
| web#t-apigw-timeout | 29 s by default; a longer limit may cost some of the account's request rate | holds | https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-execution-service-limits-table.html |
| web#t-apigw-timeout | A streamed answer can take up to 15 minutes, REST APIs only | holds | https://docs.aws.amazon.com/apigateway/latest/developerguide/response-transfer-mode.html |
| web#t-apigw-timeout | Asynchronous integration with the invocation type header | holds | https://docs.aws.amazon.com/apigateway/latest/developerguide/set-up-lambda-integration-async.html |
| web#t-apigw-auth | JWT authorizer: 401 for a bad token, 403 for a missing scope | holds | https://docs.aws.amazon.com/apigateway/latest/developerguide/rest-api-jwt-authorizer.html |
| web#t-apigw-auth | API keys aren't for access control | holds | https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-api-usage-plans.html |
| web#t-apigw-throttle | 10,000 requests a second, burst 5,000, lower in some Regions | holds | https://docs.aws.amazon.com/apigateway/latest/developerguide/limits.html |
| web#t-apigw-throttle | Order in which the limits apply | holds | https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-request-throttling.html |
| web#t-apigw-cors | HTTP API ignores the backend's CORS headers; OPTIONS route next to $default with an authorizer | holds | https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-cors.html |
| web#t-lam-sometimes | 3 s default timeout | holds | https://docs.aws.amazon.com/lambda/latest/dg/configuration-timeout.html |
| web#t-lam-sometimes | 128 MB default memory | holds | https://docs.aws.amazon.com/lambda/latest/dg/configuration-memory.html |
| web#t-lam-sometimes | 1,000 at the same time per Region, new accounts lower | holds | https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html |
| web#t-lam-sometimes | Async: two more tries after 1 and 2 minutes, up to 6 hours when throttled | holds | https://docs.aws.amazon.com/lambda/latest/dg/invocation-async-error-handling.html |
| web#t-lam-sometimes | One bad message returns the whole batch | holds | https://docs.aws.amazon.com/lambda/latest/dg/services-sqs-errorhandling.html |
| web#t-lam-sometimes | A cold start takes from under 100 ms to over 1 s | holds | https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtime-environment.html |
| web#t-lam-sometimes | A weighted alias sends a share of calls to another version | holds | https://docs.aws.amazon.com/lambda/latest/dg/configuring-alias-routing.html |
| web#t-lam-causes | Timeout up to 30 minutes since November 2026 | holds | https://docs.aws.amazon.com/lambda/latest/dg/configuration-timeout.html |
| web#t-lam-causes | 429 TooManyRequestsException and the names of both reasons | holds | https://docs.aws.amazon.com/lambda/latest/api/API_Invoke.html |
| web#t-lam-causes | 200 calls a second times 2 seconds is 400 at the same time | holds | https://docs.aws.amazon.com/lambda/latest/dg/lambda-concurrency.html |
| web#t-lam-causes | A failure destination holds more than a dead-letter queue | holds | https://docs.aws.amazon.com/lambda/latest/dg/invocation-async-retain-records.html |
| web#t-lam-causes | Visibility timeout 6 times the function's timeout, maxReceiveCount 5 | holds | https://docs.aws.amazon.com/lambda/latest/dg/services-sqs-configure.html |
| web#t-lam-causes | ApproximateAgeOfOldestMessage shows a stuck queue | holds | https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-available-cloudwatch-metrics.html |
| web#t-lam-causes | Network ACL must allow answers on ports 1024 to 65535 | holds | https://docs.aws.amazon.com/lambda/latest/dg/troubleshooting-networking.html |
| web#t-lam-causes | Init has 10 seconds; INIT_REPORT shows a timeout there | holds | https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtime-environment.html |
| web#t-lam-causes | Scaling: 1,000 more every 10 seconds for each function | holds | https://docs.aws.amazon.com/lambda/latest/dg/scaling-behavior.html |
| web#t-lam-causes | NAT gateway: 350 s idle limit, ErrorPortAllocation | holds | https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateway-troubleshooting.html |
| web#t-lam-causes | Idle connections are closed, so reuse needs keep-alive | holds | https://docs.aws.amazon.com/lambda/latest/dg/best-practices.html |
| web#t-lam-causes | API Gateway never retries a Lambda call | holds | https://docs.aws.amazon.com/lambda/latest/dg/services-apigateway-errors.html |
| web#t-lam-signs | What each metric counts, and that it carries the start time | holds | https://docs.aws.amazon.com/lambda/latest/dg/monitoring-metrics-types.html |
| web#t-lam-signs | The two Logs Insights queries | holds | https://docs.aws.amazon.com/lambda/latest/dg/monitoring-cloudwatchlogs-view.html |
| web#t-lam-conc | Reserved concurrency is free and 0 stops the function; provisioned costs money | holds | https://docs.aws.amazon.com/lambda/latest/dg/configuration-concurrency.html |
| web#t-lam-async | Who retries in each kind of call; a bad record blocks its shard | holds | https://docs.aws.amazon.com/lambda/latest/dg/invocation-retries.html |
| web#t-lam-async | An async call answers 202 | holds | https://docs.aws.amazon.com/lambda/latest/api/API_Invoke.html |
| web#t-lam-pack | Layers go to /opt, 5 at most, only for .zip functions | holds | https://docs.aws.amazon.com/lambda/latest/dg/chapter-layers.html |
| web#t-lam-pack | Only /tmp can be written | holds | https://docs.aws.amazon.com/lambda/latest/dg/configuration-filesystem.html |
| web#t-lab | Function URL answers 429 when reserved concurrency is 0 | holds | https://docs.aws.amazon.com/lambda/latest/dg/urls-configuration.html |
| web#t-lab | Function URL with AWS_IAM answers 403 to an unsigned call | holds | https://docs.aws.amazon.com/lambda/latest/dg/urls-auth.html |
| web#t-cog-pools | Error texts of user pools and identity pools | holds | https://docs.aws.amazon.com/cognito/latest/developerguide/troubleshooting.html |
| web#t-cog-tokens | Refresh token 30 days by default; ID and access tokens 1 hour | holds | https://docs.aws.amazon.com/cognito/latest/developerguide/amazon-cognito-user-pools-using-the-refresh-token.html |
| web#t-cog-tokens | Address of the public keys; check token_use | holds | https://docs.aws.amazon.com/cognito/latest/developerguide/amazon-cognito-user-pools-using-tokens-verifying-a-jwt.html |
| web#t-cog-tokens | A copied token keeps working at your own API until it expires | holds | https://docs.aws.amazon.com/cognito/latest/developerguide/token-revocation.html |
| web#t-cog-login | Error table; a trigger has 5 seconds | holds | https://docs.aws.amazon.com/cognito/latest/developerguide/troubleshooting.html |
| web#t-sso | saml2/idpresponse address and the urn | holds | https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pools-integrating-3rd-party-saml-providers.html |
| web#t-sso | Metadata refreshed every 6 hours; NameID; replay check | holds | https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pools-saml-idp-things-to-know.html |
| web#t-sso | Sign-in that starts at the app or at the identity provider | holds | https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pools-SAML-session-initiation.html |
| web#t-cf-cache | Default lifetime 24 hours | holds | https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Expiration.html |
| web#t-cf-cache | Error replies are cached for 10 seconds | holds | https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/custom-error-pages-expiration.html |
| web#t-cf-cache | AWS recommends version names in file names | holds | https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/UpdatingExistingObjects.html |
| web#t-cf-oac | Not with a website endpoint; KMS key policy; distribution ID in the bucket policy | holds | https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html |
| web#t-cf-403 | List of reasons for a CloudFront 403 | holds | https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/http-403-permission-denied.html |
| web#t-cf-5xx | Origin gets 30 s by default; GET is retried, POST isn't | holds | https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/DownloadDistValuesOrigin.html |
| web#t-cf-5xx | Causes of a 503 | holds | https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/http-503-service-unavailable.html |
| web#t-s3-upload | 5 GB in one PUT | holds | https://docs.aws.amazon.com/AmazonS3/latest/userguide/upload-objects.html |
| web#t-s3-upload | Multipart from about 100 MB | holds | https://docs.aws.amazon.com/AmazonS3/latest/userguide/mpuoverview.html |
| web#t-s3-upload | A presigned link made with temporary keys ends with them | holds | https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-presigned-url.html |
| web#t-s3-upload | CORS is set on the bucket | holds | https://docs.aws.amazon.com/AmazonS3/latest/userguide/cors-troubleshooting.html |
| web#t-amp-host | Gen 3 is the recommended Amplify | holds | https://docs.aws.amazon.com/amplify/latest/userguide/welcome.html |
| web#t-amp-host | Cookies aren't part of the cache key | holds | https://docs.aws.amazon.com/amplify/latest/userguide/caching.html |
| web#t-amp-host | Command for the build log | holds (read, not run) | https://docs.aws.amazon.com/amplify/latest/userguide/deploy-your-app-build-logs.html |
| web#t-ddb-throttle | 3,000 read and 1,000 write units a second for each partition | holds | https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/bp-partition-key-design.html |
| web#t-ddb-throttle | Up to 5 minutes of unused capacity are kept | holds | https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/burst-adaptive-capacity.html |
| web#t-ddb-throttle | A throttled index slows the writes to the table | holds | https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/gsi-throttling.html |
| web#t-ddb-throttle | The reason KeyRangeThroughputExceeded points to a hot key | holds | https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/throttling-diagnosing-workflow.html |
| web#t-ddb-throttle | Two modes of Contributor Insights | holds | https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/contributorinsights_HowItWorks.html |
| web#t-rds-conn | A failover takes 1 to 2 minutes | holds | https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.MultiAZ.Failover.html |
| web#t-rds-conn | Pinned sessions can't be shared by RDS Proxy | holds | https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-proxy.howitworks.html |
| web#t-sqs | Visibility timeout 30 seconds by default | holds | https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-visibility-timeout.html |
| web#t-sqs | Messages are kept 4 days by default, 14 at most | holds | https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/quotas-messages.html |
| web#t-sqs | FIFO removes copies sent within 5 minutes | holds | https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/FIFO-queues-exactly-once-processing.html |
| web#t-push | An Apple certificate lasts a year, a signing key doesn't expire | holds | https://docs.aws.amazon.com/sns/latest/dg/sns-apple-authentication-methods.html |
| web#t-push | SNS disables an endpoint when Apple or Google refuse the token | holds | https://docs.aws.amazon.com/sns/latest/dg/mobile-platform-endpoint.html |
| web#t-sdk-creds | The first credentials found win | holds | https://docs.aws.amazon.com/sdkref/latest/guide/standardized-credentials.html |
| web#t-sdk-retry | 3 attempts in total by default for most services | holds | https://docs.aws.amazon.com/sdkref/latest/guide/feature-retry-behavior.html |
| web#t-sdk-retry | Five layers with three tries each make 243 calls | holds | https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/ |
| web#t-iam | Four wordings of the message; an explicit deny always wins; both accounts must allow | holds | https://docs.aws.amazon.com/IAM/latest/UserGuide/troubleshoot_access-denied.html |
| web#t-cw-logs | REST API logging needs an account role, an HTTP API only a log group | holds | https://docs.aws.amazon.com/apigateway/latest/developerguide/set-up-logging.html https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-logging.html |
| web#t-xray | Default sampling: first request each second and 5 percent of the rest | holds | https://docs.aws.amazon.com/xray/latest/devguide/xray-console-sampling.html |
| web#t-xray | X-Ray SDKs get only security fixes since February 25, 2026 | holds | https://docs.aws.amazon.com/xray/latest/devguide/xray-sdk-daemon-timeline.html |
| web#t-xray | The sampling rate can't be set for Lambda | holds | https://docs.aws.amazon.com/lambda/latest/dg/services-xray.html |
| web#t-code-logs | grep, cut, uniq and sort patterns; jq filter | holds (run offline on sample logs) | https://man7.org/linux/man-pages/man1/grep.1.html |
| web#t-code-git | revert adds a commit, restore drops an edit, reset --soft keeps files | holds (run in a scratch repository) | https://git-scm.com/docs/git-reset |
| web#t-code-git | Bisect needs about ten tests for 1,000 commits | holds (computed) | https://git-scm.com/docs/git-bisect |
| web#t-code-python | Default list is made once and shared | holds | https://docs.python.org/3/faq/programming.html |
| web#t-code-python | A slow call inside `async def` blocks the others; plain `def` runs in a thread | holds | https://fastapi.tiangolo.com/async/ |
| web#t-code-python | tracemalloc compares two moments | holds | https://docs.python.org/3/library/tracemalloc.html |
| web#t-code-sql | A transaction is all or nothing | holds | https://www.postgresql.org/docs/current/tutorial-transactions.html |
| web#t-iot | A policy change can take 6 to 8 minutes | holds | https://docs.aws.amazon.com/iot/latest/developerguide/iot-policies.html |
| web#t-iot | A second device with the same client ID throws the first one out; 1.5 times keep-alive; AUTH_ERROR | holds | https://docs.aws.amazon.com/iot/latest/developerguide/life-cycle-events.html |
| web#t-iot | QoS 0 and 1, no QoS 2 | holds | https://docs.aws.amazon.com/iot/latest/developerguide/mqtt.html |
| web#t-iot | describe-endpoint, s_client test, AUTHORIZATION_FAILURE in the logs | holds | https://docs.aws.amazon.com/iot/latest/developerguide/diagnosing-connectivity-issues.html |
| web#t-iot | The rule's role is the usual cause of a silent rule | holds | https://docs.aws.amazon.com/iot/latest/developerguide/diagnosing-rules.html |
| web#t-mobile-links | assetlinks.json as JSON and without a redirect | holds | https://developer.android.com/training/app-links/configure-assetlinks |
| web#t-mobile-links | Sign-in belongs in the phone's browser, not in an embedded view | holds | https://www.rfc-editor.org/rfc/rfc8252.html |
| web#t-mobile-links | Pinning can cut the app off; keep a backup key | holds | https://developer.android.com/privacy-and-security/security-ssl |
| web#t-mobile-links | Role of apple-app-site-association | unclear (Apple's page needs a script) | https://developer.apple.com/documentation/xcode/supporting-associated-domains |
| web#t-apigw-ws | 10 minutes idle, 2 hours, 128 KB message, 32 KB frame | holds | https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-execution-service-websocket-limits-table.html |
| web#t-apigw-ws | The sign-in check runs only at $connect | holds | https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-route-keys-connect-disconnect.html |
| web#t-lam-how | Cold starts are under 1 percent of calls | holds | https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtime-environment.html |
| web#t-lam-url | Two permissions needed since October 2025 | holds | https://docs.aws.amazon.com/lambda/latest/dg/urls-auth.html |
| web#t-lam-url | Function URLs are public only | holds | https://docs.aws.amazon.com/lambda/latest/dg/urls-configuration.html |
| web#t-lam-url | A VPC link reaches a private load balancer | holds | https://docs.aws.amazon.com/apigateway/latest/developerguide/set-up-private-integration.html |
| web#t-lam-web | Web Functions exist since October 2026 | holds | https://docs.aws.amazon.com/lambda/latest/dg/lambda-releases.html |
| web#t-lam-web | 64 calls per copy by default, 128 at most; 30 s and 15 min; no start check; revisions | holds | https://docs.aws.amazon.com/lambda/latest/dg/web-functions-how-it-works.html |
| web#t-lam-web | Python is a preview | holds | https://docs.aws.amazon.com/lambda/latest/dg/web-functions-python.html |
| web#t-lam-web | Causes of 502, 404 and 429 and the names of the headers | holds | https://docs.aws.amazon.com/lambda/latest/dg/web-functions-troubleshooting.html |
| web#t-lam-web | No CORS setting, no own domain, no WAF | holds | https://docs.aws.amazon.com/lambda/latest/dg/web-functions-networking.html |
| web#t-lam-web | A 403 without the header means that the address wants a signed request | misleading (the header is missing on every authorization failure) | https://docs.aws.amazon.com/lambda/latest/dg/web-functions-troubleshooting.html |
| web#t-s3-web | The website address speaks HTTP only | holds | https://docs.aws.amazon.com/AmazonS3/latest/userguide/WebsiteEndpoints.html |
| web#t-amp-backend | Backend is deployed first, as a separate deployment | holds | https://docs.aws.amazon.com/amplify/latest/userguide/build-with-amplifygen3-amplify-gen2-backend.html |
| web#t-amp-backend | aws-exports belongs to Gen 1 | holds | https://docs.aws.amazon.com/amplify/hosting/userguide/troubleshooting-build-issues.html |
| web#t-eb | The proxy sends requests to port 5000; Python uses 8000 | holds | https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/platforms-linux-extend.proxy.html https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/python-configuration-procfile.html |
| web#t-eb | Which log files to read | holds | https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/troubleshooting.html |
| web#t-eb | Rolling and immutable updates | holds | https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/using-features.rolling-version-deploy.html |
| web#t-domains | CloudFront's certificate must be in us-east-1 | holds | https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/cnames-and-https-requirements.html |
| web#t-domains | Some DNS providers add the domain twice | holds | https://docs.aws.amazon.com/acm/latest/userguide/troubleshooting-DNS-validation.html |
| web#t-waf | The size rule blocks bodies above 8 KB | holds | https://docs.aws.amazon.com/waf/latest/developerguide/aws-managed-rule-groups-baseline.html |
| web#t-waf | Sampled requests go back 3 hours | holds | https://docs.aws.amazon.com/waf/latest/developerguide/web-acl-testing-view-sample.html |
| web#t-waf | Names of the log fields | holds | https://docs.aws.amazon.com/waf/latest/developerguide/logging-fields.html |
| web#t-waf | WAF runs before the API's own authorizers | holds | https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-control-access-aws-waf.html |
| web#t-appsync | null with errors; a missing key element | holds | https://docs.aws.amazon.com/appsync/latest/devguide/troubleshooting-and-common-mistakes.html |
| web#t-appsync | A subscription gets only the fields that the mutation asked for | holds | https://docs.aws.amazon.com/appsync/latest/devguide/aws-appsync-real-time-data.html |
| web#t-ddb-keys | A global index is only eventually consistent, a local one can be read strongly | holds | https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.ReadConsistency.html |
| web#t-ddb-keys | A batch write returns UnprocessedItems | holds | https://docs.aws.amazon.com/amazondynamodb/latest/APIReference/API_BatchWriteItem.html |
| web#t-sns | A message is dropped after the last try unless there is a dead-letter queue | holds | https://docs.aws.amazon.com/sns/latest/dg/sns-message-delivery-retries.html |
| web#t-sns | An encrypted queue needs a key policy for SNS | holds | https://docs.aws.amazon.com/sns/latest/dg/sns-enable-encryption-for-topic-sqs-queue-subscriptions.html |
| web#t-sns | Raw delivery removes the wrapper | holds | https://docs.aws.amazon.com/sns/latest/dg/sns-large-payload-raw-message-delivery.html |
| web#t-sns | Names of the delivery metrics | holds | https://docs.aws.amazon.com/sns/latest/dg/sns-monitoring-using-cloudwatch.html |
| web#t-devicefarm | Only in us-west-2 | holds | https://docs.aws.amazon.com/devicefarm/latest/developerguide/welcome.html |
| web#t-devicefarm | Slow networks can be simulated; logs come at the end of the session | holds | https://docs.aws.amazon.com/devicefarm/latest/developerguide/remote-access.html |
| web#t-cache-app | Hit rate from GetHits and GetMisses | holds | https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/CacheMetrics.Memcached.html |
| web#t-cache-app | A serverless cache can now be reached from the internet, with IAM and TLS | holds | https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/WhatIs.html |
| web#t-email | Sandbox: 200 emails a day, for each Region | holds | https://docs.aws.amazon.com/ses/latest/dg/request-production-access.html |
| web#t-email | AWS can pause sending for bounces and complaints | holds | https://docs.aws.amazon.com/ses/latest/dg/monitor-sender-reputation.html |
| web#t-email | SPF passes through SES's own MAIL FROM domain | holds | https://docs.aws.amazon.com/ses/latest/dg/send-email-authentication-spf.html |
| web#t-email | Cognito's built-in sender is only for tests | holds | https://docs.aws.amazon.com/cognito/latest/developerguide/user-pool-email.html |
| web#t-cw-metrics | Names of the metrics for REST APIs, HTTP APIs and CloudFront | holds | https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-metrics-and-dimensions.html https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-metrics.html https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/programming-cloudwatch-metrics.html |
| web#t-rum | RUM covers browsers and phones, with crashes | holds | https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-RUM.html |
| web#t-news | Lambda 30 minutes, November 19, 2026 | holds | https://aws.amazon.com/about-aws/whats-new/2026/11/aws-lambda-30-minute-ondemand-event-functions/ |
| web#t-news | REST API got a JWT authorizer in November 2026 | holds (November 17) | https://docs.aws.amazon.com/apigateway/latest/developerguide/history.html |
| web#t-news | SQS 1 MiB, August 2025 | holds | https://aws.amazon.com/about-aws/whats-new/2025/08/amazon-sqs-max-payload-size-1mib/ |
| web#t-news | SNS 1 MiB, September 2026, then only to SQS, Lambda and Firehose | holds | https://aws.amazon.com/about-aws/whats-new/2026/09/amazon-sns-1mib-support/ |
| web#t-news | S3 names the denying policy, August 2026 | holds | https://aws.amazon.com/about-aws/whats-new/2026/08/s3-additional-policy-details-access-denied-error-messages/ |
| web#t-news | Public certificate lasts 198 days, February 2026 | holds | https://aws.amazon.com/about-aws/whats-new/2026/02/aws-certificate-manager-updates-default/ |
| web#t-news | REST API execution logs up to 1 MB, September 2026 | holds | https://aws.amazon.com/about-aws/whats-new/2026/09/amazon-api-gateway-1-mb-execution-logs/ |
| web#t-news | CloudFront Functions can call out with cf.fetch(), November 2026 | holds | https://aws.amazon.com/about-aws/whats-new/2026/11/cloudfront-functions-network-calls/ |
| web#t-news | Cognito copy in a second Region, June 2026, paid | holds | https://aws.amazon.com/about-aws/whats-new/2026/06/amazon-cognito-multi-region/ |
| web#t-news | Cognito import with password hashes, July 2026 | holds | https://aws.amazon.com/about-aws/whats-new/2026/07/amazon-cognito-password-hash-import/ |
| web#t-news | The init phase is billed since August 2025 | holds | https://aws.amazon.com/blogs/compute/aws-lambda-standardizes-billing-for-init-phase/ |
| web#t-news | Load balancer logs can go to CloudWatch Logs, July 2026 | holds | https://aws.amazon.com/about-aws/whats-new/2026/07/amazon-cloudwatch-logs/ |
| web#t-news | Load balancer rewrites path and host name since October 2025 | holds (October 15) | https://docs.aws.amazon.com/elasticloadbalancing/latest/application/doc-history.html |
| web#t-news | RDS: choose the key at restore or replica, December 2026 | holds | https://aws.amazon.com/about-aws/whats-new/2026/12/amazon-rds-simplifies-encryption-changes-cross-account-snapshot-restores/ |
| web#t-news | Route 53 checks private endpoints, November 2026 | holds | https://aws.amazon.com/about-aws/whats-new/2026/11/route-53-private-endpoint-health-checks/ |
| web#t-news | App Runner closed to new customers in April 2026; ECS Express Mode | holds | https://docs.aws.amazon.com/apprunner/latest/relnotes/relnotes.html |
| web#t-news | New Amplify at the end of November 2026 with hosting, Postgres and sign-in | holds (November 30) | https://aws.amazon.com/about-aws/whats-new/2026/11/reintroducing-aws-amplify-for-web-apps/ |
| web#t-news | Email validation ends March 31 and September 30, 2027 | holds | https://aws.amazon.com/about-aws/whats-new/2026/08/AWS-Certificate-Manager-Email-DNS-Switch/ |
| web#t-trail | Event history is per Region, 90 days; AWS Health shows account events | holds | https://docs.aws.amazon.com/health/latest/ug/what-is-aws-health.html |
| web#t-code-js | fetch doesn't fail on a 404 | holds | https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch |
| web#t-code-js | Node.js ends the process on an unhandled rejection | holds | https://nodejs.org/api/cli.html |
| web#t-code-cs | What the posting says about computer science | holds | https://atoz.amazon/en-us/jobs/job/10604685 |
| web#t-code-cs | A database notices a deadlock and ends one of the two | holds | https://www.postgresql.org/docs/current/explicit-locking.html |
| web#t-code-cs | Ten times the data, a hundred times the time for n squared | holds (computed) | https://docs.python.org/3/faq/design.html |
| web#t-code-write | Practice outside an IDE | holds | https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/software-development-topics |
| web#t-sfn | Standard up to 1 year, Express up to 5 minutes | holds | https://docs.aws.amazon.com/step-functions/latest/dg/choosing-workflow-type.html |
| web#t-sfn | Exactly once; at least once for async Express; at most once for sync Express | holds | https://docs.aws.amazon.com/step-functions/latest/dg/choosing-workflow-type.html |
| web#t-sfn | 256 KiB for each state, 25,000 history events | holds | https://docs.aws.amazon.com/step-functions/latest/dg/service-quotas.html |
| web#t-sfn | Redrive within 14 days with the same input and version | holds | https://docs.aws.amazon.com/step-functions/latest/dg/redrive-executions.html |
| web#t-sfn | Without error handling the whole run fails | holds | https://docs.aws.amazon.com/step-functions/latest/dg/concepts-error-handling.html |
| web#t-sfn | A task without TimeoutSeconds can hang | holds | https://docs.aws.amazon.com/step-functions/latest/dg/sfn-best-practices.html |
| web#t-sfn | Express history needs logging | holds | https://docs.aws.amazon.com/step-functions/latest/dg/concepts-view-execution-details.html |
| web#t-sfn | Durable functions can run up to a year | holds | https://docs.aws.amazon.com/lambda/latest/dg/durable-functions.html https://docs.aws.amazon.com/lambda/latest/dg/durable-step-functions.html |
| web#t-events | 24 hours and 185 tries by default | holds | https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-rule-retry-policy.html |
| web#t-events | A missing permission isn't retried; NO_PERMISSIONS | holds | https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-rule-dlq.html |
| web#t-events | A rule can run more than once for one event | holds | https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-troubleshooting.html |
| web#t-events | Names of the rule metrics | holds | https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-monitoring.html |
| web#t-events | New custom bus: 5 retries or 5 minutes, keeps events 24 hours | holds | https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-custom-bus-retry.html |
| web/pattern pp2 | UPDATE_ROLLBACK_FAILED and skipping resources | holds | https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-updating-stacks-continueupdaterollback.html |
| web/pattern pp4 | A batch write can succeed in part | holds | https://docs.aws.amazon.com/amazondynamodb/latest/APIReference/API_BatchWriteItem.html |
| web/pattern pp5 | Report only the failed messages of a batch | holds | https://docs.aws.amazon.com/lambda/latest/dg/services-sqs-errorhandling.html |
| web/pattern pp6 | Lifecycle rule for unfinished uploads | holds | https://docs.aws.amazon.com/AmazonS3/latest/userguide/mpu-abort-incomplete-mpu-lifecycle-config.html |
| web/pattern pc5, pc6 | 403 for a missing scope; 10 MB, 6 MB and 8 KB limits | holds | https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-jwt-authorizer.html |
| incident#t-inc-sev | First response 5, 15 or 30 minutes, 1, 4, 12 and 24 hours | holds | https://docs.aws.amazon.com/awssupport/latest/user/case-management.html |
| incident#t-inc-sev | The customer picks the severity of a new case | holds (a later change needs Enterprise Support or Unified Operations) | https://docs.aws.amazon.com/awssupport/latest/user/case-management.html |
| incident#t-inc-lead | Support has no access to the customer's systems; screen sharing is view-only | holds | https://aws.amazon.com/premiumsupport/faqs/ |
| incident#t-inc-lead | The public status page shows only public events | holds | https://docs.aws.amazon.com/health/latest/ug/aws-health-dashboard-status.html |
| incident#t-inc-escalate | Escalation levels and steps agreed before | holds | https://docs.aws.amazon.com/wellarchitected/latest/framework/ops06-bp03.html |
| incident#t-inc-review | Several causes, owner and date for each action | holds | https://docs.aws.amazon.com/wellarchitected/latest/framework/ops07-bp01.html |
| incident#t-adv-who | Roles in the Unified Operations team; 5 minutes for incident managers | holds | https://aws.amazon.com/premiumsupport/unified-operations-team |
| incident#t-adv-who | What a critical case must contain | holds | https://docs.aws.amazon.com/awssupport/latest/user/uo-gs-incident-response.html |
| incident#t-adv-trade | Weigh cost against the loss of an outage | holds | https://docs.aws.amazon.com/wellarchitected/latest/framework/cost-understanding-tradeoffs.html |
| incident#t-adv-review | Names of the six pillars | holds | https://docs.aws.amazon.com/wellarchitected/latest/framework/definitions.html |
| incident#t-res-area | A zone is one or more data centers | holds | https://docs.aws.amazon.com/whitepapers/latest/aws-fault-isolation-boundaries/availability-zones.html |
| incident#t-res-area | One standby can't be read, a Multi-AZ cluster has two readable ones | holds | https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.MultiAZ.html |
| incident#t-res-area | Static stability: enough spare capacity before the failure | holds | https://docs.aws.amazon.com/wellarchitected/latest/framework/rel11-bp05.html |
| incident#t-res-area | Recover without control-plane calls | holds | https://docs.aws.amazon.com/wellarchitected/latest/framework/rel11-bp04.html |
| incident#t-res-area | Zonal shift is off until you enable it | holds | https://docs.aws.amazon.com/elasticloadbalancing/latest/application/enable-zonal-shift.html |
| incident#t-res-area | Several zones first, several Regions only for a reason | holds | https://docs.aws.amazon.com/wellarchitected/latest/framework/rel10-bp01.html |
| incident#t-res-dr | Four strategies with their RTO and RPO | holds | https://docs.aws.amazon.com/wellarchitected/latest/framework/rel13-bp02.html |
| incident#t-res-dr | Pilot light can't serve before you add servers, warm standby can | holds | https://docs.aws.amazon.com/wellarchitected/latest/framework/rel13-bp02.html |
| incident#t-res-dr | Replication also copies deletes, so backups are still needed | holds | https://docs.aws.amazon.com/wellarchitected/latest/framework/rel13-bp02.html |
| incident#t-res-dr | Point-in-time recovery restores into a new table | holds | https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/PointInTimeRecovery_Howitworks.html |
| incident#t-res-dr | ContinuousBackupsStatus is always ENABLED, look at the other field | holds | https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/PointInTimeRecovery_Howitworks.html |
| incident#t-res-dr | Quotas in the second Region must be raised too | holds | https://docs.aws.amazon.com/wellarchitected/latest/framework/rel01-bp06.html |
| incident#t-res-protect | Few retries with backoff and jitter | holds | https://docs.aws.amazon.com/wellarchitected/latest/framework/rel05-bp03.html |
| incident#t-res-protect | Time limit on each call | holds | https://docs.aws.amazon.com/wellarchitected/latest/framework/rel05-bp05.html |
| incident#t-res-protect | Emergency switches | holds | https://docs.aws.amazon.com/wellarchitected/latest/framework/rel05-bp07.html |
| incident#t-res-protect | Throttle before the overload | holds | https://docs.aws.amazon.com/wellarchitected/latest/framework/rel05-bp02.html |
| incident#t-res-protect | Three layers with three tries each make 27 calls | holds (computed) | https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/ |
| incident#t-pre-game | Steady state first, then an experiment with a stop condition | holds | https://docs.aws.amazon.com/wellarchitected/latest/framework/rel12-bp04.html |
| incident#t-pre-game | Game days with the people who would act | holds | https://docs.aws.amazon.com/wellarchitected/latest/framework/rel12-bp05.html |
| incident#t-pre-game | FIS stops when an alarm rings | holds | https://docs.aws.amazon.com/fis/latest/userguide/what-is.html |
| incident#t-ai-work | An assistant's output is a proposal that a person checks | holds | https://docs.aws.amazon.com/wellarchitected/latest/framework/ops02-bp06.html |
| incident#t-ai-work | AWS Ops Agent, formerly DevOps Agent; approval for each stage | holds | https://aws.amazon.com/ops-agent/faqs/ |
| incident#t-res-nines | Five rows of downtime for each year | holds (computed again) | https://docs.aws.amazon.com/wellarchitected/latest/framework/rel-availability-and-recovery-objectives.html |
| incident#t-res-nines | Two parts with 99.99 percent give 99.98 percent at best | holds (computed) | https://docs.aws.amazon.com/wellarchitected/latest/framework/rel-availability-and-recovery-objectives.html |
| incident#t-res-nines | AWS advises against leaving out planned maintenance | holds | https://docs.aws.amazon.com/wellarchitected/latest/framework/rel-availability-and-recovery-objectives.html |
| incident#t-res-nines | 40 of 52 minutes are three quarters | holds (76 percent) | https://docs.aws.amazon.com/wellarchitected/latest/framework/rel-availability-and-recovery-objectives.html |
| incident#t-res-quota | A request takes time and gets no priority by itself | holds | https://docs.aws.amazon.com/servicequotas/latest/userguide/request-quota-increase.html |
| incident#t-res-quota | Service Quotas shows the use for many services | holds | https://docs.aws.amazon.com/servicequotas/latest/userguide/intro.html |
| incident#t-pre-launch | Readiness checklist from best practices and past incidents | holds | https://docs.aws.amazon.com/wellarchitected/latest/framework/ops05-bp04.html |
| incident#t-pre-launch | Ask for help weeks before the launch | holds | https://aws.amazon.com/premiumsupport/aws-countdown/ |
| incident#t-pre-docs | Runbook for a known job, playbook for finding the cause | holds | https://docs.aws.amazon.com/wellarchitected/latest/framework/ops05-bp01.html https://docs.aws.amazon.com/wellarchitected/latest/framework/ops05-bp02.html |
| incident#t-pre-docs | Each alarm links to its page | holds | https://docs.aws.amazon.com/wellarchitected/latest/framework/ops06-bp01.html |
| incident/practice 8 | Two zones at 80 percent can't replace each other | holds (computed) | https://docs.aws.amazon.com/wellarchitected/latest/framework/rel11-bp05.html |
| web#t-web-headers | Fix for the missing Authorization header: the cache key, or a policy that forwards all of the viewer's headers | misleading (API Gateway and Lambda need their own Host header, and the header can also be added alone) | https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-managed-origin-request-policies.html https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/http-401-unauthorized.html |
| web#t-lam-limits | One call may run 30 minutes at most | misleading (true on demand; 90 minutes on Managed Instances for async and queue-fed calls) | https://docs.aws.amazon.com/lambda/latest/dg/configuration-timeout.html |
| web#t-code-logs | Logs Insights can sort by count() when the column has no name | unclear (every AWS example sorts by a named column; not run) | https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CWL_QuerySyntax-examples.html https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CWL_QuerySyntax-Sort.html |
| web#t-email | Receivers use DKIM and DMARC to check that mail is really from you | holds (the first link in the text now redirects to this page) | https://docs.aws.amazon.com/ses/latest/dg/email-authentication-methods.html https://docs.aws.amazon.com/ses/latest/dg/send-email-authentication-dmarc.html |
| incident#t-inc-update | In Unified Operations, an Incident Management Engineer handles the messages | holds | https://aws.amazon.com/premiumsupport/unified-operations-team |
| incident#t-res-dr | A DynamoDB table deleted in one Region stays in the others | holds | https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/bp-global-table-design.prescriptive-guidance.checklist-and-faq.html |

## Could not be checked

- **Commands that need an AWS account.** The AWS CLI commands, the Logs Insights queries and the exercise in `web#t-lab` were compared with the docs. They were not run, because no cloud account was allowed.
- **`sort count() desc` in Logs Insights (`web#t-code-logs`).** None of the AWS pages I read shows it, and none says that it fails. The finding proposes the form that AWS uses.
- **The code an HTTP API sends after its 30 seconds (`web#t-api-codes`).** AWS doesn't document it. The text says so itself.
- **Apple's page on associated domains (`web#t-mobile-links`).** It is built by a script, so its text could not be read. The Android side was checked.
- **The full list at aws.amazon.com/new.** It is built by a script too. The change logs of the services for 2025 and 2026 were read instead. No change log could be read for EventBridge, IoT Core, Device Farm, ElastiCache, CloudWatch Logs and the Well-Architected Framework.
- **What browsers really do** with CORS, cookies and caches. This comes from the documentation and was not watched in a browser.
- **Statements about other candidates' reports, and advice on tone and behavior.** They have no public primary source.

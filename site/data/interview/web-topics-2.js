// Web and mobile interview guide, part 4: API Gateway, Lambda and Cognito.
(function () {
  var G = window.INTERVIEW.web;
  G.topics = (G.topics || []).concat([
    { id: "api-compare", group: "api", imp: "more", title: "One call works, another fails: compare them",
      terms: ["curl", "cors", "api-stage", "resource-policy", "throttling", "http-403"],
      what: "Two calls to the same API can differ in route, method, headers, body, sign-in or backend. Compare them layer by layer, and the first real difference is your lead.",
      why: "A case often starts with one call that works and one that doesn't, and comparing them is the fastest way to a cause. One AWS support posting for developer and mobile services lists troubleshooting API calls among its requirements.",
      table: { head: ["Layer", "What to compare", "What a difference causes"],
        rows: [
          [
            "URL and stage",
            "Host, Region, stage name, path, a slash at the end",
            "Wrong path: 403 \"Missing Authentication Token\" on a REST API, 404 on an HTTP API [[a_gwtypes a_routes]]"
          ],
          ["Method", "GET or POST? Is that method set up on this path?", "The same 403 or 404"],
          ["Headers", "`Content-Type`, `Authorization`, `x-api-key`, total size", "401, 403, or 415 (body type not accepted)"],
          ["Body and size", "Valid JSON, required fields, number of bytes", "400, or 413 over 10 MB [[a_limits a_gwtypes]]"],
          ["Sign-in", "Which check each method uses, and the token's type, expiry and scope", "401 or 403"],
          ["CORS preflight", "Does the browser send OPTIONS first for this call only?", "\"CORS error\" with no usable status"],
          ["Throttling", "Limits on this method or this API key", "429 [[a_throttle]]"],
          ["Integration", "Which function or address each route calls, and its timeout", "502 or 504, or a 500 on an HTTP API"],
          [
            "Permission to call the backend",
            "Does the function's policy allow this route, or only the other one?",
            "500 with no function log [[l_apigw]]"
          ],
          ["The backend's own rights", "Can its role read this table or bucket?", "500 or 502, with `AccessDenied` in the function's log"],
          ["The data", "Does this record exist? Is one field empty?", "404 or 500 from your own code"]
        ] },
      more: [
        "The name, the connection and the certificate are the same for both calls, so do not start with the network.",
        "Fixes for the three causes that you meet most on a REST API. A new method that was never deployed: deploy the API to the stage. An authorizer with a cached policy: return a policy that covers every method and path that the user may call. A function whose policy names only one route: add a permission for the other route."
      ],
      breaks: [
        "**URL and stage.** A stage is a named, deployed copy of the API, such as `dev` or `prod`. In a REST API, a new method doesn't exist for callers until you deploy it to the stage. So GET works, and the new POST gives 403. [[a_deploy]]",
        "**Headers.** Their total size has a limit (as of December 2026): 20,480 bytes on a REST API. On an HTTP API it's 10,240 for the request line and headers together. A user with a very large cookie or token can fail while others work. [[a_limits a_httpq]]",
        "**Body and size.** API Gateway takes up to 10 MB, but Lambda takes only 6 MB per call. A 7 MB upload can pass the first and fail at the second. [[a_limits l_limits]]",
        "**API keys, on REST APIs only.** An API key is a string in the `x-api-key` header that identifies a caller. No key, or a key that isn't in a usage plan for this stage, gives 403. One method can need a key while another doesn't. [[a_keysource a_plans a_types]]",
        "**IAM.** With IAM sign-in, the call must be signed with AWS keys, and a policy must allow this method and path. In the same account, the caller's policy or the API's own (REST APIs only) is enough. From another account, both must allow it. A policy that allows only `GET` fails on `POST`. [[i_sig a_authflow]]",
        "**Cognito authorizer, on REST APIs only.** If the method has no scopes set, API Gateway expects an ID token. If it has scopes, it expects an access token with one of them. Two methods set up differently need different tokens. [[a_cognito]]",
        "**Lambda authorizer.** This is your own function that says yes or no. API Gateway can cache its answer. If the cached policy names only the first path, the second path gets 403 until the cache expires. [[a_lambdaauth a_authout]]",
        "**CORS preflight.** A plain GET may skip the preflight. A POST with JSON doesn't. So the GET works in the browser and the POST fails, though both work in curl. [[w_cors]]",
        "**Integration.** Each route has its own link to a backend. One may point at an old version, the wrong function or a slow server.",
        "**Permission to call the backend.** The function's policy can name one route only. Then the other route gets a 500 and the function never runs. [[l_apigw a_httplambda]]",
        "**Throttling.** On a REST API, limits can be set per method and per API key, so one call gets 429 while the rest are fine. An HTTP API can have limits per route, but none per key. [[a_throttle a_httpthrottle a_types]]",
        "**CloudFront in front.** Its behavior may allow only GET and HEAD. Then the POST gets a 403, and the API never sees it. [[f_behavior]]",
        "**A web firewall (AWS WAF).** It can block the body of the POST. That is a 403 too, and your own code never runs.",
        "**405.** The server knows the method, but does not allow it on this path."
      ],
      checks: [
        "**Get both calls exactly.** In the browser's Network panel, right-click each request and choose Copy as cURL. [[g_net]]",
        "**Run both from the same computer with `curl -i`.** If the bad one now works, the request itself is fine, and the browser is what blocks it. Look at CORS. The copy has the same cookies and the same token, so they aren't the cause. [[g_net]]",
        "**Read the status code, the body and the headers of the bad reply.** Work out who answered: CloudFront, API Gateway or the backend.",
        "**Compare the two calls line by line** with the table above. Write down every difference.",
        "**Find the call in the API's access log** by its request ID. The same line can hold the function's own request ID, which leads you to its log. If the function still has no line after 10 minutes, the call probably stopped before it, or the function's role may not write logs. [[a_logvars a_restvars l_exec]]",
        "**Change one thing at a time** until the bad call works. Then explain why that thing mattered."
      ],
      next: [
        { q: "Both calls work with curl. Only the browser fails. What now?",
          a: "Then the requests are fine and the browser blocks one. Open the console: a CORS message names the header or method that the reply did not allow. Look at the OPTIONS request in the Network panel, and check that its reply allows this page's origin (its scheme, host name and port), this method and these headers. [[w_cors w_corserr g_net]]" },
        { q: "What do you ask the customer to send you?",
          a: "Both calls as curl commands, which the browser's Network panel can copy, with the token taken out. The full reply of the bad one: status, headers and body. The time, the Region and the request ID. Never ask them to paste a live token or key into the ticket. [[g_net]]" },
        { q: "You found the difference. How do you stop it from coming back?",
          a: "Turn the two calls into a check that runs after every deployment: call each route with a known test request and compare the status with the expected one. Then a missing deployment of a new method, or a permission that names only one route, fails the check instead of a customer's call." },
        { q: "An API call works from the customer's laptop but fails from their server. How do you debug it?", a: "I make the two calls comparable: method, full address, headers, body, time and request ID from both places. Often the sign-in differs: the laptop uses a person's profile, the server a role with fewer rights. Or the network: the server sits in a private subnet with no way out, or a proxy or a firewall changes or blocks the call. Or the input: a header, the content type or the character encoding. API Gateway can write `$context.identity.sourceIp` into its access log, so I see which calls arrived. [[a_restvars]]" },
        { q: "The failing call never shows up in the access log. What is the next step?", a: "Then the problem is before AWS. I run `curl -v` on the server itself. A name that is not found points to DNS. A timeout points to the route table, the NAT gateway, a security group or a network ACL. A certificate error points to a proxy that inspects the traffic, or to a wrong host name. [[a_restvars]]" },
        { q: "Both calls go to AWS itself, for example to S3, and only one of them gets AccessDenied. What do you compare?", a: "Who calls, which action, on which resource, and through which Region and endpoint. `aws sts get-caller-identity` shows who really calls, because a script can use other keys than you think. Permissions are given per action and per resource, so the same role may list a bucket and still not read its files. A VPC endpoint can have a policy that allows only some buckets. The failed call is in CloudTrail with its error code and message, but reading a file in S3 is there only if a trail records data events. [[i_whoami i_denied]]" }
      ],
      q: "GET /orders works and POST /orders fails. Walk me through it.",
      a: "The good call is my reference, so I'd compare the bad one against it. First I'd get both requests exactly as they were sent, from the browser's Network panel, and run them with curl on the same machine. If they both work there, the requests are fine and the browser is blocking one, so I'd look at CORS. If one still fails, I'd go down the layers. Same host and stage? Same method, headers, body size and token? Then I'd check what's behind each route, because two routes can call two functions with different permissions. The status code tells me where to begin. For a 403, I'd read the exact message, since on a REST API \"Missing Authentication Token\" usually means a wrong path or method. For a 500 with nothing in the function's log, I'd check whether API Gateway may call that function, and whether it's throttled. For a 502, I'd open the function's log, and for a 504, I'd look for what's slow. An HTTP API often just says 500. Then I'd tell the customer which difference caused it, and how to test for it before the next release.",
      basis: "know",
      short: "The working call is my reference. I'd capture both requests exactly from the browser's Network panel and replay them with curl on one machine. If both work there, the browser is blocking one, so I'd look at CORS. If one still fails, I'd compare layer by layer: URL and stage, method, headers, body, token, then what each route calls and its permissions. The status code tells me where to start.",
      points: [
        "Uses the working call as the reference",
        "Captures both calls exactly and replays them with curl",
        "Works in curl but fails in the browser: checks CORS",
        "Compares stage, method, headers, body, token and integration",
        "Uses the status code to pick the first log"
      ] },
    { id: "api-codes", group: "api", imp: "more", title: "What each error code tells you",
      terms: ["http-500", "api-gateway", "resource-policy", "lambda-concurrency", "throttling", "lambda-execution-role"],
      what: "The status code tells you who refused the call, or who failed. Use it to choose the first log to open. The table is for a REST API with a Lambda function behind it.",
      why: "Almost every API case arrives with a status code, and the right first log saves the most time. Mixing up 500, 502 and 504 sends you to the wrong layer.",
      table: { head: ["Code", "What it means here", "Check first"],
        rows: [
          [
            "400",
            "The request is malformed or missing something required. API Gateway checks that only with a request validator. Without one, your own code said it",
            "The error text, then body and parameters against the API's rules [[a_validate]]"
          ],
          [
            "401",
            "The token check said no: a Cognito, JWT or Lambda authorizer. With IAM sign-in you get a 403 instead",
            "Token present? Expired? Right type? For a JWT authorizer, read the `www-authenticate` header in the reply [[a_gwtypes a_jwterr]]"
          ],
          [
            "403",
            "Refused",
            "The exact words. \"Missing Authentication Token\": wrong path or method, or an unsigned call to a method with IAM sign-in. \"not authorized\": a policy said no. \"signature\" or \"expired\": the AWS keys that sign the call. \"Forbidden\": often the API key. It can also be a token without the right scope (JWT authorizer), AWS WAF (the web firewall), or an API address that was switched off [[a_gwtypes i_sig a_keysource a_restjwt w_actions a_domains]]"
          ],
          [
            "404",
            "No such route, or your code didn't find the record",
            "Body `{\"message\":\"Not Found\"}` from an HTTP API means that no route or stage matched [[a_routes]]"
          ],
          ["413", "The body is too large", "Its size against 10 MB. Send large files straight to S3 [[a_gwtypes a_limits s_presign]]"],
          ["429", "Too many calls, or the usage plan's quota is used up", "Which limit: API key, method, or the whole account [[a_throttle]]"],
          [
            "500",
            "API Gateway couldn't run the function or the Lambda authorizer, or your code said 500",
            "If the function has no log line, check its permission, its throttles and the authorizer's log [[l_apigw a_gwtypes]]"
          ],
          [
            "502",
            "The backend ran and gave a bad reply",
            "The function's log: a crash, the function's own timeout, or a reply that isn't in the right shape [[l_apigw]]"
          ],
          ["504", "No reply in time, or no connection", "IntegrationLatency near 29,000 ms, then find what's slow [[a_gwtypes a_limits]]"]
        ] },
      more: [
        "`$context.error.responseType` in the access log names the error that API Gateway wrote itself. 401: `UNAUTHORIZED`. 403: `MISSING_AUTHENTICATION_TOKEN`, `ACCESS_DENIED`, `INVALID_API_KEY`, `EXPIRED_TOKEN`, `INVALID_SIGNATURE` or `WAF_FILTERED`. 429: `THROTTLED` for a rate limit, `QUOTA_EXCEEDED` for a used-up quota. 500: `AUTHORIZER_FAILURE` or `API_CONFIGURATION_ERROR`. 504: `INTEGRATION_TIMEOUT`.",
        "Two more fields for the access log: `$context.integration.integrationStatus` is the status from the Lambda service itself, and `$context.extendedRequestId` finds the call of one customer. [[a_restvars]]"
      ],
      ex: { label: "An access log format for an HTTP API. Paste it as one line",
        code: "{ \"id\": \"$context.requestId\", \"functionId\": \"$context.integration.requestId\",\n  \"route\": \"$context.routeKey\", \"status\": \"$context.status\",\n  \"error\": \"$context.error.message\", \"authError\": \"$context.authorizer.error\",\n  \"backendStatus\": \"$context.integration.status\",\n  \"backendError\": \"$context.integrationErrorMessage\",\n  \"backendMs\": \"$context.integrationLatency\" }",
        note: "One line then tells you whether the call died at the route, the sign-in or the backend. [[a_logvars]]" },
      breaks: [
        "**502, and the function has an error in its log.** The code failed on this body. Fix the code, and check the input first. [[l_apigw]]"
      ],
      checks: [
        "**Access log:** one line per call, with the fields you pick. Works for every kind of API. Start here. [[a_logs a_httplogs a_wslogs]]",
        "**Execution log:** the step-by-step story of one call: sign-in, mapping, what was sent, what came back. REST and WebSocket APIs have it. HTTP APIs don't. [[a_logs a_wslogs a_types]]",
        "**The backend's log:** API Gateway and Lambda give the same call two different IDs. Search the function's log for the one that API Gateway records as `$context.integration.requestId`. Without it, match by the minute and the path. [[a_logvars]]",
        "**The two latency metrics:** Latency is the whole call. IntegrationLatency is the backend's part. If they're close, the backend is what's slow. [[a_metrics]]",
        "**HTTP APIs tell you less.** On an HTTP API, a crash, a badly shaped reply and a missing permission can all show the same text, \"Internal Server Error\". So open the function's log for a 500 too. Log `$context.integrationErrorMessage` and read the reason there. HTTP APIs also stop waiting at 30 seconds, and that can't be raised. The docs don't clearly say which code the caller sees then. [[a_httplambda a_logvars a_httpq]] A 503 \"Service Unavailable\" from an HTTP API can mean that Lambda throttled the function. An AWS re:Post article says so, and a public test in October 2026 got the same answer. [[a_rpthrottle fl_http]]"
      ],
      next: [
        { q: "How do you tell whether API Gateway or the function chose the status code?",
          a: "Log both in the access log. `$context.status` is the code that the caller got, and `$context.integration.status` is the code that the backend returned; with a Lambda proxy integration, that is the code your function's own code returned. If they differ, or the second one is empty, API Gateway wrote the error. [[a_restvars a_logvars]]" },
        { q: "Which of these codes may a client simply retry?",
          a: "429 and 503 mean \"try later\": wait, using `Retry-After` if it is there, and back off more each time. A 500, 502 or 504 may pass on a second try, but only repeat calls that are safe to repeat. Never retry a 400, 401, 403 or 404 unchanged: the same request gets the same answer. One exception on AWS: some services send throttling as a 400, for example DynamoDB's `ProvisionedThroughputExceededException`, and that one may be retried, so read the error code as well as the status. The AWS SDKs decide by that code, and they already retry throttling and short-lived errors for you. [[w_retryafter b_retry k_retry d_err]]" },
        { q: "A customer asks why they got a 429 although they send few calls. What do you check?",
          a: "Which limit was hit. Limits apply to the whole account in a Region, to a stage or a method, and on REST APIs to an API key through its usage plan, which can also set a quota, a total number of calls for a period. API Gateway checks a rate and a burst, so a burst of calls in one second can hit a limit while the average looks small. [[a_throttle a_plans]]" },
        { q: "A customer's API returns 502 for some calls and 504 for others. What does each code tell you?", a: "Both say that the part behind API Gateway failed, but in two ways. A 504 means no answer in time, so I compare the times of the 504s with the function's `Duration`. A 502 means an answer that API Gateway could not use. With a Lambda proxy integration, the function must return an object with `statusCode`, `headers`, `isBase64Encoded` and a `body` that is a string. A crash gives a 502 too. The execution log tells the two apart: \"Execution failed due to configuration error\" is an answer with the wrong shape, and \"Lambda execution failed with status 200 due to customer function error\" is a crash. [[l_apigw repost-malformed-502-api-gateway]]" }
      ],
      q: "An API returns 500, and the function behind it has no log line. What does that tell you?",
      a: "It tells me that the function probably never ran, so I'd stop reading its code. On a REST API, API Gateway answers 500 when Lambda refuses the call. An HTTP API answers 503 when the function is throttled. I'd check two things. First, permission. The function's own policy has to allow this API and this route, and a policy that names only the GET route leaves POST without it. The get-policy command shows it. Second, throttles. If the function is at its concurrency limit, the call is refused before it starts, and the Throttles metric goes up. Then I'd check that I'm looking in the right place: the right Region, the right function, and a role that may write logs. Without that permission a function can run and leave nothing. Once I know which one it is, I'd fix it, repeat the same call, and look for the new log line.",
      basis: "know",
      short: "It tells me the function probably never ran, so I'd stop reading its code. On a REST API, API Gateway answers 500 when Lambda refuses the call. I'd check permission first: the function's policy must allow this API and this route. Then throttles: at the concurrency limit, the call is refused before it starts. I'd also check the Region, the function name and whether the role may write logs. Then I'd repeat the call.",
      points: [
        "The function probably never ran",
        "Its policy may not allow this API or this route",
        "It may be throttled, so look at the Throttles metric",
        "The role may lack permission to write logs",
        "A 502 would mean that it ran and replied badly"
      ] },
    { id: "apigw-types", group: "api", imp: "more", title: "REST, HTTP and WebSocket APIs",
      terms: ["api-gateway", "apigw-http-api", "websocket", "usage-plan", "web-waf", "access-log"],
      what: "API Gateway gives your code a web address, checks each call, and passes it on to a backend such as Lambda. There are three kinds: REST APIs have the most features, HTTP APIs are simpler and cheaper, and WebSocket APIs keep a connection open. [[a_types a_ws]] Sources for the table, as of December 2026: [[a_types a_cors a_httpcors a_gwtypes a_routes l_apigw a_httplambda a_limits a_httpq]]",
      why: "The kind of API decides which logs exist, what a wrong path returns and how errors look. Asking it first keeps you from searching for execution logs that an HTTP API doesn't have.",
      table: { head: ["Question", "REST API", "HTTP API"],
        rows: [
          ["API keys and usage plans?", "Yes", "No"],
          ["Built-in AWS WAF (web firewall)?", "Yes", "No"],
          ["Step-by-step execution logs and X-Ray?", "Yes", "No, access logs only"],
          ["Who answers the CORS preflight?", "You set up an OPTIONS method", "API Gateway, once CORS is configured"],
          ["Wrong path or method gives", "403 \"Missing Authentication Token\"", "404 \"Not Found\""],
          ["The function crashes or replies badly", "502", "Often just \"Internal Server Error\". Read the function's log"],
          ["Longest wait for the backend", "29 seconds, can be raised on some", "30 seconds, fixed"]
        ] },
      breaks: [
        "You look for execution logs on an HTTP API. There aren't any. [[a_types]]",
        "A move from REST to HTTP changes the event your function gets. Payload format 2.0 has different fields from 1.0, so old code can break. [[a_payload]]"
      ],
      checks: [
        "Ask \"is it a REST API or an HTTP API?\" first. `aws apigateway get-rest-apis` lists only REST APIs. `aws apigatewayv2 get-apis` lists the HTTP and WebSocket ones."
      ],
      q: "When would you tell a customer to pick a REST API over an HTTP API?",
      a: "I'd start from what they need. If they need API keys with a limit per customer, a web firewall in front, request checks or private access, that's a REST API. If they need a simple, cheaper front door for Lambda or a web service, with sign-in by token, an HTTP API is enough. For support, the choice also changes how I debug. A REST API has step-by-step execution logs. An HTTP API has access logs only, so I'd make sure the right fields are in them. And a wrong path looks different: a 403 on REST, a 404 on HTTP. So before anything else, I'd ask which of the two the customer has.",
      basis: "know",
      short: "REST APIs have the most features: API keys and usage plans, AWS WAF, request checks, execution logs and X-Ray. HTTP APIs are simpler and cheaper, with access logs only. WebSocket APIs keep a connection open. I'd pick REST when the customer needs limits per client, a firewall or private access, and HTTP for a simple front door with token sign-in. Either way, I'd first ask which kind they have.",
      points: [
        "Names the three kinds: REST, HTTP and WebSocket",
        "REST has API keys, WAF, request checks and execution logs",
        "HTTP is simpler and cheaper, with access logs only",
        "A wrong path gives 403 on REST, 404 on HTTP",
        "Asks which kind the customer has before debugging"
      ],
      next: [
        { q: "How do you find out which kind a customer has?",
          a: "Ask, or list them with both commands: `aws apigateway get-rest-apis` shows only REST APIs, and `aws apigatewayv2 get-apis` shows HTTP and WebSocket APIs. An API missing from one list may be in the other." },
        { q: "A customer moves from a REST API to an HTTP API. What can break?",
          a: "The function's code, because HTTP APIs can send payload format 2.0, whose fields differ from 1.0. Features such as API keys, usage plans and built-in AWS WAF also don't exist on an HTTP API. [[a_payload a_types]]" },
        { q: "When would you choose a WebSocket API?",
          a: "When the server must send messages without the client asking, such as chat or live updates. The connection stays open, and API Gateway sends each message to a route. [[a_ws]]" }
      ] },
    { id: "apigw-stages", group: "api", imp: "more", title: "Stages, routes and deployments",
      terms: ["apigw-route", "api-stage", "http-403", "api-gateway", "iam"],
      what: "A route is a method plus a path, such as `GET /orders`, and a stage is a named, deployed copy of the API, such as `prod`. In a REST API, changes to routes and integrations aren't live until you deploy them to a stage. [[a_deploy]]",
      why: "\"It works in the console but not for users\" is a common report, and an undeployed change is one of the first things to rule out. Stages also explain why `dev` and `prod` behave differently.",
      breaks: [
        "A new method works in the console's test but gives 403 for callers. It was never deployed to the stage. [[a_deploy a_gwtypes]]",
        "The stage name is missing from the URL, or a custom domain points to a different stage.",
        "`dev` works and `prod` doesn't. The two stages have different settings, or an older deployment.",
        "An HTTP API with auto-deploy goes live on every save, mistakes included. [[a_types]]",
        "A GET is sent where only POST exists, or the path has a typing mistake. The caller gets the same 403."
      ],
      checks: [
        "Console: Stages, pick the stage, and look at its routes and the date of its last deployment.",
        "`aws apigateway get-deployments --rest-api-id <id>` lists the deployments with dates."
      ],
      q: "It works in the console's test page, but callers get 403 \"Missing Authentication Token\". Why?",
      a: "The message is misleading. It often means API Gateway found no route for that method and path on that stage. The console's test runs against the API as it's drawn right now. Callers use the deployed copy. So if someone added the method and didn't deploy, the test passes and callers get a 403. I'd compare the caller's exact URL with the stage's address, including the stage name. Then I'd check when that stage was last deployed. If it's older than the change, I'd deploy and try again. If the route is there, I'd ask whether that method uses IAM sign-in, because an unsigned request gives the same message.",
      basis: "know",
      short: "A route is a method plus a path, and a stage is a named, deployed copy of the API, such as dev or prod. In a REST API, changes go live only when you deploy them to a stage. So a new method can pass in the console's test and give callers 403 \"Missing Authentication Token\". I'd check the caller's URL and stage, then the date of the stage's last deployment.",
      points: [
        "A stage is a named, deployed copy of the API",
        "REST changes need a new deployment to go live",
        "The console test uses the draft, callers the deployment",
        "Checks the stage in the URL and the deployment date",
        "Also checks for IAM sign-in on an unsigned call"
      ],
      next: [
        { q: "How do you move a tested change from test to prod?",
          a: "Deploy the API to the prod stage, or change a stage variable that points to it. A canary release can also send part of the stage's traffic to the new deployment first. [[a_deploy]]" },
        { q: "Which changes need a new deployment?",
          a: "Almost all of them in a REST API: routes, methods, integrations, authorizers and the resource policy. Only the stage's own settings take effect without one. [[a_deploy]]" },
        { q: "The API is private. It works from one VPC and gives 403 from another. What do you check?", a: "The API's resource policy must allow that VPC, or the VPC endpoint that the call comes through. The endpoint can have a policy of its own that limits what it may call. And the second VPC must really send the call through an interface endpoint for API Gateway. [[aws-apigateway-private-api-create]]" }
      ],
      deep: [
        "**You edit a working copy.** Routes, methods and integrations that you change in a REST API are a draft. Callers don't see them yet. [[a_deploy]]",
        "**A deployment makes that copy callable.** You create a deployment and attach it to a stage. Each stage is a named reference to one deployment. [[a_deploy]]",
        "**The stage is part of the address.** The default base URL is `https://API_ID.execute-api.REGION.amazonaws.com/STAGE`. With a custom domain, a base path is mapped to a stage instead, so the stage name may not appear. [[a_deploy]]",
        "**Each stage has its own settings.** Throttling, caching, logging and stage variables are set per stage, and stage-level settings such as throttling can be overridden for one method. That's why two stages can behave differently with the same routes. [[a_deploy]]",
        "**HTTP APIs can deploy on every save.** With auto-deploy turned on, each change goes live at once, mistakes included. [[a_types]]",
        "Only REST APIs have the test page in the console. It calls the method without the client, so it separates a fault of the client from a fault of the API. [[a_test]]"
      ] },
    { id: "apigw-integrations", group: "api", imp: "more", title: "Integrations and the 502",
      terms: ["api-gateway", "proxy-integration", "http-502", "lambda", "handler"],
      what: "An integration is the link from a route to its backend: a Lambda function, another web address or an AWS service. With proxy integration, API Gateway passes the whole request to your function, and on a REST API the function must reply in an exact shape. [[a_proxyint a_proxyerr]]",
      why: "A 502 from an API with Lambda behind it usually points at the function or its reply, not at API Gateway. Knowing the required shape lets you prove that with one test.",
      ex: { label: "The shape a function must return (REST API, proxy integration)",
        code: "{ \"statusCode\": 200, \"headers\": { \"Content-Type\": \"application/json\" }, \"body\": \"{\\\"ok\\\": true}\" }" },
      breaks: [
        "On a REST API, `body` is an object and not a string. API Gateway returns 502. [[l_apigw]]",
        "The code crashes or times out. Also a 502, with the message \"Internal server error\". [[l_apigw]]",
        "API Gateway isn't allowed to call the function, or Lambda throttled it. On a REST API that's a 500, and the function has no log line. An HTTP API answers 503 when the function is throttled. [[l_apigw a_rpthrottle]]",
        "Without proxy integration, a function error comes back as 200 unless you map it. [[a_proxyerr]]",
        "**HTTP APIs hide the reason.** They accept plain JSON as a reply, and show many failures as \"Internal Server Error\". The access log has the reason in `$context.integrationErrorMessage`. [[a_payload a_httplambda]]"
      ],
      checks: [
        "Open the function's log group in CloudWatch at that minute. An error there means the code failed. A clean run means the reply had the wrong shape.",
        "REST API: the execution log says \"Malformed Lambda proxy response\" when the shape is wrong. [[z_dbblog]]"
      ],
      q: "API Gateway returns 502, but the Lambda function's log shows no error. What's wrong?",
      a: "If the function ran cleanly and API Gateway still says 502, I'd look at the reply itself. A REST API needs a set shape: a status code and a body that's a string. A very common mistake is returning the body as an object, without turning it into text. I'd run the function by itself with the same event and read what it returns. Then I'd compare it with the shape in the docs. If it only happens sometimes, I'd look for a code path that returns nothing at all, like an early exit for an empty list. The lasting fix is to build every reply in one helper function, and to test it with an empty result too.",
      basis: "know",
      short: "An integration links a route to its backend. With Lambda proxy integration on a REST API, the function must return an exact shape, with a statusCode and a body that's a string. If the body is an object, or the code crashes or times out, API Gateway returns 502. So if the function ran cleanly and API Gateway still says 502, I'd check the shape of the reply first.",
      points: [
        "An integration links a route to its backend",
        "A REST proxy reply needs statusCode and a string body",
        "Bad shape, crash or timeout gives 502",
        "On a REST API, a missing permission or throttling gives 500 with no log",
        "HTTP APIs show the reason only in the access log"
      ],
      next: [
        { q: "What's the difference between a 502 and a 500 from the same API?",
          a: "In a REST API, 502 means that the function ran and answered badly, or crashed. 500 means that API Gateway couldn't start it, for example because of a missing permission. An HTTP API says \"Internal Server Error\" in both cases, so read its log. [[l_apigw a_httplambda]]" },
        { q: "Why would a customer avoid proxy integration?",
          a: "They want to change the request or the reply without touching the code. The price is mapping errors by hand." },
        { q: "How do you turn a function error into a real 404 without proxy integration?", a: "Add an integration response with a pattern. API Gateway compares it with the function's `errorMessage`, for example `.*not found.*`, and answers 404. With proxy integration, the function sets `statusCode` itself. [[a_proxyerr]]" }
      ] },
    { id: "apigw-timeout", group: "api", imp: "more", title: "The 29-second limit and the 504",
      terms: ["api-gateway", "http-504", "lambda-timeout", "integration-latency", "async-invoke"],
      what: "API Gateway waits a limited time for the backend: 29 seconds by default on a REST API, and at most 30 on an HTTP API. When a REST API reaches the limit, the caller gets a 504, even if the function is still working and succeeds later. [[a_limits a_httpq a_gwtypes]] **Fixes, in order.** Make the slow step faster. Or accept the job, return an ID at once and do the work in the background. [[a_async]] A Regional or private REST API can also ask for a longer limit, which may lower your account's request limit. As of December 2026, REST APIs can stream a reply for up to 15 minutes. [[a_limits a_stream]]",
      why: "\"Users get a 504 but our logs show success\" sounds like a contradiction to a customer. Explaining the two clocks, and proving them with one metric, settles the case.",
      breaks: [
        "The function's timeout is 60 seconds, so its log shows success at 35 seconds. The caller already got an error at 29.",
        "The caller tries again while the first call is still running. The work is done twice.",
        "The backend can't be reached at all. That also gives a 504 on a REST API, or a 500 if its address isn't valid. [[a_gwtypes]]"
      ],
      checks: [
        "Compare the IntegrationLatency metric with 29,000 ms. A flat top at that number is the limit. [[a_metrics]]",
        "Compare the function's Duration with 29 seconds.",
        "X-Ray shows which step took the time, if the code reports each outside call to it. [[x_lambda]]"
      ],
      q: "Customers get a 504, but the Lambda log says every call succeeded. Explain that.",
      a: "Two clocks are running. API Gateway waits 29 seconds by default, and the function has its own timeout, which can be much longer. So the function finishes at 40 seconds and logs a success, but API Gateway stopped waiting 11 seconds earlier and sent a 504. I'd prove it by comparing the function's duration with 29 seconds. Then I'd ask what takes so long. There are two good fixes. Make the work faster, or stop making the user wait. For a long job, the API can accept the request, return an ID right away and do the work in the background.",
      basis: "know",
      short: "Two clocks run at once. API Gateway waits 29 seconds by default on a REST API, and at most 30 on an HTTP API. The function has its own, often longer, timeout. So the function can log a success at 40 seconds, while a REST API already sent the caller a 504. The fixes are to make the slow step faster, or to accept the job, return an ID and finish in the background.",
      points: [
        "API Gateway's wait and the function's timeout are separate",
        "REST waits 29 seconds by default, HTTP at most 30",
        "Proves it with IntegrationLatency flat near 29,000 ms",
        "Fix: faster work, or answer first and finish later",
        "A retry after a 504 can do the work twice"
      ],
      deep: [
        "**API Gateway calls the backend and starts its clock.** On a REST API the default limit is 29 seconds. On an HTTP API it's at most 30 seconds, and that can't be raised. [[a_limits a_httpq]]",
        "**The function runs on its own clock.** Its timeout can be up to 30 minutes, and it isn't told that the caller stopped waiting. [[l_timeout l_30]]",
        "**At the limit, a REST API answers the caller with a 504.** The function keeps going, and its log may later show a success. [[a_gwtypes]]",
        "**For long work, stop making the caller wait.** With a Lambda non-proxy integration on a REST API, setting the header `X-Amz-Invocation-Type` to `'Event'` in the integration request makes API Gateway start the function asynchronously, without waiting for its result. The client then checks back later. [[a_async]]",
        "**Or raise the limit, or stream.** A Regional or private REST API can ask for a longer limit, which may lower the account's request limit. REST APIs can also stream a reply for up to 15 minutes. [[a_limits a_stream]]",
        "The time limit of a REST API can be set from 50 milliseconds to 29 seconds. An edge-optimized API cannot ask for more than that. [[a_limits]]"
      ],
      next: [
        { q: "Why not just raise the limit?",
          a: "The user still waits. And if a mobile connection drops at 60 seconds, the answer is lost anyway, even if the work gets done. For slow work, answer first and finish later." },
        { q: "The function finished after the 504. What's the risk?",
          a: "The client thinks it failed and sends it again. Now it's done twice, unless the function is safe to repeat." }
      ] },
    { id: "apigw-auth", group: "api", imp: "more", title: "Who may call: authorizers and API keys",
      terms: ["api-authorizer", "jwt", "token-scope", "http-401", "http-403", "usage-plan"],
      what: "An authorizer is the check that decides if a caller may use a route. The choices are IAM (AWS keys sign the call), a Cognito or JWT authorizer (checks a token) and a Lambda authorizer (your own code decides). [[a_authflow a_jwt a_lambdaauth]] Sources for the table: [[a_gwtypes a_restjwt a_cognito a_lambdaauth a_keysource i_sig]]",
      why: "In API cases, \"I'm signed in but get 403\" needs you to know which check answered, because each kind of authorizer is fixed in a different place. Sign-in is one of the areas the interview evidence tags More important.",
      table: { head: ["Check", "Typical failure"],
        rows: [
          ["IAM", "403 with a signature error, or \"not authorized to perform: execute-api:Invoke\""],
          ["Cognito authorizer", "401: expired token, wrong type, wrong user pool or a missing scope"],
          ["JWT authorizer", "401 if the token is missing, expired or not trusted. 403 if it's fine but lacks the scope"],
          ["Lambda authorizer", "401 if the token is missing, 403 if the answer is no, 500 if your code fails"],
          ["API key", "403 if the key is missing or not in a usage plan for the stage"]
        ] },
      breaks: [
        "**The cached \"yes\" is too narrow.** The authorizer returns a policy for one path, API Gateway caches it, and the next path is refused. Return a policy for everything the user may call, or turn the cache off. [[a_authout a_lambdaauth]]",
        "**ID token or access token?** With a Cognito authorizer on a REST API, a method with no scopes expects an ID token. With scopes, it expects an access token. (Cognito's own troubleshooting page has this the wrong way round. Trust API Gateway's page.) [[a_cognito]]",
        "**API keys used as sign-in.** They identify a caller for limits. AWS says not to rely on them to control access. [[a_plans]]"
      ],
      checks: [
        "Log `$context.authorizer.error` and `$context.error.message` in the access log. [[a_logvars]]",
        "For a JWT authorizer, read the `www-authenticate` header in the reply. It gives the reason. [[a_jwterr]]"
      ],
      q: "A user is signed in. One page works and the next gives 403. What could cause that?",
      a: "Being signed in only proves who they are. Each page can call a different route, and each route can have its own rule. I'd find the failing call in the Network panel and read the exact message. Then I'd compare it with a call that works: same token, same type of check, same permission needed? A few causes come to mind. The second route needs a scope or group that this user doesn't have. With a JWT authorizer that's a 403, and with a Cognito one it's a 401. Or there's a Lambda authorizer with a cached answer that covers only the first route. You can spot that one, because it goes away when the cache expires and comes back. I'd also try another user who has more rights. So I'd keep two questions apart: is the user signed in, and is this user allowed?",
      basis: "know",
      short: "Being signed in proves who the user is, not what they may do. Each page can call a different route with its own rule. I'd read the exact 403 message and compare the call with one that works. The route may need a scope this token lacks, which is a 403 with a JWT authorizer and a 401 with a Cognito one. Or a Lambda authorizer's cached answer covers only the first route.",
      points: [
        "Separates \"who are you\" from \"are you allowed\"",
        "Each route can have its own rule",
        "A missing scope: 403 with JWT, 401 with a Cognito authorizer",
        "A cached authorizer policy can cover only one path",
        "Reads the exact message and compares with a working call"
      ],
      next: [
        { q: "Why does an authorizer's cache cause strange 403s?",
          a: "It keeps one policy per token. If that policy names only the first path, the next path is refused until the cache ends. [[a_authout]]" },
        { q: "Is an API key a way to sign in?",
          a: "No. It says which app is calling, for limits. Keys get copied, so don't use one to prove who somebody is. [[a_plans]]" }
      ] },
    { id: "apigw-throttle", group: "api", imp: "more", title: "Throttling and usage plans",
      terms: ["throttling", "http-429", "usage-plan", "api-key", "exponential-backoff", "service-quota"],
      what: "Throttling means refusing calls above a set rate, with status 429. In most Regions, the default is 10,000 calls per second for your whole account, with a short burst of 5,000, shared by all your APIs. [[a_account a_throttle]]",
      why: "A 429 that hits one customer but not the others depends on which of several stacked limits was reached. Raising the wrong one doesn't help.",
      breaks: [
        "One busy API uses up the account's share, and a different API gets 429. [[a_account]]",
        "One customer hits the limit of their usage plan, a set of limits tied to their API key. Others are fine. [[a_plans]]",
        "A daily quota runs out in the afternoon. It looks like an outage at the same time each day.",
        "The app tries again at once, and all copies together. That makes it worse."
      ],
      checks: [
        "Limits apply in this order: the plan's limit per client and method, then the stage's limit per method, then the account. [[a_throttle]]",
        "In CloudWatch: Count and 4XXError (`4xx` on an HTTP API), for each API and stage. The access log shows which calls got 429. [[a_metrics a_httpmetrics]]",
        "If API Gateway's own numbers look fine, the backend may be sending the 429."
      ],
      q: "One customer gets 429 and nobody else does. What do you check?",
      a: "If it's only one customer, I'd start with what's special about them, and that's usually their API key and usage plan. I'd check the plan's rate and its quota. The rate is how many calls per second. The quota is how many per day, week or month. Then I'd look at their traffic. Did it grow, or is their code retrying in a tight loop? Retries can multiply the load. The quick fix may be raising their limit, if the backend can take it. I'd check that before I promise anything. The better fix is on their side: wait before each retry, a bit longer each time, with some randomness, and no more than a few tries.",
      basis: "know",
      short: "Throttling refuses calls above a set rate, with a 429. The limits stack: a usage plan per API key and method, then the stage's limit per method, then the account, 10,000 calls a second in most Regions, shared by all APIs. If only one customer gets 429, I'd check their key's usage plan, its rate and quota, and whether their code retries in a tight loop. Retries should wait longer each time, with some randomness.",
      points: [
        "Starts with that customer's API key, usage plan and quota",
        "Limits stack: usage plan, stage and method, then account",
        "The account limit is shared by all APIs in a Region",
        "Rate is calls per second, burst is the bucket size",
        "Clients retry with growing, random waits"
      ],
      deep: [
        "**A bucket of tokens.** API Gateway uses the token bucket algorithm: each request takes one token. The rate is how many tokens are added per second. The burst is the size of the bucket. [[a_throttle]]",
        "**An empty bucket means 429.** When calls come faster than the rate and the bucket is empty, API Gateway answers `429 Too Many Requests`. [[a_throttle]]",
        "**Limits are checked from narrow to wide.** First the usage plan's limit per client or method, then the stage's limit per method, then the account's limit for the Region, then AWS's own limit for the Region. [[a_throttle]]",
        "**The limits are targets.** AWS calls throttles and quotas best effort, so a few calls can pass above a limit. Don't treat them as an exact ceiling. [[a_throttle]]",
        "**A quota is separate from the rate.** A usage plan can also cap the total calls per day, week or month for one API key. When it's used up, that key's calls fail until the period starts again. [[a_plans]]",
        "The account's rate can be raised with a quota request. The customer cannot change the burst."
      ],
      next: [
        { q: "What's the difference between rate and burst?",
          a: "Rate is how many calls per second in the long run. Burst is how many may come at the same moment. [[a_throttle]]" },
        { q: "The customer is under their limit and still gets a 429. Why?",
          a: "The limit of the whole account or of that stage was reached, by somebody else. [[a_throttle]]" },
        { q: "The function behind the API is throttled. Does the client see a 429?", a: "No. A REST API returns 500 and an HTTP API returns 503. So 500s or 503s at busy times, with rising `Throttles` on the function, point to Lambda's concurrency and not to a limit of API Gateway. The fix is on the Lambda side: reserved concurrency, the account's limit, or smoother traffic. [[a_account a_rpthrottle]]" },
        { q: "One client uses up the limit for everyone. What do you suggest?", a: "Give each client its own API key in a usage plan, with its own rate, burst and quota. Then the heavy client gets the 429, and the others do not notice. The key is only for counting and limits. AWS says not to use it to prove who is calling. [[a_plans]]" }
      ] },
    { id: "apigw-cors", group: "api", imp: "more", title: "Setting up CORS in API Gateway",
      terms: ["cors", "preflight", "proxy-integration", "origin-web", "api-stage", "curl"],
      what: "For a REST API, you create an OPTIONS method for the preflight, and your own replies must carry the CORS headers too. For an HTTP API, you fill in one CORS setting and API Gateway answers the preflight itself. [[a_cors a_httpcors]]",
      why: "The browser shows \"CORS error\" and hides the real status, so a 401 or a missing deployment looks like a CORS problem. Knowing where API Gateway adds the headers, and where it doesn't, finds the gap fast.",
      breaks: [
        "**REST with proxy integration.** You turned on CORS in the console, so OPTIONS works. But the function's own reply lacks the header, and the real call still fails. [[a_cors]]",
        "**Errors made by API Gateway itself.** On a REST API, a 401 or 429 has no CORS headers until you add them to the default 4XX and 5XX gateway responses. [[a_corscons]]",
        "**HTTP API.** Once CORS is configured, it ignores the CORS headers your backend sends. [[a_httpcors]]",
        "**HTTP API with a catch-all `$default` route and an authorizer.** OPTIONS carries no token, so it's refused. Add an `OPTIONS /{proxy+}` route with no authorizer. [[a_httpcors]]",
        "**REST: forgetting to deploy** after the change. [[a_deploy]]"
      ],
      checks: [
        "Send the preflight with curl (see CORS). Then make the real call with `-H \"Origin: https://app.example.com\"` and look for `access-control-allow-origin` in both replies. [[a_testcors]]"
      ],
      q: "You turned on CORS in API Gateway, and the browser still shows a CORS error. Why?",
      a: "There are two replies to get right, the preflight and the real call. Turning on CORS in the console often fixes only the first. With Lambda proxy integration, the function writes its own reply, so the function has to add the CORS header. I'd send both requests with curl and see which one lacks it. If both look right, I'd check three more things. Was the API deployed after the change? Is the allowed address exactly the site's address, with `https` and the right subdomain? And is the real reply an error, like a 401? On a REST API those have no CORS headers by default, so the browser blames CORS. With a proxy integration, CORS is split between the gateway and the function, and that split is what catches people.",
      basis: "know",
      short: "There are two replies to get right: the preflight OPTIONS and the real call. On a REST API, the console's CORS setting creates the OPTIONS method, but with proxy integration the function must add the CORS header to its own reply. Errors made by API Gateway, like a 401, need headers on the gateway responses. An HTTP API answers the preflight itself. And on REST, deploy after the change.",
      points: [
        "Two replies need CORS headers: the preflight and the real call",
        "REST with proxy integration: the function sends the header too",
        "On REST, gateway errors like 401 lack CORS headers by default",
        "HTTP API answers the preflight and ignores backend headers",
        "Tests both replies with curl and an Origin header"
      ],
      next: [
        { q: "It is an HTTP API. CORS is set in the API, and the function returns CORS headers too. They have no effect. Why?", a: "API Gateway uses its own CORS settings and ignores the CORS headers from the backend. Choose one place. If the settings of the API are in use, change them there. [[a_httpcors]]" },
        { q: "The browser reports a CORS error, but the real problem is something else. How do you see it?", a: "I find the failed request in the Network panel and read its real status before I touch a CORS setting. When API Gateway itself answers with a 403 or a 504, that reply has no CORS headers, so the browser hides the real error. On a REST API, I add the headers to the gateway responses `DEFAULT_4XX` and `DEFAULT_5XX`. [[a_cors repost-api-gateway-cors-errors]]" }
      ],
      deep: [
        "**REST API: you build the OPTIONS method.** The console's CORS option sets it up. With proxy integration your function writes the real reply, so it has to add the header. Gateway responses for 4XX and 5XX need their own headers. [[a_cors a_corscons]]",
        "**HTTP API: one setting does both.** Once CORS is configured, API Gateway answers the preflight and adds the headers, and it ignores the CORS headers that the backend sends. [[a_httpcors]]"
      ] },
    { id: "apigw-ws", group: "api", imp: "less", title: "WebSocket APIs",
      what: "A WebSocket API keeps a connection open, so the server can send messages at any time. Each message is sent to a route, and `$connect`, `$disconnect` and `$default` are built in. [[a_ws]]",
      why: "Live features such as chat and notifications run on WebSockets, and \"it stops after a while\" is the usual complaint. The fixed time limits are the first thing to compare with the customer's timing.",
      breaks: [
        "The connection closes after 10 quiet minutes, or after 2 hours in any case. The app must reconnect. [[a_wslimits]]",
        "A message over 128 KB, or a single frame (one piece of a message) over 32 KB, closes the connection. [[a_wslimits]]",
        "Sign-in is checked only at `$connect`. A user who loses access stays connected until the connection ends. [[a_wsconn]]",
        "Your code sends to a connection that's gone. Delete that saved connection ID."
      ],
      checks: [
        "Browser: Network panel, Socket filter (WS in older versions). Look at how long the connection lived. [[g_net]]",
        "The function behind `$connect`: if it returns an error, the connection is refused."
      ],
      q: "Live updates stop after a while, and a page refresh fixes it. What's happening?",
      a: "A refresh opens a new connection, so I'd guess the old one closed and the app didn't notice. I'd ask how long \"a while\" is. API Gateway closes a WebSocket that's been quiet for 10 minutes, and it closes every connection after 2 hours. If the times match one of those, that's my answer. The fix is in the app. Send a small message every few minutes to keep the connection busy. When it closes, reconnect with a short, growing wait. And after reconnecting, fetch what was missed, because messages sent during the gap don't come back by themselves. I'd confirm it with the browser's Network panel, which shows exactly when the connection closed.",
      basis: "know",
      short: "A WebSocket API keeps a connection open, so the server can push messages. If live updates stop after a while, I'd ask how long. API Gateway closes a connection after 10 idle minutes, and after 2 hours in any case. The fix is in the app: send a small message every few minutes, reconnect with a growing wait, and fetch what was missed, because messages sent during the gap don't come back.",
      points: [
        "The connection stays open, so the server can push",
        "It closes after 10 idle minutes or 2 hours",
        "Sign-in is checked only at $connect",
        "The app keeps it busy, reconnects and fetches missed messages",
        "Delete saved connection IDs that are gone"
      ],
      next: [
        { q: "How does the backend send a message to one client?",
          a: "It sends a signed POST to the `@connections` address with that client's connection ID. The function needs permission to call the API Gateway Management API. [[x_wsconns]]" },
        { q: "What does `GoneException` mean when the backend posts a message?",
          a: "The client has disconnected, or isn't connected yet. Remove that connection ID from your store and stop sending to it. [[x_wsconns]]" },
        { q: "Can you rely on `$disconnect` to clean up?",
          a: "No. It runs after the connection is already closed, and API Gateway delivers it on a best effort basis. Clean up stale IDs when a send fails, too. [[a_wsconn x_wsconns]]" }
      ],
      deep: [
        "**The client asks to upgrade.** It sends a WebSocket upgrade request, and API Gateway runs the `$connect` route. Sign-in happens here only. If it fails, there's no connection, and the client gets a 401 or 403. [[a_wsconn]]",
        "**Each message picks a route.** A route selection expression reads one field of the JSON message, such as `action`. A matching route calls its backend. No match, or a message that isn't JSON, goes to `$default`. [[a_ws]]",
        "**The backend answers through a callback address.** It can reply through a route response, or post at any time to `https://API_ID.execute-api.REGION.amazonaws.com/STAGE/@connections/CONNECTION_ID`. [[a_ws x_wsconns]]",
        "**The connection ends.** API Gateway closes it with code 1001 after 10 idle minutes or 2 hours. Then `$disconnect` runs, on a best effort basis. [[a_ws a_wsconn]]"
      ] },
    { id: "lam-sometimes", group: "lambda", imp: "more", title: "Why a function fails only some of the time",
      terms: ["throttling", "lambda-concurrency", "report-line", "lambda-timeout", "execution-environment", "max-connections"],
      what: "When some calls fail and others don't, something differs between them. Put failed calls next to good ones, and find what the failed ones share.",
      why: "Failures that come and go are harder than total ones, because nothing is plainly broken. A customer with 2% failures needs a method, and comparing good and bad calls is that method.",
      table: { head: ["The bad calls...", "Likely cause", "Proof"],
        rows: [
          ["all end at the same duration, such as 3,000 ms", "Timeout", "`Task timed out` or `Status: timeout`"],
          ["come after a quiet spell or a release", "Cold start", "`Init Duration` on the REPORT line"],
          ["have memory used equal to memory size", "Memory", "The REPORT line"],
          ["left no log at all, and came at peak time", "Throttling", "Throttles above 0"],
          ["wait on the same database or API", "Slow downstream service", "Connection errors in the log, or X-Ray"],
          ["have the same kind of input", "Bad input", "The same event fails every time"],
          ["sit in one log stream", "Leftover state", "Other streams are clean"],
          ["handle work that was done before", "Retries", "The same request ID, message ID or order number twice"],
          ["run in one subnet, or fail on every call out to the internet", "Network", "`ETIMEDOUT` or `Read timed out` in the log"],
          ["all show the same version number", "Two versions live", "The `START` line"],
          [
            "look fine to Lambda, and Errors stays at zero",
            "The code caught its own error and answered 500, or its reply has the wrong shape",
            "The function's log next to the API's access log [[l_apigw]]"
          ],
          ["hit many functions at the same moment", "Trouble on AWS's side", "The AWS Health Dashboard [[health_dash]]"]
        ] },
      more: [
        "**Timeout.** Find out what is slow first, then set the timeout above the slowest normal run. The maximum for a function that runs on demand is 30 minutes since November 2026; older material says 15. Behind API Gateway the caller stops waiting sooner: after 29 seconds by default on a REST API, after 30 on an HTTP API. [[l_timeout l_30 a_limits a_httpq]]",
        "**Cold start.** The Duration metric leaves the setup time out, so the graph can look fine while users wait. Load less at startup, raise the memory, which also adds CPU, or use provisioned concurrency. Setup has its own limit of 10 seconds. If it takes longer, Lambda runs it again inside the first call, and that call can time out: the log shows `INIT_REPORT` with `Status: timeout`. [[l_metrics l_memory l_prov l_env l_invoke]]",
        "**Memory.** `Runtime.OutOfMemory` names the cause. `Runtime.ExitError` only says that the process quit, so compare `Max Memory Used` with `Memory Size`. If it climbs from call to call in one log stream, something stays in memory. A function that is short of memory is often slow too, so the same cause can show up as timeouts. Raise the memory, read large files in parts, and check the size of the input first. [[l_logs l_env wf_trouble bl_memgrow]]",
        "**Throttling.** The code never ran, so there is no log line, and throttles are not counted in Errors or Invocations. Raise the reserved number, ask AWS for a higher account limit, or make each call shorter. A sudden jump can throttle too, because each function adds at most 1,000 copies every 10 seconds. [[l_metrics l_conc l_scale]]",
        "**Slow downstream service.** Duration climbs before errors do. The log says `Too many connections` (MySQL), or `too many clients already` or `remaining connection slots are reserved` (Postgres). Connect outside the handler, put RDS Proxy in front, and retry with growing waits. Give every outgoing call a timeout shorter than the function's own, so that the error has a name. [[l_best l_rds k_retry b_retry]]",
        "**Bad input.** Check the input at the start, refuse bad data with a clear message, and save the failing event as a test. Log the event's ID and size, never passwords or personal data.",
        "**Leftover state.** The first call in a copy works and a later one fails, or one user sees another user's data. Keep only safe things outside the handler, such as database clients, and never user data. Clean up `/tmp`, and wait for background work to finish before you return. A crash or a timeout resets the copy, but it doesn't clear `/tmp`. Lambda closes idle connections, so let the client connect again. [[l_logs l_env l_best]]",
        "**Work that is done twice.** When Lambda itself retries, the same request ID shows up again. When a client or a queue sends the work again, the request ID is new, so look for the same message ID or order number. Save the event's ID in the same database transaction as the work, and let the table refuse the same ID twice, because two copies can arrive at the same moment. If the ID comes in again, return the saved result. [[l_logs l_best b_idem pt_idem]]",
        "**Who retries.** Lambda doesn't retry a call that waits for its answer. That is up to the caller: the AWS SDKs retry some errors, and API Gateway never does. Lambda does retry async events and queue messages. [[l_retries l_apigw]]",
        "**Async events that get lost.** Look at AsyncEventsDropped and AsyncEventAge. Without a failure destination or a dead-letter queue, an event is gone after the last try, and the caller, who got a 202, never hears about it. A destination stores the event, the reply and the error; a dead-letter queue stores the event with a short error message. [[l_metrics l_async l_api l_dlq]]",
        "**One bad message in a batch.** Turn on `ReportBatchItemFailures` and return the IDs of the messages that failed. Set the queue's visibility timeout to at least 6 times the function's timeout, and add a dead-letter queue with `maxReceiveCount` of 5 or more. On a standard queue the \"oldest message\" metric leaves out messages that keep failing, so don't wait for it. [[l_sqs l_sqscfg q_metrics]]",
        "**VPC.** One subnet may lack the route to the NAT gateway, or its network ACL may block the reply ports 1024 to 65535. For S3 and DynamoDB a gateway endpoint needs no NAT. At peak time a NAT gateway can run out of ports (ErrorPortAllocation above 0), and it drops connections that are idle for 350 seconds. [[l_net v_gwe v_nat v_natm]]"
      ],
      breaks: [
        "**Timeout too close to the normal run time.** The function normally takes 2.5 seconds and the limit is 3 seconds, the default. Any small delay pushes a few calls over the line. [[l_timeout]]",
        "**Cold starts.** A cold start is the extra setup time when Lambda makes a new copy of your function: load the code, start the language, run the code outside the handler (the function Lambda calls). It takes from under 100 ms to over 1 second. [[l_env]]",
        "**Memory pressure.** The default is 128 MB. A normal input fits. A large image or a long file doesn't, and the process dies. Or a little data stays behind after every call, until that copy is full. [[l_memory l_exec bl_memgrow]]",
        "**Throttling: the account limit or reserved concurrency.** By default, your account can run 1,000 calls at once in each Region, shared by all functions. A new account may start lower. Reserved concurrency gives one function its own share, and that share is also its maximum. A number that's too low blocks good calls. [[l_limits l_reserved]]",
        "**A slow or failing downstream service.** \"Downstream\" means what your function calls: a database, another AWS service, a partner's API. Two classics: the database runs out of connections, and an outside API has a rate limit (a cap on calls per second).",
        "**Bad input that only some events have.** Most events have the field. A few have it empty, in the wrong type, much larger, or with an odd character. Size alone can be enough: a call that waits for its answer carries at most 6 MB in and 6 MB out. [[l_limits]] For example, S3 sends file names with spaces and symbols encoded, so the code looks for a file that doesn't exist. [[l_exec]]",
        "**State left in the environment between calls.** Lambda keeps a copy alive and uses it again. Global variables, open connections, files in `/tmp` and unfinished background work are all still there on the next call. So is a saved password that somebody has changed since. [[l_env l_secrets2]]",
        "**Retries and duplicate events.** Something calls your function a second time with the same event. If the first try did half the work, the second try fails on \"already exists\", or does the work twice.",
        "**Async calls, dead-letter queues and destinations.** Async means the caller hands over the event and doesn't wait. S3 and SNS work this way. [[l_asyncinv]] If the code fails, Lambda tries 2 more times: after 1 minute, then after 2 more. If the function is throttled, Lambda keeps trying for up to 6 hours. [[l_async]]",
        "**One bad message fails the whole batch.** From an SQS queue, Lambda takes messages in groups called batches. If the function throws an error, the whole batch goes back on the queue, including the messages that worked. [[l_sqs]]",
        "**VPC networking and NAT.** A function inside a VPC only reaches what that network can reach. A public subnet doesn't give it internet access. It needs a private subnet with a route to a NAT gateway. [[l_vpc]]",
        "**Two versions are live.** An alias is a name that points to a version of the function. It can split traffic, for example 90% to version 1 and 10% to version 2. If version 2 has the bug, about 10% of calls fail. [[l_alias]]"
      ],
      checks: [
        "**Size it.** When did it start? What share of calls fail? One caller or all? Was anything released just before? Does the AWS Health Dashboard, AWS's public status page, show trouble in this Region? [[health_dash]]",
        "**Look at four metrics on one graph:** Errors, Throttles, Duration (choose Maximum) and ConcurrentExecutions (choose Maximum). Concurrency is the number of calls running at the same moment. [[l_metrics]]",
        "**Read the REPORT line of a failed call.** Lambda writes one at the end of every call, with the time and memory it used. [[l_logs]]",
        "**Put 5 failed calls next to 5 good ones.** Use the table above to spot what the bad ones share.",
        "**Follow one failed call downstream.** Read the log of the database or API it calls, for that same minute. X-Ray, AWS's tracing service, can show how long each step took, if the code is set up for it. [[x_concepts x_lambda]]",
        "**Stop the harm, fix the cause, add an alarm.** Then handle the events that were missed.",
        "Name the cause that you expect, and say which number would prove it. Change one thing, and watch the same number. If it doesn't move, that wasn't the cause."
      ],
      q: "About 2 in 100 calls to a function fail. How do you find out why?",
      a: "Something is different about the calls that fail, so my job is to find what they have in common. I'd start with the metrics. If Throttles is up, the code never ran, and I'd look at concurrency. If Errors is up, it ran and failed, so I'd open the logs. The REPORT line gives me the duration and memory for each call. If the failures all stop at the timeout, something is slow. If memory is at the limit, the input is too big, or something stays in memory between calls. Then I'd put a few failed calls next to a few good ones. Same input shape? Same log stream? Same time of day? If they all wait on the database, I'd check its connection count. If one event fails every time I replay it, it's the data. Once I had the cause, I'd fix it, replay the events that failed, and add an alarm.",
      basis: "know",
      short: "Something differs between the calls that fail and the ones that don't, so I'd find what the failures share. Metrics first: if Throttles is up, the code never ran. If Errors is up, it ran and failed. Then the REPORT line: duration at the timeout, or memory at the limit. Then I'd put five failed calls next to five good ones. Same input, log stream, version, subnet or downstream service?",
      points: [
        "Looks for what the failed calls have in common",
        "Throttles or Errors tells if the code ran",
        "Reads the REPORT line: duration, memory, Init Duration",
        "Compares failed and good calls side by side",
        "Fixes, replays the missed events and adds an alarm"
      ],
      next: [
        { q: "How do you replay the failed events safely?",
          a: "Only if the function is idempotent, meaning that running it twice gives the same result as running it once. Look up the event's unique ID before doing the work, and skip it if it was already done. [[l_best b_idem]]" },
        { q: "The failures all sit in one log stream. What does that tell you?",
          a: "Something stays behind in that one copy of the function: a global variable, a stale connection or a full `/tmp`. A new log stream starts with a new copy, so the clean streams are other copies. [[l_logs l_env]]" },
        { q: "The failures started right after a release. What do you check first?",
          a: "The version on each call's `START` line. If an alias splits traffic and every failure shows the new version, point the alias back to the old one, then debug. [[l_alias]]" },
        { q: "A function was fine for months. Now it fails, but only at peak time. What is your first guess?", a: "Peak time means load, so I'd guess a limit. If Throttles goes up, Lambda refused the calls before the code ran, so I'd compare ConcurrentExecutions with the account's limit and the function's reserved number. If Errors goes up, the calls ran and failed, so I'd read their logs. Timeouts or \"too many connections\" point to the database. One graph with both numbers over the same hours proves it. [[l_metrics]]" },
        { q: "Why can a higher concurrency limit make things worse?", a: "If the database is the slow part, more copies send it even more connections and load. Cap the function's concurrency, or put RDS Proxy in front of the database. [[l_rds]]" }
      ] },
    { id: "lam-signs", group: "lambda", imp: "more", title: "Which metric or log line shows what",
      terms: ["cloudwatch", "report-line", "throttling", "cold-start", "async-invoke", "http-504"],
      what: "Lambda reports in two places: metrics in CloudWatch, and a REPORT line at the end of each call's log. Together they tell a timeout, a crash, a refused call and a cold start apart.",
      why: "Customers often send one graph that doesn't match what users see. Knowing what each metric leaves out is how you explain the gap.",
      table: { head: ["Metric", "What it counts", "What it points to"],
        rows: [
          [
            "Errors",
            "Calls that crashed, threw an error or timed out. If the code catches the error and answers 500 itself, Lambda counts a success",
            "Code, input, timeout, downstream"
          ],
          ["Throttles", "Calls refused before they ran", "The account limit or reserved concurrency"],
          ["Duration", "Time your code ran, without the cold start", "Timeouts, slow downstream. Use Maximum or p99 (the slowest 1 in 100)"],
          ["ConcurrentExecutions", "Calls running at the same moment", "How close you are to the limit. Use Maximum"],
          ["AsyncEventsDropped", "Async events thrown away", "Retries ran out, or the event got too old"],
          ["DeadLetterErrors", "Failed events Lambda couldn't store", "Permission on the dead-letter queue"],
          ["IteratorAge", "How far behind a stream reader is", "One bad record blocking a stream"]
        ] },
      ex: { label: "Three REPORT lines: a timeout, a crash from low memory, and a cold start that worked",
        code: "REPORT RequestId: 1a2b  Duration: 3000.00 ms  Memory Size: 128 MB  Max Memory Used: 61 MB   Status: timeout\nREPORT RequestId: 3c4d  Duration: 412.10 ms   Memory Size: 128 MB  Max Memory Used: 128 MB  Status: error  Error Type: Runtime.OutOfMemory\nREPORT RequestId: 5e6f  Duration: 95.30 ms    Memory Size: 128 MB  Max Memory Used: 70 MB   Init Duration: 812.44 ms",
        note: "These are shortened examples. Real lines also show Billed Duration. [[l_logs l_env]]" },
      breaks: [
        "**Errors is flat and calls still fail.** Throttled calls aren't counted in Errors. Neither are calls where the caller gave up first. [[l_metrics]]",
        "**The time looks wrong.** Errors carries the time the call started, not the time it failed. For a 10-minute function, look 10 minutes back. [[l_metrics]]",
        "**The average looks fine.** It hides rare cases. Use Maximum or p99 for Duration.",
        "**A trace is missing.** X-Ray records only a sample of calls, so a rare failure may not be there. [[x_lambda x_sampling]]"
      ],
      checks: [
        "Look at the metrics by version or alias too. That shows if only the new version fails."
      ],
      cmds: [
        { c: "filter @message like /Task timed out/ | stats count() by bin(30m)",
          m: "CloudWatch Logs Insights: how many timeouts, every 30 minutes. [[l_logs]]" },
        { c: "filter @type = \"REPORT\" and @maxMemoryUsed = @memorySize | stats count_distinct(@requestId) by bin(30m)",
          m: "Calls that used all their memory. [[l_logs]]" }
      ],
      q: "The error graph is flat, but the customer says that calls fail. How can that be?",
      a: "Errors counts only calls that ran and failed. So I'd look at what that number leaves out. First, Throttles. A refused call never runs, so it isn't counted in Errors or in Invocations. Second, the caller's side. If API Gateway stops waiting after 29 seconds, the customer gets a 504, while the function finishes and counts as a success. Third, events that nobody waits for. If Lambda gives up on one after its retries, that shows in AsyncEventsDropped. I'd also check the time on the graph, because Errors carries the start time of a call. For a long function I'd look further back. If all of that is clean, the call may never have reached the function. Then I'd go one layer up and read the access log of the API.",
      basis: "know",
      short: "Errors counts only calls that ran and failed, so I'd look at what it leaves out. Throttled calls never ran, so they show only in Throttles. If API Gateway stops waiting, the customer gets a 504 while the function counts as a success. If the code catches its own error and answers 500, that's a success too. Dropped async events show in AsyncEventsDropped. If all of that is clean, I'd read the API's access log.",
      points: [
        "Errors counts crashes, thrown errors and timeouts",
        "Throttled calls aren't in Errors and leave no log",
        "The caller can give up while the function succeeds",
        "Code that catches its own error counts as a success",
        "Errors is dated by when the call started"
      ],
      next: [
        { q: "Why can the Duration graph look fine while users wait?",
          a: "Duration leaves out the cold start. Read `Init Duration` on the REPORT lines of the slow calls. [[l_logs l_metrics]]" },
        { q: "Where do you see a call that Lambda refused?",
          a: "In the Throttles metric. The code never ran, so there's no log line, and it isn't counted in Errors or Invocations. [[l_metrics]]" },
        { q: "How do you spot memory that grows from call to call?",
          a: "Follow one log stream and read `Max Memory Used` on each REPORT line. If it climbs call after call, something stays in memory in that copy. [[l_logs bl_memgrow]]" }
      ] },
    { id: "lam-how", group: "lambda", imp: "less", title: "How Lambda runs your code",
      what: "When a call comes in, Lambda uses a waiting copy of your function or starts a new one, which is the cold start. In a normal function, now called an Event Function, each copy handles one call at a time, stays around for a while and is then removed. [[l_env l_conc]]",
      why: "Cold starts, leftover state and background work that stops halfway all come from this model. Knowing it lets you explain behavior that looks random to the customer.",
      breaks: [
        "Slow first calls after a quiet spell. See cold starts.",
        "Old data shows up in a new call. See leftover state.",
        "Work started in the background stops when the function returns. It may continue on the next call, which confuses everyone. [[l_env]]",
        "Heavy work outside the handler takes longer than the 10 seconds that setup normally gets. Lambda then runs setup again during the first call. [[l_env]]",
        "Newer kinds, such as Web Functions, let one copy handle several calls at once. Data in global variables can then mix between users at the same moment. [[l_webfn]]"
      ],
      checks: ["The REPORT line shows `Init Duration` only for a cold start. [[l_logs]]", "The first line of a new log stream is the start of a new copy."],
      q: "What is a cold start, and when would you do something about it?",
      a: "A cold start is the setup time when Lambda has no copy of the function ready. It loads the code, starts the language and runs the setup part. It's from under a tenth of a second to more than a second. I'd act only if users feel it. AWS says cold starts are usually under 1% of calls. So first I'd measure it: the REPORT line shows the setup time. If it matters, I'd go in order. Load less at startup. Give the function more memory, since that also gives it more CPU. If answers must always be fast, use provisioned concurrency, which keeps copies ready and costs money while they wait. The trade-off is simple: you pay to keep something ready, or your users pay with a wait.",
      basis: "know",
      short: "A cold start is the setup time when no copy of the function is ready: get the code, start the runtime, run the code outside the handler. It takes from under 100 ms to over a second. I'd measure it first, with Init Duration on the REPORT line, and act only if users feel it. Load less at startup, then add memory, which adds CPU. Provisioned concurrency keeps copies ready, at a cost.",
      points: [
        "A new copy means a cold start, shown as Init Duration",
        "AWS says it's usually under 1% of calls",
        "Measures first, and acts only if users feel it",
        "Loads less at startup, then adds memory for more CPU",
        "Provisioned concurrency keeps copies ready, at a cost"
      ],
      deep: [
        "**Init.** Lambda starts any extensions, starts the language runtime and runs your code outside the handler. This normally has a 10-second limit. If it takes longer, Lambda runs it again during the first call, under the function's timeout. [[l_env]]",
        "**Invoke.** Lambda runs the handler. The function's timeout covers this whole phase. [[l_env]]",
        "**Freeze and thaw.** When the call ends, Lambda freezes the copy. The next call may thaw it, so objects outside the handler, files in `/tmp` and unfinished background work are still there. [[l_env]]",
        "**Reset after a failure.** If a call crashes or times out, Lambda resets the copy and runs Init again on its next use. That reset doesn't clear `/tmp`. [[l_env]]",
        "**Shutdown.** Lambda keeps an idle copy for a while, then removes it. It also replaces copies every few hours, even busy ones, so never assume that a copy lives forever. [[l_env]]",
        "**SnapStart** takes a snapshot of a started copy when you publish a version, and starts new copies from it. It works for Java 11, Python 3.12, .NET 8 and later versions of them, and not together with provisioned concurrency on the same version. [[aws-snapstart]]"
      ],
      next: [
        { q: "What stays between two calls, and what doesn't?",
          a: "Anything outside the handler stays as long as the environment lives: connections, variables, files in `/tmp`. You can use it, but never rely on it. [[l_env]]" },
        { q: "Does more memory only help memory?",
          a: "No. CPU grows with it. A slow start or heavy code often gets faster with more memory. [[l_memory]]" }
      ] },
    { id: "lam-limits", group: "lambda", imp: "less", title: "Timeout and memory",
      what: "You set how long one call may run (3 seconds by default, 30 minutes at most for a function that runs on demand, as of December 2026) and how much memory it gets (128 MB by default). More memory also means more CPU. [[l_timeout l_memory]]",
      why: "Timeout and memory are the two settings the customer controls directly, and both appear in the usual causes of Lambda failures. Choosing them well prevents a whole group of cases.",
      breaks: [
        "The timeout sits just above the average, so slower calls fail. [[l_timeout]]",
        "The timeout is very long, so a stuck call holds its place for minutes and uses up concurrency.",
        "Memory is fine in tests and too small for a real file. [[l_exec]]"
      ],
      checks: [
        "Duration (Maximum) against the timeout, and `Max Memory Used` against `Memory Size`. [[l_metrics l_logs]]",
        "`aws lambda get-function-configuration --function-name <name> --query \"[Timeout,MemorySize]\"`"
      ],
      q: "How do you choose a timeout for a Lambda function?",
      a: "I'd look at real durations first, and at the slowest ones. The average doesn't help here. If the slowest normal call takes 4 seconds, I'd leave some room and set maybe 10. Then I'd look at both sides. The caller's limit should be longer than mine. If a REST API is in front, that's 29 seconds by default, so a 60-second function makes no sense there. And each call my function makes should have a shorter limit than the function, so I get a clear error and not just \"timed out\". I'd test with the biggest real input. A limit based on a small test file would be wrong.",
      basis: "know",
      short: "I'd set the timeout from real durations, the slowest normal ones, plus some room. Then I'd check both sides. The caller's limit should be longer: a REST API stops waiting at 29 seconds by default, so a 60-second function makes no sense there. Each outgoing call should have a shorter limit than the function. For memory, I'd compare Max Memory Used with Memory Size, and remember that more memory also gives more CPU.",
      points: [
        "Sets the timeout from the slowest normal runs, plus room",
        "The caller's limit must be longer than the function's",
        "Outgoing calls get shorter timeouts than the function",
        "More memory also gives more CPU",
        "Tests with the biggest real input"
      ],
      next: [
        { q: "Does more memory cost more?",
          a: "It can, but the function may also finish faster, because CPU grows with memory. AWS points to the open source AWS Lambda Power Tuning tool, which runs the function at several memory sizes and measures each one. [[l_memory]]" },
        { q: "What happens to the copy when a call times out?",
          a: "Lambda stops the call, logs the timeout and resets the copy. The next call on it runs setup again. [[l_env]]" }
      ],
      deep: [
        "**Memory goes from 128 MB to 10,240 MB.** You set it in steps of 1 MB, and 128 MB is both the default and the minimum. [[l_memory]]",
        "**CPU follows memory.** Lambda gives CPU in proportion to memory. At 1,769 MB a function has the equivalent of one vCPU, one virtual processor. So a slow function that computes a lot can get faster with more memory. [[l_memory]]",
        "**The timeout covers the whole call.** It limits the Invoke phase, including any extensions. Since November 2026 it can be up to 30 minutes for a function that runs on demand. [[l_env l_30]]",
        "**At the limit, the call ends.** The log says `Task timed out`, or the REPORT line says `Status: timeout`, and Lambda resets that copy. [[l_env]]"
      ] },
    { id: "lam-conc", group: "lambda", imp: "more", title: "Lambda concurrency, and why calls get throttled",
      terms: ["lambda-concurrency", "throttling", "service-quota", "region"],
      what: "Concurrency is how many calls are running at the same moment. It equals calls per second times seconds per call, and by default an account gets 1,000 per Region, though a new one may start lower. [[l_conc l_limits]] Sources: [[l_reserved l_prov]]",
      why: "Throttling with unchanged traffic confuses customers, and the cause is often a slow downstream service. The formula lets you prove that with two graphs.",
      table: { head: ["Setting", "What it does", "Use it when"],
        rows: [
          [
            "Reserved concurrency",
            "Gives a function its own share, which is also its maximum",
            "You must protect this function, or protect a database from it"
          ],
          ["Provisioned concurrency", "Keeps copies started and ready", "Cold starts hurt users"]
        ] },
      more: [
        "**What a throttle looks like.** A direct caller gets a 429 `TooManyRequestsException`. Behind API Gateway, a REST API answers 500 and an HTTP API 503. Async events are tried again for up to 6 hours. There is no log line, because the code never ran. The error names the limit: `ConcurrentInvocationLimitExceeded` is the account's, `ReservedFunctionConcurrentInvocationLimitExceeded` is the function's own. [[l_api l_apigw a_rpthrottle l_async l_metrics]]"
      ],
      breaks: [
        "A reserved number that was set long ago is now too low. The function is throttled while the account has plenty left.",
        "A slow database makes each call longer, so concurrency climbs with the same traffic. Then come the throttles.",
        "Reserved concurrency of 0 stops the function completely. It's handy in an emergency and easy to forget. [[l_reserved]]"
      ],
      checks: ["ConcurrentExecutions (Maximum) next to Throttles.", "`aws lambda get-function-concurrency --function-name <name>`"],
      q: "Traffic didn't change, but the function is suddenly throttled. How can that be?",
      a: "Concurrency depends on two things: how many calls come in, and how long each one takes. If the calls get slower, more of them overlap, and you hit the limit with the same traffic. Take 100 calls a second at 1 second each. That's 100 at once. If the database slows down and each call takes 10 seconds, it's 1,000 at once, and that's the default limit for the whole account. So I'd put Duration and ConcurrentExecutions on one graph. If Duration rose first, the real problem is downstream, and raising the limit would push even more load on a struggling database. I'd also check if another function is using up the shared limit, and if someone set a reserved number.",
      basis: "know",
      short: "Concurrency is how many calls run at the same moment: calls per second times seconds per call. By default an account gets 1,000 per Region, shared by all functions. So the same traffic can be throttled when calls get slower. 100 calls a second at 1 second each is 100 at once. At 10 seconds each it's 1,000. I'd graph Duration with ConcurrentExecutions to see which rose first.",
      points: [
        "Concurrency is calls per second times seconds per call",
        "Default 1,000 per Region, shared by all functions",
        "Slower calls raise concurrency with the same traffic",
        "Reserved is a share and a ceiling, provisioned keeps copies warm",
        "Reserved concurrency of 0 stops the function"
      ],
      next: [
        { q: "Reserved or provisioned concurrency?",
          a: "Reserved is a guaranteed share and also a ceiling, and it's free. Provisioned keeps environments warm and costs money. [[l_reserved l_prov]]" },
        { q: "How fast can one function grow?", a: "By 1,000 more environments every 10 seconds, up to the account's limit. [[l_scale]]" },
        { q: "Why might you lower the limit on purpose?", a: "To protect a database behind it. A queue in front keeps the rest until it's their turn." }
      ] },
    { id: "lam-perm", group: "lambda", imp: "more", title: "Who may call a Lambda function, and what it may do",
      terms: ["lambda-execution-role", "resource-policy", "iam-role", "iam-policy", "api-gateway"],
      what: "The execution role says what your function may do, such as read a table. The resource-based policy says who may call your function, such as API Gateway or S3. [[l_role l_policy]]",
      why: "Many \"works in test, fails for real\" cases are permissions. Splitting them into these two sides tells you which policy to read first.",
      breaks: [
        "**The role is missing a right.** The function starts, then logs `AccessDenied` for one action.",
        "**The policy is missing a caller.** The function works when you test it, but API Gateway or S3 can't start it. [[l_invoke]]",
        "**No log at all.** The role may lack permission to write logs, which `AWSLambdaBasicExecutionRole` gives. [[l_exec]]"
      ],
      checks: [
        "Ask: did the function start? If yes, look at the role. If no, look at the policy.",
        "`aws lambda get-policy --function-name <name>` shows the function's own policy: which services and accounts may call it. In the same account, a caller's own IAM policy can allow it too."
      ],
      q: "A Lambda function works when you test it in the console, but not when API Gateway calls it. Why?",
      a: "When I test it in the console, I'm the caller, with my own rights. When API Gateway calls it, API Gateway needs permission, and that's in the function's resource-based policy. So first I'd check if the function started at all. If there's still no log line for the call after some minutes, it probably never ran, and I'd look at that policy. It can be missing, or it can name a different API or route. If there is a log line, permission was fine and something else differs. Then I'd compare the event. The console's test event is often much simpler than the real one from API Gateway.",
      basis: "know",
      short: "There are two sides. The execution role says what the function may do, such as read a table. The resource-based policy says who may call it, such as API Gateway or S3. In the console test I'm the caller, with my own rights. When API Gateway calls, the function's policy must allow it. So I'd ask: did the function start? No log usually points to the policy. AccessDenied in the log points to the role.",
      points: [
        "Execution role: what the function may do",
        "Resource-based policy: who may call the function",
        "No log line usually points to the caller's permission",
        "AccessDenied in the log points to the role",
        "The role also needs permission to write logs"
      ],
      next: [
        { q: "How do you let API Gateway call the function?",
          a: "Add a statement to the function's resource-based policy, for example with `aws lambda add-permission`, with API Gateway as the principal. Limit it with `aws:SourceArn` to the API that should call it. [[l_policy]]" },
        { q: "Why does the execution role need a trust policy?",
          a: "The trust policy says who may take on the role. For an execution role it must trust `lambda.amazonaws.com`, or Lambda can't use it. [[l_role]]" },
        { q: "The function has no log at all. Is that a permission problem?",
          a: "Maybe either side. If the function never ran, look at the caller's permission. If it ran, its role may lack the right to write logs, which `AWSLambdaBasicExecutionRole` gives. [[l_role l_exec]]" }
      ],
      deep: [
        "**A caller asks to run the function.** Lambda checks the function's resource-based policy: is this principal, such as `s3.amazonaws.com` or another account, allowed `lambda:InvokeFunction`? In the same account, the caller's own IAM policy can allow it too. [[l_policy]]",
        "**Conditions narrow it down.** `aws:SourceArn` and `aws:SourceAccount` limit a service to one bucket, one API or one account. [[l_policy]]",
        "**Lambda takes on the execution role.** When the function runs, Lambda assumes the role, which must trust `lambda.amazonaws.com`. Your code then has that role's rights, not the rights of whoever deployed it. [[l_role]]",
        "**The role decides each call the code makes.** Reading a table or writing logs needs a matching permission in the role. A missing one shows as `AccessDenied` in the function's log. [[l_role i_denied]]"
      ] },
    { id: "lam-vpc", group: "lambda", imp: "less", title: "Lambda inside a VPC",
      what: "A function can be connected to your VPC so it can reach private things like a database. Once connected, it follows that network's rules, so it loses internet access unless you give it a route out. [[l_vpc]]",
      why: "Calls that time out after a function joins a VPC mix Lambda and network routing in one case. A timeout with no reply is the clue that points at routes, not at code.",
      breaks: [
        "You connect the function to reach the database, and now its calls to an outside API time out. [[l_vpc]]",
        "You put it in a public subnet. That doesn't help. It needs a private subnet with a route to a NAT gateway. [[l_vpc]]",
        "One of its two subnets has no route to the NAT gateway. Then some calls can fail while others work. [[l_vpc]]",
        "The database's security group (its firewall) doesn't allow the function's security group. [[r_trouble]]",
        "The network ACL of the subnet does not allow ports 1024 to 65535 for the replies. The calls fail sometimes."
      ],
      checks: [
        "For each subnet of the function: route table, network ACL, NAT gateway. For the function and the database: security groups.",
        "A timeout means blocked or no route. \"Refused\" means it got there.",
        "The log shows `Task timed out after 3.01 seconds`. `aws lambda get-function-configuration --function-name my-function --query VpcConfig` lists the subnets. Then check the route table of every one. [[l_timeout aws-configuration-vpc]]"
      ],
      q: "After you connect a function to a VPC, calls to a payment provider time out. Why?",
      a: "Connecting a function to a VPC changes its way out. Before, Lambda gave it internet access. Now it uses the VPC's network, and it has no public address. So I'd check its subnets. It needs private subnets, and their route table has to send internet traffic to a NAT gateway. A public subnet isn't enough, and that surprises people. Then I'd check that the security group lets traffic out. If only some calls fail, I'd compare the subnets one by one, because copies of the function can sit in different ones. If the function only needs S3 or DynamoDB, a gateway endpoint is simpler, with no NAT.",
      basis: "know",
      short: "Connecting a function to a VPC lets it reach private things, but it then follows that network's rules and loses internet access. A public subnet doesn't help, because the function gets no public address. It needs private subnets whose route table sends internet traffic to a NAT gateway, and a security group that lets traffic out. If it only needs S3 or DynamoDB, a gateway endpoint works without NAT.",
      points: [
        "In a VPC, the function follows that network's rules",
        "A public subnet doesn't give it internet access",
        "Private subnets need a route to a NAT gateway",
        "The security group must allow outbound traffic",
        "A gateway endpoint reaches S3 and DynamoDB without NAT"
      ],
      deep: [
        "**Without a VPC setting, the function has internet access.** It runs in a network that Lambda manages, and that network can reach the internet. [[l_vpc]]",
        "**With a VPC setting, the function joins your network.** Lambda creates network interfaces in the subnets you pick, which needs permissions in the role, for example from `AWSLambdaVPCAccessExecutionRole`. The function can then reach only what those subnets can reach. [[l_vpc]]",
        "**A private subnet sends internet traffic to a NAT gateway.** Its route table points `0.0.0.0/0` at a NAT gateway. The NAT gateway sits in a public subnet, whose route goes to the internet gateway. [[l_vpc]]",
        "**IPv6 has its own path.** With dual-stack subnets, the private route table also needs `::/0` pointing at an egress-only internet gateway. [[l_vpc]]",
        "**No route means a timeout.** A blocked call gets no reply, so the code waits until `Task timed out`. AWS's own test does the same: call a public address and see if it returns 200 or times out. [[l_vpc]]",
        "Ask first why the function is in the VPC at all. If it needs nothing private, such as a database, take it out again. That is the simplest fix. [[aws-configuration-vpc]]",
        "Lambda creates a network interface, a Hyperplane ENI, for each combination of subnet and security group, and functions with the same combination share it. For a new function this can take several minutes. Until then it is Pending and cannot be called. [[aws-configuration-vpc]]",
        "For other AWS services, such as SQS, an interface endpoint is enough. No NAT gateway is needed."
      ],
      next: [
        { q: "Would a public subnet fix it?",
          a: "No. The function doesn't get a public address there. It needs a NAT gateway for the internet, or an endpoint for AWS services. [[l_vpc]]" },
        { q: "How do you prove that it's the network?",
          a: "Call something inside the VPC and something outside from the same function, each with a short timeout. One works and one doesn't." },
        { q: "The function worked for months, then one call failed after a quiet period. Why?", a: "After 14 days without a call, Lambda takes back the unused network interface and sets the function to Inactive. The next call fails, and the function is Pending until a new interface is ready, so the caller should retry. [[aws-configuration-vpc]]" },
        { q: "Which permissions does Lambda need to connect a function to a VPC?", a: "The function's role must be allowed to create, describe and delete network interfaces, for example `ec2:CreateNetworkInterface`. The AWS managed policy `AWSLambdaVPCAccessExecutionRole` has all of these rights. [[l_vpc]]" }
      ] },
    { id: "lam-async", group: "lambda", imp: "more", title: "Three ways to call it, and who retries",
      terms: ["async-invoke", "event-source-mapping", "dlq", "idempotent", "sqs-queue"],
      what: "A function can be called and waited for (synchronous), handed an event and left alone (asynchronous), or fed by Lambda itself from a queue or stream. The way it's called decides who retries when it fails. [[l_retries]] Sources: [[l_retries l_async l_sqs]]",
      why: "\"Some files were never processed and nobody saw an error\" is an async case, and the answer depends on who was supposed to retry. Knowing the ways a function is called tells you where a lost event went.",
      table: { head: ["Way", "Examples", "When it fails"],
        rows: [
          ["Wait for the answer", "API Gateway, a direct SDK call", "Lambda doesn't retry. The caller decides"],
          ["Hand over the event", "S3, SNS, EventBridge (AWS's event service)", "Lambda tries 2 more times, then drops it unless you saved it"],
          ["Queue", "SQS", "The message comes back after the visibility timeout"],
          ["Stream", "Kinesis, DynamoDB Streams", "The batch is retried and blocks the ones behind it"]
        ] },
      more: [
        "**The waits.** If the code fails, Lambda tries again after about one minute, and then after two more minutes. [[l_async]]"
      ],
      breaks: [
        "Nobody notices that async events were dropped, because the caller got a 202. [[l_api]]",
        "An event arrives twice, even with no error. Lambda says this can happen. [[l_async]]"
      ],
      checks: [
        "First ask what calls the function. Then you know where a failed event went.",
        "`aws lambda get-function-event-invoke-config --function-name <name>` shows the retry settings and the destination, if someone set them.",
        "AsyncEventsReceived shows that the events arrived, AsyncEventAge how long they waited, and AsyncEventsDropped how many were thrown away. [[l_metrics]]"
      ],
      q: "Files uploaded to S3 trigger a function. A few files were never processed, and nobody saw an error. What happened?",
      a: "S3 hands the event over and doesn't wait, so no one was watching when it failed. Lambda tried again twice. After that, with no failure destination, it dropped the event. I'd check the AsyncEventsDropped and Errors metrics for that time. Then I'd find the failed calls in the log and see what those files have in common. Size and file names with odd characters are the first things I'd look at. To recover, I'd list the files in the bucket, compare them with what was processed, and send the missing ones again. That's safe only if the function can handle the same file twice. To prevent it, add a destination for failures and an alarm on it. And I'd count what went in and what came out, because quiet doesn't mean complete.",
      basis: "know",
      short: "S3 hands the event over and doesn't wait, so nobody saw the failure. Lambda tried twice more, then dropped the event, because no failure destination or dead-letter queue kept it. I'd check AsyncEventsDropped and Errors for that time, and look for what those files share, such as size or odd names. Then I'd send the missing files again, if the function can safely run twice, and add a failure destination with an alarm.",
      points: [
        "S3 hands over the event and doesn't wait",
        "Lambda tries twice more, then drops it unless saved",
        "Checks AsyncEventsDropped and what the failed files share",
        "Resends missing files only if running twice is safe",
        "Adds a failure destination and an alarm"
      ],
      next: [
        { q: "How many times does Lambda try an async event?",
          a: "If the code fails, three times in all: the first try and two more. If there's no free capacity, it keeps trying for up to 6 hours. Then the event is dropped, unless you set a dead-letter queue or a failure destination. [[l_async l_dlq]]" },
        { q: "Why must the function be safe to run twice?",
          a: "Because retries are normal, and even a good event can arrive more than once. [[l_async]]" }
      ] },
    { id: "lam-pack", group: "lambda", imp: "more", title: "Works on the laptop, fails in Lambda",
      terms: ["handler", "lambda-layer", "container-image", "execution-environment"],
      what: "Lambda runs your code on Amazon Linux, with only the files you packed, the built-in runtime and any layers. Code that leans on something from your laptop, such as a library, a folder or a chip type, fails there. [[lam_pypkg lam_tdeploy]]",
      why: "A packaging error stops every call, so the customer reports it as an outage. The error text points straight at the cause if you know how Lambda loads code.",
      breaks: [
        "**`Runtime.ImportModuleError`.** A library isn't in the package or sits in the wrong folder, or the handler setting names a file that isn't there. [[lam_tdeploy]]",
        "**\"Handler 'x' missing on module 'y'\".** The file loads, but the function that the handler setting names isn't in it. [[lam_tdeploy]]",
        "**A library with compiled parts was built for another system.** A Mac build doesn't run on Linux, and an x86_64 build doesn't run on arm64. [[lam_pypkg]]",
        "**The layer is there, but the code can't find it.** Lambda unpacks layers into `/opt`, and each language looks only in set folders. [[lam_layers]]",
        "**It worked with your own access.** On your laptop the code used your permissions. In Lambda it uses the function's role. [[l_role]]",
        "**It writes a file next to the code.** Only `/tmp` can be written to, unless you connect a file system such as EFS. [[l_env l_fs]]"
      ],
      checks: [
        "Read the first log line of a failed call. An import error means that the handler never ran.",
        "`unzip -Z1 function.zip | cut -d/ -f1 | sort -u` lists the top level only. The handler file and the library's folder must both be there.",
        "`aws lambda get-function-configuration --function-name NAME --query \"[Runtime,Handler,Architectures,Layers]\"`",
        "Build the package for Linux and for the same chip, or build and test inside AWS's Lambda container image. [[lam_pypkg]]"
      ],
      q: "The function works on the developer's laptop. In Lambda, every call fails with an import error. Why?",
      a: "Every call fails, and with an import error. So the handler never ran. Lambda was still loading the file. The library isn't there, or it's there and can't load. I'd check three things in order. Is the library in the package at all? Is it in the folder where Lambda looks, or in a layer with the right folder name? And was it built for Linux and for the same chip type as the function? The third one catches people with newer Macs, because their libraries are built for a different system. The lasting fix is to build in the same environment that runs the code, in the pipeline and not on a laptop. Lambda accepts container images too. I'd offer that to a team that already uses Docker, because then what they test and what they ship are the same image.",
      basis: "know",
      short: "An import error on every call means the handler never ran: Lambda couldn't load the file. I'd check three things. Is the library in the package at all, at the root? Is it in a folder Lambda searches, or in a layer with the right folder name? And was it built for Linux and the function's chip type, x86_64 or arm64? The lasting fix is to build in the same environment that runs the code.",
      points: [
        "An import error means the handler never ran",
        "Handler file and libraries sit at the root of the .zip",
        "Layers unpack into /opt, in set folders",
        "Compiled libraries must match Linux and the chip type",
        "Build in the pipeline, or ship a container image"
      ],
      deep: [
        "**Lambda unpacks your .zip into `/var/task`.** For Python, that folder comes first in the search path, so the handler file and the libraries must sit at the root of the .zip. [[lam_pypkg]]",
        "**Layers unpack into `/opt`.** Each runtime searches set folders there, for Python `/opt/python`. A function can use up to 5 layers, and only with a .zip package. [[lam_layers lam_pypkg]]",
        "**The handler setting names a file and a function.** `lambda_function.lambda_handler` means the function `lambda_handler` in `lambda_function.py`. A missing file gives `Runtime.ImportModuleError`, and a wrong function name gives \"Handler 'x' missing on module 'y'\". [[lam_pypkg lam_tdeploy]]",
        "**Compiled parts must match the system.** Libraries with C code come as wheels, ready-built files for one system and chip. Install the Linux wheel for the function's architecture, for example with `pip install --platform manylinux_2_28_x86_64 --only-binary=:all: --target=package NAME` for Python 3.12 and later. For arm64, the platform is `manylinux_2_28_aarch64`. [[lam_pypkg]]"
      ],
      next: [
        { q: "The import works, but the first call is very slow. Why?",
          a: "A big package takes longer to load, and that's part of the cold start. Remove unused libraries, or load them only when they're needed. [[l_best]]" },
        { q: "When would you use a layer?",
          a: "When several functions share the same library. A function can use up to 5, and layers work only with .zip packages, not with container images. [[lam_layers]]" },
        { q: "How do you undo a bad release of a function?",
          a: "Publish versions and let callers use an alias. Then the undo is moving the alias back to the last good version. [[l_alias]]" }
      ] },
    { id: "lam-url", group: "lambda", imp: "less", title: "Function URLs and private backends",
      what: "A function URL gives one Lambda function its own web address, without API Gateway. API Gateway adds what a real product often needs: many routes, more ways to sign in and, with a REST API, limits per customer and request checks. [[lam_urls cf_lwa a_types]]",
      why: "Customers ask which front door to use, and a wrong choice shows up later as missing limits or an open address that nobody watched. Function URLs also have their own 403 and 429 cases.",
      breaks: [
        "**403 on a new function URL.** Since October 2025 a caller needs two permissions, `lambda:InvokeFunctionUrl` and `lambda:InvokeFunction`. Even with sign-in set to `NONE`, a policy must allow public access. [[lam_urlauth]]",
        "**429.** The function reached its reserved concurrency, or the account reached its limit: 1,000 calls at once by default. [[lam_urls cf_lwa]]",
        "**It can't be reached from a private network.** Function URLs are public only. They don't support PrivateLink. [[lam_urls]]",
        "**API Gateway can't reach a private service.** It needs a VPC link, which connects the API to a load balancer inside your network. [[apigw_priv]]"
      ],
      checks: [
        "`aws lambda get-function-url-config --function-name NAME` shows the address and the sign-in type.",
        "`aws lambda get-policy --function-name NAME` shows the function's own policy. A caller in the same account can also be allowed by their own IAM policy. [[lam_urlauth]]",
        "For a VPC link: is the load balancer's target healthy, and does its security group let the link in?"
      ],
      q: "A customer asks: do I need API Gateway, or is a function URL enough?",
      a: "I'd ask what stands between the internet and the code. If it's one function, called by one partner, with IAM sign-in or a public webhook, a function URL is simple and cheap. I'd pick API Gateway as soon as they need limits per customer, API keys, checks on the request, many routes, or a private API. For all of that it has to be a REST API, because the cheaper HTTP API has only the routes. Those things are hard to add by hand, and people usually need them later. One warning I'd give: a function URL is public. If the sign-in type is NONE, anyone who finds it can call it, and the customer pays for every call. So I'd set a reserved concurrency as a ceiling. So the real question is who should do the work of sign-in, limits and checks: your own code, or API Gateway.",
      basis: "know",
      short: "A function URL gives one function its own HTTPS address, with no API Gateway in between. It's simple and cheap for one function, a webhook, or a partner with IAM sign-in. I'd pick API Gateway when the customer needs many routes, API keys, limits per customer, request checks or a private API. And a function URL is public: with auth type NONE anyone can call it, so set reserved concurrency as a ceiling.",
      points: [
        "A function URL is one public HTTPS address for one function",
        "The auth type is AWS_IAM or NONE",
        "NONE still needs a policy that allows public access",
        "API Gateway for routes, keys, client limits and private APIs",
        "Reserved concurrency caps the load and the cost"
      ],
      deep: [
        "**Lambda gives the function a fixed address.** It looks like `https://URL_ID.lambda-url.REGION.on.aws` and never changes. If you delete the URL and create a new one, the address is different. [[lam_urls]]",
        "**It points to `$LATEST` or to an alias.** You can't attach it to a numbered version, so use an alias to control which code answers. [[lam_urls]]",
        "**Each request needs permission.** For URLs created since October 2025, that means both `lambda:InvokeFunctionUrl` and `lambda:InvokeFunction`. With `AWS_IAM`, IAM checks who is calling. In the same account, the caller's own IAM policy or the function's policy is enough. With `NONE`, the function's policy must still allow public access. [[lam_urlauth]]",
        "**CORS is set on the URL, the limit on the function.** Lambda can add the CORS headers itself. The function's reserved concurrency caps the calls, and setting it to 0 turns the URL off with 429s. [[lam_urls]]",
        "**It's reachable only from the public internet.** Function URLs don't support PrivateLink. [[lam_urls]]"
      ],
      next: [
        { q: "How does API Gateway talk to a service with no public address?",
          a: "Through a VPC link to a load balancer in the VPC. If calls time out, check the target's health and the security groups on that path. [[apigw_priv]]" },
        { q: "Is there a third way?",
          a: "Yes, since October 2026: a Web Function runs a whole web app, with its own address and a rate limit. [[l_webfn]]" }
      ] },
    { id: "lam-web", group: "lambda", imp: "less", title: "Lambda Web Functions: a whole web app on Lambda",
      what: "Since October 2026, Lambda can run a normal web server, such as an Express app, behind its own HTTPS address. The documentation now calls the older kind, where your code gets one event at a time, an Event Function. [[l_webfn l_rel]] The table shows the limits as of December 2026.",
      why: "It's new in October 2026, so most prep material is older than it. Its errors look different from an Event Function's, and its reply headers point to the cause.",
      table: { head: ["Question", "Event Function", "Web Function"],
        rows: [
          ["What is your code?", "A handler that gets one event", "A web app that answers requests"],
          ["How many calls share one copy?", "One, if it runs on demand", "64 at most, or 128 if you raise it [[wf_core]]"],
          [
            "How long may a call take?",
            "3 seconds, or 30 minutes if you raise it [[l_timeout]]",
            "30 seconds, or 15 minutes if you raise it [[wf_core]]"
          ],
          ["What is it for?", "Queue messages, uploads, schedules", "Web pages and APIs [[l_webfn]]"],
          ["Which languages?", "All that Lambda supports", "Node.js. Python is still a preview, so not for production [[wf_run wf_py]]"]
        ] },
      breaks: [
        "**502 on the first request.** The app listens on `localhost` or on the wrong port. It must use the address that Lambda puts in `AWS_LAMBDA_HTTP_ENDPOINT`. [[wf_trouble]]",
        "**Everything says Active, but no page loads.** Lambda doesn't check that the app starts. Send a test request after each release. [[wf_core]]",
        "**404 through CloudFront, fine without it.** CloudFront passed on the visitor's `Host` header, and Lambda finds the app by that header. [[wf_trouble]]",
        "**One user sees another user's data.** Many requests share one copy, so they share its global variables too. [[wf_best]]",
        "**A CORS error.** Lambda adds no CORS headers here. The app has to send them. [[wf_net]]"
      ],
      checks: [
        "`curl -i https://ADDRESS/path`, then read the header `lambda-web-error-type`. `Platform.` points to Lambda and its limits, `Runtime.` and `Application.` to the app. A 403 without that header is either the app's own answer or a refused sign-in: the call wasn't signed, its signature is wrong, or the caller lacks permission. [[wf_trouble]]",
        "The header `lambda-web-logstream` names the log to open. [[wf_trouble]]",
        "A 429 has several causes: the rate, the number of copies, or the account. The header `lambda-web-error-type` tells you which one. [[wf_trouble]]"
      ],
      q: "A customer runs a FastAPI app in a container, and it's idle at night. Could it run on Lambda?",
      a: "Yes, and there are two ways. The new one is a Lambda Web Function. It runs a normal web app and goes down to zero when nobody uses it. FastAPI works there, but the code goes up as a .zip file, not as a container. And in December 2026 Python is still a preview, which AWS says isn't for production. For a Node.js app I'd suggest it today. So for this customer I'd take the older way: the same container on an ordinary function, with a small adapter from AWS in front of the app. Before any move I'd ask three things. Does the app keep something in memory between requests? Copies come and go, so that has to move to a database. Does any request run for many minutes? And can the database handle many copies that all open connections? If you haven't used Web Functions or the adapter, say so, and offer the next step: a small test that measures the first call after a quiet hour.",
      basis: "know",
      short: "Yes, in two ways. A Web Function runs a normal web app and goes down to zero when nobody uses it. But it takes a .zip, not a container, and in December 2026 Python is only a preview. So I'd run the container on an ordinary function, with AWS's Lambda Web Adapter. First I'd ask about data kept in memory, requests that run for many minutes, and how many connections the database can take.",
      points: [
        "Yes: the same container, with the Lambda Web Adapter",
        "Web Functions: Node.js today, Python only in preview",
        "A Web Function takes a .zip, not a container",
        "Data kept in memory has to move to a database",
        "The database must handle many copies connecting"
      ],
      next: [
        { q: "How is this different from a function URL?",
          a: "A function URL gives an Event Function an address, and your code still gets one event per call. A Web Function runs the whole web app." },
        { q: "How do you add the customer's own domain and a firewall?",
          a: "With CloudFront in front, because the address itself supports neither. Then make sure that only CloudFront may call it. [[wf_net]]" },
        { q: "How do you undo a bad release?",
          a: "Each release is a fixed copy, called a revision. Send the traffic back to the one before. [[wf_core]]" },
        { q: "Where did you read about the adapter?",
          a: "On AWS's page for it. For new Node.js apps it now recommends Web Functions, and the adapter for other languages and for containers. [[lwa wf_run]]" }
      ] },
    { id: "lab", group: "lambda", imp: "more", title: "Build one function and break it",
      terms: ["function-url", "lambda-timeout", "lambda-concurrency", "throttling", "http-429", "cors"],
      what: "A tiny function with its own web address lets you see most Lambda failures with your own eyes. You need an AWS account and a browser, and you delete everything at the end. [[l_start]] Then open Configuration, Function URL, and create one with the auth type NONE. That makes the address public, so nobody needs to sign in. [[lam_urls]] After the 429 row, remove the limit. Before the CORS row, set the auth type back to NONE. Then turn on CORS in the settings of the address, and try `fetch` again.",
      why: "The interview evidence names knowing a service only by its name as a reason for rejection, and one real thing you broke and fixed as a help. One support posting also lists Lambda as preferred.",
      table: { head: ["Do this", "What you should see", "What it teaches"],
        rows: [
          ["Open the address twice", "The first REPORT line has an `Init Duration`. The second doesn't [[l_env]]", "A cold start"],
          [
            "Add `?mode=slow`",
            "An error after 3 seconds, and `Task timed out` or `Status: timeout` in the log [[l_timeout l_env]]",
            "The default timeout is short"
          ],
          ["Add `?mode=crash`", "The caller gets an error without a reason. The log has the trace [[lam_url_mon]]", "The caller never sees why"],
          ["Add `?mode=memory`", "The function is killed, and `Max Memory Used` reaches the memory size [[l_logs]]", "Memory is a wall"],
          [
            "Add `?mode=s3`",
            "`AccessDenied` for `s3:ListAllMyBuckets`. If it times out, set the timeout to 10 seconds [[i_denied l_role]]",
            "The role decides, not the code"
          ],
          ["Set reserved concurrency to 0", "A 429, and no new log line [[lam_urls]]", "A refused call never runs"],
          ["Change the auth type to AWS_IAM", "A 403, and no new log line [[lam_urlauth]]", "Refused at the door"],
          [
            "Open `https://example.com` and run `fetch(\"ADDRESS\")` in its Console",
            "A CORS error in the browser, and a normal call in the log [[w_cors]]",
            "The browser hid the reply"
          ]
        ] },
      ex: { label: "Lambda console: Event Functions, Create Event Function, Python. Paste this, choose Deploy",
        code: "import json, time, boto3\n\ndef lambda_handler(event, context):\n    mode = (event.get(\"queryStringParameters\") or {}).get(\"mode\", \"ok\")\n    print(\"mode:\", mode)\n    if mode == \"slow\":\n        time.sleep(20)\n    if mode == \"crash\":\n        raise ValueError(\"the price arrived as text\")\n    if mode == \"memory\":\n        big = bytearray(300 * 1024 * 1024)\n    if mode == \"s3\":\n        boto3.client(\"s3\").list_buckets()\n    return {\"statusCode\": 200,\n            \"headers\": {\"Content-Type\": \"application/json\"},\n            \"body\": json.dumps({\"ok\": True, \"mode\": mode})}" },
      breaks: [
        "**Leaving the address open.** With auth type NONE, anyone who finds the URL can call it until you delete the function. [[lam_urls]]",
        "**Reading only the caller's side.** A crash shows the caller an error without a reason, and the metric `Url5xxCount` only counts it. The trace is in the log. [[lam_url_mon]]",
        "**Taking an empty log for \"nothing happened\".** A 429 or a 403 refused the call before the code ran, so only the caller and the metrics show it: Throttles for the 429, `Url4xxCount` for both. [[l_metrics lam_url_mon lam_urlauth]]",
        "**Testing CORS with curl.** curl ignores CORS, so the error shows only when a page in a browser calls the address. [[w_cors]]"
      ],
      checks: [
        "After each call, open Monitor, View CloudWatch logs, and read the last lines.",
        "In the Monitor tab, watch Errors, Throttles and Duration. Which one moved, and which one didn't?",
        "Say out loud what the caller saw and what the log said. They're often two different stories.",
        "Clean up: delete the function, its log group and its role. Until then the address is open to everybody."
      ],
      q: "Tell me about your experience with Lambda.",
      a: "My production experience is with other ways to run a service, and I'd rather say that first. So for this job I built a small function, gave it an address, and broke it on purpose, one failure at a time. When it ran too long, the log said \"Task timed out\". When I set its concurrency to zero, the caller got a 429, and there was no new log line at all, because the code never started. That was the best lesson: an empty log doesn't mean that nothing happened. It means that I have to look one layer up. What I bring is the way I debug. I start from one exact call, I compare a good one with a bad one, and I change one thing at a time. The service is new to me. The method isn't.",
      basis: "sample",
      short: "If my Lambda experience is a lab, I say so first. Then I give proof: I built a small function with an address and broke it one way at a time. A slow call hit the 3-second timeout. Reserved concurrency of 0 gave the caller a 429 and left no log line, because the code never ran. So an empty log means look one layer up. The service may be new. My method isn't.",
      points: [
        "Says honestly where the experience comes from",
        "Names concrete failures and the sign of each",
        "An empty log means look one layer up",
        "Separates what the caller saw from what the log said",
        "Ends on the debugging method, not the service"
      ],
      next: [
        { q: "What would you add before real users come?",
          a: "Sign-in on the address, an alarm on Errors and Throttles, a ceiling on concurrency, and releases by version and alias." },
        { q: "How would you find the slow start in the log?",
          a: "Only a cold start has an `Init Duration` in its REPORT line. I'd count those lines and compare them with the slow calls. [[l_env]]" },
        { q: "Why is there no log line for the 429?",
          a: "Lambda refused the call before my code ran, so there was nothing to log. It shows in the Throttles metric. [[l_metrics]]" }
      ] },
    { id: "cog-pools", group: "signin", imp: "more", title: "User pools and identity pools",
      terms: ["cognito-pools", "access-token", "iam-role", "api-authorizer", "s3-access-denied"],
      what: "A user pool is a list of users with a sign-in service that gives out tokens. An identity pool takes a token and gives back temporary AWS credentials, so an app can call something like S3 directly. [[c_what]]",
      why: "Mobile apps that call AWS directly use both pools, and an error can come from either. Knowing which one failed tells you whether to read sign-in settings or an IAM role.",
      table: { head: ["The app needs to", "Use"],
        rows: [
          ["Sign users in and call your own API", "A user pool"],
          ["Upload to S3 straight from the phone", "A user pool, then an identity pool"],
          ["Let guests use AWS without signing in", "An identity pool with guest access turned on"]
        ] },
      breaks: [
        "\"Invalid identity pool configuration. Check assigned IAM roles for this pool.\" No role is set, or the role doesn't trust the identity pool. [[c_trouble]]",
        "\"Token is not from a supported provider of this identity pool.\" The user pool, or this app client in it, isn't registered there. [[c_trouble]]",
        "Sign-in works, then S3 says `AccessDenied`. The role for signed-in users lacks that right."
      ],
      checks: ["Which step failed: getting the token, or swapping it for AWS credentials? The error's wording tells you."],
      q: "What's the difference between a user pool and an identity pool?",
      a: "A user pool answers \"who are you?\" It stores the users, handles sign-in and gives the app tokens. An identity pool answers \"what can you touch in AWS?\" It takes a token and gives back temporary AWS credentials tied to a role. If the app only calls my API, I need just the user pool, because API Gateway can check its token. If the app talks to an AWS service directly, like uploading a photo to S3, I need the identity pool as well. It matters when something breaks. If the user can't sign in, I look at the user pool. If they're signed in and S3 says access denied, I look at the identity pool's role.",
      basis: "know",
      short: "A user pool answers \"who are you?\" It stores users, handles sign-in and gives the app tokens. An identity pool answers \"what can you touch in AWS?\" It swaps a token for temporary AWS credentials tied to an IAM role. An app that only calls its own API needs a user pool. An app that uploads straight to S3 needs both. Sign-in fails: user pool. AccessDenied after sign-in: the identity pool's role.",
      points: [
        "User pool: users, sign-in and tokens",
        "Identity pool: a token swapped for temporary AWS credentials",
        "Calling only your own API needs just a user pool",
        "Direct AWS calls, such as S3 uploads, need both",
        "AccessDenied after sign-in points to the role"
      ],
      next: [
        { q: "Can guests use AWS without signing in?",
          a: "Yes, if the identity pool allows unauthenticated identities. They get limited-access credentials, so give guests only what they truly need. [[c_what]]" },
        { q: "How does an identity pool choose the role?",
          a: "It can use a default role, a role picked by rules on the user's claims, or a role from the user's group in the user pool. It can also turn claims into session tags for attribute-based access control. [[c_what]]" },
        { q: "Does an identity pool need a user pool?",
          a: "No. It can take tokens straight from providers such as Google or Apple, or from a SAML or OIDC provider. [[c_what]]" },
        { q: "The upload to S3 gets AccessDenied, but the sign-in works. Which role, and what must it say?", a: "First, which role the identity pool gave: the one for signed-in users or the one for guests. Its trust policy must trust `cognito-identity.amazonaws.com`, with conditions on `aud` (the ID of the identity pool) and `amr` (signed in or guest). Its permissions must allow `s3:PutObject` on the right bucket and path. [[aws-iam-roles]]" }
      ] },
    { id: "cog-tokens", group: "signin", imp: "more", title: "The three tokens",
      terms: ["access-token", "refresh-token", "jwt", "claim", "token-scope", "api-authorizer"],
      what: "After sign-in, Cognito gives an ID token (who the user is), an access token (what the user may do) and a refresh token (used to get new ones). The refresh token lasts 30 days by default, and the other two are short-lived. [[c_id c_access c_refresh]]",
      why: "\"Cognito gave me a token and the API refuses it\" is a typical sign-in case. Decoding the token and comparing its claims settles it without guessing.",
      breaks: [
        "The app sends the wrong one. See the rule under authorizers.",
        "The refresh token expired or was revoked, so the user must sign in again. [[c_refresh]]",
        "The API checks `aud`, but Cognito's access token normally has `client_id` and no `aud`. [[c_verify]]",
        "The API is set to a different user pool, so `iss` doesn't match."
      ],
      checks: [
        "Decode the token and read `token_use`. It says `id` or `access`. [[c_verify]]",
        "The keys to check the signature are at `https://cognito-idp.<region>.amazonaws.com/<userPoolId>/.well-known/jwks.json`. [[c_verify]]"
      ],
      q: "API Gateway rejects a token that Cognito just issued. How is that possible?",
      a: "The token can be perfectly good and still be the wrong one for that API. First I'd decode it and read `token_use`. With a Cognito authorizer on a REST API, a method without scopes wants the ID token. If the method has scopes, it wants the access token. Sending the other one gives a 401. Next I'd compare `iss`, the issuer. If the API points to the test user pool and the token comes from production, they don't match. Then the expiry time, and the scope. I'd test with the authorizer's test button in the console, which takes an ID token. If that passes, the authorizer is fine, and I'd look at what the app really sends. A wrong header name or a doubled \"Bearer\" in front of the token is worth checking. The method is the same as for any token: decode it, then compare each claim with what the API expects.",
      basis: "know",
      short: "The token can be valid and still be the wrong one. I'd decode it and read token_use. A Cognito authorizer on a REST API wants an ID token when the method has no scopes, and an access token when it has scopes. Then I'd compare iss with the user pool the API trusts, then the expiry and the scope. Last, I'd check what the app sends: the header name, and no doubled Bearer.",
      points: [
        "Decodes the token and reads token_use",
        "No scopes: ID token. Scopes: access token",
        "Compares iss with the user pool the API trusts",
        "Checks the expiry and the scope",
        "Checks the header the app really sends"
      ],
      deep: [
        "**A token has three parts.** Header, payload and signature, joined by dots. The first two are base64url-encoded JSON, so anyone can read them. Only the signature proves that Cognito issued them. [[c_verify]]",
        "**The header names the key.** Its `kid` points to one key in the user pool's JWKS file, the list of public keys. Cognito signs ID tokens and access tokens with different keys. [[c_verify c_access]]",
        "**Check the signature, then the claims.** `exp` must be in the future. `iss` must be your user pool. An ID token's `aud`, or an access token's `client_id`, must be your app client. `token_use` must be the type you accept. [[c_verify]]",
        "**A valid token can still be revoked.** Signature and time checks run offline, so they can't see a revocation, for example after a sign-out. Keep access tokens short-lived. [[c_verify c_revoke]]",
        "**Lifetimes are set per app client.** An access token can last from 5 minutes to 1 day. A refresh token lasts 30 days by default. [[c_access c_refresh]]",
        "How long Cognito's refresh token lasts can be set from 60 minutes to 10 years. `RevokeToken` ends one refresh token and the access tokens that came from it. `GlobalSignOut` ends all tokens of a user, on every device. [[c_access c_refresh]]"
      ],
      next: [
        { q: "The user was removed from a group, but still has access. Why?",
          a: "The group is written inside the token. The old token keeps working until it expires, even after a new sign-in, because the API only checks the signature and the time. So keep its lifetime short. [[c_revoke]]" },
        { q: "Which claim shows the token's type?", a: "`token_use`: `id` or `access`. An API that expects one refuses the other. [[c_verify]]" }
      ] },
    { id: "cog-login", group: "signin", imp: "more", title: "The login page and common sign-in errors",
      terms: ["managed-login", "callback-url", "authorization-code-grant", "cognito-trigger", "devtools"],
      what: "Cognito can host the sign-in page for you, and it's now called managed login (the older one is the hosted UI). Your app sends users there, and they come back to your callback URL with a code or an error. [[c_login]] All of these are on Cognito's troubleshooting page. [[c_trouble]]",
      why: "A total sign-in outage locks out every user at once, so it's urgent. Knowing the common error names takes you from the symptom to the setting quickly.",
      table: { head: ["What you see", "What it means"],
        rows: [
          ["`redirect_mismatch`", "The callback URL isn't on the app client's list exactly"],
          ["`UserNotConfirmedException`", "The user never entered the confirmation code"],
          ["`NEW_PASSWORD_REQUIRED`", "An admin made the user, who must set a new password"],
          ["\"SECRET_HASH was not received\"", "The app client has a secret, but the app didn't send it. Browser and mobile apps shouldn't have one"],
          ["\"USER_PASSWORD_AUTH flow not enabled\"", "That way of signing in is turned off for this app client"],
          ["\"Attempt limit exceeded\"", "Too many tries. Wait"]
        ] },
      more: [
        "With Cognito, the address for swapping the code is `/oauth2/token`. The app posts the code there with the same callback URL as before, and gets the ID, access and refresh tokens. [[c_token]]"
      ],
      breaks: [
        "Codes don't arrive. The email went to spam, the daily email limit was hit, or SMS is still in the sandbox, a test mode that only sends to approved numbers. [[c_trouble]]",
        "A Lambda trigger, your code that runs during sign-in, takes longer than 5 seconds. Sign-in fails for everyone. [[c_trouble]]"
      ],
      checks: [
        "Read `error` and `error_description` in the callback address. A `redirect_mismatch` never gets that far. It shows on Cognito's own page. [[c_authz c_trouble]]",
        "If a trigger is attached, open that function's log."
      ],
      q: "Nobody can sign in since this morning. How do you start?",
      a: "Nobody at all means something shared broke, so I'd ask what changed this morning. A release, a new web address, a certificate, a setting in Cognito? Then I'd try to sign in myself, with the Network panel open and Preserve log ticked, and find the step that fails. If the login page shows `redirect_mismatch`, the app's address changed and isn't on the allowed list. If the password is accepted and then it fails, I'd look at any Lambda trigger, because Cognito gives it only 5 seconds. If a change caused it, I'd undo that first. People need to get back in before I write up the reason. While I work, I'd tell the customer what I know, what I'm checking and when they'll hear from me next. One question sorts these fast: is it one person, one group or everyone?",
      basis: "know",
      short: "Nobody at all means something shared broke, so I'd ask what changed this morning: a release, a new address, a certificate, a Cognito setting. Then I'd sign in myself with the Network panel open and Preserve log on, and find the step that fails. redirect_mismatch means the callback address isn't on the list. A failure after the password points to a Lambda trigger, which gets only 5 seconds. Undo the change first.",
      points: [
        "Asks what changed: release, address, certificate, setting",
        "Reproduces with the Network panel and Preserve log",
        "redirect_mismatch: the callback URL isn't exactly on the list",
        "A Lambda trigger has only 5 seconds",
        "Restores access first, then writes up the cause"
      ],
      next: [
        { q: "The token call returns `invalid_grant`. Why?",
          a: "The code was already used or doesn't exist, or the refresh token was revoked. A page that redeems the same code twice fails the second time. [[c_token]]" }
      ] },
    { id: "sso", group: "signin", imp: "more", title: "Single sign-on with SAML",
      terms: ["saml", "saml-assertion", "idp-web", "saml-metadata", "certificate"],
      what: "With SAML, a company's own sign-in system checks its staff and then sends your app a signed note that says who they are. In Cognito, your user pool is the app side, called the service provider, and the company's system is the identity provider. [[cog_saml cog_samlinit]]",
      why: "Business customers sign in through their own company's system, and a broken SAML link locks out a whole customer at once. Sign-in with SAML is one of the gaps the interview research added for this area.",
      table: { head: ["Name", "What it's for", "What it passes"],
        rows: [
          ["SAML", "Signing in with a company account", "A signed XML note, the assertion [[what_sso]]"],
          ["OpenID Connect", "Signing in, common in newer web and mobile apps", "A signed JSON token, the ID token [[j_oidc]]"],
          ["OAuth 2.0", "Letting an app call an API for a user. It isn't sign-in by itself", "An access token [[j_oauth]]"]
        ] },
      more: [
        "What the error text usually means. \"Invalid audience\": the two sides use different names for the app. \"Fingerprint\" or \"digest mismatch\": the certificate on file is old. \"NameID missing\" or \"already taken\": the app cannot match the user. \"Current time is earlier than NotBefore\": the clocks differ. A SAML note is valid only from `NotBefore` until `NotOnOrAfter`. [[gitlab-troubleshooting github-troubleshooting-identity-and-access-manag]]",
        "Ask the customer for the exact error with its time in UTC, who is affected, what changed, and a captured SAML response, sent in a safe way. \"Who is affected\" helps most: one user points to the mapping, one company to its connection, everyone to us.",
        "Details that explain odd cases. `RelayState` holds the page that the user wanted. `InResponseTo` points back to the app's own request. GitHub warns that a session of 5 minutes or less can send users round in a loop, and recommends at least 4 hours. The signing certificate of Entra ID lasts three years by default, with a warning by email 60, 30 and 7 days before the end. It is not the website's TLS certificate. [[learn-tutorial-manage-certificates-for-federated github-troubleshooting-identity-and-access-manag developer-saml]]"
      ],
      breaks: [
        "The two sides were set up with different names. The identity provider needs the address `https://DOMAIN/saml2/idpresponse` and the ID `urn:amazon:cognito:sp:POOL_ID`. [[cog_saml3p]]",
        "The company replaced its signing certificate. If Cognito reads the metadata from a web address, it keeps a copy for up to 6 hours, so publish the old and new certificates together during a change. If you uploaded a file, you must load the new one yourself. [[cog_samlknow]]",
        "The user's NameID changed, for example because it was an email address and the person got a new one. Cognito then treats them as a new user. [[cog_samlknow]]",
        "The user pool requires an attribute, such as email, and the note doesn't carry it. [[cog_samlknow]]",
        "One person can't get in: nobody gave them access to the app in the company's system."
      ],
      checks: [
        "Is it everyone from that company, or a few people? Everyone points to the certificate or the addresses. A few people point to access or attributes.",
        "Browser: Network panel with Preserve log on. Sign in, find the request with `SAMLResponse`, and decode it on your own computer with `base64 --decode`. Don't paste it into a website, because it holds sign-in data. [[iam_samlview]]",
        "In the decoded note, compare the audience, the destination, the NameID and the times with what your app expects."
      ],
      q: "Since this morning, nobody from one company can sign in with single sign-on. Other customers are fine. What do you check?",
      a: "Everyone from one company, all at once, and the others are fine. So our app works, and the link to that one company is broken. That usually means something they share, and the first thing I'd suspect is the signing certificate. I'd ask their admin one question: did you change anything in your sign-in system since yesterday? Then I'd get one failed sign-in and read the note their system sent. I'd compare the certificate, the address and the audience with what our side has on file. If the certificate is new, we load their new metadata, and people can sign in again. To stop it next time, I'd have them publish the old and the new certificate together for a while before the switch. The question I'd start with is always the same: is it one person, one group or everyone?",
      basis: "know",
      short: "Everyone from one company failing at once, while others are fine, means our app works and the link to that company broke. I'd suspect their signing certificate first, and ask their admin what changed. Then I'd capture one failed sign-in, decode the SAML response on my own computer, and compare the certificate, audience and address with ours. We load their new metadata. Next time, they publish old and new certificates together.",
      points: [
        "One company, all users: a shared link, likely the certificate",
        "Asks the company's admin what changed",
        "Decodes the SAML response locally, never on a website",
        "Compares audience, destination, NameID and times",
        "Publish old and new certificates together during a change"
      ],
      next: [
        { q: "Why does the app trust that note?",
          a: "It's signed with the company's private key, and the app checks it with the public certificate from the metadata. Change one letter and the check fails." },
        { q: "Should people start at your app or at their company's portal?",
          a: "At your app, if you can choose. AWS calls that the better security practice, because your side then knows that it asked for the sign-in. [[cog_samlinit]]" },
        { q: "Someone copies the note and sends it again. What happens?", a: "Cognito refuses a note that it has already seen. [[cog_samlknow]]" },
        { q: "How does SAML sign-in work, and how do you debug it?", a: "The company's identity provider, such as Okta or Entra ID, signs an XML message, the assertion, that says who the user is. The browser posts it to the app's address for this, the ACS URL. The app checks the signature with the certificate it has on file, checks that the message is meant for it and is still in its time window, and maps the NameID to a user. When it fails, I capture the response, decode it on my own machine, and compare audience, address, NameID, times and certificate with the app's settings." },
        { q: "One person can't sign in through single sign-on, and everyone else can. Where do you look?", a: "At this person, not at the connection. Are they assigned to the app? Did their email or name change? Does the NameID match exactly, upper and lower case too? Is it already linked to another account? [[gitlab-troubleshooting]]" },
        { q: "How does single sign-on to AWS accounts work?", a: "With IAM Identity Center, which was called AWS SSO before. People sign in once, in the AWS access portal, with their company account, for example from Okta or Entra ID. An admin gives a group access to an account with a permission set, which is a template of policies. Identity Center makes an IAM role from it in that account. Whoever opens the account gets temporary credentials for this role, for 1 hour by default and 12 at most. So nobody needs an IAM user with a long-lived key. If the role in an AccessDenied message starts with `AWSReservedSSO_`, I change the permission set, because Identity Center manages that role. [[idc_what idc_idp idc_sets idc_time idc_role]]" }
      ] }
  ]);
})();

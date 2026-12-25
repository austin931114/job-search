// Term cards, primary topic Web and mobile apps. A card marked local is underlined only inside this topic.
// Fields: id, term, topic, match (aliases), short, ex, vs, test, local, topics, roles, imp, from.
window.GLOSSARY = (window.GLOSSARY || []).concat([
 {
  "id": "origin-web",
  "term": "Origin (web)",
  "topic": "web",
  "match": [
   "same origin",
   "another origin",
   "other origins",
   "Origin (web)"
  ],
  "short": "The scheme, host and port of a page together, such as `https://app.example.com`. If any of the three differs, it's a different origin.",
  "ex": "`https://example.com` and `https://www.example.com` are two origins.",
  "vs": "A CloudFront origin is the server that CloudFront fetches files from. Same word, different idea.",
  "local": true,
  "topics": [
   "web"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "from": [
   "support-interview:origin-web"
  ]
 },
 {
  "id": "cors",
  "term": "CORS",
  "topic": "web",
  "match": [
   "CORS",
   "cross-origin resource sharing"
  ],
  "short": "Reply headers that tell a browser which other sites may read this reply. Only browsers enforce it.",
  "ex": "The page is on `app.example.com` and calls `api.example.com`. The API must answer with `Access-Control-Allow-Origin: https://app.example.com`.",
  "test": "\"It works in curl but not in the browser\" points here.",
  "topics": [
   "web"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "from": [
   "support-interview:cors"
  ]
 },
 {
  "id": "preflight",
  "term": "Preflight",
  "topic": "web",
  "match": [
   "preflight",
   "preflights"
  ],
  "short": "An OPTIONS request that the browser sends by itself before some calls to another site, to ask if the method and headers are allowed.",
  "ex": "A POST with a JSON body needs one. A plain GET usually doesn't.",
  "topics": [
   "web"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "from": [
   "support-interview:preflight"
  ]
 },
 {
  "id": "cookie",
  "term": "Cookie",
  "topic": "web",
  "match": [
   "cookie",
   "cookies"
  ],
  "short": "A small piece of text the server asks the browser to keep and send back with each request.",
  "vs": "A token is usually added by the app's own code. A cookie is sent by the browser without being asked.",
  "topics": [
   "web"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "from": [
   "support-interview:cookie"
  ]
 },
 {
  "id": "samesite",
  "term": "SameSite",
  "topic": "web",
  "match": [
   "SameSite"
  ],
  "short": "A cookie setting that says whether the cookie is sent when the request starts on another site: `Strict`, `Lax` or `None`.",
  "test": "A page embedded in another site loses the cookie with `Lax` or `Strict`. A sign-in that comes back by a normal redirect still works with `Lax`.",
  "topics": [
   "web"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "from": [
   "support-interview:samesite"
  ]
 },
 {
  "id": "session-web",
  "term": "Session (web)",
  "topic": "web",
  "match": [
   "session store",
   "session's ID",
   "Session (web)"
  ],
  "short": "The server's memory of a signed-in user. The browser usually holds only the session's ID, in a cookie.",
  "local": true,
  "topics": [
   "web",
   "design"
  ],
  "roles": [
   "support",
   "solutions"
  ],
  "imp": {
   "support": "more",
   "solutions": "less"
  },
  "from": [
   "support-interview:session-web"
  ]
 },
 {
  "id": "claim",
  "term": "Claim",
  "topic": "web",
  "match": [
   "claim",
   "claims"
  ],
  "short": "One fact inside a token, such as `exp` (when it ends) or `aud` (who it's for).",
  "local": true,
  "topics": [
   "web"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "less"
  },
  "from": [
   "support-interview:claim"
  ]
 },
 {
  "id": "pkce",
  "term": "PKCE",
  "topic": "web",
  "match": [
   "PKCE"
  ],
  "short": "A one-time secret that proves the app finishing a sign-in is the one that started it. Say \"pixy\". Browser and mobile apps use it, since they can't keep a fixed secret.",
  "local": true,
  "topics": [
   "web"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "less"
  },
  "from": [
   "support-interview:pkce"
  ]
 },
 {
  "id": "token-scope",
  "term": "Scope (token)",
  "topic": "web",
  "match": [
   "scope",
   "scopes"
  ],
  "short": "One named permission in an access token, such as `orders.read`.",
  "local": true,
  "topics": [
   "web"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "less"
  },
  "from": [
   "support-interview:token-scope"
  ]
 },
 {
  "id": "access-token",
  "term": "Access token and ID token",
  "topic": "web",
  "match": [
   "access token",
   "ID token",
   "access tokens",
   "ID tokens"
  ],
  "short": "The access token says what the user may do. The ID token says who the user is.",
  "test": "With a Cognito authorizer on a REST API, sending the wrong one gives a 401.",
  "local": true,
  "topics": [
   "web",
   "api",
   "websec",
   "itsupport",
   "design",
   "seloop",
   "industry"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "from": [
   "support-interview:access-token"
  ]
 },
 {
  "id": "cache-control",
  "term": "Cache-Control",
  "topic": "web",
  "match": [
   "Cache-Control"
  ],
  "short": "The reply header that says who may keep a copy and for how long.",
  "ex": "`no-cache` means \"check first\". `no-store` means \"don't keep it\".",
  "local": true,
  "topics": [
   "web"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "from": [
   "support-interview:cache-control"
  ]
 },
 {
  "id": "etag",
  "term": "ETag",
  "topic": "web",
  "match": [
   "ETag"
  ],
  "short": "A version tag for a file. The browser sends it back to ask \"has this changed?\" and gets a 304 if it hasn't.",
  "local": true,
  "topics": [
   "web"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "less"
  },
  "from": [
   "support-interview:etag"
  ]
 },
 {
  "id": "cdn",
  "term": "CDN",
  "topic": "web",
  "match": [
   "CDN"
  ],
  "short": "Content delivery network: servers in many places that keep copies of your files near users. CloudFront is AWS's CDN.",
  "topics": [
   "web",
   "design"
  ],
  "roles": [
   "support",
   "solutions"
  ],
  "imp": {
   "support": "more",
   "solutions": "less"
  },
  "from": [
   "support-interview:cdn"
  ]
 },
 {
  "id": "graphql",
  "term": "GraphQL",
  "topic": "web",
  "match": [
   "GraphQL"
  ],
  "short": "A way to ask an API for exactly the fields you need, with one address for everything. Errors come back inside the body.",
  "topics": [
   "web",
   "design"
  ],
  "roles": [
   "support",
   "solutions"
  ],
  "imp": {
   "support": "less",
   "solutions": "less"
  },
  "from": [
   "support-interview:graphql"
  ]
 },
 {
  "id": "websocket",
  "term": "WebSocket",
  "topic": "web",
  "match": [
   "WebSocket",
   "WebSockets"
  ],
  "short": "A connection that stays open so the app and the server can both send at any time.",
  "topics": [
   "web"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "less"
  },
  "from": [
   "support-interview:websocket"
  ]
 },
 {
  "id": "spa",
  "term": "Single-page app (SPA)",
  "topic": "web",
  "match": [
   "SPA",
   "single-page app",
   "single-page apps"
  ],
  "short": "A site that loads one HTML page and lets JavaScript draw every screen after that.",
  "test": "\"Refreshing a page gives 404\" is the classic problem.",
  "topics": [
   "web"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "from": [
   "support-interview:spa"
  ]
 },
 {
  "id": "ssr",
  "term": "Server-side rendering (SSR)",
  "topic": "web",
  "match": [
   "SSR",
   "server-side rendering"
  ],
  "short": "The server builds the HTML for each page before sending it. Next.js can do this.",
  "topics": [
   "web"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "from": [
   "support-interview:ssr"
  ]
 },
 {
  "id": "har",
  "term": "HAR file",
  "topic": "web",
  "match": [
   "HAR file",
   "HAR"
  ],
  "short": "A saved copy of the browser's Network list. It lets you study a customer's problem without seeing their screen. Treat it as private.",
  "topics": [
   "web"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "from": [
   "support-interview:har"
  ]
 },
 {
  "id": "api-stage",
  "term": "Stage (API Gateway)",
  "topic": "web",
  "match": [
   "Stage (API Gateway)",
   "stage name"
  ],
  "short": "A named, deployed copy of an API, such as `dev` or `prod`.",
  "local": true,
  "topics": [
   "web"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "from": [
   "support-interview:api-stage"
  ]
 },
 {
  "id": "api-authorizer",
  "term": "Authorizer",
  "topic": "web",
  "match": [
   "authorizer",
   "authorizers"
  ],
  "short": "The check in API Gateway that decides whether a caller may use a route. It can be IAM, Cognito, a JWT check or your own Lambda function.",
  "local": true,
  "topics": [
   "web"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "from": [
   "support-interview:api-authorizer"
  ]
 },
 {
  "id": "usage-plan",
  "term": "Usage plan and API key",
  "topic": "web",
  "match": [
   "usage plan",
   "usage plans",
   "API key",
   "API keys"
  ],
  "short": "An API key identifies a caller, and a usage plan sets that caller's rate and quota. HTTP APIs don't have them.",
  "local": true,
  "topics": [
   "web"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "from": [
   "support-interview:usage-plan"
  ]
 },
 {
  "id": "integration-latency",
  "term": "IntegrationLatency",
  "topic": "web",
  "match": [
   "IntegrationLatency"
  ],
  "short": "The part of an API call that was spent waiting for the backend. Latency is the whole call.",
  "local": true,
  "topics": [
   "web"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "from": [
   "support-interview:integration-latency"
  ]
 },
 {
  "id": "execution-environment",
  "term": "Execution environment",
  "topic": "web",
  "match": [
   "execution environment"
  ],
  "short": "One running copy of a Lambda function, with its own memory and `/tmp` folder. Lambda often uses it again for later calls, but doesn't promise to.",
  "local": true,
  "topics": [
   "web"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "from": [
   "support-interview:execution-environment"
  ]
 },
 {
  "id": "handler",
  "term": "Handler",
  "topic": "web",
  "match": [
   "handler"
  ],
  "short": "The function in your code that Lambda calls for each event. Code outside it runs once per copy.",
  "local": true,
  "topics": [
   "web"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "less"
  },
  "from": [
   "support-interview:handler"
  ]
 },
 {
  "id": "lambda-execution-role",
  "term": "Execution role",
  "topic": "web",
  "match": [
   "execution role"
  ],
  "short": "The IAM role that says what a Lambda function may do, such as read a table or write logs.",
  "vs": "The resource-based policy says who may call the function.",
  "local": true,
  "topics": [
   "web"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "from": [
   "support-interview:lambda-execution-role"
  ]
 },
 {
  "id": "resource-policy",
  "term": "Resource-based policy",
  "topic": "web",
  "match": [
   "resource-based policy",
   "bucket policy"
  ],
  "short": "A policy attached to the thing itself, such as a function, bucket or queue. It says who may use it.",
  "local": true,
  "topics": [
   "web"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "from": [
   "support-interview:resource-policy"
  ]
 },
 {
  "id": "report-line",
  "term": "REPORT line",
  "topic": "web",
  "match": [
   "REPORT line"
  ],
  "short": "The line Lambda writes at the end of every call, with the time and the memory used. A failed call can also show a status.",
  "local": true,
  "topics": [
   "web"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "from": [
   "support-interview:report-line"
  ]
 },
 {
  "id": "async-invoke",
  "term": "Async invocation",
  "topic": "web",
  "match": [
   "async",
   "asynchronous"
  ],
  "short": "The caller hands over the event and doesn't wait for the result. Lambda does the retries.",
  "local": true,
  "topics": [
   "web"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "from": [
   "support-interview:async-invoke"
  ]
 },
 {
  "id": "dlq",
  "term": "Dead-letter queue",
  "topic": "web",
  "match": [
   "dead-letter queue",
   "dead-letter queues",
   "DLQ"
  ],
  "short": "A queue that keeps events which failed too many times, so you can study them and send them again.",
  "topics": [
   "web",
   "design"
  ],
  "roles": [
   "support",
   "solutions"
  ],
  "imp": {
   "support": "more",
   "solutions": "more"
  },
  "from": [
   "support-interview:dlq"
  ]
 },
 {
  "id": "cognito-pools",
  "term": "User pool and identity pool",
  "topic": "web",
  "match": [
   "user pool",
   "identity pool",
   "user pools",
   "identity pools"
  ],
  "short": "In Cognito, a user pool signs people in and gives tokens. An identity pool swaps a token for temporary AWS credentials.",
  "topics": [
   "web",
   "design"
  ],
  "roles": [
   "support",
   "solutions"
  ],
  "imp": {
   "support": "more",
   "solutions": "less"
  },
  "from": [
   "support-interview:cognito-pools"
  ]
 },
 {
  "id": "managed-login",
  "term": "Managed login (hosted UI)",
  "topic": "web",
  "match": [
   "managed login",
   "hosted UI"
  ],
  "short": "The sign-in page that Cognito hosts for you. The hosted UI is its older version.",
  "local": true,
  "topics": [
   "web"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "less"
  },
  "from": [
   "support-interview:managed-login"
  ]
 },
 {
  "id": "callback-url",
  "term": "Callback URL",
  "topic": "web",
  "match": [
   "callback URL",
   "callback URLs"
  ],
  "short": "The address the sign-in page sends the user back to. It must match the allowed list exactly.",
  "local": true,
  "topics": [
   "web"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "from": [
   "support-interview:callback-url"
  ]
 },
 {
  "id": "cloudfront-behavior",
  "term": "Cache behavior",
  "topic": "web",
  "match": [
   "cache behavior",
   "cache behaviors"
  ],
  "short": "A CloudFront rule for a path, such as `/api/*`. It sets the origin, the caching and the allowed methods.",
  "local": true,
  "topics": [
   "web"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "from": [
   "support-interview:cloudfront-behavior"
  ]
 },
 {
  "id": "cache-key",
  "term": "Cache key",
  "topic": "web",
  "match": [
   "cache key"
  ],
  "short": "The parts of a request that CloudFront uses to decide if two requests are \"the same\". If something isn't in the key, everyone gets the same copy.",
  "local": true,
  "topics": [
   "web",
   "design"
  ],
  "roles": [
   "support",
   "solutions"
  ],
  "imp": {
   "support": "more",
   "solutions": "less"
  },
  "from": [
   "support-interview:cache-key"
  ]
 },
 {
  "id": "oac",
  "term": "Origin Access Control (OAC)",
  "topic": "web",
  "match": [
   "OAC",
   "Origin Access Control"
  ],
  "short": "The setting that lets CloudFront read a private S3 bucket, together with a bucket policy that names the distribution.",
  "topics": [
   "web"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "from": [
   "support-interview:oac"
  ]
 },
 {
  "id": "presigned-url",
  "term": "Presigned URL",
  "topic": "web",
  "match": [
   "presigned URL",
   "presigned URLs"
  ],
  "short": "A link that lets someone upload or download one S3 file without AWS keys. It works until it expires, as often as they like.",
  "topics": [
   "web"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "from": [
   "support-interview:presigned-url"
  ]
 },
 {
  "id": "multipart-upload",
  "term": "Multipart upload",
  "topic": "web",
  "match": [
   "multipart upload",
   "multipart"
  ],
  "short": "Sending a large file to S3 in parts. If one part fails, only that part is sent again.",
  "topics": [
   "web"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "from": [
   "support-interview:multipart-upload"
  ]
 },
 {
  "id": "amplify",
  "term": "AWS Amplify",
  "topic": "web",
  "match": [
   "Amplify"
  ],
  "short": "A service that builds a web app from Git and hosts it, with HTTPS and a CDN. It can also create a backend.",
  "topics": [
   "web"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "from": [
   "support-interview:amplify"
  ]
 },
 {
  "id": "web-waf",
  "term": "AWS WAF",
  "topic": "web",
  "match": [
   "WAF"
  ],
  "short": "A web firewall that checks requests against rules. By default, a blocked request gets a 403.",
  "topics": [
   "web"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "less"
  },
  "from": [
   "support-interview:web-waf"
  ]
 },
 {
  "id": "appsync-graphql",
  "term": "AppSync",
  "topic": "web",
  "match": [
   "AppSync"
  ],
  "short": "AWS's managed GraphQL service. A resolver fetches each field from a database or function.",
  "local": true,
  "topics": [
   "web"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "less"
  },
  "from": [
   "support-interview:appsync-graphql"
  ]
 },
 {
  "id": "visibility-timeout",
  "term": "Visibility timeout",
  "topic": "web",
  "match": [
   "visibility timeout"
  ],
  "short": "How long a queue message stays hidden after a worker takes it. If it isn't deleted in time, it comes back.",
  "local": true,
  "topics": [
   "web",
   "design"
  ],
  "roles": [
   "support",
   "solutions"
  ],
  "imp": {
   "support": "more",
   "solutions": "less"
  },
  "from": [
   "support-interview:visibility-timeout"
  ]
 },
 {
  "id": "sqs-queue",
  "term": "SQS",
  "topic": "web",
  "match": [
   "SQS"
  ],
  "short": "AWS's message queue. It holds messages until a worker is ready.",
  "topics": [
   "web"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "from": [
   "support-interview:sqs-queue"
  ]
 },
 {
  "id": "sns-topic",
  "term": "SNS",
  "topic": "web",
  "match": [
   "SNS"
  ],
  "short": "AWS's service for sending one message to many receivers at once.",
  "topics": [
   "web"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "less"
  },
  "from": [
   "support-interview:sns-topic"
  ]
 },
 {
  "id": "device-token",
  "term": "Device token",
  "topic": "web",
  "match": [
   "device token",
   "device tokens"
  ],
  "short": "The address of one app on one phone, used for push messages. It can change, for example after a reinstall.",
  "local": true,
  "topics": [
   "web"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "less"
  },
  "from": [
   "support-interview:device-token"
  ]
 },
 {
  "id": "connection-pool",
  "term": "Connection pool",
  "topic": "web",
  "match": [
   "connection pool"
  ],
  "short": "A small set of open database connections that many requests share.",
  "local": true,
  "topics": [
   "web"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "from": [
   "support-interview:connection-pool"
  ]
 },
 {
  "id": "credential-chain",
  "term": "Credential provider chain",
  "topic": "web",
  "match": [
   "credential provider chain"
  ],
  "short": "The list of places where an AWS SDK looks for credentials. It stops at the first ones it finds.",
  "local": true,
  "topics": [
   "web"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "from": [
   "support-interview:credential-chain"
  ]
 },
 {
  "id": "request-id",
  "term": "Request ID",
  "topic": "web",
  "match": [
   "request ID",
   "request IDs"
  ],
  "short": "The ID a service gives to one request. API Gateway and Lambda each make their own, so have the API's access log record both.",
  "local": true,
  "topics": [
   "web",
   "design"
  ],
  "roles": [
   "support",
   "solutions"
  ],
  "imp": {
   "support": "more",
   "solutions": "more"
  },
  "from": [
   "support-interview:request-id"
  ]
 },
 {
  "id": "p99",
  "term": "p95 and p99",
  "topic": "web",
  "match": [
   "p99",
   "p95"
  ],
  "short": "The time that 95 or 99 of 100 calls beat. It shows the slow few that an average hides.",
  "local": true,
  "topics": [
   "web",
   "sre"
  ],
  "roles": [
   "support",
   "devops"
  ],
  "imp": {
   "support": "more",
   "devops": "more"
  },
  "from": [
   "support-interview:p99"
  ]
 },
 {
  "id": "aws-x-ray",
  "term": "X-Ray",
  "topic": "web",
  "match": [
   "X-Ray"
  ],
  "short": "AWS's tracing service. It records one request's path through your services, and the time of each step.",
  "topics": [
   "web"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "from": [
   "support-interview:aws-x-ray"
  ]
 },
 {
  "id": "rum-canary",
  "term": "RUM and canary",
  "topic": "web",
  "match": [
   "RUM",
   "canary"
  ],
  "short": "RUM collects load times and errors from real users. A canary is a script that acts like a user on a schedule.",
  "local": true,
  "topics": [
   "web"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "less"
  },
  "from": [
   "support-interview:rum-canary"
  ]
 },
 {
  "id": "soap-web",
  "term": "SOAP",
  "topic": "web",
  "match": [
   "SOAP"
  ],
  "short": "An older and strict way to call a service. Each message is XML, and a contract lists every field.",
  "ex": "A bank's system from 2008 often speaks SOAP. A new mobile app usually speaks REST.",
  "test": "A 500 with XML in the body can be a SOAP fault. Read it before you call the server broken.",
  "topics": [
   "web"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "less"
  },
  "from": [
   "support-interview:soap-web"
  ]
 },
 {
  "id": "stack-trace",
  "term": "Stack trace",
  "topic": "web",
  "match": [
   "stack trace",
   "stack traces",
   "Traceback"
  ],
  "short": "The list of functions that were running when the code failed, with file names and line numbers.",
  "ex": "In Python, read the last line first. It holds the error itself.",
  "topics": [
   "web",
   "scripts",
   "livecoding"
  ],
  "roles": [
   "support",
   "solutions"
  ],
  "imp": {
   "support": "more"
  },
  "from": [
   "support-interview:stack-trace",
   "support-reports:stack-trace"
  ],
  "more": "In Python, read it from the bottom: the last line says what went wrong, and the lines above say where. In Java, the first line has the message, and \"Caused by\" lower down often has the real reason.",
  "vs": "A log line says what the program wanted to tell you. A stack trace shows where it was.",
  "test": "Find your own line that is nearest to the error: the lowest one in Python, the highest one in Java and JavaScript."
 },
 {
  "id": "memory-leak",
  "term": "Memory leak",
  "topic": "web",
  "match": [
   "memory leak",
   "memory leaks"
  ],
  "short": "Memory that a program keeps although it doesn't need it any more. It grows until the program slows down or is killed.",
  "test": "\"Fine after each restart, slow after two days\" points here.",
  "topics": [
   "web",
   "osbasics"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "from": [
   "support-interview:memory-leak",
   "support-reports:memory-leak"
  ],
  "more": "A restart helps for a while, always for about the same time. Draw the memory use (`RSS`) over some days: a leak climbs in a line and never comes back down. A cache climbs too, but then it levels off.",
  "ex": "A service is ended by the out-of-memory killer about every six days.",
  "vs": "A load peak also needs much memory, but it goes down when the load does."
 },
 {
  "id": "event-loop",
  "term": "Event loop",
  "topic": "web",
  "match": [
   "event loop"
  ],
  "short": "The way JavaScript works through its jobs, one after the other. A long job makes everything else wait.",
  "local": true,
  "topics": [
   "web"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "less"
  },
  "from": [
   "support-interview:event-loop"
  ]
 },
 {
  "id": "hash-web",
  "term": "Hash (of a password or file)",
  "topic": "web",
  "match": [
   "hashed",
   "hashing",
   "stored hashes"
  ],
  "short": "A fixed-length fingerprint of some data. You can't turn it back into the data.",
  "vs": "Encrypted data can be read again with the key. A hash can't.",
  "local": true,
  "topics": [
   "web"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "from": [
   "support-interview:hash-web"
  ]
 },
 {
  "id": "digital-signature",
  "term": "Digital signature",
  "topic": "web",
  "match": [
   "digital signature",
   "digital signatures"
  ],
  "short": "Proof that a message comes from the holder of a private key and wasn't changed. Anyone can check it with the public key.",
  "ex": "Cognito signs its tokens. Your API checks them with Cognito's public key.",
  "topics": [
   "web",
   "webbase"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "from": [
   "support-interview:digital-signature",
   "support-reports:digital-signature"
  ],
  "more": "Certificates, SAML answers and many tokens are signed. A signature doesn't hide the content: anyone can read a signed token.",
  "vs": "An HMAC does a similar job with one shared secret. Then either side could have made it.",
  "test": "\"Signature isn't valid\"? Compare the key first, then check whether the content was changed on the way."
 },
 {
  "id": "data-key",
  "term": "Data key",
  "topic": "web",
  "match": [
   "data key",
   "data keys"
  ],
  "short": "A key that encrypts one file. It's stored next to the file, and is itself encrypted with a KMS key.",
  "local": true,
  "topics": [
   "web"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "less"
  },
  "from": [
   "support-interview:data-key"
  ]
 },
 {
  "id": "idp-web",
  "term": "Identity provider (IdP)",
  "topic": "web",
  "match": [
   "identity provider",
   "identity providers"
  ],
  "short": "The system that checks who you are and tells other apps, such as a company's sign-in system or Google.",
  "ex": "With single sign-on, the company's identity provider checks the password. Your app never sees it.",
  "local": true,
  "topics": [
   "web"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "from": [
   "support-interview:idp-web"
  ]
 },
 {
  "id": "redrive-sfn",
  "term": "Redrive",
  "topic": "web",
  "match": [
   "redrive"
  ],
  "short": "To continue failed work after the cause is fixed. In Step Functions, a failed run goes on from the step that failed. In SQS, messages move from the dead-letter queue back to their queue.",
  "local": true,
  "topics": [
   "web"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "less"
  },
  "from": [
   "support-interview:redrive-sfn"
  ]
 },
 {
  "id": "function-url",
  "term": "Function URL",
  "topic": "web",
  "match": [
   "function URL",
   "function URLs"
  ],
  "short": "A web address that calls one Lambda function directly, without API Gateway.",
  "vs": "API Gateway adds routes, more ways to sign in and, with a REST API, limits per customer. A function URL is only the door.",
  "local": true,
  "topics": [
   "web"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "less"
  },
  "from": [
   "support-interview:function-url"
  ]
 },
 {
  "id": "event-rule",
  "term": "EventBridge rule",
  "topic": "web",
  "match": [
   "EventBridge rule",
   "EventBridge rules"
  ],
  "short": "A filter that watches events and sends the ones that match to a target, such as a function.",
  "local": true,
  "topics": [
   "web"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "less"
  },
  "from": [
   "support-interview:event-rule"
  ]
 },
 {
  "id": "cache-aside",
  "term": "Cache-aside",
  "topic": "web",
  "match": [
   "cache-aside"
  ],
  "short": "The app looks in the cache first. If the value isn't there, it reads the database and puts a copy into the cache.",
  "local": true,
  "topics": [
   "web",
   "design"
  ],
  "roles": [
   "support",
   "solutions"
  ],
  "imp": {
   "support": "less",
   "solutions": "less"
  },
  "from": [
   "support-interview:cache-aside"
  ]
 },
 {
  "id": "cache-stampede",
  "term": "Cache stampede",
  "topic": "web",
  "match": [
   "cache stampede"
  ],
  "short": "Many requests miss the cache in the same moment, and all of them hit the database at once.",
  "topics": [
   "web"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "less"
  },
  "from": [
   "support-interview:cache-stampede"
  ]
 },
 {
  "id": "ses-sandbox",
  "term": "SES sandbox",
  "topic": "web",
  "match": [
   "SES sandbox",
   "in the sandbox"
  ],
  "short": "The test mode of a new email account on AWS. It sends only to addresses you have verified.",
  "topics": [
   "web"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "less"
  },
  "from": [
   "support-interview:ses-sandbox"
  ]
 },
 {
  "id": "bounce-email",
  "term": "Bounce and complaint",
  "topic": "web",
  "match": [
   "bounces",
   "bounce rate",
   "complaints"
  ],
  "short": "A bounce is an email that couldn't be delivered. A complaint is a reader who marked it as spam. Too many of either, and sending is paused.",
  "local": true,
  "topics": [
   "web"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "less"
  },
  "from": [
   "support-interview:bounce-email"
  ]
 },
 {
  "id": "app-link",
  "term": "Universal link and app link",
  "topic": "web",
  "match": [
   "universal link",
   "universal links",
   "app link",
   "app links"
  ],
  "short": "A normal web address that opens the app when it's installed. Apple says universal link, Android says app link.",
  "topics": [
   "web"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "less"
  },
  "from": [
   "support-interview:app-link"
  ]
 },
 {
  "id": "cert-pinning",
  "term": "Certificate pinning",
  "topic": "web",
  "match": [
   "certificate pinning",
   "pinned certificate"
  ],
  "short": "An app accepts only one exact certificate or key. When the server changes it, the app can't connect until people update.",
  "topics": [
   "web"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "less"
  },
  "from": [
   "support-interview:cert-pinning"
  ]
 },
 {
  "id": "mqtt",
  "term": "MQTT",
  "topic": "web",
  "match": [
   "MQTT"
  ],
  "short": "A light way for devices to send and receive messages over one open connection.",
  "topics": [
   "web"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "less"
  },
  "from": [
   "support-interview:mqtt"
  ]
 },
 {
  "id": "xss",
  "term": "XSS (cross-site scripting)",
  "topic": "web",
  "match": [
   "XSS",
   "cross-site scripting"
  ],
  "short": "Text from one person runs as code in another person's page, because the site shows it as HTML and not as text.",
  "topics": [
   "web",
   "websec"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "from": [
   "support-interview:xss",
   "support-reports:xss"
  ],
  "more": "The page prints text from users without encoding it. The script can then act in the visitor's name. Encode text when you print it. A content security policy is a second line of defense.",
  "ex": "A product review contains a script tag, and it runs for every reader.",
  "vs": "CSRF doesn't put a script into the page. It makes the browser send a request from another site."
 },
 {
  "id": "csrf",
  "term": "CSRF (cross-site request forgery)",
  "topic": "web",
  "match": [
   "CSRF",
   "cross-site request forgery"
  ],
  "short": "Another website makes your browser send a request to a site where you're signed in. Your cookie goes along, so the site thinks you meant it.",
  "topics": [
   "web",
   "websec"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "from": [
   "support-interview:csrf",
   "support-reports:csrf"
  ],
  "more": "The site believes that you wanted it. A secret token in each form stops it, because the other site can't know the token. `SameSite` cookies help too.",
  "ex": "A page with a hidden form that changes your email address at a shop.",
  "vs": "CORS decides who may read an answer. It doesn't stop a simple form from being sent.",
  "test": "403 \"invalid CSRF token\" after a long pause: the form is old. Reload the page."
 },
 {
  "id": "sql-injection",
  "term": "SQL injection",
  "topic": "web",
  "match": [
   "SQL injection"
  ],
  "short": "Text from a form ends up inside a database command and changes what the command does. Parameters stop it.",
  "topics": [
   "web",
   "websec"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "from": [
   "support-interview:sql-injection",
   "support-reports:sql-injection"
  ],
  "more": "It happens when an app glues text into SQL. With parameters, the database gets the command and the values separately, so a value can never become a command.",
  "ex": "`WHERE name = '` + text + `'` is open to it. `WHERE name = %s` with a parameter isn't.",
  "vs": "XSS runs in the visitor's browser. SQL injection runs in the database.",
  "test": "The fix is parameters. Removing quotation marks isn't enough."
 },
 {
  "id": "idor",
  "term": "IDOR (insecure direct object reference)",
  "topic": "web",
  "match": [
   "IDOR",
   "insecure direct object reference"
  ],
  "short": "You change the ID in an address and see someone else's data, because the server checks who you are but not what's yours.",
  "topics": [
   "web"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "from": [
   "support-interview:idor"
  ]
 },
 {
  "id": "ddos",
  "term": "DDoS",
  "topic": "web",
  "match": [
   "DDoS"
  ],
  "short": "Many computers send traffic to one site at the same time, until real users can't get in.",
  "topics": [
   "web",
   "websec"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "from": [
   "support-interview:ddos",
   "support-reports:ddos"
  ],
  "more": "Attacks on layers 3 and 4 fill the network or the table of open connections. Attacks on layer 7 send normal-looking requests to pages that cost a lot of work. The second kind is harder to tell apart from customers.",
  "ex": "A flood of searches: each one is a normal request, and together they keep the database at 100%.",
  "vs": "A busy day also brings orders. A flood brings requests for one path and no orders.",
  "test": "Ask who asks for what. One path, one user agent, no pictures loaded: probably a flood."
 },
 {
  "id": "rate-based-rule",
  "term": "Rate-based rule",
  "topic": "web",
  "match": [
   "rate-based rule",
   "rate-based rules",
   "rate rule",
   "rate rules"
  ],
  "short": "A rule in AWS WAF that blocks a sender with too many requests in a short time.",
  "topics": [
   "web",
   "websec"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "less"
  },
  "from": [
   "support-interview:rate-based-rule",
   "support-reports:rate-based-rule"
  ],
  "more": "Start in count mode, look at whom it would hit, then block. One address can stand for a whole office, and thousands of addresses can stay below any limit.",
  "ex": "Block an address with more than 300 requests in five minutes, but only for `/login`.",
  "vs": "An API's own rate limit usually counts per key or customer and answers 429. A blocked request in WAF gets a 403 by default."
 },
 {
  "id": "aws-shield",
  "term": "AWS Shield",
  "topic": "web",
  "match": [
   "AWS Shield Standard",
   "AWS Shield",
   "Shield Advanced"
  ],
  "short": "Protection against floods of traffic. The Standard version is on for every customer, free of charge. The Advanced version costs extra and adds help from specialists.",
  "topics": [
   "web",
   "websec"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "less"
  },
  "from": [
   "support-interview:aws-shield",
   "support-reports:aws-shield"
  ],
  "more": "Standard stops the common attacks on the network and transport layers. Advanced costs extra and adds more detection. With Business or Enterprise Support, AWS's experts help too (as of December 2026). Neither of them makes caching and rate limits unnecessary.",
  "vs": "Shield is about floods on the network. AWS WAF looks at web requests: what is in them, and how many come.",
  "test": "Flood of SYN packets: Shield. Flood of searches: WAF, cache, rate limit."
 },
 {
  "id": "html",
  "term": "HTML",
  "full": "HyperText Markup Language",
  "topic": "web",
  "match": [
   "HTML",
   "HyperText Markup Language"
  ],
  "short": "The markup language that gives a web page its content and structure: headings, paragraphs, links, images.",
  "more": "A page is a tree of elements. Most of them have a start tag, content and an end tag, as in `<p>Hello</p>`. Attributes in the start tag control how an element works: in a link, `href` holds the address. The browser reads the HTML and builds the DOM (Document Object Model) from it, the tree of the page in memory. Browsers ignore small syntax errors in HTML instead of refusing the page.",
  "ex": "`<a href=\"/cart\">Cart</a>` is a link: `a` is the element, `href` the attribute with the address, and `Cart` the text that people see. `<img src=\"shoe.jpg\" alt=\"Red shoe\">` has no end tag, because an image element can't hold content.",
  "vs": "HTML says what each part of a page is. CSS (Cascading Style Sheets) sets how the page looks, and JavaScript sets what it does.",
  "test": "\"HTML5\" isn't an exact name any more: the Mozilla docs call it a buzzword for modern web technologies. The standard itself is the HTML Living Standard.",
  "see": [
   "css",
   "dom",
   "ssr",
   "xss"
  ],
  "topics": [
   "web"
  ],
  "roles": [
   "support",
   "data-ai"
  ],
  "from": [
   "missing-concepts-2026-12-24:html"
  ],
  "imp": {
   "support": "less",
   "data-ai": "less"
  }
 },
 {
  "id": "css",
  "term": "CSS",
  "full": "Cascading Style Sheets",
  "topic": "web",
  "match": [
   "CSS",
   "Cascading Style Sheets"
  ],
  "short": "The language of rules that set how a web page looks: fonts, colors, spacing.",
  "more": "When two rules of a site set the same property of an element, the cascade decides in steps: `!important`, inline styles, layers, specificity, and at a full tie the later rule wins. Specificity is three counts, compared from left to right: IDs, then classes (with attributes and pseudo-classes), then element names (with pseudo-elements). One ID beats any number of classes. The Mozilla docs advise against `!important` as a way to win over specificity.",
  "ex": "`#buy { color: green; }` beats a later `.btn.big { color: red; }` on the same button, because one ID counts more than two classes. In Chrome's developer tools, the Styles pane crosses out the line that lost, and the Computed tab shows the value in use.",
  "vs": "HTML says what a part of the page is, and CSS says how it looks. A `style` attribute in the HTML is CSS too, and it beats all normal rules in the style sheets.",
  "test": "In Chrome's Styles pane, a line that is crossed out lost against another rule, is invalid, or was turned off by hand. An invalid line also has a warning icon.",
  "see": [
   "html",
   "dom",
   "devtools"
  ],
  "topics": [
   "web"
  ],
  "roles": [
   "support",
   "data-ai"
  ],
  "from": [
   "missing-concepts-2026-12-24:css"
  ],
  "imp": {
   "support": "less",
   "data-ai": "less"
  }
 },
 {
  "id": "dom",
  "term": "DOM",
  "full": "Document Object Model",
  "topic": "web",
  "match": [
   "DOM",
   "Document Object Model"
  ],
  "short": "The tree of a web page that the browser keeps in memory, and that scripts can read and change.",
  "more": "The browser builds the DOM from the HTML and uses it, together with the CSS, to show the page. When JavaScript adds, removes or changes a node, the DOM differs from the HTML that the server sent. View Page Source shows the HTML as the server sends it, and the Elements panel of Chrome's developer tools shows the DOM as it is now. The browser also adds what the HTML left out, such as `<tbody>` in a table.",
  "ex": "The server sends `<div id=\"app\"></div>`, and a script writes `3 items` into it. View Page Source shows the empty `div`, and the Elements panel shows the text.",
  "vs": "The HTML source is the text that the server sent, and the DOM is what the page is now. The DOM isn't part of JavaScript: the browser offers it to scripts as a Web API.",
  "test": "A text that is on the screen but not in View Page Source was probably added by a script. What you change in the tree of the Elements panel is gone after a reload.",
  "see": [
   "html",
   "devtools",
   "spa",
   "ssr"
  ],
  "topics": [
   "web",
   "webbase"
  ],
  "local": true,
  "cased": true,
  "roles": [
   "support",
   "data-ai"
  ],
  "from": [
   "missing-concepts-2026-12-24:dom"
  ],
  "imp": {
   "support": "more",
   "data-ai": "less"
  }
 }
]);

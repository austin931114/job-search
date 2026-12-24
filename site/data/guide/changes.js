// Short "What changed in 2025 and 2026" sections, one per subject: the changes an interviewer may ask about, and what older material still gets wrong.
// The evidence is research/40-recent-changes-2025-2026-2026-12-23.md (from the notes in research_notes/Tech changes 2025 and 2026).
window.GUIDE = (window.GUIDE || []).concat([
  {
    "id": "chg-lambda",
    "title": "What changed in 2025 and 2026: Lambda",
    "roles": ["support", "devops"],
    "topics": ["serverless"],
    "order": 90,
    "from": "research/40-recent-changes-2025-2026-2026-12-23.md",
    "sub": "Longer runs, new kinds of functions, and runtimes that reached their end.",
    "when": "About 3 minutes",
    "summary": [
      "Since November 2026, on-demand functions can run for 30 minutes, up from 15.",
      "Lambda now has several kinds of compute: Event Functions, Web Functions, Managed Instances, durable functions and MicroVMs.",
      "Node.js 20, Python 3.10, .NET 8 and provided.al2 are deprecated, so functions on them get no security patches."
    ],
    "blocks": [
      {
        "h": "Short answer",
        "ask": "What has changed in AWS Lambda in the last two years that affects how you support customers?",
        "p": "The biggest change is that an on-demand function can now run for 30 minutes, up from 15, since November 2026. Lambda also has several kinds of compute with different limits, so I ask which kind the customer runs before I quote a number. I also check the runtime. Node.js 20, Python 3.10, .NET 8 and provided.al2 are deprecated, so they get no security patches.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "Since November 2026, an on-demand function can run for 30 minutes, up from 15.",
          "Lambda now has Event Functions, Web Functions, Managed Instances, durable functions and MicroVMs, and their limits differ.",
          "An asynchronous call can carry 1 MB since October 2025, but a synchronous call still carries at most 6 MB each way.",
          "Node.js 20, Python 3.10, .NET 8 and provided.al2 are deprecated and get no security patches.",
          "AWS announces a deprecation at least 180 days ahead, and later blocks creating and then updating functions on that runtime."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**What are durable functions for?** Long work with several steps. A durable function saves a checkpoint after each step. They arrived in December 2025.",
          "**What are Managed Instances?** Functions that run on EC2 capacity that Lambda manages for you. They arrived in November 2025.",
          "**Does a larger asynchronous payload cost more?** Yes. Past the first 256 KB, Lambda bills one more request for each 64 KB.",
          "**How large can a streamed response be?** 200 MB since July 2025, up from 20 MB, on Node.js and custom runtimes.",
          "**Did the default concurrency change?** No. It is still 1,000 concurrent executions per Region, as of December 2026."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "\"Lambda always stops a function after 15 minutes.\" That limit is old. An on-demand function can run 30 minutes since November 2026, and other kinds of compute have their own limits.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "\"An asynchronous event can't be over 256 KB.\" It can be 1 MB since October 2025. The 6 MB limit is a different one, for synchronous calls.",
        "tier": "more",
        "part": "trap"
      },
      {
        "part": "deep",
        "h": "Most likely to come up",
        "ul": [
          "The 30-minute limit (November 2026), the name Event Functions for ordinary functions (June 2026) and Web Functions (October 2026) are explained in \"Timeout and memory\", \"How Lambda runs your code\" and \"Lambda Web Functions: a whole web app on Lambda\".",
          "New kinds of compute: Managed Instances (November 2025) run functions on EC2 capacity that Lambda manages, durable functions (December 2025) save a checkpoint after each step of long work, and MicroVMs (June 2026) run for up to 8 hours (as of December 2026). Limits differ by kind, so ask which one the customer runs before you quote a number.",
          "Two payload limits rose in 2025: an asynchronous call may carry 1 MB since October 2025, up from 256 KB, with one more request billed for each 64 KB past the first 256 KB, and a streamed response may be 200 MB since July 2025, up from 20 MB (Node.js and custom runtimes). A synchronous call still carries at most 6 MB each way (as of December 2026).",
          "Node.js 20 (April 2026), provided.al2 (July 2026), Python 3.10 (October 2026) and .NET 8 (November 2026) are deprecated, and the newest runtimes are Node.js 26, Python 3.15, Java 25, .NET 10 and Ruby 4.0 (as of December 2026). A deprecated runtime gets no security patches, so a function on it is a finding to raise with the customer.",
          "AWS announces a deprecation at least 180 days ahead, then blocks creating functions on that runtime at least 30 days after it and updating them at least 60 days after it. For most runtimes deprecated in 2025 and 2026, the deprecation policy page sets those blocks for July 29, 2027 and August 31, 2027 (as of December 2026)."
        ],
        "tier": "more"
      },
      {
        "part": "deep",
        "h": "Older material still says",
        "trap": "Lambda stops a function after 15 minutes, and an asynchronous event can't be over 256 KB. Since November 2026 an on-demand function may run 30 minutes, and the other kinds of compute have their own limits. Since October 2025 an asynchronous event may be 1 MB."
      },
      {
        "part": "deep",
        "h": "Good to know",
        "ul": [
          "Since September 2026, SnapStart (new copies start from a saved snapshot, so cold starts are shorter) works for container images too; \"Lambda and API Gateway deployments\" lists its runtimes.",
          "Unchanged (as of December 2026): the default of 1,000 concurrent executions per Region, explained in \"Lambda concurrency, and why calls get throttled\"."
        ],
        "tier": "less"
      }
    ],
    "check": [
      {
        "q": "A customer's function runs on Python 3.10. What do you tell them?",
        "a": "Python 3.10 was deprecated on October 31, 2026, so it gets no security patches. AWS will block creating and then updating functions on it, so they should move to a supported version such as Python 3.13 and test it on a new version of the function first."
      },
      {
        "q": "Why ask which kind of function the customer runs?",
        "a": "Because the limits differ. An Event Function on demand may run 30 minutes, a Web Function answers up to 64 requests at once per copy by default, Managed Instances allow 90 minutes for most calls that are not synchronous, and a MicroVM runs up to 8 hours."
      },
      {
        "q": "A runtime was deprecated last week. Can the customer still update functions on it?",
        "a": "Yes, for now. AWS blocks creating functions at least 30 days after the deprecation, and updating them at least 60 days after it. The function already gets no security patches."
      }
    ],
    "sources": [
      { "title": "AWS Lambda document history", "url": "https://docs.aws.amazon.com/lambda/latest/dg/lambda-releases.html", "why": "Dates of Managed Instances, Web Functions and the Event Functions name." },
      { "title": "AWS What's New: Lambda durable functions", "url": "https://aws.amazon.com/about-aws/whats-new/2025/12/lambda-durable-multi-step-applications-ai-workflows/", "why": "Durable functions, December 2, 2025." },
      { "title": "AWS What's New: Lambda MicroVMs", "url": "https://aws.amazon.com/about-aws/whats-new/2026/06/aws-lambda-microvms/", "why": "MicroVMs, June 22, 2026." },
      { "title": "AWS What's New: 1 MB asynchronous payloads", "url": "https://aws.amazon.com/about-aws/whats-new/2025/10/aws-lambda-payload-size-256-kb-1-mb-invocations/", "why": "From 256 KB to 1 MB, and how the larger payloads are billed." },
      { "title": "AWS What's New: 200 MB streamed responses", "url": "https://aws.amazon.com/about-aws/whats-new/2025/07/aws-lambda-response-streaming-200-mb-payloads/", "why": "From 20 MB to 200 MB, and the runtimes that stream." },
      { "title": "AWS What's New: 30-minute on-demand Event Functions", "url": "https://aws.amazon.com/about-aws/whats-new/2026/11/aws-lambda-30-minute-ondemand-event-functions/", "why": "The 30-minute limit, and the limits for Managed Instances." },
      { "title": "Lambda runtimes", "url": "https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html", "why": "Supported runtimes, and when create and update will be blocked on them." },
      { "title": "Lambda runtime deprecation policy", "url": "https://docs.aws.amazon.com/lambda/latest/dg/runtime-support-policy.html", "why": "The notice period, the rules after a deprecation, and the deprecated runtimes with their block dates." },
      { "title": "Lambda quotas", "url": "https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html", "why": "Payload sizes, concurrency and Web Function limits." },
      { "title": "Lambda SnapStart", "url": "https://docs.aws.amazon.com/lambda/latest/dg/snapstart.html", "why": "Supported runtimes and container images." }
    ]
  },
  {
    "id": "chg-apigw",
    "title": "What changed in 2025 and 2026: API Gateway",
    "roles": ["support"],
    "topics": ["serverless"],
    "order": 90,
    "from": "research/40-recent-changes-2025-2026-2026-12-23.md",
    "sub": "REST APIs gained streaming, JWT authorizers and a private path to load balancers.",
    "when": "About 3 minutes",
    "summary": [
      "Since November 2025, REST APIs can stream a response for up to 15 minutes.",
      "Since November 2026, REST APIs accept JWT authorizers.",
      "The 29-second default and the 10 MB payload limit did not change."
    ],
    "blocks": [
      {
        "h": "Short answer",
        "ask": "What is new in API Gateway REST APIs, and what limits stayed the same?",
        "p": "REST APIs can now stream a response for up to 15 minutes, which gets past the 29-second and 10 MB limits. They also accept JWT authorizers, which check a signed token without your own code, and they can send requests to an internal Application Load Balancer. Without streaming, the default 29-second timeout and the 10 MB payload limit still apply.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "Since November 2025, a REST API can stream a response for up to 15 minutes.",
          "Streaming needs a proxy integration, and it can't be combined with caching, response compression or mapping templates.",
          "Since November 2026, REST APIs accept JWT authorizers, which used to be an HTTP API feature.",
          "Since November 2025, a REST API can send requests to an internal Application Load Balancer through a private integration.",
          "The 29-second default timeout and the 10 MB payload limit did not change."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**What does a JWT authorizer do?** It checks a signed token from an identity provider. JWT means JSON Web Token. You write no code of your own for the check.",
          "**What is a private integration?** A connection from API Gateway into your VPC. A REST API can use it to send requests to an internal Application Load Balancer.",
          "**How large can the headers be?** 20,480 bytes, or 8,000 bytes for private APIs, as of December 2026.",
          "**Which integrations can stream?** Only the proxy integrations, `HTTP_PROXY` and `AWS_PROXY`."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "\"Only HTTP APIs support JWT authorizers.\" That was true before November 2026. REST APIs accept them now, so you don't need to change the API type for that feature alone.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "\"Turn on streaming and the timeout problem is gone.\" Streaming still ends after 15 minutes, or after 5 idle minutes (30 idle seconds on an edge-optimized API). It also can't be combined with caching, response compression or mapping templates.",
        "tier": "more",
        "part": "trap"
      },
      {
        "part": "deep",
        "h": "Most likely to come up",
        "ul": [
          "Response streaming for REST APIs (November 2025) runs up to 15 minutes and gets past the 29-second and 10 MB limits, as \"The 29-second limit and the 504\" mentions. It needs a proxy integration (HTTP_PROXY or AWS_PROXY), ends after 5 idle minutes on a Regional or private API (30 seconds on an edge-optimized one), and can't be combined with caching, response compression or mapping templates.",
          "Since November 2026, REST APIs accept JWT authorizers, which used to be an HTTP API feature. A JWT (JSON Web Token) authorizer checks a signed token from an identity provider without any code of your own.",
          "Since November 2025, a REST API can send requests to an internal Application Load Balancer through a private integration (a connection from API Gateway into your VPC)."
        ],
        "tier": "more"
      },
      {
        "part": "deep",
        "h": "Good to know",
        "ul": [
          "Also new: dual-stack endpoints that accept IPv6 (March 2025), routing rules (June 2025) and developer portals (November 2025).",
          "Unchanged (as of December 2026): an integration timeout of 50 ms to 29 seconds, which Regional and private APIs can ask to raise, a 10 MB payload, and 20,480 bytes of headers (8,000 for private APIs)."
        ],
        "tier": "less"
      }
    ],
    "check": [
      {
        "q": "A REST API returns 504 after 29 seconds for a report that takes 2 minutes. Name an option that is new in 2025 or 2026.",
        "a": "Response streaming, if the integration is a Lambda or HTTP proxy and the answer can be sent in parts: it can run up to 15 minutes. Otherwise ask for a longer timeout on a Regional or private API, or make the work asynchronous and let the client fetch the result later."
      },
      {
        "q": "A streamed response stops early although it is far under 15 minutes. What limit do you suspect?",
        "a": "The idle limit. A stream ends after 5 idle minutes on a Regional or private API, and after 30 idle seconds on an edge-optimized one."
      },
      {
        "q": "A team uses mapping templates on a REST API and wants to stream the response. What do you tell them?",
        "a": "Streaming can't be combined with mapping templates, caching or response compression. It also needs a proxy integration, so they must change the setup first."
      }
    ],
    "sources": [
      { "title": "API Gateway document history", "url": "https://docs.aws.amazon.com/apigateway/latest/developerguide/history.html", "why": "Dates of JWT authorizers for REST APIs, private integration to an ALB, routing rules, dual-stack and portals." },
      { "title": "API Gateway response streaming", "url": "https://docs.aws.amazon.com/apigateway/latest/developerguide/response-transfer-mode.html", "why": "The 15-minute limit and the conditions for streaming." },
      { "title": "API Gateway quotas for REST APIs", "url": "https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-execution-service-limits-table.html", "why": "The timeout, payload and header limits that did not change." }
    ]
  },
  {
    "id": "chg-hosting",
    "title": "What changed in 2025 and 2026: S3, Amplify and Node.js",
    "roles": ["support"],
    "topics": ["web"],
    "order": 90,
    "from": "research/40-recent-changes-2025-2026-2026-12-23.md",
    "sub": "Bigger S3 objects, a higher S3 read rate, closed S3 features, a new Amplify and the Node.js lines to build on.",
    "when": "About 3 minutes",
    "summary": [
      "Since December 2025, an S3 object can be up to 50 TB, uploaded in parts.",
      "Since November 20, 2026, S3 serves at least 11,000 reads (GET or HEAD) a second per partitioned prefix, up from 5,500.",
      "Node.js 20 has been out of support since April 30, 2026.",
      "A new Amplify for web apps arrived in November 2026."
    ],
    "blocks": [
      {
        "h": "Short answer",
        "ask": "What are the current size and request-rate limits in Amazon S3?",
        "p": "An S3 object can now be up to 50 TB, but one GET still returns at most 5 TB. A prefix that S3 has given its own partition supports at least 11,000 reads and 3,500 writes a second. S3 scales up step by step, so a sudden jump on a quiet prefix can return 503 Slow Down for a while.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "Since December 2025, an S3 object can be up to 50 TB, up from 5 TB.",
          "An object that large must be uploaded in parts with multipart upload.",
          "One GET still returns at most 5 TB, so a bigger object is read in pieces.",
          "Since November 20, 2026, a partitioned prefix supports at least 11,000 reads a second, up from 5,500, and writes stay at 3,500.",
          "Node.js 20 has been out of support since April 30, 2026, so a build that pins it needs a move."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**What are the multipart upload limits?** Each part is 5 MiB to 5 GiB, and an upload can have up to 10,000 parts.",
          "**What does 503 Slow Down mean?** S3 is still scaling for that prefix. It can happen for a while after a sudden jump in requests on a prefix that was quiet before.",
          "**Which Node.js lines are supported?** 22, 24 and 26, as of December 2026. Support for 22 ends first, on April 30, 2027.",
          "**Can a new customer use S3 Select?** No. S3 Select and S3 Glacier Select closed to new customers in 2024."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "\"The largest S3 object is 5 TB.\" An object can hold 50 TB since December 2025. The 5 TB number is now the limit for one GET.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "\"A prefix serves 5,500 reads a second.\" It is at least 11,000 since November 20, 2026. Some AWS Knowledge Center pages still give the old number.",
        "tier": "more",
        "part": "trap"
      },
      {
        "part": "deep",
        "h": "Most likely to come up",
        "ul": [
          "Since December 2025, an S3 object can be up to 50 TB, up from 5 TB. Such an object must be uploaded with multipart upload (parts of 5 MiB to 5 GiB, up to 10,000 parts), and one GET still returns at most 5 TB (as of December 2026). A GET for more fails with 405 Method Not Allowed, so a bigger object is read in pieces, by byte range or by part number, which the S3 Transfer Manager does in parallel.",
          "Since November 20, 2026, S3 supports at least 11,000 GET or HEAD requests a second per partitioned prefix (a prefix that S3 has given its own partition), up from 5,500. Writes stay at 3,500 (as of December 2026). S3 still scales step by step, so a sudden jump on a prefix that was quiet before can return 503 Slow Down for a while.",
          "Node.js 20 has been out of support since April 30, 2026. The supported lines are 22 (to April 30, 2027), 24 (to April 30, 2028) and 26 (to April 30, 2029) (as of December 2026), so a build that pins Node 20 needs a move.",
          "The new Amplify (November 2026) is explained in \"Amplify hosting and build settings\" and \"The Amplify backend\"."
        ],
        "tier": "more"
      },
      {
        "part": "deep",
        "h": "Older material still says",
        "trap": "The largest S3 object is 5 TB, and a prefix serves 5,500 reads a second. Now an object can hold 50 TB (one GET still returns at most 5 TB), and a prefix serves at least 11,000 reads a second. Some AWS Knowledge Center pages still give 5,500."
      },
      {
        "part": "deep",
        "h": "Good to know",
        "ul": [
          "S3 Object Lambda has taken no new customers since November 2025, and S3 Select and S3 Glacier Select closed to new customers in 2024.",
          "Other S3 changes: conditional deletes (September 2025), Intelligent-Tiering (a storage class that moves objects to cheaper tiers when nobody reads them) as a bucket's default (November 2026), and the end of the old SOAP API (November 2026).",
          "From Node.js 27 there is one new release line a year, and every line becomes LTS (long-term support)."
        ],
        "tier": "less"
      }
    ],
    "check": [
      {
        "q": "A customer can't set up S3 Object Lambda in a new account. Why?",
        "a": "S3 Object Lambda has taken no new customers since November 7, 2025; only accounts that already used it, and some AWS partners, keep it. For a new design, AWS suggests a Lambda function reached through CloudFront, API Gateway or a function URL, or making the change in the app itself. The data stays in S3."
      },
      {
        "q": "A job reads a 20 TB object from S3 with one GET and gets 405 Method Not Allowed. Why?",
        "a": "An object can now hold 50 TB, but one GET still returns at most 5 TB. Read the object in pieces, with byte ranges or part numbers, in parallel; the S3 Transfer Manager in the SDKs does this."
      },
      {
        "q": "A customer's app does 5,000 writes a second to one partitioned prefix. Did the 2026 increase help them?",
        "a": "No. The increase was for GET and HEAD requests only. Writes stay at 3,500 a second per partitioned prefix, as of December 2026."
      }
    ],
    "sources": [
      { "title": "Amazon S3 document history", "url": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/WhatsNew.html", "why": "50 TB objects, conditional deletes, the default storage class and the end of SOAP." },
      { "title": "Amazon S3 multipart upload limits", "url": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/qfacts.html", "why": "Part sizes and the number of parts." },
      { "title": "AWS What's New: S3 increases the read request rate", "url": "https://aws.amazon.com/about-aws/whats-new/2026/11/amazon-s3-increases-read-request-rate/", "why": "11,000 GET or HEAD requests a second per partitioned prefix, November 20, 2026." },
      { "title": "Amazon S3: optimizing performance", "url": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/optimizing-performance.html", "why": "3,500 writes and 11,000 reads per partitioned prefix, and 503 Slow Down while S3 scales." },
      { "title": "AWS services in maintenance", "url": "https://docs.aws.amazon.com/general/latest/gr/maintenance_services.html", "why": "S3 Object Lambda, S3 Select and S3 Glacier Select." },
      { "title": "Amazon S3: downloading objects", "url": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/download-objects.html", "why": "One GET returns at most 5 TB, the 405 error, and reading in ranges or parts." },
      { "title": "S3 Object Lambda availability change", "url": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/amazons3-ol-change.html", "why": "Who keeps Object Lambda, and the designs AWS suggests instead." },
      { "title": "AWS What's New: Amplify for web apps", "url": "https://aws.amazon.com/about-aws/whats-new/2026/11/reintroducing-aws-amplify-for-web-apps/", "why": "The new Amplify, November 30, 2026." },
      { "title": "Node.js release schedule", "url": "https://raw.githubusercontent.com/nodejs/Release/main/README.md", "why": "End dates of Node.js 20, 22, 24 and 26." },
      { "title": "Node.js: evolving the release schedule", "url": "https://nodejs.org/en/blog/announcements/evolving-the-nodejs-release-schedule", "why": "One release line a year from Node.js 27." }
    ]
  },
  {
    "id": "chg-iam",
    "title": "What changed in 2025 and 2026: IAM and credentials",
    "roles": ["support"],
    "topics": ["deployops"],
    "order": 90,
    "from": "research/40-recent-changes-2025-2026-2026-12-23.md",
    "sub": "Root MFA is required, the CLI can sign in from the console, and OIDC trust policies must check claims.",
    "when": "About 3 minutes",
    "summary": [
      "Every account's root user must have MFA.",
      "`aws login` gives the CLI short-lived credentials from a console sign-in.",
      "Since June 2025, trust policies for GitHub Actions and other shared OIDC providers must check token claims."
    ],
    "blocks": [
      {
        "h": "Short answer",
        "ask": "How should people and deployment pipelines get AWS credentials today?",
        "p": "Both should use temporary credentials, not long-lived access keys. A person runs `aws login`, or `aws sso login` with IAM Identity Center. A pipeline such as GitHub Actions uses OIDC (OpenID Connect) to trade its own token for AWS credentials. The role's trust policy must check the token's claims, so that only the right repository can use the role.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "`aws login` turns a console sign-in into temporary credentials for the CLI.",
          "IAM Identity Center users still run `aws sso login`, and neither way needs long-lived access keys on a laptop.",
          "OIDC lets a pipeline trade its own token for AWS credentials.",
          "Since June 2025, a trust policy for a shared OIDC provider such as GitHub Actions must check specific token claims.",
          "The root user of every account type must register MFA, a second proof at sign-in."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**Why must the trust policy name the repository?** Everyone on GitHub shares the same OIDC provider. Without that check, the policy doesn't tell your repository from someone else's.",
          "**How long does an `aws login` session last?** Up to 12 hours, with credentials refreshed every 15 minutes, as of December 2026. It needs AWS CLI 2.32.0 or later.",
          "**How soon must the root user register MFA?** Within 14 days of the first console sign-in attempt, as of December 2026. AWS recommends passkeys or security keys.",
          "**What does an S3 403 message tell you now?** For requests from the same account or AWS Organization, it names the policy type and the reason. An explicit deny also gives the policy's ARN."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "\"Put an access key in the pipeline's secrets.\" That is a long-lived key. With OIDC the pipeline trades its own token for AWS credentials, so no key is stored.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "\"The old role still works, so its trust policy is fine.\" Roles that existed before June 2025 keep working without the claim checks. The next edit fails with MalformedPolicyDocument until the policy has them.",
        "tier": "more",
        "part": "trap"
      },
      {
        "part": "deep",
        "h": "Most likely to come up",
        "ul": [
          "The root user of every account type (standalone, management and member) must register MFA within 14 days of the first console sign-in attempt (as of December 2026). AWS recommends passkeys or security keys.",
          "`aws login` (November 2025, AWS CLI 2.32.0 or later) turns a console sign-in into temporary CLI credentials, refreshed every 15 minutes, for a session of up to 12 hours (as of December 2026). An IAM user or role needs the `SignInLocalDevelopmentAccess` managed policy for it. IAM Identity Center users still run `aws sso login`, and neither needs long-lived access keys on a laptop.",
          "Since June 2025, trust policies for shared OIDC providers such as GitHub Actions must check specific token claims, and since May 2026 GitHub Actions roles may check `job_workflow_ref` in place of `sub`. OIDC (OpenID Connect) lets a pipeline trade its own token for AWS credentials, and the provider is shared by everyone on GitHub, so a policy must name the repository. Creating or editing a role whose trust policy lacks those checks fails with MalformedPolicyDocument; roles that already existed keep working until someone edits them.",
          "S3 Access Denied (403) messages name the policy type and the reason for requests from the same account (since 2024) and from the same AWS Organization (since June 2025). Since August 2026, for an explicit deny they also give the policy's ARN (its full AWS name), whether it is an organization's service or resource control policy, an identity-based or session policy, or a permissions boundary. \"AccessDenied in an app (IAM)\" shows how to read them."
        ],
        "tier": "more"
      },
      {
        "part": "deep",
        "h": "Good to know",
        "ul": [
          "IAM Access Analyzer added internal access analyzers (June 2025), which look at access from inside your organization, not only from outside it.",
          "Since December 2026, IAM has a preview of identity for AI agents and workloads."
        ],
        "tier": "less"
      }
    ],
    "check": [
      {
        "q": "A GitHub Actions deploy fails with AccessDenied on AssumeRoleWithWebIdentity after the team tightened the role. What do you check?",
        "a": "The trust policy's conditions against the token's claims. The audience must match, and `sub` or `job_workflow_ref` must match this repository and branch exactly. A pattern that is too narrow, or written for another repository name, refuses the token."
      },
      {
        "q": "Someone edits an old GitHub Actions role and gets MalformedPolicyDocument. Why?",
        "a": "The trust policy lacks the required checks on token claims. Since June 2025, AWS rejects a new or edited role without them, even if the old role was still working."
      },
      {
        "q": "`aws login` doesn't work for an IAM user. What do you check?",
        "a": "Check that the user has the `SignInLocalDevelopmentAccess` managed policy, which an IAM user or role needs. Also check that the AWS CLI is 2.32.0 or later."
      }
    ],
    "sources": [
      { "title": "IAM: MFA for the root user", "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/enable-mfa-for-root.html", "why": "The MFA requirement and the 14 days." },
      { "title": "AWS CLI: sign in with console credentials", "url": "https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-sign-in.html", "why": "`aws login`, its version and session length." },
      { "title": "IAM document history", "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/document-history.html", "why": "OIDC claim checks, `job_workflow_ref`, internal access analyzers and agent identity." },
      { "title": "IAM: controls for shared OIDC providers", "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_providers_oidc_secure-by-default.html", "why": "The required claims, MalformedPolicyDocument, and roles that already existed." },
      { "title": "AWS CLI changelog", "url": "https://github.com/aws/aws-cli/blob/v2/CHANGELOG.rst", "why": "`aws login` arrived in version 2.32.0 (November 2025)." },
      { "title": "Amazon S3 document history", "url": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/WhatsNew.html", "why": "Fuller 403 messages for the same account (2024) and the same organization (June 2025)." },
      { "title": "AWS What's New: more policy details in S3 Access Denied errors", "url": "https://aws.amazon.com/about-aws/whats-new/2026/08/s3-additional-policy-details-access-denied-error-messages/", "why": "403 messages that name the policy, August 2026." }
    ]
  },
  {
    "id": "chg-watch",
    "title": "What changed in 2025 and 2026: CloudTrail, X-Ray and DevOps Guru",
    "roles": ["support", "devops"],
    "topics": ["deployops"],
    "order": 90,
    "from": "research/40-recent-changes-2025-2026-2026-12-23.md",
    "sub": "CloudTrail Lake closed to new customers, the X-Ray SDKs get only security fixes, and DevOps Guru has an end date.",
    "when": "About 3 minutes",
    "summary": [
      "CloudTrail Lake has taken no new customers since May 31, 2026.",
      "For new tracing work, AWS points to OpenTelemetry, not the X-Ray SDKs."
    ],
    "blocks": [
      {
        "h": "Short answer",
        "ask": "Which AWS monitoring and audit tools should you not recommend for new work, and what do you use instead?",
        "p": "I would not start new work on CloudTrail Lake, the X-Ray SDKs or DevOps Guru. CloudTrail Lake has taken no new customers since May 31, 2026, and AWS points them to CloudWatch. The X-Ray SDKs get only security fixes, so new tracing code uses OpenTelemetry. DevOps Guru ends on September 29, 2027, and AWS points to CloudWatch for anomaly detection and alarms.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "CloudTrail Lake, the SQL store for CloudTrail events, has taken no new customers since May 31, 2026.",
          "Trails, CloudTrail Insights and the 90-day event history are not affected.",
          "Since February 2026, the X-Ray SDKs and daemon get only security fixes.",
          "New tracing code uses OpenTelemetry.",
          "Amazon DevOps Guru ends on September 29, 2027, so don't build a new answer around it."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**What happens to accounts that already use CloudTrail Lake?** They keep it, but it gets only critical and security fixes.",
          "**What is AWS Ops Agent?** It is the service AWS points to for investigations, now that DevOps Guru has an end date. It was called DevOps Agent until December 2026."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "\"CloudTrail is closing.\" Only CloudTrail Lake closed, and only to new customers. Trails, CloudTrail Insights and the 90-day event history work as before.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "\"Add the X-Ray SDK to the new service.\" The SDKs and daemon get only security fixes since February 2026. For new tracing work, AWS points to OpenTelemetry.",
        "tier": "more",
        "part": "trap"
      },
      {
        "part": "deep",
        "h": "Most likely to come up",
        "ul": [
          "CloudTrail Lake, the SQL store for CloudTrail events, has taken no new customers since May 31, 2026. Accounts that already use it keep it, with only critical and security fixes. Trails, CloudTrail Insights and the 90-day event history are not affected, and AWS points new customers to CloudWatch.",
          "Since February 2026 the X-Ray SDKs and daemon get only security fixes, as \"X-Ray: following one request\" explains; new code uses OpenTelemetry."
        ],
        "tier": "more"
      },
      {
        "part": "deep",
        "h": "Good to know",
        "ul": [
          "Amazon DevOps Guru ends on September 29, 2027 (as of December 2026), so don't build a new answer around it. AWS points to CloudWatch for anomaly detection and alarms, and to AWS Ops Agent (called DevOps Agent until December 2026) for investigations."
        ],
        "tier": "less"
      }
    ],
    "check": [
      {
        "q": "A new customer wants to run SQL over a year of CloudTrail events. What do you suggest?",
        "a": "Not CloudTrail Lake, which has taken no new customers since May 31, 2026. A trail keeps the events as files in S3 beyond the 90-day event history, and Athena, AWS's service for SQL over files in S3, can query them. For a managed store with queries, AWS now points new customers to CloudWatch."
      },
      {
        "q": "An app already uses the X-Ray SDK. Has it lost all support?",
        "a": "No. The X-Ray SDKs and daemon still get security fixes, but nothing more since February 2026. New code should use OpenTelemetry."
      },
      {
        "q": "A team plans a new alerting design on DevOps Guru. What do you say?",
        "a": "Don't build on it, because it ends on September 29, 2027. Use CloudWatch for anomaly detection and alarms."
      }
    ],
    "sources": [
      { "title": "CloudTrail Lake availability change", "url": "https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-lake-service-availability-change.html", "why": "No new customers from May 31, 2026, and what is not affected." },
      { "title": "X-Ray SDK and daemon timeline", "url": "https://docs.aws.amazon.com/xray/latest/devguide/xray-sdk-daemon-timeline.html", "why": "Security fixes only since February 25, 2026." },
      { "title": "AWS services in sunset", "url": "https://docs.aws.amazon.com/general/latest/gr/sunset_services.html", "why": "DevOps Guru's end date and the services AWS points to." },
      { "title": "AWS What's New: Ops Agent code change risk analysis", "url": "https://aws.amazon.com/about-aws/whats-new/2026/12/ops-agent-code-change-analysis/", "why": "Ops Agent was called DevOps Agent until December 2, 2026." },
      { "title": "Athena: query CloudTrail logs", "url": "https://docs.aws.amazon.com/athena/latest/ug/cloudtrail-logs.html", "why": "SQL over the trail's files in S3." }
    ]
  },
  {
    "id": "chg-disk",
    "title": "What changed in 2025 and 2026: EBS volumes",
    "roles": ["support", "devops"],
    "topics": ["linux"],
    "order": 90,
    "from": "research/40-recent-changes-2025-2026-2026-12-23.md",
    "sub": "gp3 volumes grew, and a volume can be changed again sooner.",
    "when": "About 3 minutes",
    "summary": [
      "Since September 2025, gp3 reaches 64 TiB, 80,000 IOPS and 2,000 MiB/s.",
      "Since January 2026, a volume can be changed up to four times in 24 hours."
    ],
    "blocks": [
      {
        "h": "Short answer",
        "ask": "A customer's gp2 volume is close to its limits. What do you suggest?",
        "p": "I would suggest a change to gp3. Since September 2025, a gp3 volume reaches 64 TiB, 80,000 IOPS and 2,000 MiB/s, while gp2 stops at 16 TiB and 16,000 IOPS. IOPS means input and output operations per second. If they need another change later, it can start as soon as the last one completes, up to four times in 24 hours.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "Since September 2025, a gp3 volume reaches 64 TiB, 80,000 IOPS and 2,000 MiB/s.",
          "A gp2 volume still stops at 16 TiB and 16,000 IOPS.",
          "A customer near gp2's ceiling may only need a change to gp3.",
          "Since January 2026, a volume can be changed again as soon as the last change completes, up to four times in 24 hours.",
          "After a volume grows, the partition and the file system inside Linux must grow too."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**What does IOPS mean?** Input and output operations per second. It counts how many reads and writes a volume can do each second.",
          "**Is there a fast way to copy a volume?** Yes. EBS added instant volume copies in October 2025.",
          "**Can you get back a deleted volume?** Yes, if Recycle Bin holds it. Recycle Bin can hold deleted volumes since November 2025.",
          "**What are Adaptive Volumes?** New volume types, gp3a and io2a, from November 2026. They bill for the storage actually used."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "\"You must wait hours between two volume changes.\" Since January 2026, the next change can start as soon as the last one completes, up to four times in 24 hours.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "\"The new size is usable, so I can change the volume again.\" The new size works while the state is optimizing. The next change must wait for completed, which can take hours on a large volume.",
        "tier": "more",
        "part": "trap"
      },
      {
        "part": "deep",
        "h": "Most likely to come up",
        "ul": [
          "Since September 2025, gp3 volumes reach 64 TiB, 80,000 IOPS and 2,000 MiB/s, while gp2 still stops at 16 TiB and 16,000 IOPS (as of December 2026). IOPS means input and output operations per second, so a customer near gp2's ceiling may only need a change to gp3.",
          "Since January 2026 a volume can be changed again as soon as the last change completes, up to four times in 24 hours. \"EBS volumes: make a disk bigger\" shows the steps inside Linux after each change."
        ],
        "tier": "more"
      },
      {
        "part": "deep",
        "h": "Older material still says",
        "trap": "After you change a volume, you must wait hours before the next change. Since January 2026 the next change can start as soon as the last one completes, up to four times in 24 hours."
      },
      {
        "part": "deep",
        "h": "Good to know",
        "ul": [
          "Recycle Bin can hold deleted volumes (November 2025), and EBS added instant volume copies (October 2025).",
          "Adaptive Volumes (gp3a and io2a, November 2026) bill for the storage actually used."
        ],
        "tier": "less"
      }
    ],
    "check": [
      {
        "q": "A customer grew a gp3 volume an hour ago and needs more space now. Can they?",
        "a": "Yes, once the first change has completed, up to four changes in 24 hours. `aws ec2 describe-volumes-modifications` shows the state: the new size can be used at optimizing, but the next change waits for completed, and optimizing can take hours on a large volume. Then they grow the partition and the file system inside Linux, as after the first change."
      },
      {
        "q": "A customer needs a 30 TiB volume and 40,000 IOPS. Does gp2 or gp3 fit?",
        "a": "gp3 fits, because it reaches 64 TiB and 80,000 IOPS. gp2 stops at 16 TiB and 16,000 IOPS."
      },
      {
        "q": "A customer has changed a volume four times since this morning, and all changes completed. Can they change it again now?",
        "a": "No. The limit is four changes in 24 hours, so they must wait, even though the last change has completed."
      }
    ],
    "sources": [
      { "title": "Amazon EBS document history", "url": "https://docs.aws.amazon.com/ebs/latest/userguide/doc-history.html", "why": "gp3 limits, Elastic Volumes changes, Recycle Bin and volume copies." },
      { "title": "Amazon EBS volume types", "url": "https://docs.aws.amazon.com/ebs/latest/userguide/ebs-volume-types.html", "why": "gp3 and gp2 limits, and Adaptive Volumes." },
      { "title": "EBS: monitor a volume change", "url": "https://docs.aws.amazon.com/ebs/latest/userguide/monitoring-volume-modifications.html", "why": "The modifying, optimizing and completed states, and how long optimizing takes." }
    ]
  },
  {
    "id": "chg-messages",
    "title": "What changed in 2025 and 2026: SQS, SNS and EventBridge",
    "roles": ["support"],
    "topics": ["web"],
    "order": 90,
    "from": "research/40-recent-changes-2025-2026-2026-12-23.md",
    "sub": "Bigger messages in SQS and SNS, and a new kind of EventBridge bus.",
    "when": "About 3 minutes",
    "summary": [
      "SQS has taken messages up to 1 MiB since August 2025, and SNS since September 2026.",
      "EventBridge has a new kind of custom event bus since September 2026."
    ],
    "blocks": [
      {
        "h": "Short answer",
        "ask": "How large can a message be in SQS and SNS?",
        "p": "Up to 1 MiB in both, but SNS needs a setting first. SQS has taken 1 MiB messages since August 2025, up from 256 KiB. SNS followed in September 2026, and only after you raise the topic's `MaximumMessageSize`. A topic set above 256 KiB delivers only to SQS, Data Firehose and Lambda, so email and HTTP subscribers need a topic that stays at 256 KiB.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "An SQS message can be up to 1 MiB since August 2025, up from 256 KiB.",
          "SNS takes 1 MiB since September 2026, but only after the topic's `MaximumMessageSize` is raised.",
          "A topic set above 256 KiB delivers only to SQS, Data Firehose and Lambda subscriptions, at most 100 of them.",
          "EventBridge has a newer kind of custom event bus since September 2026, which keeps events and has its own quotas."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**What is a classic bus in EventBridge?** The older kind of custom event bus. The newer kind arrived in September 2026.",
          "**What if the message must reach email subscribers?** Use a topic that stays at 256 KiB. A topic set above that can't deliver to email or HTTP.",
          "**What is different about the newer EventBridge buses?** They keep events, and they have their own quotas."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "\"SNS takes 1 MiB now, so any topic does.\" Each topic keeps its old limit until its `MaximumMessageSize` is raised. The same message can fail on one topic and pass on another.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "\"Just raise the limit on the topic.\" First check who subscribes. Above 256 KiB, the topic delivers only to SQS, Data Firehose and Lambda, at most 100 subscriptions.",
        "tier": "more",
        "part": "trap"
      },
      {
        "part": "deep",
        "h": "Most likely to come up",
        "ul": [
          "Since August 2025, an SQS message can be up to 1 MiB, up from 256 KiB. SNS followed in September 2026, but only after the topic's MaximumMessageSize is raised, so a large message can fail on one topic and pass on another. A topic set above 256 KiB delivers only to SQS, Data Firehose and Lambda subscriptions, at most 100 of them, so email and HTTP subscribers need a topic that stays at 256 KiB (as of December 2026).",
          "The newer custom event buses (September 2026), which keep events and have their own quotas, are explained in \"EventBridge, and choosing between SNS, SQS and Step Functions\"; the older kind is now called a classic bus."
        ],
        "tier": "more"
      },
      {
        "part": "deep",
        "h": "Good to know",
        "ul": [
          "Step Functions limits did not change (as of December 2026), and 256 KiB between steps is still one of them; \"Step Functions: one process, many steps\" lists them."
        ],
        "tier": "less"
      }
    ],
    "check": [
      {
        "q": "A 600 KB message goes into SQS fine but fails on SNS. Why?",
        "a": "SQS has taken up to 1 MiB since August 2025. Since September 2026 SNS takes 1 MiB too, but only after the topic's MaximumMessageSize is raised, so this topic still has the old limit, and the publish fails with an InvalidParameter error. Raising it works only if every subscription is SQS, Data Firehose or Lambda, at most 100 of them. Otherwise put the payload in S3 and send its address."
      },
      {
        "q": "A Step Functions workflow passes 600 KB from one step to the next and fails. Did the 2025 and 2026 changes help here?",
        "a": "No. The limit between steps is still 256 KiB, as of December 2026. The larger messages came to SQS and SNS, not to Step Functions."
      },
      {
        "q": "A topic has 150 Lambda subscriptions. Can you raise it to 1 MiB?",
        "a": "No. A topic set above 256 KiB can have at most 100 subscriptions, even when they are all SQS, Data Firehose or Lambda."
      }
    ],
    "sources": [
      { "title": "AWS What's New: SQS messages up to 1 MiB", "url": "https://aws.amazon.com/about-aws/whats-new/2025/08/amazon-sqs-max-payload-size-1mib/", "why": "The SQS change, August 2025." },
      { "title": "AWS What's New: SNS supports 1 MiB", "url": "https://aws.amazon.com/about-aws/whats-new/2026/09/amazon-sns-1mib-support/", "why": "The SNS change and the topic setting, September 2026." },
      { "title": "SNS: publishing large messages", "url": "https://docs.aws.amazon.com/sns/latest/dg/large-message-payloads.html", "why": "The InvalidParameter error and which subscriptions a large topic allows." },
      { "title": "EventBridge quotas", "url": "https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-quota.html", "why": "New custom event buses and classic buses." },
      { "title": "Step Functions quotas", "url": "https://docs.aws.amazon.com/step-functions/latest/dg/service-quotas.html", "why": "The limits that did not change." }
    ]
  },
  {
    "id": "chg-cdn",
    "title": "What changed in 2025 and 2026: CloudFront",
    "roles": ["support", "devops"],
    "topics": ["web"],
    "order": 90,
    "from": "research/40-recent-changes-2025-2026-2026-12-23.md",
    "sub": "Flat-rate plans, functions that can call out, and stricter TLS options.",
    "when": "About 3 minutes",
    "summary": [
      "CloudFront has offered flat-rate pricing plans since November 2025.",
      "Since November 2026, CloudFront Functions can call other services with `cf.fetch()`.",
      "Viewer mutual TLS and TLS 1.3-only policies arrived in 2025."
    ],
    "blocks": [
      {
        "h": "Short answer",
        "ask": "What has changed in CloudFront recently that a support engineer should know?",
        "p": "Three changes matter most: pricing, functions and TLS. A distribution can now be on a flat-rate plan, so a billing question starts with whether it is on one. CloudFront Functions can call other services with `cf.fetch()` since November 2026. There are also TLS 1.3-only security policies, so an old client can fail after a policy change.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "Since November 2025, a distribution can subscribe to a flat-rate pricing plan instead of paying by usage.",
          "Since November 2026, CloudFront Functions can call other services with `cf.fetch()`.",
          "CloudFront can check a certificate from the viewer, which is called mutual TLS.",
          "A security policy sets which TLS versions viewers may use.",
          "A TLS 1.3-only policy turns away clients that only speak TLS 1.2 or older."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**What are CloudFront Functions?** Small functions that run at the edge on every request. Before November 2026, they could not call other services.",
          "**What is a multi-tenant distribution?** One distribution that serves many customer domains, as a SaaS product needs. It arrived in April 2025.",
          "**What is new between CloudFront and the origin?** HTTP/2 to origins, a response completion timeout for all origins, and IPv6 to custom origins."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "\"A CloudFront bill always follows usage.\" A distribution can be on a flat-rate plan since November 2025. Check for a plan before you explain the bill.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "\"The strictest TLS policy is always the best choice.\" A TLS 1.3-only policy blocks old clients. If those clients matter, pick a policy that still allows TLS 1.2.",
        "tier": "more",
        "part": "trap"
      },
      {
        "part": "deep",
        "h": "Most likely to come up",
        "ul": [
          "Since November 2025, a distribution can subscribe to a flat-rate pricing plan instead of paying by usage. So a CloudFront billing question now starts with whether the distribution is on a plan.",
          "Since November 2026, CloudFront Functions, the small functions that run at the edge on every request, can call other services with `cf.fetch()`. Before, they could not make network calls.",
          "CloudFront can check a certificate from the viewer (mutual TLS, November 2025) and offers TLS 1.3-only security policies (2025). A security policy sets which TLS versions viewers may use, so an old client can fail after a change."
        ],
        "tier": "more"
      },
      {
        "part": "deep",
        "h": "Good to know",
        "ul": [
          "CloudFront can use HTTP/2 to origins (November 2026), set a response completion timeout for all origins (July 2025), and reach custom origins over IPv6 (September 2025).",
          "Multi-tenant distributions (April 2025) let one distribution serve many customer domains, as a SaaS product needs."
        ],
        "tier": "less"
      }
    ],
    "check": [
      {
        "q": "After a security policy change, some old devices can't load the site through CloudFront. What do you check?",
        "a": "Which security policy the distribution uses. A TLS 1.3-only policy, such as TLSv1.3_2025 (August 2025), turns away clients that only speak TLS 1.2 or older. Pick a policy that still allows TLS 1.2, such as TLSv1.2_2025 (October 2025), if those clients matter."
      },
      {
        "q": "A customer asks why their CloudFront bill doesn't match their traffic. What do you check first?",
        "a": "Check whether the distribution is on a flat-rate pricing plan. On a plan, the customer doesn't pay by usage."
      },
      {
        "q": "A customer wants only clients with a certificate to open their site through CloudFront. Can CloudFront check that?",
        "a": "Yes. Since November 2025, CloudFront supports mutual TLS with viewers, so it can check a certificate from the client."
      }
    ],
    "sources": [
      { "title": "CloudFront document history", "url": "https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/WhatsNew.html", "why": "Flat-rate plans, mutual TLS, security policies, origin options and multi-tenant distributions." },
      { "title": "AWS What's New: network calls from CloudFront Functions", "url": "https://aws.amazon.com/about-aws/whats-new/2026/11/cloudfront-functions-network-calls/", "why": "`cf.fetch()`, November 2026." }
    ]
  },
  {
    "id": "chg-vpc",
    "title": "What changed in 2025 and 2026: VPC",
    "roles": ["support", "devops"],
    "topics": ["netdeep"],
    "order": 90,
    "from": "research/40-recent-changes-2025-2026-2026-12-23.md",
    "sub": "A regional NAT gateway, a rule limit per security group, and a public IPv4 charge that did not change.",
    "when": "About 3 minutes",
    "summary": [
      "A regional NAT gateway needs no public subnet (November 2025).",
      "Each public IPv4 address still costs $0.005 per hour."
    ],
    "blocks": [
      {
        "h": "Short answer",
        "ask": "What is a regional NAT gateway, and how is it different from the older kind?",
        "p": "A regional NAT gateway is one gateway that covers all zones and needs no public subnet. The older kind lives in one zone, in a public subnet, so a team usually needs one for each zone. The regional one arrived in November 2025. It is still billed by the hour for each zone it runs in, and it can't do private NAT.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "A regional NAT gateway covers all zones with one gateway.",
          "It needs no public subnet.",
          "It is billed by the hour for each zone it runs in.",
          "The older kind lives in one zone, in a public subnet.",
          "Each public IPv4 address still costs $0.005 per hour, in use or idle."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**How many security groups can one network interface have?** 5 by default. That default did not change.",
          "**How many rules can a security group have?** 60 by default. Since December 2026, a group can set its own limit with MaxRules.",
          "**What limits MaxRules?** A quota of rules per network interface. It is 300 by default and can go up to 1,000, as of December 2026."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "\"One regional gateway means one hourly charge.\" It is billed by the hour for each zone it runs in, so one gateway in three zones has three hourly charges.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "\"An idle public IPv4 address is free.\" Each address costs $0.005 per hour, in use or idle. That is a common surprise on a bill.",
        "tier": "more",
        "part": "trap"
      },
      {
        "part": "deep",
        "h": "Most likely to come up",
        "ul": [
          "The regional NAT gateway (November 2025), one gateway for all zones with no public subnet, is explained in \"NAT gateway\".",
          "Each public IPv4 address still costs $0.005 per hour, in use or idle (as of December 2026). It is a common surprise on a bill, so count the addresses an account holds."
        ],
        "tier": "more"
      },
      {
        "part": "deep",
        "h": "Good to know",
        "ul": [
          "Since December 2026 a security group can set its own rule limit (MaxRules), checked against a quota of rules per network interface (300 by default, up to 1,000, as of December 2026). Without it, the defaults of 60 rules per group and 5 groups per interface still apply."
        ],
        "tier": "less"
      }
    ],
    "check": [
      {
        "q": "Why would a team pick a regional NAT gateway?",
        "a": "It needs no public subnet and covers all zones with one gateway, so there is one ID to route to and no gateway per zone to forget. The older kind lives in one zone, in a public subnet. The regional one is billed by the hour for each zone it runs in, and it can't do private NAT. When work starts in a new zone, it can take up to 60 minutes to expand there, and until then that traffic crosses zones."
      },
      {
        "q": "A customer sees a public IPv4 charge they didn't expect. What do you do?",
        "a": "Count the public IPv4 addresses the account holds, including idle ones. Each one costs $0.005 per hour, as of December 2026."
      },
      {
        "q": "A customer needs private NAT. Can they use a regional NAT gateway?",
        "a": "No. A regional NAT gateway can't do private NAT."
      }
    ],
    "sources": [
      { "title": "Amazon VPC document history", "url": "https://docs.aws.amazon.com/vpc/latest/userguide/WhatsNew.html", "why": "Regional NAT gateways, November 2025." },
      { "title": "Amazon VPC quotas", "url": "https://docs.aws.amazon.com/vpc/latest/userguide/amazon-vpc-limits.html", "why": "MaxRules and the security group defaults." },
      { "title": "Amazon VPC pricing", "url": "https://aws.amazon.com/vpc/pricing/", "why": "The public IPv4 charge, and regional NAT billed per zone." },
      { "title": "Regional NAT gateways", "url": "https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateways-regional.html", "why": "No public subnet, up to 60 minutes to expand, and no private NAT." }
    ]
  },
  {
    "id": "chg-tls",
    "title": "What changed in 2025 and 2026: TLS and certificates",
    "roles": ["support", "devops"],
    "topics": ["webbase"],
    "order": 90,
    "from": "research/40-recent-changes-2025-2026-2026-12-23.md",
    "sub": "Shorter certificates, no OCSP at Let's Encrypt, and post-quantum key exchange in normal use.",
    "when": "About 3 minutes",
    "summary": [
      "Since March 15, 2026, public certificates last at most 200 days, and from March 15, 2027 at most 100 days.",
      "Let's Encrypt ended OCSP and its expiry emails in 2025.",
      "Most human HTTPS connections to Cloudflare now use a post-quantum key exchange (as of December 2026), which makes the first TLS message larger."
    ],
    "blocks": [
      {
        "h": "Short answer",
        "ask": "Certificate lifetimes are getting shorter. What does that change for a team that runs a website?",
        "p": "It means renewal must be automatic, with your own alarm on the expiry date. Public certificates last at most 200 days since March 2026, 100 days from March 2027, and 47 days from 2029. Let's Encrypt also stopped its expiry emails in June 2025, so you can't wait for a warning. For a certificate in ACM, AWS's certificate service, I would alarm on the DaysToExpiry metric.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "Public certificates last at most 200 days since March 15, 2026, and at most 100 days from March 15, 2027.",
          "Renewal must be automatic, with an alarm on the expiry date as a backup.",
          "Let's Encrypt stopped its expiry emails on June 4, 2025.",
          "Let's Encrypt turned off OCSP, a live check for revoked certificates, so revocation now goes through lists of revoked certificates, called CRLs.",
          "Most human HTTPS connections to Cloudflare now use a post-quantum key exchange, which makes the first TLS message larger."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**How long do ACM public certificates last?** 198 days since February 2026, as of December 2026. ACM starts renewing them 45 days before expiry.",
          "**What about ACM certificates validated by email?** Move them to DNS validation. AWS plans to stop issuing them on March 31, 2027, and to stop renewing them on September 30, 2027.",
          "**Can you use a public certificate for mutual TLS clients?** Not for long. Let's Encrypt dropped client authentication in 2026, and Chrome's root program allows only server-only certificates issued from March 15, 2027. Use a private CA.",
          "**Who renews a certificate from ACM's ACME endpoint?** The ACME client renews it, not ACM. ACM has had these endpoints since June 2026."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "\"The CA will email us before the certificate expires.\" Let's Encrypt stopped those emails in June 2025. Your own monitoring must catch the expiry date.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "\"Our renewal timer runs every 60 days, so we are fine.\" Let's Encrypt plans 45-day certificates from February 16, 2028. A fixed 60-day timer would then run after the certificate has expired.",
        "tier": "more",
        "part": "trap"
      },
      {
        "part": "deep",
        "h": "Most likely to come up",
        "ul": [
          "The shrinking lifetimes (200 days from March 2026, 100 from 2027, 47 from 2029) are explained in \"On the way: certificates, DNS, CDNs, proxies and load balancers\"; since February 2026, ACM public certificates last 198 days (as of December 2026), and ACM starts renewing them 45 days before expiry.",
          "Let's Encrypt turned off OCSP in 2025, so revocation goes through CRLs (lists of revoked certificates), and it stopped expiry emails on June 4, 2025. Watching expiry is now the owner's job: automatic renewal, plus an alarm such as ACM's DaysToExpiry metric.",
          "Post-quantum key exchange (X25519MLKEM768) protected nearly 73% of human HTTPS connections to Cloudflare by December 2026. Why some old servers then fail, so that only the newest clients can't connect, is explained in \"TLS and certificates\"."
        ],
        "tier": "more"
      },
      {
        "part": "deep",
        "h": "Older material still says",
        "trap": "Check OCSP, or wait for the CA's expiry email. Let's Encrypt has offered neither since 2025, so expiry is caught by your own monitoring."
      },
      {
        "part": "deep",
        "h": "Good to know",
        "ul": [
          "Public certificates are becoming server-only: Let's Encrypt dropped client authentication from its default certificates in February 2026 and from all of them in July 2026, and Chrome's root program allows only server-only certificates issued from March 15, 2027. Mutual TLS, where the client also shows a certificate, then needs a private CA.",
          "ACM has had ACME endpoints since June 2026, so standard ACME clients can get certificates from it; the ACME client, not ACM, renews those. AWS plans to stop issuing email-validated ACM certificates on March 31, 2027 and to stop renewing them on September 30, 2027, so move them to DNS validation.",
          "Let's Encrypt's default certificates last 90 days (as of December 2026). It plans 64 days from February 10, 2027 and 45 days from February 16, 2028. A renewal timer fixed at 60 days is too slow for a 45-day certificate, and it leaves only 4 days on a 64-day one. \"On the way: certificates, DNS, CDNs, proxies and load balancers\" has the details.",
          "Since January 2026, Let's Encrypt offers 6-day certificates, also for IP addresses.",
          "Since November 21, 2025, Application and Network Load Balancers offer post-quantum key exchange in the security policies with PQ in their name, on TLS 1.3 only. As of December 2026, a new HTTPS listener made in the console gets ELBSecurityPolicy-TLS13-1-2-Res-PQ-2025-09 (TLS 1.2 and 1.3), but one made with the CLI, CloudFormation or the CDK without a policy gets ELBSecurityPolicy-2016-08, which still allows TLS 1.0 and 1.1 and has no TLS 1.3."
        ],
        "tier": "less"
      }
    ],
    "check": [
      {
        "q": "Only users on the newest phones fail to reach a customer's old on-premises server over HTTPS. What could it be?",
        "a": "The post-quantum key exchange. New clients send a larger first TLS message, and some old servers or network devices can't read it. Capture the handshake to confirm, then update the server or the device in the path."
      },
      {
        "q": "A customer's Let's Encrypt certificate expired, and nobody got a warning email. Why, and what do you set up?",
        "a": "Let's Encrypt stopped its expiry emails on June 4, 2025. Renew automatically, at about two thirds of the lifetime or as the ACME client's renewal information (ARI) suggests, and alarm on the expiry date yourself, for example on ACM's DaysToExpiry metric if the certificate is in ACM."
      },
      {
        "q": "A load balancer listener made with the CLI has no TLS 1.3. Why?",
        "a": "Probably no security policy was given. The listener then gets ELBSecurityPolicy-2016-08. That policy has no TLS 1.3 and still allows TLS 1.0 and 1.1."
      }
    ],
    "sources": [
      { "title": "CA/Browser Forum ballot SC-081", "url": "https://cabforum.org/2025/04/11/ballot-sc081v3-introduce-schedule-of-reducing-validity-and-data-reuse-periods/", "why": "The schedule of 200, 100 and 47 days." },
      { "title": "ACM document history", "url": "https://docs.aws.amazon.com/acm/latest/userguide/dochistory.html", "why": "198 days, renewal timing, ACME endpoints and email validation." },
      { "title": "AWS What's New: ACM moves from email to DNS validation", "url": "https://aws.amazon.com/about-aws/whats-new/2026/08/AWS-Certificate-Manager-Email-DNS-Switch/", "why": "No new email-validated certificates from March 31, 2027, and no renewals from September 30, 2027." },
      { "title": "Let's Encrypt: upcoming features", "url": "https://letsencrypt.org/upcoming-features/", "why": "OCSP, expiry emails, client authentication (February and July 2026) and the 64-day and 45-day dates." },
      { "title": "Let's Encrypt: decreasing certificate lifetimes to 45 days", "url": "https://letsencrypt.org/2025/12/02/from-90-to-45", "why": "Why a fixed 60-day renewal is too slow for 45-day certificates, and renewing at two thirds or with ARI." },
      { "title": "Let's Encrypt: 6-day and IP address certificates are generally available", "url": "https://letsencrypt.org/2026/01/15/6day-and-ip-general-availability", "why": "Short-lived and IP address certificates, January 2026." },
      { "title": "Cloudflare Radar 2026 year in review", "url": "https://blog.cloudflare.com/radar-2026-year-in-review/", "why": "The share of post-quantum connections." },
      { "title": "Apple: post-quantum TLS and legacy servers", "url": "https://support.apple.com/en-us/122756", "why": "Why some old servers fail on the larger first message." },
      { "title": "Chrome Root Program policy", "url": "https://googlechrome.github.io/chromerootprogram/crp/policy", "why": "Server-only certificates from March 15, 2027." },
      { "title": "Application Load Balancer: security policies", "url": "https://docs.aws.amazon.com/elasticloadbalancing/latest/application/describe-ssl-policies.html", "why": "PQ policies, and the default policy in the console and in the CLI, CloudFormation and the CDK." },
      { "title": "AWS What's New: load balancers support post-quantum key exchange", "url": "https://aws.amazon.com/about-aws/whats-new/2025/11/network-load-balancers-post-quantum-key-exchange-tls", "why": "The launch on November 21, 2025." }
    ]
  },
  {
    "id": "chg-browser",
    "title": "What changed in 2025 and 2026: cookies in the browser",
    "roles": ["support"],
    "topics": ["webbase"],
    "order": 90,
    "from": "research/40-recent-changes-2025-2026-2026-12-23.md",
    "sub": "Chrome kept third-party cookies, Safari allows partitioned ones again, and Chrome now asks before it opens an HTTP page.",
    "when": "About 3 minutes",
    "summary": [
      "Chrome keeps third-party cookies; in October 2025 Google decided to retire most Privacy Sandbox APIs, and Chrome has since removed them.",
      "Safari still blocks third-party cookies, but since Safari 26.2 it accepts partitioned ones.",
      "Since Chrome 154 (September 2026), Chrome asks the user before it opens a page over plain HTTP."
    ],
    "blocks": [
      {
        "h": "Short answer",
        "ask": "Did Chrome remove third-party cookies, and how is Safari different?",
        "p": "No, Chrome still allows third-party cookies, the cookies of another site embedded in a page. Safari still blocks them, but since Safari 26.2 it accepts partitioned cookies, which are kept separately for each site that embeds the content. So the classic support case is still a cookie that works in Chrome and fails in Safari. In Safari, any other cross-site cookie still needs the Storage Access API.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "Chrome keeps third-party cookies, because Google dropped the plan to remove them.",
          "Safari still blocks third-party cookies, but since version 26.2 (December 2025) it accepts cookies marked `Partitioned`.",
          "In Safari, any other cross-site cookie still needs the Storage Access API.",
          "Since Chrome 154 (September 2026), Chrome asks the user before it opens a page over plain HTTP when it can't reach the site over HTTPS.",
          "A site that only speaks HTTP, such as an S3 website endpoint, needs CloudFront or Amplify Hosting with a certificate in front."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**What happened to the Privacy Sandbox?** In October 2025 Google decided to retire most of its APIs, the tools meant to replace third-party cookies. Chrome has since removed them.",
          "**Does the new HTTP warning appear in local development?** No. `localhost` and local IP addresses are exempt.",
          "**Is the new cookie standard final?** Not quite. The rewrite, rfc6265bis, is approved and waits at the RFC Editor (as of December 2026)."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "\"Chrome is about to remove third-party cookies.\" Google dropped that plan, so the classic case is still a cookie that works in Chrome and fails in Safari.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "\"Safari 26.2 accepts cross-site cookies again.\" It accepts only partitioned ones. Every other cross-site cookie still needs the Storage Access API.",
        "tier": "more",
        "part": "trap"
      },
      {
        "part": "deep",
        "h": "Most likely to come up",
        "ul": [
          "Where Chrome and Safari stand on third-party cookies (as of December 2026) is explained in \"Cookies and sessions\". On October 17, 2025, Google also decided to retire most Privacy Sandbox APIs, the tools meant to replace those cookies, and Chrome has since removed them. CHIPS (partitioned cookies), FedCM (signing in with another site through the browser) and Private State Tokens stay.",
          "Safari 26.2 (December 2025) accepts Partitioned cookies again, as \"The browser: headers, cookies, caching and CORS\" explains; other cross-site cookies still need the Storage Access API.",
          "Since Chrome 154 (September 22, 2026), Chrome asks the user before it opens a page over plain HTTP when it can't reach the site over HTTPS, and an HTTP step in a redirect chain counts too. `localhost` and local IP addresses are exempt. So a site that only speaks HTTP, such as an S3 website endpoint, now shows a warning first: serve it through CloudFront or Amplify Hosting with a certificate."
        ],
        "tier": "more"
      },
      {
        "part": "deep",
        "h": "Older material still says",
        "trap": "Chrome is about to remove third-party cookies. Google dropped that plan, so the classic case is still a cookie that works in Chrome and fails in Safari."
      },
      {
        "part": "deep",
        "h": "Good to know",
        "ul": [
          "The rewrite of the cookie standard (rfc6265bis) is approved and waits at the RFC Editor (as of December 2026)."
        ],
        "tier": "less"
      }
    ],
    "check": [
      {
        "q": "An embedded chat widget keeps users signed in on Chrome but not on Safari. Why, and what helps?",
        "a": "Safari blocks third-party cookies and Chrome still allows them. Since Safari 26.2 a cookie marked Partitioned works inside each site that embeds the widget, so the widget can keep a session per site. For one session across sites it needs the Storage Access API."
      },
      {
        "q": "Since an autumn 2026 Chrome update, users see a warning before a customer's site opens, though the site still works after a click. What changed, and what is the fix?",
        "a": "Chrome 154 asks before it opens a page over plain HTTP. The site, or one step of a redirect on the way to it, answers only over HTTP, for example an S3 website endpoint. Serve every step over HTTPS, for example with CloudFront and an ACM certificate in front of the bucket."
      },
      {
        "q": "Which three tools from the Privacy Sandbox work stay?",
        "a": "CHIPS, which is partitioned cookies; FedCM, which is signing in with another site through the browser; and Private State Tokens."
      }
    ],
    "sources": [
      { "title": "Privacy Sandbox: next steps (April 2025)", "url": "https://privacysandbox.google.com/blog/privacy-sandbox-next-steps", "why": "Chrome keeps its current third-party cookie choice, with no new prompt." },
      { "title": "Privacy Sandbox: update on plans", "url": "https://privacysandbox.google.com/blog/update-on-plans-for-privacy-sandbox-technologies", "why": "Retired APIs and what stays, October 2025; the banner says Chrome has removed them." },
      { "title": "WebKit: Safari 26.2 features", "url": "https://webkit.org/blog/17640/webkit-features-for-safari-26-2/", "why": "Partitioned cookies in Safari again." },
      { "title": "IETF: rfc6265bis", "url": "https://datatracker.ietf.org/doc/draft-ietf-httpbis-rfc6265bis/", "why": "The status of the new cookie standard." },
      { "title": "Chrome 154 release notes", "url": "https://developer.chrome.com/release-notes/154", "why": "Stable on September 22, 2026, with Ask before HTTP on by default." },
      { "title": "Chromium: adapting your site to Ask-before-HTTP", "url": "https://chromium.googlesource.com/chromium/src/+show/main/docs/security/ask-before-http/ask-before-http-adoption-guide.md", "why": "When the warning shows, redirect steps, and the local addresses that are exempt." },
      { "title": "Amazon S3: website endpoints", "url": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/WebsiteEndpoints.html", "why": "S3 website endpoints don't support HTTPS; use CloudFront or Amplify Hosting." }
    ]
  },
  {
    "id": "chg-signin",
    "title": "What changed in 2025 and 2026: OAuth rules and passkeys",
    "roles": ["support", "solutions"],
    "topics": ["web"],
    "order": 90,
    "from": "research/40-recent-changes-2025-2026-2026-12-23.md",
    "sub": "The OAuth rules to cite now, where OAuth 2.1 stands, and why passkeys come up more often.",
    "when": "About 3 minutes",
    "summary": [
      "Cite RFC 9700 (January 2025) as today's OAuth best practice: don't use the implicit grant, never use the password grant, and use PKCE in every public client.",
      "OAuth 2.1 is still an IETF draft (as of December 2026), so say \"OAuth 2.0 with the RFC 9700 rules\".",
      "Passkeys are now common at large consumer services, so a sign-in case can involve one."
    ],
    "blocks": [
      {
        "h": "Short answer",
        "ask": "What is today's best practice for OAuth?",
        "p": "I follow RFC 9700, the OAuth 2.0 Security Best Current Practice from January 2025. It says don't use the implicit grant, never use the password grant, and use PKCE in every public client. So I use the authorization code flow with PKCE, which ties the login code to the app that asked for it. OAuth 2.1 gathers the same rules into one document, but it is still a draft as of December 2026.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "RFC 9700 from January 2025 is the document to cite for OAuth best practice.",
          "Don't use the implicit grant, and never use the password grant.",
          "Use the authorization code flow with PKCE, a check that ties the login code to the app that asked for it.",
          "OAuth 2.1 is still an IETF draft (as of December 2026), so I say \"OAuth 2.0 with the RFC 9700 rules\".",
          "Passkeys are now common at large consumer services, so a sign-in case can involve one."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**What do you ask first when a passkey sign-in fails?** Which device or password manager holds the passkey.",
          "**Does a passkey move to the user's new phone?** A synced passkey does, because it follows the user's account. A device-bound passkey does not.",
          "**How common are passkeys?** The FIDO Alliance estimated 7 billion in use in October 2026. At 15 large consumer services, more than a third of successful sign-ins use one."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "Using the implicit grant for a browser app, or the password grant for an app's own login page, as older guides teach. Both are out: use the authorization code flow with PKCE.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "\"OAuth 2.1 is the current standard.\" It is still a draft (as of December 2026). Cite OAuth 2.0 with the RFC 9700 rules.",
        "tier": "more",
        "part": "trap"
      },
      {
        "part": "deep",
        "h": "Most likely to come up",
        "ul": [
          "RFC 9700 (January 2025), the OAuth 2.0 Security Best Current Practice, is explained with its spoken answer in \"OAuth 2.0 and OpenID Connect\", under \"What is today's best practice for OAuth?\".",
          "A passkey is a key pair made for one site: the site keeps only the public key, and the private key stays on the device or in the user's password manager. It works only on the domain it was made for, so a fake site can't phish it. In a support case, ask which device or password manager holds it: a synced passkey follows the user's account to a new phone, a device-bound one does not."
        ],
        "tier": "more"
      },
      {
        "part": "deep",
        "h": "Older material still says",
        "trap": "Older guides teach the implicit grant for browser apps and the password grant for an app's own login page. Both are out: use the authorization code flow with PKCE."
      },
      {
        "part": "deep",
        "h": "Good to know",
        "ul": [
          "OAuth 2.1 gathers the RFC 9700 rules into one document, but it is still a draft: draft 18 is dated December 11, 2026 (as of December 2026).",
          "The FIDO Alliance estimated 7 billion passkeys in use in October 2026. Its Passkey Index of 15 large consumer services says more than a third of successful sign-ins there use one (as of October 2026)."
        ],
        "tier": "less"
      }
    ],
    "check": [
      {
        "q": "Which document do you cite for OAuth best practice, and what are its three main rules?",
        "a": "RFC 9700 from January 2025: don't use the implicit grant, never use the password grant, and use PKCE in every public client. OAuth 2.1 puts the same rules in one place, but it is still a draft."
      },
      {
        "q": "Why is a passkey hard to phish?",
        "a": "It is tied to the domain it was made for, and the private key never leaves the device or the password manager. A fake site on another domain gets nothing that it can use."
      },
      {
        "q": "What does a website store when a user creates a passkey?",
        "a": "Only the public key. The private key stays on the user's device or in the password manager."
      }
    ],
    "sources": [
      { "title": "IETF: RFC 9700, Best Current Practice for OAuth 2.0 Security", "url": "https://datatracker.ietf.org/doc/rfc9700/", "why": "Published January 2025: the grant rules and PKCE." },
      { "title": "IETF: The OAuth 2.1 Authorization Framework (draft)", "url": "https://datatracker.ietf.org/doc/draft-ietf-oauth-v2-1/", "why": "Still a draft; draft 18 of December 11, 2026." },
      { "title": "FIDO Alliance: passkeys", "url": "https://fidoalliance.org/passkeys/", "why": "What a passkey is, synced and device-bound passkeys." },
      { "title": "FIDO Alliance: 7 billion passkeys and counting", "url": "https://fidoalliance.org/7-billion-passkeys-and-counting-the-next-chapter-of-passwordless-authentication/", "why": "The October 2026 estimate and the Passkey Index." }
    ]
  },
  {
    "id": "chg-linux-short",
    "title": "What changed in 2025 and 2026: Linux distributions and systemd",
    "roles": ["support", "devops"],
    "topics": ["linux"],
    "order": 90,
    "from": "research/40-recent-changes-2025-2026-2026-12-23.md",
    "sub": "Amazon Linux 2 ended, Ubuntu 26.04 changed many defaults, and systemd dropped old parts.",
    "when": "About 3 minutes",
    "summary": [
      "Amazon Linux 2 support ended on June 30, 2026; Amazon Linux 2023 is supported until June 2029.",
      "Ubuntu 26.04 LTS (April 2026) changed sudo, the core commands, time sync and the journal default.",
      "Ask for `cat /etc/os-release` before you quote a default."
    ],
    "blocks": [
      {
        "h": "Short answer",
        "ask": "What has changed recently in the Linux distributions that customers run?",
        "p": "Amazon Linux 2 support ended on June 30, 2026, so it no longer gets standard security updates. Amazon Linux 2023 is supported until June 2029. Ubuntu 26.04 LTS also changed many defaults, such as sudo, the core commands, time sync and the journal. Because defaults now differ by version, I ask for `cat /etc/os-release` before I quote one.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "Amazon Linux 2 support ended on June 30, 2026, so it no longer gets standard security updates.",
          "Amazon Linux 2023 is supported until June 2029.",
          "Ubuntu 26.04 LTS (April 2026) brought sudo-rs, core commands written in Rust (except `cp`, `mv` and `rm`), and chrony for time sync on new installs.",
          "systemd 259 keeps the journal, the system log, on disk by default, but Amazon Linux 2023 has systemd 252 and follows the older rule.",
          "I ask for `cat /etc/os-release` before I quote a default."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**An old service starts from `/etc/init.d`. What happens on newer systems?** It needs a systemd unit file. systemd 260 removed SysV init scripts, and Ubuntu 26.04 is the last Ubuntu that runs them.",
          "**Can a customer move to Amazon Linux 2027?** Only as a preview, which started in September 2026 with SELinux enforcing. The supported version is Amazon Linux 2023, until June 2029.",
          "**What changed in OpenSSH 10?** It dropped DSA keys and moved to a post-quantum key exchange (April 2025).",
          "**Which systemd version removed cgroup v1?** systemd 258, in September 2025. cgroup v1 is the old way Linux limits a group of processes."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "\"Amazon Linux 2 is the current Amazon Linux.\" It has been out of support since June 30, 2026.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Quoting one journal default for every server. systemd 259 keeps the journal on disk by default, but Amazon Linux 2023 has systemd 252, where the older rule still applies.",
        "tier": "more",
        "part": "trap"
      },
      {
        "part": "deep",
        "h": "Most likely to come up",
        "ul": [
          "Amazon Linux 2 support ended on June 30, 2026, so it no longer gets standard security updates, and Amazon Linux 2023 is supported until June 2029. Amazon Linux 2027 has been a preview since September 2026, with SELinux enforcing, as \"SELinux and AppArmor (basics)\" explains.",
          "Ubuntu 26.04 LTS (April 2026) brought sudo-rs, Rust coreutils (with `cp`, `mv` and `rm` still from GNU), chrony with NTS on new installs, Dracut and APT 3 without apt-key; \"Amazon Linux or Ubuntu: what matters\" compares the two.",
          "systemd 259 (December 2025) keeps the journal on disk by default; Amazon Linux 2023 has systemd 252, so the older rule in \"Logs: journalctl, /var/log and app logs\" still applies there."
        ],
        "tier": "more"
      },
      {
        "part": "deep",
        "h": "Older material still says",
        "trap": "Amazon Linux 2 is the current Amazon Linux. It has been out of support since June 30, 2026."
      },
      {
        "part": "deep",
        "h": "Good to know",
        "ul": [
          "systemd 258 (September 2025) removed cgroup v1, and systemd 260 (March 2026) removed SysV init scripts; Ubuntu 26.04 is the last Ubuntu that runs them. An old service that starts from `/etc/init.d` needs a unit file on newer systems.",
          "Debian 13 (August 2025) keeps /tmp in RAM (a tmpfs), as Ubuntu 26.04 does, so files there are gone after a reboot. On new installs Debian also deletes files in /tmp 10 days after their last use and files in /var/tmp after 30 days.",
          "OpenSSH 10 (April 2025) dropped DSA keys and moved to a post-quantum key exchange; what that breaks, and the fix, are in the Linux topic \"Permission denied (publickey)\" and a lost key."
        ],
        "tier": "less"
      }
    ],
    "check": [
      {
        "q": "A customer says their logs vanish after every reboot. What do you ask first?",
        "a": "Which distribution and version, with `cat /etc/os-release`. On systemd 259 and later, as on Ubuntu 26.04, the journal stays on disk by default. On Amazon Linux 2023 (systemd 252) it stays only if `/var/log/journal` exists."
      },
      {
        "q": "On a Debian 13 server, files in `/tmp` are gone after a reboot. Why?",
        "a": "Debian 13 keeps `/tmp` in RAM (a tmpfs), as Ubuntu 26.04 does. A reboot clears it."
      },
      {
        "q": "An old setup guide for Ubuntu uses `apt-key`, and the command fails on 26.04. Why?",
        "a": "Ubuntu 26.04 has APT 3, which comes without `apt-key`."
      }
    ],
    "sources": [
      { "title": "Amazon Linux 2 FAQs", "url": "https://aws.amazon.com/amazon-linux-2/faqs/", "why": "The end of support on June 30, 2026." },
      { "title": "AWS What's New: Amazon Linux 2027 preview", "url": "https://aws.amazon.com/about-aws/whats-new/2026/09/announcing-amazon-linux-2027/", "why": "The preview and its SELinux default." },
      { "title": "Ubuntu 26.04 LTS release notes for LTS users", "url": "https://documentation.ubuntu.com/release-notes/26.04/summary-for-lts-users/", "why": "The changed defaults." },
      { "title": "systemd 259 release", "url": "https://github.com/systemd/systemd/releases/tag/v259", "why": "The journal on disk by default." },
      { "title": "systemd NEWS", "url": "https://raw.githubusercontent.com/systemd/systemd/main/NEWS", "why": "cgroup v1 and SysV script removals." },
      { "title": "Debian 13 release notes: issues", "url": "https://www.debian.org/releases/trixie/release-notes/issues.en.html", "why": "/tmp in RAM and the cleanup of old files." },
      { "title": "OpenSSH release notes", "url": "https://www.openssh.org/releasenotes.html", "why": "10.0 (April 9, 2025): post-quantum default, DSA removed; 10.1 (October 6, 2025): the warning." }
    ]
  },
  {
    "id": "chg-docker",
    "title": "What changed in 2025 and 2026: Docker",
    "roles": ["support", "devops"],
    "topics": ["docker"],
    "order": 90,
    "from": "research/40-recent-changes-2025-2026-2026-12-23.md",
    "sub": "Docker Hub kept its limits, Engine 29 changed its image store, and Compose v1 is gone.",
    "when": "About 3 minutes",
    "summary": [
      "Docker Hub allows 100 pulls per 6 hours without login and 200 with a free account.",
      "Docker Engine 29 (November 2025) uses the containerd image store on new installs.",
      "Use `docker compose`; the old `docker-compose` v1 is retired."
    ],
    "blocks": [
      {
        "h": "Short answer",
        "ask": "What has changed in Docker recently that can break a build?",
        "p": "The three things I'd check are Docker Hub's pull limits, Docker Engine 29 and the old `docker-compose` command. Docker Hub allows 100 pulls per 6 hours without login and 200 with a free account. Engine 29 at first refused clients older than API v1.44, so an old CI client can fail right after an upgrade. Compose v1 is retired, so scripts should call `docker compose`.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "Docker Hub allows 100 pulls per 6 hours without login and 200 with a free account (as of December 2026).",
          "A build server that pulls without logging in hits the limit first, so log in or pull from your own registry.",
          "Docker Engine 29 (November 2025) uses the containerd image store on new installs.",
          "An API version error right after an engine upgrade points to an old client.",
          "The command is `docker compose`, because the old `docker-compose` v1 is retired."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**Which API versions does Engine 29 accept?** At first v1.44 and later. Version 29.3.0 (March 2026) lowered the minimum to v1.40.",
          "**Do paid Docker plans have a pull limit?** No, there is no pull limit within fair use (as of December 2026).",
          "**Does a compose file still need the `version:` line?** No, the line is optional.",
          "**Does Engine 29 still run on cgroup v1?** Yes. cgroup v1, the old way Linux limits processes, is deprecated but supported until at least May 2029."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "\"Docker Hub cut its pull limits on April 1, 2025.\" Those stricter limits were planned but never enforced. The limits are 100 pulls per 6 hours without login and 200 with a free account.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Relying on Docker Content Trust in the `docker` command to check signed images. Engine 29 removed it from the CLI.",
        "tier": "more",
        "part": "trap"
      },
      {
        "part": "deep",
        "h": "Most likely to come up",
        "ul": [
          "Docker Hub allows 100 pulls per 6 hours without login, 200 with a free account and no pull limit within fair use on paid plans (as of December 2026); the stricter limits planned for April 1, 2025 were never enforced. A build server that pulls without logging in hits the limit first, so log in or pull from your own registry.",
          "Docker Engine 29 (November 2025) uses the containerd image store on new installs, and it refused clients older than API v1.44 until 29.3.0 (March 2026) lowered the minimum to v1.40. An old CI client that fails with an API version error right after an engine upgrade points here.",
          "The command is `docker compose` (Compose v2, now v5); the old `docker-compose` v1 is retired, and the `version:` line in a compose file is optional."
        ],
        "tier": "more"
      },
      {
        "part": "deep",
        "h": "Good to know",
        "ul": [
          "Engine 29 removed Docker Content Trust from the CLI and deprecated cgroup v1, which it still supports until at least May 2029.",
          "Docker Hardened Images have been free since December 2025; \"Image security: scan, list, sign\" covers where they fit."
        ],
        "tier": "less"
      }
    ],
    "check": [
      {
        "q": "CI builds fail with a pull rate limit error every afternoon. What do you suggest?",
        "a": "The runners pull without logging in, so they count against the 100 pulls per 6 hours that anonymous pulls get. That limit counts per IP address, so runners behind one NAT gateway share it. Log in to Docker Hub with an account, or copy the base images into your own registry, such as ECR, and pull from there."
      },
      {
        "q": "Which image store does a new install of Docker Engine 29 use?",
        "a": "The containerd image store. Engine 29 came out in November 2025."
      },
      {
        "q": "A deploy script still calls `docker-compose`. What do you change?",
        "a": "Call `docker compose` instead. That is Compose v2, now v5, and the old v1 command is retired."
      }
    ],
    "sources": [
      { "title": "Docker Hub usage and limits", "url": "https://docs.docker.com/docker-hub/usage/", "why": "The pull limits." },
      { "title": "Docker: revisiting Docker Hub policies", "url": "https://www.docker.com/blog/revisiting-docker-hub-policies-prioritizing-developer-experience/", "why": "The stricter limits that were never enforced." },
      { "title": "Docker Engine release notes", "url": "https://docs.docker.com/engine/release-notes/", "why": "Engine 29: image store, API versions and Content Trust." },
      { "title": "Docker Compose history", "url": "https://docs.docker.com/compose/intro/history/", "why": "Compose v1 retired, and the `version:` line." },
      { "title": "Docker Hardened Images for every developer", "url": "https://www.docker.com/blog/docker-hardened-images-for-every-developer/", "why": "Free since December 2025." }
    ]
  },
  {
    "id": "chg-k8s",
    "title": "What changed in 2025 and 2026: Kubernetes and Helm",
    "roles": ["support", "devops"],
    "topics": ["k8s"],
    "order": 90,
    "from": "research/40-recent-changes-2025-2026-2026-12-23.md",
    "sub": "Ingress NGINX retired, cgroup v1 refused, Helm 4, and features that became generally available.",
    "when": "About 3 minutes",
    "summary": [
      "Ingress NGINX was retired in March 2026; new work goes to the Gateway API.",
      "Since 1.35 the kubelet refuses cgroup v1 nodes by default, and 1.35 is the last version for containerd 1.x.",
      "Helm 3 is planned to get security fixes only until February 10, 2027."
    ],
    "blocks": [
      {
        "h": "Short answer",
        "ask": "What would you check before you upgrade a Kubernetes cluster today?",
        "p": "I'd check the node images, the ingress controller and the Helm version. Since 1.35 the kubelet, the agent on each node, refuses to start on cgroup v1 by default, and 1.35 is the last version that supports containerd 1.x. Ingress NGINX was retired in March 2026, so new work goes to the Gateway API. Helm 3 gets only security fixes, planned to end on February 10, 2027.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "Since 1.35 the kubelet by default refuses to start on a node with cgroup v1, the old way Linux limits a group of processes.",
          "Version 1.35 is the last one that supports containerd 1.x, so an old node image can fail to join after an upgrade.",
          "Ingress NGINX was retired in March 2026, and its replacement is the Gateway API.",
          "Helm 3 gets only security fixes, planned to end on February 10, 2027 (as of December 2026).",
          "Version 1.38 is the newest, and 1.35 is scheduled to reach end of life on February 28, 2027 (as of December 2026)."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**Which objects does the Gateway API use?** GatewayClass, Gateway and HTTPRoute.",
          "**What do you update in your scripts for Helm 4?** The flags that Helm 4 renamed. For example, `--atomic` became `--rollback-on-failure`.",
          "**How do you run a sidecar container now?** As an init container with `restartPolicy: Always`, which runs beside the app. It has been generally available since 1.33.",
          "**Is kube-proxy's IPVS mode still a good choice?** No. It is deprecated and planned to be off by default from 1.40. iptables stays the default."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "Choosing Ingress NGINX for new work. It was retired in March 2026, so new work goes to the Gateway API.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "\"nftables is now the default mode of kube-proxy.\" The nftables mode is generally available, but iptables stays the default.",
        "tier": "more",
        "part": "trap"
      },
      {
        "part": "deep",
        "h": "Most likely to come up",
        "ul": [
          "Version 1.38 (December 2026) is the newest, and 1.35 is scheduled to reach end of life on February 28, 2027 (as of December 2026); \"Drains, upgrades and disruption budgets\" explains the support window.",
          "The retirement of Ingress NGINX (March 2026) is in \"Ingress and Gateway: traffic from outside\"; its replacement is the Gateway API (GatewayClass, Gateway and HTTPRoute), whose v1.7 came out in October 2026.",
          "Since 1.35 (December 2025) the kubelet by default refuses to start on a node with cgroup v1, the old way Linux limits a group of processes, and 1.35 is the last version that supports containerd 1.x. So an old node image can fail to join after an upgrade.",
          "Helm 4 (November 2025) renamed flags, as \"Helm: charts, values and a failed release\" shows, and Helm 3 gets only security fixes, planned to end on February 10, 2027 (as of December 2026; the date has moved once)."
        ],
        "tier": "more"
      },
      {
        "part": "deep",
        "h": "Good to know",
        "ul": [
          "Sidecar containers have been generally available since 1.33 (April 2025): an init container with `restartPolicy: Always` that runs beside the app. In-place Pod resize, which changes CPU and memory without a restart, has been generally available since 1.35.",
          "The HPA (Horizontal Pod Autoscaler, which adds or removes Pods) can scale to zero as a beta in 1.37. It's on by default, but only with metrics from outside the Pods, such as a queue length (object or external metrics). kube-proxy's IPVS mode is deprecated and planned to be off by default from 1.40, kube-dns is deprecated, and kube-proxy's nftables mode is generally available, though iptables stays the default."
        ],
        "tier": "less"
      }
    ],
    "check": [
      {
        "q": "After an upgrade past 1.35, new nodes never become Ready. What do you check?",
        "a": "The node image: its cgroup version and its containerd version. Since 1.35 the kubelet refuses cgroup v1 by default, and 1.35 is the last version that supports containerd 1.x. The kubelet log on the node says which one it is."
      },
      {
        "q": "Can you change a Pod's CPU and memory without a restart?",
        "a": "Yes, with in-place Pod resize. It has been generally available since 1.35."
      },
      {
        "q": "Can the Horizontal Pod Autoscaler scale to zero?",
        "a": "Yes, as a beta in 1.37 that is on by default. It works only with metrics from outside the Pods, such as a queue length."
      }
    ],
    "sources": [
      { "title": "Kubernetes releases", "url": "https://kubernetes.io/releases/", "why": "Current versions and end of life dates." },
      { "title": "Kubernetes 1.35 release", "url": "https://kubernetes.io/blog/2025/12/17/kubernetes-v1-35-release/", "why": "cgroup v1, containerd 1.x, in-place resize and IPVS." },
      { "title": "Kubernetes 1.33 release", "url": "https://kubernetes.io/blog/2025/04/23/kubernetes-v1-33-release/", "why": "Sidecar containers and nftables mode generally available." },
      { "title": "Kubernetes 1.37 release", "url": "https://kubernetes.io/blog/2026/08/26/kubernetes-v1-37-release/", "why": "HPA scale to zero in beta, and kube-dns deprecated." },
      { "title": "Ingress NGINX retirement", "url": "https://kubernetes.io/blog/2025/11/11/ingress-nginx-retirement/", "why": "The retirement in March 2026." },
      { "title": "Gateway API releases", "url": "https://github.com/kubernetes-sigs/gateway-api/releases", "why": "Gateway API v1.7." },
      { "title": "Helm 4 released", "url": "https://helm.sh/blog/helm-4-released", "why": "Helm 4.0.0 (November 2025) and server-side apply." },
      { "title": "Helm 4 overview", "url": "https://helm.sh/docs/overview/", "why": "The renamed flags, such as `--atomic` to `--rollback-on-failure`." },
      { "title": "Kubernetes: virtual IPs and service proxies", "url": "https://kubernetes.io/docs/reference/networking/virtual-ips/", "why": "iptables as the default mode, and the IPVS plan." },
      { "title": "Helm 3 end of life", "url": "https://helm.sh/blog/helm-v3-end-of-life", "why": "Security fixes until February 10, 2027." }
    ]
  },
  {
    "id": "chg-ecs-eks",
    "title": "What changed in 2025 and 2026: ECS and EKS",
    "roles": ["support", "devops"],
    "topics": ["containers"],
    "order": 90,
    "from": "research/40-recent-changes-2025-2026-2026-12-23.md",
    "sub": "ECS logs no longer block the app, ECS runs blue/green by itself, and EKS can roll back an upgrade.",
    "when": "About 3 minutes",
    "summary": [
      "Since June 2025, ECS uses the non-blocking log mode by default, so log lines can be dropped.",
      "EKS can roll a cluster back one minor version within 7 days of an in-place upgrade."
    ],
    "blocks": [
      {
        "h": "Short answer",
        "ask": "What has changed recently in ECS and EKS that matters in a support case?",
        "p": "ECS can now drop log lines instead of stalling the app, ECS runs blue/green and canary deployments by itself, and EKS can roll back an upgrade. The log change dates from June 2025, when non-blocking mode became the default. So missing lines don't prove a crash. An EKS rollback covers one minor version, within 7 days of an in-place upgrade.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "Since June 2025 ECS uses the non-blocking log driver mode by default, so a slow log destination no longer stalls the app.",
          "In that mode, log lines can be dropped when the buffer fills, so missing lines are not proof of a crash.",
          "ECS runs blue/green, linear and canary deployments by itself.",
          "EKS can roll a cluster back one minor version within 7 days of an in-place upgrade (as of December 2026).",
          "An EKS rollback does not cover add-ons or Fargate pods."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**A task must keep every log line. What do you set?** Set `mode` to `blocking` in the task's log settings. The account can also set `defaultLogDriverMode`.",
          "**How big is the ECS log buffer?** About 10 MB by default. The `max-buffer-size` option sets it.",
          "**Can you roll back the automatic upgrade at the end of extended support?** No, that upgrade can't be undone.",
          "**How long does EKS support a Kubernetes version?** 14 months of standard support, then 12 months of extended support."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "\"The logs stop, so the app crashed.\" In non-blocking mode, the default since June 2025, lines can be dropped when the buffer fills. So missing lines are not proof of a crash.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "\"An EKS upgrade can never be undone.\" EKS can roll back one minor version within 7 days of an in-place upgrade.",
        "tier": "more",
        "part": "trap"
      },
      {
        "part": "deep",
        "h": "Most likely to come up",
        "ul": [
          "Since June 2025 ECS uses the non-blocking log driver mode by default. A slow log destination no longer stalls the app, but log lines can be dropped when the buffer fills, so missing lines are a known cause, not proof of a crash. The buffer is set by `max-buffer-size` (10m, about 10 MB, by default); a task that must keep every line can set `mode` to `blocking` in its log settings, or the account can set `defaultLogDriverMode`.",
          "ECS runs blue/green (July 2025) and linear and canary deployments (October 2025) by itself, as \"ECS and ECR: tasks, services and image pulls\" explains.",
          "EKS can roll a cluster back one minor version within 7 days of an in-place upgrade (as of December 2026). Managed node groups that are on the new version go back first, add-ons are not rolled back, Fargate pods are not rolled back (delete the ones on the new version first), and the automatic upgrade at the end of extended support can't be undone."
        ],
        "tier": "more"
      },
      {
        "part": "deep",
        "h": "Good to know",
        "ul": [
          "EKS has 1.35 to 1.37 in standard support and 1.32 to 1.34 in extended support, and Kubernetes 1.38 is not on EKS yet (as of December 2026). Each version gets 14 months of standard support, then 12 months of extended support."
        ],
        "tier": "less"
      }
    ],
    "check": [
      {
        "q": "A customer upgraded EKS from 1.36 to 1.37 yesterday and their app broke. Can they go back?",
        "a": "Yes: within 7 days of an in-place upgrade, EKS can roll back one minor version. Rollback readiness insights in the console list what blocks it. Managed node groups on 1.37 must go back first, add-ons stay as they are and need a check by hand, and Fargate pods on 1.37 must be deleted first, because EKS can't roll them back."
      },
      {
        "q": "A team wants canary deployments for an ECS service. Do they need CodeDeploy?",
        "a": "No. Since October 2025 ECS does linear and canary deployments itself, and blue/green since July 2025, when the service's deployment controller is ECS. Traffic moves through an Application or Network Load Balancer, Service Connect or VPC Lattice. During each bake time, a wait after traffic moves, a CloudWatch alarm can roll it back. CodeDeploy still works for services that use it."
      },
      {
        "q": "Which Kubernetes versions are in standard support on EKS?",
        "a": "1.35 to 1.37. Versions 1.32 to 1.34 are in extended support, and 1.38 is not on EKS yet (as of December 2026)."
      }
    ],
    "sources": [
      { "title": "Amazon ECS document history", "url": "https://docs.aws.amazon.com/AmazonECS/latest/developerguide/document_history.html", "why": "The non-blocking log default and the built-in deployment types." },
      { "title": "EKS Kubernetes versions", "url": "https://docs.aws.amazon.com/eks/latest/userguide/kubernetes-versions.html", "why": "Versions in standard and extended support." },
      { "title": "EKS: roll back a cluster upgrade", "url": "https://docs.aws.amazon.com/eks/latest/userguide/rollback-cluster.html", "why": "The 7 days and the limits of a rollback." },
      { "title": "ECS API: LogConfiguration", "url": "https://docs.aws.amazon.com/AmazonECS/latest/APIReference/API_LogConfiguration.html", "why": "The `mode` and `max-buffer-size` options, and lost lines when the buffer fills." },
      { "title": "ECS: resources for blue/green, linear and canary", "url": "https://docs.aws.amazon.com/AmazonECS/latest/developerguide/blue-green-deployment-implementation.html", "why": "The load balancer, Service Connect or VPC Lattice that moves traffic." }
    ]
  },
  {
    "id": "chg-pipeline",
    "title": "What changed in 2025 and 2026: pipelines and GitHub Actions",
    "roles": ["support", "devops"],
    "topics": ["pipetools"],
    "order": 90,
    "from": "research/40-recent-changes-2025-2026-2026-12-23.md",
    "sub": "Pinned actions, stricter rules for forks, a new OIDC subject format, and newer runners.",
    "when": "About 3 minutes",
    "summary": [
      "Pin each GitHub Action to a full commit SHA; the March 2025 tj-actions attack is the reason.",
      "Since December 2, 2026, `pull_request_target` is blocked by default in public repositories on GitHub.com.",
      "OIDC subjects for repositories created or renamed after July 15, 2026 contain IDs."
    ],
    "blocks": [
      {
        "h": "Short answer",
        "ask": "How do you keep a GitHub Actions pipeline secure?",
        "p": "I start by pinning every action to a full commit SHA, because a tag can be moved to other code. The standard example is tj-actions/changed-files, which was compromised in March 2025. I also keep a fork's code away from the secrets, and GitHub.com now blocks the `pull_request_target` trigger by default in public repositories. For deploys with OIDC, I check that the AWS trust policy matches the repository's `sub` claim.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "Pin each action to a full commit SHA instead of a tag.",
          "The reason to give is the tj-actions/changed-files attack of March 2025 (CVE-2025-30066).",
          "Since December 2, 2026, `pull_request_target` is blocked by default in public repositories on GitHub.com.",
          "For repositories created, renamed or transferred after July 15, 2026, the `sub` claim, which names the repository in an OIDC token, includes IDs.",
          "An AWS trust policy written for the old `repo:owner/name` pattern then stops matching."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**How can an admin enforce pinning?** By policy. Since August 2025, admins can require that every action is pinned to a full commit SHA.",
          "**A deploy fails with AccessDenied after a repository was renamed. Why?** The OIDC `sub` claim now includes IDs, so the old `repo:owner/name` pattern in the AWS trust policy no longer matches.",
          "**Do older repositories get the new `sub` format?** No, they keep the old form unless an owner opts in.",
          "**What does `actions/checkout` do with a fork's code?** Since v7 (June 2026), it refuses that code under the `pull_request_target` trigger."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "\"A version tag such as v4 is a safe pin.\" A tag can be moved to other code. A full commit SHA can't change.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "\"CodeCommit is closed to new customers.\" It has taken new customers again since November 2025. CodeCatalyst is the one that takes none.",
        "tier": "more",
        "part": "trap"
      },
      {
        "part": "deep",
        "h": "Most likely to come up",
        "ul": [
          "A popular action, tj-actions/changed-files, was compromised in March 2025 (CVE-2025-30066). It is the standard reason to pin each action to a full commit SHA instead of a tag, and since August 2025 admins can require that by policy.",
          "The block on `pull_request_target` in public repositories (December 2026) is in \"Secrets in a pipeline, and OIDC\"; since v7 (June 2026, backported in July 2026), `actions/checkout` also refuses a fork's code under that trigger.",
          "For repositories created, renamed or transferred after July 15, 2026, the OIDC `sub` claim includes IDs. An AWS trust policy written for the old `repo:owner/name` pattern then stops matching, and the deploy fails with AccessDenied. Older repositories keep the old form unless an owner opts in."
        ],
        "tier": "more"
      },
      {
        "part": "deep",
        "h": "Good to know",
        "ul": [
          "Since November 2026, `ubuntu-latest` means Ubuntu 26.04, and actions run on Node 24 because Node 20 was removed from runners in September 2026.",
          "Since December 8, 2025, a `pull_request_target` run always takes its workflow file and commit from the default branch, so an old workflow left on another branch can't run with the secrets.",
          "Jenkins needs Java 21 or 25 from LTS 2.555.1 (April 2026).",
          "CodeCommit has taken new customers again since November 2025, as \"Comparisons people confuse\" notes, while CodeCatalyst has taken none since November 2025."
        ],
        "tier": "less"
      }
    ],
    "check": [
      {
        "q": "Why pin an action to a SHA when a tag like v4 is easier to read?",
        "a": "A tag can be moved to other code, as in the tj-actions attack of March 2025, and every workflow that uses it then runs that code with its secrets. A full commit SHA can't change, and a comment with the version number keeps it readable. A workflow lockfile, `.github/workflows/actions.lock` made with the `gh actions-lock` extension, fixes every action the same way, and GitHub calls it the better option (as of December 2026)."
      },
      {
        "q": "A job on `ubuntu-latest` broke in November 2026 with no change in the code. What do you suspect?",
        "a": "The runner image. Since November 2026, `ubuntu-latest` means Ubuntu 26.04."
      },
      {
        "q": "Which Java versions does Jenkins need now?",
        "a": "Java 21 or 25, starting with LTS 2.555.1 from April 2026."
      }
    ],
    "sources": [
      { "title": "CISA: tj-actions/changed-files compromise", "url": "https://www.cisa.gov/news-events/alerts/2025/03/18/supply-chain-compromise-third-party-tj-actionschanged-files-cve-2025-30066-and-reviewdogaction", "why": "The March 2025 attack." },
      { "title": "GitHub: policy for blocking and SHA pinning actions", "url": "https://blog.github.com/changelog/2025-08-15-github-actions-policy-now-supports-blocking-and-sha-pinning-actions/", "why": "Requiring SHA pins by policy." },
      { "title": "GitHub: pull_request_target blocked by default", "url": "https://blog.github.com/changelog/2026-11-02-pull_request_target-blocked-by-default-december-2/", "why": "The block from December 2, 2026." },
      { "title": "GitHub: immutable subject claims for OIDC tokens", "url": "https://blog.github.com/changelog/2026-04-23-immutable-subject-claims-for-github-actions-oidc-tokens/", "why": "The new `sub` format after July 15, 2026." },
      { "title": "GitHub: Ubuntu 26.04 and the ubuntu-latest move", "url": "https://blog.github.com/changelog/2026-09-17-ubuntu-26-generally-available-and-latest-migration/", "why": "What `ubuntu-latest` means now." },
      { "title": "Jenkins Java support policy", "url": "https://www.jenkins.io/doc/book/platform-information/support-policy-java/", "why": "Which Java versions Jenkins supports." },
      { "title": "Jenkins upgrade guide: 2.555", "url": "https://www.jenkins.io/doc/upgrade-guide/2.555/", "why": "Java 21 or 25 required from LTS 2.555.1." },
      { "title": "GitHub: pull_request_target uses the default branch", "url": "https://blog.github.com/changelog/2025-11-07-actions-pull_request_target-and-environment-branch-protections-changes/", "why": "The change of December 8, 2025." },
      { "title": "GitHub: workflow dependency lockfiles", "url": "https://docs.github.com/en/actions/concepts/security/workflow-dependency-lockfiles", "why": "The lockfile as the other way to pin actions." },
      { "title": "CodeCommit document history", "url": "https://docs.aws.amazon.com/codecommit/latest/userguide/history.html", "why": "Open to new customers again on November 25, 2025." },
      { "title": "Amazon CodeCatalyst", "url": "https://aws.amazon.com/codecatalyst/", "why": "Closed to new customers from November 7, 2025." }
    ]
  },
  {
    "id": "chg-terraform",
    "title": "What changed in 2025 and 2026: Terraform",
    "roles": ["support", "devops"],
    "topics": ["iac"],
    "order": 90,
    "from": "research/40-recent-changes-2025-2026-2026-12-23.md",
    "sub": "IBM owns Terraform, S3 locks state by itself, and lock files matter more after a CI security issue.",
    "when": "About 3 minutes",
    "summary": [
      "IBM has owned HashiCorp since February 2025; Terraform is still under the BUSL 1.1 license, and OpenTofu is the open-source fork.",
      "State locking in S3 with `use_lockfile` replaces DynamoDB.",
      "Commit `.terraform.lock.hcl`, so providers are checked against known hashes."
    ],
    "blocks": [
      {
        "h": "Short answer",
        "ask": "What has changed with Terraform recently, and what would you tell a team that uses it?",
        "p": "IBM now owns HashiCorp, S3 can lock state without DynamoDB, and the provider lock file matters more. Terraform is still under the BUSL 1.1 license, and OpenTofu is the open-source fork, so I ask which one the team runs. I'd set `use_lockfile = true` on the S3 backend. I'd also commit `.terraform.lock.hcl`, so a changed provider download fails instead of running.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "IBM has owned HashiCorp since February 2025.",
          "Terraform is under BUSL 1.1, which is source-available rather than open source, and OpenTofu is the open-source fork.",
          "State locking in S3 with `use_lockfile = true` replaces the DynamoDB table.",
          "DynamoDB locking is deprecated but still works in Terraform 1.17 (as of December 2026).",
          "A committed `.terraform.lock.hcl` fixes each provider's version and checksums."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**What did HashiCorp and OpenTofu advise after the December 2026 security issue?** Both advised using lock files and pausing automatic provider upgrades.",
          "**HCP Terraform stopped applying plans by itself in December 2026. Why?** The service was suspended from December 9 to 15 and came back with auto-apply off. Each customer turns it back on.",
          "**How do you keep secrets out of state?** Use ephemeral values and write-only arguments. They came in Terraform 1.10 and 1.11, and in OpenTofu 1.11."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "Mixing up the two lock files. `use_lockfile` stops two applies at once on the same state. `.terraform.lock.hcl` fixes provider versions and checksums.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "\"The December 2026 issue means Terraform releases were hacked.\" HashiCorp found no sign that published releases or signing keys were compromised, and self-managed Terraform wasn't affected.",
        "tier": "more",
        "part": "trap"
      },
      {
        "part": "deep",
        "h": "Most likely to come up",
        "ul": [
          "IBM completed its purchase of HashiCorp in February 2025, and Terraform is still under BUSL 1.1 (Business Source License), which is source-available rather than open source. OpenTofu is the open-source fork, so ask which one the customer runs.",
          "S3 state locking with `use_lockfile = true` (generally available since Terraform 1.11, February 2025) is in \"Terraform state and the lock\"; DynamoDB locking is deprecated but still works in 1.17 (as of December 2026).",
          "In December 2026 HashiCorp found that credentials in its internal CI systems had been exposed (HCSEC-2026-64). It found no sign that published releases or its signing keys were compromised, and self-managed Terraform wasn't affected. But it suspended HCP Terraform, its hosted service, from December 9 to December 15, and brought it back with auto-apply (applying a plan without a person approving it) turned off, so each customer turns it back on. HashiCorp and OpenTofu both advised lock files and pausing automatic provider upgrades. A committed `.terraform.lock.hcl` fixes each provider's version and checksums, so a changed download fails instead of running."
        ],
        "tier": "more"
      },
      {
        "part": "deep",
        "h": "Good to know",
        "ul": [
          "Ephemeral values and write-only arguments (Terraform 1.10 and 1.11, OpenTofu 1.11) keep secrets out of state.",
          "Terraform 1.16 (August 2026) allows import blocks in child modules, and 1.17 (October 2026) is the newest (as of December 2026).",
          "HashiCorp stopped maintaining CDK for Terraform on December 10, 2025 and archived its code, and HCP Terraform's legacy free plan ended on March 31, 2026, when organizations still on it moved to the newer free tier."
        ],
        "tier": "less"
      }
    ],
    "check": [
      {
        "q": "Why does an S3 backend no longer need a DynamoDB table?",
        "a": "Since Terraform 1.11, `use_lockfile = true` writes a lock file next to the state in S3, so S3 itself stops two applies at once. DynamoDB locking is deprecated, though it still works."
      },
      {
        "q": "A provider download has changed since the team last ran Terraform. What does a committed `.terraform.lock.hcl` do?",
        "a": "It holds the checksums of each provider, so the changed download fails instead of running."
      },
      {
        "q": "A team builds its infrastructure with CDK for Terraform. What do you tell them?",
        "a": "HashiCorp stopped maintaining it on December 10, 2025 and archived its code."
      }
    ],
    "sources": [
      { "title": "IBM completes acquisition of HashiCorp", "url": "https://newsroom.ibm.com/2025-02-27-ibm-completes-acquisition-of-hashicorp,-creates-comprehensive,-end-to-end-hybrid-cloud-platform", "why": "February 27, 2025." },
      { "title": "Terraform license", "url": "https://github.com/hashicorp/terraform/blob/main/LICENSE", "why": "BUSL 1.1." },
      { "title": "Terraform S3 backend", "url": "https://developer.hashicorp.com/terraform/language/backend/s3", "why": "`use_lockfile` and the deprecated DynamoDB locking." },
      { "title": "HCSEC-2026-64", "url": "https://discuss.hashicorp.com/t/hcsec-2026-64-security-update-regarding-hashicorp-ci-systems-updated-december-17-2026/78844", "why": "The CI security issue and the HCP Terraform suspension, December 2026." },
      { "title": "CDK for Terraform repository", "url": "https://github.com/hashicorp/terraform-cdk", "why": "No more maintenance from December 10, 2025." },
      { "title": "HashiCorp: HCP Terraform's free tier", "url": "https://www.hashicorp.com/blog/continuing-hcp-terraform-s-enhanced-free-tier-experience", "why": "The legacy free plan's end on March 31, 2026." },
      { "title": "OpenTofu: supply chain advice", "url": "https://opentofu.org/blog/supply-chain-26-12-05/", "why": "Relying on lock files." },
      { "title": "Terraform dependency lock file", "url": "https://developer.hashicorp.com/terraform/language/files/dependency-lock", "why": "The checksum check that fails a changed provider download." },
      { "title": "Terraform 1.16", "url": "https://www.hashicorp.com/blog/terraform-116-completes-actions-lifecycles-and-brings-imports-into-child-modules", "why": "Imports in child modules." }
    ]
  },
  {
    "id": "chg-monitoring",
    "title": "What changed in 2025 and 2026: OpenTelemetry, Prometheus and Grafana",
    "roles": ["support", "devops", "solutions"],
    "topics": ["sre"],
    "order": 90,
    "from": "research/40-recent-changes-2025-2026-2026-12-23.md",
    "sub": "OpenTelemetry is stable for its three main signals, and some agents reached end of life.",
    "when": "About 3 minutes",
    "summary": [
      "OpenTelemetry traces, metrics and logs are stable; profiles are in public alpha.",
      "Promtail reached end of life in March 2026; use Grafana Alloy."
    ],
    "blocks": [
      {
        "h": "Short answer",
        "ask": "What would you use to instrument a new service today, and why?",
        "p": "I'd use OpenTelemetry, the open standard for traces, metrics and logs, because it is stable for all three. Profiles are newer and still in public alpha. To send logs to Loki, I'd use Grafana Alloy, because the old shipper, Promtail, reached end of life on March 2, 2026.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "OpenTelemetry is the default to name for new instrumentation.",
          "It is stable for its three main signals: traces, metrics and logs.",
          "Profiles have been in public alpha since 2026, so I don't call them stable.",
          "Promtail, the old log shipper for Loki, reached end of life on March 2, 2026, and Grafana Alloy replaces it."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**Can you get traces without changing the code?** Yes, with OBI 1.0 (OpenTelemetry eBPF Instrumentation). eBPF runs small programs inside the Linux kernel.",
          "**Is every part of OpenTelemetry metrics finished?** No. The signal is stable, but a few parts of the metrics SDK are still in development.",
          "**Can Prometheus take OpenTelemetry metrics?** Yes. Prometheus 3 accepts metrics over OTLP, the OpenTelemetry protocol."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "Naming Promtail as the way to send logs to Loki. It reached end of life in March 2026, and Grafana Alloy replaces it.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "\"OpenTelemetry is only ready for traces.\" Metrics and logs are stable too. Profiles are the part still in public alpha.",
        "tier": "more",
        "part": "trap"
      },
      {
        "part": "deep",
        "h": "Most likely to come up",
        "ul": [
          "OpenTelemetry, the open standard for traces, metrics and logs, is stable for all three signals (a few parts of the metrics SDK are still in development), and profiles have been in public alpha since 2026. Name it as the default for new instrumentation.",
          "Promtail, the old log shipper for Loki, reached end of life on March 2, 2026, and Grafana Alloy replaces it."
        ],
        "tier": "more"
      },
      {
        "part": "deep",
        "h": "Good to know",
        "ul": [
          "The OpenTelemetry Collector's batch processor is deprecated, and batching moves into the exporters. As of December 2026, exporter batching is planned to become the default in most exporters in v0.171.0 (February 2027), and the batch processor is planned to be removed in v0.177.0 (May 2027).",
          "OBI 1.0 (OpenTelemetry eBPF Instrumentation) gives traces and metrics without code changes; eBPF runs small programs inside the Linux kernel.",
          "Prometheus 3.17 is the newest release (as of December 2026), and Prometheus 3 accepts OTLP metrics and UTF-8 names.",
          "Grafana 13 made dynamic dashboards and Git Sync generally available."
        ],
        "tier": "less"
      }
    ],
    "check": [
      {
        "q": "What would you use today to ship logs from servers to Loki?",
        "a": "Grafana Alloy, or an OpenTelemetry Collector. Promtail reached end of life in March 2026, so I'd move any Promtail setup."
      },
      {
        "q": "A team's OpenTelemetry Collector uses the batch processor. What do you tell them?",
        "a": "It is deprecated, and batching moves into the exporters. The processor is planned to be removed in v0.177.0, in May 2027 (as of December 2026)."
      },
      {
        "q": "Which two features did Grafana 13 make generally available?",
        "a": "Dynamic dashboards and Git Sync."
      }
    ],
    "sources": [
      { "title": "OpenTelemetry specification status", "url": "https://opentelemetry.io/docs/specs/status/", "why": "Which signals are stable." },
      { "title": "OpenTelemetry profiles alpha", "url": "https://opentelemetry.io/blog/2026/profiles-alpha/", "why": "Profiles in public alpha." },
      { "title": "OpenTelemetry Collector batching migration", "url": "https://opentelemetry.io/blog/2026/collector-batching-migration/", "why": "The batch processor deprecation." },
      { "title": "OBI 1.0 release", "url": "https://opentelemetry.io/blog/2026/obi-v1-release/", "why": "eBPF instrumentation." },
      { "title": "Promtail", "url": "https://grafana.com/docs/loki/latest/send-data/promtail/", "why": "End of life and the move to Alloy." },
      { "title": "Prometheus releases", "url": "https://github.com/prometheus/prometheus/releases", "why": "The newest version." },
      { "title": "Prometheus 3.0", "url": "https://prometheus.io/blog/2024/11/14/prometheus-3-0/", "why": "OTLP metrics and UTF-8 names." },
      { "title": "What's new in Grafana 13", "url": "https://grafana.com/docs/grafana/latest/whatsnew/whats-new-in-v13/whats-new-in-v13-0/", "why": "Dynamic dashboards and Git Sync generally available." }
    ]
  },
  {
    "id": "chg-reply",
    "title": "What changed in 2025 and 2026: AWS Support plans and cases",
    "roles": ["support"],
    "topics": ["support"],
    "order": 90,
    "from": "research/40-recent-changes-2025-2026-2026-12-23.md",
    "sub": "New plan names and targets, an AI assistant at the start of a case, and a fast path on Unified Operations.",
    "when": "About 3 minutes",
    "summary": [
      "Since December 2025 the paid plans are Business Support+, Enterprise Support and Unified Operations.",
      "The response clock starts when the case is submitted, even if the customer talks to the AI assistant first.",
      "A Business-critical system down case gets a first answer in under 30, under 15 or 5 minutes, by plan."
    ],
    "blocks": [
      {
        "h": "Short answer",
        "ask": "How fast does AWS Support answer a case, and what does that depend on?",
        "p": "It depends on the severity and, for the most serious cases, on the support plan. On every paid plan, General guidance gets a first answer within 24 hours and Production system down within 1 hour. Business-critical system down gets under 30 minutes on Business Support+, under 15 on Enterprise Support and 5 on Unified Operations. These are targets for the first answer, not for the fix.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "Since December 2, 2025 the paid plans are Business Support+, Enterprise Support and Unified Operations.",
          "On every paid plan the first-response targets are 24 hours for General guidance, 12 for System impaired, 4 for Production system impaired and 1 for Production system down.",
          "For Business-critical system down, the target is under 30 minutes, under 15 minutes or 5 minutes, by plan.",
          "The targets are for the first answer, not for the fix.",
          "The response clock starts when the case is submitted."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**What happens to a customer on Developer Support?** The plan's end date is January 1, 2027, except in AWS GovCloud (US). An account that hasn't opted in to Business Support+ by then drops to Basic Support.",
          "**How does a Unified Operations customer get the 5-minute response?** With a technical case: service Incident Detection and Response, category Active Incident, severity Business-critical system down.",
          "**What happens to Enterprise On-Ramp accounts?** AWS upgrades them to Enterprise Support, at renewal or in batches, by the plan's end date, January 1, 2027.",
          "**What was the critical target before December 2025?** 1 hour on Business Support and 30 minutes on Enterprise On-Ramp."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "\"Under 30 minutes means the problem is fixed in 30 minutes.\" The target covers only the first answer, not the fix.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Naming Developer Support and Business Support as plans to buy. They have taken no new customers since December 2, 2025. The lowest paid plan is now Business Support+.",
        "tier": "more",
        "part": "trap"
      },
      {
        "part": "deep",
        "h": "Most likely to come up",
        "ul": [
          "Since December 2, 2025 the paid plans are Business Support+, Enterprise Support and Unified Operations. Developer Support and Business Support took no new customers after that day. January 1, 2027 is the end date of both, and of Enterprise On-Ramp, except in AWS GovCloud (US). AWS told Developer and Business Support customers to opt in to Business Support+ before that date, and a Developer Support account that didn't choose drops to Basic Support; Enterprise On-Ramp accounts were due to move to Enterprise Support during 2026 (as of December 2026). \"Support practice and incident handling\" has the whole picture.",
          "First-response targets on every paid plan: General guidance 24 hours, System impaired 12 hours, Production system impaired 4 hours, Production system down 1 hour. Business-critical system down gets under 30 minutes on Business Support+, under 15 on Enterprise Support and 5 on Unified Operations; before December 2025 it was 1 hour on Business Support and 30 minutes on Enterprise On-Ramp (as of December 2026). They are targets for the first answer, not for the fix; \"How bad is it? Set the severity\" explains how to choose one.",
          "Only Enterprise Support and Unified Operations customers can change a case's severity after opening it. On Basic and Business Support+ the case keeps the severity it was opened with, so the customer tells the support agent when things change (as of December 2026).",
          "On Business Support+ a case starts with an AI assistant, which the customer can skip to open a case directly. The response clock starts when the case is submitted, not at the AI chat (as of December 2026).",
          "On Unified Operations, the 5-minute response comes from a technical case with the service Incident Detection and Response, the category Active Incident and the severity Business-critical system down (as of December 2026)."
        ],
        "tier": "more"
      },
      {
        "part": "deep",
        "h": "Good to know",
        "ul": [
          "Support plans include monthly AWS Ops Agent credits worth 30% (Business Support+), 75% (Enterprise Support) or 100% (Unified Operations) of the support charge (as of December 2026).",
          "Each plan costs a share of the monthly AWS bill, with a minimum of $29 a month per account on Business Support+, $5,000 a month on Enterprise Support (down from $15,000) and $50,000 a month on Unified Operations (as of December 2026)."
        ],
        "tier": "less"
      }
    ],
    "check": [
      {
        "q": "A Business Support+ customer says the AI chat used up ten minutes of their response time. Is that right?",
        "a": "No. The target counts from when the case is submitted, not from the AI chat, and they can skip the assistant and open a case directly. I'd say so, then make sure the case has the right severity."
      },
      {
        "q": "A Business Support+ customer opened a case as System impaired. Now their production system is down. Can they raise the severity?",
        "a": "Not by themselves: on Business Support+ a case keeps the severity it was opened with. They tell the support agent in the case that production is now down. On Enterprise Support or Unified Operations they could change it themselves, and the case is routed again by the new severity."
      },
      {
        "q": "What is the lowest monthly price of each paid AWS Support plan?",
        "a": "$29 per account on Business Support+, $5,000 on Enterprise Support and $50,000 on Unified Operations (as of December 2026)."
      }
    ],
    "sources": [
      { "title": "AWS Support FAQs", "url": "https://aws.amazon.com/premiumsupport/faqs/", "why": "The AI assistant, the clock, the Unified Operations path, the old critical targets and the opt-in rule." },
      { "title": "AWS Support: case management", "url": "https://docs.aws.amazon.com/awssupport/latest/user/case-management.html", "why": "Severities, first-response targets, and who can change a severity." },
      { "title": "AWS Support plans", "url": "https://aws.amazon.com/premiumsupport/plans/", "why": "Plans and Ops Agent credits." },
      { "title": "AWS Support pricing", "url": "https://aws.amazon.com/premiumsupport/pricing/", "why": "The price of each plan." },
      { "title": "AWS Support: end of support for older plans", "url": "https://docs.aws.amazon.com/awssupport/latest/user/support-plans-eos.html", "why": "The plans with an end date of January 1, 2027." }
    ]
  },
  {
    "id": "chg-aws-core",
    "title": "What changed in 2025 and 2026: Free Tier, service lifecycles and certifications",
    "roles": ["support"],
    "topics": ["aws-core"],
    "order": 90,
    "from": "research/40-recent-changes-2025-2026-2026-12-23.md",
    "sub": "New Free Tier rules, the lists of closing services, and renamed certifications.",
    "when": "About 3 minutes",
    "summary": [
      "New customers get credits on the free plan or the paid plan. A free-plan account closes after 6 months unless it moves to a paid plan.",
      "AWS lists services in maintenance (no new customers) and in sunset (an end date is set).",
      "SysOps Administrator is now the CloudOps Engineer exam (SOA-C03)."
    ],
    "blocks": [
      {
        "h": "Short answer",
        "ask": "How does the AWS Free Tier work for a new account today?",
        "p": "A new customer picks the free plan or the paid plan, and gets $100 in credits at sign-up and up to $100 more on either one. A free-plan account closes after 6 months or when the credits run out, unless it moves to a paid plan. AWS keeps the content for 90 days after that, and an upgrade in that time keeps the account.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "Since July 2025, a new customer gets $100 in credits at sign-up and can get up to $100 more, on the free plan or the paid plan.",
          "The free plan covers select services and ends after 6 months or when the credits run out, whichever comes first.",
          "AWS keeps the content of a closed account for 90 days, and an upgrade to a paid plan in that time keeps the account.",
          "A service in maintenance takes no new customers, and a service in sunset has an end date.",
          "Before I quote a date for a closing service, I open that service's own page."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**What is the difference between maintenance and sunset?** Maintenance means that the service takes no new customers, for example Cloud9 or Kendra. Sunset means that an end date is set, for example WorkMail on March 31, 2027.",
          "**Which certification replaced SysOps Administrator Associate?** CloudOps Engineer Associate, exam SOA-C03, since September 2025. Containers are now in scope.",
          "**How long does an AWS certification last?** 3 years, as of December 2026. The exam fees are still $100, $150 and $300."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "\"A new account can run on the free plan for as long as it stays small.\" Wrong: a free-plan account closes after 6 months or when its credits run out, unless it moves to a paid plan.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Quoting the date on the AWS maintenance page as the day a service stops taking new customers. That page gives the day of the announcement, which can come earlier.",
        "tier": "more",
        "part": "trap"
      },
      {
        "part": "deep",
        "h": "Most likely to come up",
        "ul": [
          "Since July 2025, new customers get $100 in credits at sign-up and up to $100 more, on the free plan or the paid plan. The free plan covers select services, and a free-plan account closes after 6 months or when the credits run out unless it moves to a paid plan. AWS keeps the content of a closed account for 90 days, and an upgrade in that time keeps the account (as of December 2026). A billing case about a closed new account often starts here.",
          "AWS keeps two public lists: services in maintenance take no new customers (for example Cloud9, CloudSearch and Kendra), and services in sunset have an end date (for example WorkMail on March 31, 2027) (as of December 2026). The maintenance page gives the day of the announcement, which can come before the day a service stops taking new customers, so open the service's own page before you quote a date."
        ],
        "tier": "more"
      },
      {
        "part": "deep",
        "h": "Good to know",
        "ul": [
          "SysOps Administrator Associate became CloudOps Engineer Associate (SOA-C03) in September 2025, with containers in scope. New versions followed in late 2026: Solutions Architect Professional SAP-C03 (November 17) and Developer Associate DVA-C03 (December 1).",
          "Machine Learning Specialty could last be taken on March 31, 2026, Generative AI Developer Professional (AIP-C01) covers generative AI, and Advanced Networking Specialty retires on December 31, 2026. Fees are still $100, $150 and $300, and a certification still lasts 3 years (as of December 2026)."
        ],
        "tier": "less"
      }
    ],
    "check": [
      {
        "q": "A customer's new account was closed after a few months. They never picked a paid plan. Why?",
        "a": "On the free plan, an account closes after 6 months or when its credits run out, unless it moves to a paid plan. I'd check the plan and the credit balance. AWS keeps the content for 90 days after the closure, so if they upgrade to a paid plan within that time they keep the account and its resources."
      },
      {
        "q": "A customer with a new account can't start using Cloud9. What do you check first?",
        "a": "The AWS list of services in maintenance. Cloud9 is on it, so it takes no new customers. I'd open the service's own page before I quote a date."
      },
      {
        "q": "Which AWS exam covers generative AI, and which older specialty exam is gone?",
        "a": "Generative AI Developer Professional (AIP-C01) covers generative AI. Machine Learning Specialty could last be taken on March 31, 2026."
      }
    ],
    "sources": [
      { "title": "AWS Free Tier", "url": "https://aws.amazon.com/free/", "why": "Credits and the free plan." },
      { "title": "AWS What's New: the new Free Tier", "url": "https://aws.amazon.com/about-aws/whats-new/2025/07/aws-free-tier-credits-month-free-plan/", "why": "Announced July 16, 2025." },
      { "title": "AWS Billing: Free Tier plans", "url": "https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/free-tier-plans.html", "why": "Credits on both plans, what happens when a free plan ends, and the 90 days." },
      { "title": "AWS services in maintenance", "url": "https://docs.aws.amazon.com/general/latest/gr/maintenance_services.html", "why": "Services that take no new customers." },
      { "title": "AWS services in sunset", "url": "https://docs.aws.amazon.com/general/latest/gr/sunset_services.html", "why": "Services with an end date." },
      { "title": "AWS Certification: coming soon", "url": "https://aws.amazon.com/certification/coming-soon/", "why": "SOA-C03 and its dates." },
      { "title": "AWS Training and Certification: the CloudOps exam", "url": "https://aws.amazon.com/blogs/training-and-certification/exam-update-and-new-name-for-operations-certification/", "why": "Containers are in scope for SOA-C03." },
      { "title": "AWS Certified Advanced Networking - Specialty", "url": "https://aws.amazon.com/certification/certified-advanced-networking-specialty/", "why": "The last day, December 31, 2026." },
      { "title": "AWS Certification FAQs", "url": "https://aws.amazon.com/certification/faqs/", "why": "Exam fees, and recertification every three years." },
      { "title": "AWS Training and Certification: AI certifications and security update", "url": "https://aws.amazon.com/blogs/training-and-certification/big-news-aws-expands-ai-certification-portfolio-and-updates-security-certification/", "why": "AIP-C01 and the end of Machine Learning Specialty." },
      { "title": "AWS Training and Certification: September 2026 offerings", "url": "https://aws.amazon.com/blogs/training-and-certification/september-2026-new-offerings/", "why": "SAP-C03 and DVA-C03." }
    ]
  },
  {
    "id": "chg-azure",
    "title": "What changed in 2025 and 2026: Azure",
    "roles": ["data-ai", "devops", "support"],
    "topics": ["ops"],
    "order": 90,
    "from": "research/40-recent-changes-2025-2026-2026-12-23.md",
    "sub": "MFA for command-line and API changes, new AI names, AKS upgrades, and retired exams.",
    "when": "About 3 minutes",
    "summary": [
      "Since October 2025, Azure CLI, PowerShell, infrastructure-as-code (IaC) tools and the REST API need MFA to create, change or delete.",
      "From June 1, 2027 (planned), AKS upgrades clusters left on an unsupported version by itself."
    ],
    "blocks": [
      {
        "h": "Short answer",
        "ask": "What does Azure's mandatory MFA change for scripts and automation?",
        "p": "A script that signs in as a user now needs multi-factor authentication (MFA) to create, update or delete Azure resources. That started on October 1, 2025 for Azure CLI, PowerShell, infrastructure-as-code tools and the REST API. Reads don't need it. Managed identities and service principals are exempt, so I'd move the script to one of those.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "Since October 1, 2025, Azure CLI, PowerShell, infrastructure-as-code tools and the REST API need MFA to create, update or delete.",
          "Read operations don't need MFA.",
          "Managed identities and service principals are exempt, so automation should use a workload identity and not a user account.",
          "A tenant could postpone this phase only until July 1, 2026.",
          "From June 1, 2027, Microsoft plans to have AKS upgrade clusters left on an unsupported version by itself."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**Can a customer still postpone the MFA rule?** No. A tenant could postpone this phase only until July 1, 2026.",
          "**Does the rule cover Azure Government?** No. Azure Government and the other sovereign clouds aren't covered, as of December 2026.",
          "**What happens to an AKS cluster left on an old version?** Microsoft plans to upgrade clusters on an unsupported version by itself from June 1, 2027. Azure Linux 2.0 node images were removed on October 31, 2026.",
          "**What is Azure AI Foundry called now?** Microsoft Foundry. Azure AI Services is now called Foundry Tools."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "\"The MFA rule is only for people who use the portal.\" Wrong: since October 1, 2025 it covers Azure CLI, PowerShell, infrastructure-as-code tools and the REST API when they create, update or delete.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "\"MFA breaks all automation.\" Wrong: managed identities and service principals are exempt. Only a script that signs in as a user has the problem.",
        "tier": "more",
        "part": "trap"
      },
      {
        "part": "deep",
        "h": "Most likely to come up",
        "ul": [
          "Mandatory MFA reached Azure CLI, Azure PowerShell, IaC tools and the REST API for create, update and delete from October 1, 2025; reads don't need it. Managed identities and service principals are exempt, so a script that signs in as a user must move to a workload identity. A tenant could postpone this phase only until July 1, 2026, and Azure Government and the other sovereign clouds aren't covered (as of December 2026).",
          "The new names, Microsoft Foundry for Azure AI Foundry and Foundry Tools for Azure AI Services, are listed in \"LLM applications: RAG, agents, and evaluation\".",
          "AKS's upgrades of clusters left on an unsupported version (planned from June 1, 2027) and the removal of Azure Linux 2.0 node images (October 31, 2026) are explained in \"Azure for a DevOps or platform job: AKS, Pipelines and Bicep\"."
        ],
        "tier": "more"
      },
      {
        "part": "deep",
        "h": "Good to know",
        "ul": [
          "AI-102, AZ-204, AZ-500 and DP-100 retired in 2026, and AZ-400 (DevOps Engineer Expert) is scheduled to retire on February 1, 2027; AZ-900, AZ-104 and AZ-305 continue (as of December 2026)."
        ],
        "tier": "less"
      }
    ],
    "check": [
      {
        "q": "A nightly Azure CLI script started to fail with an MFA error. What changed, and what is the fix?",
        "a": "Since October 2025 Azure requires MFA for CLI and API calls that create, update or delete. The script signs in as a user. Move it to a managed identity or a service principal, which are exempt."
      },
      {
        "q": "A script signs in as a user. It can list resources but can't delete one. Why?",
        "a": "Reads don't need MFA, but create, update and delete do. So the list call works, and the delete call fails without MFA."
      },
      {
        "q": "A colleague wants to study for AZ-204. What do you tell them?",
        "a": "AZ-204 retired in 2026, and so did AI-102, AZ-500 and DP-100. AZ-900, AZ-104 and AZ-305 continue. AZ-400 is scheduled to retire on February 1, 2027."
      }
    ],
    "sources": [
      { "title": "Microsoft Learn: mandatory MFA for Azure", "url": "https://learn.microsoft.com/en-us/entra/identity/authentication/concept-mandatory-multifactor-authentication", "why": "Both phases, and who is exempt." },
      { "title": "Azure blog: mandatory MFA phase 2", "url": "https://azure.microsoft.com/en-us/blog/azure-mandatory-multifactor-authentication-phase-2-starting-in-october-2025/", "why": "The start on October 1, 2025." },
      { "title": "AKS supported Kubernetes versions", "url": "https://learn.microsoft.com/en-us/azure/aks/supported-kubernetes-versions", "why": "N-2 support and the upgrades from June 1, 2027." },
      { "title": "Microsoft Learn: retired exams", "url": "https://learn.microsoft.com/en-us/credentials/support/retired-certification-exams", "why": "Exams retired in 2026." },
      { "title": "Microsoft Learn: DevOps Engineer Expert", "url": "https://learn.microsoft.com/en-us/credentials/certifications/devops-engineer/", "why": "AZ-400 retires on February 1, 2027." }
    ]
  },
  {
    "id": "chg-db-change",
    "title": "What changed in 2025 and 2026: database versions",
    "roles": ["support", "solutions"],
    "topics": ["databases"],
    "order": 90,
    "from": "research/40-recent-changes-2025-2026-2026-12-23.md",
    "sub": "PostgreSQL 13 and 14 and MySQL 8.0 reached end of life, and PostgreSQL 18 and 19 changed defaults.",
    "when": "About 3 minutes",
    "summary": [
      "Since November 2026, PostgreSQL 15 is the oldest supported version.",
      "PostgreSQL 19 (November 2026) adds REPACK, which can rebuild a table without blocking it.",
      "MySQL 8.0 reached end of life in April 2026, so the long-term lines are 8.4 and 9.7."
    ],
    "blocks": [
      {
        "h": "Short answer",
        "ask": "A customer still runs PostgreSQL 14 or MySQL 8.0. What do you tell them?",
        "p": "Both versions are past end of life, so the customer gets no more fixes and should plan an upgrade. The community ended PostgreSQL 14 in November 2026, so 15 is the oldest supported version. MySQL 8.0 ended in April 2026, and its long-term support lines are now 8.4 and 9.7. After a PostgreSQL upgrade on RDS, I'd still run ANALYZE.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "PostgreSQL 13 and 14 are past end of life, so 15 is the oldest supported version, until November 2027.",
          "MySQL 8.0 ended in April 2026, and the long-term support (LTS) lines are 8.4 and 9.7.",
          "A MySQL upgrade can't skip an LTS line, so it goes through 8.4 to get to 9.7.",
          "PostgreSQL 18 keeps planner statistics through `pg_upgrade`, but not extended statistics, and RDS still advises running ANALYZE.",
          "PostgreSQL 19 adds REPACK, which replaces VACUUM FULL and CLUSTER."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**What did PostgreSQL 18 change besides statistics?** It turns on data checksums for new clusters, and it deprecates MD5 passwords.",
          "**What changed about wraparound warnings in PostgreSQL 19?** It warns when 100 million transaction IDs are left. Before, it warned at 40 million, so you now get more time to act.",
          "**Why does EXPLAIN look different in new MySQL versions?** Since MySQL 9.5, plain EXPLAIN prints a tree. `EXPLAIN FORMAT=TRADITIONAL` gives the old table.",
          "**Why is there a MySQL 26.7?** From July 2026, MySQL numbers new versions by year and month. 9.7 was the last line with the old numbers."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "\"PostgreSQL 18 keeps the statistics, so you never need ANALYZE after an upgrade.\" Wrong: extended statistics are not kept, and RDS still advises running ANALYZE.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "\"REPACK never blocks anyone.\" Only `REPACK (CONCURRENTLY)` rebuilds a table without blocking reads and writes, so name that option.",
        "tier": "more",
        "part": "trap"
      },
      {
        "part": "deep",
        "h": "Most likely to come up",
        "ul": [
          "PostgreSQL 13 (November 2025) and 14 (November 2026) reached end of life, so 15 is the oldest supported version, until November 2027 (as of December 2026). A customer on 13 or 14 gets no more fixes from the community.",
          "PostgreSQL 18 (September 2025) keeps planner statistics through pg_upgrade, as \"Upgrading the database\" says (extended statistics are not kept, and RDS still advises running ANALYZE), turns on data checksums for new clusters and deprecates MD5 passwords.",
          "PostgreSQL 19 (November 2026) adds REPACK, which replaces VACUUM FULL and CLUSTER; REPACK (CONCURRENTLY) rebuilds a table without blocking reads and writes. It also warns about wraparound at 100 million transaction IDs left, up from 40 million.",
          "MySQL 8.0 reached end of life in April 2026 with 8.0.46, so a customer on 8.0 gets no more fixes. The long-term support (LTS) lines are 8.4 and 9.7 (as of December 2026), and an upgrade goes from 8.4 to 9.7 without skipping an LTS line."
        ],
        "tier": "more"
      },
      {
        "part": "deep",
        "h": "Good to know",
        "ul": [
          "Since MySQL 9.5 (October 2025), plain EXPLAIN prints a tree and GTID mode is on by default; EXPLAIN FORMAT=TRADITIONAL gives the old table.",
          "From July 2026, new MySQL versions are numbered by year and month, starting with 26.7; 9.7 was the last line with the old numbers.",
          "SQL Server 2025 (November 2025) added a vector type, regular expressions and a native JSON type, and Redis 8 (May 2025) added AGPLv3 as a license option."
        ],
        "tier": "less"
      }
    ],
    "check": [
      {
        "q": "A customer wants to shrink a bloated PostgreSQL table without downtime. What changed in 2026?",
        "a": "On PostgreSQL 19, REPACK (CONCURRENTLY) rebuilds the table while reads and writes go on. On older versions VACUUM FULL locks the table, so people use an extension such as pg_repack or plan a maintenance window."
      },
      {
        "q": "A customer on MySQL 8.4 asks for the next long-term support version. What is it?",
        "a": "MySQL 9.7. The upgrade can go straight from 8.4 to 9.7, because no LTS line is skipped."
      },
      {
        "q": "What did SQL Server 2025 and Redis 8 add?",
        "a": "SQL Server 2025 added a vector type, regular expressions and a native JSON type. Redis 8 added AGPLv3 as a license option."
      }
    ],
    "sources": [
      { "title": "PostgreSQL versioning policy", "url": "https://www.postgresql.org/support/versioning/", "why": "End of life dates of 13, 14 and 15." },
      { "title": "PostgreSQL 18 release notes", "url": "https://www.postgresql.org/docs/18/release-18.html", "why": "pg_upgrade statistics, checksums and MD5." },
      { "title": "RDS for PostgreSQL: the major upgrade process", "url": "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_UpgradeDBInstance.PostgreSQL.MajorVersion.Process.html", "why": "Run ANALYZE after the upgrade, even on 18 and later." },
      { "title": "PostgreSQL 19 release notes", "url": "https://www.postgresql.org/docs/19/release-19.html", "why": "REPACK and the wraparound warning." },
      { "title": "MySQL 9.5.0 release notes", "url": "https://docs.oracle.com/cd/E17952_01/mysql-9.7-relnotes-en/news-9-5-0.html", "why": "The EXPLAIN and GTID defaults." },
      { "title": "MySQL releases: the release model", "url": "https://dev.mysql.com/doc/refman/26.10/en/mysql-releases.html", "why": "LTS lines and calendar version numbers." },
      { "title": "MySQL 8.0 release notes", "url": "https://docs.oracle.com/cd/E17952_01/mysql-8.0-relnotes-en/index.html", "why": "8.0 reached end of life in April 2026 with 8.0.46." },
      { "title": "What's new in SQL Server 2025", "url": "https://learn.microsoft.com/en-us/sql/sql-server/what-s-new-in-sql-server-2025", "why": "Vector, regular expressions and JSON." },
      { "title": "Redis under AGPLv3", "url": "https://redis.io/blog/agplv3/", "why": "AGPLv3 as a license option from Redis 8, May 2025." }
    ]
  },
  {
    "id": "chg-pipes",
    "title": "What changed in 2025 and 2026: Airflow",
    "roles": ["data-ai", "bi-ae", "solutions"],
    "topics": ["pipelines"],
    "order": 90,
    "from": "research/40-recent-changes-2025-2026-2026-12-23.md",
    "sub": "Answer in Airflow 3 terms, because Airflow 2 reached end of life in April 2026.",
    "when": "About 3 minutes",
    "summary": [
      "Airflow 2 reached end of life on April 22, 2026.",
      "Airflow 3 removed SubDAGs, SLAs and execution_date, and task code can't query the metadata database directly."
    ],
    "blocks": [
      {
        "h": "Short answer",
        "ask": "What changed between Airflow 2 and Airflow 3 that affects your DAGs?",
        "p": "Airflow 3 changed two defaults and removed several old features. Catchup is now off, so a new DAG gets only its latest run. A bare cron string now gives a data interval that starts and ends at the trigger time, so a query that filters on the interval can return no rows. SubDAGs, SLAs and `execution_date` are gone, and Airflow 2 is past end of life.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "Airflow 2 has been past end of life since April 22, 2026.",
          "Catchup is off by default, so loading the past needs `catchup=True` or a backfill.",
          "A bare cron string now means `CronTriggerTimetable`, whose data interval starts and ends at the trigger time.",
          "SubDAGs, `schedule_interval`, `execution_date` and SLAs were removed.",
          "Task code can no longer query the metadata database directly."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**What replaces SubDAGs?** TaskGroups. SubDAGs were removed in Airflow 3.",
          "**What does Airflow 3 use instead of `schedule_interval` and `execution_date`?** `schedule=` and the logical date. Both old names were removed.",
          "**A task reads Airflow's metadata database directly. Does it still work?** No. In Airflow 3, task code can't query the metadata database directly, so that code has to change.",
          "**Which Python version does the newest Airflow need?** Airflow 3.4, from November 2026, needs Python 3.11 or later."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "\"A new DAG with an old start date loads all the past days by itself.\" Wrong in Airflow 3: catchup is off by default, so you get only the latest run.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "\"I'd set an SLA on the task.\" SLAs were removed in Airflow 3. Deadline Alerts replace them, and they are still marked experimental in 3.4.1.",
        "tier": "more",
        "part": "trap"
      },
      {
        "part": "deep",
        "h": "Most likely to come up",
        "ul": [
          "Airflow 2 reached end of life on April 22, 2026, so answer in Airflow 3 terms: assets, `schedule=`, the logical date and backfills run by the scheduler.",
          "Airflow 3 (April 2025) changed two defaults that change answers. Catchup is off, so a new DAG gets only its latest run unless you set `catchup=True` or run a backfill. A bare cron string now means `CronTriggerTimetable`, whose data interval starts and ends at the trigger time, so a query that filters on the interval can return no rows.",
          "Airflow 3 removed SubDAGs (use TaskGroups), `schedule_interval`, `execution_date` and the other old date keys, and SLAs, and task code can no longer query the metadata database directly. \"Pipelines, orchestration, and data quality\" has a table of the changed defaults."
        ],
        "tier": "more"
      },
      {
        "part": "deep",
        "h": "Good to know",
        "ul": [
          "Deadline Alerts (3.1, September 2025), which replace SLAs, are explained in \"Airflow: dependencies, sensors, retries and callbacks\"; they are still marked experimental in 3.4.1 (as of December 2026).",
          "Airflow 3.2 (April 2026) added asset partitions, and 3.4 (November 2026) needs Python 3.11 or later."
        ],
        "tier": "less"
      }
    ],
    "check": [
      {
        "q": "How would you alert when a daily DAG finishes late in Airflow 3?",
        "a": "SLAs are gone in Airflow 3. I'd use a Deadline Alert, which came in 3.1 and is still marked experimental, or a last task that compares the time with a limit and sends the alert."
      },
      {
        "q": "You deploy a new daily DAG on Airflow 3 with a start date six months back. How many runs do you get, and how do you load the past?",
        "a": "One run, for the latest date, because catchup is off by default in Airflow 3. For the past I'd run `airflow backfill create --dag-id ... --from-date ... --to-date ...` with a low `--max-active-runs`, and make each run read only its own data interval, so reruns don't make duplicates. With a bare cron string that interval is empty, so I'd give `CronTriggerTimetable` an `interval`, or set `create_cron_data_intervals=True`."
      },
      {
        "q": "After a move to Airflow 3, a daily DAG succeeds but its query returns no rows. What do you suspect?",
        "a": "A bare cron string. It now means `CronTriggerTimetable`, whose data interval starts and ends at the same time, so a filter on that interval matches nothing."
      }
    ],
    "sources": [
      { "title": "Airflow 3.0 is here", "url": "https://airflow.apache.org/blog/airflow-three-point-oh-is-here/", "why": "What Airflow 3 changed." },
      { "title": "Upgrading to Airflow 3", "url": "https://airflow.apache.org/docs/apache-airflow/stable/installation/upgrading_to_airflow3.html", "why": "Removed features and new defaults." },
      { "title": "Airflow supported versions", "url": "https://airflow.apache.org/docs/apache-airflow/stable/installation/supported-versions.html", "why": "Airflow 2 end of life." },
      { "title": "Airflow Deadline Alerts", "url": "https://airflow.apache.org/docs/apache-airflow/stable/howto/deadline-alerts.html", "why": "The replacement for SLAs." },
      { "title": "Airflow DAG runs: catchup", "url": "https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/dag-run.html", "why": "Catchup is off by default." },
      { "title": "Airflow backfill", "url": "https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/backfill.html", "why": "The backfill command and its options." },
      { "title": "Airflow 3.2.0", "url": "https://airflow.apache.org/blog/airflow-3.2.0/", "why": "Asset partitions." },
      { "title": "Airflow release notes", "url": "https://airflow.apache.org/docs/apache-airflow/stable/release_notes.html", "why": "3.0.0 removed schedule_interval, and 3.4.0 needs Python 3.11 or later." },
      { "title": "Airflow timetables", "url": "https://airflow.apache.org/docs/apache-airflow/stable/authoring-and-scheduling/timetable.html", "why": "CronTriggerTimetable and its interval argument." }
    ]
  },
  {
    "id": "chg-stream",
    "title": "What changed in 2025 and 2026: Spark, Kafka and Hadoop",
    "roles": ["support", "data-ai"],
    "topics": ["streaming"],
    "order": 90,
    "from": "research/40-recent-changes-2025-2026-2026-12-23.md",
    "sub": "Spark 4 turned on ANSI mode, AWS Glue 6.0 brought it to Glue jobs, and Kafka dropped ZooKeeper.",
    "when": "About 3 minutes",
    "summary": [
      "Spark 4.0 (May 2025) turned ANSI SQL mode on by default.",
      "AWS Glue 6.0 (August 2026) runs Spark 4.1, so a Glue job moved to it gets ANSI mode.",
      "Kafka 4.0 (March 2025) runs only in KRaft mode, with no ZooKeeper."
    ],
    "blocks": [
      {
        "h": "Short answer",
        "ask": "What should a team check before it moves its Spark jobs to Spark 4?",
        "p": "Check for bad data first, because Spark 4.0 turned ANSI mode on by default. A bad cast, an overflow or an array index out of range now fails the job instead of returning null. I'd clean the data or use `try_cast`. Then I'd check the versions, because Spark 4.0 needs Java 17 or 21 and Scala 2.13.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "Spark 4.0 turned ANSI mode on, so a bad cast or an overflow fails the job instead of returning null.",
          "The fix is to clean the data or use `try_cast`, and turning ANSI mode off is only a short-term step.",
          "Spark 4.0 needs Java 17 or 21 and Scala 2.13.",
          "AWS Glue 6.0 runs Spark 4.1.1, so a job moved from Glue 5 gets ANSI mode too.",
          "Kafka 4.0 runs only in KRaft mode, where Kafka keeps its own cluster metadata, with no ZooKeeper."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**Do Kafka 4 consumers use the new rebalance protocol by default?** No. The default is still `classic`, as of Kafka 4.4. A consumer opts in with `group.protocol=consumer`.",
          "**What does the new rebalance protocol change?** It moves the work of handing out partitions onto the brokers. It is KIP-848, generally available since Kafka 4.0.",
          "**What are Spark Declarative Pipelines?** An open-source framework added in Spark 4.1. Databricks' Lakeflow pipelines, formerly Delta Live Tables, build on it.",
          "**What do you use for millisecond streaming in Spark?** Real-time Mode, added in Spark 4.1. The old Continuous trigger is now legacy."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "\"Just set `spark.sql.ansi.enabled=false`.\" That is only a short-term step. The bad data is still there and turns into nulls again, so clean it or use `try_cast`.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "\"Kafka needs ZooKeeper.\" Not since Kafka 4.0, which runs only in KRaft mode and keeps its own cluster metadata.",
        "tier": "more",
        "part": "trap"
      },
      {
        "part": "deep",
        "h": "Most likely to come up",
        "ul": [
          "Spark 4.0 (May 2025) turned ANSI mode on by default: a bad cast, an overflow or an array index out of range now fails the job instead of returning null. Spark 4.0 also needs Java 17 or 21 and Scala 2.13. To read the failed job itself, see \"Spark: how a job runs and why it fails\".",
          "AWS Glue 6.0 (August 21, 2026) runs Spark 4.1.1 with Python 3.13, Java 17 and Scala 2.13, so a job moved from Glue 5 gets ANSI mode. Clean the data or use `try_cast`, and set `spark.sql.ansi.enabled=false` only as a short-term step. Glue 6.0 also removed EMRFS, so `s3://` paths go through S3A, and JARs built for Scala 2.12 must be rebuilt.",
          "Spark 4.1 (December 2025) added Spark Declarative Pipelines, the open-source framework that Databricks' Lakeflow pipelines (formerly Delta Live Tables) build on, and Real-time Mode for millisecond streaming; the old Continuous trigger is now legacy.",
          "Kafka 4.0 (March 2025) runs only in KRaft mode, where Kafka keeps its own cluster metadata, with no ZooKeeper. It also made the new consumer rebalance protocol (KIP-848) generally available, which moves the work of handing out partitions onto the brokers. A consumer opts in with `group.protocol=consumer`, because the default is still `classic` (Kafka 4.4, as of December 2026). \"Kafka: partitions, consumer groups, lag and delivery\" has the details."
        ],
        "tier": "more"
      },
      {
        "part": "deep",
        "h": "Good to know",
        "ul": [
          "Spark 4.2 (July 2026) added QUALIFY and made Arrow-based Python UDFs the default, and Spark 4.3 (October 2026) dropped Python 3.10.",
          "Flink 2.0 (March 2025) removed the DataSet and Scala APIs, and Hadoop 3.5.0 (April 2026) needs Java 17 on servers.",
          "An Iceberg v3 table written by Glue 6.0 can't be read by Athena SQL (\"Cannot read unsupported version 3\"), so AWS says to keep Iceberg v2 for tables Athena reads.",
          "The Apache Hive project supports only the 4.2.x line (as of December 2026); Hive 2 and 3 reached end of life in 2024."
        ],
        "tier": "less"
      }
    ],
    "check": [
      {
        "q": "After a move to Spark 4, a job that ran for years fails on a cast. Why?",
        "a": "Spark 4.0 turned ANSI mode on by default, so a bad cast or an overflow stops the job instead of giving null. Fix the data or use `try_cast`, and turn ANSI mode off only as a short-term step."
      },
      {
        "q": "A customer moves a Glue job from Glue 5.1 to Glue 6.0, and it now fails with `NoSuchMethodError` from a custom JAR. What do you check?",
        "a": "Glue 6.0 moved to Scala 2.13 and Spark 4.1, so a JAR built for Scala 2.12 fails; rebuild it for Scala 2.13 and Spark 4.1. Also remove EMRFS settings, because Glue 6.0 has only S3A, and look for ANSI mode errors in the SQL."
      },
      {
        "q": "Athena shows \"Cannot read unsupported version 3\" on a table that a Glue 6.0 job wrote. Why?",
        "a": "The table is Iceberg v3, and Athena SQL can't read v3. AWS says to keep Iceberg v2 for tables that Athena reads."
      }
    ],
    "sources": [
      { "title": "Spark 4.0.0 release", "url": "https://spark.apache.org/releases/spark-release-4-0-0.html", "why": "ANSI mode, Java and Scala." },
      { "title": "Spark 4.1.0 release", "url": "https://spark.apache.org/releases/spark-release-4.1.0.html", "why": "Declarative Pipelines and Real-time Mode." },
      { "title": "Spark 4.2.0 release", "url": "https://spark.apache.org/releases/spark-release-4-2-0.html", "why": "QUALIFY and Arrow Python UDFs." },
      { "title": "Apache Kafka 4.0.0 release", "url": "https://kafka.apache.org/blog/2025/03/18/apache-kafka-4.0.0-release-announcement/", "why": "No ZooKeeper, and KIP-848." },
      { "title": "Apache Flink 2.0.0", "url": "https://flink.apache.org/2025/03/24/apache-flink-2.0.0-a-new-era-of-real-time-data-processing/", "why": "Removed APIs." },
      { "title": "AWS Glue 6.0 is available", "url": "https://aws.amazon.com/about-aws/whats-new/2026/08/aws-glue-6-0-price-reduction-iceberg-v3/", "why": "The Glue 6.0 date, Spark 4.1 and Python 3.13." },
      { "title": "Migrating to AWS Glue 6.0", "url": "https://docs.aws.amazon.com/glue/latest/dg/migrating-version-60.html", "why": "ANSI mode on, EMRFS removed, Scala 2.13 JARs, and Iceberg v3 with Athena." },
      { "title": "Spark 4.3.0 release", "url": "https://spark.apache.org/releases/spark-release-4-3-0.html", "why": "Python 3.10 dropped." },
      { "title": "Kafka consumer rebalance protocol", "url": "https://kafka.apache.org/44/operations/consumer-rebalance-protocol/", "why": "Opt in with group.protocol=consumer." },
      { "title": "Apache Hadoop releases", "url": "https://hadoop.apache.org/releases.html", "why": "The Hadoop 3.5.0 date." },
      { "title": "Apache Hadoop 3.5.0", "url": "https://hadoop.apache.org/docs/r3.5.0/index.html", "why": "Java 17 on servers." },
      { "title": "Apache Hive downloads", "url": "https://hive.apache.org/general/downloads/", "why": "Only 4.2.x is supported." }
    ]
  },
  {
    "id": "chg-dbt",
    "title": "What changed in 2025 and 2026: dbt",
    "roles": ["data-ai", "bi-ae"],
    "topics": ["dbt"],
    "order": 90,
    "from": "research/40-recent-changes-2025-2026-2026-12-23.md",
    "sub": "dbt v2 is the new default, dbt Core v1 lives on, and the company merged with Fivetran.",
    "when": "About 3 minutes",
    "summary": [
      "dbt v2.0 (September 2026) is the former Fusion engine, now just called dbt.",
      "dbt Core v1 is still supported, and 1.13 is to be its last minor release with meaningful new features.",
      "Fivetran and dbt Labs completed their merger on June 1, 2026."
    ],
    "blocks": [
      {
        "h": "Short answer",
        "ask": "What is the difference between dbt Core and the new dbt v2?",
        "p": "dbt v2 is the former Fusion engine, now just called dbt, and dbt Core v1 is the older Python engine. Version 2.0 came out in September 2026. `pip install dbt` gives you v2, but `pip install dbt-core` still gives you v1. Core v1 is still supported, so I say which one I used.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "dbt v2.0 came out on September 14, 2026, and it is the former Fusion engine.",
          "The v2 build made only of Apache 2.0 code is called dbt OSS.",
          "`pip install dbt` installs v2, and `pip install dbt-core` still installs v1, as of December 2026.",
          "dbt Core v1 is still supported, and version 1.12 has active support until July 15, 2027.",
          "In an interview I name the engine and the version that I used."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**Is dbt Core v1 dead?** No. Version 1.12 has active support until July 15, 2027. dbt Labs says 1.13 will be the last minor release with meaningful new features.",
          "**What is dbt OSS?** The build of dbt v2 that is made only of Apache 2.0 code.",
          "**What happened to dbt Labs, the company?** It merged with Fivetran. They completed the merger on June 1, 2026."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "\"Fusion is a separate product next to dbt.\" Out of date: Fusion became dbt v2.0 in September 2026 and is now just called dbt.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "\"`dbt-core` 2.0 is out, so everyone is on v2.\" Wrong: on PyPI, dbt-core 2.0 is only a release candidate, so a plain install still gives v1 (as of December 2026).",
        "tier": "more",
        "part": "trap"
      },
      {
        "part": "deep",
        "h": "Most likely to come up",
        "ul": [
          "dbt v2.0 (September 14, 2026) is the former Fusion engine, now just called dbt; its build made only of Apache 2.0 code is called dbt OSS. `pip install dbt` installs v2, but `pip install dbt-core` still installs v1 (1.12.8 as of December 2026, because dbt-core 2.0 is only a release candidate on PyPI). In an interview, say which one you used; \"dbt and analytics engineering\" has more.",
          "The Python line, dbt Core v1, is still supported: 1.12 has active support until July 15, 2027, and dbt Labs says 1.13 will be its last minor release with meaningful new features (as of December 2026)."
        ],
        "tier": "more"
      },
      {
        "part": "deep",
        "h": "Good to know",
        "ul": [
          "Fivetran and dbt Labs completed their merger on June 1, 2026, and Fivetran also bought Tobiko Data, the maker of SQLMesh and SQLGlot, in September 2025."
        ],
        "tier": "less"
      }
    ],
    "check": [
      {
        "q": "A posting asks for dbt Fusion. What do you say about your experience?",
        "a": "Fusion is the engine that became dbt v2 in September 2026, now just called dbt. I'd name what I used, for example dbt Core 1.x with tests and incremental models, and say that the SQL and the project layout carry over."
      },
      {
        "q": "A teammate runs `pip install dbt-core` in December 2026 and you run `pip install dbt`. Do you have the same dbt?",
        "a": "No. `dbt-core` still installs dbt Core v1 (1.12.8), the Python engine, and `dbt` installs dbt v2, the former Fusion engine. Pin one in the project's requirements so everyone runs the same version."
      },
      {
        "q": "Which company bought the maker of SQLMesh and SQLGlot?",
        "a": "Fivetran. It bought Tobiko Data in September 2025, before its merger with dbt Labs was complete."
      }
    ],
    "sources": [
      { "title": "dbt v2 releases", "url": "https://docs.getdbt.com/docs/dbt/dbt-releases", "why": "dbt v2.0 and the current releases." },
      { "title": "Comparing dbt and dbt OSS", "url": "https://docs.getdbt.com/blog/comparing-dbt-and-dbt-oss", "why": "The new names, and 1.13 as the last v1 minor with new features." },
      { "title": "dbt-core on PyPI", "url": "https://pypi.org/project/dbt-core/#history", "why": "What `pip install dbt-core` installs." },
      { "title": "dbt on PyPI", "url": "https://pypi.org/project/dbt/#history", "why": "What `pip install dbt` installs." },
      { "title": "dbt versions", "url": "https://docs.getdbt.com/docs/dbt-versions#latest-releases", "why": "1.12 has active support until July 15, 2027." },
      { "title": "Fivetran and dbt Labs complete merger", "url": "https://www.fivetran.com/press/fivetran-dbt-labs-complete-merger-to-create-the-data-infrastructure-for-trusted-ai-agents", "why": "June 1, 2026." },
      { "title": "Fivetran acquires Tobiko Data", "url": "https://www.fivetran.com/press/fivetran-acquires-tobiko-data-to-power-the-next-generation-of-advanced-ai-ready-data-transformation", "why": "SQLMesh and SQLGlot, September 2025." }
    ]
  },
  {
    "id": "chg-warehouse",
    "title": "What changed in 2025 and 2026: Snowflake, Databricks and table formats",
    "roles": ["data-ai", "bi-ae", "support"],
    "topics": ["cloud"],
    "order": 90,
    "from": "research/40-recent-changes-2025-2026-2026-12-23.md",
    "sub": "Snowflake ends sign-in with a password alone, Databricks renamed its pipelines, and Iceberg v3 is done.",
    "when": "About 3 minutes",
    "summary": [
      "Snowflake blocks sign-in with a password alone from August to October 2026, account by account.",
      "Delta Live Tables is now called Lakeflow pipelines.",
      "The Iceberg v3 spec is complete."
    ],
    "blocks": [
      {
        "h": "Short answer",
        "ask": "A nightly load into Snowflake now fails at sign-in. What changed, and what do you do?",
        "p": "Snowflake is ending sign-in with a password alone, so I'd first check whether the job still uses one. The change comes account by account from August to October 2026, and the dates may be extended. A tool should sign in as a service user with a key pair, OAuth, a programmatic access token or workload identity federation. People need multi-factor authentication (MFA) or single sign-on.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "Snowflake is ending sign-in with a password alone, account by account, from August to October 2026, and the dates may be extended.",
          "People need MFA or single sign-on (SSO).",
          "Service users, the accounts that tools use, can't use a password at all.",
          "Delta Live Tables is now called Lakeflow pipelines, and old code still runs.",
          "The Iceberg v3 spec is complete and adds deletion vectors, row lineage, a variant type and nanosecond timestamps."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**What is a deletion vector in Iceberg v3?** It keeps the deleted rows as a bitmap instead of extra delete files.",
          "**How do you write a Lakeflow pipeline in Python now?** Use `from pyspark import pipelines as dp`, with `@dp.table` for streaming tables and `@dp.materialized_view` for materialized views.",
          "**Do existing Snowflake warehouses move to Gen2?** No. A new standard warehouse is Gen2 by default where Gen2 exists, and existing warehouses stay Gen1.",
          "**What is Databricks Lakebase?** A managed Postgres on Databricks. It has been generally available on AWS since January 2026."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "\"Turn on MFA for the service user.\" Wrong fix: MFA is for people. A service user needs a key pair, OAuth, a programmatic access token or workload identity federation.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "\"We must rewrite our Delta Live Tables code because of the new name.\" Wrong: the product is now called Lakeflow pipelines, and old code still runs.",
        "tier": "more",
        "part": "trap"
      },
      {
        "part": "deep",
        "h": "Most likely to come up",
        "ul": [
          "Snowflake is ending sign-in with a password alone, account by account from August to October 2026 (the dates may be extended). People then need multi-factor authentication (MFA) or single sign-on (SSO), and service users, the accounts that tools use, can't use a password at all: they sign in with a key pair, OAuth, a programmatic access token or workload identity federation. So a nightly load that fails at sign-in may still be using a password.",
          "In the last phase, each `LEGACY_SERVICE` user, a service user that could still sign in with a password, becomes type `SERVICE`, which can't. Reader accounts, trial accounts and Snowflake Postgres are not covered: a password alone still works there.",
          "Delta Live Tables is now called Lakeflow pipelines, and old code still runs. The new Python API is `from pyspark import pipelines as dp`, with `@dp.table` for streaming tables and `@dp.materialized_view` for materialized views; it matches Apache Spark Declarative Pipelines, which Lakeflow pipelines build on.",
          "The Iceberg v3 spec is complete: deletion vectors (deleted rows kept as a bitmap instead of extra delete files), row lineage, a variant type for semi-structured data and nanosecond timestamps. Version 4 is still being designed."
        ],
        "tier": "more"
      },
      {
        "part": "deep",
        "h": "Good to know",
        "ul": [
          "A new Snowflake standard warehouse is Gen2 by default where Gen2 exists, as \"Query speed and warehouse cost\" says; existing warehouses stay Gen1.",
          "Databricks Lakebase, a managed Postgres, has been generally available on AWS since January 2026, and Community Edition gave way to the serverless Free Edition.",
          "Delta Lake 4.0 (June 2025) runs on Spark 4.0 with a VARIANT type, and Apache Polaris, an Iceberg REST catalog, became a top-level Apache project in February 2026."
        ],
        "tier": "less"
      }
    ],
    "check": [
      {
        "q": "A dbt job against Snowflake fails at sign-in in September 2026. What is your first guess?",
        "a": "The job's user signs in with a password alone, which Snowflake blocks from August to October 2026, account by account. Make it a service user that signs in with a key pair or OAuth."
      },
      {
        "q": "A table needs a column for semi-structured data. What does Iceberg v3 offer?",
        "a": "A variant type, which is made for semi-structured data. Delta Lake 4.0 has a VARIANT type too."
      },
      {
        "q": "What is Apache Polaris?",
        "a": "An Iceberg REST catalog. It became a top-level Apache project in February 2026."
      }
    ],
    "sources": [
      { "title": "Snowflake: MFA rollout", "url": "https://docs.snowflake.com/en/user-guide/security-mfa-rollout", "why": "The phases that end password-only sign-in, and the accounts they don't cover." },
      { "title": "Snowflake: overview of authentication", "url": "https://docs.snowflake.com/en/user-guide/security-authentication-overview", "why": "Which methods suit service-to-service sign-in." },
      { "title": "Snowflake 2026_03 bundle: Gen2 by default", "url": "https://docs.snowflake.com/en/release-notes/bcr-bundles/2026_03/bcr-2250", "why": "New standard warehouses are Gen2." },
      { "title": "Databricks: where is DLT", "url": "https://docs.databricks.com/aws/en/ldp/concepts/where-is-dlt", "why": "The rename and the new Python API." },
      { "title": "Apache Iceberg spec", "url": "https://iceberg.apache.org/spec/", "why": "What v3 adds." },
      { "title": "Databricks Lakebase release notes", "url": "https://docs.databricks.com/aws/en/release-notes/lakebase/", "why": "General availability on AWS." },
      { "title": "Delta Lake 4.0.0 release", "url": "https://github.com/delta-io/delta/releases/tag/v4.0.0", "why": "June 2025, built on Spark 4.0, with VARIANT." },
      { "title": "Apache Polaris graduates", "url": "https://polaris.apache.org/blog/2026/02/19/apache-polaris-graduates-to-top-level-project/", "why": "Top-level project, February 19, 2026." }
    ]
  },
  {
    "id": "chg-code-data",
    "title": "What changed in 2025 and 2026: Python and pandas",
    "roles": ["data-ai", "bi-ae", "solutions", "support"],
    "topics": ["python"],
    "order": 90,
    "from": "research/40-recent-changes-2025-2026-2026-12-23.md",
    "sub": "Python 3.10 reached end of life, and pandas 3 changed copies and text columns.",
    "when": "About 3 minutes",
    "summary": [
      "Python 3.10 reached end of life on October 1, 2026, and much of the data stack needs 3.11 or newer.",
      "pandas 3.0 (January 2026) always uses Copy-on-Write and stores text in a new str dtype."
    ],
    "blocks": [
      {
        "h": "Short answer",
        "ask": "What breaks when you move old pandas code to pandas 3?",
        "p": "Two things break: chained assignment and code that looks for text columns. pandas 3.0 always uses Copy-on-Write, where every indexing result acts as a new copy. So a chained assignment changes nothing and only warns, and I'd write it as one `.loc` call. Text now has a `str` dtype, so a check for `object` dtype needs a change.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "pandas 3.0 always uses Copy-on-Write, so every indexing result acts as a new copy.",
          "A chained assignment no longer changes the DataFrame, and the fix is one `.loc` call.",
          "Text columns now use a `str` dtype, with NaN for missing values.",
          "pandas 3.0 needs Python 3.11 or newer.",
          "Python 3.9 and 3.10 are both past end of life."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**What happened to SettingWithCopyWarning?** It is gone in pandas 3.0. A chained assignment now warns with ChainedAssignmentError.",
          "**Which Python versions does NumPy 2.5 support?** Only 3.12 to 3.14, as of December 2026.",
          "**Does Python still have the GIL?** The normal build does. The GIL lets only one thread run Python code at a time. A build without it has been officially supported since 3.14.",
          "**What did Python 3.15 add?** Explicit lazy imports with the new `lazy` keyword. It also made UTF-8 the default text encoding."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "\"The script ran without an error, so the assignment worked.\" Wrong in pandas 3: a chained assignment changes nothing and gives only a warning.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "\"Python 3.14 removed the GIL.\" Wrong: only the separate free-threaded build has no GIL, and the normal build still has it.",
        "tier": "more",
        "part": "trap"
      },
      {
        "part": "deep",
        "h": "Most likely to come up",
        "ul": [
          "Python 3.9 (October 2025) and 3.10 (October 2026) reached end of life. pandas 3.0 needs 3.11 or newer, and NumPy 2.5 supports only 3.12 to 3.14 (as of December 2026).",
          "pandas 3.0 (January 2026) always uses Copy-on-Write, where every indexing result acts as a new copy, so a chained assignment such as `df[\"y\"][mask] = 0`, which changed `df` in pandas 2, now changes nothing and warns with ChainedAssignmentError, and SettingWithCopyWarning is gone. \"pandas for analyst tests: merge, groupby and the fan-out check\" shows the one-call `.loc` fix, tested in pandas 3.1.2 and 2.2.2.",
          "pandas 3.0 stores text in a new `str` dtype, with NaN for missing values, so code that looks for `object` dtype to find text columns needs a change."
        ],
        "tier": "more"
      },
      {
        "part": "deep",
        "h": "Good to know",
        "ul": [
          "The free-threaded build of Python, without the GIL (the lock that lets only one thread run Python code at a time), has been officially supported since 3.14 (October 2025); the normal build still has the GIL.",
          "Python 3.15 (October 2026) added explicit lazy imports, written with the new `lazy` keyword, and made UTF-8 the default text encoding.",
          "Polars 2.0 (October 2026) runs lazy queries on its streaming engine by default, and OpenAI announced in March 2026 that it will buy Astral, the maker of uv and Ruff."
        ],
        "tier": "less"
      }
    ],
    "check": [
      {
        "q": "Old pandas code runs `df[\"flag\"][df.status == \"late\"] = 1`. It worked in pandas 2, and in pandas 3 nothing changes. Why?",
        "a": "In pandas 3.0 Copy-on-Write is always on, so `df[\"flag\"]` behaves as a new object and the assignment never reaches df; pandas warns with ChainedAssignmentError. Write it as one call: `df.loc[df.status == \"late\", \"flag\"] = 1`."
      },
      {
        "q": "A script finds text columns by looking for `object` dtype. Why does it need a change for pandas 3?",
        "a": "pandas 3.0 stores text in a new `str` dtype, with NaN for missing values. The script has to look for that dtype instead."
      },
      {
        "q": "A server still runs Python 3.10. Why does that matter in December 2026?",
        "a": "Python 3.10 is past end of life since October 2026, and pandas 3.0 won't run on it, because it needs 3.11 or newer."
      }
    ],
    "sources": [
      { "title": "Python Developer's Guide: versions", "url": "https://devguide.python.org/versions/", "why": "End of life dates." },
      { "title": "What's new in Python 3.14", "url": "https://docs.python.org/3/whatsnew/3.14.html", "why": "The free-threaded build." },
      { "title": "What's new in Python 3.15", "url": "https://docs.python.org/3.15/whatsnew/3.15.html", "why": "Lazy imports and UTF-8." },
      { "title": "What's new in pandas 3.0.0", "url": "https://pandas.pydata.org/docs/whatsnew/v3.0.0.html", "why": "Copy-on-Write and the str dtype." },
      { "title": "Release of Polars 2.0", "url": "https://polars.io/posts/release-polars-2/", "why": "October 6, 2026, with the streaming engine by default." },
      { "title": "OpenAI to acquire Astral", "url": "https://openai.com/index/openai-to-acquire-astral", "why": "The announcement, March 2026." }
    ]
  },
  {
    "id": "chg-powerbi",
    "title": "What changed in 2025 and 2026: Power BI",
    "roles": ["analyst", "bi-ae"],
    "topics": ["bi"],
    "order": 90,
    "from": "research/40-recent-changes-2025-2026-2026-12-23.md",
    "sub": "Licenses moved to Fabric capacity, Copilot needs less capacity, and Q&A is going away.",
    "when": "About 3 minutes",
    "summary": [
      "Premium P capacities retire at renewal and move to Fabric F SKUs (P1 is F64).",
      "Free viewers need F64 or larger; Copilot needs F2 or larger.",
      "Microsoft plans to retire standalone Copilot by the end of January 2027 and Q&A in February 2027."
    ],
    "blocks": [
      {
        "h": "Short answer",
        "ask": "What changed in Power BI licensing, and who needs which license now?",
        "p": "Premium per capacity is going away, and customers move to Fabric capacity when they renew, with P1 mapping to F64. On F64 or larger, people can view reports with a free license. On F2 to F32, every viewer still needs Pro or Premium Per User (PPU). Copilot is different: it needs a paid capacity of F2 or larger, or P1.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "Premium capacities P1 to P5 retire at each customer's renewal, and P1 maps to Fabric F64.",
          "Free viewers need F64 or larger, and on smaller capacities every viewer needs Pro or PPU.",
          "Copilot in Power BI needs a paid capacity of F2 or larger, or P1.",
          "Direct Lake on OneLake never falls back to DirectQuery, but Direct Lake on SQL can.",
          "Microsoft plans to retire standalone Copilot by the end of January 2027 and Q&A in February 2027."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**What happens when a Direct Lake on OneLake table passes the size limits?** Refresh fails until the tables are made smaller or optimized. This kind never falls back to DirectQuery.",
          "**Why would a Direct Lake on SQL report get slower?** It may have fallen back to DirectQuery. SQL views, SQL-based security or a passed size limit cause that, if fallback is on.",
          "**How much do Pro and PPU cost?** Pro is $14 and PPU is $24 per user per month, paid yearly, as of December 2026. Before April 2025 they were $10 and $20.",
          "**What does PL-300 cover now?** Its skills list of April 20, 2026 includes Copilot tasks, visual calculations, calculation groups, and the choice between Direct Lake, DirectQuery and Import."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "\"Copilot in Power BI needs F64.\" That was the old rule. It now needs F2 or larger, but free viewing still needs F64.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "\"Direct Lake just switches to DirectQuery when a table is too big.\" Only Direct Lake on SQL does that, if fallback is on. On OneLake, refresh fails instead.",
        "tier": "more",
        "part": "trap"
      },
      {
        "part": "deep",
        "h": "Most likely to come up",
        "ul": [
          "Premium per capacity (P1 to P5) retires at each customer's renewal, with P1 mapping to F64 (as of December 2026). On Fabric capacity, free viewers need F64 or larger; on F2 to F32 every viewer still needs Pro or PPU (Premium Per User).",
          "Copilot in Power BI needs a paid capacity of F2 or larger, or P1, where it used to need F64. A Pro or PPU license alone is not enough, and trial capacities don't count (as of December 2026). Microsoft plans to retire standalone Copilot and Copilot in apps by the end of January 2027, and Q&A in February 2027, per its pages.",
          "Direct Lake now has two kinds. Direct Lake on OneLake (generally available in March 2026) reads several Fabric sources and never falls back to DirectQuery: if a table passes the capacity's size limits (guardrails), refresh fails until the tables are made smaller or optimized. Direct Lake on SQL falls back to DirectQuery for SQL views, SQL-based security or a passed guardrail, if fallback is on, and then answers more slowly.",
          "PL-300's skills list of April 20, 2026 includes Copilot tasks, visual calculations, calculation groups and the choice between Direct Lake, DirectQuery and Import; its weights are in \"Power BI: data models and DAX\"."
        ],
        "tier": "more"
      },
      {
        "part": "deep",
        "h": "Older material still says",
        "trap": "Copilot in Power BI needs F64. It now needs F2 or larger, but free viewing still needs F64."
      },
      {
        "part": "deep",
        "h": "Good to know",
        "ul": [
          "TMDL view (the model as editable text, September 2025), visual calculations (May 2026) and DAX user-defined functions (June 2026) became generally available; PBIP is in \"Power BI service, Power Query and Excel\".",
          "Power BI Pro costs $14 and PPU $24 per user per month, paid yearly, since April 1, 2025, up from $10 and $20 (as of December 2026). The Microsoft 365 price rise of July 1, 2026 did not list Power BI."
        ],
        "tier": "less"
      }
    ],
    "check": [
      {
        "q": "A company on F32 wants staff without Pro licenses to view reports. Can they?",
        "a": "No. Free viewing needs F64 or larger. On F2 to F32 every viewer needs Pro or PPU, and authors always do."
      },
      {
        "q": "A user with a Pro license asks why Copilot is missing from a report in their workspace. What do you check?",
        "a": "Whether the workspace sits on a paid capacity of F2 or larger, or P1. A Pro or PPU license alone does not give Copilot, and a trial capacity does not count."
      },
      {
        "q": "A team plans new reports around the Q&A visual. What do you tell them?",
        "a": "Don't build on it. Microsoft plans to retire Q&A in February 2027, and standalone Copilot by the end of January 2027."
      }
    ],
    "sources": [
      { "title": "Power BI Premium migration FAQ", "url": "https://learn.microsoft.com/en-us/power-bi/support/premium-migration-faq", "why": "P SKU retirement, the F mapping and free viewers." },
      { "title": "Copilot in Power BI", "url": "https://learn.microsoft.com/en-us/power-bi/create-reports/copilot-introduction", "why": "The capacity Copilot needs, and that Pro or PPU alone is not enough." },
      { "title": "What's new in Power BI", "url": "https://learn.microsoft.com/en-us/power-bi/fundamentals/whats-new", "why": "The planned end of standalone Copilot and Copilot in apps." },
      { "title": "Power BI pricing", "url": "https://www.microsoft.com/en-us/microsoft-fabric/features/power-bi/pricing", "why": "Pro at $14 and PPU at $24 per user per month." },
      { "title": "Power BI blog: Important update to Power BI pricing", "url": "https://powerbi.microsoft.com/en-us/blog/important-update-to-microsoft-power-bi-pricing/", "why": "The rise from April 1, 2025." },
      { "title": "Power BI Q&A", "url": "https://learn.microsoft.com/en-us/power-bi/natural-language/q-and-a-intro", "why": "The retirement in February 2027." },
      { "title": "Direct Lake overview", "url": "https://learn.microsoft.com/en-us/fabric/fundamentals/direct-lake-overview", "why": "The two kinds of Direct Lake." },
      { "title": "PL-300 study guide", "url": "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/pl-300", "why": "The skills list of April 20, 2026." },
      { "title": "Power BI Desktop update archive", "url": "https://learn.microsoft.com/en-us/power-bi/fundamentals/desktop-latest-update-archive", "why": "Dates of TMDL view, visual calculations and DAX functions." }
    ]
  },
  {
    "id": "chg-looker",
    "title": "What changed in 2025 and 2026: Looker and Tableau",
    "roles": ["bi-ae", "analyst"],
    "topics": ["looker"],
    "order": 90,
    "from": "research/40-recent-changes-2025-2026-2026-12-23.md",
    "sub": "Looker added AI agents and an MCP server, and Tableau built new products around its AI.",
    "when": "About 3 minutes",
    "summary": [
      "Conversational Analytics in Looker is generally available, grounded in LookML.",
      "Tableau Next (April 2025) and Tableau Studio (November 2026) are new products built around AI."
    ],
    "blocks": [
      {
        "h": "Short answer",
        "ask": "How does Looker let people and AI tools ask questions of the data?",
        "p": "Looker has Conversational Analytics, which answers plain-language questions through the LookML model. Since October 2026, Looker also has a managed MCP server, so AI tools can query it through its semantic layer. MCP, the Model Context Protocol, is a standard way for AI tools to call other systems.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "Conversational Analytics answers plain-language questions through the LookML model.",
          "Data agents on dashboards have been generally available since October 2026.",
          "The Looker-managed MCP server lets AI tools query Looker through its semantic layer.",
          "From February 1, 2027, Google plans to bill Gemini use beyond an instance's token allocation.",
          "Looker Studio went back to the name Data Studio in April 2026."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**Will Conversational Analytics cost extra?** It can. From February 1, 2027, Google plans to bill Gemini use beyond the token allocation of the instance.",
          "**What is Tableau Next?** A separate agent-based product on the Salesforce platform, sold with Tableau+. It has its own semantic layer, Tableau Semantics.",
          "**What does Tableau Studio need?** Desktop 2026.3.1 or later, a Creator license, a site with Tableau+, Tableau Cloud+ or Tableau Server+, and Tableau Agent turned on for the site."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "\"A 404 from the Looker API means the query doesn't exist.\" Not always: since December 2026, asking for a query's SQL without the `see_sql` permission on its model also returns 404.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "\"Tableau Next is the new version of Tableau Desktop.\" Wrong: it is a separate product on the Salesforce platform. Tableau Studio is the one that brings Tableau Agent into Desktop.",
        "tier": "more",
        "part": "trap"
      },
      {
        "part": "deep",
        "h": "Most likely to come up",
        "ul": [
          "Looker Studio's return to the name Data Studio (April 2026) is in \"Looker and LookML\".",
          "Conversational Analytics, plain-language questions answered through the LookML model, has been generally available since November 2025, and data agents on dashboards since October 2026.",
          "A Looker-managed MCP server has been generally available since October 2026, so AI tools can query Looker through its semantic layer; MCP (Model Context Protocol) is a standard way for AI tools to call other systems. From February 1, 2027, Google plans to bill Gemini use, such as Conversational Analytics, beyond an instance's token allocation."
        ],
        "tier": "more"
      },
      {
        "part": "deep",
        "h": "Good to know",
        "ul": [
          "Tableau Next (generally available in April 2025, sold with Tableau+) is a separate agent-based product on the Salesforce platform, with its own semantic layer, Tableau Semantics.",
          "Tableau Studio, rolling out from November 17, 2026, brings Tableau Agent, Tableau's AI helper, into Tableau Desktop 2026.3.1 and later. It needs a Creator license, a site with Tableau+, Tableau Cloud+ or Tableau Server+, and Tableau Agent turned on for the site.",
          "Since December 2026, getting the SQL that Looker writes for a query, through the API or for an embedded Look, needs the `see_sql` permission on that query's model. Without it Looker returns 404 Not Found, so a 404 there can mean a missing permission."
        ],
        "tier": "less"
      }
    ],
    "check": [
      {
        "q": "Why would a company send AI questions through Looker instead of letting an AI write SQL on the warehouse?",
        "a": "Looker's answers go through the LookML model, so a metric means the same thing everywhere. Conversational Analytics and the Looker MCP server both use that layer, so the AI reuses the agreed definitions instead of writing its own joins."
      },
      {
        "q": "A script that gets a query's SQL through the Looker API starts to return 404 in December 2026. What do you check?",
        "a": "Whether its user has the `see_sql` permission on that query's model. Without it, Looker now returns 404 Not Found."
      },
      {
        "q": "A colleague can't find Looker Studio. Where did it go?",
        "a": "It is called Data Studio again. Looker Studio went back to that name in April 2026."
      }
    ],
    "sources": [
      { "title": "Google Cloud: Looker Studio is Data Studio", "url": "https://cloud.google.com/blog/products/data-analytics/looker-studio-is-data-studio", "why": "The rename on April 10, 2026." },
      { "title": "Google Cloud: Looker Conversational Analytics is GA", "url": "https://cloud.google.com/blog/products/business-intelligence/looker-conversational-analytics-now-ga", "why": "General availability, announced November 13, 2025." },
      { "title": "Looker release notes", "url": "https://docs.cloud.google.com/looker/docs/release-notes", "why": "Data agents, the MCP server, `see_sql` and Gemini billing." },
      { "title": "Salesforce: Tableau Next", "url": "https://www.salesforce.com/news/stories/tableau-next-announcement/", "why": "Tableau Next generally available with Tableau+ on April 15, 2025, and Tableau Semantics." },
      { "title": "Tableau Studio", "url": "https://help.tableau.com/current/pro/desktop/en-us/tableau-studio.htm", "why": "What Tableau Studio is and who gets it." }
    ]
  },
  {
    "id": "chg-excel",
    "title": "What changed in 2025 and 2026: Excel",
    "roles": ["analyst", "bi-ae", "dc-capacity"],
    "topics": ["excel"],
    "order": 90,
    "from": "research/40-recent-changes-2025-2026-2026-12-23.md",
    "sub": "Which version has which function, Python in Excel, and a Copilot function that was removed.",
    "when": "About 3 minutes",
    "summary": [
      "The COPILOT() cell function was removed on September 14, 2026.",
      "GROUPBY, PIVOTBY, the REGEX functions and TRIMRANGE are Microsoft 365 only, not in Excel 2024.",
      "Python in Excel is generally available for business users, but not on iPad or phones."
    ],
    "blocks": [
      {
        "h": "Short answer",
        "ask": "Does every version of Excel have XLOOKUP and the newer functions?",
        "p": "No, the version decides which functions you have. XLOOKUP is in Microsoft 365, Excel 2021 and Excel 2024, but not in Excel 2016 or 2019. GROUPBY, PIVOTBY, the REGEX functions and TRIMRANGE are in Microsoft 365 only. So I say which version I used, and I ask which one the team has.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "XLOOKUP is in Microsoft 365, Excel 2021 and Excel 2024, but not in Excel 2016 or 2019.",
          "GROUPBY, PIVOTBY, the REGEX functions and TRIMRANGE are in Microsoft 365 only, not in Excel 2024.",
          "I say which version I used, because the answer depends on it.",
          "A PivotTable or SUMIFS works in every version."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**Do PivotTables refresh by themselves now?** Mostly no. PivotTable Auto Refresh is still for Insiders only, so most PivotTables still need Refresh.",
          "**Can you still use the COPILOT() function in a cell?** No. Microsoft removed it on September 14, 2026.",
          "**Who can use Python in Excel?** It is generally available for business users, but not on iPad or phones."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "\"Excel 2024 has everything that Microsoft 365 has.\" Wrong: GROUPBY, PIVOTBY, the REGEX functions and TRIMRANGE are in Microsoft 365 only.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "\"VBScript is deprecated, so VBA macros are going away.\" Wrong: VBA itself is not being removed. Only macros that run a .vbs file or use VBScript's regular expressions will fail, once VBScript is off or removed.",
        "tier": "more",
        "part": "trap"
      },
      {
        "part": "deep",
        "h": "Most likely to come up",
        "ul": [
          "XLOOKUP is in Microsoft 365, Excel 2021 and Excel 2024, not in Excel 2016 or 2019. GROUPBY, PIVOTBY, the REGEX functions and TRIMRANGE are Microsoft 365 only, so say which version you used."
        ],
        "tier": "more"
      },
      {
        "part": "deep",
        "h": "Good to know",
        "ul": [
          "The removal of the COPILOT() function (September 14, 2026), GROUPBY and PIVOTBY, and who has Python in Excel are explained in \"Excel\".",
          "PivotTable Auto Refresh is still for Insiders only, as \"Excel\" notes, so most PivotTables still need Refresh.",
          "VBScript is deprecated in Windows. Windows 11 24H2 still turns it on by default, but Microsoft's timeline says it will be off by default around 2027 and removed later. VBA macros that run a .vbs file or use VBScript's regular expressions will then fail; VBA itself is not being removed."
        ],
        "tier": "less"
      }
    ],
    "check": [
      {
        "q": "An interviewer asks how you'd total sales by region in Excel. Which answer works in any office?",
        "a": "A PivotTable or SUMIFS, which work in every version. GROUPBY does it in one formula, but only in Microsoft 365, so I'd ask which version they use first."
      },
      {
        "q": "You send a workbook with XLOOKUP to a client on Excel 2019. What goes wrong?",
        "a": "Excel 2019 doesn't have XLOOKUP, so the formula won't work there. I'd ask which version they have before I build the file."
      },
      {
        "q": "An old macro uses VBScript's regular expressions. When could it stop working?",
        "a": "Around 2027, when Microsoft's timeline says VBScript will be off by default in Windows. It is removed later. Windows 11 24H2 still has it on."
      }
    ],
    "sources": [
      { "title": "Excel: COPILOT function", "url": "https://support.microsoft.com/en-us/excel/functions/copilot-function", "why": "The removal on September 14, 2026." },
      { "title": "Python in Excel availability", "url": "https://support.microsoft.com/en-us/excel/python/python-in-excel-availability", "why": "Who has it, and on which devices." },
      { "title": "Excel: XLOOKUP function", "url": "https://support.microsoft.com/en-us/excel/functions/xlookup-function", "why": "Versions that have XLOOKUP." },
      { "title": "What's new in Excel 2024", "url": "https://support.microsoft.com/en-us/excel/what-s-new-in-excel-2024-for-windows-and-mac", "why": "What Excel 2024 added, such as IMAGE and the newer text and array functions." },
      { "title": "Excel functions (alphabetical)", "url": "https://support.microsoft.com/en-us/excel/excel-functions-alphabetical", "why": "Version markers: GROUPBY, PIVOTBY, the REGEX functions and TRIMRANGE are marked Microsoft 365, XLOOKUP 2021." },
      { "title": "Excel: TRIMRANGE function", "url": "https://support.microsoft.com/en-us/excel/functions/trimrange-function", "why": "Microsoft 365 only." },
      { "title": "Windows: deprecated features", "url": "https://learn.microsoft.com/en-us/windows/whats-new/deprecated-features", "why": "VBScript." },
      { "title": "Windows IT Pro blog: VBScript deprecation timelines", "url": "https://techcommunity.microsoft.com/blog/windows-itpro-blog/vbscript-deprecation-timelines-and-next-steps/4148301", "why": "The three phases, and which VBA macros they affect." }
    ]
  },
  {
    "id": "chg-rag",
    "title": "What changed in 2025 and 2026: retrieval (RAG)",
    "roles": ["data-ai", "solutions"],
    "topics": ["llm"],
    "order": 90,
    "from": "research/40-recent-changes-2025-2026-2026-12-23.md",
    "sub": "Long context is normal now, so retrieval is a choice about cost, speed and permissions.",
    "when": "About 3 minutes",
    "summary": [
      "Context windows of 1M tokens are normal at Anthropic, OpenAI and Google.",
      "Retrieval still wins for very large collections, document-level permissions and citations.",
      "Hybrid search plus reranking is still the standard advice."
    ],
    "blocks": [
      {
        "h": "Short answer",
        "ask": "Models can read a million tokens at once now. Do you still need retrieval (RAG)?",
        "p": "Often yes, but now it is a choice about cost, speed and permissions. Every call pays for the whole prompt, so sending everything each time gets expensive and slow. Retrieval still wins when the collection is far larger than 1M tokens, when each user may see only some documents, and when the answer must cite its source. For a small, public set of documents, long context can be fine.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "Context windows of 1M tokens are normal at Anthropic, OpenAI and Google.",
          "Every call pays for the whole prompt, and some prices rise past a certain size.",
          "Retrieval still wins for collections far larger than 1M tokens, document-level permissions and citing sources.",
          "The standard search is still hybrid, which means keyword plus vector search, followed by reranking."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**How would you set up the search step today?** Run keyword and vector search together, merge the two lists with Reciprocal Rank Fusion, then rerank the results. That is still the standard advice.",
          "**When does a long prompt cost more per token?** At OpenAI, once a request passes 272,000 input tokens, the whole request is billed at twice the input price.",
          "**Can one AWS service do keyword and vector search together?** Yes. Amazon S3 Vectors now does full-text search with BM25, a keyword ranking, and hybrid search in the same index."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "\"RAG is dead because the context window is 1M tokens.\" A big window doesn't decide who may see each document, and every call still pays for the whole prompt.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "\"Vector search alone is enough now.\" The standard is still hybrid search, keyword plus vector, followed by reranking.",
        "tier": "more",
        "part": "trap"
      },
      {
        "part": "deep",
        "h": "Most likely to come up",
        "ul": [
          "1M-token context windows are normal at Anthropic, OpenAI and Google (as of December 2026), as \"An assistant over a customer's documents (RAG)\" notes. So whether to build retrieval is now a question of cost, speed and who may see what: every call pays for the whole prompt, and some prices rise past a size (OpenAI bills the whole request at twice the input price once it passes 272,000 input tokens). Retrieval still wins for collections far larger than 1M tokens, for document-level permissions and for citing sources.",
          "Hybrid search (keyword plus vector, merged with Reciprocal Rank Fusion) followed by reranking is still the standard, as \"Defend your RAG choices with numbers\" explains; Amazon S3 Vectors now does full-text search (BM25, a keyword ranking) and hybrid search in the same index."
        ],
        "tier": "more"
      },
      {
        "part": "deep",
        "h": "Good to know",
        "ul": [
          "Google's gemini-embedding-2, which also embeds images, has been generally available since April 2026, and the Gemini API shut down text-embedding-004 on January 14, 2026; OpenAI's embedding models did not change.",
          "pgvector 1.0.0 (December 2026) turns on iterative index scans for HNSW indexes (the usual graph index for vectors) by default and drops Postgres 13 and 14.",
          "The Azure AI Search docs now read Foundry IQ (Azure AI Search); its agentic retrieval plans several subqueries and merges them, and document-level permission filtering is generally available in REST API version 2026-10-01 for supported Blob, ADLS Gen2 and indexed SharePoint sources."
        ],
        "tier": "less"
      }
    ],
    "check": [
      {
        "q": "The whole handbook fits in a 1M-token window. Why build retrieval anyway?",
        "a": "Cost and speed: every call would pay for and wait on the whole handbook. Retrieval also lets me filter by who may see each document, and it gives the passage to cite. For a small, public set of documents, long context can be fine."
      },
      {
        "q": "What does Azure AI Search's agentic retrieval do with a question?",
        "a": "It plans several subqueries and merges their results. The Azure docs now call the product Foundry IQ (Azure AI Search)."
      },
      {
        "q": "An old app still uses Google's `text-embedding-004`. What is the problem?",
        "a": "The Gemini API shut that model down on January 14, 2026. Google's `gemini-embedding-2`, which also embeds images, has been generally available since April 2026."
      }
    ],
    "sources": [
      { "title": "Claude models overview", "url": "https://platform.claude.com/docs/en/models/overview", "why": "Context sizes of the current models." },
      { "title": "Amazon S3 Vectors", "url": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-vectors.html", "why": "Full-text and hybrid search in one index." },
      { "title": "Google AI Studio changelog", "url": "https://aistudio.google.com/docs/changelog", "why": "gemini-embedding-2 and the end of text-embedding-004." },
      { "title": "pgvector changelog", "url": "https://github.com/pgvector/pgvector/blob/master/CHANGELOG.md", "why": "pgvector 1.0.0." },
      { "title": "What is Azure AI Search", "url": "https://learn.microsoft.com/en-us/azure/search/search-what-is-azure-search", "why": "Foundry IQ, agentic retrieval and permission filtering." }
    ]
  },
  {
    "id": "chg-agents",
    "title": "What changed in 2025 and 2026: MCP and agent frameworks",
    "roles": ["data-ai", "solutions"],
    "topics": ["llm"],
    "order": 90,
    "from": "research/40-recent-changes-2025-2026-2026-12-23.md",
    "sub": "MCP went through four versions, OpenAI retired the Assistants API, and the main frameworks reached 1.0.",
    "when": "About 3 minutes",
    "summary": [
      "MCP 2026-07-28 is stateless: no handshake and no sessions.",
      "MCP, goose and AGENTS.md moved to the Linux Foundation's Agentic AI Foundation in December 2025.",
      "OpenAI shut down the Assistants API on August 26, 2026; Responses plus Conversations replace it."
    ],
    "blocks": [
      {
        "h": "Short answer",
        "ask": "What has changed recently in MCP and in the tools for building agents?",
        "p": "MCP became stateless, and OpenAI shut down its Assistants API. MCP is the standard way for an AI app to call tools and read data, and its 2026-07-28 version has no `initialize` handshake and no sessions. The Assistants API ended on August 26, 2026, so new agent code on OpenAI uses the Responses API with Conversations. I'd check any older agent for both changes first.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "MCP version 2026-07-28 is stateless, with no `initialize` handshake and no sessions.",
          "That version deprecates roots, sampling and logging, which can be removed from July 28, 2027.",
          "OpenAI shut down the Assistants API on August 26, 2026, and the Responses API with Conversations replaces it.",
          "OpenAI shut down Agent Builder on November 30, 2026, and the Agents SDK takes its place."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**Who runs MCP now?** The Linux Foundation's Agentic AI Foundation, since December 9, 2025. Its platinum members include AWS, Anthropic, Google, Microsoft and OpenAI.",
          "**Your LangGraph code uses `create_react_agent`. Is that still right?** It comes from `langgraph.prebuilt`, which is deprecated. LangChain's `create_agent` replaces it since the 1.0 releases in October 2025.",
          "**How is A2A different from MCP?** A2A is for agents talking to each other. MCP is for an AI app calling tools and reading data. A2A reached version 1.0 in March 2026.",
          "**What would you use on Microsoft's stack for new work?** Microsoft Agent Framework 1.0, from April 2026. It follows Semantic Kernel and AutoGen."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "\"An MCP client always opens a session with an `initialize` handshake.\" That was true of older versions. Version 2026-07-28 has no handshake and no sessions.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "\"I'd build it on OpenAI's Assistants API.\" That API was shut down on August 26, 2026. Name the Responses API with Conversations instead.",
        "tier": "more",
        "part": "trap"
      },
      {
        "part": "deep",
        "h": "Most likely to come up",
        "ul": [
          "MCP (Model Context Protocol, the standard way for an AI app to call tools and read data) is at version 2026-07-28 (as of December 2026). That version is stateless, with no `initialize` handshake and no sessions, and it deprecates roots, sampling and logging, which can be removed from July 28, 2027. Both changes are explained in \"Frameworks: LangGraph, a plain loop, or ReAct, and what MCP is for\".",
          "OpenAI shut down the Assistants API on August 26, 2026 and Agent Builder on November 30, 2026; new agent code on OpenAI uses the Responses API with Conversations, or the Agents SDK in place of Agent Builder."
        ],
        "tier": "more"
      },
      {
        "part": "deep",
        "h": "Good to know",
        "ul": [
          "MCP's earlier versions were 2025-03-26 (Streamable HTTP and OAuth), 2025-06-18 (structured tool output, and elicitation, where the server asks the user for input) and 2025-11-25 (URL elicitation, and experimental tasks for long calls).",
          "MCP, goose and AGENTS.md moved to the Linux Foundation's new Agentic AI Foundation on December 9, 2025, with AWS, Anthropic, Google, Microsoft and OpenAI among its platinum members.",
          "LangChain and LangGraph 1.0 (October 2025) moved the ready-made agent to LangChain's `create_agent`, which replaces `create_react_agent` from the now deprecated `langgraph.prebuilt`, and Microsoft Agent Framework 1.0 (April 2026) follows Semantic Kernel and AutoGen for new work.",
          "A2A, the protocol for agents to talk to each other, reached version 1.0 in March 2026."
        ],
        "tier": "less"
      }
    ],
    "check": [
      {
        "q": "What changed for an MCP server in the 2026-07-28 version?",
        "a": "It keeps no session. There is no `initialize` handshake and no `Mcp-Session-Id`; each request carries its protocol version and the client's capabilities, and a client finds out what the server offers with `server/discover`. So the server can sit behind a normal load balancer without sticky sessions."
      },
      {
        "q": "A customer's agent still calls OpenAI's Assistants API. What do you tell them?",
        "a": "OpenAI shut that API down on August 26, 2026, so those calls no longer work. The replacement is the Responses API, with the Conversations API to keep a chat's history; I'd move one flow first and rerun its tests before moving the rest."
      },
      {
        "q": "What is elicitation in MCP?",
        "a": "It is when the server asks the user for input. It came with version 2025-06-18, and version 2025-11-25 added URL elicitation."
      }
    ],
    "sources": [
      { "title": "MCP 2026-07-28 changelog", "url": "https://modelcontextprotocol.io/specification/2026-07-28/changelog", "why": "The stateless protocol." },
      { "title": "MCP 2026-07-28 deprecated features", "url": "https://modelcontextprotocol.io/specification/2026-07-28/deprecated", "why": "Roots, sampling and logging, and the 12-month policy." },
      { "title": "MCP 2025-11-25 changelog", "url": "https://modelcontextprotocol.io/specification/2025-11-25/changelog", "why": "URL elicitation and tasks." },
      { "title": "Linux Foundation: Agentic AI Foundation", "url": "https://linuxfoundation.org/press/linux-foundation-announces-the-formation-of-the-agentic-ai-foundation", "why": "MCP, goose and AGENTS.md, December 2025." },
      { "title": "OpenAI: migrate to the Responses API", "url": "https://developers.openai.com/api/docs/guides/migrate-to-responses", "why": "The end of the Assistants API." },
      { "title": "LangChain and LangGraph 1.0", "url": "https://www.langchain.com/blog/langchain-langgraph-1dot0", "why": "The 1.0 releases, October 2025." },
      { "title": "OpenAI deprecations", "url": "https://developers.openai.com/api/docs/deprecations", "why": "Assistants API and Agent Builder shutdown dates and replacements." },
      { "title": "Microsoft Agent Framework 1.0", "url": "https://devblogs.microsoft.com/agent-framework/microsoft-agent-framework-version-1-0/", "why": "Version 1.0, April 2026, after Semantic Kernel and AutoGen." },
      { "title": "A2A release v1.0.0", "url": "https://github.com/a2aproject/A2A/releases/tag/v1.0.0", "why": "A2A 1.0, March 12, 2026." }
    ]
  },
  {
    "id": "chg-aieval",
    "title": "What changed in 2025 and 2026: AI evaluation tools",
    "roles": ["solutions", "data-ai"],
    "topics": ["evals"],
    "order": 90,
    "from": "research/40-recent-changes-2025-2026-2026-12-23.md",
    "sub": "OpenAI's Evals API is gone, the clouds sell managed graders, and SWE-bench Verified lost its place.",
    "when": "About 3 minutes",
    "summary": [
      "OpenAI shut down its Evals API on November 30, 2026 and points to Promptfoo.",
      "AWS and Azure now offer managed graders."
    ],
    "blocks": [
      {
        "h": "Short answer",
        "ask": "Which tool would you use to run evals on an AI app today?",
        "p": "I'd use a tool that exists now, such as Promptfoo or a cloud's managed graders. OpenAI shut down its own Evals API and dashboard on November 30, 2026, and it names Promptfoo as the replacement. On AWS there is AgentCore Evaluations, and on Azure there are the Microsoft Foundry evaluators. Whichever I use, I'd check the pass mark before I trust a pass.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "OpenAI shut down its Evals API and dashboard on November 30, 2026.",
          "OpenAI names Promptfoo, which it agreed to buy in March 2026, as the replacement.",
          "AWS sells managed graders as AgentCore Evaluations, generally available since March 2026.",
          "Foundry's AI-judged quality evaluators score 1 to 5 and pass at 3 by default."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**Which coding benchmark would you quote?** Not SWE-bench Verified as the headline. OpenAI stopped reporting it in February 2026 and reports SWE-bench Pro instead.",
          "**Why did SWE-bench Verified lose its place?** Models have seen its tasks in training, and many of its tests are flawed.",
          "**What happened to Langfuse?** ClickHouse bought it in January 2026. Langfuse is an open-source tool for tracing and evaluating LLM apps."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "\"I'd run it on OpenAI's Evals API.\" That API and its dashboard shut down on November 30, 2026, so the answer sounds out of date. Name a tool that exists now.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "\"This model is best because it leads SWE-bench Verified.\" Models have seen those tasks in training, and many of the tests are flawed, so the score is weak evidence.",
        "tier": "more",
        "part": "trap"
      },
      {
        "part": "deep",
        "h": "Most likely to come up",
        "ul": [
          "OpenAI shut down its Evals API and dashboard on November 30, 2026 and names Promptfoo, which it agreed to buy in March 2026, as the replacement. When asked how you'd run evals, name a tool that exists now.",
          "The clouds sell managed graders: AgentCore Evaluations on AWS (preview in December 2025, generally available since March 2026) and the Microsoft Foundry evaluators. Foundry's AI-judged quality evaluators, such as groundedness and relevance, score 1 to 5 and pass at 3 by default."
        ],
        "tier": "more"
      },
      {
        "part": "deep",
        "h": "Good to know",
        "ul": [
          "ClickHouse bought Langfuse, the open-source tool for tracing and evaluating LLM apps, in January 2026.",
          "OpenAI stopped reporting SWE-bench Verified in February 2026 because models have seen its tasks in training and many of its tests are flawed; it reports SWE-bench Pro instead. So don't quote Verified as the headline coding score."
        ],
        "tier": "less"
      }
    ],
    "check": [
      {
        "q": "A Foundry evaluator gives an answer a 3. Did it pass?",
        "a": "By default, yes: Foundry's AI-judged quality evaluators, such as groundedness, score 1 to 5 and pass at 3. I'd still check the threshold the team set, and read a sample of the 3s, because a pass at the edge says little."
      },
      {
        "q": "Your team's tests ran on OpenAI's Evals API. What now?",
        "a": "That API and its dashboard shut down on November 30, 2026. The test cases and grading rules are the team's own, so I'd move them to a tool that exists now, such as Promptfoo, which OpenAI names as the replacement, or a cloud's managed graders, and rerun the old cases to see that the scores still line up."
      },
      {
        "q": "Name two qualities that Foundry's AI-judged evaluators can score.",
        "a": "Groundedness and relevance. Both are AI-judged quality evaluators."
      }
    ],
    "sources": [
      { "title": "OpenAI to acquire Promptfoo", "url": "https://openai.com/index/openai-to-acquire-promptfoo/", "why": "The purchase, March 2026." },
      { "title": "OpenAI deprecations", "url": "https://developers.openai.com/api/docs/deprecations", "why": "The end of the Evals API." },
      { "title": "AWS What's New: AgentCore Policy and Evaluations preview", "url": "https://aws.amazon.com/about-aws/whats-new/2025/12/amazon-bedrock-agentcore-policy-evaluations-preview", "why": "Managed graders on AWS, December 2025." },
      { "title": "Amazon Bedrock AgentCore release notes", "url": "https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/release-notes.html", "why": "AgentCore Evaluations generally available, March 2026." },
      { "title": "Microsoft Foundry RAG evaluators", "url": "https://learn.microsoft.com/en-us/azure/foundry/concepts/evaluation-evaluators/rag-evaluators", "why": "The 1 to 5 scale and the pass mark." },
      { "title": "ClickHouse acquires Langfuse", "url": "https://clickhouse.com/blog/clickhouse-acquires-langfuse-open-source-llm-observability", "why": "January 2026." },
      { "title": "OpenAI: why we no longer evaluate SWE-bench Verified", "url": "https://openai.com/index/why-we-no-longer-evaluate-swe-bench-verified/", "why": "February 2026." }
    ]
  },
  {
    "id": "chg-aicost",
    "title": "What changed in 2025 and 2026: model prices, caching and retired models",
    "roles": ["solutions", "data-ai"],
    "topics": ["llm"],
    "order": 90,
    "from": "research/40-recent-changes-2025-2026-2026-12-23.md",
    "sub": "Current model prices, retired models, and caching rules that changed at every provider.",
    "when": "About 3 minutes",
    "summary": [
      "Anthropic's lineup is Fable 5.2, Opus 5.6, Sonnet 5.6 and Haiku 5.5, from $0.10 to $8 per million input tokens.",
      "OpenAI's GPT-6.x models replaced the o-series and the first GPT-5, which are shut down; GPT-4o and GPT-4.1 are next, on January 14, 2027.",
      "Prompt caching changed at Anthropic, OpenAI and Google, and batches are still about half price."
    ],
    "blocks": [
      {
        "h": "Short answer",
        "ask": "How do you choose a model and keep its cost under control when prices and models keep changing?",
        "p": "I start with the smallest model that passes my own test cases, because sending simple work to a small model saves far more than any change to the prompt. A bigger model costs more per token and answers more slowly. Then I add prompt caching, and batches at about half price where they fit. Names and prices change every few months, so I check the provider's current page and rerun my tests before I switch.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "Sending simple work to a small model saves far more than any change to the prompt.",
          "A bigger model costs more per token and answers more slowly.",
          "Prompt caching rules changed at Anthropic, OpenAI and Google, so check the current ones.",
          "Batches are still about half price at all three providers.",
          "Check the provider's current page and rerun your test set before you switch models."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**How wide is the price gap inside one family?** Anthropic's input prices run from $8 per million tokens for Fable 5.2 down to $0.10 for Haiku 5.5, as of December 2026.",
          "**Does writing to a cache cost anything at OpenAI?** Yes, on GPT-5.6 and later. A cache write costs 1.25 or 2.5 times the input price, as of December 2026.",
          "**How do you turn on Claude's automatic caching?** Add one top-level `cache_control` field. Automatic caching came in February 2026.",
          "**How big can one batch be?** A Claude batch holds up to 100,000 requests or 256 MB. An OpenAI batch holds up to 50,000 requests or 200 MB, as of December 2026."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "\"I'd cut the cost by making the prompt shorter first.\" Sending simple work to a small model saves far more. Test the small model on your own cases first.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Quoting a model name or price from memory as if it were fixed. Both change every few months, so name the trade-off and say you'd check the provider's current page.",
        "tier": "more",
        "part": "trap"
      },
      {
        "part": "deep",
        "h": "Most likely to come up",
        "ul": [
          "Anthropic's current models, from the most capable to the cheapest, are Fable 5.2, Opus 5.6, Sonnet 5.6 and Haiku 5.5 (as of December 2026). Input runs from $8 down to $0.10 per million tokens, so sending simple work to a small model saves far more than any change to the prompt; test the small model on your own cases first.",
          "OpenAI's older models are being shut down: o1, o3-mini, o4-mini and GPT-4 on October 23, 2026, o3 and the first GPT-5 on December 11, 2026, and GPT-4o and GPT-4.1 are scheduled for January 14, 2027 (as of December 2026). Names and prices change every few months, so in an interview name the trade-off (a bigger model costs more per token and answers more slowly) and say you would check the provider's current page and rerun your test set before you switch.",
          "Prompt caching changed (as of December 2026): Claude's automatic caching (February 2026) needs only one top-level `cache_control` field; OpenAI's GPT-5.6 and later keep the cache 30 minutes, or 12 hours on the Responses API, and now charge 1.25 or 2.5 times input to write it; Gemini 4 caches by itself, with reads at 5 percent of input, and Google's pricing page says writes will cost 1.25 times input from January 12, 2027.",
          "Batches are still about half price at all three providers, OpenAI's Batch API and Google's Batch API included, and \"Which model, how fast, how much\" shows when a batch fits; a Claude batch holds up to 100,000 requests or 256 MB, and an OpenAI batch up to 50,000 requests or 200 MB (as of December 2026)."
        ],
        "tier": "more"
      },
      {
        "part": "deep",
        "h": "Good to know",
        "ul": [
          "Anthropic's prices per million tokens, in and out: Fable 5.2 $8 and $40, Opus 5.6 $4 and $20, Sonnet 5.6 $2 and $10, Haiku 5.5 $0.10 and $0.50 for prompts up to 100,000 tokens and more past that (as of December 2026).",
          "The tokenizer that came with Claude Opus 4.7 (April 2026) turns the same text into about 30 percent more tokens, so a cost estimate made on an older model comes out low.",
          "Claude API version 2026-10-21 removes `temperature`, `top_p` and `top_k`, and several newer Claude models reject a prefilled reply, so use structured outputs to get JSON.",
          "OpenAI's current GPT-6.x models are Astra ($8 in and $40 out per million tokens), Sol ($2 and $10), Terra ($1 and $5) and Luna ($0.10 and $0.50), each with about 1.05M tokens of context; a request with more than 272,000 input tokens is billed at a higher rate for the whole request (as of December 2026)."
        ],
        "tier": "less"
      }
    ],
    "check": [
      {
        "q": "A customer's app still calls GPT-4o. What do you tell them?",
        "a": "OpenAI plans to shut GPT-4o down on January 14, 2027 (as of December 2026), so plan the move now: pick a current model, rerun the test set on it, compare cost and speed, and switch before the date. Shutdown dates and prices move, so I'd check OpenAI's deprecations page again before I quote one."
      },
      {
        "q": "Your cost estimate came from an older Claude model. Why might the real bill be higher?",
        "a": "The tokenizer that came with Opus 4.7 makes about 30 percent more tokens for the same text, and some prices rise past a prompt size, such as Haiku 5.5 past 100,000 tokens. I'd measure tokens on the model we will use, then add caching and batches where they fit."
      },
      {
        "q": "You need JSON from a newer Claude model, and it rejects your prefilled reply. What do you use?",
        "a": "Structured outputs. Several newer Claude models reject a prefilled reply."
      }
    ],
    "sources": [
      { "title": "Claude models overview", "url": "https://platform.claude.com/docs/en/models/overview", "why": "The current lineup, context and output sizes." },
      { "title": "Claude pricing", "url": "https://platform.claude.com/docs/en/about-claude/pricing", "why": "Prices per million tokens." },
      { "title": "Claude prompt caching", "url": "https://platform.claude.com/docs/en/build-with-claude/prompt-caching", "why": "Automatic caching and cache prices." },
      { "title": "OpenAI pricing", "url": "https://developers.openai.com/api/docs/pricing", "why": "GPT-6.x prices." },
      { "title": "OpenAI deprecations", "url": "https://developers.openai.com/api/docs/deprecations", "why": "Shutdown dates." },
      { "title": "OpenAI prompt caching", "url": "https://developers.openai.com/api/docs/guides/prompt-caching", "why": "Cache lifetimes and write charges." },
      { "title": "OpenAI Batch API", "url": "https://developers.openai.com/api/docs/guides/batch", "why": "Half price, up to 50,000 requests or 200 MB." },
      { "title": "Gemini API pricing", "url": "https://aistudio.google.com/docs/pricing", "why": "Gemini 4 implicit caching, the write charge from January 12, 2027, and the half-price Batch API." }
    ]
  },
  {
    "id": "chg-ai-tools",
    "title": "What changed in 2025 and 2026: AWS coding and operations assistants",
    "roles": ["support", "devops", "data-ai", "solutions", "bi-ae", "analyst"],
    "topics": ["aitools"],
    "order": 90,
    "from": "research/40-recent-changes-2025-2026-2026-12-23.md",
    "sub": "Amazon Q Developer is ending in the IDE, its CLI became Kiro, and AWS's operations agent has a new name.",
    "when": "About 3 minutes",
    "summary": [
      "Amazon Q Developer's IDE plugins and paid subscriptions end on April 30, 2027.",
      "The Amazon Q Developer CLI is now Kiro CLI."
    ],
    "blocks": [
      {
        "h": "Short answer",
        "ask": "What is happening to Amazon Q Developer, and what replaces it?",
        "p": "AWS is ending Amazon Q Developer's IDE plugins and paid subscriptions on April 30, 2027, and Kiro is now its coding agent. New sign-ups stopped on May 15, 2026. The Q Developer CLI has already become Kiro CLI. Amazon Q in the AWS console, the docs and chat apps stays.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "Amazon Q Developer's IDE plugins and paid subscriptions end on April 30, 2027.",
          "New sign-ups stopped on May 15, 2026.",
          "The Amazon Q Developer CLI was rebranded as Kiro CLI.",
          "Kiro is AWS's coding agent, with an IDE and a CLI.",
          "Amazon Q in the AWS console, the docs and chat apps stays."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**Do scripts that call the `q` command break?** The old name still works, as of December 2026. The new command is `kiro-cli`.",
          "**Can a new team sign up for Q Developer today?** No. New sign-ups stopped on May 15, 2026, so I'd point them to Kiro.",
          "**Is AWS DevOps Agent still a product?** Yes, under a new name. It has been called AWS Ops Agent since December 2, 2026."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "\"Amazon Q is being shut down.\" Only Q Developer's IDE plugins and paid subscriptions end. Amazon Q stays in the AWS console, the docs and chat apps.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "\"Kiro CLI is a brand new tool.\" It is the Amazon Q Developer CLI under a new name, and the `q` command still works.",
        "tier": "more",
        "part": "trap"
      },
      {
        "part": "deep",
        "h": "Most likely to come up",
        "ul": [
          "Amazon Q Developer's IDE plugins and paid subscriptions end on April 30, 2027, and new sign-ups stopped on May 15, 2026. Amazon Q in the AWS console, the docs and chat apps stays.",
          "The Amazon Q Developer CLI was rebranded as Kiro CLI (command `kiro-cli`; `q` still works), and Kiro is AWS's coding agent, with an IDE and a CLI (as of December 2026).",
          "AWS Ops Agent, called DevOps Agent until December 2, 2026, is described in \"AI in daily support work\"."
        ],
        "tier": "more"
      },
      {
        "part": "deep",
        "h": "Good to know",
        "ul": [
          "Amazon Q Business takes no new customers, and its page points to AWS Quick (as of December 2026)."
        ],
        "tier": "less"
      }
    ],
    "check": [
      {
        "q": "A posting asks for experience with Amazon Q Developer. What should you know?",
        "a": "Its IDE plugins and paid plans end on April 30, 2027, and its CLI is now Kiro CLI. I'd say what I did with AI coding tools in general, how I checked their output, and that I know where AWS is going: Kiro, and Q in the console."
      },
      {
        "q": "A customer wants to start with Amazon Q Business. What do you tell them?",
        "a": "It takes no new customers, and its page points to AWS Quick, as of December 2026."
      },
      {
        "q": "What two forms does Kiro come in?",
        "a": "An IDE and a CLI. Kiro is AWS's coding agent."
      }
    ],
    "sources": [
      { "title": "AWS DevOps blog: Amazon Q Developer end of support", "url": "https://aws.amazon.com/blogs/devops/amazon-q-developer-end-of-support-announcement/", "why": "The end dates and what stays." },
      { "title": "Amazon Q Developer: upgrade to Kiro", "url": "https://docs.aws.amazon.com/amazonq/latest/qdeveloper-ug/upgrade-to-kiro.html", "why": "The rename of the CLI." },
      { "title": "Amazon Q Business", "url": "https://aws.amazon.com/q/business/", "why": "Closed to new customers." },
      { "title": "AWS Ops Agent", "url": "https://aws.amazon.com/ops-agent/", "why": "The new name and what it does." }
    ]
  },
  {
    "id": "chg-ml",
    "title": "What changed in 2025 and 2026: Bedrock",
    "roles": ["support", "solutions", "data-ai"],
    "topics": ["aiml"],
    "order": 90,
    "from": "research/40-recent-changes-2025-2026-2026-12-23.md",
    "sub": "Bedrock has two endpoints, and its token quotas can count output more than once.",
    "when": "About 3 minutes",
    "summary": [
      "Since October 2025, Bedrock models are enabled on the first call.",
      "Bedrock has two endpoints: bedrock-runtime, with Guardrails, and bedrock-mantle.",
      "A request reserves its input plus `max_tokens` against the token quota."
    ],
    "blocks": [
      {
        "h": "Short answer",
        "ask": "How do token quotas work on Amazon Bedrock?",
        "p": "Each request first reserves its input tokens plus `max_tokens` against the quota, and gets the unused part back at the end. So a large `max_tokens` can cause throttling even when real use is low. On the bedrock-runtime endpoint, each output token of a Claude model can also count several times. The bill covers only real use.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "A request reserves its input tokens plus `max_tokens` against the quota when it starts.",
          "The unused part goes back to the quota at the end of the request.",
          "On bedrock-runtime, each Claude output token can count several times, such as 5x, which is called the burndown rate.",
          "Cache reads don't count against the quota on bedrock-runtime.",
          "The bill covers only real use, so throttling can happen while cost stays low."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**Which endpoint do you call if you need Guardrails?** bedrock-runtime. It alone has Guardrails, prompt routing and cross-Region inference, and AWS recommends it for most apps.",
          "**What does the bedrock-mantle endpoint add?** Server-side tools, background requests and Projects. It came in December 2025.",
          "**Do you still request access to each model?** Since October 2025, models are enabled on the first call. Anthropic models older than Opus 4.7 still need a one-time use case form, except through bedrock-mantle."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "\"Usage is low, so it can't be the token quota.\" Bedrock reserves the input plus `max_tokens` at the start, so a large `max_tokens` can cause throttling when real use is low.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "\"The first call worked, so access is fine.\" A third-party model's subscription takes up to 15 minutes in the background. Calls can then fail if AWS Marketplace permissions or a payment method are missing.",
        "tier": "more",
        "part": "trap"
      },
      {
        "part": "deep",
        "h": "Most likely to come up",
        "ul": [
          "Model access on the first call (October 2025) is explained in \"AI and machine learning\"; Anthropic models older than Opus 4.7 still need the one-time use case form, except through bedrock-mantle. The first call to a third-party model starts a subscription in the background that takes up to 15 minutes, so calls can work at first and then fail with `AccessDeniedException` if the AWS Marketplace permissions or a payment method are missing (as of December 2026).",
          "Bedrock has two endpoints: bedrock-runtime, which AWS recommends for most apps and which alone has Guardrails, prompt routing and cross-Region inference, and bedrock-mantle (December 2025), which adds server-side tools, background requests and Projects. A customer who adds Guardrails must call bedrock-runtime.",
          "A request first reserves its input tokens plus `max_tokens` against the quota and gets the unused part back at the end. On bedrock-runtime, each output token of a Claude model can count several times (the burndown rate on each model card, such as 5x), cache reads don't count, and the bill covers only real use (as of December 2026). So a large `max_tokens` can cause throttling even when real use is low."
        ],
        "tier": "more"
      },
      {
        "part": "deep",
        "h": "Good to know",
        "ul": [
          "Amazon Bedrock AgentCore (generally available in October 2025) runs agents built with any framework or model. Its parts work alone or together: Runtime hosts each agent session in isolation, Gateway turns APIs and Lambda functions into tools the agent calls over MCP (the Model Context Protocol), Memory keeps short-term and long-term context, Identity manages the agent's identity, access and sign-ins and works with the identity provider a company already has, such as Okta or Entra ID, Observability traces each step, and Evaluations scores the answers (as of December 2026).",
          "OpenAI shut down self-serve fine-tuning on December 15, 2026, so a fine-tuning plan on OpenAI needs a fresh check."
        ],
        "tier": "less"
      }
    ],
    "check": [
      {
        "q": "A customer gets `ThrottlingException` on Bedrock, but their dashboards show low token use. What do you look at?",
        "a": "Their `max_tokens`. Bedrock reserves the input plus `max_tokens` when a request starts, and Claude output can count several times by the model's burndown rate. Lowering `max_tokens` to what the answers really need often ends the throttling; if not, request a quota increase."
      },
      {
        "q": "A customer plans to fine-tune a model through OpenAI's self-serve service. What do you say?",
        "a": "OpenAI shut down self-serve fine-tuning on December 15, 2026, so the plan needs a fresh check."
      },
      {
        "q": "In Amazon Bedrock AgentCore, what does Gateway do?",
        "a": "It turns APIs and Lambda functions into tools that the agent calls over MCP, the Model Context Protocol."
      }
    ],
    "sources": [
      { "title": "Bedrock model access", "url": "https://docs.aws.amazon.com/bedrock/latest/userguide/model-access.html", "why": "Access on the first call, and the use case form." },
      { "title": "AWS What's New: automatic enablement of Bedrock models", "url": "https://aws.amazon.com/about-aws/whats-new/2025/10/amazon-bedrock-automatic-enablement-serverless-foundation-models", "why": "October 2025." },
      { "title": "Bedrock endpoints", "url": "https://docs.aws.amazon.com/bedrock/latest/userguide/endpoints.html", "why": "bedrock-runtime and bedrock-mantle." },
      { "title": "Bedrock token burndown", "url": "https://docs.aws.amazon.com/bedrock/latest/userguide/quotas-token-burndown.html", "why": "How tokens count against quotas." },
      { "title": "What is Amazon Bedrock AgentCore", "url": "https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/what-is-bedrock-agentcore.html", "why": "Its parts, which work alone or together." },
      { "title": "Amazon Bedrock AgentCore release notes", "url": "https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/release-notes.html", "why": "Generally available in October 2025." },
      { "title": "OpenAI API changelog", "url": "https://developers.openai.com/api/docs/changelog", "why": "The end of self-serve fine-tuning." }
    ]
  },
  {
    "id": "chg-crm-data",
    "title": "What changed in 2025 and 2026: Salesforce and HubSpot",
    "roles": ["analyst", "solutions"],
    "topics": ["salesops"],
    "order": 90,
    "from": "research/40-recent-changes-2025-2026-2026-12-23.md",
    "sub": "Salesforce sells agents, new editions bundle them, and connected apps need an admin's install.",
    "when": "About 3 minutes",
    "summary": [
      "Agentforce 360 (October 2025) is Salesforce's agent product, and Data Cloud is now Data 360.",
      "Since September 2025 users can't use a connected app that the org has not installed.",
      "Since December 31, 2025, Salesforce no longer supports Workflow Rules and Process Builder, so new automation is built in Flow.",
      "Since June 2025, HubSpot Credits pay for usage-based AI."
    ],
    "blocks": [
      {
        "h": "Short answer",
        "ask": "How would you automate something in Salesforce today?",
        "p": "I'd build it in Flow, Salesforce's low-code automation tool. For a busy object with complex logic I'd use Apex, Salesforce's own programming language. I would not start a new Workflow Rule or Process Builder process, because Salesforce stopped supporting both on December 31, 2025. Old ones that are active keep running, but I'd plan to convert them with the Migrate to Flow tool.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "New automation in Salesforce is built in Flow.",
          "Apex, Salesforce's own programming language, fits a busy object with complex logic.",
          "Salesforce stopped supporting Workflow Rules and Process Builder on December 31, 2025.",
          "Active old rules keep running, but Salesforce no longer fixes their bugs.",
          "The Migrate to Flow tool converts old rules into flows."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**Do old workflow rules stop working?** No. Active rules and processes keep running, but Salesforce no longer fixes their bugs or helps with them in a support case.",
          "**What is Agentforce 360?** Salesforce's agent product, from October 2025. It added a builder where you describe the agent you want.",
          "**Why does duplicate data matter more now?** AI agents read the records. Clean, de-duplicated records matter more once an agent does that.",
          "**How are Salesforce agents priced?** Per conversation at $2, per action with Flex Credits at about $0.10 per standard action, or per user, as of December 2026."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "\"I'd use a workflow rule or Process Builder.\" Salesforce stopped supporting both on December 31, 2025. Say Flow, or Apex for a busy object with complex logic.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "\"The integration works for me, so the connected app is fine.\" Users who had already authorized the app keep it. New users can be blocked until an admin installs it.",
        "tier": "more",
        "part": "trap"
      },
      {
        "part": "deep",
        "h": "Most likely to come up",
        "ul": [
          "Agentforce 360 (October 2025) added a builder where you describe the agent you want, and its data layer is Data 360, called Data Cloud until October 14, 2025. Clean, de-duplicated records matter more once an agent reads them.",
          "Since early September 2025, users can't use a connected app that the org has not installed. Users who had already authorized the app keep it, unless it uses the OAuth device flow, and so do users with the Approve Uninstalled Connected Apps or Use Any API Client permission. An integration that stops working for new users may need an admin to install the app and set who may use it.",
          "Salesforce stopped supporting Workflow Rules and Process Builder, its two older automation tools, on December 31, 2025. Rules and processes that are already active keep running, but Salesforce no longer fixes their bugs or helps with them in a support case. New automation is built in Flow, the low-code automation tool, and the Migrate to Flow tool converts old rules. So when an interviewer asks how you would automate something in Salesforce, answer with a flow, or with Apex, Salesforce's own programming language, for a busy object with complex logic; \"Salesforce platform basics for consultants and forward deployed engineers\" explains that choice."
        ],
        "tier": "more"
      },
      {
        "part": "deep",
        "h": "Good to know",
        "ul": [
          "Agents are paid per conversation ($2), per action with Flex Credits ($500 for 100,000 credits, about $0.10 per standard action) or per user, and since September 3, 2026 the Core, Advanced and Max editions ($195, $395 and $550 per user per month) bundle Agentforce, Slack and Flex Credits (as of December 2026).",
          "HubSpot Credits (June 2025) pay for usage-based AI such as Customer Agent and Data Agent, and unused included credits expire each month; Operations Hub is now Data Hub (September 2025).",
          "Salesforce completed its purchase of Informatica, for data integration and data quality, in November 2025."
        ],
        "tier": "less"
      }
    ],
    "check": [
      {
        "q": "A sales tool's sign-in to Salesforce stopped working for new users in September 2025. What changed?",
        "a": "Users can't use a connected app that the org has not installed, unless they had already authorized it or hold a permission such as Approve Uninstalled Connected Apps. An admin installs the app and sets who may use it."
      },
      {
        "q": "How would you create a follow-up task for the account owner when a deal closes in Salesforce?",
        "a": "With a record-triggered flow, which runs after the deal is saved as Closed Won and creates the task. Not with a workflow rule or a Process Builder process: Salesforce stopped supporting both on December 31, 2025. Old ones still run, but nobody fixes them, so plan to move them with the Migrate to Flow tool."
      },
      {
        "q": "What is Data 360?",
        "a": "The data layer of Agentforce 360. It was called Data Cloud until October 14, 2025."
      }
    ],
    "sources": [
      { "title": "Salesforce: Agentforce 360", "url": "https://www.salesforce.com/news/press-releases/2025/10/13/agentic-enterprise-announcement/", "why": "Agentforce 360 and Data 360." },
      { "title": "Salesforce: Data 360", "url": "https://www.salesforce.com/data/", "why": "Data 360, formerly Data Cloud." },
      { "title": "Salesforce Help: Salesforce Forecasting", "url": "https://help.salesforce.com/s/articleView?id=sales.forecasts3_intro.htm&type=5", "why": "Its note dates the Data 360 rename to October 14, 2025." },
      { "title": "Agentforce pricing", "url": "https://www.salesforce.com/agentforce/pricing/", "why": "Per conversation, Flex Credits and per user." },
      { "title": "Salesforce: new editions for 2026", "url": "https://www.salesforce.com/news/stories/salesforce-simplifies-editions-2026/", "why": "Core, Advanced and Max." },
      { "title": "Salesforce Admins: connected app usage restrictions", "url": "https://admin.salesforce.com/blog/2025/get-ready-for-changes-to-connected-app-usage-restrictions", "why": "The change from September 2025." },
      { "title": "Salesforce Help: Workflow Rules and Process Builder end of support", "url": "https://help.salesforce.com/s/articleView?id=001096524&type=1", "why": "Support ended December 31, 2025; active rules keep running; Flow Builder and the Migrate to Flow tool." },
      { "title": "HubSpot Credits and billing", "url": "https://knowledge.hubspot.com/account-management/understand-hubspot-credits-and-billing", "why": "How credits work, and that unused credits expire each month." },
      { "title": "HubSpot: credits for Breeze Customer Agent", "url": "https://ir.hubspot.com/news-releases/news-release-details/hubspot-credits", "why": "Credits for Customer Agent from June 2, 2025." },
      { "title": "HubSpot Fall 2025 Spotlight", "url": "https://www.hubspot.com/company-news/fall-2025-spotlight", "why": "Data Hub." },
      { "title": "Salesforce completes acquisition of Informatica", "url": "https://www.salesforce.com/news/press-releases/2025/11/18/salesforce-completes-acquisition-of-informatica/", "why": "Completed on November 18, 2025." }
    ]
  },
  {
    "id": "chg-procore",
    "title": "What changed in 2025 and 2026: Procore",
    "roles": ["pm"],
    "topics": ["cost"],
    "order": 90,
    "from": "research/40-recent-changes-2025-2026-2026-12-23.md",
    "sub": "More tools have granular permissions, a redesigned permissions page is in beta, and Procore's AI has a name.",
    "when": "About 3 minutes",
    "summary": [
      "More tools got granular permissions in 2026, and a redesigned Permissions page has been an opt-in beta since October 13, 2026.",
      "Procore sells its AI as Procore AI, in Digital Coworker packages since July 2026; the older Agent Builder takes no new activations."
    ],
    "blocks": [
      {
        "h": "Short answer",
        "ask": "How do you give someone in Procore just the access they need, without making them an admin?",
        "p": "I'd use a permissions template for their role, then add a granular permission for the one action they need. A granular permission allows a single action, such as uploading files, without giving Admin. More tools got them in 2026, including Tasks in January and Company and Project Documents on December 15. There is also a redesigned Permissions page, but it is a beta that admins opt in to.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "A granular permission allows one action, such as uploading files, without giving Admin.",
          "More tools got granular permissions in 2026, such as Tasks and Company and Project Documents.",
          "The redesigned Permissions page has been an open beta since October 13, 2026.",
          "A company that has not opted in still uses the older Permissions page."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**When did Documents get granular permissions?** On December 15, 2026, for both Company Documents and Project Documents.",
          "**How does a company get the redesigned Permissions page?** An admin opts in through Procore Explore. It has been an open beta since October 13, 2026.",
          "**What does Procore call its AI?** Procore AI. It has been sold in Digital Coworker packages since July 2026."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "\"They need to upload files, so make them Admin.\" Admin gives far more than that. A granular permission can allow uploading files alone.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Describing the redesigned Permissions page as what every company uses. It is an opt-in beta, so a company that has not opted in still has the older page.",
        "tier": "more",
        "part": "trap"
      },
      {
        "part": "deep",
        "h": "Most likely to come up",
        "ul": [
          "More tools got granular permissions in 2026, such as Tasks in January and Company and Project Documents on December 15, so an admin can allow one action, such as uploading files, without giving Admin. Templates and levels work as \"Procore administration\" describes.",
          "A redesigned Permissions page, for permission templates and granular permissions, has been an open beta since October 13, 2026: admins opt in through Procore Explore, so a company that has not opted in still uses the older page (as of December 2026)."
        ],
        "tier": "more"
      },
      {
        "part": "deep",
        "h": "Good to know",
        "ul": [
          "Procore's AI tools and the January 2025 change to deleted RFIs are in \"Procore administration\".",
          "Procore bought Datagrid in January 2026."
        ],
        "tier": "less"
      }
    ],
    "check": [
      {
        "q": "A project manager should see the budget but not change it. How do you set that up in Procore?",
        "a": "Give them Read Only on the Budget tool in their permissions template, and add a granular permission only for an action they really need. You set it in the Permissions tool, on the redesigned page if the company opted in to its beta."
      },
      {
        "q": "A client asks you to turn on Procore's Agent Builder. What do you say?",
        "a": "The older Agent Builder takes no new activations. Procore now sells its AI as Procore AI, in Digital Coworker packages."
      },
      {
        "q": "Which company did Procore buy in January 2026?",
        "a": "Datagrid."
      }
    ],
    "sources": [
      { "title": "Procore: new AI innovations", "url": "https://www.procore.com/press/procore-advances-the-future-of-construction-with-new-ai-innovations", "why": "Helix, Assist and Agent Builder." },
      { "title": "Procore: redesigned permissions", "url": "https://www.procore.com/whats-new/permissions-a-redesigned-permissions-experience", "why": "The new Permissions page, an opt-in open beta from October 13, 2026." },
      { "title": "Procore: granular permissions for Tasks", "url": "https://www.procore.com/whats-new/introducing-granular-permissions-for-tasks", "why": "January 1, 2026." },
      { "title": "Procore: granular permissions for Documents", "url": "https://www.procore.com/whats-new/control-documents-access-with-granular-permissions", "why": "December 15, 2026." },
      { "title": "Procore: RFI user guide", "url": "https://support.procore.com/products/online/user-guide/project-level/rfi", "why": "Deleting an Open RFI." },
      { "title": "Procore acquires Datagrid", "url": "https://www.procore.com/press/procore-acquires-datagrid", "why": "January 2026." }
    ]
  },
  {
    "id": "chg-vendors",
    "title": "What changed in 2025 and 2026: SAP ERP and SAP Ariba",
    "roles": ["pm", "dc-capacity"],
    "topics": ["procurement"],
    "order": 90,
    "from": "research/40-recent-changes-2025-2026-2026-12-23.md",
    "sub": "SAP ECC has a deadline, and SAP rebuilt Ariba.",
    "when": "About 3 minutes",
    "summary": [
      "SAP ECC mainstream maintenance ends at the end of 2027, and extended maintenance at the end of 2030.",
      "Next-gen SAP Ariba (March 2026) is a rebuilt platform, and moving to it is voluntary."
    ],
    "blocks": [
      {
        "h": "Short answer",
        "ask": "When does SAP stop maintaining ECC, and what can a company do after that?",
        "p": "SAP's mainstream maintenance for SAP ECC, its ERP software, ends at the end of 2027. Extended maintenance ends at the end of 2030. After that, only SAP's largest and most complex customers can keep a supported ECC, through a paid cloud subscription. So many buying teams will work through an ERP move, and I'd ask where the company stands.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "Mainstream maintenance for SAP ECC ends at the end of 2027.",
          "Extended maintenance for SAP ECC ends at the end of 2030.",
          "After 2030, a supported ECC is possible only through a paid cloud subscription for SAP's largest and most complex customers.",
          "Many buying teams will work through an ERP move because of these dates."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**What is the option after 2030 called?** The SAP ERP, private edition, transition option. It needs a move to the private edition, on SAP HANA, before the end of 2030.",
          "**How long can that option run?** It may run to December 31, 2035, with further conditions, since SAP's update of October 13, 2026.",
          "**Does a company have to move to next-gen SAP Ariba?** No, moving is voluntary. The new platform, from March 2026, can run next to classic Ariba during the move."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "\"SAP extended ECC maintenance to 2035.\" SAP says the transition option is not an extension of maintenance. It is a paid cloud subscription for its largest and most complex customers.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "\"All ECC support ends in 2027.\" That is mainstream maintenance. Extended maintenance runs to the end of 2030.",
        "tier": "more",
        "part": "trap"
      },
      {
        "part": "deep",
        "h": "Most likely to come up",
        "ul": [
          "SAP ECC's mainstream maintenance ends at the end of 2027 and extended maintenance at the end of 2030. After that, SAP's largest and most complex customers can keep a supported ECC only through a paid cloud subscription, the SAP ERP, private edition, transition option. They must first move to SAP ERP, private edition, on SAP HANA, before the end of 2030, and then switch to the option in 2031. Since SAP's update of October 13, 2026 it may run to December 31, 2035, with further conditions. SAP says it is not an extension of maintenance, so many buying teams will work through an ERP move."
        ],
        "tier": "more"
      },
      {
        "part": "deep",
        "h": "Good to know",
        "ul": [
          "Next-gen SAP Ariba (March 2026) is a rebuilt, AI-native platform; moving to it is voluntary, and it can run next to classic Ariba during the move.",
          "SAP Business Data Cloud (February 2025) puts SAP data and Databricks together for analytics and AI.",
          "SAP Ariba Intake Management, the front door for buying requests, is available worldwide (as of December 2026)."
        ],
        "tier": "less"
      }
    ],
    "check": [
      {
        "q": "A hiring manager says the company still runs SAP ECC. Why does that matter now?",
        "a": "Mainstream maintenance for ECC ends at the end of 2027, so the company is probably planning a move to S/4HANA or the private edition transition option. Buying steps and supplier data often change in that move, so I'd ask where they stand."
      },
      {
        "q": "What is SAP Ariba Intake Management?",
        "a": "The front door for buying requests. It is available worldwide, as of December 2026."
      },
      {
        "q": "What does SAP Business Data Cloud do?",
        "a": "It puts SAP data and Databricks together for analytics and AI. It dates from February 2025."
      }
    ],
    "sources": [
      { "title": "SAP: S/4HANA maintenance to 2040, and the ECC dates", "url": "https://news.sap.com/2020/02/sap-s4hana-maintenance-2040-clarity-choice-sap-business-suite-7/", "why": "End of 2027 and end of 2030." },
      { "title": "SAP: ERP private edition transition option", "url": "https://news.sap.com/2025/02/sap-erp-private-edition-transition-option-navigate-complex-rise-with-sap-transformations/", "why": "The offer, announced in February 2025, for the largest and most complex customers." },
      { "title": "SAP: updates for the ERP private edition transition option", "url": "https://news.sap.com/2025/08/rise-with-sap-journey-sap-erp-private-edition-transition-option-updates/", "why": "The prerequisites, and the update of October 13, 2026: subscriptions may run to December 31, 2035." },
      { "title": "SAP: next-gen SAP Ariba", "url": "https://news.sap.com/2026/03/next-gen-sap-ariba-foundation-for-intelligent-procurement/", "why": "The rebuilt platform, and Intake Management." },
      { "title": "SAP and Databricks: Business Data Cloud", "url": "https://news.sap.com/2025/02/sap-databricks-open-bold-new-era-data-ai/", "why": "February 2025." }
    ]
  },
  {
    "id": "chg-it-desk",
    "title": "What changed in 2025 and 2026: Microsoft 365 and service desk tools",
    "roles": ["support", "dc-tech"],
    "topics": ["itsupport"],
    "order": 90,
    "from": "research/40-recent-changes-2025-2026-2026-12-23.md",
    "sub": "Skype is gone, Teams is licensed apart, prices rose, and Opsgenie has an end date.",
    "when": "About 3 minutes",
    "summary": [
      "Skype retired on May 5, 2025; Teams Free replaced it.",
      "A Microsoft 365 license may not include Teams.",
      "Opsgenie shuts down on December 15, 2027; its features are moving into Jira Service Management."
    ],
    "blocks": [
      {
        "h": "Short answer",
        "ask": "How is Teams licensed in Microsoft 365 now, and what does that mean for the help desk?",
        "p": "Microsoft 365 suites are sold with and without Teams, and without it Teams needs its own license. So a new user with no Teams may simply lack that license, and I'd check that first. Prices also rose on July 1, 2026, so a cost question needs the current numbers.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "Microsoft 365 suites are sold with and without Teams.",
          "A user on a suite without Teams needs a separate Teams license.",
          "Check the license before you troubleshoot the Teams app itself.",
          "Microsoft 365 suite prices rose on July 1, 2026."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**What do the main suites cost now?** With Teams, E3 is $39, E5 is $60 and Business Standard is $14 per user per month, as of December 2026.",
          "**A small company asks about Copilot. What is there for them?** Microsoft 365 Copilot Business, at $21 per user per month. It is for organizations with fewer than 300 users.",
          "**A user asks where Skype went. What do you say?** Skype retired on May 5, 2025, and Teams Free replaced it."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "\"Every Microsoft 365 license includes Teams.\" Suites are also sold without it. A missing Teams can be a license gap and not a fault in the app.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "\"Opsgenie is safe to leave until it shuts down.\" It shuts down on December 15, 2027, and data not moved to Jira Service Management by then is deleted.",
        "tier": "more",
        "part": "trap"
      },
      {
        "part": "deep",
        "h": "Most likely to come up",
        "ul": [
          "Microsoft 365 suites are sold with and without Teams, and without it Teams needs its own license, so a new user with no Teams may simply lack that license. Prices rose on July 1, 2026: E3 is $39, E5 $60 and Business Standard $14 per user per month for suites with Teams (as of December 2026)."
        ],
        "tier": "more"
      },
      {
        "part": "deep",
        "h": "Good to know",
        "ul": [
          "Skype's retirement (May 5, 2025) and its replacement, Teams Free, are explained in \"Microsoft 365, Entra ID and Intune\".",
          "Opsgenie, Atlassian's alerting and on-call tool, was taken off sale on June 4, 2025 and shuts down on December 15, 2027. Data not moved to Jira Service Management by then is deleted (Atlassian's migration page, read 2026-12-23).",
          "Microsoft 365 Copilot Business costs $21 per user per month for organizations with fewer than 300 users, available since December 1, 2025.",
          "Rovo, Atlassian's AI, comes with paid cloud plans: Atlassian announced this in April 2025 and added it plan by plan during 2025. Use beyond the monthly credit allowance has been billed since December 3, 2026.",
          "Zendesk prices its AI agents only on the resolutions it can verify, and said in May 2026 that it is widening this outcome-based pricing."
        ],
        "tier": "less"
      }
    ],
    "check": [
      {
        "q": "A new hire has a Microsoft 365 license and a mailbox, but no Teams. What do you check?",
        "a": "Whether their suite includes Teams. Suites are sold with and without it, and without it Teams needs its own license. Then the usual checks: sync, license assignment and sign-in."
      },
      {
        "q": "What is Rovo, and when does it cost extra?",
        "a": "Rovo is Atlassian's AI, and it comes with paid cloud plans. Use beyond the monthly credit allowance has been billed since December 3, 2026."
      },
      {
        "q": "How does Zendesk price its AI agents?",
        "a": "Only on the resolutions it can verify. In May 2026 it said it is widening this outcome-based pricing."
      }
    ],
    "sources": [
      { "title": "Microsoft: Skype is retiring in May 2025", "url": "https://support.microsoft.com/en-us/skype/skype-is-retiring-in-may-2025-what-you-need-to-know", "why": "The end of Skype." },
      { "title": "Microsoft 365 packaging and pricing updates, 2026", "url": "https://www.microsoft.com/en-us/licensing/news/2026-M365-Packaging-Pricing-Updates", "why": "Suites with and without Teams, and the new prices." },
      { "title": "Microsoft 365 Copilot Business", "url": "https://www.microsoft.com/en-us/copilot/blog/2025/12/02/microsoft-365-copilot-business-the-future-of-work-for-small-businesses/", "why": "The price for small organizations." },
      { "title": "Microsoft Tech Community: Introducing Microsoft 365 Copilot Business", "url": "https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/introducing-microsoft-365-copilot-business-empowering-small-and-medium-businesse/4469700", "why": "Fewer than 300 users, and the December 1, 2025 start." },
      { "title": "Atlassian: Opsgenie migration", "url": "https://www.atlassian.com/software/opsgenie/migration", "why": "End of sale on June 4, 2025, shutdown on December 15, 2027, and what happens to data." },
      { "title": "Atlassian Rovo pricing", "url": "https://www.atlassian.com/licensing/rovo", "why": "Credits and billing." },
      { "title": "Atlassian: Rovo for all (Team '25)", "url": "https://www.atlassian.com/blog/announcements/team25-rovo-for-all", "why": "Rovo added to paid plans, announced in April 2025." },
      { "title": "Zendesk Relate 2026", "url": "https://www.zendesk.com/newsroom/articles/relate-2026/", "why": "Pricing per verified resolution." }
    ]
  }
]);

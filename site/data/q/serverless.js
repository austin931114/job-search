// Quiz questions, primary topic Lambda and API Gateway. Original practice questions written from the source in s.
// Fields: as in the other question files, plus imp (how important the item is for a role: more, less or skip).
window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
    "id": "sls-01",
    "t": "serverless",
    "topics": [
      "serverless"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "Clients call a Lambda function through the alias `prod`. The new version 8 is failing. What is the fastest rollback?",
    "o": [
      "Point the prod alias back to version 7",
      "Edit the code of version 8",
      "Delete the function and create it again",
      "Raise the function's timeout"
    ],
    "a": [
      0
    ],
    "e": "Published versions never change, and callers use the alias, so moving the alias switches all traffic at once. That is why deploying with versions and aliases makes a rollback a one-step change.",
    "w": [
      "",
      "A published version cannot be edited.",
      "That causes an outage and loses the versions.",
      "A timeout does not fix broken code."
    ],
    "s": "https://docs.aws.amazon.com/lambda/latest/dg/configuration-aliases.html",
    "from": [
      "support-deploy:sls-01"
    ]
  },
  {
    "id": "sls-02",
    "t": "serverless",
    "topics": [
      "serverless"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "A weighted alias sends 10 percent of traffic to version 9, and about 10 percent of calls fail. How do you confirm that version 9 is the cause?",
    "o": [
      "Split the errors by executed version in the logs and metrics",
      "Look at when the alias was last changed, and compare it with the first errors",
      "Compare the layers of version 9 with those of the old one",
      "Check the account's concurrency limit for throttled calls"
    ],
    "a": [
      0
    ],
    "e": "With a weighted alias, each call runs one of the two versions, and Lambda reports which one ran. CloudWatch metrics can be split by executed version. If the errors all come from version 9, set its weight back to 0.",
    "w": [
      "",
      "That time shows when the alias changed, not which version fails.",
      "Layers do not show which version failed.",
      "Throttling would hit both versions, not 10 percent tied to one."
    ],
    "s": "https://docs.aws.amazon.com/lambda/latest/dg/configuring-alias-routing.html",
    "from": [
      "support-deploy:sls-02"
    ]
  },
  {
    "id": "sls-03",
    "t": "serverless",
    "topics": [
      "serverless"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "Right after a deployment, every invocation fails with Runtime.ImportModuleError. What is the likely cause?",
    "o": [
      "The handler setting or the package is wrong",
      "The function ran out of time while it loaded its code",
      "The account is over its limit, and the calls are throttled",
      "The execution role lacks S3 or DynamoDB permissions"
    ],
    "a": [
      0
    ],
    "e": "The runtime could not load the handler's module. Check that the handler matches the file and function names, that dependencies are in the package or a layer at the path the runtime expects, and that native libraries were built for Lambda's architecture.",
    "w": [
      "",
      "A timeout shows as Task timed out, not an import error.",
      "Throttled calls get a 429 error and the code never starts.",
      "Missing permissions fail later, when the code calls AWS."
    ],
    "s": "https://repost.aws/knowledge-center/lambda-import-module-error-python",
    "from": [
      "support-deploy:sls-03"
    ]
  },
  {
    "id": "sls-04",
    "t": "serverless",
    "topics": [
      "serverless"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "A Lambda function in a VPC calls an external API. Some invocations time out and others work. The function uses three subnets. What do you check first?",
    "o": [
      "Whether every one of its subnets routes to a NAT gateway",
      "Whether the function uses a layer",
      "Whether its deployment package is under 50 MB",
      "Whether it has a dead-letter queue"
    ],
    "a": [
      0
    ],
    "e": "A function in a VPC has no public IP address, so internet calls need a route to a NAT gateway. If one subnet lacks that route, only the invocations that run there time out, which looks intermittent.",
    "w": [
      "",
      "Layers do not change networking.",
      "Package size limits fail the deployment, not some calls.",
      "A dead-letter queue keeps failed asynchronous events. It does not cause timeouts."
    ],
    "s": "https://docs.aws.amazon.com/lambda/latest/dg/configuration-vpc-internet.html",
    "from": [
      "support-deploy:sls-04"
    ]
  },
  {
    "id": "sls-05",
    "t": "serverless",
    "topics": [
      "serverless"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "After a Lambda change, a REST API with Lambda proxy integration returns 502. The function's logs show no errors. What is likely?",
    "o": [
      "The function's return value no longer has the format API Gateway needs",
      "The API hit its throttling limit when the new code took longer to answer",
      "The change was never deployed to the API stage that clients call",
      "The client's token expired, and the API now rejects its requests"
    ],
    "a": [
      0
    ],
    "e": "With proxy integration, API Gateway expects a statusCode, optional headers, and a body that is a string. If the return value has another shape, API Gateway reports a malformed Lambda proxy response and returns 502.",
    "w": [
      "",
      "Throttling returns 429.",
      "A change that is not deployed keeps the old behavior. It does not cause 502.",
      "Authentication problems return 401 or 403."
    ],
    "s": "https://repost.aws/knowledge-center/malformed-502-api-gateway",
    "from": [
      "support-deploy:sls-05"
    ]
  },
  {
    "id": "sls-06",
    "t": "serverless",
    "topics": [
      "serverless"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "A REST API in API Gateway returns 504 after about 29 seconds on slow requests. What does it mean?",
    "o": [
      "The backend took longer than the integration timeout",
      "The Lambda function ran out of memory and stopped before it answered",
      "The client sent too many requests and was throttled",
      "The API key is missing from the request headers"
    ],
    "a": [
      0
    ],
    "e": "504 is an integration timeout: the backend did not answer within the limit, 29 seconds by default. Make the backend faster, or move long work to an asynchronous pattern, such as accepting the request and returning a job ID.",
    "w": [
      "",
      "A crash for memory shows in the Lambda logs as an error, not as a timeout at 29 seconds.",
      "Throttling returns 429.",
      "A missing API key returns 403."
    ],
    "s": "https://docs.aws.amazon.com/apigateway/latest/developerguide/limits.html",
    "from": [
      "support-deploy:sls-06"
    ]
  },
  {
    "id": "sls-07",
    "t": "serverless",
    "topics": [
      "serverless"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "During a traffic spike, synchronous calls to a Lambda function fail with TooManyRequestsException. What happened?",
    "o": [
      "The function reached its concurrency limit",
      "The deployment package was larger than Lambda can load",
      "The function's alias was deleted by the last deployment",
      "The function's timeout was shorter than the calls needed"
    ],
    "a": [
      0
    ],
    "e": "Each request being handled at the same moment uses one unit of concurrency. When the function's reserved concurrency or the account's limit is reached, synchronous calls get a 429 TooManyRequestsException. The Throttles metric shows it.",
    "w": [
      "",
      "Package size fails the deployment, not calls during a spike.",
      "A deleted alias gives a not found error.",
      "A timeout shows as Task timed out after the call starts."
    ],
    "s": "https://docs.aws.amazon.com/lambda/latest/dg/lambda-concurrency.html",
    "from": [
      "support-deploy:sls-07"
    ]
  }
]);

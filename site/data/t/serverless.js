// Term cards, primary topic Lambda and API Gateway. Their sources are in the study guide section of the topic.
// Fields: as in the other term files, plus imp (how important the item is for a role: more, less or skip).
window.GLOSSARY = (window.GLOSSARY || []).concat([
  {
    "id": "lambda-version",
    "term": "Lambda version",
    "topic": "serverless",
    "match": [
      "function version",
      "function versions",
      "published version",
      "$LATEST"
    ],
    "short": "A numbered snapshot of a Lambda function's code and settings that never changes once published.",
    "more": "$LATEST is the copy you can still edit.",
    "ex": "Version 7 is the last one that worked.",
    "vs": "An alias is a name that points to a version.",
    "test": "Callers should use an alias, not $LATEST, so a rollback is one change.",
    "see": [
      "lambda-alias",
      "lambda"
    ],
    "topics": [
      "serverless"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "from": [
      "support-deploy:lambda-version"
    ]
  },
  {
    "id": "lambda-alias",
    "term": "Lambda alias",
    "topic": "serverless",
    "local": true,
    "match": [
      "alias",
      "aliases",
      "weighted alias",
      "Lambda alias"
    ],
    "short": "A named pointer to a Lambda function version. It can also split traffic between two versions.",
    "more": "Moving the alias deploys or rolls back at once. A weighted alias sends a share of calls to a second version, as in a canary.",
    "ex": "prod points to version 8, with 10 percent of calls going to version 9.",
    "vs": "A version is the code. The alias is the name callers use.",
    "test": "Roll back by pointing the alias at the previous version.",
    "see": [
      "lambda-version",
      "traffic-shifting"
    ],
    "topics": [
      "serverless",
      "deploy",
      "deploytrouble"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "from": [
      "support-deploy:lambda-alias"
    ]
  },
  {
    "id": "lambda-layer",
    "term": "Lambda layer",
    "topic": "serverless",
    "local": true,
    "match": [
      "Lambda layer",
      "Lambda layers",
      "layer",
      "layers"
    ],
    "short": "A zip of libraries or other files that Lambda adds to a function, under /opt.",
    "more": "A function can use up to 5 layers. The function and its layers together must fit in the 250 MB unzipped size limit.",
    "ex": "A shared layer with a database driver.",
    "vs": "A function packaged as a container image cannot use layers. Put the files in the image.",
    "test": "Import errors after a deploy can come from a layer with the wrong folder layout.",
    "see": [
      "lambda"
    ],
    "topics": [
      "serverless"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "from": [
      "support-deploy:lambda-layer"
    ]
  },
  {
    "id": "lambda-concurrency",
    "term": "Concurrency (Lambda)",
    "topic": "serverless",
    "local": true,
    "match": [
      "concurrency",
      "reserved concurrency",
      "provisioned concurrency"
    ],
    "short": "The number of requests a Lambda function is handling at the same moment.",
    "more": "Reserved concurrency caps a function and guarantees it that much. Provisioned concurrency keeps environments ready, to avoid cold starts. When a limit is reached, new calls are throttled.",
    "ex": "A spike reaches the account's limit, and other functions are throttled too.",
    "vs": "Requests per second is related, but not the same thing.",
    "test": "TooManyRequestsException (429) on synchronous calls means throttling.",
    "see": [
      "throttling",
      "cold-start"
    ],
    "topics": [
      "serverless",
      "web"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "from": [
      "support-deploy:lambda-concurrency"
    ]
  },
  {
    "id": "cold-start",
    "term": "Cold start",
    "topic": "serverless",
    "match": [
      "cold start",
      "cold starts",
      "init duration"
    ],
    "short": "The extra time when Lambda creates a new execution environment and runs your setup code before the first request.",
    "more": "It shows as Init Duration in the REPORT log line. Slow setup plus a short timeout can make only the first requests fail.",
    "ex": "A function that loads a large file when it starts.",
    "vs": "A warm start reuses an environment, so setup does not run again.",
    "test": "Failures only after quiet periods suggest cold starts.",
    "see": [
      "lambda-concurrency"
    ],
    "topics": [
      "serverless",
      "web"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "from": [
      "support-deploy:cold-start"
    ]
  },
  {
    "id": "traffic-shifting",
    "term": "Traffic shifting",
    "topic": "serverless",
    "match": [
      "traffic shifting",
      "Canary10Percent5Minutes",
      "Linear10PercentEvery1Minute"
    ],
    "short": "Moving traffic to a new Lambda or ECS version in steps, with automatic rollback on alarms. Lambda does this through CodeDeploy. Since October 2025, ECS can also do it by itself, without CodeDeploy.",
    "more": "AWS SAM sets it up with a deployment preference, plus optional hooks that run tests before and after the shift.",
    "ex": "Canary10Percent5Minutes: 10 percent for 5 minutes, then the rest.",
    "vs": "A weighted alias set by hand does the same, without CodeDeploy's checks.",
    "test": "A rollback at 10 percent means the alarm worked.",
    "see": [
      "canary-deployment",
      "lambda-alias",
      "sam"
    ],
    "topics": [
      "serverless"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "from": [
      "support-deploy:traffic-shifting"
    ]
  },
  {
    "id": "sam",
    "term": "AWS SAM",
    "topic": "serverless",
    "match": [
      "AWS SAM",
      "Serverless Application Model"
    ],
    "short": "A CloudFormation extension and a CLI for building and deploying serverless apps.",
    "more": "It turns short templates into CloudFormation, and can set up gradual deployments with CodeDeploy.",
    "ex": "A function with AutoPublishAlias and a DeploymentPreference.",
    "vs": "The CDK is a general framework in a programming language.",
    "test": "SAM deployment failures show as CloudFormation stack events.",
    "see": [
      "traffic-shifting",
      "cfn-stack"
    ],
    "topics": [
      "serverless"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "from": [
      "support-deploy:sam"
    ]
  },
  {
    "id": "proxy-integration",
    "term": "Lambda proxy integration",
    "topic": "serverless",
    "match": [
      "proxy integration",
      "Lambda proxy integration",
      "Lambda proxy response",
      "proxy response"
    ],
    "short": "An API Gateway setup that passes the whole request to Lambda and expects the answer in a set format.",
    "more": "On a REST API, the response needs a statusCode, optional headers, and a body that is a string. Anything else gives 502. An HTTP API with format 2.0 is less strict: valid JSON without a statusCode counts as a 200.",
    "ex": "Returning a JSON object as the body, instead of a string, gives 502.",
    "vs": "A non-proxy integration maps requests and responses with templates.",
    "test": "For a 502 after a Lambda change with no errors in the logs, check the response format.",
    "see": [
      "api-gateway",
      "http-502"
    ],
    "topics": [
      "serverless",
      "web"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "from": [
      "support-deploy:proxy-integration"
    ]
  }
]);

// Quiz questions for gaps found by the Amazon question gap audit, 2026-12-23 (research/43). Original practice questions written from the source in s.
// Fields: as in the other question files, plus imp (how important the item is for a role: more, less or skip).
// This file: the Web and Mobile Development area (Lambda, API Gateway, queues, DynamoDB, IAM in apps, Cognito, S3). Each question goes with a chain in guide/support-chains-web.js.
window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
    "id": "chw-01",
    "t": "serverless",
    "topics": ["serverless"],
    "roles": ["support"],
    "imp": {"support": "more"},
    "q": "Users say the first request after a quiet hour takes about 4 seconds. Later requests take 200 ms. The function shows no errors. Which log evidence confirms the cause?",
    "o": [
      "The REPORT lines of the slow requests include an Init Duration value",
      "The log has the line 'Task timed out after 3.00 seconds'",
      "Max Memory Used equals Memory Size in the REPORT lines",
      "The Throttles metric rises at the same minutes"
    ],
    "a": [0],
    "e": "A slow first call after a quiet time is a cold start: Lambda had to create a new execution environment and run the code outside the handler. The REPORT line of such a call has an Init Duration field, and warm calls don't. A Logs Insights query can count the share of REPORT lines that contain Init Duration.",
    "w": [
      "",
      "That line means the call ran past its timeout and failed. These calls succeed, only slowly.",
      "That points to running out of memory, which hurts busy calls too, not only the first one after a quiet time.",
      "A throttled call is refused, not slow. Throttles rise with heavy traffic, not after a quiet hour."
    ],
    "s": "https://docs.aws.amazon.com/lambda/latest/dg/monitoring-cloudwatchlogs-view.html",
    "from": ["chains-web:chw-01"]
  },
  {
    "id": "chw-02",
    "t": "serverless",
    "topics": ["serverless"],
    "roles": ["support"],
    "imp": {"support": "less"},
    "q": "A team turned on SnapStart for a Python function. Now records written by different execution environments sometimes have the same 'unique' ID. The ID generator is seeded when the module is imported. Why?",
    "o": [
      "Every environment is restored from one snapshot taken after init, so state made during init is the same in all of them",
      "SnapStart runs all calls in a single execution environment",
      "SnapStart shares memory between environments through provisioned concurrency",
      "Python's random module is not supported with SnapStart"
    ],
    "a": [0],
    "e": "SnapStart takes a snapshot of the initialized environment when you publish a version, and new environments are restored from that snapshot. Anything made during init, such as a random seed, a unique ID or an open connection, is copied into every one of them. Make unique values inside the handler, or refresh them after the restore.",
    "w": [
      "",
      "Lambda still runs many environments side by side. They all start from the same snapshot.",
      "SnapStart can't be used together with provisioned concurrency, and environments don't share memory.",
      "The module works. The problem is that its state was made once, before the snapshot."
    ],
    "s": "https://docs.aws.amazon.com/lambda/latest/dg/snapstart.html",
    "from": ["chains-web:chw-02"]
  },
  {
    "id": "chw-03",
    "t": "serverless",
    "topics": ["serverless"],
    "roles": ["support"],
    "imp": {"support": "more"},
    "q": "An account's Lambda concurrency limit is 1,000. Other functions reserve 300 in total. A team asks to reserve 650 for a new function, and Lambda refuses. What is the most they can reserve right now?",
    "o": ["700", "650", "600", "1,000"],
    "a": [2],
    "e": "Lambda always keeps 100 units of concurrency for the functions without a reservation. You can reserve up to the unreserved concurrency minus 100. Here 1,000 minus 300 leaves 700 unreserved, so the most is 600. To reserve more, lower other reservations or ask for a higher account limit.",
    "w": [
      "That is all of the unreserved concurrency. Lambda keeps 100 of it for functions without a reservation.",
      "That is the request that was refused.",
      "",
      "Other functions already hold 300, and 100 must stay unreserved."
    ],
    "s": "https://docs.aws.amazon.com/lambda/latest/dg/configuration-concurrency.html",
    "from": ["chains-web:chw-03"]
  },
  {
    "id": "chw-04",
    "t": "serverless",
    "topics": ["serverless"],
    "roles": ["support"],
    "imp": {"support": "more"},
    "q": "Provisioned concurrency of 50 is set on the alias live. Users still see cold starts, even at low traffic. The API Gateway integration calls the function's ARN with no version or alias at the end. What is wrong?",
    "o": [
      "The calls go to $LATEST, which can't use provisioned concurrency",
      "50 is too low; raise it to 100",
      "SnapStart must also be on for provisioned concurrency to work",
      "Provisioned concurrency starts only after Lambda adds a 10 percent buffer"
    ],
    "a": [0],
    "e": "Provisioned concurrency belongs to one version or alias. An ARN with no qualifier calls $LATEST, which can't have provisioned concurrency, so every call uses on-demand environments. Point the integration at the alias, then watch ProvisionedConcurrencyUtilization and ProvisionedConcurrencySpilloverInvocations.",
    "w": [
      "",
      "Low traffic doesn't use up 50 environments. The calls never reach them.",
      "SnapStart can't be combined with provisioned concurrency at all.",
      "The 10 percent buffer is AWS's sizing advice, not a switch."
    ],
    "s": "https://docs.aws.amazon.com/lambda/latest/dg/provisioned-concurrency.html",
    "from": ["chains-web:chw-04"]
  },
  {
    "id": "chw-05",
    "t": "serverless",
    "topics": ["serverless"],
    "roles": ["support"],
    "imp": {"support": "more"},
    "q": "A function reads a DynamoDB stream. Its code catches errors and returns batchItemFailures with the sequence number of the record that failed. But failed records are never retried, and newer records keep flowing. What is missing?",
    "o": [
      "ReportBatchItemFailures in the event source mapping's FunctionResponseTypes",
      "BisectBatchOnFunctionError on the event source mapping",
      "A dead-letter queue on the function",
      "ConsistentRead=true on the stream"
    ],
    "a": [0],
    "e": "Lambda reads a batch response only when ReportBatchItemFailures is turned on for the event source mapping. Without it, the response is ignored. The function returned normally, so Lambda counts the whole batch as a success and moves on, and the failed records are skipped.",
    "w": [
      "",
      "Bisect splits a batch after the function throws an error. This function catches its errors and doesn't throw.",
      "A function's dead-letter queue is for asynchronous calls. And in Lambda's view nothing failed here.",
      "Streams have no such setting. ConsistentRead is for reads from a table."
    ],
    "s": "https://docs.aws.amazon.com/lambda/latest/dg/services-ddb-batchfailurereporting.html",
    "from": ["chains-web:chw-05"]
  },
  {
    "id": "chw-06",
    "t": "serverless",
    "topics": ["serverless"],
    "roles": ["support"],
    "imp": {"support": "more"},
    "q": "After turning on ReportBatchItemFailures for an SQS trigger, the metric NumberOfMessagesDeleted drops to 0 and the queue keeps growing. The code puts each failed message's receipt handle in itemIdentifier. Why?",
    "o": [
      "itemIdentifier must be the message ID; a value that isn't a message ID in the batch makes Lambda treat the whole batch as failed",
      "Receipt handles expire after 30 seconds",
      "The visibility timeout is too long",
      "Partial batch responses work only with FIFO queues"
    ],
    "a": [0],
    "e": "Lambda matches each itemIdentifier against the message IDs in the batch. A value that matches none of them, such as a receipt handle, makes the response invalid, and Lambda treats the whole batch as failed. Every message returns to the queue after the visibility timeout. An empty batchItemFailures list means the whole batch succeeded.",
    "w": [
      "",
      "Expiry isn't the issue. Lambda doesn't use a receipt handle from this response at all.",
      "A long visibility timeout delays retries. It doesn't stop deletions.",
      "Partial batch responses work with standard and FIFO queues."
    ],
    "s": "https://docs.aws.amazon.com/lambda/latest/dg/services-sqs-errorhandling.html",
    "from": ["chains-web:chw-06"]
  },
  {
    "id": "chw-07",
    "t": "serverless",
    "topics": ["serverless", "streaming"],
    "roles": ["support"],
    "imp": {"support": "more"},
    "q": "A Kinesis stream triggers a function, with an SQS queue as the on-failure destination. A week after a failure, the team reads the queue to replay the skipped records. They find only a shard ID and sequence numbers, and the records can no longer be read from the stream. Why?",
    "o": [
      "An SQS or SNS destination gets only metadata about the batch, and the records expired from the stream",
      "SQS removes the message body after 24 hours",
      "Kinesis deletes records as soon as Lambda reads them",
      "The destination keeps records only when BisectBatchOnFunctionError is on"
    ],
    "a": [0],
    "e": "For stream sources, an SQS or SNS on-failure destination receives a note about the batch: the stream ARN, the shard ID, and the first and last sequence numbers. The records themselves are not included, so you must read them back from the stream before they expire. An S3 destination also stores the event itself.",
    "w": [
      "",
      "The message with the metadata is still there. The records were never in it.",
      "Records stay in the stream for its retention period, whether or not Lambda read them.",
      "Bisect splits failing batches. It doesn't change what the destination receives."
    ],
    "s": "https://docs.aws.amazon.com/lambda/latest/dg/kinesis-on-failure-destination.html",
    "from": ["chains-web:chw-07"]
  },
  {
    "id": "chw-08",
    "t": "serverless",
    "topics": ["serverless"],
    "roles": ["support"],
    "imp": {"support": "more"},
    "q": "To stop a bad release, someone set the reserved concurrency of a function that S3 calls to 0. An hour later it was set back. The files uploaded in that hour were never processed. The function has no dead-letter queue and no destination. What happened?",
    "o": [
      "With reserved concurrency 0, asynchronous events are not retried; with no dead-letter queue or destination, they were lost",
      "The events wait in Lambda's queue and will still run within 6 hours",
      "S3 keeps the events and sends them again when the function can run",
      "Reserved concurrency 0 stops only synchronous calls, so the files failed for another reason"
    ],
    "a": [0],
    "e": "Reserved concurrency 0 throttles every call on purpose. For asynchronous calls, Lambda then sends the events straight to the dead-letter queue or the on-failure destination, without retries. With neither set up, they are gone. Replay those uploads from a list of the objects, and add an on-failure destination before using this off switch again.",
    "w": [
      "",
      "Lambda normally retries throttled async events for up to 6 hours, but not when reserved concurrency is 0.",
      "S3 got a success as soon as Lambda queued each event. It doesn't send them again.",
      "It throttles every kind of call."
    ],
    "s": "https://docs.aws.amazon.com/lambda/latest/dg/invocation-async-retain-records.html",
    "from": ["chains-web:chw-08"]
  },
  {
    "id": "chw-09",
    "t": "serverless",
    "topics": ["serverless"],
    "roles": ["support"],
    "imp": {"support": "less"},
    "q": "An asynchronous function fails now and then. Its dead-letter queue shows the failed events, but the team also needs the error the function returned for each one. What should they add?",
    "o": [
      "An on-failure destination, whose invocation record includes the function's response",
      "More retries, up to 5",
      "A FIFO queue as the dead-letter queue",
      "A second dead-letter queue on an SNS topic"
    ],
    "a": [0],
    "e": "A dead-letter queue keeps the event plus a few attributes: RequestID, ErrorCode, and only the first 1 KB of ErrorMessage. An on-failure destination gets an invocation record with the request, the response with the error, the condition such as RetriesExhausted, and the number of tries. Destinations can be SQS, SNS, S3, Lambda or EventBridge.",
    "w": [
      "",
      "Async retries can be set from 0 to 2 only, and more tries don't record more detail.",
      "FIFO queues are not supported for this.",
      "A dead-letter queue on SNS holds the same limited content as one on SQS."
    ],
    "s": "https://docs.aws.amazon.com/lambda/latest/dg/invocation-async-retain-records.html",
    "from": ["chains-web:chw-09"]
  },
  {
    "id": "chw-10",
    "t": "serverless",
    "topics": ["serverless", "web"],
    "roles": ["support"],
    "imp": {"support": "more"},
    "q": "An edge-optimized REST API in API Gateway returns 504 for a report that takes 40 seconds to build. The team asks AWS to raise the integration timeout. What do you tell them?",
    "o": [
      "Request a higher timeout for the edge-optimized API",
      "Switch to an HTTP API, which allows longer calls",
      "Raise the Lambda function's timeout to 15 minutes",
      "Return at once and build the report asynchronously, or move to a Regional API, whose timeout can be raised by request"
    ],
    "a": [3],
    "e": "A REST API's integration timeout is 50 milliseconds to 29 seconds. For Regional and private APIs it can be raised by request, which might lower the account's throttle quota in that Region. For edge-optimized APIs it can't be raised. Long work is better started asynchronously, with the client asking for the result later.",
    "w": [
      "The timeout can't be raised for edge-optimized APIs.",
      "An HTTP API allows 30 seconds at most, still less than 40.",
      "API Gateway still stops waiting at its own limit, whatever the function's timeout is.",
      ""
    ],
    "s": "https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-execution-service-limits-table.html",
    "from": ["chains-web:chw-10"]
  },
  {
    "id": "chw-11",
    "t": "serverless",
    "topics": ["serverless", "web"],
    "roles": ["support"],
    "imp": {"support": "more"},
    "q": "A REST API uses a non-proxy (custom) Lambda integration. When an order isn't found, the function raises an error. The client gets status 200, with a body that contains errorMessage. Why?",
    "o": [
      "In a non-proxy integration, Lambda errors come back as 200 unless an integration response maps them to another status",
      "API Gateway always hides backend errors from clients",
      "The method's request validator is turned off",
      "Lambda turns raised errors into successful results"
    ],
    "a": [0],
    "e": "With a non-proxy integration, API Gateway decides the status through integration responses, and Lambda errors are returned as 200 OK by default. Add an integration response whose selection pattern matches the errorMessage, for example for not found, and map it to 404. Or switch to a proxy integration and set statusCode in the function.",
    "w": [
      "",
      "Nothing is hidden: the client sees the error text in the body. Only the status is wrong.",
      "A request validator checks the incoming request, not the function's answer.",
      "Lambda reports the error; it's API Gateway's default mapping that gives 200."
    ],
    "s": "https://docs.aws.amazon.com/apigateway/latest/developerguide/handle-errors-in-lambda-integration.html",
    "from": ["chains-web:chw-11"]
  },
  {
    "id": "chw-12",
    "t": "web",
    "topics": ["web", "aws-core"],
    "roles": ["support"],
    "imp": {"support": "more"},
    "q": "An EC2 instance has a role that allows s3:PutObject. The Python app on it gets AccessDenied, and the error names arn:aws:iam::111122223333:user/old-deploy as the caller. What is the likely cause?",
    "o": [
      "Old access keys in environment variables come before the instance role in boto3's search for credentials",
      "The instance role takes up to a day to start working",
      "The instance role must trust s3.amazonaws.com",
      "The bucket is in another Region"
    ],
    "a": [0],
    "e": "boto3 uses the first credentials it finds. Environment variables come long before EC2 instance metadata, so leftover AWS_ACCESS_KEY_ID and AWS_SECRET_ACCESS_KEY values win, and the call runs as that old user. The caller named in the error proves it. Remove the variables, and confirm with aws sts get-caller-identity.",
    "w": [
      "",
      "The error names a user, not the role, so the role wasn't used at all.",
      "An instance role must trust ec2.amazonaws.com, the service that uses it, not S3.",
      "A Region mix-up doesn't make the call run as a different user."
    ],
    "s": "https://docs.aws.amazon.com/boto3/latest/guide/credentials.html",
    "from": ["chains-web:chw-12"]
  },
  {
    "id": "chw-13",
    "t": "web",
    "topics": ["web", "aws-core"],
    "roles": ["support"],
    "imp": {"support": "more"},
    "q": "A script on a build server worked in the morning and fails in the afternoon with ExpiredToken. Someone had pasted temporary credentials, with a session token, into ~/.aws/credentials. What is the right fix?",
    "o": [
      "Use a source that refreshes on its own, such as an instance role or a profile that assumes a role",
      "Paste the same credentials again",
      "Correct the server's clock",
      "Make the session longer and keep pasting new credentials"
    ],
    "a": [0],
    "e": "Temporary credentials stop working when they expire, and a pasted copy is never refreshed. Credentials from an instance role are rotated automatically: new ones are available at least five minutes before the old ones expire. A profile that assumes a role also gets new credentials when it needs them.",
    "w": [
      "",
      "They have expired. Pasting them again gives the same error.",
      "A wrong clock causes signature errors. These credentials really did expire.",
      "That only delays the same failure, and keeps a manual step that will be forgotten."
    ],
    "s": "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-metadata-security-credentials.html",
    "from": ["chains-web:chw-13"]
  },
  {
    "id": "chw-14",
    "t": "web",
    "topics": ["web", "databases"],
    "roles": ["support"],
    "imp": {"support": "more"},
    "q": "A Lambda function in us-west-2 reads the DynamoDB table Orders. The developer sees the table in the console in us-east-1. The call fails with ResourceNotFoundException. What is the most likely cause?",
    "o": [
      "The SDK client uses the function's own Region, where no Orders table exists",
      "The function's role lacks dynamodb:GetItem",
      "The table uses on-demand capacity",
      "The request uses the wrong partition key value"
    ],
    "a": [0],
    "e": "ResourceNotFoundException means the table doesn't exist where the request went, or is still being created. Tables belong to one Region. Unless the code sets a Region, the SDK in Lambda uses the function's Region, so it looks in us-west-2. Set the client's Region to us-east-1, or create the table where the function runs.",
    "w": [
      "",
      "A missing permission gives AccessDeniedException, which names the action.",
      "The capacity mode doesn't affect whether the table can be found.",
      "A key value that matches nothing returns no item. It doesn't say the table is missing."
    ],
    "s": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Programming.Errors.html",
    "from": ["chains-web:chw-14"]
  },
  {
    "id": "chw-15",
    "t": "web",
    "topics": ["web", "api"],
    "roles": ["support"],
    "imp": {"support": "less"},
    "q": "A mobile app signs users in with a Cognito user pool, then gets AWS credentials from an identity pool. Sign-in works, but uploads to S3 fail with AccessDenied. Where do you look first?",
    "o": [
      "The permissions of the identity pool's authenticated IAM role",
      "The user pool's password policy",
      "The lifetime of the user pool's access tokens",
      "The user pool's sign-in page"
    ],
    "a": [0],
    "e": "The credentials come from an IAM role that the identity pool assumes for the user: the authenticated role for signed-in users. Sign-in works, so the user pool is fine. Check that role's policy for s3:PutObject on the right bucket and path, and check that its trust policy names the right identity pool in aud and amr.",
    "w": [
      "",
      "The password policy only affects sign-in, which works.",
      "An expired token would stop the app from getting credentials. Here it got them, and the upload itself is denied.",
      "The sign-in page has done its job before the app uploads anything."
    ],
    "s": "https://docs.aws.amazon.com/cognito/latest/developerguide/role-trust-and-permissions.html",
    "from": ["chains-web:chw-15"]
  },
  {
    "id": "chw-16",
    "t": "web",
    "topics": ["web", "databases"],
    "roles": ["support"],
    "imp": {"support": "less"},
    "q": "A DynamoDB TransactWriteItems call with three actions fails with TransactionCanceledException. CancellationReasons is [None, ConditionalCheckFailed, None]. What was written?",
    "o": [
      "Nothing: the second action's condition failed, so the whole transaction was cancelled",
      "The first and third actions",
      "Only the first action",
      "All three, and the condition is checked again later"
    ],
    "a": [0],
    "e": "A transaction is all or nothing. The reasons are listed in the same order as the actions, and None means that action had no problem of its own. The second action's condition was false, so DynamoDB cancelled every action. Read the item again, decide what to do, and retry.",
    "w": [
      "",
      "None only says those actions had no error. They were cancelled with the rest.",
      "A transaction never applies only some of its actions.",
      "A cancelled transaction writes nothing, and the condition is not checked again."
    ],
    "s": "https://docs.aws.amazon.com/amazondynamodb/latest/APIReference/API_TransactWriteItems.html",
    "from": ["chains-web:chw-16"]
  },
  {
    "id": "chw-17",
    "t": "web",
    "topics": ["web", "databases"],
    "roles": ["support"],
    "imp": {"support": "less"},
    "q": "A function on a DynamoDB stream must log each price change as the old price and the new price. The stream records contain only the Keys. What do you change?",
    "o": [
      "Turn the stream off, then on again with the view type NEW_AND_OLD_IMAGES",
      "Edit the existing stream's view type to NEW_AND_OLD_IMAGES",
      "Read the old price from the table inside the function",
      "Set ConsistentRead=true on the event source mapping"
    ],
    "a": [0],
    "e": "The stream's view type decides what each record holds: KEYS_ONLY, NEW_IMAGE, OLD_IMAGE or NEW_AND_OLD_IMAGES. It can't be edited once the stream is set up, so you disable the stream, enable a new one with the type you need, and point the trigger at the new stream.",
    "w": [
      "",
      "The view type of an existing stream can't be edited.",
      "By the time the function runs, the table already holds the new price.",
      "There's no such setting, and reads from a stream are never strongly consistent."
    ],
    "s": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Streams.html",
    "from": ["chains-web:chw-17"]
  },
  {
    "id": "chw-18",
    "t": "web",
    "topics": ["web"],
    "roles": ["support"],
    "imp": {"support": "more"},
    "q": "An SQS FIFO queue uses the customer ID as the message group ID. One customer's orders stop moving, while other customers' orders flow. One message for that customer fails every time. Why?",
    "o": [
      "No more messages from a group are returned until the first one is deleted or becomes visible again",
      "The queue's throughput limit is used up",
      "The 5-minute deduplication removed the later orders",
      "The consumer's reserved concurrency is too low"
    ],
    "a": [0],
    "e": "A FIFO queue keeps strict order within a message group. While the failing message is in flight, or keeps coming back, the rest of its group waits behind it. Other groups are not affected. Fix the cause of that message's failure, or let it reach maxReceiveCount so it moves to the dead-letter queue and the group moves on.",
    "w": [
      "",
      "A throughput limit would slow every group, not one customer.",
      "Deduplication drops only messages with the same deduplication ID. These are different orders.",
      "Low concurrency would slow all groups, not stop one."
    ],
    "s": "https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/FIFO-queues-understanding-logic.html",
    "from": ["chains-web:chw-18"]
  },
  {
    "id": "chw-19",
    "t": "web",
    "topics": ["web"],
    "roles": ["support"],
    "imp": {"support": "less"},
    "q": "An SQS FIFO queue uses content-based deduplication. A producer sends the same order twice, 2 seconds apart, and both copies are delivered. The body includes a sentAt time. Why?",
    "o": [
      "Content-based deduplication hashes the whole body, and the different sentAt times make different hashes",
      "Deduplication works only for messages more than 5 minutes apart",
      "Content-based deduplication checks the message attributes, not the body",
      "FIFO queues never remove copies sent by the producer"
    ],
    "a": [0],
    "e": "With content-based deduplication, the deduplication ID is a SHA-256 hash of the message body only. Two bodies that differ in any character are different messages. Set an explicit MessageDeduplicationId, such as the order ID, so a second copy within the 5-minute interval is acknowledged but not delivered.",
    "w": [
      "",
      "It's the other way round: deduplication covers a 5-minute interval after a message is sent.",
      "It uses the body only. Attributes are not part of the hash.",
      "Dropping a producer's copies within 5 minutes is exactly what deduplication does."
    ],
    "s": "https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/FIFO-queues-exactly-once-processing.html",
    "from": ["chains-web:chw-19"]
  },
  {
    "id": "chw-20",
    "t": "web",
    "topics": ["web", "aws-core"],
    "roles": ["support"],
    "imp": {"support": "less"},
    "q": "A job writes about 10,000 new objects per second, all under the S3 prefix logs/2026/12/23/. Some PUT requests fail with 503 Slow Down. What should the team do?",
    "o": [
      "Spread the keys across more prefixes, for example with a hash near the start, and retry with exponential backoff",
      "Ask AWS to raise the bucket's request limit",
      "Turn off the SDK's retries so the failures show sooner",
      "Write to a new bucket each day"
    ],
    "a": [0],
    "e": "S3 supports at least 3,500 PUT, COPY, POST or DELETE requests per second per partitioned prefix, and this job sends all its writes to one prefix. S3 scales up gradually and can answer 503 while it does. Spreading keys over several prefixes splits the load, and retries with exponential backoff, which the AWS SDKs do automatically, handle the 503s that still happen.",
    "w": [
      "",
      "The rate is per prefix, so the fix is in how the keys are named.",
      "Retries with backoff are part of the fix. Turning them off makes more requests fail.",
      "A new bucket each day still sends all of the day's writes to one prefix."
    ],
    "s": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/optimizing-performance.html",
    "from": ["chains-web:chw-20"]
  }
]);

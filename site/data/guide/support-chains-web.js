// Follow-up chains for the Amazon Support Engineer II technical interviews (opening question, deeper follow-ups, short answers). Written 2026-12-23; the research note is research/43.
// Area: Web and Mobile Development (Developer and Mobile Services, Serverless). One section per subject; subjects.js attaches each one through its deeper list.
// Each chain: a tier tag, an opening question with a spoken answer of about 60 seconds, 2 or 3 follow-ups that go one level deeper each, key terms and sources.
// The hand-over note with the facts checked is research_notes/Amazon support interview question bank/writer_web.md.
window.GUIDE = (window.GUIDE || []).concat([
  {
    id: "sup-ch-lambda",
    title: "Follow-up chains: Lambda",
    roles: ["support"],
    topics: ["serverless"],
    order: 80,
    from: "support-chains-web:sup-ch-lambda",
    sub: "Six opening questions on Lambda, each followed by the deeper questions an interviewer asks next: exact setting names, log lines and metrics.",
    when: "About 30 minutes, out loud",
    tag: '<span class="tag src-amazon">Verified</span>',
    sources: 22,
    drill: true,
    html: `
      <div class="card">
        <div class="callout">
          <span class="label">In one minute</span>
          <ul>
            <li>The REPORT line at the end of each call is the first evidence: Duration, Billed Duration, Memory Size, Max Memory Used, and Init Duration when the call was a cold start.</li>
            <li>Two concurrency settings, two exact names. Reserved concurrency (API PutFunctionConcurrency, field ReservedConcurrentExecutions) is a guaranteed share and also a cap, at no extra cost. Provisioned concurrency (PutProvisionedConcurrencyConfig) keeps environments ready on a version or alias, never on $LATEST, and costs extra.</li>
            <li>Concurrency is requests per second times the average duration in seconds.</li>
            <li>For SQS and stream triggers, turn on ReportBatchItemFailures and return batchItemFailures. Without it, one bad message or record makes the whole batch fail again, and in a stream it blocks the shard behind it.</li>
            <li>For asynchronous calls, Lambda retries twice by default. An on-failure destination keeps the event and the error; a dead-letter queue keeps only the event and a few attributes.</li>
          </ul>
        </div>
        <p class="small"><b>Read first:</b> <a href="interview.html?guide=web&amp;role=support#t-lam-sometimes">Why a function fails only some of the time</a>, <a href="interview.html?guide=web&amp;role=support#t-lam-signs">Which metric or log line shows what</a>, <a href="interview.html?guide=web&amp;role=support#t-lam-conc">Concurrency</a>, <a href="interview.html?guide=web&amp;role=support#t-lam-async">Three ways to call it, and who retries</a>, <a href="guide.html#sup-dep-lambda">Lambda and API Gateway deployments</a>. This section goes one to three levels below those texts.</p>
        <p class="small muted">How these interviews go deeper: the follow-ups stay on one thread. A definition first, then a failure, then the layer below it, then the exact setting, command or number. If you name a setting from your own work, expect to be asked its exact name.</p>
      </div>

      <div class="card" data-imp="more">
        <h3>A function fails on some calls only <span class="tier tier-more">More important</span></h3>
        <div class="callout">
          <span class="label">Say it in about 90 seconds</span>
          <p><b>"A Lambda function fails on some calls but not on others. How do you find out why?"</b></p>
          <p>"I start with the time window and the request IDs of a few failed calls. In CloudWatch Logs, each call ends with a REPORT line. It shows Duration, Billed Duration, Memory Size and Max Memory Used, and Init Duration when the call was a cold start. Then I sort the failures into groups. If the log says 'Task timed out', the call ran past its timeout, often because a downstream call was slow. If Max Memory Used equals Memory Size, or the log says the process exited, the function ran out of memory. If the failures cluster on cold starts, the init code is slow or fails. If the Throttles metric rises at the same minutes, the function ran out of concurrency. If only calls to one network address fail, I look at the VPC: subnets, security groups and the route out. I compare one failed call with one good call from the same minute, so I change one thing at a time."</p>
        </div>
        <details class="model"><summary>Follow-up 1: "How do you find only the timed-out calls, across thousands of log streams?"</summary>
          <p>Use CloudWatch Logs Insights on the function's log group. It searches all log streams at once. Each log stream name ends with the ID of one execution environment, so the field @logStream also tells you whether the failures come from one environment or from many.</p>
          <pre class="exhibit">filter @message like /Task timed out/
| stats count() by bin(30m)</pre>
        </details>
        <details class="model"><summary>Follow-up 2: "You think it ran out of memory. How do you prove it, and what changes when you add memory?"</summary>
          <p>In the REPORT line, Max Memory Used equals Memory Size. This query counts those calls. Memory also sets the CPU share: at 1,769 MB a function has the equivalent of one vCPU, so more memory can make CPU-heavy code faster. If memory use grows call after call in the same environment, suspect an object that stays in a global variable between calls.</p>
          <pre class="exhibit">filter @type = "REPORT" and @maxMemoryUsed = @memorySize
| stats count_distinct(@requestId) by bin(30m)</pre>
        </details>
        <details class="model"><summary>Follow-up 3: "The failures happen only on cold starts. What is the layer below?"</summary>
          <p>The init phase, the code that runs outside the handler when a new environment starts. Init is limited to 10 seconds. If it takes longer, Lambda tries init again at the first call, inside the function's own timeout. Look for INIT_REPORT lines with a timeout status. The caller gets "Task timed out after N seconds"; the Lambda troubleshooting guide lists this case as "Function times out during Init phase (Sandbox.Timedout)". Usual causes: a large package, loading a big file at import, or a slow network call during init.</p>
          <pre class="exhibit">INIT_REPORT Init Duration: ... ms Phase: init Status: timeout</pre>
        </details>
        <p class="small"><b>Key terms:</b> <b>execution environment</b> (the small isolated machine where one copy of the function runs, one call at a time), <b>cold start</b> (a call that must first create a new environment and run the init code), <b>REPORT line</b> (the summary line Lambda writes at the end of each call), <b>Logs Insights</b> (the CloudWatch tool that runs queries over many log streams), <b>init phase</b> (the start-up work before the first call in an environment).</p>
        <p class="small muted">Sources: <a href="https://docs.aws.amazon.com/lambda/latest/dg/monitoring-cloudwatchlogs-view.html" target="_blank" rel="noopener">Lambda logs and Logs Insights queries</a>, <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtime-environment.html" target="_blank" rel="noopener">execution environment and init</a>, <a href="https://docs.aws.amazon.com/lambda/latest/dg/troubleshooting-invocation.html" target="_blank" rel="noopener">invocation troubleshooting</a>, <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-memory.html" target="_blank" rel="noopener">memory and CPU</a>.</p>
      </div>

      <div class="card" data-imp="more">
        <h3>The exact name of the concurrency setting <span class="tier tier-more">More important</span></h3>
        <div class="callout">
          <span class="label">Say it in 60 seconds</span>
          <p><b>"You say you controlled Lambda concurrency. What is the exact setting called, and what does it do?"</b></p>
          <p>"There are two settings, and the point is to know which is which. Reserved concurrency is set with PutFunctionConcurrency, and the field is ReservedConcurrentExecutions. It is both a floor and a ceiling: that many environments are always set aside for the function, and it can never run more. It costs nothing extra. Setting it to 0 stops the function on purpose, which works as a quick off switch. Provisioned concurrency is set with PutProvisionedConcurrencyConfig, on a version or an alias, never on $LATEST. It keeps environments initialized before calls arrive, so those calls have no cold start, and it costs extra. To size either one I use the formula: concurrency equals requests per second times the average duration in seconds. For example, 200 requests per second at half a second each needs about 100. Provisioned concurrency can't be higher than the function's reserved concurrency."</p>
        </div>
        <details class="model"><summary>Follow-up 1: "You tried to reserve 900 and Lambda refused. Why?"</summary>
          <p>You can reserve only up to the account's unreserved concurrency minus 100. Lambda keeps 100 for all the functions that have no reservation. With an account limit of 1,000 and 50 already reserved by other functions, 950 is unreserved, so the most you can reserve is 850. The metric UnreservedConcurrentExecutions shows how much the other functions use.</p>
          <pre class="exhibit">aws lambda put-function-concurrency --function-name my-function \
    --reserved-concurrent-executions 100</pre>
        </details>
        <details class="model"><summary>Follow-up 2: "Provisioned concurrency is on, and users still see cold starts. What do you check?"</summary>
          <p>First, that the callers use the alias or version that has it. A call to $LATEST, or to the function ARN with no qualifier, never uses it. Second, the metric ProvisionedConcurrencySpilloverInvocations: calls that went over the provisioned amount and got on-demand environments. If ProvisionedConcurrencyUtilization stays near 1, it is too small. AWS suggests about a 10 percent buffer, and Application Auto Scaling can track the metric LambdaProvisionedConcurrencyUtilization. Inside the code, the environment variable AWS_LAMBDA_INITIALIZATION_TYPE says provisioned-concurrency or on-demand.</p>
        </details>
        <details class="model"><summary>Follow-up 3: "An SQS trigger floods the database behind the function. Which setting limits it?"</summary>
          <p>The maximum concurrency of the event source mapping: ScalingConfig with MaximumConcurrency, from 2 to 1,000. It limits how many copies of the function that one queue can start. Reserved concurrency alone is a poor tool here: the poller keeps pulling messages, the calls are throttled, and messages go back to the queue and can end in the dead-letter queue. If you use both settings, don't set maximum concurrency higher than reserved concurrency.</p>
          <pre class="exhibit">aws lambda update-event-source-mapping --uuid &lt;mapping-id&gt; \
    --scaling-config '{"MaximumConcurrency":5}'</pre>
        </details>
        <p class="small"><b>Key terms:</b> <b>concurrency</b> (how many calls run at the same moment), <b>reserved concurrency</b> (a share of the account's concurrency kept for one function, which is also its limit), <b>provisioned concurrency</b> (environments started in advance, paid for while they are kept), <b>$LATEST</b> (the unpublished, editable version of a function), <b>alias</b> (a name such as live that points to a published version), <b>event source mapping</b> (the Lambda resource that reads a queue or stream and calls the function).</p>
        <p class="small muted">Sources: <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-concurrency.html" target="_blank" rel="noopener">reserved concurrency</a>, <a href="https://docs.aws.amazon.com/lambda/latest/dg/provisioned-concurrency.html" target="_blank" rel="noopener">provisioned concurrency</a>, <a href="https://docs.aws.amazon.com/lambda/latest/dg/services-sqs-scaling.html" target="_blank" rel="noopener">SQS maximum concurrency</a>, <a href="https://docs.aws.amazon.com/lambda/latest/dg/monitoring-metrics-types.html" target="_blank" rel="noopener">Lambda metrics</a>.</p>
      </div>

      <div class="card" data-imp="more">
        <h3>One bad SQS message makes good ones repeat <span class="tier tier-more">More important</span></h3>
        <div class="callout">
          <span class="label">Say it in 60 seconds</span>
          <p><b>"A Lambda function reads an SQS queue. One bad message keeps coming back, and good messages are processed again and again. Why?"</b></p>
          <p>"By default, an SQS trigger treats a batch as one unit. If the function throws an error on one message, the whole batch fails. Every message in it becomes visible in the queue again after the visibility timeout, so the good ones are processed again. The fix has two parts. First, turn on partial batch responses: add ReportBatchItemFailures to FunctionResponseTypes on the event source mapping. Second, change the code to catch errors message by message, and return only the IDs of the failed messages in a list called batchItemFailures. Lambda then deletes the rest. I also check that the queue has a dead-letter queue with a maxReceiveCount of at least 5, so a message that can never succeed moves aside instead of looping. And the visibility timeout should be at least six times the function timeout. Last, the code must be safe to run twice on the same message."</p>
        </div>
        <details class="model"><summary>Follow-up 1: "You turned on ReportBatchItemFailures, and now nothing is deleted. What went wrong?"</summary>
          <p>Lambda treats the response as a complete failure if the JSON is not valid, if an itemIdentifier is empty or null, if a key name is wrong, or if a message ID is not in the batch. A common mistake is to return the receipt handle instead of the messageId. The sign is NumberOfMessagesDeleted falling to 0 while ApproximateAgeOfOldestMessage climbs. An empty list, or no response, means the whole batch succeeded.</p>
          <pre class="exhibit">{"batchItemFailures": [{"itemIdentifier": "&lt;messageId of the failed message&gt;"}]}</pre>
        </details>
        <details class="model"><summary>Follow-up 2: "The queue is FIFO. How do you report failures now?"</summary>
          <p>Stop at the first failed message, and return it and every message after it in the batch as failed, so the order holds. In a FIFO queue, while one message of a message group is in flight, no other message from that group is returned. So one bad message can hold up its whole group. A FIFO trigger can't run more copies of the function than there are message groups.</p>
        </details>
        <p class="small"><b>Key terms:</b> <b>batch</b> (the group of messages one call receives), <b>partial batch response</b> (the function's list of only the messages that failed), <b>visibility timeout</b> (how long a received message stays hidden from other consumers), <b>maxReceiveCount</b> (how many receives before SQS moves a message to the dead-letter queue), <b>message group</b> (in a FIFO queue, the set of messages kept in strict order).</p>
        <p class="small muted">Sources: <a href="https://docs.aws.amazon.com/lambda/latest/dg/services-sqs-errorhandling.html" target="_blank" rel="noopener">SQS error handling and partial batch responses</a>, <a href="https://docs.aws.amazon.com/lambda/latest/dg/services-sqs-configure.html" target="_blank" rel="noopener">SQS trigger settings</a>, <a href="https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/FIFO-queues-understanding-logic.html" target="_blank" rel="noopener">FIFO delivery logic</a>, <a href="https://docs.aws.amazon.com/lambda/latest/dg/services-sqs-scaling.html" target="_blank" rel="noopener">SQS trigger scaling</a>.</p>
      </div>

      <div class="card" data-imp="more">
        <h3>One bad record blocks a stream <span class="tier tier-more">More important</span></h3>
        <div class="callout">
          <span class="label">Say it in about 90 seconds</span>
          <p><b>"A Lambda function reads a Kinesis stream or a DynamoDB stream. One bad record makes it fail, and now no newer records are processed. Why, and what do you change?"</b></p>
          <p>"A stream is ordered within each shard, so Lambda can't simply skip a record. When the function fails on a batch, Lambda retries that same batch, and every record behind it in the shard waits. With the default settings it retries until the record expires from the stream, because the default retry limit and the default maximum record age are both unlimited. For a DynamoDB stream that can block the shard for up to one day; for Kinesis, up to one week. The sign is the IteratorAge metric, which keeps growing. I change four things on the event source mapping. ReportBatchItemFailures lets the function return the first failed record, so Lambda keeps the good records before it. BisectBatchOnFunctionError splits a failing batch in half to isolate the bad record. MaximumRetryAttempts and MaximumRecordAgeInSeconds limit the retries. And an on-failure destination keeps a note of what was skipped."</p>
        </div>
        <details class="model"><summary>Follow-up 1: "What exactly does the function return, and what does Lambda do with it?"</summary>
          <p>It returns batchItemFailures with the sequence number of the failed record as itemIdentifier. Lambda checkpoints at the lowest failed sequence number: it treats every record before it as done, and retries from that record. If ReportBatchItemFailures is not in FunctionResponseTypes, Lambda ignores this response completely.</p>
          <pre class="exhibit">{"batchItemFailures": [{"itemIdentifier": "&lt;SequenceNumber of the first failed record&gt;"}]}</pre>
        </details>
        <details class="model"><summary>Follow-up 2: "The on-failure destination is an SQS queue. A week later someone wants the skipped records. Where are they?"</summary>
          <p>Maybe gone. An SQS or SNS destination receives only metadata about the batch: the stream ARN, the shard ID, and the first and last sequence numbers. The records themselves are not in it, so you must read them back from the stream before they expire. An S3 destination also stores the whole event. So a replay should happen soon after the alarm, or the destination should be S3.</p>
        </details>
        <details class="model"><summary>Follow-up 3: "What values would you set, and why not set retries to 0?"</summary>
          <p>MaximumRetryAttempts can be -1 (no limit, the default) or 0 to 10,000. MaximumRecordAgeInSeconds can be -1 (no limit, the default) or 60 to 604,800 seconds. BisectBatchOnFunctionError is false by default. With 0 retries, a short outage of a downstream service would send good records to the destination. A few retries, with bisect on, usually isolate a truly bad record. The code must also be idempotent, because retried batches repeat records.</p>
        </details>
        <p class="small"><b>Key terms:</b> <b>shard</b> (one ordered lane of a stream), <b>IteratorAge</b> (how old the last record read was; a growing value means the function is falling behind), <b>checkpoint</b> (the point in the shard that Lambda counts as done), <b>bisect</b> (split a batch in two and retry each half), <b>on-failure destination</b> (where Lambda sends a note about records it gave up on), <b>idempotent</b> (running it twice has the same effect as once).</p>
        <p class="small muted">Sources: <a href="https://docs.aws.amazon.com/lambda/latest/dg/services-dynamodb-errors.html" target="_blank" rel="noopener">DynamoDB stream errors</a>, <a href="https://docs.aws.amazon.com/lambda/latest/dg/services-ddb-batchfailurereporting.html" target="_blank" rel="noopener">DynamoDB stream partial batch responses</a>, <a href="https://docs.aws.amazon.com/lambda/latest/dg/kinesis-on-failure-destination.html" target="_blank" rel="noopener">Kinesis on-failure destinations</a>, <a href="https://docs.aws.amazon.com/lambda/latest/dg/services-kinesis-batchfailurereporting.html" target="_blank" rel="noopener">Kinesis partial batch responses</a>, <a href="https://docs.aws.amazon.com/lambda/latest/api/API_CreateEventSourceMapping.html" target="_blank" rel="noopener">CreateEventSourceMapping</a>.</p>
      </div>

      <div class="card" data-imp="more">
        <h3>Events from S3 are lost without an error <span class="tier tier-more">More important</span></h3>
        <div class="callout">
          <span class="label">Say it in 60 seconds</span>
          <p><b>"An S3 upload starts a Lambda function. Some files are never processed, and nobody saw an error. Where did the events go?"</b></p>
          <p>"S3 calls Lambda asynchronously. S3 hands the event to Lambda's internal queue and gets a success at once, so S3 never sees the function's error. Lambda then runs the function. If the function fails, Lambda retries twice by default, waiting about one minute and then two minutes. If the call is throttled, or Lambda has a server error, it keeps trying for up to 6 hours. After that the event is dropped, unless a destination or a dead-letter queue is set up. So I check three metrics: AsyncEventsReceived, to see that the events arrived; AsyncEventAge, to see if they waited a long time; and AsyncEventsDropped, to see how many were thrown away. Then I add an on-failure destination, such as an SQS queue, so the next failure is kept with its error and can be replayed. And because retries repeat the work, the function must be safe to run twice."</p>
        </div>
        <details class="model"><summary>Follow-up 1: "How do you change the retries, and how long an event may wait?"</summary>
          <p>With the function's event invoke config. Retries can be 0 to 2, and the maximum event age 60 to 21,600 seconds (6 hours). Set retries to 0 when the function is not safe to repeat, and replay failures from the destination by hand instead.</p>
          <pre class="exhibit">aws lambda put-function-event-invoke-config --function-name my-function \
    --maximum-retry-attempts 0 --maximum-event-age-in-seconds 3600</pre>
        </details>
        <details class="model"><summary>Follow-up 2: "Destination or dead-letter queue: which one, and why?"</summary>
          <p>A dead-letter queue (a standard SQS queue or an SNS topic, set on the function, not per version) gets only the event, plus the attributes RequestID, ErrorCode and ErrorMessage, which holds only the first 1 KB. An on-failure destination gets an invocation record: the original request, the function's response with the error, the condition such as RetriesExhausted, and approximateInvokeCount. Destinations can be SQS, SNS, S3, Lambda or EventBridge. If delivery itself fails, DeadLetterErrors or DestinationDeliveryFailures rises. For an SQS trigger, set the dead-letter queue on the queue, not on the function.</p>
        </details>
        <details class="model"><summary>Follow-up 3: "Someone set reserved concurrency to 0 to stop a bad release. What happened to the uploads in that hour?"</summary>
          <p>With reserved concurrency 0, Lambda doesn't retry asynchronous events. It sends them straight to the dead-letter queue or on-failure destination. If neither exists, they are lost, and those uploads must be replayed from a list of the objects. So an off switch is safe only when a destination is in place.</p>
        </details>
        <p class="small"><b>Key terms:</b> <b>asynchronous call</b> (the caller hands over the event and doesn't wait for the result), <b>internal queue</b> (where Lambda keeps async events before running them), <b>dead-letter queue</b> (a queue or topic for events that failed every try), <b>invocation record</b> (the JSON a destination receives, with the request, the response and the reason), <b>destination</b> (where Lambda sends the result of an async call).</p>
        <p class="small muted">Sources: <a href="https://docs.aws.amazon.com/lambda/latest/dg/invocation-async-configuring.html" target="_blank" rel="noopener">async error handling</a>, <a href="https://docs.aws.amazon.com/lambda/latest/api/API_PutFunctionEventInvokeConfig.html" target="_blank" rel="noopener">PutFunctionEventInvokeConfig</a>, <a href="https://docs.aws.amazon.com/lambda/latest/dg/invocation-async-retain-records.html" target="_blank" rel="noopener">destinations and dead-letter queues</a>, <a href="https://docs.aws.amazon.com/lambda/latest/dg/monitoring-metrics-types.html" target="_blank" rel="noopener">Lambda metrics</a>.</p>
      </div>

      <div class="card" data-imp="more">
        <h3>Cold starts: what are your options? <span class="tier tier-more">More important</span></h3>
        <div class="callout">
          <span class="label">Say it in 60 seconds</span>
          <p><b>"Cold starts make the first calls slow. What can a customer do?"</b></p>
          <p>"A cold start happens when Lambda must create a new execution environment: get the code, start the runtime, and run the code outside the handler. The REPORT line shows it as Init Duration. First I measure how often it happens, with a Logs Insights query that counts REPORT lines containing Init Duration. If it is rare, it may not matter. To make init shorter, keep the package small, import only what is needed, and move slow setup out of the import path. If users still feel it, there are two AWS features. Provisioned concurrency keeps a number of environments ready on a version or alias, and it costs extra. SnapStart takes a snapshot of the initialized environment when you publish a version, and starts new environments from that snapshot. It works for Java, Python 3.12 and later, and .NET 8 and later. The two features can't be used on the same function version."</p>
        </div>
        <details class="model"><summary>Follow-up 1: "After turning on SnapStart, two environments made the same random ID. Why?"</summary>
          <p>Every new environment is restored from the same snapshot. Anything made during init is copied into all of them: a random seed, a unique ID, an open network connection, temporary data. Create unique values inside the handler, or refresh them after the restore, and open connections again.</p>
        </details>
        <details class="model"><summary>Follow-up 2: "How do you see SnapStart in the logs, and what does it cost?"</summary>
          <p>The REPORT line shows Restore Duration and Billed Restore Duration. SnapStart works only on published versions and aliases, not on $LATEST. It can't be combined with provisioned concurrency, EFS, or /tmp larger than 512 MB. For Java it has no extra cost. For Python and .NET you pay for caching the snapshot (at least 3 hours, while the version is active) and for each restore.</p>
          <pre class="exhibit">filter @type = "REPORT"
| stats sum(strcontains(@message, "Init Duration")) / count(*) * 100 as coldStartPct,
        avg(@duration) by bin(5m)</pre>
        </details>
        <details class="model"><summary>Follow-up 3: "How would X-Ray show a cold start, and why might it miss one?"</summary>
          <p>In the older trace format, an Initialization subsegment appears only on cold starts (Restore with SnapStart); the newer format has an Init subsegment. X-Ray samples by default 1 request per second plus 5 percent of the rest, so a rare slow call may not be traced. For counts, use the logs.</p>
        </details>
        <p class="small"><b>Key terms:</b> <b>snapshot</b> (a saved copy of the memory and disk of an initialized environment), <b>restore</b> (starting a new environment from the snapshot), <b>published version</b> (a frozen copy of the function's code and settings), <b>subsegment</b> (one timed part of a request in an X-Ray trace), <b>sampling</b> (tracing only some of the requests).</p>
        <p class="small muted">Sources: <a href="https://docs.aws.amazon.com/lambda/latest/dg/snapstart.html" target="_blank" rel="noopener">SnapStart</a>, <a href="https://docs.aws.amazon.com/lambda/latest/dg/snapstart-monitoring.html" target="_blank" rel="noopener">SnapStart monitoring</a>, <a href="https://docs.aws.amazon.com/lambda/latest/dg/provisioned-concurrency.html" target="_blank" rel="noopener">provisioned concurrency</a>, <a href="https://docs.aws.amazon.com/lambda/latest/dg/services-xray.html" target="_blank" rel="noopener">Lambda and X-Ray</a>, <a href="https://docs.aws.amazon.com/lambda/latest/dg/monitoring-cloudwatchlogs-view.html" target="_blank" rel="noopener">Logs Insights queries</a>.</p>
      </div>
`
  },
  {
    id: "sup-ch-apigw",
    title: "Follow-up chains: API Gateway",
    roles: ["support"],
    topics: ["serverless"],
    order: 81,
    from: "support-chains-web:sup-ch-apigw",
    sub: "Four opening questions on API Gateway errors (502, 504, 500, 403, 429 and CORS), each with the deeper questions that follow.",
    when: "About 20 minutes, out loud",
    tag: '<span class="tag src-amazon">Verified</span>',
    sources: 16,
    drill: true,
    html: `
      <div class="card">
        <div class="callout">
          <span class="label">In one minute</span>
          <ul>
            <li>502: API Gateway got an answer it could not use, such as a proxy Lambda response without statusCode or with a body that is not a string. 504: the backend took longer than the integration timeout. 500 with no function log: API Gateway could not call the function, for example because Lambda throttled it (an HTTP API gives 503 for that).</li>
            <li>A REST API's integration timeout is 50 milliseconds to 29 seconds. Regional and private APIs can ask for more; edge-optimized APIs can't. An HTTP API allows 30 seconds at most.</li>
            <li>403 "Missing Authentication Token" in a REST API usually means a wrong path, method or stage, not a token problem.</li>
            <li>The access log field $context.error.responseType names the exact gateway response, so you don't guess.</li>
          </ul>
        </div>
        <p class="small"><b>Read first:</b> <a href="interview.html?guide=web&amp;role=support#t-apigw-integrations">Integrations and the 502</a>, <a href="interview.html?guide=web&amp;role=support#t-apigw-timeout">The 29-second limit and the 504</a>, <a href="interview.html?guide=web&amp;role=support#t-apigw-auth">Who may call: authorizers and API keys</a>, <a href="interview.html?guide=web&amp;role=support#t-apigw-throttle">Throttling and usage plans</a>, <a href="interview.html?guide=web&amp;role=support#t-apigw-cors">Setting up CORS in API Gateway</a>, <a href="guide.html#sup-dep-lambda">Lambda and API Gateway deployments</a>.</p>
      </div>

      <div class="card" data-imp="more">
        <h3>502, 504 or 500: what each one tells you <span class="tier tier-more">More important</span></h3>
        <div class="callout">
          <span class="label">Say it in 60 seconds</span>
          <p><b>"A customer's API returns 502 for some calls and 504 for others. What does each code tell you?"</b></p>
          <p>"Both say the backend part failed, but in different ways. A 504 from API Gateway means the integration didn't answer in time. For a REST API the integration timeout is 50 milliseconds to 29 seconds; for an HTTP API it is 30 seconds at most. So I compare the times of the 504s with the function's Duration. A 502 means API Gateway got an answer it could not use. With a Lambda proxy integration, the function must return an object with statusCode, headers, a body that is a string, and isBase64Encoded. If the code returns the body as a dictionary instead of a string, or the function crashes, the client gets 502. The execution log then says 'Execution failed due to configuration error'. A 500 is different again: the Lambda service refused the call. When the function is throttled, a REST API returns 500, but an HTTP API returns 503. Access logs tell me which case each call was."</p>
        </div>
        <details class="model"><summary>Follow-up 1: "The calls need 45 seconds. Can you raise the 29-second limit?"</summary>
          <p>For a Regional or private REST API, yes: you can request a higher integration timeout, but it might require a lower Region-level throttle quota for the account. For an edge-optimized REST API, no. For an HTTP API, 30 seconds is the most. If the work is long, a better design answers at once, does the work asynchronously (through SQS or Step Functions), and lets the client ask for the result later.</p>
        </details>
        <details class="model"><summary>Follow-up 2: "Which access log fields would you add, and what does each show?"</summary>
          <p>$context.status is what the client got. $context.integration.status is, for a Lambda proxy integration, the status code the function's code returned; $context.integration.integrationStatus is the status from the Lambda service itself. $context.error.responseType names the gateway response, such as INTEGRATION_TIMEOUT or THROTTLED. $context.integrationLatency against $context.responseLatency splits backend time from total time. $context.extendedRequestId lets you find one customer's call.</p>
          <pre class="exhibit">{ "requestId":"$context.extendedRequestId", "status":"$context.status",
  "integrationStatus":"$context.integration.status",
  "errorType":"$context.error.responseType", "errorMessage":"$context.error.message",
  "integrationLatency":"$context.integrationLatency",
  "responseLatency":"$context.responseLatency" }</pre>
        </details>
        <details class="model"><summary>Follow-up 3: "A 500 appears, and the function has no log line for that request. What now?"</summary>
          <p>The function never ran. Check the function's Throttles metric at that minute: a throttled call shows as 500 on a REST API and as 503 on an HTTP API. Check the function's resource-based policy, which must allow API Gateway to invoke it. And read $context.error.responseType: AUTHORIZER_FAILURE (500) means a Lambda authorizer failed, and API_CONFIGURATION_ERROR (500) means the API's setup is wrong.</p>
        </details>
        <p class="small"><b>Key terms:</b> <b>integration</b> (the backend that API Gateway forwards a request to), <b>proxy integration</b> (API Gateway passes the whole request to Lambda, and the function builds the whole response), <b>integration timeout</b> (how long API Gateway waits for the backend), <b>edge-optimized and Regional</b> (an API reached through CloudFront locations, or directly in one Region), <b>access log</b> (one line per request, in a format you choose), <b>gateway response</b> (an error answer that API Gateway makes itself).</p>
        <p class="small muted">Sources: <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-execution-service-limits-table.html" target="_blank" rel="noopener">REST API quotas</a>, <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-quotas.html" target="_blank" rel="noopener">HTTP API quotas</a>, <a href="https://repost.aws/knowledge-center/malformed-502-api-gateway" target="_blank" rel="noopener">malformed 502 (AWS Knowledge Center)</a>, <a href="https://docs.aws.amazon.com/lambda/latest/dg/services-apigateway-errors.html" target="_blank" rel="noopener">Lambda errors through API Gateway</a>, <a href="https://repost.aws/knowledge-center/api-gateway-troubleshoot-throttle-error" target="_blank" rel="noopener">500 and 503 errors from Lambda (AWS Knowledge Center)</a>, <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-variables-for-access-logging.html" target="_blank" rel="noopener">access log variables</a>, <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/supported-gateway-response-types.html" target="_blank" rel="noopener">gateway response types</a>.</p>
      </div>

      <div class="card" data-imp="more">
        <h3>403 Missing Authentication Token with no authentication <span class="tier tier-more">More important</span></h3>
        <div class="callout">
          <span class="label">Say it in 60 seconds</span>
          <p><b>"A REST API returns 403 with the message Missing Authentication Token, but the API has no authentication. Why?"</b></p>
          <p>"The message is misleading. API Gateway returns this gateway response, MISSING_AUTHENTICATION_TOKEN, when a method that uses IAM authorization gets an unsigned request. But it returns the same 403 when the client calls a method or resource that doesn't exist. So I first compare the URL with the API's resources. The usual causes: a typo in the path, a missing stage name in the URL, or a GET sent where only POST exists. Another common one: the method was added in the console, but the API was never deployed to that stage again, so the stage still runs the old version. If the method really uses IAM authorization, the client must sign the request with Signature Version 4. To stop guessing, I read $context.error.responseType in the access log. It names the exact gateway response, and the different 403s are easy to tell apart there."</p>
        </div>
        <details class="model"><summary>Follow-up 1: "How do you tell the different 403s apart?"</summary>
          <p>By the gateway response type. MISSING_AUTHENTICATION_TOKEN: unsigned, or no such method or resource. ACCESS_DENIED: an authorizer or a policy said no. INVALID_API_KEY, EXPIRED_TOKEN, INVALID_SIGNATURE and WAF_FILTERED name themselves. All are 403. UNAUTHORIZED is the 401 a custom authorizer gives when it can't authenticate the caller. An HTTP API answers a request that matches no route with {"message":"Not Found"} instead.</p>
        </details>
        <details class="model"><summary>Follow-up 2: "The API is private. It works from one VPC and gives 403 from another. What do you check?"</summary>
          <p>A private REST API needs a resource policy that allows the VPC or the VPC endpoint the call comes through. The VPC endpoint can also have its own endpoint policy that limits what it may reach. Check both, and check that the second VPC really sends the call through an interface endpoint for API Gateway.</p>
        </details>
        <p class="small"><b>Key terms:</b> <b>resource and method</b> (a path such as /orders and a verb such as GET on it), <b>stage</b> (a named deployment such as prod, part of the URL), <b>deployment</b> (a snapshot of the API that a stage serves), <b>Signature Version 4</b> (the AWS way of signing a request with credentials), <b>private API</b> (an API reachable only through VPC endpoints).</p>
        <p class="small muted">Sources: <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/supported-gateway-response-types.html" target="_blank" rel="noopener">gateway response types</a>, <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-variables-for-access-logging.html" target="_blank" rel="noopener">access log variables</a>, <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-private-api-create.html" target="_blank" rel="noopener">private APIs</a>, <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-routes.html" target="_blank" rel="noopener">HTTP API routes</a>.</p>
      </div>

      <div class="card" data-imp="more">
        <h3>429 at peak hours <span class="tier tier-more">More important</span></h3>
        <div class="callout">
          <span class="label">Say it in 60 seconds</span>
          <p><b>"Clients get 429 Too Many Requests at peak hours. Where can the limit be?"</b></p>
          <p>"A 429 comes from API Gateway's own throttling, which works at several levels, and the tightest one wins. At the account level, each Region allows a steady rate, 10,000 requests per second in most Regions, with a burst of 5,000; a few Regions have lower defaults. The rate can be raised with a quota request, but the customer can't change the burst. Below that, a stage, or a single method, can have its own lower limits. And if the client sends an API key that belongs to a usage plan, the plan has its own rate and burst, and may also have a quota per day, week or month. The gateway response type tells them apart: THROTTLED for a rate limit, QUOTA_EXCEEDED for a used-up quota. Both are 429. I ask for the time, the stage and the API key, compare the request count per second with each limit, and suggest retries with backoff and jitter."</p>
        </div>
        <details class="model"><summary>Follow-up 1: "The Lambda function behind the API is throttled. Does the client see 429?"</summary>
          <p>No. When Lambda throttles the function, a REST API returns 500 and an HTTP API returns 503. So 500s or 503s at peak, with Throttles rising on the function, point to Lambda concurrency, not to API Gateway limits. The fix is on the Lambda side: reserved concurrency, the account's concurrency limit, or smoother traffic.</p>
        </details>
        <details class="model"><summary>Follow-up 2: "One client uses up the limit for everyone. What do you suggest?"</summary>
          <p>Give each client its own API key in a usage plan, with its own rate, burst and quota, so a heavy client gets 429 without slowing the others. API keys are for metering and throttling: AWS says not to use them for authentication or authorization. Use IAM, a Cognito authorizer or a Lambda authorizer for that.</p>
        </details>
        <p class="small"><b>Key terms:</b> <b>throttling</b> (refusing requests above a set rate), <b>rate</b> (the steady number of requests per second allowed), <b>burst</b> (how many requests may arrive at once above the steady rate), <b>usage plan</b> (limits tied to API keys), <b>quota</b> (a total number of requests per day, week or month), <b>jitter</b> (a random part added to the wait between retries, so clients don't retry at the same moment).</p>
        <p class="small muted">Sources: <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/limits.html" target="_blank" rel="noopener">API Gateway quotas</a>, <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/supported-gateway-response-types.html" target="_blank" rel="noopener">gateway response types</a>, <a href="https://docs.aws.amazon.com/lambda/latest/dg/services-apigateway-errors.html" target="_blank" rel="noopener">Lambda errors through API Gateway</a>, <a href="https://repost.aws/knowledge-center/api-gateway-troubleshoot-throttle-error" target="_blank" rel="noopener">500 and 503 errors from Lambda (AWS Knowledge Center)</a>, <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-api-usage-plans.html" target="_blank" rel="noopener">usage plans and API keys</a>.</p>
      </div>

      <div class="card" data-imp="more">
        <h3>A CORS error in the browser, but Postman works <span class="tier tier-more">More important</span></h3>
        <div class="callout">
          <span class="label">Say it in 60 seconds</span>
          <p><b>"The browser console shows a CORS error, but the same call works in Postman. Why?"</b></p>
          <p>"CORS is a browser rule, and Postman and curl don't apply it. When a page calls another origin, the browser checks the Access-Control-Allow-Origin header on the answer. For calls with custom headers or some methods, it first sends a preflight OPTIONS request and checks that answer too. In API Gateway there are two common causes. First, with a proxy integration, API Gateway doesn't add the headers: the backend must return them on every answer, including its errors. Second, when API Gateway itself answers with an error, such as a 403 or a 504, that answer has no CORS headers unless you add them to the DEFAULT_4XX and DEFAULT_5XX gateway responses. Then the browser reports a CORS error that hides the real 403 or 504. So I open the Network tab, find the failed request, and read its real status code before I touch any CORS setting."</p>
        </div>
        <details class="model"><summary>Follow-up 1: "It's an HTTP API. CORS is set in the API, and the function also returns CORS headers. The function's headers are ignored. Why?"</summary>
          <p>When CORS is configured on an HTTP API, API Gateway ignores the CORS headers that the backend returns and uses its own configuration. Choose one place. If the API's CORS settings are used, change them there.</p>
        </details>
        <details class="model"><summary>Follow-up 2: "The page sends a cookie, and the browser blocks the answer even though Access-Control-Allow-Origin is *. Why?"</summary>
          <p>To send cookies to another origin, the fetch call needs credentials: "include", and the server must answer with Access-Control-Allow-Credentials: true. With credentials, the server must not use the * wildcard for Access-Control-Allow-Origin; it must name the origin, such as https://app.example.com.</p>
        </details>
        <p class="small"><b>Key terms:</b> <b>origin</b> (scheme, host and port together, such as https://app.example.com), <b>CORS</b> (cross-origin resource sharing: headers by which a server allows pages from other origins to read its answers), <b>preflight</b> (the OPTIONS request a browser sends before some cross-origin calls), <b>credentials</b> (cookies or an Authorization header sent with a request).</p>
        <p class="small muted">Sources: <a href="https://repost.aws/knowledge-center/api-gateway-cors-errors" target="_blank" rel="noopener">CORS errors in API Gateway (AWS Knowledge Center)</a>, <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/how-to-cors.html" target="_blank" rel="noopener">CORS for REST APIs</a>, <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-cors.html" target="_blank" rel="noopener">CORS for HTTP APIs</a>, <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS" target="_blank" rel="noopener">MDN: CORS</a>, <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Access-Control-Allow-Credentials" target="_blank" rel="noopener">MDN: Access-Control-Allow-Credentials</a>.</p>
      </div>
`
  },
  {
    id: "sup-ch-apifault",
    title: "Follow-up chains: an API call fails or is slow",
    roles: ["support"],
    topics: ["web"],
    order: 82,
    from: "support-chains-web:sup-ch-apifault",
    sub: "Five opening questions: one call works and another fails, 200 with nothing done, a slow API, random 502s behind a load balancer, and S3 503 Slow Down.",
    when: "About 25 minutes, out loud",
    tag: '<span class="tag src-amazon">Verified</span>',
    sources: 15,
    drill: true,
    html: `
      <div class="card">
        <div class="callout">
          <span class="label">In one minute</span>
          <ul>
            <li>Get one failing call and one working call, each with its time, request ID and full request. Compare them one field at a time.</li>
            <li>"It works for me and fails for the customer" usually means a different account, Region, stage, endpoint, credentials or input, not a random bug.</li>
            <li>For slowness, split the time: DNS, TCP connect, TLS, waiting for the first byte, then the download. curl -w prints each one.</li>
            <li>Behind a load balancer, HTTPCode_ELB_5XX_Count counts errors the load balancer made, and HTTPCode_Target_5XX_Count counts errors the application made.</li>
            <li>A 200 only means one layer said yes. Check that the work was really done, and done in the place you are looking.</li>
          </ul>
        </div>
        <p class="small"><b>Read first:</b> <a href="interview.html?guide=web&amp;role=support#t-api-compare">One call works, another fails: compare them</a>, <a href="interview.html?guide=web&amp;role=support#t-web-200">The API says success, but nothing happened</a>, <a href="interview.html?guide=web&amp;role=support#t-api-slow">A slow API: find where the time goes</a>, <a href="interview.html?guide=web&amp;role=support#t-alb">Load balancer errors: 502, 503 and 504</a>, <a href="interview.html?guide=web&amp;role=support#t-sdk-retry">SDK retries, backoff and jitter</a>.</p>
      </div>

      <div class="card" data-imp="more">
        <h3>It works from the laptop and fails from the server <span class="tier tier-more">More important</span></h3>
        <div class="callout">
          <span class="label">Say it in 60 seconds</span>
          <p><b>"An API call works from the customer's laptop but fails from their server. How do you debug it?"</b></p>
          <p>"I make the two calls comparable. I ask for the exact request from both places: the method, the full URL, the headers, the body, and the time and request ID of each. From a browser, the Network tab can copy a request as a curl command or save a HAR file. Then I compare one field at a time. Often the difference is the credentials: the laptop uses a person's profile, and the server uses a role with fewer permissions. Or it's the network: the server is in a private subnet with no route out, or a proxy or firewall changes or blocks the request. Or it's the input: a header, the content type or the character encoding differs. On the AWS side, API Gateway access logs can record $context.identity.sourceIp, so I can see which calls really arrived. If the failing call never shows up there, the problem is before AWS: DNS, routing or a firewall."</p>
        </div>
        <details class="model"><summary>Follow-up 1: "The customer sends you a HAR file. What do you watch out for?"</summary>
          <p>A HAR file records whole requests and answers, including cookies, Authorization headers and tokens. Ask the customer to remove those, or to sign out and end the session after recording. Keep the file only in the case. In it, read the failing call's status, its timing and its request headers next to a working call.</p>
        </details>
        <details class="model"><summary>Follow-up 2: "The failing call never reaches the access log. What is the next layer down?"</summary>
          <p>Run the call from the server itself with curl -v. It shows the address that DNS returned, whether the TCP connection opened, the TLS handshake and the certificate, and then the status line. A name that doesn't resolve points to DNS. A connection that times out points to the route table, a NAT gateway, a security group or a network ACL. A certificate error points to a proxy that inspects traffic, or a wrong host name.</p>
          <pre class="exhibit">curl -v https://abc123.execute-api.us-east-1.amazonaws.com/prod/orders</pre>
        </details>
        <p class="small"><b>Key terms:</b> <b>HAR file</b> (a browser's recording of every request and answer on a page), <b>request ID</b> (the ID AWS gives each call, to find it in logs), <b>source IP</b> (the address the call came from, as AWS sees it), <b>private subnet</b> (a subnet with no direct route to the internet), <b>egress</b> (traffic going out).</p>
        <p class="small muted">Sources: <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-variables-for-access-logging.html" target="_blank" rel="noopener">access log variables</a>, <a href="https://curl.se/docs/manpage.html" target="_blank" rel="noopener">curl manual</a>.</p>
      </div>

      <div class="card" data-imp="more">
        <h3>200, but no resource, while your own test works <span class="tier tier-more">More important</span></h3>
        <div class="callout">
          <span class="label">Say it in 60 seconds</span>
          <p><b>"The API returns 200, but the record isn't there. Your own test works. What do you check?"</b></p>
          <p>"A 200 only means one layer said yes, so I check four things. First, did the work really succeed? With a non-proxy Lambda integration in a REST API, a function error comes back as 200 OK by default, unless an integration response maps it to another status. So the body may hold errorMessage while the status is 200. Second, are we looking in the same place? My test and the customer's call can use a different account, Region, stage, table or bucket, so I compare full ARNs, not names. Third, is it timing? A DynamoDB read is eventually consistent by default, so a read right after a write can miss the new item; ConsistentRead=true fixes that for the base table. S3, by contrast, gives strong read-after-write consistency. Fourth, was the work only queued? An asynchronous call returns success before the function even runs, so the failure is in the function's logs."</p>
        </div>
        <details class="model"><summary>Follow-up 1: "How do you map a Lambda error to a real status code in a non-proxy integration?"</summary>
          <p>Add an integration response with a selection pattern. API Gateway matches the pattern against the errorMessage of the Lambda error, for example a pattern such as .*not found.* mapped to 404. Or switch to a proxy integration, where the function sets statusCode itself.</p>
        </details>
        <details class="model"><summary>Follow-up 2: "The read goes through a global secondary index and still misses new items. Does ConsistentRead help?"</summary>
          <p>No. Reads from a global secondary index are never strongly consistent, and neither are reads from a stream. Read the base table by its key when the caller needs the newest data, or let the client wait and try again.</p>
        </details>
        <details class="model"><summary>Follow-up 3: "How do you prove the call went to another account or Region?"</summary>
          <p>Run aws sts get-caller-identity in both places. It needs no permissions and returns Account, Arn and UserId. Then compare the Region in each SDK configuration and the resource ARN in the logs. CloudTrail also records each call with its account and Region.</p>
        </details>
        <p class="small"><b>Key terms:</b> <b>non-proxy integration</b> (API Gateway maps the request and the answer through templates and integration responses), <b>selection pattern</b> (a pattern that picks which integration response applies), <b>eventual consistency</b> (a read may briefly return older data), <b>ARN</b> (the full name of an AWS resource, with its account and Region), <b>global secondary index</b> (a second copy of a table's data, sorted by another key).</p>
        <p class="small muted">Sources: <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/handle-errors-in-lambda-integration.html" target="_blank" rel="noopener">Lambda errors in a non-proxy integration</a>, <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.ReadConsistency.html" target="_blank" rel="noopener">DynamoDB read consistency</a>, <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html#ConsistencyModel" target="_blank" rel="noopener">S3 consistency</a>, <a href="https://docs.aws.amazon.com/STS/latest/APIReference/API_GetCallerIdentity.html" target="_blank" rel="noopener">GetCallerIdentity</a>.</p>
      </div>

      <div class="card" data-imp="more">
        <h3>A slow API: where do the seconds go? <span class="tier tier-more">More important</span></h3>
        <div class="callout">
          <span class="label">Say it in 60 seconds</span>
          <p><b>"An API takes about 5 seconds per call. How do you find where the time goes?"</b></p>
          <p>"I split the time into parts before I guess. From the client, curl -w prints the time for each step: time_namelookup for DNS, time_connect for the TCP connection, time_appconnect for the TLS handshake, time_starttransfer for the first byte, and time_total. If most of the time comes before the first byte, the server side is slow; if it's in DNS or the connection, the network or the resolver is. On the AWS side, API Gateway's access log can record two numbers: $context.responseLatency, the whole time, and $context.integrationLatency, the time the backend took. If they are close, the backend is slow. Inside a Lambda function, the REPORT line shows Duration and Init Duration, and X-Ray shows each downstream call as its own part, such as a DynamoDB query. I also ask whether every call is slow or only some, because a slow few often means cold starts or retries."</p>
        </div>
        <details class="model"><summary>Follow-up 1: "Show me the curl command, and how you read it."</summary>
          <p>Each value is in seconds from the start of the request, so subtract to get one step. The TLS time, for example, is time_appconnect minus time_connect, and the server's own time is roughly time_starttransfer minus time_appconnect.</p>
          <pre class="exhibit">curl -s -o /dev/null -w "dns %{time_namelookup}\nconnect %{time_connect}\ntls %{time_appconnect}\nfirst byte %{time_starttransfer}\ntotal %{time_total}\n" https://api.example.com/items</pre>
        </details>
        <details class="model"><summary>Follow-up 2: "How do you find the slowest calls in the Lambda logs?"</summary>
          <p>Sort REPORT lines by billed duration. Then take one request ID and read only its own log lines, or open its trace through the @xrayTraceId field.</p>
          <pre class="exhibit">filter @type = "REPORT"
| fields @requestId, @billedDuration
| sort by @billedDuration desc
| limit 100</pre>
        </details>
        <details class="model"><summary>Follow-up 3: "X-Ray shows nothing for the slow calls you care about. Why?"</summary>
          <p>X-Ray samples. By default it traces 1 request per second plus 5 percent of the rest, so a rare slow call may never be traced. Active tracing must also be on, and the code must instrument its AWS SDK and HTTP clients, or the downstream calls don't appear as subsegments. Use the logs to count; use X-Ray to explain one call.</p>
        </details>
        <p class="small"><b>Key terms:</b> <b>time to first byte</b> (from sending the request until the first byte of the answer arrives), <b>integration latency</b> (the time API Gateway waited for the backend), <b>trace</b> (the record of one request across services), <b>subsegment</b> (one timed part of a trace, such as one call to DynamoDB), <b>sampling</b> (tracing only some of the requests).</p>
        <p class="small muted">Sources: <a href="https://curl.se/docs/manpage.html" target="_blank" rel="noopener">curl manual (-w variables)</a>, <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-variables-for-access-logging.html" target="_blank" rel="noopener">access log variables</a>, <a href="https://docs.aws.amazon.com/lambda/latest/dg/services-xray.html" target="_blank" rel="noopener">Lambda and X-Ray</a>, <a href="https://docs.aws.amazon.com/lambda/latest/dg/monitoring-cloudwatchlogs-view.html" target="_blank" rel="noopener">Logs Insights queries</a>.</p>
      </div>

      <div class="card" data-imp="more">
        <h3>Random 502s behind a load balancer <span class="tier tier-more">More important</span></h3>
        <div class="callout">
          <span class="label">Say it in 60 seconds</span>
          <p><b>"A web app behind an Application Load Balancer returns 502 now and then. How do you find the cause?"</b></p>
          <p>"First I find out who made the error. CloudWatch has two metrics: HTTPCode_ELB_5XX_Count counts errors the load balancer created, and HTTPCode_Target_5XX_Count counts errors the application returned. For a 502 made by the load balancer, the access logs help. Each line has elb_status_code and target_status_code, and a dash as target_status_code means the target sent no answer at all. A common cause of a random 502 is keep-alive: the target closes an idle connection at the moment the load balancer sends a new request on it. The fix is to make the app's keep-alive timeout longer than the load balancer's idle timeout, which is 60 seconds by default. Other causes the AWS documentation lists: a malformed answer or invalid headers from the target, and a Lambda target that errored, was throttled or timed out. I line up the 502 times with deployments and target health."</p>
        </div>
        <details class="model"><summary>Follow-up 1: "The 502s line up with deployments. Why, and what is the fix?"</summary>
          <p>During a deployment, old targets are removed and new ones are added. If the app stops before its open requests finish, the load balancer sees the connection close with a request still waiting, which is a 502. Let the app finish open requests when it is told to stop, give deregistration enough time, and use a health check that tests a real path, so new targets get traffic only when they are ready.</p>
        </details>
        <details class="model"><summary>Follow-up 2: "The metric is HTTPCode_Target_5XX_Count, not the ELB one. Now what?"</summary>
          <p>The application itself returned the error, and the load balancer only passed it on. Go to the app's own logs for the same minute, and check its dependencies: the database, other APIs, memory and CPU. The load balancer settings are not the cause.</p>
        </details>
        <p class="small"><b>Key terms:</b> <b>target</b> (an instance, container, IP address or Lambda function behind the load balancer), <b>keep-alive</b> (keeping a TCP connection open for more requests), <b>idle timeout</b> (how long the load balancer keeps an unused connection open), <b>deregistration</b> (taking a target out of service), <b>health check</b> (a regular test request that decides if a target gets traffic).</p>
        <p class="small muted">Sources: <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-troubleshooting.html" target="_blank" rel="noopener">ALB troubleshooting</a>, <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-access-logs.html" target="_blank" rel="noopener">ALB access logs</a>, <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/application/edit-load-balancer-attributes.html" target="_blank" rel="noopener">ALB attributes (idle timeout)</a>.</p>
      </div>

      <div class="card" data-imp="less">
        <h3>S3 answers 503 Slow Down <span class="tier tier-less">Less important</span></h3>
        <div class="callout">
          <span class="label">Say it in about 90 seconds</span>
          <p><b>"A batch job writes thousands of files per second to one S3 bucket, and some requests fail with 503 Slow Down. What causes it, and what do you tell the customer?"</b></p>
          <p>"Slow Down is S3 saying the request rate is too high for now. S3 limits the rate per prefix, the first part of the object key, such as logs/2026/12/23/. Each partitioned prefix supports at least 3,500 PUT, COPY, POST or DELETE requests per second, and 11,000 GET or HEAD requests per second. When traffic to a prefix rises above what it has been, S3 scales up automatically, but gradually, and it can answer 503 while it does. So the errors come in bursts, often when a big job starts. My advice has three parts. First, retry with exponential backoff; the AWS SDKs do this automatically, so check that nobody turned retries off. Second, spread the keys across more prefixes, for example with a short hash or a shard number near the start of the key, so the load splits. Third, ramp the job up instead of starting at full speed."</p>
        </div>
        <details class="model"><summary>Follow-up 1: "How do you prove it's Slow Down, and see where it happens?"</summary>
          <p>The SDK error has the code SlowDown and HTTP status 503. S3 server access logs have an Error Code field and an HTTP status field for each request, so you can count SlowDown errors per key prefix and per minute. CloudWatch request metrics, such as 5xxErrors, also show 5xx answers for the bucket.</p>
        </details>
        <details class="model"><summary>Follow-up 2: "The customer already names keys by date, logs/2026/12/23/... Is that enough?"</summary>
          <p>No. All of today's writes still go to one prefix, so the hot spot moves each day but never splits. Put a value with many choices early in the key, such as a hash of the file name. Because the limit is per prefix, ten prefixes that share the load evenly can carry about ten times the rate.</p>
        </details>
        <details class="model"><summary>Follow-up 3: "Is 503 Slow Down the same as DynamoDB throttling?"</summary>
          <p>The idea is the same: one key range gets more than its share, and the fix is to spread the keys and retry with backoff. The names differ. S3 answers SlowDown with 503. DynamoDB answers ProvisionedThroughputExceededException or ThrottlingException, with a throttling reason. See the chain <b>Throttling with capacity left</b> in <a href="guide.html#sup-ch-dynamo">Follow-up chains: DynamoDB</a>.</p>
        </details>
        <p class="small"><b>Key terms:</b> <b>key</b> (the full name of an S3 object), <b>prefix</b> (the first part of a key, often written like a folder path), <b>request rate</b> (requests per second), <b>exponential backoff</b> (waiting longer after each failed try, such as 1, 2, then 4 seconds), <b>server access log</b> (a log of every request to a bucket, written to another bucket).</p>
        <p class="small muted">Sources: <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/optimizing-performance.html" target="_blank" rel="noopener">S3 performance and request rates</a>, <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/optimizing-performance-design-patterns.html" target="_blank" rel="noopener">S3 performance design patterns</a>, <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/LogFormat.html" target="_blank" rel="noopener">S3 server access log format</a>, <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/metrics-dimensions.html" target="_blank" rel="noopener">S3 CloudWatch metrics</a>.</p>
      </div>
`
  },
  {
    id: "sup-ch-messages",
    title: "Follow-up chains: queues, events and workflows",
    roles: ["support"],
    topics: ["web"],
    order: 83,
    from: "support-chains-web:sup-ch-messages",
    sub: "Four opening questions on SQS, SNS, EventBridge and Step Functions: a message handled twice, a full dead-letter queue, a message that never arrives, and a failed workflow.",
    when: "About 20 minutes, out loud",
    tag: '<span class="tag src-amazon">Verified</span>',
    sources: 21,
    drill: true,
    html: `
      <div class="card">
        <div class="callout">
          <span class="label">In one minute</span>
          <ul>
            <li>A message can be handled twice in normal operation, so the consumer must be idempotent: running it twice has the same effect as once.</li>
            <li>Set the visibility timeout to at least 6 times the function timeout, and give the queue a dead-letter queue with maxReceiveCount of at least 5.</li>
            <li>A full dead-letter queue is a symptom. Find and fix the cause before you move the messages back.</li>
            <li>When a message or event "disappears" between two services, check the receiver's permissions first: the queue policy, the KMS key policy, or the Lambda function's resource policy.</li>
          </ul>
        </div>
        <p class="small"><b>Read first:</b> <a href="interview.html?guide=web&amp;role=support#t-sqs">SQS: queues between parts of an app</a>, <a href="interview.html?guide=web&amp;role=support#t-sns">SNS: one message, many receivers</a>, <a href="interview.html?guide=web&amp;role=support#t-events">EventBridge, and choosing between SNS, SQS and Step Functions</a>, <a href="interview.html?guide=web&amp;role=support#t-sfn">Step Functions: one process, many steps</a>. The Lambda side of an SQS trigger is in the chain <b>One bad SQS message makes good ones repeat</b> in <a href="guide.html#sup-ch-lambda">Follow-up chains: Lambda</a>.</p>
      </div>

      <div class="card" data-imp="more">
        <h3>Customers charged twice <span class="tier tier-more">More important</span></h3>
        <div class="callout">
          <span class="label">Say it in 60 seconds</span>
          <p><b>"Orders are sometimes charged twice. The system uses SQS and Lambda. Why, and how do you stop it?"</b></p>
          <p>"There are normal ways for a message to be handled twice. A standard SQS queue delivers at least once, so a rare copy can arrive. If the function is still working when the visibility timeout ends, the message becomes visible again and a second copy of the function takes it. And if the function fails partway through a batch, the whole batch comes back. So I check three things. The visibility timeout should be at least six times the function timeout. Partial batch responses should be on, so good messages aren't repeated. And most important, the consumer must be idempotent. A common way is a conditional write: store the order ID in DynamoDB with the condition attribute_not_exists. If the write fails with ConditionalCheckFailedException, the order was already handled, so the code skips it. Powertools for AWS Lambda has an idempotency utility that does this, with DynamoDB to store the records."</p>
        </div>
        <details class="model"><summary>Follow-up 1: "Would a FIFO queue solve it?"</summary>
          <p>Only part of it. A FIFO queue drops copies that the producer sends with the same deduplication ID within a 5-minute interval: the copy is acknowledged but not delivered. With content-based deduplication, the ID is a SHA-256 hash of the body only, not the attributes, so two bodies that differ by a timestamp are not copies. And a FIFO message still comes back if the consumer doesn't delete it before the visibility timeout ends. The consumer still needs to be idempotent.</p>
        </details>
        <details class="model"><summary>Follow-up 2: "The work takes longer on some days. How do you keep the visibility timeout right?"</summary>
          <p>For a Lambda trigger, set it to at least six times the function timeout, plus MaximumBatchingWindowInSeconds if that is above 0. A worker outside Lambda can extend one message's timeout while it works, with ChangeMessageVisibility, up to 12 hours from the first receipt.</p>
        </details>
        <p class="small"><b>Key terms:</b> <b>at-least-once delivery</b> (every message arrives, and a few may arrive twice), <b>visibility timeout</b> (how long a received message stays hidden from other consumers), <b>idempotent</b> (safe to run twice), <b>conditional write</b> (a write that DynamoDB does only if a condition on the item is true), <b>deduplication ID</b> (the value a FIFO queue uses to spot a copy).</p>
        <p class="small muted">Sources: <a href="https://docs.aws.amazon.com/lambda/latest/dg/services-sqs-configure.html" target="_blank" rel="noopener">SQS trigger settings</a>, <a href="https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-visibility-timeout.html" target="_blank" rel="noopener">visibility timeout</a>, <a href="https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/FIFO-queues-exactly-once-processing.html" target="_blank" rel="noopener">FIFO exactly-once processing</a>, <a href="https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/using-messagededuplicationid-property.html" target="_blank" rel="noopener">deduplication ID</a>, <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.ConditionExpressions.html" target="_blank" rel="noopener">condition expressions</a>, <a href="https://docs.aws.amazon.com/powertools/python/latest/utilities/idempotency/" target="_blank" rel="noopener">Powertools idempotency</a>.</p>
      </div>

      <div class="card" data-imp="more">
        <h3>Messages pile up in a dead-letter queue <span class="tier tier-more">More important</span></h3>
        <div class="callout">
          <span class="label">Say it in 60 seconds</span>
          <p><b>"Messages pile up in a dead-letter queue. What do you do?"</b></p>
          <p>"A message moves to the dead-letter queue after it was received maxReceiveCount times without being deleted. So the dead-letter queue is a symptom: the consumer failed on those messages again and again. First I read a few of them to find what they have in common, such as a missing field or a bad character, and I read the consumer's logs at the times they failed. I fix the cause before moving anything back. Then I redrive: the console, or the StartMessageMoveTask API, moves the messages back to the source queue, or to another queue of the same type, at a speed I can limit. I also set an alarm on ApproximateNumberOfMessagesVisible for the dead-letter queue, so next time someone knows within minutes. One trap: for a standard queue, a message's retention counts from when it was first sent, not from when it reached the dead-letter queue, so old messages can expire soon after they arrive there."</p>
        </div>
        <details class="model"><summary>Follow-up 1: "How do you redrive without flooding the consumer again?"</summary>
          <p>StartMessageMoveTask takes SourceArn (the dead-letter queue), an optional DestinationArn (if blank, each message goes back to its original source queue), and MaxNumberOfMessagesPerSecond, up to 500. Start slowly and watch the consumer's errors. A FIFO dead-letter queue can only redrive to a FIFO queue.</p>
          <pre class="exhibit">aws sqs start-message-move-task \
    --source-arn arn:aws:sqs:us-east-1:111122223333:orders-dlq \
    --max-number-of-messages-per-second 10</pre>
        </details>
        <details class="model"><summary>Follow-up 2: "Nothing reaches the dead-letter queue, but one FIFO message group is stuck. Why?"</summary>
          <p>In a FIFO queue, while one message of a group is in flight, or keeps coming back, no more messages from that group are returned until it is deleted or becomes visible again. One bad message holds up its group until it reaches maxReceiveCount. Look for one message ID that fails again and again, and watch ApproximateAgeOfOldestMessage.</p>
        </details>
        <p class="small"><b>Key terms:</b> <b>dead-letter queue</b> (a queue for messages that failed too many times), <b>maxReceiveCount</b> (the number of receives before a message moves there), <b>redrive</b> (moving messages back to be processed again), <b>retention period</b> (how long SQS keeps a message before deleting it), <b>message group</b> (in a FIFO queue, the set of messages kept in strict order).</p>
        <p class="small muted">Sources: <a href="https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-dead-letter-queues.html" target="_blank" rel="noopener">dead-letter queues</a>, <a href="https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-configure-dead-letter-queue-redrive.html" target="_blank" rel="noopener">redrive</a>, <a href="https://docs.aws.amazon.com/AWSSimpleQueueService/latest/APIReference/API_StartMessageMoveTask.html" target="_blank" rel="noopener">StartMessageMoveTask</a>, <a href="https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/FIFO-queues-understanding-logic.html" target="_blank" rel="noopener">FIFO delivery logic</a>, <a href="https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-available-cloudwatch-metrics.html" target="_blank" rel="noopener">SQS metrics</a>.</p>
      </div>

      <div class="card" data-imp="less">
        <h3>A message or event that never arrives <span class="tier tier-less">Less important</span></h3>
        <div class="callout">
          <span class="label">Say it in 60 seconds</span>
          <p><b>"An SNS topic should send messages to an SQS queue, but the queue gets nothing. What do you check?"</b></p>
          <p>"I follow the message from the topic to the queue and check each gate. First the subscription: does it exist, is it confirmed, and does it point to the right queue ARN? Second the queue policy: it must allow the principal sns.amazonaws.com to call sqs:SendMessage, with a condition such as aws:SourceArn set to the topic's ARN. Without that, SNS can't write to the queue. Third encryption: if the queue is encrypted with KMS, it must use a customer managed key whose key policy lets SNS use kms:Decrypt and kms:GenerateDataKey. Fourth the filter policy: if the subscription has one, messages that don't match are dropped on purpose, and the metric NumberOfNotificationsFilteredOut counts them. A filter checks message attributes by default. If the publisher puts the field in the message body instead, set FilterPolicyScope to MessageBody. I test each gate with one message I publish myself."</p>
        </div>
        <details class="model"><summary>Follow-up 1: "Now it's an EventBridge rule that should start a Lambda function, and nothing happens. Where do you look?"</summary>
          <p>Test the event pattern against a real event with the TestEventPattern API. Then read the rule's metrics in order: MatchedEvents and TriggeredRules (the rule matched), Invocations (it tried the target), FailedInvocations (the call failed). A common failure is the function's resource policy, which must allow the principal events.amazonaws.com. Give the target a dead-letter queue, and InvocationsSentToDlq counts what went there.</p>
          <pre class="exhibit">aws events test-event-pattern --event-pattern file://pattern.json --event file://event.json</pre>
        </details>
        <details class="model"><summary>Follow-up 2: "The rule should match S3 uploads, and MatchedEvents stays at 0. Why?"</summary>
          <p>S3 sends events to EventBridge only after you turn on EventBridge notifications for that bucket. Until then there is nothing to match, however good the pattern is.</p>
        </details>
        <p class="small"><b>Key terms:</b> <b>subscription</b> (the link from an SNS topic to one receiver), <b>queue policy</b> (the resource policy that says who may send to a queue), <b>aws:SourceArn</b> (a condition that limits access to calls made for one resource), <b>customer managed key</b> (a KMS key you create and whose policy you control), <b>filter policy</b> (rules that decide which messages a subscription gets), <b>event pattern</b> (the rule's description of which events it matches).</p>
        <p class="small muted">Sources: <a href="https://docs.aws.amazon.com/sns/latest/dg/subscribe-sqs-queue-to-sns-topic.html" target="_blank" rel="noopener">SNS to SQS</a>, <a href="https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-key-management.html" target="_blank" rel="noopener">SQS encryption keys</a>, <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-message-filtering-scope.html" target="_blank" rel="noopener">filter policy scope</a>, <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-monitoring-using-cloudwatch.html" target="_blank" rel="noopener">SNS metrics</a>, <a href="https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-troubleshooting.html" target="_blank" rel="noopener">EventBridge troubleshooting</a>, <a href="https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-monitoring.html" target="_blank" rel="noopener">EventBridge metrics</a>, <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/EventBridge.html" target="_blank" rel="noopener">S3 and EventBridge</a>.</p>
      </div>

      <div class="card" data-imp="less">
        <h3>A Step Functions execution failed <span class="tier tier-less">Less important</span></h3>
        <div class="callout">
          <span class="label">Say it in 60 seconds</span>
          <p><b>"A Step Functions execution failed. How do you find the cause, and how do you recover?"</b></p>
          <p>"I open the execution in the console and read its event history. It shows each state that ran, with its input and output, and the first failed event with an error name and a cause. The error name sorts the problem. States.Timeout means the state ran longer than its timeout. States.Permissions means the task didn't have enough privileges to run. States.TaskFailed means the task itself failed, and the cause holds the details. Then I look at the Retry and Catch rules on that state. Retry runs the task again: by default it waits 1 second, tries up to 3 times, and doubles the wait each time. Catch sends the error to a fallback state, and ResultPath can keep the original input next to the error, so the fallback knows what failed. After the cause is fixed, a Standard workflow can be redriven within 14 days, so only the failed part runs again."</p>
        </div>
        <details class="model"><summary>Follow-up 1: "Which Lambda errors should a state machine retry?"</summary>
          <p>AWS recommends a Retry for Lambda service exceptions such as Lambda.ServiceException, which are short-lived problems in the service, with backoff. Don't retry your own validation errors; catch them and send them to a fallback state, because they will fail the same way every time.</p>
        </details>
        <details class="model"><summary>Follow-up 2: "What does redrive do, exactly?"</summary>
          <p>Redrive restarts a Standard workflow execution that didn't succeed, from the step that failed, within 14 days after the execution ended. Steps that already succeeded don't run again. In Map and Parallel states, only the failed parts run again. Express workflows can't be redriven this way.</p>
        </details>
        <p class="small"><b>Key terms:</b> <b>state machine</b> (the workflow definition), <b>execution</b> (one run of it), <b>event history</b> (the list of every step of one execution), <b>Retry and Catch</b> (rules for trying again, and for where to go after an error), <b>BackoffRate</b> (how much the wait grows after each try), <b>redrive</b> (restarting a failed execution from the failed step).</p>
        <p class="small muted">Sources: <a href="https://docs.aws.amazon.com/step-functions/latest/dg/concepts-error-handling.html" target="_blank" rel="noopener">Step Functions error handling</a>, <a href="https://docs.aws.amazon.com/step-functions/latest/dg/redrive-executions.html" target="_blank" rel="noopener">redrive</a>, <a href="https://docs.aws.amazon.com/step-functions/latest/dg/sfn-best-practices.html" target="_blank" rel="noopener">best practices</a>.</p>
      </div>
`
  },
  {
    id: "sup-ch-dynamo",
    title: "Follow-up chains: DynamoDB",
    roles: ["support"],
    topics: ["web"],
    order: 84,
    from: "support-chains-web:sup-ch-dynamo",
    sub: "Two opening questions: throttling while the table has capacity left, and conditional writes and transactions that fail on purpose.",
    when: "About 10 minutes, out loud",
    tag: '<span class="tag src-amazon">Verified</span>',
    sources: 11,
    drill: true,
    html: `
      <div class="card">
        <div class="callout">
          <span class="label">In one minute</span>
          <ul>
            <li>Throttling while the table has capacity left almost always means a hot key: one partition key gets more than its share. One partition serves at most 3,000 read units and 1,000 write units per second.</li>
            <li>The throttling reason, such as TableWriteKeyRangeThroughputExceeded, and CloudWatch Contributor Insights show which key and why.</li>
            <li>ConditionalCheckFailedException is not a fault. It means the write's condition was false, often because another writer got there first.</li>
            <li>Reads are eventually consistent by default.</li>
          </ul>
        </div>
        <p class="small"><b>Read first:</b> <a href="interview.html?guide=web&amp;role=support#t-ddb-keys">DynamoDB keys</a>, <a href="interview.html?guide=web&amp;role=support#t-ddb-throttle">DynamoDB throttling and hot keys</a>, <a href="interview.html?guide=web&amp;role=support#t-code-sql">SQL or NoSQL, and what a transaction is</a>. Streams and a record that blocks them are in the chain <b>One bad record blocks a stream</b> in <a href="guide.html#sup-ch-lambda">Follow-up chains: Lambda</a>.</p>
      </div>

      <div class="card" data-imp="more">
        <h3>Throttling with capacity left <span class="tier tier-more">More important</span></h3>
        <div class="callout">
          <span class="label">Say it in 60 seconds</span>
          <p><b>"DynamoDB throttles writes, but the table's metrics show capacity left. How can that be?"</b></p>
          <p>"A table's capacity is spread across partitions, and each partition can serve at most 3,000 read units and 1,000 write units per second. If most writes go to one partition key, that partition throttles while the table as a whole looks fine. That is a hot key. To prove it, I read the throttling reason. For example, TableWriteKeyRangeThroughputExceeded means one key range was too busy, while TableWriteProvisionedThroughputExceeded means the table's provisioned capacity ran out. Then I turn on CloudWatch Contributor Insights for the table, which lists the most accessed and most throttled keys. The fix is a better key design: a key with many different values, or a suffix that spreads one busy key over several. The AWS SDKs already retry throttled calls with exponential backoff, so a few throttles are normal. A steady stream of them is not, and the app then sees ProvisionedThroughputExceededException or ThrottlingException."</p>
        </div>
        <details class="model"><summary>Follow-up 1: "The table is on-demand. Can it still throttle?"</summary>
          <p>Yes. On-demand mode handles up to double the previous peak at once. If traffic grows past double the peak within 30 minutes, it can throttle. It also throttles at a maximum throughput you set (TableWriteMaxOnDemandThroughputExceeded), at the account limit (TableWriteAccountLimitExceeded), and on hot keys, like any table.</p>
        </details>
        <details class="model"><summary>Follow-up 2: "The table has plenty of write capacity, but writes still throttle. There is a global secondary index. Why?"</summary>
          <p>When a global secondary index can't keep up with the writes copied into it, DynamoDB throttles writes to the base table too. This is called back pressure. Check the index's own throttle metrics and its key. An index keyed on a value with few choices, such as a status field, is a classic hot key.</p>
        </details>
        <p class="small"><b>Key terms:</b> <b>partition</b> (one slice of a table's storage and throughput), <b>partition key</b> (the attribute that decides which partition an item lives in), <b>hot key</b> (a key that gets much more traffic than the others), <b>read and write units</b> (DynamoDB's measures of read and write work), <b>on-demand mode</b> (capacity that follows traffic, paid per request), <b>back pressure</b> (a slow index slowing the table that feeds it).</p>
        <p class="small muted">Sources: <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/TroubleshootingThrottling.html" target="_blank" rel="noopener">throttling troubleshooting</a>, <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Programming.Errors.html" target="_blank" rel="noopener">DynamoDB errors</a>, <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/contributorinsights_HowItWorks.html" target="_blank" rel="noopener">Contributor Insights</a>, <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/on-demand-capacity-mode.html" target="_blank" rel="noopener">on-demand mode</a>, <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/bp-partition-key-design.html" target="_blank" rel="noopener">partition key design</a>, <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/gsi-throttling.html" target="_blank" rel="noopener">GSI throttling</a>.</p>
      </div>

      <div class="card" data-imp="less">
        <h3>A write refused on purpose <span class="tier tier-less">Less important</span></h3>
        <div class="callout">
          <span class="label">Say it in 60 seconds</span>
          <p><b>"The app gets ConditionalCheckFailedException. Is DynamoDB broken?"</b></p>
          <p>"No. That exception means the write had a condition, the condition was false, and DynamoDB refused the write on purpose. The message is 'The conditional request failed'. Apps use conditions for two common reasons. One is to create an item only if it doesn't exist yet, with attribute_not_exists on the key; that is how you stop a duplicate order. The other is optimistic locking: each item has a version number, the app reads it, and the update says 'only if the version is still 3', then sets it to 4. If another writer got there first, the condition fails, and the app should read the item again and retry, not treat it as an outage. To see what the item looks like now, the request can ask for ReturnValuesOnConditionCheckFailure set to ALL_OLD, which returns the current item with the error. One limit: this kind of locking doesn't protect across the Regions of a global table."</p>
        </div>
        <details class="model"><summary>Follow-up 1: "Now TransactWriteItems fails with TransactionCanceledException. How do you read it?"</summary>
          <p>Read CancellationReasons. It has one entry per action, in the same order as the request. The code None means that action had no problem; a code such as ConditionalCheckFailed marks the action that failed. A transaction is all or nothing, so nothing was written. Limits worth knowing: up to 100 actions and 4 MB, and each item costs two underlying reads or writes.</p>
          <pre class="exhibit">TransactionCanceledException
CancellationReasons: [ {Code: None}, {Code: ConditionalCheckFailed}, {Code: None} ]</pre>
        </details>
        <details class="model"><summary>Follow-up 2: "The client timed out and sent the transaction again. Is it applied twice?"</summary>
          <p>Not if both calls use the same ClientRequestToken. For 10 minutes, a repeat call with the same token counts as the same request, so it is applied only once.</p>
        </details>
        <p class="small"><b>Key terms:</b> <b>condition expression</b> (a test on the item that must be true for the write to happen), <b>optimistic locking</b> (no lock is held; a version number catches a second writer), <b>transaction</b> (several writes that all happen or none do), <b>idempotency token</b> (a value that marks a retry as the same request), <b>global table</b> (one table copied across Regions).</p>
        <p class="small muted">Sources: <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/WorkingWithItems.html" target="_blank" rel="noopener">working with items</a>, <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.ConditionExpressions.html" target="_blank" rel="noopener">condition expressions</a>, <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/BestPractices_ImplementingVersionControl.html" target="_blank" rel="noopener">optimistic locking</a>, <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/transaction-apis.html" target="_blank" rel="noopener">transactions</a>, <a href="https://docs.aws.amazon.com/amazondynamodb/latest/APIReference/API_TransactWriteItems.html" target="_blank" rel="noopener">TransactWriteItems</a>.</p>
      </div>
`
  },
  {
    id: "sup-ch-iam-app",
    title: "Follow-up chains: permissions in an app",
    roles: ["support"],
    topics: ["web"],
    order: 85,
    from: "support-chains-web:sup-ch-iam-app",
    sub: "Three opening questions: AccessDenied from the SDK, credentials that come from the wrong place, and access across accounts.",
    when: "About 15 minutes, out loud",
    tag: '<span class="tag src-amazon">Verified</span>',
    sources: 8,
    drill: true,
    html: `
      <div class="card">
        <div class="callout">
          <span class="label">In one minute</span>
          <ul>
            <li>Read the whole AccessDenied message. It names the caller, the action and often the kind of policy that said no, such as "no identity-based policy allows" or "an explicit deny in a service control policy".</li>
            <li>Prove who is calling first, with aws sts get-caller-identity. It needs no permissions.</li>
            <li>The SDK uses the first credentials it finds. An old access key in an environment variable wins over the instance or function role.</li>
            <li>Access across accounts needs a yes on both sides, and a KMS key policy too when the data is encrypted.</li>
          </ul>
        </div>
        <p class="small"><b>Read first:</b> <a href="interview.html?guide=web&amp;role=support#t-iam">AccessDenied in an app (IAM)</a>, <a href="interview.html?guide=web&amp;role=support#t-sdk-creds">SDK credentials and Region</a>, <a href="guide.html#sup-dep-iam">IAM, CloudTrail and CloudWatch in deployments</a>.</p>
      </div>

      <div class="card" data-imp="more">
        <h3>AccessDenied when the app writes to S3 <span class="tier tier-more">More important</span></h3>
        <div class="callout">
          <span class="label">Say it in 60 seconds</span>
          <p><b>"An app gets AccessDenied from S3 when it writes a file. How do you troubleshoot it?"</b></p>
          <p>"I read the whole error message before anything else. It usually names the caller's ARN, the action such as s3:PutObject, the resource, and the kind of policy that blocked it. 'Because no identity-based policy allows the action' means the role simply lacks the permission. 'With an explicit deny in a service control policy' means a rule of the organization said no, and adding a permission to the role won't help. Next I confirm the caller, with aws sts get-caller-identity or the role name in the message, because many cases turn out to be a different role than the customer thinks. Then I check every layer that can say no: the role's own policies, the bucket policy, a permissions boundary, a service control policy, and for an encrypted bucket the KMS key policy. An explicit deny in any of them wins over every allow."</p>
        </div>
        <details class="model"><summary>Follow-up 1: "Some errors come with a long encoded message instead. How do you read it?"</summary>
          <p>Decode it with STS. The caller needs the permission sts:DecodeAuthorizationMessage. The result explains the denial in readable JSON, so you can see why the request was refused.</p>
          <pre class="exhibit">aws sts decode-authorization-message --encoded-message &lt;encoded text&gt;</pre>
        </details>
        <details class="model"><summary>Follow-up 2: "The role clearly allows s3:PutObject, and it still fails. What else?"</summary>
          <p>Something else says no. The bucket policy may deny it, for example with a condition on encryption or on the network path. A service control policy may deny it, or a permissions boundary may leave it out. Or the bucket uses a KMS key whose key policy doesn't let this role use the key. The policy type named in the message tells you which layer to open.</p>
        </details>
        <p class="small"><b>Key terms:</b> <b>identity-based policy</b> (a policy attached to a user or role), <b>resource-based policy</b> (a policy attached to the resource, such as a bucket policy), <b>service control policy</b> (an organization-wide limit on what accounts may do), <b>permissions boundary</b> (the most that a role's own policies can allow), <b>explicit deny</b> (a statement that says Deny, which beats any Allow).</p>
        <p class="small muted">Sources: <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/troubleshoot_access-denied.html" target="_blank" rel="noopener">troubleshoot AccessDenied</a>, <a href="https://docs.aws.amazon.com/STS/latest/APIReference/API_DecodeAuthorizationMessage.html" target="_blank" rel="noopener">DecodeAuthorizationMessage</a>, <a href="https://docs.aws.amazon.com/STS/latest/APIReference/API_GetCallerIdentity.html" target="_blank" rel="noopener">GetCallerIdentity</a>.</p>
      </div>

      <div class="card" data-imp="more">
        <h3>The SDK picked the wrong credentials <span class="tier tier-more">More important</span></h3>
        <div class="callout">
          <span class="label">Say it in 60 seconds</span>
          <p><b>"The same code works in one place, and in another it gets AccessDenied or ExpiredToken. How do the SDK's credentials explain that?"</b></p>
          <p>"The AWS SDK looks for credentials in a fixed order and uses the first it finds. For Python's boto3, the order starts with values passed in the code, then environment variables, then assume-role and web identity settings, IAM Identity Center, the shared credentials file, the config file, and last the container and EC2 instance metadata. So if someone left AWS_ACCESS_KEY_ID in the environment of a server, the SDK uses that old key and never reaches the instance role. That explains 'wrong permissions'. ExpiredToken usually means temporary credentials were copied somewhere by hand, into a file or an environment variable, and nothing refreshes them. Credentials from an instance role are rotated automatically, with new ones available at least five minutes before the old ones expire. So I run get-caller-identity in the same environment, find which source won, and remove the one that was hard-coded."</p>
        </div>
        <details class="model"><summary>Follow-up 1: "Another error says the table doesn't exist, but it's right there in the console. Why?"</summary>
          <p>Usually the SDK uses another Region or another account than the console. DynamoDB returns ResourceNotFoundException when the table doesn't exist where the request went, or is still being created. Check the Region in the client's configuration and the account with get-caller-identity.</p>
        </details>
        <details class="model"><summary>Follow-up 2: "Why not just fix it by putting an access key in the code?"</summary>
          <p>Values passed in the code come first in the search, so they hide every other source and make the next case harder to read. Long-term keys in code are not rotated and tend to end up in Git. Use the role of the instance, container or function instead.</p>
        </details>
        <p class="small"><b>Key terms:</b> <b>credential provider chain</b> (the fixed order in which the SDK looks for credentials), <b>environment variable</b> (a named value set in the process's environment), <b>instance metadata</b> (the local service on EC2 that hands out the role's credentials), <b>temporary credentials</b> (a key, secret and session token that expire), <b>Region</b> (the AWS location a request goes to).</p>
        <p class="small muted">Sources: <a href="https://docs.aws.amazon.com/boto3/latest/guide/credentials.html" target="_blank" rel="noopener">boto3 credentials</a>, <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-metadata-security-credentials.html" target="_blank" rel="noopener">instance role credentials</a>, <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Programming.Errors.html" target="_blank" rel="noopener">DynamoDB errors</a>, <a href="https://docs.aws.amazon.com/STS/latest/APIReference/API_GetCallerIdentity.html" target="_blank" rel="noopener">GetCallerIdentity</a>.</p>
      </div>

      <div class="card" data-imp="more">
        <h3>Reading a bucket in another account <span class="tier tier-more">More important</span></h3>
        <div class="callout">
          <span class="label">Say it in 60 seconds</span>
          <p><b>"An app in account A must read objects from a bucket in account B, and it gets 403. What has to be true?"</b></p>
          <p>"Access across accounts needs a yes on both sides. In account B, the bucket policy must allow account A's role, by its ARN, to call s3:GetObject on the objects. In account A, the role's own IAM policy must also allow s3:GetObject on that bucket. If either side is missing, the call fails. Two more layers often hide the cause. If the objects are encrypted with a KMS key, the key policy in account B must allow account A's role to use the key, and the role needs kms:Decrypt in its own policy too. And object ownership: in a bucket with ACLs on, an object uploaded by another account can belong to the uploader, so the bucket owner can't share it. With the setting Bucket owner enforced, the default for new buckets, the bucket owner owns every object and ACLs no longer apply."</p>
        </div>
        <details class="model"><summary>Follow-up 1: "How do you prove which side is missing?"</summary>
          <p>From account A, confirm the role with get-caller-identity, then try one object with aws s3api head-object. Read the AccessDenied message: when it names the policy type, it tells you whether account A's identity-based policy or account B's resource-based policy is missing the allow.</p>
        </details>
        <details class="model"><summary>Follow-up 2: "Account A wrote objects into account B's bucket, and now account B can't read them. Why?"</summary>
          <p>That is the object ownership problem: with ACLs on, the writer can own the object. Turning on Bucket owner enforced makes the bucket owner own every object in the bucket, including the ones already there, without any other step.</p>
        </details>
        <p class="small"><b>Key terms:</b> <b>bucket policy</b> (the resource policy on an S3 bucket), <b>cross-account access</b> (a principal in one account using a resource in another), <b>KMS key policy</b> (the policy on an encryption key that says who may use it), <b>object ownership</b> (the bucket setting that decides who owns uploaded objects), <b>ACL</b> (access control list, the older S3 way to grant access per object).</p>
        <p class="small muted">Sources: <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/example-walkthroughs-managing-access-example2.html" target="_blank" rel="noopener">cross-account bucket access</a>, <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/about-object-ownership.html" target="_blank" rel="noopener">object ownership</a>, <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/troubleshoot_access-denied.html" target="_blank" rel="noopener">troubleshoot AccessDenied</a>.</p>
      </div>
`
  },
  {
    id: "sup-ch-signin",
    title: "Follow-up chains: sign-in and tokens",
    roles: ["support"],
    topics: ["api"],
    order: 86,
    from: "support-chains-web:sup-ch-signin",
    sub: "Two opening questions: 401 against 403 when a token expires, and Cognito user pools against identity pools.",
    when: "About 10 minutes, out loud",
    tag: '<span class="tag src-amazon">Verified</span>',
    sources: 7,
    drill: true,
    html: `
      <div class="card">
        <div class="callout">
          <span class="label">In one minute</span>
          <ul>
            <li>Authentication asks who you are; authorization asks what you may do. A 401 says the first failed, a 403 says the second.</li>
            <li>Tokens expire on purpose. In Cognito, access and ID tokens can last from 5 minutes to 1 day, and the refresh token gets new ones.</li>
            <li>A Cognito user pool signs users in and gives tokens. An identity pool trades a sign-in for temporary AWS credentials, through an IAM role.</li>
          </ul>
        </div>
        <p class="small"><b>Read first:</b> <a href="interview.html?guide=web&amp;role=support#t-cog-pools">User pools and identity pools</a>, <a href="interview.html?guide=web&amp;role=support#t-cog-tokens">The three tokens</a>, <a href="interview.html?guide=web&amp;role=support#t-cog-login">The login page and common sign-in errors</a>, <a href="interview.html?guide=web&amp;role=support#t-web-jwt">Tokens and JWT</a>, <a href="guide.html#sup-auth">Sign-in and access: API keys, OAuth, OpenID Connect, SAML and SCIM</a>.</p>
      </div>

      <div class="card" data-imp="more">
        <h3>401 after a while, and sometimes 403 <span class="tier tier-more">More important</span></h3>
        <div class="callout">
          <span class="label">Say it in about 90 seconds</span>
          <p><b>"A user is signed in, but after a while the app gets 401, and sometimes 403. What is the difference, and what do you check?"</b></p>
          <p>"401 Unauthorized means the server didn't accept the credentials at all: none were sent, or the token is expired or not valid. The HTTP standard says a 401 must include a WWW-Authenticate header that tells the client how to authenticate. 403 Forbidden means the server accepted who you are, but you may not do this. A 401 that comes 'after a while' makes me think of expiry. In Cognito, access and ID tokens can be set to last between 5 minutes and 1 day, and the app should use the refresh token to get new ones before they expire. So I decode the token, which is a JWT, and read its exp claim, the expiry time. Then I check that the app's refresh code really runs, and that the device's clock is right. A 403, on the other hand, points to the user's groups, scopes or a policy, not to sign-in."</p>
        </div>
        <details class="model"><summary>Follow-up 1: "How long does a refresh token last, and how do you sign a user out everywhere?"</summary>
          <p>A Cognito refresh token lasts 30 days by default, and can be set from 60 minutes to 10 years. RevokeToken revokes one refresh token and the access tokens it produced. GlobalSignOut revokes all of a user's tokens, on every device.</p>
        </details>
        <details class="model"><summary>Follow-up 2: "Behind API Gateway, which gateway responses do you see for these cases?"</summary>
          <p>UNAUTHORIZED, status 401, when the authorizer can't authenticate the caller, for example because the token is missing or expired. ACCESS_DENIED, status 403, when an authorizer or a policy says no. EXPIRED_TOKEN is a 403 too. The access log field $context.error.responseType names which one it was.</p>
        </details>
        <p class="small"><b>Key terms:</b> <b>authentication</b> (proving who you are), <b>authorization</b> (deciding what you may do), <b>JWT</b> (JSON Web Token: a signed token whose middle part is readable JSON), <b>exp claim</b> (the expiry time inside a JWT), <b>refresh token</b> (a long-lived token used only to get new access and ID tokens), <b>WWW-Authenticate</b> (the header that tells a client how to authenticate).</p>
        <p class="small muted">Sources: <a href="https://www.rfc-editor.org/info/rfc9110/#section-15.5.2" target="_blank" rel="noopener">RFC 9110 (401 and 403)</a>, <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/amazon-cognito-user-pools-using-the-access-token.html" target="_blank" rel="noopener">Cognito access token</a>, <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/amazon-cognito-user-pools-using-the-id-token.html" target="_blank" rel="noopener">Cognito ID token</a>, <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/amazon-cognito-user-pools-using-the-refresh-token.html" target="_blank" rel="noopener">Cognito refresh token</a>, <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/token-revocation.html" target="_blank" rel="noopener">token revocation</a>, <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/supported-gateway-response-types.html" target="_blank" rel="noopener">gateway response types</a>.</p>
      </div>

      <div class="card" data-imp="less">
        <h3>User pools and identity pools <span class="tier tier-less">Less important</span></h3>
        <div class="callout">
          <span class="label">Say it in 60 seconds</span>
          <p><b>"What is the difference between a Cognito user pool and an identity pool?"</b></p>
          <p>"A user pool is a user directory. It signs users in, with a password or through another identity provider, and gives the app three tokens: an ID token that describes the user, an access token for calling APIs, and a refresh token to get new ones. An identity pool does something else. It trades a sign-in, from a user pool or another provider, for temporary AWS credentials, and it does that by assuming an IAM role for the user. There is an authenticated role for signed-in users, and there can be an unauthenticated role for guests. So a mobile app that uploads straight to S3 often uses both: the user pool to sign in, and the identity pool to get credentials for S3. If such an upload gets AccessDenied while sign-in works, the user pool is fine. The problem is in the IAM role the identity pool handed out."</p>
        </div>
        <details class="model"><summary>Follow-up 1: "The upload gets AccessDenied. Which role, and what must its trust policy say?"</summary>
          <p>First, which role was used: authenticated or unauthenticated. The role's trust policy must trust cognito-identity.amazonaws.com, with conditions on aud (the identity pool ID) and amr (authenticated or unauthenticated). Then its permissions policy must allow s3:PutObject on the right bucket and path. The app gets the credentials through GetCredentialsForIdentity.</p>
        </details>
        <details class="model"><summary>Follow-up 2: "Should the unauthenticated role be allowed to upload?"</summary>
          <p>Only if the business truly wants guests to upload. Anyone who runs the app can get the unauthenticated role's credentials without signing in, so give that role the least it needs, or turn guest access off.</p>
        </details>
        <p class="small"><b>Key terms:</b> <b>user pool</b> (Cognito's user directory and sign-in service), <b>identity pool</b> (Cognito's service that gives out temporary AWS credentials), <b>trust policy</b> (the part of a role that says who may assume it), <b>aud and amr</b> (token fields for the identity pool ID and the kind of sign-in), <b>temporary credentials</b> (AWS keys that expire on their own).</p>
        <p class="small muted">Sources: <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/iam-roles.html#role-trust-and-permissions" target="_blank" rel="noopener">identity pool role trust and permissions</a>, <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/amazon-cognito-user-pools-using-the-access-token.html" target="_blank" rel="noopener">Cognito access token</a>.</p>
      </div>
`
  },
  {
    id: "sup-ch-web-basics",
    title: "Follow-up chains: web basics",
    roles: ["support"],
    topics: ["webbase"],
    order: 87,
    from: "support-chains-web:sup-ch-web-basics",
    sub: "Three opening questions that are reported often: typing a URL and HTTPS, what makes an API RESTful, and cookies and sessions.",
    when: "About 15 minutes, out loud",
    tag: '<span class="tag src-amazon">Verified</span>',
    sources: 8,
    drill: true,
    html: `
      <div class="card">
        <div class="callout">
          <span class="label">In one minute</span>
          <ul>
            <li>Typing a URL: DNS finds the address, TCP connects, TLS sets up encryption and proves the server's identity, the browser sends the HTTP request, and the server answers. Each step fails with its own error.</li>
            <li>HTTPS is HTTP inside TLS. TLS always proves the server's identity, can also prove the client's, and keeps the data private and unchanged on the way.</li>
            <li>GET, HEAD, OPTIONS and TRACE are safe; PUT and DELETE are idempotent as well; POST is neither. That decides what a client may retry on its own.</li>
            <li>Cookie flags: HttpOnly hides a cookie from JavaScript, Secure sends it only over HTTPS, and SameSite controls whether it goes along on requests from other sites.</li>
          </ul>
        </div>
        <p class="small"><b>Read first:</b> <a href="interview.html?guide=web&amp;role=support#t-web-open">What happens when you open a website</a>, <a href="interview.html?guide=web&amp;role=support#t-web-methods">HTTP methods and safe retries</a>, <a href="interview.html?guide=web&amp;role=support#t-web-rest">REST, and how SOAP differs</a>, <a href="interview.html?guide=web&amp;role=support#t-web-cookies">Cookies and sessions</a>, <a href="guide.html#sup-web-path">On the way: certificates, DNS, CDNs, proxies and load balancers</a>.</p>
      </div>

      <div class="card" data-imp="more">
        <h3>Type a URL and press Enter, then HTTPS <span class="tier tier-more">More important</span></h3>
        <div class="callout">
          <span class="label">Say it in 60 seconds</span>
          <p><b>"What happens when you type a URL in the browser and press Enter?"</b></p>
          <p>"First the browser reads the URL: the scheme such as https, the host name and the path. It needs the server's IP address, so it checks its cache and then asks a DNS resolver, which may ask other DNS servers. Then it opens a TCP connection to that address, on port 443 for HTTPS. Next comes the TLS handshake: the server sends its certificate, the browser checks that it is valid and matches the host name, and they agree on keys to encrypt the traffic. With SNI, the browser names the host during the handshake, so one IP address can serve many sites. Then the browser sends the HTTP request, for example GET /index.html, with headers and cookies. The server, or a CDN or load balancer in front of it, sends the answer. The browser reads the HTML, fetches the styles, scripts and images, and draws the page."</p>
        </div>
        <details class="model"><summary>Follow-up 1: "The page doesn't load. How do you find which step failed?"</summary>
          <p>Each step fails with its own sign. DNS: "could not resolve host", or NXDOMAIN from dig. TCP: a timeout, or "connection refused". TLS: a certificate error, such as an expired certificate or a name that doesn't match. HTTP: a status code. curl -v shows each step in order, and curl -w times them.</p>
          <pre class="exhibit">dig +short www.example.com
curl -v https://www.example.com/</pre>
        </details>
        <details class="model"><summary>Follow-up 2: "What does TLS give you that plain HTTP doesn't?"</summary>
          <p>Three things. Authentication: the server is always proved, and the client only if the server asks. Confidentiality: people on the path, such as a public Wi-Fi network, can't read the data. Integrity: they can't change it without being noticed. Plain HTTP has none of these.</p>
        </details>
        <details class="model"><summary>Follow-up 3: "A custom domain on CloudFront shows a certificate error. What do you check?"</summary>
          <p>That the certificate covers that exact name, that it hasn't expired, and, for CloudFront, that the ACM certificate was requested in us-east-1 (N. Virginia). A certificate for the origin's load balancer, by contrast, lives in the load balancer's own Region.</p>
        </details>
        <p class="small"><b>Key terms:</b> <b>DNS resolver</b> (the server that looks up a name for the client), <b>TCP</b> (the protocol that sets up a reliable connection), <b>TLS handshake</b> (the first messages of a secure connection, where the certificate is checked and keys are agreed), <b>certificate</b> (a signed file that ties a name to a public key), <b>SNI</b> (Server Name Indication: the host name the client sends in the handshake), <b>CDN</b> (a network of servers that serve content close to users).</p>
        <p class="small muted">Sources: <a href="https://www.rfc-editor.org/info/rfc9846/#section-1" target="_blank" rel="noopener">RFC 9846 (TLS 1.3, which replaced RFC 8446 in July 2026)</a>, <a href="https://www.rfc-editor.org/info/rfc6066/#section-3" target="_blank" rel="noopener">RFC 6066 (SNI)</a>, <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/cnames-and-https-requirements.html" target="_blank" rel="noopener">CloudFront certificate requirements</a>, <a href="https://curl.se/docs/manpage.html" target="_blank" rel="noopener">curl manual</a>.</p>
      </div>

      <div class="card" data-imp="more">
        <h3>What makes an API RESTful <span class="tier tier-more">More important</span></h3>
        <div class="callout">
          <span class="label">Say it in 60 seconds</span>
          <p><b>"What is REST, and what makes an API RESTful?"</b></p>
          <p>"REST is a style for designing web APIs. The main ideas: everything is a resource with its own URL, such as /orders/42. Clients use the standard HTTP methods on those resources: GET to read, POST to create, PUT to replace, PATCH to change a part, and DELETE to remove. Each request carries everything the server needs, so the server keeps no session between calls; that is what stateless means. Answers use standard status codes, such as 201 for created, 404 for not found and 409 for a conflict, and they say whether they may be cached. For support work, the most useful part is what each method promises. By the HTTP standard, GET, HEAD, OPTIONS and TRACE are safe: they don't change anything. PUT and DELETE are idempotent: doing them twice has the same effect as once. POST is neither, so a client must not blindly retry a POST that timed out."</p>
        </div>
        <details class="model"><summary>Follow-up 1: "A POST that creates an order timed out. Should the client retry?"</summary>
          <p>Not blindly. The first POST may have worked, and a retry can create a second order. A safe design has the client send a unique key with each request, and the server stores it. A repeat with the same key gets the first result back instead of a second order. Many payment APIs work this way.</p>
        </details>
        <details class="model"><summary>Follow-up 2: "How is GraphQL different, and why does it matter for monitoring?"</summary>
          <p>GraphQL has one endpoint. The client sends a query that names exactly the fields it wants, usually with POST. An error in one part often comes back with status 200 and an errors list in the body, so a dashboard that watches only status codes can miss it.</p>
        </details>
        <p class="small"><b>Key terms:</b> <b>resource</b> (a thing the API exposes, with its own URL), <b>stateless</b> (the server keeps no memory of earlier requests from the client), <b>safe method</b> (a method that doesn't change anything on the server), <b>idempotent method</b> (repeating it has the same effect as doing it once), <b>idempotency key</b> (a unique value that marks a retry as the same request).</p>
        <p class="small muted">Sources: <a href="https://www.rfc-editor.org/info/rfc9110/#section-9.2" target="_blank" rel="noopener">RFC 9110, section 9.2 (method properties)</a>.</p>
      </div>

      <div class="card" data-imp="less">
        <h3>Cookies, sessions and random logouts <span class="tier tier-less">Less important</span></h3>
        <div class="callout">
          <span class="label">Say it in 60 seconds</span>
          <p><b>"How do cookies and sessions work, and why would users be logged out at random behind a load balancer?"</b></p>
          <p>"HTTP itself doesn't remember anything between requests. A session fixes that: after login, the server creates a session and sends its ID in a Set-Cookie header. The browser sends the cookie back with every request to that site, and the server looks up the session. Three cookie flags matter for security. HttpOnly stops JavaScript from reading the cookie through document.cookie, which limits the damage of an injected script. Secure sends the cookie only over HTTPS. SameSite decides whether the cookie goes along on requests started by other sites: Strict, Lax, or None, and None needs Secure. Some browsers use Lax when SameSite isn't set. Random logouts behind a load balancer often mean each server keeps sessions in its own memory. The next request lands on another server that doesn't know the session. The fix is a shared session store, or sticky sessions on the load balancer."</p>
        </div>
        <details class="model"><summary>Follow-up 1: "Login works on the main site, but the cookie isn't sent to the API on another site. Why?"</summary>
          <p>For a request from another site, the cookie needs SameSite=None and Secure. The page's fetch call needs credentials: "include", and the API must answer with Access-Control-Allow-Credentials: true and name the page's origin, not *. In a browser that treats a missing SameSite as Lax, the cookie is not sent otherwise.</p>
        </details>
        <details class="model"><summary>Follow-up 2: "Sticky sessions or a shared store: which is better?"</summary>
          <p>Sticky sessions are quick to turn on, but users lose their session when their server is replaced, for example in a deployment, and load can pile up on one server. A shared store, such as a cache, or a signed token that the client carries, survives a server being replaced.</p>
        </details>
        <p class="small"><b>Key terms:</b> <b>session</b> (what the server remembers about one signed-in user), <b>cookie</b> (a small value the browser stores and sends back to the site), <b>HttpOnly</b> (a flag that hides the cookie from JavaScript), <b>Secure</b> (a flag that sends the cookie only over HTTPS), <b>SameSite</b> (a flag that controls sending the cookie on requests from other sites), <b>sticky session</b> (the load balancer sends one user to the same server each time).</p>
        <p class="small muted">Sources: <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Set-Cookie" target="_blank" rel="noopener">MDN: Set-Cookie</a>, <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS" target="_blank" rel="noopener">MDN: CORS</a>, <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Access-Control-Allow-Credentials" target="_blank" rel="noopener">MDN: Access-Control-Allow-Credentials</a>.</p>
      </div>
`
  },
  {
    id: "sup-ch-code",
    title: "Follow-up chains: code basics asked out loud",
    roles: ["support"],
    topics: ["web"],
    order: 88,
    from: "support-chains-web:sup-ch-code",
    sub: "Four opening questions on programming basics without an editor: processes and threads in Python, a memory leak, undoing a Git commit, and chmod 777.",
    when: "About 15 minutes, out loud",
    tag: '<span class="tag src-amazon">Verified</span>',
    sources: 19,
    drill: true,
    html: `
      <div class="card">
        <div class="callout">
          <span class="label">In one minute</span>
          <ul>
            <li>Interviewers in this area ask programming basics out loud, without an editor. A short, correct definition with one example works better than a long talk.</li>
            <li>To undo a commit that others already have, use git revert. git reset rewrites history and is for local work.</li>
            <li>chmod 777 lets every user read, write and run a file. It makes the error go away and is almost never the right fix.</li>
            <li>A memory leak in Python means something still holds a reference. Measure it with tracemalloc instead of guessing.</li>
          </ul>
        </div>
        <p class="small"><b>Read first:</b> <a href="interview.html?guide=web&amp;role=support#t-code-python">Python basics that come up</a>, <a href="interview.html?guide=web&amp;role=support#t-code-git">Undo a change in Git without hurting anyone</a>, <a href="interview.html?guide=web&amp;role=support#t-code-cs">Computer science in five minutes</a>, <a href="subject.html?id=git">Git</a>, <a href="subject.html?id=process">Processes, users and permissions</a>.</p>
      </div>

      <div class="card" data-imp="more">
        <h3>Undo a bad commit on a shared branch <span class="tier tier-more">More important</span></h3>
        <div class="callout">
          <span class="label">Say it in 60 seconds</span>
          <p><b>"You pushed a bad commit to the shared main branch. How do you undo it?"</b></p>
          <p>"Because others may already have pulled it, I don't rewrite history. I run git revert with the commit's ID. Revert makes a new commit that does the opposite of the bad one, so the history stays true and everyone can pull the fix in the normal way. Then I push that new commit. git reset is different: it moves the branch back to an older commit. With --soft it keeps the changes staged; with --mixed, the default, it keeps them in the working files but unstaged; and with --hard it throws away the changes in the working files too. Reset is fine for my own local commits that nobody else has. If I reset a shared branch and force-push, other people's copies no longer match, and their next push can bring the bad commit back or lose work. If I ever lose a commit by mistake, git reflog shows where the branch pointed before, so I can get it back."</p>
        </div>
        <details class="model"><summary>Follow-up 1: "You must force-push your own feature branch. How do you do it safely?"</summary>
          <p>Use git push --force-with-lease. It refuses to overwrite the remote branch if the branch changed since you last fetched it, so you don't erase a teammate's push by accident. Plain --force overwrites whatever is there.</p>
        </details>
        <details class="model"><summary>Follow-up 2: "How do you throw away changes to one file that you haven't committed?"</summary>
          <p>git restore with the file name puts the file back to its last committed version, and git restore --staged takes it out of the staging area. Be careful: uncommitted changes were never recorded in a commit, so the reflog can't bring them back.</p>
          <pre class="exhibit">git restore app.py           # discard changes in the working file
git restore --staged app.py  # unstage it, keep the changes</pre>
        </details>
        <p class="small"><b>Key terms:</b> <b>commit</b> (a saved snapshot of the project), <b>revert</b> (a new commit that undoes an earlier one), <b>reset</b> (moving the branch to another commit), <b>working tree</b> (the files on disk), <b>staging area</b> (the changes marked for the next commit, also called the index), <b>reflog</b> (a local record of where branches pointed).</p>
        <p class="small muted">Sources: <a href="https://git-scm.com/docs/git-revert" target="_blank" rel="noopener">git revert</a>, <a href="https://git-scm.com/docs/git-reset" target="_blank" rel="noopener">git reset</a>, <a href="https://git-scm.com/docs/git-reflog" target="_blank" rel="noopener">git reflog</a>, <a href="https://git-scm.com/docs/git-restore" target="_blank" rel="noopener">git restore</a>, <a href="https://git-scm.com/docs/git-push" target="_blank" rel="noopener">git push</a>.</p>
      </div>

      <div class="card" data-imp="more">
        <h3>chmod 777 as a fix <span class="tier tier-more">More important</span></h3>
        <div class="callout">
          <span class="label">Say it in 60 seconds</span>
          <p><b>"A customer fixed a 'Permission denied' error with chmod 777. What do you tell them?"</b></p>
          <p>"chmod sets three groups of permissions: for the file's owner (the user), for its group, and for everyone else (others). Each digit adds up read as 4, write as 2 and execute as 1, so 7 is read, write and execute, and 777 gives all three to every user on the machine. The error goes away, but now any user, or any process that an attacker took over, can change or replace that file. If it is a script that a service runs, an attacker can put their own code in it. The right fix is to find who really needs access and give only that. I check the owner and group with ls -l, change the owner with chown to the user the service runs as, and use something like 640 for a config file or 750 for a script. I also check each directory on the path, because a directory needs execute permission to be entered."</p>
        </div>
        <details class="model"><summary>Follow-up 1: "Why does /tmp have 1777? Isn't that the same mistake?"</summary>
          <p>No. The first digit 1 is the sticky bit, also called the restricted deletion flag. In a directory that everyone may write to, like /tmp, it stops users from deleting or renaming files they don't own. So /tmp is shared on purpose, but each user's files are protected from the others.</p>
        </details>
        <details class="model"><summary>Follow-up 2: "How do you find which part of a long path blocks access?"</summary>
          <p>namei -l lists every part of the path with its permission bits, owner and group. Look for the directory where the user has no execute permission.</p>
          <pre class="exhibit">namei -l /srv/app/config/settings.yaml</pre>
        </details>
        <p class="small"><b>Key terms:</b> <b>permission bits</b> (read, write and execute for user, group and others), <b>octal</b> (the digits 0 to 7 that add up 4, 2 and 1), <b>chown</b> (the command that changes a file's owner), <b>execute on a directory</b> (permission to enter it and reach the files inside), <b>sticky bit</b> (a flag on a shared directory so only the owner can delete a file).</p>
        <p class="small muted">Sources: <a href="https://man7.org/linux/man-pages/man1/chmod.1.html" target="_blank" rel="noopener">chmod manual</a>, <a href="https://man7.org/linux/man-pages/man1/namei.1.html" target="_blank" rel="noopener">namei manual</a>.</p>
      </div>

      <div class="card" data-imp="more">
        <h3>A memory leak in a long-running service <span class="tier tier-more">More important</span></h3>
        <div class="callout">
          <span class="label">Say it in about 90 seconds</span>
          <p><b>"A long-running Python service uses more memory every hour. When can a memory leak happen, and how do you find it?"</b></p>
          <p>"Python frees an object when nothing refers to it any more. So a leak in Python usually means something still holds a reference. Common causes are a cache, or a global list or dictionary, that only grows; reference cycles, which only the cyclic garbage collector can free; and a mutable default argument. That last one is a classic. A default such as items=[] in a function definition is created once, when the def runs, so every call shares and grows the same list. Python's documentation suggests None as the default instead. To find a leak I measure instead of guessing. The tracemalloc module takes snapshots of memory, and compare_to shows which lines of code allocated the most new memory between two snapshots. I take one snapshot at the start and another after an hour of traffic, and read the top lines. In Lambda, the same leak shows as Max Memory Used growing in one execution environment."</p>
        </div>
        <details class="model"><summary>Follow-up 1: "What is the difference between mutable and immutable, and why does it matter here?"</summary>
          <p>An immutable object, such as a number, a string or a tuple, can't be changed after it is made; "changing" it makes a new object. A mutable object, such as a list or a dictionary, changes in place, so every name that refers to it sees the change. That is why a mutable default is shared between calls, and why a function that changes a list it was given can surprise the caller.</p>
        </details>
        <details class="model"><summary>Follow-up 2: "Show me how you would use tracemalloc."</summary>
          <p>Start tracing early, take two snapshots, and print the lines whose memory grew the most.</p>
          <pre class="exhibit">import tracemalloc
tracemalloc.start()
before = tracemalloc.take_snapshot()
# ... run the suspect code, or wait for traffic ...
after = tracemalloc.take_snapshot()
for stat in after.compare_to(before, "lineno")[:10]:
    print(stat)</pre>
        </details>
        <details class="model"><summary>Follow-up 3: "The service reads a 10 GB log file and runs out of memory. What do you change?"</summary>
          <p>Don't read the whole file with read() or readlines(). Loop over the file object, which reads one line at a time and is memory efficient, or write a generator that yields one result at a time. A generator pauses at each yield and keeps its state, so only one item is in memory.</p>
          <pre class="exhibit">def errors(path):
    with open(path) as f:
        for line in f:          # one line at a time
            if " ERROR " in line:
                yield line</pre>
        </details>
        <p class="small"><b>Key terms:</b> <b>reference</b> (a name, list slot or attribute that points to an object), <b>garbage collector</b> (the part of Python that frees unused objects, including reference cycles), <b>reference cycle</b> (objects that point to each other, so none reaches zero references), <b>mutable</b> (can be changed in place), <b>generator</b> (a function that yields values one at a time), <b>tracemalloc</b> (the standard module that tracks where memory was allocated).</p>
        <p class="small muted">Sources: <a href="https://docs.python.org/3/reference/compound_stmts.html#function-definitions" target="_blank" rel="noopener">function definitions (default values)</a>, <a href="https://docs.python.org/3/library/tracemalloc.html" target="_blank" rel="noopener">tracemalloc</a>, <a href="https://docs.python.org/3/library/gc.html" target="_blank" rel="noopener">gc</a>, <a href="https://docs.python.org/3/glossary.html#term-immutable" target="_blank" rel="noopener">glossary: immutable</a>, <a href="https://docs.python.org/3/glossary.html#term-generator" target="_blank" rel="noopener">glossary: generator</a>, <a href="https://docs.python.org/3/tutorial/inputoutput.html#methods-of-file-objects" target="_blank" rel="noopener">reading files line by line</a>.</p>
      </div>

      <div class="card" data-imp="less">
        <h3>Processes, threads and the GIL <span class="tier tier-less">Less important</span></h3>
        <div class="callout">
          <span class="label">Say it in 60 seconds</span>
          <p><b>"What is the difference between a process and a thread? How does that work in Python?"</b></p>
          <p>"A process is a running program with its own memory. A thread is a path of execution inside a process, and the threads of one process share its memory. So threads are cheaper to start and can share data easily, but they must be careful when two of them change the same data at once. In standard Python, the global interpreter lock, the GIL, lets only one thread execute Python bytecode at a time. So threads don't make CPU-heavy work faster. They still help when the work mostly waits, such as calling APIs or reading files, because while one thread waits another can run. For CPU-heavy work, Python's documentation points to multiprocessing or ProcessPoolExecutor, which use separate processes. Newer versions also have a free-threaded build without the GIL; since Python 3.14 it is officially supported, but the normal build still has the GIL."</p>
        </div>
        <details class="model"><summary>Follow-up 1: "Is x += 1 safe when two threads run it?"</summary>
          <p>No. The Python FAQ lists i = i+1 among the operations that are not atomic: it reads, adds and writes in separate steps, so two threads can lose an update. Protect it with a threading.Lock, or pass the work through a queue.</p>
        </details>
        <details class="model"><summary>Follow-up 2: "Where does asyncio fit?"</summary>
          <p>asyncio runs many tasks on one thread with an event loop. Each task gives up control when it awaits I/O. Blocking code, whether CPU-heavy or a blocking I/O call, must not be called directly in the event loop's thread, because it stops every other task. For example, a web framework's async handler that calls a slow blocking function holds up every other request on that loop.</p>
        </details>
        <p class="small"><b>Key terms:</b> <b>process</b> (a running program with its own memory), <b>thread</b> (a path of execution that shares its process's memory), <b>GIL</b> (global interpreter lock: one thread runs Python bytecode at a time), <b>I/O-bound and CPU-bound</b> (work that mostly waits, against work that mostly computes), <b>race condition</b> (a bug that depends on which thread runs first), <b>event loop</b> (the asyncio part that switches between waiting tasks).</p>
        <p class="small muted">Sources: <a href="https://docs.python.org/3/glossary.html#term-global-interpreter-lock" target="_blank" rel="noopener">glossary: GIL</a>, <a href="https://docs.python.org/3/library/threading.html" target="_blank" rel="noopener">threading</a>, <a href="https://docs.python.org/3/howto/free-threading-python.html" target="_blank" rel="noopener">free-threaded Python</a>, <a href="https://docs.python.org/3/whatsnew/3.14.html" target="_blank" rel="noopener">What's new in Python 3.14</a>, <a href="https://docs.python.org/3/faq/library.html#what-kinds-of-global-value-mutation-are-thread-safe" target="_blank" rel="noopener">Python FAQ: thread safety</a>, <a href="https://docs.python.org/3/library/asyncio-dev.html" target="_blank" rel="noopener">developing with asyncio</a>.</p>
      </div>
`
  }
]);

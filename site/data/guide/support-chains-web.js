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
    blocks: [
      {
        h: "Short answer",
        ask: "One bad record blocks a stream that a Lambda function reads. What do you change?",
        p: "In a stream, Lambda tries the whole batch again until it works or the records expire, and everything behind it waits. I'd turn on ReportBatchItemFailures and have the function return the record that failed, so Lambda starts again from that one. I'd also limit the tries and the age of a record, and send what still fails to an on-failure destination. Then the bad record is put aside, and the stream moves on.",
        tier: "more",
        part: "short"
      },
      {
        h: "Key points",
        ul: [
          "A stream keeps its order, so everything behind the bad record waits.",
          "The sign: the metric `IteratorAge` keeps growing.",
          "`ReportBatchItemFailures`: the function names the first record that failed.",
          "`BisectBatchOnFunctionError` splits a failed batch in two, again and again.",
          "A limit on tries and age, and an on-failure destination for what still fails."
        ],
        tier: "more",
        part: "points"
      },
      {
        h: "Follow-up questions",
        ul: [
          "**What is a partial batch response?** The function doesn't say that the whole batch failed. It returns a list, `batchItemFailures`, with the sequence number of the first failed record. Lambda treats every record before it as done and tries again from there. Without `ReportBatchItemFailures` on the trigger, Lambda ignores the list.",
          "**The bad records went to an SQS queue. A week later someone wants them. Where are they?** Maybe gone. An SQS or SNS destination gets only a note: the stream, the shard and the sequence numbers. The records themselves must be read from the stream before they expire. An S3 destination also stores the records.",
          "**Why not set the retries to 0?** Then a short outage of a service behind the function would put good records aside too. A few retries, with the batch split in two, usually leave only the record that is really bad. And the code must be safe to run twice, because retried batches repeat records.",
          "**One bad SQS message makes good ones repeat. Why?** By default, an SQS batch counts as one unit. If one message throws an error, the whole batch goes back to the queue. With `ReportBatchItemFailures`, the function names only the failed messages, and Lambda deletes the rest. A dead-letter queue catches a message that can never work.",
          "**An SQS trigger floods the database behind the function. Which setting limits it?** The maximum concurrency of the event source mapping, from 2 to 1,000. It limits how many copies of the function this queue can start. Reserved concurrency alone is a poor tool here: calls are throttled, and messages go back to the queue and can end in the dead-letter queue."
        ],
        tier: "more",
        part: "followups"
      },
      {
        h: "Trap",
        trap: "Raising the memory or the timeout. If the record itself is bad, the same batch fails again and the stream stays blocked.",
        tier: "more",
        part: "trap"
      }
    ],
    html: `
      <div class="card">
        <div class="callout">
          <span class="label">In one minute</span>
          <ul>
            <li>For SQS and stream triggers, turn on ReportBatchItemFailures and return batchItemFailures. Without it, one bad message or record makes the whole batch fail again, and in a stream it blocks the shard behind it.</li>
            <li>The REPORT line at the end of each call is the first evidence: Duration, Billed Duration, Memory Size, Max Memory Used, and Init Duration when the call was a cold start.</li>
            <li>Two concurrency settings, two exact names. Reserved concurrency (API PutFunctionConcurrency, field ReservedConcurrentExecutions) is a guaranteed share and also a cap, at no extra cost. Provisioned concurrency (PutProvisionedConcurrencyConfig) keeps environments ready on a version or alias, never on $LATEST, and costs extra.</li>
            <li>Concurrency is requests per second times the average duration in seconds.</li>
            <li>For asynchronous calls, Lambda retries twice by default. An on-failure destination keeps the event and the error; a dead-letter queue keeps only the event and a few attributes.</li>
          </ul>
        </div>
        <p class="small"><b>Read first:</b> <a href="interview.html?guide=web&amp;role=support#t-lam-sometimes">Why a function fails only some of the time</a>, <a href="interview.html?guide=web&amp;role=support#t-lam-signs">Which metric or log line shows what</a>, <a href="interview.html?guide=web&amp;role=support#t-lam-conc">Concurrency</a>, <a href="interview.html?guide=web&amp;role=support#t-lam-async">Three ways to call it, and who retries</a>, <a href="guide.html#sup-dep-lambda">Lambda: ship a new version, and go back</a>. This section goes one to three levels below those texts.</p>
        <p class="small muted">How these interviews go deeper: the follow-ups stay on one thread. A definition first, then a failure, then the layer below it, then the exact setting, command or number. If you name a setting from your own work, expect to be asked its exact name.</p>
      </div>

      <div class="card" data-imp="more">
        <h3>A function fails on some calls only <span class="tier tier-more">More important</span></h3>
        <p class="small">The first answer is in <a href="interview.html?guide=web#t-lam-sometimes">Why a function fails only some of the time</a>. These follow-ups go deeper.</p>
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
          <pre class="exhibit">aws lambda put-function-concurrency --function-name my-function     --reserved-concurrent-executions 100</pre>
        </details>
        <details class="model"><summary>Follow-up 2: "Provisioned concurrency is on, and users still see cold starts. What do you check?"</summary>
          <p>First, that the callers use the alias or version that has it. A call to $LATEST, or to the function ARN with no qualifier, never uses it. Second, the metric ProvisionedConcurrencySpilloverInvocations: calls that went over the provisioned amount and got on-demand environments. If ProvisionedConcurrencyUtilization stays near 1, it is too small. AWS suggests about a 10 percent buffer, and Application Auto Scaling can track the metric LambdaProvisionedConcurrencyUtilization. Inside the code, the environment variable AWS_LAMBDA_INITIALIZATION_TYPE says provisioned-concurrency or on-demand.</p>
        </details>
        <details class="model"><summary>Follow-up 3: "An SQS trigger floods the database behind the function. Which setting limits it?"</summary>
          <p>The maximum concurrency of the event source mapping: ScalingConfig with MaximumConcurrency, from 2 to 1,000. It limits how many copies of the function that one queue can start. Reserved concurrency alone is a poor tool here: the poller keeps pulling messages, the calls are throttled, and messages go back to the queue and can end in the dead-letter queue. If you use both settings, don't set maximum concurrency higher than reserved concurrency.</p>
          <pre class="exhibit">aws lambda update-event-source-mapping --uuid &lt;mapping-id&gt;     --scaling-config '{"MaximumConcurrency":5}'</pre>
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
        <p class="small">The first answer is in <a href="interview.html?guide=web#t-lam-async">Three ways to call it, and who retries</a>. These follow-ups go deeper.</p>
        <details class="model"><summary>Follow-up 1: "How do you change the retries, and how long an event may wait?"</summary>
          <p>With the function's event invoke config. Retries can be 0 to 2, and the maximum event age 60 to 21,600 seconds (6 hours). Set retries to 0 when the function is not safe to repeat, and replay failures from the destination by hand instead.</p>
          <pre class="exhibit">aws lambda put-function-event-invoke-config --function-name my-function     --maximum-retry-attempts 0 --maximum-event-age-in-seconds 3600</pre>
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
        <p class="small">The first answer is in <a href="interview.html?guide=web#t-lam-how">How Lambda runs your code</a>. These follow-ups go deeper.</p>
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
            <li>A full dead-letter queue is a symptom. Find and fix the cause before you move the messages back.</li>
            <li>A message can be handled twice in normal operation, so the consumer must be idempotent: running it twice has the same effect as once.</li>
            <li>Set the visibility timeout to at least 6 times the function timeout, and give the queue a dead-letter queue with maxReceiveCount of at least 5.</li>
            <li>When a message or event "disappears" between two services, check the receiver's permissions first: the queue policy, the KMS key policy, or the Lambda function's resource policy.</li>
          </ul>
        </div>
        <p class="small"><b>Read first:</b> <a href="interview.html?guide=web&amp;role=support#t-sqs">SQS: queues between parts of an app</a>, <a href="interview.html?guide=web&amp;role=support#t-sns">SNS: one message, many receivers</a>, <a href="interview.html?guide=web&amp;role=support#t-events">EventBridge, and choosing between SNS, SQS and Step Functions</a>, <a href="interview.html?guide=web&amp;role=support#t-sfn">Step Functions: one process, many steps</a>. The Lambda side of an SQS trigger is in the chain <b>One bad SQS message makes good ones repeat</b> in <a href="guide.html#sup-ch-lambda">Follow-up chains: Lambda</a>.</p>
      </div>

      <div class="card" data-imp="more">
        <h3>Customers charged twice <span class="tier tier-more">More important</span></h3>
        <p class="small">The first answer is in <a href="interview.html?guide=web#t-sqs">SQS: queues between parts of an app</a>. These follow-ups go deeper.</p>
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
          <pre class="exhibit">aws sqs start-message-move-task     --source-arn arn:aws:sqs:us-east-1:111122223333:orders-dlq     --max-number-of-messages-per-second 10</pre>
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
  }
]);

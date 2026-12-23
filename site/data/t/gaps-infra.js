// Term cards for infrastructure and operations topics the interview cards of 2026-12-23 found missing (guide: data/guide/gaps-infra.js).
// Fields: id, term, full, topic, match (aliases), local, short, more, ex, vs, test, see, topics, roles, imp, from.
window.GLOSSARY = (window.GLOSSARY || []).concat([
  {
   "id": "span",
   "term": "Span",
   "full": "",
   "topic": "obs",
   "match": [
    "span",
    "spans",
    "root span",
    "child span"
   ],
   "local": true,
   "short": "One timed step of a request: a name, a start and end time, attributes, events and a status.",
   "more": "Every span carries its trace ID and its parent's span ID, so a backend can draw the tree. Its kind says what it is: SERVER for a request received, CLIENT for a call made, INTERNAL for a local step, PRODUCER and CONSUMER for queued work. The first span, with no parent, is the root span.",
   "ex": "`POST /checkout` (SERVER) has the children `charge_card` (INTERNAL) and the call to the payment provider (CLIENT).",
   "vs": "A trace is the whole tree for one request; a span is one node in it.",
   "test": "Asked what you'd put on a span, name the IDs you will search by as attributes, the failure as Error status with the exception, and the right kind.",
   "see": [
    "trace",
    "opentelemetry"
   ],
   "topics": [
    "obs",
    "sre"
   ],
   "roles": [
    "solutions",
    "devops",
    "support",
    "data-ai"
   ],
   "imp": {
    "solutions": "more",
    "devops": "less",
    "support": "less",
    "data-ai": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:span"
   ]
  },
  {
   "id": "context-propagation",
   "term": "Context propagation",
   "full": "",
   "topic": "obs",
   "match": [
    "context propagation",
    "traceparent",
    "trace context"
   ],
   "local": false,
   "short": "Passing the trace ID and the parent span ID from one service to the next, so both join one trace.",
   "more": "OpenTelemetry's default propagators are W3C Trace Context and baggage. The `traceparent` header holds a version, the 32-hex-digit trace ID, the 16-hex-digit parent span ID and flags, whose last bit says the caller sampled the trace. Instrumented frameworks and HTTP clients inject and extract it for you.",
   "ex": "`traceparent: 00-4bf92f3577b34da6a3ce929d0e0e4736-00f067aa0ba902b7-01` means version 00, that trace ID, that parent span, sampled.",
   "vs": "Baggage travels the same way but carries your own key and value pairs, not the trace's identity.",
   "test": "Asked why a trace breaks at a service boundary, say that `traceparent` didn't reach the next service, and check the request headers it received.",
   "see": [
    "trace",
    "span"
   ],
   "topics": [
    "obs",
    "sre"
   ],
   "roles": [
    "solutions",
    "devops",
    "data-ai"
   ],
   "imp": {
    "solutions": "more",
    "devops": "less",
    "data-ai": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:context-propagation"
   ]
  },
  {
   "id": "semantic-conventions",
   "term": "Semantic conventions",
   "full": "OpenTelemetry semantic conventions (semconv)",
   "topic": "obs",
   "match": [
    "semantic conventions",
    "semconv"
   ],
   "local": false,
   "short": "OpenTelemetry's agreed names for attributes, spans and metrics, such as `http.request.method`.",
   "more": "Shared names let one query or board work across services and tools. The HTTP names are stable: `http.method` became `http.request.method`, `http.status_code` became `http.response.status_code` and `http.url` became `url.full`. Your own attributes take a reverse domain or your app's name as a prefix, so a future standard name can't clash.",
   "ex": "A board grouped by `http.route` covers every service only if they all send that name.",
   "vs": "Datadog's unified service tagging agrees on three tags (env, service, version); semantic conventions name hundreds of attributes.",
   "test": "Asked where an order ID goes, say an attribute such as `checkout.order_id`, not a name inside `http.`.",
   "see": [
    "opentelemetry",
    "unified-service-tagging"
   ],
   "topics": [
    "obs",
    "sre"
   ],
   "roles": [
    "solutions",
    "devops",
    "data-ai"
   ],
   "imp": {
    "solutions": "more",
    "devops": "less",
    "data-ai": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:semantic-conventions"
   ]
  },
  {
   "id": "sample-rate",
   "term": "Sample rate",
   "full": "",
   "topic": "obs",
   "match": [
    "sample rate",
    "samplerate"
   ],
   "local": true,
   "short": "The N in keeping 1 of every N events; the backend multiplies by it to get the real counts back.",
   "more": "Honeycomb reads a `SampleRate` field on each event: an event with rate 10 stands for 10 in COUNT, SUM, averages and percentiles, while COUNT_DISTINCT is not corrected. Refinery sets it automatically for its dynamic samplers. With head sampling in the SDK, you set it as a resource attribute.",
   "ex": "Two kept traces with `SampleRate` 10 show as a COUNT of 20.",
   "vs": "A sampling ratio is the share kept (0.1); the sample rate is its inverse (10).",
   "test": "Asked why a sampled dashboard still shows the right request count, explain the rate carried on each event.",
   "see": [
    "trace-sampling"
   ],
   "topics": [
    "obs",
    "sre"
   ],
   "roles": [
    "solutions",
    "devops"
   ],
   "imp": {
    "solutions": "more",
    "devops": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:sample-rate"
   ]
  },
  {
   "id": "dynamic-sampling",
   "term": "Dynamic sampling",
   "full": "",
   "topic": "obs",
   "match": [
    "dynamic sampling",
    "dynamic sampler",
    "dynamic samplers"
   ],
   "local": false,
   "short": "Sampling that keeps more of what is rare and less of what is common, judged by the values of fields you choose.",
   "more": "The sampler builds a key from fields such as route and status code. Busy keys get high sample rates and rare keys low ones, and a key never seen before starts at rate 1. Honeycomb warns against fields with many values, such as `k8s.pod.id`.",
   "ex": "Health checks, thousands a minute, are kept rarely; a rare `POST /refunds` with status 500 is kept almost every time.",
   "vs": "A fixed ratio keeps the same share of everything, so rare errors stay rare in the sample.",
   "test": "Asked which fields to sample on, name a few that describe the outcome and have few values: route, method, status code.",
   "see": [
    "trace-sampling",
    "sample-rate"
   ],
   "topics": [
    "obs",
    "sre"
   ],
   "roles": [
    "solutions",
    "devops"
   ],
   "imp": {
    "solutions": "more",
    "devops": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:dynamic-sampling"
   ]
  },
  {
   "id": "refinery",
   "term": "Refinery",
   "full": "Honeycomb Refinery",
   "topic": "obs",
   "match": [
    "refinery"
   ],
   "local": true,
   "short": "Honeycomb's tail-based sampling proxy: it gathers the spans of a trace, then keeps or drops the whole trace.",
   "more": "Its samplers are deterministic, rules-based, dynamic and throughput-based. Rules are read in order and the first match wins, so keep-errors rules go above the rule that samples the rest. As of December 2026 the newest release is 3.5.1 (November 23, 2026).",
   "ex": "A rule keeps every trace with a status code of 500 or more at `SampleRate: 1`; the last rule hands the rest to an `EMADynamicSampler` with `GoalSampleRate: 20`.",
   "vs": "The Collector's tail sampling processor does a similar job inside the OpenTelemetry Collector; Refinery is Honeycomb's own service in front of Honeycomb.",
   "test": "Asked when you'd use it, say: when every error and slow trace must be kept, but keeping everything else costs too much.",
   "see": [
    "trace-sampling",
    "sample-rate",
    "dynamic-sampling"
   ],
   "topics": [
    "obs",
    "sre"
   ],
   "roles": [
    "solutions"
   ],
   "imp": {
    "solutions": "more"
   },
   "from": [
    "gaps-infra-2026-12-23:refinery"
   ]
  },
  {
   "id": "bubbleup",
   "term": "BubbleUp",
   "full": "Honeycomb BubbleUp",
   "topic": "obs",
   "match": [
    "bubbleup"
   ],
   "local": false,
   "short": "A Honeycomb tool that compares the events you select on a chart with all the others and shows which field values differ.",
   "more": "You draw a box around outliers on a heatmap, such as the slowest requests. BubbleUp draws a chart for each field, with the selection in yellow and the baseline (everything outside the box) in blue, so the field that sets the outliers apart stands out.",
   "ex": "Box the slow band on a `duration_ms` heatmap, and BubbleUp shows that most of it comes from one endpoint.",
   "vs": "GROUP BY splits results by a field you already suspect; BubbleUp checks every field for you.",
   "test": "Asked how you'd find why some requests are slow, describe boxing them on a heatmap and reading the fields BubbleUp puts first.",
   "see": [
    "trace"
   ],
   "topics": [
    "obs",
    "sre"
   ],
   "roles": [
    "solutions"
   ],
   "imp": {
    "solutions": "more"
   },
   "from": [
    "gaps-infra-2026-12-23:bubbleup"
   ]
  },
  {
   "id": "datadog-facet",
   "term": "Facet (Datadog)",
   "full": "",
   "topic": "obs",
   "match": [
    "facet",
    "facets"
   ],
   "local": true,
   "short": "A log tag or attribute that Datadog indexes for filtering and grouping; a numeric one is called a measure.",
   "more": "You can search any attribute without a facet, but numeric comparisons and ranges, such as `@http.response_time:>100`, need one. A new facet fills only for logs that arrive after you create it, so make it before the incident, not during.",
   "ex": "Make `@http.status_code` a measure, then search `@http.status_code:[500 TO 599]` and group the result by `service`.",
   "vs": "A tag such as `env:prod` describes where the data came from; an attribute is a field inside the log; a facet is either one, marked for search.",
   "test": "Asked why a range search on a field finds nothing, say it needs a facet, and that only new logs fill it.",
   "see": [
    "datadog-agent",
    "unified-service-tagging",
    "structured-log"
   ],
   "topics": [
    "obs",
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
    "gaps-infra-2026-12-23:datadog-facet"
   ]
  },
  {
   "id": "dql",
   "term": "DQL",
   "full": "Dynatrace Query Language",
   "topic": "obs",
   "match": [
    "dql",
    "dynatrace query language"
   ],
   "local": false,
   "short": "Dynatrace's query language for the logs, spans and other data kept in its Grail store.",
   "more": "A query starts with `fetch` and pipes the result through commands such as `filter`, `parse`, `fieldsAdd`, `summarize`, `sort` and `limit`.",
   "ex": "`fetch spans | filter request.is_root_span == true | filter request.is_failed == true | limit 100` lists failed requests.",
   "vs": "Datadog's log search is a filter typed in a search box; DQL is a pipeline that can parse, group and count.",
   "test": "Asked to count errors by status code, describe `fetch logs`, a `parse` into a number, a `filter`, then `summarize count(), by:{...}`.",
   "see": [],
   "topics": [
    "obs",
    "sre"
   ],
   "roles": [
    "devops",
    "support"
   ],
   "imp": {
    "devops": "less",
    "support": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:dql"
   ]
  },
  {
   "id": "showback",
   "term": "Showback",
   "full": "",
   "topic": "aws-core",
   "match": [
    "showback",
    "showbacks"
   ],
   "local": false,
   "short": "A report that shows each team, product or customer the cloud cost assigned to it, without moving money in the books.",
   "more": "Showback uses the same allocation as chargeback: tags, account rules and splits of shared costs. The FinOps Foundation says showback is always needed and that neither is more mature than the other. It works when owners read it monthly and the unallocated line is shown, not hidden.",
   "ex": "A monthly table: Search $46,000, Billing $27,000, Mobile $15,000, Unallocated $12,000, on a $100,000 amortized bill.",
   "vs": "Chargeback books the same amounts against each owner's budget or cost center.",
   "test": "Asked to explain the difference, say that the numbers are the same and only the accounting step differs.",
   "see": [
    "chargeback",
    "amortized-cost",
    "unit-economics"
   ],
   "topics": [
    "aws-core",
    "saas"
   ],
   "roles": [
    "analyst",
    "devops"
   ],
   "imp": {
    "analyst": "more",
    "devops": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:showback"
   ]
  },
  {
   "id": "chargeback",
   "term": "Chargeback (cloud cost)",
   "full": "",
   "topic": "aws-core",
   "match": [
    "chargeback",
    "chargebacks",
    "cloud chargeback"
   ],
   "local": true,
   "short": "Billing the allocated cloud cost back to each team's budget or cost center through accounting entries.",
   "more": "Whether a company does chargeback depends on its accounting policy, says the FinOps Foundation. It needs allocation that owners accept, a rule for shared and untagged costs, and a check of chargeback accuracy each month.",
   "ex": "On the first business day, finance books Billing's $27,000 share of November's cloud cost to the Billing cost center.",
   "vs": "In payments, a chargeback is a card payment the bank reverses after a dispute. That meaning has nothing to do with cloud cost.",
   "test": "Say what you would do with the untagged share before you charge it back: chase owners, or spread it by a rule everyone agreed to.",
   "see": [
    "showback"
   ],
   "topics": [
    "aws-core",
    "saas"
   ],
   "roles": [
    "analyst",
    "devops"
   ],
   "imp": {
    "analyst": "more",
    "devops": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:chargeback"
   ]
  },
  {
   "id": "amortized-cost",
   "term": "Amortized cost",
   "full": "",
   "topic": "aws-core",
   "match": [
    "amortized cost",
    "amortized view",
    "net amortized cost"
   ],
   "local": true,
   "short": "Cost with upfront and recurring commitment fees spread over the hours they cover, instead of shown on the day they were charged.",
   "more": "AWS bills on a cash basis, so an All Upfront Savings Plan or Reserved Instance is charged in full in the month it is bought. The amortized view in Cost Explorer and the CUR spreads that fee across the term. Net amortized cost also subtracts discounts.",
   "ex": "A $87,600 one-year All Upfront Savings Plan is $10 an hour, so a 30-day month carries $7,200 of it.",
   "vs": "Unblended cost is what was charged on each day, so the fee shows as one spike.",
   "test": "Asked which view to use for monthly showback, say amortized, and reconcile to the invoice separately.",
   "see": [
    "savings-plan",
    "reserved-instance"
   ],
   "topics": [
    "aws-core",
    "saas"
   ],
   "roles": [
    "analyst",
    "devops"
   ],
   "imp": {
    "analyst": "more",
    "devops": "more"
   },
   "from": [
    "gaps-infra-2026-12-23:amortized-cost"
   ]
  },
  {
   "id": "savings-plan",
   "term": "Savings Plan (AWS)",
   "full": "",
   "topic": "aws-core",
   "match": [
    "savings plan",
    "savings plans",
    "compute savings plan",
    "ec2 instance savings plan"
   ],
   "local": true,
   "short": "An AWS commitment to spend a set amount per hour for 1 or 3 years, in return for lower prices on eligible usage.",
   "more": "Compute Savings Plans cover EC2 of any family, size or Region, plus Fargate and Lambda, for up to 66 percent off; EC2 Instance Savings Plans fix one family in one Region for up to 72 percent. Database and SageMaker AI plans exist too. Each hour's commitment is used in that hour or lost, and a plan cannot be cancelled.",
   "ex": "A $10 an hour Compute Savings Plan covers $10 of discounted EKS node usage every hour, whichever instance types the nodes use.",
   "vs": "A Reserved Instance discounts one instance setup; a Savings Plan is a dollar commitment.",
   "test": "Explain coverage and utilization, and why you commit only to the steady base.",
   "see": [
    "reserved-instance",
    "amortized-cost"
   ],
   "topics": [
    "aws-core"
   ],
   "roles": [
    "devops",
    "analyst"
   ],
   "imp": {
    "devops": "more",
    "analyst": "more"
   },
   "from": [
    "gaps-infra-2026-12-23:savings-plan"
   ]
  },
  {
   "id": "reserved-instance",
   "term": "Reserved Instance",
   "full": "RI",
   "topic": "aws-core",
   "match": [
    "reserved instance",
    "reserved instances",
    "standard reserved instance",
    "convertible reserved instance"
   ],
   "local": true,
   "short": "A 1 or 3 year EC2 billing discount for a given instance setup, Standard or Convertible.",
   "more": "Standard RIs give the bigger discount, can be modified, and can be sold on the RI Marketplace, but cannot be exchanged. Convertible RIs can be exchanged for another family, type, platform, scope or tenancy, and cannot be sold. RIs apply before any Savings Plan.",
   "ex": "A fleet that will stay on one instance family for three years fits Standard RIs; one that may change family fits Convertible RIs or a Compute Savings Plan.",
   "vs": "A Savings Plan commits dollars per hour and follows usage across instance types.",
   "test": "Name which RI type can be sold and which can be exchanged.",
   "see": [
    "savings-plan",
    "ddb-reserved-capacity"
   ],
   "topics": [
    "aws-core"
   ],
   "roles": [
    "devops",
    "analyst"
   ],
   "imp": {
    "devops": "less",
    "analyst": "more"
   },
   "from": [
    "gaps-infra-2026-12-23:reserved-instance"
   ]
  },
  {
   "id": "cost-allocation-tag",
   "term": "Cost allocation tag",
   "full": "",
   "topic": "aws-core",
   "match": [
    "cost allocation tag",
    "cost allocation tags",
    "tag coverage",
    "untagged cost"
   ],
   "local": false,
   "short": "A resource tag key that is activated for billing, so cost reports can group charges by its values.",
   "more": "User-defined keys must be activated in the management account, take up to 24 hours to appear, and are case sensitive. Tag coverage is the share of cost that carries the tags; the FinOps Foundation's KPI is untagged cost / total cost, with under 10 percent as a first goal. A backfill applies activation to up to 12 past months but never tags past usage.",
   "ex": "88 percent of November's $100,000 carries a `product` tag, so 12 percent is untagged.",
   "vs": "A Cost Categories rule can assign cost by account or service where no tag exists.",
   "test": "Say how you would measure tag coverage and raise it.",
   "see": [
    "showback"
   ],
   "topics": [
    "aws-core",
    "saas"
   ],
   "roles": [
    "analyst",
    "devops"
   ],
   "imp": {
    "analyst": "more",
    "devops": "more"
   },
   "from": [
    "gaps-infra-2026-12-23:cost-allocation-tag"
   ]
  },
  {
   "id": "split-cost-allocation-data",
   "term": "Split cost allocation data",
   "full": "",
   "topic": "aws-core",
   "match": [
    "split cost allocation data",
    "idle cost",
    "cluster idle cost"
   ],
   "local": true,
   "short": "AWS line items that split a shared EKS, ECS or AWS PCS instance's cost among its pods or tasks.",
   "more": "Per hour, each pod gets the larger of the CPU and memory it reserved and used, with CPU and memory weighted 9 to 1, priced from the instance's amortized cost. Unused capacity is computed as unused cost and given to the pods in proportion. You turn it on in Cost Management preferences and include it in the CUR export.",
   "ex": "A $30,000 cluster splits into $20,000 for three product namespaces, $3,000 for platform tools and $7,000 of unused capacity.",
   "vs": "Cost Categories split charges divide whole costs by a rule and appear only on the categories page.",
   "test": "Explain why a pod that requests 1 vCPU and uses 0.1 still pays for 1.",
   "see": [
    "amortized-cost"
   ],
   "topics": [
    "aws-core",
    "k8s"
   ],
   "roles": [
    "devops",
    "analyst"
   ],
   "imp": {
    "devops": "more",
    "analyst": "more"
   },
   "from": [
    "gaps-infra-2026-12-23:split-cost-allocation-data"
   ]
  },
  {
   "id": "focus-spec",
   "term": "FOCUS",
   "full": "FinOps Open Cost and Usage Specification",
   "topic": "aws-core",
   "match": [
    "focus data",
    "focus specification",
    "finops open cost and usage specification"
   ],
   "local": true,
   "short": "A common format for cloud and SaaS billing data, published by the FinOps Foundation.",
   "more": "Version 1.5 was ratified on December 3, 2026. It adds AI model billing, a principal ID and an allocated service column for split shared costs, and removes or renames no columns. As of December 2026 AWS, Azure and Google Cloud list FOCUS 1.2 support, and Snowflake and Databricks list 1.3.",
   "ex": "An AWS Data Exports job can deliver FOCUS 1.2 with AWS columns to S3, next to a CUR 2.0 export.",
   "vs": "The CUR is AWS's own format with AWS-only columns.",
   "test": "Say why a company with three clouds and Snowflake would build its showback on FOCUS.",
   "see": [
    "showback"
   ],
   "topics": [
    "aws-core",
    "saas",
    "industry"
   ],
   "roles": [
    "analyst",
    "devops"
   ],
   "imp": {
    "analyst": "less",
    "devops": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:focus-spec"
   ]
  },
  {
   "id": "yb-tablet",
   "term": "Tablet (YugabyteDB)",
   "full": "",
   "topic": "databases",
   "match": [
    "tablet",
    "tablets",
    "tablet peer",
    "tablet leader"
   ],
   "local": true,
   "short": "One piece of a YugabyteDB table: a range of hash values or of keys, stored as several copies on different servers.",
   "more": "YugabyteDB splits each table into tablets by its primary key and keeps one copy per replication factor. The copies form a Raft group with one leader. Large tablets split on their own, and a hash-sharded table can have at most 64K tablets.",
   "ex": "A table with replication factor 3 and 12 tablets has 36 tablet copies, 12 of them leaders.",
   "vs": "SingleStore calls its pieces partitions and copies them to a paired leaf instead of using Raft.",
   "test": "Asked what `yb-admin list_tablets` shows, or why one tablet is hot.",
   "see": [
    "consistent-hashing",
    "mongodb-shard-key",
    "raft-consensus"
   ],
   "topics": [
    "databases"
   ],
   "roles": [
    "support",
    "data-ai"
   ],
   "imp": {
    "support": "more",
    "data-ai": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:yb-tablet"
   ]
  },
  {
   "id": "raft-consensus",
   "term": "Raft",
   "full": "Raft consensus algorithm",
   "topic": "databases",
   "match": [
    "raft",
    "raft group",
    "raft log"
   ],
   "local": true,
   "short": "A way for a group of servers to agree on one ordered log of changes: a leader proposes, and a majority makes each entry final.",
   "more": "Time is split into terms, and each term starts with an election; a candidate needs votes from a majority to lead. The leader appends each change to its log and copies it to the followers, and an entry is committed once a majority has it. Five servers survive two failures.",
   "ex": "In a YugabyteDB tablet with 3 copies, a write is acknowledged once the leader and one follower have stored it.",
   "vs": "KRaft is Raft for Kafka's own metadata; YugabyteDB runs one Raft group per tablet.",
   "test": "Asked why replication factor 4 survives no more failures than 3.",
   "see": [
    "kraft",
    "read-write-quorum"
   ],
   "topics": [
    "databases"
   ],
   "roles": [
    "support",
    "data-ai"
   ],
   "imp": {
    "support": "more",
    "data-ai": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:raft-consensus"
   ]
  },
  {
   "id": "leader-lease",
   "term": "Leader lease",
   "full": "",
   "topic": "databases",
   "match": [
    "leader lease",
    "leader leases"
   ],
   "local": true,
   "short": "A short period, 2 seconds by default in YugabyteDB, during which only the current tablet leader may serve reads and writes.",
   "more": "A new leader must wait until any old leader's lease has run out before it serves. So an old leader cut off by the network cannot answer reads with stale data while a new leader takes writes.",
   "ex": "After a network split, the new leader waits for the old leader's 2-second lease to run out, so clients see a short pause.",
   "vs": "A lease needs no synchronized clocks across servers, only clocks that drift at a bounded rate; the max clock skew setting is about ordering writes.",
   "test": "Asked how a database stops two leaders from answering at the same time.",
   "see": [
    "raft-consensus"
   ],
   "topics": [
    "databases"
   ],
   "roles": [
    "support",
    "data-ai"
   ],
   "imp": {
    "support": "more",
    "data-ai": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:leader-lease"
   ]
  },
  {
   "id": "hybrid-logical-clock",
   "term": "Hybrid logical clock",
   "full": "HLC",
   "topic": "databases",
   "match": [
    "hybrid logical clock",
    "hybrid logical clocks",
    "hybrid timestamp"
   ],
   "local": true,
   "short": "A timestamp made of the physical time and a counter, which YugabyteDB uses to order row versions across servers.",
   "more": "Each server's HLC only moves forward. Servers send their HLC on every message, and the one with the lower value moves up to match. Each row version carries the hybrid timestamp of its write.",
   "ex": "A read at hybrid time T sees every version stamped up to T, as long as no two clocks differ by more than the maximum clock skew.",
   "vs": "NTP and chrony keep the physical clocks close; the HLC builds on those clocks to order events.",
   "test": "Asked why clock skew matters to a database's consistency.",
   "see": [
    "ntp",
    "clock-skew"
   ],
   "topics": [
    "databases"
   ],
   "roles": [
    "support",
    "data-ai"
   ],
   "imp": {
    "support": "more",
    "data-ai": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:hybrid-logical-clock"
   ]
  },
  {
   "id": "clock-skew",
   "term": "Clock skew",
   "full": "",
   "topic": "databases",
   "match": [
    "clock skew",
    "max_clock_skew_usec",
    "restart read required"
   ],
   "local": true,
   "short": "How far two servers' clocks differ. YugabyteDB assumes at most `max_clock_skew_usec`, 500 ms by default.",
   "more": "A server that finds more skew than that is shut down. Within the window, a read cannot tell whether a write stamped just after its read time came first, so YSQL may raise `Restart read required`, which it retries for you in some cases.",
   "ex": "If a server's clock runs 700 ms ahead, past the 500 ms default, YugabyteDB shuts that server down until chrony fixes the clock.",
   "vs": "Replication lag is how far a copy is behind in data; clock skew is how far apart the clocks are.",
   "test": "Shown `Restart read required` and asked what causes it and what the app must do.",
   "see": [
    "ntp",
    "hybrid-logical-clock"
   ],
   "topics": [
    "databases",
    "linux"
   ],
   "roles": [
    "support",
    "data-ai"
   ],
   "imp": {
    "support": "more",
    "data-ai": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:clock-skew"
   ]
  },
  {
   "id": "xcluster",
   "term": "xCluster",
   "full": "xCluster replication",
   "topic": "databases",
   "match": [
    "xcluster"
   ],
   "local": false,
   "short": "YugabyteDB's asynchronous copy of data from one cluster to another, in one direction or both.",
   "more": "Writes commit on the source without waiting for the target, so they stay fast, and a disaster loses the changes not yet copied, typically under a second. Transactional mode gives consistent reads on the target but allows no writes there.",
   "ex": "A standby cluster in a second region receives every change from the main cluster and takes over if the main region fails.",
   "vs": "A cluster stretched across regions copies synchronously with Raft: slower writes, and no loss of committed data.",
   "test": "Asked to choose between xCluster and a stretched cluster for a given recovery point.",
   "see": [
    "asynchronous-replication",
    "synchronous-replication"
   ],
   "topics": [
    "databases"
   ],
   "roles": [
    "support",
    "data-ai"
   ],
   "imp": {
    "support": "more",
    "data-ai": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:xcluster"
   ]
  },
  {
   "id": "reference-table",
   "term": "Reference table",
   "full": "",
   "topic": "databases",
   "match": [
    "reference table",
    "reference tables"
   ],
   "local": true,
   "short": "A small SingleStore table copied in full to every node, so joins to it never move rows.",
   "more": "Created with `CREATE REFERENCE TABLE`. Writes go synchronously to the aggregators and asynchronously to the leaves, so they are slow. SingleStore advises them for small dimension tables that change slowly, at most a few million rows, each with a primary key.",
   "ex": "A 200-row `countries` table that every sales query joins.",
   "vs": "Redshift's ALL distribution style is the same idea: a full copy of a small table on every node.",
   "test": "Asked how to make a join to a small lookup table local without changing the large table.",
   "see": [
    "spark-broadcast-join",
    "singlestore-aggregator"
   ],
   "topics": [
    "databases",
    "sql"
   ],
   "roles": [
    "support",
    "data-ai"
   ],
   "imp": {
    "support": "more",
    "data-ai": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:reference-table"
   ]
  },
  {
   "id": "singlestore-aggregator",
   "term": "Aggregator and leaf (SingleStore)",
   "full": "",
   "topic": "databases",
   "match": [
    "master aggregator",
    "child aggregator",
    "child aggregators",
    "leaf node",
    "leaf nodes"
   ],
   "local": true,
   "short": "SingleStore's two kinds of node: aggregators take queries and combine results, leaves store the partitions and do the work.",
   "more": "There is exactly one master aggregator, which runs all DDL and failover, and zero or more child aggregators. A typical cluster has about 5 leaves per aggregator.",
   "ex": "A query with an equality filter on the whole shard key goes from the aggregator to one partition; a `GROUP BY` on other columns runs on every leaf, and `Gather` brings the results back.",
   "vs": "Redshift's leader node and compute nodes play the same two roles.",
   "test": "Asked where DDL runs, or what `Gather` means in a plan.",
   "see": [
    "reference-table"
   ],
   "topics": [
    "databases"
   ],
   "roles": [
    "support",
    "data-ai"
   ],
   "imp": {
    "support": "more",
    "data-ai": "less"
   },
   "from": [
    "gaps-infra-2026-12-23:singlestore-aggregator"
   ]
  }
 ]);

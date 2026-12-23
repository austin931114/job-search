// Quiz questions on infrastructure and operations topics the interview cards of 2026-12-23 found missing (guide: data/guide/gaps-infra.js).
// Original practice questions written from the source in s. Fields: id, t (primary topic), topics, roles, imp, q, x (exhibit), o (options),
// a (right option indexes), e (explanation), w (why each option is wrong, empty for right ones), s (source), from.
window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
   "id": "ginf-otel-01",
   "t": "obs",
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
   "q": "Your API marks its server spans as Error whenever a client asks for an order that does not exist and gets a 404. The error-rate SLO is burning. What do the OpenTelemetry HTTP conventions say?",
   "o": [
    "Mark 4xx server spans as Error, because the request did not succeed",
    "Leave the server span's status unset for a 4xx; the calling client's span should be the error",
    "Mark 4xx server spans as Ok, so they count as good events",
    "Drop 4xx spans in the Collector, because they are the clients' mistakes"
   ],
   "a": [
    1
   ],
   "e": "The HTTP span conventions say a server span's status MUST stay unset for 4xx codes, and a client span SHOULD be set to Error. A 5xx makes the span an error. So a missing order counts against the caller, not against your service's error rate, and an instrumentation that marks 404s as errors makes the SLO burn for other people's mistakes.",
   "w": [
    "That counts the client's mistake as your failure, which is exactly what the rule avoids.",
    "",
    "OpenTelemetry says it is rarely necessary to set Ok; unset already means no error was recorded.",
    "Dropping them hides real traffic and skews counts; the status rule is enough."
   ],
   "s": "https://opentelemetry.io/docs/specs/semconv/http/http-spans/",
   "from": [
    "gaps-infra-2026-12-23:ginf-otel-01"
   ]
  },
  {
   "id": "ginf-otel-02",
   "t": "obs",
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
   "q": "A team sets the variables below in every service, then adds a Collector whose tail sampling policy keeps every trace with an error. Most failed checkouts still have no trace. Why?",
   "x": "OTEL_TRACES_SAMPLER=parentbased_traceidratio\nOTEL_TRACES_SAMPLER_ARG=0.1",
   "o": [
    "The policy needs a longer `decision_wait` to see the errors",
    "The Collector cannot read span status from OTLP data",
    "The SDK keeps about 1 trace in 10, chosen when each trace starts, so most failed ones never reach the Collector",
    "`parentbased_traceidratio` samples by status, so errors need an argument of 1.0"
   ],
   "a": [
    2
   ],
   "e": "Head sampling decides when a trace starts, from its trace ID, before anyone knows it will fail. With a ratio of 0.1 the SDKs export about one trace in ten, and the tail sampler can only keep the errors among those. Leave the SDK at its default, `parentbased_always_on`, and let the tail decide.",
   "w": [
    "`decision_wait` is how long the Collector waits for a trace's spans; it cannot bring back traces that were never sent.",
    "Span status is part of OTLP data, and the `status_code` policy reads it.",
    "",
    "The ratio sampler looks only at the trace ID and knows nothing about errors."
   ],
   "s": "https://opentelemetry-python.readthedocs.io/en/latest/sdk/trace.sampling.html",
   "from": [
    "gaps-infra-2026-12-23:ginf-otel-02"
   ]
  },
  {
   "id": "ginf-otel-03",
   "t": "obs",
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
   "q": "A customer keeps 1 trace in 4 in the OpenTelemetry SDK (`OTEL_TRACES_SAMPLER_ARG=0.25`) and sends them to Honeycomb. Their request count there is about a quarter of the load balancer's. What fixes the count?",
   "o": [
    "Add the resource attribute `SampleRate=4`, so Honeycomb weighs each event as 4",
    "Divide every COUNT by 4 in a calculated field",
    "Use COUNT_DISTINCT of `trace.trace_id`, which corrects for sampling",
    "Raise the dataset's retention, so Honeycomb keeps every event"
   ],
   "a": [
    0
   ],
   "e": "Honeycomb weighs sampled data by its sample rate. For a `TraceIdRatioBased` sampler of 1/N, its Python guide says to create a resource attribute `SampleRate` with the value N, a positive integer, for example `OTEL_RESOURCE_ATTRIBUTES=\"SampleRate=4\"`. Then counts, sums and percentiles are scaled back up.",
   "w": [
    "",
    "Dividing makes the count smaller still; it has to be multiplied by 4, which Honeycomb does once it knows the rate.",
    "Honeycomb says COUNT_DISTINCT does not compensate for the sample rate.",
    "Retention is how long data is kept; the dropped traces were never sent."
   ],
   "s": "https://docs.honeycomb.io/send-data/python/opentelemetry-sdk/",
   "from": [
    "gaps-infra-2026-12-23:ginf-otel-03"
   ]
  },
  {
   "id": "ginf-otel-04",
   "t": "obs",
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
   "q": "A board groups spans by `http.response.status_code`. Spans from one team, who set that attribute by hand, fill it. Spans from the Python services, which use the Flask instrumentation, have only `http.status_code`. What explains it?",
   "o": [
    "Flask spans don't record status codes, so add them by hand",
    "The backend renames attributes per dataset",
    "`http.status_code` is the stable name, and the other team is wrong",
    "Python instrumentations keep the older names unless `OTEL_SEMCONV_STABILITY_OPT_IN` is set, for example to `http/dup`"
   ],
   "a": [
    3
   ],
   "e": "As of December 2026, the OpenTelemetry Python docs say that when the variable is unset, instrumentations keep emitting the previous experimental conventions. `http` switches to the stable names and stops the old ones; `http/dup` sends both, which helps while boards and alerts move to the new names.",
   "w": [
    "The status code is there, under the older name `http.status_code`.",
    "The backend stores the names it receives; the two services send different names.",
    "The stable name is `http.response.status_code`; `http.status_code` is the old one.",
    ""
   ],
   "s": "https://opentelemetry.io/docs/languages/python/instrumentation/",
   "from": [
    "gaps-infra-2026-12-23:ginf-otel-04"
   ]
  },
  {
   "id": "ginf-otel-05",
   "t": "obs",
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
   "q": "An alert says errors are up. In Datadog's Log Explorer you want the checkout service's error logs whose attribute `http.status_code` is 503. Which query fits?",
   "o": [
    "`@service:checkout @status:error http.status_code:503`",
    "`service=checkout AND status=error AND http.status_code=503`",
    "`service:checkout status:error @http.status_code:503`",
    "`checkout error 503`, because free text searches every attribute"
   ],
   "a": [
    2
   ],
   "e": "In Datadog's search syntax, reserved attributes such as `service` and `status` are written without `@`, other attributes take an `@` prefix, and a space means AND. Free text searches the message and a few fields, not every attribute; `*:503` would search all attributes.",
   "w": [
    "It has the prefixes backwards: reserved attributes take no `@`, and other attributes need one.",
    "The syntax is `key:value` with a colon, not `=`.",
    "",
    "Free text looks at the message and some fields, so a 503 held only in an attribute can be missed."
   ],
   "s": "https://docs.datadoghq.com/logs/explorer/search_syntax/",
   "from": [
    "gaps-infra-2026-12-23:ginf-otel-05"
   ]
  },
  {
   "id": "ginf-otel-06",
   "t": "sre",
   "topics": [
    "sre",
    "obs"
   ],
   "roles": [
    "devops",
    "solutions"
   ],
   "imp": {
    "devops": "less",
    "solutions": "more"
   },
   "q": "An SRE runs three Collector instances behind a round-robin load balancer, each with the same tail sampling policy that keeps traces with errors. Kept error traces often lack spans from some services. What is the fix?",
   "o": [
    "Raise `num_traces`, so each instance holds more traces",
    "Put a first layer of Collectors with the load balancing exporter, which sends all spans of a trace to the same tail sampling instance",
    "Change the policy from `status_code` to `probabilistic`",
    "Lower `decision_wait`, so each instance decides before spans move on"
   ],
   "a": [
    1
   ],
   "e": "The tail sampling processor needs every span of a trace on the same Collector instance. Round robin spreads one trace over three instances, and each decides on its own fragment. The processor's README suggests two layers: the load balancing exporter in front, which routes by trace ID, and the tail samplers behind it.",
   "w": [
    "More room helps when traces are evicted for lack of memory; it does not bring the missing spans to the right instance.",
    "",
    "A probabilistic policy also decides per instance, and it would stop keeping every error.",
    "A shorter wait makes it more likely that late spans miss the decision."
   ],
   "s": "https://github.com/open-telemetry/opentelemetry-collector-contrib/blob/main/processor/tailsamplingprocessor/README.md",
   "from": [
    "gaps-infra-2026-12-23:ginf-otel-06"
   ]
  },
  {
   "id": "ginf-cloudcost-01",
   "t": "aws-core",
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
   "q": "Finance set up a Cost Categories split charge rule that spreads the shared networking account across three teams in proportion to their spend. The split looks right on the cost categories page, but your CUR 2.0 query and Cost Explorer still show the networking account unsplit. Why?",
   "o": [
    "The rule needs 24 hours to process, and then the CUR will show the split",
    "Split charge results appear only on the cost categories page; they do not change Cost Explorer or the CUR, so the split must be repeated in your own model",
    "Split charges work only on tags, and the networking account has no tags",
    "The CUR does not hold amortized cost, and split charges need it"
   ],
   "a": [
    1
   ],
   "e": "AWS says split charge results appear on the cost categories details page and do not appear in, or change, the Cost and Usage Report or Cost Explorer. For showback built on the CUR, apply the same proportional rule in your own SQL or tool.",
   "w": [
    "Waiting does not help: the split never reaches the CUR or Cost Explorer.",
    "",
    "Split charges work on cost category values, and categories can be defined by account, not only by tag.",
    "The CUR has the Savings Plan and reservation columns that amortized cost is built from; the cost type is not why the split is missing."
   ],
   "s": "https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/splitcharge-cost-categories.html",
   "from": [
    "gaps-infra-2026-12-23:ginf-cloudcost-01"
   ]
  },
  {
   "id": "ginf-cloudcost-02",
   "t": "aws-core",
   "topics": [
    "aws-core"
   ],
   "roles": [
    "analyst",
    "devops"
   ],
   "imp": {
    "analyst": "more",
    "devops": "more"
   },
   "q": "On November 16 the platform team added the tag `product` to every resource and activated the key. Finance wants all of November allocated by product, so you request a cost allocation tag backfill from November 1. What will November show?",
   "o": [
    "Every November cost allocated by product, because the backfill copies the new tags onto earlier usage",
    "Nothing new, because a backfill only covers months before the current one",
    "An error, because a key can be backfilled only 24 hours after activation",
    "Usage from November 16 on allocated by product; usage from November 1 to 15 still untagged, so it needs an account rule or a documented split"
   ],
   "a": [
    3
   ],
   "e": "A backfill applies the tag key's current activation status to past months, from the first day of the current month or of up to 12 earlier months. It does not add tags to past usage: costs from before a resource had the tag stay untagged.",
   "w": [
    "The backfill changes activation status, not the tags on past usage.",
    "A backfill can start on the first day of the current month.",
    "There is no such wait; the limit is one backfill request at a time, at most once every 24 hours.",
    ""
   ],
   "s": "https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/cost-allocation-backfill.html",
   "from": [
    "gaps-infra-2026-12-23:ginf-cloudcost-02"
   ]
  },
  {
   "id": "ginf-cloudcost-03",
   "t": "saas",
   "topics": [
    "saas",
    "aws-core"
   ],
   "roles": [
    "analyst",
    "devops"
   ],
   "imp": {
    "analyst": "more",
    "devops": "less"
   },
   "q": "In Cost Explorer's default view, the platform account shows $87,600 on September 3 for a 1-year All Upfront Savings Plan and almost nothing for it afterwards. Product managers ask why their September cost tripled. Which cost view should the monthly showback use?",
   "o": [
    "Amortized cost, which spreads upfront and recurring commitment fees across the term",
    "Unblended cost, because it matches the invoice line by line",
    "Blended cost, which averages rates across the organization",
    "Net unblended cost, which subtracts discounts"
   ],
   "a": [
    0
   ],
   "e": "Billing data is cash basis, so AWS charges a one-year All Upfront Savings Plan in full in the month you buy it. The amortized view spreads it over the term, so each month carries the hours it covers: $87,600 / 8,760 hours = $10 an hour, about $7,200 in a 30-day month.",
   "w": [
    "",
    "Unblended keeps the whole fee in September, which is the complaint.",
    "Blended cost averages rates across the accounts of an organization; it is not the view that spreads an upfront fee.",
    "Net unblended is cost after discounts; it still shows the fee when it was charged."
   ],
   "s": "https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/invoice.html",
   "from": [
    "gaps-infra-2026-12-23:ginf-cloudcost-03"
   ]
  },
  {
   "id": "ginf-cloudcost-04",
   "t": "aws-core",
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
   "q": "Last month's Compute Savings Plan reports show utilization of 100 percent and coverage of 40 percent. Compute usage has been steady for six months, and no migration is planned. What does this tell you?",
   "o": [
    "The plan is too big, and unused commitment is wasted",
    "Coverage under 50 percent means the plan is not being applied, so open a support case",
    "The plan is fully used, but 60 percent of eligible usage still pays on-demand rates, so a further commitment on the steady base may save money",
    "Nothing: utilization is the only number that matters"
   ],
   "a": [
    2
   ],
   "e": "Utilization is the share of the commitment used. Coverage is the on-demand equivalent of covered usage divided by all eligible usage, covered or billed on demand. Full use with low coverage on steady usage is the case for buying more, in steps.",
   "w": [
    "At 100 percent utilization no commitment is wasted.",
    "Low coverage means there is more eligible usage than commitment, not a fault.",
    "",
    "Coverage shows how much eligible usage still pays on-demand rates, so both numbers matter."
   ],
   "s": "https://docs.aws.amazon.com/savingsplans/latest/userguide/ce-sp-cr-metrics.html",
   "from": [
    "gaps-infra-2026-12-23:ginf-cloudcost-04"
   ]
  },
  {
   "id": "ginf-cloudcost-05",
   "t": "aws-core",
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
   "q": "This Cost Anomaly Detection alert arrives on Thursday morning. What is the best first step?",
   "x": "Anomaly: about $1,850 a day above normal since Tuesday\nRoot cause 1: service EC2 - Other, account data-pipeline-prod, Region us-east-1, usage type NatGateway-Bytes",
   "o": [
    "Buy a Compute Savings Plan to cover the new spend",
    "Ask the owner of data-pipeline-prod what changed on Tuesday, such as a job that now sends its traffic through a NAT gateway",
    "Raise the monitor's threshold so the alert stops",
    "Wait for the month's invoice to confirm the cost"
   ],
   "a": [
    1
   ],
   "e": "Each anomaly lists root causes ranked by dollar impact, by service, account, Region and usage type. Cost Explorer puts NAT gateways under EC2 - Other, and NatGateway-Bytes is data the gateway processed, so find the account's owner and Tuesday's change, then fix it or mark it expected.",
   "w": [
    "A Compute Savings Plan applies to EC2 instance, Fargate and Lambda usage, not to NAT gateway data, and the cause is still unknown.",
    "",
    "A higher threshold hides a real $1,850 a day.",
    "Waiting costs about $1,850 for every day the cause keeps running."
   ],
   "s": "https://docs.aws.amazon.com/cost-management/latest/userguide/manage-ad.html",
   "from": [
    "gaps-infra-2026-12-23:ginf-cloudcost-05"
   ]
  },
  {
   "id": "ginf-cloudcost-06",
   "t": "aws-core",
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
   "q": "On a shared EKS node, pod A requests 1 vCPU and uses 0.1, and pod B requests 1 vCPU and uses 1.9. With split cost allocation data, how much vCPU is each pod charged for in that hour?",
   "o": [
    "A 0.1 and B 1.9, by use only",
    "A 1 and B 1, by requests only",
    "A 1 and B 1.9, the larger of request and use",
    "Half the node each, split evenly"
   ],
   "a": [
    2
   ],
   "e": "AWS allocates each pod the maximum of its reserved and used CPU and memory, hour by hour, and prices that from the instance's amortized cost. The OpenCost specification uses the same rule, max(request, usage).",
   "w": [
    "By use alone, pod A pays almost nothing while its request blocks capacity others cannot use.",
    "By requests alone, pod B's use above its request rides free.",
    "",
    "An even split ignores what each pod reserved and used."
   ],
   "s": "https://docs.aws.amazon.com/cur/latest/userguide/example-split-cost-allocation-data.html",
   "from": [
    "gaps-infra-2026-12-23:ginf-cloudcost-06"
   ]
  },
  {
   "id": "ginf-distsql-01",
   "t": "databases",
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
   "q": "A YugabyteDB cluster has replication factor 3, with one copy of every tablet in each of 3 zones. One zone goes dark. What happens to the tablets whose leader was in that zone?",
   "o": [
    "They stop taking writes until the zone comes back, because every tablet has lost a copy.",
    "The two copies left elect a new leader about 3 seconds after the heartbeats stop, and reads and writes go on.",
    "The followers keep taking writes without a leader and merge them when the zone returns.",
    "Each tablet switches to asynchronous copying, so a write needs only one copy until the zone returns."
   ],
   "a": [
    1
   ],
   "e": "Two copies of three are still a majority, so Raft elects a new leader. A follower calls an election after 6 missed heartbeats of 500 ms, and Yugabyte gives 3 seconds as the recovery time for a zone outage. One more failure now would leave no majority.",
   "w": [
    "Two copies of three are a majority, so Raft keeps going.",
    "",
    "Raft never takes writes without a leader; a write needs the leader and a majority.",
    "Raft has no asynchronous mode; every write needs a majority of the copies."
   ],
   "s": "https://docs.yugabyte.com/stable/architecture/docdb-replication/replication/",
   "from": [
    "gaps-infra-2026-12-23:ginf-distsql-01"
   ]
  },
  {
   "id": "ginf-distsql-02",
   "t": "databases",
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
   "q": "In a 3-server YugabyteDB cluster, one YB-TServer shuts itself down a few minutes after every restart. The other two are fine. That server was built by hand last week, outside the usual image. What do you check first?",
   "o": [
    "Free disk space on the server's data drive.",
    "Move the tablet leaders off it with `yb-admin master_leader_stepdown`.",
    "Its time sync, with `chronyc tracking`, because YugabyteDB shuts down a server whose clock skew passes `max_clock_skew_usec`.",
    "Raise `max_clock_skew_usec` on all servers so this one stays up."
   ],
   "a": [
    2
   ],
   "e": "YugabyteDB shuts down a YB-TServer or YB-Master when it detects clock skew larger than `max_clock_skew_usec` (500 ms by default). A server built outside the image may lack the chrony setup the others have. Fix its time source, then restart it.",
   "w": [
    "A disk check is fine later, but one hand-built server that fails on a timer points to its clock first.",
    "That command moves the YB-Master leader, not tablet leaders, and it does not fix the clock.",
    "",
    "A larger value hides the drift and widens the window of uncertain reads for every query; fix the clock instead."
   ],
   "s": "https://docs.yugabyte.com/stable/deploy/manual-deployment/system-config/",
   "from": [
    "gaps-infra-2026-12-23:ginf-distsql-02"
   ]
  },
  {
   "id": "ginf-distsql-03",
   "t": "databases",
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
   "q": "A SingleStore customer says a join of two tables is slow. Here is the plan; read it from the bottom up. What does it tell you?",
   "x": "EXPLAIN SELECT * FROM t,ct WHERE t.id = ct.b;\nProject [t.id, t.a, t.b, r0.a_1, r0.b_2]\nGather partitions:all est_rows:1\nProject [t.id, t.a, t.b, r0.a_1, r0.b_2] est_rows:1 est_select_cost:3\nNestedLoopJoin\n|---IndexSeek db1.t, PRIMARY KEY (id) scan:[id = r0.b_2] est_table_rows:1 est_filtered:1\nTableScan r0 storage:list stream:no\nRepartition [ct.a AS a_1, ct.b AS b_2] AS r0 shard_key:[b_2] est_rows:1\nColumnStoreScan db1.ct, KEY a (a) USING CLUSTERED COLUMNSTORE est_table_rows:1 est_filtered:1",
   "o": [
    "The rows of `ct` are hashed again on `b` and sent to other leaves, because `ct` is stored by `a`; sharding `ct` on `b`, or a small reference table on the other side, would make the join local.",
    "`t` has no index on `id`, so every leaf scans all of `t`; add an index on `t.id`.",
    "The aggregator sorts the whole result; drop the sort to speed it up.",
    "`ct` is a rowstore table in memory, and it must be written to disk before the join."
   ],
   "a": [
    0
   ],
   "e": "`Repartition ... AS r0 shard_key:[b_2]` means SingleStore redistributes `ct` so it is hash-partitioned on the join column. That happens because the shard key of `ct` is `a`. Tables joined on their shard keys join locally, with no data movement.",
   "w": [
    "",
    "`IndexSeek db1.t, PRIMARY KEY (id)` shows the lookup already uses the primary key.",
    "There is no sort in the plan: no `ORDER BY` and no `GatherMerge`. `Repartition` moves rows; it does not sort them.",
    "`ColumnStoreScan` shows that `ct` is a columnstore table."
   ],
   "s": "https://docs.singlestore.com/cloud/query-data/query-plan-operations",
   "from": [
    "gaps-infra-2026-12-23:ginf-distsql-03"
   ]
  },
  {
   "id": "ginf-distsql-04",
   "t": "databases",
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
   "q": "An `orders` table in YugabyteDB YSQL takes heavy inserts all day. Most queries ask for one customer's orders from the last week. Which primary key fits best?",
   "o": [
    "`PRIMARY KEY (created_at ASC)`",
    "`PRIMARY KEY (order_id HASH)`",
    "`PRIMARY KEY (created_at HASH)`",
    "`PRIMARY KEY (customer_id HASH, created_at DESC)`"
   ],
   "a": [
    3
   ],
   "e": "Hashing on the customer spreads the inserts over all tablets, and rows that share a customer are stored in order of `created_at`, so one customer's week is one short ordered read. YSQL hashes the HASH columns and keeps rows with the same hash columns in the order of the range column.",
   "w": [
    "Range sharding on a time that only grows sends every new insert to the last tablet, a hot spot.",
    "Writes spread well, but nothing in the key finds one customer's week, so the query asks every tablet.",
    "Hashing a time spreads the writes, but a time range then needs every tablet, because hash sharding makes range queries inefficient.",
    ""
   ],
   "s": "https://docs.yugabyte.com/stable/api/ysql/the-sql-language/statements/ddl_create_table/",
   "from": [
    "gaps-infra-2026-12-23:ginf-distsql-04"
   ]
  },
  {
   "id": "ginf-distsql-05",
   "t": "databases",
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
   "q": "A bank runs YugabyteDB and must not lose a committed payment if a whole region fails. It accepts slower writes. Which setup fits?",
   "o": [
    "Two clusters with xCluster replication in one direction.",
    "One cluster stretched over three regions, with replication factor 3 and one copy in each region.",
    "One cluster in one region, with read replicas in a second region.",
    "Two clusters with xCluster replication in both directions."
   ],
   "a": [
    1
   ],
   "e": "In a stretched cluster every write waits for a majority of copies across regions, so a lost region loses nothing committed; the price is a round trip to another region on every write. xCluster is asynchronous and loses the changes not yet copied.",
   "w": [
    "xCluster is asynchronous; its lag, typically under a second, is lost in a disaster.",
    "",
    "Read replicas copy asynchronously and do not vote in Raft; they speed up far reads but do not protect writes.",
    "Both directions are still asynchronous, and conflicting writes are settled by last writer wins."
   ],
   "s": "https://docs.yugabyte.com/stable/architecture/docdb-replication/async-replication/",
   "from": [
    "gaps-infra-2026-12-23:ginf-distsql-05"
   ]
  }
 ]);

// Practice exercises for infrastructure and operations topics the interview cards of 2026-12-23 found missing (guide: data/guide/gaps-infra.js).
// Original items written from the source in src.
window.SCEN = (window.SCEN || []).concat([
  {
   "id": "ginf-otel-s1",
   "type": "debug",
   "roles": [
    "solutions",
    "devops",
    "data-ai"
   ],
   "topics": [
    "obs",
    "sre"
   ],
   "title": "Checkout and payments show up as two traces",
   "area": "Observability",
   "scenario": "Last week the payments team replaced the client that checkout uses to call them with a new in-house HTTP client. Since then, every checkout in the tracing backend appears as two traces: one with the checkout spans, one with the payments spans. Both services still send spans, and both keep the default sampler.",
   "exhibit": "service   span            trace_id                          parent\ncheckout  POST /checkout  4bf92f3577b34da6a3ce929d0e0e4736  (none)\ncheckout  charge_card     4bf92f3577b34da6a3ce929d0e0e4736  POST /checkout\npayments  POST /charges   8d1b6c0e4e2f4a7a9c3b5d7f1e2a4c6b  (none)\n\nHeaders payments received:\n  Host: payments.internal\n  Content-Type: application/json\n  Authorization: Bearer ***",
   "options": [
    {
     "t": "Payments uses another `service.name`, so the backend can't join the two.",
     "why": "Wrong. Every service in a trace has its own name; spans join by the trace ID that `traceparent` carries."
    },
    {
     "t": "The default sampler dropped the parent span in payments.",
     "why": "Wrong. The default, `parentbased_always_on`, keeps new traces and follows a parent's decision. Nothing was dropped: payments never learned there was a parent."
    },
    {
     "t": "The new client sends no `traceparent` header. Use an instrumented client, or inject the context into the headers before each call.",
     "why": "Right. The payments span has a new trace ID and no parent, and the headers it received carry no trace context. The propagator's `inject` writes `traceparent` into the outgoing headers, and the payments side, already instrumented, extracts it."
    },
    {
     "t": "The two hosts' clocks differ, so the backend splits the spans.",
     "why": "Wrong. Clock skew can shift bars in the waterfall, but spans are joined by IDs, not by time."
    }
   ],
   "a": 2,
   "src": "https://opentelemetry.io/docs/languages/python/propagation/",
   "from": [
    "gaps-infra-2026-12-23:ginf-otel-s1"
   ]
  },
  {
   "id": "ginf-otel-s2",
   "type": "debug",
   "roles": [
    "solutions"
   ],
   "topics": [
    "obs",
    "sre"
   ],
   "title": "Refinery keeps only some of the 500 errors",
   "area": "Observability",
   "scenario": "A customer added Refinery in front of Honeycomb. Their on-call engineers say that only some of the 500 errors on `/checkout` can be found in Honeycomb now, while before Refinery all of them were there. Every request has an `http.route`.",
   "exhibit": "RulesVersion: 2\nSamplers:\n  __default__:\n    RulesBasedSampler:\n      Rules:\n        - Name: sample routed traffic\n          Conditions:\n            - Field: http.route\n              Operator: exists\n          Sampler:\n            EMADynamicSampler:\n              GoalSampleRate: 20\n              FieldList:\n                - http.route\n        - Name: keep server errors\n          Conditions:\n            - Field: http.response.status_code\n              Operator: '>='\n              Value: 500\n              Datatype: int\n          SampleRate: 1\n        - Name: everything else\n          SampleRate: 10",
   "options": [
    {
     "t": "Move \"keep server errors\" above \"sample routed traffic\".",
     "why": "Right. Refinery reads rules in order and the first match wins. Every request has `http.route`, so the first rule samples the errors before the keep rule is ever reached."
    },
    {
     "t": "Raise `GoalSampleRate` to 50.",
     "why": "Wrong. A higher goal keeps fewer traces, so even fewer errors."
    },
    {
     "t": "Add `http.response.status_code` to the `FieldList`.",
     "why": "Wrong. Errors would form their own rare key and be kept more often, but the dynamic sampler still samples them; only a rule with `SampleRate: 1` keeps every one."
    },
    {
     "t": "Set `Scope: span` on the error rule.",
     "why": "Wrong. Scope decides whether all conditions must match one span; it does not change the order, and the rule is never reached."
    }
   ],
   "a": 0,
   "src": "https://docs.honeycomb.io/manage-data-volume/sample/honeycomb-refinery/sampling-methods/",
   "from": [
    "gaps-infra-2026-12-23:ginf-otel-s2"
   ]
  },
  {
   "id": "ginf-cloudcost-s1",
   "type": "mc",
   "roles": [
    "analyst",
    "devops"
   ],
   "topics": [
    "aws-core",
    "saas"
   ],
   "title": "The bill rose 18 percent",
   "area": "Cloud cost",
   "scenario": "October's AWS cost was $100,000 and November's is $118,000. The CFO wants the reason by Friday. You have Cost Explorer, a CUR 2.0 export and the tag reports. What do you do first?",
   "options": [
    {
     "t": "Ask every team to cut its spend by 18 percent.",
     "why": "Wrong. Nobody knows yet where the $18,000 came from, so a flat cut hits teams that did not grow."
    },
    {
     "t": "Buy a Savings Plan sized to November's spend.",
     "why": "Wrong. A commitment sized to a spike risks unused hours, and the cause is still unknown."
    },
    {
     "t": "Switch to amortized cost, group by service, account and cost category day by day, and split the $18,000 into usage changes and rate changes, such as a commitment that ended.",
     "why": "Right. The amortized view removes purchase-day spikes, daily grouping shows when it started, and the usage and rate split says whether to call an owner or the commitment plan."
    },
    {
     "t": "Wait for the issued invoice, because month-to-date data is estimated.",
     "why": "Wrong. The invoice comes days after month end; the daily data explains the change now, and the accrual is trued up later."
    }
   ],
   "a": 2,
   "src": "https://docs.aws.amazon.com/cost-management/latest/userguide/ce-advanced.html",
   "from": [
    "gaps-infra-2026-12-23:ginf-cloudcost-s1"
   ]
  },
  {
   "id": "ginf-cloudcost-s2",
   "type": "debug",
   "roles": [
    "devops",
    "analyst"
   ],
   "topics": [
    "aws-core",
    "k8s"
   ],
   "title": "Namespace costs do not add up to the cluster",
   "area": "Cloud cost",
   "scenario": "The platform team built November's showback from the split cost allocation columns of the CUR. The namespaces add up to $23,000, but the cluster's EC2 nodes cost $30,000 in the amortized view. Finance asks where $7,000 went.",
   "exhibit": "namespace    split cost\nsearch       $12,000\nbilling      $6,000\nmobile       $2,000\nmonitoring   $2,000\ningress      $1,000\nsum          $23,000\ncluster EC2 nodes, amortized: $30,000",
   "options": [
    {
     "t": "The CUR is missing a week of data, so wait for it to finish loading.",
     "why": "Wrong. A gap that equals capacity no pod used points to idle cost, not to late data."
    },
    {
     "t": "The $7,000 is unused node capacity. Split cost allocation data reports it as unused cost beside each pod's split cost; add it to the pods or show it as idle, but do not drop it.",
     "why": "Right. AWS computes the capacity no pod reserved or used and gives each pod a share of it as unused cost, so split cost plus unused cost adds back to the instance cost."
    },
    {
     "t": "Split cost allocation data uses unblended cost, so the Savings Plan share is missing.",
     "why": "Wrong. It prices pods from the instance's amortized cost, Savings Plan share included."
    }
   ],
   "a": 1,
   "src": "https://docs.aws.amazon.com/cur/latest/userguide/example-split-cost-allocation-data.html",
   "from": [
    "gaps-infra-2026-12-23:ginf-cloudcost-s2"
   ]
  },
  {
   "id": "ginf-distsql-s1",
   "type": "debug",
   "roles": [
    "support",
    "data-ai"
   ],
   "topics": [
    "databases"
   ],
   "title": "A payment update fails with a read restart",
   "area": "Distributed SQL",
   "scenario": "A customer's app on YugabyteDB YSQL moves money between accounts. Under heavy load, some transactions fail with the error below. The same transactions succeed when run again by hand. What is going on, and what do you tell the customer?",
   "exhibit": "BEGIN TRANSACTION ISOLATION LEVEL REPEATABLE READ;\nSELECT balance FROM accounts WHERE id = 7;\nUPDATE accounts SET balance = balance - 20 WHERE id = 7;\nERROR:  Query error: Restart read required",
   "options": [
    {
     "t": "A tablet leader moved during the transaction. Wait for the election and run it again unchanged.",
     "why": "Wrong. A read restart comes from the clock skew window, not from a leader election."
    },
    {
     "t": "The UPDATE met a row whose write may have committed within the clock skew window after the transaction's read time. It is not the first statement of the Repeatable Read transaction, so YugabyteDB cannot retry it for them: catch the error, roll back and retry the whole transaction, and check that every server's clock is synced.",
     "why": "Right. YugabyteDB retries read restarts for Read Committed statements, the first statement of a Repeatable Read transaction and single statements. Later statements return the error, so the app must retry the transaction."
    },
    {
     "t": "Raise `max_clock_skew_usec` to 2 seconds so the window is wide enough.",
     "why": "Wrong. A wider window makes more writes ambiguous, so more reads hit it."
    },
    {
     "t": "Run the transaction with `yb_read_from_followers` turned on.",
     "why": "Wrong. Follower reads apply only to read-only transactions and may return data up to 30 seconds old."
    }
   ],
   "a": 1,
   "src": "https://docs.yugabyte.com/stable/architecture/transactions/read-restart-error/",
   "from": [
    "gaps-infra-2026-12-23:ginf-distsql-s1"
   ]
  },
  {
   "id": "ginf-distsql-s2",
   "type": "mc",
   "roles": [
    "support",
    "data-ai"
   ],
   "topics": [
    "databases",
    "sql"
   ],
   "title": "A count got slow after a big load",
   "area": "Distributed SQL",
   "scenario": "A SingleStore customer's report counts orders for a set of customers. It got slow after a large load. The customer cannot change the schema this week. You ran `PROFILE` on the query; part of `SHOW PROFILE` is below. What do you do first?",
   "exhibit": "SHOW PROFILE;   (part of the output, from SingleStore's PROFILE docs)\nNestedLoopJoin actual_rows: 421 exec_time: 0ms\n|---IndexRangeScan orders AS o, KEY orders_fk1 (o_custkey) scan:[o_custkey = r1.c_custkey] est_table_rows:150,000,000 est_filtered:150,000,000 actual_rows: 421 exec_time: 532ms\nTableScan r1 storage:list stream:no est_table_rows:2,725,200 actual_rows: 122,424 exec_time: 29ms\nBroadcast [c.c_custkey] AS r1 distribution:direct est_rows:27,252 actual_rows: 40,808 exec_time: 19ms network_traffic: 334.326996 KB\nTableScan customer AS c, PRIMARY KEY (c_custkey) est_table_rows:150,000 est_filtered:27,252 actual_rows: 200,000 exec_time: 68ms",
   "options": [
    {
     "t": "Recreate `orders` tonight with a new shard key.",
     "why": "Wrong. A shard key cannot be changed in place, so this means a new table and a reload, which the customer cannot do this week, and the profile points to stale statistics first."
    },
    {
     "t": "Add leaves so each partition holds fewer rows.",
     "why": "Wrong. More leaves do not fix a plan built on wrong estimates."
    },
    {
     "t": "Run `ANALYZE TABLE` on both tables and profile again. The statistics are stale: the scan of `customer` expected a 150,000-row table and read 200,000 rows, and the broadcast sent 40,808 rows where it expected 27,252, so the plan was chosen on wrong numbers.",
     "why": "Right. In SingleStore's own example, after `ANALYZE TABLE` the plan changed to a hash join and ran faster."
    },
    {
     "t": "Turn `orders` into a reference table so the join is local.",
     "why": "Wrong. Reference tables are for small tables that rarely change; a 150-million-row table copied to every node would make every write slow."
    }
   ],
   "a": 2,
   "src": "https://docs.singlestore.com/cloud/reference/sql-reference/data-manipulation-language-dml/profile",
   "from": [
    "gaps-infra-2026-12-23:ginf-distsql-s2"
   ]
  }
 ]);

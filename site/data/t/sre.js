// Term cards, primary topic Monitoring and SLOs. Their sources are in the study guide section of the topic.
// Fields: as in the other term files, plus imp (how important the item is for a role: more, less or skip).
window.GLOSSARY = (window.GLOSSARY || []).concat([
  {
    "id": "golden-signals",
    "term": "Four golden signals",
    "topic": "sre",
    "match": [
      "golden signal"
    ],
    "short": "Latency, traffic, errors and saturation: the four things to measure first in any service that people use.",
    "more": "If you can have only four graphs, take these. They tell you that users are hurt, and roughly why.",
    "ex": "Checkout: time per order, orders per minute, failed payments, how full the connection pool is.",
    "vs": "CPU alone is not one of them. It can be part of saturation.",
    "test": "Which of the four moved first?",
    "see": [
      "p99",
      "slo",
      "monitor"
    ],
    "topics": [
      "sre",
      "design"
    ],
    "roles": [
      "support",
      "devops",
      "solutions"
    ],
    "imp": {
      "support": "less",
      "devops": "more",
      "solutions": "more"
    },
    "from": [
      "devops:golden-signals"
    ]
  },
  {
    "id": "saturation",
    "term": "Saturation",
    "topic": "sre",
    "match": [
      "saturation"
    ],
    "short": "How full a service is, in the part that runs out first: connections, memory, disk or threads.",
    "more": "Many systems get slow before they reach 100%, so set a target below that.",
    "ex": "Database connections: 85 of 100 in use.",
    "vs": "Traffic is how much comes in. Saturation is how much of the room is gone.",
    "test": "What runs out first when traffic doubles?",
    "see": [
      "golden-signals",
      "resource-requests"
    ],
    "topics": [
      "sre"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "less",
      "devops": "less"
    },
    "local": true,
    "from": [
      "devops:saturation"
    ]
  },
  {
    "id": "sli",
    "term": "SLI (service level indicator)",
    "topic": "sre",
    "match": [
      "SLI",
      "service level indicator"
    ],
    "short": "A number that says how good the service is for users: good requests divided by all requests.",
    "more": "Choose what a user would notice: did it work, and was it fast enough?",
    "ex": "99.95% of checkouts worked in under one second.",
    "vs": "The SLI is the measured number. The SLO is the target for it.",
    "test": "Would a customer complain if this number got worse?",
    "see": [
      "slo",
      "service-level-agreement",
      "error-budget"
    ],
    "topics": [
      "sre"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "less",
      "devops": "more"
    },
    "from": [
      "devops:sli"
    ]
  },
  {
    "id": "slo",
    "term": "SLO (service level objective)",
    "topic": "sre",
    "match": [
      "SLO",
      "service level objective"
    ],
    "short": "The target for an SLI, with a time window: 99.9% of requests succeed over 28 days.",
    "more": "100% is the wrong target. It costs too much, and nobody notices the difference from 99.999%.",
    "ex": "99.9% over 30 days allows about 43 minutes of full outage.",
    "vs": "An SLA is a contract, with a price if you miss it.",
    "test": "Ask three things: which requests, how good, over which time?",
    "see": [
      "sli",
      "service-level-agreement",
      "error-budget",
      "burn-rate"
    ],
    "topics": [
      "sre",
      "design"
    ],
    "roles": [
      "support",
      "devops",
      "solutions"
    ],
    "imp": {
      "support": "less",
      "devops": "more",
      "solutions": "less"
    },
    "from": [
      "devops:slo"
    ]
  },
  {
    "id": "error-budget",
    "term": "Error budget",
    "topic": "sre",
    "match": [
      "error budget"
    ],
    "short": "The part that's allowed to fail: 100% minus the SLO. With 99.9%, that's 0.1%.",
    "more": "Is there budget left? Release. Is it used up? New features wait, and the team repairs what broke. The rule is agreed on before.",
    "ex": "20 bad minutes out of 43 leave about half.",
    "vs": "It isn't a goal to use it up. It's room for change.",
    "test": "How much is left, and what used it?",
    "see": [
      "slo",
      "burn-rate"
    ],
    "topics": [
      "sre"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "less",
      "devops": "more"
    },
    "from": [
      "devops:error-budget"
    ]
  },
  {
    "id": "burn-rate",
    "term": "Burn rate",
    "topic": "sre",
    "match": [
      "burn rate"
    ],
    "short": "How fast the error budget is used. At 1, it lasts exactly for the whole window.",
    "more": "Errors now divided by errors allowed. Wake somebody when it's fast, and open a ticket when it's slow.",
    "ex": "1% errors with a 99.9% target is 10, so 30 days are gone in 3.",
    "vs": "The error rate alone doesn't say if it matters. The burn rate does.",
    "test": "At this speed, when is the budget gone?",
    "see": [
      "error-budget",
      "slo"
    ],
    "topics": [
      "sre"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "less",
      "devops": "less"
    },
    "from": [
      "devops:burn-rate"
    ]
  },
  {
    "id": "prometheus",
    "term": "Prometheus",
    "topic": "sre",
    "match": [
      "Prometheus"
    ],
    "short": "A widely used tool that fetches numbers from your services every few seconds, stores them, and checks alert rules.",
    "more": "It's pull: the app offers a page with numbers, and Prometheus reads it. Since Prometheus 3.0 (November 2024), it can also receive OpenTelemetry metrics pushed to it over OTLP, the OpenTelemetry protocol. Alertmanager sends the alerts. Grafana draws the graphs.",
    "ex": "rate(http_requests_total[5m])",
    "vs": "It's made for numbers over time. It isn't a log tool, and not for exact bills.",
    "test": "A graph has a gap: could Prometheus reach the app at that time?",
    "see": [
      "metric-counter",
      "metric-histogram",
      "label-cardinality"
    ],
    "topics": [
      "sre"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "less",
      "devops": "more"
    },
    "from": [
      "devops:prometheus"
    ]
  },
  {
    "id": "metric-counter",
    "term": "Counter and gauge",
    "topic": "sre",
    "match": [
      "counter",
      "gauge"
    ],
    "short": "A counter only goes up, such as all requests so far. A gauge goes up and down, such as memory in use.",
    "more": "A counter starts at 0 again when the app restarts. rate() takes care of that.",
    "ex": "http_errors_total is a counter. Its rate is errors per second.",
    "vs": "Alert on the rate of a counter, and on the value of a gauge.",
    "test": "An alert that never stops ringing: does it compare a counter with a fixed number?",
    "see": [
      "prometheus"
    ],
    "topics": [
      "sre"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "less",
      "devops": "less"
    },
    "local": true,
    "from": [
      "devops:metric-counter"
    ]
  },
  {
    "id": "metric-histogram",
    "term": "Histogram (metric)",
    "topic": "sre",
    "match": [
      "histogram"
    ],
    "short": "Counts requests in groups by size, such as under 100 ms, under 500 ms, under 1 s.",
    "more": "The counts of many servers can be added, and then you calculate a percentile for all of them.",
    "ex": "http_request_duration_seconds_bucket",
    "vs": "A summary calculates the percentile inside each app, and you can't combine those.",
    "test": "p99 for the whole service: add the buckets first.",
    "see": [
      "p99",
      "prometheus"
    ],
    "topics": [
      "sre"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "less",
      "devops": "less"
    },
    "local": true,
    "from": [
      "devops:metric-histogram"
    ]
  },
  {
    "id": "label-cardinality",
    "term": "Cardinality",
    "topic": "sre",
    "match": [
      "label cardinality",
      "cardinality"
    ],
    "short": "How many different values a label has. Each combination is a time series of its own.",
    "more": "A label with user IDs can make millions of series and fill the memory. Use small sets, such as the status code.",
    "ex": "status has 5 values. user_id has a million.",
    "vs": "IDs belong in logs and traces.",
    "test": "Monitoring got slow or expensive: which label is new?",
    "see": [
      "prometheus"
    ],
    "topics": [
      "sre"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "less",
      "devops": "less"
    },
    "local": true,
    "from": [
      "devops:label-cardinality"
    ]
  },
  {
    "id": "trace-sampling",
    "term": "Trace sampling",
    "topic": "sre",
    "match": [
      "tail sampling",
      "head sampling"
    ],
    "short": "Keeping only some of the traces, because all of them would cost too much.",
    "more": "Head sampling decides at the start, so it misses rare errors. Tail sampling decides at the end and can keep every trace with an error.",
    "ex": "Keep 5% of the good ones and all of the bad ones.",
    "vs": "Metrics count every request. Traces are examples.",
    "test": "No trace for the failed request: was it thrown away?",
    "see": [
      "trace",
      "opentelemetry"
    ],
    "topics": [
      "sre"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "less",
      "devops": "less"
    },
    "from": [
      "devops:trace-sampling"
    ]
  },
  {
    "id": "toil",
    "term": "Toil",
    "topic": "sre",
    "match": [
      "toil"
    ],
    "short": "Work by hand that comes back, could be automated, and leaves nothing better behind.",
    "more": "Google tries to keep it under half of the time. Count it first, then automate the most frequent one.",
    "ex": "Restarting the same service every morning.",
    "vs": "A meeting isn't toil, and neither is solving a new problem.",
    "test": "Which ticket did we close ten times this month?",
    "see": [
      "runbook"
    ],
    "topics": [
      "sre"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "less",
      "devops": "less"
    },
    "from": [
      "devops:toil"
    ]
  },
  {
    "id": "alert-fatigue",
    "term": "Alert fatigue",
    "topic": "sre",
    "match": [
      "alert fatigue"
    ],
    "short": "People stop reacting, because most alerts didn't matter.",
    "more": "Keep only pages that need a person now, and that users would feel. Everything else is a ticket or goes away.",
    "ex": "60 alerts a night, and nobody reads them.",
    "vs": "More alerts don't make a service safer. Fewer and better ones do.",
    "test": "How many pages last month needed somebody to act?",
    "see": [
      "golden-signals",
      "burn-rate",
      "runbook"
    ],
    "topics": [
      "sre"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "less",
      "devops": "more"
    },
    "from": [
      "devops:alert-fatigue"
    ]
  }
]);

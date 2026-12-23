// Term cards, primary topic Logs and observability. A merged card keeps the other wording under also.
// Fields: id, term, full, topic, topics, roles, match (aliases), short, more, ex, vs, test, see, zh/py/zhTw/zhSrc (Mandarin), from.
window.GLOSSARY = (window.GLOSSARY || []).concat([
  {
    "id": "trace",
    "term": "Trace",
    "full": "",
    "topic": "obs",
    "match": [
      "trace",
      "traces",
      "distributed trace",
      "distributed traces"
    ],
    "local": true,
    "short": "A record of the path one request takes through an application and the services it calls.",
    "more": "OpenTelemetry names three main signals: traces, metrics, and logs, and all three are stable. A fourth, profiles, which show where a program spends its CPU and memory, has been in public alpha, an early test stage, since 2026 and isn't meant for critical production use yet. A metric is a measurement taken at runtime, a log is a record of one event, and a trace follows one request across service boundaries. Traces answer where a slow or failed request spent its time.",
    "ex": "A checkout request touches `web`, `cart`, `payments`, and `inventory`. The trace shows `payments` took 1.8 seconds of the 2.1 seconds total.",
    "vs": "A metric tells you latency is high on average. A trace tells you which hop made one specific request slow.",
    "test": "Map each signal to a question: metrics say something is wrong, traces say where in the request path, logs say what happened in detail.",
    "see": [
      "opentelemetry",
      "structured-log",
      "otlp"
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
      "devops": "less"
    },
    "from": [
      "solutions-prep:trace"
    ]
  },
  {
    "id": "structured-log",
    "term": "Structured log",
    "full": "",
    "topic": "obs",
    "match": [
      "structured log",
      "structured logs",
      "unstructured log",
      "unstructured logs",
      "semistructured log",
      "semistructured logs"
    ],
    "short": "A log with a defined, consistent schema or typed fields, such as JSON with the same keys every time.",
    "more": "OpenTelemetry describes three kinds: structured logs with a stable schema, semistructured logs with key=value pairs but no guaranteed schema, and unstructured plain text. Structured logs are preferred in production because they are easier to validate, parse, correlate with traces and metrics, and analyze at scale. JSON alone is not enough if the keys change between emitters.",
    "ex": "Structured: `{\"level\":\"ERROR\",\"service\":\"auth\",\"user_id\":12345}`. Unstructured: `[ERROR] 2024-08-04 12:45:23 Failed to connect to database`.",
    "vs": "In Sumo Logic, unstructured text needs `parse` or `parse regex` in each query or a Field Extraction Rule; JSON can be read with the `json` operator.",
    "test": "When a prospect complains that searches are slow and brittle, ask whether their apps log JSON with stable keys. It changes how much parsing work each query has to do.",
    "see": [
      "field-extraction-rule",
      "trace",
      "opentelemetry"
    ],
    "topics": [
      "obs",
      "scripts",
      "sre"
    ],
    "roles": [
      "solutions",
      "support",
      "devops"
    ],
    "imp": {
      "support": "less",
      "devops": "less"
    },
    "from": [
      "solutions-prep:structured-log"
    ]
  },
  {
    "id": "opentelemetry",
    "term": "OpenTelemetry",
    "full": "",
    "topic": "obs",
    "match": [
      "opentelemetry",
      "otel"
    ],
    "short": "An open source project that defines vendor-neutral APIs, SDKs, a protocol, and a collector for traces, metrics, and logs.",
    "more": "Apps are instrumented once with OpenTelemetry and can then send telemetry to any backend that accepts it. Sumo Logic ships its own distribution of the OpenTelemetry Collector as a single agent for logs, metrics, traces, and metadata.",
    "ex": "A customer instruments Java services with the OpenTelemetry SDK, sends OTLP to a local Collector, and the Collector exports to Sumo Logic.",
    "vs": "Running one agent per data type means more agents to operate. The OpenTelemetry Collector accepts common open source formats such as Jaeger, Prometheus, and Fluent Bit, which removes the need for several agents.",
    "test": "Say why it matters to a buyer: instrumentation is not tied to one vendor, so switching or adding a backend does not mean re-instrumenting code.",
    "see": [
      "otel-collector",
      "otlp",
      "trace"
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
      "devops": "less"
    },
    "from": [
      "solutions-prep:opentelemetry"
    ]
  },
  {
    "id": "otel-collector",
    "term": "OpenTelemetry Collector",
    "full": "",
    "topic": "obs",
    "match": [
      "opentelemetry collector",
      "opentelemetry collectors",
      "otel collector",
      "otel collectors"
    ],
    "short": "A vendor-agnostic program that receives, processes, and exports telemetry data.",
    "more": "Each pipeline in its configuration has receivers that take data in, optional processors that transform or drop it, and exporters that send it to a destination. Pipelines are defined under `service: pipelines:` for traces, metrics, or logs. Sumo Logic recommends its OpenTelemetry Collector distribution for most log ingestion workloads.",
    "ex": "Under `service: pipelines:`, a `traces` pipeline lists an `otlp` receiver, a processor that deletes the `user.email` attribute, and an exporter that sends to Sumo Logic.",
    "vs": "Sumo Logic's Installed Collector is a proprietary agent. The docs say the OpenTelemetry Collector uses CPU more efficiently and scales across more sources, while the Installed Collector still supports remote upgrades and CPU targets.",
    "test": "If a customer must remove sensitive fields before data leaves their network, the answer is a processor in the Collector pipeline.",
    "see": [
      "opentelemetry",
      "otlp",
      "installed-collector"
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
      "devops": "less"
    },
    "from": [
      "solutions-prep:otel-collector"
    ]
  },
  {
    "id": "otlp",
    "term": "OTLP",
    "full": "OpenTelemetry Protocol",
    "topic": "obs",
    "match": [
      "otlp",
      "otlp/grpc",
      "otlp/http"
    ],
    "short": "The protocol OpenTelemetry uses to deliver traces, metrics, and logs between sources, collectors, and backends.",
    "more": "OTLP runs over gRPC or HTTP, with Protobuf or JSON payloads over HTTP. The default port is 4317 for OTLP/gRPC and 4318 for OTLP/HTTP. OTLP/HTTP uses the default paths `/v1/traces`, `/v1/metrics`, and `/v1/logs`.",
    "ex": "An SDK exports to `http://localhost:4318/v1/traces`.",
    "vs": "OTLP is the wire format. The OpenTelemetry Collector is the program that receives and forwards it.",
    "test": "Know 4317 is gRPC and 4318 is HTTP. Sumo Logic accepts OTLP through its HTTP sources on a Hosted Collector.",
    "see": [
      "opentelemetry",
      "otel-collector",
      "http-source"
    ],
    "topics": [
      "obs"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:otlp"
    ]
  },
  {
    "id": "installed-collector",
    "term": "Installed Collector",
    "full": "",
    "topic": "obs",
    "match": [
      "installed collector",
      "installed collectors"
    ],
    "short": "Sumo Logic's proprietary agent that you download and run on your own servers to collect logs and some metrics.",
    "more": "It needs a software download and installation, and it hosts the source types that only Installed Collectors support. The docs suggest more than one Installed Collector beyond 500 files or about 15,000 events per second combined. For most log ingestion, Sumo Logic now recommends its OpenTelemetry Collector instead.",
    "ex": "An Installed Collector on a Linux host reads `/var/log/nginx/access.log` with `_sourceCategory=prod/web/nginx`.",
    "vs": "A Hosted Collector runs in Sumo Logic's cloud and needs no installation.",
    "test": "Ask where the data lives. On-premises files and syslog point to an installed agent; SaaS APIs and cloud storage point to a Hosted Collector.",
    "see": [
      "hosted-collector",
      "source",
      "otel-collector"
    ],
    "topics": [
      "obs"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:installed-collector"
    ]
  },
  {
    "id": "hosted-collector",
    "term": "Hosted Collector",
    "full": "",
    "topic": "obs",
    "match": [
      "hosted collector",
      "hosted collectors"
    ],
    "short": "A collector that runs in Sumo Logic's cloud and holds sources that receive or pull data, with nothing to install.",
    "more": "It hosts HTTP sources for logs, metrics, traces, and OTLP, AWS sources such as S3, Google and Microsoft sources, Cloud Syslog, and Cloud-to-Cloud sources. One Hosted Collector can hold up to 1,000 sources. The docs suggest more than one when you want to tag different data types with different metadata.",
    "ex": "A Hosted Collector named `aws-prod` holds an Amazon S3 source for AWS log files and a Cloud-to-Cloud source for Okta.",
    "vs": "An Installed Collector is software on the customer's own hosts.",
    "test": "For a customer who will not run more servers, propose Hosted Collectors with HTTP and Cloud-to-Cloud sources.",
    "see": [
      "installed-collector",
      "http-source",
      "cloud-to-cloud"
    ],
    "topics": [
      "obs"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:hosted-collector"
    ]
  },
  {
    "id": "source",
    "term": "Source",
    "full": "",
    "topic": "obs",
    "match": [
      "source",
      "sources"
    ],
    "local": true,
    "short": "In Sumo Logic, the configuration on a collector that says where data comes from and how it is collected.",
    "more": "A collector can have up to 1,000 sources. Each source sets metadata such as its name and Source Category, which every message from it carries. Source types differ between Installed and Hosted Collectors.",
    "ex": "Source `nginx-access` on collector `web-prod-01`, path `/var/log/nginx/access.log`, category `prod/web/nginx`.",
    "vs": "The collector is the container; the source is the specific input, such as one file path or one API.",
    "test": "Get the Source Category scheme right before a proof of value starts. Partitions, apps, role filters, and searches all key off it.",
    "see": [
      "source-category",
      "hosted-collector",
      "installed-collector"
    ],
    "topics": [
      "obs"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:source"
    ]
  },
  {
    "id": "http-source",
    "term": "HTTP source",
    "full": "",
    "topic": "obs",
    "match": [
      "http source",
      "http sources",
      "http logs and metrics source"
    ],
    "short": "A source on a Hosted Collector that gives you a unique URL, and any client can POST logs or metrics to it.",
    "more": "You can use a presigned URL with the token inside it, or a URL plus a separate authorization header, which keeps the token out of the URL. Data can be compressed with gzip or deflate. Sumo Logic recommends 100KB to 1MB per POST before compression, with at most 1MB uncompressed per batched request.",
    "ex": "A Lambda function batches 500 JSON events and POSTs them every 10 seconds to the HTTP source URL.",
    "vs": "A Cloud-to-Cloud source pulls from a SaaS API. An HTTP source waits for the customer to push data.",
    "test": "For security reviews, mention the header option that keeps the token out of URLs and logs, and that you can generate a new URL at any time.",
    "see": [
      "hosted-collector",
      "otlp",
      "cloud-to-cloud"
    ],
    "topics": [
      "obs"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:http-source"
    ]
  },
  {
    "id": "cloud-to-cloud",
    "term": "Cloud-to-Cloud source",
    "full": "",
    "topic": "obs",
    "match": [
      "cloud-to-cloud",
      "cloud-to-cloud source",
      "cloud-to-cloud sources",
      "c2c"
    ],
    "short": "A source on a Hosted Collector that collects logs and events directly from a SaaS or cloud platform's API.",
    "more": "It is part of the Cloud-to-Cloud Integration Framework, which manages authentication, scheduling, and state tracking. Examples include Okta, CrowdStrike, Microsoft Graph Security API, Box, and Slack.",
    "ex": "A customer adds an Okta source with an API token, and Okta System Log events arrive with `_sourceCategory=saas/okta`.",
    "vs": "An HTTP source receives pushed data. A Cloud-to-Cloud source pulls from a vendor API for you.",
    "test": "Security prospects often have identity, EDR, and SaaS logs with no servers to install on. Cloud-to-Cloud sources answer that without any agent.",
    "see": [
      "hosted-collector",
      "http-source",
      "siem"
    ],
    "topics": [
      "obs"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:cloud-to-cloud"
    ]
  },
  {
    "id": "source-category",
    "term": "Source Category",
    "full": "",
    "topic": "obs",
    "match": [
      "source category",
      "source categories",
      "_sourcecategory"
    ],
    "short": "A free-text metadata tag set on each source and stored in the searchable field `_sourceCategory`.",
    "more": "Sumo Logic recommends a general-to-specific hierarchy separated by slashes, so wildcards can select groups. Other built-in metadata fields include `_collector`, `_source`, `_sourceHost`, `_sourceName`, and `_view` for the index, view, or partition. Partitions are best routed on `_sourceCategory`.",
    "ex": "`IT/Network/Firewall/Cisco/ASA` lets you search all firewalls with `_sourceCategory=IT/Network/Firewall*`.",
    "vs": "`_sourceHost` is the host name of the source and `_sourceName` is the file path; neither is a good basis for routing partitions.",
    "test": "Propose a naming scheme early in a proof of value, such as environment, team, and technology, because changing it later breaks saved searches and apps.",
    "see": [
      "source",
      "partition",
      "role-search-filter"
    ],
    "topics": [
      "obs"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:source-category"
    ]
  },
  {
    "id": "field-extraction-rule",
    "term": "Field Extraction Rule",
    "full": "",
    "topic": "obs",
    "match": [
      "field extraction rule",
      "field extraction rules",
      "fer",
      "fers"
    ],
    "short": "A rule that parses fields out of log messages at ingest time, so queries can use the fields without parsing.",
    "more": "Rules apply only to data ingested after the rule is created. The limit is 50 ingest time rules and 200 fields, and Enterprise accounts can create up to 400 fields. For older data, parse in the query or use a Scheduled View.",
    "ex": "A rule scoped to `_sourceCategory=prod/web/nginx` runs `parse \"status=* \" as status`, so analysts can type `status=500` directly.",
    "vs": "`parse` in a query extracts at search time and works on old data. A Field Extraction Rule extracts once at ingest and works only going forward.",
    "test": "Remember it is not retroactive. If a demo needs the field on last week's data, parse it in the query.",
    "see": [
      "structured-log",
      "scheduled-view",
      "partition"
    ],
    "topics": [
      "obs"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:field-extraction-rule"
    ]
  },
  {
    "id": "partition",
    "term": "Partition",
    "full": "",
    "topic": "obs",
    "match": [
      "partition",
      "partitions"
    ],
    "local": true,
    "short": "A separate index that holds the messages matching a routing expression, so searches against it scan less data.",
    "more": "The routing expression is checked against each message at ingest, and partitions do not backfill older data. You search one with `_index=<name>`, and Query Rewriting can add that scope automatically when a query fits inside a partition. Guidance: route on `_sourceCategory`, size each 1% to 30% of ingest, keep to 20 or fewer, avoid overlap.",
    "ex": "Partition `sec_fw` with routing expression `_sourceCategory=IT/Network/Firewall*`, searched as `_index=sec_fw action=deny`.",
    "vs": "A Scheduled View stores pre-aggregated query results. A partition stores raw messages.",
    "test": "Partitions are also how you set different retention for different data. Under Flex pricing they cut cost, because `_index` reduces data scanned.",
    "see": [
      "source-category",
      "scheduled-view",
      "flex"
    ],
    "topics": [
      "obs"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:partition"
    ]
  },
  {
    "id": "scheduled-view",
    "term": "Scheduled View",
    "full": "",
    "topic": "obs",
    "match": [
      "scheduled view",
      "scheduled views"
    ],
    "short": "An index of pre-aggregated query results that Sumo Logic keeps up to date, so repeated reports scan far less data.",
    "more": "The view's query runs once per minute and stores its aggregated output. Views can include historical data back to the start of the retention period and can be used in dashboards, scheduled searches, and ad hoc searches. An account can have up to 500.",
    "ex": "A view stores `count by _timeslice, status` per minute for web logs, and a 90-day trend dashboard reads the view.",
    "vs": "A partition holds raw messages; a Scheduled View holds pre-aggregated results.",
    "test": "Suggest Scheduled Views for long-range dashboards over high-volume data, and for applying new parsing to historical data.",
    "see": [
      "partition",
      "field-extraction-rule",
      "monitor"
    ],
    "topics": [
      "obs"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:scheduled-view"
    ]
  },
  {
    "id": "flex",
    "term": "Flex pricing",
    "full": "",
    "topic": "obs",
    "match": [
      "flex",
      "flex pricing"
    ],
    "local": true,
    "short": "A Sumo Logic pricing model where ingesting and indexing logs costs nothing and you pay for the data your searches scan.",
    "more": "Scan use shows as credits on the Account Overview page. Keywords and metadata in a query do not reduce the data scanned; `_index` and shorter time ranges do. Every partition in the default search scope that is not excluded is billed, including `sumologic_default`.",
    "ex": "Changing a dashboard from `error` over 7 days to `_index=prod_app error` over 24 hours cuts the data scanned.",
    "vs": "The older data tiers (Continuous, Frequent, Infrequent) charge mainly by ingest per tier, and the Infrequent Tier adds pay-per-search.",
    "test": "Under Flex, query design is cost design. Teach customers to scope with `_index` and time.",
    "see": [
      "partition",
      "scheduled-view",
      "source-category"
    ],
    "topics": [
      "obs"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:flex"
    ]
  },
  {
    "id": "monitor",
    "term": "Monitor",
    "full": "",
    "topic": "obs",
    "match": [
      "monitor",
      "monitors"
    ],
    "local": true,
    "short": "An alerting rule that runs a log or metric query on a schedule and notifies people or systems when a condition is met.",
    "more": "Monitor types are Logs, Metrics, and SLO. Detection is static (fixed threshold) or anomaly, with an outlier option for spikes without a fixed threshold. Triggers are Critical, Warning, and Missing Data, each with alert and recovery notifications by email (up to 100 recipients) or connections such as webhooks and PagerDuty.",
    "ex": "Logs monitor: `_sourceCategory=prod/auth \"login failed\" | count`, Critical when `_count > 500` in 5 minutes, sent to a PagerDuty connection.",
    "vs": "A Cloud SIEM rule creates signals for security analysis. A monitor sends operational alerts.",
    "test": "Pick static thresholds for known KPIs like CPU, outlier detection for volumes that vary by hour, and Missing Data when silence itself is the problem.",
    "see": [
      "scheduled-view",
      "siem",
      "sol-signal"
    ],
    "topics": [
      "obs"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:monitor"
    ]
  },
  {
    "id": "siem",
    "term": "SIEM",
    "full": "Security information and event management",
    "topic": "obs",
    "match": [
      "siem",
      "siems",
      "cloud siem"
    ],
    "short": "A system that collects security data from many tools, correlates it, and prioritizes what analysts should investigate.",
    "more": "Sumo Logic Cloud SIEM turns logs into records, fires signals when rules match, ties signals to entities, and raises insights when an entity's activity score crosses a threshold. It includes hundreds of built-in rules, and you can write match, threshold, chain, aggregation, first seen, and outlier rules.",
    "ex": "A firewall deny, a failed VPN login, and an impossible-travel login for one user become signals that add up to one insight.",
    "vs": "Log management stores and searches all logs. A SIEM adds normalization, detection rules, correlation, and a triage workflow on top.",
    "test": "State the goal in the customer's terms: fewer, better alerts per analyst. Cloud SIEM's model exists to reduce what analysts must review.",
    "see": [
      "record",
      "sol-signal",
      "insight"
    ],
    "topics": [
      "obs"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:siem"
    ]
  },
  {
    "id": "record",
    "term": "Record",
    "full": "",
    "topic": "obs",
    "match": [
      "record",
      "records"
    ],
    "local": true,
    "short": "In Cloud SIEM, a log message that has been parsed and enriched into a normalized form.",
    "more": "Records are what Cloud SIEM rules evaluate. A match rule fires a signal each time a single record matches its expression.",
    "ex": "A Palo Alto firewall line becomes a record with normalized fields such as `srcDevice_ip`.",
    "vs": "A raw log is the original text. A record is the normalized version that rules read.",
    "test": "Order the objects: records, then signals, then entities and insights.",
    "see": [
      "sol-signal",
      "siem",
      "entity"
    ],
    "topics": [
      "obs"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:record"
    ]
  },
  {
    "id": "sol-signal",
    "term": "Signal",
    "full": "",
    "topic": "obs",
    "match": [
      "signal",
      "signals"
    ],
    "local": true,
    "short": "In Cloud SIEM, an alert created when a record matches a rule, tied to an entity and given a severity.",
    "more": "Severity estimates how critical the activity is, on a scale up to 10. Signals add to their entity's activity score. Cloud SIEM suppresses repeat signals with the same name on the same entity within 12 hours.",
    "ex": "Rule `Threat Intel Match - IP Address` fires a signal with severity 5 on entity `_ip-203.0.113.9`.",
    "vs": "In OpenTelemetry, a signal means a telemetry type such as traces or logs. In Cloud SIEM, it means a rule hit.",
    "test": "A signal alone is not a case. Analysts work insights; signals are the evidence inside them.",
    "see": [
      "record",
      "insight",
      "entity"
    ],
    "topics": [
      "obs"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:signal"
    ]
  },
  {
    "id": "insight",
    "term": "Insight",
    "full": "",
    "topic": "obs",
    "match": [
      "insight",
      "insights"
    ],
    "local": true,
    "short": "In Cloud SIEM, a group of related signals on one entity that crossed a severity threshold and needs investigation.",
    "more": "By default an insight is created when an entity's activity score exceeds 12 within 14 days, and the score then resets to 0. Generated insights get severity Low, Medium, or High from the activity score: 13 is Low, 14 or 15 is Medium, 16 or more is High.",
    "ex": "Signals of severity 4, 5, and 4 on `web-07` within 10 days sum to 13, so a Low insight opens.",
    "vs": "A signal is one rule hit. An insight is the case an analyst opens.",
    "test": "Explain the math with one example. It shows the prospect how Cloud SIEM cuts alert volume.",
    "see": [
      "sol-signal",
      "entity",
      "cloud-soar"
    ],
    "topics": [
      "obs"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:insight"
    ]
  },
  {
    "id": "entity",
    "term": "Entity",
    "full": "",
    "topic": "obs",
    "match": [
      "entity",
      "entities",
      "activity score",
      "activity scores"
    ],
    "local": true,
    "short": "In Cloud SIEM, a unique actor that signals fire on, such as an IP address, hostname, or username.",
    "more": "An entity's activity score is by default the sum of the severities of its signals over the previous two weeks. Types include IP, username, hostname, MAC, domain, email, file, hash, and more, plus custom types. Entity criticality can raise or lower signal severity for important assets.",
    "ex": "`_username-jsmith`, `_hostname-web-07`, `_ip-10.0.4.12`.",
    "vs": "An entity is what the activity is about. A signal is what happened to it.",
    "test": "MSSP analysts triage by entity: which host or user is accumulating risk.",
    "see": [
      "sol-signal",
      "insight",
      "record"
    ],
    "topics": [
      "obs"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:entity"
    ]
  },
  {
    "id": "mitre-attack",
    "term": "MITRE ATT&CK",
    "full": "",
    "topic": "obs",
    "match": [
      "mitre att&ck",
      "att&ck",
      "mitre attack"
    ],
    "short": "A public knowledge base of adversary tactics and techniques based on real-world observations.",
    "more": "A tactic is the adversary's goal, the why; a technique is how they reach it. The Enterprise matrix lists 15 tactics, including Initial Access, Credential Access, Lateral Movement, Exfiltration, and Impact. Cloud SIEM rules carry MITRE tags, and its Threat Coverage Explorer shows which techniques your rules cover, from rules that fired in the last 180 days.",
    "ex": "Credential Access (TA0006) is a tactic: the goal of stealing account names and passwords. Each technique under it is one specific method of reaching that goal.",
    "vs": "ATT&CK describes attacker behavior. A threat feed lists specific indicators such as bad IPs.",
    "test": "Use ATT&CK coverage as the common language with a CISO: which tactics we detect today and where the gaps are.",
    "see": [
      "siem",
      "sol-signal",
      "threat-intelligence"
    ],
    "topics": [
      "obs"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:mitre-attack"
    ]
  },
  {
    "id": "cloud-soar",
    "term": "Cloud SOAR",
    "full": "Security orchestration, automation, and response",
    "topic": "obs",
    "match": [
      "cloud soar",
      "soar"
    ],
    "short": "Sumo Logic's tool that automates incident response steps with playbooks across a team's security tools.",
    "more": "Playbooks automate standard operating procedures in a visual editor and run actions against connected tools through integrations. Incidents are worked in a War Room view. The Automation Bridge runs actions on systems inside the customer's environment.",
    "ex": "A playbook takes a suspicious IP from an incident, checks reputation, blocks it on the firewall, and opens a ticket.",
    "vs": "A SIEM detects and prioritizes. SOAR acts on the result.",
    "test": "Position SOAR on analyst time: repetitive enrichment and containment steps run without manual work.",
    "see": [
      "insight",
      "siem",
      "threat-intelligence"
    ],
    "topics": [
      "obs"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:cloud-soar"
    ]
  },
  {
    "id": "threat-intelligence",
    "term": "Threat intelligence",
    "full": "",
    "topic": "obs",
    "local": true,
    "match": [
      "threat intelligence",
      "threat intel",
      "threat feed",
      "threat feeds",
      "threatlookup",
      "indicator",
      "indicators"
    ],
    "short": "Information about known threats, such as malicious IPs, domains, and file hashes, used to spot attacks in your data.",
    "more": "Sumo Logic stores indicators from sources such as a global feed from CrowdStrike. In searches, `threatlookup` checks all sources and several indicator types and supersedes `threatip`. In Cloud SIEM rules, `hasThreatMatch` checks record fields against active indicators.",
    "ex": "`_index=sec_record* | threatlookup singleIndicator srcDevice_ip | where _threatlookup.confidence > 50`",
    "vs": "MITRE ATT&CK describes behavior. Threat intelligence indicators name specific known-bad values.",
    "test": "Say that indicators expire and carry confidence, so a match is evidence that raises priority, not proof.",
    "see": [
      "mitre-attack",
      "sol-signal",
      "cloud-soar"
    ],
    "topics": [
      "obs"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:threat-intelligence"
    ]
  },
  {
    "id": "role-search-filter",
    "term": "Role search filter",
    "full": "",
    "topic": "obs",
    "match": [
      "role search filter",
      "role search filters",
      "search filter",
      "search filters",
      "rbac"
    ],
    "short": "A query on a Sumo Logic role that limits which log data its users can see.",
    "more": "Administrators give roles capabilities, which control functions, and search filters, which control data. A filter is like a log query using metadata, keywords, and logic. Filters from several roles combine with OR, and the combined filter is silently added to each query.",
    "ex": "Role `team-web` has filter `_sourceCategory=prod/web*`, so its users never see `prod/db` logs.",
    "vs": "Capabilities decide what a user can do. Search filters decide what data they can see.",
    "test": "Because filters combine with OR, adding a broad role to a user widens access. Check this when a customer reports a user seeing too much.",
    "see": [
      "source-category",
      "child-org",
      "partition"
    ],
    "topics": [
      "obs"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:role-search-filter"
    ]
  },
  {
    "id": "child-org",
    "term": "Child org",
    "full": "",
    "topic": "obs",
    "local": true,
    "match": [
      "child org",
      "child orgs",
      "parent org",
      "organizations",
      "mssp",
      "mssps"
    ],
    "short": "A separate Sumo Logic organization created and managed under a parent organization, as MSSPs do for each customer.",
    "more": "The parent allocates credits to child orgs and can view usage. For Cloud SIEM, the parent can show insights from child orgs and push rules, tuning expressions, Library items, monitors, and source templates to them; a push replaces items with the same name and cannot be reversed. Parent admins can also turn features on or off per child org.",
    "ex": "An MSSP has parent org `acme-mssp` and child orgs `cust-bank01` and `cust-retail02`, each with its own data and users.",
    "vs": "A partition splits data inside one org. A child org is a fully separate org with its own users and data.",
    "test": "For MSSP accounts, describe the model: one child org per customer for separation, the parent for central insight triage and content push.",
    "see": [
      "role-search-filter",
      "insight",
      "flex"
    ],
    "topics": [
      "obs"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:child-org"
    ]
  },
  {
    "id": "datadog-agent",
    "term": "Datadog Agent",
    "full": "",
    "topic": "obs",
    "match": [
      "Datadog Agent",
      "datadog-agent"
    ],
    "short": "The program that runs on a host or as a container, collects metrics, logs and traces, and sends them to Datadog with the account's API key.",
    "more": "Its main settings file on Linux is /etc/datadog-agent/datadog.yaml, with the API key, the Datadog site and switches such as logs_enabled. Each integration, such as PostgreSQL, has its own conf.yaml under conf.d. After a change to a yaml file, restart the Agent.",
    "ex": "`sudo datadog-agent status` lists the running checks, and `sudo datadog-agent check postgres` runs one check once.",
    "vs": "An API key lets the Agent send data. An application key, used together with an API key, lets a script read or change things through Datadog's API. For new scripts, Datadog now suggests an access token instead, which needs no API key.",
    "test": "Name the first three checks when nothing arrives from a host: outbound access or the proxy, the API key, and the site.",
    "see": [
      "dogstatsd",
      "unified-service-tagging"
    ],
    "topics": [
      "obs"
    ],
    "roles": [
      "devops",
      "support"
    ],
    "imp": {
      "devops": "more",
      "support": "more"
    },
    "from": [
      "devops:datadog-agent"
    ]
  },
  {
    "id": "dogstatsd",
    "term": "DogStatsD",
    "full": "",
    "topic": "obs",
    "match": [
      "DogStatsD",
      "StatsD"
    ],
    "short": "The part of the Datadog Agent that takes custom metrics from an app over UDP, port 8125 by default, adds them up and sends them on.",
    "more": "It comes with the Agent. It adds up what it gets over each flush interval, 10 seconds, and sends the result to Datadog, so the app sends small messages and the Agent does the rest.",
    "ex": "A checkout service counts each order as `orders.placed:1|c` sent to localhost port 8125.",
    "vs": "An integration check pulls numbers from a service such as PostgreSQL. DogStatsD waits for your app to send its own numbers.",
    "test": "Say where an app's custom counter goes first, and on which port.",
    "see": [
      "datadog-agent"
    ],
    "topics": [
      "obs"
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
      "devops:dogstatsd"
    ]
  },
  {
    "id": "unified-service-tagging",
    "term": "Unified service tagging",
    "full": "",
    "topic": "obs",
    "match": [
      "unified service tagging",
      "DD_ENV",
      "DD_SERVICE",
      "DD_VERSION"
    ],
    "short": "Datadog's rule of putting the same three tags, env, service and version, on all metrics, logs and traces, so they can be joined.",
    "more": "In containers the tags come from the variables DD_ENV, DD_SERVICE and DD_VERSION, and from container labels such as com.datadoghq.tags.env. With the version tag you can compare a new release with the old one.",
    "ex": "`DD_ENV=prod DD_SERVICE=checkout DD_VERSION=1.4.2` on the checkout container.",
    "test": "Name the three tags, and say what the version tag lets you do after a release.",
    "see": [
      "datadog-agent"
    ],
    "topics": [
      "obs"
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
      "devops:unified-service-tagging"
    ]
  },
  {
    "id": "apm-agent",
    "term": "APM agent",
    "full": "Application performance monitoring agent",
    "topic": "obs",
    "match": [
      "APM agent",
      "APM agents",
      "New Relic agent"
    ],
    "short": "A library that runs inside an app's own process and reports its requests, response times and errors to a monitoring service such as New Relic.",
    "more": "New Relic's agents need the account's license key and should get an app name, which is how you find the app in the UI. In Node.js the agent has to load before any other module, for example with `node -r newrelic app.js`.",
    "ex": "`NEW_RELIC_LICENSE_KEY=KEY NEW_RELIC_APP_NAME=demo-app node -r newrelic app.js`",
    "vs": "A host agent, such as the Datadog Agent, runs next to the app as its own program. An APM agent runs inside the app.",
    "test": "Name the two settings a New Relic APM agent needs before data shows up.",
    "see": [
      "datadog-agent"
    ],
    "topics": [
      "obs"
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
      "devops:apm-agent"
    ]
  },
  {
    "id": "universal-forwarder",
    "term": "Universal Forwarder",
    "full": "",
    "topic": "obs",
    "match": [
      "Universal Forwarder",
      "Splunk forwarder",
      "fishbucket"
    ],
    "short": "Splunk's small program on a server that reads log files named in inputs.conf and sends them on to be indexed.",
    "more": "It knows each file by a checksum (CRC) of its first 256 bytes, kept in its fishbucket with how far it has read. Two files that start the same way can look like one, so one is skipped. crcSalt and initCrcLength change that, but can make files be read twice.",
    "ex": "`[monitor:///var/log/app.log]` with `index = web` and `sourcetype = app_log` in inputs.conf.",
    "test": "Give two reasons a file named in inputs.conf could still be missing from search.",
    "see": [
      "siem"
    ],
    "topics": [
      "obs"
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
      "devops:universal-forwarder"
    ]
  }
]);

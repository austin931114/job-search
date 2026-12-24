// Quiz questions, primary topic Logs and observability. Original practice questions written from the source in s.
// Fields: id, t (primary topic), topics, roles, q, x (exhibit), o (options), a (right option indexes), e (explanation),
// w (why each option is wrong, empty for right ones), s (source), from (old track:id of every source question).
window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
    "id": "obs-01",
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
      "devops": "more"
    },
    "q": "A prospect says checkout is slow, and one checkout request passes through 5 services. They ask which kind of telemetry shows where that single request spent its time. What do you tell them?",
    "o": [
      "Traces, because a trace records the path of one request through the services",
      "Metrics, because a metric records the latency of every individual request",
      "Logs, because each service already writes one log line per request",
      "Baggage, because it measures the time spent in each service"
    ],
    "a": [
      0
    ],
    "e": "OpenTelemetry defines a trace as the path of a request through an application, so it follows one request across service boundaries. Metrics are measurements taken at runtime, usually aggregated, and logs are records of individual events in one place.",
    "w": [
      "",
      "Metrics are runtime measurements that are usually aggregated, so they do not follow one request across services.",
      "Separate log lines in 5 services do not link the hops of one request unless trace context is added.",
      "Baggage carries context between signals; it is not a timing measurement."
    ],
    "s": "https://opentelemetry.io/docs/concepts/signals/",
    "from": [
      "solutions-prep:obs-01"
    ]
  },
  {
    "id": "obs-02",
    "t": "obs",
    "topics": [
      "obs"
    ],
    "roles": [
      "solutions"
    ],
    "q": "A customer runs `_sourceCategory=prod/web/nginx | parse \"status=* \" as status | count by status`. The total of the counts is lower than the number of messages the keyword expression alone returns. What explains the gap?",
    "o": [
      "The `count by` operator skips messages that arrived late",
      "Messages that do not match the parse pattern are dropped unless `nodrop` is added",
      "The `parse` operator samples a share of messages to keep the search fast",
      "The `_sourceCategory` value is case-sensitive, so messages with another spelling are left out of the count"
    ],
    "a": [
      1
    ],
    "e": "By default, a message must match the parse expression or it is removed from the results. Adding `nodrop` forces the results to also include messages that match no part of the parse expression.",
    "w": [
      "Counting does not depend on arrival delay; it counts every message that reaches it.",
      "",
      "The parse operator does not sample; it keeps or drops each message based on the match.",
      "Keyword expressions are case-insensitive by default, and that would change the keyword-only count too."
    ],
    "s": "https://www.sumologic.com/help/docs/search/search-query-language/parse-operators/parse-nodrop-option/",
    "from": [
      "solutions-prep:obs-02"
    ]
  },
  {
    "id": "obs-03",
    "t": "obs",
    "topics": [
      "obs"
    ],
    "roles": [
      "solutions"
    ],
    "q": "A prospect wants Okta and CrowdStrike events in Sumo Logic. Their team refuses to run any new servers or agents. What collection setup fits?",
    "o": [
      "An Installed Collector on a small VM that polls both APIs",
      "A Syslog source on an Installed Collector inside their network",
      "A Hosted Collector with Cloud-to-Cloud sources for Okta and CrowdStrike",
      "An OpenTelemetry Collector on each laptop that runs the Okta client"
    ],
    "a": [
      2
    ],
    "e": "Hosted Collectors run in Sumo Logic's cloud and need no installation. Cloud-to-Cloud sources on a Hosted Collector pull events from SaaS APIs such as Okta and CrowdStrike, with authentication, scheduling, and state tracking managed by the framework.",
    "w": [
      "An Installed Collector needs a server they would have to run, which they refused.",
      "Syslog on an Installed Collector also needs an agent in their network, and these are SaaS APIs.",
      "",
      "Installing an agent on laptops adds the agents they refused and does not read the SaaS APIs."
    ],
    "s": "https://www.sumologic.com/help/docs/send-data/hosted-collectors/cloud-to-cloud-integration-framework/",
    "from": [
      "solutions-prep:obs-03"
    ]
  },
  {
    "id": "obs-04",
    "t": "obs",
    "topics": [
      "obs"
    ],
    "roles": [
      "solutions"
    ],
    "q": "A customer's OpenTelemetry Collector receives traces from their apps. Compliance asks that an attribute holding customer email addresses be removed before any data leaves the network. Which Collector component does that job?",
    "o": [
      "A receiver, because it accepts the data first",
      "An exporter, because it is the last step before the data leaves the network",
      "An extension, because it adds features to the Collector",
      "A processor, because it changes data between receiving and exporting"
    ],
    "a": [
      3
    ],
    "e": "In a Collector pipeline, receivers take data in, processors transform or drop it, and exporters send it to a destination. Removing an attribute from spans is a processor task, placed in the pipeline before the exporter.",
    "w": [
      "Receivers listen for or pull data; they are not where attributes are edited.",
      "Exporters forward data to a destination; editing the data is the processor's role.",
      "A pipeline is built from receivers, optional processors, and exporters; extensions are not the pipeline step that edits spans.",
      ""
    ],
    "s": "https://opentelemetry.io/docs/collector/architecture/",
    "from": [
      "solutions-prep:obs-04"
    ]
  },
  {
    "id": "obs-05",
    "t": "obs",
    "topics": [
      "obs"
    ],
    "roles": [
      "solutions"
    ],
    "q": "What does this query return? `_sourceCategory=prod/fw action=deny | parse \"src=* \" as src_ip | count by src_ip | sort by _count | limit 10`",
    "o": [
      "The 10 source IPs with the most denied messages, highest count first",
      "The 10 source IPs with the fewest denied messages, lowest count first",
      "The first 10 denied messages, each with its source IP",
      "Every source IP, with only the first 10 sorted by count"
    ],
    "a": [
      0
    ],
    "e": "`count by src_ip` produces one row per IP with its count in the default field `_count`. The default sort order is descending, so `sort by _count` puts the highest counts first, and `limit 10` keeps the top 10 rows.",
    "w": [
      "",
      "The default sort order is descending, so the lowest counts would come last.",
      "After `count by`, the rows are aggregates per IP, not raw messages.",
      "`limit 10` returns only 10 rows in total, not all IPs."
    ],
    "s": "https://www.sumologic.com/help/docs/search/search-query-language/search-operators/sort/",
    "from": [
      "solutions-prep:obs-05"
    ]
  },
  {
    "id": "obs-06",
    "t": "obs",
    "topics": [
      "obs"
    ],
    "roles": [
      "solutions"
    ],
    "q": "An admin creates an ingest-time Field Extraction Rule for `user_id` this morning. An analyst searches last week's logs with `user_id=4412` and gets no results, though the logs contain that user. What is the cause?",
    "o": [
      "The rule needs 24 hours before it starts, and then it also works through the older logs",
      "Ingest-time rules apply only to data ingested after the rule is created",
      "Field Extraction Rules apply only to metrics, not to logs",
      "The number needs quotes in the search, because the rule saves every field as text"
    ],
    "a": [
      1
    ],
    "e": "An ingest-time rule parses fields while the data comes in, so it applies to data moving forward only. For older data, parse the field in the query itself, or use a Scheduled View for historical data.",
    "w": [
      "There is no waiting period; the rule extracts from the time it is created.",
      "",
      "Field Extraction Rules parse log messages.",
      "Quotes do not help. Last week's data came in before the rule existed, so it has no `user_id` field."
    ],
    "s": "https://www.sumologic.com/help/docs/manage/field-extractions/",
    "from": [
      "solutions-prep:obs-06"
    ]
  },
  {
    "id": "obs-07",
    "t": "obs",
    "topics": [
      "obs"
    ],
    "roles": [
      "solutions"
    ],
    "q": "A customer plans partitions for faster search. Which design follows the documented guidance?",
    "o": [
      "One partition per `_sourceHost`, so each server has its own index",
      "60 small partitions so that every query touches less data",
      "A handful of partitions routed by broad `_sourceCategory` values, each 1% to 30% of ingest",
      "Several partitions that overlap, so that the same data can be found from more than one index when a query is slow"
    ],
    "a": [
      2
    ],
    "e": "Sumo Logic recommends routing partitions on `_sourceCategory`, which lets Query Rewriting scope searches to a partition automatically. Optimal partitions are 1% to 30% of total ingest, with 20 as the recommended maximum count, and overlap should be avoided.",
    "w": [
      "The guidance says not to use `sourceHost` in routing expressions.",
      "Too many small partitions fragment data, and 20 is the recommended maximum.",
      "",
      "Overlapping partitions duplicate data and slow queries."
    ],
    "s": "https://www.sumologic.com/help/docs/search/optimize-search-partitions/",
    "from": [
      "solutions-prep:obs-07"
    ]
  },
  {
    "id": "obs-08",
    "t": "obs",
    "topics": [
      "obs"
    ],
    "roles": [
      "solutions"
    ],
    "q": "A customer on Flex pricing wants to cut search cost. Their dashboard query starts with the keyword `error`. What change reduces the data scanned?",
    "o": [
      "Add more keywords so fewer messages match",
      "Move the keyword into a `where` clause after the first pipe",
      "Add `| limit 100` at the end so fewer rows return",
      "Scope the query with `_index` and a shorter time range"
    ],
    "a": [
      3
    ],
    "e": "Under Flex, ingest and indexing cost nothing and the charge comes from data scanned by searches. The Flex FAQ says keywords and other metadata do not reduce the data scanned; narrowing to a partition with `_index` or a shorter time range does.",
    "w": [
      "Keywords filter results but do not reduce the data scanned under Flex.",
      "Moving the filter later in the query does not scan less data.",
      "Limiting output rows does not change how much data the search scans.",
      ""
    ],
    "s": "https://www.sumologic.com/help/docs/manage/partitions/flex/faq/",
    "from": [
      "solutions-prep:obs-08"
    ]
  },
  {
    "id": "obs-09",
    "t": "obs",
    "topics": [
      "obs"
    ],
    "roles": [
      "solutions"
    ],
    "q": "A SOC lead wants an alert when failed logins jump far above normal. Normal volume differs by hour and by day, so they cannot name one fixed number. Which monitor setup fits?",
    "o": [
      "A logs monitor with anomaly detection and outlier enabled, direction Up",
      "A logs monitor with a static threshold, set to the average daily count of the last 30 days",
      "A metrics monitor with a Missing Data trigger",
      "A logs monitor with a static threshold, set to the highest hourly count of the last 30 days"
    ],
    "a": [
      0
    ],
    "e": "Static thresholds suit well-defined KPIs with known good and bad values. The outlier option under anomaly detection alerts on unusual changes or spikes for KPIs without fixed thresholds, and you choose the direction Up, Down, or Both.",
    "w": [
      "",
      "One fixed average alerts every busy hour and misses spikes in quiet hours.",
      "A Missing Data trigger fires when data stops arriving, not when it spikes.",
      "One fixed maximum misses a jump in the quiet hours, because normal volume differs by hour and day."
    ],
    "s": "https://www.sumologic.com/help/docs/alerts/monitors/create-monitor/",
    "from": [
      "solutions-prep:obs-09"
    ]
  },
  {
    "id": "obs-10",
    "t": "obs",
    "topics": [
      "obs"
    ],
    "roles": [
      "solutions"
    ],
    "q": "In Cloud SIEM with default insight settings, three unique signals fire on host `web-07` within 10 days, with severities 4, 5, and 4. What happens?",
    "o": [
      "Nothing, because an insight needs signals from 3 different entities",
      "An insight is created on `web-07`, and its activity score resets to 0",
      "An insight is created only if an analyst promotes one of the signals",
      "Each signal becomes its own insight because each severity is above 3"
    ],
    "a": [
      1
    ],
    "e": "An entity's activity score is the sum of the severities of its unique signals over the detection window, 14 days by default. When the score exceeds the default threshold of 12, Cloud SIEM creates an insight on that entity and resets the score to 0; here 4 + 5 + 4 = 13.",
    "w": [
      "Insights group signals on the same entity; they do not need several entities.",
      "",
      "Insight generation is automatic once the threshold is crossed.",
      "Signals are grouped per entity into one insight; there is no per-signal threshold of 3."
    ],
    "s": "https://www.sumologic.com/help/docs/cse/get-started-with-cloud-siem/insight-generation-process/",
    "from": [
      "solutions-prep:obs-10"
    ]
  },
  {
    "id": "obs-11",
    "t": "obs",
    "topics": [
      "obs"
    ],
    "roles": [
      "solutions"
    ],
    "q": "A customer's detection report lists \"Credential Access\" next to a rule. In MITRE ATT&CK terms, what is \"Credential Access\"?",
    "o": [
      "A technique, the specific method the attacker used",
      "A software entry for a known password tool",
      "A tactic, the adversary's goal behind an action",
      "A data source that a rule reads from"
    ],
    "a": [
      2
    ],
    "e": "In ATT&CK, a tactic is the \"why\" of a technique: the adversary's tactical goal. Credential Access, stealing account names and passwords, is one of the 15 Enterprise tactics; techniques are the specific ways to reach that goal.",
    "w": [
      "Techniques are the methods used to achieve a tactic; Credential Access is the goal, not the method.",
      "Credential Access appears in the ATT&CK list of Enterprise tactics, not as a tool.",
      "",
      "Credential Access is listed as a tactic, an adversary goal, not as a place a rule reads data from."
    ],
    "s": "https://attack.mitre.org/tactics/enterprise/",
    "from": [
      "solutions-prep:obs-11"
    ]
  },
  {
    "id": "obs-12",
    "t": "obs",
    "topics": [
      "obs"
    ],
    "roles": [
      "solutions"
    ],
    "q": "An MSSP serves 40 customers. Each customer's data must stay separate, but the MSSP's analysts want one list of Cloud SIEM insights across customers. What setup is documented for this?",
    "o": [
      "One org for all customers, with a partition per customer and a role that limits each analyst to some of them",
      "One org per customer with no link between them",
      "One org with a separate Cloud SIEM rule set per customer",
      "A parent org with a child org per customer, with child orgs added to the parent's insights list"
    ],
    "a": [
      3
    ],
    "e": "Sumo Logic documents MSSPs as a parent organization with child organizations that use Cloud SIEM. The parent can show insights from child orgs that are added to it, and can push rules, tuning expressions, and monitors to child orgs.",
    "w": [
      "Partitions split search scope inside one org; they do not give customers separate orgs.",
      "Unlinked orgs give no central insight view and no way to push content.",
      "Separate rule sets in one org still mix all customers' data in one place.",
      ""
    ],
    "s": "https://www.sumologic.com/help/docs/manage/manage-subscription/create-and-manage-orgs/manage-orgs-for-mssps/",
    "from": [
      "solutions-prep:obs-12"
    ]
  },
  {
    "id": "obs-13",
    "t": "obs",
    "topics": [
      "obs"
    ],
    "roles": [
      "solutions"
    ],
    "q": "A user has two roles. Role A has the search filter `_sourceCategory=prod/web` and role B has `_sourceCategory=prod/db`. Which logs can the user search?",
    "o": [
      "Logs that match either filter",
      "Logs that match both filters at once",
      "Only the logs of the role assigned first",
      "All logs, because conflicting filters cancel out"
    ],
    "a": [
      0
    ],
    "e": "Sumo Logic combines the search filters of a user's roles with OR, so the least restrictive filter wins. The combined filter is silently added in front of every query the user runs.",
    "w": [
      "",
      "Filters are combined with OR, not AND.",
      "Role order does not matter; all roles are combined.",
      "Filters do not cancel; the user sees the union of what the roles allow."
    ],
    "s": "https://www.sumologic.com/help/docs/manage/users-roles/roles/role-based-access-control/",
    "from": [
      "solutions-prep:obs-13"
    ]
  },
  {
    "id": "obs-14",
    "t": "obs",
    "topics": [
      "obs"
    ],
    "roles": [
      "solutions"
    ],
    "q": "An analyst wants to check firewall records against every threat intelligence source the org has, for IPs and other indicator types. Which search operator does the documentation recommend?",
    "o": [
      "`threatip`",
      "`threatlookup`",
      "`geoip`",
      "`logreduce`"
    ],
    "a": [
      1
    ],
    "e": "The `threatlookup` operator searches all threat intelligence sources, or one named source, and matches several indicator types. The documentation says it supersedes `threatip`, which works only with IP addresses and the CrowdStrike feed.",
    "w": [
      "`threatip` covers IP addresses against the CrowdStrike feed only.",
      "",
      "The documented threat search methods are `threatlookup`, `lookup`, and `threatip`; `geoip` is not one of them.",
      "`logreduce` groups similar messages into patterns; it does not check threat indicators."
    ],
    "s": "https://www.sumologic.com/help/docs/security/threat-intelligence/find-threats/",
    "from": [
      "solutions-prep:obs-14"
    ]
  },
  {
    "id": "obs-15",
    "t": "obs",
    "topics": [
      "obs"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "less"
    },
    "q": "A customer set up Datadog's PostgreSQL integration, but `datadog-agent status` doesn't list a postgres check at all. The only file in conf.d/postgres.d/ is conf.yaml.example, with their settings in it. What's wrong?",
    "o": [
      "The Agent never loads .example files, so rename the file to conf.yaml",
      "The datadog user lacks the pg_monitor role",
      "The API key is wrong, so the Agent can't start the postgres check at all",
      "Log collection is off in datadog.yaml"
    ],
    "a": [
      0
    ],
    "e": "Each integration's settings go in conf.d/NAME.d/conf.yaml. The .example file is only a template, so the Agent never loads it and the check doesn't appear. After renaming it, restart the Agent and run `datadog-agent configcheck` to see what it loaded.",
    "w": [
      "",
      "A missing role makes the check fail with an error, but it would still be listed.",
      "A wrong key stops data from arriving at Datadog. The check would still be listed in status.",
      "Logs are a separate switch. Metrics checks run without it."
    ],
    "s": "https://docs.datadoghq.com/agent/configuration/agent-configuration-files/",
    "from": [
      "devops:obs-15"
    ]
  },
  {
    "id": "obs-16",
    "t": "obs",
    "topics": [
      "obs"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "less",
      "devops": "less"
    },
    "q": "A Splunk forwarder skips a new log file. Every file of this app starts with the same 300-byte header. Why?",
    "o": [
      "The forwarder knows a file by a checksum of its first 256 bytes, so it takes the new file for one it already read",
      "Files with a header need a sourcetype before they can be read",
      "The forwarder reads only files that are smaller than 256 bytes",
      "The index is full, so new files wait"
    ],
    "a": [
      0
    ],
    "e": "By default the checksum (CRC) covers the first 256 bytes, and the fishbucket keeps it with how far the file was read. Same start, same checksum. A larger initCrcLength or crcSalt = <SOURCE> tells the files apart, but both change the checksums, so data can be indexed again.",
    "w": [
      "",
      "A sourcetype affects how events are parsed, not whether the file is read.",
      "The 256 bytes are only what the checksum covers. Files of any size are read.",
      "Nothing here says the index is full. The header explains it."
    ],
    "s": "https://lantern.splunk.com/Manage_Performance_and_Health/Understanding_file_monitoring_on_Splunk_Forwarders%3A_The_basics_of_fishbucket_and_CRC",
    "from": [
      "devops:obs-16"
    ]
  }
]);

// Term cards, primary topic metrics (metric definitions and semantic layers). Definitions in our own words. Fields: see data/t/dbt.js.
window.GLOSSARY = (window.GLOSSARY || []).concat([
  {
    "id": "metric-definition",
    "term": "Metric definition",
    "full": "",
    "topic": "metrics",
    "match": [
      "metric definition",
      "metric definitions"
    ],
    "short": "What a number counts, what it leaves out, over what time, and who decides.",
    "more": "A full one has the plain meaning, the formula, the filters, the date column, the ways it can be split, the owner and the known limits.",
    "ex": "\"Revenue per kWh: all fees before refunds, divided by all kWh, by session start in local time. Owner: finance.\"",
    "vs": "A calculation is only the formula. A definition also covers the awkward cases.",
    "test": "Test it with a refund next month, a test account, and a customer who leaves and comes back.",
    "see": [
      "semantic-layer",
      "ratio-metric",
      "kpi"
    ],
    "topics": [
      "metrics"
    ],
    "roles": [
      "bi-ae"
    ],
    "from": [
      "bi-ae:t-metric-definition"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "semantic-layer",
    "term": "Semantic layer",
    "full": "",
    "topic": "metrics",
    "match": [
      "semantic layer",
      "semantic layers",
      "semantic model",
      "semantic models"
    ],
    "short": "A place where metrics and joins are defined once and reused by every tool.",
    "more": "Looker has LookML, Power BI has semantic models, dbt has MetricFlow, Snowflake has semantic views and Databricks has metric views.",
    "ex": "Every dashboard asks for `revenue` by name. None of them writes its own sum.",
    "vs": "A data mart holds tables. A semantic layer holds the rules for using them.",
    "test": "Say that the tool is the easy part. Getting people to agree is the hard part.",
    "see": [
      "metric-definition",
      "metricflow",
      "semantic-view",
      "lookml"
    ],
    "topics": [
      "metrics",
      "aidata"
    ],
    "roles": [
      "bi-ae"
    ],
    "from": [
      "bi-ae:t-semantic-layer"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "ratio-metric",
    "term": "Ratio metric",
    "full": "",
    "topic": "metrics",
    "match": [
      "ratio metric",
      "ratio metrics"
    ],
    "short": "One total divided by another, worked out for whatever group you ask for.",
    "more": "Add up the top and the bottom first, and divide last. Never average the ratios of the groups.",
    "ex": "$53 / 110 kWh = $0.48. The average of the three city rates would be $0.45, which is wrong.",
    "vs": "A derived metric can be any formula. A ratio is one metric over another.",
    "test": "Ask what is at the bottom, and what happens when it is zero.",
    "see": [
      "non-additive-fact",
      "metric-definition"
    ],
    "topics": [
      "metrics"
    ],
    "roles": [
      "bi-ae"
    ],
    "from": [
      "bi-ae:t-ratio-metric"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "distinct-count",
    "term": "Distinct count",
    "full": "",
    "topic": "metrics",
    "match": [
      "distinct count",
      "distinct counts"
    ],
    "short": "How many different things there are, such as drivers, however often each one appears.",
    "more": "It does not add up across days, cities or products, because one driver can be in several groups. It has to be counted again from the detail rows.",
    "ex": "2 drivers in October and 3 in November can be 3 drivers in both months together.",
    "vs": "`COUNT(*)` counts rows. `COUNT(DISTINCT driver_id)` counts drivers.",
    "test": "If a total row is smaller than the sum of its parts, that is normal here.",
    "see": [
      "additive-fact",
      "count-star"
    ],
    "topics": [
      "metrics",
      "bi"
    ],
    "roles": [
      "bi-ae"
    ],
    "from": [
      "bi-ae:t-distinct-count"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "metricflow",
    "term": "MetricFlow",
    "full": "",
    "topic": "metrics",
    "match": [
      "MetricFlow"
    ],
    "short": "The part of dbt that turns metric definitions into SQL.",
    "more": "You write metrics in YAML next to the model. It finds the joins, adds up the parts and divides last.",
    "ex": "A ratio metric names a numerator and a denominator, and MetricFlow writes the query for the group you ask for.",
    "vs": "dbt models build tables. MetricFlow answers questions about them.",
    "test": "The layout changed in dbt 1.12, so check the version when you copy an example.",
    "see": [
      "semantic-layer",
      "ratio-metric"
    ],
    "topics": [
      "metrics"
    ],
    "roles": [
      "bi-ae"
    ],
    "from": [
      "bi-ae:t-metricflow"
    ],
    "imp": {
      "bi-ae": "less"
    }
  },
  {
    "id": "metric-grain-date",
    "term": "Aggregation time dimension",
    "full": "",
    "topic": "metrics",
    "match": [
      "agg_time_dimension",
      "aggregation time dimension"
    ],
    "short": "The date a metric is counted by when you group it by day or month.",
    "more": "One session can have a start date, an end date and a payment date. The metric has to name one.",
    "ex": "In dbt it is the setting `agg_time_dimension: started_on`.",
    "vs": "The load date says when the row arrived, not when the thing happened.",
    "test": "Two revenue numbers often differ only in this.",
    "see": [
      "metric-definition",
      "cut-off-rule"
    ],
    "topics": [
      "metrics"
    ],
    "roles": [
      "bi-ae"
    ],
    "from": [
      "bi-ae:t-metric-grain-date"
    ],
    "imp": {
      "bi-ae": "less"
    }
  }
]);

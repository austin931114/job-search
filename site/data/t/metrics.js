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
      "bi-ae",
      "analyst"
    ],
    "from": [
      "bi-ae:t-metric-definition"
    ],
    "imp": {
      "analyst": "more",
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
    "more": "Looker has LookML, Power BI has semantic models (and, in preview since November 2026, semantic views), dbt has MetricFlow, Snowflake has semantic views, Databricks has metric views and Tableau has Tableau Semantics (2025). A Power BI semantic model, called a dataset until 2023, holds the tables, relationships and DAX measures that its reports read.",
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
      "bi-ae",
      "analyst"
    ],
    "from": [
      "bi-ae:t-ratio-metric"
    ],
    "imp": {
      "analyst": "more",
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
  },
  {
    "id": "funnel-conversion",
    "term": "Funnel conversion",
    "full": "",
    "topic": "metrics",
    "match": [
      "funnel conversion",
      "step conversion",
      "open funnel",
      "closed funnel"
    ],
    "short": "The share of users who go from one step of a process to the next (step conversion), or from the first step to the last (overall conversion).",
    "more": "In a closed funnel, users must enter at the first step, so each step can only shrink. In an open funnel, users can enter at any step.",
    "ex": "8,000 started and 3,200 submitted: step conversion 40%. 1,200 funded out of 50,000 visits: overall 2.4%.",
    "vs": "Overall conversion says that something got worse. Step conversion says where.",
    "test": "When the end number falls, divide each step by the one before it to find the step that broke, then check the tracking for that step.",
    "see": [
      "metric-tree",
      "ratio-metric"
    ],
    "topics": [
      "metrics",
      "case"
    ],
    "roles": [
      "analyst"
    ],
    "from": [
      "analyst-interview:funnel-conversion"
    ],
    "imp": {
      "analyst": "more"
    }
  },
  {
    "id": "cohort-retention",
    "term": "Cohort retention",
    "full": "",
    "topic": "metrics",
    "match": [
      "cohort retention",
      "retention rate"
    ],
    "short": "The share of a group that started together, such as everyone who signed up in January, that is still active after a set time.",
    "ex": "300 of 1,000 January sign-ups active in April: 30% month-3 retention.",
    "vs": "Total active users mix in everyone who joined later, so a growing total can hide falling retention.",
    "test": "Compare cohorts at the same age: month 3 for January against month 3 for February.",
    "see": [
      "ratio-metric",
      "vintage"
    ],
    "topics": [
      "metrics"
    ],
    "roles": [
      "analyst"
    ],
    "from": [
      "analyst-interview:cohort-retention"
    ],
    "imp": {
      "analyst": "more"
    }
  },
  {
    "id": "separations",
    "term": "Separations",
    "full": "Quits, layoffs and discharges, and other separations",
    "topic": "metrics",
    "match": [
      "separations",
      "quits",
      "layoffs and discharges",
      "other separations"
    ],
    "short": "Every exit from an employer. The Bureau of Labor Statistics splits them into quits (voluntary, started by the employee), layoffs and discharges (involuntary, started by the employer) and other separations.",
    "ex": "A resignation is a quit, a firing for cause is a discharge, and a retirement or a transfer to another location of the same firm is an other separation.",
    "vs": "Voluntary turnover counts quits only, so a retirement filed as a quit makes it look worse.",
    "test": "Classify each exit before you compute a rate, and say which kinds the rate includes.",
    "see": [
      "turnover-rate"
    ],
    "topics": [
      "metrics"
    ],
    "roles": [
      "analyst"
    ],
    "from": [
      "analyst-interview:separations"
    ],
    "imp": {
      "analyst": "less"
    }
  },
  {
    "id": "turnover-rate",
    "term": "Turnover rate",
    "full": "",
    "topic": "metrics",
    "local": true,
    "match": [
      "turnover rate",
      "turnover",
      "headcount"
    ],
    "short": "Separations in a period divided by employment, times 100. Headcount means the number of employees at a point in time.",
    "ex": "7 exits in June with headcount 200 on June 1 and 220 on June 30: 7 / 210 average = 3.3%. 7 / 200 = 3.5% and 7 / 220 = 3.2%.",
    "vs": "The same exits give different rates with a different denominator, so the denominator is part of the definition.",
    "test": "Name the denominator (start, end or average headcount) and use the same one every month.",
    "see": [
      "separations",
      "metric-definition"
    ],
    "topics": [
      "metrics"
    ],
    "roles": [
      "analyst"
    ],
    "from": [
      "analyst-interview:turnover-rate"
    ],
    "imp": {
      "analyst": "less"
    }
  }
]);

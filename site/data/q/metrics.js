// Quiz questions, primary topic metrics (metric definitions and semantic layers). Original practice questions; each one cites its source in s.
// Fields: id, t (primary topic), topics, roles, q, x (exhibit), o (options), a (right option indexes), e (explanation),
// w (why each option is wrong, empty for right ones), s (source), from (origin), imp (importance per role).
window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
    "id": "ae-met-01",
    "t": "metrics",
    "topics": [
      "metrics"
    ],
    "roles": [
      "bi-ae"
    ],
    "q": "What is the overall revenue per kWh for these three cities?",
    "x": "city    | revenue | kwh | revenue_per_kwh\nAshburn | 32      | 60  | 0.53\nReston  | 15      | 35  | 0.43\nFairfax | 6       | 15  | 0.40",
    "o": [
      "$0.45, the average of the three city rates",
      "$0.53, the rate of the largest city",
      "$1.36, the three rates added up",
      "$0.48, total revenue divided by total kWh"
    ],
    "a": [
      3
    ],
    "e": "53 / 110 = 0.48. For a ratio, add up the top and the bottom first, then divide once. Kimball's advice for facts that cannot be added is the same: store the parts, sum them, and divide last.",
    "w": [
      "That counts Fairfax as much as Ashburn, although Ashburn sold four times the energy.",
      "That is Ashburn's rate alone.",
      "Rates cannot be added.",
      ""
    ],
    "s": "https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/additive-semi-additive-non-additive-fact/",
    "from": [
      "bi-ae:ae-met-01"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "ae-met-02",
    "t": "metrics",
    "topics": [
      "metrics"
    ],
    "roles": [
      "bi-ae"
    ],
    "q": "A definition page says: \"Active drivers: the number of drivers who charged.\" Which missing part can change the number most?",
    "o": [
      "The time period",
      "The name of the dashboard",
      "The color it has on charts",
      "The tool that calculates it"
    ],
    "a": [
      0
    ],
    "e": "Drivers who charged in the last 7 days, the last 30 days or ever are three very different numbers. A full definition also says what counts, what is left out, which date it uses, how it can be split, and who owns it. GitLab's public handbook asks the same of every KPI: the data source, how it is calculated, which fields are in, and the caveats.",
    "w": [
      "",
      "That helps people find it. It does not change the count.",
      "That is style, not definition.",
      "Two tools with the same rule should give the same count."
    ],
    "s": "https://handbook.gitlab.com/handbook/company/kpis/",
    "from": [
      "bi-ae:ae-met-02"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "ae-met-03",
    "t": "metrics",
    "topics": [
      "metrics"
    ],
    "roles": [
      "bi-ae"
    ],
    "q": "What problem does a semantic layer solve?",
    "o": [
      "It stores a second copy of the raw data for reports",
      "It lets each tool use the same definition of a metric",
      "It checks raw data for missing values",
      "It decides which team is right about a metric"
    ],
    "a": [
      1
    ],
    "e": "Without it, finance, product and each dashboard can write their own version of revenue. With it, the metric and its joins are written once, and every tool asks for it by name.",
    "w": [
      "It holds definitions. The data stays in the warehouse.",
      "",
      "That is the job of data tests.",
      "People still have to agree. The layer only holds what they agreed on."
    ],
    "s": "https://docs.snowflake.com/en/user-guide/views-semantic/overview",
    "from": [
      "bi-ae:ae-met-03"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "ae-met-04",
    "t": "metrics",
    "topics": [
      "metrics",
      "modeling"
    ],
    "roles": [
      "bi-ae"
    ],
    "q": "Which of these can be added up across both stations and days?",
    "o": [
      "Number of different drivers",
      "Average price per kWh",
      "kWh delivered",
      "Charging ports installed"
    ],
    "a": [
      2
    ],
    "e": "Energy delivered is fully additive. The number of ports is semi-additive, like a bank balance: it adds up across places but not across time. Ratios and counts of different people cannot be added.",
    "w": [
      "A driver can visit two stations, or come on two days, and would be counted twice.",
      "Averages and other ratios cannot be added at all.",
      "",
      "You can add ports across stations on one day. Adding them across days counts the same ports again."
    ],
    "s": "https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/additive-semi-additive-non-additive-fact/",
    "from": [
      "bi-ae:ae-met-04"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "ae-met-05",
    "t": "metrics",
    "topics": [
      "metrics",
      "dbt"
    ],
    "roles": [
      "bi-ae"
    ],
    "q": "Where should the rule \"leave out test sessions\" live?",
    "o": [
      "In a filter on each dashboard",
      "In the training material for analysts",
      "In the metric only, so that the table stays complete",
      "In the model that builds the sessions table"
    ],
    "a": [
      3
    ],
    "e": "Our advice: settle it once in the model, because whether a session is a test is true for each row. Every metric built on that table then follows the rule. A rule about how to divide or group belongs in the metric, also in one place.",
    "w": [
      "One dashboard will forget it, and the numbers split again.",
      "A rule that people must remember will be forgotten.",
      "Then every other metric has to repeat the rule, and so does anyone who reads the table directly.",
      ""
    ],
    "s": "https://docs.getdbt.com/docs/use-dbt-semantic-layer/dbt-sl",
    "from": [
      "bi-ae:ae-met-05"
    ],
    "imp": {
      "bi-ae": "less"
    }
  },
  {
    "id": "ae-met-06",
    "t": "metrics",
    "topics": [
      "metrics"
    ],
    "roles": [
      "bi-ae"
    ],
    "q": "Marketing counts a driver as active after a login. Operations counts one after a charge. Both teams use their number every week. What is the best outcome?",
    "o": [
      "Two metrics with different names, each with an owner",
      "One metric that averages the two",
      "The operations rule for everyone, because charges earn money",
      "Each team keeps calling its own number \"active drivers\""
    ],
    "a": [
      0
    ],
    "e": "Both rules answer a real question. Problems start when two numbers share one name. Name them \"drivers who logged in\" and \"drivers who charged\", write both definitions down, and give each one an owner. GitLab's handbook works the same way: when the filter changes, so does the name.",
    "w": [
      "",
      "Nobody can explain an average of two rules.",
      "Marketing would lose a number it makes decisions with.",
      "The same argument comes back in every meeting."
    ],
    "s": "https://handbook.gitlab.com/handbook/company/kpis/",
    "from": [
      "bi-ae:ae-met-06"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "ae-met-07",
    "t": "metrics",
    "topics": [
      "metrics",
      "dbt"
    ],
    "roles": [
      "bi-ae"
    ],
    "q": "In dbt, which metric type fits revenue per kWh, built from a revenue metric and an energy metric?",
    "o": [
      "Simple",
      "Cumulative",
      "Ratio",
      "Conversion"
    ],
    "a": [
      2
    ],
    "e": "A ratio metric names a numerator and a denominator. dbt sums each one for the group you ask for, then divides. A derived metric could do it with a formula, but ratio is made for this.",
    "w": [
      "A simple metric is one aggregation of one column.",
      "That adds a metric up over a period, such as month to date.",
      "",
      "That measures how often one event is followed by another."
    ],
    "s": "https://docs.getdbt.com/docs/build/metrics-overview",
    "from": [
      "bi-ae:ae-met-07"
    ],
    "imp": {
      "bi-ae": "less"
    }
  },
  {
    "id": "ae-met-08",
    "t": "metrics",
    "topics": [
      "metrics"
    ],
    "roles": [
      "bi-ae"
    ],
    "q": "You are asked to build \"average revenue per customer\". Which question do you ask first?",
    "o": [
      "Should the chart be a line or a bar?",
      "What will you decide with this number?",
      "Do you want it refreshed every hour?",
      "Which columns are in the customer table?"
    ],
    "a": [
      1
    ],
    "e": "The decision settles the rest: which customers count, over what period, and before or after refunds. A team choosing prices needs a different number from a team choosing which customers to call.",
    "w": [
      "Choose the chart once you know what the number means.",
      "",
      "That matters later. It does not change what the number means.",
      "You can look that up yourself."
    ],
    "s": "https://getthedataoffer.substack.com/p/inside-the-data-interview-estelle",
    "from": [
      "bi-ae:ae-met-08"
    ],
    "imp": {
      "bi-ae": "more"
    }
  }
]);

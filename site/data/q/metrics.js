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
    "s": "https://learn.microsoft.com/en-us/power-bi/create-reports/service-dashboards-design-tips",
    "from": [
      "bi-ae:ae-met-08"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "ana-met-01",
    "t": "metrics",
    "topics": [
      "metrics"
    ],
    "roles": [
      "analyst"
    ],
    "q": "A funnel report shows 3,000 users at \"view offer\" and 4,000 at the next step, \"start application\". Many users reach the form straight from an email link. What explains it, and how do you measure conversion from viewing the offer to starting?",
    "o": [
      "The report is broken, because a later step can never have more users",
      "It is an open funnel, where users can enter at any step. Use a closed funnel, where users must start at the first step, to measure that conversion",
      "Users who start twice are counted twice, so divide by 2",
      "Time zones shift users between days, so widen the date range"
    ],
    "a": [
      1
    ],
    "e": "Google Analytics explains the two kinds. In a closed funnel, users must enter at the first step, so each step can only shrink. In an open funnel, users can enter at any step, so people who skip \"view offer\" still count at \"start application\". Open funnels show where people join. Closed funnels give step conversion from the start. Say which kind a number comes from.",
    "w": [
      "That is true only of a closed funnel. In an open funnel, users can join at a later step.",
      "",
      "Funnel reports count users, not events, so a user who starts twice counts once.",
      "Time zones can move a few users between days. They do not add a thousand users to one step."
    ],
    "s": "https://support.google.com/analytics/answer/9327974",
    "from": [
      "analyst-interview:ana-met-01"
    ],
    "imp": {
      "analyst": "less"
    }
  },
  {
    "id": "ana-met-02",
    "t": "metrics",
    "topics": [
      "metrics"
    ],
    "roles": [
      "analyst"
    ],
    "q": "In January, 1,000 new customers signed up. In April, 300 of them were still active. Over the same months, total active customers grew from 4,000 to 7,000, mostly from new sign-ups. What is the January group's retention in April, three months after sign-up?",
    "o": [
      "30%",
      "70%",
      "175%, because active customers grew",
      "About 4%, which is 300 out of 7,000"
    ],
    "a": [
      0
    ],
    "e": "A cohort is a group of users who share a trait, here the month they signed up. Cohort retention is the share of the group still active after a set time: 300 / 1,000 = 30%. Total active customers mix in everyone who joined later, so a growing total can hide falling retention. Compare cohorts at the same age: month 3 for January against month 3 for February.",
    "w": [
      "",
      "70% is the share who left, the churn, not the share who stayed.",
      "Growth in the total comes mostly from new customers, not from the January group.",
      "The denominator must be the cohort, the 1,000 who signed up in January."
    ],
    "s": "https://support.google.com/analytics/answer/9670133",
    "from": [
      "analyst-interview:ana-met-02"
    ],
    "imp": {
      "analyst": "more"
    }
  },
  {
    "id": "ana-met-03",
    "t": "metrics",
    "topics": [
      "metrics"
    ],
    "roles": [
      "analyst"
    ],
    "q": "In March, 13 people left a company: 6 resigned, 3 were laid off when a site closed, 1 was fired for cause, 2 retired, and 1 transferred to another location of the company. How do they split under the definitions of the Bureau of Labor Statistics (BLS)?",
    "o": [
      "Quits 6, layoffs and discharges 4, other separations 3",
      "Quits 8, layoffs and discharges 4, other separations 1",
      "Quits 6, layoffs and discharges 3, other separations 4",
      "Quits 9, layoffs and discharges 4, other separations 0"
    ],
    "a": [
      0
    ],
    "e": "The BLS job openings survey (JOLTS) splits separations three ways. Quits are voluntary separations started by the employee: the 6 resignations. Layoffs and discharges are involuntary separations started by the employer, and a firing for cause counts here: 3 + 1 = 4. Other separations include retirements and transfers to other locations of the same firm: 2 + 1 = 3. A voluntary turnover rate uses quits only, so a misplaced retirement changes it.",
    "w": [
      "",
      "Retirements are other separations under the BLS definitions, not quits.",
      "A firing for cause is a discharge, so it counts with layoffs.",
      "Retirements and transfers are other separations, not quits."
    ],
    "s": "https://www.bls.gov/jlt/jltdef.htm",
    "from": [
      "analyst-interview:ana-met-03"
    ],
    "imp": {
      "analyst": "less"
    }
  },
  {
    "id": "ana-met-04",
    "t": "metrics",
    "topics": [
      "metrics"
    ],
    "roles": [
      "analyst"
    ],
    "q": "In June, 7 employees left. Headcount was 200 on June 1 and 220 on June 30, an average of 210. Your HR team defines monthly turnover as separations divided by average headcount. What do you report?",
    "o": [
      "3.5%",
      "3.2%",
      "About 3.3%, with the denominator named, because start or end headcount would give 3.5% or 3.2%",
      "35%"
    ],
    "a": [
      2
    ],
    "e": "7 / 210 = 3.3%. The BLS computes its separations rate the same way in outline: separations divided by employment, times 100. The choice of employment figure moves the result, here from 3.2% to 3.5%, so a report should name it, and use the same one every month. Headcount means the number of employees at a point in time, so say which date or average you used.",
    "w": [
      "That divides by the June 1 headcount, not the average your team uses.",
      "That divides by the June 30 headcount, not the average.",
      "",
      "That is 7 / 20, the change in headcount, not the headcount itself."
    ],
    "s": "https://www.bls.gov/opub/hom/jlt/calculation.htm",
    "from": [
      "analyst-interview:ana-met-04"
    ],
    "imp": {
      "analyst": "less"
    }
  }
]);

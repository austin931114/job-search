// Role profile: BI and analytics engineer. Items in data/ carry this id in their roles field.
// The topics are in study order. tier: how much a topic matters for this role. related: topics of other roles that fit too.
// scenarioHow: how to answer a task, shown on the Tasks page.
// To add a role, add a file like this one, list it in data/files.js and add its id to ROLES in serve.js.
window.ROLES = window.ROLES || [];
window.ROLES.push({
  "id": "bi-ae",
  "order": 3,
  "name": "BI and analytics engineer",
  "short": "BI and AE",
  "title": "BI and analytics engineer interview practice",
  "topics": [
    { "id": "sql", "name": "SQL: joins, windows and grain", "tier": "more" },
    { "id": "reconcile", "name": "When two numbers disagree", "tier": "more" },
    { "id": "modeling", "name": "Dimensional modeling", "tier": "more" },
    { "id": "metrics", "name": "Metric definitions and semantic layers", "tier": "more" },
    { "id": "case", "name": "Business cases: why did this number move?", "tier": "more" },
    { "id": "dbt", "name": "dbt", "tier": "more" },
    { "id": "bi", "name": "Power BI and Tableau", "tier": "more" },
    { "id": "birounds", "name": "Interview rounds, take-homes and AI rules", "tier": "more" },
    { "id": "pipelines", "name": "Data quality, freshness and scheduling", "tier": "more" },
    { "id": "python", "name": "Light Python", "tier": "more" },
    { "id": "dashboards", "name": "Critiquing and improving a dashboard", "tier": "more" },
    { "id": "cloud", "name": "Query speed and warehouse cost", "tier": "less" },
    { "id": "stats", "name": "Experiments and basic statistics", "tier": "less" },
    { "id": "saas", "name": "SaaS and finance metrics", "tier": "less" },
    { "id": "looker", "name": "Looker and LookML", "tier": "less" },
    { "id": "aidata", "name": "Data for AI tools, and checking AI-written SQL", "tier": "less" },
    { "id": "excel", "name": "Excel and Power Query", "tier": "less" }
  ],
  "related": ["databases", "analytics", "salesops", "livecoding", "evals", "seloop", "analysis"],
  "scenarioHow": "<ol>\n<li><b>SQL and Python.</b> Say your plan out loud first: what one row is, the odd cases, then the query. The SQL answers were run in SQLite on the rows shown, and the plain Python answers in Python. Most pandas answers were checked against the pandas docs instead of run, and each explanation says which.</li>\n<li><b>Design, critique or define.</b> Set a timer. Write or say your answer, then tick the points you covered and read the model answer.</li>\n<li><b>Business cases and numbers.</b> Work on paper. Give the answer in one sentence before you explain it.</li>\n<li><b>Find the fault.</b> Choose the most likely cause. Each option shows why it is right or wrong.</li>\n<li><b>The take-home</b> is under \"Design, critique or define\". It needs two hours without a break.</li>\n</ol>"
});

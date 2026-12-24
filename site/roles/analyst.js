// Role profile: Data and business analyst. Items in data/ carry this id in their roles field.
// The topics are in study order. tier: how much a topic matters for this role. related: topics of other roles that fit too.
// To add a role, add a file like this one, list it in data/files.js and add its id to ROLES in serve.js.
window.ROLES = window.ROLES || [];
window.ROLES.push({
  "id": "analyst",
  "order": 3,
  "name": "Data and business analyst",
  "short": "Analyst",
  "title": "Analyst interview practice",
  "topics": [
    { "id": "sql", "name": "SQL", "tier": "more" },
    { "id": "stats", "name": "Statistics and experiments", "tier": "more" },
    { "id": "excel", "name": "Excel", "tier": "more" },
    { "id": "bi", "name": "Power BI and Tableau", "tier": "more" },
    { "id": "case", "name": "Business cases", "tier": "more" },
    { "id": "payments", "name": "Payment networks", "tier": "less" },
    { "id": "credit", "name": "Credit and fraud risk", "tier": "less" },
    { "id": "salesops", "name": "Sales operations", "tier": "less" },
    { "id": "ba", "name": "Requirements, delivery, and balance sheet risk", "tier": "less" },
    { "id": "govdata", "name": "Public sector data", "tier": "less" },
    { "id": "metrics", "name": "Metric definitions and workforce numbers", "tier": "less" },
    { "id": "python", "name": "Python and pandas for analysts", "tier": "less" }
  ],
  "related": ["python", "modeling", "analysis", "pipelines", "databases", "analytics"]
});

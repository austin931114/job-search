// Role profile: Program and project manager. Items in data/ carry this id in their roles field.
// The topics are in study order. tier: how much a topic matters for this role. related: topics of other roles that fit too.
// scenarioHow: how to answer a task, shown on the Tasks page.
// To add a role, add a file like this one, list it in data/files.js and add its id to ROLES in serve.js.
window.ROLES = window.ROLES || [];
window.ROLES.push({
  "id": "pm",
  "order": 2,
  "name": "Program and project manager",
  "short": "Program manager",
  "title": "Program and project manager",
  "topics": [
    { "id": "planning", "name": "Scope, schedule and critical path", "tier": "more" },
    { "id": "cost", "name": "Budget, earned value and KPIs", "tier": "more" },
    { "id": "risk", "name": "Risk, issues and change control", "tier": "more" },
    { "id": "stakeholders", "name": "Stakeholders, communication and status reporting", "tier": "more" },
    { "id": "vendors", "name": "Vendors, contracts and procurement", "tier": "less" },
    { "id": "delivery", "name": "Agile, Scrum and hybrid delivery", "tier": "less" },
    { "id": "datacenter", "name": "Data center and colocation basics", "tier": "less" },
    { "id": "fab", "name": "Semiconductor fab basics", "tier": "skip" }
  ],
  "related": ["power", "cooling", "capacity", "procurement", "supply", "rack", "safety", "ba"],
  "scenarioHow": "<ol><li>Surface bad news early, with the facts, the impact and the options. A late warning costs more than a revised one.</li><li>Protect the critical path first. Look for recovery before you declare a slip.</li><li>Make trade-offs visible and recommend one option. Take decisions above your authority to the person who owns them.</li><li>Status follows a stated rule, not a mood. A color that disagrees with the facts destroys trust in every later report.</li><li>Change goes through change control: log, assess, decide, re-baseline, communicate.</li><li>Safety and security outrank the schedule.</li></ol>"
});

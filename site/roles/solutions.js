// Role profile: Solutions, customer success and forward deployed engineer. Items in data/ carry this id in their roles field.
// The topics are in study order. tier: how much a topic matters for this role. related: topics of other roles that fit too.
// scenarioHow: how to answer a task, shown on the Tasks page.
// To add a role, add a file like this one, list it in data/files.js and add its id to ROLES in serve.js.
window.ROLES = window.ROLES || [];
window.ROLES.push({
  "id": "solutions",
  "order": 4,
  "name": "Solutions, customer success and forward deployed engineer",
  "short": "Solutions engineer",
  "title": "Solutions and success engineering prep",
  "topics": [
    { "id": "seloop", "name": "The interview, round by round", "tier": "more" },
    { "id": "discovery", "name": "Discovery and qualification", "tier": "more" },
    { "id": "demo", "name": "Demos, proof of value, and objections", "tier": "more" },
    { "id": "decomp", "name": "Vague problems, broken down", "tier": "more" },
    { "id": "livecoding", "name": "Practical code with someone watching", "tier": "more" },
    { "id": "cs", "name": "Customer success and onboarding", "tier": "more" },
    { "id": "api", "name": "APIs and integrations", "tier": "more" },
    { "id": "design", "name": "Solution design", "tier": "more" },
    { "id": "evals", "name": "Testing AI assistants", "tier": "less" },
    { "id": "sql", "name": "SQL and scripting", "tier": "less" },
    { "id": "obs", "name": "Logs and observability", "tier": "less" },
    { "id": "devsecops", "name": "DevSecOps and CI/CD", "tier": "less" },
    { "id": "dsml", "name": "Data science platform", "tier": "less" },
    { "id": "products", "name": "Other employers' products", "tier": "less" }
  ],
  "related": ["networking", "linux", "databases", "aws-core", "python", "llm", "cloud", "customers", "scripts"],
  "scenarioHow": "<ol><li>Understand before you show. Ask about the business problem, its cost, and who decides before you demo or propose anything. <a class=\"small\" href=\"https://handbook.gitlab.com/handbook/sales/command-of-the-message/\" target=\"_blank\" rel=\"noopener\">GitLab Command of the Message</a></li><li>Tie every feature you show to a pain the customer named. Skip features nobody asked about. <a class=\"small\" href=\"https://handbook.gitlab.com/handbook/sales/command-of-the-message/\" target=\"_blank\" rel=\"noopener\">GitLab Command of the Message</a></li><li>Agree on written success criteria, a time box, and owners before a proof of value starts. <span class=\"muted small\">Common pre-sales practice; no single employer page states all three</span></li><li>Measure yourself by what changes for the customer, not by your own activity. <a class=\"small\" href=\"https://handbook.gitlab.com/handbook/company/operating-principles/\" target=\"_blank\" rel=\"noopener\">GitLab operating principle: Customer Outcomes</a></li><li>Own the problem. Say who is working on it, what happens next, and when the next update comes. <a class=\"small\" href=\"https://handbook.gitlab.com/handbook/company/operating-principles/\" target=\"_blank\" rel=\"noopener\">GitLab Ownership Mindset; Affirm \"It's on us\"; Outreach \"Take ownership\"</a></li><li>Be honest about gaps and limits. Never promise a feature, a date, or a fix you do not control. <a class=\"small\" href=\"https://www.affirm.com/careers\" target=\"_blank\" rel=\"noopener\">Affirm \"No fine print\"; Outreach \"Trusted advisors\"</a></li></ol>"
});

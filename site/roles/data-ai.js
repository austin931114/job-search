// Role profile: Data and AI engineer. Items in data/ carry this id in their roles field.
// The topics are in study order. tier: how much a topic matters for this role. related: topics of other roles that fit too.
// scenarioHow: how to answer a task, shown on the Tasks page.
// To add a role, add a file like this one, list it in data/files.js and add its id to ROLES in serve.js.
window.ROLES = window.ROLES || [];
window.ROLES.push({
  "id": "data-ai",
  "order": 5,
  "name": "Data and AI engineer",
  "short": "Data and AI",
  "title": "Data and AI engineer interview practice",
  "topics": [
    { "id": "sql", "name": "SQL and window functions", "tier": "more" },
    { "id": "python", "name": "Practical Python", "tier": "more" },
    { "id": "modeling", "name": "Data modeling", "tier": "more" },
    { "id": "pipelines", "name": "Pipelines and data quality", "tier": "more" },
    { "id": "reconcile", "name": "When two numbers disagree", "tier": "more" },
    { "id": "dbt", "name": "dbt", "tier": "less" },
    { "id": "streaming", "name": "Batch and streaming", "tier": "less" },
    { "id": "cloud", "name": "Cloud data platforms", "tier": "less" },
    { "id": "llm", "name": "LLM applications", "tier": "more" },
    { "id": "ops", "name": "Azure cloud operations", "tier": "less" },
    { "id": "design", "name": "AI system design: assistants, agents and cost", "tier": "less" },
    { "id": "evals", "name": "Evals for LLM apps", "tier": "less" },
    { "id": "livecoding", "name": "Practical code with someone watching", "tier": "less" },
    { "id": "aitools", "name": "AI coding tools and the rules on them", "tier": "less" }
  ],
  "related": ["databases", "bigdata", "analytics", "aiml", "stats", "excel"],
  "scenarioHow": "<ol>\n<li><b>SQL.</b> Read the tables, then write your query in the box before you look at anything else. Say your plan out loud first: the grain of the result, the edge cases (ties, NULLs, missing days), then the query. The page then shows the expected result and a model query. Every model query was run in SQLite and uses syntax PostgreSQL also accepts.</li>\n<li><b>Design.</b> Set a timer for the suggested minutes. Write or say your answer: the questions you would ask first, the design, the trade-offs, how it fails, and how you would test it. Then tick the rubric and read the model answer.</li>\n<li><b>Debug.</b> Choose the most likely cause. Each option shows why it is right or wrong.</li>\n<li><b>Order.</b> Put the steps in order. The score counts the pairs in the right order.</li>\n<li><b>Python.</b> Write the script in your own editor and run it before you open the model answer. The plain Python answers were run. Most pandas answers were checked against the pandas docs instead, because pandas was not installed where they were written, and each explanation says which.</li>\n</ol>"
});

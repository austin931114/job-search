// Role profile: Data center capacity, procurement, supply chain and industrial engineering. Items in data/ carry this id in their roles field.
// The topics are in study order. tier: how much a topic matters for this role. related: topics of other roles that fit too. quizPresets: ready choices
// of topics on the quick quiz.
// scenarioHow: how to answer a task, shown on the Tasks page.
// To add a role, add a file like this one, list it in data/files.js and add its id to ROLES in serve.js.
window.ROLES = window.ROLES || [];
window.ROLES.push({
  "id": "dc-capacity",
  "order": 6,
  "name": "Data center capacity, procurement, supply chain and industrial engineering",
  "short": "DC capacity",
  "title": "Procurement, supply chain and data center capacity practice",
  "topics": [
    { "id": "procurement", "name": "Procurement and sourcing", "tier": "more" },
    { "id": "supply", "name": "Lead times, inventory, and logistics", "tier": "more" },
    { "id": "analysis", "name": "Excel and SQL analysis", "tier": "more" },
    { "id": "capacity", "name": "Capacity planning and colocation terms", "tier": "less" },
    { "id": "power", "name": "Power chain and redundancy", "tier": "less" },
    { "id": "cooling", "name": "Cooling and efficiency", "tier": "less" },
    { "id": "fab", "name": "Industrial engineering and fab basics", "tier": "less" }
  ],
  "related": ["datacenter", "vendors", "cost", "excel", "rack", "safety", "hardware"],
  "quizPresets": [
    ["Procurement and buying",["procurement","supply","analysis"]],
    ["Logistics and supply planning",["supply","procurement","analysis"]],
    ["Industrial engineering",["fab","analysis"]],
    ["Data center capacity",["capacity","power","cooling","analysis"]]
  ],
  "scenarioHow": "<ol>\n<li>State the units and the basis. kW is not kVA, design capacity is not usable capacity, and contracted power is not drawn power.</li>\n<li>Plan against the limit that binds first. A room can run out of power, cooling, or space, and the smallest of the three sets the capacity.</li>\n<li>Keep redundancy whole. Capacity that only exists when the reserve unit is in use is not capacity you can sell.</li>\n<li>Compare suppliers on total cost and risk, not on unit price alone. Write down the weights before you read the bids.</li>\n<li>When a delivery slips, find the effect on the critical path first, then give options with a cost and a date for each.</li>\n<li>Write messages that state the fact, the effect, the request, and the date. Do not blame and do not promise what you do not control.</li>\n</ol>"
});

// Role profile: Data center technician. Items in data/ carry this id in their roles field.
// The topics are in study order. tier: how much a topic matters for this role. related: topics of other roles that fit too.
// scenarioHow: how to answer a task, shown on the Tasks page.
// To add a role, add a file like this one, list it in data/files.js and add its id to ROLES in serve.js.
window.ROLES = window.ROLES || [];
window.ROLES.push({
  "id": "dc-tech",
  "order": 7,
  "name": "Data center technician",
  "short": "DC technician",
  "title": "Data center technician interview practice",
  "topics": [
    { "id": "hardware", "name": "Server hardware and parts", "tier": "more" },
    { "id": "diag", "name": "Fault diagnosis", "tier": "more" },
    { "id": "safety", "name": "Safety and procedure", "tier": "more" },
    { "id": "storage", "name": "Drives and RAID", "tier": "more" },
    { "id": "rack", "name": "Rack, power, and cabling", "tier": "more" },
    { "id": "linuxnet", "name": "Linux and network commands", "tier": "more" }
  ],
  "related": ["linux", "networking", "power", "cooling", "capacity", "datacenter"],
  "scenarioHow": "<ol>\n<li>Confirm the target before you touch it: hostname or serial number, rack, U position, slot. Use the locate LED.</li>\n<li>Read the evidence first: the ticket, the event log, the LEDs. Replace the part the evidence names, not the part that is easiest to reach.</li>\n<li>Follow the documented procedure step by step. If the hardware does not match the procedure, stop and ask.</li>\n<li>Safety comes before speed: ESD protection, power state, lifting limits, and no work on electrical gear you are not qualified for.</li>\n<li>Change one thing at a time, and verify after the change: LEDs, the event log, the operating system.</li>\n<li>Write down what you did: parts and serial numbers out and in, the result, and what is still open for the next shift.</li>\n</ol>"
});

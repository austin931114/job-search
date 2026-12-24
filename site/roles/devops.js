// Role profile: DevOps, platform and SRE engineer. Items in data/ carry this id in their roles field.
// The topics are in study order. tier: how much a topic matters for this role. related: topics of other roles that fit too.
// scenarioHow: how to answer a task, shown on the Tasks page.
// To add a role, add a file like this one, list it in data/files.js and add its id to ROLES in serve.js.
window.ROLES = window.ROLES || [];
window.ROLES.push({
  "id": "devops",
  "order": 1.5,
  "name": "DevOps, platform and SRE engineer",
  "short": "DevOps",
  "title": "DevOps, platform and SRE interview practice",
  "topics": [
    { "id": "k8s", "name": "Kubernetes and Helm", "tier": "more" },
    { "id": "docker", "name": "Docker", "tier": "more" },
    { "id": "pipetools", "name": "GitHub Actions, Jenkins and Git", "tier": "more" },
    { "id": "iac", "name": "Terraform and CloudFormation", "tier": "more" },
    { "id": "sre", "name": "Monitoring and SLOs", "tier": "more" },
    { "id": "linux", "name": "Linux", "tier": "more" },
    { "id": "networking", "name": "Networking", "tier": "more" },
    { "id": "scripts", "name": "Log files and small scripts", "tier": "more" },
    { "id": "livecoding", "name": "Coding with somebody watching", "tier": "more" },
    { "id": "support", "name": "Outages, backups and recovery", "tier": "more" },
    { "id": "deploy", "name": "Releases and rollbacks", "tier": "more" },
    { "id": "containers", "name": "ECS, ECR and EKS", "tier": "less" },
    { "id": "databases", "name": "Databases", "tier": "less" },
    { "id": "osbasics", "name": "Operating system basics", "tier": "less" },
    { "id": "python", "name": "Python: what does it print?", "tier": "less" }
  ],
  "related": ["netdeep", "deployops", "deploytrouble", "cicd", "serverless", "obs", "devsecops", "linuxnet", "api", "web", "cloud", "aitools", "ops", "aws-core"],
  "scenarioHow": "<ol>\n<li><b>Find the fault.</b> Read the output first and say what you think. Then choose. Each option shows why it's right or wrong.</li>\n<li><b>Write a script.</b> Write it here or in a terminal. The page checks the parts it can recognize, and shows a model.</li>\n<li><b>Design.</b> Set a timer. Say your answer out loud: the questions you'd ask first, the design, how it fails, and what you leave out. Then tick the list and read the model answer.</li>\n<li><b>Order.</b> Put the steps in order. The score counts the pairs in the right order.</li>\n<li><b>Decide.</b> Choose the best and the worst response.</li>\n</ol>"
});

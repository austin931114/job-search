// Role profile: Cloud support engineer (interviews and online assessment). Items in data/ carry this id in their roles field.
// The topics are in study order. tier: how much a topic matters for this role. related: topics of other roles that fit too.
// scenarioHow: how to answer a task, shown on the Tasks page.
// To add a role, add a file like this one, list it in data/files.js and add its id to ROLES in serve.js.
window.ROLES = window.ROLES || [];
window.ROLES.push({
  "id": "support",
  "order": 1,
  "name": "Cloud support engineer (interviews and online assessment)",
  "short": "Cloud support",
  "title": "AWS support practice",
  "topics": [
    { "id": "deploy", "name": "Deployment basics and the three core questions", "tier": "more" },
    { "id": "iac", "name": "Terraform, CloudFormation and CDK", "tier": "more" },
    { "id": "cicd", "name": "CodePipeline, CodeBuild, CodeDeploy and Beanstalk", "tier": "more" },
    { "id": "containers", "name": "ECS, ECR and EKS", "tier": "more" },
    { "id": "docker", "name": "Docker", "tier": "more" },
    { "id": "k8s", "name": "Kubernetes and Helm", "tier": "more" },
    { "id": "serverless", "name": "Lambda and API Gateway", "tier": "more" },
    { "id": "deployops", "name": "IAM, CloudTrail, Systems Manager, Auto Scaling and load balancers", "tier": "more" },
    { "id": "deploytrouble", "name": "Deployment troubleshooting practice", "tier": "more" },
    { "id": "support", "name": "Incidents, reviews and customer advice", "tier": "more" },
    { "id": "netdeep", "name": "Networking in depth", "tier": "more" },
    { "id": "scripts", "name": "Log files and small scripts", "tier": "more" },
    { "id": "customers", "name": "Working with customers", "tier": "more" },
    { "id": "osbasics", "name": "Operating system basics", "tier": "more" },
    { "id": "itsupport", "name": "Windows, Active Directory and the IT service desk", "tier": "less" },
    { "id": "databases", "name": "Databases", "tier": "more" },
    { "id": "aitools", "name": "AI tools at work", "tier": "more" },
    { "id": "web", "name": "Web and mobile apps on AWS", "tier": "more" },
    { "id": "webbase", "name": "Web basics: HTTP, browsers, certificates and DNS", "tier": "more" },
    { "id": "api", "name": "APIs, webhooks and sign-in", "tier": "more" },
    { "id": "spark", "name": "Spark", "tier": "more" },
    { "id": "hadoop", "name": "Hadoop, YARN, Hive and HBase", "tier": "more" },
    { "id": "networking", "name": "Networking", "tier": "more" },
    { "id": "linux", "name": "Linux", "tier": "more" },
    { "id": "bigdata", "name": "Big data", "tier": "more" },
    { "id": "websec", "name": "Attacks and protection", "tier": "less" },
    { "id": "analytics", "name": "Analytics", "tier": "less" },
    { "id": "aiml", "name": "AI and machine learning", "tier": "less" },
    { "id": "aws-core", "name": "AWS core", "tier": "less" },
    { "id": "pipetools", "name": "GitHub Actions, Jenkins and Git", "tier": "less" },
    { "id": "sre", "name": "Monitoring and SLOs", "tier": "less" }
  ],
  "related": ["sql", "cloud", "streaming", "llm", "obs", "linuxnet", "ops", "python"],
  "scenarioHow": "<ol>\n<li>Own the case. Say who is working on it and when the next update comes.</li>\n<li>Restore service first. Analyze causes after recovery.</li>\n<li>Ask scoped questions: when it started, what changed, which resources, what share of users.</li>\n<li>State facts with evidence. Do not guess, blame, or promise what you cannot control.</li>\n<li>Protect the customer's security. Never use or ask for passwords or secret keys.</li>\n</ol>"
});

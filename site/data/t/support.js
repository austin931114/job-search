// Term cards, primary topic Support practice. A merged card keeps the other wording under also.
// Fields: id, term, full, topic, topics, roles, match (aliases), short, more, ex, vs, test, see, zh/py/zhTw/zhSrc (Mandarin), from.
window.GLOSSARY = (window.GLOSSARY || []).concat([
  {
    "id": "case-severity",
    "term": "Case severity",
    "full": "AWS Support",
    "topic": "support",
    "local": true,
    "match": [
      "severity",
      "case severity"
    ],
    "short": "The impact level a customer chooses when opening an AWS Support case; it sets the first-response target, not the time to resolve.",
    "more": "From lowest to highest: General guidance, System impaired, Production system impaired, Production system down, Business-critical system down. AWS asks customers to use the top levels only for problems that cannot be worked around or that directly affect production.",
    "ex": "A customer picks Production system down because a deployment fails in a test account, while production is unaffected. By the definitions this is System impaired; explain the levels politely so future cases are filed correctly.",
    "vs": "Severity describes business impact, not technical difficulty. A hard question with no production impact is still General guidance or System impaired.",
    "test": "Match the severity to the official definitions, not to the customer's tone. Severity drives only the first-response target. Enterprise Support and Unified Operations customers can change a case's severity later; Basic and Business Support+ customers cannot.",
    "see": [
      "first-response-target",
      "sev-production-impaired",
      "sev-business-critical-down",
      "support-case"
    ],
    "topics": [
      "support",
      "customers",
      "itsupport",
      "cs",
      "k8s",
      "netdeep"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:case-severity"
    ]
  },
  {
    "id": "sev-general-guidance",
    "term": "General guidance",
    "full": "Severity code: low",
    "topic": "support",
    "match": [
      "general guidance"
    ],
    "short": "The lowest AWS Support case severity, code low: a general development question or a feature request, with a 24-hour first-response target.",
    "more": "Nothing is broken. Typical cases ask how to configure a feature, ask for best-practice advice, or request a new feature.",
    "ex": "A developer asks for the best way to name S3 prefixes for an app that is not live yet. Nothing is impaired: General guidance.",
    "vs": "System impaired, code normal, is for non-critical functions behaving abnormally or a time-sensitive development question, with a 12-hour target.",
    "test": "How-to question or feature request with no impact: General guidance, 24 hours.",
    "see": [
      "case-severity",
      "sev-system-impaired",
      "first-response-target"
    ],
    "topics": [
      "support"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:sev-general-guidance"
    ]
  },
  {
    "id": "sev-system-impaired",
    "term": "System impaired",
    "full": "Severity code: normal",
    "topic": "support",
    "match": [
      "system impaired"
    ],
    "short": "AWS Support case severity normal: non-critical functions of an application behave abnormally, or a development question is time-sensitive; 12-hour first-response target.",
    "more": "Something is wrong, but important functions still work. Often production is unaffected, or only a minor feature fails.",
    "ex": "A nightly report in a staging account fails now and then, while production is fine. System impaired fits.",
    "vs": "Production system impaired, code high, means important functions of the application are impaired or degraded, with a 4-hour target.",
    "test": "Non-critical functions abnormal, or a time-sensitive development question: System impaired, 12 hours. The higher levels all involve important or critical production functions.",
    "see": [
      "case-severity",
      "sev-general-guidance",
      "sev-production-impaired"
    ],
    "topics": [
      "support"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:sev-system-impaired"
    ]
  },
  {
    "id": "sev-production-impaired",
    "term": "Production system impaired",
    "full": "Severity code: high",
    "topic": "support",
    "match": [
      "production system impaired",
      "production-impaired"
    ],
    "short": "AWS Support case severity high: important functions of a production application are impaired or degraded; 4-hour first-response target on every paid plan.",
    "more": "The system still works, perhaps slowly or with some errors. Users notice, but the important functions remain available.",
    "ex": "Search on a retail site takes 8 seconds instead of 1, but it works. Important functions are degraded, not unavailable: Production system impaired.",
    "vs": "Production system down, code urgent, means important functions are not available and the business is significantly impacted, with a 1-hour target.",
    "test": "Degraded but working: Production system impaired, 4 hours. Not available: Production system down, 1 hour. Critical functions down and the business at risk: Business-critical system down.",
    "see": [
      "case-severity",
      "sev-production-down",
      "sev-system-impaired"
    ],
    "topics": [
      "support"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:sev-production-impaired"
    ]
  },
  {
    "id": "sev-production-down",
    "term": "Production system down",
    "full": "Severity code: urgent",
    "topic": "support",
    "match": [
      "production system down",
      "production-down"
    ],
    "short": "AWS Support case severity urgent: the business is significantly impacted because important functions of the application are not available; 1-hour first-response target.",
    "more": "Use it when a production function is unavailable but the business as a whole is not yet at risk.",
    "ex": "A company's order-tracking portal for staff is completely down; customers can still buy, but returns cannot be processed. Important functions are unavailable: Production system down.",
    "vs": "Business-critical system down, code critical, means critical functions are unavailable and the business is at risk, with targets of 30, 15 or 5 minutes depending on the plan.",
    "test": "Important functions not available: Production system down, 1 hour on all paid plans. The words important versus critical, and significantly impacted versus at risk, separate it from the top level.",
    "see": [
      "case-severity",
      "sev-business-critical-down",
      "sev-production-impaired"
    ],
    "topics": [
      "support"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:sev-production-down"
    ]
  },
  {
    "id": "sev-business-critical-down",
    "term": "Business-critical system down",
    "full": "Severity code: critical",
    "topic": "support",
    "match": [
      "business-critical system down",
      "business-critical"
    ],
    "short": "The highest AWS Support case severity, code critical: the business is at risk because critical functions of the application are not available.",
    "more": "First-response targets, as of December 2026: less than 30 minutes on Business Support+, less than 15 minutes on Enterprise Support, and 5 minutes on Unified Operations, from an Incident Management Engineer.",
    "ex": "An online retailer's payment system is down for every customer, with no workaround. Critical functions are unavailable and revenue has stopped: Business-critical system down.",
    "vs": "Production system down means important functions are unavailable and the business is significantly impacted, with a 1-hour target. Business-critical means the business itself is at risk.",
    "test": "Targets (as of December 2026): Business Support+ under 30 minutes, Enterprise Support under 15, Unified Operations 5. They are first-response targets, not resolution times.",
    "see": [
      "case-severity",
      "first-response-target",
      "unified-operations",
      "sev-production-down"
    ],
    "topics": [
      "support"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:sev-business-critical-down"
    ]
  },
  {
    "id": "first-response-target",
    "term": "First-response target",
    "full": "AWS Support",
    "topic": "support",
    "match": [
      "first-response target",
      "response target"
    ],
    "short": "How quickly AWS Support aims to send its first response to a new case, set by the case severity and the customer's support plan.",
    "more": "AWS makes every reasonable effort to respond within the target. It covers the first response, not the fix: how long resolution takes depends on the problem.",
    "ex": "An Enterprise Support customer opens a Production system down case at 02:00. AWS aims to respond within 1 hour; the engineer then works the case until service is restored.",
    "vs": "Resolution time is how long the fix takes, and the published targets do not cover it. Severity is what the customer chooses; the target follows from it.",
    "test": "As of December 2026: low 24 hours, normal 12, high 4, urgent 1. Critical: under 30 minutes on Business Support+, under 15 on Enterprise Support, 5 on Unified Operations.",
    "see": [
      "case-severity",
      "sev-business-critical-down",
      "business-support-plus"
    ],
    "topics": [
      "support"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:first-response-target"
    ]
  },
  {
    "id": "support-case",
    "term": "Support case",
    "full": "AWS Support",
    "topic": "support",
    "match": [
      "support case"
    ],
    "short": "A request for help opened with AWS Support in the Support Center console or through the Support API, with a service, category, severity and description.",
    "more": "AWS asks for as much detail as possible: resource information such as IDs and Region, timestamps and logs for performance problems, and for guidance requests, a description of the environment and purpose.",
    "ex": "Weak: 'My database is slow, please help.' Strong: the DB instance ID, Region, start time with time zone, exact error text, recent changes, and the metrics already checked.",
    "vs": "Basic Support covers account and billing questions and service quota increases, not technical cases; technical cases need a paid plan.",
    "test": "A good case names the resource, Region, time window with time zone, exact error, impact, and what was tried. As the engineer, ask for whatever is missing in your first reply.",
    "see": [
      "case-severity",
      "first-response-target"
    ],
    "topics": [
      "support"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:support-case"
    ]
  },
  {
    "id": "business-support-plus",
    "term": "Business Support+",
    "full": "AWS Business Support+ plan",
    "topic": "support",
    "match": [
      "Business Support+"
    ],
    "short": "The entry-level paid AWS Support plan: 24x7 phone, web and chat access to Cloud Support Engineers plus AI-assisted answers, from $29 a month per account (as of December 2026).",
    "more": "It includes all Trusted Advisor checks, the AWS Support API, help with third-party software, and unlimited cases. A Business-critical system down case gets a human response in less than 30 minutes.",
    "ex": "A startup on Business Support+ opens a critical case at night because its only product, a web app, is down. A Cloud Support Engineer engages within 30 minutes by phone or chat.",
    "vs": "Enterprise Support adds a designated Technical Account Manager, a response under 15 minutes for business-critical cases, and AWS Security Incident Response.",
    "test": "Business Support+ replaces Developer Support and Business Support, whose end date is 2027-01-01, except in AWS GovCloud (US). Business-critical target: under 30 minutes.",
    "see": [
      "enterprise-support",
      "legacy-support-plans",
      "first-response-target",
      "trusted-advisor"
    ],
    "topics": [
      "support"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:business-support-plus"
    ]
  },
  {
    "id": "enterprise-support",
    "term": "Enterprise Support",
    "full": "AWS Enterprise Support plan",
    "topic": "support",
    "match": [
      "Enterprise Support"
    ],
    "short": "The AWS Support plan for business-critical workloads: everything in Business Support+, plus a designated Technical Account Manager and responses under 15 minutes for business-critical cases.",
    "more": "It also includes access to AWS Security Incident Response, strategic business reviews, and AWS Countdown event management.",
    "ex": "Before a major product launch, an Enterprise Support customer's TAM uses AWS Countdown to review the architecture and quotas and to line up support for launch day.",
    "vs": "Unified Operations adds a Domain Specialist Engineer, a 5-minute critical response, critical workload reviews, and AWS Countdown Premium.",
    "test": "A designated TAM and under 15 minutes for business-critical cases: Enterprise Support. Enterprise On-Ramp customers were due to move to it during 2026; On-Ramp's end date is 2027-01-01, except in AWS GovCloud (US).",
    "see": [
      "tam",
      "aws-countdown",
      "unified-operations",
      "security-incident-response"
    ],
    "topics": [
      "support"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:enterprise-support"
    ]
  },
  {
    "id": "unified-operations",
    "term": "Unified Operations",
    "full": "AWS Unified Operations plan",
    "topic": "support",
    "match": [
      "Unified Operations"
    ],
    "short": "The highest AWS Support plan: a designated team, including a TAM and a Domain Specialist Engineer, with a 5-minute response for critical incidents.",
    "more": "It adds critical workload reviews with personalized runbooks, application architecture guidance, infrastructure event management, 24/7 security and performance monitoring, and one AWS Countdown Premium subscription (as of December 2026).",
    "ex": "A bank's payment platform fails. Under Unified Operations, an Incident Management Engineer responds within 5 minutes and coordinates the technical teams during the incident.",
    "vs": "Enterprise Support has a TAM and a 15-minute business-critical target, but no Domain Specialist Engineer and no 5-minute response.",
    "test": "Business-critical system down: 5 minutes on Unified Operations (as of December 2026), the fastest target. Its extras: Domain Specialist Engineer, critical workload reviews, AWS Countdown Premium.",
    "see": [
      "domain-specialist-engineer",
      "tam",
      "aws-countdown",
      "sev-business-critical-down"
    ],
    "topics": [
      "support"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:unified-operations"
    ]
  },
  {
    "id": "legacy-support-plans",
    "term": "Older support plans",
    "full": "Developer Support, Business Support, Enterprise On-Ramp",
    "topic": "support",
    "match": [
      "Developer Support",
      "Business Support",
      "Enterprise On-Ramp"
    ],
    "short": "Three older AWS Support plans, Developer Support, Business Support and Enterprise On-Ramp, whose end date is 2027-01-01, except in AWS GovCloud (US).",
    "more": "Developer Support and Business Support customers can opt in to Business Support+ before January 1, 2027. Nobody is moved to it automatically, and AWS says that a Developer Support customer who doesn't choose drops to Basic Support. Enterprise On-Ramp customers were due to move to Enterprise Support automatically during 2026.",
    "ex": "Older study material quotes Enterprise On-Ramp response times. For the test, use the current plans: Business Support+, Enterprise Support and Unified Operations.",
    "vs": "Business Support+ is the new plan. Business Support, without the plus, is the old one that it replaces.",
    "test": "Current plans (as of December 2026): Basic, Business Support+, Enterprise Support, Unified Operations. From 2027-01-01 the three older plans remain only in AWS GovCloud (US).",
    "see": [
      "business-support-plus",
      "enterprise-support",
      "govcloud"
    ],
    "topics": [
      "support"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:legacy-support-plans"
    ]
  },
  {
    "id": "tam",
    "term": "Technical Account Manager",
    "full": "TAM",
    "topic": "support",
    "match": [
      "Technical Account Manager",
      "TAM"
    ],
    "short": "A designated AWS contact for Enterprise Support and Unified Operations customers who leads planning and business reviews and coordinates escalations.",
    "more": "The TAM knows the customer's environment and brings in specialists. A TAM is the main contact for strategic decisions and escalations, not the person who works each case.",
    "ex": "A customer's critical case needs more attention. Their TAM escalates it inside AWS and keeps the customer's leadership informed.",
    "vs": "A Cloud Support Engineer works individual cases. A Domain Specialist Engineer is a deep technical expert on the customer's workloads, in Unified Operations.",
    "test": "A designated TAM comes with Enterprise Support and Unified Operations, not with Business Support+.",
    "see": [
      "enterprise-support",
      "unified-operations",
      "domain-specialist-engineer"
    ],
    "topics": [
      "support",
      "seloop"
    ],
    "roles": [
      "support",
      "solutions"
    ],
    "from": [
      "aws-support-prep:tam"
    ]
  },
  {
    "id": "domain-specialist-engineer",
    "term": "Domain Specialist Engineer",
    "full": "DSE, Unified Operations",
    "topic": "support",
    "match": [
      "Domain Specialist Engineer"
    ],
    "short": "A designated technical expert in the Unified Operations plan who knows the customer's workload architecture and the AWS services it uses.",
    "more": "DSEs run critical workload reviews, write troubleshooting guides and documentation, and analyze incidents to prevent recurrence.",
    "ex": "Before peak season, the customer's DSE reviews the order system, finds a cache that runs in only one Availability Zone, and writes a runbook for failing it over.",
    "vs": "The TAM leads the overall relationship, planning and escalations. The DSE goes deep on the technology.",
    "test": "Domain Specialist Engineer: only in Unified Operations, alongside a TAM.",
    "see": [
      "unified-operations",
      "tam",
      "runbook"
    ],
    "topics": [
      "support"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:domain-specialist-engineer"
    ]
  },
  {
    "id": "aws-countdown",
    "term": "AWS Countdown",
    "topic": "support",
    "match": [
      "AWS Countdown",
      "AWS Countdown Premium"
    ],
    "short": "TAM-led AWS support for critical business events, such as launches, migrations and peak sales days.",
    "more": "As of December 2026, Enterprise Support includes AWS Countdown event management. Unified Operations includes one recurring AWS Countdown Premium subscription.",
    "ex": "Ahead of a ticket sale expected to bring ten times normal traffic, the customer's TAM runs an AWS Countdown engagement to review architecture and quotas before the sale and support the team during it.",
    "vs": "A game day tests readiness by simulating a failure. AWS Countdown is help from AWS for a real, planned event.",
    "test": "A planned high-stakes event with AWS help: AWS Countdown on Enterprise Support, or AWS Countdown Premium on Unified Operations.",
    "see": [
      "enterprise-support",
      "unified-operations",
      "tam",
      "game-day"
    ],
    "topics": [
      "support"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:aws-countdown"
    ]
  },
  {
    "id": "security-incident-response",
    "term": "AWS Security Incident Response",
    "topic": "support",
    "match": [
      "AWS Security Incident Response"
    ],
    "short": "An AWS service that helps customers prepare for, respond to, and recover from security incidents such as account takeovers, data breaches and ransomware.",
    "more": "Enterprise Support includes access to it. Unified Operations customers also work with the AWS Customer Incident Response Team (CIRT), security experts available 24/7.",
    "ex": "A customer sees unknown IAM users launching instances in many Regions at 3 a.m. That is a security incident; with Enterprise Support they can engage AWS Security Incident Response.",
    "vs": "Amazon Inspector finds vulnerabilities before an attack. AWS Security Incident Response helps during and after one.",
    "test": "Account takeover, data breach, ransomware: a security incident. Enterprise Support includes access to AWS Security Incident Response.",
    "see": [
      "enterprise-support",
      "incident",
      "unified-operations",
      "amazon-inspector"
    ],
    "topics": [
      "support"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:security-incident-response"
    ]
  },
  {
    "id": "govcloud",
    "term": "AWS GovCloud (US)",
    "topic": "support",
    "match": [
      "AWS GovCloud (US)",
      "GovCloud"
    ],
    "short": "Isolated AWS Regions, US-West and US-East, built for US government agencies and customers with strict regulatory and compliance requirements.",
    "more": "Only AWS staff who are US citizens administer them, which helps with export rules such as ITAR. They use separate GovCloud accounts.",
    "ex": "A defense contractor on Business Support asks whether it must change plans before 2027. In AWS GovCloud (US) the older plans remain available (as of December 2026).",
    "vs": "Standard Regions serve all customers. GovCloud Regions are separate, with their own accounts and stricter access rules.",
    "test": "Developer Support, Business Support and Enterprise On-Ramp have an end date of 2027-01-01, except in AWS GovCloud (US), where they stay available.",
    "see": [
      "legacy-support-plans",
      "region"
    ],
    "topics": [
      "support"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:govcloud"
    ]
  },
  {
    "id": "incident",
    "term": "Incident",
    "full": "Event, incident, problem",
    "topic": "support",
    "match": [
      "Event, incident, problem",
      "incident"
    ],
    "short": "An event that needs intervention or a response, such as an outage; Well-Architected separates it from events (any observed change) and problems (recurring or unresolvable incidents).",
    "more": "Incident management restores service quickly. Problem management finds and removes underlying causes so the same incidents stop coming back.",
    "ex": "A CPU spike is an event. A checkout outage that needs engineers is an incident. The same memory leak causing an outage every week is a problem.",
    "vs": "An event needs no action by itself. An incident needs a response now. A problem needs deeper cause work because it recurs or cannot be resolved yet.",
    "test": "Event: observed change. Incident: needs a response. Problem: needs a response and recurs or cannot be resolved now. Mitigate incidents first; analyze afterward.",
    "see": [
      "mitigation",
      "post-incident-analysis",
      "root-cause",
      "playbook"
    ],
    "topics": [
      "support"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:incident"
    ]
  },
  {
    "id": "playbook",
    "term": "Playbook",
    "topic": "support",
    "local": true,
    "match": [
      "playbook"
    ],
    "short": "A documented investigation process for a failure scenario; the result of each step decides the next, until the issue is identified or escalated.",
    "more": "Playbooks let responders work consistently under pressure and include escalation paths. Once the cause is known, a runbook carries out the fix.",
    "ex": "An alarm fires for rising API errors. The playbook says: check recent deployments; if there was one, compare error rates before and after; if not, check dependencies, and escalate to the database team if the database is the source.",
    "vs": "A runbook is a procedure for a known outcome, such as failing over a database, and should be reversible and verifiable. A playbook is for finding out what is wrong.",
    "test": "Investigating an unknown failure: playbook. Running a known procedure: runbook. Memory aid: a playbook finds out, a runbook carries out.",
    "see": [
      "runbook",
      "incident",
      "mitigation"
    ],
    "topics": [
      "support",
      "deploy"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:playbook"
    ]
  },
  {
    "id": "runbook",
    "term": "Runbook",
    "topic": "support",
    "match": [
      "runbook"
    ],
    "short": "A documented procedure that achieves a specific, known outcome, such as restoring a backup or failing over a database, step by step.",
    "more": "AWS guidance: a runbook should be reversible, so its steps can be undone, and include a way to verify the result. Automate runbooks where possible.",
    "ex": "A runbook for a leaked access key: deactivate the key, end its open sessions, check CloudTrail for misuse, give the app a role or a new key, confirm the app works, then delete the old key.",
    "vs": "A playbook guides the investigation of an unknown failure. A runbook carries out a known fix.",
    "test": "Known outcome, reversible steps, a check at the end: runbook. Investigation with branching steps and escalation: playbook.",
    "see": [
      "playbook",
      "mitigation",
      "game-day"
    ],
    "topics": [
      "support",
      "design"
    ],
    "roles": [
      "support",
      "solutions"
    ],
    "imp": {
      "solutions": "less"
    },
    "from": [
      "aws-support-prep:runbook"
    ]
  },
  {
    "id": "post-incident-analysis",
    "term": "Post-incident analysis",
    "topic": "support",
    "match": [
      "post-incident analysis"
    ],
    "short": "A structured review after an incident that finds contributing factors and preventive actions; AWS recommends one for every customer-impacting event.",
    "more": "It is blameless, looks for several contributing factors rather than one root cause, and builds a timeline: start, detection, engagement, mitigation, resolution. Corrective actions get owners and due dates. At Amazon it is written as a correction of error (COE).",
    "ex": "After a 40-minute outage, the team finds a config push without validation, an alarm that fired late, and an unclear runbook. Each becomes an action item with an owner and a date.",
    "vs": "Mitigation during the incident restores service. The post-incident analysis comes after recovery and prevents recurrence.",
    "test": "Every customer-impacting event gets one: blameless, several contributing factors, a timeline, owned corrective actions. Human error is a sign of a missing safeguard, not a root cause.",
    "see": [
      "coe",
      "blameless",
      "root-cause",
      "five-whys"
    ],
    "topics": [
      "support"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:post-incident-analysis"
    ]
  },
  {
    "id": "blameless",
    "term": "Blameless",
    "full": "Post-incident culture",
    "topic": "support",
    "match": [
      "blameless",
      "blameless review",
      "blameless postmortem",
      "postmortem",
      "post-incident review"
    ],
    "short": "A review culture that assumes people acted reasonably with what they knew, and asks why the system allowed an error rather than who made it.",
    "more": "People share facts openly only when they are not punished for them. Blameless does not mean hiding facts: the wrong command is recorded, along with the missing check that let it run.",
    "ex": "An engineer ran a delete command in the wrong account. A blameless review asks why production and test looked alike and why no confirmation step existed, then adds those safeguards.",
    "vs": "Blaming a person ends the analysis early and leaves the gap open for the next person. Blameless reviews still hold teams to their corrective actions.",
    "test": "Never name a person as the root cause. Record the facts, ask why the error was possible, and fix the process.",
    "see": [
      "post-incident-analysis",
      "five-whys",
      "root-cause",
      "lessons-learned",
      "azure-resource-health",
      "azure-activity-log",
      "dai-availability-zone"
    ],
    "topics": [
      "support",
      "risk",
      "ops"
    ],
    "roles": [
      "support",
      "pm",
      "data-ai"
    ],
    "from": [
      "aws-support-prep:blameless",
      "pm-prep:blameless-review",
      "data-ai-prep:blameless-postmortem"
    ],
    "also": [
      {
        "from": "pm-prep:blameless-review",
        "term": "Blameless review",
        "short": "An incident analysis that assumes people acted reasonably on what they knew and looks for the system gaps that allowed the failure.",
        "more": "It traces several contributing factors instead of stopping at one root cause, treats \"human error\" as a reason to ask why the error was possible, and turns each finding into a tracked action with an owner and a due date.",
        "ex": "Wrong cable pulled during maintenance. Findings: no label check in the work order, similar cables side by side. Actions: label verification step (owner: site ops, due June 30).",
        "vs": "A blame-seeking review looks for who erred. People then hide details and the same failure recurs.",
        "test": "Asked about a failure on your team, describe the process fix, not the person."
      },
      {
        "from": "data-ai-prep:blameless-postmortem",
        "term": "Blameless postmortem",
        "short": "A review after an incident that finds lessons and improvements without assigning blame.",
        "more": "An impartial facilitator leads it, and every team involved shares what worked and what did not. Action items usually fall into three areas: the response plan, observability, and the workload design. It follows mitigation and root cause analysis.",
        "ex": "After a failed release, the team decides to ship schema, API, and UI changes separately and to test their rollback steps in drills.",
        "vs": "Root cause analysis finds why the incident happened; the postmortem turns that and the response experience into tracked improvements.",
        "test": "Say mitigation comes first, then root cause, then a blameless review with owners for each action item."
      }
    ],
    "imp": {
      "data-ai": "less"
    }
  },
  {
    "id": "coe",
    "term": "Correction of error",
    "full": "COE, Amazon's post-incident document",
    "topic": "support",
    "match": [
      "correction of error",
      "COE"
    ],
    "short": "Amazon's written post-incident analysis: what happened, the impact, the root cause, supporting data, lessons learned, and corrective actions.",
    "more": "It asks how to detect the problem sooner, diagnose it faster, mitigate it sooner, and prevent it. It also covers implications for the Well-Architected pillars, especially security.",
    "ex": "A COE for a 30-minute outage holds a timeline, graphs of error rates, a 5 Whys chain, and action items such as 'add an alarm on queue depth', each with an owner and a date.",
    "vs": "Playbooks and runbooks are used during operations. A COE is written after an incident, to learn from it.",
    "test": "COE sections: what happened, impact, root cause, data, pillar implications, lessons, corrective actions. Its questions cover detection, diagnosis, mitigation and prevention.",
    "see": [
      "post-incident-analysis",
      "five-whys",
      "blameless"
    ],
    "topics": [
      "support"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:coe"
    ]
  },
  {
    "id": "five-whys",
    "term": "5 Whys",
    "full": "Root cause technique",
    "topic": "support",
    "match": [
      "5 Whys"
    ],
    "short": "A technique that asks why a problem happened, then why that cause happened, and so on, until it reaches a cause you can fix.",
    "more": "Five is a guide; you may need more. When an answer is human error, ask why the error was possible. Expect several chains, because causes are usually plural.",
    "ex": "Site down. Why? Disk full. Why? Logs grew. Why? Log rotation stopped. Why? A config change disabled it. Why? Config changes skip review. Fix: review config changes and alarm on disk use.",
    "vs": "A single root cause is the end of one chain. A post-incident analysis follows several chains and lists contributing factors.",
    "test": "If the answer is 'the engineer made a mistake', keep going: why was the mistake possible? Ask about causes, not people.",
    "see": [
      "root-cause",
      "coe",
      "blameless"
    ],
    "topics": [
      "support"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:five-whys"
    ]
  },
  {
    "id": "game-day",
    "term": "Game day",
    "topic": "support",
    "match": [
      "game day"
    ],
    "short": "A planned exercise that simulates a failure or event to test systems, processes and team responses.",
    "more": "Steps: define the scenario, prepare the environment, run the simulation, and analyze the results. Tell everybody who takes part the date, the time and the scenarios in advance, and debrief with a COE-style review.",
    "ex": "A team stops the primary database in a production-like copy at the agreed time, to check that alarms fire, the runbook works, and the RTO is met.",
    "vs": "A real incident is unplanned. A game day is a deliberate rehearsal that finds gaps before customers do.",
    "test": "Testing whether people, alarms and runbooks work by simulating a failure: game day. It validates RTO, RPO and playbooks.",
    "see": [
      "runbook",
      "playbook",
      "rto",
      "coe"
    ],
    "topics": [
      "support"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:game-day"
    ]
  },
  {
    "id": "root-cause",
    "term": "Root cause",
    "topic": "support",
    "match": [
      "root cause",
      "root cause analysis",
      "contributing factor"
    ],
    "short": "The underlying reason an incident happened, which once fixed stops it recurring; AWS guidance notes that causes are usually plural.",
    "more": "Post-incident analysis looks for several contributing factors, such as a missing test, a late alarm and an unclear runbook, instead of stopping at one.",
    "ex": "An engineer wants to dig into logs for the root cause while the site is still down. The better order: roll back or fail over first, then investigate with the evidence preserved.",
    "vs": "The trigger is what set the incident off, such as a deployment. Contributing factors are the conditions that let it cause harm. One root cause is rarely the full story.",
    "test": "During an outage, mitigate first and analyze later, unless the cause is needed to choose the mitigation. Afterward, list several contributing factors and never a person.",
    "see": [
      "mitigation",
      "five-whys",
      "post-incident-analysis"
    ],
    "topics": [
      "support",
      "design"
    ],
    "roles": [
      "support",
      "solutions"
    ],
    "imp": {
      "solutions": "less"
    },
    "from": [
      "aws-support-prep:root-cause"
    ]
  },
  {
    "id": "mitigation",
    "term": "Mitigation",
    "topic": "support",
    "local": true,
    "match": [
      "mitigation",
      "mitigate"
    ],
    "short": "Action that stops or reduces an incident's impact before the underlying cause is fixed, such as a rollback, a failover, or added capacity.",
    "more": "The incident timeline marks mitigation (impact stopped or reduced) separately from resolution (fully fixed). Restoring service comes before root cause work.",
    "ex": "Error rates jump after a deployment. The engineer rolls back first and the errors stop: mitigated. The faulty code is found and fixed the next day: resolved.",
    "vs": "Resolution removes the cause. A workaround is something the customer does to avoid the impact while a fix is pending.",
    "test": "Order during an incident: scope the impact, mitigate, verify, then analyze. Choose the fastest safe mitigation, often a rollback.",
    "see": [
      "incident",
      "root-cause",
      "runbook"
    ],
    "topics": [
      "support",
      "deploy",
      "deploytrouble",
      "netdeep",
      "customers",
      "ops"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:mitigation"
    ]
  }
]);

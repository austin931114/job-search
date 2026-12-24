// Term cards for incidents, reviews and recovery, primary topic Support practice and incident handling. Same fields as in web.js.
window.GLOSSARY = (window.GLOSSARY || []).concat([
 {
  "id": "incident-lead",
  "term": "Incident lead",
  "topic": "support",
  "match": [
   "incident lead"
  ],
  "short": "The one person who decides, hands out tasks and keeps everyone informed during an outage. Some companies say incident commander.",
  "vs": "The lead doesn't debug. If they start to, someone else must take over the lead.",
  "topics": [
   "support"
  ],
  "roles": [
   "support",
   "devops"
  ],
  "imp": {
   "support": "more",
   "devops": "more"
  },
  "from": [
   "support-interview:incident-lead"
  ]
 },
 {
  "id": "health-dashboard",
  "term": "AWS Health Dashboard",
  "topic": "support",
  "match": [
   "AWS Health Dashboard",
   "Health Dashboard"
  ],
  "short": "The page that shows AWS's own problems. The public view shows broad events. Signed in, you also see events that touch your account.",
  "test": "\"Is it AWS or us?\" Check the view of the customer's own account, not only the public one.",
  "topics": [
   "support"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "from": [
   "support-interview:health-dashboard"
  ]
 },
 {
  "id": "circuit-breaker",
  "term": "Circuit breaker",
  "topic": "support",
  "match": [
   "circuit breaker",
   "circuit breakers"
  ],
  "short": "Code that stops calling a broken service for a while, so that the service can recover and nobody waits for nothing.",
  "vs": "A retry tries again. A circuit breaker stops trying.",
  "topics": [
   "support",
   "design",
   "livecoding"
  ],
  "roles": [
   "support",
   "devops",
   "solutions"
  ],
  "imp": {
   "support": "more",
   "devops": "more",
   "solutions": "less"
  },
  "from": [
   "support-interview:circuit-breaker"
  ]
 },
 {
  "id": "load-shedding",
  "term": "Load shedding",
  "topic": "support",
  "match": [
   "load shedding"
  ],
  "short": "To refuse extra requests early and fast, so that the rest still get good answers.",
  "local": true,
  "topics": [
   "support"
  ],
  "roles": [
   "support",
   "devops"
  ],
  "imp": {
   "support": "less",
   "devops": "less"
  },
  "from": [
   "support-interview:load-shedding"
  ]
 },
 {
  "id": "graceful-degradation",
  "term": "Graceful degradation",
  "topic": "support",
  "match": [
   "graceful degradation"
  ],
  "short": "When one part fails, the rest keeps working with less, for example a shop without its \"similar products\" box.",
  "topics": [
   "support"
  ],
  "roles": [
   "support",
   "devops"
  ],
  "imp": {
   "support": "more",
   "devops": "more"
  },
  "from": [
   "support-interview:graceful-degradation"
  ]
 },
 {
  "id": "emergency-lever",
  "term": "Emergency lever",
  "topic": "support",
  "match": [
   "emergency lever",
   "emergency levers"
  ],
  "short": "A prepared and tested switch that turns off a heavy, less important part in an emergency.",
  "topics": [
   "support"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "less"
  },
  "from": [
   "support-interview:emergency-lever"
  ]
 },
 {
  "id": "static-stability",
  "term": "Static stability",
  "topic": "support",
  "match": [
   "static stability"
  ],
  "short": "A system keeps working after a failure without starting anything new, because the spare room is already there.",
  "ex": "Three zones, each at most two thirds full. If one is lost, the other two can carry everything.",
  "topics": [
   "support"
  ],
  "roles": [
   "support",
   "devops"
  ],
  "imp": {
   "support": "more",
   "devops": "less"
  },
  "from": [
   "support-interview:static-stability"
  ]
 },
 {
  "id": "single-point-of-failure",
  "term": "Single point of failure",
  "topic": "support",
  "match": [
   "single point of failure",
   "single points of failure"
  ],
  "short": "A part without a second copy. If it stops, everything that needs it stops too.",
  "topics": [
   "support"
  ],
  "roles": [
   "support",
   "devops"
  ],
  "imp": {
   "support": "more",
   "devops": "more"
  },
  "from": [
   "support-interview:single-point-of-failure"
  ]
 },
 {
  "id": "chaos-engineering",
  "term": "Chaos engineering",
  "topic": "support",
  "match": [
   "chaos engineering"
  ],
  "short": "To break one part on purpose, under control, to see if the system really survives it.",
  "vs": "A game day trains the people. A fault test checks the system. Often you do both on the same day.",
  "topics": [
   "support"
  ],
  "roles": [
   "support",
   "devops"
  ],
  "imp": {
   "support": "less",
   "devops": "less"
  },
  "from": [
   "support-interview:chaos-engineering"
  ]
 },
 {
  "id": "operational-readiness-review",
  "term": "Operational readiness review",
  "topic": "support",
  "match": [
   "operational readiness review",
   "operational readiness reviews"
  ],
  "short": "A checklist before a launch, built from the lessons of past incidents.",
  "topics": [
   "support"
  ],
  "roles": [
   "support",
   "devops"
  ],
  "imp": {
   "support": "less",
   "devops": "less"
  },
  "from": [
   "support-interview:operational-readiness-review"
  ]
 },
 {
  "id": "failback",
  "term": "Failback",
  "topic": "support",
  "match": [
   "failback"
  ],
  "short": "Moving back to the main place after a switch to the second one. It needs a plan of its own.",
  "local": true,
  "topics": [
   "support"
  ],
  "roles": [
   "support",
   "devops"
  ],
  "imp": {
   "support": "less",
   "devops": "less"
  },
  "from": [
   "support-interview:failback"
  ]
 },
 {
  "id": "ops-agent",
  "term": "AWS Ops Agent",
  "topic": "support",
  "match": [
   "AWS Ops Agent",
   "Ops Agent",
   "DevOps Agent"
  ],
  "short": "An AI agent from AWS that looks into incidents by itself and suggests a cause and a fix. It was called AWS DevOps Agent until December 2, 2026.",
  "topics": [
   "support"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "less"
  },
  "from": [
   "support-interview:ops-agent"
  ]
 }
]);

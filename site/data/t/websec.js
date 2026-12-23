// Term cards, primary topic Attacks and protection. Same fields as in the other term files.
window.GLOSSARY = (window.GLOSSARY || []).concat([
 {
  "id": "credential-stuffing",
  "term": "Credential stuffing",
  "topic": "websec",
  "match": [
   "credential stuffing"
  ],
  "short": "Trying pairs of names and passwords that leaked from another website.",
  "more": "It works because people use one password in several places. The attempts come from many addresses with a few tries each, so a limit per address hardly helps. A second factor does.",
  "ex": "40,000 failed sign-ins for 30,000 user names in an hour, and 60 successes among them.",
  "vs": "Brute force tries many passwords for one account. Password spraying tries one weak password for many accounts.",
  "test": "Always look at the successful sign-ins of the same hours.",
  "see": [
   "rate-based-rule",
   "password-hash"
  ],
  "topics": [
   "websec",
   "design"
  ],
  "roles": [
   "support",
   "solutions"
  ],
  "imp": {
   "support": "less",
   "solutions": "less"
  },
  "from": [
   "support-reports:credential-stuffing"
  ]
 },
 {
  "id": "ssrf",
  "term": "Server-side request forgery",
  "full": "SSRF",
  "topic": "websec",
  "match": [
   "SSRF",
   "server-side request forgery"
  ],
  "short": "An attacker makes a server fetch an address of their choice, often an internal one.",
  "more": "It happens where an app loads an address that a user typed: previews, imports, webhooks. On EC2, the metadata service at `169.254.169.254` is the usual target, because it gives out the keys of the instance's role.",
  "test": "Allow only known destinations, and require version 2 of the metadata service.",
  "see": [
   "imds",
   "broken-access-control"
  ],
  "topics": [
   "websec"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "less"
  },
  "from": [
   "support-reports:ssrf"
  ]
 },
 {
  "id": "broken-access-control",
  "term": "Broken access control",
  "topic": "websec",
  "match": [
   "broken access control"
  ],
  "short": "The app doesn't check whether this user may see or change this thing.",
  "more": "Being signed in isn't enough. The check belongs on the server, for every object and every call. Random IDs make guessing harder and don't replace the check.",
  "ex": "`/orders/1001` is mine. I type `/orders/1002` and see yours.",
  "vs": "401 means \"I don't know who you are\". 403 means \"I know you, and you may not\". Here the app should say 403 or 404, and it says 200.",
  "see": [
   "http-401",
   "http-403",
   "least-privilege-agent"
  ],
  "topics": [
   "websec"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "less"
  },
  "from": [
   "support-reports:broken-access-control"
  ]
 }
]);

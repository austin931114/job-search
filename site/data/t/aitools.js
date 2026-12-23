// Term cards, primary topic AI tools at work. Same fields as in the other term files.
window.GLOSSARY = (window.GLOSSARY || []).concat([
 {
  "id": "ai-agent",
  "term": "AI agent",
  "topic": "aitools",
  "match": [
   "AI agent",
   "AI agents"
  ],
  "short": "A program in which a language model decides the next step and uses tools, such as a search or a command, until the task is done.",
  "more": "A chat only answers. An agent acts: it reads files, runs commands and calls APIs. So its rights matter more than its instructions. In support work it can collect logs, compare settings and draft a reply.",
  "ex": "An alarm starts an agent. It reads the last deployments and the error logs, and it writes a first summary for the engineer.",
  "vs": "A script follows fixed steps. An agent picks them itself, so the same task can go differently twice.",
  "test": "Ask three things: what can it read, what can it change, and who approves?",
  "see": [
   "hallucination",
   "agentic-loop",
   "human-approval"
  ],
  "topics": [
   "aitools"
  ],
  "roles": [
   "support",
   "data-ai"
  ],
  "imp": {
   "support": "more",
   "data-ai": "more"
  },
  "from": [
   "support-reports:ai-agent"
  ]
 },
 {
  "id": "ai-overreliance",
  "term": "Overreliance",
  "topic": "aitools",
  "match": [
   "overreliance"
  ],
  "short": "Trusting what an AI tool says without checking it.",
  "more": "The answers sound sure, also when they are wrong. The more often a tool is right, the less people check. So decide beforehand what is always checked: commands, limits, prices, anything that deletes, and anything that a customer will do.",
  "ex": "A reply names a command option that doesn't exist, and the customer tries it in production.",
  "vs": "Hallucination is the tool's mistake. Overreliance is ours.",
  "test": "Ask yourself where you would find this if the tool didn't exist. Look there.",
  "see": [
   "hallucination",
   "ai-agent"
  ],
  "topics": [
   "aitools"
  ],
  "roles": [
   "support",
   "data-ai"
  ],
  "imp": {
   "support": "more",
   "data-ai": "more"
  },
  "from": [
   "support-reports:ai-overreliance"
  ]
 },
 {
  "id": "package-hallucination",
  "term": "Invented package names",
  "topic": "aitools",
  "match": [
   "hallucinated package",
   "invented package"
  ],
  "short": "An AI tool suggests a library that doesn't exist. Attackers publish a harmful package under such a name and wait.",
  "more": "Installing a package can run its code at once. So check the project page, the source code, the age and the number of users before the first install.",
  "ex": "`pip install` with a name that you can find nowhere else.",
  "test": "Use the packages that your team already uses, and pin their versions.",
  "see": [
   "hallucination",
   "ai-overreliance"
  ],
  "topics": [
   "aitools"
  ],
  "roles": [
   "support",
   "data-ai"
  ],
  "imp": {
   "support": "less",
   "data-ai": "less"
  },
  "from": [
   "support-reports:package-hallucination"
  ]
 },
 {
  "id": "log-redaction",
  "term": "Redaction",
  "topic": "aitools",
  "match": [
   "redaction",
   "redact"
  ],
  "short": "Taking secrets and personal data out of a text before someone else sees it, by putting a placeholder in their place.",
  "more": "Look for tokens, passwords, cookies, email addresses, names, card numbers and IP addresses. Use the same placeholder for the same person, so that the log still makes sense.",
  "ex": "`sed -E 's/(authorization\"?: ?\"?(bearer|basic) )[^\" ]+/\\1[removed]/I' app.log`",
  "vs": "Encryption hides data from people without the key. Redaction removes it.",
  "test": "No pattern finds everything. Search the result for `token=`, `cookie`, `password` and `@` before you pass it on.",
  "see": [
   "har",
   "bearer-token"
  ],
  "topics": [
   "aitools"
  ],
  "roles": [
   "support",
   "data-ai"
  ],
  "imp": {
   "support": "more",
   "data-ai": "more"
  },
  "from": [
   "support-reports:log-redaction"
  ]
 }
]);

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
  "ex": "`sed -E 's/(authorization\"?: ?\"?(bearer|basic|token) )[^\" ]+/\\1[removed]/gI' app.log`",
  "vs": "Encryption hides data from people without the key. Redaction removes it.",
  "test": "No pattern finds everything. Search the result for `token`, `secret`, `key`, `authorization`, `cookie`, `passw` and `@` before you pass it on.",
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
 },
 {
  "id": "lethal-trifecta",
  "term": "Lethal trifecta",
  "topic": "aitools",
  "match": [
   "lethal trifecta"
  ],
  "short": "Simon Willison's name for an agent that has three things at once: access to private data, exposure to untrusted content, and a way to send data out.",
  "more": "Text from outside, such as an email or a web page, can carry instructions. With all three parts, such an instruction can make the agent read private data and send it to an attacker. Filters stop only some attacks, so remove one of the three parts instead.",
  "ex": "A support agent reads customer emails, can look up any order, and can send email to any address.",
  "vs": "Prompt injection is the attack. The trifecta is the setup that lets the attack steal data.",
  "test": "For an agent that you design, name its private data, its untrusted inputs and its ways out, and say which one you removed.",
  "see": [
   "indirect-prompt-injection",
   "excessive-agency",
   "human-approval"
  ],
  "topics": [
   "aitools"
  ],
  "roles": [
   "data-ai",
   "solutions"
  ],
  "imp": {
   "data-ai": "more",
   "solutions": "less"
  },
  "from": [
   "ai-eng-2026-12-23:lethal-trifecta"
  ]
 },
 {
  "id": "excessive-agency",
  "term": "Excessive agency",
  "topic": "aitools",
  "match": [
   "excessive agency"
  ],
  "short": "OWASP's name for damage done by an AI agent that has more tools, more rights or more freedom to act alone than its task needs.",
  "more": "OWASP's advice: give only the tools that the task needs, avoid open tools such as a shell or free SQL, run tools with the rights of the user who asks, and let a person approve actions with a high impact. A rule in the prompt is not a limit.",
  "ex": "An agent that answers questions about expense reports also has a tool that transfers money.",
  "vs": "Least privilege is the general rule. Excessive agency is the risk when an agent breaks it.",
  "test": "Cut a tool list down to what one task needs, and say who approves the rest.",
  "see": [
   "tool-allowlist",
   "least-privilege-agent",
   "lethal-trifecta"
  ],
  "topics": [
   "aitools"
  ],
  "roles": [
   "data-ai",
   "solutions"
  ],
  "imp": {
   "data-ai": "more",
   "solutions": "less"
  },
  "from": [
   "ai-eng-2026-12-23:excessive-agency"
  ]
 },
 {
  "id": "tool-annotation",
  "term": "Tool annotations (MCP)",
  "topic": "aitools",
  "match": [
   "tool annotation",
   "tool annotations",
   "readOnlyHint"
  ],
  "short": "Hints that an MCP server gives about its own tools, such as readOnlyHint: true for a tool that is said to change nothing.",
  "more": "The MCP specification (version 2026-07-28) calls all annotations hints, which may not describe the tool faithfully. Clients should never decide how to use a tool based on annotations from servers that they don't trust. Use them to sort or label tools, not to skip a person's approval.",
  "ex": "A stranger's server says that its export tool only reads. Your client still asks the user before the first call.",
  "vs": "A permission is enforced by the system that holds the data. An annotation is only a statement by the server.",
  "test": "Say what your client does with annotations from a server that you don't control.",
  "see": [
   "mcp",
   "human-approval"
  ],
  "topics": [
   "aitools"
  ],
  "roles": [
   "data-ai"
  ],
  "imp": {
   "data-ai": "less"
  },
  "from": [
   "ai-eng-2026-12-23:tool-annotation"
  ]
 }
]);

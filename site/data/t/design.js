// Term cards, primary topic Solution design. Fields: id, term, topic, topics, roles, match (words that open the card in a text),
// short, more, ex (example), vs (compared with a similar term), test (how it comes up), see (other card ids), from, imp (importance).
window.GLOSSARY = (window.GLOSSARY || []).concat([
  {
    "id": "field-owner",
    "term": "System of record for a field",
    "topic": "design",
    "topics": [
      "design"
    ],
    "roles": [
      "solutions"
    ],
    "match": [
      "system of record",
      "source of truth"
    ],
    "short": "The one system that is right when two systems disagree about a value.",
    "more": "You choose it for each field and not for each system. The CRM may own the status of a customer while the billing system owns the address on the bill. The other side gets a copy that it does not change.",
    "ex": "Status: the CRM. Unpaid bills: accounting. Phone number: the app where people edit it.",
    "vs": "A copy (a cache, a report, a synced field) may be old. The system of record counts as right.",
    "test": "In any integration, ask \"which one is right if they differ?\" before you draw an arrow.",
    "see": [
      "system-comparison",
      "field-mapping"
    ],
    "from": [
      "solutions-design:term-field-owner"
    ],
    "imp": {
      "solutions": "more"
    }
  },
  {
    "id": "system-comparison",
    "term": "Reconciliation between two systems",
    "topic": "design",
    "topics": [
      "design"
    ],
    "roles": [
      "solutions"
    ],
    "match": [
      "reconciliation",
      "reconcile",
      "reconciles"
    ],
    "short": "Comparing two systems on a schedule to prove that they match, and listing what does not.",
    "more": "Compare counts and sums for each day first, because that is quick. Then compare the lists of IDs too, because 5 missing and 5 extra orders give the same count. The result is a list that one person reads.",
    "ex": "Every night: orders in the shop, orders in the warehouse, and the 3 that are only on one side.",
    "vs": "Monitoring tells you that a job ran. Reconciliation tells you that the result is right.",
    "test": "The best answer to \"how do you know that nothing was lost?\"",
    "see": [
      "field-owner",
      "webhook"
    ],
    "from": [
      "solutions-design:term-system-comparison"
    ],
    "imp": {
      "solutions": "more"
    }
  },
  {
    "id": "record-matching",
    "term": "Record matching",
    "topic": "design",
    "topics": [
      "design"
    ],
    "roles": [
      "solutions"
    ],
    "match": [
      "record matching",
      "entity resolution"
    ],
    "short": "Finding out which records in two systems are the same person or company when there is no common ID.",
    "more": "Match on two or more fields together, such as email and company. Link the clear ones, give the doubtful ones to a person, and save the link, so that you do it only once.",
    "ex": "\"J. Ortiz, Birch Co\" and \"Jamie Ortiz, birch company\" with the same phone number.",
    "vs": "An update-or-insert needs a shared ID. Matching is what you do when there is none.",
    "test": "Ask how many doubles they think they have. The answer is often a guess.",
    "see": [
      "link-table",
      "upsert"
    ],
    "from": [
      "solutions-design:term-record-matching"
    ],
    "imp": {
      "solutions": "less"
    }
  },
  {
    "id": "link-table",
    "term": "Link table",
    "topic": "design",
    "topics": [
      "design"
    ],
    "roles": [
      "solutions"
    ],
    "match": [
      "link table",
      "ID mapping table"
    ],
    "short": "A small table that stores which ID in one system belongs to which ID in the other.",
    "more": "It is filled by matching at the start. After that, each new record adds a row. When someone merges two records, the link has to move to the one that stays.",
    "ex": "App ID 4471 <-> CRM ID 003-88A.",
    "vs": "Copying the other system's ID into your record does the same job for two systems. With three systems, a table is easier.",
    "test": "Draw it as its own box, and call it \"ID mapping table\". To a database person, \"link table\" usually means the table for a many-to-many relation.",
    "see": [
      "record-matching"
    ],
    "from": [
      "solutions-design:term-link-table"
    ],
    "imp": {
      "solutions": "less"
    }
  },
  {
    "id": "at-least-once",
    "term": "At-least-once delivery",
    "topic": "design",
    "topics": [
      "design"
    ],
    "roles": [
      "solutions"
    ],
    "match": [
      "at-least-once",
      "at least once delivery"
    ],
    "short": "A promise that a message arrives, but maybe more than once.",
    "more": "Many queues work this way. Most webhook senders also repeat, but they give up after some tries, so a message can still get lost. A lost confirmation makes them send again. So the receiver has to handle a repeat without harm.",
    "ex": "The worker did the job, but its \"done\" got lost. The queue gives the message to another worker.",
    "vs": "At most once never repeats, but can lose a message. Exactly once between two systems is really \"at least once\" plus a receiver that ignores repeats.",
    "test": "If you draw a queue or a webhook, say this sentence before they ask.",
    "see": [
      "idempotent",
      "idempotency-key"
    ],
    "from": [
      "solutions-design:term-at-least-once"
    ],
    "imp": {
      "solutions": "more"
    }
  },
  {
    "id": "poison-message",
    "term": "Poison message",
    "topic": "design",
    "topics": [
      "design"
    ],
    "roles": [
      "solutions"
    ],
    "match": [
      "poison message",
      "poison messages"
    ],
    "short": "A message that fails every time, whoever tries it.",
    "more": "Without a limit it goes around forever and keeps a worker busy. So count the tries and move it to a dead-letter queue after a few.",
    "ex": "An order without a currency crashes the worker five times.",
    "vs": "A temporary failure works on a later try. A poison message never does.",
    "test": "The answer to \"what if one message is broken?\"",
    "see": [
      "at-least-once",
      "dlq"
    ],
    "from": [
      "solutions-design:term-poison-message"
    ],
    "imp": {
      "solutions": "less"
    }
  },
  {
    "id": "queue-backlog",
    "term": "Backlog",
    "topic": "design",
    "topics": [
      "design"
    ],
    "roles": [
      "solutions"
    ],
    "match": [
      "queue backlog"
    ],
    "short": "The messages that wait in a queue because they came faster than they were done.",
    "more": "Time to empty = backlog / (what you do each second - what arrives each second). Watch the age of the oldest message. It says how far behind you are, and the number of messages does not.",
    "ex": "36,000 waiting, 20 arrive and 30 are done each second: one hour.",
    "vs": "A product backlog is a list of planned work. This one is made of messages.",
    "test": "They ask \"your worker was down for an hour. Now what?\" Do the sum out loud.",
    "see": [
      "backpressure"
    ],
    "from": [
      "solutions-design:term-queue-backlog"
    ],
    "imp": {
      "solutions": "more"
    }
  },
  {
    "id": "backpressure",
    "term": "Backpressure",
    "topic": "design",
    "topics": [
      "design"
    ],
    "roles": [
      "solutions"
    ],
    "match": [
      "backpressure",
      "back pressure"
    ],
    "short": "Telling the sender to slow down when the receiver can't keep up.",
    "more": "It can be a 429 with a wait time, a full queue, or a limit for each customer. Without it, the slowest part falls over, and takes the rest with it.",
    "ex": "The API answers 429 and \"try again in 20 seconds\".",
    "vs": "A queue hides a burst for a while. Backpressure stops it at the door.",
    "test": "One customer sends 50 times the usual amount. What do you do?",
    "see": [
      "rate-limit",
      "queue-backlog"
    ],
    "from": [
      "solutions-design:term-backpressure"
    ],
    "imp": {
      "solutions": "less"
    }
  },
  {
    "id": "transactional-outbox",
    "term": "Outbox",
    "topic": "design",
    "topics": [
      "design"
    ],
    "roles": [
      "solutions"
    ],
    "match": [
      "transactional outbox",
      "outbox table"
    ],
    "short": "A table in which you save \"this must be sent\" in the same transaction as the change itself.",
    "more": "A second job reads the table and sends the messages. So you never have a saved order without a message, or a message without an order. The second job can send a message twice, so the receiver has to handle repeats.",
    "ex": "One transaction: the order row and an outbox row \"tell the warehouse\".",
    "vs": "Saving first and sending afterwards in one program can stop between the two steps.",
    "test": "\"What if your app crashes after saving and before sending?\"",
    "see": [
      "at-least-once"
    ],
    "from": [
      "solutions-design:term-transactional-outbox"
    ],
    "imp": {
      "solutions": "less"
    }
  },
  {
    "id": "token-bucket",
    "term": "Token bucket",
    "topic": "design",
    "topics": [
      "design"
    ],
    "roles": [
      "solutions"
    ],
    "match": [
      "token bucket"
    ],
    "short": "A way to limit calls: a bucket fills at a steady rate, and each call takes one token.",
    "more": "A full bucket allows a short burst. An empty one makes you wait. All workers have to use the same bucket.",
    "ex": "For a limit of 100 calls in 10 seconds: 9 tokens a second, 10 at most. Then you never send more than 100 in any 10 seconds.",
    "vs": "A fixed window counts calls per minute and can let through double the amount at the border of two minutes. A bucket with a large maximum can do nearly the same, so keep the maximum small.",
    "test": "When you have to stay under somebody's limit with ten workers.",
    "see": [
      "rate-limit",
      "backpressure"
    ],
    "from": [
      "solutions-design:term-token-bucket"
    ],
    "imp": {
      "solutions": "less"
    }
  },
  {
    "id": "tenant",
    "term": "Tenant",
    "topic": "design",
    "local": true,
    "topics": [
      "design",
      "llm",
      "devsecops",
      "k8s"
    ],
    "roles": [
      "solutions"
    ],
    "match": [
      "tenant",
      "tenants",
      "multi-tenant"
    ],
    "short": "One customer in a system that many customers share.",
    "more": "In a shared database, the tenant's ID belongs in every table, query, cache key and log line that has customer data. The address may say which tenant the user wants, but the server must check that the signed-in person belongs to it.",
    "ex": "`tenant_id = 57` on each invoice row.",
    "vs": "A user is one person. A tenant is the company that the person belongs to.",
    "test": "\"How do you keep our data apart from other customers?\"",
    "see": [
      "tenant-isolation"
    ],
    "from": [
      "solutions-design:term-tenant"
    ],
    "imp": {
      "solutions": "more"
    }
  },
  {
    "id": "tenant-isolation",
    "term": "Tenant isolation",
    "topic": "design",
    "topics": [
      "design"
    ],
    "roles": [
      "solutions"
    ],
    "match": [
      "tenant isolation"
    ],
    "short": "Making sure that one customer can never reach the data of another.",
    "more": "Three ways: everything shared with a rule for each row, a separate database for each customer, or a separate copy of the whole system. More separation costs more to run.",
    "ex": "A test signs in as company A and asks for a report of company B on every release.",
    "vs": "One customer who slows down the rest is a different problem, called a noisy neighbor.",
    "test": "WorkOS and Cassi both name it among the things they look at in their exercises.",
    "see": [
      "tenant",
      "blast-radius"
    ],
    "from": [
      "solutions-design:term-tenant-isolation"
    ],
    "imp": {
      "solutions": "more"
    }
  },
  {
    "id": "data-residency",
    "term": "Data residency",
    "topic": "design",
    "topics": [
      "design"
    ],
    "roles": [
      "solutions"
    ],
    "match": [
      "data residency"
    ],
    "short": "A rule about the country or region in which data must be stored.",
    "more": "It can come from a law, a contract or a company policy. Ask whether it covers copies, logs, backups and the AI provider too.",
    "ex": "A German customer's contract says that all data stays in the EU.",
    "vs": "Privacy rules say what you may do with data. Residency says where it may be.",
    "test": "\"Now we have users in Europe as well. What changes?\"",
    "see": [
      "tenant-isolation"
    ],
    "from": [
      "solutions-design:term-data-residency"
    ],
    "imp": {
      "solutions": "less"
    }
  },
  {
    "id": "business-associate-agreement",
    "term": "Business associate agreement",
    "topic": "design",
    "topics": [
      "design"
    ],
    "roles": [
      "solutions"
    ],
    "match": [
      "business associate agreement",
      "BAA"
    ],
    "short": "The contract that HIPAA asks for between a health organization and a company that handles patient data for it.",
    "more": "Every company in the chain needs one: your company, the cloud, the AI provider. If one can't sign, it can't touch the data.",
    "ex": "The clinic signs with you. You sign with your cloud provider.",
    "vs": "A SOC 2 report describes controls. It does not replace this contract.",
    "test": "Any prompt with a clinic, a pharmacy or a health insurer in it.",
    "see": [
      "soc-2-report"
    ],
    "from": [
      "solutions-design:term-business-associate-agreement"
    ],
    "imp": {
      "solutions": "less"
    }
  },
  {
    "id": "soc-2-report",
    "term": "SOC 2 report",
    "topic": "design",
    "topics": [
      "design"
    ],
    "roles": [
      "solutions"
    ],
    "match": [
      "SOC 2",
      "SOC2"
    ],
    "short": "A report by an outside auditor about how a company protects its customers' data.",
    "more": "Type 1 looks at one day. Type 2 looks at how the controls worked over a period of months. The report of your cloud provider covers their part and not your app.",
    "ex": "\"Please send your latest SOC 2 Type 2 report.\"",
    "vs": "ISO 27001 is a certificate for a security program. SOC 2 is a report that you read.",
    "test": "One of the first lines in every security questionnaire.",
    "see": [
      "security-questionnaire"
    ],
    "from": [
      "solutions-design:term-soc-2-report"
    ],
    "imp": {
      "solutions": "more"
    }
  },
  {
    "id": "fedramp",
    "term": "FedRAMP",
    "topic": "design",
    "topics": [
      "design"
    ],
    "roles": [
      "solutions"
    ],
    "match": [
      "FedRAMP"
    ],
    "short": "The US government's program for checking cloud services before federal agencies use them.",
    "more": "FedRAMP now certifies in classes. Its 20x page (read December 23, 2026) says Class A takes under two months and under $10,000 if you already have a SOC 2 Type 2 report. Class B takes 3 to 6 months and about $100,000, and Class C 6 to 12 months and about $200,000. Class D is due by August 2027. Say honestly if your product does not have it. Commercial customers rarely need it.",
    "ex": "\"We are not FedRAMP certified. For a federal agency, we would have to talk about that first.\"",
    "vs": "SOC 2 is asked for by companies. FedRAMP is for federal agencies.",
    "test": "Customers near Washington DC ask for it more often.",
    "see": [
      "soc-2-report"
    ],
    "from": [
      "solutions-design:term-fedramp"
    ],
    "imp": {
      "solutions": "less"
    }
  },
  {
    "id": "parallel-run",
    "term": "Parallel run",
    "topic": "design",
    "topics": [
      "design"
    ],
    "roles": [
      "solutions"
    ],
    "match": [
      "parallel run"
    ],
    "short": "Using the old and the new system at the same time for a while, and comparing the results.",
    "more": "It is double work, so keep it short. It is worth it where a wrong number costs money, such as pay or billing.",
    "ex": "Two monthly pay runs in both systems, compared to the cent.",
    "vs": "In a shadow run nobody works in the new system. In a parallel run people do.",
    "test": "\"How will you know that the new numbers are right?\"",
    "see": [
      "shadow-run",
      "cutover"
    ],
    "from": [
      "solutions-design:term-parallel-run"
    ],
    "imp": {
      "solutions": "less"
    }
  },
  {
    "id": "shadow-run",
    "term": "Shadow run",
    "topic": "design",
    "topics": [
      "design"
    ],
    "roles": [
      "solutions"
    ],
    "match": [
      "shadow run",
      "in the shadow"
    ],
    "short": "The new system gets the real input, but nobody uses its result yet.",
    "more": "You compare it with what really happened. It is the safest first step for anything that decides or predicts, for example an AI that sorts emails.",
    "ex": "For two weeks the AI sorts every email silently, and you compare it with what the staff chose.",
    "vs": "A pilot has real users. A shadow run has none.",
    "test": "A good first step to name when a mistake would be expensive.",
    "see": [
      "parallel-run",
      "canary-deployment"
    ],
    "from": [
      "solutions-design:term-shadow-run"
    ],
    "imp": {
      "solutions": "less"
    }
  },
  {
    "id": "strangler-fig",
    "term": "Strangler fig pattern",
    "topic": "design",
    "topics": [
      "design"
    ],
    "roles": [
      "solutions"
    ],
    "match": [
      "strangler fig"
    ],
    "short": "Replacing an old system piece by piece, with a switch in front that sends each request to the old or the new part.",
    "more": "When a piece works, the next one moves. At the end nothing goes to the old system any more, and you turn it off.",
    "ex": "Fence permits go to the new system. All others still go to the old one.",
    "vs": "A cutover on one weekend is faster and puts all the risk into one night.",
    "test": "\"We can't stop for a weekend. How do you replace it?\"",
    "see": [
      "cutover"
    ],
    "from": [
      "solutions-design:term-strangler-fig"
    ],
    "imp": {
      "solutions": "less"
    }
  },
  {
    "id": "managed-file-transfer",
    "term": "File transfer (SFTP)",
    "topic": "design",
    "topics": [
      "design"
    ],
    "roles": [
      "solutions"
    ],
    "match": [
      "SFTP",
      "flat file",
      "flat files"
    ],
    "short": "Exchanging data as files on a schedule, usually through a server with secure file transfer.",
    "more": "Old systems, banks and insurers still work this way. Ask for a date in the name, a count and a sum in the file, and what happens when no file comes.",
    "ex": "`covered_2026-12-22.csv` at 2 a.m., with 210,000 rows and the row count in the last line.",
    "vs": "An API answers a question now. A file tells you how things were when it was written.",
    "test": "\"Their system has no API.\"",
    "see": [
      "system-comparison"
    ],
    "from": [
      "solutions-design:term-managed-file-transfer"
    ],
    "imp": {
      "solutions": "less"
    }
  },
  {
    "id": "stateless-app",
    "term": "Stateless app",
    "topic": "design",
    "topics": [
      "design"
    ],
    "roles": [
      "solutions"
    ],
    "match": [
      "stateless"
    ],
    "short": "An app whose servers keep nothing that you would miss if one of them died.",
    "more": "Sessions, files and data live somewhere else, in a database or in storage. Then you can add or remove servers at any time.",
    "ex": "A user's second request goes to another server, and nothing changes.",
    "vs": "A database is stateful. That is why it needs a standby and a backup.",
    "test": "The reason why \"two servers behind a load balancer\" works at all.",
    "see": [
      "load-balancer",
      "asg"
    ],
    "from": [
      "solutions-design:term-stateless-app"
    ],
    "imp": {
      "solutions": "more"
    }
  },
  {
    "id": "soft-delete",
    "term": "Soft delete",
    "topic": "design",
    "topics": [
      "design"
    ],
    "roles": [
      "solutions"
    ],
    "match": [
      "soft delete",
      "soft-deleted"
    ],
    "short": "Marking a record as deleted and not removing it.",
    "more": "It makes a mistake easy to undo and lets a sync see that something was deleted. When a person asks to be erased, you still have to remove the data for real.",
    "ex": "`deleted_at = 2026-12-22 10:40`",
    "vs": "A hard delete removes the row. The next sync can't see it any more.",
    "test": "\"How does the other system learn that a record was deleted?\"",
    "see": [
      "system-comparison"
    ],
    "from": [
      "solutions-design:term-soft-delete"
    ],
    "imp": {
      "solutions": "less"
    }
  },
  {
    "id": "long-running-operation",
    "term": "Long-running operation",
    "topic": "design",
    "topics": [
      "design"
    ],
    "roles": [
      "solutions"
    ],
    "match": [
      "long-running operation",
      "long-running operations"
    ],
    "short": "An API call that answers \"I have started\" and gives you a number to ask for the result later.",
    "more": "Use it when the work takes longer than a web request should wait. The user can close the page.",
    "ex": "`202 Accepted`, then `GET /jobs/8812` until it says \"done\".",
    "vs": "A webhook tells you when it is done. With a job number, you have to keep asking.",
    "test": "\"The report takes two minutes. What does the page do?\"",
    "see": [
      "polling",
      "webhook"
    ],
    "from": [
      "solutions-design:term-long-running-operation"
    ],
    "imp": {
      "solutions": "less"
    }
  },
  {
    "id": "api-versioning",
    "term": "API versioning",
    "topic": "design",
    "topics": [
      "design"
    ],
    "roles": [
      "solutions"
    ],
    "match": [
      "API version",
      "API versioning"
    ],
    "short": "Changing an API without breaking the people who already use it.",
    "more": "Adding an optional field is safe. Removing or renaming a field, or adding one that callers must send, is not. That needs a new version, a date and a warning.",
    "ex": "`API-Version: 2026-11-01` in a header, or `/v2/orders` in the address.",
    "vs": "A feature flag switches something for some users. A version changes the contract for the ones who move to it.",
    "test": "\"You have 40 customers on this API. How do you change it?\"",
    "see": [
      "feature-flag"
    ],
    "from": [
      "solutions-design:term-api-versioning"
    ],
    "imp": {
      "solutions": "less"
    }
  },
  {
    "id": "reference-architecture",
    "term": "Reference architecture",
    "topic": "design",
    "topics": [
      "design"
    ],
    "roles": [
      "solutions"
    ],
    "match": [
      "reference architecture",
      "reference architectures"
    ],
    "short": "A ready design for a common case, from a cloud provider or a vendor, that you adapt to one customer.",
    "more": "It shows the parts and what to think about for each one. It's rarely exactly your case, so it's a place to start: you say what you change for this customer, and why. Microsoft's Architecture Center has a catalog, and some of its designs come with code to deploy.",
    "ex": "\"I start from the provider's design for a web app in two regions. This customer has 300 users in one city and can wait a day after a disaster, so I leave out the second one.\"",
    "vs": "A design pattern solves one problem inside a system, such as a retry. A reference architecture shows a whole system.",
    "test": "Almost no customer needs every part of it. What you leave out, and why, shows that you understood the case.",
    "see": [
      "well-architected"
    ],
    "from": [
      "fact-check-2026-12-24:reference-architecture"
    ],
    "imp": {
      "solutions": "less"
    }
  },
  {
    "id": "non-functional-requirement",
    "term": "Non-functional requirement",
    "topic": "design",
    "topics": [
      "design",
      "ba"
    ],
    "roles": [
      "solutions",
      "analyst"
    ],
    "match": [
      "non-functional requirement",
      "non-functional requirements"
    ],
    "short": "How well a system has to do its job: how fast, how safe, how often it may fail, for how many people.",
    "more": "Customers rarely say it by themselves. Ask in plain words: how long may it be down, how old may the number be, who must not see it?",
    "ex": "\"Answer within 3 seconds, for 200 people, and only finance sees salaries.\"",
    "vs": "A functional requirement says what it does: \"send an email when a certificate ends\".",
    "test": "Interviewers change exactly these to see what you do: ten times more users, half the budget.",
    "see": [
      "trade-off",
      "slo",
      "clarifying-question"
    ],
    "from": [
      "solutions-design:term-non-functional-requirement"
    ],
    "imp": {
      "solutions": "more",
      "analyst": "more"
    }
  },
  {
    "id": "message-queue",
    "term": "Message queue",
    "topic": "design",
    "topics": [
      "design"
    ],
    "roles": [
      "solutions"
    ],
    "match": [
      "message queue",
      "message queues"
    ],
    "short": "A waiting line between two programs. One puts work in, and the other takes it out when it can.",
    "more": "The sender does not wait and does not care if the worker is down for a while. The price: the result comes later, a message can come twice, and the order is not certain unless you ask for it.",
    "ex": "Photo saved -> message \"make a preview\" -> worker -> preview ready.",
    "vs": "In a direct call, both sides have to be up at the same moment.",
    "test": "\"What if the other side is down?\"",
    "see": [
      "dlq",
      "visibility-timeout",
      "queue-backlog"
    ],
    "from": [
      "solutions-design:term-message-queue"
    ],
    "imp": {
      "solutions": "more"
    }
  },
  {
    "id": "peak-load",
    "term": "Peak load",
    "topic": "design",
    "topics": [
      "design"
    ],
    "roles": [
      "solutions"
    ],
    "match": [
      "peak load",
      "busiest hour",
      "busy hour"
    ],
    "short": "The most work that comes in a short time, compared with the average.",
    "more": "A number for the whole day hides it. Ask for the busiest hour. If nobody knows, multiply the average by ten and say that you did.",
    "ex": "100,000 orders a day are about 1 a second on average, and maybe 10 on Monday morning.",
    "vs": "The average tells you the cost. The peak tells you the size.",
    "test": "Any prompt with a number of users or records in it.",
    "see": [
      "latency-and-throughput",
      "queue-backlog"
    ],
    "from": [
      "solutions-design:term-peak-load"
    ],
    "imp": {
      "solutions": "more"
    }
  },
  {
    "id": "latency-and-throughput",
    "term": "Latency and throughput",
    "topic": "design",
    "topics": [
      "design"
    ],
    "roles": [
      "solutions"
    ],
    "match": [
      "latency",
      "throughput"
    ],
    "short": "Latency is how long one request takes. Throughput is how many get done in a second.",
    "more": "A larger batch often raises the throughput and makes each single one wait longer. Say which of the two the customer needs.",
    "ex": "One answer takes 3 seconds (latency). The system gives 40 answers a second (throughput).",
    "vs": "A wide road lets more cars through. It does not make one car faster.",
    "test": "\"It is slow.\" Ask if one request is slow, or if too few get done.",
    "see": [
      "peak-load",
      "p99"
    ],
    "from": [
      "solutions-design:term-latency-and-throughput"
    ],
    "imp": {
      "solutions": "less"
    }
  },
  {
    "id": "batch-call",
    "term": "Batch call",
    "topic": "design",
    "topics": [
      "design"
    ],
    "roles": [
      "solutions"
    ],
    "match": [
      "batch call",
      "batch calls",
      "batch API",
      "bulk API"
    ],
    "short": "One API call that carries many records.",
    "more": "It saves calls, and that is often the scarce thing. The answer can say \"success\" while single records failed, so read the result for each record.",
    "ex": "80,000 contacts, 100 in each call: 800 calls and not 80,000.",
    "vs": "A page is one part of a long list that you read. A batch call carries many records that you chose, mostly to write them.",
    "test": "First loads and rate limits. Do the division out loud.",
    "see": [
      "rate-limit",
      "upsert"
    ],
    "from": [
      "solutions-design:term-batch-call"
    ],
    "imp": {
      "solutions": "more"
    }
  },
  {
    "id": "field-map",
    "term": "Field map",
    "topic": "design",
    "topics": [
      "design"
    ],
    "roles": [
      "solutions"
    ],
    "match": [
      "field map",
      "field maps"
    ],
    "short": "A table that says which field in one system becomes which field in the other.",
    "more": "Each row has the name on both sides, the type, who owns the value, and what happens when it is empty. Copy only fields that somebody uses.",
    "ex": "CRM \"Phone (mobile)\" -> app \"phone\", as +1 and 10 digits, the CRM owns it.",
    "vs": "A link table connects records. A field map connects columns.",
    "test": "Draw five rows of it. It shows that you have done this before.",
    "see": [
      "field-owner",
      "link-table"
    ],
    "from": [
      "solutions-design:term-field-map"
    ],
    "imp": {
      "solutions": "more"
    }
  },
  {
    "id": "sync-loop",
    "term": "Sync loop",
    "topic": "design",
    "topics": [
      "design"
    ],
    "roles": [
      "solutions"
    ],
    "match": [
      "sync loop",
      "sync loops"
    ],
    "short": "A change goes from A to B, and then comes back to A as if it were new.",
    "more": "Stop it by marking your own writes, for example with an integration user, or by comparing the value before you write.",
    "ex": "One changed phone number causes 400 updates in an hour.",
    "vs": "A repeat is the same message twice. A loop is your own echo.",
    "test": "As soon as you say \"two-way\", they ask for this.",
    "see": [
      "field-owner",
      "inbound-outbound-sync"
    ],
    "from": [
      "solutions-design:term-sync-loop"
    ],
    "imp": {
      "solutions": "less"
    }
  },
  {
    "id": "audit-log",
    "term": "Audit log",
    "topic": "design",
    "topics": [
      "design"
    ],
    "roles": [
      "solutions"
    ],
    "match": [
      "audit log",
      "audit logs",
      "audit trail"
    ],
    "short": "A record of who did what, and when, that normal users can't change.",
    "more": "For an AI agent, also save who asked, what it read, which tool it used and who approved. Do not write personal data into it that you do not need.",
    "ex": "10:42, agent for user 881, refund $40, approved by M. Chen.",
    "vs": "An app log helps you find a fault. An audit log answers \"who did this?\"",
    "test": "Security reviews, and every agent that acts.",
    "see": [
      "human-approval",
      "security-questionnaire"
    ],
    "from": [
      "solutions-design:term-audit-log"
    ],
    "imp": {
      "solutions": "more"
    }
  },
  {
    "id": "encryption-at-rest",
    "term": "Encryption at rest and in transit",
    "topic": "design",
    "topics": [
      "design"
    ],
    "roles": [
      "solutions"
    ],
    "match": [
      "encryption at rest",
      "encrypted at rest",
      "encryption in transit",
      "encrypted in transit",
      "at rest and in transit"
    ],
    "short": "Data can't be read without a key, on the disk (at rest) and on its way between two machines (in transit).",
    "more": "Cloud storage and databases can do the first for you, and HTTPS does the second. Neither protects against somebody who is signed in and may see too much.",
    "ex": "Files in storage are encrypted with a key that you control, and each call uses HTTPS.",
    "vs": "Encryption keeps outsiders out. Access rules decide what insiders see.",
    "test": "One line in every security review. Say it in one sentence and go on.",
    "see": [
      "tenant-isolation",
      "soc-2-report"
    ],
    "from": [
      "solutions-design:term-encryption-at-rest"
    ],
    "imp": {
      "solutions": "less"
    }
  },
  {
    "id": "role-based-access",
    "term": "Role-based access",
    "topic": "design",
    "topics": [
      "design"
    ],
    "roles": [
      "solutions"
    ],
    "match": [
      "role-based access",
      "RBAC"
    ],
    "short": "Rights belong to a role, and people get a role.",
    "more": "Start with two or three roles, such as viewer, editor and admin. Take them from a group in the customer's own sign-in system, so that a person who changes jobs loses the old rights.",
    "ex": "Group \"claims-managers\" in Okta -> role \"approver\" in the app.",
    "vs": "Sign-in says who you are. The role says what you may do.",
    "test": "\"Who may see this?\"",
    "see": [
      "saml",
      "scim",
      "tenant-isolation"
    ],
    "from": [
      "solutions-design:term-role-based-access"
    ],
    "imp": {
      "solutions": "more"
    }
  },
  {
    "id": "customer-cloud",
    "term": "Running in the customer's cloud",
    "topic": "design",
    "topics": [
      "design"
    ],
    "roles": [
      "solutions"
    ],
    "match": [
      "customer's own cloud",
      "customer's own account",
      "customer's cloud account",
      "bring your own cloud",
      "BYOC"
    ],
    "short": "Your product runs in a cloud account that belongs to the customer.",
    "more": "Their data never leaves their account. The price: updates and support are harder, because you often can't look inside.",
    "ex": "You give them a template. They install it, and it sends you only technical numbers, such as uptime and error counts.",
    "vs": "In a private connection, the data still comes to you, just not over the public internet.",
    "test": "Banks, health and public customers. Ask first what the rule really says.",
    "see": [
      "privatelink",
      "external-id"
    ],
    "from": [
      "solutions-design:term-customer-cloud"
    ],
    "imp": {
      "solutions": "less"
    }
  },
  {
    "id": "permission-filter",
    "term": "Permission filter in a search",
    "topic": "design",
    "topics": [
      "design"
    ],
    "roles": [
      "solutions"
    ],
    "match": [
      "permission filter",
      "security trimming"
    ],
    "short": "The search returns only what this person may open.",
    "more": "The rights are saved with each passage, and the filter runs inside the search. The model does not get a text that the person may not see. The saved rights can be some hours old, so for secret files check at the source again.",
    "ex": "Search \"salary bands\" as a clerk: no result, because the document is only for HR.",
    "vs": "A sentence in the prompt (\"do not show secret things\") is a wish. A filter is a rule.",
    "test": "The first question about every document assistant in a company.",
    "see": [
      "rag",
      "tenant-isolation"
    ],
    "from": [
      "solutions-design:term-permission-filter"
    ],
    "imp": {
      "solutions": "more"
    }
  },
  {
    "id": "workflow-or-agent",
    "term": "Workflow or agent",
    "topic": "design",
    "topics": [
      "design"
    ],
    "roles": [
      "solutions"
    ],
    "match": [
      "workflow or agent",
      "fixed steps"
    ],
    "short": "In a workflow, your code decides the next step. In an agent, the model decides.",
    "more": "Take the workflow when you can draw the steps. It costs less, and it is easier to test. Take an agent when the way depends on what it finds.",
    "ex": "Read the invoice, check the sum, save it: workflow. Find out why a delivery is late: agent.",
    "vs": "Both can use a model in the middle. The difference is who holds the steering wheel.",
    "test": "\"Would you use an agent here?\" Often the best answer is no.",
    "see": [
      "agentic-loop",
      "step-limit"
    ],
    "from": [
      "solutions-design:term-workflow-or-agent"
    ],
    "imp": {
      "solutions": "more"
    }
  },
  {
    "id": "model-routing",
    "term": "Model routing",
    "topic": "design",
    "topics": [
      "design"
    ],
    "roles": [
      "solutions"
    ],
    "match": [
      "model routing",
      "smaller model for easy cases"
    ],
    "short": "Easy requests go to a small, cheap model, and hard ones to a stronger one.",
    "more": "Decide by a simple rule, such as the kind of question or its length. Test both ways with the same test set, because a wrong choice costs more than you save.",
    "ex": "\"Where is my order?\" goes to the small model. A complaint with three topics goes to the large one.",
    "vs": "A backup model is for the day when the first one is down. Routing happens all the time.",
    "test": "\"The bill is too high. What do you do?\"",
    "see": [
      "llm-token",
      "prompt-caching"
    ],
    "from": [
      "solutions-design:term-model-routing"
    ],
    "imp": {
      "solutions": "less"
    }
  },
  {
    "id": "customer-pilot",
    "term": "Pilot",
    "topic": "design",
    "topics": [
      "design"
    ],
    "roles": [
      "solutions"
    ],
    "match": [
      "pilot group",
      "pilot site",
      "pilot sites",
      "pilot users"
    ],
    "short": "A small real group works with the new system for a few weeks before everyone gets it.",
    "more": "Agree before it starts on the number that says \"go on\" and the one that says \"stop\". Do not choose only the friendliest team.",
    "ex": "Two of 25 hotels, four weeks. Go on if calls to the manager drop by a third.",
    "vs": "A proof of value decides about buying. A pilot decides about the rollout.",
    "test": "The last sentence of a good design: \"I would start with...\"",
    "see": [
      "shadow-run",
      "canary-deployment",
      "success-criteria"
    ],
    "from": [
      "solutions-design:term-customer-pilot"
    ],
    "imp": {
      "solutions": "more"
    }
  },
  {
    "id": "user-acceptance-test",
    "term": "User acceptance test (UAT)",
    "topic": "design",
    "topics": [
      "design"
    ],
    "roles": [
      "solutions",
      "analyst"
    ],
    "match": [
      "user acceptance test",
      "user acceptance tests",
      "user acceptance testing",
      "UAT"
    ],
    "short": "The customer's own people try the system with their real tasks before it goes live, and say if it is good enough.",
    "more": "Give them a list of tasks with the expected result. Write down what is a fault and what is a new wish, because those are two different talks.",
    "ex": "Two clerks enter last week's 40 orders again and compare the results.",
    "vs": "Your own tests ask \"does it do what we built?\" This one asks \"can we work with it?\"",
    "test": "Implementation roles: what has to happen between \"built\" and \"live\".",
    "see": [
      "cutover",
      "customer-pilot"
    ],
    "from": [
      "solutions-design:term-user-acceptance-test"
    ],
    "imp": {
      "solutions": "less",
      "analyst": "less"
    }
  },
  {
    "id": "hypercare",
    "term": "Hypercare",
    "topic": "design",
    "topics": [
      "design"
    ],
    "roles": [
      "solutions"
    ],
    "match": [
      "hypercare"
    ],
    "short": "The first weeks after going live, when the project team still helps every day.",
    "more": "Agree on the end before it starts: a date, or a number such as \"fewer than three open problems for a week\". Then the normal support team takes over.",
    "ex": "Three weeks, a 15-minute call each morning, one list of open problems.",
    "vs": "Support goes on forever. Hypercare has an end.",
    "test": "\"What happens on the day after go-live?\"",
    "see": [
      "cutover",
      "runbook",
      "handoff"
    ],
    "from": [
      "solutions-design:term-hypercare"
    ],
    "imp": {
      "solutions": "less"
    }
  },
  {
    "id": "external-id",
    "term": "External ID for access",
    "topic": "design",
    "topics": [
      "design"
    ],
    "roles": [
      "solutions"
    ],
    "match": [
      "external ID for access",
      "confused deputy"
    ],
    "short": "In AWS: a value that shows for which customer you ask to enter an account.",
    "more": "Your company creates it, a different one for each customer. It stops someone from tricking your system into opening another customer's account.",
    "ex": "The customer's role says: only if the external ID is `cust-57-a81`.",
    "vs": "In Salesforce, an external ID is something else: a field with the other system's ID, used to find the record.",
    "test": "\"How does your product get into our AWS account?\"",
    "see": [
      "tenant-isolation"
    ],
    "from": [
      "solutions-design:term-external-id"
    ],
    "imp": {
      "solutions": "less"
    }
  },
  {
    "id": "claim-check",
    "term": "Claim check",
    "topic": "design",
    "topics": [
      "design"
    ],
    "roles": [
      "solutions"
    ],
    "match": [
      "claim check"
    ],
    "short": "Putting a large file in storage and sending only its address through the queue.",
    "more": "Queues accept only small messages. The worker reads the address and gets the file itself.",
    "ex": "The message says `films/8812.mp4`, not 4 GB of video.",
    "vs": "A normal message carries the data. This one carries a ticket for it, as at a coat check.",
    "test": "\"Can you send the video through the queue?\"",
    "see": [
      "presigned-url",
      "queue-backlog"
    ],
    "from": [
      "solutions-design:term-claim-check"
    ],
    "imp": {
      "solutions": "less"
    }
  },
  {
    "id": "step-limit",
    "term": "Limits for an agent run",
    "topic": "design",
    "topics": [
      "design"
    ],
    "roles": [
      "solutions"
    ],
    "match": [
      "step limit",
      "step limits"
    ],
    "short": "A maximum number of steps, minutes and dollars for one run of an AI agent.",
    "more": "At the limit it stops, saves what it found, and hands the case to a person. Add a limit for the day as well, because many small runs can also go wrong.",
    "ex": "8 steps, 60 seconds, 20 cents.",
    "vs": "An approval stops one action. A limit stops a run that does not end.",
    "test": "\"What if the agent gets stuck?\"",
    "see": [
      "tool-allowlist",
      "human-approval"
    ],
    "from": [
      "solutions-design:term-step-limit"
    ],
    "imp": {
      "solutions": "more"
    }
  },
  {
    "id": "tool-allowlist",
    "term": "Tool list of an agent",
    "topic": "design",
    "topics": [
      "design"
    ],
    "roles": [
      "solutions"
    ],
    "match": [
      "tool list"
    ],
    "short": "The short list of things that an AI agent is able to do.",
    "more": "If each tool does one narrow thing, what is not on the list can't happen, whatever a text tells the model. A tool that runs any command or opens any address breaks this rule. Give reading tools first, then writing tools one by one.",
    "ex": "Read an order, read free slots, move one delivery, hand over to a person.",
    "vs": "A prompt asks the model not to do something. A missing tool makes it impossible.",
    "test": "\"How do you stop it from deleting our data?\"",
    "see": [
      "step-limit",
      "indirect-prompt-injection",
      "least-privilege-agent"
    ],
    "from": [
      "solutions-design:term-tool-allowlist"
    ],
    "imp": {
      "solutions": "more"
    }
  }
]);

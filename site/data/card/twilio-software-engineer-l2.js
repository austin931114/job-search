// Written by tools/card-digest.js from career-data/interview-prep/twilio-software-engineer-l2.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. The process in one line, the biggest risk, the subjects to study first, the employer's market
// subject when the site has one (market), the 15-minute version
// (short), the interview steps (steps: lead, head, rows, notes), the questions to ask, the study list (study: tier and subject
// ids, in the card's order) and what the site is missing for this job. Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["twilio-software-engineer-l2"] = {
 "id": "twilio-software-engineer-l2",
 "employer": "Twilio",
 "title": "Software Engineer (L2)",
 "tracker": 44,
 "score": "3.6",
 "status": "Applied",
 "job": "swe",
 "line": "maybe a timed HackerRank test, a recruiter call on values, a hiring manager deep dive, 3 to 5 team interviews (coding, debugging or pair programming, system design, values), maybe a technical assessment or take-home, then the offer; 45 to 60 minutes per interview.",
 "risk": "a timed coding test at LeetCode medium level, on HackerRank in most reports, from 50 minutes to about 3 hours long (90 minutes most often), with no AI help unless Twilio allows it [candidate reports only].",
 "first": [
  "code-puzzle",
  "code-read",
  "aieval"
 ],
 "short": [
  "**Timed algorithm test flag.** Twilio says \"Tests and live interviews may use HackerRank\" (as of 2026-12-23). Reported lengths vary: 90 to 120 minutes for one to three problems, mostly LeetCode medium, in L2 reports from 2021 to 2024; three mediums in 50 minutes for another L2; about 3 hours for a 2025 L2 candidate on the Channels team (as of 2021 to 2025) [candidate reports only]. The 100-minute figure comes from one Toronto SWE II candidate (as of 2024-10) [candidate reports only]. No report covers this team. Practice medium hash map, two pointer, sliding window and linked list problems in Python under a 90-minute timer, without AI, and ask the recruiter which test applies.",
  "**AI rules, in writing.** No AI in live interviews (\"No Live AI Prompters\"), including hidden tabs and screen sharing; no avatars, deepfakes or stand-ins; do any assigned test alone, since Twilio monitors for third-party tools; and disclose AI that \"significantly shaped\" anything you submit. AI for preparation and your resume is fine (as of 2026-12-23).",
  "**Six published steps:** application review, recruiter, hiring manager, \"Meet with Twilions\" (3 to 5 team members), a presentation or technical assessment, offer; \"We focus on coding, system design and architecture\" (as of 2026-12-23). A Twilio employee on Blind: \"Each team designs their own interview\" (April, probably 2026) [candidate reports only].",
  "**The rounds that recur:** a 60-minute debugging round with web search and logs allowed \"but no AI\" (April, probably 2026); pair programming with a bug fix, then unit tests (older source, 2022); a small working service built on your own machine, such as a REST API over stock prices or an in-memory chat server in 120 minutes (as of 2025-06-18 and 2025-01-29) [candidate reports only].",
  "**Values count from the first call.** A recruiter call in October 2024 was \"looking for culture fit and 'twilio magic' values\" (Toronto, review posted April 2025), and a 2025 design round ended with a values scenario (as of 2025-10-07) [candidate reports only]. Bring one real story per value.",
  "**Biggest gap and the answer:** on-call, SLAs and blameless post-mortems are named duties, and you have not been on a formal rotation (as of 2026-12-18). Say so, tell the lost-rows story ([Data Accuracy]) as your closest real incident, and walk through a blameless post-mortem.",
  "**Owner flags:** remote US, Virginia eligible (not CA, CT, NJ, NY, PA or WA); occasional travel and ad-hoc in-person gatherings; L2 asks for 4+ years of software engineering with production services, plus on-call. Virginia pay is \"discussed during the hiring process\"; the lowest posted tier is $119,600 to $134,550. Applications close 2026-12-26, a date Twilio says may change; you applied 2026-12-18 (as of 2026-12-23).",
  "**Best \"why us\" fact:** this team builds the company-wide AI/ML platform, where every AI capability gets \"rigorous offline and online evals\" (as of 2026-12-18). Twilio's head of AI says models that look strong offline but underperform in production are not shipped (as of 2025-12-01)."
 ],
 "steps": {
  "lead": "Typical: about 5 to 7 sessions after the test [inferred from and reports]. 2022 L2 onsites had four rounds, two technical and two behavioral, or \"something like a batch hiring day\" (older sources, 2022) [candidate reports only]. Time to offer: not published.",
  "head": [
   "Step",
   "Format, length, platform",
   "Who you meet",
   "What it tests"
  ],
  "rows": [
   [
    "Application review",
    "Not described",
    "Recruiting",
    "Fit to the posting"
   ],
   [
    "Online test (maybe)",
    "HackerRank; usually 90 to 120 minutes for 1 to 3 problems, mostly LeetCode medium (2021 to 2024); 50 minutes and about 3 hours in two other L2 reports",
    "Nobody",
    "Algorithms under time"
   ],
   [
    "Recruiter interview",
    "About 30 minutes (October 2024 report)",
    "Recruiter",
    "Background, values"
   ],
   [
    "Hiring manager interview",
    "45 to 60 minutes; a \"Deep dive\" on the role and team",
    "Your manager or a close colleague",
    "Your expertise, team fit"
   ],
   [
    "Meet with Twilions",
    "3 to 5 interviews of 45 to 60 minutes, maybe over several days",
    "Team members",
    "Coding, debugging, pair programming, system design, values"
   ],
   [
    "Presentation or technical assessment",
    "\"Depending on the role\"; a 2022 L2 recruiter mentioned a possible take-home, and a May 2026 backend report had a large take-home",
    "Not stated",
    "Technical depth"
   ],
   [
    "Offer",
    "After the interview team's debrief",
    "Recruiter",
    "Not a test"
   ]
  ],
  "notes": []
 },
 "ask": [
  "\"Which product teams use the AI/ML platform first, and what is the hardest LLM workload problem today: cost, latency or routing?\"",
  "\"How do offline evals connect to online results, and how do you check that an LLM judge agrees with people?\"",
  "\"What does on-call look like: rotation size, pages in a normal week, and is it paid?\"",
  "\"How does the platform serve Conversation Memory and Conversation Intelligence, and what did those launches change for the team?\"",
  "\"What would make someone in this L2 seat clearly successful after six months?\""
 ],
 "study": [
  {
   "tier": "more",
   "ids": [
    "code-puzzle"
   ],
   "why": "the HackerRank test; its LRU cache and rate limiter patterns match reported tasks."
  },
  {
   "tier": "more",
   "ids": [
    "oa-code"
   ],
   "why": "how HackerRank scores; it names Twilio."
  },
  {
   "tier": "more",
   "ids": [
    "oa-ai"
   ],
   "why": "it quotes Twilio's rule that a short disclosure note is enough."
  },
  {
   "tier": "more",
   "ids": [
    "code-read"
   ],
   "why": "the no-AI debugging round and pair programming with tests."
  },
  {
   "tier": "more",
   "ids": [
    "code-data"
   ],
   "why": "calling an API with pages and retries, then filtering the data, like the reported task that pulls data from a backend service."
  },
  {
   "tier": "more",
   "ids": [
    "code-build"
   ],
   "why": "its staged in-memory store is the closest drill to the chat server round, and its FastAPI part builds create and read endpoints."
  },
  {
   "tier": "more",
   "ids": [
    "rounds-ai",
    "ai-tools"
   ],
   "why": "the no-AI rule in live rounds, and AI at work."
  },
  {
   "tier": "more",
   "ids": [
    "design-how",
    "design-blocks"
   ],
   "why": "a rate limiter was reported."
  },
  {
   "tier": "more",
   "ids": [
    "aieval",
    "ai-live"
   ],
   "why": "offline and online evals and LLM-as-judge in the posting."
  },
  {
   "tier": "more",
   "ids": [
    "stories",
    "why",
    "incident",
    "postmortem",
    "sql"
   ],
   "why": "(a reported database design)."
  },
  {
   "tier": "more",
   "ids": [
    "ind-saas"
   ],
   "why": "it uses Twilio's per-message price as its usage pricing example and explains net revenue retention, close to Twilio's dollar-based net expansion."
  },
  {
   "tier": "more",
   "ids": [
    "ml-basics",
    "docker",
    "k8s",
    "pipeline",
    "design-access",
    "dynamo",
    "monitoring",
    "aicost",
    "stream"
   ],
   "why": "all named in the posting (Docker and Kubernetes, GitOps and CI/CD, storage for many tenants, DynamoDB, monitoring, inference cost, Spark or Kafka); no reports either way."
  },
  {
   "tier": "more",
   "ids": [
    "gpu"
   ],
   "why": "serving self-hosted LLMs with TGI or vLLM, named in the posting; no reports either way."
  },
  {
   "tier": "more",
   "ids": [
    "warehouse"
   ],
   "why": "Parquet files and Iceberg or Delta tables with versions, for the versioned datasets the posting names; no reports either way."
  },
  {
   "tier": "less",
   "ids": [
    "iam"
   ],
   "why": "secure access to training data on AWS, which the posting asks for without naming IAM; no reports either way."
  },
  {
   "tier": "less",
   "ids": [
    "tests",
    "project",
    "questions",
    "hire-pay"
   ],
   "why": "."
  },
  {
   "tier": "less",
   "ids": [
    "ind-voice"
   ],
   "why": "what Twilio's customers build: phone agents, signed caller ID and business texts; for \"why Twilio\"."
  }
 ],
 "missing": [
  "A timed build of a small HTTP service with update, delete and an aggregate query (latest, minimum, maximum), or a chat server. The site has a program built in stages and a FastAPI create and read.",
  "Machine learning workflow tools: experiment tracking, Metaflow and Kubeflow, named in the posting. The site has only a model registry row and a short MLflow note.",
  "Multi-tenant storage for training and eval data on AWS (S3 prefixes, IAM, KMS, audit)."
 ]
};

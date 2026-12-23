# How each reported question was scored against the site (2026-12-23)

Every counted row (2024 to 2026) in the question files of this folder gets one cluster and one score. Rows in the "older" and "undated" tables are not scored or counted.

## Clusters

Each question goes in one main cluster, by what the interviewer wanted to learn.

| Code | Cluster |
|---|---|
| C01 | Why this job, this company, this kind of work (also why FDE, why presales) |
| C02 | Tell me about yourself, your background and fit |
| C03 | Presenting past work: project deep dive, technical presentation |
| C04 | Behavioral: a customer (difficult, said no, changed requirements, went faster) |
| C05 | Behavioral: conflict, influence, working with sales or an account executive |
| C06 | Behavioral: failure or mistake |
| C07 | Behavioral: ownership, end to end |
| C08 | Behavioral: ambiguity and prioritizing |
| C09 | Behavioral: learning fast, or learning a tool live |
| C10 | Discovery role play and requirements gathering |
| C11 | Mock demo and product pitch |
| C12 | Objections, competitors, pricing and negotiation |
| C13 | Proof of concept |
| C14 | Explain a technical concept simply |
| C15 | APIs and REST (REST vs SOAP vs GraphQL, status codes, versioning, pagination, rate limits) |
| C16 | Auth: API keys, HMAC, OAuth, SSO, authentication vs authorization |
| C17 | Webhooks, events, retries and idempotency |
| C18 | Networking and DNS, what happens when you load a page, CDN and caching |
| C19 | Cloud basics, AWS or other cloud services, migration, cost |
| C20 | Security and compliance |
| C21 | SQL |
| C22 | Excel and spreadsheets |
| C23 | Data modeling, warehouses, data pipelines and ETL |
| C24 | System or solution design |
| C25 | AI, LLMs, RAG, prompts and evals |
| C26 | AI agents |
| C27 | ML system design, ML on the cloud, data science depth |
| C28 | Practical coding (data work, parsing, calling an API) |
| C29 | Algorithm coding (LeetCode style) |
| C30 | Debugging code you did not write |
| C31 | Decomposing a vague problem |
| C32 | Troubleshooting a broken system or integration |
| C33 | Business case study (GTM, funnel, market, operations) |
| C34 | Take-home or build task (format and defense) |
| C35 | Online assessment or aptitude test |
| C36 | Teaching, training or an enablement session |
| C37 | Scope, project delivery, go-live, change management, escalation |
| C38 | Knowledge of the employer's product or domain |
| C39 | Funnel, pipeline and SaaS metrics, forecasting |
| C40 | CRM objects, admin, automation and data quality |
| C41 | GTM tooling: enrichment, signals, Clay, outbound, low-code automation |
| C42 | Partners and account growth |
| C43 | Values, culture fit and your questions for them |
| C44 | Dashboards and reporting to leaders |
| C45 | Data formats and file transfer (JSON, CSV, XML, EDI, SFTP) |

## Scores

- **Covered:** a site item answers this question at the depth it was asked. If the report names follow-ups, the item answers those too. If it names none, the item answers the opening question and at least the follow-ups that the job postings in `jd_depth.md` imply for this role group.
- **Shallow:** the topic is on the site, but not this angle, or not the follow-ups.
- **Missing:** no site item addresses it.

Special cases:
- A question about the employer's own product (C38) is scored against the site's method for learning a product (for example the subject `why`), unless the site covers that employer.
- A behavioral question is Covered when the site has a prompt on the same theme and a frame or sample answer for it.
- A row that reports only a format (an online test, a take-home) is scored on whether the site describes that format and how to prepare for it.

## Weight of each row

First-hand report, opened (1); first-hand report from a search snippet (1, marked); employer's own page (1); hiring-side scorecard or vendor list (0.5). Counts in research note 45 give raw rows and say where vendor rows are included.

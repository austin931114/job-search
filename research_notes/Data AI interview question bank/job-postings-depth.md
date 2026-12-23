# Saved data, analytics and AI job postings: what they require, and how deep interview prep should go

Scope: the 44 postings named in the brief, each read in full on 2026-12-23 from `career-data/jds/`, plus 21 more data, analytics, AI and software postings found in the same folder. The 21 extra postings are listed in their own table and kept out of the main counts. Counts come from reading each file; a keyword pass was used only as a cross-check. In the tables, "Required" means the posting lists it as required, minimum or "what you bring"; "Preferred" means preferred, nice to have, bonus or a plus; P after a posting number means preferred only; D means it appears only in the duties. Anything marked "judgment" is this researcher's reading, not a posting's words. Two saved files are not full copies: 057 (Bechtel) is a summary written when the posting was saved, and 034 (QTS) has shortened responsibilities. Pay and location are left out on purpose.

Depth scale used in sections 2 and 5 (judgment): awareness means you can define it and say when it is used; working means you can do it unaided in a timed exercise; deep means you can explain internals and trade-offs, debug it and design with it.

## 1. What does each posting require, prefer and signal about depth?

### Takeaway
SQL is the one skill almost every data posting asks for, usually with depth words (complex, advanced, window functions, CTEs, tuning). The AI engineering postings all ask for production LLM agents, and most add evaluation and guardrails; the AI business and enablement postings ask for low-code agent building, prompting, governance and value measurement, with no Python. Only 7 of the 44 postings print interview steps.

### Cited Findings

#### Analysts and data scientists (13)

| No. | Employer | Title | Family | Required | Preferred | Tools named | Years | Depth signals | Process printed |
|---|---|---|---|---|---|---|---|---|---|
| [020][j020] | Fairfax County | Statistical and Data Specialist II | Analyst, public sector | Data cleansing; statistical analysis; Power BI dashboards; data queries; metric development and grant reporting; explaining data to varied audiences | Power BI dashboards; public speaking; 2+ years with Excel, SPSS, Power BI, ArcGIS | Excel, SPSS, Power BI, ArcGIS, survey software | Bachelor's plus 2 | "statistical analysis and modeling"; data validation; data governance | "Panel Interview and may include exercise"; 12 supplemental questions on years per tool |
| [021][j021] | ClickHouse | Commercial Operations Analyst | Analyst, revenue operations | Salesforce (CPQ ideal); "Strong analytical skills and AI usage and comfort in spreadsheets"; process improvement; quote-to-cash familiarity | AWS, GCP or Azure marketplace operations | Salesforce, Salesforce CPQ | 3+ | Reporting on cycle time, touch count, SLA attainment, discount volumes, error and rework rates; UAT for CPQ | Asks applicants to include examples of processes improved or reporting built |
| [035][j035] | Recidiviz | Impact Analytics Data Analyst | Analyst, impact measurement | SQL on large datasets with "high proficiency writing efficient queries"; Python with pandas for statistics and charts; reasoning about data models | Forecasting or causal inference; turning research questions into analysis plans; public sector data | GCP, BigQuery, Looker, Jupyter, pandas | 2+ | "Build statistical models"; "experimental and quasi-experimental rollout analysis"; aggregated metrics framework | None |
| [041][j041] | Loudoun County | Data Analyst | Analyst, program evaluation | Statistics and program outcome evaluation; Excel and PowerPoint; Power BI or similar; SQL; cleaning and transforming data (listed as "ideal candidate") | Master's; Power BI for cleaning and transformation; electronic health records | Excel, PowerPoint, Power BI, SQL | Bachelor's plus 2 | Outcomes measurement, trend analysis, quality improvement projects | 2 supplemental questions (years; Power BI experience) |
| [042][j042] | Capital One | Associate, Data Scientist, US Card | Data scientist | Quantitative bachelor's only | AWS; command line; at least 1 year each of data analytics, Python/Scala/R, machine learning and SQL | Python, SQL, Databricks, PySpark | 0 (1 preferred) | Build ML models "from design through training, evaluation, validation, and implementation"; clustering, classification, sentiment analysis; open to time series and deep learning | None |
| [050][j050] | RVO Health (Optum Perks) | Data Analyst | Analyst, product and growth | "2+ years of advanced proficiency in SQL"; shaping data with SQL, dbt or LookML; a BI tool; a cloud warehouse | Python or R; semantic definitions in dbt, LookML or modular SQL; statistics; AI coding assistants | dbt, LookML, Tableau, Looker, Power BI, BigQuery, Snowflake, Redshift | 2+ | Semantic layers and "single source of truth" tables "for sustained reporting and agentic workflows"; on-site tests and experiments; LTV, retention, churn; decision engines | None |
| [068][j068] | Hilton | Analyst, Workforce Insights and Analytics | Analyst, HR | Excel with pivot tables and VLOOKUP; finding and explaining trends | Power BI or Tableau; SQL, Power Query, Alteryx; Oracle HCM; workforce metrics | Excel, Power BI, Tableau, Power Query, Alteryx, Oracle HCM, OTBI | 1 (internship or academic counts) | Headcount, hiring, turnover, workforce forecasting; data audits | None |
| [077][j077] | Socure | Data Scientist II, Client Analysis | Data scientist, customer-facing | "extensive" supervised and unsupervised ML; clean, performant Python; SQL; massive datasets; a cloud platform; data storytelling; explaining models to non-technical people | Identity and fraud experience (strongly preferred) | PySpark, pandas, NumPy, H2O, SHAP, Seaborn, Jupyter, Redshift, Snowflake, S3, Databricks, Spark, Arrow, EMR, Airflow, Tableau, Looker | 2+ | Backtesting, train/holdout/OOT analysis, threshold tuning, model and rule QA; explainability; "LLM/agentic workflows" | None (travel up to 30%) |
| [087][j087] | Affirm | Analyst (Risk and Analytics) | Analyst, fraud and risk | "Fluent in SQL and Python"; payment processing and risk basics; communication | Quantitative degree | SQL, Python | 1 to 2 in customer risk | Online experiments on conversion; "tiered cutoffs for proprietary fraud machine learning models"; funnel; success metrics and dashboards | None |
| [135][j135] | SentiLink | Fraud Intelligence Analyst, Insurance | Analyst, fraud | Fraud or risk analysis; judgment on ambiguous cases; learning velocity; writing | SQL or Python (strongly preferred) | SQL, Python | 2 to 3 | "Investigate and label fraud cases at scale"; quantify patterns and loss avoided | None |
| [157][j157] | PointClickCare | Database Analyst, Data Operations (SQL Server) | Analyst, database operations | "Advanced SQL in Microsoft SQL Server": set-based inserts, updates and deletes across related tables, transactions and error handling so a failed change rolls back, backups, before-and-after checks, batching; mapping screens to tables; explaining any script, including one from an AI tool | Healthcare data; data conversions; production support with on-call; Java, Git, Bash or PowerShell; AI tools for code | Microsoft SQL Server | Not stated | Careful production data changes; shared on-call rotation | None |
| [166][j166] | Testlio | Data Quality Analyst, Measurement Operations | Analyst, analytics QA (contract) | 2+ years QA, data validation or analytics operations; API testing; network traffic analysis; raw logs and session data; AI tools | None listed | Charles Proxy, Postman, browser dev tools | 2+ | Check events, parameters and payloads on web, mobile and connected TV; find gaps, duplicates, anomalies; reproducible bug reports | Application, recruiter interview, hiring manager interview, stakeholder interview, references, offer and background check; "typically takes 3-4 weeks" |
| [196][j196] | Best Friends Animal Society | National Operations Data Analyst | Analyst, operations data quality | Operational data analysis and KPIs; "advanced data analysis skills"; auditing data; root cause analysis | Snowflake, data quality assurance, Sigma or other charting software (strongly preferred) | Snowflake, Sigma | Not stated | "Develop predictive models and forecasting tools"; pre- and post-implementation analysis; drop-down value governance | None |

#### BI and analytics engineers (5)

| No. | Employer | Title | Family | Required | Preferred | Tools named | Years | Depth signals | Process printed |
|---|---|---|---|---|---|---|---|---|---|
| [051][j051] | Coinbase | Data Analytics Engineer | Analytics engineer | Production pipelines; SQL "for complex transformations and query optimization"; Python scripting; dbt or Airflow; Snowflake or Databricks; star and snowflake schemas; GitHub pull requests and CI/CD; documentation; responsible generative AI use | None listed separately | dbt, Airflow, Snowflake, Databricks, GitHub, Hex, Looker, Tableau | 1+ | "tested, and version-controlled Snowflake tables"; tests and monitoring checks | None; limit of 3 applications in 6 months |
| [055][j055] | Carrot | Business Intelligence Analytics Engineer | BI analytics engineer | "Intermediate-to-advanced SQL" with joins, CTEs and window/analytic functions; a BI tool; "Basic statistics proficiency: experiment design, hypothesis testing, statistical significance, probability, and distributions"; turning requests into technical work | dbt to transform, test and document; healthcare data; Git; data modeling strategy | SQL, dbt, Tableau, Looker, DOMO, Power BI | Not stated | Reusable SQL data models; self-service BI | Recruiter screen 30 min; hiring manager 45 min; cross-functional panel 45 min; performance task 60 min |
| [061][j061] | BaubleBar | Analytics Engineer | Analytics engineer | "Excellent SQL skills are the most important technical qualifications": joins, CTEs, aggregations, window functions, conditional logic, multi-step transforms, and reasoning about grain, cardinality, duplication and nulls; relational data and modeling; Git; a SQL warehouse | dbt; Snowflake, BigQuery, Redshift or Databricks; Power BI, Sigma, Tableau or Looker; Fivetran; Python, APIs, SFTP, semi-structured data | Fivetran, dbt, GitHub, Snowflake, Power BI (their stack); Snowflake Cortex AI | 2 to 4 | Staging, intermediate, dimensional, fact and reporting layers; semantic context for "AI-powered analytics"; consistent metric definitions | None |
| [066][j066] | Woolpert | Business Intelligence Developer | BI developer | SQL and stored procedures, written and tuned; Power BI with DAX (complex measures, calculated columns, time intelligence, RLS, tuning), M code, semantic models, star schema; Power BI service (workspaces, deployment pipelines, RLS, refresh); querying Snowflake; ETL/ELT concepts; financial reporting (GL, budgeting, forecasting, project profitability); Excel | 5 years; Master's; Python or R; CI/CD with Azure DevOps; Microsoft Fabric; Azure Data Factory, Key Vault, Functions; lineage and master data management; APIs; a Power BI or Azure data certification | Power BI, DAX, Power Query, Snowflake, Fabric, Azure DevOps, Azure Data Factory, Tableau | 3+ (5 preferred) | "Strong working proficiency in DAX"; "Owns the semantic layer" | None |
| [078][j078] | Onebrief | Business Intelligence Analyst | BI analyst | SQL with joins, aggregations, window functions and CTEs, plus "reading, debugging, and optimizing queries written by others"; catching duplicates, schema drift, broken joins, conflicting metric definitions; SaaS metrics (ARR, retention, unit economics); reconciling to financial reports; AI assistants for SQL, checked against the data | PostgreSQL, Snowflake or BigQuery; Looker, Tableau or Power BI; finance modeling; charts made with LLMs; defense background or clearance eligibility | Claude, ChatGPT, PostgreSQL, Snowflake, BigQuery, Looker, Tableau, Power BI | 2+ | Company-wide metrics catalog and lineage map; pricing and packaging analytics; cohort profitability; closing instrumentation gaps | None |

#### Data engineers (8)

| No. | Employer | Title | Family | Required | Preferred | Tools named | Years | Depth signals | Process printed |
|---|---|---|---|---|---|---|---|---|---|
| [005][j005] | Comcast (FreeWheel) | Data Engineer 2 | Data engineer, streaming | Java, Scala or Python; streaming pipelines, familiar with Kinesis/Kafka and Spark/Flink; "Solid SQL skills with experience in writing complex queries, stored procedures, and optimizing database performance"; MySQL, PostgreSQL, warehouse, data modeling, ETL | Not separated | Kinesis, Kafka, Spark, Flink, MySQL, PostgreSQL, Kubernetes, Teradata, Databricks, MinIO, S3, Redshift | 1 to 2+ (Workday field says 2 to 5) | "billions of ad events daily"; real-time and batch; lineage; nights and weekends as needed | None |
| [084][j084] | Bold Orange | Snowflake Data Engineer | Data engineer, consulting, with GenAI | 1+ year Snowflake with modeling and production pipelines; strong SQL (write, debug, optimize); strong Python; dbt; a cloud; Kimball or Data Vault; CI/CD; "at least one RAG or GenAI solution"; multi-source integration; user stories and test cases; client communication; SnowPro Core "within 90 days of hire" | SnowPro Advanced; MarTech platforms; Fivetran, Matillion, Kafka, Spark, ADF, Informatica; Airflow or Dagster; Databricks, BigQuery, Redshift; Streamlit and React; a BI tool | Snowflake (Snowpipe, Streams and Tasks, Cortex Search, Cortex AI functions, Streamlit), dbt, Salesforce, Adobe, HubSpot | 3+ | RBAC, performance and cost tuning; chunking strategy, embeddings and "retrieval quality evaluation" | "AI is not invited to Bold Orange interviews" |
| [086][j086] | Navy Federal Credit Union | Technology Product Analyst | Data engineer, data governance | Python and SQL; a cloud data lake or warehouse; pipelines, APIs, Git, automated testing, CI/CD; data quality or observability; governance and security; gathering requirements | Azure or Databricks; Ataccama; Alation, Unity Catalog or Collibra; Java or Scala; Erwin or Hackolade | Azure, Databricks, Ataccama, Alation, Unity Catalog, Collibra | 5 to 8 | Metadata, lineage, data quality controls; production support | None |
| [102][j102] | Elliott Davis | Associate Data Engineer | Data engineer, entry, consulting | "Solid SQL: joins, aggregations, window functions, and queries you can explain line by line"; Python for data; relational databases and basic modeling; Git | Snowflake, Databricks, Fabric, Azure, AWS or Oracle Cloud; dbt, ADF or Airflow; ERP data; a BI tool; SnowPro Core or Databricks associate certification; AI coding tools; "A GitHub repository, portfolio, or project you can walk us through" | Snowflake, Databricks, Fabric, dbt, ADF, Airflow, NetSuite, Dynamics, SAP, Power BI, Tableau | 0 to 2 | Dimensional models; data quality checks reconciled to source; failed loads | None (portfolio walk-through implied) |
| [106][j106] | EverCommerce (EverHealth) | Data Engineer (Level III) | Data engineer, mid to senior | SQL tuning on large datasets and migrations; production ETL/ELT; a language such as Python; a warehouse (Redshift, Snowflake, Databricks); star schema, normalization and denormalization; data quality and testing; "Experience with Agentic Engineering principles" | Healthcare formats (HL7, FHIR, claims); dbt; AWS; Kafka, Kinesis or Spark Streaming; lineage and catalog tools; containers and CI/CD | Claude Code, AgentCore, AWS Glue, MariaDB, React, REST and GraphQL, MCP servers | 5 to 7 | Spec-first, agent-assisted pipelines; APIs, webhooks or MCP servers exposing data to "AI agents"; HIPAA | None |
| [159][j159] | Boomi | Data Engineer I | Data engineer | "Very strong SQL" and working Python; a cloud warehouse (ideally Snowflake) and dbt; Git, CI/CD and an orchestrator such as Airflow | AWS, Terraform, Rivery, Boomi; AI and LLM tools in engineering work | Airflow, Snowflake, dbt, AWS, Rivery, Boomi, Python, Terraform | 1 to 2 | dbt models tuned "for performance and cost"; root-cause fixes | None |
| [160][j160] | Infinitive | Consultant, Data Engineer | Data engineer, Databricks, client site | Databricks; Python; Spark and PySpark (DataFrames, Spark SQL); "Strong SQL, including joins, window functions, CTEs and aggregations"; incremental loads, slowly changing dimensions, dimensional modeling, data quality checks; a cloud | Databricks Data Engineer Associate; Delta MERGE and time travel; Lakeflow Declarative Pipelines; Unity Catalog, dbt, Airflow, ADF; Terraform, GitHub Actions, Azure DevOps | Databricks, Delta Lake, Databricks Workflows, Unity Catalog, S3, ADLS | 1 to 3 | Bronze, silver and gold layers; Spark tuning by partitioning, file sizing and cluster setup; walking clients through your work | None |
| [173][j173] | Infinitive | Data Engineer (Temporal and Apache Kafka required) | Data engineer, event streaming | Temporal or Cadence (workflows, activities, retries, signals, queries); "Deep expertise with Apache Kafka" (partitioning, consumer groups, offsets, topic design); Avro, Protobuf or JSON Schema with schema evolution, compatibility modes and a schema registry; contract tests (Great Expectations, Pandera, Pydantic, dbt tests); Python with unit and integration tests; PySpark; advanced SQL, dimensional modeling, query tuning | Go or Java | Kafka, Kafka Connect, Schema Registry, Temporal, Spark, Snowflake, BigQuery, Databricks, Redshift | 4+ | Saga pattern; data drift detection; data contracts | None |

#### Applied and agentic AI engineers (7)

| No. | Employer | Title | Family | Required | Preferred | Tools named | Years | Depth signals | Process printed |
|---|---|---|---|---|---|---|---|---|---|
| [002][j002] | Micron | AI Product Engineer | AI product engineer (builder and product owner) | Product, analysis, data science, software or data engineering background; "Hands-on experience building and deploying LLM/GenAI applications, with strong Python, SQL, and data manipulation skills"; testing, version control, API design; backlog and systems thinking | Product owner, data scientist or data engineer background; MLOps or LLMOps and production AI; Snowflake/Cortex and vector databases; multi-agent systems | LLM APIs, Snowflake Cortex, vector databases | 3+ (Master's or equivalent) | Prompt and context engineering "and evaluation"; function/tool calling and structured outputs; testing agents; adoption and change management | None |
| [047][j047] | Optum | Associate AI/ML Engineer | Applied AI engineer, full stack | Java, Spring Boot, REST, Kafka; Python with PyTorch or TensorFlow; React, Angular, TypeScript or Node; GenAI, LLM and RAG (academic projects count); a cloud, preferably Azure; Snowflake, SQL or big data | Healthcare or regulated industry; chatbots, recommendation systems, automation | Python, Java, Spring Boot, Kafka, PyTorch, TensorFlow, React, PostgreSQL, MongoDB, Oracle, Snowflake, Azure | 2+ overall, 1+ for several items | "production-grade GenAI, Agentic AI, LLM, and RAG-based solutions"; AI governance standards; CI/CD | None |
| [057][j057] | Bechtel | AI Engineer | Applied AI engineer (posting requires US citizenship) | Python and ML libraries; LangChain, LangGraph or Microsoft Agent Framework; transformers, embeddings, RAG, agent orchestration; statistics and model evaluation (precision, recall, ROC-AUC, faithfulness, answer relevance); data structures and algorithms; SQL or NoSQL; Databricks (Delta, Spark, MLflow); Azure and Microsoft Foundry; Git, tests, APIs (from the saved summary) | Prototype to production; MLOps CI/CD; MLflow or Ragas evaluation; Databricks Jobs or Unity Catalog; knowledge graphs | LangChain, LangGraph, Microsoft Agent Framework, Databricks, MLflow, Ragas, Azure, Microsoft Foundry | 1 to 2 | Named evaluation metrics for both classic ML and RAG | Screening questions only |
| [062][j062] | BJAK | Applied AI Engineer | Agentic AI engineer | Building AI agents, LLM apps, RAG systems, automation, copilots; Python, TypeScript or JavaScript; judgment on what to automate; ship, test quality, improve reliability | Fintech, KYC, fraud, CRM or operations automation | LLMs, retrieval, tool calling | Not stated | "evaluations, guardrails"; design around "accuracy, hallucination risk, latency, cost, security, compliance and user trust" | 1. Online assessment or practical task; 2. Technical interview; 3. CEO or final round; offer aimed within 1 week |
| [076][j076] | BJAK | Applied AI Engineer, AI Finance Agent | Agentic AI engineer | Python and backend systems; LLM APIs, agents, RAG, workflow automation; connecting AI to product, data and operations; judgment on AI versus rules or human review; "Understands evaluation, accuracy, latency, cost, privacy and failure modes" | Fintech, insurance, support or CRM automation | LLM APIs, documents, knowledge bases | Not stated | "evaluation, monitoring and fallback flows"; guardrails | Same three steps as 062 |
| [082][j082] | Sovos | AI Growth Engineer | Agentic AI engineer, internal tools | TypeScript/Node or Python; SQL; "built and shipped LLM-based applications or agents used by real users, with experience in tool use, retrieval, evaluation and guardrails"; an AI coding agent daily, backed by tests and human review; REST, webhooks and files with auth and error handling | French; e-invoicing formats; MCP servers; GCP, Kubernetes, GitHub Actions; AI governance, model risk, data privacy | Claude Code, MCP, REST, webhooks, GCP, Kubernetes, GitHub Actions | Not stated | Diagnostic agents over logs and invoice payloads; "agents and MCP servers on top of Sovos APIs"; adoption and time saved per tool; approved models, data classification, least privilege, human review | 1. Pre-employment assessment (the file notes Criteria Corp); 2. Video interview; 3. Recruiter; 4. Live interviews |
| [136][j136] | Lendistry | AI Agentic Engineer | Agentic AI engineer, experienced | 4+ years software with 2+ years shipping LLM apps in production; "Expert-level Python"; tool calling and structured outputs with a major provider; RAG and agentic workflows in production; fine-tuning with rigorous evaluation; LLM security (prompt injection, data exfiltration, output filtering) and PII handling | Regulated industry; fine-tuning open-weight models; document and OCR models; NER, classification, semantic similarity; mentoring | Bedrock, Claude, GPT, Gemini, LLaMA; LoRA, QLoRA; LangChain/LangGraph, LlamaIndex, DSPy, Hugging Face; Qdrant, Pinecone, Weaviate, OpenSearch, pgvector; LayoutLM, Donut, Nougat, Textract, Tesseract; Docker, vLLM, TGI, Ollama; Pydantic | 4+ | Golden sets, LLM-as-judge, cost and latency monitoring; "model-tier routing, caching, and token budgeting"; confidence scoring and audit trails; human-in-the-loop | None |

#### AI business analysts and enablement (5)

| No. | Employer | Title | Family | Required | Preferred | Tools named | Years | Depth signals | Process printed |
|---|---|---|---|---|---|---|---|---|---|
| [034][j034] | QTS Data Centers | Enterprise AI Enablement Engineer II | AI enablement (Microsoft low-code) | 2+ years with AI, automation or low-code; strong Microsoft 365 Copilot; working Copilot Studio (instructions, knowledge sources, actions, orchestration, authentication, channels, agent workflows); Power Platform and Power Automate (connectors, environments, solutions, testing, deployment, ALM); discovery; workshops; security, privacy, responsible AI, governance | Scaling M365 Copilot; Power Platform administration (DLP policies, managed environments, licensing); APIs, Microsoft Graph, Azure OpenAI, SharePoint, Dataverse; adoption measures; Microsoft certifications | M365 Copilot, Copilot Studio, Power Platform, Power Automate, Azure OpenAI, Dataverse | 5+ | Prompt coaching programs; reviews for DLP, responsible AI and "human oversight" | None |
| [053][j053] | Leidos | Growth Operations Analyst | AI-enabled operations analyst | "Advance proficiency in ChatGPT, Claude, Excel, PowerPoint, and business systems"; analysis and communication | Generative AI, AI agents, workflow automation; Power BI, Power Automate, APIs; CRM (WinIT, Salesforce, Deltek) | ChatGPT, Claude, Microsoft Copilot, Excel, Power BI, Power Automate, Salesforce | 4 to 8 (or Master's and 2 to 6) | Pipeline, bookings and forecast analysis; automated reporting; responsible AI adoption | None |
| [063][j063] | ELLKAY | ePMO AI Business Analyst | AI business analyst (no-code) | Building and troubleshooting no-code or low-code workflows; requirements, process maps, KPIs and dashboards; understanding of generative AI | Advanced Asana (AI Studio, AI Teammates); Power BI, Excel; prompting, workflow orchestration, human review; Lean or Six Sigma; PMP or PMI-PBA | Asana AI Studio, AI Teammates, Power BI, Excel | 3 to 5 | Baselines and success criteria; time saved, throughput, cost avoided; validation rules; access controls | None |
| [065][j065] | NICE | AI Interactions Engineer, CX | Conversational AI designer and builder | 3+ years conversational or UX design; 2+ years with AI agents; NLU and NLP concepts; multimodal user experiences | CCaaS, ACD/IVR; prompt engineering; LLM conversational design; consulting | CCaaS, ACD, IVR (no product names) | 3+ | Intents, journeys, personas; "writing and optimizing prompts that shape agent behavior" | None |
| [070][j070] | Kin Insurance | Revenue Operations Analyst, AI Agents | AI agent operations analyst | Root cause on business problems; "Basic SQL" and Looker or Databricks reporting (or learn fast); written summaries | SQL with joins and aggregations; conversational or voice AI QA "including evals"; Regal, HubSpot, Bland | SQL, Looker, Databricks, HubSpot, Regal, Bland | 0 to 2 | QA across agents; agent health dashboards; "A/B tests of models, prompts, or workflows, with clean test and control environments" | Interviews with recruiters, hiring managers and team members; "Skills assessment relevant to the position, if applicable" |

#### Software engineers (6)

| No. | Employer | Title | Family | Required | Preferred | Tools named | Years | Depth signals | Process printed |
|---|---|---|---|---|---|---|---|---|---|
| [044][j044] | Twilio | Software Engineer (L2), AI/ML platform | Software engineer, ML platform | Production services; ML concepts (training versus inference, evaluation metrics); Python or Java, and SQL; "system design, testing, version control, code reviews"; AWS storage (S3, DynamoDB, Aurora PostgreSQL); MLOps exposure (MLflow, SageMaker, Airflow); Docker, Kubernetes, Argo CD; data modeling; Spark/EMR or Kafka exposure | LLM gateways; "evaluation harnesses (offline and online, including LLM-as-judge)"; model serving (vLLM, TGI, SageMaker); fine-tuning, RAG, vector stores; Metaflow, Kubeflow, LangChain/LangGraph, Galileo; Flink, Kafka Streams; Iceberg, Parquet, Athena, Trino | As listed in the two columns before | 4+ | Explain the reasons behind system design choices; "SLAs, on-call, incident response"; blameless post-mortems | Says AI is used in hiring; no steps |
| [049][j049] | Evio | Associate AI Software Engineer | Software engineer, early career, AI tools | Hands-on Python; "SQL queries with joins and filters" and checking results; HTTP, REST, JSON, Git, automated tests; explaining choices | AWS; GitHub Actions, Terraform, TypeScript, React, identity and access; building or testing an AI-enabled app; reviewing AI-written code | AWS Lambda, API Gateway, S3, Redshift, PostgreSQL, GitHub, Terraform, Codex | Early career (no number) | "Test AI-assisted workflows against known answers"; verify responses "include only approved data fields"; test allowed and denied access; synthetic non-PHI test data | None |
| [096][j096] | Lumen | Software Engineer II, AI-Native Development | Software engineer, entry | "Strong computer science fundamentals, including programming, data structures, algorithms, and problem-solving"; Python, Java, JavaScript or TypeScript; AI coding tools or interest | Copilot, Claude Code, Cursor; full-stack MVPs; GenAI, LLMs, prompt engineering, RAG, agents; a cloud; Agile | GitHub Copilot, Claude Code, Cursor | 0 to 2 | Rapid prototyping with AI tools | None |
| [154][j154] | Appian | Software Engineer II, Customer Networking | Software engineer, infrastructure | Production backend or infrastructure systems; basic Kubernetes and containers; networking basics (TCP/IP); Go or Python; AI tools; changing live systems "with staged rollouts and a way back"; design notes and runbooks | IPsec/IKE or BGP; Kubernetes controllers or operators; AWS networking; Terraform or Crossplane; Linux; Prometheus and Grafana | Kubernetes, Crossplane, Pulumi, Terraform, IPsec, BGP, iptables/nftables | Not stated | "read a packet capture"; on-call; SLOs; design reviews | None |
| [186][j186] | Evio | Software Engineer (AWS / Python) | Software engineer, backend data | Python, SQL, stored procedures, Lambda, APIs, Glue; "Advanced working SQL" with views, stored procedures and triggers on Redshift, Aurora or PostgreSQL; healthcare claims data (HL7, medical, Rx claims) required | None listed separately | Lambda, API Gateway, Glue, Step Functions, Kinesis, S3, Redshift, RDS, Aurora, PostgreSQL, MySQL | 5+ with technical leadership | Caching, partitioning, batching; HIPAA; infrastructure as code and CI/CD | None |
| [191][j191] | Axiom Cloud | Software Engineer | Software engineer, cloud platform and IoT | Software design across object-oriented and functional styles; full-stack ownership. Skills list: GCP or AWS networking (VPC, HA VPN, NAT, BGP), GKE or EKS, Terraform, GitHub Actions, OIDC/SAML and IAM, security, Python, Databricks with Delta Lake and Unity Catalog, tuning queries and pipelines "against billion-row datasets", agentic AI, prompt engineering and RAG, React | The whole list is called "a general guide" | GCP, AWS, GKE, EKS, Terraform, GitHub Actions, Okta, Databricks, LangChain, Hugging Face, React | 3+ | "Build and orchestrate AI Agents"; root cause across distributed systems | None |

#### Other postings found in the folder (21, kept out of the main counts)

| No. | Employer and title | Family | Key skills named (required and preferred together) | Process printed |
|---|---|---|---|---|
| [043][j043] | Coinbase, Software Engineer (VM Platform) | Software engineer, security with LLM agents | 3+ years security engineering; Go or Python in production; LLMs with prompt engineering, LangGraph or LangChain, output parsing, evaluation; CVE, CVSS, EPSS; Snowflake and Looker reporting | None; 3 applications per 6 months |
| [165][j165] | Equinix, Senior Associate Engineer, Product Software | Software engineer, identity platform | 2+ years; infrastructure as code, CI/CD, observability; Kubernetes and AWS; AI coding tools with validation; nice: Go, OpenFGA, Kafka or RabbitMQ, OAuth 2.0 | "We use artificial intelligence in our hiring process." |
| [118][j118] | AWS, Associate Delivery Consultant, AI/ML | Cloud and AI consultant | One programming language; cloud architecture; preferred: large-scale analytics and warehousing, AWS services, data or ML pipelines, SQL, PostgreSQL, DynamoDB, Hadoop | None |
| [039][j039] | Verisign, Site Reliability Engineer, AI Platform | SRE for an AI platform | Linux; Kubernetes; Ansible required; CI/CD; networking and access controls; preferred Python or Bash, monitoring | None |
| [158][j158] | Deepgram, People AI Operations Specialist | AI enablement builder | 1 to 3 years; Python and SQL; REST, webhooks, JSON; LLM building with prompt design, tool calling, MCP or agent frameworks; Zapier, Workato or n8n; dashboards; human-in-the-loop controls | Interviews include walking through "a workflow you built and where you drew the line between AI and your own judgment" |
| [064][j064] | vCluster Labs, People Engineer (AI Engineer for HR) | AI enablement builder | 2+ years building automations; LLM workflows with prompt and agent design, tool use, evaluation; production Python or TypeScript; APIs, webhooks, serverless; dashboards and forecasts (attrition risk, time to fill); bonus Claude skills and MCP | None |
| [149][j149] | RFA, Automation Engineer | IT automation with AI | 3 to 5 years at a managed services provider; PowerShell or Python; Azure, Intune; RMM tools; SOAR playbooks; RPA (Rewst, Power Automate, Logic Apps, n8n); AI tools and prompting; responsible AI; Excel, SQL, Power BI or Looker; nice: Copilot Studio, tool calling, RAG, MCP | None |
| [093][j093] | Adaption, GTM Engineer | GTM engineer | 2 to 5+ years; GTM data stack (enrichment, scoring, routing) in production; Clay; SQL plus Python or TypeScript; APIs, webhooks, Postgres or Supabase; data modeling; Claude Code, agents and MCP servers daily; experiments | None |
| [178][j178] | Lattice, GTM Engineer (Temporary) | GTM engineer, AI workflows | 4 to 7 years revenue operations or GTM systems; Salesforce; APIs, SQL, Python or workflow tools; AI tools; roadmap and project management; preferred Looker, Tableau, Hex or Sigma | None |
| [156][j156] | Telnyx, Forward Deployed Engineer, GTM (RevOps) | Agentic AI engineer, GTM | 3+ years backend Python "with strong SQL"; multi-step agents "that call tools and manage state"; Docker, Kubernetes, CI/CD; third-party APIs (auth, rate limits, retries); evaluation, observability and guardrails; A/B tests, prompt and model comparisons; bonus MCP | None |
| [058][j058] | Clipboard, Sales Operations Analyst | Analyst, sales operations with AI agents | Evidence of building; writing specs and prompts for AI agents and checking their output; SQL and Python "strong pluses"; Salesforce flows and SOQL | 1. Application review; 2. About 2-hour take-home within 48 hours, AI tools encouraged; 3. 30-minute technical walk-through with a small live change; 4. 30-minute manager interview; 5. Possible executive talk, references, offer |
| [201][j201] | Roo, Revenue Operations Analyst | Analyst, revenue operations | Strong SQL and spreadsheets; a BI tool; CRM administration; cohort analysis "including knowing when recent cohorts are too new to read"; tests "with the holdout defined before launch"; forecasting | None |
| [175][j175] | Shift5, Revenue Operations Specialist | Analyst, revenue operations | 3+ years; Salesforce administration; Tableau dashboards and data models; federal sales tools | None |
| [133][j133] | Zillow, Applications Analyst, Incentive Planning | Analyst, finance systems | Anaplan model building required; SQL or Python a plus; Databricks and Salesforce pipelines; SOX testing | None |
| [060][j060] | YipitData, Solutions Engineering Analyst | Analyst, client-facing data validation | 1 to 4 years; client-facing data analysis; troubleshooting data quality | None |
| [045][j045] | Freestar, Data Support Engineer | Analyst, data support | "Advanced SQL, ideally in BigQuery, including window functions, deduplication, join grain and fan-out, and cost-aware querying of partitioned tables"; intermediate to advanced Python (read Airflow DAGs); a BI tool; APIs; Claude Code with checking | None |
| [089][j089] | ECRS, Implementation Database Specialist | Analyst, data onboarding | Advanced Excel; data set management through APIs | None |
| [088][j088] | American Forests, Data Systems Administrator | Analyst, data systems | 3+ years; Airtable; another database or CRM; SQL and relational modeling; integration tools; AI with human review; nice: Databricks, Python, LLM APIs | None |
| [148][j148] | Acquia, Cloud Financial Analyst (FinOps) | Analyst, FinOps | 3 to 4 years; accruals and cost allocation; Excel and Google Sheets; cloud cost concepts; CloudZero, Cost Explorer, Domo; SQL a plus | None |
| [003][j003] | Vantage Data Centers, Data Infrastructure and Systems Specialist | Data engineer, database operations | 3 to 6 years; PostgreSQL or SQL Server; intermediate to advanced SQL; Excel; Python and Bash, Go or Java; GitHub, Azure DevOps, Azure Data Lake, Liquibase | None |
| [108][j108] | Hambleton Handyman, Business Operations Analyst | Analyst, small business | 3+ years data or BI; AI assistants to write and debug SQL, with checking | None |

Forward deployed engineer postings at ElevenLabs (079), Vultr (100), ArmorCode (140) and Chooch (146) were not included; they belong to the solutions family, which has its own guide.

### Inferences
- Judgment: the applied AI postings agree on concepts (production agents, retrieval, evaluation, guardrails) and differ mainly in stack, so concept depth pays off more than any one framework.
- Judgment: the analyst postings vary the most. Public sector ones (020, 041) lean on Power BI, Excel, SPSS and program evaluation; fintech and fraud ones (077, 087, 135) lean on SQL, Python, models and experiments; the product one (050) leans on dbt, semantic layers, experiments and unit economics.
- Judgment: some analyst titles hide engineering work. 157 is careful SQL Server changes to production data, 166 is API and event testing, 196 is data governance plus forecasting. Prep should follow the duties, not the title.
- Judgment: using AI tools, with a check on their output, is now a stated requirement across families (for example 078, 082, 136, 157, 159, 102, 106), so an interviewer may ask how you verify AI-written SQL or code.

### Gaps
- 057 (Bechtel) is a saved summary, so its exact wording is unknown; 034 (QTS) responsibilities were shortened when saved.
- 062, 076 and 082 give no years; 055, 157 and 196 give none either.
- 021, 166 and 196 do not mention SQL at all; whether their interviews test it is unknown.

## 2. How often does each skill appear in each role family, and at what depth?

### Takeaway
SQL is named by 9 of 13 analyst postings and by every BI and data engineer posting, always with depth words in the last two groups. Python is optional for analysts (required in 3 of 13) but universal for engineers. dbt, Snowflake and Airflow cluster in BI and data engineering; Spark and Kafka cluster in data engineering; agents, retrieval and evaluation define the applied AI group; the AI business group names prompting, low-code tools, governance and measurement, and no posting in it names Python.

### Cited Findings
Counts are postings that name the skill anywhere (required, preferred or duties). "Which" lists posting numbers; P means preferred only. Tools offered as one choice in an "or" list are counted, which inflates tool counts. The depth column is judgment.

#### Analysts and data scientists (13 postings: 020, 021, 035, 041, 042, 050, 068, 077, 087, 135, 157, 166, 196)

| Skill | Postings | Out of | Which | Implied depth (judgment) |
|---|---|---|---|---|
| SQL, any mention | 9 | 13 | 035, 041, 042P, 050, 068P, 077, 087, 135P, 157 | Working to deep |
| SQL required, not only preferred | 6 | 13 | 035, 041, 050, 077, 087, 157 | |
| SQL with "advanced", "high proficiency" or "fluent" | 4 | 13 | 035, 050, 087, 157 | Deep |
| Data cleaning, quality checks, validation, audits | 9 | 13 | 020, 021, 041, 050, 068, 077, 157, 166, 196 | Working; often the main duty |
| Defining and reporting metrics or KPIs | 9 | 13 | 020, 021, 035, 041, 050, 068, 087, 135, 196 | Working |
| Named product metrics (LTV, churn, retention, conversion, funnel, unit economics) | 2 | 13 | 050, 087 | Working |
| Dashboards | 8 | 13 | 020, 035, 041, 050, 068, 077, 087, 196 | Working |
| Any BI tool named | 7 | 13 | 020, 035, 041, 050, 068, 077, 196 | Working in one tool |
| Power BI | 4 | 13 | 020, 041, 050, 068P | Working |
| Tableau | 3 | 13 | 050, 068P, 077 | Awareness to working |
| Looker | 3 | 13 | 035, 050, 077 | Awareness to working |
| Python | 6 | 13 | 035, 042P, 050P, 077, 087, 135P | Working; required in 3 (035, 077, 087) |
| pandas named | 2 | 13 | 035, 077 | Working |
| Statistics or statistical modeling | 5 | 13 | 020, 035, 041, 042, 050P | Working |
| Experiments (A/B, online, quasi-experimental) | 3 | 13 | 035, 050, 087 | Working |
| Forecasting, causal inference, pre/post analysis | 3 | 13 | 035P, 068P, 196 | Awareness to working |
| Machine learning models (build, or set cutoffs) | 3 | 13 | 042, 077, 087 | Working; deep for 042 and 077 |
| Model evaluation (validation, backtesting, holdout, thresholds) | 2 | 13 | 042, 077 | Working |
| Excel or spreadsheets | 4 | 13 | 020, 021, 041, 068 | Working (pivot tables and VLOOKUP named in 068) |
| Cloud warehouse (Snowflake, BigQuery, Redshift) | 4 | 13 | 035P, 050, 077, 196P | Awareness to working |
| Spark or Databricks | 2 | 13 | 042, 077 | Awareness to working |
| dbt, LookML or semantic layer | 1 | 13 | 050 | Working for 050 |
| Reasoning about data models or schemas | 3 | 13 | 035, 050, 157 | Working |
| Using AI tools at work | 4 | 13 | 021, 050P, 157, 166 | Working, with checking |
| Git | 2 | 13 | 077, 157P | Awareness |
| APIs or network traffic testing | 2 | 13 | 077, 166 | Working for 166 |
| Fraud and risk domain | 3 | 13 | 077, 087, 135 | Working |
| On-call | 1 | 13 | 157 | |

#### BI and analytics engineers (5 postings: 051, 055, 061, 066, 078)

| Skill | Postings | Out of | Which | Implied depth (judgment) |
|---|---|---|---|---|
| SQL with complex, advanced, excellent or tuning wording | 5 | 5 | all | Deep |
| Window functions named | 3 | 5 | 055, 061, 078 | Deep |
| CTEs named | 3 | 5 | 055, 061, 078 | Deep |
| Optimizing, tuning or debugging SQL | 3 | 5 | 051, 066, 078 | Deep |
| Data modeling, any | 5 | 5 | all (055 as duty and preferred) | Deep |
| Star schema or dimensional modeling named | 3 | 5 | 051, 061, 066 | Deep |
| Semantic layer or semantic models | 3 | 5 | 061, 066, 078 | Working to deep |
| Consistent metric definitions or metrics catalog | 2 | 5 | 061, 078 | Working |
| Data quality tests and documentation | 5 | 5 | all | Working to deep |
| dbt | 3 | 5 | 051 (dbt or Airflow), 055P, 061 | Working |
| Airflow | 1 | 5 | 051 | Awareness to working |
| Snowflake | 4 | 5 | 051, 061, 066, 078P | Working |
| Databricks | 3 | 5 | 051, 061, 066P | Awareness |
| Power BI | 4 | 5 | 055, 061, 066, 078P | Working; deep for 066 (DAX, RLS, semantic models) |
| Tableau | 5 | 5 | all, always as one option | Working in one tool |
| Looker | 4 | 5 | 051, 055, 061, 078P | Working in one tool |
| Git | 4 | 5 | 051, 055P, 061, 066P | Working |
| CI/CD | 2 | 5 | 051, 066P | Awareness |
| Python | 3 | 5 | 051, 061P, 066P | Working for scripts |
| Statistics and experiment design | 1 | 5 | 055 | Working at a basic level |
| Business or finance metrics (ARR, retention, unit economics, GL, budgets) | 2 | 5 | 066, 078 | Working |
| AI use (Cortex AI context, AI for SQL, responsible GenAI) | 3 | 5 | 051, 061, 078 | Working |
| Excel | 1 | 5 | 066 | Awareness |

#### Data engineers (8 postings: 005, 084, 086, 102, 106, 159, 160, 173)

| Skill | Postings | Out of | Which | Implied depth (judgment) |
|---|---|---|---|---|
| SQL | 8 | 8 | all | Deep |
| SQL with strong, complex, advanced or tuning wording | 7 | 8 | all but 086 | Deep |
| Window functions named | 2 | 8 | 102, 160 | Deep |
| Python | 8 | 8 | all (005 and 106 as one choice of several) | Working to deep |
| Java, Scala or Go | 5 | 8 | 005, 084P, 086P, 106, 173P | Awareness |
| Data quality checks and testing | 8 | 8 | all | Deep |
| Data modeling, any | 7 | 8 | all but 159 | Deep |
| Dimensional, Kimball or Data Vault named | 5 | 8 | 084, 102, 106, 160, 173 | Deep |
| Slowly changing dimensions and incremental loads | 1 | 8 | 160 | Working |
| dbt | 6 | 8 | 084, 102P, 106P, 159, 160P, 173 (dbt tests as one example) | Working; required in 2 (084, 159) |
| Airflow | 4 | 8 | 084P, 102P, 159, 160P | Working; required in 1 |
| Other orchestration (Temporal, Databricks Workflows, AWS Glue, Dagster) | 4 | 8 | 173, 160, 106P, 084P | Deep for Temporal in 173; awareness otherwise |
| Snowflake | 5 | 8 | 084, 102P, 106, 159, 173 | Working; deep for 084 |
| Databricks | 7 | 8 | 005, 084P, 086P, 102P, 106, 160, 173 | Working; deep for 160 |
| Spark or PySpark | 5 | 8 | 005, 084P, 106P, 160, 173 | Working; required in 3 (005, 160, 173) |
| Kafka, Kinesis or Flink streaming | 4 | 8 | 005, 084P, 106P, 173 | Working; deep for 173; required in 2 (005, 173) |
| Schema registry, Avro, Protobuf, data contracts | 1 | 8 | 173 | Deep for 173 |
| AWS named | 7 | 8 | all but 086 | Working |
| Azure named | 4 | 8 | 084, 086, 102P, 160 | Awareness |
| CI/CD | 6 | 8 | 084, 086, 106P, 159, 160P, 173 | Working |
| Git | 4 | 8 | 086, 102, 159, 160 | Working |
| Building or ingesting from APIs | 6 | 8 | 005, 084, 086, 102, 106, 160 | Working |
| Lineage, catalog, governance | 4 | 8 | 005, 086, 106, 160P | Awareness to working |
| GenAI or RAG building | 1 | 8 | 084 | Working for 084 |
| AI coding tools or "agentic engineering" | 3 | 8 | 102P, 106, 159P | Working |
| MCP servers | 1 | 8 | 106 | Awareness |
| BI tools | 2 | 8 | 084P, 102P | Awareness |
| Certification asked | 3 | 8 | 084 (within 90 days), 102P, 160P | |
| Client-facing consulting | 3 | 8 | 084, 102, 160 | |

#### Applied and agentic AI engineers (7 postings: 002, 047, 057, 062, 076, 082, 136)

| Skill | Postings | Out of | Which | Implied depth (judgment) |
|---|---|---|---|---|
| Python | 7 | 7 | all (062 as one choice) | Deep, production code |
| Building LLM applications | 7 | 7 | all | Deep |
| Production wording (deploy, production-grade, productionize) | 7 | 7 | all | Deep |
| Agents | 7 | 7 | all (002 adds multi-agent as preferred) | Deep |
| Software basics (tests, version control, APIs, CI/CD) | 7 | 7 | all | Working to deep |
| RAG or retrieval | 6 | 7 | 047, 057, 062, 076, 082, 136 | Working to deep |
| Evaluating AI output | 6 | 7 | 002, 057, 062, 076, 082, 136 | Deep |
| Named eval methods (precision, recall, ROC-AUC, faithfulness, Ragas, golden sets, LLM-as-judge) | 2 | 7 | 057, 136 | Deep for those two |
| API and system integration | 6 | 7 | 002, 047, 057, 076, 082, 136 | Working |
| Guardrails, hallucination risk, LLM security | 4 | 7 | 062, 076, 082, 136 | Working to deep |
| Tool calling and structured outputs | 4 | 7 | 002, 062, 082, 136 | Deep |
| SQL | 4 | 7 | 002, 047, 057, 082 | Working |
| AI governance, privacy, PII | 4 | 7 | 047, 076, 082, 136 | Working |
| Cloud (Azure 2, AWS 1, GCP 1) | 4 | 7 | 047, 057, 136, 082P | Awareness to working |
| Human review, or rules versus AI judgment | 3 | 7 | 076, 082, 136 | Working |
| Cost and latency as design limits | 3 | 7 | 062, 076, 136 | Working to deep |
| Vector databases or embeddings | 3 | 7 | 002P, 057, 136 | Working |
| Classic ML or deep learning frameworks | 3 | 7 | 047, 057, 136P | Awareness to working |
| Snowflake, Cortex or Databricks | 3 | 7 | 002P, 047, 057 | Awareness |
| Framing the business problem | 3 | 7 | 002, 062, 136 | Working |
| Agent frameworks (LangChain, LangGraph, LlamaIndex, Microsoft Agent Framework) | 2 | 7 | 057, 136 | Working |
| AI coding assistant used daily | 2 | 7 | 082, 136 | Working |
| Docker or Kubernetes | 2 | 7 | 082P, 136 | Awareness |
| Fine-tuning | 1 | 7 | 136 | Working for 136 |
| MCP | 1 | 7 | 082P | Awareness |
| Data structures and algorithms named | 1 | 7 | 057 | Awareness to working |

#### AI business analysts and enablement (5 postings: 034, 053, 063, 065, 070)

| Skill | Postings | Out of | Which | Implied depth (judgment) |
|---|---|---|---|---|
| Generative AI knowledge or daily use | 5 | 5 | all | Working |
| Agents (configure, build or QA) | 5 | 5 | all (053 as preferred) | Working |
| Prompting | 4 | 5 | 034, 063P, 065, 070 | Working |
| Testing or QA of AI behavior | 4 | 5 | 034, 063, 065, 070 | Working |
| Low-code or no-code platform | 3 | 5 | 034, 053P, 063 | Working, tool-specific |
| Discovery, requirements, workshops | 3 | 5 | 034, 063, 065 | Working to deep (the core skill) |
| Value measurement (baselines, adoption, time saved) | 3 | 5 | 034P, 053, 063 | Working |
| Governance, responsible AI, human oversight, access control | 3 | 5 | 034, 053, 063 | Working |
| Dashboards or BI | 3 | 5 | 053, 063, 070 | Working |
| Microsoft Copilot, Copilot Studio, Power Automate | 2 | 5 | 034, 053P | Deep for 034 |
| Power BI | 2 | 5 | 053P, 063P | Awareness to working |
| Excel | 2 | 5 | 053, 063P | Working |
| CRM | 2 | 5 | 053P, 070P | Awareness |
| SQL | 1 | 5 | 070 | Basic |
| A/B tests on agents | 1 | 5 | 070 | Working |
| NLU and NLP concepts | 1 | 5 | 065 | Working for 065 |
| Python | 0 | 5 | none | Not asked |

#### Software engineers (6 postings: 044, 049, 096, 154, 186, 191)

| Skill | Postings | Out of | Which | Implied depth (judgment) |
|---|---|---|---|---|
| Python | 6 | 6 | all (one choice in 044, 096, 154) | Working to deep |
| Tests, version control, code review | 6 | 6 | all | Working |
| AWS | 6 | 6 | all (preferred in 049, 096, 154; AWS or GCP in 191) | Working |
| Terraform or other infrastructure as code | 4 | 6 | 049P, 154P, 186, 191 | Working |
| CI/CD | 4 | 6 | 044, 049, 186, 191 | Working |
| AI coding tools | 4 | 6 | 044P, 049, 096, 154 | Working |
| SQL | 3 | 6 | 044, 049, 186 | Working; advanced for 186 |
| Design documents, design reviews or architecture decisions | 3 | 6 | 154, 186, 191 | Working |
| Kubernetes or containers | 3 | 6 | 044, 154, 191 | Working |
| LLM, RAG or agents | 3 | 6 | 044P, 096P, 191 | Awareness to working |
| Evaluating AI output | 2 | 6 | 044P, 049 | Working |
| On-call and incident response | 2 | 6 | 044, 154 | Working |
| Spark, Kafka or Kinesis | 2 | 6 | 044, 186 | Awareness |
| Networking (TCP/IP, VPC, BGP, VPN) | 2 | 6 | 154, 191 | Working |
| "System design" named | 1 | 6 | 044 | Working |
| Data structures and algorithms named | 1 | 6 | 096 | Working |
| Query or index tuning at scale | 1 | 6 | 191 | |

#### The 21 extra postings, in brief
- 14 of 21 name SQL: 058, 201, 133, 045, 088, 148, 003, 108, 158, 149, 093, 178, 156, 118 ([045][j045] and [201][j201] use "Advanced" or "Strong").
- 8 of 21 ask for building or directing AI agents: 043, 058, 064, 093, 149, 156, 158, 178.
- 5 of 21 name MCP: 158, 064, 149, 093, 156.
- 3 of 21 name experiments: 093 (outbound plays), 156 (A/B tests, prompt and model comparisons), 201 (holdout set before launch).

### Inferences
- Judgment: the SQL that is tested differs by family. Analysts need fast, correct joins, aggregations and window functions; BI and analytics engineers need grain reasoning, modeling and debugging; data engineers need tuning and incremental patterns; the database operations posting (157) needs data-changing SQL with transactions.
- Judgment: dbt and Snowflake appear together in 051, 061, 084 and 159, so studying them as one stack is efficient.
- Judgment: Spark and Kafka are mostly data engineering skills (5 and 4 of 8 postings) and are nearly absent elsewhere (2 of 13 analyst postings name Spark or Databricks; none names Kafka), so analyst and BI prep can keep them at awareness.
- Judgment: only 2 of 7 applied AI postings name an agent framework, while 6 of 7 name evaluation, so concept depth (evals, tool calling, failure modes) should come before framework detail.
- Judgment: AI business and enablement roles test discovery, measurement and governance more than code. None names Python, and only one names SQL, at a basic level.
- Judgment: statistics and experiments appear in only 3 to 5 analyst postings and 1 BI posting, so working depth is enough, except for 035, 087 and the agent A/B tests in 070.

### Gaps
- Counts measure posting wording, not what interviews test.
- "Or" lists inflate tool counts: Tableau is in all 5 BI postings, but always as one choice among several.
- Family assignment is judgment for borderline postings: 086 (titled analyst, placed with data engineers), 053 (operations analyst, placed with AI business), 049 (AI in the title, placed with software engineers).

## 3. Which posted skills are likely tested but easy to miss in study material?

### Takeaway
The easy-to-miss items are written plainly in the postings: SQL that changes data, grain and fan-out reasoning, semantic layers and metric catalogs, SaaS unit economics, experiment hygiene (holdouts, quasi-experiments), risk-model evaluation, DAX time intelligence, Snowflake and Databricks specifics, slowly changing dimensions and data contracts, Kafka internals, Temporal, Microsoft low-code AI tools, MCP servers, LLM security and guardrails, and named eval methods. A keyword check of the practice site's data files (`site/data/`, 2026-12-23) finds no mention, or one file at most, of Temporal, Saga, Power Automate, Asana, DLP, faithfulness, Ragas, holdout, quasi-experiments, backtesting, out-of-time validation, FHIR and conversational design. Semantic layers, LTV, churn, window functions, fan-out, slowly changing dimensions, Kafka, DAX, MCP, guardrails, prompt injection and chunking already appear.

### Cited Findings
Each item: what the postings say, then how many files under [site/data][site] contain the term (a presence check only).
- SQL that changes data: [157][j157] requires "set-based inserts, updates, and deletes across many related tables", transactions and error handling so "a failed change rolls back cleanly", backups and batching. Site: "set-based" in 0 files; "transaction" and "rollback" appear widely.
- Grain, cardinality and fan-out: [061][j061] asks you to reason about "grain, relationships, cardinality, duplication, nulls"; [045][j045] (extra) asks for "join grain and fan-out"; [078][j078] asks for catching "duplicates, schema drift, broken joins"; [102][j102] wants queries "you can explain line by line"; 078 wants "reading, debugging, and optimizing queries written by others". Site: "grain" 32 files, "fan-out" 20.
- Semantic layers and metric definitions: [050][j050] (dbt and semantic layers), [061][j061] (semantic context for Snowflake Cortex AI), [066][j066] ("Owns the semantic layer"), [078][j078] (metrics catalog and lineage). Site: "semantic layer" 16 files.
- SaaS and unit economics: [050][j050] (LTV, retention, churn), [078][j078] (ARR, retention, unit economics, cohort profitability, pricing and packaging), [201][j201] (extra; immature cohorts), [021][j021] (usage-based contracts with commits and overages). Site: LTV 11 files, churn 21, cohort 9, "unit economics" 2.
- Experiment hygiene: [070][j070] (A/B tests of models, prompts or workflows "with clean test and control environments"), [201][j201] (extra; "holdout defined before launch"), [035][j035] (quasi-experimental rollout analysis), [196][j196] (pre- and post-implementation analysis), [087][j087] (online experiments on conversion), [055][j055] (experiment design, hypothesis testing, significance). Site: "A/B" 19 files, "p-value" 10, "statistical significance" 3, "power analysis" 1, "holdout" 0, "quasi-experiment" 0, "difference-in-differences" 0.
- Evaluating risk models: [077][j077] (backtesting, train/holdout/OOT analysis, threshold tuning), [087][j087] (tiered cutoffs for fraud models), [057][j057] (precision, recall, ROC-AUC). Site: "backtest" 0 files, "out-of-time" 0, "cutoff" 12.
- Power BI depth: [066][j066] (DAX time intelligence, RLS, M code, deployment pipelines, refresh schedules). Site: DAX 18 files, row-level security 7, Power Query 9, "time intelligence" 1, "deployment pipeline" 4.
- Snowflake specifics: [084][j084] (Snowpipe, Streams and Tasks, RBAC, cost tuning, Cortex Search, Cortex AI functions, SnowPro Core within 90 days), [159][j159] (performance and cost tuning), [002][j002] (Snowflake Cortex), [061][j061] (Cortex AI). Site: Snowpipe 8 files, "Streams and Tasks" 2, Cortex 4, SnowPro 0.
- Databricks specifics: [160][j160] (medallion layers, Delta MERGE and time travel, Lakeflow Declarative Pipelines, Unity Catalog, Spark tuning by partitioning and file sizing). Site: medallion 5 files, Lakeflow 6, Unity Catalog 6, "time travel" 4.
- Changing schemas and contracts: [160][j160] (slowly changing dimensions, incremental loads), [078][j078] (schema drift), [173][j173] (schema evolution, compatibility modes, schema registry, data contracts, Great Expectations, Pandera, Pydantic). Site: SCD 12 files, "schema evolution" 4, "data contract" 1, "Great Expectations" 1, "schema registry" 1.
- Kafka internals: [173][j173] ("message partitioning, consumer groups, offset management, and topic design", Kafka Connect, Schema Registry); [005][j005] and [186][j186] (Kinesis or Kafka streams). Site: Kafka 22 files, "consumer group" 6.
- Temporal: [173][j173] ("durable workflows, activities, retries, signals, queries", the Saga pattern). Site: Temporal 0 files, Saga 0.
- Microsoft and other low-code AI tools: [034][j034] (Copilot Studio, Power Platform ALM, DLP policies, managed environments), [053][j053] (Power Automate), [149][j149] (extra; Power Automate, Copilot Studio), [063][j063] (Asana AI Studio). Site: Power Automate 0 files, Copilot Studio 1, DLP 0, Asana 0.
- MCP servers: [082][j082] ("internal agents and MCP servers on top of Sovos APIs"), [106][j106] (MCP servers exposing data to AI agents), and extras 158, 064, 149, 093, 156. Site: MCP 10 files.
- Guardrails and LLM security: [136][j136] (prompt injection, data exfiltration, output filtering, PII redaction), [062][j062] (hallucination risk), [076][j076] (fallback flows, human review), [082][j082] (approved models, data classification, least privilege, human review), [034][j034] (human oversight), [049][j049] (responses limited to approved data fields). Site: guardrail 28 files, prompt injection 13, hallucination 16, "human-in-the-loop" 2, "human review" 1, "responsible AI" 1.
- Named eval methods: [136][j136] (golden sets, LLM-as-judge, cost and latency monitoring), [044][j044] (offline and online evals with LLM-as-judge), [057][j057] (faithfulness, answer relevance, Ragas), [084][j084] (chunking strategy and retrieval quality evaluation), [156][j156] (extra; "testing and evaluating non-deterministic AI systems"). Site: LLM-as-judge 5 files, "golden set" 1, faithfulness 0, Ragas 0, chunking 10.
- LLM production engineering: [136][j136] (model-tier routing, caching, token budgeting), [002][j002] and [136][j136] (structured outputs and function calling), [044][j044] and [136][j136] (serving with vLLM or TGI). Site: "structured output" 4 files, "function calling" 1, "tool calling" 2, "tool use" 11, "token budget" 3.
- Conversational design: [065][j065] (intents, journeys, personas, NLU and NLP, multimodal design). Site: "conversational design" 0 files, NLU 1.
- API and event QA: [166][j166] (Charles Proxy, Postman, payload checks). Site: Postman 3 files.
- Healthcare data formats: [106][j106] (HL7, FHIR, preferred) and [186][j186] (healthcare claims data, required). Site: FHIR 0 files, HL7 1.

### Inferences
- Judgment: the items most likely to be tested are the specific terms in required lists: 157's data-changing SQL, 173's Kafka and Temporal, 066's DAX, 136's security and evals, 070's agent A/B tests, 084's RAG on Snowflake. Terms that appear only as preferred are lower priority.
- Judgment: the site's gaps cluster in five areas: experiment design details (holdouts, quasi-experiments, power), risk-model evaluation (backtesting, out-of-time tests, thresholds), Microsoft low-code AI tools, Temporal and data contracts, and named RAG eval metrics (faithfulness, Ragas, golden sets). Conversational design and FHIR matter only if the owner targets 065 or the healthcare engineering roles.
- Judgment: if the owner adds study material for any of these, AGENTS.md requires a subject for each new topic and a check of the subject page before writing a second explanation.

### Gaps
- The site check counts files that contain a term; it does not confirm how well a topic is taught, and a concept may appear under other words.
- No interview reports were gathered here to confirm which of these items each employer actually tests.

## 4. What interview steps do the postings print?

### Takeaway
7 of the 44 postings print interview steps, and where they do, the technical gate is a practical task: an online assessment or practical task (062, 076), a pre-employment assessment (082), a 60-minute performance task (055), a skills assessment "if applicable" (070), a panel interview that "may include exercise" (020), or a multi-interview loop with references (166). Among the extras, Clipboard (058) prints a 2-hour take-home followed by a walk-through with a live change, and Deepgram (158) says interviews include walking through a workflow you built. No posting prints LeetCode or coding-test steps; the owner's evaluation reports cite second-hand reports of coding tests at Comcast FreeWheel, Capital One, Coinbase and Twilio.

### Cited Findings
- [020][j020] Fairfax County: "SELECTION PROCEDURE: Panel Interview and may include exercise." The application has 12 supplemental questions on years of experience per tool.
- [041][j041] Loudoun County: 2 supplemental questions (years of analysis experience; Power BI or similar).
- [055][j055] Carrot: recruiter screen 30 minutes, hiring manager interview 45 minutes, cross-functional panel interviews 45 minutes, performance task 60 minutes.
- [062][j062] and [076][j076] BJAK: "Online assessment or practical task", "Technical interview", "CEO / final round"; an offer "within 1 week" for strong candidates; "Candidates who complete assessments quickly will be prioritized."
- [082][j082] Sovos: 1. Pre-employment assessment ("Regionally specific assessments"; the saved file notes the privacy notice names Criteria Corp); 2. Video interview; 3. Meeting with a recruiter; 4. Live interviews with the hiring team.
- [070][j070] Kin Insurance: interviews with recruiters, hiring managers and team members; "Skills assessment relevant to the position, if applicable"; AI tools help screen, but people decide.
- [166][j166] Testlio: application, recruiter interview, hiring manager interview, stakeholder interview, reference checks, offer and background check; "typically takes 3-4 weeks".
- Rules about AI in hiring: [084][j084] "AI is not invited to Bold Orange interviews", and suspected AI use during an interview excludes the candidate; [044][j044] Twilio uses AI to make hiring efficient; [165][j165] (extra) Equinix uses AI in its hiring process.
- Other application rules: [051][j051] and [043][j043] Coinbase allow at most 3 applications in 6 months; [021][j021] asks applicants to include examples of processes improved or reporting built; [102][j102] prefers "A GitHub repository, portfolio, or project you can walk us through"; [057][j057] uses screening questions, one of which requires US citizenship.
- Extras: [058][j058] Clipboard prints application review, an about 2-hour take-home "using a fictional company, mock website, and CRM" with 48 hours and AI tools encouraged, a 30-minute technical walk-through where you "make a small live change to your system", a 30-minute manager interview, then a possible executive talk and references. [158][j158] Deepgram: "In interviews, expect to walk us through a workflow you built and where you drew the line between AI and your own judgment."
- Second-hand, from the owner's evaluation reports (not printed in the postings): [r005][r005] cites Glassdoor reports of HackerRank coding challenges for FreeWheel data engineers in 2017 and 2018 and a 2026 report of "normal LeetCode medium-level questions" for a FreeWheel software engineer; [r035][r035] says Recidiviz's careers page describes an intro call, a technical interview or take-home with follow-up, then 3 to 4 video interviews, and one Glassdoor candidate reported live SQL and Python interviews; [r042][r042] cites reports that the Capital One data science Power Day has an ML business case, a statistics role play, a hiring manager round and a technical code round; [r043][r043] says Coinbase interviews usually start with a CodeSignal coding test; [r044][r044] says Twilio candidates report HackerRank online assessments and LeetCode easy to medium rounds; [r051][r051] expects an online assessment plus SQL and Python screens for Coinbase data roles.

### Inferences
- Judgment: where steps are printed, prep should target timed practical work: a SQL or dashboard task in about an hour (055), building a small agent or automation (062, 076, 058), and a walk-through of something you built, including where AI stopped and your judgment started (102, 158, 058).
- Judgment: AI rules differ by employer, from banned in interviews (084) to encouraged in the take-home (058). Asking the recruiter about the AI policy for each step is worth doing.
- Judgment: the large employers (Capital One, Coinbase, Twilio, Comcast) print no steps, but the second-hand reports point to coding assessments, so easy to medium coding practice still matters for those.

### Gaps
- No posting links to a public interview page, so none was read.
- The second-hand reports come from the owner's evaluation files and were not re-checked here; some are old (2017, 2018) or small samples.
- 37 of the 44 postings print nothing about their process.

## 5. How deep should prep go on each topic?

### Takeaway
Go deep on SQL, data modeling, agents and evals. Reach working depth on Python, statistics and experiments, metrics and cases, pipelines, dbt, Snowflake, one BI tool, LLM basics, RAG, LLM system design and AI governance. Keep Spark and streaming at awareness unless applying to the data engineer postings that require them (005, 160, 173). Excel needs working depth only for analyst and AI business roles. Coding algorithms need easy to medium practice only for software engineer roles and the large-company data roles.

### Cited Findings
Facts behind each recommendation, taken from section 2 (counts are postings naming the topic, by family: AN analysts 13, BI 5, DE 8, AI applied AI 7, BA AI business 5, SE software 6).
- SQL: AN 9, BI 5, DE 8, AI 4, BA 1, SE 3; depth words in 4 AN, 5 BI and 7 DE postings ([061][j061], [078][j078], [157][j157], [173][j173]).
- Python: AN 6 (required in 3), BI 3, DE 8, AI 7, BA 0, SE 6; pandas named in 2 ([035][j035], [077][j077]).
- Statistics and experiments: statistics AN 5; experiments AN 3, BI 1 ([055][j055]), BA 1 ([070][j070]).
- Metrics: KPI work AN 9; named product or SaaS metrics in [050][j050], [078][j078], [087][j087].
- Data modeling: AN 3, BI 5, DE 7.
- Orchestration: Airflow BI 1, DE 4, AN 1; Temporal only in [173][j173].
- Snowflake: AN 3, BI 4, DE 5, AI 2. dbt: AN 1, BI 3, DE 6.
- Spark: AN 2, DE 5, AI 1, SE 1. Streaming: DE 4 (required in 2), AI 1 ([047][j047] Kafka), SE 2.
- BI tools: AN 7, BI 5; Power BI is named most often (AN 4, BI 4); deep DAX only in [066][j066].
- Excel: AN 4, BI 1, BA 2.
- LLM basics: AI 7, BA 5, SE 3, DE 1, AN 1. RAG: AI 6, DE 1, SE 3. Agents: AI 7, BA 5, SE 3. Evals: AI 6, SE 2, DE 1, BA 1.
- LLM system design: platform design named in [136][j136] (prompt registry, eval harness, inference routing), [044][j044] (LLM gateways, system design) and [062][j062] (design around accuracy, latency, cost and security).
- AI governance and rollout: BA 3, AI 4, plus [049][j049].
- Coding algorithms: data structures and algorithms named only in [096][j096] and [057][j057]; no posting prints a coding test.

### Inferences
All of this table is judgment. Tags follow the owner's study tags (More important, Less important, Can skip).

| Topic | Recommended depth | Tag | What that depth means for these postings |
|---|---|---|---|
| SQL | Deep for every data family; working for AI and software roles | More important | Joins, aggregations, CTEs, window functions (rank, running totals, lag), deduplication, grain and fan-out, null behavior; read and fix someone else's query; explain a query line by line; tuning basics (indexes, partitions, scans); data-changing SQL with transactions and rollback for 157 |
| Python and pandas | Working for analysts and BI; deep for data engineers and AI engineers | More important | Analysts: pandas groupby, merge, pivot, cleaning, charts. Engineers: functions and classes, tests, API calls, retries and error handling, Pydantic-style validation |
| Statistics and A/B tests | Working | More important for analysts and BI; Less important for data and software engineers | Hypothesis tests, p-values, confidence intervals, sample size and power basics, control and holdout set before launch, peeking and novelty effects, pre/post and difference-in-differences awareness for 035 and 196; risk-model evaluation (backtesting, out-of-time tests, thresholds) for 077 and 087 |
| Metrics and cases | Working; deep for product and SaaS roles (050, 078) | More important | Define a metric and its guardrails, diagnose a drop, LTV, churn, retention, cohorts (including cohorts too new to read), ARR, unit economics, funnel conversion |
| Data modeling | Deep for BI and data engineers; working for analysts | More important | Grain, facts and dimensions, star versus snowflake schema, slowly changing dimensions types 1 and 2, incremental loads, normalization trade-offs; design a small model live |
| Pipelines and orchestration | Working for data and analytics engineers; awareness for analysts | More important for data engineers; Less important for analysts | DAGs, retries, idempotency, backfills, incremental versus full loads, data quality checks, triage of a failed run; Temporal deep only if applying to 173 |
| Snowflake | Working | More important for BI and data engineers; Less important otherwise | Virtual warehouses and credits, micro-partitions and clustering, RBAC, Snowpipe, Streams and Tasks, cost control, Cortex awareness |
| dbt | Working | More important for BI and data engineers; Less important for analysts | Models, sources, ref, tests, docs, materializations, incremental models, snapshots for slowly changing dimensions |
| Spark | Working for data engineers (deep for 160 and 173); awareness for others | Less important overall; More important for the Databricks roles | DataFrames versus SQL, lazy evaluation, shuffles, partitioning, skew, file sizing, Delta MERGE |
| Streaming | Awareness; working for 005; deep for 173 | Less important unless applying to 005 or 173 | Topics, partitions, consumer groups, offsets, ordering, delivery guarantees, schema registry and compatibility modes |
| BI tools | Working in one tool (Power BI first, since it is named most); deep Power BI only for 066 | More important for analysts and BI | Build a dashboard from a question; choose the chart; DAX measures and time intelligence; row-level security; refresh |
| Excel | Working for analysts and AI business roles | Less important; More important for public sector and HR analyst roles (020, 041, 068) | Pivot tables, XLOOKUP and VLOOKUP, SUMIFS, cleaning, charts |
| LLM basics | Working | More important for the AI families; Less important for analysts | Tokens and context windows, temperature, prompt patterns, structured outputs, tool calling, cost and latency, hallucination and other failure modes |
| RAG | Working to deep for applied AI; awareness for others | More important for AI engineers | Chunking, embeddings, vector stores, hybrid search, reranking, retrieval evaluation, citations, RAG versus fine-tuning |
| Agents | Deep for applied AI; working for AI business roles (low-code) | More important | Tool calling, state, multi-step loops and their failure modes, human-in-the-loop, MCP, retries and real-world side effects |
| Evals | Deep for applied AI; working for AI business roles | More important | Golden sets, LLM-as-judge and its biases, offline versus online, precision and recall for extraction, faithfulness and answer relevance for RAG, regression tests on prompts, A/B tests on prompts and models |
| LLM system design | Working | More important for applied AI; Can skip for analysts | Design an LLM feature end to end: data flow, retrieval, guardrails, evals, monitoring, cost and latency routing, caching, fallbacks |
| AI governance and rollout | Working | More important for AI business roles; Less important for analysts | Data classification, least privilege, PII redaction, DLP, human review, approved models, adoption and time-saved metrics, change management and champion programs |
| Coding algorithms | Working at easy to medium level for software roles and large-company data roles; awareness for others | Less important overall; More important for 096, 044, 005 and 042 | Arrays, strings, hash maps, two pointers, sorting, simple recursion; explaining time and space cost |

### Gaps
- These depths rest on how often and how strongly postings word each skill. They have not been checked against interview reports for each employer.
- The right depth depends on which postings the owner pursues; for example, applying to 173 moves Kafka and Temporal to deep, and applying to 066 moves DAX to deep.

[j002]: ../../career-data/jds/002-2026-12-15_micron_ai-product-engineer_5577681615771780.md
[j005]: ../../career-data/jds/005-2026-12-15_comcast_data-engineer-2-reston-va-freewheel_180741dd3bcc388d.md
[j020]: ../../career-data/jds/020-2026-12-17_fairfax-county_statistical-and-data-specialist-ii.md
[j021]: ../../career-data/jds/021-2026-12-17_clickhouse_commercial-operations-analyst.md
[j034]: ../../career-data/jds/034-2026-12-18_qts_enterprise-ai-enablement-engineer-ii.md
[j035]: ../../career-data/jds/035-2026-12-18_recidiviz_impact-analytics-data-analyst.md
[j041]: ../../career-data/jds/041-2026-12-18_loudoun-county_data-analyst.md
[j042]: ../../career-data/jds/042-2026-12-18_capital-one_associate-data-scientist-us-card.md
[j044]: ../../career-data/jds/044-2026-12-18_twilio_software-engineer-l2.md
[j047]: ../../career-data/jds/047-2026-12-18_optum_associate-ai-ml-engineer.md
[j049]: ../../career-data/jds/049-2026-12-18_evio_associate-ai-software-engineer.md
[j050]: ../../career-data/jds/050-2026-12-18_rvo-health_data-analyst.md
[j051]: ../../career-data/jds/051-2026-12-18_coinbase_data-analytics-engineer.md
[j053]: ../../career-data/jds/053-2026-12-18_leidos_growth-operations-analyst.md
[j055]: ../../career-data/jds/055-2026-12-21_carrot_business-intelligence-analytics-engineer.md
[j057]: ../../career-data/jds/057-2026-12-21_bechtel_ai-engineer.md
[j061]: ../../career-data/jds/061-2026-12-21_baublebar_analytics-engineer.md
[j062]: ../../career-data/jds/062-2026-12-21_bjak_applied-ai-engineer.md
[j063]: ../../career-data/jds/063-2026-12-21_ellkay_epmo-ai-business-analyst.md
[j065]: ../../career-data/jds/065-2026-12-22_nice_ai-interactions-engineer-cx.md
[j066]: ../../career-data/jds/066-2026-12-22_woolpert_business-intelligence-developer.md
[j068]: ../../career-data/jds/068-2026-12-22_hilton_analyst-workforce-insights-analytics.md
[j070]: ../../career-data/jds/070-2026-12-22_kin-insurance_revenue-operations-analyst-ai-agents.md
[j076]: ../../career-data/jds/076-2026-12-22_bjak_applied-ai-engineer-ai-finance-agent.md
[j077]: ../../career-data/jds/077-2026-12-22_socure_data-scientist-ii-client-analysis.md
[j078]: ../../career-data/jds/078-2026-12-22_onebrief_business-intelligence-analyst.md
[j082]: ../../career-data/jds/082-2026-12-22_sovos_ai-growth-engineer.md
[j084]: ../../career-data/jds/084-2026-12-22_bold-orange_snowflake-data-engineer.md
[j086]: ../../career-data/jds/086-2026-12-22_navy-federal_technology-product-analyst.md
[j087]: ../../career-data/jds/087-2026-12-22_affirm_analyst.md
[j096]: ../../career-data/jds/096-2026-12-22_lumen_software-engineer-ii-ai-native.md
[j102]: ../../career-data/jds/102-2026-12-22_elliott-davis_associate-data-engineer.md
[j106]: ../../career-data/jds/106-2026-12-22_everhealth_data-engineer.md
[j135]: ../../career-data/jds/135-2026-12-22_sentilink_fraud-intelligence-analyst-insurance.md
[j136]: ../../career-data/jds/136-2026-12-22_lendistry_ai-agentic-engineer.md
[j154]: ../../career-data/jds/154-2026-12-22_appian_software-engineer-ii-customer-networking.md
[j157]: ../../career-data/jds/157-2026-12-23_pointclickcare_database-analyst-data-operations.md
[j159]: ../../career-data/jds/159-2026-12-23_boomi_data-engineer-i.md
[j160]: ../../career-data/jds/160-2026-12-23_infinitive_consultant-data-engineer.md
[j166]: ../../career-data/jds/166-2026-12-23_testlio_data-quality-analyst-measurement-operations.md
[j173]: ../../career-data/jds/173-2026-12-23_infinitive_data-engineer-temporal-kafka.md
[j186]: ../../career-data/jds/186-2026-12-23_evio_software-engineer-aws-python.md
[j191]: ../../career-data/jds/191-2026-12-23_axiom-cloud_software-engineer-fully-remote.md
[j196]: ../../career-data/jds/196-2026-12-23_best-friends-animal-society_national-operations-data-analyst.md
[j043]: ../../career-data/jds/043-2026-12-18_coinbase_software-engineer-vm-platform.md
[j165]: ../../career-data/jds/165-2026-12-23_equinix_senior-associate-engineer-product-software.md
[j118]: ../../career-data/jds/118-2026-12-22_amazon_aiml-delivery-consultant.md
[j039]: ../../career-data/jds/039-2026-12-18_verisign_sre-ai-platform.md
[j158]: ../../career-data/jds/158-2026-12-23_deepgram_people-ai-operations-specialist.md
[j149]: ../../career-data/jds/149-2026-12-22_rfa_automation-engineer.md
[j093]: ../../career-data/jds/093-2026-12-22_adaption_gtm-engineer.md
[j178]: ../../career-data/jds/178-2026-12-23_lattice_gtm-engineer-temporary.md
[j156]: ../../career-data/jds/156-2026-12-23_telnyx_forward-deployed-engineer-gtm-revops.md
[j058]: ../../career-data/jds/058-2026-12-21_clipboard_sales-operations-analyst.md
[j201]: ../../career-data/jds/201-2026-12-23_roo_revenue-operations-analyst.md
[j175]: ../../career-data/jds/175-2026-12-23_shift5_revenue-operations-specialist.md
[j133]: ../../career-data/jds/133-2026-12-22_zillow_applications-analyst-incentive-planning.md
[j060]: ../../career-data/jds/060-2026-12-21_yipitdata_solutions-engineering-analyst.md
[j045]: ../../career-data/jds/045-2026-12-18_freestar_data-support-engineer.md
[j089]: ../../career-data/jds/089-2026-12-22_ecrs_implementation-database-specialist.md
[j088]: ../../career-data/jds/088-2026-12-22_american-forests_data-systems-administrator.md
[j148]: ../../career-data/jds/148-2026-12-22_acquia_cloud-financial-analyst-finops.md
[j003]: ../../career-data/jds/003-2026-12-15_vantage-data-centers_data-infrastructure-and-systems-specialist-na_09b7e88ad13e0f11.md
[j064]: ../../career-data/jds/064-2026-12-21_vcluster-labs_people-engineer.md
[j108]: ../../career-data/jds/108-2026-12-22_hambleton-handyman_business-operations-analyst.md
[r005]: ../../career-data/reports/005-comcast-2026-12-15.md
[r035]: ../../career-data/reports/035-recidiviz-2026-12-18.md
[r042]: ../../career-data/reports/042-capital-one-ds-2026-12-18.md
[r043]: ../../career-data/reports/043-coinbase-2026-12-18.md
[r044]: ../../career-data/reports/044-twilio-2026-12-18.md
[r051]: ../../career-data/reports/051-coinbase-dae-2026-12-18.md
[site]: ../../site/data/

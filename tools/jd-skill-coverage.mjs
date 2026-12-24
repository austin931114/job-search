#!/usr/bin/env node
// Counts the skills that the saved job postings ask for, and how well the study site covers each one.
// Run from anywhere:  node tools/jd-skill-coverage.mjs [--top 100] [--min 5] [--family data-eng] [--gaps] [--json]
//   --top N      rows to print (default 100)          --min N    only skills named in at least N postings
//   --family ID  count only postings of one job family (ids in site/data/paths.js, or "other")
//   --gaps       only skills scored Shallow or Missing  --json     print the rows as JSON instead of a table
//   --show NAME  list the site headings and the postings that matched one skill (part of its name is enough), to check by hand
// Reads career-data/jds/*.md and *.pdf (a PDF needs pdftotext), career-data/data/applications.md and every site data file.
//   Postings   a posting counts a skill once. "Req" counts postings that name it outside a list of preferred skills.
//              "Wt" weighs each posting 2 if the tracker says Applied, Assessment or Interview, else 1.
//   Family     the first job family of site/data/paths.js whose title pattern matches the tracker's role (else the posting's title).
//   Coverage   Covered  the skill has a subject, a heading on the site names it, and at least 5 site items mention it
//              Shallow  some site text mentions it, but not all three of the above
//              Missing  no site text mentions it
//   A site item is one guide topic or h3 block, term, question, exercise or subject. The site pattern (4th field) is the
//   posting pattern unless given. To add a skill, add one line to SKILLS. research/48-job-posting-skill-coverage-2026-12-23.md
//   explains the method and has the first results.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

// [name, posting pattern, subject ids in site/data/subjects.js (space separated, '' for none), site pattern]
const SKILLS = [
  // ------------------------------------------------ languages and code
  ['Python', /\bpython\b/i, 'code-data'],
  ['SQL', /\bSQL\b/, 'sql'],
  ['Java', /\bJava\b(?!Script)/, 'langs'],
  ['JavaScript or TypeScript', /JavaScript|TypeScript|\bJS\b/, 'langs browser'],
  ['Go (Golang)', /\bGolang\b|\bGo\b(?=\s*[,/)]|\s+(or|and)\s+[A-Z]|\s+(language|programming))/, 'langs', /\bGolang\b|goroutine|\bGo\b(?=:|\s*[,/)]|\s+(or|and)\s+[A-Z]|\s+(language|programming|code|runtime))/],
  ['C# or .NET', /C#|\.NET\b/, 'langs'],
  ['C or C++', /\bC\+\+|\bC\/C\+\+|\bC(?=\s*,\s*(C\+\+|Python|Java))/, 'langs'],
  ['Scala', /\bScala\b/, 'langs'],
  ['R (language)', /(?<!\()\bR\b(?=\s*[,/)]|\s+(or|and)\s+(Python|SQL|SAS|Stata)|\s+programming)|\bRStudio\b/, 'stats', /\bR\b(?=\s*[,/)]|\s+(or|and)\s)|\bRStudio\b|\bdplyr\b/],
  ['Bash and shell scripting', /\bbash\b|shell script|\bshell\b(?! company)/i, 'scripts'],
  ['PowerShell', /powershell/i, 'scripts'],
  ['Scripting and automation', /scripting|automat(e|ed|es|ion|ing)\b/i, 'scripts gtm-build', /scripting|automat/i],
  ['Ruby, PHP or Perl', /\bRuby\b|\bPHP\b|\bPerl\b/, 'langs'],
  ['HTML and CSS', /\bHTML\b|\bCSS\b/, 'browser'],
  ['React', /\bReact\b(?![ -]?Native)/, 'langs'],
  ['Node.js', /Node\.?js\b/i, 'langs'],
  ['Python web frameworks (Django, Flask, FastAPI)', /Django|Flask|FastAPI/, ''],
  ['pandas and notebooks', /pandas|numpy|jupyter|notebooks?\b/i, 'code-data'],
  ['Software testing', /unit test|integration test|automated test|test automation|\bQA\b|quality assurance|pytest|testing frameworks?|software testing|test (cases|plans|scripts)|user acceptance|\bUAT\b|regression test/i, 'code-read'],
  ['Code review', /code reviews?|review(s|ing)? (of )?(pull requests|PRs|code)\b(?! repository)|pull[- ]request reviews?/i, 'code-read'],
  ['Debugging', /debug/i, 'code-read'],
  ['Git and version control', /\bGit(Hub|Lab)?\b|version control|source control/i, 'git'],
  ['Algorithms and data structures', /algorithms?|data structures/i, 'code-puzzle'],
  ['Object-oriented and software design', /object[- ]oriented|design patterns|software (design|architecture)|clean code/i, 'code-read'],
  ['Microservices', /micro-?services/i, 'design-blocks'],
  ['Distributed systems and scalability', /distributed (systems|computing)|scalability|high availability|fault[- ]toleran|scal(e|ing) (systems|services|infrastructure)/i, 'design-cloud design-blocks'],
  ['Queues, events and caching', /event-driven|message (queues?|brokers?)|\bSQS\b|\bSNS\b|RabbitMQ|pub\/sub|caching|\bcache\b/i, 'messages design-blocks'],
  ['Solution architecture and design', /solutions? (architecture|design)|architect(ing)? (solutions|systems)|architecture (diagrams|reviews|decisions)|system design|technical design/i, 'design-how design-defend'],
  // ------------------------------------------------ cloud
  ['AWS', /\bAWS\b|Amazon Web Services/, 'aws-core'],
  ['Azure', /\bAzure\b/, 'azure'],
  ['Google Cloud', /\bGCP\b|Google Cloud/, 'gcp'],
  ['Oracle Cloud or OCI', /\bOCI\b|Oracle Cloud/, ''],
  ['Cloud platforms in general', /cloud (platforms?|services|infrastructure|environments?|computing|technologies)|public cloud|multi-?cloud/i, 'aws-core', /\bcloud\b/i],
  ['AWS S3', /\bS3\b/, 'hosting'],
  ['AWS EC2', /\bEC2\b/, 'compute'],
  ['AWS Lambda and serverless', /\bLambda\b|serverless|Azure Functions|Cloud Functions/, 'lambda'],
  ['AWS networking (VPC, Route 53, CloudFront)', /\bVPC\b|Route 53|CloudFront|Transit Gateway|Direct Connect/, 'vpc'],
  ['AWS data services (Glue, Athena, Kinesis, EMR)', /\bGlue\b|Athena|Kinesis|\bEMR\b(?! system)|Lake Formation/, 'stream'],
  ['AWS Bedrock or SageMaker', /Bedrock|SageMaker/, 'aicost'],
  ['AWS CloudWatch', /CloudWatch/, 'watch'],
  ['IAM and access control', /\bIAM\b|access control|access management|least privilege|role-based access|RBAC|permissions/i, 'iam'],
  ['Cloud cost and FinOps', /FinOps|cloud cost|cost optimi[sz]|Savings Plans|Reserved Instances|cost explorer/i, 'warehouse aicost'],
  ['Cloud certifications', /(AWS|Azure|Google Cloud|GCP)[^.\n]{0,30}certif|certified (cloud|solutions architect)|Solutions Architect[- ]Associate|Cloud Practitioner|AZ-\d{3}/i, 'aws-core', /certif/i],
  // ------------------------------------------------ infrastructure and operations
  ['Linux and systems administration', /Linux|Unix|Ubuntu|RHEL|Red Hat|[Ss]ys(tems?)? ?[Aa]dmin/, 'boot process disk load'],
  ['Operating systems basics', /operating systems?/i, 'os'],
  ['Virtualization (VMware, hypervisors)', /(?<!(companies|customers|clients|brands|industries) (like|including|such as) [^.]{0,120})\bVMware\b|vSphere|(?<!data )virtuali[sz]ation|hypervisors?|\bESXi?\b|Hyper-V/i, 'os'],
  ['Backups and disaster recovery', /backups?\b|disaster recovery|\bDR\b|business continuity|\bRTO\b|\bRPO\b/, 'db-copies survive'],
  ['Windows and Windows Server', /\bWindows\b/, 'it-desk'],
  ['macOS', /mac ?OS|\bMac\b/, 'it-desk'],
  ['Active Directory and Microsoft Entra', /Active Directory|\bEntra\b|Azure AD|Group Policy/i, 'it-desk'],
  ['Kubernetes', /Kubernetes|\bk8s\b|\bEKS\b|\bAKS\b|\bGKE\b|OpenShift/i, 'k8s'],
  ['Docker and containers', /Docker|containers?\b(?! ship)|containeri[sz]/i, 'docker'],
  ['Helm', /\bHelm\b/, 'k8s'],
  ['Terraform', /Terraform/i, 'terraform'],
  ['Infrastructure as code', /infrastructure[- ]as[- ]code|\bIaC\b|CloudFormation|Pulumi|\bCDK\b|Bicep|Crossplane/i, 'terraform cfn'],
  ['Ansible and configuration management', /Ansible|Puppet|\bChef\b|configuration management/i, ''],
  ['CI/CD', /CI\/CD|continuous integration|continuous (delivery|deployment)|GitHub Actions|Jenkins|GitLab CI|CircleCI|Argo ?CD|GitOps|build pipelines?|deployment pipelines?/i, 'pipeline'],
  ['DevOps and platform engineering', /DevOps|DevSecOps|platform engineering/i, 'pipeline rounds-devops'],
  ['Monitoring and observability', /observability|monitoring\b(?! (of )?(progress|customer|compliance|performance against))|alerting|telemetry|OpenTelemetry|New Relic|Dynatrace|Sentry/i, 'monitoring'],
  ['Datadog', /Datadog/i, 'monitoring'],
  ['Prometheus and Grafana', /Prometheus|Grafana/i, 'monitoring'],
  ['Splunk or ELK', /Splunk|\bELK\b|Elasticsearch|Kibana|OpenSearch|Logstash/i, 'monitoring linux-logs'],
  ['SRE practices (SLOs, error budgets)', /\bSRE\b|site reliability|\bSLOs?\b|\bSLIs?\b|error budget/i, 'monitoring'],
  ['On-call', /on-?call/i, 'incident'],
  ['Incident management', /incident (management|response|command|handling|resolution)|incidents\b|outages?/i, 'incident'],
  ['Root cause analysis and postmortems', /root[- ]cause|\bRCAs?\b|post-?mortems?|post-incident/i, 'postmortem'],
  ['Runbooks and playbooks', /runbooks?|playbooks?|standard operating procedures|\bSOPs?\b/i, 'incident ready'],
  ['Log analysis', /\blogs?\b(?! in)|log (analysis|files)/i, 'linux-logs scripts'],
  ['Troubleshooting', /troubleshoot/i, 'method'],
  ['Networking basics (TCP/IP)', /TCP\/IP|\bTCP\b|\bUDP\b|network(ing)? (fundamentals|protocols|concepts|troubleshooting)|\bOSI\b|subnet|routing and switching|\bnetworking\b|VLANs?|routers?|switches|Ethernet|\bNAT\b/i, 'tcp ip'],
  ['DNS', /\bDNS\b/, 'dns'],
  ['HTTP and TLS', /\bHTTPS?\b|\bTLS\b|\bSSL\b|certificates?\b/, 'http tls'],
  ['Load balancers and proxies', /load balanc|reverse prox|\bproxy\b|\bproxies\b|\bnginx\b|HAProxy/i, 'lb'],
  ['Firewalls and VPN', /firewall|\bVPNs?\b|WireGuard|zero trust/i, 'firewalls hybrid'],
  ['BGP and routing', /\bBGP\b|\bOSPF\b|routing protocols?/, 'hybrid'],
  ['Security and vulnerability management', /vulnerabilit|\bCVEs?\b|patch(ing|es)\b|security (best practices|controls|posture|operations|tools)|cybersecurity (best practices|controls|principles|fundamentals)|hardening|data (security|protection)|information security|application security|cloud security|encryption/i, 'websec'],
  ['Compliance and regulated work (SOC 2, FedRAMP, NIST)', /SOC ?2|ISO ?27001|FedRAMP|\bNIST\b|\bCMMC\b|\bPCI\b|compliance\b|regulat(ory|ed|ions)/i, 'design-access vendors'],
  ['SSO, OAuth and SAML', /\bSSO\b|single sign-on|OAuth|\bSAML\b|OpenID|\bOIDC\b|Okta/i, 'signin'],
  ['Data privacy (HIPAA, GDPR)', /HIPAA|GDPR|CCPA|\bPII\b|\bPHI\b|data privacy|privacy (laws|regulations)|(governance|access controls),? (and )?privacy\b|privacy (in mind|for sensitive)/i, 'health'],
  ['ITIL and IT service management', /\bITIL\b|\bITSM\b|service management|change advisory|service desk|help ?desk/i, 'it-desk'],
  ['ServiceNow', /ServiceNow/i, 'it-desk'],
  ['IT hardware and end-user support', /desktops?|laptops?|printers?|end[- ]user|hardware (support|troubleshooting)|imaging|peripherals/i, 'it-desk hw'],
  ['Server hardware and data center operations', /data cent(er|re)|\bservers?\b|\bracks?\b|cabling|\bRAID\b|IPMI|\bBMC\b|bare[- ]metal/i, 'dc-power hw'],
  ['Power and cooling (electrical, mechanical)', /\bUPS systems?|backup generators?|switchgear|cooling|\bHVAC\b|electrical (systems|infrastructure|engineering|equipment)|mechanical (systems|engineering|equipment)|chillers?|\bMEP\b|power (distribution|systems|infrastructure)/i, 'dc-power dc-plant'],
  // ------------------------------------------------ web and integration
  ['REST APIs', /\bREST(ful)?\b|\bAPIs?\b/, 'api'],
  ['Webhooks', /webhooks?/i, 'api'],
  ['JSON and XML', /\bJSON\b|\bXML\b|\bYAML\b/, 'api'],
  ['GraphQL', /GraphQL/i, 'api'],
  ['Postman and API testing tools', /Postman|curl\b|API testing/i, 'api-fault'],
  ['Integrations between systems', /integrations?\b|connectors?\b|\biPaaS\b|MuleSoft|Boomi|Workato/i, 'design-connect'],
  ['File transfer and EDI (SFTP, CSV feeds)', /\bSFTP\b|\bFTP\b|\bEDI\b|flat files?|CSV/, 'design-connect'],
  ['Healthcare data standards (HL7, FHIR)', /\bHL7\b|\bFHIR\b|\bEHRs?\b|electronic (health|medical) records?|DICOM|clinical data|claims data/, 'health', /HL7|FHIR|\bEHR\b|DICOM|clinical data|claims data/],
  ['Mobile apps (iOS, Android)', /\biOS\b|Android|mobile (app|SDK|development)/, 'mobile'],
  ['Browser developer tools', /DevTools|developer tools|browser|HAR file|Charles Proxy/i, 'browser'],
  // ------------------------------------------------ data
  ['Data pipelines and ETL/ELT', /\bETL\b|\bELT\b|data pipelines?|pipelines? (for|of) data|data ingestion|ingest|data engineering|data transformation|transform(ing)? data|Fivetran|Airbyte/i, 'pipes'],
  ['Airflow and orchestration', /Airflow|Dagster|Prefect|orchestrat/i, 'pipes'],
  ['dbt', /\bdbt\b/i, 'dbt'],
  ['Spark and PySpark', /\bSpark\b|PySpark/, 'stream'],
  ['Kafka and streaming', /Kafka|Kinesis|Flink|streaming (data|pipelines|platform)|real-time (data|pipelines|streaming)|event streaming/i, 'stream'],
  ['Hadoop, Hive and big data', /Hadoop|\bHive\b|HDFS|\bYARN\b|[Bb]ig [Dd]ata/, 'stream'],
  ['Databricks', /Databricks|Delta Lake|Unity Catalog/i, 'warehouse stream'],
  ['Snowflake', /Snowflake/i, 'warehouse'],
  ['BigQuery', /BigQuery/i, 'warehouse'],
  ['Redshift', /Redshift/i, 'warehouse'],
  ['Data warehouses and lakehouses', /data ?warehous|lakehouse|data lakes?|warehouse (design|modeling)|cloud data platforms?/i, 'warehouse'],
  ['PostgreSQL', /Postgre(SQL|s)/i, 'db-choose db-slow'],
  ['MySQL', /MySQL|MariaDB/i, 'db-choose db-slow'],
  ['SQL Server', /SQL Server|T-SQL|\bSSIS\b|\bSSRS\b|\bMSSQL\b/i, 'db-choose'],
  ['Oracle Database', /Oracle (Database|DB|SQL)|PL\/SQL|\bOracle\b(?! Cloud| Fusion| ERP| NetSuite)/, 'db-choose'],
  ['NoSQL databases (MongoDB, DynamoDB, Cassandra)', /NoSQL|MongoDB|DynamoDB|Cassandra|Redis|Cosmos ?DB/i, 'dynamo db-choose'],
  ['Relational databases', /relational databases?|\bRDBMS\b|database (administration|management|design|systems)/i, 'db-choose'],
  ['Query tuning and indexes', /query (optimi[sz]ation|performance|tuning)|performance tuning|indexing|execution plans?|optimi[sz](e|ing) (queries|SQL)/i, 'db-slow', /slow quer|execution plan|query plan|\bEXPLAIN\b|indexes|index scan|query tuning/i],
  ['Advanced SQL (window functions, CTEs, stored procedures)', /window functions?|\bCTEs?\b|stored procedures?|complex (SQL|queries)|advanced SQL/i, 'sql'],
  ['Data modeling', /data model|dimensional model|star schema|\bKimball\b|schema design|data vault/i, 'model'],
  ['Data quality and validation', /data quality|data validation|data integrity|validat(e|ing) data|data accuracy|data cleans|data hygiene/i, 'quality'],
  ['Data governance, lineage and catalogs', /data governance|lineage|data catalog|metadata|Collibra|Alation|master data/i, 'quality'],
  ['Data migration and mapping', /data migration|data mapping|migrat(e|ing) data|data conversion/i, 'db-change', /migrat|data mapping|cutover/i],
  ['Reconciliation and audits of numbers', /reconcil/i, 'reconcile'],
  ['Excel', /\bExcel\b|spreadsheets?|pivot tables?|VLOOKUP|XLOOKUP/, 'excel'],
  ['Excel automation (VBA, Power Query, macros)', /\bVBA\b|Power Query|macros?\b/i, 'excel'],
  ['Google Sheets and Workspace', /Google (Sheets|Workspace|Docs|Suite)|\bG ?Suite\b|Apps Script/i, 'worktools excel'],
  ['Dashboards and reporting', /dashboards?|reporting\b(?! (to|directly|line|relationship|structure))|build(ing)? reports|reports? (and dashboards|development|for)|ad[- ]hoc (reports|analys)|business intelligence|\bBI\b/i, 'dash'],
  ['Data visualization', /data visuali[sz]|visuali[sz]ations?/i, 'dash', /visuali[sz]|\bcharts?\b/i],
  ['Power BI', /Power ?BI|\bDAX\b|Microsoft Fabric/i, 'powerbi'],
  ['Tableau', /Tableau/i, 'looker'],
  ['Looker', /\bLooker\b|LookML/, 'looker'],
  ['Other BI tools (Sigma, Domo, Qlik, Metabase)', /\bSigma\b(?<!(Six|Two) Sigma)|\bDomo\b|\bQlik|Metabase|ThoughtSpot|Mode Analytics|Hex\b/i, 'worktools looker'],
  ['Data analysis', /data analy|analy[sz](e|ing) (data|trends|large|usage|results)|analytical skills|data-driven insights|derive insights/i, 'bizcase', /data analy|analy[sz]e|analysis/i],
  ['Statistics', /statistic|regression|hypothesis|probabilit|significance/i, 'stats'],
  ['A/B testing and experiments', /A\/B|experiment(s|ation|al design)?\b/i, 'stats'],
  ['Forecasting', /forecast/i, 'salesops ship-data'],
  ['Metrics and KPIs', /\bKPIs?\b|metrics?\b|key performance/i, 'metrics'],
  ['SaaS business metrics (ARR, churn, retention)', /\bARR\b|\bMRR\b|churn|\bNRR\b|net revenue retention|unit economics|\bLTV\b|\bCAC\b|bookings/i, 'metrics'],
  ['Financial analysis and modeling', /financial (analysis|model|reporting|statements)|\bFP&A\b|budget(s|ing)?\b|\bP&L\b|variance analysis|accounting|GAAP/i, 'pm-budget'],
  // ------------------------------------------------ AI and machine learning
  ['LLMs (large language models)', /\bLLMs?\b|large language models?|foundation models?|GPT|Claude\b|Gemini|OpenAI|Anthropic/, 'aicost rag'],
  ['Generative AI', /generative AI|GenAI|Gen AI/i, 'rag agents'],
  ['AI agents and agentic workflows', /(?<!(Procurement|Purchasing|insurance|estate|human|live|call center|contact center) )(?<!brokers and )\bagents?\b(?!\/Front| level| to source)|agentic/i, 'agents', /\bagents?\b|agentic/],
  ['RAG and vector search', /\bRAG\b|retrieval[- ]augmented|vector (databases?|search|stores?)|embeddings?|semantic search|Pinecone|pgvector/i, 'rag'],
  ['Prompt engineering', /prompt(s|ing| engineering| design)?\b/i, 'aieval rag'],
  ['LLM evaluation and testing', /\bevals?\b|evaluation (of|for) (AI|LLM|models)|LLM evaluation|model evaluation|evaluat(e|ing) (AI|LLM|model)|hallucination|faithfulness/i, 'aieval'],
  ['AI frameworks (LangChain, LangGraph, LlamaIndex)', /LangChain|LangGraph|LlamaIndex|CrewAI|AutoGen|DSPy|Semantic Kernel/i, 'agents'],
  ['MCP and tool calling', /\bMCP\b|Model Context Protocol|tool[- ]calling|function[- ]calling|tool use/i, 'agents'],
  ['AI guardrails, safety and governance', /guardrails?|responsible AI|AI (governance|safety|ethics|risk)|model risk/i, 'agents aieval'],
  ['AI coding tools (Claude Code, Copilot, Cursor)', /Claude Code|GitHub Copilot|(?<!(Microsoft|365|Claude and|Claude or) )\bCopilot\b(?! (Studio|experiences))|\bco-pilots?\b|Cursor\b|Codex|AI[- ](coding|assisted (coding|development))|Windsurf|\bcoding agents?\b|[Vv]ibe[- ]coding|AI assistants?\b[^.]{0,40}\b(write|debug)[^.]{0,30}\b(SQL|code)|debugging with Claude/, 'ai-tools'],
  ['AI tools at work', /AI tools|AI-first|ChatGPT|use of AI|using AI|leverag(e|ing) AI|AI (adoption|literacy|fluency|assistants?|productivity)/i, 'ai-tools'],
  ['Machine learning', /machine learning|\bML\b|predictive model|classification|clustering|scikit|XGBoost/, 'ml'],
  ['Deep learning frameworks (PyTorch, TensorFlow)', /PyTorch|TensorFlow|Keras|(?<!(companies|customers|clients|brands|industries) (like|including|such as) [^.]{0,120})Hugging ?Face/i, 'ml'],
  ['MLOps and model deployment', /MLOps|model (deployment|serving|monitoring)|MLflow|Kubeflow|feature store/i, 'ml aicost'],
  ['Fine-tuning', /fine[- ]tun/i, 'aicost'],
  ['NLP and text analytics', /\bNLP\b|natural language processing|text (analytics|classification|mining)/i, 'ml'],
  ['GPU, HPC and AI infrastructure', /\bGPUs?\b|\bCUDA\b|NVIDIA|AI infrastructure|inference (infrastructure|serving)|\bvLLM\b|\bHPC\b|Slurm|InfiniBand|RDMA|\bRoCE\b/i, 'aicost'],
  // ------------------------------------------------ business tools
  ['Salesforce', /Salesforce|\bSFDC\b|Sales Cloud|Service Cloud/i, 'crm-data'],
  ['HubSpot', /HubSpot/i, 'worktools crm-data'],
  ['CRM systems in general', /\bCRMs?\b/, 'crm-data'],
  ['Support ticketing tools (Zendesk, Jira Service Management)', /Zendesk|Freshdesk|\bIntercom\b|Jira Service|ticketing (or case management )?(system|tool|platform)s?|case management (system|tool|platform)s?|help desk software/i, 'worktools reply'],
  ['Jira', /\bJira\b/i, 'worktools pm-agile'],
  ['Confluence and wikis', /Confluence|wikis?\b|Notion\b/i, 'worktools reply'],
  ['Slack and Teams', /\bSlack\b|Microsoft Teams|MS Teams/, 'worktools'],
  ['Microsoft Office and 365', /Microsoft (Office|365)|MS Office|Office 365|\bM365\b|PowerPoint|\bWord\b|Outlook/, 'excel'],
  ['SharePoint and Power Platform', /SharePoint|Power Automate|Power Apps|Power Platform|Dataverse|Copilot Studio/i, 'worktools powerbi'],
  ['Project tools (Smartsheet, MS Project, Asana, Monday)', /Smartsheet|MS Project|Microsoft Project|\bAsana\b|monday\.com|Monday\b|Wrike|Airtable/, 'plan'],
  ['ERP systems (SAP, Oracle, NetSuite, Workday)', /\bERP\b|\bSAP\b|NetSuite|Oracle (ERP|Fusion|EBS)|Workday|Dynamics 365|Epicor|Deltek/, 'dc-supply products'],
  ['Customer success tools (Gainsight, ChurnZero)', /Gainsight|ChurnZero|Totango|Vitally|(?<!General )\bCatalyst\b/, 'worktools tam-account'],
  ['No-code automation (Zapier, Make, n8n, Clay)', /Zapier|\bMake\.com|\bn8n\b|\bClay\b|Workato|no-code|low-code/i, 'design-connect gtm-build'],
  ['Procore, P6 and construction software', /Procore|Primavera|\bP6\b|CxAlloy|AutoCAD|Bluebeam|Revit/, 'procore p6'],
  ['CMMS and DCIM tools', /\bCMMS\b|\bDCIM\b|maintenance management system|asset management (system|tool|software)/i, 'dc-capacity'],
  // ------------------------------------------------ customer work
  ['Technical support and customer issue resolution', /technical support|customer support|support (tickets|cases|queue|engineer)|resolv(e|ing) (customer|technical|issues)|customer issues|customer service|tickets?\b|triag/i, 'reply rounds-support'],
  ['Escalation management', /escalat/i, 'reply incident'],
  ['SLAs and response times', /\bSLAs?\b|service level|response times?/i, 'reply'],
  ['Customer communication', /customer(-| )(facing|communication)|client(-| )facing|communicat\w* with (customers|clients)|customer interactions?/i, 'reply roleplay', /customer (call|update|reply|message|email|facing)|first reply|talk(ing)? (to|with) (the |a )?customer|role play|client(-| )facing/i],
  ['Customer onboarding and implementation', /customer onboarding|onboard(ing)? (new )?(customers|clients|partners|users|accounts)|go-?live|implementations?\b(?= (projects?|managers?|engineers?|specialists?|consultants?|process|services|plans?|lifecycle|teams?))|customer implementations?|software implementations?|rollouts?\b/i, 'tam-account'],
  ['Customer success, retention and renewals', /customer success|client success|renewals?|churn|customer (health|retention|adoption|satisfaction)|product adoption|drive adoption|\bCSAT\b|\bNPS\b/i, 'tam-account'],
  ['Account management, upsell and QBRs', /account (management|manager|planning)|upsell|cross-sell|expansion|\bQBRs?\b|business reviews?/i, 'tam-account'],
  ['Customer training and enablement', /customer training|train(ing)? (customers|clients|users|end[- ]users|partners|internal teams|teams)|enablement|workshops?|webinars?|training (sessions|materials|programs|content)/i, 'explain tam-account'],
  ['Product demos and presentations', /\bdemos?\b|demonstrat|presentations?|present(ing)? (to|findings)/i, 'discovery'],
  ['Discovery and requirements gathering', /discovery|requirements? (gathering|elicitation|analysis)|gather(ing)? requirements|business requirements|user stories/i, 'discovery pm-agile'],
  ['Proofs of concept and pilots', /proofs? of (concept|value)|\bPOCs?\b|\bPOVs?\b|pilots?\b|prototyp/i, 'pilot'],
  ['RFPs and security questionnaires', /\bRFPs?\b|\bRFIs?\b|security questionnaires?|proposals?\b/i, 'pilot'],
  ['Product feedback and voice of the customer', /product feedback|voice of (the )?customers?|feature requests?|feedback to (the )?(internal )?(product|engineering|R&D|help shape)|(feedback|insights)( and [^.]{0,40})? (with|to) (the )?(product|engineering)|(product|engineering) teams?, translating (customer|client) feedback|(customer|client) (feedback|insights) (into|to improve|for) (the )?(product|roadmap)|(customer|client) feedback and insights to relay|provide customer insights|close the loop with product|customer advoca|advocate for (the )?customers?/i, 'angry tam-account'],
  ['Sales engineering and pre-sales', /pre-?sales|sales engineer|solutions? engineer|technical (win|sales)/i, 'rounds-solutions discovery'],
  ['Sales and revenue operations', /revenue operations|\bRevOps\b|sales operations|sales ops|\bGTM\b|go-to-market|pipeline (management|reviews?|hygiene)|territor|quota/i, 'salesops routing'],
  ['Consulting', /(?<!Solutions? )consult(ing|ative|ancy)\b(?! (appropriate|magazine))|(?<!(third-party|Solutions?) )\bconsultants?\b(?!,? (vendors|contractors))(?<!architects, consultants)/i, 'angry discovery vague'],
  ['Business cases and ROI', /business cases?|\bROI\b|cost[- ]benefit|value realization|return on investment|value (assessments?|engineering)/i, 'bizcase pilot'],
  // ------------------------------------------------ communication and work habits
  ['Written and verbal communication', /communicat/i, 'explain reply', /communicat|plain words|explain/i],
  ['Technical writing and documentation', /documentation|document(ing)? (processes|procedures|solutions|findings|issues)|technical writ|knowledge base|help (center|articles)|\bFAQs?\b/i, 'reply', /documentation|runbooks?|knowledge base|README|design doc|write-?up|written answers?/i],
  ['Explaining technical ideas to non-technical people', /non-?technical|technical concepts|translat(e|ing) (technical|complex)|complex (technical )?(concepts|ideas|topics)/i, 'explain', /plain (words|English|language)|non-?technical|without (the )?(jargon|technical detail)|layperson/i],
  ['Executive communication', /executives?|leadership (teams?|updates)|senior (leaders|stakeholders)|C-?(level|suite)/i, 'leader risk'],
  ['Stakeholder management', /stakeholders?/i, 'pm-people'],
  ['Cross-functional collaboration', /cross-?functional|collaborat|partner(ing)? (with|closely)/i, 'pm-people stories', /cross-?functional|collaborat|another team|other teams|team you do not manage/i],
  ['Problem solving', /problem[- ]solv|solve (complex|problems)|analytical (thinking|skills)|critical thinking/i, 'method vague', /problem[- ]solv|critical thinking|break (it )?down/i],
  ['Attention to detail', /attention to detail|detail[- ]oriented|accuracy|meticulous/i, 'quality stories', /detail|accura/i],
  ['Prioritization and time management', /prioriti[sz]|time management|multi-?task|organi[sz]ational|highly organi[sz]ed|manage (multiple|competing)|deadlines/i, 'stories pm-people', /prioriti|deadline|several tasks|multi-?task/i],
  ['Working with ambiguity and fast pace', /ambigu|fast-?paced|self-?starter|autonom|work(s|ing)? independently|start-?up (environment|experience|pace)|under pressure/i, 'vague stories', /ambigu|startup|vague/i],
  ['Ownership and initiative', /ownership|bias for action|proactive|tak(e|ing) (the )?initiative|show(s|ing)? initiative/i, 'stories', /ownership|initiative|bias for action/i],
  ['Mentoring and coaching', /mentor|coach/i, 'stories'],
  ['Customer empathy and relationship building', /empath|relationships?\b|rapport|trust(ed)? (advisor|partner)|interpersonal/i, 'roleplay angry', /empath|relationship|rapport|trust/i],
  ['Facilitation and running meetings', /facilitat|run(ning)? meetings|workshops?/i, 'pm-people'],
  ['Negotiation, influence and conflict', /negotiat|influenc|conflict/i, 'vendors objections stories'],
  // ------------------------------------------------ projects, programs and operations
  ['Project management', /project management|manag(e|ing) projects|project (plans?|coordination|delivery|lifecycle)/i, 'plan', /project (plan|manager|management|schedule|scope|charter)|work breakdown|\bWBS\b/i],
  ['Program management', /program management|manag(e|ing) programs|programs? (delivery|governance)/i, 'plan pm-people', /program manag/i],
  ['Agile and Scrum', /Agile|Scrum|Kanban|sprints?\b|user stories|acceptance criteria/i, 'pm-agile'],
  ['Product management and roadmaps', /product management|roadmaps?|backlogs?|product requirements|\bPRDs?\b/i, 'pm-agile'],
  ['Risk management', /risk (management|assessment|mitigation|register|identification)|manag(e|ing) risks?|mitigat/i, 'pm-risk'],
  ['Change management', /change management|change control|change requests?|organizational change/i, 'pm-risk changes'],
  ['Scheduling and critical path', /critical path|\bCPM\b|project schedul|schedul(e|ing) (tools|software|management|development|updates|analysis)|master schedule|milestones?|Gantt|\bP6\b/i, 'plan p6'],
  ['Budget and cost tracking', /budgets?|cost (tracking|control|reports?|management|estimat)|earned value|\bEVM\b|capex|opex/i, 'pm-budget'],
  ['Process improvement, Lean and Six Sigma', /process improvement|continuous improvement|\bLean (Six Sigma|manufacturing|principles|methodolog)|Six Sigma|Kaizen|streamlin|(optimi[sz]|improv)(e|ing) (processes|workflows|operations|efficiency)/i, 'ie', /process improvement|continuous improvement|\blean\b|Six Sigma|Kaizen|streamlin|bottleneck|process simpler|simplif/i],
  ['Business analysis and process mapping', /business analy|process (mapping|flows?|documentation|design)|workflow (design|analysis)|current[- ]state|future[- ]state|\bBPMN\b/i, 'pm-agile it-analyst'],
  ['Vendor management and procurement', /vendor (management|relationships?|performance|coordination|selection)|manag(e|ing) (third-party )?vendors|procure|purchas(e|ing) (orders?|agents?|requisitions?)|purchasing|sourcing|supplier (management|relationships?|performance|quality)|contract (management|negotiation|administration|compliance)/i, 'vendors'],
  ['Supply chain, inventory and logistics', /supply chain|inventory|logistics|freight|warehous(e|ing) operations|demand planning|supply planning|\bMRP\b/i, 'dc-supply ship-data'],
  ['Capacity planning', /capacity (planning|management|forecast)/i, 'dc-capacity'],
  ['PMP or project certifications', /\bPMP\b|\bCAPM\b|\bPMI\b|Certified Scrum|\bCSM\b|PMI-ACP|\bSAFe\b/, 'plan', /PMP|PMI|certif/],
  ['IT certifications (CompTIA, CCNA)', /CompTIA|\bA\+|Network\+|Security\+|\bCCNA\b|\bCCNP\b|\bMCSA\b|\bRHCSA\b|\bCKA\b|\bCISSP\b/, 'it-desk', /CompTIA|CCNA|certif/],
  // ------------------------------------------------ domains
  ['SaaS and B2B software', /\bSaaS\b|B2B software|enterprise software/i, 'metrics'],
  ['Healthcare', /health ?care (industry|data|technology|organi[sz]ations|clients|customers|providers|systems|IT|software|space)|healthcare\b(?! (benefits|coverage|plans?|insurance|options|administration))|clinical|\bpatients\b|patient (care|data|records?|safety|outcomes|experience|engagement)|(?<!animal )\bhospitals?\b(?![^.]{0,60}veterinar|-provider)|(?<!(companies|customers|clients|brands|industries) (like|including|such as) [^.]{0,120})pharma|\bpayers?\b/i, 'health', /health ?care|clinical|patients?\b|hospital|HIPAA/i],
  ['Financial services and banking', /financial services|banking|\bbanks?\b|fintech|lending|credit (cards?|risk)|mortgage|capital markets/i, 'credit payments'],
  ['Payments', /payments? (processing|industry|networks?|platforms?|infrastructure|methods|systems|gateways?|processors?|rails|data)|card networks?|\bacquir(er|ing) banks?|card issuers?|\bPCI\b|checkout|payment flows?/i, 'payments'],
  ['Advertising technology', /\bad[- ]?tech\b|programmatic (advertising|ads?|media|ecosystem|buying|trading)|header bidding|Prebid|\bDSPs?\b|(?<!Plans \()\bSSPs?\b|\bad (serving|servers?|exchanges?|operations|ops)\b|\b(ad|advertising|media) impressions|impressions (served|delivered)/i, 'ind-ad'],
  ['Government and public sector', /public sector|government (agencies|customers|clients|contracts?|contracting|programs?|entities)|federal (agencies|government|customers|clients|contracts?|civilian)|state and local|\bFOIA\b|county (government|agencies|departments)|\bGovCon\b/i, 'gov oa-gov'],
  ['Construction and data center builds', /construction|commissioning|general contractor|subcontract|change orders?/i, 'dc-build vendors changes'],
  ['Manufacturing and semiconductors', /manufactur|semiconductor|\bfab\b|wafer|yield/i, 'ie'],
  ['Ecommerce and retail', /e-?commerce|(?<!(companies|customers|clients|brands|industries) (like|including|such as) [^.]{0,120})\bretail(ers?)?\b|(?<!(companies|customers|clients|brands|industries) (like|including|such as) [^.]{0,120})Shopify(?!,\s*[A-Z][\w+]*,)|merchant/i, 'payments'],
  ['Security products and threat tools', /cybersecurity (products|tools|platforms|space|workflows|frameworks|operations)|security (products|vendors?|tools|platforms)|threat (detection|intelligence|hunting|models?|actors)|\bSIEM\b|\bEDR\b|\bSOAR\b|identity security/, 'websec']
];

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const JDS = path.join(ROOT, 'career-data', 'jds'), SITE = path.join(ROOT, 'site');
const argv = process.argv.slice(2), flag = (k) => argv.includes('--' + k), opt = (k, d) => (argv.includes('--' + k) ? argv[argv.indexOf('--' + k) + 1] : d);
const TOP = Number(opt('top', 100)), MIN = Number(opt('min', 1)), FAMILY = opt('family', '');

// ------------------------------------------------ the site: subjects, job families, and every text a reader sees
const ctx = vm.createContext({ window: {}, console });
const load = (rel) => vm.runInContext(fs.readFileSync(path.join(SITE, rel), 'utf8'), ctx, { filename: rel });
load('data/files.js');
Object.values(ctx.window.DATA_FILES).flat().filter((f) => !/^data\/charts\//.test(f) || fs.existsSync(path.join(SITE, f))).forEach(load);
const W = ctx.window;
const subjects = new Map([].concat(...W.SUBJECTS.map((g) => g.list)).map((s) => [s.id, s]));
const families = W.PATHS.jobs.map((j) => ({ id: j.id, re: new RegExp(j.match, 'i') }));
const plain = (s) => String(s || '').replace(/<[^>]+>/g, ' ').replace(/&[a-z]+;/g, ' ').replace(/\[\[[^\]]*\]\]/g, ' ');
const items = [];
const add = (head, body) => items.push({ head: plain(head), text: plain(head) + ' ' + plain(typeof body === 'string' ? body : JSON.stringify(body)) });
W.GUIDE.forEach((g) => (g.html || JSON.stringify(g.blocks || '')).split(/<h3[^>]*>/).forEach((part, i) => add(i ? part.split('</h3>')[0] : g.title, part)));
Object.values(W.INTERVIEW).forEach((G) => ['topics', 'patterns', 'scenarios'].forEach((k) => (G[k] || []).forEach((t) => add(t.title || t.name, t))));
W.GLOSSARY.forEach((t) => add(t.term + ' ' + (t.full || ''), t));
W.QUESTIONS.forEach((q) => add('', [q.q, q.o, q.e]));
W.SCEN.forEach((s) => add(s.title, s));
subjects.forEach((s) => add(s.name + '. ' + s.can, ''));
const B = W.BEHAVIORAL || {};
(B.clusters || []).forEach((c) => add(c.label, ''));
(B.prompts || []).concat(B.choices || []).forEach((p) => add('', p));

// ------------------------------------------------ the postings
const weightOf = { Applied: 2, Assessment: 2, Interview: 2 };
const tracker = new Map();
fs.readFileSync(path.join(ROOT, 'career-data', 'data', 'applications.md'), 'utf8').split('\n').forEach((l) => {
  const c = l.split('|').map((x) => x.trim());
  if (/^\d+$/.test(c[1] || '')) tracker.set(Number(c[1]), { role: c[4], status: c[6] });
});
const textOf = (f) => (f.endsWith('.pdf') ? execFileSync('pdftotext', ['-layout', path.join(JDS, f), '-'], { encoding: 'utf8' }) : fs.readFileSync(path.join(JDS, f), 'utf8'));
const titleOf = (t, f) => (t.match(/^\W*Title:\**\s*(.+)$/m) || t.match(/^#\s*(.+?):\s/m) || [0, f.split('_')[2].replace(/-/g, ' ')])[1];
const BOILER = /benefit|arbitration|critical illness|employer contributions?|insurance (premiums|coverage|plans?|benefits?|options)|\b(life|health|medical|dental|disability|accident|hospital|pet|supplemental|vision|AD&D) insurance|dental|vision (insurance|coverage|care|plans?)|401\(?k|paid time|\bPTO\b|parental|wellness|equal (employment )?opportunity|\bEEO|disabilit|veteran|accommodation|background check|drug|e-?verify|sponsorship|salary|compensation|pay range/i;
const HEAD = /^\W*(Source|URL|Apply|Retrieved|Fetched|Read|Posted|Pay|Salary|Location|Job ID|Conditions|Employer|Hiring organization)\b[^:]*:/i;
const PREF = /prefer|nice[ -]to[ -]have|bonus|\ba plus\b|desired|ideal(ly)?|good to have|stand out|extra credit/i;
const postings = fs.readdirSync(JDS).filter((f) => /\.(md|pdf)$/.test(f)).sort().map((f) => {
  const raw = textOf(f), row = tracker.get(Number(f.slice(0, 3))) || {};
  const title = row.role || titleOf(raw, f), fam = (families.find((x) => x.re.test(title)) || { id: 'other' }).id;
  let pref = false; // a line is preferred if it says so, or if the last short heading above it did
  const lines = raw.split('\n').filter((l) => !HEAD.test(l) && !BOILER.test(l)).map((l) => {
    const t = l.trim(), heading = t && t.length < 80 && !/[.;,]$/.test(t);
    if (heading) pref = PREF.test(t);
    return { l, pref: pref || PREF.test(t) };
  });
  return { f, title, fam, status: row.status || 'not tracked', w: weightOf[row.status] || 1, lines };
}).filter((p) => !FAMILY || p.fam === FAMILY);

// ------------------------------------------------ count and score
const rows = SKILLS.map(([name, re, subj, siteRe = re]) => {
  const r = { name, n: 0, req: 0, wt: 0, fam: {}, subj: subj.split(' ').filter(Boolean) };
  postings.forEach((p) => {
    const hit = p.lines.filter((x) => re.test(x.l));
    if (!hit.length) return;
    r.n++; r.wt += p.w; r.fam[p.fam] = (r.fam[p.fam] || 0) + 1;
    if (hit.some((x) => !x.pref)) r.req++;
  });
  const missingSubj = r.subj.filter((s) => !subjects.has(s));
  if (missingSubj.length) console.error('warning: ' + name + ' names unknown subject ' + missingSubj.join(' '));
  r.items = items.filter((x) => siteRe.test(x.text)).length;
  r.heads = items.filter((x) => siteRe.test(x.head)).length;
  r.score = r.subj.length && !missingSubj.length && r.heads && r.items >= 5 ? 'Covered' : r.items ? 'Shallow' : 'Missing';
  return r;
}).filter((r) => r.n >= MIN && (!flag('gaps') || r.score !== 'Covered')).sort((a, b) => b.n - a.n || b.wt - a.wt || a.name.localeCompare(b.name));

if (opt('show')) {
  const q = opt('show').toLowerCase(), sk = SKILLS.find((x) => x[0].toLowerCase() === q) || SKILLS.find((x) => x[0].toLowerCase().includes(q));
  if (!sk) { console.log('No skill matches ' + opt('show')); process.exit(1); }
  const re = sk[3] || sk[1];
  console.log(sk[0] + ': ' + items.filter((x) => re.test(x.text)).length + ' site items. Headings:\n' + items.filter((x) => re.test(x.head)).map((x) => '  ' + x.head.trim().slice(0, 120)).join('\n'));
  const hits = postings.map((p) => [p.f, p.lines.find((x) => sk[1].test(x.l))]).filter((x) => x[1]);
  console.log('\nPostings that name it: ' + hits.length + ' (file, then the words around the first match)');
  hits.forEach(([f, x]) => { const i = x.l.search(sk[1]); console.log('  ' + f.slice(0, 40) + '  ' + x.l.slice(Math.max(0, i - 40), i + 60).replace(/\s+/g, ' ').trim()); });
  process.exit(0);
}
if (flag('json')) { console.log(JSON.stringify(rows.slice(0, TOP), null, 1)); process.exit(0); }
const fams = (r) => Object.entries(r.fam).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([k, v]) => k + ' ' + v).join(', ');
const applied = postings.filter((p) => p.w > 1).length;
console.log('Postings: ' + postings.length + (FAMILY ? ' in family ' + FAMILY : '') + ' (' + applied + ' Applied, Assessment or Interview). Site items searched: ' + items.length + '.');
const all = rows.length, by = (s) => rows.filter((r) => r.score === s).length;
console.log('Skills listed: ' + all + '. Covered ' + by('Covered') + ', Shallow ' + by('Shallow') + ', Missing ' + by('Missing') + '.\n');
console.log('| # | Skill | Postings | Req | Wt | Top families | Subject | Site items | Headings | Coverage |');
console.log('|---|---|---|---|---|---|---|---|---|---|');
rows.slice(0, TOP).forEach((r, i) => console.log(['', i + 1, r.name, r.n, r.req, r.wt, fams(r), r.subj.join(' ') || '-', r.items, r.heads, r.score, ''].join(' | ').trim()));

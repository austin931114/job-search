# Story Bank — Master STAR+R Stories

Your reusable interview stories. Evaluations (Block F), `interview-prep` and `interview/debrief` add to this file; `npm run star`, `negotiation-roi.mjs` and `story-provenance-check.mjs` read it. Aim for 5-10 deep stories you can bend to almost any behavioral question, not 100 shallow ones.

## Entry format

Every story is a `### ` block in exactly this shape. The readers match it literally, so:

- One field per line, each starting with its bold label.
- `**A (Action):**` is required. A block without it is invisible to `npm run star`.
- The `### ` heading and the field labels stay in **English**, whatever language the story itself is written in.
- Never paste Block F table rows here. Turn each row into a block.
- Do not add a `**Provenance:**` line when writing from an evaluation: an evaluation does not get to vouch for its own figures. Without a marker, `story-provenance-check.mjs` sorts each figure by `cv.md`: `existing` when the same number appears there in context, `supportedByResume` when `cv.md` supports the fact but not the number, otherwise `derived-unverified`.
- When the user answers for a story's figures, add `**Provenance:**` followed by exactly one of `source: cv.md`, `user-stated YYYY-MM-DD` or `user-cannot-confirm`, alone on its line. Any text after the value makes the readers ignore the marker.
- Other single-line `**Label:** value` lines are allowed and ignored by the readers. Keep tables and `#`/`##` headings out of a story, since the readers stop at them, and keep code fences out too, since their content is skipped.

```markdown
### [Theme] Story Title
**Source:** Report #NNN — Company — Role
**S (Situation):** The context, in one line.
**T (Task):** What you were responsible for.
**A (Action):** What you did, specifically.
**R (Result):** What changed, with figures only if they are in cv.md.
**Reflection:** What you learned or would do differently.
**Best for questions about:** leadership, ambiguity, stakeholder conflict
```

## Stories

### [Automation] Validation automation at Stampin' Up!
**Source:** Report #001 - CoreSite - Data Center Capacity Analyst
**S (Situation):** At Stampin' Up!, Spark ETL pipelines loaded JSON from OAuth REST APIs into Azure Synapse Analytics and Azure Data Lake Storage.
**T (Task):** Make validation of the loaded data faster.
**A (Action):** Wrote parallel automation scripts in C#, Bash, and SQL plus Great Expectations data quality checks.
**R (Result):** Cut validation time 50%.
**Reflection:** Checks that run on every load keep accuracy from depending on who runs the report.
**Best for questions about:** automation, efficiency, data quality, process improvement

### [Reporting] KPI dashboards for Aden
**Source:** Report #001 - CoreSite - Data Center Capacity Analyst
**S (Situation):** As a solution engineer for Aden since Oct 2024, worked with high-throughput enterprise data.
**T (Task):** Give the team a way to track KPIs.
**A (Action):** Developed the backend API and data pipelines to handle high-throughput enterprise data, then built interactive business intelligence dashboards for KPI tracking.
**R (Result):** Interactive BI dashboards for KPI tracking, built on the new pipelines (cv.md gives no usage figure; add one only if you have it).
**Reflection:** A dashboard is only as good as the pipeline under it.
**Best for questions about:** dashboards, data visualization, reporting, KPIs

### [Data Accuracy] Lost rows in the Proptimal extraction pipeline
**Source:** Report #001 - CoreSite - Data Center Capacity Analyst
**S (Situation):** The PDF and spreadsheet extraction pipeline built for Proptimal, a pre-launch AI financial modeling platform for commercial real estate, was losing rows from rent rolls.
**T (Task):** Find why rows were lost and read every row.
**A (Action):** Troubleshot the lost rows and moved extraction to parallel 2-page PDF windows.
**R (Result):** Rows read from a 300-unit rent roll went from 40 to all 301, and a 22-page read went from 87s to 29s.
**Reflection:** Compare record counts against the source before trusting a report.
**Best for questions about:** troubleshooting, data accuracy, attention to detail, root cause analysis

### [Efficiency] Support processing time at Volvo Cars
**Source:** Report #001 - CoreSite - Data Center Capacity Analyst
**S (Situation):** Customer support processing at Volvo Cars.
**T (Task):** Cut the time support processing took.
**A (Action):** Built a GPT-based text classification system.
**R (Result):** Cut customer support processing time by 90%.
**Reflection:** Look for the repeated manual step first; that is where automation pays.
**Best for questions about:** efficiency, automation, business impact

### [Leadership] Technical lead and product owner at Proptimal
**Source:** Report #001 - CoreSite - Data Center Capacity Analyst
**S (Situation):** Proptimal, a pre-launch AI financial modeling platform for commercial real estate.
**T (Task):** Lead a 4-engineer team as technical lead and product owner.
**A (Action):** Turned requirements into specs, assigned work, and reviewed code.
**R (Result):** cv.md gives no delivery figure; describe what the team shipped.
**Reflection:** Written specs keep work moving when people want different things.
**Best for questions about:** leadership, coordination, seeing initiatives through, stakeholder management

### [Capacity] Platform capacity at Volvo Cars
**Source:** Report #001 - CoreSite - Data Center Capacity Analyst
**S (Situation):** Volvo Cars ran an enterprise-scale distributed Spark platform on Azure.
**T (Task):** Design and run the platform infrastructure.
**A (Action):** Designed the Azure cloud architecture with Terraform infrastructure as code, and managed Kubernetes clusters and Helm-deployed microservices with high availability, autoscaling, logging, and metrics.
**R (Result):** A platform with high availability, autoscaling, logging, and metrics (no figure in cv.md).
**Reflection:** Compute capacity and floor capacity follow the same loop: measure use, find hot spots, plan ahead.
**Best for questions about:** capacity planning, utilization, monitoring, infrastructure

### [Performance] Warehouse performance at Yatta Ops
**Source:** Report #001 - CoreSite - Data Center Capacity Analyst
**S (Situation):** As a Business Intelligence Engineer at Yatta Ops, worked on the data warehouse and Microsoft SQL Server ETL.
**T (Task):** Make the warehouse faster and automate loading.
**A (Action):** Improved data warehouse performance and built automated ETL pipelines for Microsoft SQL Server.
**R (Result):** Improved data warehouse performance by 20%.
**Reflection:** Fix the slow query before adding another report on top of it.
**Best for questions about:** performance, speed of information delivery, business intelligence

### [Standards] Normalized CVE database at CrowdStrike
**Source:** Report #001 - CoreSite - Data Center Capacity Analyst
**S (Situation):** As a Data Science Intern at CrowdStrike, worked with cybersecurity threat data.
**T (Task):** Store CVE vulnerability data in one consistent form.
**A (Action):** Built a GCP BigQuery database of normalized CVE vulnerability data, plus a Llama-based classifier for cybersecurity threats.
**R (Result):** A normalized vulnerability database (no figure in cv.md).
**Reflection:** One standard format saves every later report from doing its own cleanup.
**Best for questions about:** data standards, record keeping, data modeling

### [Finance] Excel export for a financial modeling platform
**Source:** Report #001 - CoreSite - Data Center Capacity Analyst
**S (Situation):** Proptimal, a pre-launch AI financial modeling platform for commercial real estate, needed its models exported to Excel.
**T (Task):** Build an Excel export users could check.
**A (Action):** Developed a formula-driven Excel export verified against IronCalc recalculation.
**R (Result):** Made workbook builds 35% faster (2.4s to 1.5s).
**Reflection:** Finance users trust numbers they can trace to a formula.
**Best for questions about:** finance background, business operations, Excel, accuracy

### [Agentic] Human-in-the-loop LLM agent at Proptimal
**Source:** Report #004 - Dataiku - Sales Engineer (East)
**S (Situation):** Proptimal, a pre-launch AI financial modeling platform for commercial real estate, wanted an LLM to help edit financial models.
**T (Task):** Let the model suggest edits without letting it produce the numbers itself.
**A (Action):** Built a tool-calling LLM agent in Python (FastAPI, LiteLLM, Claude and GPT) with SSE streaming and human-in-the-loop approval: the model proposes edits, and a deterministic calculation engine computes every number.
**R (Result):** Every number comes from the calculation engine (no adoption figure in cv.md).
**Reflection:** Show the buyer where the person stays in control; that is the first question about any AI agent.
**Best for questions about:** AI agents, governance, product design, POCs, trust in AI output

### [Cost] Prompt caching at Proptimal
**Source:** Report #004 - Dataiku - Sales Engineer (East)
**S (Situation):** The Proptimal LLM agent sent long prompts and chat history on every turn.
**T (Task):** Lower the LLM cost of each agent turn.
**A (Action):** Added prompt caching and summarized the chat history.
**R (Result):** Cut uncached prompt tokens 69% per agent turn with prompt caching, and chat history 55% with summarization.
**Reflection:** Measure cost per turn early; enterprise buyers ask about it before they ask about features.
**Best for questions about:** cost control, LLM operations, efficiency, technical trade-offs

### [Fine-Tuning] Patent classification at UC Berkeley Haas
**Source:** Report #004 - Dataiku - Sales Engineer (East)
**S (Situation):** As an ML engineering consultant for UC Berkeley, Haas School of Business, worked with long patent texts.
**T (Task):** Classify patents more accurately and keep inference on long texts secure.
**A (Action):** Used Transformer classifiers and summarization, deployed local LLMs for secure inference on long patent texts, and fine-tuned GPT and Llama models with QLoRA and Unsloth.
**R (Result):** Raised patent classification accuracy from 62% to 71%.
**Reflection:** Be ready to say which change drove which part of the gain.
**Best for questions about:** model fine-tuning, the ML lifecycle, data security, research clients

### [Community] Guiding the Aden/Hive open-source project
**Source:** Report #004 - Dataiku - Sales Engineer (East)
**S (Situation):** As a solution engineer for Aden, worked on Aden/Hive, an 11,000+ star open-source AI project.
**T (Task):** Keep community contributions reliable.
**A (Action):** Reviewed community pull requests and set CI/CD best practices.
**R (Result):** Practices set for the project (no figure in cv.md).
**Reflection:** Giving clear technical feedback to people outside your team is the same skill as guiding a customer's engineers.
**Best for questions about:** technical guidance, communication with outside teams, code review, open source

### [Deployment] Cancer-detection model on AWS
**Source:** Report #004 - Dataiku - Sales Engineer (East)
**S (Situation):** A freelance client needed a cancer-detection model.
**T (Task):** Train the model and make it usable by other systems.
**A (Action):** Trained a semantic segmentation model and deployed it as an API on AWS.
**R (Result):** The semantic segmentation model for cancer detection reached 91% accuracy and was deployed as an API on AWS.
**Reflection:** Life sciences buyers ask how a model was validated; have that answer ready.
**Best for questions about:** model training and deployment, cloud ML, life sciences use cases

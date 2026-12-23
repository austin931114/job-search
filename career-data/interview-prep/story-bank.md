# Story Bank: Master STAR+R Stories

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
**Source:** Report #NNN, Company, Role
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

## Stories still needed (2026-12-23)

From the behavioral coverage checks of 2026-12-23: section 8 of `research_notes/Program and supply question bank/coverage-behavioral.md`, plus gap G4 of `coverage-pm-controls.md` (item 9). Each entry is a kind of real event, not a story. Write a story here only when a real event of that kind comes to mind; never make one up. Most important first. The practice prompts named are on the site's behavioral page.

1. **A conflict with a coworker or another team, and how it ended.** The real event: you and a teammate or another team disagreed about how to do the work; what each side wanted, what you said in the hard conversation, what was agreed, and how you worked together afterward. Answers: conflict with a coworker or team, teamwork, a colleague who let you down or did not pull their weight, and "how do you resolve conflicts". Asked for: program and technical program manager roles most of all, and every role through the shared conflict prompt. A second, shorter story of someone who let you down is worth having ready next to it.
2. **A disagreement with your manager or lead, said with evidence, then supported.** The real event: you disagreed with a decision above you, said so with facts in the right setting, and then backed the final decision; best of all one where you lost. Answers: disagreement with a manager, lead or stakeholder, a senior difficult stakeholder, influencing a decision, and the Amazon principle Have Backbone; Disagree and Commit. Asked for: program manager, project controls, support and every Amazon loop.
3. **A mistake of your own that affected other people, what it cost, and what you changed.** The real event: an error that was yours, who it reached, how fast you told them, and the check or habit you added. Answers: mistake or failure, a project that missed its targets, and the weakness answer. Asked for: every role. One Google round spent about twenty minutes on a single failure story, so it needs depth. The lost rows story above can serve only if the cause was your own earlier work.
4. **A date or commitment you were going to miss.** The real event: when you saw the slip, when and how you told people, the options you offered, and where your new numbers came from. Answers: missed or at-risk deadline, bad news and escalation, failure stories that end in a missed date, and budget, scope or schedule overruns. Asked for: program and project manager, project controls, data center capacity.
5. **A stakeholder or customer who was unhappy or hard to work with.** The real event: someone who disagreed with your plan or was frustrated with you or your team; their view told fairly, what you did, and how the relationship looked afterward. Answers: difficult stakeholder, difficult customer, and working with demanding customers while your own teams push back. Asked for: program manager, implementation, solutions, support, data center capacity.
6. **A time several projects or requests competed, and how you chose.** The real event: a week or quarter when you could not do everything; the rule you used, what you dropped, who you told, and who made the final call. Answers: competing priorities, two top-priority projects, and stakeholders with competing priorities. Asked for: program and technical program manager, data center capacity and controls, supply roles.
7. **Acting under pressure before all the facts were in.** The real event: an incident, a launch or a deadline when you had to decide fast; what you knew, what you did not, and how you checked soon after. Answers: working under pressure, a decision with incomplete data, and "a time you moved fast". Asked for: program manager, support, data center capacity, supply.
8. **A person on your team who was stuck or behind, and what you did.** The real event: someone you led or worked beside who struggled; the expectation you set, the help you gave, what changed, and how the team saw it. Answers: leading people, a low performer, keeping people motivated, leadership style, and helping a colleague. Asked for: program manager, data center and supply employers, and engineering manager loops. Say plainly what your role was; the technical lead story above fits only if the event is real.
9. **People you did not manage who resisted a change you led, or doubted your expertise.** The real event: why they resisted or doubted you, what you did first, the small proof that changed their mind, and what you admitted you did not know. Answers: resistance to change, earning trust, a teammate who hurt morale, and leading people you do not manage. Asked for: program, project and implementation manager roles.
10. **A goal or requirement that changed halfway through.** The real event: what changed, what you kept and what you threw away, and how you told the people waiting for the old version. Answers: adapting to change, ambiguity, and "why did you pivot". Asked for: program manager, supply and procurement, solutions.
11. **Hard feedback you gave, and feedback on your own work you disagreed with at first.** The real event: what you saw, what you said and how it landed; and separately, what you heard about your own work, why you disagreed, and what you did with it. Answers: giving or receiving feedback, and tough feedback from a stakeholder. Asked for: program manager, supply, data roles.
12. **For procurement and supply roles: a negotiation you took part in, and a vendor or service that let you down.** The real event: what each side needed and the trade you made; and a supplier, carrier or cloud service that missed what it promised, and what you did. Answers: supplier negotiation and vendor failure. Asked for: buyer, procurement, supply chain and data center capacity roles.
13. **For the data center technician role: a time you followed a procedure exactly, or stopped work for safety.** The real event: the shortcut you did not take, or the moment you stopped, who you told, and what happened next. Answers: procedure and safety questions. Asked for: data center technician.

Existing stories to deepen first, because they already carry real figures: Lost rows in the Proptimal extraction pipeline (add how you found the cause, and the first wrong idea about it), Support processing time at Volvo Cars (add how you learned the real need and how the result was measured), and Technical lead and product owner at Proptimal (add a situation, a result and a coaching moment). With the Proptimal figures, these also give the project walkthrough.

Facts to have ready, not stories: the measures your work was judged on in your last role and where you stood, your real scale in your own units (projects, users, data volume, people), and, if a posting asks, a plain statement of whether you have owned revenue or worked on a government contract.

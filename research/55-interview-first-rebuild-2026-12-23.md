# The interview-first rebuild

On December 23, 2026 the site was rebuilt around the interview question. One part of the site is now one question with its answer, and a topic is a short list of parts. This file records what the rebuild changed in the content.

## Merged duplicates

Several parts answered the same question, because the guides were written for different job families. Reading an answer twice costs time before an interview. So the parts were compared, and those that answer the same question became one.

| What | Before | Merged | Now |
|---|---|---|---|
| Parts | 1,322 | 148 | 1,174 |
| Topics | 319 | 44 | 275 |
| Quiz questions | 2,878 | 44 | 2,834 |

262 passages that stood in two parts were also taken out of one of them, because the other part teaches the same thing in more depth.

How it was done:

- Two readers read both texts of each pair. When they were in doubt, the pair stayed.
- The kept part has the facts that only the dropped part had. Most of them are now follow-up questions or stand under "More detail". The short answer still has at most five key points.
- A list of short questions was split up: each fact went to the part that asks about it.
- Numbers of reports were added together, so a merged question comes earlier in a plan.
- Old links, bookmarks and saved ratings of a dropped part open the kept part. The search still finds the wording of the dropped question. Both are in `site/data/moved.js`, with the merged quiz questions.

### Merged parts

| Old part | Now in | Why |
|---|---|---|
| The recruiter call (`se#recruiter`) | Tell me about yourself: 60 seconds, one version for each job family (`hire#intro`) | The same first question in the same call |
| The recruiter screen: what it checks, and what ends it (`hire#screen`) | Tell me about yourself: 60 seconds, one version for each job family (`hire#intro`) | The same answer in the same call. What the recruiter checks moved along |
| Why this job, why us, why now (`se#why`) | Why this company, and why this team (`hire#manager`) | The same question. Its second half, why this kind of job, is in `hire#switch` |
| Why support, and not development? (`support#y-why`) | Why this kind of job, after a different one? (`hire#switch`) | The same question after a change of job family |
| Questions to ask them (`support#g-ask`) | Questions to ask in each round (`hire#ask`) | The same question at the end of a round |
| The questions you ask them (`se#ask`) | Questions to ask in each round (`hire#ask`) | The same question with the same advice |
| Pay (`se#pay`) | "What are you expecting?" (`hire#expect`) | The same pay question in the recruiter call |
| References, timing and the offer (`se#close`) | From the verbal offer to your start date (`hire#timeline`) | The same talk about two offers and a deadline |
| Project walkthroughs and stakeholder rounds (`bi#walkthrough`) | Walk me through a past project (`se#manager`) | One project, told in the same steps |
| Your own project as a design answer (`design#ownproject`) | Walk me through a past project (`se#manager`) | The same story, asked as a system that you built |
| Stories about people (`support#y-stories`) | How to tell a work story: a difficult situation, or bad news (`se#stories`) | The same story about bad news |
| Behavioral answers (`ana-behav`) | How to tell a work story: a difficult situation, or bad news (`se#stories`) | The same way to tell a work story |
| AI tools, in the interview and at work (`devops#ai`) | AI in your daily work (`incident#ai-work`) | The same answer: what the tool does and what you check |
| AI tools at work (`sup-aitools`) | AI in your daily work (`incident#ai-work`) | The same question with the same four parts |
| Technical account manager and customer success (`se#tam`) | An account at risk: low adoption, a quiet customer, a lost champion (`support#a-churn`) | The same customer who hardly uses the product |
| Coding with an AI assistant (`se#aicoding`) | A timed round with an AI assistant allowed (`coding#airound`) | The same live round with an AI assistant |
| Presenting a take-home analysis (`analytics#rd-takehome`) | Take-homes: formats and grading (`bi#takehome`) | The same talk about a take-home task |
| Build something, or work a paid day (`support#r-trial`) | The trial day (`se#trial`) | The same paid trial day |
| Questions that get harder until you stop (`support#r-ladder`) | You reach the end of what you know (`network#limit`) | The same moment: the end of what you know |
| The solutions engineer rounds, in order (`se#loopse`) | The interview, round by round (`sol-loop`) | The same rounds in the same order |
| Interview rounds, take-homes and AI rules (`ae-rnd`) | Live rounds, timed tests and AI rules (`bi#live`) | The same live SQL question |
| The design round (`se#design`) | An assistant over a customer's documents (RAG) (`design#rag`) | The same design question: an assistant over documents |
| An enterprise RAG design round (`aieng#r-design`) | An assistant over a customer's documents (RAG) (`design#rag`) | The same design question |
| Puzzle or script: what the SRE coding round asks (`devops#sre-code`) | A puzzle you have not seen: choose the approach from its words (`coding#cue`) | The same coding round |
| The coding round (`devops#coding`) | A puzzle you have not seen: choose the approach from its words (`coding#cue`) | The same first minutes of a coding round |
| When the coding round is a puzzle (`se#algo`) | A puzzle you have not seen: choose the approach from its words (`coding#cue`) | The same question with a shorter table |
| A small script or a few SQL queries (`support#r-code`) | A script that reads a log (`devops#script`) | The same small script over a log |
| Write a small function out loud (`web#code-write`) | A script that reads a log (`devops#script`) | The same small script over a log |
| The interviewer plays the customer (`network#roleplay`) | The customer role play (`support#r-role`) | The same role play with nearly the same first line |
| The upset customer (`se#upset`) | The angry customer (`support#u-angry`) | The same talk in the same steps |
| The written update (`devops#ticket`) | When you don't know yet (`support#u-unsure`) | The same message while the cause is unknown |
| What changed in 2025 and 2026: AWS Support plans and cases (`chg-reply`) | AWS Support: severity, plans and a good support case (`sup-sup`) | Changes to facts that the kept part teaches |
| Discovery and qualification (`sol-disc`) | The discovery round (`se#discovery`) | The same first call with a customer |
| Demos, proof of value, and objections (`sol-demo`) | The mock demo (`se#demo`) | The same plan for a demo |
| Learn something new, then explain it (`support#r-learn`) | Learning something new in front of them (`se#learning`) | The same round: learn a page, then explain it |
| Explaining a problem to a customer (`network#explain`) | Explain it simply (`support#p-plain`) | The same question: say it to somebody who is not technical |
| What CodeSignal changed in 2025 and 2026 (`oa#cschanges`) | CodeSignal: the general coding test and the data tests (`oa#codesignal`) | Changes to the test that the kept part explains |
| Spark Hire, Willo and other recorded interviews (`oa#oneway`) | Recorded video answers: HireVue, Spark Hire and Willo (`oa#hirevue`) | The same recorded answers, with other tools |
| A vague problem: from one sentence to a first version (`sol-decomp`) | Breaking down a vague problem (`se#decomp`) | The same vague problem and the same method |
| How bad is it? Set the severity (`incident#inc-sev`) | Several tickets at once (`support#u-queue`) | The same question: the damage decides, not the volume |
| Disaster recovery: how much may you lose, how long may it take? (`design#recovery`) | Disaster recovery: how fast, and how much data (`incident#res-dr`) | The same question with the same table of four plans |
| Running an incident (`devops#incident`) | Lead an incident: the first 15 minutes (`incident#inc-lead`) | The same first minutes of an incident |
| Networking: practice these first (`sup-netfirst`) | The TCP handshake (`network#handshake`) | Only its question on the handshake was not a list |
| Networking (`sup-net`) | What happens when you open a website (`network#open`) | The same way from the name to the page |
| Follow-up chains: web basics (`sup-ch-web-basics`) | What happens when you open a website (`network#open`) | The same first question. The rest is in other parts |
| On the way: certificates, DNS, CDNs, proxies and load balancers (`sup-web-path`) | What happens when you open a website (`network#open`) | The same way again, for a script |
| Networking in depth (`sup-netdeep`) | MTU and fragmentation (`network#mtu`) | The same fault: small packets pass, large copies hang |
| It connects, but big results hang (`db#bigresult`) | MTU and fragmentation (`network#mtu`) | The same fault, seen from a database |
| Follow-up chains: a web request on AWS, stop by stop (`sup-ch-aws-path`) | The path of a request, said out loud (`network#path`) | The same request, stop by stop |
| Status codes: what the number tells you (`web#web-status`) | HTTP, HTTPS and status codes (`network#http`) | The same status codes |
| Split-horizon DNS (`network#split`) | Private hosted zones (`network#phz`) | The same setup: two zones with one name |
| Follow-up chains: VPC routing, firewalls, NAT and endpoints (`sup-ch-route`) | Route tables (`network#route`) | The same first question: which route wins |
| What changed in 2025 and 2026: VPC (`chg-vpc`) | NAT gateway (`network#natgw`) | Its one question is answered in the kept part |
| HTTP methods, and what you may repeat (`network#methods`) | One call works, another fails: compare them (`web#api-compare`) | The same case: GET works and POST fails |
| Follow-up chains: an API call fails or is slow (`sup-ch-apifault`) | One call works, another fails: compare them (`web#api-compare`) | The same comparison of two calls |
| Load balancing at layer 4 and layer 7 (`network#lb47`) | ALB, NLB and GWLB (`network#elb`) | The same choice: ALB or NLB |
| ss (`network#ss`) | Ports and listening services (`linux#ports`) | The same command and the same fault |
| nslookup (`network#nslookup`) | dig (`network#dig`) | The same job with the tool that Windows has |
| Network Access Analyzer (`network#naa`) | Reachability Analyzer (`network#ra`) | One follow-up question is enough |
| Load balancers in deployments: health checks, 502, 503 and 504 (`sup-dep-elb`) | 502, 503 and 504 from an ALB (`network#5xx`) | The same three errors of a load balancer |
| Web requests: who answered, and how you find out (`sup-web`) | "How do you troubleshoot?" Your method, out loud (`support#r-method`) | The same question about your method |
| Follow-up chains: VPN, Transit Gateway and hybrid DNS (`sup-ch-hybrid`) | The tunnel is up, but no traffic flows (`network#up`) | The same case: the tunnel is up and nothing gets through |
| CloudFront caching and invalidation (`web#cf-cache`) | Caching and cache headers (`web#web-cache`) | The same old page after a release |
| Containers in a VPC (ECS and EKS) (`network#ctr`) | ECS and ECR: tasks, services and image pulls (`sup-dep-ecs`) | The same tasks that start and stop |
| ECS and container IP addresses: follow-up chains (`sup-chd-ecs`) | ECS and ECR: tasks, services and image pulls (`sup-dep-ecs`) | The same tasks that stop at once |
| Docker networks and published ports (`network#docker`) | Docker networking: names and ports (`devops#dnet`) | The same case: nobody outside can open the container |
| How traffic gets into a Kubernetes cluster (`network#k8s`) | Services and DNS: finding a Pod (`devops#svc`) | The same way from the Service to the Pod |
| Lambda in a VPC (`network#lambda`) | Lambda inside a VPC (`web#lam-vpc`) | The same function without internet in a VPC |
| tcpdump (`network#tcpdump`) | tcpdump: see the packets (`linux#tcpdump`) | The same tool with the same table |
| The browser: headers, cookies, caching and CORS (`sup-web-browser`) | CORS, and why it fails (`web#web-cors`) | The same question: it works in Postman and fails in the browser |
| What changed in 2025 and 2026: cookies in the browser (`chg-browser`) | Cookies and sessions (`web#web-cookies`) | Changes to facts that the kept part teaches |
| APIs and integrations (`sol-api`) | APIs: pages, limits, retries and webhooks (`sup-api`) | The same paging, limits, retries and webhooks |
| Follow-up chains: webhooks (`sol-ch-hooks`) | APIs: pages, limits, retries and webhooks (`sup-api`) | The same three points on webhooks |
| Follow-up chains: API Gateway (`sup-ch-apigw`) | What each error code tells you (`web#api-codes`) | The same error codes of API Gateway |
| What changed in 2025 and 2026: OAuth rules and passkeys (`chg-signin`) | OAuth 2.0 and OpenID Connect (`web#web-oauth`) | Changes to facts that the kept part teaches |
| Sign-in and access: API keys, OAuth, OpenID Connect, SAML and SCIM (`sup-auth`) | OAuth 2.0 and OpenID Connect (`web#web-oauth`) | Four subjects that each have a part already |
| Follow-up chains: sign-in and tokens (`sup-ch-signin`) | Tokens and JWT (`web#web-jwt`) | The same 401 after a while |
| Attacks and protection (`sup-websec`) | Attacks on a web app, and what stops each one (`web#web-attacks`) | The same question: ten times more traffic, is it an attack? |
| Linux (`sup-linux`) | Boot: from power on to login (`linux#boot`) | The same boot. The rest is in other Linux parts |
| What changed in 2025 and 2026: Linux distributions and systemd (`chg-linux-short`) | Amazon Linux or Ubuntu: what matters (`linux#distros`) | Changes to facts that the kept part teaches |
| The latest row per key, and a cheap upsert (`coding#latest`) | Window functions (`db#window`) | The same query for the newest row |
| SQL (`ana-sql`) | SQL and window functions (`dai-sql`) | A short version of the kept part |
| SQL and scripting (`sol-sql`) | Follow-up chains: date windows in SQL (`sol-ch-dates`) | The same date windows. The rest is in other SQL parts |
| SQL or NoSQL, and what a transaction is (`web#code-sql`) | Which kind of database, and why (`db#dbtypes`) | The same choice: SQL or NoSQL |
| MongoDB, DynamoDB, Redis and Snowflake in one page (`db#nosql`) | DynamoDB throttling and hot keys (`web#ddb-throttle`) | The same hot partition key |
| Follow-up chains: DynamoDB (`sup-ch-dynamo`) | DynamoDB throttling and hot keys (`web#ddb-throttle`) | The same question: refused writes below the capacity |
| RDS: when the app can't connect (`web#rds-conn`) | Too many connections (`db#pool`) | The same error: too many connections |
| Databases (`sup-db`) | Failover: the database is back, the app isn't (`db#failover`) | The same question: a standby or a read copy |
| The 12 usual causes: proof and fix (`web#lam-causes`) | Why a function fails only some of the time (`web#lam-sometimes`) | The same 12 causes |
| Older notes that are out of date (`network#news`) | What changed lately, and what older material still says (`web#news`) | The same list of changes at AWS |
| Elastic Beanstalk (`sup-dep-beanstalk`) | Elastic Beanstalk for web apps (`web#eb`) | The same service and the same question |
| Three core questions, answered (`sup-dep-core`) | Plan, apply, and an apply that fails halfway (`devops#apply`) | Three questions that other parts ask already |
| Deployment: the quick review (`sup-dep`) | Customer scenarios: the order of checks (`sup-dep-scenarios`) | The same question: a deployment failed |
| 69 practice questions, easy to hard (`sup-dep-practice`) | Customer scenarios: the order of checks (`sup-dep-scenarios`) | Short questions whose answers stand in other parts |
| Undo a change in Git without hurting anyone (`web#code-git`) | Git: taking a change back (`devops#git`) | The same question: a bad commit is on main |
| Release strategies: follow-up chains (`sup-chd-release`) | Deployment basics: CI/CD, strategies and rollback (`sup-dep-basics`) | The same choice of a release strategy |
| Follow-up chains: permissions in an app (`sup-ch-iam-app`) | AccessDenied in an app (IAM) (`web#iam`) | The same AccessDenied from S3 |
| Docker: images, containers, networks and volumes (`dev-docker`) | A container that stops: read the exit code (`devops#dexit`) | The same question about exit codes |
| Why a container exits: ps, logs, exec (`linux#exits`) | A container that stops: read the exit code (`devops#dexit`) | The same exit codes and commands |
| Kubernetes: Pods, Services and the four bad states (`dev-k8s`) | EKS: pods that don't run, images and upgrades (`sup-dep-eks`) | The same table of Pods that do not run |
| CodeBuild and CodeDeploy: follow-up chains (`sup-chd-pipeline`) | CodeDeploy: AppSpec, lifecycle events and failures (`sup-dep-codedeploy`) | The same deployment that fails at one step |
| Pipelines: GitHub Actions, Jenkins and Git (`dev-pipe`) | A failed build: sort it, then fix it (`devops#failed`) | The same question: a red build that nobody changed |
| Terraform: follow-up chains (`sup-chd-terraform`) | Terraform: state, plan, apply and recovery (`sup-dep-terraform`) | The same facts on state, locks and plans |
| CloudFormation stuck states: follow-up chains (`sup-chd-cfn`) | CloudFormation and CDK: stacks, rollbacks and stuck states (`sup-dep-cfn`) | The same stuck states |
| Git, Docker and configuration management (`sup-dep-tools`) | Images, layers and the build cache (`devops#image`) | The same question about a Dockerfile |
| Monitoring: golden signals, SLOs and alerts (`dev-sre`) | Alerts that are worth waking up for (`devops#alert`) | The same question: when to page somebody |
| Docker: follow-up chains (`sup-chd-docker`) | What a container really is (`linux#container`) | The same question: a container or a virtual machine |
| Image or container (`linux#image`) | What a container really is (`linux#container`) | It is a part of the kept answer |
| When two numbers disagree (`ae-rec`) | When two numbers disagree (`bi#reconcile`) | The same question with the same table |
| Queries and numbers: four checks that they are right (`bi#p-numbers`) | When two numbers disagree (`bi#reconcile`) | A list of short questions that repeats other parts |
| Data modeling (`dai-mod`) | Dimensional modeling (`bi#star`) | The same four steps to a star schema |
| Data models and metrics: five questions to ask first (`bi#p-models`) | Dimensional modeling (`bi#star`) | A list of short questions that repeats other parts |
| Metric definitions and semantic layers (`ae-met`) | Metric definitions and semantic layers (`bi#semantic`) | The same question with the same table |
| SaaS and finance metrics (`ae-saas`) | SaaS and finance metrics (`bi#saas`) | The same formulas and the same example |
| dbt incremental models in depth (`dataeng#dbtinc`) | Incremental models (`bi#incremental`) | The same way to load only what changed |
| dbt and analytics engineering (`dai-dbt`) | dbt models, sources, refs and project structure (`bi#dbt`) | The same basics of dbt |
| dbt, pipelines and Python: four checks for any change (`bi#p-build`) | dbt models, sources, refs and project structure (`bi#dbt`) | A list of short questions that repeats other parts |
| Data quality tests and pipeline monitoring (`dataeng#monitor`) | Data quality checks (`bi#quality`) | The same checks |
| Pipelines, orchestration, and data quality (`dai-pipe`) | An idempotent daily load, backfills and late data (`dataeng#daily`) | The same answer: a run replaces its own day |
| Batch and streaming: Spark, Kafka, and Flink (`dai-strm`) | Batch or streaming: do you really need real time? (`design#batch`) | The same choice: batch or streaming |
| Cloud data platforms (`dai-cloud`) | Snowflake: why a query slowed as the table grew (`dataeng#snowflake`) | The same slow query on Snowflake |
| Power BI and Tableau (`ana-bi`) | Power BI: data models and DAX (`bi#powerbi`) | The same basics of Power BI |
| Power BI, Tableau and Looker: checks for a wrong number (`bi#p-tools`) | Power BI: data models and DAX (`bi#powerbi`) | A list of short questions that repeats other parts |
| Looker and LookML (`ae-look`) | Looker and LookML (`bi#looker`) | The same point: a join that repeats rows |
| Critiquing and improving a dashboard (`ae-dash`) | Critiquing and improving a dashboard (`bi#dashboard`) | The same checks in the same order |
| Follow-up chains: Excel tests (`dcc-ch-excel`) | Excel and SQL analysis (`dcc-analysis`) | The same Excel functions |
| Experiments and basic statistics (`bi#stats`) | Designing an A/B test: effect size, sample and length (`analytics#ab-design`) | The same plan for a test |
| Statistics and experiments (`ana-stats`) | p-values and confidence intervals, and how people misread them (`analytics#st-pvalue`) | The same question with other numbers |
| Diagnosing a metric drop: the follow-ups (`analytics#pr-drop`) | Business cases: why did this number move? (`bi#case`) | The follow-up questions of the same case |
| Business cases (`ana-case`) | Business cases: why did this number move? (`bi#case`) | The same case for another business |
| Follow-up chains: code basics asked out loud (`sup-ch-code`) | Python basics that come up (`web#code-python`) | The same question: a Python service that needs more and more memory |
| Search a log from the command line (`web#code-logs`) | Log files and small scripts (`sup-scripts`) | The same count of errors in a log |
| Find the pattern in a big log (`linux#textlogs`) | Log files and small scripts (`sup-scripts`) | The same commands in the same order |
| Counting things in a log (`support#t-count`) | Log files and small scripts (`sup-scripts`) | The same count |
| Make a streaming endpoint, cancel on disconnect, and track job states (`aieng#d-live`) | Build a small job service (`coding#service`) | The stream and the cancel are in the kept part |
| Data for AI tools, and checking AI-written SQL (`ae-aid`) | Data that AI tools can use, and checking AI-written SQL (`bi#ai`) | Nearly the same text |
| An AI agent that acts: tools, steps, limits (`design#agents`) | Design an agent for a claims, support or finance task (`aieng#a-design`) | The same design question with another case |
| Agent frameworks: LangChain, LangGraph and LlamaIndex (`psk-frameworks`) | Frameworks: LangGraph, a plain loop, or ReAct, and what MCP is for (`aieng#a-frame`) | The same choice: a plain loop or a framework |
| An offline test set from real cases, and a golden set (`aieng#e-offline`) | How do you know that the AI works: test sets and graders (`design#aieval`) | The same set of test cases and the same graders |
| Testing an AI feature (`se#evals`) | How do you know that the AI works: test sets and graders (`design#aieval`) | The same steps for one assistant |
| Show that an AI assistant works (`sol-evals`) | How do you know that the AI works: test sets and graders (`design#aieval`) | A short version of the same answer |
| Which model, how fast, how much (`design#modelcost`) | Cost and latency: time to first token, caching, batching, a smaller model, and checks under load (`aieng#d-cost`) | The same question: the AI costs too much |
| Solution design (`sol-design`) | The answer structure: ask, trace, draw, break, choose (`design#structure`) | A short version of the design parts |
| Data center and colocation basics (`pm-datacenter`) | Power chain and redundancy (`dcc-power`) | The same power path in less depth |
| What changed in 2025 and 2026: Procore (`chg-procore`) | Procore administration (`pm-procore`) | Changes to facts that the kept part teaches |
| Requirements, delivery, and balance sheet risk (`ana-ba`) | Questions that change the design: ask eight, then start (`design#clarify`) | The same question about requirements |
| Sales operations (`ana-sales`) | Pipeline coverage and sales velocity (`revops#coverage`) | The same formula with the same numbers |
| What changed in 2025 and 2026: Salesforce and HubSpot (`chg-crm-data`) | Salesforce as an admin: objects, stage rules, access, reports and Flow (`gdb-crm`) | Changes to facts that the kept part teaches |

### Merged topics

| Old topic | Now in | Why |
|---|---|---|
| Tell me about yourself (`hire-intro`) | The recruiter call: tell me about yourself (`recruiter`) | The same question in the same call |
| The hiring manager screen (`hire-manager`) | Why this job, why them, and why you? (`why`) | The same question: why this team |
| A new kind of job, less pay, or "overqualified" (`hire-fit`) | Why this job, why them, and why you? (`why`) | A third form of "why" |
| Pay, references and the offer (`offer`) | The pay question, Virginia's pay law and market pay (`hire-pay`) | It repeated the pay question and the talk about two offers |
| The technical talk without code (`tech-talk`) | Solutions engineer: the rounds, and the technical talk (`rounds-solutions`) | One part, and one round of the same interview |
| Thank-you notes and follow-up (`hire-follow`) | Your questions at the end, and the follow-up (`questions`) | The end of the talk, and the note after it |
| County IT interviews: the application, the panel and the checks (`rounds-it`) | County and state jobs: the application, the tests and the panel (`oa-gov`) | Two halves of the way to a county job |
| Saying no, and feedback to the product team (`advise`) | Angry customers, and saying no (`angry`) | Both names said "saying no" |
| Onboarding and customer success (`onboarding`) | Keeping a customer: onboarding, accounts at risk, renewals (`tam-account`) | The same work: the customer after the contract |
| A book of accounts: renewals, contacts and upsell (`renewals`) | Keeping a customer: onboarding, accounts at risk, renewals (`tam-account`) | The same work: the customer after the contract |
| Customer training: run a session, build a program, prove adoption (`training`) | Explain it in plain words, and train a customer (`explain`) | A training session is the longer form of an explanation |
| The mock demo (`demo`) | Discovery call and mock demo (`discovery`) | Employers put both into one round |
| Written answers and ticket tasks (`writing`) | Write to a customer: first reply, updates, handover (`reply`) | Both are about what you write to a customer |
| Networking in short (`net-short`) | What happens when you open a website (`open`) | A short copy of the other network topics |
| The network behind Lambda, containers and releases (`net-run`) | Private subnets: reach AWS without the internet (`endpoints`) | Four of its five parts were merged |
| Linux quick review (`linux-short`) | Boot, services and user data (`boot`) | A short copy of the other Linux topics |
| Data fixes and database releases: SQL Server, Liquibase, Power BI (`db-release`) | Database changes: fixes, table changes, releases, upgrades and moves (`db-change`) | Both ask how to change a table safely |
| Distributed SQL: shards, Raft and clocks (`distsql`) | Database products: Redis, MongoDB, YugabyteDB and SingleStore (`db-products`) | Two more products of the same kind |
| What changed at AWS lately (`aws-news`) | AWS core services (`aws-core`) | One question was left after the merge |
| Deployment: the quick review and three core questions (`deploy`) | Releases: strategy, failure and rollback (`release`) | The same talk about a release |
| Deployment cases and practice questions (`deploy-cases`) | Releases: strategy, failure and rollback (`release`) | The failures of the same releases |
| Snowflake beyond SQL: Cortex, Streamlit and data shares (`snowflake-more`) | Warehouses and Snowflake: speed, cost and sharing (`warehouse`) | A learner could not tell which one to open |
| Other BI tools: Domo, Hex, Sigma and ThoughtSpot (`bi-other`) | Tableau, Looker and other BI tools (`looker`) | The same rounds name both |
| Time to event: return within a window, and cohorts still in progress (`time-to-event`) | Statistics questions: p-values, spread, regression and time to event (`stats-basics`) | The same rounds name both |
| Analytics event tracking: the tracking plan and proving each event fires (`events`) | Data quality and event tracking (`quality`) | To prove an event is a data check |
| Is it worth it? Payback, expected value and a product case (`case-worth`) | Business cases (`bizcase`) | Every round that names one names the other |
| Coding for SRE rounds: files that grow, and small puzzles (`code-sre`) | Log files, scripts and SRE coding tasks (`scripts`) | Both start with counting something in a file |
| Why this, and what happens when it breaks? (`design-ask`) | Defend a design: why this, what if it breaks, what if it changes (`design-defend`) | Both ask "Why this and not that?" |
| Data for AI tools, and AI-written SQL (`aidata`) | AI tools, in the interview and at work (`ai-tools`) | One question was left after the merge |
| Data center and colocation basics (`dc-basics`) | Data center power and cooling (`dc-power`) | The same power path |
| Commissioning: tests, failures and turnover (`pm-commissioning`) | Data center construction and commissioning (`dc-build`) | The kept topic has the word in its name |
| Cost forecasting, billing and month-end (`pm-forecast`) | Budget, earned value and cost forecasts (`pm-budget`) | The same question: what will it cost in the end |
| Capex, opex and budget tracking (`capex`) | Budget, earned value and cost forecasts (`pm-budget`) | The same monthly budget report |
| Delays and recovery schedules (`delay`) | Scope, schedule, critical path and delays (`plan`) | A late project is a question about its schedule |
| Prioritization and intake: RICE, one front door and a capacity budget (`pm-intake`) | Stakeholders, priorities and status reports (`pm-people`) | The same question: whose request comes first |
| Find a hardware fault (`hw-diag`) | Server hardware: parts, drives, RAID and faults (`hw`) | You need the parts to find the fault |
| Delivery and capacity forecasts (`dc-forecast`) | Freight, shipment records and deliveries (`ship-data`) | The same dates of the same deliveries |
| Freight cost analysis (`freight`) | Freight, shipment records and deliveries (`ship-data`) | The same bills and records |
| Construction bids and subcontracts (`bids`) | Vendors and buying: sourcing, bids, contracts and negotiation (`vendors`) | Both compare offers |
| Supplier controls in regulated buying (`qmsr`) | Vendors and buying: sourcing, bids, contracts and negotiation (`vendors`) | One part, for buyers in regulated companies |
| Negotiating with suppliers (`negotiate`) | Vendors and buying: sourcing, bids, contracts and negotiation (`vendors`) | One step of the same buying process |
| MRP, shortages and expediting (`mrp`) | Lead times, stock, MRP and shortages (`dc-supply`) | It uses the lead time and the safety stock of the kept topic |
| Semiconductor fab basics (`fab`) | Industrial engineering and chip fabs (`ie`) | Nearly the same quiz questions |
| Ad tech: the auction, the impression and two counts that disagree (`adtech`) | Ad tech: the auction, the fees and the 2026 rules (`ind-ad`) | Two topics had nearly the same name |

### Looked at and kept apart

The readers also compared 599 other pairs of parts, 31 pairs of topics and 113 pairs of quiz questions, and kept them. They share a subject, but interviews ask about each one on its own. These parts are the most alike:

| Part | Part | What is different |
|---|---|---|
| Mounts and /etc/fstab (`linux#fstab`) | A new disk: from empty to reboot safe (`linux#newdisk`) | One wrong line that stops the boot, and the whole way from an empty disk to a mount |
| Processes, PIDs and signals (`linux#process`) | Signals: handlers, masks and protecting a process (`linux#signals`) | How to stop a process, and how a program handles a signal |
| Load average, CPU use and steal time (`linux#load`) | vmstat and iostat, column by column (`linux#vmstat`) | What a load of 8 means, and how to read `vmstat` line by line |
| Disk full and inodes full (`linux#full`) | File descriptors, open files and the VFS (`linux#fds`) | The case of a full disk, and what a file descriptor is |
| Limits: too many open files (`linux#limits`) | File descriptors, open files and the VFS (`linux#fds`) | The error "Too many open files", and the idea behind it |
| Four ways into an instance (`linux#ways`) | "Permission denied (publickey)" and a lost key (`linux#pubkey`) | All the ways into an instance, and a lost key |
| Spark: shuffles, skew, joins and AQE (`dataeng#spark`) | Spark: how a job runs and why it fails (`sup-spark`) | A slow join, and a job that runs out of memory |
| Hadoop, YARN, Hive and HBase (`sup-hadoop`) | Big data (`sup-bd`) | How HDFS and YARN work, and the service EMR |
| Query speed and warehouse cost (`bi#speed`) | Snowflake: why a query slowed as the table grew (`dataeng#snowflake`) | Any slow query, and one table that grew |
| How replication works, and building a replica (`db#replica`) | Replication lag (`db#lag`) | How to build a replica, and a user who gets old data |
| Joins, and rows that go missing (`db#joins`) | How many rows will this join return? (`coding#fanout`) | Rows that go missing, and how many rows a join returns |
| dbt tests, unit tests and contracts (`bi#dbttests`) | Data quality checks (`bi#quality`) | How to write a check in dbt, and what to check |
| When two numbers disagree (`bi#reconcile`) | Reconcile two money tables when both hold copies (`coding#reconcile`) | The method in words, and the SQL |
| Keeping history when a value changes (`bi#scd`) | Keep the history of a changing row: the daily type 2 load (`dataeng#scd2`) | Which history to keep, and the load that keeps it |
| Why a function fails only some of the time (`web#lam-sometimes`) | Which metric or log line shows what (`web#lam-signs`) | The method, and what each metric and log line shows |
| Why a function fails only some of the time (`web#lam-sometimes`) | Lambda concurrency, and why calls get throttled (`web#lam-conc`) | Any failure that comes and goes, and the limits behind throttling |
| Queues: let the sender finish before the receiver starts (`design#queue`) | SQS: queues between parts of an app (`web#sqs`) | Why a queue, and the settings of Amazon SQS |
| Retries: what, how long, and when to stop (`design#retries`) | SDK retries, backoff and jitter (`web#sdk-retry`) | A partner whose API fails, and the retries of the AWS SDK |
| AccessDenied in an app (IAM) (`web#iam`) | IAM and CloudTrail in deployments (`sup-dep-iam`) | AccessDenied in a running app, and in a deployment |
| A container that stops: read the exit code (`devops#dexit`) | CrashLoopBackOff: it starts and dies (`devops#crash`) | Exit codes in Docker, and CrashLoopBackOff in Kubernetes |
| Pods, Deployments and what happens after apply (`devops#pods`) | EKS: pods that don't run, images and upgrades (`sup-dep-eks`) | What happens after `kubectl apply`, and a Pod that does not run |
| Terraform state and the lock (`devops#state`) | Terraform: state, plan, apply and recovery (`sup-dep-terraform`) | What the state is, and how a team keeps it safe |
| CloudFormation next to Terraform (`devops#cfn`) | CloudFormation and CDK: stacks, rollbacks and stuck states (`sup-dep-cfn`) | CloudFormation next to Terraform, and the stuck states |
| Secrets in a pipeline, and OIDC (`devops#cisecret`) | GitHub Actions: how a workflow works (`devops#gha`) | Short-lived access for a pipeline, and how a workflow is built |
| Customer scenarios: the order of checks (`sup-dep-scenarios`) | ECS and ECR: tasks, services and image pulls (`sup-dep-ecs`) | Cases with the order of checks, and how the service works. The same is true for EKS, CloudFormation and CodePipeline |
| What happens when you open a website (`network#open`) | DNS: from a name to an address (`network#dns`) | The whole way to a page, and its first step. Interviewers ask both |
| DNS: from a name to an address (`network#dns`) | dig (`network#dig`) | How a name becomes an address, and the command |
| A wrong answer: did retrieval or generation fail? (`aieng#r-debug`) | Hallucination: why models make things up, and how to reduce it (`aieng#e-halluc`) | Which half of an assistant failed, and why models make things up |
| The KV cache, and why generation is slow (`aieng#b-kv`) | How a language model works (`design#llmwork`) | A question for engineers, and an explanation for a customer |
| Generative AI, agent, workflow, tool, skill, harness: the words apart (`aieng#a-kinds`) | What an agent is, and when fixed steps are better (`aieng#a-define`) | The words apart, and the choice between fixed steps and an agent |
| Online metrics and A/B testing an AI feature (`aieng#e-online`) | Monitoring an AI feature in production (`aieng#d-monitor`) | A test of a change with real users, and the dashboard that always runs |
| Defend a test you ran (`analytics#ab-defend`) | Choosing a test (`analytics#st-tests`) | Your own test as a story, and which test to choose |
| Excel (`ana-excel`) | Excel and SQL analysis (`dcc-analysis`) | A lookup that returns a wrong value, and the timed Excel test |
| Healthcare money: who pays whom, and the key numbers (`industry#hc-money`) | Healthcare in 2025 and 2026: what changed, by date (`industry#hc-new`) | Who pays whom, and what changed by date. The same is true for fintech, security, public sector, ad tech and software |
| Market data in practice: schemas, live and historical access, timestamps and prices (`gi-mk-data`) | Databento: exchange market data sold through an API (`mkt-databento`) | A support task, and one employer |
| Voice agents: listen, think, speak, hand over (`gi-vo-loop`) | Design a voice agent (`aieng#d-voice`) | How a voice agent handles a call, and a design question |
| Why this kind of job, after a different one? (`hire#switch`) | "You seem overqualified. Won't you be bored, or leave?" (`hire#overq`) | Why another kind of work, and why a person with more experience will stay |
| Leadership Principles (`sup-lp`) | Leadership Principles for deployment stories (`sup-dep-lp`) | What each principle means, and stories from deployment work |
| Agile, Scrum and hybrid delivery (`pm-delivery`) | The business analyst in Scrum and SAFe (`analytics#ba-scrum`) | How to choose a method, and what an analyst does in Scrum |
| How the money flows: landlords, clouds, networks and chips (`industry#dc-money`) | What changed: AI money, memory and power, 2025 to 2026 (`industry#dc-new`) | Two lists disagreed: one merged them, one kept them apart. So both stay |
| How builders make money: contracts, margins, backlog (`industry#con-money`) | What changed in 2025 and 2026: demand, prices, lead times (`industry#con-new`) | Two lists disagreed: one merged them, one kept them apart. So both stay |

Topics that stayed apart:

| Topic | Topic | Why |
|---|---|---|
| Building an MCP server (`mcp-build`) | Agents that act, and their limits (`agents`) | It is about building a server, and `agents` has 17 parts already |
| OpenTelemetry by hand, sampling and tools by name (`otel`) | Monitoring, targets and alerts (`monitoring`) | Rounds name it for one tool, and in a bigger topic it would come late |
| CI services and build machines: CircleCI, Bamboo, Mac and Windows builds (`ci`) | Pipelines: build, test, release (`pipeline`) | The same reason, for CircleCI and Azure Pipelines |
| Running Kubernetes yourself: RKE2, controllers and support bundles (`k8s-self`) | Kubernetes: how it works (`k8s`) | Clusters that a company runs itself |
| Take-home work and trial days (`takehome`) | A data take-home: layout, loading and the review call (`takehome-data`) | Any take-home task, and the one for data engineers |
| AI tools, in the interview and at work (`ai-tools`) | Coding rounds that allow an AI assistant (`code-ai`) | AI at work, and AI in a coding round |
| What do you know about our industry? (`ind-how`) | Why this job, why them, and why you? (`why`) | Two questions that an interviewer asks one after the other |

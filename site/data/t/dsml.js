// Term cards, primary topic Data science platform. A merged card keeps the other wording under also.
// Fields: id, term, full, topic, topics, roles, match (aliases), short, more, ex, vs, test, see, zh/py/zhTw/zhSrc (Mandarin), from.
window.GLOSSARY = (window.GLOSSARY || []).concat([
  {
    "id": "dataiku-project",
    "term": "Project",
    "full": "",
    "topic": "dsml",
    "local": true,
    "match": [
      "project",
      "projects"
    ],
    "short": "The basic unit of work in Dataiku: one container for the data, logic, models, and AI pieces of a single use case.",
    "more": "A project holds datasets, recipes, models, notebooks, scenarios, dashboards, wikis, and webapps. Permissions are granted per project, mostly to groups. The project and its Flow go together: the project is the container and the Flow is the map of the work inside it.",
    "ex": "A project named `CHURN_PREDICTION` holds the customer tables, five recipes, one saved model, a weekly scenario, and a dashboard for the retention team.",
    "test": "When a prospect describes a use case, frame it as one project: what data comes in, which recipes transform it, which model or agent it feeds, and who sees the result.",
    "see": [
      "flow",
      "dataset",
      "recipe"
    ],
    "topics": [
      "dsml"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:dataiku-project"
    ]
  },
  {
    "id": "flow",
    "term": "Flow",
    "full": "",
    "topic": "dsml",
    "local": true,
    "match": [
      "flow",
      "flows"
    ],
    "short": "The visual graph of a project that shows how datasets, recipes, models, and agents connect.",
    "more": "Nodes are objects such as datasets, recipes, saved models, and knowledge banks; edges are dependencies. Dataiku uses the graph to know what to rebuild when an input or recipe changes. Flow zones group parts of a large Flow.",
    "ex": "`raw_orders` goes into a Prepare recipe, which makes `orders_clean`, which a Join recipe merges with `customers` to make `orders_enriched`.",
    "vs": "The Lab is a side space for experiments. Nothing in the Lab affects Flow datasets until you deploy it to the Flow.",
    "test": "In a demo, start from the Flow: it shows lineage from raw data to output in one picture, which is what both coders and managers understand fastest.",
    "see": [
      "dataiku-project",
      "recipe",
      "lab",
      "schema-propagation"
    ],
    "topics": [
      "dsml"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:flow"
    ]
  },
  {
    "id": "dataset",
    "term": "Dataset",
    "full": "",
    "topic": "dsml",
    "local": true,
    "match": [
      "dataset",
      "datasets",
      "managed dataset",
      "managed datasets"
    ],
    "short": "A table-like object in Dataiku that points to data stored in an outside system such as a warehouse, database, or object storage.",
    "more": "The data is not copied into Dataiku; the dataset is a view through a connection, and the browser shows only a sample. External datasets read existing sources. Managed datasets are created by recipes and written into a managed connection.",
    "ex": "The dataset `orders` points to the Snowflake table `ANALYTICS.PUBLIC.ORDERS`; the explore screen shows only a sample of rows.",
    "vs": "A file uploaded directly to Dataiku is the exception: that data is stored by Dataiku.",
    "test": "Say early in a call that data stays in the customer's storage. It removes the most common worry about security and data movement.",
    "see": [
      "connection",
      "recipe-engine",
      "partition"
    ],
    "topics": [
      "dsml"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:dataset"
    ]
  },
  {
    "id": "connection",
    "term": "Connection",
    "full": "",
    "topic": "dsml",
    "local": true,
    "match": [
      "connection",
      "connections"
    ],
    "short": "A stored definition, set up by an administrator, that tells Dataiku how to reach one data source, including host and credentials.",
    "more": "Admins decide which connections exist and which groups may use them. Restricting who can freely use a connection blocks creating datasets on it and browsing it, while users with project access can still read datasets already defined there. Connection details such as credentials are hidden unless an admin grants a group read access, and even then only through code.",
    "ex": "A Snowflake connection `sf_analytics` is freely usable by groups `data-eng` and `analysts`, with per-user credentials so each query runs as the user.",
    "test": "Connections are how governance starts: admins own credentials, users get data without knowing passwords, and per-user credentials keep the warehouse's own access rules in force.",
    "see": [
      "dataset",
      "recipe-engine",
      "automation-node"
    ],
    "topics": [
      "dsml"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:connection"
    ]
  },
  {
    "id": "recipe",
    "term": "Recipe",
    "full": "",
    "topic": "dsml",
    "local": true,
    "match": [
      "recipe",
      "recipes",
      "visual recipe",
      "visual recipes",
      "code recipe",
      "code recipes",
      "plugin recipe",
      "plugin recipes"
    ],
    "short": "A step in the Flow that holds processing logic and turns input datasets into output datasets.",
    "more": "Visual recipes such as Prepare, Join, Group, Window, Stack, Split, and Sync use a form instead of code. Code recipes run Python, R, SQL, PySpark, SparkSQL, Hive, or shell code. Plugin recipes put a form on top of custom code packaged in a plugin.",
    "ex": "A Group recipe on `orders_clean` groups by `customer_id` and computes `sum(amount)` and `count(*)` into `customer_totals`.",
    "vs": "A notebook is for exploration. A recipe is the production unit that the Flow builds and scenarios run.",
    "test": "Answer the objection that coders will not use visual tools by showing that code recipes sit in the same Flow, with the same lineage, scheduling, and permissions as visual ones.",
    "see": [
      "recipe-engine",
      "flow",
      "code-environment"
    ],
    "topics": [
      "dsml"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:recipe"
    ]
  },
  {
    "id": "recipe-engine",
    "term": "Recipe engine",
    "full": "",
    "topic": "dsml",
    "match": [
      "recipe engine",
      "recipe engines",
      "execution engine",
      "execution engines",
      "in-database engine",
      "push-down",
      "pushdown"
    ],
    "short": "The system that actually runs a recipe: the Dataiku server itself, the source database in SQL, Spark, or Hive and Impala.",
    "more": "The DSS engine streams data through the Dataiku server without needing it to fit in memory. The in-database engine translates the recipe to SQL and runs it where the data lives; for a Prepare recipe that requires every processor to translate and both input and output to be tables in the same SQL connection. Spark suits large data on object storage, HDFS, or Snowflake.",
    "ex": "A Group recipe from `sf.orders` to `sf.customer_totals` on one Snowflake connection runs as a `GROUP BY` query inside Snowflake; no rows pass through the Dataiku server.",
    "test": "When a customer asks about scale, ask where the data lives, then explain that Dataiku pushes the work to that system when input and output share a connection.",
    "see": [
      "recipe",
      "connection",
      "dataset"
    ],
    "topics": [
      "dsml"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:recipe-engine"
    ]
  },
  {
    "id": "partition-dsml",
    "term": "Partition",
    "full": "",
    "topic": "dsml",
    "local": true,
    "match": [
      "partition",
      "partitions",
      "partitioned"
    ],
    "short": "A slice of a dataset, such as one day of data, that Dataiku can build on its own.",
    "more": "File-based datasets take partitions from the folder and file layout; SQL datasets take them from one or more column values. Recipes map output partitions to the input partitions they need, for example the last 7 days. A nightly run can then build only the partition with new data.",
    "ex": "Files land in `s3://raw/orders/2026-12-15/`; the dataset is partitioned by day, and the nightly scenario builds only partition `2026-12-15`.",
    "test": "Reach for partitioning when a customer says a pipeline reprocesses all history every night. It is the standard answer for incremental builds.",
    "see": [
      "dataset",
      "scenario",
      "flow"
    ],
    "topics": [
      "dsml"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:partition-dsml"
    ]
  },
  {
    "id": "schema-propagation",
    "term": "Schema propagation",
    "full": "",
    "topic": "dsml",
    "match": [
      "schema propagation",
      "propagate schema"
    ],
    "short": "Pushing column changes from one dataset to every dataset downstream of it in the Flow.",
    "more": "Dataiku does not change an output schema during a job run, because other recipes may depend on it. Schema checks run when a recipe is saved or run from its editor. The Propagate schema across Flow tool walks downstream recipes, can rebuild as it goes, and stops where a recipe breaks, such as a Join on a deleted column.",
    "ex": "After adding `discount_pct` in a Prepare recipe, the user right-clicks `orders_clean` and picks `Propagate schema across Flow from here`, then clicks Start.",
    "vs": "A build reruns recipes with their stored schemas; propagation updates those schemas first.",
    "test": "If a customer says new columns do not show up after a scheduled run, the answer is schema propagation, not a bug.",
    "see": [
      "flow",
      "recipe",
      "dataset"
    ],
    "topics": [
      "dsml"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:schema-propagation"
    ]
  },
  {
    "id": "lab",
    "term": "Lab",
    "full": "",
    "topic": "dsml",
    "local": true,
    "match": [
      "lab",
      "the lab"
    ],
    "short": "A space attached to a dataset for experiments: visual analyses, visual ML, and code notebooks, kept out of the Flow.",
    "more": "Visual ML in the Lab trains and compares models for prediction, clustering, forecasting, and image tasks. Nothing there changes Flow datasets until you deploy it: a model becomes a saved model, a visual analysis becomes a Prepare recipe, a notebook becomes a code recipe.",
    "ex": "A data scientist trains random forest and XGBoost models on `churn_train` in the Lab, compares their AUC, and deploys the better one to the Flow.",
    "vs": "The Flow holds stable, production-ready work. The Lab holds trials.",
    "test": "Explain the Lab as the place to try many things without cluttering production; deploying to the Flow is the explicit hand-off.",
    "see": [
      "saved-model",
      "flow",
      "code-environment"
    ],
    "topics": [
      "dsml"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:lab"
    ]
  },
  {
    "id": "saved-model",
    "term": "Saved model",
    "full": "",
    "topic": "dsml",
    "match": [
      "saved model",
      "saved models",
      "score recipe",
      "scoring recipe",
      "predict recipe"
    ],
    "short": "A model deployed from the Lab into the Flow, stored with its lineage and versions so recipes and APIs can use it.",
    "more": "Deploying creates a Train recipe and a saved model in the Flow; each retrain makes a new version. A Score recipe takes the saved model and unlabeled rows and adds prediction and probability columns. The same model can be packaged into an API service for real-time calls.",
    "ex": "Score recipe inputs: saved model `churn_model` and dataset `customers_this_week`; output `customers_scored` with the original rows plus a prediction column and one probability column per class.",
    "vs": "An Evaluate recipe needs labeled data and measures quality. A Score recipe needs no labels and produces predictions.",
    "test": "Saved models carry hyperparameters, preprocessing, and the code environment, which is the lineage auditors and MLOps teams ask about.",
    "see": [
      "evaluate-recipe",
      "api-node",
      "lab",
      "external-model"
    ],
    "topics": [
      "dsml"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:saved-model"
    ]
  },
  {
    "id": "evaluate-recipe",
    "term": "Evaluate recipe",
    "full": "",
    "topic": "dsml",
    "match": [
      "evaluate recipe",
      "evaluation recipe",
      "evaluate recipes"
    ],
    "short": "A recipe that runs a saved model on an evaluation dataset and records how well it performs.",
    "more": "Inputs are a saved model and an evaluation dataset. It can write up to three outputs: scored rows with correctness, a metrics dataset with one row per run, and a model evaluation store. Each run adds a new evaluation, including drift analysis.",
    "ex": "Every Monday a scenario runs the Evaluate recipe on last month's labeled orders and appends AUC 0.81 to the store.",
    "vs": "A Score recipe only predicts. An Evaluate recipe measures and keeps history.",
    "test": "Pair the Evaluate recipe with a scenario and a status check to show automated monitoring and retraining.",
    "see": [
      "model-evaluation-store",
      "drift",
      "saved-model"
    ],
    "topics": [
      "dsml"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:evaluate-recipe"
    ]
  },
  {
    "id": "model-evaluation-store",
    "term": "Model evaluation store",
    "full": "",
    "topic": "dsml",
    "match": [
      "model evaluation store",
      "model evaluation stores",
      "evaluation store",
      "evaluation stores"
    ],
    "short": "A Flow object that keeps every evaluation of a model over time, with metrics, drift results, and status checks.",
    "more": "Each Evaluate recipe run adds a row. You can set checks on any metric, for example warn when ROC AUC drops below a threshold, and let a scenario react by retraining. Evaluations from the store can be fed into a model comparison.",
    "ex": "The store shows AUC 0.84, 0.83, 0.78 for the last three months, and the check on AUC turned to warning at 0.78.",
    "test": "It is the answer to how do you know the model still works: history of metrics plus drift, in one place, wired to automation.",
    "see": [
      "evaluate-recipe",
      "drift",
      "scenario"
    ],
    "topics": [
      "dsml"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:model-evaluation-store"
    ]
  },
  {
    "id": "drift",
    "term": "Drift",
    "full": "Data or model drift",
    "topic": "dsml",
    "local": true,
    "match": [
      "drift",
      "data drift",
      "input drift",
      "prediction drift",
      "performance drift",
      "concept drift",
      "model drift"
    ],
    "short": "A change over time in a model's inputs, outputs, or accuracy compared with what it saw in training.",
    "more": "Dataiku analyzes three kinds in a model evaluation: input data drift, prediction drift, and performance drift. Performance metrics need ground truth, the real outcome. Input drift compares recent inputs with training data and needs no labels, so it works when labels arrive late.",
    "ex": "Average `monthly_spend` in scored rows rose from 42 to 77 after a price change, while churn labels will not arrive for 3 months.",
    "vs": "Data drift is a change in feature distributions. Concept drift is a change in the relation between features and the target.",
    "test": "When labels are slow, recommend input drift as the early warning and performance metrics once labels arrive.",
    "see": [
      "model-evaluation-store",
      "evaluate-recipe",
      "saved-model",
      "hallucination",
      "overfitting",
      "real-time-endpoint"
    ],
    "topics": [
      "dsml",
      "aiml"
    ],
    "roles": [
      "solutions",
      "support"
    ],
    "from": [
      "solutions-prep:drift",
      "aws-support-prep:model-drift"
    ],
    "also": [
      {
        "from": "aws-support-prep:model-drift",
        "term": "Drift",
        "short": "A slow loss of model quality after deployment, because live data, or the link between inputs and answers, has changed since training.",
        "more": "Nothing breaks and no error appears; predictions just get worse over time. The fix is to monitor quality and retrain on recent data, not to restart anything.",
        "ex": "A demand forecast trained before a big price change keeps predicting old buying patterns, and its errors grow month by month.",
        "test": "Drift: quality falls slowly over time, and retraining on recent data fixes it. Restarting an endpoint does not help. A confident false fact from a language model is a hallucination, not drift."
      }
    ]
  },
  {
    "id": "scenario",
    "term": "Scenario",
    "full": "",
    "topic": "dsml",
    "local": true,
    "match": [
      "scenario",
      "scenarios",
      "triggers",
      "reporter",
      "reporters"
    ],
    "short": "An automation in a project that starts on a trigger, runs a list of steps, and sends results through reporters.",
    "more": "Triggers include time-based, dataset change, SQL query change, after another scenario, Python, and manual. Steps include build or train, verify rules or run checks, compute metrics, run SQL or Python, and send message. Reporters send to mail, Slack, Microsoft Teams, Google Chat, webhook, Twilio, shell, or a dataset.",
    "ex": "Trigger: daily at 06:00. Steps: build `orders_enriched`, verify rules, retrain `churn_model`. Reporter: Teams message on failure.",
    "vs": "A recipe transforms data. A scenario decides when recipes run and what happens after.",
    "test": "Describe any automation request in three words: trigger, steps, reporter.",
    "see": [
      "data-quality-rule",
      "automation-node",
      "partition"
    ],
    "topics": [
      "dsml"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:scenario"
    ]
  },
  {
    "id": "data-quality-rule",
    "term": "Data quality rule",
    "full": "",
    "topic": "dsml",
    "match": [
      "data quality rule",
      "data quality rules",
      "dq rule",
      "dq rules"
    ],
    "short": "A test on a dataset that reports `Ok`, `Warning`, or `Error` each time it runs.",
    "more": "Rules were added in DSS 12.6.0 as an improvement over checks for datasets, and existing checks show up as rules. A value past a soft limit gives `Warning`; past a hard limit gives `Error`. If a rule auto-runs after build and returns `Error`, the build fails.",
    "ex": "Rule on `orders_clean`: record count min 1000, soft min 5000. A build with 3200 rows reports `Warning`.",
    "vs": "Metrics measure values such as row count. Checks and rules test those values against conditions; other Flow objects such as saved models still use checks.",
    "test": "Show a rule failing a build in a demo; it proves bad data stops before reaching a dashboard or model.",
    "see": [
      "scenario",
      "model-evaluation-store",
      "dataset"
    ],
    "topics": [
      "dsml"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:data-quality-rule"
    ]
  },
  {
    "id": "code-environment",
    "term": "Code environment",
    "full": "",
    "topic": "dsml",
    "match": [
      "code environment",
      "code environments",
      "code env",
      "code envs"
    ],
    "short": "A self-contained Python or R setup with its own interpreter version and packages, chosen per recipe, notebook, or project.",
    "more": "Separate environments let teams use different package versions without conflicts, for example one on Python 3.12 and one on Python 3.13. Bundles list the code environments they need, and the Automation node can preload and version them before activation.",
    "ex": "Code env `py312_xgb` pins `xgboost` and `pandas`; the training recipe and the notebook both select it.",
    "test": "Code environments are the answer to it works on my laptop: the same packages travel from Design to production.",
    "see": [
      "recipe",
      "bundle",
      "automation-node"
    ],
    "topics": [
      "dsml"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:code-environment"
    ]
  },
  {
    "id": "automation-node",
    "term": "Automation node",
    "full": "",
    "topic": "dsml",
    "match": [
      "automation node",
      "automation nodes",
      "design node",
      "design nodes"
    ],
    "short": "The production Dataiku server where deployed projects run on production data and scenarios execute.",
    "more": "Teams build on the Design node, the development server. They package a project as a bundle, and the Project Deployer installs it on an Automation node. Infrastructure settings can remap connections from development to production databases.",
    "ex": "Bundle `v12` of `CHURN_PREDICTION` is deployed to the `prod-automation` infrastructure, where its weekly scenario runs on the production warehouse.",
    "vs": "The API node answers real-time REST calls. The Automation node runs batch work.",
    "test": "Explain Design for building, Automation for batch production, API for real-time, Deployer for moving between them, Govern for approval.",
    "see": [
      "bundle",
      "deployer",
      "api-node",
      "govern"
    ],
    "topics": [
      "dsml"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:automation-node"
    ]
  },
  {
    "id": "bundle",
    "term": "Bundle",
    "full": "",
    "topic": "dsml",
    "local": true,
    "match": [
      "bundle",
      "bundles"
    ],
    "short": "A versioned archive of a project's metadata, used to deploy that project from Design to Automation.",
    "more": "It always holds project settings, recipes, scenarios, notebooks, and dataset and model definitions. Actual data and trained models are left out unless you add them. Its technical dependencies list the connections, code environments, and plugins production must have.",
    "ex": "Bundle `v12` includes the saved model `churn_model` and the static reference dataset `country_codes` as additional content.",
    "test": "If a deployed project fails because a model or reference table is missing, check the bundle's additional content first.",
    "see": [
      "automation-node",
      "deployer",
      "saved-model"
    ],
    "topics": [
      "dsml"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:bundle"
    ]
  },
  {
    "id": "api-node",
    "term": "API node",
    "full": "",
    "topic": "dsml",
    "local": true,
    "match": [
      "api node",
      "api nodes",
      "api service",
      "api services",
      "endpoint",
      "endpoints"
    ],
    "short": "A Dataiku server that answers real-time REST calls for deployed API services.",
    "more": "An API service contains one or more endpoints. Endpoint types include visual model prediction, Python and R prediction, MLflow model, Python and R function, SQL query, and dataset lookup. The API Deployer pushes services to API nodes, a Kubernetes cluster, or an external ML platform.",
    "ex": "The checkout service posts one transaction as JSON to the `fraud_score` endpoint of the `fraud` API service and gets a fraud probability back.",
    "vs": "Batch scoring with a Score recipe runs on many rows on a schedule. An API endpoint scores one request at a time on demand.",
    "test": "Ask whether the use case is batch or real time before drawing the architecture; it decides Automation node or API node.",
    "see": [
      "saved-model",
      "deployer",
      "automation-node"
    ],
    "topics": [
      "dsml"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:api-node"
    ]
  },
  {
    "id": "deployer",
    "term": "Deployer",
    "full": "",
    "topic": "dsml",
    "match": [
      "deployer",
      "project deployer",
      "api deployer"
    ],
    "short": "The central Dataiku component that manages production deployments of project bundles and API services.",
    "more": "It has two parts: the Project Deployer for bundles to Automation nodes and the API Deployer for API services. Admins define infrastructures, such as staging and production, and users deploy to them. It is usually a separate node but can run inside a Design or Automation node.",
    "ex": "A user publishes bundle `v12` to the Project Deployer and deploys it to the `prod` infrastructure.",
    "test": "The Deployer gives one place to see what version runs where, which is a common audit question.",
    "see": [
      "bundle",
      "api-node",
      "govern"
    ],
    "topics": [
      "dsml"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:deployer"
    ]
  },
  {
    "id": "govern",
    "term": "Govern",
    "full": "Dataiku Govern",
    "topic": "dsml",
    "match": [
      "govern",
      "govern node",
      "dataiku govern"
    ],
    "short": "An extra Dataiku node that adds a governance layer: it tracks projects, models, and agents and can require sign-off before deployment.",
    "more": "Govern syncs metadata from connected Dataiku nodes. Organizations can make it the gate to production, so a project or model cannot move from the Deployer to an Automation or API node without sign-off. Custom templates (blueprints) and agent governance need the Advanced license.",
    "ex": "A credit risk model waits in Govern until the model risk team signs off; the Deployer then allows the production deployment.",
    "test": "For a regulated prospect, say Govern turns policy into a workflow with sign-off before deploy, instead of a spreadsheet of approvals.",
    "see": [
      "deployer",
      "automation-node",
      "llm-mesh"
    ],
    "topics": [
      "dsml"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:govern"
    ]
  },
  {
    "id": "llm-mesh",
    "term": "LLM Mesh",
    "full": "",
    "topic": "dsml",
    "match": [
      "llm mesh"
    ],
    "short": "The Dataiku layer through which all LLM use goes, with admin-managed connections, permissions, cost control, guardrails, and auditing.",
    "more": "Admins create LLM connections to providers such as OpenAI, Anthropic, AWS Bedrock, Snowflake, Hugging Face models, or a custom gateway. Prompt Studios, the Prompt recipe, agents, and Python code all call LLMs through it. Cost control quotas can alert or block when a budget is spent.",
    "ex": "Python: `llm = project.get_llm(\"openai:<connection>:<model>\")`, then `llm.new_completion().with_message(\"Summarize this ticket\").execute()`. Use a model id that your connection lists, because model names change often.",
    "vs": "Calling a provider SDK directly skips central permissions, cost tracking, and guardrails.",
    "test": "Position the LLM Mesh as the control point: one place to switch providers, cap spend, and log every query.",
    "see": [
      "guardrail",
      "knowledge-bank",
      "agent"
    ],
    "topics": [
      "dsml"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:llm-mesh"
    ]
  },
  {
    "id": "guardrail",
    "term": "Guardrail",
    "full": "",
    "topic": "dsml",
    "local": true,
    "match": [
      "guardrail",
      "guardrails",
      "pii detection"
    ],
    "short": "A check in the LLM Mesh that inspects queries to an LLM or its responses and blocks or changes unsafe content.",
    "more": "Built-in guardrails cover PII, prompt injection, toxicity, topic boundaries, and bias, plus custom ones. They can be set on a connection, on an agent, or at usage time. PII detection can block the query or replace PII with a placeholder, a hash, removal, or a mask.",
    "ex": "PII detection on the `openai_prod` connection turns `Call Maria Lopez` into `Call <PERSON>` before the query leaves.",
    "test": "Put the guardrail on the connection when a policy must apply to every project; that is one central change.",
    "see": [
      "llm-mesh",
      "agent",
      "govern"
    ],
    "topics": [
      "dsml"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:guardrail"
    ]
  },
  {
    "id": "knowledge-bank",
    "term": "Knowledge bank",
    "full": "",
    "topic": "dsml",
    "match": [
      "knowledge bank",
      "knowledge banks"
    ],
    "short": "A Flow object that stores embedded text from datasets or documents in a vector store so LLMs can search it.",
    "more": "It is the Dataiku building block for retrieval-augmented generation (RAG): the most relevant passages are found and added to the query. Agents use it through the Knowledge Bank Search tool. Document-level security and RAG guardrails are documented options.",
    "ex": "500 policy PDFs are embedded into knowledge bank `hr_policies`; an HR agent searches it to answer leave questions with citations.",
    "test": "Explain RAG in one sentence, then show the knowledge bank in the Flow so lineage covers GenAI too.",
    "see": [
      "llm-mesh",
      "agent",
      "flow"
    ],
    "topics": [
      "dsml"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:knowledge-bank"
    ]
  },
  {
    "id": "agent",
    "term": "Agent",
    "full": "",
    "topic": "dsml",
    "local": true,
    "match": [
      "agent",
      "agents",
      "simple visual agent",
      "structured visual agent",
      "code agent",
      "code agents",
      "agent hub"
    ],
    "short": "An LLM application in Dataiku that uses tools to fetch data or take actions instead of only answering from the model's memory.",
    "more": "Simple Visual Agents need no code, Structured Visual Agents add deterministic block sequences, and Code Agents are written in code. Each agent appears as a virtual LLM in the LLM Mesh, so Prompt Studio, the Prompt recipe, and Agent Hub can use it. Agents can be exposed through Slack, Teams, the LLM Mesh API, A2A, or MCP.",
    "ex": "A support agent has two tools: Knowledge Bank Search on `product_docs` and Dataset Lookup on `orders`, so it can answer where is my order 8812.",
    "test": "Stress that agents inherit LLM Mesh auditing, security, and guardrails, which is what enterprise buyers worry about.",
    "see": [
      "llm-mesh",
      "knowledge-bank",
      "guardrail"
    ],
    "topics": [
      "dsml"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:agent"
    ]
  },
  {
    "id": "external-model",
    "term": "External model",
    "full": "",
    "topic": "dsml",
    "match": [
      "external model",
      "external models"
    ],
    "short": "A model already deployed on SageMaker, Azure Machine Learning, Vertex AI, or Databricks, surfaced in Dataiku as a saved model.",
    "more": "Teams can score with it, evaluate it on labeled data, compare versions, and analyze drift without redeploying it. Because cloud endpoints can return arbitrary data, not every advanced feature is guaranteed. External models cannot be added to an API package or exported. Google now delivers Vertex AI through the Gemini Enterprise Agent Platform (April 2026); Dataiku's feature still uses the name Vertex AI.",
    "ex": "The SageMaker endpoint `churn-xgb-prod` is added as an external model, then evaluated monthly into a model evaluation store.",
    "test": "Use it for the we already have a cloud ML service objection: keep the models where they are and add monitoring and governance on top.",
    "see": [
      "saved-model",
      "model-evaluation-store",
      "drift"
    ],
    "topics": [
      "dsml"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:external-model"
    ]
  }
]);

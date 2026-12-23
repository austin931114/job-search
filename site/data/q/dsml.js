// Quiz questions, primary topic Data science platform. Original practice questions written from the source in s.
// Fields: id, t (primary topic), topics, roles, q, x (exhibit), o (options), a (right option indexes), e (explanation),
// w (why each option is wrong, empty for right ones), s (source), from (old track:id of every source question).
window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
    "id": "ds-01",
    "t": "dsml",
    "topics": [
      "dsml"
    ],
    "roles": [
      "solutions"
    ],
    "q": "On a discovery call, a data platform lead says: \"Our 40 TB of sales history lives in Snowflake. If we adopt Dataiku, how long will the copy into Dataiku take?\" What is the accurate answer?",
    "o": [
      "The copy runs once at setup and then syncs every night",
      "Dataiku copies only the columns that a recipe uses",
      "There is no copy: a Dataiku dataset points to the Snowflake table through a connection, and the browser receives only a sample",
      "The copy is needed only for tables larger than the Dataiku server disk"
    ],
    "a": [
      2
    ],
    "e": "A Dataiku dataset is a view of data that stays in the source system, reached through a connection. The interface shows only a configured sample, and recipes read and write in the customer's storage. Direct file uploads are the main case where data is stored by Dataiku.",
    "w": [
      "There is no initial bulk copy or nightly sync of source tables into Dataiku.",
      "Dataiku does not copy source data column by column either; it reads from the source when a recipe runs.",
      "",
      "Data size does not change the model: datasets point to the source whatever their size."
    ],
    "s": "https://knowledge.dataiku.com/latest/import-data/exploration/concept-datasets.html",
    "from": [
      "solutions-prep:ds-01"
    ]
  },
  {
    "id": "ds-02",
    "t": "dsml",
    "topics": [
      "dsml"
    ],
    "roles": [
      "solutions"
    ],
    "q": "A Prepare recipe reads a Snowflake table and writes its output to a dataset on an S3 connection. Every processor in the recipe can be translated to SQL, yet the in-database engine is not used. Why?",
    "o": [
      "The in-database engine runs fully only when the input and output are tables in the same SQL connection",
      "The in-database engine needs Spark to be installed on the Dataiku server",
      "Prepare recipes can never run in-database; only Group and Join can",
      "The in-database engine runs only when the recipe is started from a scenario"
    ],
    "a": [
      0
    ],
    "e": "A Prepare recipe runs fully in the database only when every processor translates to SQL and both input and output are tables in one SQL connection. Writing to S3 means the data must leave Snowflake, so another engine runs it. Pointing the output at the same Snowflake connection would let the work stay in Snowflake.",
    "w": [
      "",
      "Spark is a separate engine; the SQL engine does not depend on it.",
      "Prepare recipes do have an in-database engine for the processors that translate to SQL.",
      "How the job is launched does not change which engines are available."
    ],
    "s": "https://doc.dataiku.com/dss/latest/preparation/engines.html",
    "from": [
      "solutions-prep:ds-02"
    ]
  },
  {
    "id": "ds-03",
    "t": "dsml",
    "topics": [
      "dsml"
    ],
    "roles": [
      "solutions"
    ],
    "q": "A customer fixes a bug in the first recipe of a five-recipe Flow, then right-clicks the last dataset and uses `Build only this`. The fix does not appear in the last dataset. What should they run instead?",
    "o": [
      "`Build only this` again, because the first run only refreshed the sample",
      "`Build upstream` with `Build only modified`, which rebuilds from the first outdated dataset down to the target",
      "`Build downstream` on the last dataset, which rebuilds the target and everything before it",
      "A schema propagation, which reruns every recipe in the Flow"
    ],
    "a": [
      1
    ],
    "e": "`Build only this` reruns only the recipe that directly produces the chosen dataset, so a change further upstream is not picked up. A recursive upstream build with `Build only modified` checks each upstream dataset and recipe and rebuilds from the first outdated one. The documentation calls it the recommended default.",
    "w": [
      "Running the same non-recursive build again still ignores changes further upstream.",
      "",
      "A downstream build runs recipes after the selected dataset and does not build the selected dataset itself.",
      "Schema propagation pushes column changes downstream; it is not the way to pick up a logic fix."
    ],
    "s": "https://doc.dataiku.com/dss/latest/flow/building-datasets.html",
    "from": [
      "solutions-prep:ds-03"
    ]
  },
  {
    "id": "ds-04",
    "t": "dsml",
    "topics": [
      "dsml"
    ],
    "roles": [
      "solutions"
    ],
    "q": "An analyst adds two columns in an upstream Prepare recipe and saves it. The nightly scenario then rebuilds the Flow, but the output dataset of a downstream Sample/Filter recipe still has its old columns. What explains this?",
    "o": [
      "Sample/Filter recipes cannot read columns created by a Prepare recipe",
      "The nightly scenario uses a cached schema from the previous week",
      "The new columns appear only after the output dataset is cleared by hand",
      "Dataiku does not change dataset schemas during a job run, so the change must be pushed with the Propagate schema tool or by saving the downstream recipe"
    ],
    "a": [
      3
    ],
    "e": "Schema checks run when you save a recipe or click Run in the recipe editor, not when a scenario or Flow build runs. Dataiku will not silently change an output schema during a job, because other recipes may depend on it. The Propagate schema across Flow tool pushes column changes to every downstream dataset. A Group recipe needs one more step: it outputs only its keys and aggregations, so add the new columns there first.",
    "w": [
      "A Sample/Filter recipe reads any column in its input schema; the issue is that the output schema was never updated.",
      "Scenarios do not keep a weekly schema cache; the stored output schema is simply unchanged.",
      "Clearing data does not change a dataset's schema definition.",
      ""
    ],
    "s": "https://doc.dataiku.com/dss/latest/schemas/recipes.html",
    "from": [
      "solutions-prep:ds-04"
    ]
  },
  {
    "id": "ds-05",
    "t": "dsml",
    "topics": [
      "dsml"
    ],
    "roles": [
      "solutions"
    ],
    "q": "Each night a new folder such as `s3://raw/orders/2026-12-15/` lands in object storage. The customer's Flow reprocesses all three years of orders every night and the job takes 4 hours. What do you suggest first?",
    "o": [
      "Move the orders data into the Dataiku server disk so reads are faster",
      "Switch every recipe to the DSS engine so data streams through the server",
      "Partition the dataset by day from the folder layout and build only the new day's partition",
      "Split the Flow into 365 projects, one per day of the year"
    ],
    "a": [
      2
    ],
    "e": "Partitioning splits a dataset into parts that can be built on their own, so a nightly run can build only the partition that holds new data. For file-based storage such as S3, partitions come from the folder and file layout, not from values inside the files. Recipes then map output partitions to the input partitions they need.",
    "w": [
      "Moving data into Dataiku adds a copy and does not reduce the amount of data processed each night.",
      "Changing the engine does not reduce the amount of data processed; it is still three years every night.",
      "",
      "Splitting into projects multiplies maintenance and is not how Dataiku processes data by date."
    ],
    "s": "https://knowledge.dataiku.com/latest/automate-tasks/partitioning/concept-partitioning.html",
    "from": [
      "solutions-prep:ds-05"
    ]
  },
  {
    "id": "ds-06",
    "t": "dsml",
    "topics": [
      "dsml"
    ],
    "roles": [
      "solutions"
    ],
    "q": "A customer wants this pipeline: start when a new file appears in a source dataset, stop if a row-count rule fails, and post the result to a Microsoft Teams channel. Which scenario design fits?",
    "o": [
      "A time-based trigger every minute, a Python step that counts rows, and a mail reporter",
      "A trigger on dataset change, a build step plus a verify rules step, and a Microsoft Teams reporter",
      "A manual trigger, a compute metrics step, and a webhook from Teams into Dataiku",
      "A trigger after scenario, a clear step, and a dataset reporter"
    ],
    "a": [
      1
    ],
    "e": "A scenario has three parts: triggers decide when it starts, steps decide what it does, and reporters tell people what happened. A dataset change trigger starts the run when data changes, a verify rules or run checks step tests data quality, and Microsoft Teams is one of the built-in reporter channels.",
    "w": [
      "Polling every minute with custom code and sending mail does not meet the Teams requirement and wastes runs.",
      "",
      "A manual trigger needs a person to start it, and Teams does not need to call into Dataiku to receive a message.",
      "A trigger after scenario waits for another scenario, and a clear step deletes data instead of checking it."
    ],
    "s": "https://doc.dataiku.com/dss/latest/scenarios/index.html",
    "from": [
      "solutions-prep:ds-06"
    ]
  },
  {
    "id": "ds-07",
    "t": "dsml",
    "topics": [
      "dsml"
    ],
    "roles": [
      "solutions"
    ],
    "q": "A data quality rule on `orders_clean` checks the record count with minimum 1000, soft minimum 5000, and no maximum. Tonight's build produces 3200 rows. What status does the rule report?",
    "o": [
      "`Warning`",
      "`Error`",
      "`Ok`",
      "`Empty`"
    ],
    "a": [
      0
    ],
    "e": "A rule reports `Warning` when the value is past a soft limit and `Error` when it is past a hard limit. 3200 is above the minimum of 1000 but below the soft minimum of 5000, so the result is a warning. Only an `Error` from a rule that auto-runs after build makes the build fail.",
    "w": [
      "",
      "`Error` needs a value below the hard minimum of 1000.",
      "`Ok` needs the value to meet the soft minimum too.",
      "`Empty` is for a value that could not be computed, not for a low value."
    ],
    "s": "https://doc.dataiku.com/dss/latest/metrics-check-data-quality/data-quality-rules.html",
    "from": [
      "solutions-prep:ds-07"
    ]
  },
  {
    "id": "ds-08",
    "t": "dsml",
    "topics": [
      "dsml"
    ],
    "roles": [
      "solutions"
    ],
    "q": "A telecom customer scores churn risk weekly. Whether a customer actually churned is known only about three months later. What can they monitor this week to spot model trouble early?",
    "o": [
      "Accuracy and AUC on this week's scored rows",
      "Nothing until the three-month labels arrive",
      "Training time of the next retraining run",
      "Input data drift: how this week's feature values differ from the training data"
    ],
    "a": [
      3
    ],
    "e": "Performance metrics such as AUC, precision, and recall need ground truth, the real outcome, which here arrives months later. Input drift compares recent model inputs with the training data and needs no labels, so it can run right away. Large input drift is an early warning that performance may be at risk.",
    "w": [
      "Accuracy and AUC cannot be computed without the true outcomes.",
      "Input drift can be measured now without labels, so there is no need to wait.",
      "Training time says nothing about how well the model fits current data.",
      ""
    ],
    "s": "https://knowledge.dataiku.com/latest/deploy/model-monitoring/concept-monitoring-models-in-production.html",
    "from": [
      "solutions-prep:ds-08"
    ]
  },
  {
    "id": "ds-09",
    "t": "dsml",
    "topics": [
      "dsml"
    ],
    "roles": [
      "solutions"
    ],
    "q": "A team deploys a bundle to the Automation node. The scoring recipe fails because the saved model has no trained version there. The model was trained on the Design node and should not be retrained in production. What did they miss?",
    "o": [
      "They needed to export the Flow to PDF and attach it to the bundle",
      "They needed to grant the Automation node `Read dashboards` permission",
      "They needed to add the saved model to the bundle's additional content, because trained models are not included by default",
      "They needed to rebuild the bundle with every dataset's data, because bundles ship no metadata"
    ],
    "a": [
      2
    ],
    "e": "A bundle always holds a snapshot of project metadata, such as recipes, scenarios, and dataset definitions. Actual data and persisted models are left out by default. You add the specific saved models, datasets, or managed folders that production needs.",
    "w": [
      "A PDF export of the Flow is documentation and carries no model.",
      "Dashboard permissions control who can view insights, not which objects a bundle contains.",
      "",
      "Bundles do ship metadata; adding all dataset data is unnecessary and does not by itself include the model."
    ],
    "s": "https://doc.dataiku.com/dss/latest/deployment/creating-bundles.html",
    "from": [
      "solutions-prep:ds-09"
    ]
  },
  {
    "id": "ds-10",
    "t": "dsml",
    "topics": [
      "dsml"
    ],
    "roles": [
      "solutions"
    ],
    "q": "A fraud team wants their checkout service to send one transaction at a time over REST and get a fraud score back in real time. Where in Dataiku does that run?",
    "o": [
      "In an API service with a prediction endpoint, deployed through the API Deployer to an API node",
      "In a scenario on the Automation node with a time-based trigger every second",
      "In a dashboard tile that the checkout service reads",
      "In a Jupyter notebook kept running on the Design node"
    ],
    "a": [
      0
    ],
    "e": "API nodes are the servers that answer real-time REST calls. You package a model into an API service with an endpoint, and the API Deployer pushes it to an API node, a Kubernetes cluster, or an external platform. The Automation node is for batch work such as scheduled scenarios.",
    "w": [
      "",
      "Scenarios run batch jobs and do not answer individual REST requests.",
      "Dashboards share insights with people and are not a scoring service.",
      "A notebook on the Design node is for exploration, not a production service."
    ],
    "s": "https://doc.dataiku.com/dss/latest/apinode/index.html",
    "from": [
      "solutions-prep:ds-10"
    ]
  },
  {
    "id": "ds-11",
    "t": "dsml",
    "topics": [
      "dsml"
    ],
    "roles": [
      "solutions"
    ],
    "q": "An analyst has `Read project content` on a project that uses a Postgres connection. The connection is freely usable only by the `data-eng` group, which the analyst is not in. What can the analyst do?",
    "o": [
      "Nothing in the project, because every dataset there uses the restricted connection",
      "Read the project's existing datasets on that connection, but not create new datasets or browse other tables on it",
      "Create new datasets on the connection, but not read the existing ones",
      "See the connection's hostname and password in the connection settings"
    ],
    "a": [
      1
    ],
    "e": "Permissions are granted to groups and add up; there are no negative permissions. Restricting who can freely use a connection blocks creating datasets on it and browsing it, but users with project access can still read datasets already defined there. Connection details such as credentials are hidden unless an admin grants a group the right to read them.",
    "w": [
      "Project read access still lets the analyst read the datasets already defined on the connection.",
      "",
      "Creating datasets on the connection is exactly what the restriction blocks.",
      "Connection details stay hidden from users who were not granted that right, and even then they are available only through code."
    ],
    "s": "https://doc.dataiku.com/dss/latest/security/connections.html",
    "from": [
      "solutions-prep:ds-11"
    ]
  },
  {
    "id": "ds-12",
    "t": "dsml",
    "topics": [
      "dsml"
    ],
    "roles": [
      "solutions"
    ],
    "q": "A bank's compliance team requires that customer names never reach an external LLM provider, in any project that uses the shared OpenAI connection. Which setup meets this with one change?",
    "o": [
      "Ask every project owner to add a Python step that strips names before each Prompt recipe",
      "Turn on cost control quotas for the connection so that blocked queries are not sent",
      "Build a knowledge bank of customer names so the model can recognise them",
      "Add a PII detection guardrail on the LLM connection that replaces names with a placeholder or blocks the query"
    ],
    "a": [
      3
    ],
    "e": "The LLM Mesh routes LLM calls through admin-managed connections, and guardrails can be attached at the connection, agent, or usage level. A PII detection guardrail at connection level applies to every query through that connection. It can block the query or replace, hash, remove, or mask the PII.",
    "w": [
      "Per-project code depends on every owner remembering it and is not one central change.",
      "Cost quotas limit spending; they do not inspect query content for names.",
      "A knowledge bank adds context to queries; it does not remove personal data from them.",
      ""
    ],
    "s": "https://doc.dataiku.com/dss/latest/generative-ai/guardrails/pii-detection.html",
    "from": [
      "solutions-prep:ds-12"
    ]
  },
  {
    "id": "ds-13",
    "t": "dsml",
    "topics": [
      "dsml"
    ],
    "roles": [
      "solutions"
    ],
    "q": "A prospect objects: \"Our models already run as SageMaker endpoints. We will not rebuild them in another tool.\" Which Dataiku capability answers this?",
    "o": [
      "Plugin recipes, which convert SageMaker models into Dataiku visual models",
      "External Models, which surface the deployed SageMaker model in Dataiku as a saved model for scoring, evaluation, comparison, and drift analysis",
      "Code environments, which install SageMaker inside the Dataiku server",
      "Bundles, which copy the SageMaker endpoint into the Automation node"
    ],
    "a": [
      1
    ],
    "e": "External Models bring models already deployed on SageMaker, Azure Machine Learning, Vertex AI, or Databricks into Dataiku as saved models without redeploying them. Teams can then score with them, evaluate them on labeled data, compare versions, and analyze drift. They cannot be added to an API package or exported.",
    "w": [
      "Plugin recipes add custom components; they do not convert or import deployed cloud models.",
      "",
      "Code environments hold Python or R packages for Dataiku code; they do not host a cloud endpoint.",
      "Bundles carry Dataiku project metadata to production, not endpoints on another platform."
    ],
    "s": "https://doc.dataiku.com/dss/latest/mlops/external-models/index.html",
    "from": [
      "solutions-prep:ds-13"
    ]
  }
]);

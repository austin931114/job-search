// Quiz questions, primary topic AI and machine learning. Original practice questions written from the source in s.
// Fields: id, t (primary topic), topics, roles, q, x (exhibit), o (options), a (right option indexes), e (explanation),
// w (why each option is wrong, empty for right ones), s (source), from (old track:id of every source question).
window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
    "id": "ml-01",
    "t": "aiml",
    "topics": [
      "aiml"
    ],
    "roles": [
      "support",
      "data-ai"
    ],
    "imp": {
      "support": "more",
      "data-ai": "less"
    },
    "q": "A model scores 99% accuracy on training data and 70% on validation data. What is this called?",
    "o": [
      "Underfitting",
      "Overfitting",
      "Data leakage into the test set",
      "Class imbalance"
    ],
    "a": [
      1
    ],
    "e": "Overfitting: the model learned the training data too closely, noise included, so it does not generalize to new data. The cue is the gap between a high training score and a much lower validation score. Common fixes are more data, regularization, early stopping, and a simpler model.",
    "w": [
      "Underfitting gives poor scores on both training and validation data. A 99% training score shows the model fits its training data very well.",
      "",
      "Leakage makes validation or test scores look too good. Here the validation score is the low one, which points to overfitting.",
      "Class imbalance can make accuracy misleading on every split alike. It does not explain a gap between training and validation scores."
    ],
    "s": "https://aws.amazon.com/what-is/overfitting/",
    "from": [
      "aws-support-prep:ml-01"
    ]
  },
  {
    "id": "ml-02",
    "t": "aiml",
    "topics": [
      "aiml"
    ],
    "roles": [
      "support",
      "data-ai"
    ],
    "imp": {
      "support": "more",
      "data-ai": "less"
    },
    "q": "A fraud model must catch as many fraud cases as possible, even with more false alarms. Which metric should it favor?",
    "o": [
      "Precision",
      "Recall",
      "Accuracy",
      "Mean squared error"
    ],
    "a": [
      1
    ],
    "e": "Recall is the share of real fraud the model catches: TP / (TP + FN). A missed fraud case is a false negative, and here misses cost more than false alarms, so favor recall. If false alarms were the costly error, precision would matter more.",
    "w": [
      "Precision asks how many alarms were real. Favor it when false alarms are the costly error, such as blocking good customers, not when misses are.",
      "",
      "Fraud is rare, so a model that flags nothing still scores high accuracy. Accuracy hides the fraud cases the model misses.",
      "Mean squared error measures numeric predictions, as in regression. Fraud or not fraud is a classification problem."
    ],
    "s": "https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall",
    "from": [
      "aws-support-prep:ml-02"
    ]
  },
  {
    "id": "ml-03",
    "t": "aiml",
    "topics": [
      "aiml"
    ],
    "roles": [
      "support",
      "data-ai"
    ],
    "imp": {
      "support": "more",
      "data-ai": "less"
    },
    "q": "A data set has 1% positive cases. A model predicts \"negative\" for every row. What is its accuracy, and what does that number hide?",
    "o": [
      "1%. It hides that the model is right on every negative row",
      "99%. It hides that the model finds no positive case",
      "50%. It hides that the model guesses between two classes at random",
      "100%. It hides that the data set has so few positive cases"
    ],
    "a": [
      1
    ],
    "e": "The model is right on every negative row, which is 99% of the data, so accuracy is 99% while recall on the rare class is zero. With imbalanced classes, judge a model by precision, recall, or F1 on the rare class, not by accuracy.",
    "w": [
      "1% is the share of positive rows, not the share of correct predictions. The model is right on every negative row.",
      "",
      "The model does not guess at random. It always says negative, so it is right exactly as often as a row is negative.",
      "The model misses every positive row, so it is wrong on 1% of the data. Its accuracy is 99%, not 100%."
    ],
    "s": "https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall",
    "from": [
      "aws-support-prep:ml-03"
    ]
  },
  {
    "id": "ml-04",
    "t": "aiml",
    "topics": [
      "aiml"
    ],
    "roles": [
      "support",
      "data-ai"
    ],
    "imp": {
      "support": "less",
      "data-ai": "less"
    },
    "q": "What is the purpose of a validation set, as distinct from a test set?",
    "o": [
      "To update the model weights at the end of each epoch",
      "To tune hyperparameters and choose a model",
      "To give one final, unbiased score before the release",
      "To replace the training set when labeled data is scarce"
    ],
    "a": [
      1
    ],
    "e": "Each split has one job. The training set fits the model weights, the validation set guides choices such as hyperparameters and early stopping, and the test set gives one final, unbiased check. Tuning against the test set lets it leak into your choices, so its score stops being honest.",
    "w": [
      "The training set trains the weights. The validation set only scores candidate settings, so the model never learns from it directly.",
      "",
      "That is the job of the test set. The validation set has already guided your choices, so its score is no longer unbiased.",
      "A model must learn its weights from training data. With little data you split carefully, but validation never replaces training."
    ],
    "s": "https://developers.google.com/machine-learning/crash-course/overfitting/dividing-datasets",
    "from": [
      "aws-support-prep:ml-04"
    ]
  },
  {
    "id": "ml-05",
    "t": "aiml",
    "topics": [
      "aiml"
    ],
    "roles": [
      "support",
      "data-ai"
    ],
    "imp": {
      "support": "less",
      "data-ai": "less"
    },
    "q": "Training loss jumps up and down and never settles. Which hyperparameter is the first suspect?",
    "o": [
      "A learning rate that is too high",
      "A batch size of 32 samples",
      "Too many rows held back for validation",
      "Too few classes in the output"
    ],
    "a": [
      0
    ],
    "e": "The learning rate sets the size of each weight update. If it is too high, updates overshoot the best weights, so loss bounces around or keeps rising instead of settling. If it is too low, loss falls very slowly. Lowering the learning rate is the first fix to try.",
    "w": [
      "",
      "32 is an ordinary batch size. Small batches add some noise, but loss that never settles points first to the learning rate.",
      "Validation rows are never used to update the weights, so their number cannot make training loss swing.",
      "The number of classes is set by the problem, not tuned. It does not make training loss bounce around."
    ],
    "s": "https://developers.google.com/machine-learning/crash-course/linear-regression/hyperparameters",
    "from": [
      "aws-support-prep:ml-05"
    ]
  },
  {
    "id": "ml-07",
    "t": "aiml",
    "topics": [
      "aiml"
    ],
    "roles": [
      "support",
      "data-ai"
    ],
    "imp": {
      "support": "more",
      "data-ai": "skip"
    },
    "q": "A SageMaker training job fails at start with an S3 `AccessDenied` error for its input data. The execution role has the `AmazonSageMakerFullAccess` managed policy. What should you check?",
    "o": [
      "Whether the execution role can read that bucket and prefix",
      "Whether the user who started the training job has read access to S3",
      "Whether the account has quota for that instance type",
      "Whether the execution role can pull the training image from Amazon ECR"
    ],
    "a": [
      0
    ],
    "e": "The job reads S3 with its execution role, not with the identity that started it. `AmazonSageMakerFullAccess` does not cover all of S3: it mainly covers buckets and objects with `SageMaker`, `Sagemaker`, `sagemaker`, or `aws-glue` in the name, and objects with the tag `SageMaker=true`. Add read access to the input location, and `kms:Decrypt` if a KMS key encrypts the data.",
    "w": [
      "",
      "The caller only starts the job and passes the role. While it runs, the job reads S3 with the execution role's permissions.",
      "A quota problem fails when the job is created, with `ResourceLimitExceeded`. `AccessDenied` from S3 is a permissions problem.",
      "The error names S3 and the input data. The training image comes from Amazon ECR, which needs different permissions."
    ],
    "s": "https://docs.aws.amazon.com/sagemaker/latest/dg/sagemaker-roles.html",
    "from": [
      "aws-support-prep:ml-07"
    ]
  },
  {
    "id": "ml-08",
    "t": "aiml",
    "topics": [
      "aiml"
    ],
    "roles": [
      "support",
      "data-ai"
    ],
    "imp": {
      "support": "more",
      "data-ai": "skip"
    },
    "q": "A request to create a SageMaker endpoint fails with `ResourceLimitExceeded` for `ml.g5.xlarge for endpoint usage`. What does the customer need?",
    "o": [
      "An IAM policy that allows the `sagemaker:CreateEndpoint` action",
      "A service quota increase for that instance type and usage",
      "Retries with exponential backoff and jitter",
      "A higher instance count in the endpoint configuration"
    ],
    "a": [
      1
    ],
    "e": "`ResourceLimitExceeded` means the account hit a quota, here the number of `ml.g5.xlarge` instances it may run for endpoints. SageMaker AI sets these quotas per instance type and per use, such as training or endpoints. Request an increase in Service Quotas, delete unused endpoints to free instances, or pick a type with spare quota.",
    "w": [
      "A missing permission returns `AccessDeniedException`. This error names a quota, so the caller was allowed to make the request.",
      "",
      "Backoff helps with short bursts of throttled requests. An instance quota stays used up until it is raised or instances are freed.",
      "More instances count against the same quota, so the request would fail again."
    ],
    "s": "https://repost.aws/knowledge-center/sagemaker-resource-limit-exceeded-error",
    "from": [
      "aws-support-prep:ml-08"
    ]
  },
  {
    "id": "ml-09",
    "t": "aiml",
    "topics": [
      "aiml"
    ],
    "roles": [
      "support",
      "data-ai"
    ],
    "imp": {
      "support": "more",
      "data-ai": "skip"
    },
    "q": "A customer needs predictions for 50 million records once a night. No request needs an immediate answer. Which SageMaker option fits?",
    "o": [
      "A real-time endpoint that runs all day",
      "Batch transform",
      "A notebook instance",
      "Ground Truth"
    ],
    "a": [
      1
    ],
    "e": "Batch transform is offline inference: it reads a whole data set from S3, writes the predictions back to S3, and needs no endpoint that keeps running. No one waits for a single answer, so an endpoint that runs all day would sit idle most of the time.",
    "w": [
      "A real-time endpoint fits steady, low-latency requests. Keeping one running all day for a nightly job pays for idle instances.",
      "",
      "A notebook instance is for interactive development. It is not a managed way to score millions of records on a schedule.",
      "Ground Truth labels training data. It does not make predictions."
    ],
    "s": "https://docs.aws.amazon.com/sagemaker/latest/dg/deploy-model-options.html",
    "from": [
      "aws-support-prep:ml-09"
    ]
  },
  {
    "id": "ml-11",
    "t": "aiml",
    "topics": [
      "aiml"
    ],
    "roles": [
      "support",
      "data-ai"
    ],
    "imp": {
      "support": "more",
      "data-ai": "skip"
    },
    "q": "A new SageMaker real-time endpoint stays in `Creating` and then fails its health check. Which cause is common for a custom container?",
    "o": [
      "The container crashed at start or did not answer in time",
      "The callers lack permission to invoke the endpoint",
      "The account has no quota left for that instance type in this Region",
      "Auto scaling is not set up, so no second container can take over"
    ],
    "a": [
      0
    ],
    "e": "Soon after a container starts, SageMaker sends it `GET /ping` health checks. If the container does not answer HTTP 200 consistently within 8 minutes, the instance launch fails and so does the endpoint. A crash at start, a server on the wrong port, or a slow model load causes this. The endpoint's log group in CloudWatch Logs shows which.",
    "w": [
      "",
      "Invoke permissions matter only when clients call the endpoint. Health checks come from SageMaker itself, before any client traffic arrives.",
      "A quota problem fails at once with `ResourceLimitExceeded`. Here the instance launched, and its container then failed the health check.",
      "Auto scaling changes the instance count later. It cannot make a container that fails its health check pass."
    ],
    "s": "https://docs.aws.amazon.com/sagemaker/latest/dg/your-algorithms-inference-code.html",
    "from": [
      "aws-support-prep:ml-11"
    ]
  },
  {
    "id": "ml-12",
    "t": "aiml",
    "topics": [
      "aiml"
    ],
    "roles": [
      "support",
      "data-ai"
    ],
    "imp": {
      "support": "more",
      "data-ai": "skip"
    },
    "q": "An application gets `ThrottlingException` (HTTP 429) from Amazon Bedrock at peak hours. Which actions help? (Select 2)",
    "o": [
      "Retry with exponential backoff and jitter",
      "Request a higher quota for the model",
      "Delete the IAM role and create it again",
      "Lower the temperature setting of the model"
    ],
    "a": [
      0,
      1
    ],
    "e": "A 429 means the account went over a quota for that model, such as tokens per minute, so Bedrock refused the request. Backoff with jitter spreads retries out so they fit under the quota, and a higher quota, Provisioned Throughput, or the Reserved Tier raises the ceiling. Cross-Region inference profiles have quotas of their own, so check the quota that matches how the model is called.",
    "w": [
      "",
      "",
      "IAM problems return 403 `AccessDeniedException`. A 429 means the caller is allowed but is sending more than the quota permits.",
      "Temperature changes how varied the output is. It does not change how many requests or tokens count against the quota."
    ],
    "s": "https://docs.aws.amazon.com/bedrock/latest/userguide/troubleshooting-api-error-codes.html",
    "from": [
      "aws-support-prep:ml-12"
    ]
  },
  {
    "id": "ml-13",
    "t": "aiml",
    "topics": [
      "aiml"
    ],
    "roles": [
      "support",
      "data-ai"
    ],
    "imp": {
      "support": "more",
      "data-ai": "skip"
    },
    "q": "A call to Amazon Bedrock `InvokeModel` returns `AccessDeniedException`. Which cause is most likely?",
    "o": [
      "The prompt is longer than the model's context window",
      "The caller's IAM identity lacks permission for that model",
      "The model is overloaded and refuses new requests",
      "A guardrail filtered the response for breaking a content policy"
    ],
    "a": [
      1
    ],
    "e": "`AccessDeniedException` (HTTP 403) means the request is not authorized. Typical causes are a missing `bedrock:InvokeModel` permission for that model, an explicit deny in an IAM policy or SCP, or model access that is not set up, such as missing AWS Marketplace permissions on first use of a third-party model. Find the missing permission before you retry.",
    "w": [
      "Input over the model limit is a bad request: 400 `ValidationException`, not 403.",
      "",
      "Capacity problems return 5xx errors such as 503 that often pass on retry. A 403 means the request is not allowed at all.",
      "A guardrail that blocks content returns its configured blocked message, not an error."
    ],
    "s": "https://docs.aws.amazon.com/bedrock/latest/userguide/troubleshooting-api-error-codes.html",
    "from": [
      "aws-support-prep:ml-13"
    ]
  },
  {
    "id": "ml-14",
    "t": "aiml",
    "topics": [
      "aiml"
    ],
    "roles": [
      "support",
      "data-ai"
    ],
    "imp": {
      "support": "more",
      "data-ai": "skip"
    },
    "q": "A Bedrock request fails with `ValidationException`, and retrying gives the same error. What kind of problem is this?",
    "o": [
      "A network outage between the client and the Bedrock endpoint",
      "A mistake in the request itself, such as a wrong parameter",
      "A quota that is used up, such as requests per minute",
      "An expired TLS certificate on the client machine"
    ],
    "a": [
      1
    ],
    "e": "`ValidationException` (HTTP 400) is a client error: the input does not meet the constraints of the API or the model. The same request fails every time, so retries never help. Fix the request: its body format, its parameter names and values, or input that is too long for the model.",
    "w": [
      "A network outage shows up as timeouts or connection errors. A 400 reply means Bedrock received and read the request.",
      "",
      "Too many requests per minute return 429 `ThrottlingException`, which can pass after backoff. A `ValidationException` fails the same way every time.",
      "A certificate problem breaks the TLS connection, before Bedrock can read the request and return an API error."
    ],
    "s": "https://docs.aws.amazon.com/bedrock/latest/userguide/troubleshooting-api-error-codes.html",
    "from": [
      "aws-support-prep:ml-14"
    ]
  },
  {
    "id": "ml-18",
    "t": "aiml",
    "topics": [
      "aiml"
    ],
    "roles": [
      "support",
      "data-ai"
    ],
    "imp": {
      "support": "less",
      "data-ai": "less"
    },
    "q": "A model states a false fact with full confidence. What is this called, and which step reduces it?",
    "o": [
      "Overfitting. Train the model for more epochs on the same data",
      "Hallucination. Ground answers in retrieved sources",
      "Throttling. Add retries with backoff",
      "Drift. Restart the endpoint to reload the model"
    ],
    "a": [
      1
    ],
    "e": "A hallucination is fluent output that facts do not support: the model predicts likely words, not checked truths. Grounding answers in retrieved documents (RAG), asking for citations, and a guardrail contextual grounding check all reduce it.",
    "w": [
      "Overfitting is a training problem: a gap between training and validation scores. More epochs make overfitting worse, not better.",
      "",
      "Throttling refuses requests with a 429 error. Here the model did answer, and the answer itself is wrong.",
      "Drift is a slow drop in quality as real-world data changes. Restarting an endpoint does not change what the model knows."
    ],
    "s": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html",
    "from": [
      "aws-support-prep:ml-18"
    ]
  },
  {
    "id": "ml-20",
    "t": "aiml",
    "topics": [
      "aiml"
    ],
    "roles": [
      "support",
      "data-ai"
    ],
    "imp": {
      "support": "less",
      "data-ai": "skip"
    },
    "q": "A SageMaker real-time endpoint returns errors under load and `CPUUtilization` is at its limit. Which fix matches the service design?",
    "o": [
      "Configure auto scaling on the endpoint variant",
      "Request a higher Amazon Bedrock quota for requests per minute",
      "Switch the endpoint to batch transform",
      "Have clients retry at once, without backoff"
    ],
    "a": [
      0
    ],
    "e": "The instances are saturated, so the endpoint needs more capacity. Endpoints scale out by adding instances through Application Auto Scaling, usually with a target tracking policy on invocations per instance. A larger instance type helps when each request needs more CPU or memory.",
    "w": [
      "",
      "Bedrock quotas limit calls to Bedrock models. This model runs on SageMaker instances that you size and scale yourself.",
      "Batch transform scores a stored data set offline. Clients waiting for live answers still need an endpoint with enough instances.",
      "Immediate retries add load to instances that are already overloaded. Retries need backoff, and the endpoint still needs capacity."
    ],
    "s": "https://docs.aws.amazon.com/sagemaker/latest/dg/endpoint-auto-scaling-add-code-define.html",
    "from": [
      "aws-support-prep:ml-20"
    ]
  },
  {
    "id": "ml-21",
    "t": "aiml",
    "topics": [
      "aiml"
    ],
    "roles": [
      "support",
      "data-ai"
    ],
    "imp": {
      "support": "less",
      "data-ai": "less"
    },
    "q": "A prompt and its documents exceed the model context window. What happens, and what is a standard fix?",
    "o": [
      "The model reads the whole input, but more slowly. Raise the client timeout",
      "The input is rejected or cut. Send only the relevant chunks",
      "The model trains on the extra text. Start a new session to clear it",
      "The request is throttled with a 429 error. Retry it with backoff"
    ],
    "a": [
      1
    ],
    "e": "The context window is the most tokens a model can handle in one request: the prompt, the documents and the reply together. On Amazon Bedrock, a Claude request whose input alone is longer than the window is rejected with a 400 validation error (`ValidationException` in the API reference; the Bedrock troubleshooting page lists it as ValidationError), so retrying never helps. Chunking with retrieval sends only the relevant passages and keeps the input inside the window.",
    "w": [
      "The window is a hard limit. Input beyond it is refused or dropped, so a longer timeout does not help.",
      "",
      "Answering a request never trains the model. Weights change only in a separate training or fine-tuning job.",
      "A 429 error means too many requests or tokens in a short time, and it can pass after a wait. Input beyond the window is still too long on every retry."
    ],
    "s": "https://docs.aws.amazon.com/bedrock/latest/userguide/troubleshooting-api-error-codes.html",
    "from": [
      "aws-support-prep:ml-21"
    ]
  },
  {
    "id": "ml-22",
    "t": "aiml",
    "topics": [
      "aiml"
    ],
    "roles": [
      "support",
      "data-ai"
    ],
    "imp": {
      "support": "less",
      "data-ai": "less"
    },
    "q": "In supervised learning, what is the difference between classification and regression?",
    "o": [
      "Classification predicts a category. Regression predicts a number",
      "Classification needs no labels. Regression needs labels",
      "Classification uses GPUs. Regression uses CPUs",
      "There is no difference"
    ],
    "a": [
      0
    ],
    "e": "Both learn from labeled examples, and the type of label decides the problem. If the answer is a category, such as spam or not spam, it is classification. If the answer is a number, such as a price or an amount of rain, it is regression.",
    "w": [
      "",
      "Both are supervised, so both need labeled examples. Learning from data without labels is unsupervised learning, such as clustering.",
      "The hardware depends on model size and data volume, not on the problem type. Either kind can run on CPUs or GPUs.",
      "They differ in output and in metrics: precision and recall for categories, error measures such as mean squared error for numbers."
    ],
    "s": "https://developers.google.com/machine-learning/intro-to-ml/what-is-ml",
    "from": [
      "aws-support-prep:ml-22"
    ]
  },
  {
    "id": "ml-23",
    "t": "aiml",
    "topics": [
      "aiml"
    ],
    "roles": [
      "support",
      "data-ai"
    ],
    "imp": {
      "support": "more",
      "data-ai": "skip"
    },
    "q": "A customer says a SageMaker training job shows `Failed` and asks why. Which check comes first?",
    "o": [
      "Read `FailureReason` from `DescribeTrainingJob`, then the CloudWatch logs",
      "Find the `CreateTrainingJob` event in CloudTrail and read the script's error there",
      "Rerun the job on a larger instance type to see if it passes",
      "Open the job in AWS Config, then read the error in its configuration timeline"
    ],
    "a": [
      0
    ],
    "e": "Start with the evidence the service already recorded. `FailureReason` gives the short cause, and CloudWatch Logs holds what the training container printed, such as a Python traceback, in the log group `/aws/sagemaker/TrainingJobs`. CloudTrail records API calls and AWS Config records resource settings, so neither holds a program's output.",
    "w": [
      "",
      "CloudTrail records who called which API and when. It helps with permission questions but never holds the script's own output.",
      "Rerunning before reading the error wastes time and money. A larger instance fixes only resource problems, such as running out of memory.",
      "AWS Config tracks how resource settings change over time. It does not capture errors printed by a job's code."
    ],
    "s": "https://docs.aws.amazon.com/sagemaker/latest/dg/logging-cloudwatch.html",
    "from": [
      "aws-support-prep:ml-23"
    ]
  },
  {
    "id": "ml-24",
    "t": "aiml",
    "topics": [
      "aiml"
    ],
    "roles": [
      "support",
      "data-ai"
    ],
    "imp": {
      "support": "less",
      "data-ai": "less"
    },
    "q": "A ticket summarizer built on Amazon Bedrock words its summary of the same ticket differently on every run. The team wants more consistent output. Which change helps most?",
    "o": [
      "Lower the temperature",
      "Raise the maximum number of output tokens",
      "Add a guardrail word filter",
      "Request a higher quota for tokens per minute"
    ],
    "a": [
      0
    ],
    "e": "Temperature controls randomness as the model picks each next token. A lower value favors the most likely tokens, so the same input gives more consistent wording; a higher value makes output more varied. Top-p limits the choice of tokens in a similar way. Check the model first: some newer models accept only the default temperature (checked 2026-12-23: Claude models from Opus 4.7 on). On those, clearer instructions, examples and a fixed output format are what make the wording consistent.",
    "w": [
      "",
      "The maximum output tokens setting caps response length. It does not change how the model chooses between likely words.",
      "A word filter blocks listed words or phrases. It does not make the remaining wording more consistent.",
      "Quotas limit how many requests and tokens you may use. They have no effect on what the model writes."
    ],
    "s": "https://docs.aws.amazon.com/bedrock/latest/userguide/inference-parameters.html",
    "from": [
      "aws-support-prep:ml-24"
    ]
  },
  {
    "id": "ml-25",
    "t": "aiml",
    "topics": [
      "aiml"
    ],
    "roles": [
      "support",
      "data-ai"
    ],
    "imp": {
      "support": "less",
      "data-ai": "less"
    },
    "q": "A user asks a support assistant \"I forgot my login.\" The knowledge base returns a passage titled \"Resetting your password,\" though the two texts share no words. What makes this match possible?",
    "o": [
      "An embedding model gave both texts vectors that are close together",
      "A keyword search found a word that both texts share",
      "The foundation model was fine-tuned on the help articles and recalls them",
      "A guardrail reworded the question before the search, so that the words match"
    ],
    "a": [
      0
    ],
    "e": "This is semantic search, which compares meaning, not words. An embedding model turns each document chunk and the query into a vector, a list of numbers, and the search returns the chunks whose vectors are closest to the query's vector. This retrieval step is the first half of RAG.",
    "w": [
      "",
      "The two texts share no words, so a keyword match is impossible. Only a search by meaning connects them.",
      "Retrieval finds the passage before the model writes anything. Fine-tuning changes model behavior; it does not search documents.",
      "Guardrails block or mask content that breaks a policy. They do not reword questions to improve search."
    ],
    "s": "https://docs.aws.amazon.com/bedrock/latest/userguide/kb-how-it-works.html",
    "from": [
      "aws-support-prep:ml-25"
    ]
  },
  {
    "id": "ml-26",
    "t": "aiml",
    "topics": [
      "aiml"
    ],
    "roles": [
      "support",
      "data-ai"
    ],
    "imp": {
      "support": "less",
      "data-ai": "skip"
    },
    "q": "A bank's assistant on Amazon Bedrock must never give investment advice or show account numbers. Both rules are in the system prompt, but testers still talk the model into breaking them. What is the more reliable control?",
    "o": [
      "A guardrail with a denied topic and a sensitive information filter",
      "The same rules repeated in stronger words in the system prompt, with examples",
      "A lower temperature, so that the model follows its instructions more closely",
      "Provisioned Throughput that is reserved for this assistant"
    ],
    "a": [
      0
    ],
    "e": "Instructions in a prompt are requests that a clever user can talk the model out of. Amazon Bedrock Guardrails checks prompts and responses separately from the model: a denied topic blocks investment advice and returns a configured blocked message, and a sensitive information filter can mask account numbers in responses.",
    "w": [
      "",
      "Stronger wording is still an instruction to the same model, so clever prompts can still get around it. A separate check is more reliable.",
      "Temperature changes how varied the wording is. It does not make the model obey rules or hide account numbers.",
      "Provisioned Throughput buys steady capacity. It changes how much traffic the model handles, not what it may say."
    ],
    "s": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html",
    "from": [
      "aws-support-prep:ml-26"
    ]
  },
  {
    "id": "ml-27",
    "t": "aiml",
    "topics": [
      "aiml"
    ],
    "roles": [
      "support",
      "data-ai"
    ],
    "imp": {
      "support": "less",
      "data-ai": "less"
    },
    "q": "An email filter moves the messages it flags as spam to a folder that nobody checks. Losing a real customer email is far worse than letting some spam through. Which metric should the team favor?",
    "o": [
      "Precision",
      "Recall",
      "Accuracy",
      "Mean squared error"
    ],
    "a": [
      0
    ],
    "e": "Precision is the share of flagged emails that really are spam: TP / (TP + FP). A real email flagged as spam is a false positive, and here false positives are the costly error, so favor precision. When misses cost more, as with fraud, favor recall.",
    "w": [
      "",
      "Recall counts how much of the spam gets caught. Pushing it up flags more mail, so more real emails get lost.",
      "Accuracy mixes both kinds of error into one number. It does not show how many real emails were wrongly flagged.",
      "Mean squared error measures numeric predictions. Spam or not spam is a classification problem."
    ],
    "s": "https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall",
    "from": [
      "aws-support-prep:ml-27"
    ]
  },
  {
    "id": "ml-28",
    "t": "aiml",
    "topics": [
      "aiml"
    ],
    "roles": [
      "support",
      "data-ai"
    ],
    "imp": {
      "support": "less",
      "data-ai": "less"
    },
    "q": "A team wants to predict how many support tickets will arrive next week, from the counts of past weeks. Which kind of problem is this, and how is it measured?",
    "o": [
      "Regression, measured by mean squared error",
      "Classification, measured by precision and recall",
      "Clustering, because past weeks have no labels to learn from",
      "Classification, because tickets fall into categories such as billing"
    ],
    "a": [
      0
    ],
    "e": "The answer is a number, a count of tickets, so this is regression. The past weeks with known counts are the labeled examples, which makes it supervised learning. A regression model is judged by how far its predictions fall from the actual values, for example with mean squared error.",
    "w": [
      "",
      "Precision and recall judge predictions of categories. A ticket count is a number, so the model is judged by its numeric error.",
      "The known counts of past weeks are the labels. Clustering is for finding groups in data that has no labels.",
      "The type of answer decides the problem. This model predicts a count, not a category, even though tickets have categories."
    ],
    "s": "https://developers.google.com/machine-learning/intro-to-ml/what-is-ml",
    "from": [
      "aws-support-prep:ml-28"
    ]
  },
  {
    "id": "ml-29",
    "t": "aiml",
    "topics": [
      "aiml"
    ],
    "roles": [
      "support",
      "data-ai"
    ],
    "imp": {
      "support": "more",
      "data-ai": "skip"
    },
    "q": "Calls to a model on Amazon Bedrock fail now and then with HTTP 503 `ServiceUnavailableException`. The account is well under its quotas for that model. Which response fits best?",
    "o": [
      "Retry with exponential backoff and consider cross-Region inference",
      "Request a higher tokens-per-minute quota for the model in that Region",
      "Add `bedrock:InvokeModel` to the caller's IAM policy",
      "Shorten the prompt to fit the context window"
    ],
    "a": [
      0
    ],
    "e": "A 503 means Bedrock is short of capacity at that moment. It is not your quota: going over a quota returns 429 `ThrottlingException`. Backoff with jitter rides out short spikes, and cross-Region inference sends requests to other Regions with spare capacity. For steady critical traffic, Provisioned Throughput or the Reserved Tier helps.",
    "w": [
      "",
      "A higher quota raises your own limit, but this error is a shortage of capacity on the AWS side. Going over a quota returns 429.",
      "Missing permissions return 403 `AccessDeniedException` on every call. These calls fail only now and then, so access is in place.",
      "Input over the limit returns 400 `ValidationException` every time. A 503 that comes and goes is a capacity problem."
    ],
    "s": "https://docs.aws.amazon.com/bedrock/latest/userguide/troubleshooting-api-error-codes.html",
    "from": [
      "aws-support-prep:ml-29"
    ]
  },
  {
    "id": "ml-30",
    "t": "aiml",
    "topics": [
      "aiml"
    ],
    "roles": [
      "support",
      "data-ai"
    ],
    "imp": {
      "support": "more",
      "data-ai": "skip"
    },
    "q": "A role's IAM policy allows `bedrock:InvokeModel` on all models. Calls to one third-party model still return `AccessDeniedException`, while other models work. What should you check next?",
    "o": [
      "Whether an SCP blocks the model, or its AWS Marketplace subscription failed",
      "The tokens per minute quota on that model, which may be lower than on others",
      "The temperature and maximum tokens in the request body",
      "Whether the client retries with exponential backoff and jitter after the error"
    ],
    "a": [
      0
    ],
    "e": "An allow in the role's own policy is not the whole decision. A service control policy (SCP) or permissions boundary that does not allow the action, or an explicit deny in any policy, still blocks it. Bedrock also starts an AWS Marketplace subscription when a third-party model is first used; without the `aws-marketplace` permissions it fails, and calls return `AccessDeniedException`.",
    "w": [
      "",
      "Quota problems return 429 `ThrottlingException`. A 403 means the call is not allowed, whatever the volume.",
      "Temperature and token settings shape the output. A bad value gives 400 `ValidationException`, never a permission error.",
      "Backoff spreads out retries for throttling and capacity errors. It does not fix a deny or a failed subscription."
    ],
    "s": "https://docs.aws.amazon.com/bedrock/latest/userguide/model-access.html",
    "from": [
      "aws-support-prep:ml-30"
    ]
  },
  {
    "id": "ml-31",
    "t": "aiml",
    "topics": [
      "aiml"
    ],
    "roles": [
      "data-ai",
      "support"
    ],
    "imp": {
      "data-ai": "less",
      "support": "less"
    },
    "q": "A fraud model gives the results in the exhibit. A teammate says the ROC AUC of 0.97 shows that the model is ready. What is the best reply?",
    "x": "test set                 100,000 card payments\nfraud among them         500 (0.5 percent)\nROC AUC                  0.97\naverage precision (AP)   0.31\nat the chosen threshold  2,000 flagged, 400 of them fraud",
    "o": [
      "The false positive rate divides the 1,600 false alarms by 99,500 honest payments, so it stays near 0.016 and the ROC curve looks strong. Precision shows that 4 of every 5 flags are wrong. With so few positives, judge the model by the precision-recall curve and AP.",
      "An ROC AUC of 0.97 means that 97 percent of the flagged payments are fraud, so the model is ready.",
      "Report accuracy instead, which is 98.3 percent here and easier for managers to read.",
      "Rebuild the test set with equal numbers of fraud and honest payments, then report ROC AUC again."
    ],
    "a": [
      0
    ],
    "e": "The ROC curve plots the true positive rate (recall, the share of fraud caught) against the false positive rate (the share of honest payments flagged) at every threshold, the score from which a payment is flagged. ROC AUC is the area under that curve: the chance that the model gives a random fraud case a higher score than a random honest one. Here recall is 400 / 500 = 0.80 and the false positive rate is 1,600 / 99,500 = 0.016. With 199 honest payments for each fraud case, that small rate still means 1,600 false alarms, and precision, the share of flags that are fraud, is 400 / 2,000 = 0.20. Saito and Rehmsmeier (PLOS ONE, 2015) showed that ROC plots stay the same when the class ratio changes, while the precision-recall curve changes with it. A model that guesses at random has a flat precision-recall curve at the share of positives, P / (P + N), here 0.005. Average precision (AP) sums up the precision-recall curve in one number, so 0.31 is far better than chance but still means many false alarms. Google's Machine Learning Crash Course gives the same advice: on imbalanced data, precision-recall curves and the area under them may compare models better.",
    "w": [
      "",
      "ROC AUC is a ranking measure: the chance that a random fraud case scores higher than a random honest one. The share of flags that are fraud is precision, 0.20 here.",
      "A model that flags nothing scores 99.5 percent accuracy here, higher than this model. Accuracy hides the rare class.",
      "ROC barely changes with the class ratio, and a balanced test set makes precision look far better than in real traffic: about 0.98 instead of 0.20 at the same rates."
    ],
    "s": "https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0118432",
    "from": [
      "data-ai-verify:ml-31"
    ]
  }
]);

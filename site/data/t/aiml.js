// Term cards, primary topic AI and machine learning. A merged card keeps the other wording under also.
// Fields: id, term, full, topic, topics, roles, match (aliases), short, more, ex, vs, test, see, zh/py/zhTw/zhSrc (Mandarin), from.
window.GLOSSARY = (window.GLOSSARY || []).concat([
  {
    "id": "supervised-learning",
    "term": "Supervised learning",
    "topic": "aiml",
    "local": true,
    "match": [
      "supervised learning",
      "label",
      "labeled"
    ],
    "short": "Training a model on examples that already carry the right answer, called a label, so it learns to predict that answer for new data.",
    "more": "Each training row pairs inputs with a label, such as past card payments marked fraud or not fraud. The two main tasks are classification, which predicts a category, and regression, which predicts a number.",
    "ex": "A bank labels last year's card payments as fraud or legitimate and trains a model on them. The model then scores each new payment as it happens.",
    "vs": "Unsupervised learning has no labels. It finds structure on its own, such as grouping customers into segments.",
    "test": "Labeled examples mean supervised learning. A category as the answer (spam or not) means classification; a number (a price) means regression. Both need labels.",
    "see": [
      "classification",
      "ml-regression",
      "data-splits"
    ],
    "topics": [
      "aiml"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:supervised-learning"
    ]
  },
  {
    "id": "unsupervised-learning",
    "term": "Unsupervised learning",
    "topic": "aiml",
    "local": true,
    "match": [
      "unsupervised learning",
      "clustering"
    ],
    "short": "Training on data that has no labels, so the model finds structure by itself, for example by clustering similar items into groups.",
    "more": "Clustering is the most common example: the model groups rows that look alike, and you decide afterwards what each group means. No row carries a right answer to learn from.",
    "ex": "A support team clusters a year of ticket texts and finds five groups, one of them a burst of login complaints after a release.",
    "vs": "Supervised learning learns from labeled examples and predicts a category (classification) or a number (regression). Clustering finds groups that nobody defined in advance.",
    "test": "Labels present, such as past weeks with known ticket counts: supervised learning. No labels, and the goal is to find groups: clustering, which is unsupervised.",
    "see": [
      "supervised-learning",
      "classification",
      "ml-regression"
    ],
    "topics": [
      "aiml"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:unsupervised-learning"
    ]
  },
  {
    "id": "classification",
    "term": "Classification",
    "full": "Machine learning task",
    "topic": "aiml",
    "local": true,
    "match": [
      "classification"
    ],
    "short": "A supervised learning task in which the model predicts a category, such as fraud or not fraud, or which queue a ticket belongs in.",
    "more": "The model usually outputs a probability for each class, and a threshold turns it into a decision. It is judged with precision, recall, F1 and accuracy.",
    "ex": "A support ticket router reads each ticket and picks one queue: billing, networking or account access.",
    "vs": "Regression predicts a number, such as a price or a delivery time. If the answer comes from a fixed list of labels, it is classification.",
    "test": "Category out means classification; number out means regression. Classification metrics are precision, recall, F1 and accuracy. Mean squared error is a regression metric.",
    "see": [
      "supervised-learning",
      "ml-regression",
      "ml-precision",
      "ml-recall"
    ],
    "topics": [
      "aiml"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:classification"
    ]
  },
  {
    "id": "ml-regression",
    "term": "Regression",
    "full": "Machine learning task",
    "topic": "aiml",
    "local": true,
    "match": [
      "regression",
      "mean squared error"
    ],
    "short": "A supervised learning task in which the model predicts a number, such as a price, a delivery time or next month's sales.",
    "more": "It is judged by how far predictions land from the true values. Mean squared error (MSE) averages the squared differences, so large misses count far more than small ones.",
    "ex": "A model predicts used car prices from age and mileage. It says 12,000 for a car that sells for 11,500: an error of 500.",
    "vs": "Classification predicts a category instead. Logistic regression, despite its name, is a classification method.",
    "test": "Number out means regression; category out means classification. Mean squared error is a regression metric, so it is the wrong choice for a fraud model, which needs recall or precision.",
    "see": [
      "classification",
      "supervised-learning",
      "ml-loss"
    ],
    "topics": [
      "aiml"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:ml-regression"
    ]
  },
  {
    "id": "data-splits",
    "term": "Training, validation and test sets",
    "topic": "aiml",
    "local": true,
    "match": [
      "training set",
      "training data",
      "validation set",
      "validation data",
      "test set",
      "data split"
    ],
    "short": "Three separate parts of a labeled data set: the training set fits the model, the validation set tunes it, and the test set gives one final, honest score.",
    "more": "The model learns its weights from the training set. Hyperparameters and the choice of model are decided by validation scores. The test set stays untouched until the end.",
    "ex": "A team splits its rows 80/10/10, tries five learning rates, keeps the one with the best validation score, and reports the test score once.",
    "vs": "Both validation and test sets are held out from training. The validation set is used again and again for decisions; the test set is used once, at the end.",
    "test": "Train to fit, validation to tune, test for one final check. A high training score with a much lower validation score means overfitting. Tuning on the test set is a form of data leakage.",
    "see": [
      "overfitting",
      "hyperparameter",
      "data-leakage",
      "model-weights"
    ],
    "topics": [
      "aiml"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:data-splits"
    ]
  },
  {
    "id": "overfitting",
    "term": "Overfitting",
    "topic": "aiml",
    "match": [
      "overfitting"
    ],
    "short": "A model that learned its training data too closely, noise included, so it scores high on that data and much lower on new data.",
    "more": "It memorized instead of learning the general pattern. During training, validation error falls and then rises while training error keeps falling. Fixes: more data, a simpler model, regularization and early stopping.",
    "ex": "Accuracy is 99% on training data and 70% on validation data. The model memorized the training rows and does not generalize to new customers.",
    "vs": "Underfitting is the opposite: the model is too simple and scores poorly on both training and validation data.",
    "test": "A high training score with a much lower validation score means overfitting. Low on both means underfitting. More epochs make overfitting worse, not better.",
    "see": [
      "underfitting",
      "regularization",
      "early-stopping",
      "data-splits"
    ],
    "topics": [
      "aiml"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:overfitting"
    ]
  },
  {
    "id": "underfitting",
    "term": "Underfitting",
    "topic": "aiml",
    "match": [
      "underfitting"
    ],
    "short": "A model too simple, or trained too little, to capture the pattern, so it scores poorly even on its own training data.",
    "more": "Training and validation error both stay high. Fixes include a more capable model, better input features, longer training and less regularization.",
    "ex": "A straight-line model tries to predict sales that spike every December. It misses the spike in training and validation data alike.",
    "vs": "Overfitting scores well on training data and poorly on new data. Underfitting scores poorly on both.",
    "test": "Low on both sets means underfitting. High on training and low on validation means overfitting.",
    "see": [
      "overfitting",
      "data-splits",
      "ml-loss"
    ],
    "topics": [
      "aiml"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:underfitting"
    ]
  },
  {
    "id": "regularization",
    "term": "Regularization",
    "topic": "aiml",
    "match": [
      "regularization"
    ],
    "short": "A penalty added during training that keeps a model simpler, for example by discouraging large weights, so it generalizes better to new data.",
    "more": "Common forms are L1 and L2 penalties on the weights and dropout, which switches off random parts of a neural network during training. Stronger regularization fights overfitting; too much causes underfitting. In XGBoost, `lambda` and `alpha` penalize large leaf values, and `gamma` charges for each extra leaf.",
    "ex": "A model scores 99% on training data and 70% on validation data. Adding an L2 penalty lowers the training score a little and raises the validation score.",
    "test": "A standard fix for overfitting, together with more data, a simpler model and early stopping. If a model underfits, reduce regularization instead.",
    "see": [
      "overfitting",
      "underfitting",
      "model-weights",
      "early-stopping"
    ],
    "topics": [
      "aiml"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:regularization"
    ]
  },
  {
    "id": "early-stopping",
    "term": "Early stopping",
    "topic": "aiml",
    "match": [
      "early stopping"
    ],
    "short": "Ending training once the validation error stops improving, instead of running every planned epoch, so the model does not overfit.",
    "more": "Training error keeps falling for as long as training runs, but validation error eventually turns upward. Early stopping keeps the model from the point where validation error was lowest. Boosting does the same with trees: it stops adding them when the validation score has not improved for a set number of rounds (`early_stopping_rounds` in XGBoost, `n_iter_no_change` in scikit-learn).",
    "ex": "A job is set for 100 epochs. Validation error is lowest at epoch 30 and rises after it, so training stops soon after and keeps the epoch 30 model.",
    "test": "Early stopping fights overfitting. It watches the validation set, never the test set.",
    "see": [
      "overfitting",
      "ml-epoch",
      "ml-loss",
      "data-splits"
    ],
    "topics": [
      "aiml"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:early-stopping"
    ]
  },
  {
    "id": "data-leakage",
    "term": "Data leakage",
    "topic": "aiml",
    "local": true,
    "match": [
      "data leakage"
    ],
    "short": "Information the model should not have, such as test rows or facts from the future, slipping into training, so scores look better than real performance.",
    "more": "Common causes are the same rows in the training and test sets, tuning on the test set, or a feature that is only known after the event being predicted.",
    "ex": "A churn model uses a cancellation date column. It scores 99% in testing and fails in production, because current customers have no cancellation date yet.",
    "vs": "Overfitting is a model memorizing its training data. Leakage is a flawed setup that hides how good or bad the model really is.",
    "test": "A test score that looks too good to be true suggests leakage. A high training score with a poor validation score is overfitting, not leakage.",
    "see": [
      "data-splits",
      "overfitting"
    ],
    "topics": [
      "aiml"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:data-leakage"
    ]
  },
  {
    "id": "hyperparameter",
    "term": "Hyperparameter",
    "topic": "aiml",
    "match": [
      "hyperparameter"
    ],
    "short": "A setting you choose before training, such as the learning rate, batch size or number of epochs, as opposed to the weights the model learns.",
    "more": "You compare settings by their scores on the validation set. SageMaker AI automatic model tuning runs many training jobs with different hyperparameters and keeps the best by a metric you choose.",
    "ex": "Loss jumps up and down during training. The engineer lowers the learning rate, a hyperparameter, from 0.1 to 0.01 and runs the training job again.",
    "vs": "Model weights, also called parameters, are learned from the data. Hyperparameters are set by people or by a tuning job before training starts.",
    "test": "Tune hyperparameters on the validation set, never the test set. A loss that swings wildly points first to a learning rate that is too high.",
    "see": [
      "learning-rate",
      "model-weights",
      "data-splits",
      "sagemaker-training-job"
    ],
    "topics": [
      "aiml"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:hyperparameter"
    ]
  },
  {
    "id": "model-weights",
    "term": "Model weights",
    "topic": "aiml",
    "match": [
      "model weights"
    ],
    "short": "The numbers a model learns during training, also called parameters; together they are the trained model that gets saved and deployed.",
    "more": "Training adjusts the weights step by step to reduce the loss. A large language model has billions of them. In SageMaker AI, the saved weights end up in `model.tar.gz` in S3.",
    "ex": "A training job ends and SageMaker AI uploads `model.tar.gz` with the learned weights. An endpoint later loads that file to serve predictions.",
    "vs": "Hyperparameters are chosen before training; weights are learned from the data. An embedding is a vector for one input, not a copy of the weights.",
    "test": "Weights are learned from the training set. The validation set tunes hyperparameters; it does not train the weights.",
    "see": [
      "hyperparameter",
      "model-artifact",
      "ml-loss"
    ],
    "topics": [
      "aiml"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:model-weights"
    ]
  },
  {
    "id": "learning-rate",
    "term": "Learning rate",
    "full": "Training hyperparameter",
    "topic": "aiml",
    "match": [
      "learning rate"
    ],
    "short": "A hyperparameter that sets how big a step the model takes each time it updates its weights to reduce the loss.",
    "more": "Too high, and each update overshoots, so the loss jumps around or grows. Too low, and training creeps along and may end before the model is good. In boosted trees it is the share of each new tree's output that is added: `eta` in XGBoost (default 0.3), `learning_rate` in scikit-learn (default 0.1). A smaller value needs more trees.",
    "ex": "Training loss goes 0.9, 0.4, 1.3, 0.6, 2.0 and never settles. Lowering the learning rate tenfold makes it fall smoothly.",
    "test": "Loss that oscillates or diverges means the learning rate is too high. Very slow progress means it is too low. Batch size or the number of validation rows is rarely the first suspect.",
    "see": [
      "hyperparameter",
      "ml-loss",
      "model-weights"
    ],
    "topics": [
      "aiml"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:learning-rate"
    ]
  },
  {
    "id": "ml-loss",
    "term": "Loss",
    "full": "Training and validation error",
    "topic": "aiml",
    "local": true,
    "match": [
      "training loss",
      "training error",
      "validation error",
      "loss function"
    ],
    "short": "A number that measures how wrong a model's predictions are; training adjusts the weights to make it as small as possible.",
    "more": "Training loss is measured on the data the model learns from. Validation error is measured on held-out data and shows how well the model generalizes. Plotted over epochs, the two curves reveal overfitting.",
    "ex": "Training error keeps falling, but validation error stops falling at epoch 12 and rises after it. From epoch 12 on, the model is overfitting.",
    "vs": "Accuracy, precision and recall describe results in terms people read. Loss is the number the training algorithm actually minimizes.",
    "test": "Both errors high: underfitting. Training error low and validation error rising: overfitting. Loss jumping up and down: learning rate too high.",
    "see": [
      "overfitting",
      "underfitting",
      "learning-rate",
      "ml-epoch"
    ],
    "topics": [
      "aiml"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:ml-loss"
    ]
  },
  {
    "id": "ml-batch-size",
    "term": "Batch size",
    "full": "Training hyperparameter",
    "topic": "aiml",
    "local": true,
    "match": [
      "batch size"
    ],
    "short": "The number of training examples the model processes before it updates its weights once.",
    "more": "Larger batches need more GPU memory and give fewer, smoother updates per epoch. Common values are powers of two, such as 32 or 256.",
    "ex": "With 10,000 training rows and a batch size of 32, one epoch is about 313 weight updates.",
    "test": "A batch size of 32 is ordinary and does not make loss swing wildly; a learning rate that is too high does. A batch too large for the GPU fails with an out-of-memory error.",
    "see": [
      "hyperparameter",
      "ml-epoch",
      "learning-rate"
    ],
    "topics": [
      "aiml"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:ml-batch-size"
    ]
  },
  {
    "id": "ml-epoch",
    "term": "Epoch",
    "full": "Machine learning training",
    "topic": "aiml",
    "local": true,
    "match": [
      "epoch"
    ],
    "short": "One complete pass of the training algorithm over the whole training set.",
    "more": "Training usually runs many epochs. Each one lowers the training error a little more, but past some point the validation error starts to rise.",
    "ex": "A training job runs 50 epochs. Validation error is lowest at epoch 18, so epochs 19 to 50 only made the model overfit.",
    "test": "More epochs can help an underfit model and hurt an overfit one. They do nothing for hallucination, throttling or permission errors.",
    "see": [
      "ml-batch-size",
      "early-stopping",
      "overfitting"
    ],
    "topics": [
      "aiml"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:ml-epoch"
    ]
  },
  {
    "id": "ml-accuracy",
    "term": "Accuracy",
    "full": "Classification metric",
    "topic": "aiml",
    "local": true,
    "match": [
      "accuracy"
    ],
    "short": "The share of all predictions that are correct: (TP + TN) divided by all predictions.",
    "more": "It works when classes are roughly balanced. When one class is rare, a model can score high accuracy by always predicting the common class.",
    "ex": "1% of payments are fraud. A model that always says not fraud is 99% accurate and catches no fraud at all.",
    "vs": "Precision and recall focus on the positive class, so they expose a model that ignores rare cases. F1 combines the two.",
    "test": "High accuracy on imbalanced classes can be worthless. For rare events such as fraud, check recall, precision or F1 instead.",
    "see": [
      "ml-precision",
      "ml-recall",
      "class-imbalance",
      "confusion-matrix"
    ],
    "topics": [
      "aiml"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:ml-accuracy"
    ]
  },
  {
    "id": "ml-precision",
    "term": "Precision",
    "full": "Classification metric",
    "topic": "aiml",
    "local": true,
    "match": [
      "precision"
    ],
    "short": "Of everything the model flagged as positive, the share that really was positive: TP / (TP + FP).",
    "more": "High precision means few false alarms. It ignores the positives the model missed, so a model that flags only its single surest case can have perfect precision.",
    "ex": "A fraud model flags 100 payments and 80 are really fraud: precision is 80%. The other 20 were false alarms that blocked real customers.",
    "vs": "Recall asks how many of the real positives were caught. Raising one usually lowers the other.",
    "test": "Precision asks how many alarms were real. Favor it when false alarms are costly, such as blocking a good customer's card or sending real email to spam.",
    "see": [
      "ml-recall",
      "confusion-matrix",
      "f1-score"
    ],
    "topics": [
      "aiml"
    ],
    "roles": [
      "support",
      "analyst"
    ],
    "imp": {
      "analyst": "less"
    },
    "from": [
      "aws-support-prep:ml-precision"
    ]
  },
  {
    "id": "ml-recall",
    "term": "Recall",
    "full": "Classification metric",
    "topic": "aiml",
    "local": true,
    "match": [
      "recall"
    ],
    "short": "Of all the real positives, the share the model caught: TP / (TP + FN).",
    "more": "High recall means few missed cases. A model that flags everything has perfect recall and terrible precision, so read recall together with precision.",
    "ex": "There were 50 fraud cases and the model flagged 40 of them: recall is 80%. The 10 it missed are false negatives.",
    "vs": "Precision asks how many alarms were real. Recall asks how many real cases were caught.",
    "test": "When missing a case is worse than a false alarm, as with fraud or disease screening, favor recall. A missed fraud case is a false negative.",
    "see": [
      "ml-precision",
      "confusion-matrix",
      "f1-score",
      "class-imbalance"
    ],
    "topics": [
      "aiml"
    ],
    "roles": [
      "support",
      "analyst"
    ],
    "imp": {
      "analyst": "less"
    },
    "from": [
      "aws-support-prep:ml-recall"
    ]
  },
  {
    "id": "f1-score",
    "term": "F1 score",
    "full": "Classification metric",
    "topic": "aiml",
    "local": true,
    "match": [
      "F1",
      "F1 score"
    ],
    "short": "One score that balances precision (P) and recall (R): their harmonic mean, 2PR / (P + R).",
    "more": "It is high only when both are high. That makes it a better summary than accuracy when one class is rare.",
    "ex": "Precision 0.9 with recall 0.1 gives an F1 of only 0.18. A simple average would show 0.5 and hide the missed cases.",
    "test": "With imbalanced classes, report precision, recall or F1, not accuracy. F1 suits cases where false alarms and missed cases both matter.",
    "see": [
      "ml-precision",
      "ml-recall",
      "ml-accuracy",
      "class-imbalance"
    ],
    "topics": [
      "aiml"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:f1-score"
    ]
  },
  {
    "id": "confusion-matrix",
    "term": "Confusion matrix",
    "full": "TP, FP, FN and TN counts",
    "topic": "aiml",
    "local": true,
    "match": [
      "confusion matrix",
      "TP",
      "FP",
      "FN",
      "true positive",
      "false positive",
      "false negative",
      "true negative",
      "false alarm"
    ],
    "short": "A table that sorts a classifier's results into four counts: true positives (TP), false positives (FP), false negatives (FN) and true negatives (TN).",
    "more": "True or false says whether the prediction was right; positive or negative says what the model predicted. A false positive is a false alarm; a false negative is a missed case.",
    "ex": "For a fraud model: TP is fraud it flagged, FP is a good payment it flagged, FN is fraud it missed, and TN is a good payment it let through.",
    "test": "Precision = TP / (TP + FP), the predicted-positive column. Recall = TP / (TP + FN), the actual-positive row. Missed fraud is an FN; blocking a good customer is an FP.",
    "see": [
      "ml-precision",
      "ml-recall",
      "ml-accuracy"
    ],
    "topics": [
      "aiml"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:confusion-matrix"
    ]
  },
  {
    "id": "class-imbalance",
    "term": "Class imbalance",
    "topic": "aiml",
    "match": [
      "class imbalance",
      "imbalanced class",
      "class balance"
    ],
    "short": "A data set in which one class is much rarer than the other, such as 1 fraud case in every 100 payments.",
    "more": "A model can ignore the rare class and still look good on accuracy. Fixes include better metrics, resampling (more copies of rare rows or fewer common ones) and class weights in training. In XGBoost the weight is `scale_pos_weight`. Reweighting can help the ranking, but the scores are then no longer true probabilities.",
    "ex": "1% of rows are positive. A model that always predicts negative scores 99% accuracy and 0% recall: it catches nothing.",
    "test": "Imbalanced classes make accuracy misleading. Judge the model by recall, precision or F1 on the rare class.",
    "see": [
      "ml-accuracy",
      "ml-recall",
      "f1-score",
      "scale-pos-weight"
    ],
    "topics": [
      "aiml"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:class-imbalance"
    ]
  },
  {
    "id": "ml-inference",
    "term": "Inference",
    "full": "Using a trained model",
    "topic": "aiml",
    "local": true,
    "match": [
      "inference"
    ],
    "short": "Using a trained model to make predictions on new data, as opposed to training it.",
    "more": "SageMaker AI offers four ways: a real-time endpoint for low latency, serverless inference for occasional traffic, asynchronous inference for large or slow requests, and batch transform for whole data sets.",
    "ex": "A web shop sends one card payment to a fraud model and gets a score back in milliseconds. That call is one inference request.",
    "vs": "Training builds the model from labeled data, usually as a job that ends. Inference runs the finished model, often all day, and costs depend on traffic.",
    "test": "Pick the option by traffic. Steady and latency-sensitive: real-time endpoint. Intermittent: serverless. Large payloads or long processing: asynchronous. Whole data set, nobody waiting: batch transform.",
    "see": [
      "real-time-endpoint",
      "serverless-inference",
      "asynchronous-inference",
      "batch-transform"
    ],
    "topics": [
      "aiml"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:ml-inference"
    ]
  },
  {
    "id": "sagemaker-ai",
    "term": "SageMaker AI",
    "full": "Amazon SageMaker AI",
    "topic": "aiml",
    "match": [
      "SageMaker",
      "SageMaker AI",
      "Amazon SageMaker AI"
    ],
    "short": "The AWS service for building, training and deploying your own machine learning models on managed instances that you choose.",
    "more": "It runs training jobs, hosts models on endpoints and runs batch transform jobs, each inside a Docker container. It was renamed from Amazon SageMaker in December 2024; APIs and CLI commands still say `sagemaker`.",
    "ex": "A customer trains a fraud model with a SageMaker AI training job, then deploys the resulting `model.tar.gz` to a real-time endpoint that the app calls.",
    "vs": "Amazon Bedrock gives API access to ready-made foundation models with no instances to manage. SageMaker AI is for training and hosting models you control.",
    "test": "Your own model and your choice of instances: SageMaker AI. Ready-made generative models through an API: Bedrock. SageMaker AI failures usually trace to the execution role, a quota, or errors in CloudWatch Logs.",
    "see": [
      "sagemaker-training-job",
      "real-time-endpoint",
      "amazon-bedrock",
      "sagemaker-execution-role"
    ],
    "topics": [
      "aiml"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:sagemaker-ai"
    ]
  },
  {
    "id": "sagemaker-training-job",
    "term": "Training job",
    "full": "SageMaker AI",
    "topic": "aiml",
    "local": true,
    "match": [
      "training job",
      "DescribeTrainingJob",
      "FailureReason"
    ],
    "short": "A SageMaker AI run that starts instances, loads data from S3, runs your training container, saves the model to S3, and then shuts the instances down.",
    "more": "You give it a container image, input and output S3 paths, an instance type and count, and an execution role. `DescribeTrainingJob` shows the status, such as `InProgress`, `Completed` or `Failed`, and on failure a short `FailureReason`.",
    "ex": "A job shows `Failed`. Its `FailureReason` points to an S3 permission problem, and the job's stream in `/aws/sagemaker/TrainingJobs` shows the full error from the training code.",
    "test": "Failed training job: read `FailureReason`, then the container logs in CloudWatch Logs. S3 AccessDenied points to the execution role or the KMS key policy; `ResourceLimitExceeded` points to a quota.",
    "see": [
      "sagemaker-execution-role",
      "sagemaker-log-groups",
      "model-artifact",
      "sagemaker-resource-limit-exceeded"
    ],
    "topics": [
      "aiml"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:sagemaker-training-job"
    ]
  },
  {
    "id": "sagemaker-container",
    "term": "SageMaker container",
    "full": "Docker image for training or inference",
    "topic": "aiml",
    "local": true,
    "match": [
      "training container",
      "inference container",
      "custom container",
      "Docker image"
    ],
    "short": "A Docker image holding code and its libraries; SageMaker AI runs your training and inference code from such images, stored in Amazon ECR, the AWS container registry.",
    "more": "AWS offers prebuilt images for common frameworks. A custom container is one you build, and it must follow the SageMaker AI contract: training writes the model to `/opt/ml/model`; inference answers `/ping` and `/invocations` on port 8080.",
    "ex": "A custom inference container works on a laptop, but the endpoint fails its health check: the web server listens on port 5000 instead of 8080.",
    "vs": "The image holds code. The trained model, `model.tar.gz`, stays in S3, and SageMaker AI copies it into the container at `/opt/ml/model` when an endpoint starts.",
    "test": "Custom container failures are usually contract failures: wrong port, no answer on `/ping`, or a crash at start. The container's output is in CloudWatch Logs under `/aws/sagemaker/`.",
    "see": [
      "sagemaker-ping",
      "model-artifact",
      "sagemaker-log-groups",
      "port"
    ],
    "topics": [
      "aiml"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:sagemaker-container"
    ]
  },
  {
    "id": "sagemaker-execution-role",
    "term": "Execution role",
    "full": "SageMaker AI",
    "topic": "aiml",
    "local": true,
    "match": [
      "execution role",
      "AmazonSageMakerFullAccess"
    ],
    "short": "The IAM role a service assumes to act for you; a SageMaker AI job or endpoint uses it to read S3 data, pull images, write logs and use KMS keys.",
    "more": "The role must trust `sagemaker.amazonaws.com`, and whoever starts the job needs `iam:PassRole` for it. The managed policy `AmazonSageMakerFullAccess` reaches only S3 buckets and objects whose names include sagemaker (or aws-glue).",
    "ex": "A training job fails at start with an S3 `AccessDenied` error. The execution role lacks `s3:GetObject` on the input prefix, or the KMS key policy does not let the role decrypt the data.",
    "vs": "The caller's own IAM permissions let them create the job. The execution role is what the running job uses to reach S3, ECR and KMS.",
    "test": "SageMaker AI S3 `AccessDenied`: check the execution role's access to that bucket and prefix, then the KMS key policy. `AmazonSageMakerFullAccess` alone covers only buckets or objects with sagemaker or aws-glue in the name.",
    "see": [
      "iam-role",
      "iam-policy",
      "kms",
      "s3"
    ],
    "topics": [
      "aiml"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:sagemaker-execution-role"
    ]
  },
  {
    "id": "model-artifact",
    "term": "Model artifact (model.tar.gz)",
    "full": "SageMaker AI training output",
    "topic": "aiml",
    "local": true,
    "match": [
      "model artifact",
      "model.tar.gz",
      "/opt/ml/model",
      "CompressionType",
      "OutputDataConfig"
    ],
    "short": "The trained model files a SageMaker AI training job saves, packed by default into one `model.tar.gz` archive in your S3 output path.",
    "more": "Training code writes its files to `/opt/ml/model`. When the job ends, SageMaker AI compresses them into `model.tar.gz` and uploads it to the S3 path in `OutputDataConfig`. Setting `CompressionType` to `NONE` skips the compression.",
    "ex": "`DescribeTrainingJob` shows the archive's location in `ModelArtifacts`, such as `s3://bucket/output/job-name/output/model.tar.gz`. A deployment points the model's `ModelDataUrl` at that file.",
    "vs": "The Docker image holds the code that runs the model; `model.tar.gz` holds the learned weights. A deployment needs both.",
    "test": "An endpoint that cannot load its model: check that the model's S3 path is right and that the execution role can read it, and decrypt it if a KMS key protects it.",
    "see": [
      "model-weights",
      "sagemaker-training-job",
      "sagemaker-container",
      "s3"
    ],
    "topics": [
      "aiml"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:model-artifact"
    ]
  },
  {
    "id": "sagemaker-log-groups",
    "term": "SageMaker log groups",
    "full": "CloudWatch Logs",
    "topic": "aiml",
    "local": true,
    "match": [
      "log group",
      "/aws/sagemaker/TrainingJobs",
      "/aws/sagemaker/Endpoints"
    ],
    "short": "A log group is a named set of log streams in CloudWatch Logs; SageMaker AI sends container output to fixed groups such as `/aws/sagemaker/TrainingJobs`.",
    "more": "Training jobs log to `/aws/sagemaker/TrainingJobs`, one stream per job instance. Each endpoint gets its own group, `/aws/sagemaker/Endpoints/` plus the endpoint name, with a stream per variant and instance. Batch transform jobs use `/aws/sagemaker/TransformJobs`.",
    "ex": "An endpoint fails its health check. The stream under `/aws/sagemaker/Endpoints/fraud-prod` shows a Python import error at start, so the container never answered `/ping`.",
    "vs": "CloudTrail records API calls, such as who called `CreateEndpoint` and when. The container's own errors appear only in CloudWatch Logs.",
    "test": "SageMaker AI job or endpoint failing: read its CloudWatch Logs group, plus the `FailureReason` from the describe call. CloudTrail, S3 access logs and AWS Config do not hold container output.",
    "see": [
      "cloudwatch",
      "cloudtrail",
      "sagemaker-training-job",
      "sagemaker-ping"
    ],
    "topics": [
      "aiml"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:sagemaker-log-groups"
    ]
  },
  {
    "id": "sagemaker-resource-limit-exceeded",
    "term": "ResourceLimitExceeded",
    "full": "SageMaker AI quota error",
    "topic": "aiml",
    "local": true,
    "match": [
      "ResourceLimitExceeded",
      "ml.g5.xlarge"
    ],
    "short": "The SageMaker AI error for a request that would exceed an account quota, most often the number of instances of one type for one use.",
    "more": "Quotas are per account, Region, instance type and use, with names such as `ml.g5.xlarge for endpoint usage` or `for training job usage`. The `ml.` prefix marks SageMaker AI instance types; g5 types have GPUs. New accounts can have a quota of 0 for some types.",
    "ex": "Creating an endpoint fails with `ResourceLimitExceeded` for `ml.g5.xlarge for endpoint usage`. The customer requests an increase in the Service Quotas console, or deploys on a type that has quota.",
    "vs": "Bedrock `ThrottlingException` (429) is a rate quota hit while calling a model. `ResourceLimitExceeded` is a count quota hit while creating SageMaker AI resources.",
    "test": "`ResourceLimitExceeded` is a quota problem, not permissions: request an increase in Service Quotas for that exact instance type and use, or pick another type.",
    "see": [
      "service-quota",
      "real-time-endpoint",
      "sagemaker-training-job"
    ],
    "topics": [
      "aiml"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:sagemaker-resource-limit-exceeded"
    ]
  },
  {
    "id": "real-time-endpoint",
    "term": "Real-time endpoint",
    "full": "SageMaker AI",
    "topic": "aiml",
    "match": [
      "real-time endpoint"
    ],
    "short": "A SageMaker AI endpoint that keeps instances running to answer each prediction request within milliseconds to seconds.",
    "more": "Apps call it with `InvokeEndpoint`. It runs the instance type and count you choose, bills while it is up even without traffic, and scales by adding instances. Each request must finish within 60 seconds.",
    "ex": "A checkout page sends each card payment to a real-time endpoint and gets a fraud score back in under 100 ms before approving the order.",
    "vs": "Serverless inference scales to zero for occasional traffic but has cold starts. Asynchronous inference queues long or large requests. Batch transform needs no endpoint at all.",
    "test": "Low latency and steady traffic: real-time endpoint. Errors under load with CPU maxed: auto scaling or larger instances. Stuck in `Creating` and then `Failed`: check the container's `/ping` answer and the endpoint log group.",
    "see": [
      "ml-inference",
      "endpoint-auto-scaling",
      "sagemaker-ping",
      "serverless-inference"
    ],
    "topics": [
      "aiml"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:real-time-endpoint"
    ]
  },
  {
    "id": "serverless-inference",
    "term": "Serverless inference",
    "full": "SageMaker AI",
    "topic": "aiml",
    "match": [
      "serverless inference"
    ],
    "short": "A SageMaker AI endpoint option where AWS manages and scales the compute, down to zero when idle, and bills by the compute time requests use.",
    "more": "You choose a memory size and maximum concurrency instead of an instance type. The trade-off is the cold start: the first request after an idle spell waits while compute starts. GPUs are not available.",
    "ex": "An internal tool gets a few dozen requests a day. A serverless endpoint costs almost nothing between them; the first request each morning takes a few seconds longer.",
    "vs": "A real-time endpoint keeps instances running for steady, latency-sensitive traffic. Serverless fits intermittent traffic that can accept an occasional cold start.",
    "test": "Intermittent or unpredictable traffic with idle periods: serverless inference. Steady traffic, strict latency, or a need for GPUs: real-time endpoint.",
    "see": [
      "real-time-endpoint",
      "ml-inference",
      "asynchronous-inference"
    ],
    "topics": [
      "aiml"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:serverless-inference"
    ]
  },
  {
    "id": "asynchronous-inference",
    "term": "Asynchronous inference",
    "full": "SageMaker AI",
    "topic": "aiml",
    "match": [
      "asynchronous inference"
    ],
    "short": "A SageMaker AI endpoint option that queues each request, processes it in the background and writes the result to S3, for large inputs or long processing.",
    "more": "The client uploads the input to S3 and calls `InvokeEndpointAsync`, which returns the output location at once. It suits payloads up to 1 GB and processing up to an hour, and can scale to zero when idle.",
    "ex": "Analyzing one video takes ten minutes, far beyond the 60 seconds a real-time request allows. Asynchronous inference queues the videos and writes each result to S3.",
    "vs": "Batch transform scores a whole data set as a job with no endpoint. Asynchronous inference keeps an endpoint that accepts single requests whenever they arrive.",
    "test": "Large payloads or processing longer than a real-time request allows: asynchronous inference. A whole data set on a schedule: batch transform.",
    "see": [
      "real-time-endpoint",
      "batch-transform",
      "ml-inference",
      "s3"
    ],
    "topics": [
      "aiml"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:asynchronous-inference"
    ]
  },
  {
    "id": "batch-transform",
    "term": "Batch transform",
    "full": "SageMaker AI",
    "topic": "aiml",
    "match": [
      "batch transform"
    ],
    "short": "A SageMaker AI job that runs a model over a whole data set in S3, writes the predictions back to S3, and then releases its instances.",
    "more": "No endpoint stays up, so nothing bills between runs. It fits large offline scoring, nightly or monthly, where nobody waits for a single answer. Each output file has the input file's name plus `.out`.",
    "ex": "Every night a retailer scores 50 million customer records for churn risk. A batch transform job reads the files from S3, writes the scores as `.out` files, and stops.",
    "vs": "A real-time endpoint answers one request at a time, all day, and bills while running. Batch transform is a job: it starts, scores everything and ends.",
    "test": "Whole data set and no one waiting for an immediate answer: batch transform, not an always-on endpoint.",
    "see": [
      "ml-inference",
      "real-time-endpoint",
      "asynchronous-inference",
      "s3"
    ],
    "topics": [
      "aiml"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:batch-transform"
    ]
  },
  {
    "id": "sagemaker-ping",
    "term": "/ping and /invocations",
    "full": "SageMaker AI inference container routes",
    "topic": "aiml",
    "local": true,
    "match": [
      "/ping",
      "/invocations"
    ],
    "short": "The two HTTP paths every SageMaker AI inference container must serve on port 8080: `GET /ping` for health checks and `POST /invocations` for predictions.",
    "more": "SageMaker AI starts the container with the argument `serve` and calls `/ping` again and again. Without steady HTTP 200 answers within 8 minutes of startup, the instance launch fails. A slow model load can get more time with `ContainerStartupHealthCheckTimeoutInSeconds`.",
    "ex": "An endpoint goes from `Creating` to `Failed`. Its log group shows the web server listening on port 5000, so `/ping` on port 8080 never answered.",
    "vs": "A load balancer health check probes a path and port you choose on each target. The SageMaker AI check is fixed: `GET /ping` on port 8080 inside the container.",
    "test": "Endpoint fails its health check: the container did not answer `/ping` with HTTP 200 in time. Read the endpoint log group for a crash at start, a wrong port, or a model that loads too slowly.",
    "see": [
      "health-check",
      "port",
      "sagemaker-container",
      "sagemaker-log-groups"
    ],
    "topics": [
      "aiml"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:sagemaker-ping"
    ]
  },
  {
    "id": "endpoint-auto-scaling",
    "term": "Endpoint auto scaling",
    "full": "SageMaker AI, with Application Auto Scaling",
    "topic": "aiml",
    "local": true,
    "match": [
      "Application Auto Scaling",
      "target tracking",
      "InvocationsPerInstance",
      "SageMakerVariantInvocationsPerInstance",
      "endpoint variant",
      "production variant"
    ],
    "short": "Adding or removing instances behind a SageMaker AI endpoint as load changes, configured through the Application Auto Scaling service on an endpoint variant.",
    "more": "A variant, or production variant, is one model on one instance type behind the endpoint. A target tracking policy keeps a metric near a target, most often `SageMakerVariantInvocationsPerInstance`: requests per instance per minute, shown in CloudWatch as `InvocationsPerInstance`.",
    "ex": "With a target of 70 invocations per instance per minute, traffic of 350 per minute scales the variant out to 5 instances, and back in when traffic drops.",
    "test": "Real-time endpoint errors under load with CPU at its limit: configure auto scaling on the variant, usually target tracking on invocations per instance, or use more or larger instances.",
    "see": [
      "real-time-endpoint",
      "cloudwatch",
      "sagemaker-ai"
    ],
    "topics": [
      "aiml"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:endpoint-auto-scaling"
    ]
  },
  {
    "id": "notebook-instance",
    "term": "Notebook instance",
    "full": "SageMaker AI",
    "topic": "aiml",
    "match": [
      "notebook instance"
    ],
    "short": "A managed machine learning compute instance running Jupyter, the browser-based notebook tool, used to explore data, write training code and test models.",
    "more": "It bills while it runs, like an EC2 instance, and has its own quotas, separate from training and endpoint quotas. Its logs go to `/aws/sagemaker/NotebookInstances`.",
    "ex": "A data scientist opens a notebook instance, loads a sample of S3 data, and starts a training job from a notebook cell.",
    "test": "A notebook instance is for interactive work, not for serving predictions. Nightly scoring of millions of records is batch transform; low-latency requests need an endpoint.",
    "see": [
      "sagemaker-ai",
      "batch-transform",
      "real-time-endpoint",
      "ec2"
    ],
    "topics": [
      "aiml"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:notebook-instance"
    ]
  },
  {
    "id": "ground-truth",
    "term": "Ground Truth",
    "full": "Amazon SageMaker Ground Truth",
    "topic": "aiml",
    "local": true,
    "match": [
      "Ground Truth"
    ],
    "short": "A SageMaker AI service for labeling training data with human workers, such as drawing boxes around objects in images or tagging text.",
    "more": "You send data and instructions; a private team or a vendor workforce adds labels, optionally helped by automated labeling. It is no longer open to new customers, though existing customers can keep using it.",
    "ex": "A team needs 20,000 product photos tagged by category before training a classifier. A Ground Truth labeling job sends them to reviewers and collects the labels in S3.",
    "test": "Ground Truth creates labels for training data. It does not train models or make predictions, so it is never the answer for serving or scoring.",
    "see": [
      "supervised-learning",
      "sagemaker-ai"
    ],
    "topics": [
      "aiml"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:ground-truth"
    ]
  },
  {
    "id": "amazon-bedrock",
    "term": "Amazon Bedrock",
    "topic": "aiml",
    "match": [
      "Amazon Bedrock",
      "Bedrock"
    ],
    "short": "A fully managed AWS service that gives API access to foundation models from Amazon and other AI companies, with no servers or GPUs to manage.",
    "more": "Apps call the `bedrock-runtime` endpoint with `InvokeModel` or `Converse`, or with the OpenAI-compatible Chat Completions and Responses APIs and the Anthropic Messages API. A second endpoint, `bedrock-mantle` (December 2025), has the same OpenAI-compatible APIs and the Messages API, plus server-side tools, background requests, Projects and Workspaces. Guardrails, prompt routing and cross-Region inference work only on `bedrock-runtime`, which AWS recommends for most new apps, and the price per token is the same on both (checked 2026-12-23). On-demand use is billed per token. Features include Knowledge Bases for RAG, Guardrails for safety filters, and fine-tuning.",
    "ex": "A support chatbot sends each customer question to a model on Bedrock with `Converse`, adds passages from a knowledge base, and returns the answer.",
    "vs": "SageMaker AI trains and hosts your own models on instances you choose. Bedrock serves ready-made models through an API and bills by usage.",
    "test": "Bedrock errors tell you what to do: 429 `ThrottlingException`, back off and check quotas; 503, retry or use cross-Region inference; 403 `AccessDeniedException`, fix permissions; 400 `ValidationException`, fix the request.",
    "see": [
      "foundation-model",
      "invoke-model",
      "bedrock-knowledge-bases",
      "bedrock-guardrails"
    ],
    "topics": [
      "aiml"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:amazon-bedrock"
    ]
  },
  {
    "id": "foundation-model",
    "term": "Foundation model",
    "full": "Large pretrained model, such as an LLM",
    "topic": "aiml",
    "match": [
      "foundation model",
      "LLM",
      "large language model",
      "text generation model",
      "text model"
    ],
    "short": "A large model pretrained on huge amounts of general data that can handle many tasks; a large language model (LLM) is a foundation model for text.",
    "more": "You use it as is with a good prompt, give it your documents through RAG, or adapt it by fine-tuning. A text model writes its answer one token at a time, each picked from the likely next tokens.",
    "ex": "The same model on Amazon Bedrock can summarize a support case, draft a reply and classify the ticket, guided only by different prompts.",
    "vs": "A classic ML model, such as a fraud classifier, is trained for one task on your labeled data. A foundation model comes pretrained and general.",
    "test": "A foundation model does not know your private or recent facts. Supply them with RAG; use fine-tuning to change style or behavior. Confident false answers are hallucinations.",
    "see": [
      "amazon-bedrock",
      "rag",
      "fine-tuning",
      "llm-token"
    ],
    "topics": [
      "aiml"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:foundation-model"
    ]
  },
  {
    "id": "genai-prompt",
    "term": "Prompt",
    "full": "Input to a generative AI model",
    "topic": "aiml",
    "local": true,
    "match": [
      "prompt"
    ],
    "short": "The input you send to a generative AI model: instructions, examples, any added documents and the question itself.",
    "more": "Everything in the prompt counts as input tokens and must fit in the context window along with the response. In RAG, retrieved passages are added to the prompt before the model sees it.",
    "ex": "A prompt might read: You are a support agent. Answer only from the policy below. Then comes the policy text, then the customer's question.",
    "test": "Prompt too long: Bedrock returns `ValidationException`. Blocked by a guardrail: the caller gets the guardrail's blocked message, not an error. Long prompts also use up the tokens per minute quota faster.",
    "see": [
      "context-window",
      "llm-token",
      "rag",
      "bedrock-validation-exception"
    ],
    "topics": [
      "aiml"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:genai-prompt"
    ]
  },
  {
    "id": "temperature",
    "term": "Temperature",
    "full": "Inference parameter",
    "topic": "aiml",
    "local": true,
    "match": [
      "temperature"
    ],
    "short": "A setting that controls how random a model's word choices are: low gives focused, repeatable answers; high gives more varied, creative ones.",
    "more": "The model scores every possible next token. A low temperature sharpens the odds toward the most likely token; a high one flattens them, so less likely tokens get picked more often.",
    "ex": "On a model that accepts a temperature, a support bot that must quote policy exactly runs low, such as 0 to 0.2, and a slogan generator runs higher for variety. Some newer models, such as Claude models from Opus 4.7 on, take only the default, so the request leaves temperature out.",
    "vs": "Top-p cuts the candidate list to the most likely tokens whose probabilities add up to p. Temperature reshapes the odds; top-p limits the choices. On Claude models, set one or the other: a request with both returns a 400 error, even at the defaults (checked 2026-12-23).",
    "test": "Temperature controls randomness, not output length, cost, retrieval or throttling. Lowering it makes output more consistent but does not fix hallucinations caused by missing facts. Some newer models accept only the default temperature and return a 400 error for other values. Checked 2026-12-23: Claude models from Opus 4.7 on take only the default, and Claude API version 2026-10-21 returns a 400 error if temperature is sent at all. Check the model's docs before you rely on it.",
    "see": [
      "top-p",
      "llm-token",
      "hallucination",
      "structured-outputs",
      "llm-as-judge"
    ],
    "topics": [
      "aiml",
      "llm"
    ],
    "roles": [
      "support",
      "data-ai"
    ],
    "from": [
      "aws-support-prep:temperature",
      "data-ai-prep:llm-temperature"
    ],
    "also": [
      {
        "from": "data-ai-prep:llm-temperature",
        "term": "Temperature",
        "short": "A sampling parameter that controls how random the model's word choices are.",
        "more": "Higher values give more varied output; lower values stick to the most probable wording. Even at temperature 0, outputs are not fully deterministic, so identical inputs can give different outputs across calls.",
        "ex": "An extraction job checks every response against a schema, because no sampling setting guarantees identical output, and some newer models do not accept a temperature at all.",
        "vs": "Structured Outputs: temperature changes randomness, Structured Outputs enforces a format.",
        "test": "State that temperature 0 is not deterministic, so tests must tolerate variation or grade meaning, not exact text."
      }
    ],
    "imp": {
      "data-ai": "less"
    }
  },
  {
    "id": "top-p",
    "term": "Top-p",
    "full": "Inference parameter",
    "topic": "aiml",
    "match": [
      "top-p"
    ],
    "short": "A setting that limits each next-token choice to the smallest set of most likely tokens whose probabilities add up to p.",
    "more": "With top-p 0.9, the model ignores the unlikely tail that makes up the last 10% of probability. Lower values give safer, more predictable text.",
    "ex": "Next-word odds: horses 70%, zebras 20%, unicorns 10%. With top-p 0.7 only horses can be picked; with 0.9, horses or zebras.",
    "vs": "Top-k keeps a fixed number of candidates, such as the 50 most likely. Temperature changes the odds themselves instead of cutting the list.",
    "test": "Temperature and top-p both control randomness, not length, cost or factual accuracy. Lower values give more predictable output. Some newer models restrict both (checked 2026-12-23): on Claude 4.7 and later models, API version 2023-06-01 takes only a temperature of 1 and a top_p of 0.99, version 2026-10-21 takes neither, and on every current Claude model a request with both temperature and top_p returns a 400 error. Check the model's docs first.",
    "see": [
      "temperature",
      "llm-token"
    ],
    "topics": [
      "aiml"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:top-p"
    ]
  },
  {
    "id": "embedding",
    "term": "Embedding",
    "topic": "aiml",
    "local": true,
    "match": [
      "embedding",
      "embedding model",
      "embed",
      "vector",
      "embeddings",
      "cosine similarity"
    ],
    "short": "A list of numbers, called a vector, that represents the meaning of a piece of text or an image, so that similar meanings get nearby vectors.",
    "more": "An embedding model, such as Amazon Titan Text Embeddings, turns each chunk of text into a vector of fixed length, for example 1,024 numbers (Titan's default as of December 2026). The distance between two vectors measures how close their meanings are.",
    "ex": "A question about a forgotten password and an article titled Cannot sign in share no words, but their vectors are close, so semantic search finds the article.",
    "vs": "An embedding describes one input; it is not a copy of the model weights. A token is a piece of text; an embedding is a vector for meaning.",
    "test": "Embeddings power semantic search and RAG: documents and the query are embedded with the same model and compared by vector distance.",
    "see": [
      "vector-database",
      "semantic-search",
      "rag",
      "rag-chunking",
      "hybrid-search",
      "retrieval-evaluator"
    ],
    "topics": [
      "aiml",
      "llm",
      "design"
    ],
    "roles": [
      "support",
      "data-ai",
      "solutions"
    ],
    "imp": {
      "solutions": "less",
      "data-ai": "more"
    },
    "from": [
      "aws-support-prep:embedding",
      "data-ai-prep:embedding"
    ],
    "also": [
      {
        "from": "data-ai-prep:embedding",
        "term": "Embedding",
        "short": "A vector of floating-point numbers that represents text so that related texts are close together.",
        "more": "Small distance means high relatedness. Embeddings power search, clustering, recommendations, and classification. OpenAI recommends cosine similarity; its embeddings have unit length, so a dot product gives the same value, and cosine similarity and Euclidean distance rank matches in the same order. text-embedding-3-small returns 1,536 dimensions by default (as of December 2026).",
        "ex": "The chunk 'Late payment fee is $25' and the question 'How much if I pay late?' get nearby vectors even though they share few words.",
        "vs": "Keyword (BM25) matching: needs the same terms. Embeddings match meaning.",
        "test": "Say that a high cosine score is not the probability that a chunk is relevant, so retrieval still needs evaluation."
      }
    ]
  },
  {
    "id": "vector-database",
    "term": "Vector database",
    "full": "Also called a vector store",
    "topic": "aiml",
    "match": [
      "vector database",
      "vector store",
      "vector index"
    ],
    "short": "A data store that holds embeddings and quickly finds the ones nearest to a query vector, which is how RAG finds relevant passages.",
    "more": "It keeps each vector with its source text and metadata. As of December 2026, a customer-managed knowledge base in Amazon Bedrock can use Amazon OpenSearch Serverless, Amazon S3 Vectors, Aurora PostgreSQL and others as the vector store.",
    "ex": "A knowledge base holds 50,000 policy chunks as vectors. A question is embedded, and the vector store returns the five closest chunks in milliseconds.",
    "vs": "A relational database finds rows by exact values or ranges. A vector database finds items by similarity of meaning.",
    "test": "A vector database stores and searches embeddings for RAG. It is not a safety feature or a training service; Guardrails and SageMaker AI do those jobs.",
    "see": [
      "embedding",
      "semantic-search",
      "bedrock-knowledge-bases",
      "rag"
    ],
    "topics": [
      "aiml"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:vector-database"
    ]
  },
  {
    "id": "semantic-search",
    "term": "Semantic search",
    "topic": "aiml",
    "match": [
      "semantic search"
    ],
    "short": "Search by meaning instead of exact words: the query and the documents are turned into embeddings and compared by vector distance.",
    "more": "It finds a passage about refunds when the user asks about getting money back. Many systems combine it with keyword search, called hybrid search, to also catch exact names and error codes.",
    "ex": "A user searches for laptop will not turn on. Semantic search returns the article titled Device fails to power up, which a keyword search would miss.",
    "test": "Semantic search is the retrieval step in RAG. It needs an embedding model and a vector store, and it finds text by meaning, not by matching words.",
    "see": [
      "embedding",
      "vector-database",
      "rag"
    ],
    "topics": [
      "aiml"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:semantic-search"
    ]
  },
  {
    "id": "rag",
    "term": "RAG",
    "full": "Retrieval-augmented generation",
    "topic": "aiml",
    "local": true,
    "match": [
      "RAG",
      "retrieval-augmented generation",
      "retrieval augmented generation"
    ],
    "short": "A pattern that retrieves passages relevant to a question from your own documents and adds them to the prompt, so the model answers from them.",
    "more": "Ahead of time, documents are split into chunks, embedded and stored in a vector store. At question time, the query is embedded, the closest chunks are retrieved, and the model answers from them, ideally with citations.",
    "ex": "An HR chatbot must follow a leave policy that changes monthly. With Amazon Bedrock Knowledge Bases, updating the files and syncing the data source is enough; nothing is retrained.",
    "vs": "Fine-tuning changes the model itself, to shift style or behavior, and must be redone when facts change. RAG leaves the model alone and changes what it reads.",
    "test": "Facts that change often, or private documents: RAG. New behavior, tone or format: fine-tuning. RAG also reduces hallucination, because answers are grounded in retrieved text.",
    "see": [
      "fine-tuning",
      "embedding",
      "bedrock-knowledge-bases",
      "rag-chunking",
      "hybrid-search",
      "retrieval-evaluator",
      "groundedness-evaluator"
    ],
    "topics": [
      "aiml",
      "llm",
      "design"
    ],
    "roles": [
      "support",
      "data-ai",
      "solutions"
    ],
    "imp": {
      "solutions": "more",
      "data-ai": "more"
    },
    "from": [
      "aws-support-prep:rag",
      "data-ai-prep:rag"
    ],
    "also": [
      {
        "from": "data-ai-prep:rag",
        "term": "RAG",
        "short": "A pattern that retrieves relevant content at query time and passes it to the model to ground the answer.",
        "more": "Pipeline: ingest, chunk, embed, index, retrieve (often hybrid), rerank, then generate with citations. The docs of Foundry IQ (Azure AI Search) describe classic RAG (one query, your code calls the LLM) and agentic retrieval (an LLM plans subqueries over a knowledge base). Quality depends on what is retrieved.",
        "ex": "Question about wire fees: hybrid query returns 5 chunks from the fee schedule; the prompt says answer only from them and cite each source.",
        "vs": "Fine-tuning: changes the model's weights. RAG changes only what the model sees on this request.",
        "test": "Diagnose a bad answer as a retrieval failure or a generation failure before changing anything."
      }
    ]
  },
  {
    "id": "fine-tuning",
    "term": "Fine-tuning",
    "topic": "aiml",
    "local": true,
    "match": [
      "fine-tuning",
      "fine-tune",
      "fine-tuned"
    ],
    "short": "Further training of a pretrained model on your own labeled examples, which changes its weights so it learns a task, style or format.",
    "more": "On Amazon Bedrock you provide training data in S3 and get a custom model. Training is billed by tokens processed and epochs, so repeating it every time facts change is slow and expensive.",
    "ex": "A company fine-tunes a model on 5,000 past support replies so drafts match its tone and format. Policy facts still come from RAG.",
    "vs": "RAG adds current facts to each prompt without changing the model. Fine-tuning changes behavior but bakes in facts that go stale.",
    "test": "Weekly-changing documents: RAG, not weekly fine-tuning. Fine-tuning fits a consistent style, format or specialized task.",
    "see": [
      "rag",
      "foundation-model",
      "model-weights",
      "supervised-learning",
      "foundry-deployment-type",
      "llm-as-judge"
    ],
    "topics": [
      "aiml",
      "llm"
    ],
    "roles": [
      "support",
      "data-ai"
    ],
    "from": [
      "aws-support-prep:fine-tuning",
      "data-ai-prep:fine-tuning"
    ],
    "also": [
      {
        "from": "data-ai-prep:fine-tuning",
        "term": "Fine-tuning",
        "short": "Further training of a pretrained model on task-specific data, which changes its weights.",
        "more": "Microsoft Foundry calls this training: Managed Training supports SFT, DPO, and RFT depending on the model. It helps with format, tone, tool use, and specializing a smaller model. Foundry docs state it does not replace retrieval for current information or application-level safety controls.",
        "ex": "Fine-tune a small model on 2,000 labeled support transcripts to produce a fixed summary format; keep current rates in a search index.",
        "vs": "RAG: supplies fresh facts at query time without changing the model. Prompting: cheapest, try it first.",
        "test": "Choose RAG for changing facts and fine-tuning for consistent behavior or format."
      }
    ],
    "imp": {
      "data-ai": "more"
    }
  },
  {
    "id": "hallucination",
    "term": "Hallucination",
    "topic": "aiml",
    "match": [
      "hallucination",
      "hallucinations",
      "hallucinate"
    ],
    "short": "Output from a generative model that sounds fluent and confident but is false or not supported by any source.",
    "more": "The model predicts likely text; it does not look facts up. Gaps in its knowledge and vague prompts make hallucination more likely. For temperature, studies disagree. A low one makes answers more repeatable, not more true.",
    "ex": "Asked about a refund policy it never saw, a chatbot invents a 90-day window. With RAG it quotes the real 30-day rule and cites the document.",
    "vs": "Overfitting is a training problem seen on data sets. Drift is quality loss as live data changes. Hallucination is invented content in an answer.",
    "test": "Reduce hallucination by grounding answers in retrieved sources (RAG), asking for citations, and Bedrock Guardrails contextual grounding checks. More epochs, retries or restarts do not help.",
    "see": [
      "grounding",
      "rag",
      "bedrock-guardrails",
      "temperature",
      "groundedness-evaluator",
      "retrieval-evaluator"
    ],
    "topics": [
      "aiml",
      "llm",
      "evals"
    ],
    "roles": [
      "support",
      "data-ai",
      "solutions"
    ],
    "from": [
      "aws-support-prep:hallucination",
      "data-ai-prep:llm-hallucination"
    ],
    "also": [
      {
        "from": "data-ai-prep:llm-hallucination",
        "term": "Hallucination",
        "short": "Output that is factually wrong or not supported by the given context, stated with confidence.",
        "more": "Documented mitigations include letting the model say it does not know, asking for direct quotes from long documents first, requiring a citation for each claim and retracting unsupported ones, and restricting answers to the provided documents. These reduce hallucinations but do not remove them.",
        "ex": "Prompt rule: answer only from the documents; if they do not contain the answer, say you do not have that information.",
        "vs": "A retrieval miss: the right document was never found. A hallucination can happen even when the right context was retrieved.",
        "test": "Name two mitigations and say you measure it with a groundedness evaluator."
      }
    ],
    "imp": {
      "data-ai": "more"
    }
  },
  {
    "id": "grounding",
    "term": "Grounding",
    "topic": "aiml",
    "local": true,
    "match": [
      "grounding",
      "contextual grounding check",
      "grounding check"
    ],
    "short": "Making a model answer only from supplied sources, such as retrieved documents, and checking that each answer is supported by them.",
    "more": "Bedrock Guardrails contextual grounding checks score each response for grounding (supported by the source) and relevance (answers the question) and block responses below your threshold. The check needs the source, the query and the response.",
    "ex": "A RAG bot answers from a policy chunk but adds a refund amount the chunk never mentions. The grounding check scores the answer low and blocks it.",
    "test": "Grounding is the standard fix for hallucination. The contextual grounding check runs on model responses, not on prompts, and needs a source to compare against.",
    "see": [
      "hallucination",
      "rag",
      "bedrock-guardrails"
    ],
    "topics": [
      "aiml"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:grounding"
    ]
  },
  {
    "id": "bedrock-guardrails",
    "term": "Amazon Bedrock Guardrails",
    "topic": "aiml",
    "local": true,
    "match": [
      "Amazon Bedrock Guardrails",
      "Bedrock Guardrails",
      "content filter",
      "denied topic",
      "word filter",
      "sensitive information filter",
      "Automated Reasoning check"
    ],
    "short": "Configurable safety rules that Amazon Bedrock applies to prompts and model responses, blocking or masking content that breaks your policies.",
    "more": "Policies include content filters (hate, insults, sexual, violence, misconduct, prompt attacks), denied topics, word filters, sensitive information filters that block or mask personal data, contextual grounding checks, and Automated Reasoning checks against rules taken from a policy document.",
    "ex": "A bank's assistant has a denied topic for investment advice and a filter that masks account numbers. A user asks which stock to buy and gets the configured blocked message.",
    "vs": "IAM decides who may call a model; Guardrails decide what may go in and come out. A blocked response is a guardrail action, not an `AccessDeniedException`.",
    "test": "Guardrails filter content. They do not train models, lower prices or store vectors. For hallucination, the relevant guardrail is the contextual grounding check.",
    "see": [
      "grounding",
      "amazon-bedrock",
      "hallucination",
      "iam-policy"
    ],
    "topics": [
      "aiml"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:bedrock-guardrails"
    ]
  },
  {
    "id": "bedrock-knowledge-bases",
    "term": "Amazon Bedrock Knowledge Bases",
    "topic": "aiml",
    "local": true,
    "match": [
      "Amazon Bedrock Knowledge Base",
      "Bedrock Knowledge Base",
      "Knowledge Base"
    ],
    "short": "An Amazon Bedrock feature that builds RAG for you: it splits your documents, embeds them, stores the vectors and finds the relevant passages. There are two kinds: managed, which AWS recommends, and customer-managed.",
    "more": "In a managed one, Bedrock runs everything, including the vector store and the reranking. It has connectors, for example to SharePoint, Confluence and Google Drive, and can filter by the permissions of each document. In a customer-managed one, you run the vector store, and the documents come from S3 or your own source. After documents change, you sync the data source. `Retrieve` returns matching chunks in both kinds. `RetrieveAndGenerate` also writes an answer that cites its sources, but only in a customer-managed one.",
    "ex": "An insurer points a customer-managed knowledge base at its policy PDFs in S3. Its chatbot calls `RetrieveAndGenerate` and answers with citations to the source files.",
    "test": "Answers must follow documents that change: a knowledge base (RAG), not repeated fine-tuning. Stale answers after a document update: check that the data source was synced.",
    "see": [
      "rag",
      "rag-chunking",
      "vector-database",
      "embedding"
    ],
    "topics": [
      "aiml"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:bedrock-knowledge-bases"
    ]
  },
  {
    "id": "invoke-model",
    "term": "InvokeModel",
    "full": "Amazon Bedrock runtime API",
    "topic": "aiml",
    "match": [
      "InvokeModel",
      "bedrock:InvokeModel"
    ],
    "short": "The Amazon Bedrock runtime API call that sends one request to a model and returns its response, with the body in that model's own JSON format.",
    "more": "The IAM action `bedrock:InvokeModel` on the model or inference profile is required, and it also covers `Converse`. `InvokeModelWithResponseStream` returns the answer in pieces as it is generated.",
    "ex": "An app calls `InvokeModel` with `modelId` set to a model ID or an inference profile ID and a JSON body holding the prompt. The response holds the generated text.",
    "vs": "`Converse` uses one request format for every model that supports messages. `InvokeModel` uses each model's own format, so the body changes when you switch models.",
    "test": "`InvokeModel` errors: 403 `AccessDeniedException` means permissions or model access; 429 `ThrottlingException` means quota; 400 `ValidationException` means a bad request, such as input over the context window.",
    "see": [
      "amazon-bedrock",
      "bedrock-access-denied",
      "bedrock-throttling-exception",
      "bedrock-validation-exception"
    ],
    "topics": [
      "aiml"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:invoke-model"
    ]
  },
  {
    "id": "bedrock-model-access",
    "term": "Model access",
    "full": "Amazon Bedrock",
    "topic": "aiml",
    "local": true,
    "match": [
      "model access",
      "AWS Marketplace",
      "first-use subscription"
    ],
    "short": "Whether an AWS account may use a given Bedrock model; in commercial Regions most models are enabled on first use, with no request to submit.",
    "more": "The first call to a third-party model sold through AWS Marketplace starts a subscription in the background. That needs `aws-marketplace:Subscribe` permission and a valid payment method, and can take up to 15 minutes (as of December 2026). Anthropic models older than Claude Opus 4.7 also need a one-time use case form, except when called through the `bedrock-mantle` endpoint.",
    "ex": "A new account's calls to a third-party model may work for a few minutes, then return `AccessDeniedException`. The caller's role lacks the AWS Marketplace subscribe permissions, so the background subscription failed.",
    "test": "`AccessDeniedException` although IAM allows the call: check for a service control policy (SCP) or permissions boundary that blocks the model, and that the first-use AWS Marketplace subscription succeeded.",
    "see": [
      "bedrock-access-denied",
      "invoke-model",
      "iam-policy"
    ],
    "topics": [
      "aiml"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:bedrock-model-access"
    ]
  },
  {
    "id": "bedrock-token-quotas",
    "term": "Tokens per minute (TPM)",
    "full": "Amazon Bedrock quota",
    "topic": "aiml",
    "local": true,
    "match": [
      "tokens per minute",
      "requests per minute",
      "tokens per day"
    ],
    "short": "Amazon Bedrock quotas, per account, Region and model, that cap how many tokens, and for some models how many requests, you can use per minute or per day.",
    "more": "Input and output tokens both count. When a request starts, Bedrock reserves its input tokens plus `max_tokens`. When it ends, Bedrock charges the input tokens, the cache write tokens, and the output tokens times the model's burndown rate (how many tokens of quota one output token uses). Some models, including Anthropic Claude models, count each output token as several tokens of quota, and their model cards list the rate (checked 2026-12-23). So a large `max_tokens` and long answers both use up the quota early. Cross-Region inference has separate quotas.",
    "ex": "An app sends 40 requests a minute, each with 2,000 input tokens and `max_tokens` set to 8,000. Bedrock reserves 400,000 tokens a minute and throttles if the quota is lower.",
    "test": "Exceeding tokens or requests per minute returns 429 `ThrottlingException`. Back off and retry, set `max_tokens` close to real output length, or request a quota increase.",
    "see": [
      "bedrock-throttling-exception",
      "llm-token",
      "service-quota",
      "cross-region-inference"
    ],
    "topics": [
      "aiml"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:bedrock-token-quotas"
    ]
  },
  {
    "id": "bedrock-throttling-exception",
    "term": "ThrottlingException",
    "full": "Amazon Bedrock, HTTP 429",
    "topic": "aiml",
    "local": true,
    "match": [
      "ThrottlingException"
    ],
    "short": "The Amazon Bedrock error, HTTP 429, for a request over one of your account's quotas, such as tokens per minute for that model.",
    "more": "The message reads \"The request was denied due to exceeding the account quotas for Amazon Bedrock.\" It reflects your own usage, unlike a 503, which means AWS lacks capacity at that moment.",
    "ex": "At peak hours a chatbot's calls start failing with 429. Retries with exponential backoff and jitter spread out the bursts; steady growth needs a quota increase or reserved capacity.",
    "vs": "503 `ServiceUnavailableException` is a temporary capacity shortage: retry, or use cross-Region inference. 429 is your quota: back off, then raise the quota or buy capacity.",
    "test": "429 fixes: retry with exponential backoff and jitter, request a quota increase, or use Provisioned Throughput or the Reserved Tier for steady high traffic. Changing IAM roles or temperature does nothing.",
    "see": [
      "throttling",
      "exponential-backoff",
      "bedrock-token-quotas",
      "bedrock-provisioned-throughput"
    ],
    "topics": [
      "aiml"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:bedrock-throttling-exception"
    ]
  },
  {
    "id": "bedrock-service-unavailable",
    "term": "ServiceUnavailableException",
    "full": "Amazon Bedrock, HTTP 503",
    "topic": "aiml",
    "local": true,
    "match": [
      "ServiceUnavailable",
      "ServiceUnavailableException"
    ],
    "short": "The Amazon Bedrock error, HTTP 503, for temporary high demand or capacity limits on the AWS side, not for going over your own quota.",
    "more": "AWS states that it is not related to account quotas, which return 429 instead. Some models return a similar 529 `overloaded_error`. Both are temporary.",
    "ex": "A batch of summaries fails with 503 for a few minutes while the account is far below its quotas. Retries with backoff succeed, and a cross-Region inference profile spreads the load.",
    "vs": "429 `ThrottlingException` is your own quota and calls for backoff plus a quota increase. 503 is AWS capacity and calls for retries or other Regions.",
    "test": "503: retry with backoff and jitter, use cross-Region inference, or reserve capacity with Provisioned Throughput or the Reserved Tier for critical traffic. A quota increase does not help.",
    "see": [
      "cross-region-inference",
      "bedrock-throttling-exception",
      "exponential-backoff",
      "http-503"
    ],
    "topics": [
      "aiml"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:bedrock-service-unavailable"
    ]
  },
  {
    "id": "bedrock-access-denied",
    "term": "AccessDeniedException",
    "full": "Amazon Bedrock, HTTP 403",
    "topic": "aiml",
    "local": true,
    "match": [
      "AccessDeniedException"
    ],
    "short": "The Amazon Bedrock error, HTTP 403, when the caller is not allowed to perform the action on that model.",
    "more": "Common causes: no IAM permission for `bedrock:InvokeModel` on that model or inference profile, an explicit deny in an IAM policy or a service control policy (SCP), expired temporary credentials, or model access not set up.",
    "ex": "A Lambda function gets `AccessDeniedException` from `InvokeModel`. Its role allows a different model ID from the one the code calls.",
    "vs": "`ValidationException` (400) means the request content is wrong. 403 is about who you are and what the account may use, so changing the prompt never fixes it.",
    "test": "403 from Bedrock means permissions: check the IAM policy for `bedrock:InvokeModel` on the exact model or profile, denies in IAM policies or SCPs, and model access. A long prompt gives 400, not 403.",
    "see": [
      "iam-policy",
      "explicit-deny",
      "bedrock-model-access",
      "invoke-model"
    ],
    "topics": [
      "aiml"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:bedrock-access-denied"
    ]
  },
  {
    "id": "bedrock-validation-exception",
    "term": "ValidationException",
    "full": "Amazon Bedrock, HTTP 400",
    "topic": "aiml",
    "local": true,
    "match": [
      "ValidationException"
    ],
    "short": "The Amazon Bedrock error, HTTP 400, when the request itself is invalid: a malformed body, a wrong parameter, or input beyond a model limit.",
    "more": "The documented message is \"The input fails to satisfy the constraints specified by Amazon Bedrock.\" A prompt over the context window gives \"Input is too long for requested model\".",
    "ex": "A chatbot pastes a whole manual into the prompt and gets `ValidationException`. Retrying the same request fails the same way; shortening the input or retrieving only relevant chunks fixes it.",
    "vs": "429 and 503 are temporary and worth retrying. 400 is not: the same request fails every time until you change it.",
    "test": "`ValidationException` means fix the request and do not retry it unchanged. Check the body format for that model, parameter names and ranges, and input length against the context window.",
    "see": [
      "context-window",
      "invoke-model",
      "http-400",
      "bedrock-throttling-exception"
    ],
    "topics": [
      "aiml"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:bedrock-validation-exception"
    ]
  },
  {
    "id": "bedrock-provisioned-throughput",
    "term": "Provisioned Throughput",
    "full": "Amazon Bedrock",
    "topic": "aiml",
    "local": true,
    "match": [
      "Provisioned Throughput"
    ],
    "short": "Dedicated Amazon Bedrock capacity for one model, bought in model units at an hourly price, for steady high traffic that on-demand quotas cannot cover.",
    "more": "Each model unit gives a set number of input and output tokens per minute. You can buy it with or without a term commitment. Requests use the provisioned model's ARN as the `modelId`.",
    "ex": "A contact center runs a model at high volume all day and keeps hitting `ThrottlingException`. It buys Provisioned Throughput and sends requests to the provisioned model ARN.",
    "vs": "The Reserved Tier reserves tokens-per-minute capacity for a fixed term, billed monthly. On-demand use shares your account quota and is billed per token.",
    "test": "Steady, predictable high traffic that on-demand quotas throttle: Provisioned Throughput or the Reserved Tier. Bursty traffic: backoff with jitter and a quota increase first. Inference profiles do not support Provisioned Throughput.",
    "see": [
      "bedrock-reserved-tier",
      "bedrock-throttling-exception",
      "bedrock-token-quotas"
    ],
    "topics": [
      "aiml"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:bedrock-provisioned-throughput"
    ]
  },
  {
    "id": "bedrock-reserved-tier",
    "term": "Reserved Tier",
    "full": "Amazon Bedrock service tier",
    "topic": "aiml",
    "match": [
      "Reserved Tier"
    ],
    "short": "An Amazon Bedrock service tier that reserves tokens-per-minute capacity for a model for a fixed term, billed monthly, for steady critical workloads.",
    "more": "Input and output tokens per minute are reserved separately. Traffic above the reservation spills over to the Standard tier instead of failing. You arrange it through your AWS account team. The other tiers are Priority, Standard and Flex.",
    "ex": "A bank's assistant needs predictable latency at 9 a.m. every weekday. It reserves capacity in the Reserved Tier; traffic beyond the reservation runs at Standard tier rates.",
    "vs": "Provisioned Throughput buys model units for one model, billed by the hour. The Reserved Tier reserves tokens per minute, billed monthly, and overflows to Standard.",
    "test": "The Reserved Tier and Provisioned Throughput both serve steady high traffic that on-demand quotas throttle. For bursts, back off with jitter and request a quota increase first.",
    "see": [
      "bedrock-provisioned-throughput",
      "bedrock-throttling-exception",
      "bedrock-token-quotas"
    ],
    "topics": [
      "aiml"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:bedrock-reserved-tier"
    ]
  },
  {
    "id": "cross-region-inference",
    "term": "Cross-Region inference",
    "full": "Amazon Bedrock inference profiles",
    "topic": "aiml",
    "match": [
      "cross-Region inference",
      "cross-Region inference profile",
      "inference profile"
    ],
    "short": "An Amazon Bedrock feature that sends requests through an inference profile, which routes each one to a Region in a set that has capacity at that moment.",
    "more": "Geographic profiles, such as US or EU, keep traffic within that geography; global profiles can use any supported commercial Region. Traffic stays on the AWS network, routing costs nothing extra, and these profiles have their own quotas.",
    "ex": "An app in us-east-1 sees 503 errors at peak. Switching `modelId` to the US inference profile, whose ID starts with `us.`, lets Bedrock serve requests from other US Regions.",
    "vs": "A quota increase raises your own limit and fixes 429 errors. Cross-Region inference spreads load across Regions and mainly fixes 503 capacity errors.",
    "test": "AWS lists cross-Region inference as a fix for 503 and 529 capacity errors. Service control policies (SCPs) that restrict Regions must allow the destination Regions, or calls fail with `AccessDeniedException`.",
    "see": [
      "bedrock-service-unavailable",
      "region",
      "bedrock-token-quotas",
      "amazon-bedrock"
    ],
    "topics": [
      "aiml"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:cross-region-inference"
    ]
  },
  {
    "id": "roc-auc",
    "term": "ROC AUC",
    "full": "Area under the receiver operating characteristic curve",
    "topic": "aiml",
    "match": [
      "ROC AUC",
      "ROC curve",
      "AUC-ROC",
      "AUROC",
      "AUC"
    ],
    "short": "The area under the curve of true positive rate against false positive rate across all thresholds: the chance that the model gives a random positive case a higher score than a random negative one.",
    "more": "0.5 is a coin flip and 1.0 is a perfect ranking. The false positive rate divides false alarms by all negatives, so when negatives far outnumber positives, many false alarms still make a small rate and the curve looks strong. Saito and Rehmsmeier (PLOS ONE, 2015) found ROC plots unchanged between balanced and imbalanced data. Google's Machine Learning Crash Course says ROC AUC works well for comparing models when the classes are roughly balanced, and suggests precision-recall curves when they are not.",
    "ex": "500 fraud cases in 100,000 payments: 1,600 false alarms are a false positive rate of only 0.016, while precision is 0.20.",
    "vs": "PR AUC (average precision): built from precision and recall, and it changes with the share of positives, so it shows the false alarms that ROC AUC hides.",
    "test": "Explain why a model with ROC AUC 0.97 can still flag mostly honest cases.",
    "see": [
      "pr-auc",
      "class-imbalance",
      "confusion-matrix",
      "ml-recall"
    ],
    "topics": [
      "aiml"
    ],
    "roles": [
      "data-ai"
    ],
    "imp": {
      "data-ai": "less"
    },
    "from": [
      "data-ai-verify:roc-auc"
    ]
  },
  {
    "id": "pr-auc",
    "term": "PR AUC",
    "full": "Area under the precision-recall curve",
    "topic": "aiml",
    "match": [
      "PR AUC",
      "average precision",
      "precision-recall curve",
      "AUPRC",
      "AUC-PR"
    ],
    "short": "A one-number summary of the precision-recall curve, which plots precision against recall at every threshold. It is the usual measure when positives are rare.",
    "more": "A model that guesses at random has a flat curve at the share of positives, P / (P + N), so for fraud at 0.5 percent the baseline is 0.005, not 0.5 (Saito and Rehmsmeier, PLOS ONE, 2015). Average precision (AP), as scikit-learn computes it, weights the precision at each threshold by the gain in recall since the previous one. scikit-learn notes that this and the trapezoid area under the curve give different results, so say which one you report. It calls precision-recall a useful measure when the classes are very imbalanced.",
    "ex": "Fraud at 0.5 percent: ROC AUC 0.97 but AP 0.31, because 4 of every 5 flags at the chosen threshold are honest payments.",
    "vs": "ROC AUC: does not change with the share of positives, so it can look strong while precision is poor. Accuracy: flagging nothing already scores 99.5 percent when fraud is 0.5 percent.",
    "test": "Give the baseline of the curve for your data, and say why you compare models by AP instead of ROC AUC when one class is rare.",
    "see": [
      "roc-auc",
      "ml-precision",
      "ml-recall",
      "class-imbalance"
    ],
    "topics": [
      "aiml"
    ],
    "roles": [
      "data-ai"
    ],
    "imp": {
      "data-ai": "less"
    },
    "from": [
      "data-ai-verify:pr-auc"
    ]
  }
]);

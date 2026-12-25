// Term cards for machine learning engineers: ranking, training and a model in production, primary topic Data science platforms. Fields: see demo.js.
window.GLOSSARY = (window.GLOSSARY || []).concat([
  {
    "id": "learning-to-rank",
    "term": "Learning to rank",
    "full": "",
    "topic": "dsml",
    "match": [
      "learning to rank",
      "LambdaMART"
    ],
    "short": "Training a model so that the best items of a list come first.",
    "more": "There are three ways. Pointwise predicts a score for each item on its own. Pairwise learns which of two items in the same list should stand higher. LambdaMART also learns from pairs, but gives more weight to those that matter for NDCG.",
    "ex": "A shop trains on the lists of last month: the item that somebody bought should stand above the others in the same list.",
    "vs": "Classification asks if an item fits. Ranking asks which of two items fits better.",
    "test": "If the score only sorts, the order is enough. If it's also used as a number, as in an ad auction, it must be calibrated.",
    "see": [
      "position-bias",
      "ndcg",
      "calibration"
    ],
    "topics": [
      "dsml"
    ],
    "roles": [
      "data-ai",
      "analyst"
    ],
    "from": [
      "ml-eng-2026-12-24:learning-to-rank"
    ],
    "imp": {
      "data-ai": "more",
      "analyst": "less"
    }
  },
  {
    "id": "position-bias",
    "term": "Position bias",
    "full": "",
    "topic": "dsml",
    "local": true,
    "match": [
      "position bias"
    ],
    "short": "People click what stands on top because it stands there, and not only because it fits.",
    "more": "So a log of clicks favors the old order. There are two common corrections. The place is an input of the model in training, and the same for all items when it serves. Or each click is divided by the chance that this place is seen, measured with a small random test.",
    "ex": "An item at place 3 gets 12 clicks in 100 shows. Place 3 is seen 30% as often as place 1, so that counts like 40 clicks there.",
    "vs": "Popularity bias is about items and not about places: what is shown gets clicks, and what has clicks gets shown.",
    "test": "Say how you measure it: swap two places in a small share of the lists, and compare the clicks.",
    "see": [
      "learning-to-rank",
      "negative-sampling"
    ],
    "topics": [
      "dsml"
    ],
    "roles": [
      "data-ai",
      "analyst"
    ],
    "from": [
      "ml-eng-2026-12-24:position-bias"
    ],
    "imp": {
      "data-ai": "more",
      "analyst": "less"
    }
  },
  {
    "id": "calibration",
    "term": "Calibration",
    "full": "of predicted chances",
    "topic": "dsml",
    "local": true,
    "match": [
      "calibrated",
      "probability calibration",
      "CalibratedClassifierCV"
    ],
    "short": "A model is calibrated if its chances are true: of all items with a predicted 2%, about 2% really are a yes.",
    "more": "To sort, you don't need it. For a price, a limit or a mix of several scores, you do. To check it, put the predictions into ten groups and compare the average of each group with the real share. A sigmoid or isotonic regression, fitted on rows that the model hasn't seen, repairs it.",
    "ex": "A model says 45% on average, but only 17% of the orders come back. Its order can still be right.",
    "vs": "AUC looks only at the order. Two models with the same AUC can give very different chances.",
    "test": "Balanced class weights, and a sample of the rows without a click, both make the chances too high.",
    "see": [
      "roc-auc",
      "log-loss",
      "learning-to-rank"
    ],
    "topics": [
      "dsml",
      "llm"
    ],
    "roles": [
      "data-ai",
      "analyst"
    ],
    "from": [
      "ml-eng-2026-12-24:calibration"
    ],
    "imp": {
      "data-ai": "more",
      "analyst": "less"
    }
  },
  {
    "id": "ndcg",
    "term": "NDCG",
    "full": "normalized discounted cumulative gain",
    "topic": "dsml",
    "match": [
      "NDCG"
    ],
    "short": "A number from 0 to 1 for the order of a list. A good item counts more, the higher it stands.",
    "more": "The value of each item is divided by the logarithm of its place plus one, with base 2. The sum is then divided by the sum of the best possible order. NDCG at 10 looks only at the first ten places.",
    "ex": "A list has one right item. At place 1, the NDCG is 1. At place 3, it's 0.5, because the logarithm of 4 is 2.",
    "vs": "Recall asks if the right items are in the list at all. NDCG asks where they stand.",
    "test": "Use recall for the stage that finds candidates, and NDCG for the stage that sorts them.",
    "see": [
      "recall-at-k",
      "mean-reciprocal-rank",
      "learning-to-rank"
    ],
    "topics": [
      "dsml",
      "evals"
    ],
    "roles": [
      "data-ai",
      "analyst"
    ],
    "from": [
      "ml-eng-2026-12-24:ndcg"
    ],
    "imp": {
      "data-ai": "more",
      "analyst": "less"
    }
  },
  {
    "id": "two-tower-model",
    "term": "Two-tower model",
    "full": "",
    "topic": "dsml",
    "match": [
      "two-tower model",
      "two-tower",
      "two towers",
      "user tower",
      "item tower"
    ],
    "short": "Two networks trained together: one turns the user or the question into a vector, the other the item. Their dot product says how well they fit.",
    "more": "The vectors of the items don't depend on the user, so they are computed before and wait in an index. A request needs one new vector and a search for its nearest neighbors. When new towers are trained, all item vectors are computed again, because two versions don't fit together.",
    "ex": "An app for recipes finds 300 candidates among 2 million this way. A better model then ranks these 300.",
    "vs": "A model that reads the user and the item together is more exact, but it has to run once for every pair.",
    "test": "Measure it with recall: an item that is missing among the candidates is lost for the ranking.",
    "see": [
      "negative-sampling",
      "recall-at-k",
      "matrix-factorization"
    ],
    "topics": [
      "dsml"
    ],
    "roles": [
      "data-ai",
      "analyst"
    ],
    "from": [
      "ml-eng-2026-12-24:two-tower-model"
    ],
    "imp": {
      "data-ai": "more",
      "analyst": "less"
    }
  },
  {
    "id": "negative-sampling",
    "term": "Negative sampling",
    "full": "",
    "topic": "dsml",
    "match": [
      "negative sampling",
      "hard negatives",
      "hard negative",
      "in-batch negatives"
    ],
    "short": "Choosing which \"no\" examples a model learns from, because there are far too many to use them all.",
    "more": "The other items of the same batch cost nothing. Popular items turn up too often there, so their score is corrected. Random items soon get too easy. A few hard ones, which are close but wrong, teach fine differences.",
    "ex": "In a batch of 1,000 pairs, each user has one right item. The other 999 items count as a no.",
    "vs": "Shown but not clicked is a good no for the ranking. The search before it also has to turn down millions of items that were never shown.",
    "test": "In Facebook's people search, a model with only shown and not clicked items had 55 points less recall than one with random ones.",
    "see": [
      "two-tower-model",
      "contrastive-loss"
    ],
    "topics": [
      "dsml"
    ],
    "roles": [
      "data-ai",
      "analyst"
    ],
    "from": [
      "ml-eng-2026-12-24:negative-sampling"
    ],
    "imp": {
      "data-ai": "more",
      "analyst": "less"
    }
  },
  {
    "id": "matrix-factorization",
    "term": "Matrix factorization",
    "full": "",
    "topic": "dsml",
    "match": [
      "matrix factorization"
    ],
    "short": "Learns one vector for each user and each item from a table of who used what. Their product predicts the empty cells.",
    "more": "It needs only the table and no features. So it has no vector for a new user or a new item until it learns again, and it can't use the text or the age of an item.",
    "ex": "1,000 users, 500 films and vectors of 20 numbers: 30,000 numbers stand for a table with 500,000 cells.",
    "vs": "A two-tower model reads features, so it also has a vector for something new.",
    "test": "Name it as the simple start, and say what happens with a new item.",
    "see": [
      "two-tower-model",
      "embedding"
    ],
    "topics": [
      "dsml"
    ],
    "roles": [
      "data-ai",
      "analyst"
    ],
    "from": [
      "ml-eng-2026-12-24:matrix-factorization"
    ],
    "imp": {
      "data-ai": "more",
      "analyst": "less"
    }
  },
  {
    "id": "contrastive-loss",
    "term": "Contrastive loss",
    "full": "",
    "topic": "dsml",
    "match": [
      "contrastive loss",
      "contrastive"
    ],
    "short": "A loss that pulls the vectors of a real pair together and pushes the others apart.",
    "more": "In a batch of real pairs, each element has to find its own partner among all of them. That's cross-entropy, with one class for each partner in the batch. CLIP uses it in both directions, for pictures and texts.",
    "ex": "A batch holds 1,000 pictures with their texts. For each picture, its own text should get the highest of 1,000 scores.",
    "vs": "A classifier has fixed classes. Here, the other examples of the batch are the classes, so the vectors also work for things that are new.",
    "test": "A larger batch gives each example more wrong partners to compare with.",
    "see": [
      "negative-sampling",
      "two-tower-model",
      "log-loss"
    ],
    "topics": [
      "dsml"
    ],
    "roles": [
      "data-ai",
      "analyst"
    ],
    "from": [
      "ml-eng-2026-12-24:contrastive-loss"
    ],
    "imp": {
      "data-ai": "more",
      "analyst": "less"
    }
  },
  {
    "id": "log-loss",
    "term": "Log loss",
    "full": "binary cross-entropy",
    "topic": "dsml",
    "match": [
      "log loss",
      "cross-entropy",
      "binary cross-entropy"
    ],
    "short": "The loss for a chance: minus the logarithm of the chance that the model gave to what really happened.",
    "more": "It's averaged over the rows, and it comes from asking which weights make the labels most likely. After a sigmoid, its gradient is short: prediction minus label, times the input. With several classes and a softmax, it's called cross-entropy.",
    "ex": "The label is yes. A model that says 0.9 pays 0.11. One that says 0.01 pays 4.6.",
    "vs": "Accuracy doesn't change when a weight moves a little, so a model can't learn from it. It trains with the log loss, and people read the accuracy.",
    "test": "Before training, a model with 10 classes should have a loss of about 2.3, the logarithm of 10.",
    "see": [
      "ml-loss",
      "sgd",
      "calibration"
    ],
    "topics": [
      "dsml"
    ],
    "roles": [
      "data-ai",
      "analyst"
    ],
    "from": [
      "ml-eng-2026-12-24:log-loss"
    ],
    "imp": {
      "data-ai": "more",
      "analyst": "less"
    }
  },
  {
    "id": "sgd",
    "term": "SGD",
    "full": "stochastic gradient descent",
    "topic": "dsml",
    "match": [
      "SGD",
      "stochastic gradient descent",
      "gradient descent"
    ],
    "short": "Trains a model in small steps: take a small batch, get the slope of the loss, and move each weight a little against it.",
    "more": "One step is rough, because it sees only a few rows, but it's cheap. So many rough steps beat a few exact ones. Momentum keeps a part of the last steps, which carries the model through small bumps.",
    "ex": "With 1 million rows and batches of 100, one epoch has 10,000 steps.",
    "vs": "Gradient descent on the full batch uses all rows for each step. Adam gives each weight a step size of its own.",
    "test": "With 100 times more rows in a batch, the gradient is only 10 times more exact.",
    "see": [
      "adam-optimizer",
      "learning-rate",
      "ml-batch-size"
    ],
    "topics": [
      "dsml"
    ],
    "roles": [
      "data-ai",
      "analyst"
    ],
    "from": [
      "ml-eng-2026-12-24:sgd"
    ],
    "imp": {
      "data-ai": "more",
      "analyst": "less"
    }
  },
  {
    "id": "adam-optimizer",
    "term": "Adam",
    "full": "adaptive moment estimation",
    "topic": "dsml",
    "local": true,
    "cased": true,
    "match": [
      "Adam",
      "AdamW"
    ],
    "short": "An optimizer that gives each weight its own step size, from two running averages: of the gradient, and of its square.",
    "more": "The step is the first average divided by the root of the second. Both averages start at 0, so a correction repairs the first steps. In AdamW, weight decay shrinks the weights directly and isn't part of the gradient.",
    "ex": "One weight always gets a gradient of 100, another 0.01. With SGD, their steps differ by a factor of 10,000. With Adam, they are about equal.",
    "vs": "SGD has one step size for all weights. For pictures, SGD with momentum often beat plain Adam on new data, but AdamW can keep up.",
    "test": "Adam keeps two more numbers for each weight. For a large model, that's much memory.",
    "see": [
      "sgd",
      "learning-rate",
      "fsdp"
    ],
    "topics": [
      "dsml",
      "llm"
    ],
    "roles": [
      "data-ai",
      "analyst"
    ],
    "from": [
      "ml-eng-2026-12-24:adam-optimizer"
    ],
    "imp": {
      "data-ai": "more",
      "analyst": "less"
    }
  },
  {
    "id": "feature-store",
    "term": "Feature store",
    "full": "",
    "topic": "dsml",
    "match": [
      "feature store",
      "online store",
      "offline store"
    ],
    "short": "One place for the inputs of models, with the same definition for training and for live requests.",
    "more": "The offline store keeps the history for training. The online store keeps the newest value for each user, so that a request finds it fast. A job copies the values over. Each feature says how old its value may be.",
    "ex": "Purchases in 90 days are computed each night. Training reads the value of March 3, and a request today reads the newest one.",
    "vs": "A data warehouse keeps the history too, but it isn't made for an answer within milliseconds.",
    "test": "It protects against training-serving skew. One team with one model may not need it.",
    "see": [
      "training-serving-skew",
      "ml-inference"
    ],
    "topics": [
      "dsml",
      "design"
    ],
    "roles": [
      "data-ai",
      "analyst"
    ],
    "from": [
      "ml-eng-2026-12-24:feature-store"
    ],
    "imp": {
      "data-ai": "more",
      "analyst": "less"
    }
  },
  {
    "id": "training-serving-skew",
    "term": "Training-serving skew",
    "full": "",
    "topic": "dsml",
    "match": [
      "training-serving skew",
      "training and serving skew"
    ],
    "short": "The live system gives the model other values than the training did. So it does worse, although the model itself is fine.",
    "more": "Common causes are two pieces of code for the same feature, and values that are old or missing when the request comes. The best protection is to save the features that were used live, and to train on them.",
    "ex": "The same row gets 0.31 in training and 0.12 live, because a nightly job didn't fill the online store.",
    "vs": "Drift comes with time, because the world changes. Skew from two pieces of code is there on the first day.",
    "test": "The check is simple: score the same logged requests in both places. The scores must be equal.",
    "see": [
      "feature-store",
      "drift",
      "data-leakage"
    ],
    "topics": [
      "dsml",
      "design"
    ],
    "roles": [
      "data-ai",
      "analyst"
    ],
    "from": [
      "ml-eng-2026-12-24:training-serving-skew"
    ],
    "imp": {
      "data-ai": "more",
      "analyst": "less"
    }
  },
  {
    "id": "data-parallelism",
    "term": "Data parallelism",
    "full": "DDP in PyTorch",
    "topic": "dsml",
    "local": true,
    "match": [
      "data parallelism",
      "data parallel",
      "DistributedDataParallel",
      "DDP"
    ],
    "short": "Every GPU has a full copy of the model and works on its own part of the batch. Then the gradients are averaged, so all copies stay the same.",
    "more": "Training gets faster, but no memory is saved, because every GPU still holds everything. The GPUs exchange their gradients with an operation called all-reduce. Each GPU needs its own rows, with a new order in every epoch.",
    "ex": "Eight GPUs with 32 rows each act like one batch of 256.",
    "vs": "FSDP splits the weights too, so it also helps when the model doesn't fit.",
    "test": "Ask first: is it time or memory? Data parallelism helps only with time.",
    "see": [
      "fsdp",
      "ml-batch-size",
      "sgd"
    ],
    "topics": [
      "dsml",
      "llm"
    ],
    "roles": [
      "data-ai",
      "analyst"
    ],
    "from": [
      "ml-eng-2026-12-24:data-parallelism"
    ],
    "imp": {
      "data-ai": "more",
      "analyst": "less"
    }
  },
  {
    "id": "fsdp",
    "term": "FSDP",
    "full": "fully sharded data parallel",
    "topic": "dsml",
    "match": [
      "FSDP",
      "ZeRO"
    ],
    "short": "Splits the weights, the gradients and the optimizer's values over all GPUs, for a model that doesn't fit on one.",
    "more": "The weights of a layer are collected just before they are used, so the price is traffic between the GPUs. With Adam in 32 bits, each weight needs about 16 bytes: 4 for the weight, 4 for its gradient, and 8 for Adam's two averages. The idea comes from the ZeRO paper.",
    "ex": "7 billion weights need about 112 GB. On 8 GPUs, that's 14 GB each.",
    "vs": "With DDP, every GPU holds a full copy. That needs less traffic, as long as the model fits.",
    "test": "The first version in PyTorch is deprecated. Today, you call the function fully_shard.",
    "see": [
      "data-parallelism",
      "adam-optimizer"
    ],
    "topics": [
      "dsml"
    ],
    "roles": [
      "data-ai",
      "analyst"
    ],
    "from": [
      "ml-eng-2026-12-24:fsdp"
    ],
    "imp": {
      "data-ai": "more",
      "analyst": "less"
    }
  },
  {
    "id": "one-hot-encoding",
    "term": "One-hot encoding",
    "full": "",
    "topic": "dsml",
    "match": [
      "one-hot encoding",
      "one-hot",
      "OneHotEncoder"
    ],
    "short": "Turns a text column into one column of 0 and 1 for each of its values, because most models need numbers.",
    "more": "It fits columns with a few values. With thousands, most of the new columns are almost empty. Then put the rare values together, or replace each value by the average result of its rows, without the row itself.",
    "ex": "The column size with S, M and L becomes three columns. A row with M is 0, 1, 0.",
    "vs": "Numbers such as S = 1, M = 2 and L = 3 put the values in an order. For cities, such an order means nothing.",
    "test": "Say what happens with a value that is new: with handle_unknown=\"ignore\", all its columns are 0.",
    "see": [
      "imputation",
      "data-leakage"
    ],
    "topics": [
      "dsml"
    ],
    "roles": [
      "data-ai",
      "analyst"
    ],
    "from": [
      "ml-eng-2026-12-24:one-hot-encoding"
    ],
    "imp": {
      "data-ai": "more",
      "analyst": "less"
    }
  },
  {
    "id": "imputation",
    "term": "Imputation",
    "full": "filling gaps in the data",
    "topic": "dsml",
    "match": [
      "imputation",
      "SimpleImputer"
    ],
    "short": "Fills a gap in the data with a likely value, such as the median, because many models can't work with a gap.",
    "more": "The median comes from the training rows only, or the test rows leak in. A second column that says \"was missing\" often helps the prediction. Some boosted trees take gaps as they are.",
    "ex": "10% of the prices are missing. Each gets the median price of the training rows, and a 1 in the column \"price was missing\".",
    "vs": "Leaving the row out is simpler, but it loses data. A live request with a gap still needs an answer.",
    "test": "Ask first why the value is missing. If the gap has a reason, the reason is information.",
    "see": [
      "one-hot-encoding",
      "data-splits"
    ],
    "topics": [
      "dsml"
    ],
    "roles": [
      "data-ai",
      "analyst"
    ],
    "from": [
      "ml-eng-2026-12-24:imputation"
    ],
    "imp": {
      "data-ai": "more",
      "analyst": "less"
    }
  }
]);

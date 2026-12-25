// Quiz questions for machine learning engineers: training, ranking, and a model in production. Original practice questions written from the source in s.
// None is an employer's test question. Fields: as in the other question files.
window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
    "id": "mle-01",
    "t": "dsml",
    "topics": [
      "dsml"
    ],
    "roles": [
      "data-ai",
      "analyst"
    ],
    "imp": {
      "data-ai": "more",
      "analyst": "less"
    },
    "q": "A model with 10 classes hasn't learned anything yet. With cross-entropy, its first loss is 23. What does that tell you?",
    "o": [
      "The learning rate is too high, so lower it first",
      "Nothing, because the first loss can be any number",
      "Something is off, because guessing gives about 2.3",
      "The model already knows some of the rows by heart"
    ],
    "a": [
      2
    ],
    "e": "Before training, each class should get about 1 in 10. The loss is then the logarithm of 10, about 2.3. A number ten times as large often means that the losses of a batch were added up and not averaged, or that the start values are too large.",
    "w": [
      "The model hasn't taken a step yet, so the learning rate can't matter.",
      "It can be worked out before: the logarithm of the number of classes.",
      "",
      "A model that knows rows by heart has a loss near 0."
    ],
    "s": "https://cs231n.github.io/neural-networks-3/",
    "from": [
      "ml-eng-2026-12-24:mle-01"
    ]
  },
  {
    "id": "mle-02",
    "t": "dsml",
    "topics": [
      "dsml"
    ],
    "roles": [
      "data-ai",
      "analyst"
    ],
    "imp": {
      "data-ai": "more",
      "analyst": "less"
    },
    "q": "A PyTorch model sorts pictures into 10 classes. It gets almost every training picture right, but the loss never goes below 1.46. Which line is the likely cause?",
    "o": [
      "`loss = CrossEntropyLoss()(scores, labels)`",
      "`loss = CrossEntropyLoss()(scores.softmax(1), labels)`",
      "`optimizer.zero_grad()`, which stands before `loss.backward()`",
      "`model.train()`, which stands before the training loop"
    ],
    "a": [
      1
    ],
    "e": "PyTorch's cross-entropy loss wants the raw scores and applies the softmax itself. With a second softmax before it, all scores lie between 0 and 1. Even a perfect answer then costs 1.46 with 10 classes.",
    "w": [
      "This is the right way: raw scores into the loss.",
      "",
      "That's right too. It clears the gradients of the last step.",
      "That's where it belongs. For the test, you call `model.eval()`."
    ],
    "s": "https://docs.pytorch.org/docs/stable/generated/torch.nn.CrossEntropyLoss.html",
    "from": [
      "ml-eng-2026-12-24:mle-02"
    ]
  },
  {
    "id": "mle-03",
    "t": "dsml",
    "topics": [
      "dsml"
    ],
    "roles": [
      "data-ai",
      "analyst"
    ],
    "imp": {
      "data-ai": "more",
      "analyst": "less"
    },
    "q": "You train a model with 3 billion weights in 32 bits, with Adam. Roughly how much memory do the weights, their gradients and Adam need together?",
    "o": [
      "12 GB",
      "24 GB",
      "48 GB",
      "96 GB"
    ],
    "a": [
      2
    ],
    "e": "About 16 bytes for each weight: 4 for the weight, 4 for its gradient, and 8 for the two averages that Adam keeps. The values that each layer passes on come on top.",
    "w": [
      "That's only the weights, with 4 bytes each.",
      "That's the weights and the gradients. Adam keeps two more numbers for each weight.",
      "",
      "That would be numbers with 64 bits."
    ],
    "s": "https://arxiv.org/abs/1910.02054",
    "from": [
      "ml-eng-2026-12-24:mle-03"
    ]
  },
  {
    "id": "mle-04",
    "t": "dsml",
    "topics": [
      "dsml"
    ],
    "roles": [
      "data-ai",
      "analyst"
    ],
    "imp": {
      "data-ai": "more",
      "analyst": "less"
    },
    "q": "Training stops on one GPU because the memory is full. A colleague starts the same job with DDP on four GPUs, and it stops again. Why?",
    "o": [
      "DDP keeps the whole data set on every GPU",
      "Every GPU still holds the whole model",
      "The first GPU collects the weights of the other three",
      "Four GPUs need a learning rate that is four times higher"
    ],
    "a": [
      1
    ],
    "e": "Data parallelism splits the batch, not the model. Each GPU has a full copy of the weights, the gradients and the optimizer. If the model doesn't fit, FSDP can split all three over the GPUs.",
    "w": [
      "Each GPU loads only the rows of its own part.",
      "",
      "In DDP, the GPUs average their gradients, and no GPU collects the others' weights.",
      "A higher rate can fit a larger batch, but it doesn't change how much memory is used."
    ],
    "s": "https://docs.pytorch.org/docs/stable/notes/ddp.html",
    "from": [
      "ml-eng-2026-12-24:mle-04"
    ]
  },
  {
    "id": "mle-05",
    "t": "dsml",
    "topics": [
      "dsml"
    ],
    "roles": [
      "data-ai",
      "analyst"
    ],
    "imp": {
      "data-ai": "more",
      "analyst": "less"
    },
    "q": "A model ends with a sigmoid. The label is 1, and the model says 0.01. Which loss corrects it with the stronger push?",
    "o": [
      "Squared error, because it squares a large mistake",
      "Both push the same, because the mistake is the same",
      "Neither, because the sigmoid is flat at this point",
      "Log loss, because the slope of the sigmoid cancels out"
    ],
    "a": [
      3
    ],
    "e": "The gradient of the log loss is prediction minus label: -0.99. In the gradient of the squared error, the slope of the sigmoid stays as a factor. Where the model is sure and wrong, that slope is almost 0, and the push is only -0.02.",
    "w": [
      "The square is at most 1, and the flat sigmoid makes the push tiny.",
      "The mistake is the same, but the way back through the sigmoid isn't.",
      "That's true for squared error. With the log loss, this slope cancels out.",
      ""
    ],
    "s": "https://www.deeplearningbook.org/contents/mlp.html",
    "from": [
      "ml-eng-2026-12-24:mle-05"
    ]
  },
  {
    "id": "mle-06",
    "t": "dsml",
    "topics": [
      "dsml"
    ],
    "roles": [
      "data-ai",
      "analyst"
    ],
    "imp": {
      "data-ai": "more",
      "analyst": "less"
    },
    "q": "You train a ranking on raw clicks from last month's log. What does the model learn most easily?",
    "o": [
      "The old order, because people click what stands on top",
      "What people like best, because a click can't be wrong",
      "The newest items, because they get the most clicks",
      "Nothing at all, because clicks are always too rare"
    ],
    "a": [
      0
    ],
    "e": "A click depends on the place as well as on the item. So the old order comes back as if it were the taste of the users. Give the model the place as an input, or divide each click by the chance that this place is seen.",
    "w": [
      "",
      "A click also says that the item was easy to see.",
      "New items often have few clicks, because they were hardly shown.",
      "They are rare, but a large log has enough. The problem is that they aren't fair."
    ],
    "s": "https://developers.google.com/machine-learning/guides/rules-of-ml",
    "from": [
      "ml-eng-2026-12-24:mle-06"
    ]
  },
  {
    "id": "mle-07",
    "t": "dsml",
    "topics": [
      "dsml"
    ],
    "roles": [
      "data-ai",
      "analyst"
    ],
    "imp": {
      "data-ai": "more",
      "analyst": "less"
    },
    "q": "In training, a click model gets the place of each item as an input. Which place do you give it when it serves?",
    "o": [
      "The place that the item had yesterday",
      "The same place for every item",
      "A random place for each item",
      "The place that the old model would give it"
    ],
    "a": [
      1
    ],
    "e": "In training, this input explains the clicks that an item got only because it stood on top. When it serves, the order isn't known yet. With the same place for all, only the item and the user decide.",
    "w": [
      "Then yesterday's order would help to make today's.",
      "",
      "Then the order would change by chance with every request.",
      "Then the new model would copy the old one."
    ],
    "s": "https://developers.google.com/machine-learning/guides/rules-of-ml",
    "from": [
      "ml-eng-2026-12-24:mle-07"
    ]
  },
  {
    "id": "mle-08",
    "t": "dsml",
    "topics": [
      "dsml"
    ],
    "roles": [
      "data-ai",
      "analyst"
    ],
    "imp": {
      "data-ai": "more",
      "analyst": "less"
    },
    "q": "A two-tower model finds 300 candidates, and a ranking model sorts them. Good items are missing in the final list. Which number do you look at first?",
    "o": [
      "The click rate of the final list",
      "The recall of the first stage",
      "The NDCG of the ranking model",
      "The training loss of the ranking model"
    ],
    "a": [
      1
    ],
    "e": "The ranking can only sort what it gets. So first count how many of the items that people chose later were among the 300 candidates. If they are missing there, a better ranking doesn't help.",
    "w": [
      "It falls in both cases, so it doesn't say where the item was lost.",
      "",
      "It says how good the order is, only among the items that arrived.",
      "It says nothing about items that never reached this model."
    ],
    "s": "https://arxiv.org/abs/2006.11632",
    "from": [
      "ml-eng-2026-12-24:mle-08"
    ]
  },
  {
    "id": "mle-09",
    "t": "dsml",
    "topics": [
      "dsml"
    ],
    "roles": [
      "data-ai",
      "analyst"
    ],
    "imp": {
      "data-ai": "more",
      "analyst": "less"
    },
    "q": "Why can the item vectors of a two-tower model be computed the night before?",
    "o": [
      "Items hardly change, so old vectors are good enough",
      "The ranking model corrects mistakes in the vectors",
      "The index rounds the vectors, so they aren't exact anyway",
      "They don't depend on the user who sends the request"
    ],
    "a": [
      3
    ],
    "e": "Each tower reads only its own side. So an item has the same vector for everybody, and it can wait in an index. The request needs only the vector of the user and a search for the nearest items.",
    "w": [
      "Items do change, and then their vectors must be computed again. It works because no user is needed for them.",
      "The ranking uses its own inputs and can't bring back a missing item.",
      "The search is a bit inexact, but that isn't the reason.",
      ""
    ],
    "s": "https://research.google/pubs/sampling-bias-corrected-neural-modeling-for-large-corpus-item-recommendations/",
    "from": [
      "ml-eng-2026-12-24:mle-09"
    ]
  },
  {
    "id": "mle-10",
    "t": "dsml",
    "topics": [
      "dsml"
    ],
    "roles": [
      "data-ai",
      "analyst"
    ],
    "imp": {
      "data-ai": "more",
      "analyst": "less"
    },
    "q": "To save time, you train a click model with all clicks, but with only 1 in 100 of the rows without a click. What happens to the predicted chances?",
    "o": [
      "They stay true, because the pattern is the same",
      "They are much too low, because rows are missing",
      "They are much too high, but the order stays about the same",
      "The order turns around, so the model can't be used"
    ],
    "a": [
      2
    ],
    "e": "In the sample, clicks are about 100 times more common than in real life. For sorting, that hardly matters. If the number itself counts, as in an ad auction, correct it with a formula, or give each kept row without a click a weight of 100.",
    "w": [
      "The pattern is, but the share of clicks isn't, and the model learns that too.",
      "Only rows without a click are missing, so clicks look more common, not rarer.",
      "",
      "The sample is random, so better items still get higher scores."
    ],
    "s": "https://quinonero.net/Publications/predicting-clicks-facebook.pdf",
    "from": [
      "ml-eng-2026-12-24:mle-10"
    ]
  },
  {
    "id": "mle-11",
    "t": "dsml",
    "topics": [
      "dsml"
    ],
    "roles": [
      "data-ai",
      "analyst"
    ],
    "imp": {
      "data-ai": "more",
      "analyst": "less"
    },
    "q": "You score one logged request again with the training code. It gives 0.31, but the live service had said 0.12. Which difference is fine?",
    "o": [
      "None. The same row must get the same score",
      "Up to 0.2, because live data is always noisy",
      "Any, as long as the AUC in the test is good",
      "This one, because the world has changed since then"
    ],
    "a": [
      0
    ],
    "e": "The same inputs and the same model give the same number. A difference points to a mistake in the code or in the features, for example a value that was old or missing when the request came.",
    "w": [
      "",
      "Noise is in the data, not in the calculation. This is the same row.",
      "A good AUC says nothing about the features that the live service really got.",
      "A change in the world changes the rows. It doesn't change the score of one row."
    ],
    "s": "https://developers.google.com/machine-learning/guides/rules-of-ml",
    "from": [
      "ml-eng-2026-12-24:mle-11"
    ]
  },
  {
    "id": "mle-12",
    "t": "dsml",
    "topics": [
      "dsml",
      "design"
    ],
    "roles": [
      "data-ai",
      "analyst"
    ],
    "imp": {
      "data-ai": "more",
      "analyst": "less"
    },
    "q": "One of a model's features comes from another service. It hasn't arrived when the time limit is over. What should your service do?",
    "o": [
      "Wait for it, because the score needs every input",
      "Return an error, so that somebody repairs the source",
      "Use 0, because every model can read a number",
      "Use a default that the model also saw in training"
    ],
    "a": [
      3
    ],
    "e": "The user gets an answer in time, and the model knows this value as \"missing\". Count how often the default is used: a rising number is the first sign that the source is broken.",
    "w": [
      "Then one slow source makes every request slow.",
      "Then a small gap takes the whole page down. An alarm on the number of defaults is better.",
      "If 0 never stood for \"missing\" in training, the model takes it for a real 0.",
      ""
    ],
    "s": "https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/",
    "from": [
      "ml-eng-2026-12-24:mle-12"
    ]
  },
  {
    "id": "mle-13",
    "t": "dsml",
    "topics": [
      "dsml"
    ],
    "roles": [
      "data-ai",
      "analyst"
    ],
    "imp": {
      "data-ai": "more",
      "analyst": "less"
    },
    "q": "A new model gets a copy of the real requests, and nobody sees its answers. What can't you learn from this test?",
    "o": [
      "How long it takes for an answer",
      "How often it fails with an error",
      "Whether people buy more with it",
      "How far its scores are from the old ones"
    ],
    "a": [
      2
    ],
    "e": "In a shadow test, the users see only the answers of the old model. So speed, errors and scores can be compared, but not what people do. That needs a test in which a part of the users gets the new one.",
    "w": [
      "It runs with real requests, so its speed can be measured.",
      "Errors show up, and no user notices them.",
      "",
      "Both models score the same requests, so you can compare them."
    ],
    "s": "https://docs.aws.amazon.com/sagemaker/latest/dg/shadow-tests.html",
    "from": [
      "ml-eng-2026-12-24:mle-13"
    ]
  },
  {
    "id": "mle-14",
    "t": "dsml",
    "topics": [
      "dsml"
    ],
    "roles": [
      "data-ai",
      "analyst"
    ],
    "imp": {
      "data-ai": "more",
      "analyst": "less"
    },
    "q": "A new model has a better AUC on old data. In a large A/B test, the change in sales lies between -0.1% and +0.1%. What do you say?",
    "o": [
      "The test was too small. Let it run longer",
      "It has no effect that matters. Ship it only for another reason",
      "Ship it, because the AUC is the more exact number",
      "The A/B test must have a bug, because both numbers always agree"
    ],
    "a": [
      1
    ],
    "e": "The range is narrow, so a useful gain is ruled out. A better AUC doesn't have to sell more. If the new model is cheaper or easier to run, that can still be a reason.",
    "w": [
      "A small test gives a wide range, such as -3% to +5%. This one is narrow.",
      "",
      "The AUC says how well it sorts old data. The goal was sales.",
      "They often disagree. Booking.com found no clear link in 23 pairs of models."
    ],
    "s": "https://doi.org/10.1145/3292500.3330744",
    "from": [
      "ml-eng-2026-12-24:mle-14"
    ]
  },
  {
    "id": "mle-15",
    "t": "dsml",
    "topics": [
      "dsml",
      "design"
    ],
    "roles": [
      "data-ai",
      "analyst"
    ],
    "imp": {
      "data-ai": "more",
      "analyst": "less"
    },
    "q": "A model's inputs are all known in the evening, and its result is shown once the next day. How do you serve it?",
    "o": [
      "A live service that scores each request on a GPU",
      "A stream that scores every event as it comes in",
      "A copy of the model inside the app on each phone",
      "A job that scores at night, and a table to look it up"
    ],
    "a": [
      3
    ],
    "e": "Nothing new arrives between the evening and the request, so a live model would only repeat the same work. The table is fast and cheap, and you can check the scores before anybody sees them.",
    "w": [
      "That works, but it's slower, costs more and can fail while a user waits.",
      "The events of the day aren't needed before the evening.",
      "Then each update of the model has to reach every phone.",
      ""
    ],
    "s": "https://developers.google.com/machine-learning/crash-course/production-ml-systems/static-vs-dynamic-inference",
    "from": [
      "ml-eng-2026-12-24:mle-15"
    ]
  },
  {
    "id": "mle-16",
    "t": "dsml",
    "topics": [
      "dsml"
    ],
    "roles": [
      "data-ai",
      "analyst"
    ],
    "imp": {
      "data-ai": "more",
      "analyst": "less"
    },
    "q": "A table has a column with 5,000 cities. You replace each city by the share of its orders that came back. What must you watch?",
    "o": [
      "The order that the row describes must not count in its own share",
      "The cities must be in alphabetical order before you do it",
      "The share must be rounded, or the model gets too large",
      "The column must stay as text, or trees can't use it"
    ],
    "a": [
      0
    ],
    "e": "Otherwise the answer leaks into the input. A city with a single order would give the answer away completely. scikit-learn's `TargetEncoder` leaves the row out in `fit_transform`, and it pulls cities with few orders toward the overall share.",
    "w": [
      "",
      "The order of the rows has no effect on a share.",
      "A number takes the same space, rounded or not.",
      "Most models need numbers, and that's the reason to replace it."
    ],
    "s": "https://scikit-learn.org/stable/modules/preprocessing.html",
    "from": [
      "ml-eng-2026-12-24:mle-16"
    ]
  }
]);

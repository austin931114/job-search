/* Applied AI engineer guide, more questions for machine learning engineers, written 2026-12-24.
 *
 * Eight questions that candidates for machine learning engineer jobs reported in 2025 and 2026 and that the guide could
 * not answer yet: a ranking from clicks, finding candidates with two towers, losses and optimizers, serving a model
 * inside a request, training on several GPUs, a model that wins offline and loses online, bugs in training code, and a
 * first model from a raw table. The counts and the method are in research/78-machine-learning-engineer-2026-12-24.md.
 * Facts come from papers, official documentation and course notes, read on 2026-12-24. Every code example was run with
 * Python 3.12, NumPy 2.5 and scikit-learn 1.10. Companies and numbers in the examples are made up. A second reader
 * checked every sentence on the same day. What was corrected is in the same note. */
(function () {
  var G = window.INTERVIEW.aieng;
  var OURS = "Our counts (this site's research)";
  var CAND = "Candidate reports and interview pages, cited for what was asked";
  var DOC = "Provider and framework documentation (read 2026-12-24)";
  var GUIDE = "Engineering guides and security lists";
  var PAPER = "Research papers";
  var PH = "https://prachub.com/interview-experiences/", AX = "https://arxiv.org/abs/", SK = "https://scikit-learn.org/stable/";
  var PT = "https://docs.pytorch.org/docs/2.16/", GML = "https://developers.google.com/machine-learning/";
  G.sources = Object.assign(G.sources || {}, {
    bank3: { g: OURS, t: "Our count for machine learning engineers: 110 interview reports from 2024 to 2026 (read 2026-12-24)", u: "https://github.com/austin931114/job-search/blob/main/research/78-machine-learning-engineer-2026-12-24.md" },
    m_airbnb: { g: CAND, t: "Airbnb machine learning interview with four design rounds (April 2026)", u: PH + "airbnb-senior-machine-learning-engineer-interview-experience-four-ml-system-design-rounds-rejected-on-calibration" },
    m_amazon: { g: CAND, t: "Amazon machine learning interview, a deep dive and five rounds (December 2025)", u: PH + "amazon-machine-learning-engineer-interview-experience-phone-screen-ml-deep-dive-then-a-five-round-onsite" },
    m_amazonai: { g: CAND, t: "Amazon machine learning interview for a health AI team (December 2025)", u: PH + "amazon-machine-learning-engineer-interview-experience-onsite-loop-for-the-grand-challenge-health-ai-incubator" },
    m_byte: { g: CAND, t: "ByteDance machine learning interview on fraud design and LLM basics (December 2026)", u: PH + "bytedance-machine-learning-engineer-interview-experience-lc-560-fraud-style-ml-design-and-llm-basics-no-offer" },
    m_cursor: { g: CAND, t: "Cursor machine learning engineer interview (2026)", u: "https://www.aced.io/experiences/cursor-senior-machine-learning-engineer-interview-bcc133" },
    m_doordash: { g: CAND, t: "DoorDash machine learning interview with a real-time prediction system (November 2026)", u: PH + "doordash-machine-learning-engineer-interview-experience-onsite-with-an-ai-assisted-real-time-prediction-system-rejected" },
    m_faire: { g: CAND, t: "Faire interview for machine learning infrastructure (August 2026)", u: PH + "faire-machine-learning-engineer-interview-experience-ml-infra-onsite-day-1-data-governance-and-inference-platform-design" },
    m_li_basics: { g: CAND, t: "LinkedIn machine learning interview with many questions on probability (February 2026)", u: PH + "linkedin-staff-machine-learning-engineer-interview-experience-phone-screen-plus-a-five-round-onsite-full-of-probability-questions" },
    m_li_recs: { g: CAND, t: "LinkedIn machine learning interview with an open recommender task (September 2026)", u: PH + "linkedin-machine-learning-engineer-interview-experience-an-ambiguous-recommender-training-task" },
    m_li_bugs: { g: CAND, t: "LinkedIn machine learning interview: bugs in a logistic regression, then a design (October 2026)", u: PH + "linkedin-senior-machine-learning-engineer-interview-experience-debugging-logistic-regression-then-job-click-prediction-design" },
    m_li_staff: { g: CAND, t: "LinkedIn staff machine learning interview, five onsite rounds (November 2026)", u: PH + "linkedin-staff-machine-learning-engineer-interview-experience-five-onsite-rounds-rejected-after-a-chaotic-system-design" },
    m_moloco: { g: CAND, t: "Moloco machine learning interview on ranking and basics (August 2026)", u: PH + "moloco-machine-learning-engineer-interview-experience-ranking-design-two-pointers-and-ml-fundamentals" },
    m_netflix: { g: CAND, t: "Netflix machine learning interview with a code review (September 2026)", u: PH + "netflix-machine-learning-engineer-interview-experience-ml-fundamentals-plus-a-production-pr-review-rejected" },
    m_openai: { g: CAND, t: "OpenAI interview with bugs in a transformer (2025)", u: "https://www.aced.io/experiences/openai-machine-learning-engineer-interview-c7b6a2" },
    m_outer: { g: CAND, t: "Outersignal machine learning interview on recommenders (December 2026)", u: PH + "outersignal-machine-learning-engineer-interview-experience-round-1-questions-on-post-training-and-recommender-systems" },
    m_reddit: { g: CAND, t: "Reddit machine learning interview on ranking (August 2026)", u: PH + "reddit-machine-learning-engineer-interview-experience-general-pooling-and-a-ranking-interview" },
    m_reddit_live: { g: CAND, t: "Reddit machine learning interview with a design on comments (September 2026)", u: PH + "reddit-machine-learning-engineer-interview-experience-onsite-with-a-cat-dog-comment-tree-filter-and-a-comment-likelihood-ml-design" },
    m_reddit_table: { g: CAND, t: "Reddit machine learning phone screen on uneven classes (October 2026)", u: PH + "reddit-machine-learning-engineer-interview-experience-ml-coding-phone-screen-on-imbalanced-data" },
    m_roblox: { g: CAND, t: "Roblox machine learning interview with a pandas pipeline (November 2026)", u: PH + "roblox-machine-learning-engineer-interview-experience-pandas-pipeline-project-talk-and-ml-modeling-onsite" },
    m_snap: { g: CAND, t: "Snap machine learning interview on finding videos and CLIP (February 2026)", u: PH + "snapchat-machine-learning-engineer-interview-experience-two-rounds-on-video-retrieval-and-clip-then-silence" },
    m_snap_loss: { g: CAND, t: "Snap machine learning interview on models for several actions (September 2026)", u: PH + "snapchat-machine-learning-engineer-interview-experience-model-deep-dives-and-organization-chart-coding" },
    m_stripe: { g: CAND, t: "Stripe machine learning interview with a model from a raw data set (November 2026)", u: PH + "stripe-machine-learning-engineer-interview-experience-two-phone-screens-account-matching-and-a-kaggle-style-round" },
    m_xometry: { g: CAND, t: "Xometry machine learning interview on a model that answers in 200 ms (March 2026)", u: PH + "xometry-seniorplus-machine-learning-engineer-interview-experience-a-deploy-under-200ms-deep-dive" },
    m_yahoo: { g: CAND, t: "Yahoo senior machine learning interview, a panel of five rounds (November 2026)", u: PH + "yahoo-senior-machine-learning-engineer-interview-experience-phone-screen-five-round-panel-and-a-20-minute-hiring-manager-round" },
    m_zoox: { g: CAND, t: "Zoox machine learning phone screen on basics and PyTorch (November 2026)", u: PH + "zoox-machine-learning-engineer-interview-experience-phone-screen-with-ml-fundamentals-and-vectorized-pytorch" },
    p_ips: { g: PAPER, t: "Joachims and others: unbiased learning to rank from biased clicks (2016)", u: AX + "1608.04468" },
    p_fbads: { g: PAPER, t: "He and others: predicting clicks on ads at Facebook (2014)", u: "https://quinonero.net/Publications/predicting-clicks-facebook.pdf" },
    p_twotower: { g: PAPER, t: "Yi and others: two towers with a correction for popular items (Google, 2019)", u: "https://research.google/pubs/sampling-bias-corrected-neural-modeling-for-large-corpus-item-recommendations/" },
    p_ebr: { g: PAPER, t: "Huang and others: search with embeddings at Facebook (2020)", u: AX + "2006.11632" },
    p_clip: { g: PAPER, t: "Radford and others: CLIP, pictures and text in one space (2021)", u: AX + "2103.00020" },
    p_adamw: { g: PAPER, t: "Loshchilov and Hutter: AdamW, weight decay on its own (2019)", u: AX + "1711.05101" },
    p_megatron: { g: PAPER, t: "Narayanan and others: training large language models on GPU clusters (2021)", u: AX + "2104.04473" },
    p_gpipe: { g: PAPER, t: "Huang and others: GPipe, pipeline parallelism with small batches (2018)", u: AX + "1811.06965" },
    p_zero: { g: PAPER, t: "Rajbhandari and others: ZeRO, the memory for a trillion weights (2019)", u: AX + "1910.02054" },
    p_goyal: { g: PAPER, t: "Goyal and others: large batches on 256 GPUs (Facebook, 2017)", u: AX + "1706.02677" },
    p_adamroot: { g: PAPER, t: "Malladi and others: Adam and the batch size, the square root rule (2022)", u: AX + "2205.10287" },
    p_ring: { g: PAPER, t: "Sergeev and Del Balso: Horovod, gradients in a ring (Uber, 2018)", u: AX + "1802.05799" },
    p_booking: { g: PAPER, t: "Bernardi and others: 150 machine learning models at Booking.com (2019)", u: "https://doi.org/10.1145/3292500.3330744" },
    k_xgbltr: { g: DOC, t: "XGBoost: learning to rank", u: "https://xgboost.readthedocs.io/en/stable/tutorials/learning_to_rank.html" },
    k_skcal: { g: DOC, t: "scikit-learn: probability calibration", u: SK + "modules/calibration.html" },
    k_skprep: { g: DOC, t: "scikit-learn: preprocessing (rare categories, target encoder)", u: SK + "modules/preprocessing.html" },
    k_skimp: { g: DOC, t: "scikit-learn: filling in missing values", u: SK + "modules/impute.html" },
    k_sktrees: { g: DOC, t: "scikit-learn: forests and boosted trees", u: SK + "modules/ensemble.html" },
    k_mf: { g: DOC, t: "Google: deep networks for recommendations, and the limits of matrix factorization", u: GML + "recommendation/dnn/softmax" },
    k_static: { g: DOC, t: "Google crash course: predictions made before or on request", u: GML + "crash-course/production-ml-systems/static-vs-dynamic-inference" },
    k_lossreg: { g: DOC, t: "Google crash course: loss and regularization of logistic regression", u: GML + "crash-course/logistic-regression/loss-regularization" },
    k_dlloss: { g: GUIDE, t: "Goodfellow and others: Deep Learning, chapter 6 (losses and output units)", u: "https://www.deeplearningbook.org/contents/mlp.html" },
    k_dlopt: { g: GUIDE, t: "Goodfellow and others: Deep Learning, chapter 8 (batches and optimizers)", u: "https://www.deeplearningbook.org/contents/optimization.html" },
    k_shadow: { g: DOC, t: "Amazon SageMaker AI: shadow tests", u: "https://docs.aws.amazon.com/sagemaker/latest/dg/shadow-tests.html" },
    k_smcanary: { g: DOC, t: "Amazon SageMaker AI: a small share of the traffic first", u: "https://docs.aws.amazon.com/sagemaker/latest/dg/deployment-guardrails-blue-green-canary.html" },
    k_timeouts: { g: GUIDE, t: "Amazon Builders' Library: time limits, retries and backoff", u: "https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/" },
    k_feastview: { g: DOC, t: "Feast: feature views and the maximum age of a value", u: "https://docs.feast.dev/getting-started/concepts/feature-view" },
    k_feastload: { g: DOC, t: "Feast: load data into the online store", u: "https://docs.feast.dev/how-to-guides/feast-snowflake-gcp-aws/load-data-into-the-online-store" },
    k_ddp: { g: DOC, t: "PyTorch: how DistributedDataParallel works", u: PT + "notes/ddp.html" },
    k_ddpdata: { g: DOC, t: "PyTorch tutorial: several GPUs with DDP", u: "https://docs.pytorch.org/tutorials/beginner/ddp_series_multigpu.html" },
    k_fsdp: { g: DOC, t: "PyTorch tutorial: fully sharded data parallel (FSDP2)", u: "https://docs.pytorch.org/tutorials/intermediate/FSDP_tutorial.html" },
    k_torchrun: { g: DOC, t: "PyTorch tutorial: go on after a failure with torchrun", u: "https://docs.pytorch.org/tutorials/beginner/ddp_series_fault_tolerance.html" },
    k_elastic: { g: DOC, t: "PyTorch: the options of torchrun, and what happens after a failure", u: PT + "distributed/elastic/run.html" },
    k_ckpt: { g: DOC, t: "PyTorch blog: activation checkpointing", u: "https://pytorch.org/blog/activation-checkpointing-techniques/" },
    k_amp: { g: DOC, t: "PyTorch: automatic mixed precision", u: PT + "amp.html" },
    k_amprec: { g: DOC, t: "PyTorch recipe: mixed precision step by step", u: "https://docs.pytorch.org/tutorials/recipes/recipes/amp_recipe.html" },
    k_autograd: { g: DOC, t: "PyTorch: autograd and anomaly detection", u: PT + "autograd.html" },
    k_ce: { g: DOC, t: "PyTorch: CrossEntropyLoss", u: PT + "generated/torch.nn.CrossEntropyLoss.html" },
    k_sdpa: { g: DOC, t: "PyTorch: scaled_dot_product_attention", u: PT + "generated/torch.nn.functional.scaled_dot_product_attention.html" },
    k_mha: { g: DOC, t: "PyTorch: MultiheadAttention", u: PT + "generated/torch.nn.MultiheadAttention.html" },
    k_hfshift: { g: DOC, t: "Hugging Face course: training a language model from scratch", u: "https://huggingface.co/learn/llm-course/chapter7/6" }
  });

  G.topics = (G.topics || []).concat([
    {
      id: "d-rank", group: "design", imp: "more",
      title: "Learning to rank from clicks",
      why: "13 of 110 interview reports for machine learning engineers ask for a ranking model [[bank3]]. Airbnb and Reddit asked about position bias [[m_airbnb m_reddit]], LinkedIn about late results and calibrated scores [[m_li_staff m_li_basics]], and Snap what to do when popular items always win [[m_snap]].",
      what: "The model gives each item a score, and the list is sorted by it. It learns from a log of what was shown, where it stood, and what people did. That log isn't fair: people click what stands on top. So the hard part is what counts as a yes and as a no.",
      terms: ["learning-to-rank", "position-bias", "calibration", "ndcg", "ab-test"],
      see: "design#t-mlsystem",
      table: { head: ["Problem in the log", "What goes wrong", "What you do"], rows: [
        ["Position", "The first place gets clicks because it's first. The model learns the old order again", "Give the model the place as an input, or divide by how often that place is seen [[rulesml p_ips]]"],
        ["Popularity", "What is shown gets clicks, and what has clicks gets shown", "Clicks per time shown, not the number of clicks. A small random share for new items"],
        ["Several actions", "A click is cheap. A purchase or a \"hide\" says more", "One score for each action, then a weighted sum that the business agrees on"],
        ["Late results", "The purchase comes after three days, but the row already says no", "Wait a fixed time before a row counts as a no [[p_fbads]]"],
        ["Few yes rows", "One click in a thousand rows", "Keep every click and a sample of the rest, then correct the score [[p_fbads]]"]
      ] },
      more: [
        { title: "Three ways to train it", items: [
          "**Each item on its own (pointwise).** Predict the chance of a click and sort by it. Simple, and the score has a meaning.",
          "**Pairs (pairwise).** Of two items in the same list, which one should stand higher?",
          "**Pairs, weighted for the whole list.** LambdaMART gives more weight to the pairs that matter for NDCG. In XGBoost it's the default for ranking, as rank:ndcg. A setting against position bias exists, but is still marked as experimental [[k_xgbltr]]."
        ] },
        "**When the number itself counts.** To sort, only the order matters. In an ad auction, the chance of a click is used together with the price that somebody offers. So it must be calibrated: of the ads with a predicted 2%, about 2% get a click [[p_fbads k_skcal]].",
        "**The place as an input.** In training, the model sees where each item stood. When it serves, every item gets the same place, because the order isn't known yet. Google's advice: keep this input apart from the rest of the model, and don't combine it with features of the item [[rulesml]]."
      ],
      ex: { label: "Clicks corrected for the place, and a score corrected for the sample (run in Python 3.12)", code: "# 1,000 shows each. The old order was A, B, C.\nseen = {1: 1.0, 2: 0.6, 3: 0.3}                    # how often people look at each place, from a small random test\nlog = [(\"A\", 1, 200), (\"B\", 2, 150), (\"C\", 3, 120)]         # item, place, clicks\n\ndef order(rate):\n    return sorted(rate, key=rate.get, reverse=True)\n\nraw = {item: clicks / 1000 for item, place, clicks in log}\nfair = {item: clicks / 1000 / seen[place] for item, place, clicks in log}\nprint(order(raw), raw)                             # ['A', 'B', 'C'] {'A': 0.2, 'B': 0.15, 'C': 0.12}\nprint(order(fair), fair)                           # ['C', 'B', 'A'] {'A': 0.2, 'B': 0.25, 'C': 0.4}\n\ndef corrected(p, kept):                            # kept: the share of the \"no\" rows that you trained on\n    return p / (p + (1 - p) / kept)\n\ntrue = 0.001                                       # 1 click per 1,000 shows\nsample = true / (true + (1 - true) * 0.01)         # what the model sees if only 1 in 100 \"no\" rows is kept\nprint(round(sample, 3), \"->\", round(corrected(sample, 0.01), 4))      # 0.091 -> 0.001", note: "Made-up numbers. C stood at place 3, where only 30% of the people look. Counted fairly, it's the best of the three. Below: with 1 in 100 \"no\" rows kept, a true chance of 0.1% looks like 9.1%. The formula brings it back." },
      breaks: [
        "**Raw clicks as the truth.** The old ranking decided what could be clicked at all. Without a correction, you train a copy of it.",
        "**A random split of the rows.** Rows of one list land in training and in the test. Split by time, and keep each list in one piece.",
        "**A sample, and then a price.** The order may still be right, but the chance is far too high. Correct it before anyone multiplies it with money."
      ],
      checks: [
        "Compare the clicks on the same item at two places. How large is the effect of the place alone?",
        "Take 1,000 rows with a prediction near 2%. How many of them got a click?",
        "NDCG on a later week, with the clicks corrected for the place, against today's ranking. Add up all lists before you divide: in a list with one click, the correction cancels out."
      ],
      q: "You have a log of what was shown and what was clicked. How do you build a ranking model from it?",
      a: "First I agree with the business on what a good result is. A click is cheap, so the goal could be a purchase, with clicks as a help.\n\nEach training row is one item that was shown to one person, with its place and the features as they were at that moment. A purchase is a yes. Shown and ignored is a no, but only after a few days, because a purchase can come late.\n\nPeople click what stands on top, so raw clicks teach the model the old order again. Either I give it the place as an input, and set the same place for all items when it serves. Or I divide each click or purchase by the chance that this place is seen. I measure that with a small random test.\n\nI start with boosted trees that predict the chance of a purchase, and sort by it. The next step is to learn the order inside one list, as LambdaMART does.\n\nI test with NDCG on a later week, against today's ranking. That ranking decided what got those clicks, so I correct them here too. Then comes an A/B test. If the score is also used as a number, as in an ad auction, it must be calibrated: of the items with a predicted 2%, about 2% really are a yes.",
      short: "I agree on the goal first, such as purchases. A row is one item shown to one person, with its place and the features of that moment. People click what stands on top, so I correct for the place: as an input, or by the chance that it's seen. I start with trees that predict a purchase, then learn the order inside a list. I test with NDCG on a later week, with the same correction, then with an A/B test.",
      points: [
        "**Goal first.** Agree on what counts, for example purchases, with clicks as a help.",
        "**The row.** One item shown to one person, its place, the features of that moment, and what happened.",
        "**Position bias.** The place as an input, or each click divided by the chance that the place is seen.",
        "**Model.** First the chance of a purchase, then the order inside one list.",
        "**Test.** NDCG on a later week, with the same correction for the place, then an A/B test."
      ],
      basis: "know",
      next: [
        { q: "How do you find out how often place 3 is seen?", a: "With a small random test. In a small share of the lists, I swap the first and the third item. Then I know how many clicks the same items get at both places. If place 3 gets 30% of the clicks of place 1, it's seen 0.3 times as often. So a click there counts 1 / 0.3 = 3.3 times [[p_ips]]. I do it for phones and computers on their own, because the screen decides what people see." },
        { q: "The purchase comes three days after the click. What do you do?", a: "I choose how long I wait before a row counts as a no. Past purchases tell me: if 95% come within four days, four days is fair. Too short, and real purchases count as a no. Too long, and the training data is old [[p_fbads]]. For the newest days, I can use an early sign, such as \"put in the cart\". The test needs the same wait, or the last days look worse than they are." },
        { q: "What does calibrated mean, and how do you get there?", a: "Of all items with a predicted 2%, about 2% really get a click. For sorting, I don't need that. For a price or a mix of several scores, I do. I check it by putting the predictions into ten groups, and comparing each group's average with the real share. If it's off, I fit a small correction on rows that the model hasn't seen: a sigmoid for few rows, isotonic regression for more than about a thousand [[k_skcal]]." },
        { q: "You kept only 1 in 100 rows without a click. What changes?", a: "The order stays about the same, but every score is too high. A true chance of 0.1% now looks like 9%. I put it back with p / (p + (1 - p) / w), where w is the share I kept, here 0.01 [[p_fbads]]. Or I give each kept row without a click a weight of 100 in training. Then the scores are right from the start [[rulesml]]. The test data isn't sampled." },
        { q: "The same popular items win again and again. What do you do?", a: "First I ask if that's wrong. Popular items are often good. The problem is the loop: what is shown gets clicks, and what has clicks gets shown. So I use clicks per time shown, not the count, and trust it less if an item was shown only a few times. New items get a small random share, maybe 1%. I also count how many different items people get to see." }
      ],
      s: "bank3 m_airbnb m_reddit m_li_staff m_li_basics m_snap rulesml p_ips p_fbads k_xgbltr k_skcal"
    },
    {
      id: "d-towers", group: "design", imp: "more",
      title: "Finding candidates with a two-tower model",
      why: "6 of 110 interview reports for machine learning engineers [[bank3]]. LinkedIn asked how to train a recommender on text embeddings [[m_li_recs]], Airbnb for a search in two stages [[m_airbnb]], Snap how CLIP works and where embeddings are weak [[m_snap]], and Outersignal which kind of recommender you prefer [[m_outer]].",
      what: "Two networks, trained together. One turns the user or the question into a vector, the other turns each item into one, and the score is their dot product. The item vectors don't depend on the user, so they are computed before and wait in an index.",
      terms: ["two-tower-model", "negative-sampling", "matrix-factorization", "contrastive-loss", "recall-at-k", "hnsw"],
      see: "design#t-mlsystem",
      table: { head: ["What counts as a no", "Good for", "Watch out"], rows: [
        ["The other items in the same batch", "Costs nothing: a batch of 1,000 gives 999 for each user", "Popular items turn up too often. Correct the score by how often they come up [[p_twotower]]"],
        ["Random items from the catalog", "Like the real task, where most items don't fit at all", "Soon too easy"],
        ["Hard ones: close, but wrong", "The model learns fine differences", "Only a few. Facebook's search was best with 100 easy ones for each hard one [[p_ebr]]"],
        ["Shown, but not clicked", "Right for the ranking model behind it", "As the only ones, they cost this search 55 points of recall [[p_ebr]]"]
      ] },
      more: [
        "**Matrix factorization is the simpler ancestor.** It learns one vector for each user and each item from the table of who used what. It can't use features, such as the text or the age of an item, and it has no vector for something new. Two towers fix both, because each network reads features [[k_mf]].",
        "**CLIP is the same idea for pictures and text.** One tower for pictures, one for text. In a batch of 1,000 pairs, each picture has to find its own text among all 1,000, and each text its picture. The loss is cross-entropy in both directions [[p_clip]]. This kind of loss, which pulls pairs together and pushes the rest apart, is called contrastive.",
        "**The index is part of the system.** A search for the nearest vectors is a bit inexact, so compare it with an exact search from time to time. And when you train new towers, compute all item vectors again before you switch. Vectors of two versions don't fit together."
      ],
      ex: { label: "The other items of the batch as \"no\" examples, and recall at 50 (run in Python 3.12 with NumPy 2.5)", code: "import numpy as np\n\ndef batch_loss(users, items, share, heat=0.1):\n    # Row i: user i chose item i. The other items of the batch are the \"no\" examples.\n    # share: how often each item turns up in a batch. This corrects for popular items.\n    score = users @ items.T / heat - np.log(share)\n    score -= score.max(1, keepdims=True)           # so that exp() doesn't get too large\n    chance = np.exp(score) / np.exp(score).sum(1, keepdims=True)\n    return -np.log(np.diag(chance)).mean()\n\ndef unit(x):                                       # length 1, so the product says how close two vectors are\n    return x / np.linalg.norm(x, axis=1, keepdims=True)\n\ndef recall_at(k, users, items, chosen):            # how often is the chosen item among the first k?\n    first = np.argsort(-(users @ items.T), axis=1)[:, :k]\n    return (first == chosen[:, None]).any(1).mean()\n\nrng = np.random.default_rng(0)\nitems = unit(rng.normal(size=(1000, 16)))          # a catalog of 1,000 items\nchosen = rng.integers(1000, size=200)              # 200 users, and the item that each one chose\ngood = unit(items[chosen] + 0.3 * rng.normal(size=(200, 16)))      # a user tower that has learned something\nbad = unit(rng.normal(size=(200, 16)))             # one that hasn't\neven = np.full(200, 1 / 1000)                      # all items equally popular\nfor name, users in [(\"trained\", good), (\"random\", bad)]:\n    print(name, round(batch_loss(users, items[chosen], even), 2), recall_at(50, users, items, chosen))\n# trained 1.89 0.955\n# random 8.06 0.035", note: "Made-up vectors. With the trained user tower, the chosen item is among the first 50 of 1,000 in 95.5% of the cases. With a random one, it's 3.5%, about what guessing gives (5%)." },
      breaks: [
        "**Only \"shown, not clicked\" as negatives.** This stage has to say no to millions of items that were never shown to anybody.",
        "**Testing only the final list.** If the right item isn't among the candidates, no ranking can bring it back. Measure this stage on its own.",
        "**One network for user and item together.** It's more exact, but it must run once for every pair. Use it for the last few hundred."
      ],
      checks: [
        "Recall at 200: of what people chose next week, how much was among the candidates?",
        "The fast index against an exact search, on 1,000 real requests.",
        "Read the candidates for ten users that you know."
      ],
      q: "There are millions of items. How do you find the first few hundred for this user, and how do you train that model?",
      a: "I split the work into two stages: first find a few hundred candidates fast, then rank them with a better model.\n\nFor the first stage, I train two networks together, a two-tower model. One turns the user, with the history and the context, into a vector. The other turns the item into a vector, from its text, its category and so on. The score is the dot product of the two.\n\nThe reason is speed. The vectors of the items don't depend on the user, so I compute them before and put them into an index for nearest neighbors. During the request, I compute one vector and look up the closest items.\n\nFor training, the yes examples are pairs that people really chose. The no examples matter just as much. The cheap ones are the other items in the same batch. Popular items come up there too often, so I correct for that. I add a few hard ones, which are close but wrong. I don't use only \"shown, not clicked\", because most of the catalog was never shown.\n\nI measure recall: of the items that people chose later, how many were among my candidates? What is missing here is lost for the ranking.",
      short: "Two stages: find a few hundred fast, then rank them. For the first, I train two towers: one network for the user, one for the item, and the score is the dot product. Item vectors are computed before and sit in an index. The no examples come from the same batch, corrected for popular items, plus a few hard ones. I measure recall, because an item that's missing here is lost for the ranking.",
      points: [
        "**Two stages.** A few hundred candidates fast, then a better model ranks them.",
        "**Two towers.** One network for the user, one for the item, and the score is the dot product.",
        "**Speed.** Item vectors are computed before and wait in an index.",
        "**Negatives.** Items of the same batch, corrected for popular ones, plus a few hard ones.",
        "**Recall.** How much of what people chose was among the candidates?"
      ],
      basis: "know",
      next: [
        { q: "What goes wrong if the only negatives are items that were shown but not clicked?", a: "The old system had already chosen those items, so they are all close to the truth. The model learns only fine differences. But its real task is to say no to millions of items that have nothing to do with the user, and it has never seen one. In Facebook's people search, such a model had 55 points less recall than one with random negatives. The best mix was mostly easy ones, with a few hard ones [[p_ebr]]." },
        { q: "How does CLIP work, and which loss does it use?", a: "It has two encoders, one for pictures and one for text, and both give a vector of the same size. In a batch of real pairs, it compares every picture with every text. For each picture, the right text should have the highest score, and the other way round. So the loss is cross-entropy in both directions [[p_clip]]. After that, I can search pictures with words, also those that never had a text." },
        { q: "Your search in two stages gives poor results. Where do you start?", a: "With the first stage, because the second can only sort what it gets. I take 100 real searches where I know the right answer, and look if it's among the candidates. If it's missing, I check the embeddings, the index and the filters, and add a keyword search. If it's there but far down, the ranking is the problem. I fix the larger of the two and measure again." },
        { q: "What are the weak points of a search with embeddings?", a: "Exact things: names, part numbers, versions, dates. Two numbers look almost the same to it. New words, such as a product from last week. And the word \"not\": \"with nuts\" and \"without nuts\" land close together. So I run a keyword search next to it, use real filters for things like price or country, and let a ranking model read both results." }
      ],
      s: "bank3 m_li_recs m_airbnb m_snap m_outer p_twotower p_ebr p_clip k_mf"
    },
    {
      id: "b-loss", group: "basics", imp: "more",
      title: "Losses, gradients and optimizers",
      why: "10 of 110 interview reports for machine learning engineers [[bank3]]. LinkedIn wanted the way from the likelihood to the gradient [[m_li_staff]]. Zoox asked if accuracy can be the loss [[m_zoox]], Moloco for small against full batches [[m_moloco]], Amazon why not AdamW [[m_amazon]], Snap which labels and losses fit several kinds of reactions [[m_snap_loss]].",
      what: "The loss turns \"how wrong is the model\" into one number that has a slope. Logistic regression uses the log loss, which asks: which weights make the labels that I saw most likely? Its gradient is short: prediction minus label, times the input. The optimizer decides how to step along it.",
      terms: ["log-loss", "sgd", "adam-optimizer", "ml-loss", "learning-rate", "regularization"],
      see: "design#t-mlsystem",
      table: { head: ["The answer you need", "Last step of the model", "Loss"], rows: [
        ["Yes or no", "One sigmoid", "Log loss, also called binary cross-entropy"],
        ["One of several classes", "Softmax: the chances add up to 1", "Cross-entropy"],
        ["Several can be true: click, share, hide", "One sigmoid for each", "One log loss for each, added up with weights"],
        ["A number, such as a price", "Nothing", "Squared error, or absolute error if a few values are extreme"]
      ] },
      more: [
        "**From likelihood to loss.** For one row, the chance of what happened is p if the label is 1, and 1 - p if it's 0. For all rows, multiply. The logarithm turns the product into a sum, and a minus sign turns \"as large as possible\" into \"as small as possible\". That's the log loss: -(y log p + (1 - y) log(1 - p)), averaged over the rows.",
        { title: "Optimizers", head: ["Name", "What it adds"], rows: [
          ["SGD", "One step against the gradient of a small batch"],
          ["Momentum", "Keeps a part of the last steps, so it rolls through small bumps"],
          ["RMSProp", "Divides by the recent size of the gradient, for each weight on its own"],
          ["Adam", "Momentum and RMSProp together, with a correction for the first steps [[p_adam]]"],
          ["AdamW", "Adam, but weight decay shrinks the weights directly and isn't part of the gradient [[p_adamw]]"]
        ] },
        "**Why small batches win.** With 100 times more rows, one step costs 100 times more, but the gradient is only 10 times more exact [[k_dlopt]]. So many rough steps beat a few exact ones."
      ],
      ex: { label: "The push of both losses, and a weight that never stops growing (run in Python 3.12 with NumPy 2.5)", code: "import numpy as np\nsigmoid = lambda z: 1 / (1 + np.exp(-z))\n\n# One row with label 1. How large is the push on z, the number before the sigmoid?\nfor p in (0.5, 0.1, 0.01):\n    print(f\"model says {p}: log loss {p - 1:.2f}, squared error {2 * (p - 1) * p * (1 - p):.2f}\")\n# model says 0.5: log loss -0.50, squared error -0.25\n# model says 0.1: log loss -0.90, squared error -0.16\n# model says 0.01: log loss -0.99, squared error -0.02\n\n# Two classes that one point separates perfectly\nx, y = np.array([-2, -1, 1, 2.0]), np.array([0, 0, 1, 1])\ndef train(steps, l2=0.0, rate=0.5):\n    w = 0.0\n    for _ in range(steps):\n        gradient = ((sigmoid(w * x) - y) * x).mean()         # prediction minus label, times input\n        w -= rate * (gradient + l2 * w)\n    return round(float(w), 2)\n\nprint([train(n) for n in (100, 10_000, 100_000)])            # [3.38, 7.83, 10.13]\nprint([train(n, l2=0.1) for n in (100, 10_000, 100_000)])    # [1.46, 1.46, 1.46]", note: "The truth is 1. If the model says 0.01, the log loss pushes with -0.99, squared error only with -0.02. Below, one point separates both classes. Without a penalty, the weight grows from 3.38 to 7.83 to 10.13. With one, it stays at 1.46." },
      breaks: [
        "**Accuracy as the loss.** It doesn't change when a weight moves a little, so there's no direction to go. Train with the log loss, and report accuracy or precision and recall.",
        "**Squared error after a sigmoid.** The slope is almost zero exactly where the model is sure and wrong [[k_dlloss]].",
        "**\"Adam is always better.\"** It's an easy start. For pictures, SGD with momentum often beat plain Adam on new data. AdamW can keep up [[p_adamw]]. So test both if the last bit counts."
      ],
      checks: [
        "Write down the log loss and its gradient without looking, in four lines.",
        "For three tasks: which last step, and which loss?",
        "Say in one sentence each what momentum, Adam and AdamW add."
      ],
      q: "Derive the loss of logistic regression and its gradient. Why not squared error?",
      a: "Logistic regression gives the chance that the label is 1: weights times inputs, plus a constant, through a sigmoid.\n\nI look for the weights that make the labels I saw most likely. For one row, the chance of what happened is p if the label is 1, and 1 minus p if it's 0. For all rows, I multiply. A product of many small numbers is hard to work with, so I take the logarithm, and it becomes a sum. With a minus in front, I can make it small. That's the log loss.\n\nFor the gradient, I need the slope of the sigmoid, which is p times 1 minus p. This part cancels out. What's left is short: prediction minus label, times the input, averaged over the rows. There's no direct formula for the best weights, so I go there in steps. The loss has only one valley, so I can't end up in a wrong one.\n\nWith squared error, p times 1 minus p doesn't cancel. If the truth is 1 and the model says 1%, the push is 0.02 instead of 0.99. So the model learns almost nothing from its worst mistakes, and the loss can have more than one valley.",
      short: "Logistic regression gives the chance that the label is 1. I look for the weights that make the labels I saw most likely, take the logarithm, and put a minus in front: that's the log loss. Its gradient is prediction minus label, times the input. With squared error, the slope of the sigmoid stays in the gradient. If the model is sure and wrong, that slope is almost zero, so it hardly learns.",
      points: [
        "**Likelihood.** Which weights make the labels that I saw most likely?",
        "**Log loss.** The logarithm turns the product into a sum, and the minus makes it something to minimize.",
        "**Gradient.** Prediction minus label, times the input, averaged over the rows.",
        "**One valley.** No direct formula, but gradient descent can't end up in a wrong one.",
        "**Not squared error.** Its slope is almost zero when the model is sure and wrong."
      ],
      basis: "know",
      next: [
        { q: "What happens if a straight line separates the classes perfectly?", a: "The weights never stop growing. Larger weights push every prediction closer to 0 or 1, and the loss gets a little smaller each time. So training has no natural end, and the model is far too sure. An L2 penalty helps, because large weights now cost something. So does stopping early [[k_lossreg]]. I'd also look for a leak, because real classes are rarely that clean." },
        { q: "Full batch, small batches, or one row at a time? And how large?", a: "A full batch gives the exact gradient, but one step costs the whole data set. One row is cheap and very noisy. A small batch lies in between, and a GPU computes it at once. I start with what fits into memory, and watch the validation loss and the time. With 100 times more rows, the gradient is only 10 times more exact [[k_dlopt]]. If I change the size a lot, I choose the learning rate again." },
        { q: "How does Adam work, and why would you take AdamW?", a: "Adam keeps two averages for each weight: one of its gradients, one of their squares. The step is the first, divided by the root of the second. So each weight has its own step size [[p_adam]]. In plain Adam, weight decay is added to the gradient and gets divided too, so weights with large gradients shrink less than they should. AdamW shrinks the weights directly [[p_adamw]]. For a transformer, I'd start with AdamW." },
        { q: "What happens if you use a loss for classes in a regression?", a: "Cross-entropy would need one class for each price. Then every wrong class is equally wrong, and the model doesn't know that 101 is closer to 100 than 500 is. Log loss doesn't work either, because it needs a number between 0 and 1. So I take squared error, or absolute error if a few values are extreme. One exception: I cut the price into ranges on purpose, to see the whole spread and not one number." },
        { q: "Users click, share and hide. Which labels and which losses?", a: "Three questions with yes or no, because one person can do all three. So one shared network has three outputs, each with a sigmoid and its own log loss. I add the losses with weights, or the many clicks drown the few shares. For the ranking, I combine the three chances into one score: a share counts more than a click, and a hide counts against. How much is the product team's decision, checked by an A/B test." }
      ],
      s: "bank3 m_li_staff m_zoox m_moloco m_amazon m_snap_loss k_dlloss k_dlopt k_lossreg p_adam p_adamw"
    },
    {
      id: "d-serve", group: "design", imp: "more",
      title: "Serving a model inside a request",
      why: "5 of 110 interview reports for machine learning engineers, from five employers [[bank3]]. Xometry gave a finished model and wanted answers in under 200 ms [[m_xometry]]. DoorDash, Reddit and Faire asked for the system or the platform around it [[m_doordash m_reddit_live m_faire]], Netflix for features that are fresh or a day old [[m_netflix]].",
      what: "A user waits, and the model is only one part of the way. The features must be fetched, the candidates found, the rules applied. So you plan the time first. Then you decide what can be computed before, and what the user sees when one part is late.",
      terms: ["feature-store", "training-serving-skew", "p99", "canary-deployment", "ml-inference"],
      see: "design#t-mlsystem",
      table: { head: ["200 ms, as an example", "Time", "If it's too late"], rows: [
        ["Network, there and back", "20 ms", "Run it in a region close to the users"],
        ["Features", "40 ms", "A default value that the model also saw in training"],
        ["Candidates", "30 ms", "The list from an hour ago"],
        ["Model", "70 ms", "Something simple, such as the best sellers"],
        ["Rules, such as \"in stock\"", "10 ms", "Leave the item out"],
        ["Reserve", "30 ms", "For the slowest requests"]
      ] },
      more: [
        "**Does it have to be live?** If all inputs are known before, score at night and only look the answer up. That's cheap and fast, and you can check the scores before anybody sees them. But a new user has no score, and the answers are hours old [[k_static]]. Often it's a mix: the candidates at night, the ranking live.",
        "**Old and fresh features.** Purchases of the last 90 days may be a day old. A job puts them into the online store each night. The page that the user saw a minute ago has to come with the request, or from a stream. So write down for each feature how old it may be. In Feast, that's its TTL. When serving, an older value still comes back, but it's marked as outside the maximum age [[k_feastview]].",
        "**A new model goes live in three steps.** First it gets a copy of the real requests, and nobody sees its answers. That shows errors and speed [[k_shadow]]. Then it gets a small share of the traffic, with an alarm that switches back [[k_smcanary]]. Then everybody."
      ],
      ex: { label: "One time limit for all features, with a default for what is late (run in Python 3.12)", code: "import concurrent.futures as cf, time\nDEFAULT = {\"bought_90d\": -1.0, \"seen_now\": -1.0}   # -1 stood for \"missing\" in training. A 0 would look real\nPOOL = {name: cf.ThreadPoolExecutor(8) for name in DEFAULT}    # own threads, so a slow source doesn't hold up the others\n\ndef features(user, sources, limit):                # limit: seconds for all of them together\n    jobs = {name: POOL[name].submit(read, user) for name, read in sources.items()}\n    cf.wait(jobs.values(), timeout=limit)\n    out, late = {}, []\n    for name, job in jobs.items():\n        if job.done() and not job.exception():\n            out[name] = job.result()\n        else:                                      # too late, or an error: go on without it\n            job.cancel()                           # in case it hasn't started yet\n            out[name] = DEFAULT[name]\n            late.append(name)\n    return out, late\n\ndef slow_source(user):\n    time.sleep(0.3)\n    return 7.0\n\nstart = time.perf_counter()\nfound, late = features(\"u1\", {\"bought_90d\": lambda u: 3.0, \"seen_now\": slow_source}, limit=0.04)\ntook = time.perf_counter() - start\nprint(found, \"late:\", late, \"within 60 ms:\", took < 0.06)\n# {'bought_90d': 3.0, 'seen_now': -1.0} late: ['seen_now'] within 60 ms: True", note: "The second source needs 300 ms, but the answer is ready after 40. Its value is then -1, which stood for \"missing\" in training, so the model knows it. A 0 would look like a real 0. Count how often a default is used. It's the first sign that a source is broken." },
      breaks: [
        "**Looking only at the model.** It takes 15 ms, but the user waits 400, because eight features are fetched one after the other. Fetch them at the same time.",
        "**The average.** With an average of 80 ms, one request in a hundred can still take two seconds. Look at the p99.",
        "**A default that the model has never seen.** Then a 0 for \"unknown\" looks like a real 0. Take a value that can't be real, or add a mark \"was missing\", and use the same in training."
      ],
      checks: [
        "Switch off one source of features in a test. Does the page still come?",
        "Send the same 1,000 rows through the training code and the live code. Are the scores equal?",
        "Read p95 and p99 under real load, not on your own computer."
      ],
      q: "A data scientist gives you a model. How do you serve it in under 200 milliseconds?",
      a: "First I ask if it has to be live. If all inputs are known before, I score at night and only look the answer up.\n\nIf it has to be live, I ask if 200 milliseconds is the average or the limit for nearly every request. Then I split the time, for example 20 for the network, 40 for the features, 30 for the candidates, 70 for the model, 10 for rules, and 30 in reserve.\n\nSlow features, such as purchases in 90 days, wait in an online store. Fresh ones, such as the last page, come with the request. I fetch them at the same time, with one limit for all. If one is late, I use a default that the model also saw in training.\n\nThe model runs as its own service, already loaded, on more than one server. If it's too slow under real load, I score fewer candidates or take a smaller model. If it fails, the user sees something simple, such as the best sellers.\n\nIt goes live in steps. First it gets a copy of the real requests, and nobody sees its answers. I compare its scores with those from training. Then a small share of the users, with an alarm that switches back. Then everybody.\n\nAfter that, I watch the p99, errors, defaults, and if the scores change.",
      short: "I ask first if it has to be live, or if I can score at night. If it's live, I split the 200 ms: network, features, candidates, model, rules, and a reserve. Features are fetched at the same time with one limit, and a late one gets a default that the model knows. If the model fails, the user sees something simple. It goes live with copied requests first, then a small share, then everybody.",
      points: [
        "**Live or not?** If all inputs are known before, score at night and look the answer up.",
        "**Split the time.** Network, features, candidates, model, rules, and a reserve.",
        "**Features.** Slow ones from the online store, fresh ones with the request, all with one time limit.",
        "**A plan for failure.** A default that the model knows, or something simple such as the best sellers.",
        "**In steps.** Copied requests first, then a small share with an alarm, then everybody."
      ],
      basis: "know",
      next: [
        { q: "It takes 400 milliseconds instead of 200. What do you do first?", a: "I measure each part, at the p99 and not on average. Very often it's the features, fetched one after the other. So I fetch them at the same time, and cache what changes slowly. Then the number of candidates: 200 instead of 1,000 is a fifth of the work. Then the model itself: a smaller one, fewer bits for each weight, or a faster program to run it. For that I save it as ONNX, an open file format, and ONNX Runtime optimizes it for the hardware [[onnx onnxrt]]. More servers help if there are many users. They don't make one request faster." },
        { q: "You add a new feature. How do you get its values for the past?", a: "I compute it again from the raw events, for each day as it was on that day, not with today's value. That's a backfill. Then the newest value of each user goes into the online store. In Feast, that's the command materialize, with a time range [[k_feastload]]. Both must come from the same code. Before I train on it, I check a few users by hand, because a wrong time zone is easy to miss." },
        { q: "What do you watch after the launch?", a: "Three things. The service: p95 and p99, errors, load. The inputs: how often a default was used, how old the features are, and if their spread still looks like in training. The answers: the spread of the scores each day, and the business number as soon as it's there. The real results can take weeks, so the first two have to warn me. And each alarm has one owner." },
        { q: "Why not put the model right into the web service?", a: "For a small model and one team, I would. It saves a call over the network. A service of its own pays off when the model needs a GPU, when several products use it, or when it changes more often than the web service. Then I can load a new version, compare it and go back without touching the rest. The price is one more call that can fail, so it gets a time limit too [[k_timeouts]]." }
      ],
      s: "bank3 m_xometry m_doordash m_reddit_live m_faire m_netflix k_static k_feastview k_feastload k_shadow k_smcanary k_timeouts"
    },
    {
      id: "b-gpus", group: "basics", imp: "more",
      title: "Training on several GPUs",
      why: "4 of 110 interview reports for machine learning engineers [[bank3]], and two for AI engineers. ByteDance asked about FSDP [[m_byte]], Amazon how GPUs exchange their results [[m_amazonai]], Roblox how backpropagation works in each kind [[m_roblox]], Scale AI for pipeline against sharded training [[n_scale]]. At Cursor, candidates wrote pipeline parallelism [[m_cursor]].",
      what: "First ask what is missing: time or memory. If the model fits on one GPU and is only slow, each GPU gets a copy and a part of the data. If it doesn't fit, the weights must be split. Every way of splitting costs traffic between the GPUs.",
      terms: ["data-parallelism", "fsdp", "ml-batch-size", "learning-rate"],
      see: "design#t-mlsystem",
      table: { head: ["Kind", "What is split", "When", "The price"], rows: [
        ["Data parallel (DDP)", "The batch. Every GPU has the whole model", "It fits on one GPU, but takes too long", "The gradients are averaged in every step [[k_ddp]]"],
        ["Sharded (FSDP, ZeRO)", "The weights, the gradients and the optimizer's values", "It doesn't fit on one GPU", "The weights of a layer are collected just before they are used [[k_fsdp]]"],
        ["Tensor parallel", "The matrices inside a layer", "Even one layer is too large", "Much traffic, so these GPUs should sit in one server [[p_megatron]]"],
        ["Pipeline", "Groups of layers, one after the other", "Many layers, on several servers", "GPUs wait for each other. Small pieces of the batch fill the gaps [[p_gpipe]]"]
      ] },
      more: [
        "**How much memory?** With Adam in 32 bits, each weight needs about 16 bytes: 4 for the weight, 4 for its gradient, 8 for Adam's two averages. So 7 billion weights need about 112 GB, and that's without the values that each layer passes on. Split over 8 GPUs, it's 14 GB each. The ZeRO paper gets the same total with mixed precision, 2 + 2 + 12 bytes: a trillion weights need about 16 terabytes [[p_zero]].",
        "**FSDP in PyTorch.** The first version is deprecated. Today, you call the function fully_shard, first on each layer and then on the whole model [[k_fsdp]].",
        { title: "Cheaper things to try first", items: [
          "**Mixed precision.** Many steps run in 16 bits [[k_amp]]. That's faster, and the values between the layers need less memory [[k_amprec]]. The 16 bytes for each weight stay.",
          "**Gradient accumulation.** Several small batches, then one step. It acts like a large batch.",
          "**Checkpointing of activations.** Throw away the values between the layers, and compute them again on the way back. Less memory, more computing [[k_ckpt]].",
          "**LoRA**, if you only tune a finished model. Then most weights need no gradient and no optimizer."
        ] }
      ],
      ex: { label: "The memory by hand, and why the average of four parts is right (run in Python 3.12)", code: "def gb(weights, gpus=1):                           # Adam in 32 bits: weight 4 + gradient 4 + two averages 8 bytes\n    return weights * 16 / gpus / 1e9\n\nprint(gb(7e9), \"GB on one GPU,\", gb(7e9, 8), \"GB each on 8\")          # 112.0 GB on one GPU, 14.0 GB each on 8\n\n# Data parallelism: four GPUs, and each one works on a quarter of the batch.\ndef gradient(w, rows):                             # squared error of y = w * x\n    return sum(2 * (w * x - y) * x for x, y in rows) / len(rows)\n\nrows = [(1, 3), (2, 5), (3, 7), (4, 10), (5, 9), (6, 13), (7, 15), (8, 17)]\nparts = [rows[i::4] for i in range(4)]             # each GPU gets its own rows\neach = [gradient(0.5, part) for part in parts]\nprint(each, \"average\", sum(each) / 4)              # [-35.0, -68.0, -97.0, -136.0] average -84.0\nprint(\"whole batch\", gradient(0.5, rows))          # whole batch -84.0", note: "Each GPU sees two of the eight rows and gets its own gradient. The average is exactly the gradient of the whole batch. So all copies take the same step and stay the same. That's true if all parts are equally large." },
      breaks: [
        "**DDP for a model that doesn't fit.** Every GPU still holds a full copy. More GPUs don't change that.",
        "**All GPUs read the same rows.** Then four GPUs do the same work. Each needs its own part, with a new order in every epoch. In PyTorch, that takes a DistributedSampler and a call to set_epoch [[k_ddpdata]].",
        "**Only the weights in the snapshot.** After a restart, Adam's averages are gone. Save the optimizer and the step too."
      ],
      checks: [
        "Say it out loud: 7 billion weights, Adam, 32 bits. How many gigabytes?",
        "One GPU, then two with the same total batch. The loss should look nearly the same.",
        "How busy are the GPUs? If they wait for data, more of them won't help."
      ],
      q: "Your model doesn't fit on one GPU, or training takes too long. What are your options?",
      a: "First I ask which of the two it is.\n\nIf the model fits and is only slow, I use data parallelism, DDP in PyTorch. Each GPU has a full copy and its own part of the batch. During the backward pass, the gradients are averaged over all GPUs. So all copies stay the same.\n\nIf it doesn't fit, DDP doesn't help, because every GPU still holds everything. So I work out the memory. With Adam in 32 bits, each weight needs about 16 bytes: the weight, its gradient, and two averages. Seven billion weights make about 112 gigabytes. FSDP splits all of that, so eight GPUs hold 14 gigabytes each, plus the values between the layers. The price is traffic, because the weights of a layer are collected just before they are used.\n\nFor very large models, there are two more ways. Tensor parallelism splits the matrices inside a layer. That needs so much traffic that these GPUs should sit in one server. Pipeline parallelism gives each GPU a group of layers.\n\nBefore any of that, I try what's cheap. Mixed precision and small batches, added up to a large one, save memory for the values between the layers. A smaller model saves it everywhere. And I save snapshots with the state of the optimizer, because one failed GPU can stop the whole job.",
      short: "I ask first if it's time or memory. If the model fits, I use data parallelism: each GPU has a copy and a part of the batch, and the gradients are averaged. If it doesn't fit, I work out the memory, about 16 bytes for each weight with Adam, and split everything with FSDP. For very large models, tensor and pipeline parallelism come on top. Before that, I try mixed precision, smaller batches and a smaller model.",
      points: [
        "**Time or memory?** That decides between copying the model and splitting it.",
        "**DDP.** A copy on each GPU, a part of the batch each, and averaged gradients.",
        "**The sum.** About 16 bytes for each weight with Adam in 32 bits, so 112 GB for 7 billion.",
        "**FSDP.** Splits weights, gradients and optimizer over the GPUs, and pays with traffic.",
        "**Cheap things first.** Mixed precision and small batches save memory between the layers. A smaller model saves it everywhere."
      ],
      basis: "know",
      next: [
        { q: "How do the GPUs exchange their gradients?", a: "With an operation called all-reduce: at the end, every GPU has the average of all gradients. PyTorch sends them in groups, as soon as a group is ready during the backward pass. So computing and sending overlap [[k_ddp]]. Many systems do it in a ring: each GPU passes pieces to its neighbor, until all have gone around [[p_ring]]. So what one GPU sends hardly grows with the number of GPUs." },
        { q: "You go from one GPU to eight. What happens to the batch size and the learning rate?", a: "If each GPU keeps its batch of 32, the total is 256. The gradient is less noisy, so larger steps are possible. A common rule for SGD: raise the learning rate by the same factor, here eight, and start with a short warm-up of small steps. Facebook trained a picture model like that, with 8,192 pictures per batch on 256 GPUs, without losing accuracy [[p_goyal]]. For Adam, a paper derives the root of the factor, here about 2.8 [[p_adamroot]]. Both are only a start, so I'd test two or three values." },
        { q: "One GPU fails after ten hours. What happens?", a: "With DDP, the whole job stops, because the others wait for its gradients. So I save snapshots on the way: the weights, the state of the optimizer, the step, and the place in the data. With --max-restarts set, torchrun starts all processes again [[k_elastic]], and my script loads the last snapshot [[k_torchrun]]. Each snapshot costs time, and each crash costs the work since the last one. I'd choose it so that a crash costs half an hour at most." },
        { q: "How does backpropagation work in each kind?", a: "The math is the same, only the place differs. With data parallelism, each GPU does the full way back for its own rows, and they average as they go. FSDP does the same, but collects each layer's weights just before its turn. In a pipeline, the last group of layers starts and sends its error to the GPU before it. With tensor parallelism, the GPUs of a layer add up their parts inside the layer, forward and backward." }
      ],
      s: "bank3 n_scale m_byte m_amazonai m_roblox m_cursor k_ddp k_ddpdata k_fsdp k_torchrun k_elastic k_amp k_amprec k_ckpt p_zero p_megatron p_gpipe p_goyal p_adamroot p_ring"
    },
    {
      id: "e-nolift", group: "evals", imp: "more",
      title: "Better offline, but not in the A/B test",
      why: "3 of 110 interview reports for machine learning engineers, from three employers [[bank3]]. LinkedIn asked what you check first when the A/B test shows nothing [[m_li_staff]], Yahoo what you do if the new model is worse online shortly before the launch [[m_yahoo]], and Airbnb what you do when the two numbers disagree [[m_airbnb]].",
      what: "On old data, the new model is better. With real users, it isn't. Then one of three things is wrong: the A/B test, the model that is really live, or the test on old data. Or all three are right, but the number that got better isn't the one that matters.",
      terms: ["ab-test", "training-serving-skew", "guardrail-metric", "roc-auc", "data-leakage"],
      see: "design#t-mlsystem",
      table: { head: ["Where", "What to check", "How"], rows: [
        ["The A/B test", "Groups as large as planned, enough users, no errors or slow pages in the new group", "Numbers of both groups side by side"],
        ["The live model", "The same row gets the same score in both places", "Score 1,000 logged requests again with the training code"],
        ["The features", "Values that are old, missing or computed in another way", "Compare each one with the training table"],
        ["The test on old data", "A random split, or clicks that the old model decided", "Test again on the week after the training data, with clicks corrected for the place"],
        ["The goal", "A better AUC doesn't have to sell more", "Earlier launches: did this number ever move the goal?"]
      ] },
      more: [
        "**Google splits the gap into three.** Training data against held-out data. Held-out data against the next day. The next day against live. The first two always exist, and you keep them small. The third should be zero, because the same row must get the same score. If it doesn't, it's probably an engineering mistake [[rulesml]].",
        "**The old model decided the data.** What was never shown can't have a click. If the new model puts such an item first, the old data calls it a mistake. So the test on old data likes models that behave like the old one.",
        "**It's normal that the two disagree.** Booking.com compared 23 pairs of models that went live. Between the gain on old data and the gain for the business, there was no clear link: a correlation of -0.1, with a 90% interval from -0.45 to 0.27 [[p_booking]]. That's one company, but it shows why the A/B test decides."
      ],
      ex: { label: "The same requests with the logged values and with the training values (run in Python 3.12)", code: "# The same 6 requests: with the values logged while serving, and with the values of the training table\nlive = [{\"price\": 20, \"bought_90d\": 0}, {\"price\": 35, \"bought_90d\": 0}, {\"price\": 12, \"bought_90d\": 0},\n        {\"price\": 50, \"bought_90d\": 2}, {\"price\": 8, \"bought_90d\": 0}, {\"price\": 27, \"bought_90d\": 0}]\ntable = [{\"price\": 20, \"bought_90d\": 3}, {\"price\": 35, \"bought_90d\": 0}, {\"price\": 12, \"bought_90d\": 5},\n         {\"price\": 50, \"bought_90d\": 2}, {\"price\": 8, \"bought_90d\": 1}, {\"price\": 27, \"bought_90d\": 4}]\n\ndef model(row):\n    return round(0.02 + 0.001 * row[\"price\"] + 0.03 * row[\"bought_90d\"], 3)\n\nsame = sum(model(a) == model(b) for a, b in zip(live, table))\nprint(f\"same score in both places: {same} of {len(live)}\")   # same score in both places: 2 of 6\nfor name in live[0]:\n    other = sum(a[name] != b[name] for a, b in zip(live, table))\n    print(f\"{name}: {other} of {len(live)} rows differ\")\n# price: 0 of 6 rows differ\n# bought_90d: 4 of 6 rows differ", note: "Made-up rows. The price is the same in both places. But bought_90d is 0 in most live rows, because the job that fills the online store didn't run. The model is fine. It just never got the number." },
      breaks: [
        "**\"Then the A/B test must be wrong.\"** Maybe it is. Check it like everything else, and don't assume it.",
        "**Looking at ten numbers until one is better.** With ten independent numbers at the usual 5% level, one shows a difference by luck in about 4 of 10 tests, and in about 2 of 10 it looks better. Agree on one before the start.",
        "**Shipping it because the work is done.** A model that doesn't help still has to be run, watched and repaired."
      ],
      checks: [
        "Score the same 1,000 rows in both places.",
        "For each feature: the share of missing values, live and in training.",
        "An A/A test: with the same model in both groups, there should be no difference. At the 5% level, about 1 in 20 such tests still shows one by luck."
      ],
      q: "Your new model wins offline, but the A/B test shows nothing, or gets worse. What do you check?",
      a: "I go from the cheap checks to the expensive ones.\n\nFirst the A/B test. Are both groups as large as planned? Were there enough users to see an effect of this size? Did the new group get errors or slower pages? A better model that takes 100 milliseconds longer can lose.\n\nThen I check that the live model is the one I tested. I score logged requests again with the training code. The same row must get the same score. If it doesn't, I compare the features one by one. Often a value is old or missing.\n\nThen I ask if the test on old data was fair. With a random split, the model has seen the future. And the old model decided which items could get a click at all. So I test again on the week after the training data, with clicks corrected for the place. For items that were never shown, only the A/B test can tell.\n\nIf all of that is fine, my offline number may be the wrong one: a better AUC doesn't have to mean more sales. Then I look back at earlier launches for a number that does.\n\nI ship only if the number moves that we agreed on before. A flat result with a narrow interval still helps: it says that this hardly matters to our users.",
      short: "I go from cheap to expensive. First the A/B test: group sizes, enough users, errors, slower pages. Then the live model: logged requests must get the same score with the training code, or a feature is old or missing. Then the test on old data: was it split by time, and what did the old model show? If all is fine, my offline number may not move the business. I ship only if the agreed number moves.",
      points: [
        "**The A/B test.** Group sizes, enough users, errors and slower pages.",
        "**The live model.** The same row must get the same score in both places.",
        "**The features.** An old or missing value is a very common cause.",
        "**The test on old data.** Split by time, and remember who decided what was shown.",
        "**The goal.** A better AUC doesn't have to sell more. Ship only if the agreed number moves."
      ],
      basis: "know",
      next: [
        { q: "The launch is in two days, and your manager wants to ship it anyway. What do you say?", a: "I say in two sentences what we know: better on old data, worse for real users. Then I offer a choice. We launch with the old model, so the date stays. Or we give the new one to 5% of the users and go on looking for the cause. If the loss is small and the date matters more, that's my manager's decision. But the number has to be on the table, and I write down what we decided." },
        { q: "How do you make the test on old data more like real life?", a: "Three things. I split by time, so the model never sees the future. I train on the features that were logged while serving, not on a table that was built later [[rulesml]]. And I show a small share of users a few random items, so I learn about items that the old model would never have shown. Then I look back: did my offline number predict the last five A/B tests? If not, I change the number." },
        { q: "Is a flat A/B test a failure?", a: "No. It says that there's no effect, or that it's smaller than the test could see. So I look at the interval. From -0.1% to +0.1%, I can stop. From -3% to +5%, the test was too small. A flat result can even be enough, if the new model is cheaper or easier to run. But then I ask another question, \"is it not worse?\", with a limit that we set before the test." },
        { q: "What do you log while serving, so that you can find such a problem?", a: "For each request: an id, the time, the version of the model, every feature as the model got it, the score, and the place of the item. Later comes what the user did. With that, I can score any request again and find the first feature that differs. The next model can train on what the live one really saw. If that's too much data, a small share is enough for the check [[rulesml]]. Personal data stays out, or becomes an id." }
      ],
      s: "bank3 m_li_staff m_yahoo m_airbnb rulesml p_booking"
    },
    {
      id: "b-debug", group: "basics", imp: "more",
      title: "The loss is NaN, or the model doesn't learn",
      why: "3 of 110 interview reports for machine learning engineers [[bank3]]. LinkedIn gave a logistic regression with bugs to repair [[m_li_bugs]], Zoox asked what makes a loss NaN and how you find it [[m_zoox]], and OpenAI had a bug in each of four marked parts of a transformer [[m_openai]].",
      what: "With a bug, training code often still runs. It only learns worse, and nothing tells you. So you don't read the code from top to bottom and hope. You make it small and repeatable, and check numbers that you know before.",
      terms: ["ml-loss", "learning-rate", "overfitting", "ml-batch-size", "log-loss"],
      see: "design#t-mlsystem",
      table: { head: ["What you see", "Likely causes", "The check"], rows: [
        ["NaN after some steps", "Learning rate too high, gradients explode", "Print the size of the gradients. Clip them, or take a tenth of the rate"],
        ["NaN in the first step", "A gap in the data, a division by zero, a log of zero", "Look at the inputs, then at the output of each layer"],
        ["First loss far from guessing", "Start values too large, a sum instead of an average", "With 10 classes, it should be about 2.3 [[k_cscheck]]"],
        ["The loss stays flat", "Gradients are cut off, or labels don't belong to their inputs", "Learn 20 examples by heart [[k_cscheck]], and read some inputs next to their labels"],
        ["Good in training, bad in the test", "Overfitting, or the test runs in training mode", "Call model.eval(), and prepare both in the same way"]
      ] },
      more: [
        { title: "Bugs that give no error", items: [
          "**Softmax before the cross-entropy loss.** PyTorch's loss wants the raw scores [[k_ce]]. With a softmax before it and 10 classes, the loss can't go below 1.46.",
          "**Shapes (N, 1) and (N,).** The difference is a table of N by N, and its average looks normal.",
          "**The mask the wrong way round.** In scaled_dot_product_attention, True means \"may look\" [[k_sdpa]]. In MultiheadAttention, True means \"hide\" [[k_mha]].",
          "**Labels moved twice.** A language model learns the next token. Models from Hugging Face move the labels by one on their own [[k_hfshift]].",
          "**Old gradients.** Without zero_grad(), each step adds to the last one."
        ] },
        "**Where does a NaN come from?** Zero divided by zero, infinity minus infinity, zero times the log of zero, or a softmax over a row where everything is hidden. After that, everything it touches is NaN too. So look for the first step and the first layer, not the last one: check the output of each layer with torch.isfinite. If the loss is still a normal number and only the gradients turn NaN, torch.autograd.set_detect_anomaly(True) stops there and shows the line. It's slow, so use it only for the search [[k_autograd]]."
      ],
      ex: { label: "Check a gradient that you wrote yourself (run in Python 3.12 with NumPy 2.5)", code: "import numpy as np\nsigmoid = lambda z: 1 / (1 + np.exp(-z))\n\ndef loss(w, X, y):\n    p = sigmoid(X @ w)\n    return -(y * np.log(p) + (1 - y) * np.log(1 - p)).mean()\n\ndef broken(w, X, y):                               # two bugs: the sign, and no average\n    return X.T @ (y - sigmoid(X @ w))\n\ndef right(w, X, y):\n    return X.T @ (sigmoid(X @ w) - y) / len(y)\n\ndef slope(w, X, y, e=1e-5):                        # move each weight a tiny bit and look at the loss\n    return np.array([(loss(w + e * one, X, y) - loss(w - e * one, X, y)) / (2 * e) for one in np.eye(len(w))])\n\nrng = np.random.default_rng(0)\nX, w = rng.normal(size=(20, 3)), np.array([0.2, -0.1, 0.3])\ny = (X[:, 0] > 0).astype(float)\nprint(\"slope \", slope(w, X, y).round(3))           # slope  [-0.428 -0.024  0.065]\nprint(\"broken\", broken(w, X, y).round(3))          # broken [ 8.559  0.482 -1.301]\nprint(\"right \", right(w, X, y).round(3))           # right  [-0.428 -0.024  0.065]\nprint(\"10 classes:\", round(float(np.log(10)), 2))  # 10 classes: 2.3", note: "The broken one has the wrong sign and is 20 times too large, because the average over 20 rows is missing. The right one gives the same three numbers twice. The last line: before training, a model with 10 classes should have a loss of about 2.3." },
      breaks: [
        "**Another learning rate as the first idea.** It can hide the bug, and you find it again in three weeks.",
        "**Searching with the whole data set.** Then each try takes an hour. Make it so small that a try takes ten seconds.",
        "**Changing two things at once.** Then you don't know which one it was."
      ],
      checks: [
        "Can the model learn 20 examples by heart?",
        "Print the shape after every line of the forward pass, once.",
        "What should the loss be before training, with 2, 10 and 1,000 classes? (0.69, 2.3 and 6.9)"
      ],
      q: "The loss becomes NaN, or the model doesn't learn. How do you find the bug?",
      a: "First I make it small and repeatable: a fixed seed, one batch, no dropout. Then each try takes seconds.\n\nIf it doesn't learn, I check numbers that I know before. Before training, the loss should be what pure guessing gives. With 10 classes, that's about 2.3. Then I let the model learn 20 examples by heart. If the loss doesn't go close to zero, the code or the learning rate is wrong. If it does, mixed-up labels or a missing mask can still hide.\n\nSo I follow the data through the code. Do the shapes fit? Is the softmax on the right axis? Does the mask hide the right places? Do the labels still belong to their inputs? In the training loop, the loss gets raw scores, old gradients are cleared, and only the test runs in evaluation mode.\n\nFor NaN, I look for the first step where it appears, and for the first layer whose output has one. The usual causes are a learning rate that's too high, a log of zero, a division by zero, or a gap in the inputs. I print the size of the gradients too. If only they have a NaN, PyTorch's anomaly detection names the operation.\n\nI change one thing at a time. And when I've found it, I write a small test, so it doesn't come back.",
      short: "I make it small and repeatable: a fixed seed, one batch, no dropout. Before training, the loss should be what guessing gives, about 2.3 with 10 classes. Then the model must learn 20 examples by heart. In any case, I follow the data: shapes, softmax, mask, labels, and the training loop. For NaN, I look for the first step where it appears: a high learning rate, a log of zero, or a gap in the inputs.",
      points: [
        "**Small and repeatable.** A fixed seed, one batch, no dropout.",
        "**Known numbers.** The loss before training, and 20 examples learned by heart.",
        "**Follow the data.** Shapes, the axis of the softmax, the mask, and the labels.",
        "**The loop.** Raw scores into the loss, old gradients cleared, the right mode.",
        "**NaN.** Find the first step, then look at the learning rate, logs, divisions and gaps."
      ],
      basis: "know",
      next: [
        { q: "You get somebody else's transformer, and it learns badly. Where do you look?", a: "At four places where a bug gives no error. The attention scores: divided by the root of the key size, and the softmax goes over the keys. The mask: no token may see what comes after it. I test that. If I change the last token, the outputs before it must stay the same. The labels: moved by one, once and not twice. And the shortcuts: each block adds its result to the input and doesn't replace it." },
        { q: "How do you check a gradient that you wrote yourself?", a: "I move one weight up a tiny bit, then down, and see how much the loss changes. The change divided by the distance is the slope. It must be nearly the same as my gradient for this weight. A wrong sign or a missing average shows at once. I do it with 64 bits, for a few weights, and without dropout, because dropout changes the loss each time [[k_cscheck]]." },
        { q: "The loss goes down nicely, but the model is still bad. What now?", a: "Then the training may be right and the task is wrong. I look at the predictions, not the loss. Always the same class? Then the classes may be uneven, or the inputs don't get through. Good in training and bad in the test? Then it learned by heart, or the test data is prepared differently. Are the labels right? I read 50 by hand. And I compare with a simple rule. If that's just as good, the inputs may not hold the answer." },
        { q: "The NaN shows up only with mixed precision. Why?", a: "The 16-bit format float16 holds a much smaller range than 32 bits. A large value becomes infinity, and a tiny gradient becomes zero. PyTorch's gradient scaler multiplies the loss first, so the tiny gradients survive [[k_amp]]. If it finds an infinity or a NaN, it skips that step [[k_amprec]], so a few skipped steps are normal. If it doesn't stop, I run the layer with the large values in 32 bits, or use bfloat16, which has about the range of 32 bits." }
      ],
      s: "bank3 m_li_bugs m_zoox m_openai k_cscheck k_autograd k_ce k_sdpa k_mha k_hfshift k_amp k_amprec"
    },
    {
      id: "c-model", group: "basics", imp: "more",
      title: "From a raw table to a first model",
      why: "7 of 110 interview reports for machine learning engineers [[bank3]]. Reddit gave a table with gaps and uneven classes, and the candidate built two models [[m_reddit_table]]. Roblox asked for a full pipeline for a price [[m_roblox]], and Stripe for the whole way, with outliers, double rows, text columns and calibration [[m_stripe]].",
      what: "You get a table and a question, such as: will this order come back? They want a clean first version, not the best model. Look at the data, split it before anything is learned from it, put all steps into one pipeline, beat a simple guess, and say what you'd do next.",
      terms: ["data-splits", "data-leakage", "one-hot-encoding", "imputation", "random-forest", "pr-auc"],
      see: "design#t-mlsystem",
      table: { head: ["Step", "What you do", "What you say while you do it"], rows: [
        ["Look", "Rows, types, gaps, double rows, the share of \"yes\"", "\"16% come back, so accuracy won't tell me much\""],
        ["Split", "20% aside, with the same share of \"yes\". By time, if there's a date", "\"I compare on the training rows, and touch these once, at the end\""],
        ["Prepare", "Fill gaps and turn text into numbers, inside a pipeline", "\"The median comes from the training rows only\""],
        ["Two models", "Logistic regression first, then trees", "\"The simple one shows if the other is worth it\""],
        ["Measure", "AUC and average precision, next to guessing", "\"0.39, where guessing gives 0.16\""]
      ] },
      more: [
        "**Text columns.** With a few values, such as S, M and L, make one column for each (one-hot). With thousands, such as cities, put the rare ones together, or replace each city by the average result of its rows. That average must not include the row itself. scikit-learn's TargetEncoder takes care of it in fit_transform [[k_skprep]].",
        "**Gaps.** Fill them with the median, and add a column that says \"was missing\". That mark often helps the prediction [[k_skimp]]. Some boosted trees take gaps as they are, for example HistGradientBoostingClassifier [[k_sktrees]].",
        "**Uneven classes.** Balanced class weights find more of the rare class, but the chances are no longer true. In the example below, 16.5% of the test orders came back. The plain model predicts 17% on average. With balanced weights, it's 45%, at the same AUC. So leave the weights out if you need real chances, or calibrate after it [[k_skcal]]."
      ],
      ex: { label: "The whole way in one file (run in Python 3.12 with pandas 3.1 and scikit-learn 1.10)", code: "import numpy as np, pandas as pd\nfrom sklearn.compose import make_column_transformer\nfrom sklearn.ensemble import RandomForestClassifier\nfrom sklearn.impute import SimpleImputer\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.metrics import average_precision_score, roc_auc_score\nfrom sklearn.model_selection import cross_val_score, train_test_split\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import OneHotEncoder, StandardScaler\n\nrng, n = np.random.default_rng(0), 4000            # a made-up table of 4,000 orders, with gaps and double rows\ndf = pd.DataFrame({\"order\": range(n), \"price\": rng.gamma(2, 40, n).round(2),\n                   \"size\": rng.choice([\"S\", \"M\", \"L\"], n), \"days\": rng.integers(1, 15, n)})\nchance = 1 / (1 + np.exp(3.2 - 0.012 * df[\"price\"] - 1.2 * (df[\"size\"] == \"S\")))\ndf[\"returned\"] = (rng.random(n) < chance).astype(int)\ndf.loc[rng.random(n) < 0.1, \"price\"] = np.nan\ndf = pd.concat([df, df.head(50)])\n\n# 1. Look first\nprint(df.shape, \"gaps\", df[\"price\"].isna().mean().round(2), \"doubles\", df.duplicated(\"order\").sum(),\n      \"returned\", df[\"returned\"].mean().round(2))  # (4050, 5) gaps 0.1 doubles 50 returned 0.16\ndf = df.drop_duplicates(\"order\")\n\n# 2. Split before anything is learned from the data. The order number is no input.\nX, y = df[[\"price\", \"days\", \"size\"]], df[\"returned\"]\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, stratify=y, random_state=0)\n\n# 3. All steps in one pipeline, so the test rows teach it nothing\nnumbers = make_pipeline(SimpleImputer(strategy=\"median\", add_indicator=True), StandardScaler())\nprepare = make_column_transformer((numbers, [\"price\", \"days\"]), (OneHotEncoder(handle_unknown=\"ignore\"), [\"size\"]))\n\n# 4. Two models, compared on the training rows only (cross-validation: 5 times, one fifth is held back)\nsimple, trees = (make_pipeline(prepare, model) for model in\n                 (LogisticRegression(), RandomForestClassifier(300, min_samples_leaf=20, random_state=0)))\nfor name, model in ((\"simple\", simple), (\"trees\", trees)):\n    print(name, cross_val_score(model, X_train, y_train, cv=5, scoring=\"roc_auc\").mean().round(2))\n# simple 0.72\n# trees 0.71\n\n# 5. The test rows, once, for the one that I chose\np = simple.fit(X_train, y_train).predict_proba(X_test)[:, 1]\nprint(\"test\", round(roc_auc_score(y_test, p), 2), round(average_precision_score(y_test, p), 2))\nprint(\"guessing 0.5\", round(y_test.mean(), 2))     # AUC and average precision\n# test 0.74 0.39\n# guessing 0.5 0.16", note: "The table is made up. The simple model is as good as the trees here, because the data was built from a simple rule. So I take it, and only then look at the test rows. Average precision is the one to watch for the rare class: guessing gives 0.16." },
      breaks: [
        "**Filling the gaps before the split.** Then the median already knows the test rows. Put it into the pipeline.",
        "**The order number as an input.** Trees learn single rows by heart. And look for columns that are filled in later, such as the date of the refund.",
        "**Tuning for half an hour.** A finished simple version with one honest number is better than a half-finished clever one."
      ],
      checks: [
        "Shuffle the labels of the whole table before the split, and run everything again. The AUC should be close to 0.5.",
        "Look at the most important inputs. Is one of them the answer in disguise?",
        "Does the whole file run again from the start?"
      ],
      q: "You get a table with gaps, double rows and text columns. Build a first model that predicts if an order comes back.",
      a: "I'd talk while I work, in five steps.\n\nFirst I look: how many rows, which types, where the gaps are, and how many orders came back. Say it's 16%. Then accuracy tells me little, because \"nothing comes back\" is already 84% right. I remove double rows. And I ask which columns are known at the moment of the order.\n\nThen I split, before anything is learned from the data. If there's a date, I test on the newest rows. If not, I take 20% at random, with the same share of returns.\n\nThen I prepare the columns in one pipeline. Numbers get the median and a mark for \"was missing\". Text with few values gets one column for each value. All of that is learned from the training rows only.\n\nThen two models: logistic regression as a simple start, and a random forest. I compare them on the training rows with cross-validation: five times, and each time another fifth is held back. If both are about equal, I take the simple one, because I can explain it.\n\nThe test rows come once, at the end: AUC and average precision, next to pure guessing. I say what I see. Next I'd read the mistakes of the model and build better inputs, such as how often this customer sent something back before. Tuning comes last.",
      short: "Five steps, and I talk while I work. I look at rows, gaps, doubles and the share of returns. I split before anything is learned, by time if there's a date. One pipeline fills gaps and turns text into numbers, from the training rows only. I compare logistic regression and a random forest on the training rows, and take the simple one if they are about equal. The test rows come once, at the end, next to pure guessing. Then I say what I'd do next.",
      points: [
        "**Look.** Rows, types, gaps, doubles, and the share of \"yes\".",
        "**Split.** Before anything is learned from the data, and by time if there's a date.",
        "**One pipeline.** Gaps and text columns, learned from the training rows only.",
        "**Two models.** A simple one first, then trees, compared on the training rows. The test rows come once, at the end.",
        "**Say what's next.** Read the mistakes, build better inputs, and tune last."
      ],
      basis: "know",
      next: [
        { q: "How do you fill the gaps?", a: "First I ask why the value is missing. If the gap has a reason, the reason is information, so I always add a mark. For numbers, I take the median of the training rows. For text, \"unknown\" is a value of its own. Guessing the gap from the other columns is more work and often brings little [[k_skimp]]. And if a column is almost empty, I leave it out and say so." },
        { q: "Logistic regression or a random forest?", a: "Logistic regression is fast, needs little data, and gives one weight for each input. But it only adds things up. If size S matters only for expensive orders, I have to build that input myself. A forest finds such combinations and doesn't care about the scale. It's larger and harder to explain. With few rows, or if I must explain each decision, I take the first. With many rows, I'd also try boosted trees." },
        { q: "Your model says 45%, but only 17% come back. What's wrong?", a: "The order may still be right, but the number isn't a real chance. The usual reason is balanced class weights, or that I trained on a sample with more returns. I leave the weights out. Or I fit a small correction on rows that the model hasn't seen, with CalibratedClassifierCV: sigmoid for few rows, isotonic for more than about a thousand [[k_skcal]]. Then I group the predictions and compare each group with the real share. The AUC hardly changes." },
        { q: "Which inputs would you build?", a: "Only from what is known when the order comes in. The customer: earlier orders, and the share that came back. The item: how often it comes back, also in this size. The order: a discount, a gift, the same shirt in two sizes. The time: first order, or before the holidays. For each one, I ask if I knew it at that moment. The share of returns has to stop the day before, or the answer leaks in." },
        { q: "One column has 5,000 different cities. What do you do?", a: "One column for each gives 5,000 inputs, and most are almost empty. I'd first put the rare ones together, for example all cities with fewer than 20 orders. scikit-learn does that with min_frequency. Or I replace each city by its share of returns, pulled toward the overall share if it has few orders. The row itself must not count, or the answer leaks in. TargetEncoder takes care of that in fit_transform [[k_skprep]]." }
      ],
      s: "bank3 m_reddit_table m_roblox m_stripe k_skprep k_skimp k_sktrees k_skcal"
    }
  ]);
})();

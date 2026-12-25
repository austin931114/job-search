# Machine learning engineer: a plan of its own (2026-12-24)

`research/65-check-ai-design-business.md` found that machine learning engineers had no plan, only a line in the plan of the AI engineer, and that seven topics were missing for them (gaps 1, 2, 3, 5, 6, 7 and 8). This note says what was done, what candidates report, how it was counted, and what is still open.

## What is new on the site

- **A new job, "Machine learning engineer"** (`ml-eng` in `site/data/paths.js`). It opens for titles such as Machine Learning Engineer, ML Engineer, MLOps Engineer, and Software Engineer or Research Engineer with "Machine Learning" behind it. "AI Engineer", "AI/ML Engineer" and "Applied AI Engineer" still open the AI engineer.
- **Eight new questions** in `site/data/interview/aieng-topics-9.js`:

| Question | What it answers | Gap in report 65 | Reports |
|---|---|---|---|
| `aieng#d-rank` | Learn a ranking from clicks: position bias, late labels, calibration, NDCG | 1 | 13 |
| `aieng#d-towers` | Find the first few hundred items: two towers, negatives, recall | 2 | 6 |
| `aieng#b-loss` | Log loss and its gradient, why not squared error, SGD and Adam | 3 | 10 |
| `aieng#d-serve` | Serve a model inside 200 milliseconds | 5 | 5 |
| `aieng#b-gpus` | Train on several GPUs: DDP, FSDP, tensor and pipeline parallelism | 6 | 4 |
| `aieng#e-nolift` | Better on old data, but the A/B test shows nothing | 7 | 3 |
| `aieng#b-debug` | The loss is NaN, or the model doesn't learn | 8 | 3 |
| `aieng#c-model` | A first model from a raw table | 13, under "Useful" | 7 |

- **Three new topics** hold them, together with questions that were there before: "Train a neural network: loss, optimizer, GPUs and bugs" (`ml-train`), "Recommendations and ranking" (`ml-rank`), and "A model in production: the whole system, speed and live tests" (`ml-live`). The topic `ml-basics` is now called "Machine learning basics: trees, overfitting and metrics".
- **6 tasks** (`site/data/scen/ml-eng.js`), 4 with code and 2 designs, **16 quiz questions** (`site/data/q/ml-eng.js`), **17 words** (`site/data/t/ml-eng.js`), and 20 concepts for the cheat sheet.
- **Follow-ups in older answers:** distillation in `aieng#b-lab` (gap 12), FlashAttention in `aieng#b-kv` (gap 15), and harmful posts in `design#mlsystem` (gap 11, in short).

## What the plan starts with

Technical round, one day left, nothing practiced yet. The number says how many reports of this job ask it in this round.

| Place | Question | Reports |
|---|---|---|
| 1 | A project that you built (`aieng#ps-project`) | 39 |
| 2 | How to start on a coding problem (`coding#cue`) | 17 |
| 3 | Bias, variance and overfitting (`aieng#b-fit`) | 16 |
| 4 | What a transformer is (`aieng#b-transformer`) | 15 |
| 5 | Design a recommendation system (`aieng#d-recsys`) | 18 |
| 6 | The loss of logistic regression (`aieng#b-loss`) | 10 |
| 7 | A model that predicts who will cancel (`design#mlsystem`) | 13 |
| 8 | Design a system that answers from documents (`design#rag`) | 5 |
| 9 | Shortest way in a grid (`coding#bfs`) | 8 |
| 10 | A ranking from clicks (`aieng#d-rank`) | 13 |

The order comes only from reports. A question also gets a part of the reports of its topic, and no set has more than two questions of one topic. So a question with fewer reports can stand before one with more. `aieng#e-nolift` stands at place 76 and `aieng#b-debug` at 87, because only 3 reports ask each of them.

## What candidates report

A report is one page and one year. One report can name several questions. There are **110 reports**: 82 from 2026, 27 from 2025 and 1 from 2024.

| Part of the process | Reports | Share |
|---|---|---|
| Coding | 67 | 61% |
| Knowledge of machine learning | 58 | 53% |
| Design of a system | 55 | 50% |
| ... of these, recommendations, a feed, ads or search | 29 | 26% |
| A project of your own | 49 | 45% |
| Questions about you | 49 | 45% |
| Final round | 37 | 34% |
| Model code by hand, a model on a small table, or a bug in training code | 18 | 16% |
| Online test | 11 | 10% |
| Coding with an AI assistant that is allowed | 9 | 8% |
| Take-home | 4 | 4% |

- **Knowledge, in detail:** classic models or networks 40 reports, language models 32, transformers or the KV cache 18.
- **Design, in detail:** 39 reports ask for a machine learning system, 13 for an assistant or an agent.
- **Where they come from:** 70 from PracHub and 32 from aced.io. The other 8 are from FastPrep (3), Glassdoor (2), 1Point3Acres (2) and a blog.
- **How they were read:** 61 reports from 2025 and 2026 were read for this plan. They stand in `research_notes/Asked questions by job/ml-engineer.json`, in our own words. The other 49 were in our data before, most of them counted for the AI engineer.
- **Left out:** two pages whose questions already stand in `rq-ai-engineer.json`.

## What changed for the AI engineer

Until now, reports by machine learning engineers counted for the AI engineer. 40 reports moved to the new job. 504 of 544 are left, and 8 of these name machine learning in their title.

| Question, technical round of the AI engineer | Place before | Place now |
|---|---|---|
| The first five questions | 1 to 5 | the same |
| Shortest way in a grid (`coding#bfs`) | 42 | 16 |
| Two numbers with a given sum (`coding#hashmap`) | 16 | 28 |
| KV cache (`aieng#b-kv`) | 22 | 67 |

The KV cache falls that far because 4 of its 15 reports belong to machine learning engineers. So two other questions of the same topic now stand before it: examples in the prompt (`aieng#b-shots`, 15 reports) and methods such as DPO (`aieng#b-lab`, 14).

In the technical round, the data scientist keeps the first 8 questions, solutions and data analyst the first 28, and every other job at least the first 39. The online test and the first call change earlier for the AI engineer (after question 2 and 13).

## Titles

The rule for titles was tried on 279 open machine learning postings from December 2026: 207 open the new job, 40 stay with the AI engineer (such as "AI/ML Engineer"), 19 open the data scientist, 7 DevOps, 3 the software engineer, 2 the data analyst, and 1 nothing. Before, 11 of them opened no job at all.

## Tools

45 of these postings, in the United States and at most 2 for each employer (40 employers), counted in the same way as for the other jobs in `research/75-specialties-and-tools-for-every-job-2026-12-24.md`. Of 100 postings, 80 name Python, 56 PyTorch, 29 SQL, 22 AWS, 20 C++, 13 Java, 13 Spark. 16 more tools are named less often. The Claude and OpenAI interfaces were left out: 2 postings name them, but one is the employer's own product and the other means a coding assistant.

## Sources of the new answers

All pages were opened on December 24, 2026. Each answer on the site shows its own links.

- **Ranking and finding items:** [Google, Rules of ML](https://developers.google.com/machine-learning/guides/rules-of-ml), [learning from biased clicks](https://arxiv.org/abs/1608.04468), [XGBoost, learning to rank](https://xgboost.readthedocs.io/en/stable/tutorials/learning_to_rank.html), [predicting clicks at Facebook](https://quinonero.net/Publications/predicting-clicks-facebook.pdf), [Google, two-tower models](https://developers.google.com/machine-learning/recommendation/dnn/softmax), [correcting for popular items](https://research.google/pubs/sampling-bias-corrected-neural-modeling-for-large-corpus-item-recommendations/), [search at Facebook](https://arxiv.org/abs/2006.11632).
- **Training:** Deep Learning book, [chapter 6](https://www.deeplearningbook.org/contents/mlp.html) and [chapter 8](https://www.deeplearningbook.org/contents/optimization.html), [Adam](https://arxiv.org/abs/1412.6980), [AdamW](https://arxiv.org/abs/1711.05101), PyTorch on [DDP](https://docs.pytorch.org/docs/2.16/notes/ddp.html) and [FSDP](https://docs.pytorch.org/tutorials/intermediate/FSDP_tutorial.html), [ZeRO](https://arxiv.org/abs/1910.02054), [Megatron](https://arxiv.org/abs/2104.04473), [Stanford, checks before training](https://cs231n.github.io/neural-networks-3/).
- **Live models:** Google on [static or dynamic scores](https://developers.google.com/machine-learning/crash-course/production-ml-systems/static-vs-dynamic-inference), AWS on [shadow tests](https://docs.aws.amazon.com/sagemaker/latest/dg/shadow-tests.html), [Feast](https://docs.feast.dev/getting-started/concepts/feature-view), [Booking.com, 150 models](https://doi.org/10.1145/3292500.3330744).
- **Follow-ups:** [distillation](https://arxiv.org/abs/1503.02531), [FlashAttention](https://arxiv.org/abs/2205.14135).

**Not from a source, but chosen as an example:** how the 200 milliseconds are divided, the default value for a late feature, how long to wait for a late sale, the sizes of the test groups, and all numbers in the tasks and in the examples of the words.

## How it was checked

- All code in the answers and the tasks was run, with Python 3.12, NumPy 2.5, pandas 3.1, scikit-learn 1.10 and PyTorch 2.16. The results on the site are the printed ones.
- Nothing was run on several GPUs. What the site says about DDP and FSDP comes from the documentation of PyTorch and from the papers.
- The numbers from papers were compared with the text of the paper. The Booking.com paper was read from a copy.
- **A second reader**, an AI agent that hadn't written them, went through the eight answers on the same day: all 839 sentences, all 67 sources, and all eight code examples. The next part says what was wrong.

## What the second reader found

No answer was wrong at its core, and `aieng#d-towers` had nothing to correct. There were 28 points: 2 serious ones, 9 medium ones and 17 small ones. Each was checked again before the text was changed. These are the first 11:

| Question | What was wrong | What it says now |
|---|---|---|
| `aieng#b-debug` | PyTorch's anomaly detection as the way to find a NaN. If the NaN starts on the way forward, it only names the loss | Check the output of each layer. Anomaly detection helps when only the gradients turn NaN |
| `aieng#d-rank` | A place that is seen 0.3 times as often got the weight 0.3 | A click there counts 1 / 0.3 = 3.3 times |
| `aieng#d-rank`, `aieng#e-nolift` | A test on the raw clicks of a later week. They favor the ranking that was live then | The clicks are corrected for the place, and all lists are added up before dividing |
| `aieng#d-rank` | A purchase was the yes, but the model predicted a click | The model predicts the purchase |
| `aieng#c-model` | Two models were compared on the test rows | They are compared on the training rows, and the test rows come once |
| `aieng#c-model` | Shuffled labels as a check for leaks, but only in the training rows. In the example, the AUC then lands anywhere from 0.29 to 0.73 | All labels are shuffled before the split |
| `aieng#b-debug` | 20 examples by heart as a check for mixed-up labels. A model learns wrong labels by heart too | Also read some inputs next to their labels |
| `aieng#b-gpus` | Mixed precision and small batches against the 16 bytes for each weight | They save only the values between the layers |
| `aieng#b-gpus` | ZeRO counts 16 bytes "the same way" | The same total, but with mixed precision: 2 + 2 + 12 |
| `aieng#d-serve` | 0 as the default for a missing number of purchases, although 0 is a real value | -1, and each source has its own threads, so a slow one doesn't hold up the others |
| `aieng#e-nolift` | A flat A/B test says what doesn't matter | Only if the interval is narrow |

- **One repair is not the one that the second reader proposed.** Corrected clicks alone don't make the test on old data fair. If NDCG is worked out list by list, the correction cancels out in every list with one click. With made-up data, the worse ranking still won in 5 of 5 runs. With all lists added up first, the better one won in 5 of 5.
- **The same points were corrected elsewhere:** in the tasks `mle-s03` and `mle-d01`, a quiz question, the word "Adam optimizer", the older answers `aieng#b-nn` and `aieng#d-recsys`, two rows of the question bank, and report 65.
- **Not read a second time:** the 6 tasks, the 16 quiz questions and the 17 words. They were only searched for these points.
- **Found when looking at the pages:** under "Key terms", nine answers showed a word from another field. In `aieng#b-gpus`, a transformer was electrical equipment. The same happened in `aieng#b-nn` and `aieng#b-enc`, with the AWS service STS (`web#iam-role`, `devops#cisecret`, `devops#kubectl`), with the Python generator (`devops#sre-bigdata`, `devops#sre-wildcard`), and with the AI agent (`aieng#a-define`). All nine are corrected.

## Still open

- **Care with the evidence:** 102 of the 110 reports come from two websites, and many are retold by them. The names of employers are theirs. On PracHub, some questions stand only in the list "Practice the questions from this interview" and not in the report itself, for example labels and losses at Snap. The counts include them.
- **Specialties:** the job has tools, but no specialties in Focus yet, such as recommendations and ads, language models, or MLOps. The titles of the reports hardly name any.
- **Pictures and video, time series, and reinforcement learning** have no answers of their own. Report 65 says why.
- **Two more small points** of its list "Useful" belong to this job: mixture of experts, and where to normalize in a transformer.

# Tree models: working notes (2026-12-23)

Writer's notes for topic key `trees` in the session gaps-data-biz. The draft part, kept outside the repository, holds:

- section `gdb-trees`, "Tree models: one tree, random forests, gradient boosting and XGBoost"
- 6 questions, `gdb-trees-01` to `gdb-trees-06`
- 11 terms
- the case `gdb-trees-x1`, out-of-bag error in a 5-tree forest

It belongs to the existing subject `ml` and the quiz topic `dsml`. The shape and writing checker printed "No problems found."

## What was missing

- The Capital One card (`career-data/interview-prep/capital-one-associate-data-scientist-us-card.md`) listed under "Missing from the site": bagging and random forests against boosting, and XGBoost by name with its handling of missing values.
- Item 8 of `index-acquia-to-ellkay.md` lists the same gap.
- Already on the site, so linked and not repeated:
  - `sol-dsml`: the model families table (one row each on a single tree and on gradient boosting in scikit-learn), the feature steps table, and fit against transform.
  - `sol-code`: class_weight='balanced' and TunedThresholdClassifierCV.
  - `stats`: logistic regression and odds.
  - `credit`: score cutoffs.
  - `ind-fin`: Regulation B decline reasons and SR 26-2.
- The analytics guide (`site/data/interview/analytics-practice.js`) has one practice question on ARIMA and random forests. Its short answer agrees with the new section, so it needs no change.
- No term existed for: decision tree, random forest, bagging, gradient boosting, XGBoost, out-of-bag, feature importance, permutation importance, SHAP or scale_pos_weight.

## Tags

- **analyst: More important.** The evidence is candidate reports only:
  - A March 2026 report says the Power Day technical round asked at least 2 follow-ups on XGBoost, a model the candidate had named: first missing values, then overfitting.
  - Pooled Glassdoor snippets, mostly from senior roles, list boosting against bagging.
  - An undated Zhihu summary says one round pressed hard on regression and tree models.
  - 4 reports from 2026 describe the CodeSignal notebook test, which ends with a basic model on imbalanced data, judged by precision and recall.
- **solutions: Less important.** Dataiku's posting names model training and scikit-learn, and Dataiku's visual machine learning offers random forests and XGBoost. No reported round asks about tree models.
- **data-ai: not tagged.** In a Navy Federal report, a 2025 data scientist, in a nearby role, was asked about the properties of models such as random forests. That is 1 report of 8, so the merge may add data-ai as Less important.

## Sources read on 2026-12-23, and what each supports

scikit-learn 1.10.0 documentation:

- [Ensembles](https://scikit-learn.org/stable/modules/ensemble.html):
  - bagging cuts variance
  - the bootstrap, and the max_features defaults
  - probabilities averaged instead of votes, unlike the original paper
  - more trees stop helping past a critical number, and out-of-bag scores
  - impurity importance favors many-valued features
  - boosting fits negative gradients, from the mean as the first guess
  - a learning rate of 0.1 or less, with early stopping
  - HistGradientBoosting: missing values, and early stopping by default over 10,000 rows
  - "GBDT is an excellent model for both regression and classification, in particular for tabular data"
- [Decision Trees](https://scikit-learn.org/stable/modules/tree.html): overfitting, instability, the limits and pruning, and missing value support.
- [RandomForestClassifier](https://scikit-learn.org/stable/modules/generated/sklearn.ensemble.RandomForestClassifier.html): its defaults, balanced_subsample, and the memory warning.
- [GradientBoostingClassifier](https://scikit-learn.org/stable/modules/generated/sklearn.ensemble.GradientBoostingClassifier.html): learning rate 0.1, 100 trees, depth 3, and n_iter_no_change.
- [HistGradientBoostingClassifier](https://scikit-learn.org/stable/modules/generated/sklearn.ensemble.HistGradientBoostingClassifier.html): 31 leaves, early stopping 'auto', native missing values, and `categorical_features='from_dtype'` (the default since 1.6).
- [Permutation importance](https://scikit-learn.org/stable/modules/permutation_importance.html), and its [Titanic example](https://scikit-learn.org/stable/auto_examples/inspection/plot_permutation_importance.html):
  - a random column ranks high on impurity importance and near 0 on permutation importance
  - the forest scores 1.000 on its training rows and 0.814 on test rows
- [Probability calibration](https://scikit-learn.org/stable/modules/calibration.html): forest probabilities rarely reach 0 or 1.
- [Cost-sensitive threshold example](https://scikit-learn.org/stable/auto_examples/model_selection/plot_cost_sensitive_learning.html): German credit costs of 5 to 1, and 0.5 is most likely not optimal.

XGBoost (stable docs, version 3.5):

- [Parameters](https://xgboost.readthedocs.io/en/stable/parameter.html): all the defaults in the settings table, and that `device` was added in 2.0.0.
- [Tuning notes](https://xgboost.readthedocs.io/en/stable/tutorials/param_tuning.html): the overfitting levers, and imbalanced data (scale_pos_weight for AUC; do not rebalance if you need probabilities; max_delta_step).
- [Boosted trees tutorial](https://xgboost.readthedocs.io/en/stable/tutorials/model.html): the regularized objective, and the leaf weight -G / (H + lambda).
- [FAQ](https://xgboost.readthedocs.io/en/stable/faq.html): missing value directions are learned; sparse entries count as missing; gblinear treats missing values as zeros.
- [Python intro](https://xgboost.readthedocs.io/en/stable/python/python_intro.html) and the [scikit-learn interface](https://xgboost.readthedocs.io/en/stable/python/sklearn_estimator.html): xgb.train returns the last round, while the scikit-learn interface predicts with the best round.
- [Python API](https://xgboost.readthedocs.io/en/stable/python/python_api.html): pred_contribs gives SHAP values that add up to the raw margin, plus the get_score types.
- [Monotonic constraints](https://xgboost.readthedocs.io/en/stable/tutorials/monotonic.html) and [categorical data](https://xgboost.readthedocs.io/en/stable/tutorials/categorical.html).
- [3.5.0 release notes](https://xgboost.readthedocs.io/en/stable/changes/v3.5.0.html), dated 2026-12-18 (PyPI lists the upload on 2026-12-21).
- [NEWS.md](https://github.com/dmlc/xgboost/blob/master/NEWS.md): the 2.0.0 section.

Other sources:

- [Breiman and Cutler's random forests page](https://www.stat.berkeley.edu/~breiman/RandomForests/cc_home.htm):
  - bootstrap samples, and m inputs at each split
  - no pruning, and no overfitting as trees are added
  - about one-third of the rows out of bag
  - the trade-off between how alike the trees are and how strong each one is
- [Elkan, The Foundations of Cost-Sensitive Learning, IJCAI 2001](https://cseweb.ucsd.edu/~elkan/rescale.pdf): learn from the training set as given, then decide from the probabilities.
- [CFPB Circular 2022-03](https://www.consumerfinance.gov/compliance/circulars/circular-2022-03-adverse-action-notification-requirements-in-connection-with-credit-decisions-based-on-complex-algorithms/): after-the-fact explanations approximate the model and must be validated.
  - The withdrawal is item 14 of the 67 documents in [90 FR 20084](https://www.govinfo.gov/content/pkg/FR-2025-05-12/html/2025-08286.htm), applicable 2025-05-12. federalregister.gov blocked the automated fetch, so the govinfo copy was read.
  - The circular's own page shows no withdrawal notice.
- [Regulation B, official interpretation of 9(b)(2)](https://www.law.cornell.edu/cfr/text/12/appendix-Supplement_I_to_part_1002) (Cornell LII copy):
  - reasons relate only to factors actually scored
  - no single method is required to pick them
  - one method compares the applicant's score on each factor with the average of applicants at or slightly over the passing score
- Dataiku DSS 15 [algorithms](https://doc.dataiku.com/dss/latest/machine-learning/algorithms/in-memory-python.html) and [prediction explanations](https://doc.dataiku.com/dss/latest/machine-learning/supervised/explanations.html): the tree models on offer, early stopping, and Shapley explanations.
- [Capital One, tips for AI and machine learning interviews](https://www.capitalonecareers.com/insider-tips-for-ai-and-machine-learning-interviews-tech-101-cdev): saying what happened without saying why tends to struggle. It covers a nearby track.

## Version check asked by the coordinator

The claim was that XGBoost 3.0, from 2025, brought the `device` parameter in place of `gpu_hist`, and the hist method as the default. **Corrected:** both came in XGBoost **2.0.0, released 2023-08-16**, according to NEWS.md:

- "A new `device` parameter is set to replace the existing `gpu_id`, `gpu_hist`, ...".
- "Starting from 2.0, the `hist` tree method will be the default."
- 2.0 also began estimating base_score from the labels.

The later releases:

- **3.0.0 (2025-02-27):** its notes do not mention gpu_hist or device. It changed the base_score start for some objectives.
- **3.1:** re-codes the categories of new data to match training.
- **3.5.0 (2026-12-18):**
  - scale_pos_weight applies only to logistic objectives.
  - Categorical splits are one-hot by default; `max_cat_to_onehot=4` restores the old behavior.
  - gblinear is deprecated.

The scikit-learn part of the claim is **confirmed** in the 1.10.0 documentation. HistGradientBoosting handles missing values itself, and since 1.6 it treats pandas category columns as categories by default.

The part gives the December 2026 state with these dates.

## Numbers checked with python3 (standard library, scratch folder)

- **Boosting example:**
  - 4 customers with incomes of $40K, $50K, $70K and $110K, and spend of 1, 3, 5 and 11.
  - Stumps, with a learning rate of 0.5.
  - The mean squared error falls from 14 to 5 to 2, with splits at $90K, then $60K.
  - With lambda 1, tree 1's leaves are -1.5 and +3, and the error after 2 trees is 4.91.
- **Gini:** 100 applicants with 20 bad give 0.32. The split gives 0.5 and 0.1327, a weighted 0.2429, so the drop is 0.077.
- **Bootstrap:**
  - Share left out: 0.3349 for 6 rows, 0.366 for 100, 0.3679 = 1/e for large data.
  - Chance a row is in all 5 samples of 6 rows: 0.1301.
- **Out-of-bag case:** the training error is 0%, and the out-of-bag error is 2 of 5 = 40%. The closest vote, P4 at 3 to 2, was checked by hand.
- **Thresholds:**
  - $20 and $500 give 0.0385.
  - $25 and $300 give 0.0769; the trap answer is 0.0833 and the flipped answer 0.9231.
  - German credit at 5 to 1 gives 1/6.
- **scale_pos_weight:** 990,000 / 10,000 = 99.
- **SHAP example:** -1.7 log odds, a 15.45% chance.

## Not confirmed, so left out or worded with care

- **The Gini coefficient credit teams use** (2 x AUC - 1): the Basel Committee working paper gave no readable text, so it is left out.
- **Elkan's threshold formula:** only the abstract could be extracted. The threshold is shown as arithmetic from "choose the decision with the lowest expected cost", not as a quote.
- **The scikit-learn example's phrase on the cost ratio:** not quoted, since its fraction did not match a check by hand (5 to 1 costs give 1/6).
- **The default importance type of XGBoost's scikit-learn `feature_importances_`:** not verified, so the text names only the get_score types.

## Left out on purpose

- LightGBM and CatBoost beyond a name.
- Extra trees, stacking and voting.
- The full XGBoost gain formula.
- GPU and external memory, apart from the version note.
- A tree coded from scratch.
- Isolation forest, which is already in `sol-dsml`.

## Changes other texts need (for the merge)

- `site/data/t/aiml.js`:
  - `learning-rate`: add the boosting meaning (eta 0.3 in XGBoost, 0.1 in scikit-learn).
  - `early-stopping`: add boosting rounds (early_stopping_rounds, n_iter_no_change).
  - `class-imbalance`: add scale_pos_weight, and the warning that reweighting distorts probabilities.
  - `regularization`: optionally add lambda, alpha and gamma for trees.
- The Capital One card and index item 8: mark the tree ensembles gap covered by `gdb-trees` once it is merged.

## Rules kept

- No Clipboard take-home was opened, and no candidate solutions.
- The searches named only the topic, the products and the employers.
- The questions and the case are original.
- Every calculation ran in the scratch folder, with the standard library only.

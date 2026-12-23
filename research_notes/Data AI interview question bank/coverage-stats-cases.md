# Coverage of the statistics, A/B test, metrics and case question bank (2026-12-23)

This note scores how well the practice site covers the reported questions in `stats-cases.md` (in this folder), row by row. It is read only: no site file was changed. The site was read on 2026-12-23, from `site/data/` (quiz questions in `q/`, exercises in `scen/`, term cards in `t/`, study guide sections in `guide/`, interview guides in `interview/`), for the roles analyst, bi-ae and data-ai. Every candidate item was opened and read in full before it was scored.

## How the rows were scored

- **Covered**: a site item asks or explains the same skill with the same twist, and its answer reaches the depth asked, including the reported follow-ups. Where a row reports no follow-ups, the follow-up chain that the bank's summary gives for that topic was used. For business cases that chain is: work out the profit or break-even, say how sensitive it is, name what could stop it, then go or no-go, sometimes with a test. For A/B design it is: unit of randomization, main and guardrail metrics, power or minimum detectable effect, then a twist. For product cases it is: scope, goal, metrics with a target and guardrails, often a test.
- **Shallow**: the site has the topic (a term card, a definition question, a guide paragraph, an easier exercise) but not the depth asked.
- **Missing**: no site item teaches the skill.
- Each Capital One row was scored on its own. ST-092 and ST-093 name a case without its content; they were scored against the general Capital One case chain and marked Shallow, because the site covers break-even and payback but not the variants Capital One reports most (pricing, incremental profit, required return, capacity).
- **Role tag missing on**: the row's role is mapped to a site role (analyst for analyst, product analyst, business analyst and statistician titles; data-ai for data scientist titles). "data-ai" means the best items carry no data-ai tag. No statistics, experiment or case item on the site carries data-ai at all, so this column says data-ai for every data scientist row that is Covered or Shallow. "None" means the best item carries the row's role, or the bank gives no role. "n/a" means nothing to tag.
- **Not scored** (they describe a round, not a question): ST-113 (four cases in one Power Day, content not visible), ST-127 (a task sent before a county panel, topic not given), ST-128 (a hiring manager case, content not given; its side question on ranking five projects is near ana-ba-07, MoSCoW). 125 rows were scored.

How item ids are written: quiz questions and exercises by their id (st-05, ana-c01); term cards as "term" plus the id (term regression); study guide sections by id (ana-stats, ana-case), with the heading in brackets where it matters; interview guide items as guide#id (bi#stats is a topic, bi#q-stats-1 a question, bi#s-fell a scenario, bi#p5 a practice question).

## 1. Row by row

| Q-ID | Topic tag | Site items checked (ids) | Score | What is missing | Role tag missing on |
|---|---|---|---|---|---|
| ST-001 | stats-pvalue | st-01, term p-value, bi#q-stats-2, ana-stats | Covered | Nothing essential. | None (role not stated) |
| ST-002 | stats-pvalue | st-01, ana-st-02, term power, ana-stats, ana-k01 | Covered | Nothing essential for this row. Its follow-up (the click model) is scored as ST-016. | data-ai |
| ST-003 | stats-pvalue | st-02, ana-st-08, ana-w02, bi#q-stats-1, bi#stats | Covered | No item uses p = 0.10 itself, but the firm decision rule is taught: the cost of the change decides, and a costly change gets a larger test. | data-ai |
| ST-004 | stats-tests-choice | ana-st-03, term chi-square-test, term two-sample-t-test, ana-gv-04 | Shallow | No ANOVA for three or more groups, and no rule for a z-test against a t-test. The null hypothesis appears only inside the p-value items. | None (role not stated) |
| ST-005 | stats-tests-choice | ana-st-03, term two-sample-t-test, st-04, ana-gv-04 | Shallow | No one-sample, one-sided test of a mean against a fixed target, worked as t = (mean - target) / (SD / square root of n). | None (role not stated) |
| ST-006 | stats-ci | st-02, ana-st-08, term confidence-interval, bi#q-stats-1 | Shallow | Intervals are read well, and bi#q-stats-1 gives one worked standard error, but no item shows the formula for each rate and for the difference, step by step. | analyst (bi#q-stats-1 is in the BI guide only) |
| ST-007 | stats-errors-power | st-03, term type-i-error, ana-stats (Errors in a test) | Shallow | The term card says to name which error costs more, but no worked product case weighs a launch that does nothing against a missed gain, and ties that to alpha and power. | data-ai |
| ST-008 | stats-clt-distributions | none (standard deviation is only an input in ana-st-01 and ana-k01) | Missing | No plain-words explanation of standard deviation, and none of standard deviation against standard error. | n/a |
| ST-009 | stats-clt-distributions | none (as ST-008) | Missing | As ST-008. | n/a |
| ST-010 | new:stat-software | none (ana-gov names SPSS only) | Missing | No SAS or SPSS item, such as PROC FREQ for a frequency table. | n/a |
| ST-011 | stats-clt-distributions | st-07, ae-st-01, ae-m01, term median-value, term outlier-value, bi#stats | Shallow | Median over mean for skewed data is taught. How to describe usage data (many light users, a spike at zero, a long right tail) with percentiles, a histogram or a log scale is not. | None (role not stated) |
| ST-012 | stats-clt-distributions | st-07, ae-st-01, ae-m01, term median-value, bi#stats | Shallow | As ST-011. | None (role not stated) |
| ST-013 | stats-clt-distributions | st-07, ae-st-01, ae-m01, bi#q-stats-3, term median-value | Covered | Nothing essential. | None (role not stated) |
| ST-014 | stats-probability-bayes | none | Missing | No Bayes' theorem or conditional probability item, such as the chance an order is fraud given that it was flagged. | n/a |
| ST-015 | stats-probability-bayes | cr-06, term pd-lgd-ead, ana-c03 (expected loss) | Shallow | Expected value appears only as expected loss. The chain's next step, the variance of a count (n x p x (1 - p)), is not taught. | None (role not stated) |
| ST-016 | stats-probability-bayes | none (bi#stats names p x (1 - p) only for sample size) | Missing | No expected value and variance of a count of clicks under two models. | n/a |
| ST-017 | stats-probability-bayes | none (cs-06 says "ignoring discounting"; payback in ana-c01) | Missing | No net present value, discounting or probability-weighted project payoff. | n/a |
| ST-018 | stats-probability-bayes | none | Missing | No stopping or re-roll strategy (keep a roll when it beats the expected value of rolling again). | n/a |
| ST-019 | stats-probability-bayes | none | Missing | No probability case at all, with or without charts. | n/a |
| ST-020 | stats-regression | st-09, term regression, ana-stats (Reading a result), bi#q-stats-2, st-01 | Shallow | No item shows a regression output table (coefficient, standard error, p-value, R-squared) for an A/B test and asks for a plain reading. That the treatment coefficient is the difference in means, and that a low R-squared does not void the lift, are not taught. | data-ai |
| ST-021 | stats-regression | ae-st-02, bi#stats (regression, outliers), term regression | Shallow | All three reported follow-ups are missing: hour of day as categories, logistic regression for a probability, and multicollinearity. | data-ai |
| ST-022 | stats-regression | ae-st-02, ana-st-03, term regression | Shallow | No worked plan that picks tests and a model for delays (delay rates by carrier with a chi-square test, means with a t-test or ANOVA, then a regression). | data-ai |
| ST-023 | stats-regression | ae-st-02, ana-case (How to run a case) | Shallow | No analysis plan that ends in a recommendation to cut delays. The case frame on the site is for profit questions. | data-ai |
| ST-024 | stats-regression | ml-03, ml-31, ana-cr-02, term precision-recall | Shallow | Checks for a yes or no target (confusion matrix, AUC, precision and recall) exist for fraud, but there is no delay model to diagnose and no slide critique exercise. | Partly: ml-03 and ml-31 carry data-ai, ana-cr-02 does not |
| ST-025 | stats-regression | ana-credit (Core credit measures), term pd-lgd-ead, term score-cutoff, ana-m01 | Shallow | PD is defined, but there is no logistic regression, no reading of coefficients as odds, and no warning about predicting for a segment the model has not seen. | data-ai |
| ST-026 | stats-regression | st-09, term regression | Shallow | st-09 shows that a coefficient depends on its units, but no item says that neither the smallest p-value nor the largest raw coefficient ranks importance. | data-ai |
| ST-027 | stats-regression | none | Missing | No multicollinearity or feature selection item. | n/a |
| ST-028 | new:stats-in-sql | none | Missing | No SQL item that computes a correlation. | n/a |
| ST-029 | new:math-calculus | none | Missing | No calculus item. | n/a |
| ST-030 | stats-tests-choice | ana-st-03, ae-st-03, ana-m02, st-05, bi#q-stats-1, bi#s-uneven | Covered | Topic only. Comparing rates between groups and checking how units were assigned are both taught. | None |
| ST-031 | ml-basics-analyst | ana-cr-02, term precision-recall, term ml-precision, term ml-recall, ml-02, sup-ml (Say it in 60 seconds) | Covered | Nothing essential. | None (role not stated) |
| ST-032 | ml-basics-analyst | none (random forest is named only in the solutions card lab) | Missing | No ARIMA or random forest item. | n/a |
| ST-033 | ml-basics-analyst | ana-cr-01, term score-cutoff, ana-cr-02 | Shallow | ana-cr-01 picks the most profitable cutoff, but nothing ranks people by expected value (chance to give x expected gift - cost of asking) or judges a response model by profit on held-out data. | None |
| ST-034 | ab-design | ana-stats (Designing a test), bi#stats (Say it), ana-behav | Shallow | The design chain is taught, but there is no practice story of your own past test with the probes: why this metric, how you sized it, what went wrong, what you would change. | None |
| ST-035 | ab-design | ana-stats, term oec | Shallow | No stratified sampling or stratified randomization, and no answer to "why an A/B test and not another method". | None |
| ST-036 | ab-design | ae-case-03, bi#q-case-2, ana-stats, term oec, term guardrail-metric | Covered | The site says "main number" and OEC and never uses the name North Star, which Meta interviewers use. | data-ai |
| ST-037 | ab-design | ana-stats, ana-st-07, term triggered-filtering, ana-k01, ana-st-01, bi#stats | Covered | Nothing essential. The minimum detectable effect is taught as "the smallest change worth detecting" without its name. | data-ai |
| ST-038 | ab-design | ana-st-07, term triggered-filtering, ana-st-06, ana-st-08, ae-c02 | Covered | Nothing essential. | data-ai |
| ST-039 | ab-design | ana-stats, bi#stats, ana-st-06 | Shallow | Missing: the assumption that users do not affect each other, a ramp from a small share to 50/50, and what an uneven split costs in power. | data-ai |
| ST-040 | ab-design | ana-stats, ana-st-05 | Shallow | No test with several variants (A/B/n), and no correction for comparing them. | data-ai |
| ST-041 | ab-design | bi#stats ("assign whole stations"), dec-11 | Shallow | No item on network effects in a social feed, or on cluster randomization for that reason. | None (role not stated) |
| ST-042 | ab-design | ev-18, ev-19, dai-llm (Evaluation and monitoring), ana-stats | Shallow | Ranking metrics exist only for RAG search. Nothing on offline and online evaluation of ads ranking, or on metrics for both users and advertisers. | analyst (ev-18 and ev-19 are data-ai only) |
| ST-043 | ab-design | ana-k02, ana-stats, ana-st-07, ana-w02 | Covered | Nothing essential. | None |
| ST-044 | ab-design | ana-stats, bi#stats | Shallow | No marketplace design. Drivers serve both groups, so a switchback (whole region, random time blocks) or a region test is needed. | None (role not stated) |
| ST-045 | ab-design | ana-stats, term oec, ana-k01 | Covered | The general chain is covered. No item on a holdout group or a region test for a campaign that cannot be randomized per user. | None (role not stated) |
| ST-046 | ab-design | term cac, term customer-ltv, ae-c01, ana-c01 | Shallow | Acquisition metrics exist, but no incrementality test (a holdout or a region test) to decide whether to keep paying for the campaign. | None (role not stated) |
| ST-047 | ab-design | ana-stats, ana-c01, ae-m03 | Shallow | No factorial design for two changes at once (the disclosure and the bonus), and no handling of credit outcomes that arrive months later. | data-ai |
| ST-048 | ab-design | ana-stats, term oec, term guardrail-metric, bi#stats (sample size for a rate) | Covered | Nothing essential. An email example with unsubscribes as a guardrail would make it concrete. | None |
| ST-049 | ab-design | ana-stats, ae-c02, bi#q-stats-1, ana-w02 | Covered | Nothing essential. | data-ai |
| ST-050 | ab-design | ana-stats, bi#stats | Covered | Nothing essential. | data-ai |
| ST-051 | ab-pitfalls | ana-k01, bi#stats (sample size from a base rate; peeking), st-10, ana-st-06, ae-c02 | Shallow | The novelty effect is missing; no item on the site mentions it. The rest of the chain is covered. | data-ai |
| ST-052 | ab-pitfalls | bi#stats ("assign whole stations", "analyze the same unit you assigned"), dec-11 | Shallow | No design effect (1 + (m - 1) x ICC), no way to estimate the correlation within clusters from past data, and no contamination check. | None (role not stated) |
| ST-053 | ab-pitfalls | ana-st-03, ae-st-03, st-10, ana-st-05, ana-cs-02 | Shallow | Pitfalls are taught one by one, but there is no "defend your own experiment" practice, and novelty is missing. | data-ai |
| ST-054 | ab-pitfalls | term comparison-group, dec-11, term confounder | Shallow | Only a definition and a solutions-role question. No soft launch design with control markets while marketing runs. | data-ai |
| ST-055 | ab-pitfalls | st-10, ae-st-03, ana-st-05, ana-st-07, st-08, ana-st-06 | Shallow | Most traps are covered. Novelty and interference are not. | None (role not stated) |
| ST-056 | ab-readout | st-05, term simpsons-paradox, term mix-shift | Shallow | The paradox is taught. The launch decision by region, and stratified randomization to stop uneven regional mixes, are not. | data-ai |
| ST-057 | ab-readout | ana-st-06, ae-c02, term oec, term guardrail-metric, ana-stats | Covered | Nothing essential. | data-ai |
| ST-058 | ab-readout | ae-c02, ae-c01, ana-st-05 | Shallow | No readout that compares segments on cost per acquisition and profit and then decides the launch scope. ae-c02 only suggests a narrower retest. | data-ai |
| ST-059 | ab-quasi | none | Missing | No item on recommending without an experiment (offline evaluation on past data, a popular list for new users, then personalization). | n/a |
| ST-060 | ab-quasi | term comparison-group, dec-11, term confounder | Shallow | No difference in differences computation, no parallel trends check, no inference beyond a point estimate, and no return on the cost. | data-ai |
| ST-061 | ab-quasi | term comparison-group, dec-11 | Shallow | As ST-060. | data-ai |
| ST-062 | ab-quasi | term comparison-group, term confounder, bi#stats ("We cannot assign people at random"), ana-cr-04 | Shallow | The ideas are named, but no method is worked: a comparison group, before and after with a control, or matching. | None (role not stated) |
| ST-063 | metrics-define | ae-case-03, bi#q-case-2, ae-des-02, ae-sql-s03, term metric-definition | Covered | The chain (pick, define, write the query) is taught on other products. No email example. | None |
| ST-064 | metrics-define | ae-case-03, bi#q-case-2, ae-des-02, ae-met-08 | Covered | Nothing essential. | None |
| ST-065 | metrics-define | ae-case-03, bi#q-case-2, ae-des-02, term metric-tree | Covered | Nothing essential. | data-ai |
| ST-066 | metrics-define | ae-case-03, bi#q-case-2 | Covered | Nothing essential. | None |
| ST-067 | metrics-define | ae-case-03, bi#q-case-2, ana-stats, term guardrail-metric | Covered | The name North Star is not used. | data-ai |
| ST-068 | metrics-define | ana-met-02, term cohort-retention, dai-sql-s07, ae-m03, bi#saas, term customer-cohort | Covered | Nothing essential. | None |
| ST-069 | metrics-define | ana-cs-05, ana-case (Which numbers show a business is healthy), bi#saas | Covered | Nothing essential. | None |
| ST-070 | metrics-define | ae-des-02, ana-st-06, ae-c01 | Shallow | No item on a metric that stops meaning success once behavior changes, and on how to replace it. | None (role not stated) |
| ST-071 | metrics-define | ae-case-03, bi#q-case-2, term guardrail-metric, ae-m03 | Covered | A note on slow outcomes (credit scores move over months) and early signals would help. | data-ai |
| ST-072 | metrics-define | ae-des-02, ae-m03, term cohort-retention, term customer-cohort | Covered | Nothing essential. | data-ai |
| ST-073 | ab-readout | ae-sql-s03, ae-sql-s06 | Shallow | No SQL item that builds per-variant metrics from an assignment table: one row per assigned user, events after assignment only, users seen in both variants removed. | None |
| ST-074 | metrics-diagnose-drop | ae-c01, ae-case-01, term metric-tree | Covered | Nothing essential. | data-ai |
| ST-075 | metrics-diagnose-drop | ana-cs-01, ae-case-01, bi#s-fell, bi#case, ae-case-04, ana-case | Covered | Nothing essential. | None |
| ST-076 | metrics-diagnose-drop | ana-cs-01, ana-k02, ana-cs-02, bi#q-case-1 | Covered | Nothing essential. | None (role not stated) |
| ST-077 | metrics-diagnose-drop | ana-met-01, term mix-shift, ae-case-01, bi#case | Shallow | No item on many entry points with uneven traffic: rank them by traffic x change in rate, and treat the small ones as noise. | None |
| ST-078 | metrics-diagnose-drop | bi#case, ana-stats | Shallow | No split for a three-sided marketplace (customers, couriers, merchants) and no marketplace test design. | None |
| ST-079 | case-churn-ltv | term cohort-retention, ana-met-02, term customer-cohort, term confounder | Shallow | Retention is defined, but no worked comparison of retention by segment that finds the cause (same signup months, same age, mix, early actions). | None |
| ST-080 | product-case | ae-case-03, bi#q-case-2, ae-des-02, ana-case (How to run a case) | Shallow | No worked product case. Choosing the scope (feature, app or screen) and setting a target are not taught. | None |
| ST-081 | product-case | ae-case-03, dec-01 | Shallow | No item on judging user need from data, or on how to grow use of a feature. | None |
| ST-082 | product-case | ae-case-03, bi#q-case-2, ana-stats | Shallow | Metrics and a test are taught. A target and a full feature evaluation are not. | None |
| ST-083 | product-case | ana-cs-01, bi#case, ae-case-01 | Shallow | Funnels, segments and hypotheses are taught for a drop, not for growth (where to grow, and how big each lever is). | None |
| ST-084 | product-case | ana-r01, ae-met-08, ana-case | Shallow | Clarifying the goal first is taught, but there is no growth case to practice it on. | None |
| ST-085 | product-case | ae-case-03, ana-m05, ana-stats | Shallow | A survey caution exists (ana-m05), but no case on judging a rating feature with metrics and a test. | None (role not stated) |
| ST-086 | product-case | ana-c01, ana-case | Shallow | ana-c01 decides a launch on unit economics only. No product launch case with adoption, cannibalization of current trades, metrics and risks. | None (role not stated) |
| ST-087 | product-case | ae-case-03, bi#q-case-2 | Shallow | Close: ae-case-03 judges a new button. Missing are a target and the downstream outcome (disputes filed, then credit results). | data-ai |
| ST-088 | product-case | ae-met-08, ae-des-02 | Shallow | No subscription product case that weighs keeping subscribers, converting others and revenue as goals. | data-ai |
| ST-089 | product-case | ae-j02, bi#case | Shallow | No item on comparing competing growth strategies with data (size each one, then test the cheapest). | analyst (ae-j02 is bi-ae only) |
| ST-090 | business-case-profit | cs-01, term break-even, ana-case, ana-r01, cs-02 | Covered | Nothing essential. | None |
| ST-091 | business-case-profit | ana-cr-01, ana-cs-04, ana-case (Mental math to practice) | Shallow | No item that finds the price or quantity with the most profit, and no drill with numbers heard rather than read. | None |
| ST-092 | business-case-profit | ana-c01, ana-c02, cs-01 | Shallow | Content unknown. The general break-even and payback chain is taught; the usual Capital One variants (pricing, incremental profit, return on investment, capacity) are not. | None |
| ST-093 | business-case-profit | ana-c01, ana-c02, cs-01 | Shallow | As ST-092. | None |
| ST-094 | new:weighted-average-mix | ana-cs-06, ae-met-01, ae-case-02, ae-c01, bi#p6, term ratio-metric, term mix-shift | Shallow | Weighted averages are well taught, but no item reads them off a chart, and the multi-step case (ae-c01) is not tagged analyst. | analyst (ae-c01, ae-case-02 and ae-met-01 are bi-ae only) |
| ST-095 | business-case-profit | cs-01, term unit-economics, ana-c01 | Shallow | No voucher deal economics: the restaurant's share of the voucher price, food cost, spend above the voucher, regulars who would have paid full price, repeat visits. | data-ai |
| ST-096 | business-case-profit | cs-01, term unit-economics, term break-even | Shallow | As ST-095. | data-ai |
| ST-097 | business-case-profit | cs-01, term unit-economics, ana-c01 | Shallow | As ST-095. | None |
| ST-098 | business-case-profit | cs-01, ana-c01, ana-case (cannibalization is defined) | Shallow | No worked incremental profit with cannibalization. | data-ai |
| ST-099 | business-case-profit | cs-01, ana-c02, ana-case | Shallow | Missing: incremental profit net of customers who switch, selling both products or one, and the price for a target margin with fixed costs. | data-ai |
| ST-100 | business-case-profit | cs-01, ana-c02 | Shallow | No volume for a target profit, (fixed costs + target profit) / margin per unit, after fixed costs change. | data-ai |
| ST-101 | business-case-profit | ana-c02, cs-01 | Shallow | ana-c02 finds the volume that keeps revenue after a rate cut, with no variable cost. The key trap, that a 30% price cut can need far more than 30% more volume when margins are thin, is not taught. | data-ai (ana-c02 is analyst only, tagged Can skip) |
| ST-102 | business-case-profit | cs-01, ana-c01 (payback), ana-c03 | Shallow | No required return on an investment, simple or discounted. | data-ai |
| ST-103 | business-case-profit | cs-01, ana-c01, ana-c03 | Shallow | As ST-102, plus no comparison of two options on payback and on how sensitive each is. | data-ai |
| ST-104 | business-case-profit | cs-01, ana-c01, ana-c03 | Shallow | As ST-103, plus no decision frame for a government buyer (contract price, risk, policy goals). | None |
| ST-105 | business-case-profit | ana-cs-03, term sizing-estimate, ana-case (Sizing), ana-c01 | Shallow | Sizing is one multiple-choice question. No worked case estimates revenue and cost and ends in a go or no-go. | data-ai |
| ST-106 | business-case-profit | ana-stats, ana-c01 | Shallow | No pricing or capacity item, and no test of a paid pass that also changes everyone else's wait (randomize by day). | data-ai |
| ST-107 | guesstimate | ana-cs-03, term sizing-estimate, ana-case (Sizing) | Shallow | No mix of season pass holders and single visitors, and no walk down the income statement to net income. | data-ai |
| ST-108 | business-case-profit | ana-c01, term unit-economics | Shallow | No unit economics per trip with capacity and utilization. | data-ai |
| ST-109 | business-case-profit | ana-c02, ana-c03, ana-c01 | Covered | ana-c02 is the closest worked case (a partner deal, the volume it needs, the risks), but it is tagged Can skip for analysts. | data-ai |
| ST-110 | business-case-profit | ana-cr-01, ana-c03 | Shallow | No probability-weighted comparison of two options over two years. | data-ai |
| ST-111 | business-case-profit | ana-c03 (break-even default rate) | Shallow | ana-c03 teaches a break-even probability. The lowest acceptable selling price (what you give up by selling) is not taught. | None |
| ST-112 | business-case-profit | ana-cr-01, ana-c04 | Shallow | No choice under a capacity limit (profit per scarce team week, risk of missing the deadline). | data-ai |
| ST-114 | business-case-profit | term unit-economics, ana-c01 | Shallow | No case on growth, unit economics per order, or pricing by region. | data-ai |
| ST-115 | business-case-profit | ana-c03, ana-cr-01 | Shallow | Break-even between two options is taught. Ranking donors by expected value when space is limited is not. | None |
| ST-116 | business-case-profit | ana-c03, term mix-shift, ana-cs-06 | Shallow | No solving for the share of a segment that breaks even, and no plan to grow profit. | None |
| ST-117 | business-case-profit | ana-cs-04, ana-c01 | Covered | Nothing essential. | None |
| ST-118 | business-case-profit | ana-case (cannibalization), term unit-economics | Shallow | No item on a unit that loses money but brings memberships or visits. | None |
| ST-119 | business-case-profit | ana-case, term unit-economics | Shallow | No loss-leader arithmetic (margin on other items in the same basket, extra visits). | None |
| ST-120 | business-case-profit | ana-c01, ana-c03 | Shallow | No expected return built from scenarios and their probabilities. | None (role not stated) |
| ST-121 | case-credit-risk | cs-04, ana-case (How to run a case, card product line), ana-c01 | Shallow | cs-04 assumes every balance revolves and stops at interest minus losses. No worked portfolio with revolvers and transactors, interchange, rewards, funding and operating cost. | data-ai |
| ST-122 | case-credit-risk | cs-04, ana-c01 | Shallow | No portfolio with two segments, and no break-even mix. | data-ai |
| ST-123 | case-credit-risk | ana-c01, term unit-economics, ana-case | Covered | ana-c01 works the same structure (interchange minus rewards per account, then payback). Break-even spend is one step further. | data-ai |
| ST-124 | case-credit-risk | ana-c01, ana-case | Shallow | No choice of segment for a rewards launch (who carries balances, who joins for rewards only) and no tracking against the forecast after launch. | data-ai |
| ST-125 | case-churn-ltv | ae-m03, dai-sql-s07, term cohort-retention, term confounder | Shallow | No analysis of early signals: actions in the first days that separate users who stay, checked against selection. | Partly: dai-sql-s07 carries data-ai, ae-m03 does not |
| ST-126 | case-churn-ltv | ae-c01, ae-sql-s06, term cac, term customer-ltv, cs-06 | Shallow | The pieces exist, but no worked comparison of channels on retention and lifetime value against acquisition cost. | data-ai |

## 2. Counts

**Overall** (125 rows scored): Covered 31, Shallow 81, Missing 13.

**By topic tag** (first tag, as in the bank), ordered by Missing plus Shallow:

| Topic tag | Covered | Shallow | Missing | Rows | Missing + Shallow |
|---|---|---|---|---|---|
| business-case-profit | 3 | 25 | 0 | 28 | 25 |
| product-case | 0 | 10 | 0 | 10 | 10 |
| ab-design | 8 | 9 | 0 | 17 | 9 |
| stats-regression | 0 | 7 | 1 | 8 | 8 |
| stats-probability-bayes | 0 | 1 | 5 | 6 | 6 |
| ab-pitfalls | 0 | 5 | 0 | 5 | 5 |
| stats-clt-distributions | 1 | 2 | 2 | 5 | 4 |
| ab-quasi | 0 | 3 | 1 | 4 | 4 |
| ab-readout | 1 | 3 | 0 | 4 | 3 |
| case-churn-ltv | 0 | 3 | 0 | 3 | 3 |
| case-credit-risk | 1 | 3 | 0 | 4 | 3 |
| ml-basics-analyst | 1 | 1 | 1 | 3 | 2 |
| metrics-diagnose-drop | 3 | 2 | 0 | 5 | 2 |
| stats-tests-choice | 1 | 2 | 0 | 3 | 2 |
| new:math-calculus | 0 | 0 | 1 | 1 | 1 |
| new:stat-software | 0 | 0 | 1 | 1 | 1 |
| new:stats-in-sql | 0 | 0 | 1 | 1 | 1 |
| guesstimate | 0 | 1 | 0 | 1 | 1 |
| metrics-define | 9 | 1 | 0 | 10 | 1 |
| new:weighted-average-mix | 0 | 1 | 0 | 1 | 1 |
| stats-ci | 0 | 1 | 0 | 1 | 1 |
| stats-errors-power | 0 | 1 | 0 | 1 | 1 |
| stats-pvalue | 3 | 0 | 0 | 3 | 0 |

**Capital One rows** (47 scored of 48; ST-113 not scored): Covered 6, Shallow 37, Missing 4. The Covered ones are ST-030, ST-048, ST-090, ST-109, ST-117 and ST-123.

**Role tags**: in 59 of the 112 Covered or Shallow rows, the best items do not carry the row's role (53 of them data-ai, the rest analyst or partly tagged).

## 3. Ranked gap list

Topic tags are ordered by their Missing plus Shallow rows. For each tag: what the site should add, as an opening question with deeper follow-ups and a short correct answer at each level, then where it goes and which subject it fits (subject ids as in the SUB lines, written group/id). The numbers in the examples are made up for practice and were checked by hand; none comes from an online test or take-home.

### 1. business-case-profit: 25 (25 Shallow, 0 Missing)

Rows: ST-091 to ST-093, ST-095 to ST-106, ST-108, ST-110 to ST-112, ST-114 to ST-116, ST-118 to ST-120. The method is taught well (cs-01, ana-c01, ana-c02, ana-c03, the ana-case guide). What is missing are the variants Capital One keeps asking: incremental profit with cannibalization, discounts on thin margins, a required return, voucher deals, expected value across options, capacity limits, loss leaders, the income statement, and numbers heard aloud.

Main exercise, a new case in `site/data/scen/case.js` (type case, like ana-c01), roles analyst and data-ai, subject data/bizcase:

- **Opening.** "A burger chain sells 50,000 beef burgers a month at $10, with $4 of variable cost. A rival launched a vegan burger. Ours would sell at $11 with $5.50 of variable cost, and adds $30,000 a month of fixed cost. Forecast: 8,000 vegan burgers a month, 3,000 of them bought by people who would otherwise have bought beef. Should we add it?" Answer: incremental profit = 8,000 x $5.50 - 3,000 x $6 - $30,000 = $44,000 - $18,000 - $30,000 = -$4,000 a month, so not at this forecast. Count the beef margin you lose, not only the vegan margin you gain.
- **Follow-up 1.** "How many vegan burgers a month break even, with the same share of switchers?" Answer: each one adds $5.50 - 37.5% x $6 = $3.25, so $30,000 / $3.25 = about 9,230 a month, 15% above the forecast.
- **Follow-up 2.** "Which assumption moves the answer most, and how would you check it?" Answer: the share of switchers. At 20% instead of 37.5%, each burger adds $4.30 and the forecast earns about $4,400 a month. Check it with a pilot in some stores against matched stores, judged on total burger margin per store, not on vegan units.
- **Follow-up 3.** "What price breaks even at the forecast volume?" Answer: the vegan margin must be ($30,000 + $18,000) / 8,000 = $6.00, so a price of $11.50, if volume holds at the higher price. Say that this is the risk.

Other case families, one item each (numbers in `site/data/scen/calc.js`, short ones in `site/data/q/case.js`), subject data/bizcase:

- **Discount on a thin margin (ST-101).** Price $100, variable cost $60. A 30% discount cuts the margin from $40 to $10, so volume must be 4 times as large (300% more, not 30%) to keep the same total margin. Rule: new volume / old volume = old margin / new margin.
- **Required return (ST-102 to ST-104).** A $50 million plant, 20 years, $1 million a year of fixed cost, $40 of margin per MWh. A simple 10% return needs ($5 million + $1 million) / $40 = 150,000 MWh a year. Recovering the $50 million at 10% over 20 years takes about $5.87 million a year (capital recovery factor 0.1175), so about 172,000 MWh. Ask which one is meant, then compare two plant types on payback and on how far each answer moves with the price.
- **Voucher deal (ST-095 to ST-097).** A $25 voucher buys $50 of food, the platform keeps half, and food costs 35% of the menu price. A guest who spends exactly $50 leaves the restaurant $12.50 - $17.50 = -$5. A regular who would have paid full price costs $32.50 + $5 = $37.50 of margin. The deal pays only if most voucher guests are new, spend above the voucher, or come back.
- **Two options with a probability (ST-110, ST-111, ST-120).** Renew a show for a sure $8 million, or take a new one that earns $20 million with probability p and loses $2 million otherwise. The expected value 22p - 2 equals $8 million at p = 45%. Give the break-even probability, then say whether 45% is likely. For a sale, the lowest price is what you give up by selling.
- **A capacity limit (ST-106, ST-112, ST-115).** Rank options by profit per unit of the scarce resource, then check deadlines. Contract A pays $300,000 for 10 team weeks ($30,000 a week), B pays $400,000 for 16 ($25,000 a week). With 12 team weeks free, only A fits. For a gala with limited seats, invite donors in order of expected gift.
- **Loss leader (ST-118, ST-119).** A promotion that loses $2 a bag on 10,000 bags ($20,000) pays only if the extra margin from other items on the same trips, and from new repeat visits, is larger. Count only baskets that would not have happened anyway.
- **Price for the most profit (ST-091).** With demand given at a few prices, work out (price - unit cost) x units at each price and pick the highest. The price with the most revenue is not the one with the most profit.
- **Income statement (ST-107).** Revenue - cost of goods sold = gross profit; minus operating expenses = operating income; minus interest = pre-tax income; minus taxes = net income.
- **Numbers heard, not read (ST-091).** A practice mode that hides the numbers after 20 seconds, or reads the case aloud, so the owner writes each number down with its unit.
- **Tags.** Change ana-c02 from Can skip to Less important for analyst, since it is the nearest worked case to ST-101 and ST-109, and add data-ai to cs-01, ana-c01, ana-c02 and ana-c03.

### 2. product-case: 10 (10 Shallow)

New case in `site/data/scen/case.js`, roles analyst and data-ai; deepen ae-case-03 with a target part and tag it data-ai. Subject data/bizcase, with data/metrics for the metric part.

- **Opening.** "Should a calling app add group video calls?" Answer: first ask the goal (keep current callers, win users from a rival, or more time in the app) and the scope (one feature inside calls, not the whole app). Then look for evidence of need in the data before building anything.
- **Follow-up 1.** "How would you know users need it?" Answer: look for workarounds, such as users who start several one-to-one calls with the same people within minutes, or who move to another app for group calls. If, say, 15% of weekly callers do this, the need is real and you have a size for it.
- **Follow-up 2.** "Which metrics, and what target?" Answer: a North Star tied to the goal (weekly users who complete a group call), success metrics (group calls per group, share who call again within four weeks), and guardrails (call drop rate, one-to-one call minutes to catch cannibalization). Set the target from the opportunity: if 15% have the need and a third adopt, aim for about 5% of weekly callers within four weeks, and size the test to detect less than the gain that pays for the work.
- **Follow-up 3.** "How do you test it?" Answer: randomize by group or friend cluster, not by person, because a group call needs everyone in it to have the feature. Analyze at that unit, run whole weeks, and watch for a lift that fades.

### 3. ab-design: 9 (9 Shallow)

New questions in `site/data/q/stats.js`; the power of an uneven split as a calc in `site/data/scen/calc.js`; deepen ana-stats (Designing a test) and bi#stats. Subject data/stats. A "your own past test" template (ST-034, ST-053) fits ana-behav or bi#walkthrough, subject talk/stories.

- **Opening.** "A delivery app wants to test a new rule for assigning orders to drivers. How?" Answer: not a 50/50 split of drivers, because both groups serve the same orders and the new rule changes what control drivers get (interference). Switch whole regions between rules in random time blocks (a switchback), or split by region, and analyze by block.
- **Follow-up 1.** "Leaders want only 10% on the new rule. What does that cost?" Answer: ramp from 1 to 5% to catch bugs, then go to 50/50 for the reading. Power depends on share x (1 - share), so a 10/90 split needs about 2.8 times the total sample of a 50/50 split (0.25 / 0.09).
- **Follow-up 2.** "Regions differ a lot. How do you keep the two arms alike?" Answer: stratify. Randomize within each region, or within blocks of similar regions, so both arms get the same mix. It removes chance imbalance and narrows the interval.
- **Follow-up 3.** "You also want to test a signup bonus together with a new disclosure." Answer: a 2 x 2 factorial design, where each person gets one of four combinations. It measures both effects on the same sample and shows whether they interact. Measuring the interaction as precisely as a main effect takes about 4 times the sample. Credit outcomes arrive months later, so name an early metric and a date for the final reading.
- **Also (ST-040).** "Which of four caps on group size is best?" Answer: an A/B/n test with one control, a primary metric and guardrails fixed in advance, and a correction for comparing several variants.

### 4. stats-regression: 8 (7 Shallow, 1 Missing)

A set of exhibit questions in `site/data/q/stats.js` with a regression table in the exhibit field, and a role play in `site/data/scen/write.js` (explain the table in 100 words). Deepen term regression, st-09 and ae-st-02, and add data-ai to them. Subject data/stats; the logistic part also fits ai/ml.

- **Opening.** "This regression predicts flight delay minutes from departure hour, distance, carrier and weather. Explain it to a business partner." Answer: read each coefficient in its units, "holding the others fixed", with its range, and say what the model cannot show (cause).
- **Follow-up 1.** "Departure hour enters as one number. What is wrong?" Answer: it forces delays to change by the same amount every hour, in a straight line through the day. Use hour bands as categories, with one band left out as the baseline.
- **Follow-up 2.** "The goal is the chance that a flight is 15 or more minutes late. Which model?" Answer: logistic regression on a yes or no target. Its coefficients change the log odds; report predicted chances for typical flights, and judge it with AUC, calibration (flights given 20% are late about 20% of the time) and precision and recall at the cutoff.
- **Follow-up 3.** "Scheduled flight time and distance correlate at 0.95. What happens?" Answer: multicollinearity. Their coefficients become unstable, with wide standard errors and odd signs, though predictions can still be fine. Drop or combine one, and check the variance inflation factor (above about 5 to 10 is a warning).
- **Also (ST-026).** "Rank features by the smallest p-value or the largest coefficient?" Answer: neither. A p-value measures evidence, not size, and a raw coefficient depends on units. Compare standardized coefficients, or the loss of fit when a feature is dropped, and say that importance is not cause.
- **Also (ST-020).** "R-squared is 0.02 in the A/B regression. Is the test worthless?" Answer: no. With only the treatment as input, its coefficient is the difference in means and its p-value matches the t-test. A low R-squared only says that people differ a lot for other reasons.

### 5. stats-probability-bayes: 6 (5 Missing, 1 Shallow)

New questions in `site/data/q/stats.js`; the coupon and project parts as a calc in `site/data/scen/calc.js`. Subject data/stats.

- **Opening.** "A coupon goes to 1,000 riders. Each uses it with probability 0.3, and it costs $5 when used. What is the expected cost?" Answer: 1,000 x 0.3 x $5 = $1,500.
- **Follow-up 1.** "How much can it vary? And for five people who get an email: exactly one clicks, or each clicks with a 20% chance?" Answer: the number of uses has variance n x p x (1 - p) = 210, an SD of about 14.5 uses or $72, so the cost lands within about $1,360 to $1,640 in 95% of cases. In the email case both models expect 1 click, but the variance is 0 when exactly one clicks and 5 x 0.2 x 0.8 = 0.8 when each person clicks on their own.
- **Follow-up 2.** "A fraud flag catches 90% of fraud and flags 5% of good orders, and 1% of orders are fraud. How likely is a flagged order to be fraud?" Answer: by Bayes' theorem, 0.9 x 1% / (0.9 x 1% + 5% x 99%) = 0.009 / 0.0585, about 15%. Most flags are wrong because fraud is rare.
- **Follow-up 3.** "You roll a die and may roll once more, keeping the second roll. When do you roll again?" Answer: when the first roll is below 3.5, the average of a new roll, so on 1, 2 or 3. The game is worth (4 + 5 + 6) / 6 + 3/6 x 3.5 = 4.25.
- **Also (ST-017).** "Project A pays $100,000 in a year with probability 0.6, else nothing. Project B pays $50,000 for sure. At 10%, which is worth more?" Answer: A is worth 0.6 x $100,000 / 1.1 = about $54,500 today, B $50,000 / 1.1 = about $45,500. A has the higher expected present value; then say how much risk the business can carry.

### 6. ab-pitfalls: 5 (5 Shallow)

New questions on novelty and the design effect in `site/data/q/stats.js`; deepen bi#stats (level 3) and ana-stats (Errors in a test). Subject data/stats.

- **Opening.** "A search change shows 3% more clicks after three days. The team wants to ship." Answer: not yet. Run the planned whole weeks, and check the split and the guardrails first (st-10, ae-st-03 and ana-st-06 already teach these).
- **Follow-up 1.** "Could the early lift be novelty?" Answer: yes, if users click on what is new and the effect fades. Plot the lift day by day, compare users new to the product (who never saw the old version) with returning users, and read the stable part, or keep a small long-term holdout.
- **Follow-up 2.** "Users influence each other. What does that do to the sample size?" Answer: randomize clusters, such as friend groups or cities. The design effect 1 + (m - 1) x ICC says how much the sample shrinks: with 50 users per cluster and an ICC of 0.02 it is 1.98, so about twice the users. Estimate the ICC from last month's data as the share of the metric's variance that lies between clusters.
- **Follow-up 3.** "What usually goes wrong in setup?" Answer: a broken split, the wrong unit, peeking, too many metrics, logging that differs between arms, and users who land in both arms. Check each before reading the result.

### 7. ab-quasi: 4 (3 Shallow, 1 Missing)

A calc in `site/data/scen/calc.js`; add analyst and data-ai to term comparison-group, and turn the idea of dec-11 (solutions only) into an analyst question in `site/data/q/stats.js`. Subject data/stats.

- **Opening.** "A pay incentive started in state A, not in state B. Weekly hours offered per provider went from 20 to 26 in A and from 18 to 20 in B. What was the effect?" Answer: difference in differences, (26 - 20) - (20 - 18) = 4 hours a week per provider.
- **Follow-up 1.** "What must be true for that to hold?" Answer: parallel trends: without the incentive, A would have moved like B. Plot several weeks before the launch; if the gap was already widening, the estimate is biased. Look for other changes in A at the same time, and try a fake launch date earlier as a check.
- **Follow-up 2.** "How sure are you?" Answer: use standard errors that allow for repeated weeks of the same providers, clustered by state or provider. With one treated state the evidence is weak; say so.
- **Follow-up 3.** "Does it pay for itself?" Answer: turn hours into money, for example 4 hours x 500 providers x 0.6 bookings an hour x $40 margin = $48,000 a week, and compare that with the incentive's cost per week.
- **Also (ST-059).** "You cannot run a test. How would you recommend content?" Answer: train on past behavior and check it on a later period you held back, use a popular list for new users, and run a small test as soon as you can.

### 8. stats-clt-distributions: 4 (2 Missing, 2 Shallow)

A new term card standard-deviation in `site/data/t/stats.js`, and questions in `site/data/q/stats.js`. Subject data/stats. Mark it More important for analyst, because of the Census Bureau and Fairfax rows.

- **Opening.** "Explain standard deviation to someone new to statistics." Answer: it is the typical distance of values from their average. Two bus routes both average a 10-minute wait; on one it is always 9 to 11 minutes, on the other anything from 0 to 20, so the second has the larger standard deviation. For bell-shaped data, about two thirds of values lie within one SD of the average and about 95% within two.
- **Follow-up 1.** "What does daily minutes per user look like, and how do you sum it up?" Answer: right-skewed, with many light users, often a spike at zero, and a long tail of heavy users. Report the median and percentiles (25th, 75th, 90th) and the share above a threshold, and plot it on a log scale; the mean is pulled up by the tail.
- **Follow-up 2.** "Then why can an A/B test compare means of such data?" Answer: by the central limit theorem, the average of many users is close to normal, so a t-test on means works for large samples. Heavy tails make the variance large, so cap extreme values or use a bootstrap.
- **Follow-up 3.** "Standard deviation or standard error?" Answer: the SD describes how individuals vary. The standard error, SD / square root of n, describes how much the average would move from sample to sample.

### 9. ab-readout: 3 (3 Shallow)

Questions in `site/data/q/stats.js`; the query as an exercise in `site/data/scen/sql.js`. Subject data/stats.

- **Opening.** "An email test wins overall but loses in one of two regions. What is happening?" Answer: compare arms within each region and check the region mix in each arm. If the mix differs, the total misleads (Simpson's paradox, as in st-05); if not, the effect really differs by region.
- **Follow-up 1.** "Launch everywhere?" Answer: launch where the effect is clearly positive. For the losing region, check whether the loss is beyond chance (it is one of several cuts), and test again there before deciding.
- **Follow-up 2.** "Why could random assignment give different regional mixes, and how do you prevent it?" Answer: by chance, mostly with few users or units. Randomize within each region (stratify), so both arms get the same mix.
- **Follow-up 3 (ST-073).** "Compute the launch metrics in SQL." Answer: start from the assignment table, one row per assigned user; join only events after the assignment time; remove users seen in both variants; count each user once; then compute each metric per variant.
- **Also (ST-058).** A readout by segment on cost per acquisition and profit that decides between all users, one segment and no one, with the warning that a segment picked after the fact needs a confirming test.

### 10. case-credit-risk: 3 (3 Shallow)

A new case in `site/data/scen/case.js` (like ana-c01), roles analyst and data-ai; deepen cs-04 so that not every balance revolves. Subject biz/credit.

- **Opening.** "A card portfolio has 300,000 accounts. 60% carry a balance, averaging $2,000 at a 22% APR. Every account spends $6,000 a year, earning 2% interchange and paying 1% rewards. Charge-offs are 4% of balances, funding costs 4% of balances, and operating cost is $60 per account a year. What is the yearly profit?" Answer: balances are $360 million. Interest $79.2 million + interchange $36 million - rewards $18 million - charge-offs $14.4 million - funding $14.4 million - operating cost $18 million = $50.4 million.
- **Follow-up 1.** "Split it by segment." Answer: a customer who pays in full earns $120 - $60 - $60 = $0. One who carries a balance adds $440 of interest - $80 of charge-offs - $80 of funding, so $280. All the profit sits with the 180,000 who carry a balance.
- **Follow-up 2.** "What spend breaks even on a 1% rewards card for customers who pay in full? And at 1.5% rewards?" Answer: the net 1% of interchange must cover $60, so $6,000 a year; at 1.5% rewards the net is 0.5%, so $12,000.
- **Follow-up 3.** "Which segment gets a cash-back launch?" Answer: cash back draws heavy spenders who pay in full, who earn little here. Aim at segments where extra spend comes with balances, check that losses do not rise with them, and pilot against a control group, tracking spend, attrition and losses by vintage against the forecast.

### 11. case-churn-ltv: 3 (3 Shallow)

A calc in `site/data/scen/calc.js`; deepen ae-c01 with the retention part it now leaves as a next step, and tag it analyst and data-ai. Subject data/metrics.

- **Opening.** "90-day retention is 45% for referral sign-ups and 25% for paid social. Why, and what do you do?" Answer: compare like with like (the same signup months, at the same age), then the mix inside each channel (device, region, offer). A gap that survives shows who the channel brings, not that the channel causes it.
- **Follow-up 1 (ST-125).** "Which early signs tell you that a new user will stay?" Answer: find actions in the first days that separate users who stay, such as a second transaction, from the signup and transaction tables. It is a correlation, so confirm it by testing a nudge toward that action.
- **Follow-up 2 (ST-126).** "Which channel brings the most value?" Answer: lifetime value by channel minus its acquisition cost. At $10 of margin a month and 5% monthly churn, a user stays 20 months on average and is worth about $200; at $120 to acquire, the ratio is about 1.7.

### 12. stats-tests-choice: 2 (2 Shallow)

Questions in `site/data/q/stats.js`; deepen ana-st-03. Subject data/stats.

- **Opening.** "When do you use a z-test, a t-test, a chi-square test, or ANOVA?" Answer: a z-test for proportions and large samples; a t-test for means when the SD comes from the sample; chi-square for counts in categories; ANOVA to compare the means of three or more groups at once, then pairs with a correction.
- **Follow-up 1.** "400 users spend $52 a month on average, with an SD of $40. Do they spend more than $48?" Answer: a one-sample, one-sided t-test: t = (52 - 48) / (40 / 20) = 2.0, one-sided p about 0.02, so yes at the 5% level.
- **Follow-up 2.** "Why not three t-tests for three versions?" Answer: each test adds a chance of a false win, about 14% for three tests at 5% (1 - 0.95 cubed).

### 13. metrics-diagnose-drop: 2 (2 Shallow)

Questions in `site/data/q/case.js`. Subject data/bizcase.

- **Opening.** "A funnel has 15 entry points with very uneven traffic. Overall completion fell 2 points. Where do you look?" Answer: rank entry points by their effect on the total, traffic x change in rate, not by the change in rate alone. A small entry point can swing 10 points by chance.
- **Follow-up 1.** "Could the total fall although no entry point changed?" Answer: yes, if traffic moved toward entry points that convert less (a mix shift). Recompute the total with last week's traffic shares to separate the two.
- **Follow-up 2 (ST-078).** "Orders fell in one city of a delivery marketplace." Answer: split it into demand (sessions, conversion), couriers (couriers online, delivery time) and merchants (stores open, items available). A courier shortage shows first as longer delivery times, then as lower conversion.

### 14. ml-basics-analyst: 2 (1 Missing, 1 Shallow)

Questions in `site/data/q/aiml.js`, tagged analyst and data-ai. Subject ai/ml.

- **Opening (ST-033).** "Build a model to choose which donors to ask, to make the most expected net revenue." Answer: predict each person's chance to give and expected gift; ask when chance x gift is above the cost of asking; judge the model by the profit it makes on people it was not trained on, not by accuracy.
- **Follow-up (ST-032).** "Explain ARIMA and random forest." Answer: ARIMA forecasts one series from its own past values and past errors, after differencing removes the trend; it suits steady series such as monthly volume. A random forest averages many decision trees built on random samples of rows and inputs; it handles curved effects and interactions, cannot extrapolate past the data it saw, and gives a rough feature importance.

### 15. Tags with one row each

- **metrics-define (ST-070).** "A change made calls shorter and more frequent, so calls per user rose. Is that success?" Answer: only if the metric still tracks value. When behavior changes, check the metric against the goal (successful calls, total time, retention) and replace it if it now rewards the wrong thing. File `site/data/q/metrics.js`, subject data/metrics.
- **stats-ci (ST-006).** "Conversion is 10.0% and 11.2% on 5,000 users each. Give 95% intervals." Answer: for each rate, p ± 1.96 x square root of (p x (1 - p) / n), so ±0.83 and ±0.87 points. For the difference, 1.2 ± 1.96 x square root of (0.10 x 0.90 / 5,000 + 0.112 x 0.888 / 5,000) = 1.2 ± 1.21 points. Follow-up: "The two intervals overlap. Is there no difference?" Answer: overlap does not settle it; read the interval of the difference. Deepen bi#q-stats-1 and add a calc in `site/data/scen/calc.js`, subject data/stats.
- **stats-errors-power (ST-007).** "Which is worse here, a Type I or a Type II error?" Answer: compare what each costs: shipping a change that does nothing (cost to build and keep, possible harm) against missing a real gain. For a cheap change that is easy to undo, a missed gain is often worse, so accept a higher alpha or buy more power; for a credit policy, a false win is worse, so be stricter. File `site/data/q/stats.js`, subject data/stats.
- **guesstimate (ST-107).** "How does an amusement park make money, and what is its net income?" Answer: visit days = season pass holders x visits each + single visitors; revenue = tickets and passes + spending in the park + parking; then walk down the income statement as in the business-case list. File `site/data/scen/calc.js`, subject data/bizcase.
- **new:weighted-average-mix (ST-094).** A chart version of ana-cs-06 or ae-c01 in `site/data/scen/mc.js` (which already draws charts, as in ae-m01), tagged analyst. Answer at each level: add the counts, then divide; then say whether the rates or the mix moved. Subject data/bizcase.
- **new:stat-software (ST-010).** "Which SAS procedure makes a frequency table?" Answer: `PROC FREQ`, with `TABLES a*b` for a cross table and the `CHISQ` option for a chi-square test; `PROC MEANS` gives means and SDs. In SPSS: Analyze, Descriptive Statistics, then Frequencies or Crosstabs. File `site/data/q/govdata.js`, subject biz/gov.
- **new:stats-in-sql (ST-028).** "Compute the correlation of x and y in SQL without CORR." Answer: `(AVG(x * y) - AVG(x) * AVG(y)) / (STDDEV_POP(x) * STDDEV_POP(y))`, after keeping only rows where both are not null; check it against `CORR(x, y)` where the database has one. File `site/data/scen/sql.js`, subject data/stats.
- **new:math-calculus (ST-029).** "Differentiate x to the power x." Answer: write it as e to the power (x ln x), so the derivative is x to the power x, times (ln x + 1). Follow-up: where f' > 0 the curve rises, where f'' > 0 it bends upward, and where f' = 0 and f'' < 0 it has a peak. File `site/data/q/stats.js`, tagged data-ai, subject data/stats.

## 4. Items that are wrong or outdated

1. **ana-stats, "Designing a test", evidence line.** It says no interview account names a sample size question, "so this is a Medium bet". That is outdated: this bank has dated reports that ask for power and the minimum detectable effect (ST-037, Meta, 2025), for sample size and the effect of the baseline rate (ST-051, Google, posted 2026-08), and for power (ST-002, Kikoff, 2026-12). Source: the rows in `stats-cases.md`.
2. **ana-stats, "Errors in a test", evidence line.** It says no account names the topic as a question of its own. ST-007 does (Meta onsite product case: which error costs more). Source: the Glassdoor review cited in ST-007.
3. **ana-hiring.** It says 2025 accounts for nearby roles mention logistic regression, but no item on the site teaches logistic regression. Not wrong, but the guide names a gap that the site does not fill.
4. **Role tags.** The data-ai role has no statistics, experiments or case topic tier (the RT lines), and no stats, case, metrics or credit item carries data-ai. 63 of the bank's 128 rows are data scientist titles, so the right items exist but are hidden from that role. Source: the inventory's RT lines and the bank's counts by role.
5. **ana-c02 tag.** It is marked Can skip for analyst, yet it is the nearest worked case to the Capital One partnership and price cut rows (ST-109, ST-101).
6. **cs-06.** It gives $400 of lifetime margin by counting the first year in full. If margin comes at the end of each year from the customers still there, the same inputs give $100 x 0.75 / 0.25 = $300. The question says "roughly" and offers no $300, so it is not wrong, but the explanation should name its timing, because interviewers use both.

Checked and found right: bi#q-stats-1 (standard error 0.62 points, range -0.01 to 2.41), bi#s-uneven and bi#stats (p = 0.00003 for 5,210 against 4,790, and p = 0.42 for 5,040 against 4,960), ana-st-01 and ana-k01 (the rules of 16 and 21), ana-st-05 (64%), ana-c03 (break-even at 1.33%), ana-cr-01, and the peeking figure in bi#stats (26.1% when testing after every one of 150 observations), which matches Evan Miller's "How Not To Run an A/B Test" (https://www.evanmiller.org/how-not-to-run-an-ab-test.html, read 2026-12-23).

## 5. After the new guides (2026-12-23)

A second pass, the same day, after the site gained the interview guide `analytics` (Statistics, tests, metrics and cases; roles analyst and data-ai). It is in `site/data/interview/analytics-*.js`: 37 topics in six groups (cases, ab, stats, product, ba, rounds), each with an opening question, a model answer, 3 or 4 follow-ups in `next`, and worked tables in `more`; 54 drills in `analytics-practice.js`; and a quick review with answer steps in `analytics-review.js`. All of it was read in full. The other items new in the updated inventory were searched for these rows too. Only three touch them: `aieng#e-offline` and `aieng#e-online` (offline and online evaluation of an LLM feature) and the study guide section `psk-adtech` (the ad auction, CPM and fill rate). The `coding` and `dataeng` guides hold nothing for these rows.

How this pass was scored:

- The rules are the same as in the first pass. Covered rows stayed Covered: no item cited in section 1 was removed, because no quiz, exercise or study guide line for statistics or cases changed between the two inventories. Every Shallow and Missing row was scored again.
- Drills are named by the number the page shows them with, from analytics#p1 (a review on 2026-12-23 renumbered them from the inventory's count, which starts at 0). Topics are named analytics#id.
- One rule is now written down. Where a row reports a follow-up, the site must teach that exact twist. Where a row has no follow-ups and relies on the bank's usual chain, the idea is enough. For example, ST-021 reports "time of day as categories". The site shows how to enter a category (region), but it never shows a numeric input whose effect is not a straight line, so ST-021 stays Shallow. ST-022 to ST-024 rely only on the chain's "categories versus linear" step, and the categories paragraph in analytics#st-regression answers that step.
- The worked numbers in all 37 topics and 54 drills were checked again by hand, and all of them are right (see the end of this section).

### Rows whose score changed (82)

| Q-ID | Before | After | Items |
|---|---|---|---|
| ST-004 | Shallow | Covered | analytics#st-tests, analytics#st-pvalue, analytics#st-errors |
| ST-005 | Shallow | Covered | analytics#st-tests (its opening question, worked to t = 2.0 and a one-sided p) |
| ST-006 | Shallow | Covered | analytics#st-pvalue (both intervals and the difference, with the formula), analytics#p31, analytics#p50 |
| ST-007 | Shallow | Covered | analytics#st-errors (its opening question), analytics#p10 |
| ST-008 | Missing | Covered | analytics#st-sd (its opening question, and the standard error), analytics#p5, analytics#p6 |
| ST-009 | Missing | Covered | analytics#st-sd |
| ST-010 | Missing | Covered | analytics#rd-gov (PROC FREQ, TABLES a*b, CHISQ), analytics#p9 |
| ST-011 | Shallow | Covered | analytics#st-sd (shape of daily searches or minutes, and the three numbers to report) |
| ST-012 | Shallow | Covered | analytics#st-sd |
| ST-014 | Missing | Shallow | analytics#st-bayes, analytics#p15, analytics#p44 |
| ST-015 | Shallow | Covered | analytics#st-bayes (the coupon, with its variance), analytics#p45 |
| ST-016 | Missing | Covered | analytics#st-bayes (each person at 10% against exactly one click), analytics#p16 |
| ST-017 | Missing | Covered | analytics#c-return (NPV, and two projects with uncertain payoffs), analytics#p17 |
| ST-018 | Missing | Covered | analytics#st-bayes (one and two re-rolls), analytics#p18 |
| ST-019 | Missing | Shallow | analytics#c-ev |
| ST-020 | Shallow | Covered | analytics#st-regression (its opening question, with R-squared) |
| ST-022 | Shallow | Covered | analytics#st-tests, analytics#st-regression (and, since the review of 2026-12-23, its follow-up on planning a flight delay analysis), analytics#st-logistic |
| ST-023 | Shallow | Covered | analytics#st-regression (its follow-up on planning a flight delay analysis that ends in a recommendation, added in the review of 2026-12-23), analytics#st-causal, the analytics guide's answer steps |
| ST-024 | Shallow | Covered | analytics#st-logistic (checks on unseen data), analytics#rd-capone (what is wrong with a model) |
| ST-025 | Shallow | Covered | analytics#st-logistic, analytics#c-card (default chance of a new segment) |
| ST-026 | Shallow | Covered | analytics#st-regression (ranking features) |
| ST-027 | Missing | Covered | analytics#st-regression (VIF and remedies), analytics#p36 |
| ST-028 | Missing | Covered | analytics#st-causal (the SQL, tested) |
| ST-029 | Missing | Shallow | analytics#p41 |
| ST-032 | Missing | Shallow | analytics#p40 |
| ST-033 | Shallow | Covered | analytics#c-ev (expected value per person, mail from the top), analytics#st-logistic |
| ST-034 | Shallow | Covered | analytics#ab-defend |
| ST-035 | Shallow | Covered | analytics#ab-strat, analytics#ab-design, analytics#pr-notest (methods from strongest to weakest) |
| ST-039 | Shallow | Covered | analytics#ab-strat (ramp, uneven split), analytics#ab-network (users who affect each other), analytics#ab-design |
| ST-040 | Shallow | Covered | analytics#ab-strat (several versions, Bonferroni), analytics#st-tests (ANOVA) |
| ST-041 | Shallow | Covered | analytics#ab-network (content from people who are not friends) |
| ST-044 | Shallow | Covered | analytics#ab-network (its opening question: drivers, switchback) |
| ST-046 | Shallow | Covered | analytics#pr-notest (holdout), analytics#ab-did, analytics#c-churn (value and cost by channel) |
| ST-047 | Shallow | Covered | analytics#ab-strat (a 2 x 2 design for the disclosure and the bonus) |
| ST-051 | Shallow | Covered | analytics#ab-pitfalls (peeking, novelty), analytics#ab-design, analytics#ab-readout (a guardrail that falls) |
| ST-053 | Shallow | Covered | analytics#ab-defend, analytics#ab-pitfalls |
| ST-054 | Shallow | Covered | analytics#ab-did (another change in the same city), analytics#pr-notest |
| ST-055 | Shallow | Covered | analytics#ab-pitfalls, analytics#ab-network |
| ST-056 | Shallow | Covered | analytics#ab-readout (its opening question), analytics#ab-strat, analytics#p48 |
| ST-058 | Shallow | Covered | analytics#ab-readout (all, one segment or no one), analytics#c-churn |
| ST-059 | Missing | Shallow | analytics#pr-notest |
| ST-060 | Shallow | Covered | analytics#ab-did (parallel trends, other changes, the computation, standard errors, the payoff) |
| ST-061 | Shallow | Covered | analytics#ab-did |
| ST-062 | Shallow | Covered | analytics#pr-notest, analytics#st-causal |
| ST-070 | Shallow | Covered | analytics#pr-drop (calls per user), analytics#pr-success |
| ST-073 | Shallow | Covered | analytics#ab-readout (the SQL, tested) |
| ST-077 | Shallow | Covered | analytics#pr-drop (change in rate times share of traffic) |
| ST-078 | Shallow | Covered | analytics#ab-network, analytics#pr-drop |
| ST-079 | Shallow | Covered | analytics#c-churn (cohorts at the same age), analytics#st-causal |
| ST-081 | Shallow | Covered | analytics#pr-case (signs of an unmet need for group calls) |
| ST-082 | Shallow | Covered | analytics#pr-case, analytics#pr-success |
| ST-083 | Shallow | Covered | analytics#pr-case (sizing, competing strategies), analytics#pr-drop |
| ST-084 | Shallow | Covered | analytics#pr-case |
| ST-085 | Shallow | Covered | analytics#pr-success, analytics#ab-design |
| ST-086 | Shallow | Covered | analytics#pr-case (its opening question) |
| ST-087 | Shallow | Covered | analytics#pr-success (the dispute feature, a target, the outcome after filing) |
| ST-089 | Shallow | Covered | analytics#pr-case (two leaders disagree) |
| ST-091 | Shallow | Covered | analytics#c-breakeven (the best price, numbers heard) |
| ST-092 | Shallow | Covered | analytics#c-breakeven, c-cannibal, c-return, c-capacity, c-deals |
| ST-093 | Shallow | Covered | as ST-092 |
| ST-095 | Shallow | Covered | analytics#c-deals |
| ST-096 | Shallow | Covered | analytics#c-deals |
| ST-097 | Shallow | Covered | analytics#c-deals |
| ST-098 | Shallow | Covered | analytics#c-cannibal |
| ST-100 | Shallow | Covered | analytics#c-breakeven (Year 2 with new rent) |
| ST-101 | Shallow | Covered | analytics#c-cannibal (30% off a rental), analytics#p19 |
| ST-102 | Shallow | Covered | analytics#c-return, analytics#p23 |
| ST-103 | Shallow | Covered | analytics#c-return (payback, price and life) |
| ST-105 | Shallow | Covered | analytics#c-income, analytics#c-return |
| ST-106 | Shallow | Covered | analytics#c-capacity (ride capacity, a skip pass tested by day) |
| ST-110 | Shallow | Covered | analytics#c-ev (its opening question) |
| ST-112 | Shallow | Covered | analytics#c-capacity (its opening question) |
| ST-115 | Shallow | Covered | analytics#c-ev, analytics#c-capacity |
| ST-116 | Shallow | Covered | analytics#c-deals (loyalty card, break-even share) |
| ST-118 | Shallow | Covered | analytics#c-deals (loss leader) |
| ST-119 | Shallow | Covered | analytics#c-deals (the mulch promotion) |
| ST-120 | Shallow | Covered | analytics#c-ev, analytics#c-return |
| ST-121 | Shallow | Covered | analytics#c-card |
| ST-122 | Shallow | Covered | analytics#c-card, analytics#p52 |
| ST-124 | Shallow | Covered | analytics#c-card (which segment gets cashback) |
| ST-125 | Shallow | Covered | analytics#pr-north (users who reached it against similar users, then a test), analytics#c-churn |
| ST-126 | Shallow | Covered | analytics#c-churn |

Rows that changed: 69 went from Shallow to Covered, 8 from Missing to Covered, and 5 from Missing to Shallow. The 12 rows that were Shallow and are still Shallow are listed under the remaining gaps below.

### Counts after

Before: 31 Covered, 81 Shallow, 13 Missing. After: 108 Covered, 17 Shallow, 0 Missing (125 rows scored). Capital One: before 6, 37 and 4; after 37 Covered and 10 Shallow.

| Topic tag | Rows scored | Before: Covered / Shallow / Missing | After: Covered / Shallow / Missing |
|---|---|---|---|
| business-case-profit | 28 | 3 / 25 / 0 | 23 / 5 / 0 |
| product-case | 10 | 0 / 10 / 0 | 8 / 2 / 0 |
| stats-probability-bayes | 6 | 0 / 1 / 5 | 4 / 2 / 0 |
| ab-design | 17 | 8 / 9 / 0 | 16 / 1 / 0 |
| stats-regression | 8 | 0 / 7 / 1 | 7 / 1 / 0 |
| ab-pitfalls | 5 | 0 / 5 / 0 | 4 / 1 / 0 |
| ab-quasi | 4 | 0 / 3 / 1 | 3 / 1 / 0 |
| ml-basics-analyst | 3 | 1 / 1 / 1 | 2 / 1 / 0 |
| guesstimate | 1 | 0 / 1 / 0 | 0 / 1 / 0 |
| new:math-calculus | 1 | 0 / 0 / 1 | 0 / 1 / 0 |
| new:weighted-average-mix | 1 | 0 / 1 / 0 | 0 / 1 / 0 |
| metrics-define | 10 | 9 / 1 / 0 | 10 / 0 / 0 |
| metrics-diagnose-drop | 5 | 3 / 2 / 0 | 5 / 0 / 0 |
| stats-clt-distributions | 5 | 1 / 2 / 2 | 5 / 0 / 0 |
| ab-readout | 4 | 1 / 3 / 0 | 4 / 0 / 0 |
| case-credit-risk | 4 | 1 / 3 / 0 | 4 / 0 / 0 |
| case-churn-ltv | 3 | 0 / 3 / 0 | 3 / 0 / 0 |
| stats-pvalue | 3 | 3 / 0 / 0 | 3 / 0 / 0 |
| stats-tests-choice | 3 | 1 / 2 / 0 | 3 / 0 / 0 |
| new:stat-software | 1 | 0 / 0 / 1 | 1 / 0 / 0 |
| new:stats-in-sql | 1 | 0 / 0 / 1 | 1 / 0 / 0 |
| stats-ci | 1 | 0 / 1 / 0 | 1 / 0 / 0 |
| stats-errors-power | 1 | 0 / 1 / 0 | 1 / 0 / 0 |
| **All rows** | 125 | 31 / 81 / 13 | 108 / 17 / 0 |
| Capital One rows | 47 | 6 / 37 / 4 | 37 / 10 / 0 |

### Gaps that remain, ranked

17 rows, all Shallow. They are ranked by tag, with the most Shallow rows first. The example numbers are made up and were checked by hand.

**1. business-case-profit: 5 (ST-099, ST-104, ST-108, ST-111, ST-114). Subject data/bizcase.**

- **ST-099 (deepen analytics#c-cannibal).** Two things are still missing. First, keeping both burgers against replacing the beef one: if beef is dropped, you save its costs but lose the margin of every beef buyer who does not switch. Second, a price for a target margin once fixed costs are included: with a $5.50 cost and $30,000 a month fixed over 8,000 burgers, the full cost is $9.25 a burger, so a 40% margin needs a price of 9.25 / 0.6 = $15.42.
- **ST-104 (deepen analytics#c-return).** A way to decide when a government buys the power. A government compares the cost per MWh over the plant's life, how reliable the supply is, and its policy goals, such as emissions and local jobs. The seller's question then becomes the lowest contract price that still earns 10%: $6.87M a year divided by the output.
- **ST-108 (deepen analytics#c-capacity, which today covers rides at a park, not ride sharing).** What one trip earns, and driver utilization. The platform earns its take rate times the fare, minus its costs for each trip. A driver gets the rest of each fare, times the trips per hour, and utilization sets the trips per hour. At a $15 fare, a 25% take and 2.5 trips an hour, a driver grosses 0.75 x 15 x 2.5 = $28.13 an hour before costs.
- **ST-111 (deepen analytics#c-ev).** The lowest price at which to sell a show. Sell only if the price, plus the profit from reinvesting it, is at least the value you give up. If keeping the show is worth $10M and reinvested money earns 20%, the lowest price is 10 / 1.2, about $8.33M. analytics#c-ev already covers the reported follow-ups (renew or replace, and the break-even chance).
- **ST-114 (a new cases topic, or deepen analytics#c-capacity).** What one order earns for a grocery delivery startup, and prices that differ by region. Each order earns the basket times its margin, plus the delivery fee, minus the costs of picking, delivery and payment. Take a $60 basket at a 25% margin with a $5 fee, $6 of picking, $8 of delivery and $1.80 of payment: 15 + 5 - 6 - 8 - 1.80 = $4.20 an order. Where delivery costs more, the fee or the minimum basket has to rise.

**2. product-case: 2 (ST-080, ST-088). Subject data/metrics.**

- **ST-080 (deepen analytics#pr-case, at its Clarify step).** The reported follow-up asks whether you are judging one feature, one screen or the whole app. Say it first, because each level needs a different main metric. For example: time spent on one feature, sessions on one screen that include an interaction, or weekly active users who post or message.
- **ST-088 (deepen analytics#pr-case, follow-up 3).** The site only says to ask which goal applies, but the reported follow-up wants you to choose one. Look at where people who do not subscribe meet the feature. If they see it locked, its job is to make them subscribe. If only subscribers ever see it, its job is to keep them. Revenue comes from both, so it is the result, not the goal of one feature.

**3. stats-probability-bayes: 2 (ST-014, ST-019). Subjects data/stats and data/bizcase.**

- **ST-014 (deepen analytics#st-bayes, in its first line).** The formula is missing, as are the words prior and posterior. The formula is P(A given B) = P(B given A) x P(A) / P(B), where P(A) is the prior and P(A given B) the posterior. On the topic's fraud table: 0.9 x 0.01 / 0.0585, about 15%.
- **ST-019 (a chart in analytics#c-ev, or an exercise with a chart in `site/data/scen/mc.js`, which already draws charts, tagged analyst).** No item gives a chart to read the probabilities or shares from. The math is taught.

**4. Tags with one row each.**

- **ab-design, ST-042 (a new analytics topic in group ab). Subject data/stats.** How to evaluate ads ranking. The nearest items are aieng#e-offline and aieng#e-online (for LLM features) and psk-adtech (the auction, not ranking). Offline, check on held-out logs how well the model's predicted clicks rank what users later clicked (AUC, log loss). Online, run an A/B test with metrics for each side: users (ads hidden, engagement over weeks), advertisers (conversions, cost per conversion) and the platform (revenue per 1,000 impressions), with ad load as a guardrail.
- **stats-regression, ST-021 (deepen the categories paragraph in analytics#st-regression). Subject data/stats.** Spotting a number that should not be a straight line. Entered as 0 to 23, hour of day forces the effect to change by the same amount every hour, from midnight to 11 pm. Delays peak in the evening, so put hour in as bands (morning, midday, evening, night) or as indicator columns. Both of the other reported follow-ups, logistic regression and multicollinearity, are now Covered.
- **ab-pitfalls, ST-052 (deepen analytics#ab-network). Subject data/stats.** The reported follow-up: how to estimate the correlation within clusters before the test. Take a past period of the metric and split its variance into the part between clusters and the part within them (a one-way ANOVA by cluster). ICC = between / (between + within). The contamination check, how many control users deal with treated ones, is also missing.
- **ab-quasi, ST-059 (deepen analytics#pr-notest, which covers measuring a launch without a test, not building recommendations without one). Subject data/stats.** First evaluate candidate models on past data: does the model rank near the top what users later clicked? Show new users a popular list until they have history, then switch to personal lists and keep a small holdout.
- **ml-basics-analyst, ST-032 (turn analytics#p40 into a topic, or term cards). Subject ai/ml.** Today each model gets one line. ARIMA: the AR part uses past values, I differences the series to remove the trend, and the MA part uses past forecast errors. It fits one steady series, which must be stationary after differencing. A random forest averages many trees, each built on a bootstrap sample of rows with random features at each split. It captures effects that are not a straight line and effects that combine, it needs no scaling, and it overfits less than one tree. But it is hard to explain, and it cannot predict beyond the range of the training data.
- **new:math-calculus, ST-029 (deepen analytics#p41). Subject data/stats.** Sketching a function from its slope and curvature. Where f' > 0 the curve rises, and where f' < 0 it falls. Where f'' > 0 it bends up, and where f'' < 0 it bends down. A point with f' = 0 is a peak if f'' < 0 there and a valley if f'' > 0. Where f'' changes sign, the curve has an inflection point.
- **guesstimate, ST-107 (deepen analytics#c-income). Subject data/bizcase.** The reported follow-up: revenue from season pass holders against single visitors. Visit days = pass holders x their visits each + single visits. 50,000 holders who come 8 times each, plus 600,000 single visits, make 1,000,000 visit days. Tickets and passes then bring 50,000 x $150 + 600,000 x $70 = $49.5M. The walk down to net income is now Covered.
- **new:weighted-average-mix, ST-094 (a chart, as for ST-019). Subject data/bizcase.** The weighted average and the mix shift are taught in analytics#c-ev and analytics#p53, with the analyst tag, but no item asks you to read them off a chart.

### Covered rows whose notes in section 1 are now resolved

- ST-036 and ST-067: analytics#pr-north names and defines a North Star metric.
- ST-045: a holdout and a region comparison are now taught (analytics#pr-notest, analytics#ab-did).
- ST-109: analytics#c-deals works a partnership case, so the Can skip tag on ana-c02 no longer leaves a gap.
- Still open: ST-037, because the name "minimum detectable effect" appears nowhere on the site. analytics#ab-design says "the smallest effect worth finding". ST-071 is also still open: no item notes that credit outcomes arrive months later, or says which early signals to watch.

### The data-ai role gap

For these rows it is closed. A correction to section 4, item 4 comes first, because it changes how big that gap ever was. The site files data scientist jobs under the role analyst, not data-ai: in `site/data/paths.js`, the data scientist job family (`data-sci`) has `role: 'analyst'`. So the first pass's "data-ai" flags, on 53 data scientist rows, measured the tagging rule this review was given, not what the site shows a data scientist, whose pages use the analyst role.

Where things stand now:

- **Data scientist titles.** The data scientist family's statistics round and case round both list the analytics guide to review. The subjects data/stats, data/bizcase, data/metrics and biz/credit link its topics. Every Covered or Shallow row now has an analytics item among its best items, or an aieng one for ST-042, and both guides carry analyst and data-ai. No row now lacks the right role tag.
- **The data-ai role itself (the data engineer, AI engineer and software engineer families).** Part of the gap is still open. None of the 76 statistics, case, metrics and credit quiz questions and exercises carries data-ai. The RT lines still give data-ai no statistics or case tier, and those three families do not list the analytics guide. That matters little for these rows, which are data scientist, analyst and statistician questions.

### Section 4, after the new guides

- Items 1 and 2 (the evidence lines in ana-stats, "Designing a test" and "Errors in a test") have not changed and are still out of date.
- Item 3 (ana-hiring names logistic regression) is resolved: analytics#st-logistic teaches it.
- Item 4: see the correction above.
- Item 5 (ana-c02 tagged Can skip) has not changed, but it no longer matters (see ST-109 above).
- Item 6 (cs-06, which does not say which timing it uses) has not changed.

### Checks on the new items

- **Numbers checked and found right.** The topics: lamp break-even and the price table; the burger case and its break-even of about 9,230; the margin ratios; the capital recovery factor (0.1175 at 10% over 20 years, and 0.1061 over 30); the 172,000 and 196,000 MWh; the expected NPVs; the voucher rows, the -$5,650 and the 18% break-even share; the series tie at 5 / 17; the income statement and operating leverage; the card portfolio ($280, $50.4M, $43.2M); 78,400 per group; chi-square 14.4 (p 0.00015) and 0.9 (p 0.34); the uneven split factors 1.56 and 2.78; the design effects 1.98 and 20.95; the South interval of -3.6 to +1.6 points; the 0.0 to 2.0 point interval at p 0.049; t = 2.0 with a one-sided p of 0.023; the regression range of $0.54 to $4.26; the odds 2% to 2.55% and 20% to 24.3%; the Bayes results 15%, 48% and 62%; the die values 4.25 and 4.67; the funnel 12.6% to 10.1%. The drills: p15 (14%), p17 ($4,132), p21 (6.9%), p22 (chi-square 18), p23 (0.2505), p31, p44 (42%), p45 (about 2%), p46 (45,000), p48, p49 (0.46), p50 (0.04 to 2.96 points) and the rest. Also aieng#e-online: z = 2.31, p = 0.021.
- **Sources checked.** Microsoft Research's SRM article gives about 6% of tests and a p-value threshold of 0.0005, as ab-pitfalls says. Evan Miller's article says ten peeks turn a nominal 1% into about 5%, as the peeking row says. Not checked: Penn State's example of one point moving r from 0.73 to -0.96 (analytics#st-causal), because the page did not load (certificate error).
- **Minor wording to tidy. None of it is wrong.**
  - The quick review says the 50,600 against 49,400 split has "a chi-square p of about 0.0001", while ab-pitfalls says 0.00015. Both round 0.000148. Using 0.00015 in both would be consistent.
  - analytics#st-sd gives the population standard deviation (0.7 and 6.9) without saying so. The sample formula gives 0.76 and 7.3.
  - The mulch loss leader in analytics#c-deals assumes one bag per buyer, 10,000 buyers. Saying so would make the 5.6% break-even easy to follow.

## 6. Final, after the second pass (2026-12-23)

The analytics guide had a second pass after section 5. It now has 37 topics and 61 drills; the seven new drills are added at the end, as analytics#p55 to analytics#p61, so the earlier drill numbers still hold. Everything that changed in `site/data/interview/analytics-*.js` since section 5 was read in full.

How this pass was scored:

- Every row that section 5 left Shallow was scored again, with the same rules; section 5 left no row Missing.
- ST-019 and ST-094 were scored once more after two exercises with drawn charts, ana-m07 and ana-m08, were added at the end of `site/data/scen/mc.js` (role analyst). Both were read in full, and their numbers are right.
- Covered rows stay Covered. All 118 items cited for them in sections 1 and 5 still exist on the site (checked by id).
- No site file was changed.

### Counts

| | Covered | Shallow | Missing |
|---|---|---|---|
| Section 1 (first pass) | 31 | 81 | 13 |
| Section 5 (after the analytics guide) | 108 | 17 | 0 |
| Second pass, before the chart exercises | 123 | 2 | 0 |
| **Final** | **125** | **0** | **0** |
| Capital One rows (47), final | 47 | 0 | 0 |

Final counts: 125 Covered, 0 Shallow, 0 Missing. Every topic tag is now fully Covered.

### Final status of the 17 rows that section 5 left Shallow

All 17 are now Covered: 15 by the second pass of the analytics guide, and ST-019 and ST-094 by the two exercises with drawn charts.

| ID | Section 5 | Final | Item |
|---|---|---|---|
| ST-014 | Shallow | Covered | analytics#st-bayes: the formula, with prior, posterior and likelihood, worked on the fraud table |
| ST-019 | Shallow | Covered | ana-m07: Bayes read off a drawn bar chart (share of applications and approval rate by channel), with the trap of a share against a rate; analytics#c-ev |
| ST-021 | Shallow | Covered | analytics#st-regression: hour of day as bands or a piecewise line, and the plot of the residuals against the hour that shows the problem |
| ST-029 | Shallow | Covered | analytics#p55 (sketch from the signs of f' and f''), analytics#p41 |
| ST-032 | Shallow | Covered | analytics#p40: what each part of ARIMA does, when it fits, and what a random forest is good and bad at |
| ST-042 | Shallow | Covered | analytics#ab-design: ads ranking checked offline (AUC, calibration), then online with metrics for users, advertisers and the platform, plus the shared-budget catch |
| ST-052 | Shallow | Covered | analytics#ab-network: the ICC from past data with a one-way ANOVA (worked), and a contamination check |
| ST-059 | Shallow | Covered | analytics#pr-notest: recommendations checked on past data, a popular list for new users, and a holdout |
| ST-080 | Shallow | Covered | analytics#pr-case: say first whether you judge one feature, one screen or the whole app, with a main metric for each |
| ST-088 | Shallow | Covered | analytics#pr-case, follow-up 3: pick the goal from where non-subscribers meet the feature |
| ST-094 | Shallow | Covered | ana-m08: a weighted average from a drawn chart of segment shares and a table of spend per card, with the mix shift; analytics#c-ev, analytics#p56 |
| ST-099 | Shallow | Covered | analytics#c-cannibal: keep both burgers or replace beef (worked), and a price for a target margin; analytics#p60 |
| ST-104 | Shallow | Covered | analytics#c-return: when the buyer is a government, and the lowest contract price that still earns 10% |
| ST-107 | Shallow | Covered | analytics#c-income: season pass holders against single visitors, and whether to sell more passes; analytics#p61 |
| ST-108 | Shallow | Covered | analytics#c-capacity: what one ride-sharing trip earns, and driver utilization; analytics#p57 |
| ST-111 | Shallow | Covered | analytics#c-ev: the lowest price at which to sell; analytics#p59 |
| ST-114 | Shallow | Covered | analytics#c-capacity: what one grocery order earns, prices by region, and growth; analytics#p58 |

**The two chart rows.** ana-m07 draws two bar series that measure different things: each channel's share of applications (they add up to 100%) and the approval rate inside each channel (they do not). It asks the chance that an approved application came through a branch: 25 x 0.60 = 15 of 40.5 approvals per 100 applications, about 37%. Its wrong options are the usual misreadings, 60% (the reverse condition) and 25% (the share alone). ana-m08 draws segment shares for two years beside a table of spend per card. Every segment's spend rose, yet the average fell from $1,171 to $1,020. At the 2025 mix, 2026 spend would average $1,230, so the fall comes from the mix. Both were checked by hand. Both are tagged analyst only, which fits: the site files data scientist jobs under the analyst role (section 5).

### Notes on Covered rows that are now resolved

- ST-037: analytics#ab-design names the minimum detectable effect and defines it. It also shows the MDE you get from a given sample, and the power when the true effect is below the MDE.
- ST-071: analytics#pr-success ("When the outcome arrives months later") and analytics#c-card (four past vintages, a leading indicator, and how long the test runs) cover outcomes that arrive months later.
- The three small wording fixes from section 5 are made:
  - the quick review now says p is about 0.00015;
  - analytics#st-sd says it uses the population formula and gives the sample one;
  - the mulch loss leader states one bag per buyer.
- Still open from section 4, outside this guide: the two out-of-date evidence lines in ana-stats, and the timing assumption in cs-06.

### Checks on the new text

- **Numbers checked by hand and found right:**
  - the burger choices ($48,000, $44,000 and $30,500, a gap of $13,500) and the $15.42 price for a 40% margin;
  - $45.80 a MWh;
  - the chart case (68%, then 62.5% of non-renewers on monthly plans);
  - the trip ($2.30 to the platform, $28.13 an hour to the driver, 62.5% utilization, $33.75 at 3 trips);
  - the order ($4.20; $1.20 where delivery costs $11; a fee of $8 or a basket of about $74; about 23,800 orders to cover $100,000);
  - the season pass ($49.5M, $18.75 a visit, +$10 and -$200);
  - the vintages (ratios about 2.5, correlation 0.995, about 13,500 accounts per group);
  - the MDE (1.2 and 0.6 points, and 29% power at half the MDE);
  - the ICC (mean square 4.58 between cities, 0.42, ICC about 0.14);
  - the sample standard deviations (0.76 and 7.3);
  - drills p55 to p61 (x^3 - 3x; 4.5% and 44%; $32 and 67%; $1.60 and a $6.40 fee; $4.8M; $12; 500,000 visit days and $20.4M).
- **Source checked:** the CFPB page on disputing a credit report says the company that supplied the information generally must investigate and respond within 30 days, as analytics#pr-success says.

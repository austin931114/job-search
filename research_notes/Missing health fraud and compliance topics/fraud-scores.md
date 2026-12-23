# Fraud score evaluation: working note (key `fraud-scores`, 2026-12-23)

Working note of one writer in the session "gaps-health-risk". The plan for all eight writers is in `_plan.md` in this folder. The draft is the coordinator's scratch file `drafts/fraud-scores.json`; the coordinator renders it into the site. This note records the sources, the tag reasons, what was left out, and the script that checks every number.

## What the draft holds

Subject `fraud-score` ("Fraud scores: band tables, KS, Gini and retro studies"), role `analyst` only.

| Section id | Title | Tag |
|---|---|---|
| ghr-score-bands | Score band tables and precision at a cutoff | More important (analyst) |
| ghr-ks-gini | KS and Gini: one number for how well a score separates | More important (analyst) |
| ghr-retro-study | Retro studies: testing a score on a client's past applications | More important (analyst) |

- Questions: ghr-53 to ghr-61, three per section, all analyst More important. ghr-62 to ghr-64 are unused.
- Terms (12): score-band-table, capture-rate, review-rate, alert-precision, score-lift (Less important, local), false-positive-ratio, ks-statistic (local), gini-score (local), retro-study, outcome-seasoning, reject-inference (Less important), basis-point. The others are More important for analyst.
- One made-up file runs through all three sections: 200,000 booked applications from 2024 with 1,000 frauds (0.5 percent), scored by two vendors (score A and score B) as of each application date, cut into the same 10 bands. Section 3 adds the 40,000 declined applications that make the 240,000 the lender sent.

## Why each part has its tag

All four employers below map to the site role `analyst`: the Socure and Capital One cards use the job family Data scientist (`prepare.html?job=data-sci`) and the SentiLink and Affirm cards use Data analyst (`prepare.html?job=data-analyst`); both families have `role: 'analyst'` in `site/data/paths.js`. All four postings were open when their cards were last checked.

**ghr-score-bands, More important.**
- SentiLink, Fraud Intelligence Analyst, Insurance (#135, Applied 2026-12-23), `sentilink-fraud-intelligence-analyst-insurance.md`: the take-home is More important on the card (one FIT candidate took 3 days; reported content "find, label and size fraud"), and the card's take-home part says SentiLink states results as precision and recall in the riskiest 10, 25 and 50 basis points. Its missing list names "precision at a cut, cuts as fine as a few basis points". The posting asks the analyst to quantify fraud patterns and their business impact, such as loss avoided.
- Socure, Data Scientist II, Client Analysis (#77, Applied 2026-12-22), `socure-data-scientist-ii-client-analysis.md`: the posting makes this the core of the job (explain how models perform on customer data, threshold tuning, model evaluation; H2O is a named tool and its Gains/Lift table is a band table). The card's practice exercise, inferred from the posting, is a readout of fraud caught and good customers flagged at review rates of 1, 3 and 5 percent; its missing list names score band tables.
- Affirm, Analyst, Risk and Analytics (#87, Applied 2026-12-22): the posting names "frameworks to manage tiered cutoffs" for its fraud models as a duty. No round report names it, but it is a core duty, so More important.
- Capital One, Associate Data Scientist, US Card (#42, Applied 2026-12-18): reported Power Day questions ask for metrics and a threshold for a binary classifier, which is near, not the band table itself, so Less important. The highest tag wins, so the section is More important.

**ghr-ks-gini, More important.**
- Socure (#77): the card's Statistics and ML round (More important) reports a candidate asked to explain AUC to a listener without a technical background (October 2024; paraphrased), the take-home compares classification models, and the missing list names "KS, Gini and score band tables".
- SentiLink (#135), Affirm (#87), Capital One (#42): Less important. Scores are their business and Capital One's rounds ask about classifier metrics, but no card or posting names KS or Gini, and SentiLink's own guide reports precision and recall at cuts instead.

**ghr-retro-study, More important.**
- Socure (#77): analyzing client data sets before and after a sale is the job, the posting names backtesting and train, holdout and out-of-time analysis, and the missing list names "Retro study design: label quality, seasoning and rejected applications".
- SentiLink (#135): the posting says the team's work shapes how SentiLink wins and expands deals and turns fraud analysis into narratives for partners; the missing list names outcome labels and account seasoning; the card's fifth question to ask is how analysts support retrostudies.
- Affirm (#87): Less important; the posting asks for evaluating new data sources for fraud risk, the same test from the buyer's side.
- Capital One (#42): Less important; acquisition and underwriting models meet the declined-applicant problem, but no round report names it.

**Roles left out.** Support: Sardine IT Helpdesk (#168) is a support role and its card names no fraud score topic. Solutions and data-ai: no open application in those roles has a card or posting that names score evaluation. Nothing is tagged Can skip.

**Questions.** Each question takes its section's tag. Mix: calculations (ghr-53, ghr-56, ghr-61), traps (ghr-54 ratio against precision, ghr-57 Gini, ghr-58 equal AUC), "what do you check first" (ghr-55 decile table, ghr-59 young accounts) and a judgment call (ghr-60 declines). All are my own; none copies a reported question.

**Terms.** More important where a card names the idea: score band tables, KS and Gini (Socure missing list); precision at a cut and basis points (SentiLink missing list); capture, review rate and the false positive ratio (Socure's readout of fraud caught and good customers flagged at review rates; Socure's own pages state results as good-to-bad ratios); retro study and seasoning (both missing lists). Less important: `score-lift` (H2O's table has a lift column, but no card or round names lift) and `reject-inference` (the cards name rejected applications, which the retro study section covers; no card or posting names the method).

**Local terms.** `score-lift` is local because "lift" means the change between treatment and control in the A/B test texts. `gini-score` is local because the Gini index of income and Gini impurity share the name; its match words are "Gini coefficient" and "accuracy ratio" only, so a plain "Gini" in a text about income stays plain. `ks-statistic` is local because its match words include plain "KS", which can mean Kansas elsewhere. Each local card stays plain outside the `fraud` topic. No match word equals an existing card's match word (checked against `all-terms.txt`), and no new id clashes with an existing card.

## Sources

Employer pages (each employer's own claims, marked as such in the texts):

1. SentiLink, "What goes into a SentiLink retrostudy", https://www.sentilink.com/resources/blog/what-goes-into-a-sentilink-retrostudy, 2026-05-05, read 2026-12-23. Supports: the sample must be representative of the full application population; at least 100,000 applications and at least 12 months of data; its models typically flag about 2 to 4 percent of applications; a rank-ordered table of precision and recall in the top 10, 25 and 50 basis points, which it says isolates model performance from either vendor's threshold choices; scoring "as of" the application date and look-ahead bias; labels combining fraud labels with charge-offs, account closures and first payment defaults, stated up front; 6 months of seasoning as a floor and 12 to 24 better; synthetic fraud losses tapering around 24 to 36 months on book, identity theft and first-party fraud levelling off around 12 to 18; top-of-funnel rejects with reason tags (fraud, credit, CIP, and the fraud type where possible), because without them a study measures only already-filtered traffic; a held-out dataset for custom models; the same dataset and timeframe for every vendor and like-for-like financial figures; impact from losses prevented, extra approvals and lower operating cost; a good retrostudy should cost nothing.
2. Socure, Sigma Synthetic Fraud product page, https://www.socure.com/products/sigma-synthetic-fraud, updated 2026-12-18, read 2026-12-23. Supports: 92 percent of synthetic fraud in the riskiest 3 percent of applicants at a 2:1 good-to-bad ratio; an example score that steps 18 of 10,000 applicants up to its document check; lenders send past applications with outcomes, including bust-outs and charge-offs; Socure scores the file blind and the lender compares fraud caught and good applicants flagged at the same review rate.
3. Socure tech blog, "Sigma V4.5", https://www.socure.com/tech-blog/sigma-v4-5-transformer-fraud-model, 2026-07-15, read 2026-12-23. Supports: AUC of 96 percent, 99 percent on synthetic identities; one good user flagged per fraudster written as "a false positive rate of 1:1".
4. Socure blog on Sigma Synthetic fraud capture, https://www.socure.com/blog/outperform-socures-sigma-synthetic-achieves-unprecedented-fraud-capture, 2025-02-25 (page updated 2026-12-18), read 2026-12-23. Supports: a fraud capture rate of 74 percent at the 3 percent "risk depth" (59 percent at 1 percent); the source of the term "risk depth".
5. Socure posting, Data Scientist II, Client Analysis, https://jobs.ashbyhq.com/socure/095be3e2-8fbc-49c6-84cb-1d765d0a8576, saved as `career-data/jds/077-2026-12-22_socure_data-scientist-ii-client-analysis.md`. Supports: analyzing customer data sets and explaining model performance through the pre and post sales cycle; H2O and SHAP; backtesting, train, holdout and out-of-time analysis, performance monitoring and threshold tuning.
6. SentiLink posting, Fraud Intelligence Analyst, Insurance, https://jobs.ashbyhq.com/sentilink/8e9e2ec4-419f-4519-8b6d-314c825d3cb0, saved under `career-data/jds/135-*`. Supports: the team's work shapes how SentiLink wins and expands deals; quantifying fraud patterns and their business impact, such as loss avoided; narratives for partners.
7. Affirm posting, Analyst (Risk and Analytics), https://job-boards.greenhouse.io/affirm/jobs/7808667003, saved as `career-data/jds/087-2026-12-22_affirm_analyst.md`. Supports: frameworks to manage tiered cutoffs for proprietary fraud machine learning models; evaluating new data sources for fraud risk.

Primary and reference sources:

8. H2O-3 documentation 3.46.0.12, "Performance and prediction", https://docs.h2o.ai/h2o/latest-stable/h2o-docs/performance-and-prediction.html, read 2026-12-23. Supports: the Gains/Lift table (16 groups by default, by quantiles of the predicted probability), lift, cumulative lift, capture rate, cumulative capture rate, gain, and KS.
9. Federal Reserve Board, "Report to the Congress on Credit Scoring and Its Effects on the Availability and Affordability of Credit", August 2007, https://www.federalreserve.gov/boarddocs/rptcongress/creditscore/creditscore.pdf (downloaded and read as text). Supports: the KS box on page 21 (maximum difference in cumulative proportions of goods and bads, in percentage points, 0 to 100; describes separation at a single point); "Two of the most widely used statistical measures of accuracy" are KS and the divergence statistic, and the divergence formula; hold-out validation; KS of 73.0 for the Fed's base model, called in line with other generic scores by industry representatives; 72.3, 53.4 and 61.7 for its thin-file, clean-file and major-derogatory scorecards; an 18-month performance period. Older source; the definitions have not changed.
10. Basel Committee on Banking Supervision, Working Paper 14, "Studies on the Validation of Internal Rating Systems" (revised May 2005), https://www.bis.org/publications/studies-validation-internal-rating-systems-revised.pdf (downloaded and read as text). Supports: the CAP is also called the Gini curve, Power curve or Lorenz curve; the accuracy ratio (or Gini coefficient) equals 2 x AUC - 1; neither depends on the share of defaulters; accuracy ratios tend to be 50 to 80 percent in practice but depend strongly on the portfolio, and no meaningful general minimum exists; the ROC area coincides with the Mann-Whitney statistic; KS as the maximum of the hit rate minus the false alarm rate. Older source; the definitions have not changed.
11. scikit-learn 1.10.0: `sklearn.metrics.auc` (area by the trapezoidal rule), https://scikit-learn.org/stable/modules/generated/sklearn.metrics.auc.html; `roc_auc_score` (ROC AUC from prediction scores), https://scikit-learn.org/stable/modules/generated/sklearn.metrics.roc_auc_score.html; Decision trees user guide, Gini impurity as the sum over classes of p x (1 - p), https://scikit-learn.org/stable/modules/tree.html. Read 2026-12-23.
12. US Census Bureau, "Income Inequality Metrics", https://www.census.gov/topics/income-poverty/income-inequality/about/metrics.html, revised 2026-11-04. Supports: the Gini index of income, 0 for complete equality and 1 for complete inequality, based on the Lorenz curve.
13. OCC Bulletin 2026-13, "Model Risk Management: Revised Guidance", https://www.occ.gov/news-issuances/bulletins/2026/bulletin-2026-13.html, 2026-04-17. Supports: interagency guidance (OCC, Federal Reserve, FDIC) that replaced the 2011 guidance; it covers outcomes analysis and vendor and other third-party products; it is most relevant to banks with over $30 billion in assets; it sets no enforceable standards; generative and agentic AI are out of scope; it rescinded OCC Bulletin 1997-24 on credit scoring models.
14. OCC Economics Working Paper 2004-5, "Specification and Informational Issues in Credit Scoring", December 2004, https://occ.treas.gov/publications-and-resources/publications/economics/working-papers-archived/economic-working-paper-2004-5.html (PDF downloaded and read as text). Supports: the definition of reject inference; giving rejects outcomes predicted from the accepted sample introduces no bias but a false sense of precision; without new information reject inference is unlikely to help; experiments near the cutoff can be very informative. The views are the authors', not OCC policy.

Tried and not used: OCC Bulletin 1997-24 (404; rescinded by Bulletin 2026-13 on 2026-04-17); the FDIC Credit Card Activities Manual, chapter 8 (access denied); the old Census Gini page address (404, replaced by source 12).

Downloads were kept in their own folders in the coordinator's scratch space and read only as text.

## What was left out, and why

- Fraud types, identity checks, step-up and case review: another writer's subject (`id-fraud`). The retro study section links to it for the fraud types behind the labels.
- Reading SHAP output and graph analytics: not part of this brief.
- Score monitoring after launch (population stability, drift): one line only, in the retro study mistakes. It is a separate topic and no card names it.
- Reject inference methods in detail (parceling, fuzzy augmentation, bureau-based inference): the brief asked for one paragraph, and I read no primary source on the bureau-based method.
- Confidence intervals for AUC and KS: left out to keep the KS and Gini section to its length; the Basel paper notes their width depends mostly on the number of defaulters. The texts use Wilson intervals for precision and label checks instead.
- Term cards not added: AUC (the `roc-auc` card exists; see the observations), first payment default, look-ahead bias and out-of-time test (each explained where first used; the `data-leakage` card covers look-ahead bias).
- The divergence statistic is explained in one clause only, because no card or posting names it.

## Observations on existing site texts (not fixed)

No factual errors found in the texts I read that overlap this topic: the "Fraud capture rate" row and the retro study answer in `industry#fin-lend`, the SR 26-2 lines in `industry#fin-rules` and `industry#fin-new` (they match OCC Bulletin 2026-13), and the AUC and odds passage in `analytics#st-logistic` (its numbers recompute: e^0.25 = 1.284, 2 percent goes to 2.55 percent, 20 percent to 24.3 percent).

1. Tag clash: the term card `model-risk` in `site/data/t/credit.js` has `"imp": {"analyst": "skip"}`, while `industry#fin-rules` tags "SR 26-2, model risk guidance (More important)" and question cr-16 tests SR 26-2. The house rule allows Can skip only with evidence. The card's test line also names only "FHFA's Advisory Bulletin 2013-07", not SR 26-2 or OCC Bulletin 2026-13.
2. Matching gap: the term card `roc-auc` matches "ROC AUC; ROC curve; AUC-ROC; AUROC" but not plain "AUC", so texts that write "AUC" alone get no card, for example `analytics#st-logistic` ("AUC is the chance that the model ranks a random yes above a random no") and the section `gdb-trees`. Adding "AUC" is safe: "PR AUC" is longer and still goes to `pr-auc`.
3. The brief expected AUC text in the `ml` dump; it has none. The `ml` subject shows the `roc-auc` and `pr-auc` cards and question ml-31; the AUC text sits in `analytics#ab-design` and `analytics#st-logistic` (subject `stats`) and in `gdb-trees`.
4. For the coordinator: the retro study section links `subject.html?id=id-fraud` with the title "Identity and fraud checks", the topic's name in `_plan.md`. Change the link text if the subject gets another name.

## The number check

Every number in the draft comes from the script below, run with `node calc.js` from the coordinator's scratch folder `fraud-scores/`. The made-up file has two scores over the same bands, so the same table serves all three sections. Source facts (vendor claims, the Fed's KS values, the Basel range) are quoted, not computed.

Cross-check with the coordinator's `scorecalc.js` on the same two tables (run 2026-12-23): score A "KS = 73.37 (at band 8), AUC = 0.9226, Gini = 0.8452"; score B "KS = 72.36 (at band 8), AUC = 0.9225, Gini = 0.8451"; every per-band value matches the output below. The trapezoid AUC also equals an exact count over every fraud and good pair (ties counted as half), as the output shows.

Two rounding notes: the draft gives 0.884 for 0.8839 (the low end of the tie range) and rounds band trapezoids to four places (0.1764, 0.6786). A check of every number in the JSON against this output left only years, ids, version numbers, quoted source facts and these roundings.

### Script (calc.js)

```js
// Checks every number in the fraud-scores draft (sections ghr-score-bands, ghr-ks-gini, ghr-retro-study).
// One made-up retro study file: 200,000 booked applications from 2024 with 1,000 frauds, scored by two vendors (A and B)
// as of each application date and cut into the same 10 bands, riskiest first. Run: node calc.js
'use strict';
const EDGES = ['0.10%', '0.25%', '0.50%', '1%', '2%', '3%', '5%', '10%', '30%', '100%'];
const APPS = [200, 300, 500, 1000, 2000, 2000, 4000, 10000, 40000, 140000];
const FRAUD = { A: [120, 130, 130, 120, 110, 60, 80, 80, 100, 70], B: [60, 70, 80, 90, 150, 110, 130, 130, 130, 50] };
const sum = (a) => a.reduce((x, y) => x + y, 0);
const N = sum(APPS);
const pct = (x, d) => (100 * x).toFixed(d == null ? 2 : d) + '%';

function analyse(name) {
  const fr = FRAUD[name], F = sum(fr), G = N - F;
  console.log('\n=== Score ' + name + ': ' + N + ' applications, ' + F + ' frauds, ' + G + ' goods, base fraud rate ' + pct(F / N, 3));
  console.log('band | to | apps | frauds | goods | fraud rate | cum apps | cum frauds (capture) | cum goods | gap (pts) | precision at cut | lift | goods per fraud');
  let ca = 0, cf = 0, cg = 0, ks = 0, ksAt = 0, auc = 0, px = 0, py = 0, tie = 0;
  const rows = [];
  fr.forEach((f, i) => {
    const a = APPS[i], g = a - f;
    ca += a; cf += f; cg += g;
    const x = cg / G, y = cf / F, gap = y - x;
    if (gap > ks) { ks = gap; ksAt = i; }
    auc += (x - px) * (y + py) / 2; px = x; py = y;
    tie += 0.5 * (f / F) * (g / G);
    const prec = cf / ca, lift = prec / (F / N), lift2 = (cf / F) / (ca / N);
    rows.push({ i, a, f, g, ca, cf, cg, x, y, gap, prec, lift });
    console.log((i + 1) + ' | ' + EDGES[i] + ' | ' + a + ' | ' + f + ' | ' + g + ' | ' + pct(f / a, 3) + ' | ' + pct(ca / N, 2) + ' | ' + pct(y, 1) +
      ' | ' + pct(x, 3) + ' | ' + (100 * gap).toFixed(2) + ' | ' + pct(prec, 2) + ' | ' + lift.toFixed(2) + (Math.abs(lift - lift2) > 1e-9 ? ' (MISMATCH ' + lift2 + ')' : '') +
      ' | ' + (cg / cf).toFixed(3));
  });
  // Mann-Whitney check: every fraud-good pair; a fraud in a riskier band counts 1, the same band counts 1/2 (a tie).
  let pairs = 0;
  fr.forEach((f, i) => {
    const goodsSafer = APPS.slice(i + 1).reduce((s, a, k) => s + (a - fr[i + 1 + k]), 0);
    pairs += f * goodsSafer + 0.5 * f * (APPS[i] - f);
  });
  const mw = pairs / (F * G);
  console.log('KS = ' + (100 * ks).toFixed(2) + ' points, at the edge of band ' + (ksAt + 1) + ' (review rate ' + EDGES[ksAt] + ')');
  console.log('AUC (trapezoids) = ' + auc.toFixed(6) + '; AUC (pairs, ties as half) = ' + mw.toFixed(6) + '; Gini = 2 x AUC - 1 = ' + (2 * auc - 1).toFixed(6));
  console.log('Tie term (sum of 0.5 x fraud share x goods share by band) = ' + tie.toFixed(6) + '; raw-score AUC lies in [' + (auc - tie).toFixed(4) + ', ' + (auc + tie).toFixed(4) + ']');
  const last = fr.length - 1;
  console.log('Tie term of band 10 alone = ' + (0.5 * (fr[last] / F) * ((APPS[last] - fr[last]) / G)).toFixed(6) + ' (fraud share ' + pct(fr[last] / F, 1) + ', goods share ' + pct((APPS[last] - fr[last]) / G, 2) + ')');
  return { F, G, rows, ks, ksAt, auc, tie };
}
const A = analyse('A'), B = analyse('B');

console.log('\n=== Section 1 readings for score A');
[0, 3, 6].forEach((i) => {
  const r = A.rows[i];
  console.log('cut at ' + EDGES[i] + ': flagged ' + r.ca + ', frauds ' + r.cf + ', goods flagged ' + r.cg + '; review rate ' + pct(r.ca / N, 2) + ', capture ' + pct(r.cf / A.F, 1) +
    ', precision ' + pct(r.prec, 2) + ', lift ' + r.lift.toFixed(2) + ' (= capture / review rate ' + ((r.cf / A.F) / (r.ca / N)).toFixed(2) + '), goods per fraud ' + (r.cg / r.cf).toFixed(3) +
    ', textbook false positive rate ' + pct(r.cg / A.G, 3));
});
console.log('band 4 alone: fraud rate ' + pct(A.rows[3].f / A.rows[3].a, 1) + ', goods per fraud in band 4 alone ' + (A.rows[3].g / A.rows[3].f).toFixed(3));
console.log('maximum possible lift = 1 / base rate = ' + (N / A.F).toFixed(0));
function wilson(k, n, z) {
  z = z || 1.959964; const p = k / n, d = 1 + z * z / n;
  const c = (p + z * z / (2 * n)) / d, h = z * Math.sqrt(p * (1 - p) / n + z * z / (4 * n * n)) / d;
  return [c - h, c + h];
}
const w1 = wilson(120, 200);
console.log('precision in the top 10 bps: 120 / 200 = ' + pct(120 / 200, 1) + '; Wilson 95% interval ' + pct(w1[0], 1) + ' to ' + pct(w1[1], 1));
console.log('10 bps of a 5,000-application file = ' + (5000 * 0.001) + ' applications; of 200,000 = ' + (200000 * 0.001) + '; of 5,000,000 = ' + (5000000 * 0.001));
console.log('Socure product page: 18 of 10,000 stepped up = ' + (18 / 10000 * 10000) + ' bps = ' + pct(18 / 10000, 2));
console.log('2:1 good-to-bad -> precision ' + pct(1 / 3, 1) + '; 1:1 -> precision ' + pct(1 / 2, 1) + '; precision 25% -> goods per fraud ' + ((1 - 0.25) / 0.25).toFixed(2));
console.log('B at 10 bps: precision ' + pct(B.rows[0].prec, 1) + ', capture ' + pct(B.rows[0].cf / B.F, 1) + '; B at 1%: capture ' + pct(B.rows[3].cf / B.F, 1) + ', precision ' + pct(B.rows[3].prec, 2));

console.log('\n=== Section 2: the gap at each band edge, score A (cum frauds minus cum goods, in points)');
A.rows.forEach((r) => console.log(EDGES[r.i] + ': ' + (100 * r.y).toFixed(1) + ' - ' + (100 * r.x).toFixed(2) + ' = ' + (100 * r.gap).toFixed(2)));
console.log('Trapezoids, score A: width (change in cum goods share) x average height (cum fraud share)');
let px = 0, py = 0, acc = 0;
A.rows.forEach((r) => { const t = (r.x - px) * (r.y + py) / 2; acc += t; console.log('band ' + (r.i + 1) + ': (' + r.x.toFixed(6) + ' - ' + px.toFixed(6) + ') x (' + py.toFixed(2) + ' + ' + r.y.toFixed(2) + ') / 2 = ' + t.toFixed(6) + ', running ' + acc.toFixed(6)); px = r.x; py = r.y; });
console.log('A vs B: AUC ' + A.auc.toFixed(4) + ' vs ' + B.auc.toFixed(4) + '; Gini ' + (2 * A.auc - 1).toFixed(4) + ' vs ' + (2 * B.auc - 1).toFixed(4) + '; KS ' + (100 * A.ks).toFixed(2) + ' vs ' + (100 * B.ks).toFixed(2));
[0, 3, 5, 6, 7, 8].forEach((i) => console.log('capture at ' + EDGES[i] + ': A ' + pct(A.rows[i].cf / A.F, 1) + ' (' + A.rows[i].cf + '), B ' + pct(B.rows[i].cf / B.F, 1) + ' (' + B.rows[i].cf + ')'));
console.log('Gini impurity of a tree node with 60% fraud (band 1 of A) = 1 - 0.6^2 - 0.4^2 = ' + (1 - 0.36 - 0.16).toFixed(4));
console.log('Gini impurity of the whole file (0.5% fraud) = 1 - 0.005^2 - 0.995^2 = ' + (1 - 0.005 * 0.005 - 0.995 * 0.995).toFixed(5));
console.log('Vendor AUC 0.96 -> Gini ' + (2 * 0.96 - 1).toFixed(2) + '; 0.99 -> Gini ' + (2 * 0.99 - 1).toFixed(2) + '; Basel accuracy ratio 50% to 80% -> AUC ' + ((1 + 0.5) / 2).toFixed(2) + ' to ' + ((1 + 0.8) / 2).toFixed(2));
console.log('half the AUC = ' + (A.auc / 2).toFixed(4));

console.log('\n=== Section 3: dollars, $2,500 average loss per fraud, $25 per review, each review stops the fraud it sees');
const LOSS = 2500, REVIEW = 25;
console.log('break-even band fraud rate = review cost / loss = ' + pct(REVIEW / LOSS, 2));
[3, 5, 6, 7].forEach((i) => {
  const rev = A.rows[i].ca, cost = rev * REVIEW, a = A.rows[i].cf, b = B.rows[i].cf;
  console.log('review ' + EDGES[i] + ' (' + rev + ' reviews, $' + cost.toLocaleString('en-US') + '): frauds A ' + a + ' / B ' + b + '; losses avoided A $' + (a * LOSS).toLocaleString('en-US') +
    '; net A $' + (a * LOSS - cost).toLocaleString('en-US') + ' / B $' + (b * LOSS - cost).toLocaleString('en-US') + '; A minus B $' + ((a - b) * LOSS).toLocaleString('en-US'));
});
A.rows.forEach((r) => console.log('band ' + (r.i + 1) + ' of A: fraud rate ' + pct(r.f / r.a, 3) + '; value of reviewing it = ' + r.f + ' x $2,500 - ' + r.a + ' x $25 = $' + (r.f * LOSS - r.a * REVIEW).toLocaleString('en-US')));
console.log('wrong answers for the quiz: A gross at 1% $' + (500 * LOSS).toLocaleString('en-US') + '; difference minus review cost again $' + (200 * LOSS - 50000).toLocaleString('en-US') + '; difference minus both review costs $' + (200 * LOSS - 100000).toLocaleString('en-US'));
const w2 = wilson(184, 200);
console.log('label check: 184 of 200 sampled fraud labels confirmed = ' + pct(184 / 200, 1) + '; Wilson 95% interval ' + pct(w2[0], 1) + ' to ' + pct(w2[1], 1));
console.log('seasoning: a true 0.5% fraud rate with a quarter of the fraud visible reads as ' + pct(0.005 * 0.25, 3));
console.log('file: 240,000 applications, 40,000 declined, booked = ' + (240000 - 40000) + '; months on book from Dec 2024 and Jan 2024 to Nov 2026: ' + ((2026 - 2024) * 12 + (11 - 12)) + ' and ' + ((2026 - 2024) * 12 + (11 - 1)));
console.log('SentiLink 5,000 records at a 2% to 4% flag rate = ' + 5000 * 0.02 + ' to ' + 5000 * 0.04 + ' flagged');

console.log('\n=== Extra checks for numbers quoted in the texts');
console.log('maximum lift on a file with 5% fraud = 1 / 0.05 = ' + (1 / 0.05).toFixed(0));
console.log('KS of A minus KS of B = ' + (100 * (A.ks - B.ks)).toFixed(2) + ' points');
console.log('label check: share not confirmed = ' + pct(1 - 184 / 200, 1) + '; range from the Wilson interval = ' + pct(1 - w2[1], 1) + ' to ' + pct(1 - w2[0], 1));
console.log('quiz ghr-59: months on book at the end of November 2026 for May and October 2026 applications = ' + (11 - 5) + ' and ' + (11 - 10) +
  '; a fall from 0.5% to 0.15% = ' + pct((0.5 - 0.15) / 0.5, 0) + ' (ratio ' + (0.15 / 0.5).toFixed(2) + ')');
console.log('5% review rate of score A: goods per fraud ' + (9250 / 750).toFixed(1) + '; 1% review rate: ' + (1500 / 500).toFixed(1));
```

### Output of `node calc.js` (2026-12-23)

```

=== Score A: 200000 applications, 1000 frauds, 199000 goods, base fraud rate 0.500%
band | to | apps | frauds | goods | fraud rate | cum apps | cum frauds (capture) | cum goods | gap (pts) | precision at cut | lift | goods per fraud
1 | 0.10% | 200 | 120 | 80 | 60.000% | 0.10% | 12.0% | 0.040% | 11.96 | 60.00% | 120.00 | 0.667
2 | 0.25% | 300 | 130 | 170 | 43.333% | 0.25% | 25.0% | 0.126% | 24.87 | 50.00% | 100.00 | 1.000
3 | 0.50% | 500 | 130 | 370 | 26.000% | 0.50% | 38.0% | 0.312% | 37.69 | 38.00% | 76.00 | 1.632
4 | 1% | 1000 | 120 | 880 | 12.000% | 1.00% | 50.0% | 0.754% | 49.25 | 25.00% | 50.00 | 3.000
5 | 2% | 2000 | 110 | 1890 | 5.500% | 2.00% | 61.0% | 1.704% | 59.30 | 15.25% | 30.50 | 5.557
6 | 3% | 2000 | 60 | 1940 | 3.000% | 3.00% | 67.0% | 2.678% | 64.32 | 11.17% | 22.33 | 7.955
7 | 5% | 4000 | 80 | 3920 | 2.000% | 5.00% | 75.0% | 4.648% | 70.35 | 7.50% | 15.00 | 12.333
8 | 10% | 10000 | 80 | 9920 | 0.800% | 10.00% | 83.0% | 9.633% | 73.37 | 4.15% | 8.30 | 23.096
9 | 30% | 40000 | 100 | 39900 | 0.250% | 30.00% | 93.0% | 29.683% | 63.32 | 1.55% | 3.10 | 63.516
10 | 100% | 140000 | 70 | 139930 | 0.050% | 100.00% | 100.0% | 100.000% | 0.00 | 0.50% | 1.00 | 199.000
KS = 73.37 points, at the edge of band 8 (review rate 10%)
AUC (trapezoids) = 0.922588; AUC (pairs, ties as half) = 0.922588; Gini = 2 x AUC - 1 = 0.845176
Tie term (sum of 0.5 x fraud share x goods share by band) = 0.038698; raw-score AUC lies in [0.8839, 0.9613]
Tie term of band 10 alone = 0.024611 (fraud share 7.0%, goods share 70.32%)

=== Score B: 200000 applications, 1000 frauds, 199000 goods, base fraud rate 0.500%
band | to | apps | frauds | goods | fraud rate | cum apps | cum frauds (capture) | cum goods | gap (pts) | precision at cut | lift | goods per fraud
1 | 0.10% | 200 | 60 | 140 | 30.000% | 0.10% | 6.0% | 0.070% | 5.93 | 30.00% | 60.00 | 2.333
2 | 0.25% | 300 | 70 | 230 | 23.333% | 0.25% | 13.0% | 0.186% | 12.81 | 26.00% | 52.00 | 2.846
3 | 0.50% | 500 | 80 | 420 | 16.000% | 0.50% | 21.0% | 0.397% | 20.60 | 21.00% | 42.00 | 3.762
4 | 1% | 1000 | 90 | 910 | 9.000% | 1.00% | 30.0% | 0.854% | 29.15 | 15.00% | 30.00 | 5.667
5 | 2% | 2000 | 150 | 1850 | 7.500% | 2.00% | 45.0% | 1.784% | 43.22 | 11.25% | 22.50 | 7.889
6 | 3% | 2000 | 110 | 1890 | 5.500% | 3.00% | 56.0% | 2.734% | 53.27 | 9.33% | 18.67 | 9.714
7 | 5% | 4000 | 130 | 3870 | 3.250% | 5.00% | 69.0% | 4.678% | 64.32 | 6.90% | 13.80 | 13.493
8 | 10% | 10000 | 130 | 9870 | 1.300% | 10.00% | 82.0% | 9.638% | 72.36 | 4.10% | 8.20 | 23.390
9 | 30% | 40000 | 130 | 39870 | 0.325% | 30.00% | 95.0% | 29.673% | 65.33 | 1.58% | 3.17 | 62.158
10 | 100% | 140000 | 50 | 139950 | 0.036% | 100.00% | 100.0% | 100.000% | 0.00 | 0.50% | 1.00 | 199.000
KS = 72.36 points, at the edge of band 8 (review rate 10%)
AUC (trapezoids) = 0.922535; AUC (pairs, ties as half) = 0.922535; Gini = 2 x AUC - 1 = 0.845070
Tie term (sum of 0.5 x fraud share x goods share by band) = 0.036664; raw-score AUC lies in [0.8859, 0.9592]
Tie term of band 10 alone = 0.017582 (fraud share 5.0%, goods share 70.33%)

=== Section 1 readings for score A
cut at 0.10%: flagged 200, frauds 120, goods flagged 80; review rate 0.10%, capture 12.0%, precision 60.00%, lift 120.00 (= capture / review rate 120.00), goods per fraud 0.667, textbook false positive rate 0.040%
cut at 1%: flagged 2000, frauds 500, goods flagged 1500; review rate 1.00%, capture 50.0%, precision 25.00%, lift 50.00 (= capture / review rate 50.00), goods per fraud 3.000, textbook false positive rate 0.754%
cut at 5%: flagged 10000, frauds 750, goods flagged 9250; review rate 5.00%, capture 75.0%, precision 7.50%, lift 15.00 (= capture / review rate 15.00), goods per fraud 12.333, textbook false positive rate 4.648%
band 4 alone: fraud rate 12.0%, goods per fraud in band 4 alone 7.333
maximum possible lift = 1 / base rate = 200
precision in the top 10 bps: 120 / 200 = 60.0%; Wilson 95% interval 53.1% to 66.5%
10 bps of a 5,000-application file = 5 applications; of 200,000 = 200; of 5,000,000 = 5000
Socure product page: 18 of 10,000 stepped up = 18 bps = 0.18%
2:1 good-to-bad -> precision 33.3%; 1:1 -> precision 50.0%; precision 25% -> goods per fraud 3.00
B at 10 bps: precision 30.0%, capture 6.0%; B at 1%: capture 30.0%, precision 15.00%

=== Section 2: the gap at each band edge, score A (cum frauds minus cum goods, in points)
0.10%: 12.0 - 0.04 = 11.96
0.25%: 25.0 - 0.13 = 24.87
0.50%: 38.0 - 0.31 = 37.69
1%: 50.0 - 0.75 = 49.25
2%: 61.0 - 1.70 = 59.30
3%: 67.0 - 2.68 = 64.32
5%: 75.0 - 4.65 = 70.35
10%: 83.0 - 9.63 = 73.37
30%: 93.0 - 29.68 = 63.32
100%: 100.0 - 100.00 = 0.00
Trapezoids, score A: width (change in cum goods share) x average height (cum fraud share)
band 1: (0.000402 - 0.000000) x (0.00 + 0.12) / 2 = 0.000024, running 0.000024
band 2: (0.001256 - 0.000402) x (0.12 + 0.25) / 2 = 0.000158, running 0.000182
band 3: (0.003116 - 0.001256) x (0.25 + 0.38) / 2 = 0.000586, running 0.000768
band 4: (0.007538 - 0.003116) x (0.38 + 0.50) / 2 = 0.001946, running 0.002714
band 5: (0.017035 - 0.007538) x (0.50 + 0.61) / 2 = 0.005271, running 0.007985
band 6: (0.026784 - 0.017035) x (0.61 + 0.67) / 2 = 0.006239, running 0.014224
band 7: (0.046482 - 0.026784) x (0.67 + 0.75) / 2 = 0.013986, running 0.028210
band 8: (0.096332 - 0.046482) x (0.75 + 0.83) / 2 = 0.039381, running 0.067591
band 9: (0.296834 - 0.096332) x (0.83 + 0.93) / 2 = 0.176442, running 0.244033
band 10: (1.000000 - 0.296834) x (0.93 + 1.00) / 2 = 0.678555, running 0.922588
A vs B: AUC 0.9226 vs 0.9225; Gini 0.8452 vs 0.8451; KS 73.37 vs 72.36
capture at 0.10%: A 12.0% (120), B 6.0% (60)
capture at 1%: A 50.0% (500), B 30.0% (300)
capture at 3%: A 67.0% (670), B 56.0% (560)
capture at 5%: A 75.0% (750), B 69.0% (690)
capture at 10%: A 83.0% (830), B 82.0% (820)
capture at 30%: A 93.0% (930), B 95.0% (950)
Gini impurity of a tree node with 60% fraud (band 1 of A) = 1 - 0.6^2 - 0.4^2 = 0.4800
Gini impurity of the whole file (0.5% fraud) = 1 - 0.005^2 - 0.995^2 = 0.00995
Vendor AUC 0.96 -> Gini 0.92; 0.99 -> Gini 0.98; Basel accuracy ratio 50% to 80% -> AUC 0.75 to 0.90
half the AUC = 0.4613

=== Section 3: dollars, $2,500 average loss per fraud, $25 per review, each review stops the fraud it sees
break-even band fraud rate = review cost / loss = 1.00%
review 1% (2000 reviews, $50,000): frauds A 500 / B 300; losses avoided A $1,250,000; net A $1,200,000 / B $700,000; A minus B $500,000
review 3% (6000 reviews, $150,000): frauds A 670 / B 560; losses avoided A $1,675,000; net A $1,525,000 / B $1,250,000; A minus B $275,000
review 5% (10000 reviews, $250,000): frauds A 750 / B 690; losses avoided A $1,875,000; net A $1,625,000 / B $1,475,000; A minus B $150,000
review 10% (20000 reviews, $500,000): frauds A 830 / B 820; losses avoided A $2,075,000; net A $1,575,000 / B $1,550,000; A minus B $25,000
band 1 of A: fraud rate 60.000%; value of reviewing it = 120 x $2,500 - 200 x $25 = $295,000
band 2 of A: fraud rate 43.333%; value of reviewing it = 130 x $2,500 - 300 x $25 = $317,500
band 3 of A: fraud rate 26.000%; value of reviewing it = 130 x $2,500 - 500 x $25 = $312,500
band 4 of A: fraud rate 12.000%; value of reviewing it = 120 x $2,500 - 1000 x $25 = $275,000
band 5 of A: fraud rate 5.500%; value of reviewing it = 110 x $2,500 - 2000 x $25 = $225,000
band 6 of A: fraud rate 3.000%; value of reviewing it = 60 x $2,500 - 2000 x $25 = $100,000
band 7 of A: fraud rate 2.000%; value of reviewing it = 80 x $2,500 - 4000 x $25 = $100,000
band 8 of A: fraud rate 0.800%; value of reviewing it = 80 x $2,500 - 10000 x $25 = $-50,000
band 9 of A: fraud rate 0.250%; value of reviewing it = 100 x $2,500 - 40000 x $25 = $-750,000
band 10 of A: fraud rate 0.050%; value of reviewing it = 70 x $2,500 - 140000 x $25 = $-3,325,000
wrong answers for the quiz: A gross at 1% $1,250,000; difference minus review cost again $450,000; difference minus both review costs $400,000
label check: 184 of 200 sampled fraud labels confirmed = 92.0%; Wilson 95% interval 87.4% to 95.0%
seasoning: a true 0.5% fraud rate with a quarter of the fraud visible reads as 0.125%
file: 240,000 applications, 40,000 declined, booked = 200000; months on book from Dec 2024 and Jan 2024 to Nov 2026: 23 and 34
SentiLink 5,000 records at a 2% to 4% flag rate = 100 to 200 flagged

=== Extra checks for numbers quoted in the texts
maximum lift on a file with 5% fraud = 1 / 0.05 = 20
KS of A minus KS of B = 1.01 points
label check: share not confirmed = 8.0%; range from the Wilson interval = 5.0% to 12.6%
quiz ghr-59: months on book at the end of November 2026 for May and October 2026 applications = 6 and 1; a fall from 0.5% to 0.15% = 70% (ratio 0.30)
5% review rate of score A: goods per fraud 12.3; 1% review rate: 3.0
```

### Check of the odds example in analytics#st-logistic

```
$ node -e 'const e=Math.exp(0.25); const up=p=>{const o=p/(1-p)*e; return o/(1+o);}; console.log(...)'
e^0.25 = 1.2840; 2% -> 2.55%; 20% -> 24.3%
```

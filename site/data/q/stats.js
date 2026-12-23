// Quiz questions, primary topic Statistics and experiments. Original practice questions written from the source in s.
// Fields: id, t (primary topic), topics, roles, q, x (exhibit), o (options), a (right option indexes), e (explanation),
// w (why each option is wrong, empty for right ones), s (source), from (old track:id of every source question).
window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
    "id": "st-01",
    "t": "stats",
    "topics": [
      "stats"
    ],
    "roles": [
      "analyst",
      "bi-ae"
    ],
    "q": "A test of a new checkout page gives p = 0.03. Which statement is correct?",
    "o": [
      "There is a 3% chance that the new page is no better than the page it replaces",
      "With no real difference, results at least this extreme come up 3% of the time",
      "The new page raises conversion by 3% compared with the old page",
      "There is a 97% chance that the new page is better than the old one"
    ],
    "a": [
      1
    ],
    "e": "A p-value is computed assuming the null hypothesis is true. It is the probability of a result at least as extreme as the one observed under that assumption. It is not the probability that the null hypothesis is true, and it says nothing about the size of the effect.",
    "w": [
      "That reads the p-value as the probability of the null hypothesis, which it is not.",
      "",
      "The p-value is not an effect size.",
      "This reads the p-value as a probability about the hypothesis. It is a probability about the data, computed as if the null hypothesis were true."
    ],
    "s": "https://www.itl.nist.gov/div898/handbook/prc/section1/prc131.htm",
    "from": [
      "analyst-prep:st-01"
    ],
    "imp": {
      "analyst": "more",
      "bi-ae": "less"
    }
  },
  {
    "id": "st-02",
    "t": "stats",
    "topics": [
      "stats"
    ],
    "roles": [
      "analyst",
      "bi-ae"
    ],
    "q": "The 95% confidence interval for the difference in conversion rate (new minus old) is -0.4 to +2.1 percentage points. At the 5% level, is the difference significant?",
    "o": [
      "Yes, because most of the interval is above zero",
      "Yes, because the upper end is above 2",
      "No, because the interval includes zero",
      "It cannot be told from an interval"
    ],
    "a": [
      2
    ],
    "e": "A two-sided test at level 0.05 and a 95% confidence interval agree: the null value is rejected only if it falls outside the interval. Zero, meaning no difference, is inside, so the test does not reject it. The NIST handbook states this correspondence between tests and intervals.",
    "w": [
      "Where most of the interval lies does not decide significance. Whether zero is inside does.",
      "The upper end alone says nothing about whether zero is excluded.",
      "",
      "An interval answers the question directly, as the handbook shows."
    ],
    "s": "https://www.itl.nist.gov/div898/handbook/prc/section1/prc15.htm",
    "from": [
      "analyst-prep:st-02"
    ],
    "imp": {
      "analyst": "more",
      "bi-ae": "less"
    }
  },
  {
    "id": "st-03",
    "t": "stats",
    "topics": [
      "stats"
    ],
    "roles": [
      "analyst",
      "bi-ae"
    ],
    "q": "An analyst declares that a new fraud rule lowers losses, but in fact it has no effect. What kind of error is this?",
    "o": [
      "A rounding error",
      "Type II error, a false negative",
      "Sampling bias",
      "Type I error, a false positive"
    ],
    "a": [
      3
    ],
    "e": "A Type I error rejects a true null hypothesis: you claim an effect that is not there. Its probability is the significance level, alpha. A Type II error fails to reject a false null hypothesis: you miss a real effect. Its probability is beta, and power is 1 - beta.",
    "w": [
      "This is a decision error, not arithmetic.",
      "A Type II error misses a real effect. Here there was no effect to miss.",
      "Sampling bias is a flaw in how the data were collected, not a decision error.",
      ""
    ],
    "s": "https://www.itl.nist.gov/div898/handbook/eda/section3/eda35.htm",
    "from": [
      "analyst-prep:st-03"
    ],
    "imp": {
      "analyst": "less",
      "bi-ae": "less"
    }
  },
  {
    "id": "st-04",
    "t": "stats",
    "topics": [
      "stats"
    ],
    "roles": [
      "analyst",
      "bi-ae"
    ],
    "q": "A survey estimate has a margin of error of plus or minus 4 points. Roughly how many times the sample would you need to cut it to plus or minus 2 points?",
    "o": [
      "4 times",
      "2 times",
      "8 times",
      "16 times"
    ],
    "a": [
      0
    ],
    "e": "The standard error of a mean or proportion falls with the square root of the sample size. Halving the margin of error needs the square root of n to double, so n must grow 4 times.",
    "w": [
      "",
      "Doubling n shrinks the margin only by a factor of about 1.41.",
      "8 times n shrinks the margin by about 2.8.",
      "16 times n would cut it to about 1 point."
    ],
    "s": "https://www.itl.nist.gov/div898/handbook/eda/section3/eda352.htm",
    "from": [
      "analyst-prep:st-04"
    ],
    "imp": {
      "analyst": "more",
      "bi-ae": "less"
    }
  },
  {
    "id": "st-05",
    "t": "stats",
    "topics": [
      "stats"
    ],
    "roles": [
      "analyst",
      "bi-ae"
    ],
    "q": "Treatment B has the higher approval rate overall, but A has the higher rate in each segment. What explains this?",
    "x": "Segment | A approved / applied | B approved / applied\nPrime | 81 / 87 (93%) | 234 / 270 (87%)\nSubprime | 192 / 263 (73%) | 55 / 80 (69%)\nTotal | 273 / 350 (78%) | 289 / 350 (83%)",
    "o": [
      "A data entry error: the two statements contradict each other",
      "Simpson's paradox: B got far more prime applicants than A did",
      "B is better, because the total counts more than the separate segments",
      "The sample is too small to say anything about the segments"
    ],
    "a": [
      1
    ],
    "e": "A wins in each segment, but B's applicants are mostly prime (270 of 350) while A's are mostly subprime (263 of 350). The mix of segments, not the treatment, drives B's higher total: prime applicants are approved more often in both groups. Compare within segments, or adjust for the mix, before you conclude.",
    "w": [
      "The numbers add up. The reversal comes from the mix, not from an error.",
      "",
      "Totals that mix different segments can reverse the within-segment result. That is the point of the paradox.",
      "Each segment has 80 or more applicants, and the reversal is about the mix, not the size."
    ],
    "s": "https://plato.stanford.edu/entries/paradox-simpson/",
    "from": [
      "analyst-prep:st-05"
    ],
    "imp": {
      "analyst": "more",
      "bi-ae": "more"
    }
  },
  {
    "id": "st-06",
    "t": "stats",
    "topics": [
      "stats"
    ],
    "roles": [
      "analyst",
      "bi-ae"
    ],
    "q": "Across 50 branches, those with more staff training hours have higher customer satisfaction. A manager wants to require more training everywhere. What is the strongest objection?",
    "o": [
      "The correlation may be too weak to pay for more training",
      "Satisfaction is a feeling, so a survey is the wrong way to measure it",
      "Correlation does not show cause: better-funded branches may do both",
      "Fifty branches are too many to compare fairly with each other"
    ],
    "a": [
      2
    ],
    "e": "An association between two variables can come from a third variable that drives both, or from cause running the other way. A controlled test, such as giving extra training to randomly chosen branches, can show whether training causes the gain.",
    "w": [
      "Size is not the issue. Even a strong correlation does not prove cause.",
      "Satisfaction surveys measure it every day.",
      "",
      "More units make a comparison more reliable, not less."
    ],
    "s": "https://www.itl.nist.gov/div898/handbook/eda/section3/scatterp.htm",
    "from": [
      "analyst-prep:st-06"
    ],
    "imp": {
      "analyst": "less",
      "bi-ae": "less"
    }
  },
  {
    "id": "st-07",
    "t": "stats",
    "topics": [
      "stats"
    ],
    "roles": [
      "analyst",
      "bi-ae"
    ],
    "q": "Household income in a county is strongly right-skewed. Which summary best describes a typical household?",
    "o": [
      "The mean, because it uses the income of every household",
      "The maximum, because it shows how far the tail reaches",
      "The mode, because it is the income that the most households share",
      "The median, because a few very high incomes pull the mean up"
    ],
    "a": [
      3
    ],
    "e": "In a right-skewed distribution the long upper tail pulls the mean above the median. The median, the middle value, is not moved by a few extreme values, which is why the Census Bureau's yearly income report leads with median household income.",
    "w": [
      "Using every value is the problem here: the few largest values move the mean the most.",
      "The maximum describes the top, not the typical.",
      "With continuous income values the mode is unstable and rarely reported.",
      ""
    ],
    "s": "https://www.census.gov/library/publications/2026/demo/p60-289.html",
    "from": [
      "analyst-prep:st-07"
    ],
    "imp": {
      "analyst": "more",
      "bi-ae": "more"
    }
  },
  {
    "id": "st-08",
    "t": "stats",
    "topics": [
      "stats"
    ],
    "roles": [
      "analyst",
      "bi-ae"
    ],
    "q": "An A/B test on 20 million users finds a statistically significant lift in click rate from 4.00% to 4.02%. What should you report?",
    "o": [
      "The lift is significant but tiny; ask if 0.02 points is worth it",
      "The new design is a clear success, because p is below 0.05",
      "The test failed, because the lift is too small to matter",
      "The low p-value shows that the new design has a large effect on clicks"
    ],
    "a": [
      0
    ],
    "e": "With a very large sample, even a tiny difference becomes statistically significant. Significance says that such data would be unusual if the true effect were zero. Whether the effect matters is a business question about its size. Report the effect and its confidence interval, not only the p-value.",
    "w": [
      "",
      "Significance is not size.",
      "The test worked: it detected a small effect.",
      "A small p-value can come from a small effect measured on a large sample."
    ],
    "s": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4877414/",
    "from": [
      "analyst-prep:st-08"
    ],
    "imp": {
      "analyst": "less",
      "bi-ae": "less"
    }
  },
  {
    "id": "st-09",
    "t": "stats",
    "topics": [
      "stats"
    ],
    "roles": [
      "analyst",
      "bi-ae"
    ],
    "q": "A regression of monthly card spend (in dollars) on income (in thousands of dollars) gives a slope of 12. How do you read it?",
    "o": [
      "Each extra $1 of income goes with $12 more spend a month, on average",
      "Each extra $1,000 of income goes with $12 more spend a month, on average",
      "Each extra $1,000 of income causes spend to rise by 12% a month",
      "Income explains 12% of the differences in spend between people"
    ],
    "a": [
      1
    ],
    "e": "The slope is the change in the fitted outcome for a one-unit change in the predictor, in the units of each. Income is in thousands, so one unit is $1,000. From observational data the slope describes an association, not a proven cause.",
    "w": [
      "This ignores that income is measured in thousands.",
      "",
      "A slope in dollars is not a percent, and a regression on observed data does not prove cause.",
      "That describes R-squared, not the slope."
    ],
    "s": "https://people.duke.edu/~rnau/regintro.htm",
    "from": [
      "analyst-prep:st-09"
    ],
    "imp": {
      "analyst": "less",
      "bi-ae": "less"
    }
  },
  {
    "id": "st-10",
    "t": "stats",
    "topics": [
      "stats"
    ],
    "roles": [
      "analyst",
      "bi-ae"
    ],
    "q": "An A/B test was planned for 14 days. The analyst checks every day and stops on day 4, the first day p drops below 0.05. What is the problem?",
    "o": [
      "None: the result is significant, and waiting longer costs money",
      "The p-value has to be above 0.05 before a test may stop early",
      "The analyst should have averaged the p-values of the four days first",
      "Stopping at the first low p-value makes false alarms too likely"
    ],
    "a": [
      3
    ],
    "e": "Each look is another chance for noise to cross the line. Stopping at the first crossing makes a false positive more likely than the stated alpha. Fix the sample size or duration in advance, or use a method built for repeated looks.",
    "w": [
      "The stated 5% error rate holds only for one planned look.",
      "To stop early, p has to pass a stricter limit than 0.05, not a looser one.",
      "An average of p-values is not a p-value, and each daily look still adds a chance of a false alarm.",
      ""
    ],
    "s": "https://www.fda.gov/media/78495/download",
    "from": [
      "analyst-prep:st-10"
    ],
    "imp": {
      "analyst": "less",
      "bi-ae": "less"
    }
  },
  {
    "id": "ae-st-01",
    "t": "stats",
    "topics": [
      "stats"
    ],
    "roles": [
      "bi-ae"
    ],
    "q": "The average bill rose 40% this week, but most drivers paid the same as before. What is the most likely reason?",
    "o": [
      "Prices went up by 40%",
      "A few very large bills pulled the average up",
      "Fewer drivers charged",
      "Drivers came more often, which raised the total and took the average with it"
    ],
    "a": [
      1
    ],
    "e": "One huge value moves an average a lot and the median hardly at all. Look at the largest bills first. A bill 1,000 times too big may be a unit mistake, such as watt-hours read as kilowatt-hours. Report the median next to the average.",
    "w": [
      "Then most drivers would have paid more.",
      "",
      "Fewer bills of the usual size leave the average about where it was.",
      "More bills of the usual size raise the total, not the average."
    ],
    "s": "https://www.itl.nist.gov/div898/handbook/prc/section1/prc16.htm",
    "from": [
      "bi-ae:ae-st-01"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "ae-st-02",
    "t": "stats",
    "topics": [
      "stats"
    ],
    "roles": [
      "bi-ae"
    ],
    "q": "You fit a line to predict fees from energy. One point lies far from all the others. What do you do before you trust the line?",
    "o": [
      "Plot the points, and fit the line with and without that point",
      "Delete the point, because an outlier always makes a model worse",
      "Add more variables until the fit improves",
      "Nothing, because one point cannot matter"
    ],
    "a": [
      0
    ],
    "e": "NIST warns that one or two outliers can seriously skew this kind of fit, and that predicting outside the range of your data is risky. If the point is wrong, fix it at the source. If it is real, show both results.",
    "w": [
      "",
      "It may be a real and important case. Find out why it is far away first.",
      "That can hide the problem behind a better score.",
      "One or two outliers can bend the whole line."
    ],
    "s": "https://www.itl.nist.gov/div898/handbook/pmd/section1/pmd141.htm",
    "from": [
      "bi-ae:ae-st-02"
    ],
    "imp": {
      "bi-ae": "less"
    }
  },
  {
    "id": "ae-st-03",
    "t": "stats",
    "topics": [
      "stats"
    ],
    "roles": [
      "bi-ae",
      "analyst"
    ],
    "q": "An A/B test should split people 50/50. You planned 5,000 in each group and got 5,210 and 4,790. What do you do?",
    "o": [
      "Read the result, since the groups are nearly equal",
      "Drop 420 people from the larger group",
      "Stop, and find out why the split is off, before you read any result",
      "Run the test longer, so that the two groups have time to become equal"
    ],
    "a": [
      2
    ],
    "e": "This is called a sample ratio mismatch. It usually means that some people were lost or put in the wrong group, so the two groups are no longer alike. Microsoft treats it as a sign to stop and look for the cause first.",
    "w": [
      "A gap this large would come up by chance about 3 times in 100,000 tests.",
      "You do not know which ones are there by mistake.",
      "",
      "The fault that caused the gap would still be there."
    ],
    "s": "https://www.microsoft.com/en-us/research/articles/diagnosing-sample-ratio-mismatch-in-a-b-testing/",
    "from": [
      "bi-ae:ae-st-03"
    ],
    "imp": {
      "bi-ae": "less",
      "analyst": "less"
    }
  },
  {
    "id": "ana-st-01",
    "t": "stats",
    "topics": [
      "stats"
    ],
    "roles": [
      "analyst"
    ],
    "q": "You plan an A/B test on spend per customer. The standard deviation is $40, and you want to detect a change of $2. Using the rule of thumb n = 16 x (standard deviation squared) / (change squared) for each group, at 95% confidence and 80% power, how many customers do you need in each group?",
    "o": [
      "About 320",
      "About 1,600",
      "About 6,400",
      "About 25,600"
    ],
    "a": [
      2
    ],
    "e": "n = 16 x 40 squared / 2 squared = 16 x 1,600 / 4 = 6,400 customers in each group. Kohavi and coauthors give this rule for 95% confidence and 80% power, and use 21 in place of 16 for 90% power. The change enters squared, so to detect a change half as large ($1) you need 4 times the customers: 25,600 in each group.",
    "w": [
      "That is 16 x 40 / 2, without squaring. Both the standard deviation and the change are squared.",
      "That is 40 squared alone. The rule multiplies by 16 and divides by the change squared.",
      "",
      "That is the number for a $1 change. Halving the change multiplies the sample by 4."
    ],
    "s": "https://ai.stanford.edu/~ronnyk/2009controlledExperimentsOnTheWebSurvey.pdf",
    "from": [
      "analyst-interview:ana-st-01"
    ],
    "imp": {
      "analyst": "less"
    }
  },
  {
    "id": "ana-st-02",
    "t": "stats",
    "topics": [
      "stats"
    ],
    "roles": [
      "analyst"
    ],
    "q": "A test plan says the test has 80% power to detect a lift of 0.5 percentage points in conversion. What does that mean?",
    "o": [
      "There is an 80% chance that the new page is better",
      "If the true lift is 0.5 points, the test will show a statistically significant result about 80% of the time",
      "80% of users will see the new page",
      "The result will be significant at the 80% confidence level"
    ],
    "a": [
      1
    ],
    "e": "Power is the probability of correctly rejecting the null hypothesis when it is false: the chance that the test detects an effect of the stated size when the effect is really there. It equals 1 minus the Type II error rate. A test with low power often misses real effects, so \"no significant difference\" from a small test is weak evidence that nothing changed.",
    "w": [
      "Power is not the chance that the new page is better. It assumes a true lift of a given size and asks how often the test would detect it.",
      "",
      "That is the traffic split, a separate choice.",
      "The confidence level, often 95%, sets the false positive rate. Power is about missing a real effect."
    ],
    "s": "https://ai.stanford.edu/~ronnyk/2009controlledExperimentsOnTheWebSurvey.pdf",
    "from": [
      "analyst-interview:ana-st-02"
    ],
    "imp": {
      "analyst": "less"
    }
  },
  {
    "id": "ana-st-03",
    "t": "stats",
    "topics": [
      "stats"
    ],
    "roles": [
      "analyst"
    ],
    "q": "Match each result to a test. Result 1: counts of approved and declined applications under two versions of a page. Result 2: average basket value per user in two groups of about 4,000 users each. Which pairing fits?",
    "o": [
      "Result 1: two-sample t-test. Result 2: chi-square test.",
      "Result 1: chi-square test of independence. Result 2: two-sample t-test.",
      "Both: chi-square tests",
      "Both: paired t-tests"
    ],
    "a": [
      1
    ],
    "e": "A chi-square test of independence asks whether the split between categories (approved or declined) depends on the group, using a table of observed counts. A two-sample t-test asks whether two group means are equal, so it fits an average such as basket value. Use a paired t-test only when the same units are measured twice, such as the same users before and after a change.",
    "w": [
      "Swapped. A chi-square test works on counts in categories, and a t-test compares means.",
      "",
      "Basket value is a measurement in dollars, not a count in categories.",
      "A paired test needs the same users measured twice. These groups hold different users."
    ],
    "s": "https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.chi2_contingency.html",
    "from": [
      "analyst-interview:ana-st-03"
    ],
    "imp": {
      "analyst": "more"
    }
  },
  {
    "id": "ana-st-04",
    "t": "stats",
    "topics": [
      "stats"
    ],
    "roles": [
      "analyst"
    ],
    "q": "A 2 x 2 table compares fraud flags under an old rule and a new rule. One cell has an expected count of 3. What should you do before you trust a chi-square p-value?",
    "o": [
      "Nothing: the chi-square test works for any table",
      "Use a t-test on the counts instead",
      "Note that a common guideline asks for expected counts of at least 5 in every cell, and use an exact test, such as Fisher's exact test, for a small 2 x 2 table",
      "Double every count so that each cell is large enough"
    ],
    "a": [
      2
    ],
    "e": "SciPy's documentation for chi2_contingency says an often quoted guideline is to use the test only if the observed and expected frequencies in each cell are at least 5. For a small 2 x 2 table it points to fisher_exact, an exact test that does not rely on that large-sample approximation. The expected count of a cell is its row total times its column total, divided by the grand total.",
    "w": [
      "The p-value rests on an approximation that is poor when expected counts are small.",
      "A t-test compares means of measurements. It does not fix a small table of counts.",
      "",
      "Doubling invents data and makes the result look more certain than it is."
    ],
    "s": "https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.chi2_contingency.html",
    "from": [
      "analyst-interview:ana-st-04"
    ],
    "imp": {
      "analyst": "less"
    }
  },
  {
    "id": "ana-st-05",
    "t": "stats",
    "topics": [
      "stats"
    ],
    "roles": [
      "analyst"
    ],
    "q": "A test report shows 20 metrics, each tested at the 5% level. Suppose the change truly did nothing to any of them. About how many metrics would you expect to show a significant change anyway?",
    "o": [
      "None, because the change did nothing",
      "About 1",
      "About 5",
      "About 10"
    ],
    "a": [
      1
    ],
    "e": "At a 5% level, each metric with no real change still has a 1 in 20 chance of a false positive, so 20 metrics give about 1 by chance. If the metrics are independent, the chance of at least one false positive is about 64% (1 minus 0.95 to the power 20). Microsoft's experimentation team makes the same point about cutting results into 20 segments. Name one primary metric before the test and treat other moves as leads to check, or use a correction such as Bonferroni, which divides 5% by the number of tests.",
    "w": [
      "A 5% level means about 1 in 20 tests of nothing comes out significant by chance.",
      "",
      "5% of 20 metrics is 1, not 5.",
      "That would be a 50% false positive rate."
    ],
    "s": "https://www.microsoft.com/en-us/research/wp-content/uploads/2020/08/2017-08-KDDMetricInterpretationPitfalls.pdf",
    "from": [
      "analyst-interview:ana-st-05"
    ],
    "imp": {
      "analyst": "less"
    }
  },
  {
    "id": "ana-st-06",
    "t": "stats",
    "topics": [
      "stats"
    ],
    "roles": [
      "analyst"
    ],
    "q": "A new checkout page raises purchases per visitor by 2%, and the result is significant. Page load time, which your team set as a guardrail metric, rose from 1.8 to 3.5 seconds. What do you report?",
    "o": [
      "Ship it: only the main metric decides",
      "Ignore load time, because the test was not designed to measure it",
      "The main metric improved, but a guardrail got much worse, so flag it and do not call it a clean win until the slowdown is understood or fixed",
      "Rerun the test until load time no longer looks worse"
    ],
    "a": [
      2
    ],
    "e": "Microsoft's experimentation team describes guardrail metrics as metrics that do not show whether a feature succeeded, but that you do not want to harm much when you decide to ship. Their example is page load time: small slowdowns can be expected, but large ones are generally not allowed. The main decision metric is called the Overall Evaluation Criterion (OEC). Report both, and name the trade-off.",
    "w": [
      "Guardrails exist so that a win on the main metric cannot hide serious harm elsewhere.",
      "The team chose load time as a guardrail before the test. Watching it is exactly what it is for.",
      "",
      "Rerunning until you get the result you want raises the chance of a false result, and the slowdown is still there."
    ],
    "s": "https://www.microsoft.com/en-us/research/wp-content/uploads/2020/08/2017-08-KDDMetricInterpretationPitfalls.pdf",
    "from": [
      "analyst-interview:ana-st-06"
    ],
    "imp": {
      "analyst": "less"
    }
  },
  {
    "id": "ana-st-07",
    "t": "stats",
    "topics": [
      "stats"
    ],
    "roles": [
      "analyst"
    ],
    "q": "A change to the checkout page was tested on all site visitors, but only about 10% of visitors ever reach checkout. To measure its effect on purchases, which users should you analyze?",
    "o": [
      "All visitors, because more data always gives more power",
      "Visitors in both groups who reached the checkout page",
      "Only visitors in the new version who reached checkout",
      "Only visitors who bought something"
    ],
    "a": [
      1
    ],
    "e": "Kohavi and coauthors advise that if you change the checkout page, you analyze only users who got to the page, because everyone else adds noise and makes the effect harder to detect. Apply the same filter to both groups, so you still compare like with like. The 90% who never saw checkout could not be affected by the change. The paper calls this kind of restriction event-triggered filtering.",
    "w": [
      "Users who never saw the change add noise, not information, so the test loses power.",
      "",
      "You need the same filter in the control group, or you compare different kinds of users.",
      "Filtering on the outcome removes the very difference you want to measure."
    ],
    "s": "https://ai.stanford.edu/~ronnyk/2009controlledExperimentsOnTheWebSurvey.pdf",
    "from": [
      "analyst-interview:ana-st-07"
    ],
    "imp": {
      "analyst": "less"
    }
  },
  {
    "id": "ana-st-08",
    "t": "stats",
    "topics": [
      "stats"
    ],
    "roles": [
      "analyst"
    ],
    "q": "A test of a reminder email gives a 95% confidence interval for the change in on-time payments of +0.2 to +1.4 percentage points. The email pays for itself only if the lift is at least 1 point. What do you tell the manager?",
    "o": [
      "The email pays for itself, because the result is significant",
      "There is no effect, because the interval includes 1",
      "The lift is very likely above zero, but the data fit anything from 0.2 to 1.4 points, so it is not yet clear that the email pays for itself",
      "The true lift is 0.8 points"
    ],
    "a": [
      2
    ],
    "e": "A confidence interval gives a range of plausible values for the size of the effect, while the test only says whether there is a difference. Zero is outside this interval, so the lift is significant at the 5% level. But the threshold that matters for the decision, 1 point, sits inside the interval. Say both, then suggest a next step: a larger test, or a cheaper email that pays off at a smaller lift.",
    "w": [
      "Significant only means the lift is probably above zero. Much of the interval is below the 1 point you need.",
      "An interval that includes 1 means 1 is plausible. It does not mean the effect is zero.",
      "",
      "0.8 is the middle of the interval, the best single estimate, but the true lift could be anywhere in the range."
    ],
    "s": "https://ai.stanford.edu/~ronnyk/2009controlledExperimentsOnTheWebSurvey.pdf",
    "from": [
      "analyst-interview:ana-st-08"
    ],
    "imp": {
      "analyst": "more"
    }
  }
]);

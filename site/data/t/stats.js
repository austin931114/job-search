// Term cards, primary topic Statistics and experiments. A merged card keeps the other wording under also.
// Fields: id, term, full, topic, topics, roles, match (aliases), short, more, ex, vs, test, see, zh/py/zhTw/zhSrc (Mandarin), from.
window.GLOSSARY = (window.GLOSSARY || []).concat([
  {
    "id": "p-value",
    "term": "p-value",
    "topic": "stats",
    "match": [
      "p-value",
      "p-values",
      "p value"
    ],
    "short": "The probability of a result at least as extreme as the one observed, if the null hypothesis were true.",
    "ex": "p = 0.03 means data this extreme would occur about 3% of the time if there were no real effect.",
    "vs": "It is not the probability that the null hypothesis is true, and it says nothing about the size of the effect.",
    "test": "Report the effect size and its confidence interval along with the p-value.",
    "see": [
      "confidence-interval",
      "type-i-error"
    ],
    "topics": [
      "stats"
    ],
    "roles": [
      "analyst"
    ],
    "from": [
      "analyst-prep:p-value"
    ]
  },
  {
    "id": "confidence-interval",
    "term": "confidence interval",
    "topic": "stats",
    "match": [
      "confidence interval",
      "confidence intervals"
    ],
    "short": "A range computed from the sample that, over many repeated samples, would contain the true value a stated share of the time.",
    "ex": "A 95% interval for a lift of -0.2 to +2.4 points includes zero, so the test is not significant at 5%.",
    "vs": "A 95% interval does not mean a 95% probability that this particular interval holds the true value.",
    "test": "An interval that excludes zero matches a two-sided test that rejects at the same level.",
    "see": [
      "p-value",
      "margin-of-error"
    ],
    "topics": [
      "stats"
    ],
    "roles": [
      "analyst"
    ],
    "from": [
      "analyst-prep:confidence-interval"
    ]
  },
  {
    "id": "type-i-error",
    "term": "Type I error",
    "topic": "stats",
    "match": [
      "Type I error",
      "Type II error",
      "false positive",
      "false negative"
    ],
    "short": "Type I: rejecting a true null hypothesis (a false positive). Type II: failing to reject a false one (a false negative).",
    "ex": "Shipping a page change that has no real effect is a Type I error.",
    "vs": "Alpha is the Type I rate you accept. Power is 1 minus the Type II rate.",
    "test": "Name which error costs the business more before choosing alpha and sample size.",
    "see": [
      "p-value",
      "power"
    ],
    "topics": [
      "stats"
    ],
    "roles": [
      "analyst"
    ],
    "from": [
      "analyst-prep:type-i-error"
    ]
  },
  {
    "id": "power",
    "term": "statistical power",
    "topic": "stats",
    "match": [
      "statistical power",
      "power analysis"
    ],
    "short": "The probability that a test detects an effect of a given size when it is really there.",
    "ex": "80% power for a 1-point lift means a 20% chance of missing a real 1-point lift.",
    "vs": "Power is planned before the test. Computing it afterward from the observed effect adds nothing.",
    "test": "Larger samples, larger effects, and a higher alpha raise power.",
    "see": [
      "type-i-error"
    ],
    "topics": [
      "stats"
    ],
    "roles": [
      "analyst"
    ],
    "from": [
      "analyst-prep:power"
    ]
  },
  {
    "id": "simpsons-paradox",
    "term": "Simpson's paradox",
    "topic": "stats",
    "match": [
      "Simpson's paradox",
      "Simpson’s paradox"
    ],
    "short": "A trend in every group reverses or vanishes when the groups are combined, because the group mix differs.",
    "ex": "Approval rates are higher for one product in both regions, yet lower overall, because most of its applications come from the low-approval region.",
    "vs": "It is not an error in the math. The combined number answers a different question.",
    "test": "When a total surprises you, split it by the main segments and check the mix.",
    "see": [
      "confounder"
    ],
    "topics": [
      "stats"
    ],
    "roles": [
      "analyst"
    ],
    "from": [
      "analyst-prep:simpsons-paradox"
    ]
  },
  {
    "id": "confounder",
    "term": "confounder",
    "topic": "stats",
    "match": [
      "confounder",
      "confounding"
    ],
    "short": "A variable that affects both the supposed cause and the outcome, creating a link between them.",
    "ex": "Cities with more ice cream sales have more drownings; summer drives both.",
    "vs": "Correlation shows association. A randomized test or a careful design is needed to argue cause.",
    "test": "Before saying X causes Y, name what else could drive both.",
    "see": [
      "simpsons-paradox"
    ],
    "topics": [
      "stats"
    ],
    "roles": [
      "analyst"
    ],
    "from": [
      "analyst-prep:confounder"
    ]
  },
  {
    "id": "sample-ratio-mismatch",
    "term": "sample ratio mismatch",
    "topic": "stats",
    "match": [
      "sample ratio mismatch",
      "SRM"
    ],
    "short": "Group sizes in an experiment that differ from the planned split by more than chance allows.",
    "ex": "A 50/50 test with 50,210 and 44,950 users has a mismatch; something dropped or misassigned users.",
    "vs": "A small imbalance, a few hundred in 95,000, is normal noise.",
    "test": "Check the split before reading any result.",
    "see": [
      "p-value"
    ],
    "topics": [
      "stats"
    ],
    "roles": [
      "analyst"
    ],
    "from": [
      "analyst-prep:sample-ratio-mismatch"
    ]
  },
  {
    "id": "regression",
    "term": "linear regression",
    "topic": "stats",
    "match": [
      "linear regression"
    ],
    "local": true,
    "short": "Fits a straight-line relationship between an outcome and one or more inputs by least squares.",
    "ex": "A slope of 2.1 on income means each extra $1,000 of income goes with 2.1 more units of the outcome, holding the other inputs fixed.",
    "vs": "R-squared measures fit, not whether the model is right or causal.",
    "test": "Look at the residuals and ask what is missing from the model.",
    "see": [
      "confounder"
    ],
    "topics": [
      "stats"
    ],
    "roles": [
      "analyst"
    ],
    "from": [
      "analyst-prep:regression"
    ]
  }
]);

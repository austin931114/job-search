// Statistics, tests, metrics and cases, part 2: the quick review (one sheet) and how to answer a case, metric or
// statistics question.
(function () {
  var G = window.INTERVIEW.analytics;

  G.ideas = [
    { same: "analytics#rd-capone", imp: "more", t: "Write every number down as you hear it", d: "A candidate reported a Capital One case read aloud, with nothing on screen [[aced-cap-ba]], and Capital One's own page warns that if you lose track early you may get stuck later. Keep a small table: price, cost per unit, fixed cost, volume. [[cap-ba]]" },
    { same: "analytics#c-breakeven", imp: "more", t: "Break-even volume is fixed cost divided by margin per unit", d: "Margin per unit is price minus variable cost. $180,000 of fixed cost at a $15 margin needs 12,000 units. To hit a profit target, add the target to the fixed cost." },
    { same: "analytics#c-cannibal", imp: "more", t: "A discount on a thin margin needs a lot more volume", d: "At a $100 price and a $60 cost, 30% off cuts the margin from $40 to $10, so you need 4 times the units just to stay even. Say the ratio of the margins, not the discount." },
    { same: "analytics#c-cannibal", imp: "more", t: "Count only the profit that would not have happened anyway", d: "A new product that takes sales from an old one (cannibalization), and a voucher used by a regular customer, add nothing. Subtract the lost margin before you call a deal a win." },
    { same: "analytics#c-return", imp: "more", t: "A 10% required return means more than 10% a year of the cost", d: "To earn 10% and get the money back over 20 years, a $50M plant needs about $5.87M a year (the capital recovery factor, 0.1175), not $5M. [[psu-crf]]" },
    { same: "analytics#rd-capone", imp: "more", t: "End every case with a recommendation", d: "Capital One asks for a recommendation about what the business owner should do and why, and says there is no single right answer. Give the decision, the number behind it, the main risk and the next step. [[cap-tips]]" },
    { same: "analytics#ab-design", imp: "more", t: "Size the test before you start it", d: "Per group, n is about 16 times the variance divided by the smallest change worth finding, squared (95% confidence, 80% power). A 10% conversion rate and a 1 point change need 14,400 people per group. [[miller]]" },
    { same: "analytics#ab-pitfalls", imp: "more", t: "Check the split before you read the result", d: "A 50/50 test that came out 50,600 to 49,400 has a chi-square p of about 0.00015. Microsoft flags a sample ratio mismatch below 0.0005 and finds one in about 6% of its tests. Find the cause first. [[ms-srm]]" },
    { same: "analytics#ab-pitfalls", imp: "more", t: "Twenty metrics at the 5% level give you false wins", d: "If nothing changed and the 20 metrics are independent, the chance that at least one looks significant is 64%, less if they move together. Name one primary metric before the test, and divide 5% by the number of tests if you must test several (Bonferroni). [[psu-bonf]]" },
    { same: "analytics#st-pvalue", imp: "more", t: "A p-value is not the chance that the change works", d: "It is how surprising the data would be if there were no effect. It does not measure the size or the importance of an effect, so report the difference with its confidence interval. [[asa-p]]" },
    { same: "analytics#st-regression", imp: "more", t: "Read a regression line by line, in the business's units", d: "\"Each extra $1,000 of income goes with $12 more spend a month, holding the other inputs fixed.\" The p-value says how surprising an estimate this far from zero would be if the true effect were zero. R-squared is the share of variation explained, and a low one does not make a test result wrong. [[psu-corr]]" },
    { same: "analytics#st-logistic", imp: "more", t: "In logistic regression, exp of the coefficient multiplies the odds", d: "A coefficient of 0.25 means the odds go up by exp(0.25) = 1.28, so 28%. From a 2% default rate that is about 2.55%, not 2.25%. [[psu-logit]]" },
    { same: "analytics#st-bayes", imp: "more", t: "Start Bayes questions with 1,000 people", d: "With 1% fraud, a flag that catches 90% and false alarms on 5%: 9 true flags and about 50 false ones, so a flag means fraud only about 15% of the time. [[psu-bayes]]" },
    { same: "analytics#pr-success", imp: "more", t: "Define success before you name metrics", d: "Say who the feature is for and what they should do more of. Then give one primary metric with a target, one or two guardrails (harm you will not accept), and the time frame." },
    { same: "analytics#pr-drop", imp: "more", t: "A drop: check the data, then split the number", d: "Is it real (logging, a holiday, a release)? Then split by step of the funnel, platform, region and new against returning users until one part explains most of the drop." },
    { same: "analytics#ab-network", imp: "less", t: "When people affect each other, randomize groups, not people", d: "Drivers, sellers and friends share one market. Randomize cities, clusters or time slots (a switchback test), and expect to need more units: the design effect is 1 + (cluster size - 1) x ICC. [[de-icc switchback]]" },
    { same: "analytics#ab-did", imp: "less", t: "Without a test, compare against a group that did not change", d: "Difference in differences: the change in the treated group minus the change in the comparison group. It holds only if both would have moved in parallel without the change. [[did-cu]]" },
    { same: "analytics#ba-story", imp: "less", t: "User story: who, what, why, and criteria a tester can mark pass or fail", d: "\"As a customer, I want to move money between my accounts, so that I can pay a bill.\" Write the acceptance criteria as Given, When, Then, including the case the rule blocks. [[aa-story]]" },
    { same: "analytics#st-sd", imp: "less", t: "Explain the standard deviation with the data's own units", d: "\"Most days are within about $40 of the $200 average.\" For a bell shape, about 68% of values lie within one standard deviation of the mean, and about 95% within two. [[psu-emp nist-sd]]" }
  ];

  G.method = { intro: "Our reading of the bank: the case, metric and statistics rounds score the same habits. They want your plan said out loud, every number kept straight, and a decision at the end. These steps work for a profit case, an A/B test design, a metric drop and a regression readout.",
    steps: [
      { imp: "more", t: "Say the goal back and ask one or two questions.",
        d: "\"We want to know whether the deal makes the restaurant more money this year, is that right?\" Capital One names thinking out loud, asking clarifying questions and staying organized. [[cap-ba]]" },
      { imp: "more", t: "Write the numbers in a small table as you hear them.",
        d: "Price, variable cost, fixed cost, volume, time frame. Read them back once: \"So $11 a burger, $5.50 to make, $30,000 a month fixed?\"" },
      { imp: "more", t: "Say the plan before the math.",
        d: "\"I will work out the margin per burger, take off the beef burgers we lose, and compare the rest with the fixed cost.\"" },
      { imp: "more", t: "Compute out loud, with round numbers, and check the units.",
        d: "Dollars per unit times units gives dollars. If a result looks odd, say so and check it before moving on." },
      { imp: "more", t: "Give the answer as a decision.",
        d: "\"Do not launch at this price: we lose about $4,000 a month.\" Then the main risk, and what would change your mind. [[cap-tips]]" },
      { imp: "less", t: "Offer the next step.",
        d: "A test, a pilot in a few stores, or the one number you would want to know first. Interviewers often change one input next, so keep the table." }
    ],
    table: { title: "Which kind of question is this?",
      head: ["You hear", "Start with"],
      rows: [
        ["\"Should we launch, join, renew or keep it?\"", "Profit per unit, volume, fixed cost, and what you lose elsewhere"],
        ["\"How would you test it?\"", "The goal, one primary metric, the unit of randomization, the size and the length"],
        ["\"The metric dropped.\"", "Is it real? Then split it until one part explains most of it"],
        ["\"Explain this to a business partner.\"", "The decision first, then one number in plain words, then how sure you are"],
        ["\"Write the user story.\"", "Who, what and why, then acceptance criteria with the happy path and the blocked case"]
      ] },
    phrases: [
      "\"Let me write the numbers down first: $11 a burger, $5.50 to make, $30,000 a month fixed. Is that right?\"",
      "\"My plan: margin per unit, then what we lose elsewhere, then the fixed cost.\"",
      "\"That gives minus $4,000 a month, so on these numbers I would not launch.\"",
      "\"The number this turns on is the share of buyers who switch. That is what I would test.\"",
      "\"The data fit a lift of about zero to two points.\"",
      "\"Before I read the result, let me check that the groups are the size we planned.\"",
      "\"I am fairly sure about the direction. I am not sure about the size yet.\""
    ],
    tip: "If you get lost in a case, read your table of numbers back out loud. Interviewers often change one number next, so a clean table saves you in the follow-ups too (our advice)."
  };
})();

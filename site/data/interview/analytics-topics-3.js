// Statistics, tests, metrics and cases, part 5: statistics you explain out loud. The quiz items in the stats topic test
// the definitions; these topics carry the spoken answer and the follow-ups.
(function () {
  var G = window.INTERVIEW.analytics;

  G.topics = (G.topics || []).concat([
    { id: "st-pvalue", group: "stats", imp: "more", title: "p-values and confidence intervals, and how people misread them",
      why: "Four reports: explain a p-value, a p-value and power in an email test (Kikoff), p = 0.10 at a 0.05 level, and 95% intervals for two conversion rates (Capital One). Six more, on reading a result, need the same idea. [[aced-st pc-kikoff pc-nda pc-cap-da]]",
      what: "A p-value is the chance of data at least this extreme if there were no effect. A 95% confidence interval is the range of effects the data fit, so it gives the size of the effect, which the p-value does not.",
      more: [
        { title: "What the American Statistical Association says, in short [[asa-p]]", items: [
          "A p-value can show how incompatible the data are with a model, such as \"no effect\".",
          "It is not the chance that the hypothesis is true, nor the chance that the data came from chance alone.",
          "Decisions should not rest only on whether p passes a threshold.",
          "It does not measure the size of an effect or how important a result is."
        ] },
        { title: "Two conversion rates, 6,000 users each (tested in python3)", head: ["Group", "Rate", "95% interval", "Width"], rows: [
          ["Control", "8.0%", "7.3% to 8.7%", "plus or minus 0.69 points"],
          ["New version", "9.0%", "8.3% to 9.7%", "plus or minus 0.72 points"],
          ["Difference", "+1.0 point", "0.0 to 2.0 points", "plus or minus 1.0 point"]
        ] },
        "Each interval is p plus or minus 1.96 x the square root of p(1 - p) / n. The difference uses the square root of the sum of both variances. [[psu-twoprop]] Here z is 1.96 and p is about 0.049, just under 0.05. The two single intervals overlap, yet the difference is significant: overlap is not a test.",
        "**What 95% means.** If you drew many samples and built an interval from each, about 95% of those intervals would contain the true value. [[psu-ci]]",
        "**Before you recommend it,** check that both groups have the planned size. Then look at the main segments, such as new and returning users, and at the guardrails, such as page speed. Last, turn the lift into customers or dollars a month, and put it next to the cost."
      ],
      breaks: [
        "**\"p = 0.03, so there is a 97% chance it works.\"** [[asa-p]]",
        "**\"p = 0.20, so it has no effect.\"** The test may be too small. Give the interval.",
        "**\"A smaller p means a bigger effect.\"** With enough users, a tiny effect gets a tiny p.",
        "**\"The intervals overlap, so there is no difference.\"** Test the difference itself."
      ],
      checks: [
        "Say the p-value definition in one sentence without notes.",
        "Compute one interval for a rate, and one for a difference of two rates, by hand.",
        "Have a plain phrase for an interval: \"the data fit a lift of about 0 to 2 points\"."
      ],
      q: "Our test shows 8.0% conversion in control and 9.0% in the new version, with 6,000 users each, and p = 0.049. Explain what that means to a product manager.",
      a: "The new version converted one point better, 9% against 8%. The question is whether a gap that size could just be luck. The p-value of 0.049 says: if the new version really made no difference, we would see a gap this big or bigger only about 5% of the time. So luck alone would rarely make a gap like this, and it just passes the 5% bar we set. It does not mean there is a 95% chance the new version is better. The more useful number is the range. The data fit a lift anywhere from about zero to two points. So the true gain could be close to nothing, or as much as two points. If even a small gain pays for the change, I would ship it. If we need at least one point to make it worth it, the test cannot promise that, and I would say so.",
      short: "The new version converted one point better, 9% against 8%. With no real difference, a gap this big or bigger would appear only about 5% of the time, so it just passes our bar, but that is not a 95% chance it is better. The data fit a lift of about zero to two points. If a small gain pays, I would ship; if we need at least one point, the test cannot promise it.",
      points: ["**The gap.** One point: 9% against 8%.", "**What p means.** With no real effect, a gap this big or bigger would appear only about 5% of the time.", "**What it is not.** It is not a 95% chance that the new version is better.", "**Give the range.** The data fit a lift of about zero to two points.", "**Decision.** Ship if a small gain pays; if we need at least one point, the test cannot promise it."],
      basis: "know",
      next: [
        { q: "The two 95% intervals overlap. So there is no difference?", a: "No. The interval for the difference is 0.0 to 2.0 points and just excludes zero (tested). Checking whether two intervals overlap is a stricter rule than testing the difference." },
        { q: "So there is a 95% chance the true lift is between 0 and 2 points?", a: "Strictly, 95% of intervals made this way contain the true value. In plain words I say \"the data fit a lift of about 0 to 2 points\". [[psu-ci]]" },
        { q: "p is 0.049. Is it a big effect?", a: "The p-value does not say. One point on 8% is a 12.5% relative lift; whether that matters depends on what a conversion is worth. [[asa-p]]" },
        { q: "How many users would halve the width of the interval?", a: "Four times as many, because the width shrinks with the square root of the sample size. [[psu-se]]" }
      ],
      terms: ["p-value", "confidence-interval"],
      see: "analytics#t-ab-design",
      s: "asa-p psu-twoprop psu-ci psu-se aced-st pc-kikoff pc-nda pc-cap-da itl-prc131 itl-eda352" },

    { id: "st-errors", group: "stats", imp: "less", title: "Type I and Type II errors, and power",
      why: "It is the usual second question after a p-value. Two reports: which mistake costs more in a product case (Meta), and power in an email test (Kikoff). [[gd-meta pc-kikoff]]",
      what: "A Type I error is a false alarm: rejecting the null hypothesis when it is true. Its chance is alpha, the significance level. A Type II error is a miss: not rejecting it when it is false. Its chance is beta, and power is 1 - beta. [[psu-test]]",
      more: [
        { head: ["", "No real effect", "A real effect"], rows: [
          ["Test says \"effect\"", "Type I error, chance alpha", "Correct"],
          ["Test says \"no effect\"", "Correct", "Type II error, chance beta"]
        ] },
        "Which one costs more depends on the decision, so researchers weigh both before they set alpha, before the data are collected. [[psu-bonf]]",
        "Power rises with more users, a bigger effect, less noise in the metric, and a higher alpha."
      ],
      breaks: [
        "**Mixing up the two.** Type I: you saw something that is not there.",
        "**Treating 5% as fixed by law.** Choose alpha from the cost of each mistake.",
        "**Running a test with low power and reading \"no effect\".**"
      ],
      checks: [
        "Draw the 2 x 2 table from memory.",
        "Have one example where a false alarm costs more, and one where a miss does.",
        "Know three ways to raise power."
      ],
      q: "We are testing a new feed ranking. Which mistake would cost us more here, a Type I or a Type II error?",
      a: "A Type I error would mean we think the new ranking helps when it does not, so we ship it. A Type II error would mean it really helps and we miss it, so we keep the old one. Which costs more depends on what shipping means. A ranking change is easy to roll back, and we keep measuring after launch, so a false alarm is fairly cheap: we would see engagement not improve and could switch back. A miss costs us a real gain, and nobody looks at that idea again. So here I would worry more about a Type II error, and I would make sure the test has enough power, perhaps 80% or more for the smallest gain we care about. It would be the other way round for something hard to undo, such as a price rise or a change that affects trust. There a false alarm is costly, and I would want a stricter alpha.",
      short: "Here a Type II error, missing a real gain, costs more. A Type I error ships a ranking that does not help, but that is easy to roll back, so it is fairly cheap. A miss is a gain nobody looks at again, so I want 80% power or more for the smallest gain we care about. For something hard to undo, such as a price rise, I would want a stricter alpha.",
      points: ["**Define both.** Type I ships a ranking that does not help; Type II misses one that does.", "**False alarm is cheap.** A ranking change is easy to roll back, and we keep measuring after launch.", "**Miss is costly.** A real gain is lost, and nobody looks at the idea again.", "**Power.** Make sure the test has enough power, perhaps 80% or more, for the smallest gain we care about.", "**Hard to undo.** For a price rise or a change that affects trust, a false alarm costs more, so use a stricter alpha."],
      basis: "know",
      next: [
        { q: "What is power, in plain words?", a: "The chance that the test finds a real effect of the size we care about. 80% power means a 1 in 5 chance of missing it." },
        { q: "How do you raise power without more users?", a: "Use a metric that varies less, include only users who see the change, or compare each user with their own behavior before the test. Or accept a higher alpha, if a false alarm is cheap." },
        { q: "A fraud rule: which error matters more?", a: "A false alarm blocks a good customer; a miss lets a fraud loss through. Put a dollar cost on each, multiply by how often each happens at a given cutoff, and pick the cutoff with the lowest total." }
      ],
      terms: ["type-i-error", "power"],
      s: "psu-test psu-bonf gd-meta pc-kikoff" },

    { id: "st-tests", group: "stats", imp: "less", title: "Choosing a test",
      why: "Four reports: when a z-test, t-test or ANOVA fits, whether average spend is really above a target, and two at Capital One, on outcome rates and on delays. Less important, because it is asked inside cases more than alone. [[aced-st2 pc-cap-da pc-cap-stat]]",
      what: "Pick the test from the outcome and the groups. A rate in two groups: a two-proportion z-test or chi-square. A mean against a target: a one-sample t-test. A mean in two groups: a two-sample t-test. Means in three or more groups: ANOVA. Counts in a table: chi-square.",
      more: [
        { head: ["Question", "Test", "Check first"], rows: [
          ["Is the mean above a target?", "One-sample t: t = (mean - target) / (s / square root of n) [[psu-test]]", "A large sample, or roughly normal data"],
          ["Do two groups convert at the same rate?", "Two-proportion z, or chi-square on the 2 x 2 table", "At least 5 successes and 5 failures in each group [[psu-twoprop]]"],
          ["Do three regions have the same mean?", "One-way ANOVA, then Tukey for the pairs [[psu-anova]]", "Similar spread in each group"],
          ["Are plan type and churn related?", "Chi-square test for independence [[psu-chisq]]", "Expected counts of 5 or more in most cells"]
        ] },
        "**Worked out (tested in python3).** 400 users spend $52 on average with a standard deviation of $40, against a target of $48. The standard error is 40 / 20 = $2, so t = (52 - 48) / 2 = 2.0, and the one-sided p is about 0.023.",
        "**Two more tests.** Fisher's exact test when a cell of the table expects fewer than 5. A paired t-test when the same users are measured twice."
      ],
      breaks: [
        "**A t-test on a yes or no outcome per user with tiny groups.** Check the counts first.",
        "**Running every pair of three groups at 5%.** Use ANOVA first, then a method for the pairs.",
        "**Chi-square with expected counts of 2 or 3.** It becomes unreliable. [[psu-chisq]]",
        "**A one-sided test chosen after seeing the data.** Decide the direction before."
      ],
      checks: [
        "Learn the table above until you can say the test from the question.",
        "Do the one-sample t by hand once.",
        "Say what each test assumes in one phrase."
      ],
      q: "A sample of 400 users spends $52 on average, against a target of $48, with a standard deviation of $40. How would you test whether users really spend more than the target?",
      a: "This is one average against a fixed target, so I would use a one-sample t-test. The null hypothesis is that the true average is $48, and the alternative is that it is higher, so it is one-sided, which I would agree on before looking. The standard error of the average is the standard deviation over the square root of the sample size: 40 over 20, which is $2. The gap is $4, so t is 2.0. With 399 degrees of freedom, the one-sided p-value is about 0.023. So at a 5% level, users spend more than the target. Two checks before I trust it. Spend is usually skewed, but with 400 users the average is close to normal, so the test is fine. And I would ask whether the 400 are a random sample of users, because if they are our most active users, the answer says little about everyone.",
      short: "This is one average against a fixed target, so I would use a one-sample t-test, one-sided, agreed before looking. The standard error is 40 over the square root of 400, which is $2, so t is the $4 gap over $2, which is 2.0, and the one-sided p is about 0.023. At a 5% level, users spend more than the target, if the 400 are a random sample.",
      points: ["**Pick the test.** One mean against a fixed target: a one-sample t-test, one-sided, agreed before looking.", "**Standard error.** 40 over the square root of 400 is $2.", "**Statistic.** t is the $4 gap over $2, which is 2.0; the one-sided p is about 0.023.", "**Skew is fine.** With 400 users the average is close to normal.", "**Sample check.** Ask whether the 400 are a random sample, not our most active users."],
      basis: "know",
      next: [
        { q: "Why a t-test and not a z-test?", a: "We estimate the standard deviation from the sample. With 400 users the two give almost the same answer: p about 0.023 either way (tested)." },
        { q: "Spend is very skewed. Is that a problem?", a: "Not for the average with 400 users: the central limit theorem makes the sample mean close to normal. I would still report the median, because the typical user may spend much less than $52. [[psu-clt]]" },
        { q: "Now three regions. Same average spend?", a: "One-way ANOVA tests whether all three means are equal. If it is significant, Tukey's method says which pairs differ. [[psu-anova]]" },
        { q: "One cell of the table has an expected count of 3.", a: "Chi-square gets unreliable when expected counts fall below 5. Combine small categories or collect more data, and say the result is shaky. [[psu-chisq]]" }
      ],
      terms: ["two-sample-t-test", "chi-square-test"],
      s: "psu-test psu-twoprop psu-anova psu-chisq psu-clt aced-st2 pc-cap-da pc-cap-stat" },

    { id: "st-sd", group: "stats", imp: "more", title: "Standard deviation, distributions and the central limit theorem, for a non-statistician",
      why: "Five reports. Two US Census Bureau interviews asked to explain standard deviation to someone new to statistics. The others ask about the shape of data, such as daily searches per user (Google), and median or mean. [[gd-census aced-st aced-st2]]",
      what: "The standard deviation is the typical distance of values from their average, in the data's own units. The central limit theorem says the average of a large sample is close to normally distributed even when single values are not, which is why tests on averages work.",
      more: [
        { title: "Two stores, both averaging 10 orders a day (tested in python3)", head: ["Store", "Orders on 8 days", "Standard deviation (population)"], rows: [
          ["A", "9, 10, 11, 10, 9, 11, 10, 10", "0.7"],
          ["B", "0, 20, 10, 5, 15, 10, 2, 18", "6.9"]
        ] },
        "**Population or sample?** The numbers in the table divide the squared distances by n, the 8 days: that is the population standard deviation of those 8 days. The usual sample formula divides by n - 1 instead, and gives 0.76 and 7.3 here (tested in python3). [[nist-sd]] Use n - 1 when the days are a sample and you want the spread of all days, which is the usual case. With many values, the two hardly differ.",
        { title: "Facts to have ready", items: [
          "It is the square root of the variance and has the data's units. Extreme values can distort it; the median absolute deviation and the interquartile range are steadier. [[nist-sd]]",
          "For bell-shaped data, about 68% of values lie within one standard deviation of the mean, 95% within two and 99.7% within three. [[psu-emp]]",
          "The standard error is the standard deviation of the average: s / square root of n. It shrinks as the sample grows; the standard deviation does not. [[psu-se]]",
          "The central limit theorem: in a large enough sample, the mean is about normal whatever the shape of the data, as long as its variance is finite. For skewed data, 25 to 30 is often enough; very skewed data, such as spend with a few huge buyers, can need far more. [[psu-clt]]"
        ] },
        "**Daily minutes or searches per user** are right-skewed: many light users, a few very heavy ones, and often a spike at zero. Report the median, a high percentile such as the 90th, and the share of users with zero, and draw it on a log scale."
      ],
      breaks: [
        "**Defining it with a formula first.** Start with what it means, then the formula if asked.",
        "**Confusing the standard deviation with the standard error.**",
        "**Using the 68% and 95% rule on very skewed data.**",
        "**Reporting only the mean of a skewed metric.**"
      ],
      checks: [
        "Explain it in under 40 seconds with an example in dollars or orders.",
        "Say the difference from the standard error in one sentence.",
        "Sketch the shape of minutes per user, and say which three numbers you would report."
      ],
      q: "Explain standard deviation to someone who has never studied statistics.",
      a: "It tells you how spread out the numbers are around their average. Picture two coffee shops that both sell 10 cakes a day on average. At the first, almost every day is 9, 10 or 11. At the second, some days it is 0 and some days 20. Same average, very different days. The standard deviation puts a number on that: less than 1 cake for the first shop and about 7 for the second. You can read it as the typical distance between a day and the average. It is in the same units as the data, cakes here, which makes it easy to talk about. When the numbers follow the usual bell shape, about two thirds of days fall within one standard deviation of the average, and about 95% within two. So for the steady shop, a day with 14 cakes would be unusual. For the other shop, it would be ordinary.",
      short: "It measures how spread out numbers are around their average. Two coffee shops both average 10 cakes a day: one almost always sells 9 to 11, the other from 0 to 20. The standard deviation, the typical distance of a day from the average, is under 1 cake for the first and about 7 for the second. So 14 cakes is unusual at the first shop, ordinary at the second.",
      points: ["**Plain meaning.** How spread out the numbers are around their average.", "**Example.** Two shops average 10 cakes a day; one is steady, the other swings from 0 to 20.", "**Read it as.** The typical distance of a day from the average, in the data's own units.", "**Bell shape.** If the data are bell-shaped, about two thirds of days fall within one standard deviation, and about 95% within two.", "**What is unusual.** 14 cakes is unusual for the steady shop, ordinary for the other."],
      basis: "know",
      next: [
        { q: "How is that different from the standard error?", a: "The standard error is how much the average itself would move from one sample to the next: the standard deviation divided by the square root of the sample size. 400 customers with a standard deviation of $40 give a standard error of $2. [[psu-se]]" },
        { q: "Why can we use a normal test when spending is not normal?", a: "The central limit theorem: averages of large samples are close to normal even when single values are skewed. [[psu-clt]]" },
        { q: "What does daily minutes per user look like, and how would you summarize it?", a: "Right-skewed, with a spike at zero and a long tail of heavy users. I would give the median, the 90th percentile and the share of users at zero, not only the mean." },
        { q: "When would you report the median instead of the mean?", a: "When the data are skewed or have extreme values, such as income or order size. If you need a total, such as revenue, you still need the mean, so give both." },
        { q: "How do you handle outliers?", a: "First ask whether the value is wrong or only rare. Six sessions average 18.3 kWh. A seventh arrives as 25,000, because the charger sent watt-hours: the average jumps to 3,587, while the median moves only from 17.5 to 20. Fix a wrong value at the source. Keep a real one, and show the result with and without it. A common rule: more than 1.5 times the width of the middle half beyond either end of it is a mild outlier, more than 3 times is an extreme one. [[itl-prc16]]" }
      ],
      terms: ["median-value", "outlier-value"],
      s: "nist-sd psu-emp psu-se psu-clt gd-census aced-st aced-st2 openintro-os" },

    { id: "st-regression", group: "stats", imp: "more", title: "Regression output, read aloud to a business partner",
      why: "Eight reports, six at Capital One: explain a regression table, its p-value and its R-squared to a business partner, or critique and fix a model. Google asks how to rank features, and OpenAI what to do with highly correlated inputs. [[pc-cap-stat pc-cap-ab aced-cap-ds aced-st]]",
      what: "Read each line in the business's units. A coefficient is the average difference in the outcome for one more unit of an input, with the other inputs held fixed. Its p-value says how often an estimate at least this far from zero would appear by chance if the true coefficient were zero. R-squared is the share of the variation in the outcome that the model explains. [[psu-corr]]",
      more: [
        { title: "The regression output (made up)",
          code: [
            "Outcome: spend per user over 30 days, in dollars",
            "Users: 2,000     R-squared: 0.04",
            "",
            "Term                      Coefficient   Standard error   p-value",
            "Intercept                       41.20             0.70    <0.001",
            "Treatment (1 = new page)         2.40             0.95     0.012",
            "Tenure, in years                 1.10             0.13    <0.001"
          ].join("\n") },
        "**Read aloud:** users who saw the new page spent $2.40 more over 30 days, comparing users with the same tenure. The 95% range is 2.40 plus or minus 1.96 x 0.95, so $0.54 to $4.26 (tested). Each extra year of tenure goes with $1.10 more.",
        "**R-squared of 0.04** means the model explains 4% of the differences in spend between users. That is normal, because people spend differently for many reasons. It does not weaken the treatment estimate, which rests on the random split. In large data a result can also be significant and still small. [[psu-corr]]",
        "**Categories.** A variable with c groups goes in as c - 1 indicator (0 or 1) columns, and the group left out is the reference. With regions North, South and West and North as the reference, the South coefficient is the difference from North. [[psu-dummy]]",
        "**A number that should not be a straight line.** Hour of day entered as 0 to 23 forces the effect to change by the same amount every hour, from midnight to 11 pm. Delays peak in the evening, so that line fits badly. Put the hour in as bands (morning, midday, evening, night), each an indicator column, or as connected straight pieces that change slope at chosen points, called a piecewise linear model or a simple spline. [[psu-dummy]] A plot of the residuals against the hour shows the problem: a curve instead of random scatter.",
        "**Correlated inputs (multicollinearity).** The variance inflation factor is VIF = 1 / (1 - R squared of that input on the others). Above 4 deserves a look, above 10 is serious. It makes each coefficient less certain, but does not stop good predictions. Remedies: drop or combine inputs, or collect more data. [[psu-vif]]",
        "**A line can mislead.** One line through all charging fees says $4.53 plus $0.24 per kWh. A line through the energy fees alone says $0.40, the real price. Outliers bend the line too, and a prediction beyond the data is risky. [[itl-pmd141]]"
      ],
      breaks: [
        "**Reading a coefficient without its units.**",
        "**\"R-squared is low, so the test failed.\"**",
        "**Reading a coefficient as cause in data that were not randomized.**",
        "**Ranking features by raw coefficient.** It depends on the units of each input."
      ],
      checks: [
        "Read the output above aloud in under a minute.",
        "Know what R-squared is and what it is not.",
        "Know VIF and the two cut-offs."
      ],
      q: "Here is the regression output from our checkout test. Explain it to a business partner who has no statistics background.",
      a: "The main line is the treatment row. People who saw the new page spent $2.40 more on average over 30 days than people who did not, comparing people with the same time as customers. The p-value of 0.012 says that a gap this large or larger would be unlikely if the page made no difference. A better way to put it is the range: the data fit an increase of somewhere between about 50 cents and $4.25 per user. The tenure line says that customers who have been with us longer spend more, about $1.10 per year, which we expected. You may notice the R-squared of 0.04. That means our two inputs explain only 4% of why some people spend more than others, which is normal, because spending depends on many things we do not model. It does not change the answer to our question. Because users were split at random, the $2.40 estimates the effect of the page itself, not just a link.",
      short: "The new page seems to help. People who saw it spent $2.40 more over 30 days, on average, than those who didn't, comparing customers of the same tenure. The data fit a gain of anywhere from about 50 cents to $4.25 per user. Because people were split at random, $2.40 is our best estimate of what the page itself does. The R-squared of 0.04 only says that spending depends on many other things too, which is normal.",
      points: ["**Treatment row.** The new page goes with $2.40 more per user over 30 days.", "**Range, not just p.** The p-value is 0.012, and the data fit $0.54 to $4.26.", "**Tenure.** Each year as a customer goes with about $1.10 more.", "**Low R-squared is normal.** Spending has many causes. The answer stays the same.", "**Random split.** So the $2.40 estimates the effect of the page itself."],
      basis: "know",
      next: [
        { q: "R-squared is only 0.04. Is the model useless?", a: "Not for this question. R-squared is about predicting each user's spend. The test asks whether the page changed spend, and the random split answers that. [[psu-corr]]" },
        { q: "Region has three values. How did you put it in?", a: "As two 0 or 1 columns, South and West, with North as the reference. Each coefficient is that region's difference from North. [[psu-dummy]]" },
        { q: "Income and credit limit are highly correlated. What happens?", a: "Each coefficient gets less certain and can jump between samples, so I would not read them one by one. Check the VIF; drop or combine one if it is above 10. Predictions can still be good. [[psu-vif]]" },
        { q: "To rank features, the smallest p-value or the largest coefficient?", a: "Neither alone. A coefficient depends on the units, and a p-value on the sample size. Put the inputs on the same scale first, or see how much the fit gets worse when each one is removed." },
        { q: "Plan an analysis of flight delays, and say how you would cut them.", a: "Define the outcome first: minutes late on arrival, or the share of flights more than 15 minutes late. Compare delay rates by airline with chi-square and mean delay by hour band with ANOVA. Then fit a regression with hour bands, airline, airport and weather, reading each with the others held fixed, and plot the residuals. If delays build through the day, recommend more slack between afternoon flights, tested first on a few routes. [[psu-dummy psu-chisq psu-anova]]" }
      ],
      terms: ["regression"],
      s: "psu-corr psu-dummy psu-vif psu-chisq psu-anova pc-cap-stat pc-cap-ab aced-cap-ds aced-st itl-scatterp" },

    { id: "st-logistic", group: "stats", imp: "more", title: "Logistic regression and odds",
      why: "Five reports, four at Capital One: the chance of default for a new card segment, models with a yes or no target, and who will donate. Google asks to explain precision and recall to a non-technical person. [[pc-cap-stat pc-cap-ab pc-cap-ba aced-st]]",
      what: "Logistic regression models the log of the odds of a yes as a straight line in the inputs, where odds = p / (1 - p). exp(coefficient) is the odds ratio: how many times the odds multiply for one more unit of that input. [[psu-logit]]",
      more: [
        { title: "Facts to have ready [[psu-logit]]", items: [
          "Odds = p / (1 - p). An 80% chance is odds of 4 to 1.",
          "For one more unit of an input, the odds multiply by exp(coefficient). An odds ratio of 1 means no link.",
          "The probability comes back as p = exp(xb) / (1 + exp(xb))."
        ] },
        { title: "A coefficient of 0.25 (tested in python3)", head: ["Start", "Odds", "Odds x 1.284", "New chance"], rows: [
          ["2%", "0.0204", "0.0262", "2.55%"],
          ["20%", "0.25", "0.321", "24.3%"]
        ] },
        "exp(0.25) is 1.284, so the odds rise 28%. The chance does not rise by a fixed amount: from 2% it goes to 2.55%, from 20% to 24.3%.",
        "**Judging the model.** AUC is the chance that the model ranks a random yes above a random no; 0.5 is no better than guessing. [[google-auc]] Then pick a cutoff, and report precision and recall at it."
      ],
      breaks: [
        "**\"The chance rises 25%.\"** It is the log odds that rise by 0.25.",
        "**Adding the odds ratio to the probability.**",
        "**Judging the model on training data.** Use data it has not seen.",
        "**Linear regression on a yes or no target.** It can predict below 0 or above 1."
      ],
      checks: [
        "Convert a probability to odds and back, in your head, for 20% and 50%.",
        "Do one coefficient to a new probability by hand.",
        "Explain precision and recall with one example."
      ],
      q: "We modeled whether a card customer defaults within a year. The coefficient on \"missed a payment last year\" is 0.25. What does that mean?",
      a: "Logistic regression works on the odds of default, which is the chance of default divided by the chance of no default. The coefficient is on the log of the odds, so I take e to the 0.25, which is about 1.28. That means customers who missed a payment last year have about 28% higher odds of default than otherwise similar customers who did not. That is not the same as a 28% higher chance of default, or one 25 points higher. To get a chance, I start from a baseline. If a customer without a missed payment has a 2% chance of default, the odds are about 0.020, times 1.28 is about 0.026, which is a chance of about 2.55%. For a riskier customer at 20%, the same coefficient takes them to about 24%. I would also add that this is an association in past data. It helps predict default, but it does not say that missing a payment causes the later default.",
      short: "The coefficient is on the log of the odds, so I take e to the 0.25, about 1.28: customers who missed a payment have about 28% higher odds of default than otherwise similar customers who did not. That is not the same as a 28% higher chance: from a 2% baseline it means about 2.55%, and from 20% about 24%. It is an association in past data, not proof that missing a payment causes default.",
      points: ["**Log odds.** The coefficient is on the log of the odds, so take e to the 0.25.", "**Odds ratio.** About 1.28: about 28% higher odds of default than otherwise similar customers.", "**Not the chance.** That is not the same as a 28% higher chance of default, or one 25 points higher.", "**From a baseline.** A 2% chance becomes about 2.55%; a 20% chance becomes about 24%.", "**Association.** It helps predict default; it does not show the missed payment causes it."],
      basis: "know",
      next: [
        { q: "Why not use linear regression?", a: "It can predict chances below 0 or above 1, and it assumes an input moves the chance by the same amount at every level. Logistic regression keeps the chance between 0 and 1." },
        { q: "How do you know the model is good?", a: "On data it has not seen: AUC for how well it ranks, a check that predicted and actual default rates match in each tenth of scores, and precision and recall at the cutoff the business will use. [[google-auc]]" },
        { q: "Explain precision and recall to a business partner.", a: "Of the customers we flag, how many really default: that is precision. Of the customers who default, how many we flagged: that is recall. A stricter cutoff usually raises precision and lowers recall. [[google-auc]]" },
        { q: "How would you use it to set a credit limit or approve?", a: "Turn the chance into expected loss and expected profit for each applicant, and approve where expected profit is above zero. Then test the cutoff on a small share of applicants before using it for all." }
      ],
      terms: ["precision-recall", "score-cutoff"],
      s: "psu-logit google-auc pc-cap-stat pc-cap-ab pc-cap-ba aced-st" },

    { id: "st-bayes", group: "stats", imp: "more", title: "Bayes: a rare event and a positive test",
      why: "Six reports on probability: Bayes' theorem, the expected cost of a coupon (Lyft), clicks in a small email group (Kikoff), and three at Capital One, on uncertain projects, when to re-roll a die, and a case with charts. [[aced-st pc-kikoff pc-cap-stat gd-cap-sda]]",
      what: "Bayes' theorem turns the chance of a signal given a cause into the chance of the cause given the signal: P(A given B) = P(B given A) x P(A) / P(B), which updates the prior P(A) into the posterior P(A given B). When the cause is rare, most signals can be false alarms, even with a good test. For a count of n independent yes or no events, each with the same chance p, the mean is np and the variance np(1 - p). [[psu-binom]]",
      more: [
        { title: "Count 1,000 transactions (tested in python3)", head: ["", "Fraud", "Not fraud", "Total"], rows: [
          ["All", "10 (1%)", "990", "1,000"],
          ["Flagged", "9 (90% of fraud)", "49.5 (5% of good)", "58.5"]
        ] },
        "**The formula.** P(A given B) = P(B given A) x P(A) / P(B). P(A), the chance before you see the signal, is the prior; P(A given B), the chance after it, is the posterior. [[psu-bayes]] P(B given A), the chance of the signal when A is true, is called the likelihood. On the table above, A is fraud and B is a flag: P(B) = 0.9 x 0.01 + 0.05 x 0.99 = 0.0585, so P(A given B) = 0.9 x 0.01 / 0.0585, about 15% (tested in python3). The table gives the same answer by counting, and is easier to explain out loud.",
        "A flag means fraud 9 / 58.5 = 15% of the time. Penn State's example is the same shape: a 1% disease and a test that is right 95% of the time give only a 16% chance of disease after a positive test. [[psu-bayes]]",
        { title: "Counts and spread (tested in python3)", items: [
          "A $5 coupon goes to 1,000 riders, and each uses it with a 30% chance. Expected uses: 1,000 x 0.3 = 300, so $1,500. Variance: 1,000 x 0.3 x 0.7 = 210, a standard deviation of about 14.5 uses, or $72. [[psu-binom]]",
          "Ten people, each clicking with a 10% chance: 1 click expected, variance 10 x 0.1 x 0.9 = 0.9. A plan where exactly one person clicks also expects 1 click, with variance 0.",
          "A die with one re-roll: keep 4, 5 or 6. The expected value is (4 + 5 + 6) / 6 + (3 / 6) x 3.5 = 4.25. With two re-rolls, keep only 5 or 6 on the first roll: about 4.67."
        ] }
      ],
      breaks: [
        "**Answering 90% for the fraud question.** That ignores how rare fraud is.",
        "**Adding variances of things that are not independent.**",
        "**Re-rolling a 4 when one re-roll is left.** The re-roll is worth 3.5 on average, less than 4.",
        "**Giving only the expected cost.** A budget owner also needs the range."
      ],
      checks: [
        "Do every Bayes question with 1,000 or 10,000 people in a small table.",
        "Know np and np(1 - p), and that the standard deviation is the square root.",
        "Work the re-roll rule: re-roll when the value is below what a re-roll is worth."
      ],
      q: "1% of card transactions are fraud. Our rule flags 90% of fraud and 5% of good transactions. A transaction is flagged. What is the chance it is fraud?",
      a: "I find it easiest to count. Take 1,000 transactions. 1% are fraud, so 10 are fraud and 990 are good. The rule catches 90% of the fraud, so 9 of the 10 are flagged. It also flags 5% of the good ones, which is about 50 of the 990. So about 59 transactions are flagged, and only 9 of them are fraud. That is about 15%. So a flagged transaction is still much more likely to be good than fraud. This matters for what we do with a flag. Blocking every flagged card would hit about 50 good customers for every 9 frauds caught. A better use is a cheap second check on flagged transactions, such as a text to the customer, because among flagged ones fraud is now 15%, not 1%. If the false alarm rate fell from 5% to 1%, the share would rise to about 48%.",
      short: "About 15%. Take 1,000 transactions: 10 are fraud and 990 good. The rule flags 9 of the 10 frauds and 5% of the good ones, about 50, so only 9 of about 59 flagged transactions are fraud. So I would not block every flag, but add a cheap second check, such as a text to the customer.",
      points: ["**Count it out.** Take 1,000 transactions: 10 fraud and 990 good.", "**Flagged.** 9 of the 10 frauds, and about 50 of the 990 good ones.", "**Answer.** Only 9 of about 59 flagged transactions are fraud, about 15%.", "**Base rate.** Fraud is rare, so a flagged transaction is still much more likely to be good than fraud.", "**What to do.** Do not block every flag; add a cheap second check, such as a text to the customer."],
      basis: "know",
      next: [
        { q: "A second check catches 90% of fraud and wrongly flags 10% of the good transactions that reach it. Now?", a: "Start from 15%: 0.9 x 15.4% against 0.1 x 84.6% gives about 62% fraud among transactions that fail both checks (tested). That assumes the second check's mistakes do not depend on the first's; if both miss the same cases, it is lower." },
        { q: "A $5 coupon goes to 1,000 riders, each using it with a 30% chance. What is the expected cost, and how much could it vary?", a: "$1,500 expected. The number of uses has a variance of 210, a standard deviation of about 14.5, so the cost is usually within about $145 of $1,500. [[psu-binom]]" },
        { q: "You roll a die and may re-roll once, keeping the second roll. When do you re-roll?", a: "When you roll 1, 2 or 3, because a re-roll is worth 3.5 on average. The expected value is 4.25." },
        { q: "Two plans have the same expected clicks. Why care about the variance?", a: "Budgets, staff and stock are planned for the bad case too. The plan with the smaller spread is easier to plan for, and in a test it gives a narrower interval." }
      ],
      s: "psu-bayes psu-binom aced-st pc-kikoff pc-cap-stat gd-cap-sda" },

    { id: "st-causal", group: "stats", imp: "less", title: "Correlation and causation, and a correlation in SQL",
      why: "Only two reports: a correlation from scratch in SQL (Meta) and a decision from imperfect past data (OpenAI). But \"is that cause or only correlation?\" follows many case answers. [[gd-meta aced-st]]",
      what: "Correlation measures how closely two numbers move together along a straight line, from -1 to 1. It does not show cause: the cause can run the other way, a third factor can drive both, or it can be chance. A randomized experiment is what lets you conclude cause. [[psu-corr]]",
      more: [
        { title: "Why two things move together [[psu-corr]]", items: [
          "x causes y.",
          "y causes x.",
          "x is one of several causes of y.",
          "A third, lurking variable drives both.",
          "Coincidence."
        ] },
        "One unusual point can change a correlation a lot: Penn State shows one point moving r from 0.73 to -0.96. Correlations of averages, such as by store or by city, overstate how closely individuals move together. [[psu-corr]]",
        { title: "Correlation without a CORR function (tested in SQLite, DuckDB and PostgreSQL)", code: "with xy as (\n  select ad_spend as x, sales as y from pairs\n  where ad_spend is not null and sales is not null\n),\nm as (\n  select avg(x) as mx, avg(y) as my, avg(x*y) as mxy,\n         avg(x*x) as mxx, avg(y*y) as myy\n  from xy\n)\nselect (mxy - mx*my) / (sqrt(mxx - mx*mx) * sqrt(myy - my*my)) as r\nfrom m;", note: "On five made-up stores it gives the same r as Python's statistics.correlation. Drop rows where either value is missing first, or the averages come from different rows. Do not name the first step both: it is a reserved word in PostgreSQL and DuckDB. In SQL Server, AVG of whole-number columns returns a whole number, so write avg(1.0 * x) there." }
      ],
      breaks: [
        "**\"Stores that spend more on ads sell more, so ads work.\"** Big stores do both.",
        "**Leaving rows with one value missing in the averages.**",
        "**Trusting r without a scatter plot.**"
      ],
      checks: [
        "Say the five reasons from memory.",
        "Write the SQL from memory, and test it on five rows.",
        "Have one test design ready that would show cause."
      ],
      q: "Stores that spend more on local ads have higher sales. The marketing lead wants to double ad spend everywhere. What do you say?",
      a: "I would say the link is real but it does not yet show that ads cause the sales. Bigger stores have more customers and bigger budgets, so they would both spend more on ads and sell more even if the ads did nothing. It can also run the other way: a store that sells more gets more budget the next year. So before doubling spend everywhere, I would test it. Pick pairs of similar stores, and in each pair raise ads in one store at random for a few months. Then compare the change in sales between the two stores of each pair. If we cannot do that, I would at least compare each store with itself before and after an ad change, against similar stores that did not change, which is difference in differences. A cheaper first step is to check whether the link holds within stores of the same size.",
      short: "The link is real, but it does not show that ads cause sales. Bigger stores both spend more on ads and sell more, and a store that sells more may get a bigger budget. Before doubling everywhere, I would test it: in pairs of similar stores, raise ads in one at random for a few months and compare. A cheap first check is whether the link holds among stores of the same size.",
      points: ["**Not cause yet.** The link is real, but it does not show that ads cause sales.", "**Third factor.** Bigger stores both spend more on ads and sell more.", "**Reverse direction.** A store that sells more can get more budget the next year.", "**Test it.** Raise ads at random in one store of each similar pair, and compare the change in sales.", "**If no test.** Use difference in differences; a cheaper first step is to check the link within stores of the same size."],
      basis: "know",
      next: [
        { q: "Compute the correlation in SQL without a CORR function.", a: "Take averages of x, y, x times y, x squared and y squared over rows where both are present. Then r is (avg(xy) - avg(x) avg(y)) divided by the product of the two standard deviations, each the square root of avg(x squared) - avg(x) squared." },
        { q: "One store has huge sales and huge ad spend.", a: "Compute r with and without it, and look at the scatter plot. One point can move r a lot. [[psu-corr]]" },
        { q: "The correlation is 0.98 across regions. Is it that strong for stores?", a: "Probably not. Averages smooth out the differences between single stores, so a correlation of regional averages overstates the link for individual stores. [[psu-corr]]" }
      ],
      terms: ["confounder", "comparison-group"],
      s: "psu-corr gd-meta aced-st" }
  ]);
})();

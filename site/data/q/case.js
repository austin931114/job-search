// Quiz questions, primary topic Business cases. Original practice questions written from the source in s.
// Fields: id, t (primary topic), topics, roles, q, x (exhibit), o (options), a (right option indexes), e (explanation),
// w (why each option is wrong, empty for right ones), s (source), from (old track:id of every source question).
window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
    "id": "cs-01",
    "t": "case",
    "topics": [
      "case"
    ],
    "roles": [
      "analyst",
      "bi-ae"
    ],
    "q": "A product sells for $50. Each unit costs $20 to make and ship. Fixed costs are $120,000 a year. How many units must it sell in a year to break even?",
    "o": [
      "2,400",
      "6,000",
      "4,000",
      "1,714"
    ],
    "a": [
      2
    ],
    "e": "Each unit adds its contribution, price minus variable cost: $50 - $20 = $30. Break-even volume is fixed cost divided by contribution per unit: $120,000 / $30 = 4,000 units. Capital One names break-even volume as an example of what its business analyst cases may ask.",
    "w": [
      "This divides fixed cost by the full price, $50. Each unit covers only its $30 contribution, because $20 of the price pays for the unit itself.",
      "This divides by the $20 variable cost, not the $30 contribution.",
      "",
      "This divides by price plus cost, $70, which has no meaning here."
    ],
    "s": "https://www.capitalonecareers.com/en/cracking-the-business-analyst-interview-students-101-cdev",
    "from": [
      "analyst-prep:cs-01"
    ],
    "imp": {
      "analyst": "more",
      "bi-ae": "less"
    }
  },
  {
    "id": "cs-02",
    "t": "case",
    "topics": [
      "case"
    ],
    "roles": [
      "analyst"
    ],
    "q": "In a Capital One case interview, what form should your final answer take, according to Capital One's own case guidance?",
    "o": [
      "The one correct number the interviewer has in mind",
      "A summary of your resume experience that fits the case",
      "A list of every framework that could apply",
      "A recommendation to the business owner on what to do and why, backed by the numbers you worked out"
    ],
    "a": [
      3
    ],
    "e": "Capital One says a case has no single right answer and that the answer should be a recommendation about what steps the business owner should take and why. It also says interviewers care as much about how you reach the answer, so talk through your thinking and be ready to defend it with data.",
    "w": [
      "Capital One says there is no single right answer. The numbers support a recommendation; they are not the whole answer.",
      "Capital One tells candidates not to discuss their resume in the case, because other interviews cover it.",
      "Naming frameworks is not a recommendation. The interviewer wants your reasoning applied to this business.",
      ""
    ],
    "s": "https://www.capitalonecareers.com/4-tips-to-ace-your-capital-one-case-interview-101-students",
    "from": [
      "analyst-prep:cs-02"
    ],
    "imp": {
      "analyst": "more"
    }
  },
  {
    "id": "cs-03",
    "t": "case",
    "topics": [
      "case"
    ],
    "roles": [
      "analyst",
      "bi-ae"
    ],
    "q": "A client's profit fell 20% this year. Revenue is flat. What is the best next question?",
    "o": [
      "Which costs rose, and were they fixed or variable?",
      "Should the client raise its prices to win the profit back?",
      "How large is the client's market, and is it growing?",
      "Should the client cut staff in its largest department?"
    ],
    "a": [
      0
    ],
    "e": "Profit is revenue minus cost. With revenue flat, the whole fall came from cost, so split cost into its parts and find which one moved. Find the cause before you propose a fix.",
    "w": [
      "",
      "A price change is a solution. Revenue did not fall, so the cause sits in cost.",
      "Market size matters for growth questions. It does not explain a profit fall with flat revenue.",
      "Cutting staff is a solution to a cause you have not found yet."
    ],
    "s": "https://ocs.yale.edu/channels/the-case-interview/",
    "from": [
      "analyst-prep:cs-03"
    ],
    "imp": {
      "analyst": "more",
      "bi-ae": "more"
    }
  },
  {
    "id": "cs-04",
    "t": "case",
    "topics": [
      "case"
    ],
    "roles": [
      "analyst"
    ],
    "q": "A card portfolio has 10,000 accounts with an average balance of $1,500 and a 20% APR. Assume all balances revolve all year, and losses equal 4% of balances. What is interest income minus credit losses for the year?",
    "o": [
      "$3,000,000",
      "$2,400,000",
      "$600,000",
      "$2,880,000"
    ],
    "a": [
      1
    ],
    "e": "Balances: 10,000 x $1,500 = $15,000,000. Interest: 20% x $15,000,000 = $3,000,000. Losses: 4% x $15,000,000 = $600,000. Interest minus losses: $2,400,000. Say each step aloud with its units; Capital One warns that losing track of numbers early leaves you stuck later.",
    "w": [
      "That is interest income before losses.",
      "",
      "That is the credit loss alone.",
      "This takes 4% of the interest income, $120,000. Losses are a share of balances, not of interest."
    ],
    "s": "https://www.capitalonecareers.com/en/cracking-the-business-analyst-interview-students-101-cdev",
    "from": [
      "analyst-prep:cs-04"
    ],
    "imp": {
      "analyst": "more"
    }
  },
  {
    "id": "cs-05",
    "t": "case",
    "topics": [
      "case"
    ],
    "roles": [
      "analyst",
      "bi-ae"
    ],
    "q": "The approval rate on an application form rose from 20% to 25%. Which statement is exact?",
    "o": [
      "It rose by 5%, which is the same as 5 percentage points",
      "It rose by 25 percentage points, which is a 5% relative increase",
      "It rose by 5 percentage points, which is a 25% relative increase",
      "It rose by 20%, because 5 points are 20% of the new rate"
    ],
    "a": [
      2
    ],
    "e": "The difference between two percentages is measured in percentage points: 25% - 20% = 5 points. The relative change is 5 / 20 = 25%. Saying \"5%\" is ambiguous and is read as wrong in an interview.",
    "w": [
      "\"5%\" usually means a relative change, which would be 20% to 21%.",
      "25% is the relative change, not the point change.",
      "",
      "A change is measured against the old rate: 5 / 20 = 25%."
    ],
    "s": "https://data.europa.eu/apps/data-visualisation-guide/percentages-versus-percentage-points",
    "from": [
      "analyst-prep:cs-05"
    ],
    "imp": {
      "analyst": "more",
      "bi-ae": "more"
    }
  },
  {
    "id": "cs-06",
    "t": "case",
    "topics": [
      "case"
    ],
    "roles": [
      "analyst",
      "bi-ae"
    ],
    "q": "Each customer brings $100 of margin a year, and 75% of customers stay each year. Ignoring discounting, roughly what is a new customer worth over their lifetime?",
    "o": [
      "$75",
      "$133",
      "$750",
      "$400"
    ],
    "a": [
      3
    ],
    "e": "With a 75% retention rate, 25% leave each year, so the average customer stays 1 / 0.25 = 4 years. Lifetime margin is 4 x $100 = $400. Discounting future years would lower it.",
    "w": [
      "$75 is one year of margin times the retention rate.",
      "$133 divides $100 by 0.75. The lifetime comes from the share who leave, not the share who stay.",
      "$750 has no basis in the numbers given.",
      ""
    ],
    "s": "https://executiveeducation.wharton.upenn.edu/thought-leadership/wharton-online-insights/why-customer-lifetime-value-matters/",
    "from": [
      "analyst-prep:cs-06"
    ],
    "imp": {
      "analyst": "less",
      "bi-ae": "less"
    }
  },
  {
    "id": "cs-07",
    "t": "case",
    "topics": [
      "case"
    ],
    "roles": [
      "analyst",
      "bi-ae"
    ],
    "q": "A store pays a 2% fee on card sales. Average sale is $40, and the store makes 30% gross margin before the fee. What share of its gross margin on a card sale goes to the fee?",
    "o": [
      "6.7%",
      "2%",
      "30%",
      "0.6%"
    ],
    "a": [
      0
    ],
    "e": "Gross margin on a $40 sale: 30% x $40 = $12. Fee: 2% x $40 = $0.80. Share of margin: $0.80 / $12 = 6.7%. A fee that looks small against revenue is larger against margin, which is how merchants see it.",
    "w": [
      "",
      "2% is the fee as a share of the sale, not of the margin.",
      "30% is the margin rate.",
      "0.6% is 2% times 30%, which mixes the two bases."
    ],
    "s": "https://www.capitalonecareers.com/en/cracking-the-business-analyst-interview-students-101-cdev",
    "from": [
      "analyst-prep:cs-07"
    ],
    "imp": {
      "analyst": "less",
      "bi-ae": "less"
    }
  },
  {
    "id": "cs-08",
    "t": "case",
    "topics": [
      "case"
    ],
    "roles": [
      "analyst"
    ],
    "q": "According to Capital One's careers pages, how long is a mini-case interview?",
    "o": [
      "About 10 minutes",
      "About 30 minutes",
      "About 60 minutes",
      "A take-home exercise due in 48 hours"
    ],
    "a": [
      1
    ],
    "e": "Capital One says mini-case interviews take about 30 minutes, and that business analyst candidates typically face a case or mini-case. Its business analyst article describes a mini case first, then a virtual Power Day with two to three more cases and a product strategy conversation.",
    "w": [
      "Capital One gives about 30 minutes.",
      "",
      "Capital One gives about 30 minutes for the mini case.",
      "Capital One describes live case interviews, not a take-home."
    ],
    "s": "https://www.capitalonecareers.com/what-to-expect-during-your-capital-one-interview-students-101",
    "from": [
      "analyst-prep:cs-08"
    ],
    "imp": {
      "analyst": "less"
    }
  },
  {
    "id": "ae-case-01",
    "t": "case",
    "topics": [
      "case",
      "reconcile"
    ],
    "roles": [
      "bi-ae",
      "analyst"
    ],
    "q": "Revenue fell from $36,000 to $30,940 in a month. Which part explains it?",
    "x": "                      October   November\nactive drivers          1,000      1,000\nsessions per driver       4.0        3.4\nrevenue per session     $9.00      $9.10\nrevenue               $36,000    $30,940",
    "o": [
      "Fewer active drivers",
      "A lower amount per session",
      "Fewer sessions per driver",
      "It cannot be told without the names of the stations"
    ],
    "a": [
      2
    ],
    "e": "Split a total into parts that multiply: drivers x sessions per driver x revenue per session. Only sessions per driver fell, by 15%. The next question is where and when: all stations or a few, from which day, and what changed then. Capital One tells case candidates to expect a good deal of math and to stay organized while thinking out loud; a split like this keeps the numbers in order.",
    "w": [
      "The number of drivers did not change.",
      "It went up a little, so it made the drop smaller.",
      "",
      "Stations are the next split. This table already shows which part moved."
    ],
    "s": "https://www.capitalonecareers.com/en/cracking-the-business-analyst-interview-students-101-cdev",
    "from": [
      "bi-ae:ae-case-01"
    ],
    "imp": {
      "analyst": "more",
      "bi-ae": "more"
    }
  },
  {
    "id": "ae-case-02",
    "t": "case",
    "topics": [
      "case"
    ],
    "roles": [
      "bi-ae"
    ],
    "q": "The average price per kWh fell from $0.56 to $0.50, but no station changed its price. How is that possible?",
    "x": "          price    kWh in Oct   kWh in Nov\nAshburn   $0.60        80           50\nReston    $0.40        20           50",
    "o": [
      "The average must be wrong, because no price has changed",
      "More of the energy was sold where it is cheap",
      "Rounding",
      "Ashburn sold at a discount"
    ],
    "a": [
      1
    ],
    "e": "This is a mix shift: the parts stay the same, and their weights change. Always look one level below the total before you explain it. Then ask why the mix changed, because that is the real story.",
    "w": [
      "Both averages are right: 80 x 0.60 + 20 x 0.40, and 50 x 0.60 + 50 x 0.40, each divided by 100.",
      "",
      "Rounding cannot move an average by six cents.",
      "Its price is the same in both months."
    ],
    "s": "https://plato.stanford.edu/entries/paradox-simpson/",
    "from": [
      "bi-ae:ae-case-02"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "ae-case-03",
    "t": "case",
    "topics": [
      "case",
      "metrics"
    ],
    "roles": [
      "bi-ae",
      "analyst"
    ],
    "q": "The app gets a new \"reserve a charger\" button. Which main number says whether it works?",
    "o": [
      "Taps on the button, compared with the week when it was launched",
      "App downloads",
      "Total energy sold",
      "Share of arrivals that start charging within five minutes"
    ],
    "a": [
      3
    ],
    "e": "Tie the main number to the goal: drivers find a free charger. Add two numbers that explain it, such as the share of reservations used. Add one that would show harm, such as minutes a charger sits reserved but empty. incident.io's interview includes a question of this kind: how to measure a new feature. In experiment terms, the main number is the Overall Evaluation Criterion (OEC), and the number that would show harm is a guardrail metric.",
    "w": [
      "People can tap and still find the charger busy.",
      "Many other things move downloads.",
      "It also moves with weather, prices and new stations.",
      ""
    ],
    "s": "https://incident.io/blog/our-data-interview-process",
    "from": [
      "bi-ae:ae-case-03"
    ],
    "imp": {
      "analyst": "less",
      "bi-ae": "more"
    }
  },
  {
    "id": "ae-case-04",
    "t": "case",
    "topics": [
      "case",
      "pipelines",
      "reconcile"
    ],
    "roles": [
      "bi-ae",
      "analyst"
    ],
    "q": "An interviewer says, \"Sessions fell 14% last week. Why?\" What is your first question?",
    "o": [
      "\"Did every station send its data on every day?\"",
      "\"Did a competitor nearby lower its prices during that week?\"",
      "\"Should we offer a discount?\"",
      "\"How large is the marketing budget?\""
    ],
    "a": [
      0
    ],
    "e": "Of these four, only this one checks the number itself. In a real round, first ask what counts as a session and what 14% is compared with. Then rule out a missing feed, which explains many sudden drops. Then split the drop by day, station and type of driver.",
    "w": [
      "",
      "That is a possible cause, but nothing points to it yet.",
      "That is a cure before you know the illness.",
      "It may matter later. It does not tell you what happened."
    ],
    "s": "https://docs.getdbt.com/reference/resource-configs/freshness",
    "from": [
      "bi-ae:ae-case-04"
    ],
    "imp": {
      "bi-ae": "more",
      "analyst": "more"
    }
  },
  {
    "id": "ana-cs-01",
    "t": "case",
    "topics": [
      "case",
      "metrics"
    ],
    "roles": [
      "analyst"
    ],
    "q": "Approvals fell from 1,500 to 1,224 in a week. Which step of the funnel broke?",
    "x": "step              last week   this week\nvisited page         20,000      20,400\nstarted form          6,000       6,120\nsubmitted form        3,000       2,448\napproved              1,500       1,224",
    "o": [
      "Visits, because fewer people came",
      "Form completion: the share of starters who submitted fell from 50% to 40%",
      "Approval: the share of submitted forms that were approved fell",
      "Every step fell by about the same share"
    ],
    "a": [
      1
    ],
    "e": "Divide each step by the step before it. Visit to start: 30% in both weeks. Start to submit: 50%, then 40%. Submit to approval: 50% in both weeks. Overall, approvals per visit fell from 7.5% to 6.0%, and all of that drop sits at the submit step. Next, check the data (did the form's tracking change that week?), then ask what changed on the form.",
    "w": [
      "Visits rose 2%, from 20,000 to 20,400.",
      "",
      "1,224 / 2,448 = 50%, the same as last week's 1,500 / 3,000. Approvals fell only because fewer forms arrived.",
      "Only the submit step changed. The other step rates stayed the same."
    ],
    "s": "https://support.google.com/analytics/answer/9327974",
    "from": [
      "analyst-interview:ana-cs-01"
    ],
    "imp": {
      "analyst": "more"
    }
  },
  {
    "id": "ana-cs-02",
    "t": "case",
    "topics": [
      "case"
    ],
    "roles": [
      "analyst"
    ],
    "q": "Submitted forms fell 20% on Tuesday, all of it in the mobile app, starting the hour a new app version shipped. Web submissions did not change. What do you check first?",
    "o": [
      "Whether a competitor launched a promotion",
      "Whether the new app version still sends the form-submitted event, by comparing the event count with the applications recorded in the back-end database",
      "Whether marketing spend fell that week",
      "Whether the approval model needs to be rebuilt"
    ],
    "a": [
      1
    ],
    "e": "A drop that starts at a release, on one platform only, points first at the data: the app may have stopped sending the event while real applications kept coming. Compare the event count with a second source, such as the applications table. If both fell, the form itself broke in the new version. If only the events fell, fix the tracking and correct the report. Microsoft's experimentation team checks data quality before it reads any result, because tracking gaps and bugs in a new feature are not uncommon.",
    "w": [
      "A competitor would affect web and app alike, and would not start at the hour of a release.",
      "",
      "Marketing spend would not hit one platform at the exact hour of a release.",
      "The approval model acts after a form is submitted. Here the forms themselves are missing."
    ],
    "s": "https://www.microsoft.com/en-us/research/wp-content/uploads/2020/08/2017-08-KDDMetricInterpretationPitfalls.pdf",
    "from": [
      "analyst-interview:ana-cs-02"
    ],
    "imp": {
      "analyst": "more"
    }
  },
  {
    "id": "ana-cs-03",
    "t": "case",
    "topics": [
      "case"
    ],
    "roles": [
      "analyst"
    ],
    "q": "You estimate yearly use of a new card alert. Assume 2,000,000 cardholders, 15% of them turn the alert on, and each user gets 4 alerts a month. What do you answer?",
    "o": [
      "About 1.2 million alerts a year",
      "About 96 million alerts a year",
      "About 14.4 million alerts a year, and the 15% sign-up share is the assumption that moves the answer most, so say how you would check it",
      "About 14.4 million alerts a year, and nothing more, since the number is the answer"
    ],
    "a": [
      2
    ],
    "e": "2,000,000 x 15% = 300,000 users. 300,000 x 4 alerts x 12 months = 14.4 million alerts a year. State each assumption with its number before you multiply, so the interviewer can follow and correct it. Then name the assumption that matters most: at 10% or 20% sign-up, the answer moves by a third either way. Capital One says it is just as interested in how you get to your answer as in the answer.",
    "w": [
      "That is one month: 2,000,000 x 15% x 4 = 1.2 million. Multiply by 12.",
      "That assumes every cardholder turns the alert on.",
      "",
      "The number is right, but the interviewer also wants your reasoning and the weakest assumption."
    ],
    "s": "https://www.capitalonecareers.com/4-tips-to-ace-your-capital-one-case-interview-101-students",
    "from": [
      "analyst-interview:ana-cs-03"
    ],
    "imp": {
      "analyst": "less"
    }
  },
  {
    "id": "ana-cs-04",
    "t": "case",
    "topics": [
      "case"
    ],
    "roles": [
      "analyst"
    ],
    "q": "A new fraud rule would block 1,000 fraudulent orders a month, saving $150,000. It would also block 4,000 good orders, each with $30 of margin. What do you recommend?",
    "o": [
      "Launch it: it stops $150,000 of fraud a month",
      "Reject it: it blocks four times more good orders than fraud",
      "Launch it with the trade-off stated: it saves about $30,000 a month net, and propose sending borderline orders to review instead of blocking them, to win back some good orders",
      "Wait for a rule that blocks no good orders"
    ],
    "a": [
      2
    ],
    "e": "A case answer is a recommendation with reasons. Count both sides in the same unit: fraud saved, $150,000; margin lost, 4,000 x $30 = $120,000; net, $30,000 a month. Then name what the numbers leave out, such as good customers who stop buying after a decline, and a way to soften it, such as a review queue for orders near the cutoff. Capital One says your answer should be a recommendation about what steps the business owner should take, and why.",
    "w": [
      "That ignores the $120,000 of margin lost on good orders each month.",
      "The count is not the decision; the dollars are. The rule still saves about $30,000 a month before any loss of goodwill.",
      "",
      "No rule is perfect. The choice is where to set the trade-off."
    ],
    "s": "https://www.capitalonecareers.com/4-tips-to-ace-your-capital-one-case-interview-101-students",
    "from": [
      "analyst-interview:ana-cs-04"
    ],
    "imp": {
      "analyst": "more"
    }
  },
  {
    "id": "ana-cs-05",
    "t": "case",
    "topics": [
      "case",
      "metrics"
    ],
    "roles": [
      "analyst"
    ],
    "q": "A lender asks for three numbers that show whether its buy now, pay later loans (short installment loans offered at checkout) are healthy. Which set is best?",
    "o": [
      "App downloads, page views and social media followers",
      "Loan volume growth against last year, the share of loans 30 or more days late compared by vintage, and revenue minus losses and funding cost per loan",
      "Total loans ever made, total customers ever and total revenue ever",
      "Number of employees, office space and marketing spend"
    ],
    "a": [
      1
    ],
    "e": "Cover growth, credit quality and profit, each with a clear definition. Growth: volume this period against the same period last year. Quality: delinquency by vintage, meaning loans made in the same month compared at the same age, so a flood of new loans does not dilute the rate. Profit: revenue per loan minus losses and the cost of funding it. The OCC calls vintage tables and charts the most fundamental tools for managing a loan portfolio.",
    "w": [
      "These measure attention, not whether loans are repaid or make money.",
      "",
      "Running totals only go up, so they hide a recent decline.",
      "These are inputs. They do not show results."
    ],
    "s": "https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/credit-card-lending/pub-ch-credit-card.pdf",
    "from": [
      "analyst-interview:ana-cs-05"
    ],
    "imp": {
      "analyst": "less"
    }
  },
  {
    "id": "ana-cs-06",
    "t": "case",
    "topics": [
      "case"
    ],
    "roles": [
      "analyst"
    ],
    "q": "Branch A approved 90 of 100 applications (90%). Branch B approved 100 of 400 (25%). What is the overall approval rate for the two branches together?",
    "o": [
      "57.5%",
      "38%",
      "25%",
      "90%"
    ],
    "a": [
      1
    ],
    "e": "Add the counts first, then divide: (90 + 100) / (100 + 400) = 190 / 500 = 38%. The simple average of the two rates, 57.5%, counts a branch with 100 applications the same as one with 400. A proportion compares a part with the whole it comes from, so the numerator (approvals) must be a subset of the denominator (applications).",
    "w": [
      "That is the average of 90% and 25%. It weights a small branch the same as a large one.",
      "",
      "That is Branch B's rate alone.",
      "That is Branch A's rate alone."
    ],
    "s": "https://archive.cdc.gov/www_cdc_gov/csels/dsepd/ss1978/lesson3/section1.html",
    "from": [
      "analyst-interview:ana-cs-06"
    ],
    "imp": {
      "analyst": "more"
    }
  }
]);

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
      "analyst"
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
    ]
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
    "s": "https://www.capitalonecareers.com/7-tips-to-ace-your-case-interview-101",
    "from": [
      "analyst-prep:cs-02"
    ]
  },
  {
    "id": "cs-03",
    "t": "case",
    "topics": [
      "case"
    ],
    "roles": [
      "analyst"
    ],
    "q": "A client's profit fell 20% this year. Revenue is flat. What is the best next question?",
    "o": [
      "Which costs rose, and were they fixed or variable?",
      "Should the client raise prices?",
      "How large is the client's market?",
      "Should the client cut staff?"
    ],
    "a": [
      0
    ],
    "e": "Profit is revenue minus cost. With revenue flat, the whole fall came from cost, so split cost into its parts and find which one moved. Proposing a fix before you know the cause is the most common case mistake.",
    "w": [
      "",
      "A price change is a solution. Revenue did not fall, so the cause sits in cost.",
      "Market size matters for growth questions. It does not explain a profit fall with flat revenue.",
      "Cutting staff is a solution to a cause you have not found yet."
    ],
    "s": "https://www.capitalonecareers.com/7-tips-to-ace-your-case-interview-101",
    "from": [
      "analyst-prep:cs-03"
    ]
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
    ]
  },
  {
    "id": "cs-05",
    "t": "case",
    "topics": [
      "case"
    ],
    "roles": [
      "analyst"
    ],
    "q": "The approval rate on an application form rose from 20% to 25%. Which statement is exact?",
    "o": [
      "It rose by 5%",
      "It rose by 25 percentage points",
      "It rose by 5 percentage points, which is a 25% relative increase",
      "It rose by 20%"
    ],
    "a": [
      2
    ],
    "e": "The difference between two percentages is measured in percentage points: 25% - 20% = 5 points. The relative change is 5 / 20 = 25%. Saying \"5%\" is ambiguous and is read as wrong in an interview.",
    "w": [
      "\"5%\" usually means a relative change, which would be 20% to 21%.",
      "25% is the relative change, not the point change.",
      "",
      "20% is the starting rate, not the change."
    ],
    "s": "https://www.capitalonecareers.com/en/cracking-the-business-analyst-interview-students-101-cdev",
    "from": [
      "analyst-prep:cs-05"
    ]
  },
  {
    "id": "cs-06",
    "t": "case",
    "topics": [
      "case"
    ],
    "roles": [
      "analyst"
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
    "s": "https://www.capitalonecareers.com/7-tips-to-ace-your-case-interview-101",
    "from": [
      "analyst-prep:cs-06"
    ]
  },
  {
    "id": "cs-07",
    "t": "case",
    "topics": [
      "case"
    ],
    "roles": [
      "analyst"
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
    ]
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
    ]
  }
]);

// Quiz questions, primary topic saas (SaaS and finance metrics). Original practice questions; each one cites its source in s.
// Fields: id, t (primary topic), topics, roles, q, x (exhibit), o (options), a (right option indexes), e (explanation),
// w (why each option is wrong, empty for right ones), s (source), from (origin), imp (importance per role).
window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
    "id": "ae-saas-01",
    "t": "saas",
    "topics": [
      "saas"
    ],
    "roles": [
      "bi-ae"
    ],
    "q": "A customer pays $1,200 in January for a full year. What is their monthly recurring revenue (MRR) in January?",
    "o": [
      "$1,200, because that is the amount they paid in January",
      "$0, because it is a yearly plan",
      "$100, in January and in each of the next 11 months",
      "$1,200 in every month of the year"
    ],
    "a": [
      2
    ],
    "e": "MRR turns every active subscription into its monthly value, so a yearly plan is divided by 12. Taxes and one-time fees stay out.",
    "w": [
      "That is cash received, not the monthly value.",
      "Yearly plans count, once you turn them into a monthly amount.",
      "",
      "That counts the same payment twelve times."
    ],
    "s": "https://docs.stripe.com/billing/subscriptions/analytics",
    "from": [
      "bi-ae:ae-saas-01"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "ae-saas-02",
    "t": "saas",
    "topics": [
      "saas"
    ],
    "roles": [
      "bi-ae"
    ],
    "q": "What is net revenue retention (NRR) for this month?",
    "x": "MRR at the start    100,000\nNew customers        +8,000\nUpgrades             +5,000\nDowngrades           -2,000\nCustomers who left   -6,000\nMRR at the end      105,000",
    "o": [
      "105%, because MRR ended at 105,000",
      "97%",
      "92%",
      "94%"
    ],
    "a": [
      1
    ],
    "e": "(100,000 + 5,000 - 2,000 - 6,000) / 100,000 = 97%. New customers are never part of it. Gross retention leaves out the upgrades as well: 92%.",
    "w": [
      "That includes new customers. NRR covers only the customers you had at the start.",
      "",
      "That is gross retention, which leaves out the upgrades.",
      "That subtracts churn alone, and forgets the upgrades and downgrades."
    ],
    "s": "https://stripe.com/resources/more/net-revenue-retention",
    "from": [
      "bi-ae:ae-saas-02"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "ae-saas-03",
    "t": "saas",
    "topics": [
      "saas"
    ],
    "roles": [
      "bi-ae"
    ],
    "q": "MRR grew 5% this month, and net revenue retention was 97%. What does that tell you?",
    "o": [
      "One of the two numbers must be wrong",
      "Existing customers grew, and new customers shrank the total",
      "Prices went up by 5%",
      "New customers are hiding a loss among existing ones"
    ],
    "a": [
      3
    ],
    "e": "Existing customers now pay 3% less than a month ago. Total MRR still grew, because new sales more than made up for it. Ask what those new customers cost to win, and which kind of customer is leaving.",
    "w": [
      "They measure different things, so both can be right.",
      "It is the other way around. 97% means existing customers now pay less.",
      "A price rise would push net retention up, not below 100%.",
      ""
    ],
    "s": "https://stripe.com/resources/more/net-revenue-retention",
    "from": [
      "bi-ae:ae-saas-03"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "ae-saas-04",
    "t": "saas",
    "topics": [
      "saas"
    ],
    "roles": [
      "bi-ae"
    ],
    "q": "Which of these can never be above 100%?",
    "o": [
      "Gross revenue retention",
      "Net revenue retention",
      "MRR growth",
      "Share of the sales target reached"
    ],
    "a": [
      0
    ],
    "e": "Gross retention only takes away: downgrades and customers who left. The best it can do is keep everything, which is 100%. Net retention also adds upgrades.",
    "w": [
      "",
      "Upgrades can push it above 100%.",
      "A young company can more than double in a year.",
      "A team can beat its target."
    ],
    "s": "https://stripe.com/resources/more/net-revenue-retention",
    "from": [
      "bi-ae:ae-saas-04"
    ],
    "imp": {
      "bi-ae": "less"
    }
  },
  {
    "id": "ae-saas-05",
    "t": "saas",
    "topics": [
      "saas"
    ],
    "roles": [
      "bi-ae"
    ],
    "q": "A one-year contract for $12,000 is signed in March. Service starts in April, and the first quarter is invoiced on April 1. What is April's earned revenue?",
    "o": [
      "$12,000",
      "$3,000",
      "$1,000",
      "$0, until the customer pays"
    ],
    "a": [
      2
    ],
    "e": "Bookings are what was signed, billings what was invoiced, and revenue what was earned by delivering the service: $12,000 / 12 = $1,000. All three are right, and people often argue because each has a different one in mind.",
    "w": [
      "That is the booking, counted when the contract was signed in March.",
      "That is the invoice for the first quarter, also called billings.",
      "",
      "That is cash accounting. Earned revenue does not wait for the money."
    ],
    "s": "https://stripe.com/resources/more/bookings-vs-arr-explained-what-each-is-and-how-businesses-should-use-both",
    "from": [
      "bi-ae:ae-saas-05"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "ae-saas-06",
    "t": "saas",
    "topics": [
      "saas"
    ],
    "roles": [
      "bi-ae"
    ],
    "q": "December MRR is $100,000. What is annual recurring revenue (ARR) at the end of December?",
    "o": [
      "The sum of MRR from January to December",
      "$1.2 million",
      "Last year's total revenue",
      "It cannot be known without next year's renewals"
    ],
    "a": [
      1
    ],
    "e": "ARR is usually MRR times 12: today's monthly rate, shown as a yearly figure. Some companies count only yearly contracts, so ask which rule yours uses.",
    "w": [
      "MRR is a level, like a bank balance. Adding 12 months of it counts the same customers again and again.",
      "",
      "ARR looks at the current rate, not at the past year.",
      "ARR does not wait for renewals. It annualizes the subscriptions active today and assumes they carry on."
    ],
    "s": "https://stripe.com/resources/more/what-is-arr-and-how-do-you-calculate-it",
    "from": [
      "bi-ae:ae-saas-06"
    ],
    "imp": {
      "bi-ae": "less"
    }
  },
  {
    "id": "ae-saas-07",
    "t": "saas",
    "topics": [
      "saas"
    ],
    "roles": [
      "bi-ae"
    ],
    "q": "A slide says, \"Churn was 5%.\" What do you ask first?",
    "o": [
      "Which tool calculated it?",
      "Was the target for this quarter higher or lower than that?",
      "Can we see it as a line chart?",
      "Customers or revenue, and per month or per year?"
    ],
    "a": [
      3
    ],
    "e": "Losing 10 of 200 small customers is 5% of customers, but it may be 1% of revenue. And 5% a month is far worse than 5% a year: after 12 months, only about 54% of the customers are left.",
    "w": [
      "Two tools can follow the same rule, or different ones. Ask about the rule.",
      "A target helps once you know what was measured.",
      "The chart comes after the meaning.",
      ""
    ],
    "s": "https://docs.stripe.com/billing/subscriptions/analytics",
    "from": [
      "bi-ae:ae-saas-07"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "ae-saas-08",
    "t": "saas",
    "topics": [
      "saas"
    ],
    "roles": [
      "bi-ae"
    ],
    "q": "A customer canceled in June and subscribed again in September. How do you label September's change in MRR?",
    "o": [
      "Returning, also called reactivation",
      "New, because they had no subscription in August",
      "Expansion, because MRR went up",
      "No change, because they were a customer already"
    ],
    "a": [
      0
    ],
    "e": "Stripe splits MRR growth into new, reactivation, expansion, contraction and churn, plus an adjustment for exchange rates. To tell new from returning, your query has to look at all earlier months, not only the one before.",
    "w": [
      "",
      "They paid you before. Counting them as new makes sales look better than they are.",
      "Expansion is an existing customer who now pays more.",
      "Their MRR went from zero to something."
    ],
    "s": "https://docs.stripe.com/billing/subscriptions/analytics",
    "from": [
      "bi-ae:ae-saas-08"
    ],
    "imp": {
      "bi-ae": "less"
    }
  }
]);

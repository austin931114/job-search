// Term cards, primary topic saas (SaaS and finance metrics). Definitions in our own words. Fields: see data/t/dbt.js.
window.GLOSSARY = (window.GLOSSARY || []).concat([
  {
    "id": "mrr",
    "term": "MRR and ARR",
    "full": "Monthly and annual recurring revenue",
    "topic": "saas",
    "match": [
      "MRR",
      "monthly recurring revenue",
      "ARR",
      "annual recurring revenue"
    ],
    "short": "What all active subscriptions are worth per month, right now. ARR is the same thing for a year, usually MRR x 12.",
    "more": "A yearly plan is divided by 12. Taxes, one-time fees and free plans stay out. It is a level, like a bank balance, so never add up twelve months of it.",
    "ex": "$1,200 paid in January for a year is $100 of MRR in each of the 12 months.",
    "vs": "Cash is what arrived this month. MRR is what customers are signed up to pay.",
    "test": "Agree on discounts, late payers and usage fees before you build it.",
    "see": [
      "expansion-mrr",
      "churn",
      "nrr",
      "grr"
    ],
    "topics": [
      "saas"
    ],
    "roles": [
      "bi-ae"
    ],
    "from": [
      "bi-ae:t-mrr"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "expansion-mrr",
    "term": "Expansion",
    "full": "",
    "topic": "saas",
    "match": [
      "expansion"
    ],
    "local": true,
    "short": "Extra MRR from customers you already have, such as upgrades or more seats.",
    "more": "The five movements are new, returning, expansion, contraction and churn. Together they must equal the change in MRR, apart from exchange rates if you bill in several currencies.",
    "ex": "A customer goes from $100 to $150 a month: $50 of expansion.",
    "vs": "A returning customer is not expansion. They had dropped to zero.",
    "test": "Test that the five movements add up to the difference between the two months.",
    "see": [
      "mrr",
      "contraction",
      "nrr"
    ],
    "topics": [
      "saas"
    ],
    "roles": [
      "bi-ae"
    ],
    "from": [
      "bi-ae:t-expansion-mrr"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "cac",
    "term": "CAC",
    "full": "Customer acquisition cost",
    "topic": "saas",
    "match": [
      "CAC",
      "customer acquisition cost"
    ],
    "short": "What it costs to win one new customer.",
    "more": "Usually sales and marketing costs divided by new customers in the same period. Ask which costs are in.",
    "ex": "$50,000 of sales and marketing for 100 new customers is $500 each.",
    "vs": "Lifetime value is what a customer brings in. Compare the two.",
    "test": "Ask how many months of margin pay it back.",
    "see": [
      "customer-ltv",
      "unit-economics"
    ],
    "topics": [
      "saas"
    ],
    "roles": [
      "bi-ae"
    ],
    "from": [
      "bi-ae:t-cac"
    ],
    "imp": {
      "bi-ae": "less"
    }
  },
  {
    "id": "customer-ltv",
    "term": "Lifetime value",
    "full": "Customer lifetime value, also written LTV",
    "topic": "saas",
    "match": [
      "customer lifetime value",
      "lifetime value"
    ],
    "short": "A rough estimate of what a customer is worth over the whole time they stay.",
    "more": "Stripe divides average revenue per customer by the churn rate. A small error in churn moves the result a lot. With the margin in place of the revenue, the number is lower and closer to profit.",
    "ex": "$500 a month at 10% monthly churn is $5,000. At 5% churn it is $10,000.",
    "vs": "In lending, LTV means loan-to-value. Say which one you mean.",
    "test": "Give the assumption that matters most: churn.",
    "see": [
      "cac",
      "churn"
    ],
    "topics": [
      "saas"
    ],
    "roles": [
      "bi-ae"
    ],
    "from": [
      "bi-ae:t-customer-ltv"
    ],
    "imp": {
      "bi-ae": "less"
    }
  },
  {
    "id": "bookings-billings-revenue",
    "term": "Bookings, billings and revenue",
    "full": "",
    "topic": "saas",
    "match": [
      "bookings",
      "billings"
    ],
    "local": true,
    "short": "What customers signed, what you invoiced, and what you earned by delivering.",
    "more": "All three can be right in the same month and still differ.",
    "ex": "A $12,000 yearly contract is signed in March and starts in April: bookings $12,000 in March, a $3,000 invoice in April, and $1,000 of revenue in April.",
    "vs": "Cash is a fourth number: what customers paid.",
    "test": "When two teams argue about \"sales\", ask which of the three each one means.",
    "see": [
      "deferred-revenue",
      "mrr"
    ],
    "topics": [
      "saas"
    ],
    "roles": [
      "bi-ae"
    ],
    "from": [
      "bi-ae:t-bookings-billings-revenue"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "deferred-revenue",
    "term": "Deferred revenue",
    "full": "",
    "topic": "saas",
    "match": [
      "deferred revenue"
    ],
    "short": "Money you have been paid for service you still owe.",
    "more": "It becomes revenue month by month, as you deliver.",
    "ex": "$1,200 is paid in January for the year. After January, $100 is revenue and $1,100 is deferred.",
    "vs": "It is a debt to the customer, not a profit.",
    "test": "It explains why cash can go up while revenue stays flat.",
    "see": [
      "bookings-billings-revenue"
    ],
    "topics": [
      "saas"
    ],
    "roles": [
      "bi-ae"
    ],
    "from": [
      "bi-ae:t-deferred-revenue"
    ],
    "imp": {
      "bi-ae": "less"
    }
  },
  {
    "id": "customer-cohort",
    "term": "Cohort",
    "full": "",
    "topic": "saas",
    "match": [
      "cohort",
      "cohorts"
    ],
    "short": "A group of customers who started in the same period.",
    "more": "New customers often leave faster than old ones, so one churn rate for everyone hides the change.",
    "ex": "Of the customers who joined in January, 82% are still here in June.",
    "vs": "A segment groups people by what they are like. A cohort groups them by when they started.",
    "test": "If churn changed, check whether the mix of new and old customers changed.",
    "see": [
      "churn",
      "mix-shift"
    ],
    "topics": [
      "saas",
      "case"
    ],
    "roles": [
      "bi-ae",
      "analyst"
    ],
    "from": [
      "bi-ae:t-customer-cohort"
    ],
    "imp": {
      "bi-ae": "less",
      "analyst": "less"
    }
  },
  {
    "id": "general-ledger",
    "term": "General ledger",
    "full": "Often written GL",
    "topic": "saas",
    "match": [
      "general ledger",
      "the ledger"
    ],
    "short": "The accounting system's full record of every entry.",
    "more": "Each entry belongs to an account, such as sales, tax or freight. Reports add up accounts.",
    "ex": "To compare a dashboard with finance, ask which accounts roll up to \"revenue\".",
    "vs": "An orders table says what customers bought. The ledger says what the company booked.",
    "test": "It is usually the system of record for money.",
    "see": [
      "system-of-record",
      "period-close"
    ],
    "topics": [
      "saas",
      "reconcile"
    ],
    "roles": [
      "bi-ae"
    ],
    "from": [
      "bi-ae:t-general-ledger"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "period-close",
    "term": "Period close",
    "full": "",
    "topic": "saas",
    "match": [
      "period close",
      "month-end close",
      "closed month"
    ],
    "short": "The point after which finance stops changing a month's numbers.",
    "more": "Late invoices and corrections go in before the close, or into a later month.",
    "ex": "October closes on the fifth working day of November.",
    "vs": "A table that recalculates history every night never closes. Keep a copy of what was reported.",
    "test": "When you compare with finance, pick a month that is closed.",
    "see": [
      "general-ledger",
      "as-reported-restated"
    ],
    "topics": [
      "saas",
      "reconcile"
    ],
    "roles": [
      "bi-ae"
    ],
    "from": [
      "bi-ae:t-period-close"
    ],
    "imp": {
      "bi-ae": "less"
    }
  }
]);

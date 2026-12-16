// Scenario items for the analyst track. Original work samples, not any employer's questions.
// Types: sql (write a query; model query and result shown), case (numbered steps checked one by one),
// mc (read a table or chart, one best answer), rank (put steps in order), judge (most and least effective),
// write (a short written summary with checks and a model answer).
// Each SQL model query was run on the sample rows in SQLite 3.54 on 2026-12-16, and `result` is its output.
window.SCEN = [

/* ---------- sql ---------- */
{ id: 'q01', type: 'sql', topic: 'sql', level: 'Easy', who: 'All roles', title: 'Revenue by region, first quarter',
  scenario: 'Write a query that returns each region\'s total revenue for orders placed from 2026-01-01 through 2026-03-31, keeps only regions with more than 400 in revenue, and lists the highest first. Columns: `region`, `revenue`.',
  exhibit: 'orders\norder_id | customer_id | region | order_date | amount\n1 | 101 | East | 2026-01-05 | 300\n2 | 102 | West | 2026-01-09 | 150\n3 | 101 | East | 2026-02-11 | 250\n4 | 103 | South | 2026-02-14 | 90\n5 | 104 | West | 2026-03-02 | 420\n6 | 102 | West | 2026-03-20 | 60\n7 | 105 | East | 2026-04-01 | 500\n8 | 103 | South | 2026-03-28 | 300\n9 | 106 | North | 2026-03-30 | 80',
  hint: 'Filter rows by date first, then group, then filter the groups.',
  checks: [
    { label: 'Groups by region (`GROUP BY region`)', re: 'group\\s+by\\s+\\w*\\.?region' },
    { label: 'Sums the amount', re: 'sum\\s*\\(\\s*\\w*\\.?amount\\s*\\)' },
    { label: 'Filters the date range in WHERE', re: 'where[\\s\\S]*order_date' },
    { label: 'Filters the totals with HAVING', re: 'having\\s+sum' },
    { label: 'Sorts highest first (`ORDER BY ... DESC`)', re: 'order\\s+by[\\s\\S]*desc' }
  ],
  model: "SELECT region, SUM(amount) AS revenue\nFROM orders\nWHERE order_date >= '2026-01-01'\n  AND order_date <  '2026-04-01'\nGROUP BY region\nHAVING SUM(amount) > 400\nORDER BY revenue DESC;",
  result: 'region | revenue\nWest | 630\nEast | 550',
  e: 'Order 7 is dated 2026-04-01, so it falls outside the quarter and East totals 550, not 1,050. South totals 390 and North 80, so HAVING drops both. A half-open range, `>= start AND < next start`, also works on timestamp columns, where `<= \'2026-03-31\'` would drop orders placed later on March 31.',
  rubric: ['Did you write the date filter in WHERE, not HAVING?', 'Does your date range include March 31 and exclude April 1?', 'Would your query still work if `order_date` were a timestamp?'],
  src: 'https://www.postgresql.org/docs/current/tutorial-agg.html' },

{ id: 'q02', type: 'sql', topic: 'sql', level: 'Easy', who: 'All roles', title: 'Customers who never ordered',
  scenario: 'Marketing wants every customer who has never placed an order. Return `customer_id` and `name`, sorted by `customer_id`. Use the `orders` table from the exhibit and this `customers` table.',
  exhibit: 'customers\ncustomer_id | name | signup_date\n101 | Ada | 2025-11-02\n102 | Bo | 2025-12-15\n103 | Cy | 2026-01-20\n104 | Di | 2026-02-01\n105 | Ed | 2026-03-03\n106 | Fe | 2026-03-10\n107 | Gu | 2026-03-12\n108 | Hal | 2026-03-15\n\norders (customer_id column only)\ncustomer_id\n101\n102\n101\n103\n104\n102\n105\n103\n106',
  hint: 'Keep every customer with a LEFT JOIN, then keep the rows where no order matched. NOT EXISTS also works.',
  checks: [
    { label: 'Uses a LEFT JOIN, NOT EXISTS, or NOT IN', re: '(left\\s+(outer\\s+)?join|not\\s+exists|not\\s+in)' },
    { label: 'Tests for no match with IS NULL, or uses NOT EXISTS', re: '(is\\s+null|not\\s+exists)' },
    { label: 'Does not compare with `= NULL`', not: '=\\s*null' },
    { label: 'Sorts by customer_id', re: 'order\\s+by\\s+\\w*\\.?customer_id' }
  ],
  model: "SELECT c.customer_id, c.name\nFROM customers c\nLEFT JOIN orders o ON o.customer_id = c.customer_id\nWHERE o.order_id IS NULL\nORDER BY c.customer_id;\n\n-- Same result:\n-- SELECT customer_id, name FROM customers c\n-- WHERE NOT EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.customer_id)\n-- ORDER BY customer_id;",
  result: 'customer_id | name\n107 | Gu\n108 | Hal',
  e: 'The LEFT JOIN keeps Gu and Hal with NULL in every orders column, and `IS NULL` keeps exactly those rows. Test a column that is never NULL in a real order, such as the key. NOT IN is risky: if `orders.customer_id` ever holds a NULL, NOT IN returns no rows at all.',
  rubric: ['Does your query return exactly 107 and 108?', 'If you used NOT IN, what happens when orders.customer_id contains a NULL?'],
  src: 'https://www.postgresql.org/docs/current/functions-subquery.html' },

{ id: 'q03', type: 'sql', topic: 'credit', level: 'Medium', who: 'Freddie Mac', title: 'Latest status of each loan',
  scenario: 'A monthly snapshot table has one row per loan per month-end. Return each loan\'s most recent row: `loan_id`, `as_of`, `status`, `upb`, sorted by `loan_id`.',
  exhibit: 'loan_status\nloan_id | as_of | status | upb\nL1 | 2026-01-31 | current | 200000\nL1 | 2026-02-28 | 30-59 | 199500\nL1 | 2026-03-31 | current | 199000\nL2 | 2026-01-31 | current | 150000\nL2 | 2026-02-28 | current | 149600\nL3 | 2026-02-28 | 60-89 | 310000\nL3 | 2026-03-31 | 90+ | 310000',
  hint: 'Number the rows of each loan from newest to oldest, then keep row 1. A window function cannot go in WHERE, so compute it in a CTE.',
  checks: [
    { label: 'Uses ROW_NUMBER (or RANK) with OVER', re: '(row_number|rank)\\s*\\(\\s*\\)\\s*over' },
    { label: 'Partitions by loan_id', re: 'partition\\s+by\\s+\\w*\\.?loan_id' },
    { label: 'Orders by as_of descending inside the window', re: 'order\\s+by\\s+\\w*\\.?as_of\\s+desc' },
    { label: 'Filters on the row number in an outer query', re: '(with\\s+\\w+\\s+as|from\\s*\\()[\\s\\S]*=\\s*1' }
  ],
  model: "WITH ranked AS (\n  SELECT loan_id, as_of, status, upb,\n         ROW_NUMBER() OVER (PARTITION BY loan_id ORDER BY as_of DESC) AS rn\n  FROM loan_status\n)\nSELECT loan_id, as_of, status, upb\nFROM ranked\nWHERE rn = 1\nORDER BY loan_id;",
  result: 'loan_id | as_of | status | upb\nL1 | 2026-03-31 | current | 199000\nL2 | 2026-02-28 | current | 149600\nL3 | 2026-03-31 | 90+ | 310000',
  e: 'L2 has no March row, so its latest row is February. A `MAX(as_of)` by loan gives the dates but not the other columns; you would have to join back. ROW_NUMBER keeps whole rows in one pass. L1 was 30 to 59 days late in February and cured in March, a pattern credit reporting tracks as a cure.',
  rubric: ['Does L2 come back with its February row?', 'Why would `WHERE ROW_NUMBER() OVER (...) = 1` fail?', 'If two rows had the same as_of, which would ROW_NUMBER keep, and is that acceptable?'],
  src: 'https://www.postgresql.org/docs/current/tutorial-window.html' },

{ id: 'q04', type: 'sql', topic: 'sql', level: 'Medium', who: 'All roles', title: 'Month-over-month growth',
  scenario: 'Return each month with its revenue, the previous month\'s revenue, and the percent change rounded to one decimal place. Columns: `month`, `revenue`, `prev_revenue`, `pct_change`.',
  exhibit: 'monthly_sales\nmonth | revenue\n2026-01 | 120000\n2026-02 | 132000\n2026-03 | 125400\n2026-04 | 150480',
  hint: 'LAG gives the value from the row before. Multiply by 100.0, not 100, so integer columns do not truncate.',
  checks: [
    { label: 'Uses LAG over the month order', re: 'lag\\s*\\([\\s\\S]*\\)\\s*over\\s*\\(\\s*order\\s+by\\s+\\w*\\.?month' },
    { label: 'Divides by the previous month, not the current one', re: '/\\s*(nullif\\s*\\(\\s*)?(lag|prev)' },
    { label: 'Avoids integer division (100.0, numeric, or a cast)', re: '(100\\.0|::numeric|cast\\s*\\(|\\* *1\\.0)' },
    { label: 'Rounds to one decimal', re: 'round\\s*\\([\\s\\S]*,\\s*1\\s*\\)' }
  ],
  model: "SELECT month, revenue,\n       LAG(revenue) OVER (ORDER BY month) AS prev_revenue,\n       ROUND(100.0 * (revenue - LAG(revenue) OVER (ORDER BY month))\n             / LAG(revenue) OVER (ORDER BY month), 1) AS pct_change\nFROM monthly_sales\nORDER BY month;",
  result: 'month | revenue | prev_revenue | pct_change\n2026-01 | 120000 | (null) | (null)\n2026-02 | 132000 | 120000 | 10.0\n2026-03 | 125400 | 132000 | -5.0\n2026-04 | 150480 | 125400 | 20.0',
  e: 'January has no earlier month, so LAG returns NULL and the change is NULL, which is correct: do not show 0%. The base of a percent change is the earlier value. In PostgreSQL, ROUND with a digits argument needs a numeric value, which `100.0 *` gives. A named window (`WINDOW w AS (ORDER BY month)`) avoids writing the OVER clause three times.',
  rubric: ['Is January\'s change NULL rather than 0?', 'Is March\'s change negative?', 'Would your query break if a month had 0 revenue? How would NULLIF fix it?'],
  src: 'https://www.postgresql.org/docs/current/functions-window.html' },

{ id: 'q05', type: 'sql', topic: 'salesops', level: 'Medium', who: 'Cisco', title: 'Top two reps in each region',
  scenario: 'Return the top 2 bookings ranks in each region. Reps who tie share a rank and both appear. Columns: `region`, `rep`, `bookings`, `rnk`, sorted by region, then rank, then rep.',
  exhibit: 'rep_sales\nrep | region | bookings\nAnn | East | 540\nRaj | East | 610\nLee | East | 610\nMoe | East | 300\nKim | West | 720\nSam | West | 480\nTia | West | 455',
  hint: 'Choose the ranking function by how it treats ties: ROW_NUMBER never ties, RANK leaves gaps, DENSE_RANK does not.',
  checks: [
    { label: 'Uses DENSE_RANK', re: 'dense_rank\\s*\\(\\s*\\)' },
    { label: 'Partitions by region', re: 'partition\\s+by\\s+\\w*\\.?region' },
    { label: 'Orders bookings descending in the window', re: 'order\\s+by\\s+\\w*\\.?bookings\\s+desc' },
    { label: 'Filters rank <= 2 outside the window query', re: '<=\\s*2' }
  ],
  model: "WITH r AS (\n  SELECT rep, region, bookings,\n         DENSE_RANK() OVER (PARTITION BY region ORDER BY bookings DESC) AS rnk\n  FROM rep_sales\n)\nSELECT region, rep, bookings, rnk\nFROM r\nWHERE rnk <= 2\nORDER BY region, rnk, rep;",
  result: 'region | rep | bookings | rnk\nEast | Lee | 610 | 1\nEast | Raj | 610 | 1\nEast | Ann | 540 | 2\nWest | Kim | 720 | 1\nWest | Sam | 480 | 2',
  e: 'Lee and Raj tie at 610, so DENSE_RANK gives both 1 and Ann 2. With RANK, Ann would get 3 and drop out. With ROW_NUMBER, one of Lee or Raj would be cut at random. Ask the interviewer how to treat ties before you choose; that question itself is part of a good answer.',
  rubric: ['Does Ann appear?', 'Which function would you use if the business wanted exactly 2 people per region?'],
  src: 'https://www.postgresql.org/docs/current/functions-window.html' },

{ id: 'q06', type: 'sql', topic: 'credit', level: 'Hard', who: 'Freddie Mac', title: 'Roll rate from current to 30 days late',
  scenario: 'Of the loans that were current in January 2026, what share were 30 days delinquent in February 2026? Return `current_in_jan`, `rolled_to_30`, and `roll_rate_pct` rounded to one decimal. Count only loans that have a February row.',
  exhibit: 'loan_month\nloan_id | month | dq\nA | 2026-01 | current\nA | 2026-02 | current\nB | 2026-01 | current\nB | 2026-02 | 30\nC | 2026-01 | current\nC | 2026-02 | current\nD | 2026-01 | 30\nD | 2026-02 | 60\nE | 2026-01 | current\nE | 2026-02 | 30\nF | 2026-01 | current',
  hint: 'Join the table to itself: one copy for January, one for February, matched on loan_id. Then count with a CASE inside SUM.',
  checks: [
    { label: 'Joins the table to itself on loan_id', re: 'join\\s+loan_month[\\s\\S]*loan_id\\s*=\\s*\\w+\\.loan_id' },
    { label: 'Keeps January loans that were current', re: "'current'" },
    { label: 'Counts February 30-day rows with CASE or FILTER', re: '(case\\s+when|filter\\s*\\(\\s*where)' },
    { label: 'Avoids integer division', re: '(100\\.0|::numeric|cast\\s*\\(|\\* *1\\.0)' }
  ],
  model: "SELECT COUNT(*) AS current_in_jan,\n       SUM(CASE WHEN f.dq = '30' THEN 1 ELSE 0 END) AS rolled_to_30,\n       ROUND(100.0 * SUM(CASE WHEN f.dq = '30' THEN 1 ELSE 0 END) / COUNT(*), 1) AS roll_rate_pct\nFROM loan_month j\nJOIN loan_month f\n  ON f.loan_id = j.loan_id AND f.month = '2026-02'\nWHERE j.month = '2026-01'\n  AND j.dq = 'current';",
  result: 'current_in_jan | rolled_to_30 | roll_rate_pct\n4 | 2 | 50.0',
  e: 'Five loans were current in January (A, B, C, E, F), but F has no February row, perhaps because it paid off, so the inner join drops it and the base is 4. B and E rolled to 30 days: 2 of 4 is 50.0%. D was already late, so it is not in the base. Say out loud how you treat loans that leave the data; a LEFT JOIN would keep F and change the rate to 40.0%.',
  rubric: ['Did you exclude D, which was not current in January?', 'Can you explain why F changes the answer, and which choice you made?', 'How would the query change to show the roll rate for every month pair?'],
  src: 'https://www.postgresql.org/docs/current/tutorial-join.html' },

/* ---------- case ---------- */
{ id: 'c01', type: 'case', topic: 'case', who: 'Capital One', title: 'Should the bank launch a cash-back card?',
  scenario: 'A bank is deciding whether to launch a no-annual-fee card with 1.5% cash back on all purchases. Its research says an average account will spend $12,000 a year. The bank earns 2.0% interchange on purchases. Acquiring each account costs $150 in marketing. Ignore interest income, credit losses, and the time value of money for now.',
  steps: [
    { q: 'Interchange income per account per year', pre: '$', a: 240, how: '2.0% x $12,000 = $240.' },
    { q: 'Cash-back cost per account per year', pre: '$', a: 180, how: '1.5% x $12,000 = $180.' },
    { q: 'Net from spend per account per year', pre: '$', a: 60, how: '$240 - $180 = $60.' },
    { q: 'Years to recover the $150 acquisition cost', unit: 'years', a: 2.5, tol: 0.01, how: '$150 / $60 = 2.5 years, if the account stays open and keeps spending.' },
    { q: 'If 20% of new accounts stop using the card in year 1, does the spend economics still look attractive on its own?', options: ['Yes, nothing changes', 'Weaker: the payback stretches and spend alone may not justify the card, so interest income and losses decide it', 'It cannot be judged'], a: 1, how: 'Inactive accounts earn nothing, so the $150 is spread over fewer earning accounts. The margin from spend is thin, so the decision turns on revolving balances, losses, and retention.' }
  ],
  model: 'Recommendation: launch only if the card also earns interest income from revolving balances, because purchase economics alone are thin.\n\nNumbers: each account earns $240 interchange and pays $180 cash back, so it nets $60 a year from spend. At $150 to acquire, payback takes 2.5 years with no attrition and longer with it.\n\nRisks: attrition, rewards that cost more if spend shifts to higher-reward categories, and credit losses on balances.\n\nNext step: add revolving balance, APR, and loss assumptions by segment, and test the plan on a small pilot before a full launch.',
  rubric: ['Did you state the recommendation in the first sentence?', 'Did you say every number with its unit as you went?', 'Did you name the assumption that matters most and how to test it?'],
  src: 'https://www.capitalonecareers.com/7-tips-to-ace-your-case-interview-101' },

{ id: 'c02', type: 'case', topic: 'payments', who: 'Capital One', title: 'A network fee cut for a large merchant',
  scenario: 'A large merchant runs $50 million a month through your card network at a network fee of 0.13%. It asks for 0.10% and says it will steer more customers to your network. Find how much volume the merchant would need to bring for the network to earn the same fee revenue.',
  steps: [
    { q: 'Current monthly network fee revenue', pre: '$', a: 65000, how: '0.13% x $50,000,000 = $65,000.' },
    { q: 'Revenue at 0.10% on today\'s volume', pre: '$', a: 50000, how: '0.10% x $50,000,000 = $50,000, a $15,000 drop.' },
    { q: 'Monthly volume needed at 0.10% to earn $65,000', pre: '$', a: 65000000, how: '$65,000 / 0.0010 = $65,000,000.' },
    { q: 'Volume growth needed', unit: '%', a: 30, tol: 0.1, how: '($65M - $50M) / $50M = 30%.' }
  ],
  model: 'Recommendation: offer the lower fee only with a volume commitment of at least 30%, or step the rate down as volume rises.\n\nNumbers: today the merchant pays $65,000 a month. At 0.10% the same volume pays $50,000. To earn $65,000 at 0.10%, volume must reach $65 million, 30% more than today.\n\nRisks: other merchants asking for the same rate, and volume that only moves from other cards on our own network.\n\nNext step: ask what share of the merchant\'s card volume runs on our network now, to see whether 30% growth is possible.',
  rubric: ['Did you turn the 0.03-point cut into dollars?', 'Did you ask whether new volume is truly new or moved from our own cards?'],
  src: 'https://www.capitalonecareers.com/en/cracking-the-business-analyst-interview-students-101-cdev' },

{ id: 'c03', type: 'case', topic: 'credit', who: 'Freddie Mac', title: 'Is mortgage insurance on a pool worth it?',
  scenario: 'A pool has 1,000 loans with an average balance of $300,000. The expected default rate over the pool\'s life is 1.5%. Without insurance, loss severity on a default is 25%. Insurance would cut severity to 15% and costs $400,000 in total premiums.',
  steps: [
    { q: 'Pool balance', pre: '$', a: 300000000, how: '1,000 x $300,000 = $300,000,000.' },
    { q: 'Expected loss without insurance', pre: '$', a: 1125000, how: '$300M x 1.5% x 25% = $1,125,000.' },
    { q: 'Expected loss with insurance', pre: '$', a: 675000, how: '$300M x 1.5% x 15% = $675,000.' },
    { q: 'Net benefit of buying the insurance', pre: '$', a: 50000, how: 'Loss saved $450,000 minus $400,000 premiums = $50,000.' },
    { q: 'If the default rate is 1.0% instead, is the insurance still worth it?', options: ['Yes, it saves more', 'No: the saving falls to $300,000, below the $400,000 premium', 'The default rate does not matter'], a: 1, how: '$300M x 1.0% x (25% - 15%) = $300,000 saved, which is less than $400,000.' }
  ],
  model: 'Recommendation: the insurance is barely worth it at a 1.5% default rate and not worth it below about 1.33%, so the decision depends on how confident we are in the default estimate.\n\nNumbers: expected loss falls from $1,125,000 to $675,000, a $450,000 saving against $400,000 of premiums, so the net benefit is $50,000.\n\nBreak-even: the saving equals the premium when $300M x PD x 10% = $400,000, so PD = 1.33%.\n\nNext step: stress the default rate, for example in a downturn scenario, where insurance pays off most.',
  rubric: ['Did you find the break-even default rate?', 'Did you mention that insurance pays most in a stress scenario?'],
  src: 'https://capitalmarkets.freddiemac.com/crt/docs/pdfs/single-family-crt-handbook.pdf' },

{ id: 'c04', type: 'case', topic: 'salesops', who: 'Cisco', title: 'How much pipeline does each rep need?',
  scenario: 'A region must book $12,000,000 next year with 8 reps. Two are new and expected to produce half of a fully ramped rep. Win rate on qualified pipeline is 25%, and the average deal is $100,000.',
  steps: [
    { q: 'Number of fully ramped rep equivalents', unit: 'reps', a: 7, tol: 0, how: '6 ramped reps + 2 x 0.5 = 7 equivalents.' },
    { q: 'Quota for a fully ramped rep', pre: '$', a: 1714286, tol: 1000, how: '$12,000,000 / 7 = $1,714,286. Each new rep gets half: about $857,143.' },
    { q: 'Qualified pipeline a ramped rep needs during the year', pre: '$', a: 6857143, tol: 5000, how: 'Quota / win rate = $1,714,286 / 0.25 = $6,857,143, which is 4x coverage.' },
    { q: 'Number of $100,000 deals in that pipeline (round up)', unit: 'deals', a: 69, tol: 0, how: '$6,857,143 / $100,000 = 68.6, so 69 deals.' }
  ],
  model: 'Answer: each ramped rep needs a quota of about $1.71 million and about $6.9 million of qualified pipeline, roughly 69 deals of $100,000, over the year.\n\nMethod: count capacity in ramped equivalents (6 + 2 x 0.5 = 7), divide the target, then divide quota by the 25% win rate to get pipeline.\n\nCheck: if the region\'s pipeline today is far below 4x the remaining target, the plan needs more leads or a lower target.\n\nRisks: the 25% win rate and the ramp assumption. Recheck them against last year\'s actuals.',
  rubric: ['Did you adjust for the new reps before dividing?', 'Did you explain where the 4x coverage comes from?'],
  src: 'https://trailhead.salesforce.com/content/learn/modules/sales-forecasting/configure-sales-forecasting-in-salesforce' },

/* ---------- mc: read the data ---------- */
{ id: 'm01', type: 'mc', topic: 'credit', who: 'Freddie Mac', title: 'Two loan vintages',
  scenario: 'The chart shows the share of loans 60 or more days delinquent by months since origination, for loans made in 2024 and in 2025. What is the best reading?',
  chart: { kind: 'line', title: '60+ day delinquency by months since origination', x: ['3', '6', '9', '12', '15', '18'], suffix: '%', zero: true,
    series: [ { name: '2024 vintage', values: [0.10, 0.25, 0.40, 0.55, 0.65, 0.72] }, { name: '2025 vintage', values: [0.12, 0.34, 0.58, 0.81, null, null] } ] },
  options: [
    { t: 'The 2025 vintage is performing worse at the same age, so look at what changed in its loans, such as credit scores, LTV, or DTI mix.', why: 'Correct. Comparing at the same months since origination removes the effect of age. At 12 months, 2025 is at 0.81% against 0.55%.' },
    { t: 'The 2024 vintage is worse, because its line goes further right.', why: 'The 2024 line is longer only because those loans are older. At every age both have, 2025 is higher.' },
    { t: 'Both vintages are the same, because both lines rise.', why: 'Delinquency always rises with age at first. The question is how fast, and 2025 rises faster.' },
    { t: 'Delinquency is falling, because the 2025 line stops at 12 months.', why: 'The line stops because the 2025 loans are only 12 months old.' }
  ], a: 0,
  e: 'Vintage curves compare loans at the same age, so a younger vintage that runs above an older one at every age is an early warning.',
  src: 'https://www.freddiemac.com/fmac-resources/research/pdf/general_user_guide_july_2026.pdf' },

{ id: 'm02', type: 'mc', topic: 'stats', who: 'All roles', title: 'Before you read the lift',
  scenario: 'An A/B test was set to split users 50/50. Before reading the result, what should you check in this table?',
  exhibit: 'Group | Users | Purchases | Conversion\nControl | 50,210 | 2,410 | 4.80%\nTreatment | 44,950 | 2,337 | 5.20%',
  options: [
    { t: 'Nothing; treatment wins by 0.4 points.', why: 'The groups are far from equal in size, which suggests a problem in how users were assigned.' },
    { t: 'The split: 44,950 against 50,210 is far from 50/50. Find out why before trusting the lift.', why: 'Correct. With about 95,000 users, a true 50/50 split would give groups within a few hundred of each other. A gap of over 5,000 is a sample ratio mismatch: some users were lost or assigned unevenly, which can bias the comparison.' },
    { t: 'Whether conversion is above 5%.', why: 'The level of conversion does not show whether the test is valid.' },
    { t: 'Whether the treatment group had more purchases in total.', why: 'Totals depend on group size. Rates are what you compare, and only once the split is trusted.' }
  ], a: 1,
  e: 'Check that the experiment ran as designed, starting with the split, before you read any effect.',
  src: 'https://www.itl.nist.gov/div898/handbook/prc/section1/prc131.htm' },

{ id: 'm03', type: 'mc', topic: 'salesops', who: 'Cisco', title: 'End-of-quarter pipeline',
  scenario: 'Six weeks remain in the quarter. The team needs $2.4 million more bookings to hit quota. The chart shows open pipeline closing this quarter by forecast category. Which statement is best supported?',
  chart: { kind: 'bar', title: 'Open pipeline closing this quarter, $ thousands', x: ['Pipeline', 'Best Case', 'Commit'], series: [ { name: 'Open pipeline', values: [3100, 1400, 1300] } ] },
  options: [
    { t: 'The team is safe: total pipeline is $5.8 million, more than twice the gap.', why: 'Most of it is early-stage Pipeline, which closes at a much lower rate than Commit.' },
    { t: 'Commit alone ($1.3 million) does not cover the $2.4 million gap, so hitting quota depends on converting Best Case deals in six weeks.', why: 'Correct. Commit plus Best Case is $2.7 million, just above the gap, so most Best Case deals must close.' },
    { t: 'The team will miss quota by exactly $1.1 million.', why: 'That assumes nothing outside Commit closes, which is too certain.' },
    { t: 'Pipeline should be ignored at this point in the quarter.', why: 'Early-stage deals rarely close in six weeks, but they still matter for next quarter.' }
  ], a: 1,
  e: 'Weigh pipeline by category: Commit is most likely to close, then Best Case, then Pipeline.',
  src: 'https://trailhead.salesforce.com/content/learn/modules/sales-forecasting/configure-sales-forecasting-in-salesforce' },

{ id: 'm04', type: 'mc', topic: 'govdata', who: 'Fairfax County', title: 'Calls to a service line',
  scenario: 'A manager says call volume to a county service line "jumped 30% in December, so we need more staff now". The chart shows calls by month for two years. What is the best reading?',
  chart: { kind: 'line', title: 'Calls per month', x: ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], zero: true,
    series: [ { name: '2025', values: [410, 400, 395, 420, 430, 560] }, { name: '2026', values: [415, 405, 400, 425, 440, 572] } ] },
  options: [
    { t: 'Demand has grown 30% and will stay high.', why: 'December was also about 30% above November last year, so the jump is seasonal.' },
    { t: 'The December rise repeats every year; compared with last December, calls are up about 2%. Plan seasonal staffing rather than a permanent increase.', why: 'Correct. 572 against 560 is a 2.1% year-over-year rise. Comparing the same month a year earlier removes the seasonal pattern.' },
    { t: 'Calls are falling, because 2026 is close to 2025.', why: 'Every 2026 month is slightly above the same month in 2025.' },
    { t: 'Nothing can be read without a full year of data.', why: 'Two years of the same months are enough to see that December is high both times.' }
  ], a: 1,
  e: 'For seasonal data, compare with the same period last year before you call a change a trend.',
  src: 'https://www.itl.nist.gov/div898/handbook/pmc/section4/pmc443.htm' },

{ id: 'm05', type: 'mc', topic: 'govdata', who: 'Fairfax County', title: 'A satisfaction score that rose',
  scenario: 'A program dashboard shows average client satisfaction up from 3.9 to 4.4 out of 5. The survey details are below. What is the main caution?',
  exhibit: 'Year | Clients served | Surveys returned | Response rate | Average score\n2025 | 1,200 | 480 | 40% | 3.9\n2026 | 1,250 | 150 | 12% | 4.4',
  options: [
    { t: 'The response rate fell from 40% to 12%, so the 2026 average may reflect only the most satisfied clients.', why: 'Correct. When few people respond, those who do can differ from those who do not. The rise may come from who answered, not from better service.' },
    { t: 'The score cannot rise above 4.', why: 'The scale runs to 5.' },
    { t: 'More clients were served, so the score must be right.', why: 'The number served does not fix who answered the survey.' },
    { t: '150 surveys is too few to compute an average.', why: 'An average can be computed. The concern is whether the 150 represent all clients.' }
  ], a: 0,
  e: 'Before reading a change in a survey result, check whether the response rate or the way the survey was given changed.',
  src: 'https://www.census.gov/programs-surveys/acs/methodology/sample-size-and-data-quality/response-rates.html' },

{ id: 'm06', type: 'mc', topic: 'ba', who: 'Navy Federal', title: 'An interest rate shock result',
  scenario: 'An asset liability model reports net economic value (NEV) under rate shocks. Using NCUA\'s revised NEV Supervisory Test thresholds, what is this credit union\'s classification in the +300 basis point shock?',
  exhibit: 'Scenario | NEV ratio | Change in NEV from base\nBase | 11.0% | 0%\n+100 bp | 9.8% | -12%\n+200 bp | 8.4% | -25%\n+300 bp | 6.6% | -42%',
  options: [
    { t: 'Low', why: 'Low needs post-shock NEV above 7% and sensitivity below 40%. Here NEV is 6.6% and sensitivity 42%.' },
    { t: 'Moderate', why: 'Correct. Post-shock NEV of 6.6% falls in the 4% to 7% band and sensitivity of 42% falls in the 40% to 65% band.' },
    { t: 'High', why: 'High needs post-shock NEV below 4% or sensitivity above 65%.' },
    { t: 'Extreme', why: 'NCUA removed the extreme classification in 2022.' }
  ], a: 1,
  e: 'The supervisory test reads the +300 bp shock: the NEV ratio after the shock and the percent change from base.',
  src: 'https://ncua.gov/regulation-supervision/letters-credit-unions-other-guidance/updates-interest-rate-risk-supervisory-framework-0' },

/* ---------- rank ---------- */
{ id: 'r01', type: 'rank', topic: 'case', who: 'Capital One', title: 'Order the parts of a case answer',
  scenario: 'Put these parts of a case interview answer in the order you would do them.',
  items: [
    { t: 'Restate the goal and ask clarifying questions', why: 'Capital One says strong candidates ask clarifying questions. Agree on the objective before any math.' },
    { t: 'Lay out a structure: the drivers you will look at', why: 'A structure, such as profit = revenue - cost, keeps you organized and lets the interviewer follow.' },
    { t: 'Work the numbers aloud, with units', why: 'Capital One expects a good deal of math and wants to hear how you think.' },
    { t: 'Give a recommendation with the reasons', why: 'Capital One says the answer should be a recommendation on what the business owner should do and why.' },
    { t: 'Name the risks and the next step', why: 'Shows judgment about what could make the recommendation wrong and how to test it.' }
  ],
  e: 'Clarify, structure, compute, recommend, then qualify.',
  src: 'https://www.capitalonecareers.com/7-tips-to-ace-your-case-interview-101' },

{ id: 'r02', type: 'rank', topic: 'ba', who: 'Navy Federal', title: 'Order the steps of a system change',
  scenario: 'A core banking product change is going from idea to release. Put the steps in order.',
  items: [
    { t: 'Meet stakeholders and write down the business need and the current process', why: 'Requirements start from the problem and the people who have it.' },
    { t: 'Write user stories with acceptance criteria and get the Product Owner to order them', why: 'Acceptance criteria say how everyone will know a story works. The Product Owner owns the backlog order.' },
    { t: 'Developers build, and the team tests against the Definition of Done', why: 'The Scrum Guide says an item is done only when it meets the Definition of Done.' },
    { t: 'Business users run user acceptance testing against the acceptance criteria', why: 'UAT confirms the change works for the people who will use it.' },
    { t: 'Release, then check the results against the original need', why: 'A post-release review closes the loop on whether the change solved the problem.' }
  ],
  e: 'Need, stories, build and test, user acceptance, release and review.',
  src: 'https://scrumguides.org/scrum-guide.html' },

/* ---------- judge ---------- */
{ id: 'j01', type: 'judge', topic: 'sql', who: 'All roles', title: 'A wrong number an hour before the meeting',
  scenario: 'An hour before a leadership meeting, you find that a figure in the deck you sent yesterday double-counts refunds. Delinquency is shown as 3.1% when it is 2.6%. Your manager is presenting.',
  options: [
    { t: 'Tell your manager now, give the corrected figure and a one-line cause, and offer a corrected slide.', why: 'Most effective. The manager can decide how to present it, and the wrong number does not reach leadership. This matches Freddie Mac\'s "We do the right thing" and Capital One\'s "Do the right thing".' },
    { t: 'Say nothing and fix it in next month\'s deck.', why: 'Least effective. Leadership may act on a wrong number, and the error will surface later with less trust.' },
    { t: 'Email the corrected deck to all attendees without telling your manager.', why: 'Fixes the number but bypasses the person presenting, who may be caught off guard.' },
    { t: 'Ask a teammate whether they think it matters.', why: 'Delays a decision that is clearly yours to raise.' }
  ], best: 0, worst: 1,
  src: 'https://careers.freddiemac.com/us/en/values-and-competencies' },

{ id: 'j02', type: 'judge', topic: 'bi', who: 'Fairfax County', title: 'A dashboard with 30 metrics',
  scenario: 'A program director asks you for a Power BI dashboard "with everything", listing 30 metrics. The report is due to a grant funder in three weeks.',
  options: [
    { t: 'Ask which decisions and funder questions the dashboard must answer, agree on a short list of measures for the first page, and keep the rest on a detail page.', why: 'Most effective. It ties the work to decisions and the deadline, and still gives the director access to the rest.' },
    { t: 'Build all 30 on one page exactly as listed.', why: 'Delivers the request but makes a page no one can read, and risks the funder deadline.' },
    { t: 'Refuse, because 30 metrics is bad practice.', why: 'Least effective. Refusing without offering a better design damages the working relationship.' },
    { t: 'Build the 5 metrics you think matter most without asking.', why: 'Narrows the scope without the director, who knows the program and the funder.' }
  ], best: 0, worst: 2,
  src: 'https://www.governmentjobs.com/careers/fairfaxcounty/jobs/5450585/statistical-and-data-specialist-ii' },

{ id: 'j03', type: 'judge', topic: 'ba', who: 'Navy Federal', title: 'A late requirement before UAT',
  scenario: 'Two days before user acceptance testing, a business stakeholder asks to add a new fee rule to the product change. The team is mid-Sprint.',
  options: [
    { t: 'Write the request as a backlog item with acceptance criteria, explain the effect on the date, and let the Product Owner decide whether it goes in this release.', why: 'Most effective. It captures the need without disrupting the Sprint, and the person accountable for priorities decides.' },
    { t: 'Ask a developer to add it quietly so UAT is not delayed.', why: 'Least effective. Untracked changes skip testing and the Definition of Done, which is how defects reach members.' },
    { t: 'Tell the stakeholder it is too late for any changes.', why: 'Closes the door without letting the Product Owner weigh the business need.' },
    { t: 'Delay UAT by a month to include it.', why: 'Makes a large schedule decision that is not yours to make.' }
  ], best: 0, worst: 1,
  src: 'https://scrumguides.org/scrum-guide.html' },

/* ---------- write ---------- */
{ id: 'w01', type: 'write', topic: 'credit', who: 'Freddie Mac', title: 'Explain a rise in delinquency',
  scenario: 'Write 80 to 150 words to a business director who does not read SQL. Finding: 60+ day delinquency on the 2025 vintage is 0.81% at 12 months, against 0.55% for the 2024 vintage at the same age. Within 2025, loans with DTI above 45% make up 18% of the vintage, up from 11% in 2024, and their delinquency rate is about three times the rest.',
  checks: [
    { label: 'Gives the main finding in the first sentence', re: '^[^.]*(2025|delinquen|higher|worse|rose|up)' },
    { label: 'Compares at the same age (12 months)', re: '(12 months|same age|twelve months|at 12)' },
    { label: 'States the numbers 0.81% and 0.55%', re: '0\\.81[\\s\\S]*0\\.55|0\\.55[\\s\\S]*0\\.81' },
    { label: 'Names the likely driver (higher DTI share)', re: '(DTI|debt-to-income|debt to income)' },
    { label: 'States a limit or what is not yet known', re: '(not yet|may|might|could|early|only 12|more data|confirm)' },
    { label: 'Proposes a next step', re: '(recommend|next step|propose|suggest|we should|I will|I\'ll)' },
    { label: 'Length between 70 and 170 words', len: [70, 170] }
  ],
  rubric: ['Could the director repeat your main point after one read?', 'Did you avoid jargon such as "vintage curve" without explaining it?', 'Did you separate what the data shows from what you think causes it?'],
  model: 'Loans made in 2025 are falling behind faster than loans made in 2024. At 12 months old, 0.81% of 2025 loans are 60 or more days late, against 0.55% of 2024 loans at the same age.\n\nThe likely driver is a shift toward borrowers with high debt payments. Loans with a debt-to-income ratio above 45% are 18% of the 2025 group, up from 11%, and they go late about three times as often as the rest.\n\nThis is early: the 2025 loans are only 12 months old, and other factors such as credit score mix may also play a part.\n\nNext step: I will split the rise into the part explained by the DTI shift and the rest, and report back next week.',
  src: 'https://www.freddiemac.com/fmac-resources/research/pdf/general_user_guide_july_2026.pdf' },

{ id: 'w02', type: 'write', topic: 'stats', who: 'All roles', title: 'Summarize a test result',
  scenario: 'Write 60 to 120 words to a product manager. A new application page was tested against the old one on 40,000 applicants. Completion rose from 61.0% to 62.1%. The 95% confidence interval for the difference is -0.2 to +2.4 percentage points. The new page costs about $80,000 to roll out.',
  checks: [
    { label: 'Says the result is not statistically significant, or that the interval includes zero', re: '(not (statistically )?significant|includes zero|includes 0|could be zero|no clear|inconclusive|not conclusive)' },
    { label: 'Reports the observed change in percentage points', re: '(1\\.1|percentage point|points)' },
    { label: 'Gives the interval', re: '-0\\.2|0\\.2' },
    { label: 'Makes a recommendation', re: '(recommend|suggest|propose|should|next)' },
    { label: 'Length between 50 and 140 words', len: [50, 140] }
  ],
  rubric: ['Did you avoid saying the page "works" or "does not work"?', 'Did your recommendation weigh the $80,000 cost?'],
  model: 'The new page did not show a clear improvement. Completion rose 1.1 percentage points, from 61.0% to 62.1%, but the 95% confidence interval runs from -0.2 to +2.4 points, so the true effect could be zero.\n\nThe best estimate is positive, but it is not strong enough to justify an $80,000 rollout on its own.\n\nRecommendation: extend the test to reach about twice the sample, which would narrow the interval, or roll out only if the page has other benefits, such as lower support costs.',
  src: 'https://www.itl.nist.gov/div898/handbook/prc/section1/prc15.htm' }
];

# SQL questions reported in data interviews, 2024 to 2026 (question bank)

Scope: data analyst, senior data analyst, BI analyst and business intelligence engineer, analytics engineer, data engineer (including Snowflake roles), product analyst, and statistical and data specialist roles at US employers. Researched 2026-12-23. Every row below is a question that a source says was asked in a real interview or test. Questions are paraphrased in my own words. Online assessment items give the topic and type only.

How to read the evidence labels:

- **candidate report read directly**: I read the candidate's own account. Many of these are on PracHub, which says it relays accounts from Interview Query, anonymized and lightly edited ("Curated and edited by PracHub"). Others are on Medium and LeetCode Discuss.
- **search extract**: the page itself could not be read (Glassdoor answers 403, Jointaro answered 429), so the row rests on the search engine's extract of it.
- **prep vendor, claims asked**: a prep site says the question came from a candidate report at the named company (PracHub: "Real questions from candidate reports"; Interview Query: "Sourced from candidate reports and verified by our team"; Prepfully and Aced list "reported" questions). The date is the listing date unless a report date is given.
- **official**: an employer's own page. No employer page found in this run gives a question-level SQL item, so no row carries this label (see Key question 4).

Location: most question-level sources do not say where the candidate interviewed. The Role column says "US" only where the source does. Rows from outside the US are marked and kept out of the US counts.

## Key question 1: Which SQL question types are asked most often in these roles, 2024 to 2026?

### Takeaway

Across 87 reported questions, the most common types are aggregation at the right grain (often with a HAVING or a rate, 24 rows), joins (including how keys, NULLs and duplicates change row counts, 17), date filters or rolling windows (15), and ranking or top N per group (14). NULL handling (9), deduplication or the latest row (7), query speed (7), CTEs and subqueries (6) and streaks or sessions (gaps and islands, 5) come next. Retention, funnels, pivots and MERGE are rare at the question level, and no row in this period is about Snowflake syntax such as QUALIFY, FLATTEN or MERGE (QUALIFY and MERGE also exist in other engines).

### Cited Findings

#### The question bank

| ID | Question in your own words | Follow-ups reported | Role as reported | Round | Employer (if named) | Source URL | Source date | Evidence type | Topic tag |
|---|---|---|---|---|---|---|---|---|---|
| SQL-001 | From one table of mobile logins and one of desktop logins, find the share of users who logged in only on mobile, only on desktop, and on both | None reported | Business Intelligence Engineer (location not stated) | Onsite, SQL round | Amazon | https://prachub.com/interview-experiences/amazon-business-intelligence-engineer-final-round-interview-experience-sql-analytics-case-studies-and-two-straight-rounds-of-behavioral-questions | Interview Oct 2025 (published Aug 24, 2026) | candidate report read directly | sql-aggregation-having; new:sql-set-logic; sql-joins |
| SQL-002 | From clock-in and clock-out event rows, work out each employee's hours worked per day | None reported | Business Intelligence Engineer (location not stated) | Onsite, SQL round | Amazon | same as SQL-001 | Interview Oct 2025 | candidate report read directly | sql-window-lag; sql-dates-rolling |
| SQL-003 | Write a query whose join needs two key columns; the candidate first used one key, then asked what the column meant and added the second | Interviewer asked "Any other solution?" | Business Intelligence Engineer (location not stated) | Technical phone screen | Amazon | https://prachub.com/interview-experiences/amazon-business-intelligence-engineer-interview-experience-deep-leadership-follow-ups-sql-and-data-visualization | Aug 2026 | candidate report read directly | sql-joins; sql-fanout |
| SQL-004 | Can a condition written in WHERE be moved into the ON clause? (expected answer in this case: yes) | Part of the same "any other solution" thread | Business Intelligence Engineer (location not stated) | Technical phone screen | Amazon | same as SQL-003 | Aug 2026 | candidate report read directly | sql-joins; sql-explain-order |
| SQL-005 | A problem that needs a window function; the candidate chained several CTEs and said they could be subqueries | "Any other solution?" asked again; CTEs accepted | Business Intelligence Engineer (location not stated) | Technical phone screen | Amazon | same as SQL-003 | Aug 2026 | candidate report read directly | sql-window-rank; sql-cte-subquery |
| SQL-006 | Find departments where more than half of employees beat their quarterly target but whose sales growth is below the company average, with a year-over-year comparison, across employee, department, sales and target tables | What changes if an employee can belong to several departments? | Business Intelligence Engineer (location not stated) | Technical screen (rated hard) | Amazon | https://prachub.com/interview-experiences/amazon-business-intelligence-engineer-interview-experience-sql-interrupted-and-a-shortened-phone-screen | Sep 2026 | candidate report read directly | sql-aggregation-having; sql-fanout; sql-dates-rolling |
| SQL-007 | Predict the row counts of INNER, LEFT, RIGHT and FULL joins on two small tables with repeated key values and NULLs, and COUNT(*) versus COUNT(1) | None reported | Business Intelligence Engineer (location not stated; author now works there) | Onsite round 1, with a senior data engineer | Amazon | https://medium.com/@mdmoseena22/my-amazon-bie-interview-experience-a-complete-technical-and-behavioral-guide-0d5de30e3cff | Feb 14, 2026 | candidate report read directly | sql-joins; sql-nulls; sql-fanout |
| SQL-008 | Top 3 customers by total spend in one region over the last 6 months | None reported | Business Intelligence Engineer (location not stated) | Onsite round 1 | Amazon | same as SQL-007 | Feb 14, 2026 | candidate report read directly | sql-aggregation-having; sql-dates-rolling |
| SQL-009 | Delete duplicate transactions, keeping the row with the smallest id for each customer, date and amount | None reported | Business Intelligence Engineer (location not stated) | Onsite round 1 | Amazon | same as SQL-007 | Feb 14, 2026 | candidate report read directly | sql-dedup-latest |
| SQL-010 | Find the third highest salary | The author also shows a version with no window function; the post does not say the interviewer asked for it | Business Intelligence Engineer (location not stated) | Onsite round 1 | Amazon | same as SQL-007 | Feb 14, 2026 | candidate report read directly | sql-window-rank |
| SQL-011 | Month-over-month sales growth as a percent | None reported | Business Intelligence Engineer (location not stated) | Onsite round 1 | Amazon | same as SQL-007 | Feb 14, 2026 | candidate report read directly | sql-window-lag; sql-dates-rolling |
| SQL-012 | List each employee with their manager's name from one employee table | None reported | Business Intelligence Engineer (location not stated) | Onsite round 1 | Amazon | same as SQL-007 | Feb 14, 2026 | candidate report read directly | sql-self-join; sql-nulls |
| SQL-013 | Flag each sale whose price is below the average of that product's previous three sale prices | How would you show these results in a dashboard, and with which metrics and charts? | Business Intelligence Engineer (location not stated) | Onsite round 2, with the BIE manager | Amazon | same as SQL-007 | Feb 14, 2026 | candidate report read directly | sql-window-lag; sql-nulls |
| SQL-014 | Phone screen SQL on RANK(), joins and UNIONs; the loop then had several medium LeetCode-style SQL problems | None reported | Business Intelligence Engineer (US: Seattle, WA) | Phone screen, then loop | Amazon | https://static.glassdoor.nl/Interview/Amazon-Interview-E6036-RVW99103231.htm | Jul 2025 | search extract | sql-window-rank; sql-joins; new:sql-set-logic |
| SQL-015 | Live SQL problem: find users with consecutive logins | None reported | Data Engineer, 1+ years (location not stated) | Technical interview (elimination round) | Amazon | https://leetcode.com/discuss/post/8401103/amazon-data-engineer-interview-experienc-ubdx/ | Jul 16, 2026 | candidate report read directly | sql-gaps-islands |
| SQL-016 | Spoken questions: GROUP BY versus window functions, and how you optimize a SQL query | Same round also asked SCD types, idempotency and CDC | Data Engineer (location not stated) | Technical interview (elimination round) | Amazon | same as SQL-015 | Jul 16, 2026 | candidate report read directly | sql-optimization; sql-window-rank |
| SQL-017 | SQL test: list records in one table that have at least one matching record in a second table (join and aggregate, framed as a work scenario) | Not applicable (test) | Data Engineer (remote) | Online SQL assessment, partly multiple choice | Amazon | https://prachub.com/interview-experiences/amazon-data-engineer-interview-on-sql-scenarios-and-a-leadership-principles-panel-101 | Interview Q1 2026 (published Dec 4, 2026) | candidate report read directly | sql-joins; sql-aggregation-having |
| SQL-018 | SQL test: a database permissions scenario (removing rights that roles should not have) | Not applicable (test) | Data Engineer (remote) | Online SQL assessment | Amazon | same as SQL-017 | Q1 2026 | candidate report read directly | new:sql-security-grants |
| SQL-019 | SQL test: analyze adoption of a new feature from user action flags | Not applicable (test) | Data Engineer (remote) | Online SQL assessment | Amazon | same as SQL-017 | Q1 2026 | candidate report read directly | sql-aggregation-having |
| SQL-020 | Timed sprint of 6 SQL queries in 15 minutes (3 easy, 3 medium to hard) on joins, aggregation and window functions | Why did you choose a window function over a self join? | BIE Intern (India, outside US) | Technical interviews 1 and 2 | Amazon | https://leetcode.com/discuss/post/8428219/amazon-bie-intern-interview-experience-b-4oi9/ | Jul 29, 2026 | candidate report read directly | sql-window-rank; sql-self-join |
| SQL-021 | Library schema: for each user, count books checked out and not returned by the due date | None listed | Data Engineer (location not stated) | Technical screen, SQL half | Meta | https://www.aced.io/guides/meta-data-engineer-interview | Item undated; page updated 2026 | prep vendor, claims asked | sql-joins; sql-nulls; sql-dates-rolling |
| SQL-022 | Library schema: count users who checked out a book in a given category, grouped by age | None listed | Data Engineer | Technical screen | Meta | same as SQL-021 | Undated; page 2026 | prep vendor, claims asked | sql-aggregation-having; sql-joins |
| SQL-023 | Count people who checked out a book on the same day someone else returned one | None listed | Data Engineer | Technical screen | Meta | same as SQL-021 | Undated; page 2026 | prep vendor, claims asked | sql-self-join |
| SQL-024 | From a transactions table, total orders and number of distinct customers | None listed | Data Engineer | Technical screen | Meta | same as SQL-021 | Undated; page 2026 | prep vendor, claims asked | sql-aggregation-having |
| SQL-025 | Users who called three or more people in the last week | None listed | Data Engineer | Technical screen | Meta | same as SQL-021 | Undated; page 2026 | prep vendor, claims asked | sql-aggregation-having; sql-dates-rolling |
| SQL-026 | Difference between UNION and UNION ALL, and which one is faster | None listed | Data Engineer | Technical screen | Meta | https://prepfully.com/interview-guides/meta-data-engineer | Undated; page updated Oct 12, 2026 | prep vendor, claims asked | new:sql-set-logic; sql-optimization |
| SQL-027 | Top 5 selling products from an order table | None listed | Data Engineer | Technical screen | Meta | same as SQL-026 | Undated; page Oct 2026 | prep vendor, claims asked | sql-aggregation-having; sql-window-rank |
| SQL-028 | For a sales table, compare each day's share of total sales on the first and last working day of the month | None listed | Data Engineer | Technical screen | Meta | same as SQL-026 | Undated; page Oct 2026 | prep vendor, claims asked | sql-dates-rolling; new:sql-share-of-total |
| SQL-029 | Top 3 books by total borrowed time, from copies and checkouts tables | None listed | Data Engineer | Not stated | Meta | https://prachub.com/coding-questions/find-top-3-books-by-total-borrowed-time | Listed Sep 6, 2025 | prep vendor, claims asked | sql-aggregation-having; sql-window-rank |
| SQL-030 | Library metrics, such as how many books are still checked out | None listed | Data Engineer | Not stated | Meta | https://prachub.com/positions/data-engineer/categories/data-manipulation-sql-python?page=2 | Listed Jul 16, 2025 | prep vendor, claims asked | sql-nulls; sql-joins |
| SQL-031 | One-row result: count of unreturned copies in good condition and the share of them renewed | None listed | Data Engineer | Not stated | Meta | https://prachub.com/positions/data-engineer/categories/data-manipulation-sql-python?page=3 | Listed Sep 6, 2025 | prep vendor, claims asked | sql-pivot; sql-nulls |
| SQL-032 | Carpool metrics, such as completed pooled rides per day and seat use | None listed | Data Engineer | Not stated | Meta | same as SQL-030 | Listed Aug 4, 2025 | prep vendor, claims asked | sql-aggregation-having |
| SQL-033 | Daily, weekly and monthly active users and retention from clickstream and user tables (with a Python part) | None listed | Data Engineer | Not stated | Meta | same as SQL-030 | Listed Jul 15, 2025 | prep vendor, claims asked | sql-retention-cohort; sql-dates-rolling |
| SQL-034 | Basic watch-time totals, then a cumulative metric over time | Second part builds on the first | Data Engineer | Not stated | Meta | same as SQL-030 | Listed Aug 4, 2025 | prep vendor, claims asked | sql-running-total |
| SQL-035 | Rewrite a large analytics query so it scans the tables fewer times, for example by removing needless CTEs | None listed | Data Engineer | Not stated | Meta | same as SQL-030 | Listed Sep 6, 2025 | prep vendor, claims asked | sql-optimization; sql-cte-subquery |
| SQL-036 | Customer with the most rentals over a run of consecutive full weeks in one year | None listed | Data Engineer | Not stated | Meta | same as SQL-030 | Listed Sep 6, 2025 | prep vendor, claims asked | sql-gaps-islands |
| SQL-037 | Reconcile a daily metric table with a cumulative metric table using full outer joins | None listed | Data Engineer | Not stated | Meta | same as SQL-030 | Listed Aug 1, 2025 | prep vendor, claims asked | sql-joins; sql-running-total |
| SQL-038 | Current number of active follow connections from a log of follow and unfollow events | None listed | Data Engineer | Not stated | Meta | same as SQL-031 | Listed Aug 1 and Aug 4, 2025 (two listings kept as one row) | prep vendor, claims asked | sql-dedup-latest |
| SQL-039 | Values owned by one chosen user and by no other user | None listed | Data Engineer | Not stated | Meta | https://prachub.com/coding-questions/find-values-owned-only-by-the-selected-user | Listed Sep 3, 2026 | prep vendor, claims asked | sql-aggregation-having; new:sql-anti-join |
| SQL-040 | Grocery app, four tables: top 5 departments by number of products whose revenue today is at least twice their average daily revenue on earlier dates | None in the SQL part; the same screen first asked a dashboard, a data model and a pipeline design | Senior Data Engineer, IC6 (location not stated) | Technical screen | Meta | https://prachub.com/interview-experiences/meta-senior-data-engineer-interview-experience-all-new-questions-again-this-time-on-a-grocery-app-at-ic6 | Dec 2026 | candidate report read directly | sql-cte-subquery; sql-aggregation-having; sql-window-rank |
| SQL-041 | Daily active ads, counting events over time with a status filter | None listed | Analytics Engineer | Not stated | Meta | https://prachub.com/positions/analytics-engineer/categories/data-manipulation-sql-python | Listed Feb 15, 2026 | prep vendor, claims asked | sql-aggregation-having; sql-dates-rolling |
| SQL-042 | Bookstore purchases set: customers across three payment types, an inviter spend question and author sales metrics (titles only; report locked) | None listed | Data Engineer | SQL set (round not stated) | Meta | https://www.interviewquery.com/guides/meta-data-engineer/experiences/29997 | Jul 2026 | prep vendor, claims asked | sql-aggregation-having; sql-joins |
| SQL-043 | Group user events into sessions (question title only; report locked) | None listed | Data Engineer | Not stated | Meta | https://www.interviewquery.com/guides/meta-data-engineer/experiences/40527 | Jun 2026 | prep vendor, claims asked | sql-gaps-islands |
| SQL-044 | A five-table SQL problem under time pressure (summary of candidate reports) | Requirements and edge cases were added partway through, and the candidate had to rethink | Data Engineer | Technical screen and loop | Meta | https://www.interviewquery.com/guides/meta-data-engineer | 2026 (summary of 22 reports) | prep vendor, claims asked | sql-joins |
| SQL-045 | Library schema rule: a book can only be returned if it is currently checked out; most questions were joins with counts and percentages | Candidates mention handling NULLs | Data Engineer | Technical screen | Meta | https://static-pc.glassdoor.de/Interview/Meta-Data-Engineer-Interview-Questions-EI_IE40772.0,4_KO5,18_IP17.htm (listing page; the exact review was not pinned) | 2025 | search extract | new:sql-data-validation; sql-aggregation-having |
| SQL-046 | Top N, where the candidate had to ask how ties should be handled | Ties: the candidate is expected to raise them unprompted | Data Engineer (location not stated) | Onsite (virtual) | Airbnb | https://prachub.com/interview-experiences/airbnb-data-engineer-interview-experience-four-round-onsite-then-a-recruiter-who-ghosted-me | Sep 2026 | candidate report read directly | sql-window-rank |
| SQL-047 | How long a user stayed on a page, from the time of their next event (LEAD, then the difference) | Question page adds: break ties in a fixed way, return NULL for a user's last event | Data Engineer | Onsite | Airbnb | same as SQL-046; https://prachub.com/coding-questions/estimate-page-visit-duration-from-the-next-user-event | Sep 2026 | candidate report read directly | sql-window-lag; sql-nulls |
| SQL-048 | Users with impressions on 7 consecutive days | Question page adds: several impressions on one day, streaks longer than 7 | Data Engineer | Onsite | Airbnb | same as SQL-046; https://prachub.com/coding-questions/find-users-with-seven-consecutive-impression-days | Sep 2026 | candidate report read directly | sql-gaps-islands |
| SQL-049 | After a data model for cumulative booking metrics (with first and last booking time), questions on query and table optimization | Interviewer challenged the SCD design ("are you sure?") with little context | Data Engineer | Onsite, data modeling round | Airbnb | same as SQL-046 | Sep 2026 | candidate report read directly | sql-optimization |
| SQL-050 | Join customer and transaction tables to answer analysis questions | None listed | Data Engineer | Not stated | Affirm | same as SQL-030 | Listed Aug 1, 2025 | prep vendor, claims asked | sql-joins |
| SQL-051 | Find and fix the problems in a Hive query for daily active users over a partitioned events table | None listed | Data Engineer (location not stated) | Not stated | TikTok | same as SQL-030 | Listed Sep 6, 2025 | prep vendor, claims asked | new:sql-debug; sql-dates-rolling |
| SQL-052 | Say exactly which rows and columns a given query returns from two tables | None listed | Data Engineer | Not stated | TikTok | same as SQL-030 | Listed Jul 15, 2025 | prep vendor, claims asked | sql-explain-order; sql-joins |
| SQL-053 | Explain why a Hive INSERT from a SELECT fails, and fix it step by step | None listed | Data Engineer | Not stated | TikTok | same as SQL-030 | Listed Jul 15, 2025 | prep vendor, claims asked | new:sql-debug |
| SQL-054 | Parse full URLs in a clickstream page column with string functions | None listed | Data Engineer | Not stated | Bloomberg | same as SQL-031 | Listed Sep 6, 2025 | prep vendor, claims asked | new:sql-strings |
| SQL-055 | Parse pipe-separated key=value strings in an events table, then aggregate | None listed | Data Engineer | Not stated | Bloomberg | same as SQL-031 | Listed Sep 6, 2025 | prep vendor, claims asked | new:sql-strings; sql-aggregation-having |
| SQL-056 | Model class sales for a chain of venues, query sales by venue and class, and keep the history of venue managers | None listed | Data Engineer | Not stated | Hinge | same as SQL-030 | Listed May 12, 2026 | prep vendor, claims asked | new:sql-scd-history |
| SQL-057 | Merge overlapping time intervals to get total unique driving time | None listed | Data Engineer | Not stated | Nuro | same as SQL-030 | Listed Jul 8, 2025 | prep vendor, claims asked | sql-gaps-islands |
| SQL-058 | All projects tied for the largest number of employees | None listed | Data Engineer | Not stated | Otter.ai | same as SQL-030 | Listed Apr 2, 2026 | prep vendor, claims asked | sql-window-rank; sql-aggregation-having |
| SQL-059 | Fundamentals: UNION versus UNION ALL, anti-joins, and top N per group with window functions | None listed | Data Engineer | Not stated | ClickHouse | https://prachub.com/interview-questions/answer-sql-and-data-warehouse-fundamentals-for-a-data-engineering-interview | Listed May 19, 2026 | prep vendor, claims asked | new:sql-set-logic; new:sql-anti-join; sql-window-rank |
| SQL-060 | Reconciliation round: reason through records that do not match between sources and how to resolve them | Explain your approach to mismatches and consistency | Data Engineer | Reconciliation technical round, after a SQL round | Stripe | https://www.interviewquery.com/guides/stripe-data-engineer | Report Q2 2026 | prep vendor, claims asked | new:sql-reconcile |
| SQL-061 | Three-day rolling average of deposits by day (featured question) | None listed | Data Engineer | Not stated | Stripe | same as SQL-060 | Undated; page 2026 | prep vendor, claims asked | sql-dates-rolling |
| SQL-062 | Reconcile duplicated, dirty datasets with a full outer join; deduplicating early with ROW_NUMBER mattered more than the join | Correctness and edge cases in financial data | Senior Data Engineer | SQL round | Coinbase | https://www.interviewquery.com/guides/coinbase-data-engineer | Report Q2 2026 | prep vendor, claims asked | new:sql-reconcile; sql-dedup-latest; sql-joins |
| SQL-063 | Return the duplicate rows in a table (featured question) | None listed | Data Engineer | Not stated | Coinbase | same as SQL-062 | Undated; page 2026 | prep vendor, claims asked | sql-dedup-latest |
| SQL-064 | Average salary by department | Interviewers asked about approach and optimization, not only correct code | Data Engineer (offer) | First technical round | Comcast | https://www.interviewquery.com/guides/comcast-data-engineer | Report Q3 2026 | prep vendor, claims asked | sql-aggregation-having; sql-optimization |
| SQL-065 | Scenario SQL such as updating a cumulative history table; interviewers cared about optimization | Optimization | Data Engineer | SQL screen (2 or 3 medium questions) and technical rounds | Snowflake (the company) | https://www.glassdoor.com/Interview/Snowflake-Interview-E928471-RVW95854409.htm (via coverage-ae-de.md) | 2025 | search extract | sql-merge-upsert; sql-optimization |
| SQL-066 | Second highest salary | None reported | Big Data Engineer, 1 to 2 years (location not stated) | Technical interview | Visa | https://leetcode.com/discuss/post/7104374/big-data-engineer-interview-at-visa-by-a-p2p6/ | Aug 20, 2025 | candidate report read directly | sql-window-rank |
| SQL-067 | Employees and their managers (self join) | None reported | Big Data Engineer | Technical interview | Visa | same as SQL-066 | Aug 20, 2025 | candidate report read directly | sql-self-join |
| SQL-068 | Find rows of table B that also appear in table A, with no joins allowed (EXISTS) | The no-join rule is the constraint | Big Data Engineer | Technical interview | Visa | same as SQL-066 | Aug 20, 2025 | candidate report read directly | sql-cte-subquery; new:sql-semi-join |
| SQL-069 | Employees who have never worked on a Marketing department project | None reported | Big Data Engineer | Technical interview | Visa | same as SQL-066 | Aug 20, 2025 | candidate report read directly | new:sql-anti-join; sql-nulls |
| SQL-070 | Sum of the even numbers and sum of the odd numbers in one column | None reported | Big Data Engineer | Technical interview | Visa | same as SQL-066 | Aug 20, 2025 | candidate report read directly | sql-pivot |
| SQL-071 | Spoken: subquery versus CTE versus correlated subquery, what indexes are, DELETE versus TRUNCATE versus DROP | None reported | Big Data Engineer | Technical interview | Visa | same as SQL-066 | Aug 20, 2025 | candidate report read directly | sql-cte-subquery; sql-optimization |
| SQL-072 | SQL test: the only SQL task in a 70-minute test, easy to medium, needing one subquery or a temp table with filtering, grouping and sorting | Not applicable (test) | Senior Data Analyst | Online assessment | Capital One | https://prachub.com/interview-experiences/capital-one-senior-data-analyst-interview-experience-a-70-minute-15-question-oa-with-excel-sql-and-stats | Interview Oct 2025 | candidate report read directly | sql-cte-subquery |
| SQL-073 | SQL test: a step-by-step (procedural) problem processing seat reservation requests in order | Not applicable (test) | Data Analyst | Online assessment | Capital One | https://www.interviewquery.com/guides/capital-one-data-analyst | 2026 (summary of 42 reports) | prep vendor, claims asked | new:sql-procedural |
| SQL-074 | Top-selling category in each region for one month (round not stated; may be the test) | None listed | Data Analyst | Not stated | Capital One | https://prachub.com/coding-questions/find-top-category-per-region-in-aug-2025 | Listed Oct 13, 2025 | prep vendor, claims asked | sql-window-rank; sql-dates-rolling |
| SQL-075 | From product and purchase tables, the lowest prices within highly rated categories | None listed | Data Analyst | Not stated | Capital One | https://prachub.com/coding-questions/find-lowest-prices-for-highly-rated-categories | Listed Feb 15, 2026 | prep vendor, claims asked | sql-aggregation-having |
| SQL-076 | Neighborhoods with zero users (featured question; also featured on the Meta data engineer page) | None listed | Data Analyst | Not stated | Capital One | same as SQL-073 | Undated; page 2026 | prep vendor, claims asked | new:sql-anti-join |
| SQL-077 | Monthly booking report that fills in months with no bookings, with distinct customers and running counts | None listed | Data Analyst | Not stated | Rippling | https://prachub.com/coding-questions/build-a-gap-free-monthly-booking-summary | Listed May 28, 2026 | prep vendor, claims asked | new:sql-date-spine; sql-running-total |
| SQL-078 | Find the latest month with payroll bookings and total them by headquarters country | None listed | Data Analyst | Not stated | Rippling | https://prachub.com/coding-questions/find-payroll-bookings-in-the-latest-active-month-by-country | Listed May 28, 2026 | prep vendor, claims asked | sql-dedup-latest; sql-aggregation-having |
| SQL-079 | Explain the join types and the logical order a query runs in, then write coupon campaign SQL (conversion rate, transaction counts, gross merchandise) with time-zone-aware timestamps | None listed | Data Analyst | HR screen (as listed) | eBay | https://prachub.com/coding-questions/explain-joins-and-write-coupon-sql | Page updated May 31, 2026 | prep vendor, claims asked | sql-joins; sql-explain-order; sql-dates-rolling; sql-funnel |
| SQL-080 | Find the bug in an internal multi-table query whose result has far fewer rows than expected (not live coding), and explain why | Explain it clearly; ask questions about the unfamiliar data; question page adds: find the join and date bugs, then rewrite for store and national promotions | Business Analyst (PracHub lists it as Data Analyst; location not stated) | One merged round: SQL, behavioral and case | Home Depot | https://prachub.com/interview-experiences/home-depot-business-analyst-interview-experience-manager-merged-two-rounds-into-one; https://prachub.com/interview-questions/debug-row-loss-after-sql-joins | Interview Nov 2025 | candidate report read directly | new:sql-debug; sql-joins; sql-dates-rolling |
| SQL-081 | Share of users whose first appointment cancellation was never followed by a return booking | None listed | Data Analyst | Not stated | Pinterest | https://prachub.com/coding-questions/compute-percent-of-first-cancel-users-who-never-return | Listed Oct 26, 2025 (a second listing, Nov 22, 2025, kept in this row) | prep vendor, claims asked | sql-retention-cohort; sql-dedup-latest |
| SQL-082 | Several engagement summaries from one page-view event table | None listed | Data Analyst | Not stated | The New York Times | https://prachub.com/coding-questions/write-sql-for-content-view-analytics | Listed Jan 17, 2026 | prep vendor, claims asked | sql-aggregation-having |
| SQL-083 | Top 5 vehicle models by efficiency, with multi-table totals, NULL handling and conditional filters | None listed | Data Analyst | Not stated | Waymo | https://prachub.com/coding-questions/top-5-most-efficient-vehicle-models | Listed Jun 4, 2026 | prep vendor, claims asked | sql-window-rank; sql-nulls |
| SQL-084 | Each customer's most recent loan | None listed | Product Analyst | Not stated | Remitly | https://prachub.com/sql-interview-questions | Listed Dec 13, 2026 | prep vendor, claims asked | sql-dedup-latest |
| SQL-085 | First payment default rate by funded amount | None listed | Product Analyst | Not stated | Remitly | same as SQL-084 | Listed Dec 13, 2026 | prep vendor, claims asked | sql-aggregation-having |
| SQL-086 | Running percent of each loan paid off, by snapshot date | None listed | Product Analyst | Not stated | Remitly | same as SQL-084 | Listed Dec 13, 2026 | prep vendor, claims asked | sql-running-total |
| SQL-087 | Daily active users of a fitness app from a users table and an app events table | None listed | Analytics Engineer | Not stated | DoorDash | same as SQL-041 | Listed Oct 12, 2025 | prep vendor, claims asked | sql-aggregation-having; sql-dates-rolling |

Rows left out on purpose:

- PracHub listed three items as SQL or Python that the candidate's own account shows were Python: Meta's highest average price per department (the IC6 screen), and Airbnb's median house price per city and super host rules. They are not in the table. This means the PracHub listing rows that I could not check against an account (SQL-029 to SQL-039, SQL-050 to SQL-059, SQL-074 to SQL-087) may include a few Python items. [Meta IC6 account](https://prachub.com/interview-experiences/meta-senior-data-engineer-interview-experience-all-new-questions-again-this-time-on-a-grocery-app-at-ic6), [Airbnb account](https://prachub.com/interview-experiences/airbnb-data-engineer-interview-experience-four-round-onsite-then-a-recruiter-who-ghosted-me)
- Agoda, RBC, OPPO, Revolut, Meesho, Swiggy and Indium items are employers or roles outside the US. Data scientist items are outside the role list.
- DataLemur's Amazon BIE page (May 8, 2025) presents its questions as samples, not as asked questions, so none is counted. [DataLemur](https://datalemur.com/blog/amazon-business-intelligence-engineer-interview)
- 1point3acres interview threads for Meta data engineer screens (2025) lock the questions behind a login. [1point3acres 1141152](https://www.1point3acres.com/interview/thread/1141152), [1point3acres 1126284](https://www.1point3acres.com/interview/thread/1126284)

Round-level evidence (SQL format reported, but no question given, so not counted as rows):

- Meta data engineer, US, July 2025: a first round of 5 SQL and 5 Python questions. [Jointaro](https://www.jointaro.com/interviews/companies/meta/experiences/data-engineer-analytics-united-states-july-15-2025-no-offer-positive-d10b8030/) (search extract)
- Meta data engineer, US, November 2025: 3 SQL and 3 Python questions in 25 minutes each; SQL called advanced LeetCode level. [Jointaro](https://www.jointaro.com/interviews/companies/meta/experiences/data-engineer-united-states-november-15-2025-no-offer-neutral-fbff946a) (search extract)
- Meta data engineer, US, mid level, about 2025: a 60-minute screen of 30 minutes SQL and 30 minutes Python; each loop round chained product sense, a data model, then SQL and Python. [Aced](https://www.aced.io/experiences/meta-facebook-data-engineer-interview-6679f7) (read directly)
- DoorDash data engineer, San Jose, August 2025: 2 easy, 1 medium and 1 hard LeetCode-style queries. [Jointaro](https://www.jointaro.com/interviews/companies/doordash/experiences/data-engineer-san-jose-ca-august-1-2025-no-offer-positive-5217c889) (search extract)
- Oracle data engineer, US, October 2025: one SQL question, LeetCode easy to medium. [Jointaro](https://www.jointaro.com/interviews/companies/oracle/experiences/data-engineer-united-states-october-16-2025-no-offer-neutral-ff0c5107) (search extract)
- Thumbtack senior data engineer, US, August 2025: recruiter call, then a one-hour SQL technical round. [Jointaro](https://www.jointaro.com/interviews/companies/thumbtack/experiences/senior-data-engineer-united-states-august-1-2025-no-offer-positive-a22e0c07) (search extract)
- Anthropic senior data engineer, June 2025: a SQL round focused on window functions. [PracHub](https://prachub.com/interview-experiences/anthropic-senior-data-engineer-interview-coderbyte-sql-windows-and-payments-design-3383) (read directly)
- Instacart analytics engineer, March 2026: about 7 SQL questions in one hour, rising from basics to multi-table joins, CTEs built on each other, window functions and multi-step transforms; the candidate ran out of time on the last one. [PracHub](https://prachub.com/interview-experiences/instacart-analytics-engineer-interview-experience-seven-sql-questions-in-an-hour-then-a-three-interview-final-loop) (read directly)
- Coinbase senior analytics engineer, July 2026: a technical screen of 4 SQL and 2 Python questions; the poster later said they got the offer. [Blind](https://www.teamblind.com/post/coinbase-final-11-interviews-senior-analytics-engineer-role-gxrds7o5) (read directly)
- Amazon BIE II, San Francisco, September 2025: a test with SQL multiple choice and 2 SQL coding questions. [Glassdoor](https://www.glassdoor.co.in/Interview/Amazon-Business-Intelligence-Engineer-II-Interview-Questions-EI_IE6036.0,6_KO7,40.htm) (search extract)
- Capital One data analyst, McLean, VA, July 2026: one basic SQL question in the test, then mostly business cases. [PracHub](https://prachub.com/interview-experiences/capital-one-data-analyst-interview-sql-and-final-business-case-815590f1a8) (search extract; the page returned 404 when fetched)
- Capital One, 2025 to 2026: SQL topics across reports were CTEs, LEFT versus INNER JOIN, window functions and query speed on large data. One Glassdoor reviewer said the SQL needed no window function or CTE. [Interview Query](https://www.interviewquery.com/guides/capital-one-data-analyst) (read directly); Glassdoor search extract on the [Capital One interview pages](https://www.glassdoor.co.in/Interview/Capital-One-Interview-E3736-RVW95845844.htm)
- Comcast data engineer, Q3 2025, placement drive (location not stated): 15 SQL queries on paper in 15 minutes. [Interview Query](https://www.interviewquery.com/guides/comcast-data-engineer) (read directly)

#### Counts

All counts are of the 87 rows above, made with a script over the table. A row can carry several tags, so tag counts add up to more than 87.

By topic tag (rows carrying the tag):

| Tag | Rows | Tag | Rows |
|---|---|---|---|
| sql-aggregation-having | 24 | sql-fanout | 3 |
| sql-joins | 17 | sql-explain-order | 3 |
| sql-dates-rolling | 15 | new:sql-debug (find and fix a broken query) | 3 |
| sql-window-rank | 14 | sql-pivot (CASE inside SUM or COUNT) | 2 |
| sql-nulls | 9 | sql-retention-cohort | 2 |
| sql-dedup-latest | 7 | new:sql-strings (string parsing) | 2 |
| sql-optimization | 7 | new:sql-reconcile (match two sources) | 2 |
| sql-cte-subquery | 6 | sql-merge-upsert | 1 |
| sql-gaps-islands | 5 | sql-funnel | 1 |
| sql-window-lag | 4 | new:sql-scd-history | 1 |
| sql-self-join | 4 | new:sql-date-spine (fill missing periods) | 1 |
| sql-running-total | 4 | new:sql-semi-join | 1 |
| new:sql-set-logic (UNION, both or only one set) | 4 | new:sql-procedural | 1 |
| new:sql-anti-join (rows with no match) | 4 | new:sql-security-grants, new:sql-share-of-total, new:sql-data-validation | 1 each |
| sql-snowflake, sql-testing | 0 | | |

By source type: prep vendor, claims asked 52; candidate report read directly 32; search extract 3; official 0.

By role as reported: data engineer (including senior and big data engineer) 55; business intelligence engineer 15 (one of them an intern in India); data analyst, senior data analyst and business analyst 12; product analyst 3; analytics engineer 2; statistical and data specialist 0.

By round: online assessment or timed test 5; screen (phone, technical or HR) 16; onsite or later technical rounds 28 (SQL-044 counted here as "screen and loop"); round not stated 38.

By year (report or listing date): 2026: 43; 2025: 33; 2024: 0; undated items on pages updated in 2026: 11 (SQL-021 to SQL-028, SQL-061, SQL-063, SQL-076). Without the undated rows the bank has 76 dated rows.

By location: US stated 1 (SQL-014, Seattle); outside the US 1 (SQL-020, India); not stated 85, all at US-based employers.

By employer: Meta 25, Amazon 20, Visa 6, Capital One 5, Airbnb 4, TikTok 3, Remitly 3, Bloomberg 2, Stripe 2, Coinbase 2, Rippling 2, and 1 each for Affirm, Hinge, Nuro, Otter.ai, ClickHouse, Comcast, Snowflake (the company), eBay, Home Depot, Pinterest, The New York Times, Waymo and DoorDash.

Follow-ups: 18 rows record a real follow-up or an added constraint (SQL-003 to SQL-006, SQL-013, SQL-020, SQL-034, SQL-044, SQL-046 to SQL-049, SQL-060, SQL-062, SQL-064, SQL-065, SQL-068, SQL-080).

### Inferences

- The core of every role is "aggregate at the right grain, joined correctly". That pairing (sql-aggregation-having plus sql-joins) is in more rows than any other, which fits the earlier LearnSQL count where breakdowns and ratios were 19 of 30 analyst questions (coverage-analyst.md).
- Window functions are routine, not advanced: ranking, LAG and LEAD and running totals appear across all roles, and the follow-ups go to ties and NULLs rather than to syntax.
- Gaps and islands (streaks, sessions, merged intervals) is a data engineer favorite: all 5 of its rows are data engineer rows (Amazon, Meta twice, Airbnb, Nuro).
- Debugging and explaining a query (row loss after joins, a broken Hive query, "which rows does this return", logical query order) is now a common task type in its own right, for analysts as well as data engineers.
- Snowflake-specific SQL is not tested at the question level in any report found. For a Snowflake job, the Snowflake parts are more likely to come up as spoken questions on loading, cost and history tables than as QUALIFY or FLATTEN puzzles.

### Gaps

- Very few sources from 2024 itself: no question-level row in this bank is dated 2024. Search results for 2024 returned rounds, not questions.
- Location is missing from most question-level sources. Only one row (SQL-014, Seattle) states a US location; the rest are US employers with the location not stated, plus one India row.
- No question-level report for Navy Federal, Freddie Mac, Fannie Mae, Comcast analyst roles, government data roles, or statistical and data specialist titles. Fannie Mae's single report on Interview Query mentions AWS, reporting, projects and stakeholders, with no SQL item. [Interview Query Fannie Mae](https://www.interviewquery.com/guides/fannie-mae-data-analyst)
- Snowflake-specific syntax (QUALIFY, MERGE, FLATTEN, VARIANT): no report for a target role. PracHub lists one Snowflake item on flattening nested JSON into one row per skill, but it is tagged Data Scientist and listed Nov 25, 2026, so it is outside the role list. [PracHub SQL list](https://prachub.com/sql-interview-questions)
- Reddit was refused by both the fetch tool and the browser, and 1point3acres locks question detail, so two of the largest candidate sources are missing.
- PracHub listing dates may be the date the item was added, not the interview date. Many generic items carry Nov 24 to Dec 4, 2026 dates; I counted only items with a named, in-scope employer.

## Key question 2: What follow-ups do interviewers ask after a correct first answer?

### Takeaway

Follow-ups are recorded in only 18 of 87 rows, because most sources list the prompt and stop. Where they are recorded, they come in five kinds: "is there another way" (with or without a window function or CTE), grain changes ("what if one employee is in two departments"), edge cases added mid problem (ties, NULLs, repeated events), speed ("which is faster", "optimize this"), and explaining the result to a person (a dashboard, or why rows went missing).

### Cited Findings

The 10 most frequent topics, each with the follow-up chain seen in the sources. Each chain is put together from the rows named; no single interview showed a whole chain.

1. **sql-aggregation-having** (totals, rates, HAVING; 24 rows). Opening: totals or a rate per group, such as departments where over half the staff beat target (SQL-006). Then: what if one employee is in several departments, which changes the grain and can double count (SQL-006); "any other solution?" (SQL-003 to SQL-005); new requirements and edge cases added partway (SQL-044); how would you make it faster (SQL-064).
2. **sql-joins** (17 rows). Opening: predict row counts for each join type on keys with duplicates and NULLs (SQL-007), or a join that needs two key columns (SQL-003). Then: can this WHERE condition go into ON (SQL-004); why did this multi-join return fewer rows, and fix it (SQL-080); do it with no join at all, using EXISTS (SQL-068).
3. **sql-dates-rolling** (date filters and rolling windows; 15 rows). Opening: last 6 months, a 3-day rolling average, or a month report (SQL-008, SQL-061). Then: time zones on timestamps (SQL-079); a Hive query over a partitioned events table that has to be fixed (SQL-051; the source does not say whether partition pruning was the bug); first and last working day of a month (SQL-028).
4. **sql-window-rank** (top N, Nth highest; 14 rows). Opening: top N or the Nth highest value (SQL-010, SQL-046, SQL-066). Then: how should ties count, which the candidate should raise first (SQL-046); is there another solution (SQL-005); why a window function and not a self join (SQL-020). A version with no window function appears in SQL-010, but the source does not say it was asked.
5. **sql-nulls** (9 rows). Opening: row counts of joins where keys contain NULL (SQL-007), or books not yet returned (SQL-021, SQL-030). Then: return NULL for a user's last event (SQL-047); the top-level employee with no manager must still appear, so use a LEFT self join (SQL-012); exclude products with fewer than three earlier sales (SQL-013).
6. **sql-dedup-latest** (duplicates, latest row; 7 rows). Opening: delete duplicates keeping the smallest id (SQL-009) or return duplicate rows (SQL-063). Then: dedupe with ROW_NUMBER before a full outer join when two sources both have duplicates (SQL-062); current state from an event log (SQL-038).
7. **sql-optimization** (7 rows). Opening: UNION versus UNION ALL, which is faster (SQL-026), or "how do you optimize SQL" (SQL-016). Then: rewrite to scan tables fewer times (SQL-035); optimize a history table update (SQL-065); table and query design questions after a data model (SQL-049).
8. **sql-cte-subquery** (6 rows). Opening: a task that needs one subquery or temp table (SQL-072), or chained CTEs (SQL-005). Then: say that the CTEs could be subqueries (SQL-005); subquery versus CTE versus correlated subquery (SQL-071); remove needless CTEs to cut scans (SQL-035).
9. **sql-gaps-islands** (streaks, sessions, intervals; 5 rows). Opening: consecutive logins or 7 straight days (SQL-015, SQL-048). Then: several events on one day, streaks longer than the target (SQL-048 question page); consecutive full weeks instead of days (SQL-036); overlapping intervals (SQL-057).
10. **sql-window-lag** (LAG, LEAD; 4 rows, tied with sql-self-join, sql-running-total, new:sql-set-logic and new:sql-anti-join). Opening: month-over-month growth (SQL-011) or time to the next event (SQL-047). Then: fixed tie-breaking and NULL for the last event (SQL-047); average of the previous three rows (SQL-013); then show it in a dashboard (SQL-013).

Other follow-ups worth testing:

- After a correct SQL answer at Amazon BIE, the next question turned to how to show the result in a dashboard (SQL-013). [Medium](https://medium.com/@mdmoseena22/my-amazon-bie-interview-experience-a-complete-technical-and-behavioral-guide-0d5de30e3cff)
- At Home Depot the SQL was graded on explaining the bug, and on asking questions about data the candidate had never seen (SQL-080). [PracHub](https://prachub.com/interview-experiences/home-depot-business-analyst-interview-experience-manager-merged-two-rounds-into-one)
- At Meta, one candidate had requirements and edge cases added partway through and had to change approach (SQL-044). [Interview Query](https://www.interviewquery.com/guides/meta-data-engineer)
- "How would you test this?" and "explain the query plan" did not appear as reported follow-ups in any row. The nearest are "explain which rows this returns" (SQL-052) and "explain the logical order of execution" (SQL-079).
- "Performance on a billion rows" did not appear in those words; speed came up as UNION ALL, fewer scans, partitions and general "optimize this" (SQL-026, SQL-035, SQL-051, SQL-064, SQL-065).

### Inferences

- The follow-up most worth drilling is the grain change ("what if one row maps to many"), because it turns a correct query into a double-counting bug, and it showed up at Amazon (SQL-006) and in Coinbase's reconciliation (SQL-062).
- "Any other solution?" is a common way to probe depth, so each study answer should come with a second method (window function versus self join or subquery, CTE versus subquery).
- Practicing the spoken part matters: in several rows (SQL-004, SQL-016, SQL-052, SQL-071, SQL-079, SQL-080) the question is an explanation, not a query.

### Gaps

- Most prep vendor rows list no follow-ups, so the follow-up counts are a floor, not a rate.
- No source in this run reported "how would you test this query" or "read this EXPLAIN plan" as a follow-up, even though prep guides often suggest them.

## Key question 3: How deep do they go per role?

### Takeaway

Analysts get 1 to 3 table aggregation, rates, latest row and "find the bug" tasks, graded heavily on explanation. BI engineers at Amazon get 5 to 7 queries in a round across joins with NULLs, dedup, ranking, LAG and self joins, then a dashboard question. Analytics engineers get fewer but longer sets, built with chained CTEs and tied to grain. Data engineers get the most and the hardest: timed sets (Meta: about 5 in 25 minutes), streaks and sessions, cumulative tables, reconciliation, debugging broken queries, and spoken questions on speed, SCD and idempotency.

### Cited Findings

Rows by role (from the table; one India intern row included in BIE): data engineer 55, business intelligence engineer 15, data analyst and business analyst 12, product analyst 3, analytics engineer 2. Counted from the Role column.

- **Data analyst and senior data analyst.** Capital One's test has one SQL task, easy to medium, needing one subquery or temp table (SQL-072), plus a procedural reservation problem in some versions (SQL-073). Live tasks elsewhere are rates and summaries on one or a few tables (SQL-075, SQL-078, SQL-081, SQL-082, SQL-083), a gap-free month report (SQL-077), or debugging a join (SQL-080). eBay's screen asked for logical query order along with the query (SQL-079). Home Depot's team cared more about clear explanation than about technical depth, in the candidate's words. [PracHub Capital One](https://prachub.com/interview-experiences/capital-one-senior-data-analyst-interview-experience-a-70-minute-15-question-oa-with-excel-sql-and-stats), [PracHub Home Depot](https://prachub.com/interview-experiences/home-depot-business-analyst-interview-experience-manager-merged-two-rounds-into-one)
- **Business intelligence engineer (Amazon).** One onsite round had 6 SQL items (SQL-007 to SQL-012) and then a second SQL item with a dashboard follow-up in the manager round (SQL-013). Another onsite had two items on set logic and event pairing (SQL-001, SQL-002). Screens are 1 to 3 items with "any other solution" probes (SQL-003 to SQL-006). Tests mix multiple choice with 2 coding questions (round-level list).
- **Analytics engineer.** Question-level rows are few (SQL-041, SQL-087, both daily active counts). Round-level: Instacart asked about 7 questions in an hour with CTE chains and window functions; Coinbase's senior screen had 4 SQL and 2 Python questions. [PracHub Instacart](https://prachub.com/interview-experiences/instacart-analytics-engineer-interview-experience-seven-sql-questions-in-an-hour-then-a-three-interview-final-loop), [Blind Coinbase](https://www.teamblind.com/post/coinbase-final-11-interviews-senior-analytics-engineer-role-gxrds7o5)
- **Data engineer.** Meta's screen: 60 minutes in two halves, 5 SQL questions in about 25 minutes and then 5 Python questions in about 25 minutes, with at least 3 right in each half to pass, according to Aced (checked 2026-12-23; candidate accounts quoted in the same guide describe other splits). [Aced](https://www.aced.io/guides/meta-data-engineer-interview) Question themes: library and bookstore schemas (SQL-021 to SQL-031, SQL-042), cumulative metrics (SQL-034, SQL-037), streaks and sessions (SQL-015, SQL-036, SQL-043, SQL-048, SQL-057), debugging Hive (SQL-051, SQL-053), string parsing (SQL-054, SQL-055), reconciliation (SQL-060, SQL-062), history tables (SQL-056, SQL-065), and spoken speed and design questions (SQL-016, SQL-026, SQL-035, SQL-049, SQL-071). At IC6 the SQL was a single four-table "popular product" query after a dashboard, a data model and a pipeline design in the same screen (SQL-040).

### Inferences

- For the owner's analyst and BI applications, the deepest likely SQL is Amazon BIE's 6-question set; drilling joins with NULLs and duplicates, dedup, Nth highest, LAG growth and a self join covers all of it.
- For data engineer applications, speed is the hard part, not difficulty: Meta reports stress the clock more than the puzzles.

### Gaps

- Only two question-level analytics engineer rows; the AE depth above leans on round-level reports.
- No question-level rows for statistical and data specialist titles or for technology product analyst titles beyond Remitly.

## Key question 4: Which employers publish what their SQL round covers?

### Takeaway

No employer in the target list publishes question-level SQL content. A few publish the shape of the round (Amazon for data roles; Recidiviz and Bold Orange in postings), and Navy Federal publishes interview rules but no SQL scope. For Meta, Capital One, Coinbase, Affirm, Comcast, Stripe and Airbnb, the round content comes only from candidate reports and prep vendors.

### Cited Findings

- Amazon's own prep page for data roles (university hires) says technical interviews mix verbal and coding exercises with no brain teasers, and that data engineers need SQL, ETL and data modeling plus a scripting language. It names no SQL topics. [Amazon interview prep for data roles](https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/university/data) (official; from coverage-ae-de.md)
- Meta: no public official page was found. Prepfully says Meta tells candidates to focus on basic SQL constructs (joins, subqueries, aggregation, filters, CASE) and that NULL handling is checked. This is a vendor's account of recruiter material. [Prepfully](https://prepfully.com/interview-guides/meta-data-engineer)
- Capital One: no official SQL page was found. The test shape that candidates describe (1 SQL task plus 14 quiz tasks, 70 minutes) matches CodeSignal's published Data Analytics Assessment framework. [CodeSignal DAA framework](https://discover.codesignal.com/rs/659-AFH-023/images/Data-Analytics-Skills-Evaluation-Framework-CodeSignal-Skills-Evaluation-Lab-Short.pdf) (vendor document; from coverage-analyst.md)
- Navy Federal's interview guidance asks candidates not to use AI tools in interviews and describes panel interviews, with no SQL scope. [Navy Federal interview guidance](https://jobs.navyfederal.org/hcmUI/CandidateExperience/en/sites/nfcu/pages/interview-guidance) (official; from coverage-analyst.md)
- Postings that state the SQL round: Recidiviz's data analyst form says "technical live coding interviews in SQL & Python (Pandas library)"; Bold Orange's Snowflake data engineer posting asks for SQL you can write, debug and optimize, and bars AI use in its interviews. (From coverage-analyst.md and coverage-ae-de.md; posting files `career-data/reports/035-recidiviz-2026-12-18.md` and the [Bold Orange posting](https://jobs.lever.co/bold-orange/187d856b-a86c-4cb9-9763-cefe867dc87c).)
- Freddie Mac and Fannie Mae: no question-level SQL report or official SQL scope was found in this run.

### Inferences

- For study purposes, the candidate-report rows above are the best available evidence for every named employer; none can be checked against an official question list.

### Gaps

- No official prep page for Capital One, Coinbase, Affirm, Comcast, Stripe or Airbnb SQL rounds turned up in searches; if one exists it was not indexed.

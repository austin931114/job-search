// Study guide sections first written for analyst-prep. html sections keep their markup; blocks sections are data.
// Links between pages carry no role; the guide page adds the reader's role.
window.GUIDE = (window.GUIDE || []).concat([
  {
    "id": "ana-sql",
    "title": "SQL",
    "roles": [
      "analyst"
    ],
    "topics": [
      "sql"
    ],
    "order": 1,
    "from": "analyst-prep/guide.html#sql",
    "sub": "Named in the Freddie Mac, Fairfax County, and Navy Federal postings, and the most common live exercise for analyst roles.",
    "when": "About 45 minutes with the quiz and SQL scenarios",
    "tag": "<span class=\"tag src-advice\">Documented</span>",
    "sources": 0,
    "html": "      <div class=\"card\">\n        <div class=\"callout\">\n          <span class=\"label\">In one minute</span>\n          <ul>\n            <li>A query runs in this order: FROM and JOIN, WHERE, GROUP BY, HAVING, SELECT, ORDER BY, LIMIT. That is why WHERE cannot use an alias or an aggregate.</li>\n            <li>Before any join, say the grain of each table: what one row means.</li>\n            <li>NULL is not equal to anything, even NULL. Test it with IS NULL.</li>\n            <li>A window function adds a value to every row without collapsing them. Filter on it in an outer query or CTE.</li>\n            <li>Most analyst SQL questions ask for a total by group, often by date, or a ratio. Practice those first.</li>\n          </ul>\n        </div>\n        <h3>Joins and grain <span class=\"tier tier-more\">More important</span></h3>\n        <p class=\"small muted\">Evidence: Recidiviz's analyst application form says the role has live SQL coding interviews. Capital One candidates describe a timed test with 1 SQL task (3 of the 5 accounts that name the test; Medium). Of 30 SQL questions counted in 11 data analyst interviews, 12 asked for a total by group and 7 for a ratio (<a href=\"https://learnsql.com/blog/sql-metrics-real-interviews\">LearnSQL</a>; a small Bay Area sample).</p>\n        <div class=\"tw\"><table>\n          <tr><th>Join</th><th>Keeps</th><th>Typical use</th></tr>\n          <tr><td>INNER JOIN</td><td>Rows with a match on both sides</td><td>Orders with their customer details</td></tr>\n          <tr><td>LEFT JOIN</td><td>Every left row; NULLs where the right has no match</td><td>Customers who never ordered: add <code>WHERE right.key IS NULL</code></td></tr>\n          <tr><td>Self join</td><td>A table joined to itself</td><td>January status next to February status for the same loan</td></tr>\n        </table></div>\n        <div class=\"callout\">\n          <span class=\"label\">Say it in 60 seconds</span>\n          <p><b>What is the difference between an inner join and a left join, and how can a join go wrong?</b></p>\n          <p>An inner join keeps only the rows that match on both sides. A left join keeps every row of the left table and fills the right side with NULL where nothing matches. That is how I find customers who never ordered: I start from customers, left join orders, and keep the rows where the order ID is NULL. Before any join I say the grain of each table, meaning what one row stands for. If the customer table has one row per customer but the address table has several, the join repeats customers and every sum comes out too high. So I compare row counts before and after the join. One more trap: a condition on the right table in WHERE removes the NULL rows and quietly turns a left join into an inner join, so that condition belongs in ON.</p>\n        </div>\n        <p class=\"small\"><b>Key terms:</b> <b>Grain</b>: what one row of a table stands for, such as one loan in one month. <b>Inner join</b>: keeps only rows that match on both sides. <b>Left join</b>: keeps every row of the left table, with NULLs where the right side has no match. <b>Fan-out</b>: a join that repeats rows because its key is not unique on one side.</p>\n        <h3>Window functions <span class=\"tier tier-less\">Less important</span></h3>\n        <p class=\"small muted\">Evidence: Onebrief's BI analyst posting names window functions. Ranks, running totals, moving averages and percent changes were 7 of the 30 questions in the LearnSQL count.</p>\n        <div class=\"tw\"><table class=\"kv\">\n          <tr><td><code>ROW_NUMBER()</code></td><td>1, 2, 3 with no ties. Latest row per loan: <code>ORDER BY as_of DESC</code>, keep 1</td></tr>\n          <tr><td><code>RANK()</code>, <code>DENSE_RANK()</code></td><td>Ties share a rank. RANK skips after a tie (1, 1, 3); DENSE_RANK does not (1, 1, 2)</td></tr>\n          <tr><td><code>LAG(x)</code>, <code>LEAD(x)</code></td><td>The value from the row before or after: month-over-month change</td></tr>\n          <tr><td><code>SUM(x) OVER (PARTITION BY ... ORDER BY ...)</code></td><td>Running total within each group</td></tr>\n        </table></div>\n        <h3>How to work a live SQL question <span class=\"tier tier-more\">More important</span></h3>\n        <p class=\"small muted\">Evidence: Recidiviz describes a 45 minute technical interview, or a take-home with a follow-up interview (<a href=\"https://www.recidiviz.org/careers\">careers page</a>, read 2026-12-23). CodeSignal's analytics test, which Capital One candidates describe, allows 70 minutes and does not expect everyone to finish every task (<a href=\"https://discover.codesignal.com/rs/659-AFH-023/images/Data-Analytics-Skills-Evaluation-Framework-CodeSignal-Skills-Evaluation-Lab-Short.pdf\">vendor paper</a>, 2021).</p>\n        <ol>\n          <li>Restate the output: which columns, one row per what.</li>\n          <li>Ask about edge cases: ties, NULLs, rows that leave the data, time zones.</li>\n          <li>Build in steps, one CTE at a time, and check the row count at each step.</li>\n          <li>Trace the sample rows by hand and compare with what you expect.</li>\n        </ol>\n        <div class=\"callout\">\n          <span class=\"label\">Say it in 60 seconds</span>\n          <p><b>Here is a table of loan applications. How would you find the approval rate by channel for each month?</b></p>\n          <p>First I restate the output: one row per channel and month, with the number of applications, the number approved and the rate. Then I ask two questions. Can one application appear twice, for example after a resubmission? And does approved mean the first decision or the final one? I would group by channel and month, count all rows, and sum a CASE expression that is 1 when the status is approved. I divide with a decimal, so integer division cannot round the rate down to zero. Before I trust it, I compare the total row count with the raw table and trace two or three applications by hand. If I join a table of channel names, I check that the join does not repeat applications, because that would inflate both counts.</p>\n        </div>\n        <p class=\"small\"><b>Key terms:</b> <b>Conditional aggregation</b>: a sum or count of a CASE expression, such as <code>SUM(CASE WHEN status = 'approved' THEN 1 ELSE 0 END)</code>. <b>CTE</b> (common table expression): a named step written with WITH, so you can build and check a query one piece at a time. <b>Integer division</b>: dividing two whole numbers, which some databases round down, so 5 / 2 gives 2.</p>\n        <div class=\"callout trap\">\n          <span class=\"label\">Common trap</span>\n          <p><code>NOT IN (subquery)</code> returns no rows at all if the subquery returns a NULL. Use <code>NOT EXISTS</code> or a LEFT JOIN with IS NULL. Integer division also bites: in PostgreSQL <code>5 / 2</code> is 2, so multiply by <code>100.0</code> before dividing.</p>\n        </div>\n      </div>\n      <div class=\"card recall\">\n        <h3>Check yourself</h3>\n        <p class=\"muted small\">Answer out loud first, then open the answer.</p>\n        <details><summary>Why does <code>WHERE SUM(amount) &gt; 1000</code> fail?</summary><p class=\"ans\">WHERE runs before grouping, so no group total exists yet. Use HAVING.</p></details>\n        <details><summary>A LEFT JOIN returns fewer rows than the left table has. What likely happened?</summary><p class=\"ans\">A condition on the right table sits in WHERE, which removes the rows where it is NULL. Move it into the ON clause.</p></details>\n        <details><summary>Three reps tie for first. Which function keeps all three and gives the next rep rank 2?</summary><p class=\"ans\">DENSE_RANK.</p></details>\n        <div class=\"row\" style=\"margin-top:0.9rem\"><a class=\"btn primary\" href=\"quiz.html?topics=sql&amp;count=all&amp;start=1\">Quiz me on SQL (15 questions) <span class=\"arrow\" aria-hidden=\"true\">→</span></a><a class=\"btn\" href=\"scenarios.html?types=sql\">SQL exercises (6)</a></div>\n      </div>\n      <div class=\"card learn\" data-media=\"ana-sql\"></div>\n"
  },
  {
    "id": "ana-stats",
    "title": "Statistics and experiments",
    "roles": [
      "analyst",
      "bi-ae"
    ],
    "topics": [
      "stats"
    ],
    "order": 2,
    "from": "analyst-prep/guide.html#stats",
    "sub": "Named in the Freddie Mac quantitative and Fairfax County postings, and behind any A/B test or survey question.",
    "when": "About 35 minutes with the quiz",
    "tag": "<span class=\"tag src-advice\">Documented</span>",
    "sources": 0,
    "html": "      <div class=\"card\">\n        <div class=\"callout\">\n          <span class=\"label\">In one minute</span>\n          <ul>\n            <li>A p-value is the chance of data this extreme if there were no effect. It is not the chance the effect is real.</li>\n            <li>A 95% confidence interval that includes zero means the result is not significant at 5%.</li>\n            <li>Before reading an experiment, check that the groups have the planned sizes.</li>\n            <li>Association is not cause. Name what else could drive both variables.</li>\n          </ul>\n        </div>\n        <h3>Errors in a test</h3>\n        <div class=\"tw\"><table>\n          <tr><th></th><th>No real effect</th><th>Real effect</th></tr>\n          <tr><td>Test says effect</td><td>Type I error (false positive), rate alpha</td><td>Correct; probability is power</td></tr>\n          <tr><td>Test says no effect</td><td>Correct</td><td>Type II error (false negative), rate beta</td></tr>\n        </table></div>\n        <h3>Reading a result</h3>\n        <div class=\"tw\"><table class=\"kv\">\n          <tr><td>Effect size</td><td>Report the difference with its unit: \"1.1 percentage points\", not \"1.8% better\"</td></tr>\n          <tr><td>Interval</td><td>Give the range: \"-0.2 to +2.4 points\". Wide intervals mean you need more data</td></tr>\n          <tr><td>Segments</td><td>A total can reverse inside every segment when the mix differs (Simpson's paradox). Split by the main segments</td></tr>\n          <tr><td>Regression</td><td>A coefficient is the change in the outcome per unit of the input, holding the others fixed. It is not proof of cause</td></tr>\n        </table></div>\n        <div class=\"callout trap\">\n          <span class=\"label\">Common trap</span>\n          <p>\"p = 0.04, so there is a 96% chance the new page works.\" The p-value is computed assuming no effect; it says nothing directly about the chance the effect is real.</p>\n        </div>\n      </div>\n      <div class=\"card recall\">\n        <h3>Check yourself</h3>\n        <details><summary>A 50/50 test has 50,210 and 44,950 users. What do you do first?</summary><p class=\"ans\">Treat it as a sample ratio mismatch: find out why users were lost or misassigned before reading the lift.</p></details>\n        <details><summary>What raises power?</summary><p class=\"ans\">A larger sample, a larger true effect, a higher alpha, or less noise in the metric.</p></details>\n        <div class=\"row\" style=\"margin-top:0.9rem\"><a class=\"btn primary\" href=\"quiz.html?topics=stats&amp;count=all&amp;start=1\">Quiz me on statistics (10 questions) <span class=\"arrow\" aria-hidden=\"true\">→</span></a></div>\n      </div>\n      <div class=\"card learn\" data-media=\"ana-stats\"></div>\n"
  },
  {
    "id": "ana-excel",
    "title": "Excel",
    "roles": [
      "analyst",
      "bi-ae"
    ],
    "topics": [
      "excel",
      "analysis"
    ],
    "order": 3,
    "from": "analyst-prep/guide.html#excel",
    "sub": "Named in the Freddie Mac credit risk and Fairfax County postings.",
    "when": "About 20 minutes with the quiz",
    "tag": "<span class=\"tag src-advice\">Documented</span>",
    "sources": 0,
    "html": "      <div class=\"card\">\n        <div class=\"callout\">\n          <span class=\"label\">In one minute</span>\n          <ul>\n            <li>VLOOKUP defaults to approximate match. For IDs, pass FALSE, or use XLOOKUP, which defaults to exact.</li>\n            <li>SUMIFS puts the sum range first, then pairs of range and condition.</li>\n            <li><code>$E$1</code> stays fixed when you fill a formula down.</li>\n            <li>A lookup that fails on keys that look equal usually has a stray space. TRIM both sides.</li>\n          </ul>\n        </div>\n        <div class=\"tw\"><table class=\"kv\">\n          <tr><td><code>=XLOOKUP(id, ids, names, \"Not found\")</code></td><td>Exact match, any direction, with a message when nothing matches</td></tr>\n          <tr><td><code>=INDEX(names, MATCH(id, ids, 0))</code></td><td>The same in any Excel version. The 0 means exact</td></tr>\n          <tr><td><code>=SUMIFS(amount, region, \"East\", month, \"Mar\")</code></td><td>Sum with several conditions</td></tr>\n          <tr><td><code>=UNIQUE(range)</code></td><td>Distinct values, spilled into cells below</td></tr>\n          <tr><td>PivotTable, Show Values As</td><td>% of Grand Total, running total, difference from, without changing the data</td></tr>\n        </table></div>\n        <div class=\"callout trap\">\n          <span class=\"label\">Common trap</span>\n          <p>A PivotTable does not change when the data changes until you refresh it.</p>\n        </div>\n      </div>\n      <div class=\"card recall\">\n        <h3>Check yourself</h3>\n        <details><summary>VLOOKUP returns prices for IDs that are not in the list. Why?</summary><p class=\"ans\">The fourth argument is missing, so it runs approximate match and returns the nearest smaller ID.</p></details>\n        <div class=\"row\" style=\"margin-top:0.9rem\"><a class=\"btn primary\" href=\"quiz.html?topics=excel&amp;count=all&amp;start=1\">Quiz me on Excel (8 questions) <span class=\"arrow\" aria-hidden=\"true\">→</span></a></div>\n      </div>\n      <div class=\"card learn\" data-media=\"ana-excel\"></div>\n"
  },
  {
    "id": "ana-bi",
    "title": "Power BI and Tableau",
    "roles": [
      "analyst",
      "bi-ae"
    ],
    "topics": [
      "bi"
    ],
    "order": 4,
    "from": "analyst-prep/guide.html#bi",
    "sub": "Power BI is named in the Fairfax County posting; Tableau and MicroStrategy in the Freddie Mac credit risk posting.",
    "when": "About 30 minutes with the quiz",
    "tag": "<span class=\"tag src-advice\">Documented</span>",
    "sources": 0,
    "html": "      <div class=\"card\">\n        <div class=\"callout\">\n          <span class=\"label\">In one minute</span>\n          <ul>\n            <li>Model as a star: one fact table of events, joined to dimension tables that describe them.</li>\n            <li>A measure is computed when a visual asks for it, in that visual's filter context. A calculated column is computed per row at refresh.</li>\n            <li><code>CALCULATE</code> changes the filter context. Percent of total: <code>DIVIDE([Sales], CALCULATE([Sales], ALL(Region)))</code>.</li>\n            <li>Tableau's FIXED expression ignores the view's dimensions and is computed before dimension filters.</li>\n          </ul>\n        </div>\n        <div class=\"tw\"><table>\n          <tr><th>Question</th><th>Power BI</th><th>Tableau</th></tr>\n          <tr><td>Value per customer regardless of the view</td><td>Measure with CALCULATE and ALLEXCEPT, or a calculated column</td><td><code>{FIXED [Customer ID] : ...}</code></td></tr>\n          <tr><td>Two dates to one date table</td><td>One active relationship; USERELATIONSHIP in a measure for the other</td><td>Relationships or a date scaffold</td></tr>\n          <tr><td>Each user sees only their rows</td><td>Row-level security roles</td><td>User filters or row-level policies</td></tr>\n          <tr><td>Keep history when attributes change</td><td colspan=\"2\">Type 2 slowly changing dimension: a new row per version with dates</td></tr>\n        </table></div>\n        <h3>Dashboard design for a reader</h3>\n        <ul>\n          <li>Start from the decision the reader must make, then pick three to five measures.</li>\n          <li>Put the headline number first, its trend next, and detail on a second page.</li>\n          <li>Label units and the date the data was refreshed.</li>\n        </ul>\n        <div class=\"callout trap\">\n          <span class=\"label\">Common trap</span>\n          <p>A measure that shows the same value in every row usually means the visual's filter does not reach the measure's table: check the relationship and its direction.</p>\n        </div>\n      </div>\n      <div class=\"card recall\">\n        <h3>Check yourself</h3>\n        <details><summary>In a one-to-many relationship, which side is the dimension?</summary><p class=\"ans\">The one side.</p></details>\n        <details><summary>A Tableau dimension filter does not change a FIXED calculation. How do you make it apply?</summary><p class=\"ans\">Add the filter to context.</p></details>\n        <div class=\"row\" style=\"margin-top:0.9rem\"><a class=\"btn primary\" href=\"quiz.html?topics=bi&amp;count=all&amp;start=1\">Quiz me on BI (8 questions) <span class=\"arrow\" aria-hidden=\"true\">→</span></a></div>\n      </div>\n      <div class=\"card learn\" data-media=\"ana-bi\"></div>\n"
  },
  {
    "id": "ana-case",
    "title": "Business cases",
    "roles": [
      "analyst",
      "bi-ae"
    ],
    "topics": [
      "case"
    ],
    "order": 5,
    "from": "analyst-prep/guide.html#case",
    "sub": "Capital One's business analyst process centers on case interviews.",
    "when": "About 60 minutes with the case scenarios",
    "tag": "<span class=\"tag src-emp\">Employer page</span>",
    "sources": 0,
    "html": "      <div class=\"card\">\n        <div class=\"callout\">\n          <span class=\"label\">In one minute</span>\n          <ul>\n            <li>Capital One describes its cases as practical business problems, with \"a good deal of math\".</li>\n            <li>It says the process matters as much as the answer, and the answer should be a recommendation with the reasons.</li>\n            <li>Clarify, structure, compute out loud, recommend, then name risks and a next step.</li>\n          </ul>\n        </div>\n        <h3>Structures that fit most finance cases</h3>\n        <div class=\"tw\"><table class=\"kv\">\n          <tr><td>Profit</td><td>Revenue - cost; revenue = customers x spend per customer x rate</td></tr>\n          <tr><td>Break-even</td><td>Fixed cost / margin per unit</td></tr>\n          <tr><td>Payback</td><td>Upfront cost / yearly net per unit</td></tr>\n          <tr><td>Card product</td><td>Interchange + interest + fees - rewards - credit losses - funding - acquisition cost</td></tr>\n        </table></div>\n        <h3>Mental math to practice</h3>\n        <ul>\n          <li>Percent of a large number: 1.5% of $12,000 = $180. 0.13% of $50 million = $65,000.</li>\n          <li>Ratios: $150 / $60 = 2.5. Divide both by the same number first.</li>\n          <li>Write units on every number you say.</li>\n        </ul>\n        <div class=\"callout trap\">\n          <span class=\"label\">Common trap</span>\n          <p>Jumping into math before agreeing on the goal. Ask what the business owner wants to decide and by when.</p>\n        </div>\n        <p class=\"small muted\">Capital One also says some positions include an online assessment before interviews, and that interviews are by video. It says not to discuss your resume during a case.</p>\n      </div>\n      <div class=\"card recall\">\n        <h3>Check yourself</h3>\n        <details><summary>Spend is $12,000 a year, interchange 2.0%, rewards 1.5%, acquisition $150. What is the payback?</summary><p class=\"ans\">$240 - $180 = $60 a year, so 2.5 years.</p></details>\n        <div class=\"row\" style=\"margin-top:0.9rem\"><a class=\"btn primary\" href=\"quiz.html?topics=case&amp;count=all&amp;start=1\">Quiz me on cases (8 questions) <span class=\"arrow\" aria-hidden=\"true\">→</span></a><a class=\"btn\" href=\"scenarios.html?types=case,rank\">Case scenarios</a></div>\n      </div>\n      <div class=\"card learn\" data-media=\"ana-case\"></div>\n"
  },
  {
    "id": "ana-pay",
    "title": "Payment networks",
    "roles": [
      "analyst"
    ],
    "topics": [
      "payments"
    ],
    "order": 6,
    "from": "analyst-prep/guide.html#pay",
    "sub": "Background for the Global Payment Network team.",
    "when": "About 25 minutes with the quiz",
    "tag": "<span class=\"tag src-advice\">Documented</span>",
    "sources": 0,
    "html": "      <div class=\"card\">\n        <div class=\"callout\">\n          <span class=\"label\">In one minute</span>\n          <ul>\n            <li>Capital One completed its all-stock acquisition of Discover on May 18, 2025.</li>\n            <li>Its 2025 10-K says the Global Payment Network includes Discover Network, PULSE, Diners Club International, and Network Partners, and sits in the Consumer Banking segment.</li>\n            <li>In a four-party network the merchant's bank pays interchange to the issuer. In Discover's three-party model the network is also issuer and acquirer, and the 10-K calls the counterpart an issuer rate.</li>\n          </ul>\n        </div>\n        <div class=\"tw\"><table>\n          <tr><th>Party</th><th>Role in a card purchase</th></tr>\n          <tr><td>Cardholder</td><td>Pays with the card</td></tr>\n          <tr><td>Issuer</td><td>The cardholder's bank; approves the purchase and earns interchange</td></tr>\n          <tr><td>Network</td><td>Routes the authorization and settlement; sets interchange; earns network fees</td></tr>\n          <tr><td>Acquirer</td><td>The merchant's bank; pays the merchant and charges a merchant discount</td></tr>\n          <tr><td>Merchant</td><td>Accepts the card and pays the merchant discount</td></tr>\n        </table></div>\n        <h3>Regulation II (debit)</h3>\n        <p>The rule text caps debit interchange for issuers with $10 billion or more in assets at 21 cents plus 5 basis points of the transaction, plus up to 1 cent for fraud prevention. On October 26, 2026 the Eighth Circuit affirmed a judgment vacating the 21-cent cap; a law firm summary says it does not take effect until the court's mandate issues. Say \"the rule text sets\", and check the status before your interview. Regulation II covers debit only.</p>\n        <div class=\"callout trap\">\n          <span class=\"label\">Common trap</span>\n          <p>Treating network fees and interchange as the same money. Interchange goes to the issuer; network fees go to the network.</p>\n        </div>\n      </div>\n      <div class=\"card recall\">\n        <h3>Check yourself</h3>\n        <details><summary>A merchant asks to cut the network fee from 0.13% to 0.10%. How much must its volume grow to keep fee revenue flat?</summary><p class=\"ans\">0.13 / 0.10 = 1.3, so 30%.</p></details>\n        <div class=\"row\" style=\"margin-top:0.9rem\"><a class=\"btn primary\" href=\"quiz.html?topics=payments&amp;count=all&amp;start=1\">Quiz me on payments (8 questions) <span class=\"arrow\" aria-hidden=\"true\">→</span></a></div>\n      </div>\n      <div class=\"card learn\" data-media=\"ana-pay\"></div>\n"
  },
  {
    "id": "ana-credit",
    "title": "Mortgage credit risk",
    "roles": [
      "analyst"
    ],
    "topics": [
      "credit"
    ],
    "order": 7,
    "from": "analyst-prep/guide.html#credit",
    "sub": "The credit risk posting asks for \"credit risk, financial risk, and the mortgage life cycle\"; the quantitative posting for EAD, PD, and LGD models.",
    "when": "About 50 minutes with the quiz",
    "tag": "<span class=\"tag src-advice\">Documented</span>",
    "sources": 0,
    "html": "      <div class=\"card\">\n        <div class=\"callout\">\n          <span class=\"label\">In one minute</span>\n          <ul>\n            <li>LTV is loan / value; DTI is monthly debt payments / gross monthly income; credit scores run 300 to 850.</li>\n            <li>Expected loss = PD x LGD x EAD.</li>\n            <li>Compare loan vintages at the same age, not the same calendar month.</li>\n            <li>Under CECL, lenders reserve for expected credit losses over the contractual term from day one.</li>\n          </ul>\n        </div>\n        <h3>Freddie Mac's single-family loan-level dataset</h3>\n        <ul>\n          <li>Public, free with registration, loans from 1999 onward; about 56 million loans through June 30, 2026, per the July 2026 user guide.</li>\n          <li>Origination file: credit score, LTV, CLTV, DTI, loan purpose, property type. DTI values above 65% are not reported.</li>\n          <li>Monthly performance file: unpaid balance, delinquency status in months, zero balance codes for payoff, short sale, REO.</li>\n        </ul>\n        <h3>Credit risk transfer</h3>\n        <p>Freddie Mac began CRT in 2013. STACR notes and ACIS insurance pass part of the credit risk on reference pools to private investors. The CRT handbook reports more than $115 billion of risk transferred on more than $3.5 trillion of loans as of July 2025.</p>\n        <h3>Regulation and limits</h3>\n        <div class=\"tw\"><table class=\"kv\">\n          <tr><td>Conforming loan limit</td><td>2027 baseline for one-unit homes: $855,400, up from $832,750 (FHFA, 2026-11-24)</td></tr>\n          <tr><td>Capital</td><td>FHFA's Enterprise Regulatory Capital Framework, final rule December 17, 2020</td></tr>\n          <tr><td>Model risk</td><td>FHFA Advisory Bulletin 2013-07 sets model risk management expectations</td></tr>\n        </table></div>\n        <div class=\"callout trap\">\n          <span class=\"label\">Common trap</span>\n          <p>Reporting a calendar delinquency rate that falls because many new loans entered the book. New loans have not had time to go late; compare by vintage.</p>\n        </div>\n      </div>\n      <div class=\"card recall\">\n        <h3>Check yourself</h3>\n        <details><summary>$300 million pool, PD 1.5%, severity 25%. Expected loss?</summary><p class=\"ans\">$1.125 million.</p></details>\n        <details><summary>A loan was current in January and paid off in February. Is it in the January-to-February roll rate?</summary><p class=\"ans\">It depends on your definition; say which. With an inner join on February rows it drops out of the base.</p></details>\n        <div class=\"row\" style=\"margin-top:0.9rem\"><a class=\"btn primary\" href=\"quiz.html?topics=credit&amp;count=all&amp;start=1\">Quiz me on credit (15 questions) <span class=\"arrow\" aria-hidden=\"true\">→</span></a></div>\n      </div>\n      <div class=\"card learn\" data-media=\"ana-credit\"></div>\n"
  },
  {
    "id": "ana-sales",
    "title": "Sales operations",
    "roles": [
      "analyst"
    ],
    "topics": [
      "salesops"
    ],
    "order": 8,
    "from": "analyst-prep/guide.html#sales",
    "sub": "The Cisco posting (closed to new applications by 2026-12-23) stressed sales operations, process optimization, program execution, and licensing and order support.",
    "when": "About 25 minutes with the quiz",
    "tag": "<span class=\"tag src-advice\">Documented</span>",
    "sources": 0,
    "html": "      <div class=\"card\">\n        <div class=\"callout\">\n          <span class=\"label\">In one minute</span>\n          <ul>\n            <li>Forecast categories, such as Pipeline, Best Case, Commit, and Closed, group deals by confidence. In Salesforce each stage maps to one.</li>\n            <li>Pipeline coverage = open pipeline / remaining quota. Needed coverage is about 1 / win rate.</li>\n            <li>Bookings, revenue, ARR, and RPO measure different things; use the company's definitions.</li>\n          </ul>\n        </div>\n        <div class=\"tw\"><table class=\"kv\">\n          <tr><td>Bookings</td><td>Value of contracts signed in the period</td></tr>\n          <tr><td>Revenue</td><td>Amount recognized in the period under accounting rules</td></tr>\n          <tr><td>ARR</td><td>Yearly value of recurring contracts at a point in time</td></tr>\n          <tr><td>RPO</td><td>Contracted revenue not yet recognized; Cisco reported $31.5 billion at the end of fiscal 2022</td></tr>\n        </table></div>\n        <h3>Posting details</h3>\n        <p>Job 2023574 (closed to new applications when checked on 2026-12-23) was on the Cisco Workspace for Government team in Reston. It asked for 5 years of related experience or a master's degree, experience in sales operations, process optimization, and program execution, and preferred an active Secret clearance, Cisco Smart Licensing, and Jira and Confluence. It named no SQL or BI tool, so expect process and tooling questions more than coding.</p>\n        <div class=\"callout trap\">\n          <span class=\"label\">Common trap</span>\n          <p>Adding Commit and Best Case as if both will close. With cumulative rollups, Best Case already includes Commit and Closed, so adding the two columns counts those deals twice. Weight categories by their historical close rates.</p>\n        </div>\n      </div>\n      <div class=\"card recall\">\n        <h3>Check yourself</h3>\n        <details><summary>Win rate 25%. How much pipeline covers a $2 million quota?</summary><p class=\"ans\">About $8 million, 4x coverage.</p></details>\n        <div class=\"row\" style=\"margin-top:0.9rem\"><a class=\"btn primary\" href=\"quiz.html?topics=salesops&amp;count=all&amp;start=1\">Quiz me on sales ops (25 questions) <span class=\"arrow\" aria-hidden=\"true\">→</span></a></div>\n      </div>\n      <div class=\"card learn\" data-media=\"ana-sales\"></div>\n"
  },
  {
    "id": "ana-ba",
    "title": "Requirements, delivery, and balance sheet risk",
    "roles": [
      "analyst"
    ],
    "topics": [
      "ba",
      "delivery"
    ],
    "order": 9,
    "from": "analyst-prep/guide.html#ba",
    "sub": "Posting 32243 asks for user stories, acceptance criteria, core banking platforms, and agile delivery.",
    "when": "About 25 minutes with the quiz",
    "tag": "<span class=\"tag src-advice\">Documented</span>",
    "sources": 0,
    "html": "      <div class=\"card\">\n        <div class=\"callout\">\n          <span class=\"label\">In one minute</span>\n          <ul>\n            <li>Scrum has three accountabilities: Product Owner, Scrum Master, and Developers. The Product Owner orders the Product Backlog.</li>\n            <li>A Sprint is one month or less. Work is done only when it meets the Definition of Done.</li>\n            <li>A good user story has acceptance criteria a tester can mark pass or fail.</li>\n            <li>For a credit union, NCUA measures interest rate risk with net economic value under rate shocks.</li>\n          </ul>\n        </div>\n        <h3>Requirements in practice</h3>\n        <div class=\"tw\"><table class=\"kv\">\n          <tr><td>User story</td><td>As a member, I want ..., so that ...</td></tr>\n          <tr><td>Acceptance criteria</td><td>Given ..., when ..., then ...</td></tr>\n          <tr><td>UAT</td><td>Business users confirm the change against the acceptance criteria</td></tr>\n          <tr><td>Traceability</td><td>Each requirement links to the test that proves it</td></tr>\n        </table></div>\n        <h3>NCUA interest rate risk</h3>\n        <p>The NEV Supervisory Test reads the +300 basis point shock. Low risk: post-shock NEV above 7% and sensitivity below 40%. Moderate: 4% to 7% or 40% to 65%. High: below 4% or above 65%. NCUA removed the extreme level in 2022, and a high classification alone does not require a Document of Resolution or a plan of action.</p>\n        <div class=\"callout trap\">\n          <span class=\"label\">Common trap</span>\n          <p>Accepting a late requirement quietly to keep a date. Write it as a backlog item and let the Product Owner decide.</p>\n        </div>\n      </div>\n      <div class=\"card recall\">\n        <h3>Check yourself</h3>\n        <details><summary>Who decides whether a late change goes into this release?</summary><p class=\"ans\">The Product Owner, who is accountable for the backlog order.</p></details>\n        <div class=\"row\" style=\"margin-top:0.9rem\"><a class=\"btn primary\" href=\"quiz.html?topics=ba&amp;count=all&amp;start=1\">Quiz me on requirements and ALM (6 questions) <span class=\"arrow\" aria-hidden=\"true\">→</span></a></div>\n      </div>\n      <div class=\"card learn\" data-media=\"ana-ba\"></div>\n"
  },
  {
    "id": "ana-gov",
    "title": "Public sector data",
    "roles": [
      "analyst"
    ],
    "topics": [
      "govdata"
    ],
    "order": 10,
    "from": "analyst-prep/guide.html#gov",
    "sub": "The role supports Domestic and Sexual Violence Services: Power BI dashboards, grant reporting, data quality, and governance.",
    "when": "About 20 minutes with the quiz",
    "tag": "<span class=\"tag src-emp\">Employer page</span>",
    "sources": 0,
    "html": "      <div class=\"card\">\n        <div class=\"callout\">\n          <span class=\"label\">In one minute</span>\n          <ul>\n            <li>The posting names Excel, SPSS, Power BI, ArcGIS, and survey software. It prefers Power BI dashboard experience and public presenting of technical data.</li>\n            <li>Client data in human services is sensitive. Use the minimum data needed and suppress small counts.</li>\n            <li>Census ACS estimates carry a 90% margin of error. Divide by 1.645 to get the standard error.</li>\n          </ul>\n        </div>\n        <div class=\"tw\"><table class=\"kv\">\n          <tr><td>Small cells</td><td>Suppress or combine counts small enough to identify a person</td></tr>\n          <tr><td>De-identification</td><td>HIPAA allows Safe Harbor, which removes 18 listed identifiers, or Expert Determination</td></tr>\n          <tr><td>Survey change</td><td>Before reading a change, check the response rate and how the survey was given</td></tr>\n          <tr><td>Seasonality</td><td>Compare with the same month last year before calling a change a trend</td></tr>\n        </table></div>\n        <div class=\"callout trap\">\n          <span class=\"label\">Common trap</span>\n          <p>Deciding two ACS estimates differ because their intervals do not overlap, or that they are the same because they do. Test the difference with its own margin of error.</p>\n        </div>\n      </div>\n      <div class=\"card recall\">\n        <h3>Check yourself</h3>\n        <details><summary>ACS margin of error is 900. What is the standard error?</summary><p class=\"ans\">900 / 1.645, about 547.</p></details>\n        <div class=\"row\" style=\"margin-top:0.9rem\"><a class=\"btn primary\" href=\"quiz.html?topics=govdata&amp;count=all&amp;start=1\">Quiz me on public sector data (4 questions) <span class=\"arrow\" aria-hidden=\"true\">→</span></a></div>\n      </div>\n      <div class=\"card learn\" data-media=\"ana-gov\"></div>\n"
  },
  {
    "id": "ana-hiring",
    "title": "Hiring stages by employer",
    "roles": [
      "analyst"
    ],
    "topics": [
      "hiring"
    ],
    "order": 11,
    "from": "analyst-prep/guide.html#hiring",
    "sub": "What each employer says about its own process. No employer here publishes a scoring rubric or pass mark.",
    "when": "About 10 minutes",
    "sources": 0,
    "html": "      <div class=\"card\">\n        <div class=\"tw\"><table class=\"stage-table\">\n          <tr><th>Employer</th><th>Stages it describes</th><th>Basis</th></tr>\n          <tr><td>Capital One</td><td>Possible online assessment; recruiter call; mini case (about 30 minutes); virtual Power Day with 2 to 3 more cases, a product strategy conversation, and 1 to 2 job fit or behavioral interviews. Some positions have an hour-long knowledge exam.</td><td><span class=\"tag src-emp\">Employer page</span> Written mainly for students and early-career hiring; a senior role may differ.</td></tr>\n          <tr><td>Freddie Mac</td><td>Apply; Talent Advisor screen; interviews with the hiring leader and team, with technical and behavioral questions tied to values and competencies; selection, offer, and reference checks.</td><td><span class=\"tag src-emp\">Employer page</span></td></tr>\n          <tr><td>Cisco</td><td>Learn; search and apply; connect; prepare; interview and assessment; what's next. About 2 to 3 weeks; some roles add a third-party assessment. Interviews by Webex, phone, or in person.</td><td><span class=\"tag src-emp\">Employer page</span> The process varies by role.</td></tr>\n          <tr><td>Navy Federal</td><td>Required assessments before the application is complete; panel interviews, possibly several rounds, by phone, Teams, or in person.</td><td><span class=\"tag src-rep\">Not confirmed</span> From search snippets of the FAQ page. The posting confirms \"an assessment may be required\".</td></tr>\n          <tr><td>Fairfax County</td><td>Application screened on minimum, then preferred qualifications; supplemental answers checked against the application; Referred List of 10 to 15; at least half plus one interviewed by a panel of three or more; may include an exercise; references, then background checks after the offer.</td><td><span class=\"tag src-emp\">Employer page</span></td></tr>\n        </table></div>\n      </div>\n      <div class=\"card learn\" data-media=\"ana-hiring\"></div>\n"
  },
  {
    "id": "ana-behav",
    "title": "Behavioral answers",
    "roles": [
      "analyst"
    ],
    "topics": [
      "behavioral"
    ],
    "order": 12,
    "from": "analyst-prep/guide.html#behav",
    "sub": "How to turn a work story into a two-minute answer that shows one stated value.",
    "when": "About 60 minutes on the Behavioral page",
    "sources": 0,
    "html": "      <div class=\"card\">\n        <ol>\n          <li><b>Situation</b>, one sentence: where, when, and what was at stake.</li>\n          <li><b>Task</b>: what you were responsible for.</li>\n          <li><b>Action</b>: three or four steps you took. Say \"I\".</li>\n          <li><b>Result</b>: a number, and what you would do differently.</li>\n        </ol>\n        <p>Freddie Mac says STAR is not formally used there but can help structure an answer. The US Office of Personnel Management's structured interview training tells interviewers to write questions around the STAR model. In a structured interview, every candidate gets the same questions in the same order.</p>\n        <div class=\"callout trap\">\n          <span class=\"label\">Common trap</span>\n          <p>Spending most of the time on the situation. Keep it to one sentence; the action and result are what get rated.</p>\n        </div>\n        <div class=\"row\"><a class=\"btn primary\" href=\"behavioral.html\">Open the behavioral drill <span class=\"arrow\" aria-hidden=\"true\">→</span></a></div>\n      </div>\n      <div class=\"card learn\" data-media=\"ana-behav\"></div>\n"
  }
]);

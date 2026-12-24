// Quiz questions, primary topic reconcile (two numbers that disagree). Original practice questions; each one cites its source in s.
// Fields: id, t (primary topic), topics, roles, q, x (exhibit), o (options), a (right option indexes), e (explanation),
// w (why each option is wrong, empty for right ones), s (source), from (origin), imp (importance per role).
window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
    "id": "ae-rec-01",
    "t": "reconcile",
    "topics": [
      "reconcile"
    ],
    "roles": [
      "bi-ae",
      "data-ai"
    ],
    "q": "Finance says October revenue is lower than your dashboard. What do you do first?",
    "o": [
      "Look for a join that repeats rows, since your number is the higher one.",
      "Ask what each number includes, which date it uses, and when it was pulled.",
      "Subtract refunds from the dashboard, since that is the usual cause of a gap.",
      "Rerun the dashboard query and compare the two totals again."
    ],
    "a": [
      1
    ],
    "e": "You do not know yet that the two numbers mean the same thing. Ask first, and ask which system everyone has agreed to trust. Then compare one period by ID, and put an amount on each cause. A recruiting firm that writes interview guides counts three or more questions before any cause as a good sign.",
    "w": [
      "It may turn out to be a join, but that is a guess until you know both definitions.",
      "",
      "Refunds are a common cause. Changing your number before you ask is still a guess.",
      "That shows the gap again, not its cause. Totals can also hide causes that cancel out."
    ],
    "s": "https://www.kore1.com/bi-analyst-interview-questions/",
    "from": [
      "bi-ae:ae-rec-01"
    ],
    "imp": {
      "bi-ae": "more",
      "data-ai": "more"
    }
  },
  {
    "id": "ae-rec-02",
    "t": "reconcile",
    "topics": [
      "reconcile"
    ],
    "roles": [
      "bi-ae",
      "data-ai"
    ],
    "q": "You match two monthly sales reports by order ID. Almost every order that is in only one of them was placed on the first or last day of a month. Which cause fits best?",
    "o": [
      "One report leaves out refunds.",
      "A join repeats some of the orders in your own report.",
      "One report counts test orders.",
      "The two reports use different dates or time zones."
    ],
    "a": [
      3
    ],
    "e": "Both reports know about the same sales, but they put some of them in different months. Compare the date columns first (ordered, shipped, posted), then the time zones. In winter, US Eastern time is 5 hours behind UTC. A sale at 7:30 pm on the 31st is already the 1st in UTC.",
    "w": [
      "Refunded orders fall on any day of the month.",
      "Then the same order is in both reports, with a higher amount in yours.",
      "Test orders can fall on any day.",
      ""
    ],
    "s": "https://www.kore1.com/bi-analyst-interview-questions/",
    "from": [
      "bi-ae:ae-rec-02"
    ],
    "imp": {
      "bi-ae": "more",
      "data-ai": "more"
    }
  },
  {
    "id": "ae-rec-03",
    "t": "reconcile",
    "topics": [
      "reconcile"
    ],
    "roles": [
      "bi-ae",
      "data-ai"
    ],
    "q": "You compare November fees by session. The total gap is only $1. What should you conclude?",
    "x": "session_id | dash_amount | ledger_amount | gap\n103        | NULL        | 5             |  -5\n105        | 10          | 4             |   6",
    "o": [
      "Two causes almost cancel out, so each one needs its own explanation.",
      "The gap is within rounding, so the two reports agree.",
      "The dashboard is $1 too high, so subtract $1.",
      "Session 103 is missing from the dashboard, so the ledger is wrong."
    ],
    "a": [
      0
    ],
    "e": "The $1 is 6 minus 5. Each row has its own story: 105 could be a refund that the dashboard does not subtract, and 103 a charge from October that was paid in November. Compare by ID, never only by total.",
    "w": [
      "",
      "They agree by luck. Next month the two causes may not cancel.",
      "That hides both causes and fixes neither.",
      "A missing row does not say who is right. The payment may belong to a session from October."
    ],
    "s": "https://www.kore1.com/bi-analyst-interview-questions/",
    "from": [
      "bi-ae:ae-rec-03"
    ],
    "imp": {
      "bi-ae": "more",
      "data-ai": "more"
    }
  },
  {
    "id": "ae-rec-04",
    "t": "reconcile",
    "topics": [
      "reconcile"
    ],
    "roles": [
      "bi-ae",
      "data-ai",
      "support"
    ],
    "q": "You want every order that is in only one of two systems, whichever side it is missing from. Which join do you start with?",
    "o": [
      "`LEFT JOIN` from your system to theirs, then keep rows where their ID is null",
      "`INNER JOIN` on the order ID, then keep rows where the amounts differ",
      "`FULL OUTER JOIN` on the order ID, then keep rows where either ID is null",
      "`CROSS JOIN`, then keep rows where the two IDs are not the same"
    ],
    "a": [
      2
    ],
    "e": "A full outer join keeps the unmatched rows from both sides and fills the missing side with nulls. Drop the null filter and compare the amounts to get your third list: orders in both systems with different amounts.",
    "w": [
      "This finds orders missing from their system, but not the ones missing from yours.",
      "An inner join drops exactly the rows you are looking for.",
      "",
      "This pairs every row with every other row, so nearly every pair is kept."
    ],
    "s": "https://www.postgresql.org/docs/current/queries-table-expressions.html",
    "from": [
      "bi-ae:ae-rec-04",
      "infra-bank-2026-12-23:sup-sql-01"
    ],
    "imp": {
      "bi-ae": "more",
      "data-ai": "more",
      "support": "more"
    }
  },
  {
    "id": "ae-rec-05",
    "t": "reconcile",
    "topics": [
      "reconcile"
    ],
    "roles": [
      "bi-ae",
      "data-ai"
    ],
    "q": "After you join orders to payments, your total is higher than finance's, and some order IDs appear twice. What is the quickest proof of the cause?",
    "o": [
      "Count the rows before and after the join",
      "Add `DISTINCT` and see whether the totals match",
      "Rerun both reports at the same minute",
      "Ask finance whether they subtract refunds"
    ],
    "a": [
      0
    ],
    "e": "If the row count grows after the join, some orders matched more than one payment, and each match repeats the order amount. Total the payments to one row per order first, then join.",
    "w": [
      "",
      "It can hide the problem, and it merges two real orders that happen to look the same.",
      "That tests for a timing gap. Timing does not repeat an order ID.",
      "That is a difference in definition. It would not make an ID appear twice."
    ],
    "s": "https://www.postgresql.org/docs/current/sql-select.html",
    "from": [
      "bi-ae:ae-rec-05"
    ],
    "imp": {
      "bi-ae": "more",
      "data-ai": "more"
    }
  },
  {
    "id": "ae-rec-11",
    "t": "reconcile",
    "topics": [
      "reconcile"
    ],
    "roles": [
      "bi-ae",
      "data-ai"
    ],
    "imp": {
      "bi-ae": "more",
      "data-ai": "more"
    },
    "q": "You match November sales by order ID, and almost everything agrees. Finance has three more lines without an order ID: $5,000, $12,000 and minus $3,000. What are they most likely, and what do you do?",
    "o": [
      "Orders that your pipeline lost, so you load November again",
      "Entries made by hand, so you ask finance what each one is for",
      "Rounding differences, so you leave them out of the comparison",
      "Rows that a join repeated, so you remove the extra copies"
    ],
    "a": [
      1
    ],
    "e": "Round amounts without an order ID rarely come from an order system. They look like corrections or estimates that someone booked by hand. Put each one on your list of causes, with the reason that finance gives. The US audit standard on fraud names round numbers, and late entries with little explanation, among the signs of fraudulent entries.",
    "w": [
      "Lost orders would have an order ID, and three round amounts in a row would be unusual.",
      "",
      "Rounding gives a few cents on many lines, not thousands of dollars on three.",
      "Repeated rows would show the same order ID twice."
    ],
    "s": "https://pcaobus.org/oversight/standards/auditing-standards/details/AS2401",
    "from": [
      "quiz-2026-12-24:ae-rec-11"
    ]
  },
  {
    "id": "ae-rec-06",
    "t": "reconcile",
    "topics": [
      "reconcile",
      "modeling"
    ],
    "roles": [
      "bi-ae",
      "data-ai"
    ],
    "q": "Last night a customer's region was overwritten in the customer table. This morning, last year's sales by region differ from the report everyone saved. Which statement is right?",
    "o": [
      "The saved report was wrong all along.",
      "The new report is wrong, because last year's history can never change.",
      "Both can be right: one is as reported, the other as restated.",
      "The sales table must have lost some rows."
    ],
    "a": [
      2
    ],
    "e": "Overwriting a column is called a type 1 change. It moves old sales into the new region. Label the two views \"as reported\" and \"as restated\". If people need the old view, add a new row for each change instead (type 2).",
    "w": [
      "It was right for the regions that applied on the day it was made.",
      "Overwriting a column does change how old sales are grouped. That is how this kind of column works.",
      "",
      "The total across all regions still matches. Only the split between regions moved."
    ],
    "s": "https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/type-1/",
    "from": [
      "bi-ae:ae-rec-06"
    ],
    "imp": {
      "bi-ae": "less",
      "data-ai": "more"
    }
  },
  {
    "id": "ae-rec-07",
    "t": "reconcile",
    "topics": [
      "reconcile",
      "metrics"
    ],
    "roles": [
      "bi-ae",
      "data-ai"
    ],
    "q": "Active drivers were 2 in October and 3 in November. A report for the two months together shows 3, not 5. Which number is wrong?",
    "o": [
      "The two-month report, because 2 + 3 = 5",
      "None of them",
      "The monthly counts, because they repeat drivers",
      "It cannot be known without the fees"
    ],
    "a": [
      1
    ],
    "e": "A driver who charged in both months counts once in each month and once in the two-month figure. So counts of different people do not add up across time. They have to be counted again from the detail rows. Looker's documentation gives the same reason for not building monthly distinct counts from weekly ones.",
    "w": [
      "Adding the months counts a driver twice if they charged in both.",
      "",
      "Each month counts every driver once, which is correct for that month.",
      "Fees do not matter here. The question is how many different people charged."
    ],
    "s": "https://docs.cloud.google.com/looker/docs/aggregate_awareness",
    "from": [
      "bi-ae:ae-rec-07"
    ],
    "imp": {
      "bi-ae": "more",
      "data-ai": "more"
    }
  },
  {
    "id": "ae-rec-08",
    "t": "reconcile",
    "topics": [
      "reconcile"
    ],
    "roles": [
      "bi-ae",
      "data-ai"
    ],
    "q": "Two numbers disagree, the meeting is in an hour, and you have not found the cause. What do you send?",
    "o": [
      "Nothing yet, because an unfinished answer will only confuse the people there",
      "The average of the two numbers, marked as an estimate",
      "Your own number, because your query passed its tests",
      "Which number to use today, what you know so far, and when you will finish"
    ],
    "a": [
      3
    ],
    "e": "People need something they can use now. Name the number for today and the size of the gap, say what you have ruled out, and give a time for the rest. A second, full message follows when you have the cause.",
    "w": [
      "Then they walk in with two numbers and no warning.",
      "The average is a third number that nobody can explain.",
      "Tests show that your logic runs, not that both teams mean the same thing.",
      ""
    ],
    "s": "https://www.kore1.com/bi-analyst-interview-questions/",
    "from": [
      "bi-ae:ae-rec-08"
    ],
    "imp": {
      "bi-ae": "more",
      "data-ai": "more"
    }
  },
  {
    "id": "ae-rec-09",
    "t": "reconcile",
    "topics": [
      "reconcile"
    ],
    "roles": [
      "bi-ae",
      "data-ai"
    ],
    "q": "Your report is about 3% higher than finance's, on every day of every month. Which cause do you test first?",
    "o": [
      "A rule that differs, such as refunds or tax",
      "A time zone that differs",
      "Two reports that were pulled at different times",
      "A payment that posted late"
    ],
    "a": [
      0
    ],
    "e": "A steady share points to a rule that touches every sale alike. Rebuild your number with their rule. If the gap closes, you have found a difference in definition, and the two teams can choose one.",
    "w": [
      "",
      "That moves sales between days, so some days are higher and others are lower.",
      "That gap sits in the newest days, and it shrinks when both reports are rerun.",
      "One late payment changes one or two days, not every day."
    ],
    "s": "https://www.kore1.com/bi-analyst-interview-questions/",
    "from": [
      "bi-ae:ae-rec-09"
    ],
    "imp": {
      "bi-ae": "less",
      "data-ai": "more"
    }
  },
  {
    "id": "ae-rec-10",
    "t": "reconcile",
    "topics": [
      "reconcile"
    ],
    "roles": [
      "bi-ae",
      "data-ai"
    ],
    "q": "When should you agree on how large a gap you will leave unexplained?",
    "o": [
      "After you see the gap, so the limit is realistic",
      "Never, because every cent has to match",
      "Before you compare the numbers",
      "When someone complains about the gap"
    ],
    "a": [
      2
    ],
    "e": "Agree first, for example \"less than 0.1% unexplained, and no single row over $500\". Auditors do the same: they set the misstatement they can tolerate while planning, before the detailed testing.",
    "w": [
      "You would pick a limit that lets you stop.",
      "Chasing the last cents costs more than it is worth. Rounding alone can cause them.",
      "",
      "By then the limit looks like an excuse."
    ],
    "s": "https://pcaobus.org/oversight/standards/auditing-standards/details/AS2105",
    "from": [
      "bi-ae:ae-rec-10"
    ],
    "imp": {
      "bi-ae": "less",
      "data-ai": "more"
    }
  }
]);

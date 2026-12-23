// Quiz questions, primary topic looker (Looker and LookML). Original practice questions; each one cites its source in s.
// Fields: id, t (primary topic), topics, roles, q, x (exhibit), o (options), a (right option indexes), e (explanation),
// w (why each option is wrong, empty for right ones), s (source), from (origin), imp (importance per role).
window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
    "id": "ae-look-01",
    "t": "looker",
    "topics": [
      "looker"
    ],
    "roles": [
      "bi-ae"
    ],
    "q": "In Looker, where is the definition of revenue written, so that every chart uses the same one?",
    "o": [
      "In the settings of each chart",
      "In a measure, inside a LookML view file",
      "In the database, as a stored procedure",
      "In each user's saved filters"
    ],
    "a": [
      1
    ],
    "e": "A view describes one table: its dimensions, which you group by, and its measures, which are the totals. The file is kept under version control, so a change to revenue is one reviewed edit.",
    "w": [
      "Then every chart could have its own version.",
      "",
      "Looker writes its own SQL from LookML. It does not need one.",
      "Filters choose rows. They do not define the metric."
    ],
    "s": "https://docs.cloud.google.com/looker/docs/lookml-terms-and-concepts",
    "from": [
      "bi-ae:ae-look-01"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "ae-look-02",
    "t": "looker",
    "topics": [
      "looker"
    ],
    "roles": [
      "bi-ae"
    ],
    "q": "An Explore shows 110 kWh. When someone adds the fee type, the total row says 150. What do you check first?",
    "o": [
      "The cache, which may hold an old result",
      "The time zone in which the Explore shows dates",
      "The user's access rights to the fees view",
      "The join's `relationship` and the primary keys"
    ],
    "a": [
      3
    ],
    "e": "One session can have several fee lines. If the join has no `relationship`, Looker assumes `many_to_one` and trusts that nothing repeats. Set `one_to_many`, and give both views a primary key, so that Looker can count each session once.",
    "w": [
      "An old cache shows an old number. It does not repeat rows.",
      "That moves sessions between days. The total for all days stays the same.",
      "Missing rights hide rows, which makes the total smaller.",
      ""
    ],
    "s": "https://docs.cloud.google.com/looker/docs/reference/param-explore-join-relationship",
    "from": [
      "bi-ae:ae-look-02"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "ae-look-03",
    "t": "looker",
    "topics": [
      "looker"
    ],
    "roles": [
      "bi-ae"
    ],
    "q": "A LookML join has no `relationship` setting. What does Looker assume?",
    "o": [
      "`many_to_one`",
      "`one_to_one`",
      "`many_to_many`",
      "Nothing. It shows an error until you set one"
    ],
    "a": [
      0
    ],
    "e": "The default suits a fact table joined to a lookup table. It is wrong when each row on the left can match several rows on the right, such as sessions joined to fee lines.",
    "w": [
      "",
      "That is one of the choices, but it is not the default.",
      "That is one of the choices, but it is not the default.",
      "There is no error, which is why this mistake is easy to miss."
    ],
    "s": "https://docs.cloud.google.com/looker/docs/reference/param-explore-join-relationship",
    "from": [
      "bi-ae:ae-look-03"
    ],
    "imp": {
      "bi-ae": "less"
    }
  },
  {
    "id": "ae-look-04",
    "t": "looker",
    "topics": [
      "looker"
    ],
    "roles": [
      "bi-ae"
    ],
    "q": "What does Looker need in order to avoid double counting after a join?",
    "o": [
      "A `DISTINCT` that you add by hand to every measure in the view",
      "A nightly copy of the joined tables",
      "A primary key in both views, and the right `relationship`",
      "Fewer than five joined tables in the Explore"
    ],
    "a": [
      2
    ],
    "e": "Looker calls this symmetric aggregates. The primary key tells it which rows are repeats, so each one counts once. To test it, run the measure alone, then again with a field from the joined view. The total should not move.",
    "w": [
      "You do not write it. Looker adds what it needs by itself.",
      "It works on the live query.",
      "",
      "The number of tables is not the point."
    ],
    "s": "https://docs.cloud.google.com/looker/docs/reference/param-field-primary-key",
    "from": [
      "bi-ae:ae-look-04"
    ],
    "imp": {
      "bi-ae": "less"
    }
  },
  {
    "id": "ae-look-05",
    "t": "looker",
    "topics": [
      "looker"
    ],
    "roles": [
      "bi-ae"
    ],
    "q": "What is the difference between `${TABLE}.kwh` and `${sessions.kwh}` in LookML?",
    "o": [
      "The first is a database column, the second a LookML field",
      "The first is a measure, the second a dimension",
      "They mean the same, and which one you use is a matter of style",
      "The first works in views, the second only in dashboards"
    ],
    "a": [
      0
    ],
    "e": "`${TABLE}` stands for the table of the view you are in. `${view.field}` reuses a field that is already defined, so a later fix in that field is picked up everywhere.",
    "w": [
      "",
      "Either kind of field can use both forms.",
      "They are read differently. A LookML field brings its own SQL along.",
      "Both are written in LookML files."
    ],
    "s": "https://docs.cloud.google.com/looker/docs/sql-and-referring-to-lookml",
    "from": [
      "bi-ae:ae-look-05"
    ],
    "imp": {
      "bi-ae": "less"
    }
  },
  {
    "id": "ae-look-06",
    "t": "looker",
    "topics": [
      "looker"
    ],
    "roles": [
      "bi-ae"
    ],
    "q": "Yesterday's sales reached the warehouse 20 minutes ago. A Looker chart that reads this table directly still does not show them. What do you check first?",
    "o": [
      "Whether Looker's own copy of the table needs a reload",
      "Whether the chart shows results from the cache",
      "Whether the chart type can show daily data",
      "Whether the user may write to the warehouse"
    ],
    "a": [
      1
    ],
    "e": "Looker reuses recent results, by default for one hour. So a chart can be older than the table. Tie the cache to your data load with a datagroup, so that a finished load makes old results expire.",
    "w": [
      "This chart reads the warehouse table directly, so there is no copy. A persistent derived table would be one, and it has to be rebuilt.",
      "",
      "The chart type does not decide which rows arrive.",
      "Reading a chart needs no right to write."
    ],
    "s": "https://docs.cloud.google.com/looker/docs/caching-and-datagroups",
    "from": [
      "bi-ae:ae-look-06"
    ],
    "imp": {
      "bi-ae": "less"
    }
  },
  {
    "id": "ae-look-07",
    "t": "looker",
    "topics": [
      "looker"
    ],
    "roles": [
      "bi-ae"
    ],
    "q": "Regional managers may see only their own region. You add an `access_filter` to the Sales Explore. What is the risk?",
    "o": [
      "Managers can switch the filter off in their own dashboards",
      "It also removes the other regions from the warehouse table",
      "It slows down every other Explore in the same model",
      "Another Explore on the same table still shows every region"
    ],
    "a": [
      3
    ],
    "e": "The filter belongs to one Explore. Any other Explore that reaches the same rows needs it too. List them all, and test with a real manager's account. Give everyone a value in the user attribute, even administrators. A user without one gets an error.",
    "w": [
      "They cannot remove it. It is applied to every query on that Explore.",
      "It only adds a condition to the queries that Looker writes.",
      "It only affects the Explore that has it.",
      ""
    ],
    "s": "https://docs.cloud.google.com/looker/docs/reference/param-explore-access-filter",
    "from": [
      "bi-ae:ae-look-07"
    ],
    "imp": {
      "bi-ae": "less"
    }
  },
  {
    "id": "ae-look-08",
    "t": "looker",
    "topics": [
      "looker",
      "metrics"
    ],
    "roles": [
      "bi-ae"
    ],
    "q": "How do you write revenue per kWh in LookML, so that it is right for any grouping?",
    "o": [
      "A dimension that divides fee by kWh, averaged with `type: average`",
      "A calculated column in the warehouse, summed with `type: sum`",
      "A measure of `type: number` that divides two measures",
      "A filter on the Explore"
    ],
    "a": [
      2
    ],
    "e": "The two inner measures add up the revenue and the energy for whatever group the user picks. The `type: number` measure divides them last. Wrap the bottom in `NULLIF(..., 0)` so that empty groups do not fail.",
    "w": [
      "That is an average of ratios, so small sessions weigh as much as large ones.",
      "Ratios cannot be added up.",
      "",
      "A filter chooses rows. It does not divide."
    ],
    "s": "https://docs.cloud.google.com/looker/docs/reference/param-measure-types",
    "from": [
      "bi-ae:ae-look-08"
    ],
    "imp": {
      "bi-ae": "less"
    }
  }
]);

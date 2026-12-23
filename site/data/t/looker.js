// Term cards, primary topic looker (Looker and LookML). Definitions in our own words. Fields: see data/t/dbt.js.
window.GLOSSARY = (window.GLOSSARY || []).concat([
  {
    "id": "lookml",
    "term": "LookML",
    "full": "",
    "topic": "looker",
    "match": [
      "LookML"
    ],
    "short": "Looker's language for describing tables, joins and calculations.",
    "more": "You describe the data once, and Looker writes the SQL. The files are kept in Git. Looker Studio, renamed Data Studio on April 10, 2026, is a separate free tool, not Looker.",
    "ex": "`measure: revenue { type: sum  sql: ${TABLE}.amount ;; }`",
    "vs": "SQL asks one question. LookML describes the data for every question.",
    "test": "Two things to check first: the primary key of each view and the `relationship` of each join.",
    "see": [
      "looker-view",
      "looker-explore",
      "symmetric-aggregates",
      "semantic-layer"
    ],
    "topics": [
      "looker"
    ],
    "roles": [
      "bi-ae"
    ],
    "from": [
      "bi-ae:t-lookml"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "looker-view",
    "term": "View (Looker)",
    "full": "",
    "topic": "looker",
    "match": [
      "LookML view",
      "LookML views",
      "view file"
    ],
    "short": "A LookML file that lists the fields of one table.",
    "more": "Dimensions are the fields you group by. Measures are the totals.",
    "ex": "The `sessions` view has a dimension `station_id` and a measure `energy_kwh`.",
    "vs": "A database view is a saved query. A Looker view is a description.",
    "test": "Every view needs a primary key, or totals can go wrong after a join.",
    "see": [
      "looker-explore",
      "symmetric-aggregates"
    ],
    "topics": [
      "looker"
    ],
    "roles": [
      "bi-ae"
    ],
    "from": [
      "bi-ae:t-looker-view"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "looker-explore",
    "term": "Explore",
    "full": "",
    "topic": "looker",
    "match": [
      "Explore",
      "Explores"
    ],
    "local": true,
    "short": "The starting point for a question in Looker: one main view, plus the joins you allow.",
    "more": "A business user picks fields from it, and Looker writes the query.",
    "ex": "The Sessions Explore joins sessions to stations and to fees.",
    "vs": "A dashboard shows finished answers. An Explore lets people ask their own.",
    "test": "Row filters belong to one Explore, so check the others too.",
    "see": [
      "looker-view",
      "looker-access-filter"
    ],
    "topics": [
      "looker"
    ],
    "roles": [
      "bi-ae"
    ],
    "from": [
      "bi-ae:t-looker-explore"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "symmetric-aggregates",
    "term": "Symmetric aggregates",
    "full": "",
    "topic": "looker",
    "match": [
      "symmetric aggregate",
      "symmetric aggregates"
    ],
    "short": "Looker's way to count each row once, even when a join repeats it.",
    "more": "It needs a primary key in both views and the right `relationship` on the join.",
    "ex": "Energy stays at 110 kWh when someone adds a field from the fees view.",
    "vs": "In plain SQL you would total one side first.",
    "test": "Test it: run the measure alone, then with a field from the joined view.",
    "see": [
      "join-fan-out",
      "looker-explore"
    ],
    "topics": [
      "looker"
    ],
    "roles": [
      "bi-ae"
    ],
    "from": [
      "bi-ae:t-symmetric-aggregates"
    ],
    "imp": {
      "bi-ae": "less"
    }
  },
  {
    "id": "looker-pdt",
    "term": "PDT",
    "full": "Persistent derived table",
    "topic": "looker",
    "match": [
      "PDT",
      "PDTs",
      "persistent derived table",
      "persistent derived tables"
    ],
    "short": "A query result that Looker saves in your database and rebuilds when you say so.",
    "more": "A derived table is saved only if you add a rule, such as a schedule or a trigger.",
    "ex": "A daily summary that would take 40 seconds each time is built once, after the load.",
    "vs": "A dbt table does the same outside Looker, with tests and lineage.",
    "test": "Prefer dbt for shared logic, and use this for something only Looker needs.",
    "see": [
      "lookml",
      "aggregate-awareness"
    ],
    "topics": [
      "looker"
    ],
    "roles": [
      "bi-ae"
    ],
    "from": [
      "bi-ae:t-looker-pdt"
    ],
    "imp": {
      "bi-ae": "less"
    }
  },
  {
    "id": "looker-access-filter",
    "term": "Access filter",
    "full": "",
    "topic": "looker",
    "match": [
      "access_filter",
      "access filter",
      "access filters"
    ],
    "short": "A rule that limits which rows a user sees in one Explore.",
    "more": "It ties a field, such as region, to a value stored for each user.",
    "ex": "The Reston manager has the value \"Reston\", so every query adds that filter.",
    "vs": "It covers one Explore only. Another Explore on the same table needs its own.",
    "test": "List every Explore that reaches the same rows, and test as a real user.",
    "see": [
      "rls",
      "looker-explore"
    ],
    "topics": [
      "looker"
    ],
    "roles": [
      "bi-ae"
    ],
    "from": [
      "bi-ae:t-looker-access-filter"
    ],
    "imp": {
      "bi-ae": "less"
    }
  },
  {
    "id": "looker-datagroup",
    "term": "Datagroup",
    "full": "",
    "topic": "looker",
    "match": [
      "datagroup",
      "datagroups"
    ],
    "short": "A rule that tells Looker when new data has arrived.",
    "more": "Cached results stay good for one hour by default. A datagroup ends the cache when a check changes, such as the latest load time.",
    "ex": "The nightly load finishes, the check returns a new time, and old results expire.",
    "vs": "A fixed cache time does not know whether the load has finished.",
    "test": "If a user sees old numbers, check the cache first and the pipeline second.",
    "see": [
      "looker-pdt"
    ],
    "topics": [
      "looker"
    ],
    "roles": [
      "bi-ae"
    ],
    "from": [
      "bi-ae:t-looker-datagroup"
    ],
    "imp": {
      "bi-ae": "less"
    }
  },
  {
    "id": "aggregate-awareness",
    "term": "Aggregate awareness",
    "full": "",
    "topic": "looker",
    "match": [
      "aggregate awareness"
    ],
    "short": "Looker sends a question to the smallest summary table that can answer it.",
    "more": "Sums can be added up from a daily table to a month. Counts of different people cannot.",
    "ex": "A yearly chart reads a monthly table of 12 rows, not 400 million events.",
    "vs": "A cache keeps finished answers. A summary table can answer new questions.",
    "test": "It is the usual next step after adding a default date filter.",
    "see": [
      "looker-pdt",
      "distinct-count"
    ],
    "topics": [
      "looker"
    ],
    "roles": [
      "bi-ae"
    ],
    "from": [
      "bi-ae:t-aggregate-awareness"
    ],
    "imp": {
      "bi-ae": "less"
    }
  }
]);

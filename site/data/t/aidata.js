// Term cards, primary topic aidata (data for AI tools). Definitions in our own words. Fields: see data/t/dbt.js.
window.GLOSSARY = (window.GLOSSARY || []).concat([
  {
    "id": "text-to-sql",
    "term": "Text-to-SQL",
    "full": "",
    "topic": "aidata",
    "match": [
      "text-to-SQL",
      "text to SQL"
    ],
    "short": "An AI tool writes a query from a question in plain words.",
    "more": "It reads table names, descriptions and metrics. Where they are missing, it guesses.",
    "ex": "\"Revenue by city last month\" becomes a query with a join, a date filter and a sum.",
    "vs": "With a semantic layer, the tool asks for a defined metric instead of writing its own join.",
    "test": "Compare one total with a number you trust. It can be wrong without an error.",
    "see": [
      "semantic-layer",
      "mixed-grain",
      "verified-query"
    ],
    "topics": [
      "aidata"
    ],
    "roles": [
      "bi-ae"
    ],
    "from": [
      "bi-ae:t-text-to-sql"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "mixed-grain",
    "term": "Mixed grain",
    "full": "",
    "topic": "aidata",
    "match": [
      "mixed grain",
      "mixed grains"
    ],
    "short": "One table that holds rows of different sizes, such as days and months.",
    "more": "Anyone who adds up the column counts the same sales twice, and nothing looks wrong.",
    "ex": "Snowflake shows a table with daily and monthly rows. Two of the assistant's totals came out exactly 2.00 times too high.",
    "vs": "A repeated row is the same thing twice. Mixed grain is the same money at two levels.",
    "test": "Exactly double is the sign. Split the table in two, or add a column that names the level.",
    "see": [
      "fact-grain",
      "text-to-sql"
    ],
    "topics": [
      "aidata",
      "modeling"
    ],
    "roles": [
      "bi-ae"
    ],
    "from": [
      "bi-ae:t-mixed-grain"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "table-metadata",
    "term": "Metadata",
    "full": "",
    "topic": "aidata",
    "match": [
      "metadata"
    ],
    "local": true,
    "short": "Descriptions, units and links stored next to the tables.",
    "more": "People and AI tools both read it. A good description says what is left out.",
    "ex": "\"US dollars, after refunds, before tax, by the date the charge started.\"",
    "vs": "A column name is not a description. `amt_2` tells nobody anything.",
    "test": "Write the description a new analyst would need.",
    "see": [
      "text-to-sql",
      "metric-definition"
    ],
    "topics": [
      "aidata"
    ],
    "roles": [
      "bi-ae"
    ],
    "from": [
      "bi-ae:t-table-metadata"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "verified-query",
    "term": "Verified query",
    "full": "",
    "topic": "aidata",
    "match": [
      "verified query",
      "verified queries"
    ],
    "short": "A question with an approved SQL answer, kept as an example for the AI tool.",
    "more": "When someone asks something similar, the tool can copy a pattern that you checked.",
    "ex": "\"Revenue by city last month,\" stored with the query that finance approved.",
    "vs": "A test question checks the tool. A verified query teaches it.",
    "test": "Start with the questions that people ask most (our advice).",
    "see": [
      "ai-test-questions",
      "text-to-sql"
    ],
    "topics": [
      "aidata"
    ],
    "roles": [
      "bi-ae"
    ],
    "from": [
      "bi-ae:t-verified-query"
    ],
    "imp": {
      "bi-ae": "less"
    }
  },
  {
    "id": "ai-test-questions",
    "term": "Test questions (AI)",
    "full": "",
    "topic": "aidata",
    "match": [
      "test question",
      "test questions"
    ],
    "local": true,
    "short": "A fixed list of questions with known answers that you ask again after every change.",
    "more": "Ask each one more than once, because an AI tool can answer the same question differently.",
    "ex": "Ten questions, three times each. Eight are right every time, so the other two need work.",
    "vs": "Users' questions show what people want to know. Test questions show whether a change broke something.",
    "test": "Every wrong answer from real use becomes a new test question.",
    "see": [
      "verified-query",
      "eval-set",
      "regression-set"
    ],
    "topics": [
      "aidata"
    ],
    "roles": [
      "bi-ae"
    ],
    "from": [
      "bi-ae:t-ai-test-questions"
    ],
    "imp": {
      "bi-ae": "less"
    }
  },
  {
    "id": "semantic-view",
    "term": "Semantic view",
    "full": "",
    "topic": "aidata",
    "match": [
      "semantic view",
      "semantic views"
    ],
    "short": "Snowflake's way to store metrics, dimensions and joins inside the database.",
    "more": "Snowflake suggests starting with one small star of 5 to 10 tables, not with the whole warehouse.",
    "ex": "Snowflake's AI assistant reads the view and writes SQL from it.",
    "vs": "A normal view is a saved query. A semantic view describes meaning.",
    "test": "Databricks has the same idea under the name metric view.",
    "see": [
      "semantic-layer",
      "verified-query"
    ],
    "topics": [
      "aidata",
      "metrics"
    ],
    "roles": [
      "bi-ae"
    ],
    "from": [
      "bi-ae:t-semantic-view"
    ],
    "imp": {
      "bi-ae": "less"
    }
  }
]);

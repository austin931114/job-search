// Term cards, primary topic Public sector data. A merged card keeps the other wording under also.
// Fields: id, term, full, topic, topics, roles, match (aliases), short, more, ex, vs, test, see, zh/py/zhTw/zhSrc (Mandarin), from.
window.GLOSSARY = (window.GLOSSARY || []).concat([
  {
    "id": "margin-of-error",
    "term": "margin of error",
    "topic": "govdata",
    "match": [
      "margin of error",
      "MOE"
    ],
    "short": "Half the width of a confidence interval around a survey estimate.",
    "ex": "12,400 plus or minus 900 at 90%.",
    "vs": "ACS publishes margins at 90%, not 95%. Divide by 1.645 to get the standard error.",
    "test": "Test a difference with its own margin, not by looking at overlap.",
    "see": [
      "confidence-interval"
    ],
    "topics": [
      "govdata"
    ],
    "roles": [
      "analyst"
    ],
    "from": [
      "analyst-prep:margin-of-error"
    ],
    "imp": {
      "analyst": "less"
    }
  },
  {
    "id": "acs",
    "term": "ACS",
    "full": "American Community Survey",
    "topic": "govdata",
    "match": [
      "ACS",
      "American Community Survey"
    ],
    "short": "The Census Bureau's ongoing survey of population, housing, and income.",
    "ex": "Use ACS 5-year estimates for small areas.",
    "vs": "The decennial census is a full count every 10 years.",
    "test": "Always publish the margin of error with the estimate.",
    "see": [
      "margin-of-error"
    ],
    "topics": [
      "govdata"
    ],
    "roles": [
      "analyst"
    ],
    "from": [
      "analyst-prep:acs"
    ],
    "imp": {
      "analyst": "less"
    }
  },
  {
    "id": "small-cell",
    "term": "small cell suppression",
    "topic": "govdata",
    "match": [
      "small cell",
      "suppression",
      "suppress"
    ],
    "local": true,
    "short": "Hiding or combining counts too small to publish safely.",
    "ex": "Show '<5' instead of 2 clients in a ZIP code.",
    "vs": "Rounding hides a little; suppression hides the cell entirely.",
    "test": "Check that suppressed cells cannot be recovered from totals.",
    "see": [
      "de-identification"
    ],
    "topics": [
      "govdata"
    ],
    "roles": [
      "analyst"
    ],
    "from": [
      "analyst-prep:small-cell"
    ],
    "imp": {
      "analyst": "less"
    }
  },
  {
    "id": "de-identification",
    "term": "de-identification",
    "topic": "govdata",
    "match": [
      "de-identification",
      "de-identified",
      "Safe Harbor"
    ],
    "short": "Removing identifiers so data cannot reasonably identify a person. HIPAA allows Safe Harbor or Expert Determination.",
    "ex": "Safe Harbor removes 18 listed identifiers, including names and most ZIP code digits.",
    "vs": "Masking a name alone is not de-identification.",
    "test": "Use the minimum necessary data for the task.",
    "see": [
      "small-cell"
    ],
    "topics": [
      "govdata"
    ],
    "roles": [
      "analyst"
    ],
    "from": [
      "analyst-prep:de-identification"
    ],
    "imp": {
      "analyst": "less"
    }
  },
  {
    "id": "referred-list",
    "term": "Referred List",
    "topic": "govdata",
    "match": [
      "Referred List"
    ],
    "short": "Fairfax County's list of the 10 to 15 applicants who best match a job's qualifications.",
    "ex": "At least half plus one of them are interviewed, usually by a panel of three or more.",
    "vs": "Meeting the minimum qualifications does not guarantee a place on it.",
    "test": "Fill in every application field; the application is evaluated, not the resume.",
    "see": [],
    "topics": [
      "govdata"
    ],
    "roles": [
      "analyst"
    ],
    "from": [
      "analyst-prep:referred-list"
    ]
  }
]);

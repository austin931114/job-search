// Term cards, primary topic dashboards (dashboards). Definitions in our own words. Fields: see data/t/dbt.js.
window.GLOSSARY = (window.GLOSSARY || []).concat([
  {
    "id": "visual-hierarchy",
    "term": "Visual hierarchy",
    "full": "",
    "topic": "dashboards",
    "match": [
      "visual hierarchy"
    ],
    "short": "Size, position and color that show what matters most.",
    "more": "Tableau and Microsoft both advise putting the most important view at the top left, because people start reading there.",
    "ex": "One large number with its target at the top left, two charts that explain it below.",
    "vs": "Decoration also draws the eye, but to nothing useful.",
    "test": "Look away, look back, and ask what you saw first.",
    "see": [
      "kpi"
    ],
    "topics": [
      "dashboards"
    ],
    "roles": [
      "bi-ae"
    ],
    "from": [
      "bi-ae:t-visual-hierarchy"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "dashboard-context",
    "term": "Context for a number",
    "full": "",
    "topic": "dashboards",
    "match": [
      "bare number"
    ],
    "short": "What a number is compared with: a target, last month, or a similar place.",
    "more": "Without it, nobody can say whether to act.",
    "ex": "\"Utilization 16.7%, target 25%, last month 14.2%.\"",
    "vs": "A definition says what the number means. Context says whether it is good.",
    "test": "A tile needs a target, a change and a date.",
    "see": [
      "kpi",
      "visual-hierarchy"
    ],
    "topics": [
      "dashboards"
    ],
    "roles": [
      "bi-ae"
    ],
    "from": [
      "bi-ae:t-dashboard-context"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "drill-down",
    "term": "Drill-down",
    "full": "",
    "topic": "dashboards",
    "match": [
      "drill-down",
      "drill down",
      "drilldown"
    ],
    "short": "Going from a total to the detail behind it.",
    "more": "It keeps the first page short: the answer on page one, the detail one click away.",
    "ex": "Click a station in the list to see its last 30 days.",
    "vs": "A filter changes what the page shows. A drill-down goes one level deeper.",
    "test": "Offer it when someone asks for 25 charts on one page.",
    "see": [
      "visual-hierarchy"
    ],
    "topics": [
      "dashboards"
    ],
    "roles": [
      "bi-ae"
    ],
    "from": [
      "bi-ae:t-drill-down"
    ],
    "imp": {
      "bi-ae": "less"
    }
  },
  {
    "id": "bullet-chart",
    "term": "Bullet chart",
    "full": "",
    "topic": "dashboards",
    "match": [
      "bullet chart",
      "bullet charts"
    ],
    "short": "A bar with a line for the target, and shades for poor, fair and good.",
    "more": "Tableau suggests it for showing a metric against a goal. It takes less space than a gauge.",
    "ex": "Sales of 82 against a target of 100, with the \"good\" range from 90 up.",
    "vs": "A gauge shows the same, but it takes more room and is harder to compare with the next one.",
    "test": "Use it for progress against a goal, a line for change over time, and a bar to compare categories.",
    "see": [
      "dashboard-context"
    ],
    "topics": [
      "dashboards"
    ],
    "roles": [
      "bi-ae"
    ],
    "from": [
      "bi-ae:t-bullet-chart"
    ],
    "imp": {
      "bi-ae": "less"
    }
  },
  {
    "id": "filled-map",
    "term": "Filled map",
    "full": "",
    "topic": "dashboards",
    "match": [
      "filled map",
      "filled maps",
      "area map"
    ],
    "short": "A map that colors each area by a value.",
    "more": "Use it for rates, such as sales per person. For totals, use symbols of different size.",
    "ex": "Colored by total sales, the largest state looks best every month.",
    "vs": "A symbol map puts a dot on each place.",
    "test": "Often a sorted bar chart answers the question better than a map.",
    "see": [
      "bullet-chart"
    ],
    "topics": [
      "dashboards"
    ],
    "roles": [
      "bi-ae"
    ],
    "from": [
      "bi-ae:t-filled-map"
    ],
    "imp": {
      "bi-ae": "less"
    }
  },
  {
    "id": "contrast-ratio",
    "term": "Contrast ratio",
    "full": "",
    "topic": "dashboards",
    "match": [
      "contrast ratio"
    ],
    "short": "How far text stands out from its background, as a number from 1 to 21.",
    "more": "The web accessibility rules ask for at least 4.5 to 1 for normal text and 3 to 1 for large text and for parts of a chart.",
    "ex": "Light gray text on white often fails.",
    "vs": "Color blindness is a separate matter: color must not be the only sign.",
    "test": "Say that you check contrast, and add words or shapes to red and green.",
    "see": [],
    "topics": [
      "dashboards"
    ],
    "roles": [
      "bi-ae"
    ],
    "from": [
      "bi-ae:t-contrast-ratio"
    ],
    "imp": {
      "bi-ae": "less"
    }
  }
]);

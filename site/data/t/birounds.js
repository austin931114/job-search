// Term cards, primary topic birounds (interview rounds, take-homes and AI rules). Definitions in our own words. Fields: see data/t/dbt.js.
window.GLOSSARY = (window.GLOSSARY || []).concat([
  {
    "id": "project-walkthrough",
    "term": "Project walkthrough",
    "full": "",
    "topic": "birounds",
    "match": [
      "project walkthrough",
      "walkthrough"
    ],
    "short": "You explain one past project while they ask \"why?\" at each step.",
    "more": "Order: the problem, your part, the data, the hard choice, the result, and what you would do differently.",
    "ex": "Five minutes: \"Two teams had two numbers for the same thing, so nobody trusted either.\"",
    "vs": "A behavioral question asks about one moment. A walkthrough covers a whole project.",
    "test": "Practice it in one minute, five minutes and fifteen minutes.",
    "see": [
      "trade-off",
      "stakeholder-round"
    ],
    "topics": [
      "birounds"
    ],
    "roles": [
      "bi-ae"
    ],
    "from": [
      "bi-ae:t-project-walkthrough"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "stakeholder-round",
    "term": "Stakeholder round",
    "full": "",
    "topic": "birounds",
    "match": [
      "stakeholder round",
      "stakeholder rounds"
    ],
    "short": "An interview that copies a meeting with someone who needs numbers from you.",
    "more": "Ask what they will decide, agree on what counts, then offer choices with dates.",
    "ex": "\"One number with a trend by Friday, or the full breakdown by the 15th.\"",
    "vs": "In a case round you solve a business question. Here they watch how you work with the person.",
    "test": "Two or three questions first. Never only \"yes\", and never only \"no\".",
    "see": [
      "role-play",
      "project-walkthrough"
    ],
    "topics": [
      "birounds"
    ],
    "roles": [
      "bi-ae"
    ],
    "from": [
      "bi-ae:t-stakeholder-round"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "take-home-debrief",
    "term": "Debrief",
    "full": "",
    "topic": "birounds",
    "match": [
      "debrief"
    ],
    "local": true,
    "short": "The meeting after a take-home, where you explain your work and answer questions.",
    "more": "Some teams also ask for a small change to your code while they watch.",
    "ex": "\"Why did you remove those rows?\" Give the count, the reason and the effect on the total.",
    "vs": "The take-home shows what you built. The debrief shows whether you understand it.",
    "test": "Know your numbers, your one hard choice, and what you left out.",
    "see": [
      "work-sample",
      "assumption-log"
    ],
    "topics": [
      "birounds"
    ],
    "roles": [
      "bi-ae"
    ],
    "from": [
      "bi-ae:t-take-home-debrief"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "assumption-log",
    "term": "Assumption log",
    "full": "",
    "topic": "birounds",
    "match": [
      "assumption log",
      "assumption logs"
    ],
    "short": "A list of what was unclear, what you chose, and what it changes.",
    "more": "It turns a guess into a decision that the reader can check.",
    "ex": "\"Failed starts are left out: 14 rows, 0 kWh. To count them, remove one line in `stg_sessions`.\"",
    "vs": "A comment in the code explains a line. This explains the choices for someone who will not read the code.",
    "test": "Give each assumption a count and an effect.",
    "see": [
      "take-home-debrief",
      "clean-run"
    ],
    "topics": [
      "birounds"
    ],
    "roles": [
      "bi-ae"
    ],
    "from": [
      "bi-ae:t-assumption-log"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "clean-run",
    "term": "Clean run",
    "full": "",
    "topic": "birounds",
    "match": [
      "clean run",
      "clean runs"
    ],
    "short": "The project works from a fresh copy, using only your instructions.",
    "more": "If they cannot run it, they cannot score it. Five of the ten public scoring lists we read grade this.",
    "ex": "Copy the folder, follow your own README, and compare the final total.",
    "vs": "It runs on your machine because of things you installed months ago.",
    "test": "Keep the last ten minutes for this.",
    "see": [
      "assumption-log",
      "work-sample"
    ],
    "topics": [
      "birounds"
    ],
    "roles": [
      "bi-ae"
    ],
    "from": [
      "bi-ae:t-clean-run"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "interview-ai-policy",
    "term": "AI policy (interviews)",
    "full": "",
    "topic": "birounds",
    "match": [
      "AI policy",
      "AI policies",
      "AI rule",
      "AI rules"
    ],
    "short": "The employer's rule on using AI tools, which can differ from round to round.",
    "more": "Datadog allows none in live rounds unless it tells you in advance. GitLab welcomes open use in technical assessments if you can explain it.",
    "ex": "Ask the recruiter: \"May I use an AI assistant in the take-home, and in the live round?\"",
    "vs": "Allowed for the take-home does not mean allowed in the live round.",
    "test": "If nobody says anything, use none, and never hide it.",
    "see": [
      "verified-query"
    ],
    "topics": [
      "birounds"
    ],
    "roles": [
      "bi-ae"
    ],
    "from": [
      "bi-ae:t-interview-ai-policy"
    ],
    "imp": {
      "bi-ae": "more"
    }
  }
]);

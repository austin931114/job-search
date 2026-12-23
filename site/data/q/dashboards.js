// Quiz questions, primary topic dashboards (dashboards). Original practice questions; each one cites its source in s.
// Fields: id, t (primary topic), topics, roles, q, x (exhibit), o (options), a (right option indexes), e (explanation),
// w (why each option is wrong, empty for right ones), s (source), from (origin), imp (importance per role).
window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
    "id": "ae-dash-01",
    "t": "dashboards",
    "topics": [
      "dashboards"
    ],
    "roles": [
      "bi-ae"
    ],
    "q": "You are shown a dashboard and asked, \"What would you change?\" What do you ask first?",
    "o": [
      "Who uses it, and what do they decide with it?",
      "Which tool was it built in?",
      "Can I see the SQL behind each of the numbers on it?",
      "May I use the company colors?"
    ],
    "a": [
      0
    ],
    "e": "A page is only good or bad for someone's decision. Ask that first, then check the main number, the message and the design, in that order.",
    "w": [
      "",
      "The tool matters only when you fix it.",
      "That comes second, when you check the number.",
      "Style comes last."
    ],
    "s": "https://help.tableau.com/current/pro/desktop/en-us/dashboards_best_practices.htm",
    "from": [
      "bi-ae:ae-dash-01"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "ae-dash-02",
    "t": "dashboards",
    "topics": [
      "dashboards"
    ],
    "roles": [
      "bi-ae"
    ],
    "q": "A tile shows \"Utilization 29.2%\" and nothing else. What helps the reader most?",
    "o": [
      "A bigger font for the number",
      "A second decimal place, so that the figure is more exact",
      "A 3D gauge around the number",
      "A target, last month's figure and a short definition"
    ],
    "a": [
      3
    ],
    "e": "A bare number does not say whether to act. Compare it with a target and with the past, say what it measures, and date it. Then add the split that explains it, such as a sorted bar for each station.",
    "w": [
      "They can read it already. They cannot tell whether it is good.",
      "More digits make it harder to read, not clearer.",
      "A gauge without a target says no more than the number does.",
      ""
    ],
    "s": "https://learn.microsoft.com/en-us/power-bi/create-reports/service-dashboards-design-tips",
    "from": [
      "bi-ae:ae-dash-02"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "ae-dash-03",
    "t": "dashboards",
    "topics": [
      "dashboards"
    ],
    "roles": [
      "bi-ae"
    ],
    "q": "Which chart fits \"Which of our 12 stations earned the most last month?\"",
    "o": [
      "A pie chart with 12 slices",
      "A line chart with stations along the bottom",
      "A bar chart, sorted from high to low",
      "A map with a dot for each station"
    ],
    "a": [
      2
    ],
    "e": "Bars start from the same line, so the eye can compare them. Sorting them puts the answer at the top. Use a line when the question is about change over time.",
    "w": [
      "Similar slices are hard to compare. Microsoft suggests a pie only below eight categories.",
      "A line suggests a path from one station to the next. There is none.",
      "",
      "A map shows where they are. Small differences in dot size are hard to see."
    ],
    "s": "https://learn.microsoft.com/en-us/power-bi/create-reports/service-dashboards-design-tips",
    "from": [
      "bi-ae:ae-dash-03"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "ae-dash-04",
    "t": "dashboards",
    "topics": [
      "dashboards"
    ],
    "roles": [
      "bi-ae"
    ],
    "q": "A map colors each state by total sales. California looks best every month. What is the main problem?",
    "o": [
      "A filled map suits rates better than totals",
      "A map needs more than 50 areas",
      "Sales can never be shown on a map",
      "California should get a color of its own, so the others stand out"
    ],
    "a": [
      0
    ],
    "e": "Large states have more people, so they lead on almost any total. Tableau's guidance is to use a filled map for rates, such as sales per person, and symbols for totals.",
    "w": [
      "",
      "The number of areas is not the problem.",
      "They can. Dots sized by total are one way.",
      "Hiding the largest state does not help anyone compare."
    ],
    "s": "https://help.tableau.com/current/blueprint/en-us/bp_visual_best_practices.htm",
    "from": [
      "bi-ae:ae-dash-04"
    ],
    "imp": {
      "bi-ae": "less"
    }
  },
  {
    "id": "ae-dash-05",
    "t": "dashboards",
    "topics": [
      "dashboards"
    ],
    "roles": [
      "bi-ae"
    ],
    "q": "A regional manager wants 25 charts on one page. What is the best reply?",
    "o": [
      "\"One page can only hold three charts.\"",
      "\"What do you do on Monday morning after you look at it?\"",
      "\"I will build all 25, and you can ignore the ones you do not need.\"",
      "\"Please send me a list of the columns.\""
    ],
    "a": [
      1
    ],
    "e": "The answer tells you which charts lead to an action. Put those on one page, and put the rest on detail pages. Offer a two-week trial, and add back what they really miss. Tableau suggests two or three views on a dashboard.",
    "w": [
      "That is a rule, not a reason. It ends the conversation.",
      "",
      "The number that matters gets lost, and the page loads slowly.",
      "That starts the build before you know the purpose."
    ],
    "s": "https://help.tableau.com/current/pro/desktop/en-us/dashboards_best_practices.htm",
    "from": [
      "bi-ae:ae-dash-05"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "ae-dash-06",
    "t": "dashboards",
    "topics": [
      "dashboards"
    ],
    "roles": [
      "bi-ae"
    ],
    "q": "Status is shown only by a red or a green dot. Which change helps the most readers?",
    "o": [
      "Make the dots larger, so that they stand out",
      "Use a brighter red for the rows that are late",
      "Move the dots to the left side of the table",
      "Add a word or a shape next to each dot"
    ],
    "a": [
      3
    ],
    "e": "The web accessibility rules say color must not be the only way to give information. MedlinePlus, the US National Library of Medicine's health site, says about 1 in 12 men of Northern European ancestry have red-green color vision deficiency. A word such as \"Late\" also survives a black-and-white print.",
    "w": [
      "Size does not help someone who cannot tell the two colors apart.",
      "Brighter colors can still look alike to a color-blind reader.",
      "The place does not change what the dot says.",
      ""
    ],
    "s": "https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html",
    "from": [
      "bi-ae:ae-dash-06"
    ],
    "imp": {
      "bi-ae": "less"
    }
  },
  {
    "id": "ae-dash-07",
    "t": "dashboards",
    "topics": [
      "dashboards"
    ],
    "roles": [
      "bi-ae"
    ],
    "q": "It is November 10. A line chart by month shows a steep drop in November. What do you check first?",
    "o": [
      "Whether November is only 10 days old in the data",
      "Whether customers are leaving",
      "Whether the axis should start at zero",
      "Whether the chart needs a second axis for the smaller months"
    ],
    "a": [
      0
    ],
    "e": "Compare the same number of days: November 1 to 10 against October 1 to 10. Or leave out the month that is not finished, and say so on the page.",
    "w": [
      "",
      "It is too early to say. A month that has just begun always looks low.",
      "A line chart does not have to start at zero, and that would not explain the drop.",
      "A second axis would add confusion, not days."
    ],
    "s": "https://learn.microsoft.com/en-us/power-bi/create-reports/service-dashboards-design-tips",
    "from": [
      "bi-ae:ae-dash-07"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "ae-dash-08",
    "t": "dashboards",
    "topics": [
      "dashboards"
    ],
    "roles": [
      "bi-ae"
    ],
    "q": "How can you tell that a dashboard is working?",
    "o": [
      "It has more page views than any other dashboard",
      "It covers every metric the team has ever asked for",
      "People open it before the decision, and act on it",
      "Nobody has asked for a change or a fix in a year"
    ],
    "a": [
      2
    ],
    "e": "Look at use by person and at what they do next. A good sign is that they stop asking you for the number by email. Retire pages nobody has opened in a quarter, after you tell the owner. Power BI's own usage report covers only the last 30 days (Microsoft page updated 2026-11-20, checked 2026-12-23), so write the numbers down every month.",
    "w": [
      "Views can come from one person refreshing a page.",
      "More metrics often mean less use.",
      "",
      "They may have stopped opening it."
    ],
    "s": "https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-modern-usage-metrics",
    "from": [
      "bi-ae:ae-dash-08"
    ],
    "imp": {
      "bi-ae": "less"
    }
  },
  {
    "id": "ae-dash-09",
    "t": "dashboards",
    "topics": [
      "dashboards",
      "birounds"
    ],
    "roles": [
      "bi-ae"
    ],
    "q": "An interviewer says, \"Walk me through a dashboard you built.\" Where do you start?",
    "o": [
      "With the tool and its version",
      "With the hardest calculation in it",
      "With how many people opened it",
      "With who needed it, and why"
    ],
    "a": [
      3
    ],
    "e": "Amazon's prep video for BI engineers lists what to cover: why you built it, the design choices, what people can click or filter, where the data comes from, and what it changed. If the real one is private, sketch it with made-up numbers.",
    "w": [
      "Tools come up later, if at all.",
      "They cannot judge it before they know what it was for.",
      "That is a result. It means little without the purpose.",
      ""
    ],
    "s": "https://static.jobs.production.amazon-jobs.brightspot.cloud/bf/5d/07e4c33e47d6bbe40ddfb4754170/transcript-amazon-prep-video-business-intelligence-engineer.docx",
    "from": [
      "bi-ae:ae-dash-09"
    ],
    "imp": {
      "bi-ae": "more"
    }
  }
]);

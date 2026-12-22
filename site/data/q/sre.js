// Quiz questions, primary topic Monitoring and SLOs. Original practice questions written from the source in s.
// Fields: as in the other question files, plus imp (how important the item is for a role: more, less or skip).
window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
    "id": "sre-01",
    "t": "sre",
    "topics": [
      "sre"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "less",
      "devops": "more"
    },
    "q": "Your target is 99.9% over 30 days. This month the service was down for everybody for 20 minutes. How much of the error budget is gone?",
    "o": [
      "About half. The budget is about 43 minutes",
      "All of it",
      "About a tenth",
      "None, because it was under 30 minutes"
    ],
    "a": [
      0
    ],
    "e": "0.1% of 30 days is 43.2 minutes, and 20 of 43 is 46%. With about 23 minutes left, one more outage like this fits. It's a good moment to slow down.",
    "w": [
      "",
      "99.9% allows more than 20 minutes in a month.",
      "With 99% the budget would be about 7 hours. Here it's 43 minutes.",
      "Every failed minute counts."
    ],
    "s": "https://sre.google/sre-book/availability-table/",
    "from": [
      "devops:sre-01"
    ]
  },
  {
    "id": "sre-02",
    "t": "sre",
    "topics": [
      "sre"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "less",
      "devops": "more"
    },
    "q": "Which of these is a good SLI (service level indicator) for a checkout?",
    "o": [
      "The share of checkout requests that succeed in under one second",
      "The CPU use of the checkout servers",
      "The number of checkout servers",
      "The number of releases per week"
    ],
    "a": [
      0
    ],
    "e": "An SLI measures what a user gets: good requests divided by all requests. The SLO is the target for that number, for example 99.9% over 28 days.",
    "w": [
      "",
      "Users don't feel the CPU. They feel slow or failed payments.",
      "It says nothing about how well they work.",
      "That's a number about the team, and not about the service."
    ],
    "s": "https://sre.google/workbook/implementing-slos/",
    "from": [
      "devops:sre-02"
    ]
  },
  {
    "id": "sre-03",
    "t": "sre",
    "topics": [
      "sre"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "less",
      "devops": "more"
    },
    "q": "The error budget for this month is used up, and a new feature is ready. What does a normal policy say?",
    "o": [
      "New features wait until the service is back within its target. Urgent fixes still go out",
      "Release it quickly, before more is lost",
      "Change the target to 99.99%",
      "Turn the alerts off until the month is over"
    ],
    "a": [
      0
    ],
    "e": "The budget turns the argument into a rule that both sides agreed on earlier. The team works on what broke the service first. If somebody wants an exception, a person with that right decides it openly.",
    "w": [
      "",
      "Each release is a risk, and there's no room left for one.",
      "A harder target makes the gap bigger.",
      "Then the users become the alarm."
    ],
    "s": "https://sre.google/workbook/error-budget-policy/",
    "from": [
      "devops:sre-03"
    ]
  },
  {
    "id": "sre-04",
    "t": "sre",
    "topics": [
      "sre"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "less",
      "devops": "more"
    },
    "q": "Your target is 99.9% over 30 days. For the last hour, 1% of requests have failed. How fast is the budget burning?",
    "o": [
      "10 times too fast. It's gone in about 3 days",
      "At normal speed",
      "100 times too fast. It's gone in about 7 hours",
      "1% of it is gone each day"
    ],
    "a": [
      0
    ],
    "e": "1% divided by the 0.1% that's allowed is a burn rate of 10. So 30 days shrink to 3. The usual rules wake somebody at 14.4 over one hour, or at 6 over six hours.",
    "w": [
      "",
      "Normal speed would be 0.1% of failed requests.",
      "That would be 10% of failed requests.",
      "At a burn rate of 10, it's a third of the budget each day."
    ],
    "s": "https://sre.google/workbook/alerting-on-slos/",
    "from": [
      "devops:sre-04"
    ]
  },
  {
    "id": "sre-05",
    "t": "sre",
    "topics": [
      "sre"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "less",
      "devops": "more"
    },
    "q": "You measure latency, traffic and errors of an API. Which golden signal is missing, and what's an example?",
    "o": [
      "Saturation, such as how full the connection pool is",
      "Uptime, such as the percentage for last month",
      "Cost, such as the price per request",
      "Security, such as failed logins"
    ],
    "a": [
      0
    ],
    "e": "Saturation shows how full the service is, in the part that runs out first. Many systems get slower before they reach 100%, so set a target below that.",
    "w": [
      "",
      "Uptime comes from the errors. It isn't one of the four.",
      "Good to know, but not one of the four.",
      "Also useful, and also not one of the four."
    ],
    "s": "https://sre.google/sre-book/monitoring-distributed-systems/",
    "from": [
      "devops:sre-05"
    ]
  },
  {
    "id": "sre-06",
    "t": "sre",
    "topics": [
      "sre"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "less",
      "devops": "more"
    },
    "q": "The average response time is 200 ms, but some customers say that the page takes forever. What do you look at?",
    "o": [
      "The 99th percentile, split by page and customer",
      "The average over a longer time",
      "The CPU of the servers",
      "The number of requests"
    ],
    "a": [
      0
    ],
    "e": "An average hides the slow end. If 1 of 100 requests takes 10 seconds, the average moves by only 0.1 seconds. Then find out what the slow ones have in common.",
    "w": [
      "",
      "A longer average hides it even better.",
      "It can be low while a request waits for something else.",
      "It doesn't show how long each one took."
    ],
    "s": "https://sre.google/sre-book/monitoring-distributed-systems/",
    "from": [
      "devops:sre-06"
    ]
  },
  {
    "id": "sre-07",
    "t": "sre",
    "topics": [
      "sre"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "less",
      "devops": "more"
    },
    "q": "An alert says `http_errors_total > 100`. It rings all day, although errors are rare. What's wrong?",
    "o": [
      "It's a counter, and it only goes up. Use its rate",
      "100 is a bit too high",
      "Prometheus counts every error twice",
      "The name is too long"
    ],
    "a": [
      0
    ],
    "e": "A counter adds up since the app started. Look at how fast it grows, with `rate(http_errors_total[5m])`, and divide by all requests, so the alert works at noon and at night.",
    "w": [
      "",
      "With a higher number it rings a bit later, and then forever.",
      "It counts each one once.",
      "The name plays no part."
    ],
    "s": "https://prometheus.io/docs/concepts/metric_types/",
    "from": [
      "devops:sre-07"
    ]
  },
  {
    "id": "sre-08",
    "t": "sre",
    "topics": [
      "sre"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "less",
      "devops": "more"
    },
    "q": "Every night a backup pushes the CPU over 90%, and somebody is woken up. Users notice nothing. What's the best change?",
    "o": [
      "Alert on what users feel, such as errors and slow answers",
      "Raise the limit to 95%",
      "Mute all alerts at night",
      "Run the backup at noon"
    ],
    "a": [
      0
    ],
    "e": "Wake people up for symptoms that need a person now. High CPU during a backup is normal. Keep the graph for finding causes, and delete the alert.",
    "w": [
      "",
      "Tomorrow's backup may reach 96%.",
      "Then a real outage stays silent too.",
      "Then it hits the users, and the alert still says nothing useful."
    ],
    "s": "https://prometheus.io/docs/practices/alerting/",
    "from": [
      "devops:sre-08"
    ]
  },
  {
    "id": "sre-09",
    "t": "sre",
    "topics": [
      "sre"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "less",
      "devops": "less"
    },
    "q": "A developer adds the user ID as a label to a metric. A day later Prometheus runs out of memory. Why?",
    "o": [
      "Each new value of a label makes a new time series",
      "User IDs are encrypted",
      "Labels can't hold numbers",
      "Prometheus keeps each label for a year"
    ],
    "a": [
      0
    ],
    "e": "A million users means a million series, for each metric that has the label. Put IDs into logs or traces, and keep labels for small sets such as the status code.",
    "w": [
      "",
      "They're plain text here.",
      "They can. The number of different values is the problem.",
      "How long it keeps data is one setting for everything."
    ],
    "s": "https://prometheus.io/docs/practices/naming/",
    "from": [
      "devops:sre-09"
    ]
  },
  {
    "id": "sre-10",
    "t": "sre",
    "topics": [
      "sre"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "less",
      "devops": "less"
    },
    "q": "You keep 5% of all traces, chosen at the start of each request. A rare error is never among them. What helps?",
    "o": [
      "Choose at the end, so that all traces with an error are kept",
      "Keep 10%",
      "Add more log lines",
      "Take fewer metrics"
    ],
    "a": [
      0
    ],
    "e": "At the start, nobody knows yet if a request will fail. Tail sampling waits until the trace is complete and then decides. It costs more memory, because every trace is held for a moment.",
    "w": [
      "",
      "You'd still miss most of the rare ones.",
      "Logs help, but they don't show the path of the request.",
      "Metrics and traces don't share a budget."
    ],
    "s": "https://opentelemetry.io/docs/concepts/sampling/",
    "from": [
      "devops:sre-10"
    ]
  },
  {
    "id": "sre-11",
    "t": "sre",
    "topics": [
      "sre"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "less",
      "devops": "less"
    },
    "q": "A CloudWatch alarm watches a number that the app sends every minute. The app dies and sends nothing. How should the alarm treat the missing data?",
    "o": [
      "As bad (`breaching`), so that the alarm rings",
      "As good (`notBreaching`)",
      "It should ignore it (`ignore`)",
      "It should wait for the next value (`missing`)"
    ],
    "a": [
      0
    ],
    "e": "Silence from something that should talk every minute is a problem. For a number that's only sent when an error happens, it's the other way round: no data is good news.",
    "w": [
      "",
      "Then a dead app looks healthy.",
      "Then the alarm stays in its last state, which was fine.",
      "That's the default. The alarm then says that it has too little data, and usually nobody is called."
    ],
    "s": "https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/alarms-and-missing-data.html",
    "from": [
      "devops:sre-11"
    ]
  },
  {
    "id": "sre-12",
    "t": "sre",
    "topics": [
      "sre"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "less",
      "devops": "less"
    },
    "q": "Which of these is toil?",
    "o": [
      "Restarting the same service by hand every morning",
      "Writing the design for a new service",
      "A meeting about next year's plan",
      "Finding the cause of a new kind of outage"
    ],
    "a": [
      0
    ],
    "e": "Toil is work by hand that comes back, could be automated, and leaves nothing better behind. Google tries to keep it under half of the team's time.",
    "w": [
      "",
      "That's engineering. It lasts.",
      "Not fun for everyone, but it's called overhead.",
      "New problems need thinking, and the result stays."
    ],
    "s": "https://sre.google/sre-book/eliminating-toil/",
    "from": [
      "devops:sre-12"
    ]
  },
  {
    "id": "sre-13",
    "t": "sre",
    "topics": [
      "sre"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "less",
      "devops": "less"
    },
    "q": "Each of four servers reports its own 99th percentile. May you take the average of the four numbers?",
    "o": [
      "No. Add up the histograms of all four, and calculate the percentile from that",
      "Yes, if the servers are the same size",
      "Yes, if there are at least three servers",
      "No. Take the smallest of the four"
    ],
    "a": [
      0
    ],
    "e": "A percentile of a part says little about the whole. One server may have served ten times more requests. Histograms count requests in groups, and counts can be added.",
    "w": [
      "",
      "The size doesn't matter. The number and mix of requests do.",
      "The mistake stays, with any number of servers.",
      "That hides the slowest server."
    ],
    "s": "https://prometheus.io/docs/practices/histograms/",
    "from": [
      "devops:sre-13"
    ]
  }
]);

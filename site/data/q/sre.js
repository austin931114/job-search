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
      "About half",
      "All of it",
      "About a tenth",
      "None of it"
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
      "The share of checkouts that succeed within one second",
      "The average CPU use of the checkout servers per hour",
      "The number of checkout servers that are running now",
      "The number of complaints about the checkout each week"
    ],
    "a": [
      0
    ],
    "e": "An SLI measures what a user gets: good requests divided by all requests. The SLO is the target for that number, for example 99.9% over 28 days.",
    "w": [
      "",
      "Users don't feel the CPU. They feel slow or failed payments.",
      "It says nothing about how well they work.",
      "Most users don't complain, and a number per week comes too late."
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
      "It waits until the service is within its target again",
      "It goes out quickly, before the next month starts",
      "It goes out, and the target is set lower for this month",
      "It goes out at night, when fewer people can notice"
    ],
    "a": [
      0
    ],
    "e": "The budget turns the argument into a rule that both sides agreed on earlier. The team works on what broke the service first, and urgent fixes still go out. If somebody wants an exception, a person with that right decides it openly.",
    "w": [
      "",
      "Each release is a risk, and there's no room left for one.",
      "A target that moves when you miss it says nothing.",
      "The users at night count as well, and there's no room left for a risk."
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
      "100 times too fast. It's gone in about 7 hours",
      "3 times too fast. It's gone in about 10 days",
      "At normal speed. It lasts for the 30 days"
    ],
    "a": [
      0
    ],
    "e": "1% divided by the 0.1% that's allowed is a burn rate of 10. So 30 days shrink to 3. The usual rules wake somebody at 14.4 over one hour, or at 6 over six hours.",
    "w": [
      "",
      "That would be 10% of failed requests.",
      "That would be 0.3% of failed requests.",
      "Normal speed would be 0.1% of failed requests."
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
      "Uptime, such as the percentage for the whole last month",
      "Cost, such as the price for a thousand requests",
      "Security, such as the number of failed logins"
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
      "The 99th percentile, split by page",
      "The average over a longer time, such as a week",
      "The CPU use of the servers in the same hour",
      "The number of requests per second"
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
      "It's a counter, so it only goes up until the app starts again",
      "The limit is too low for a service with many users",
      "Prometheus counts an error again at each scrape",
      "The alert needs `for: 5m`, so that it waits a little"
    ],
    "a": [
      0
    ],
    "e": "A counter adds up since the app started. Look at how fast it grows, with `rate(http_errors_total[5m])`, and divide by all requests, so the alert works at noon and at night.",
    "w": [
      "",
      "With a higher number it rings a bit later, and then forever.",
      "The app counts each error once. Prometheus only reads the number.",
      "Then it starts five minutes later. The number still never goes down."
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
      "Raise the limit to 95%, and look at it again next month",
      "Mute all alerts for the two hours that the backup takes",
      "Move the backup to noon, when somebody is at work anyway"
    ],
    "a": [
      0
    ],
    "e": "Wake people up for symptoms that need a person now, such as errors and slow answers. High CPU during a backup is normal. Keep the graph for finding causes, and delete the alert.",
    "w": [
      "",
      "Tomorrow's backup may reach 96%.",
      "Then a real outage in that time stays silent too.",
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
      "Prometheus keeps the values of each label for a year",
      "Labels are made for text, and numbers take more room",
      "User IDs are encrypted first, and that takes memory"
    ],
    "a": [
      0
    ],
    "e": "A million users means a million series, for each metric that has the label. Put IDs into logs or traces, and keep labels for small sets such as the status code.",
    "w": [
      "",
      "How long it keeps data is one setting for everything.",
      "Every label value is text. The number of different values is the problem.",
      "Prometheus doesn't encrypt labels."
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
      "Choose at the end, and keep all with an error",
      "Keep 10%, so that twice as many errors are in it",
      "Add more log lines to the service that fails",
      "Choose at the start, but by user and not by chance"
    ],
    "a": [
      0
    ],
    "e": "At the start, nobody knows yet if a request will fail. Tail sampling waits until the trace is complete and then decides. It costs more memory, because every trace is held for a moment.",
    "w": [
      "",
      "You'd still miss most of the rare ones.",
      "Logs help, but they don't show the path of the request.",
      "At the start, nobody knows yet which request will fail."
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
      "Writing down the design for a new internal service",
      "A long meeting about the budget for the next year",
      "Finding the cause of an outage that nobody has seen before"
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
      "No. Calculate it from the histograms of all four",
      "Yes, if the four servers are the same size",
      "Yes, if each one had at least 100 requests",
      "No. Take the highest of the four, which is exact"
    ],
    "a": [
      0
    ],
    "e": "A percentile of a part says little about the whole. One server may have served ten times more requests. Histograms count requests in groups, and counts can be added.",
    "w": [
      "",
      "The size doesn't matter. The number and mix of requests do.",
      "More requests make each number better, but the average of them is still wrong.",
      "The real value can't be higher than that, but it's often lower."
    ],
    "s": "https://prometheus.io/docs/practices/histograms/",
    "from": [
      "devops:sre-13"
    ]
  },
  {
    "id": "sre-14",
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
    "q": "A Datadog monitor on a cloud metric keeps sending No Data alerts, but the graph fills in a few minutes later. What's the fix?",
    "o": [
      "Add an evaluation delay, so the monitor waits for late data",
      "Set the monitor to treat no data as zero",
      "Turn off the no-data notification for this monitor",
      "Lower the threshold, so the alert fires less often"
    ],
    "a": [
      0
    ],
    "e": "The data isn't missing, it's late, which is common for metrics backfilled from a cloud provider. An evaluation delay makes the monitor look at a window that has filled in. Datadog suggests 15 minutes (900 seconds) for such metrics.",
    "w": [
      "",
      "Counting late data as zero turns a delay into a false drop.",
      "Then a host that really stops sending goes unnoticed.",
      "The threshold isn't the problem. The data simply isn't there yet when the monitor checks."
    ],
    "s": "https://docs.datadoghq.com/monitors/configuration/",
    "from": [
      "devops:sre-14"
    ]
  }
]);

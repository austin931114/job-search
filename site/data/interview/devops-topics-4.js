// Containers and pipelines interview guide, part 6: topics on monitoring and incidents, and on scripts, tickets and AI tools.
(function () {
  var G = window.INTERVIEW.devops;
  G.topics = (G.topics || []).concat([
    // ---------------------------------------------------------------- monitoring and incidents
    { id: "signals", group: "ops", imp: "more", title: "What to measure: four signals",
      terms: ["golden-signals", "latency-and-throughput", "saturation", "p99"],
      why: "More important: two reported interviews ask what to monitor. A Meta production engineer screen (2025) gave CPU, disk and I/O numbers and asked what else to collect, and a Siemens DevOps interview (2026) asked how to monitor a Kubernetes cluster. Monitoring is also named in 76% of the DevOps and platform postings counted for this guide.",
      what: "Google's SRE book names four things to watch for any service that people use. They show what users feel, so start with them and not with the CPU. [[s-mon]]",
      short: "I'd start with what users notice: how long requests take, how many come in, how many fail, and how full the system is. I'd take the time as a percentile, because an average hides the slow requests. Then I'd add one check from outside that does what a user does, such as signing in, because everything inside can look healthy while the certificate has run out. Single machines come after that.",
      points: ["Start with what users notice, and only then look at single machines.", "The four signals are latency, traffic, errors and saturation, which is how full the system is.", "Take response times as a percentile, because an average hides the slow requests.", "Add a check from outside that does what a user does, such as signing in.", "Ask which failure hurt the team most in the last year, so the first alert catches that one."],
      table: { head: ["Signal", "It means", "Example for a web API"], rows: [
        ["Latency", "How long a request takes. Look at failed ones separately [[s-mon]]", "99% of requests finish in 400 ms"],
        ["Traffic", "How much is asked of it [[s-mon]]", "Requests per second"],
        ["Errors", "How many fail, also wrong answers with a 200 [[s-mon]]", "Share of 5xx answers"],
        ["Saturation", "How full it is. Many systems get slow before 100% [[s-mon]]", "Connections in use, queue length"]
      ] },
      breaks: [
        "**The average looks fine.** A few very slow requests disappear in it. Use percentiles: p99 is the time that 99% of requests stay under. [[s-mon s-slo]]",
        "**All servers are green, and users complain.** You measure the machines and not the service. Add a check from outside.",
        "**The graph is empty.** The collector may be down. No data isn't good news. [[cw-missing]]"
      ],
      checks: ["Ask of every graph: what would I do if this line went up? If there's no answer, it doesn't belong on the first page."],
      q: "You take over a service that has no monitoring. What do you measure first, and why?",
      a: "I start with what its users notice. For a web service that's four numbers: how long requests take, how many come in, how many fail, and how full the system is. I'd take the time as a percentile, because an average hides the slow ones. I'd split the errors by type, so a customer's typing mistake doesn't look like our outage. For how full it is, I'd pick the thing that runs out first here. Often that's database connections or a queue, and less often the CPU. Then I'd add one check from outside that does what a user does, such as signing in, because everything inside can look healthy while the certificate has run out. Only after that do I go down to single machines. And before I choose a tool, I'd ask the team which failure hurt them most in the last year, because the first alert should catch that one.",
      basis: "know", s: "s-mon s-slo" },

    { id: "mlt", group: "ops", imp: "more", title: "Metrics, logs and traces",
      terms: ["metric-counter", "metric-histogram", "structured-log", "trace", "label-cardinality", "trace-sampling"],
      why: "More important: a Datadog technical account manager interview (2026) covered observability concepts, and the candidate blamed the rejection on knowing too little about them. A follow-up in a reported Datadog SRE interview (2026) asked how a system tells a missing metric from a late one. Monitoring and logging came up in 36% of one vendor's 134 recorded DevOps interviews.",
      what: "Three kinds of evidence. **Metrics** are numbers over time, and they say that something is wrong. **Logs** are lines written by the app, and they say what happened. **Traces** follow one request through all services, and they say where the time went. A trace ID in the log lines connects them. [[o-signals o-traces o-ctx]]",
      short: "I go from wide to narrow. Metrics first: when did it start, is it every page or one, everybody or one region, and what did we release at that minute? Then a few traces of slow requests show which step took the time. With the trace ID I read the log lines of that one request, because they say what it was trying to do.",
      points: ["Go from wide to narrow: metrics, then traces, then logs.", "Metrics say when it started and which pages and users it hits, and you compare that minute with your releases.", "A trace of a slow request shows which step took the time.", "The trace ID leads to the log lines of that one request, which say what it was trying to do.", "Without traces, start and end times in the logs still help, and you write that gap down."],
      breaks: [
        "**A label with user IDs.** In Prometheus, every new combination of labels is a new time series. With millions of users it gets slow and expensive. [[p-naming p-instr]]",
        "**The failed request has no trace.** If the system decides at the start which 5% it keeps, most errors are lost. Deciding at the end keeps them, but it's harder to run. [[o-samp]]",
        "**A counter drops to zero.** The app restarted. `rate()` knows about that, so take the rate first and add up afterwards. [[p-func p-types]]",
        "**Percentiles added up.** You can't take the average of ten p99 values. Use histograms, which can be combined. [[p-hist]]"
      ],
      cmds: [
        { c: "sum(rate(http_requests_total{status=~\"5..\"}[5m])) / sum(rate(http_requests_total[5m]))", m: "In Prometheus: the share of requests that failed in the last 5 minutes. [[p-func]]" },
        { c: "histogram_quantile(0.99, sum by (le) (rate(http_request_duration_seconds_bucket[5m])))", m: "In Prometheus: the time that 99% of requests stay under. [[p-hist p-func]]" }
      ],
      q: "Users say that the app is slow since this morning. How do you use metrics, logs and traces to find out why?",
      a: "I go from wide to narrow. The metrics come first. When exactly did it start, is it every page or one, and is it everybody or one region? That usually cuts the problem down to one service and one minute, and I compare that minute with our releases. Then I open a few traces of slow requests. A trace shows each step as a bar, so I can see where the time went. If the longest bar is a database call, I know where to go next. Then I take the trace ID and read the log lines of that one request, because they say what it was trying to do. Going the other way round, with the logs first, means reading a million lines with no idea what I'm looking for. If there are no traces, I can still get far with start and end times in the logs. And I'd write down that gap, because next time we'll want them.",
      basis: "know", s: "o-signals o-traces s-trouble" },

    { id: "slo", group: "ops", imp: "more", title: "Reliability targets: SLI, SLO and the error budget",
      terms: ["sli", "slo", "service-level-agreement", "error-budget"],
      why: "More important: a Cisco ThousandEyes SRE interview (2025) asked about SLI and SLO concepts and how you would put them in place. Reliability and incidents came up in 30% of the 134 recorded DevOps interviews that one vendor counted. The error budget also settles when to release and when to alert, so it helps with those questions too.",
      what: "An **SLI** is a measure, such as good requests divided by all requests. An **SLO** is the target for it, over a time window. An **SLA** is a contract, with a price if you miss it. The **error budget** is what the target leaves over: 99.9% leaves 0.1% that may fail. [[s-slo w-slo s-risk]]",
      short: "Over 28 days, 99.9% of checkout requests succeed and finish within two seconds. A server error or a slow success counts as bad, but a customer's wrong card number doesn't. With a million requests, that leaves a budget of a thousand that may fail. While some of it is left we release normally, and when it's gone we slow down and fix what used it up, as agreed with the product owner in advance.",
      points: ["Say the SLO in one sentence, with a number, a time window and what counts as good.", "A slow success counts as bad, and a customer's wrong card number doesn't count.", "Take the target from the data of the last months, so it's one the team can keep.", "At 99.9%, a million requests leave an error budget of a thousand failures.", "Agree with the product owner in advance on what happens when the budget is gone."],
      table: { head: ["Target", "Down per month", "Down per year"], rows: [
        ["99%", "7.2 hours [[s-avail]]", "3.65 days"],
        ["99.5%", "3.6 hours [[s-avail]]", "1.83 days"],
        ["99.9%", "43 minutes [[s-avail]]", "8.8 hours"],
        ["99.95%", "22 minutes", "4.4 hours [[s-avail]]"]
      ] },
      breaks: [
        "**The target is 100%.** Nobody can keep it, and every change becomes a risk. Google calls it the wrong target. [[s-risk s-slo]]",
        "**It measures the wrong thing.** The server was up, but nobody could pay. Pick what users came to do.",
        "**The budget is spent, and nothing changes.** Agree before on what happens then, for example that only urgent and security fixes go out. [[w-budget]]"
      ],
      checks: ["Can you say it in one sentence with a number, a time window, and what counts as good? If not, it isn't an SLO yet."],
      q: "Define an SLO for an online store's checkout. Use real numbers.",
      a: "I'd say it like this: over 28 days, 99.9% of checkout requests succeed and finish within two seconds. Let me take that apart. Good means that the customer gets a correct answer in time. So a server error counts as bad, and a slow success does too. A wrong card number doesn't count, because we did our job. The number should come from the data. If we've reached 99.95 in the last months, then 99.9 is a target we can keep. It also leaves a budget. With a million requests, a thousand may fail. As long as there's budget left, we release normally. When it's used up, we slow down and fix what caused it, and the product owner has agreed to that before. I'd have an alert on how fast we use it up. And I'd come back after a month and ask the support team if the number matches what customers told them.",
      basis: "know", s: "s-slo w-slo w-budget" },

    { id: "alert", group: "ops", imp: "more", title: "Alerts that are worth waking up for",
      terms: ["burn-rate", "error-budget", "alert-fatigue", "runbook", "on-call"],
      why: "More important: two reported interviews and one interview guide ask about alerting. The guide (2025) asks for alerting that doesn't drown the team in noise. The follow-ups to a site-down case at Bloomberg (2025) include it, and a reported Datadog SRE interview (2026) asked for the design of a metrics and alerting system.",
      what: "An alert at night should mean that users have a problem now and that a person can do something about it. Everything else is a ticket or a graph. [[s-mon p-alerting]] A good way is to watch how fast the error budget goes. **Burn rate 1** uses it up in exactly the window. [[w-alert]]",
      short: "I'd take a week of alerts and ask of each one: did a user notice, and did a person have to do something? If both answers are no, it becomes a graph or goes away, and what can wait becomes a ticket. What's left gets a runbook that says what to do first. Many are probably about causes like CPU, and a few alerts on errors and response times catch the same problems.",
      points: ["Go through a week of alerts and ask of each one if a user noticed and if a person had to act.", "If both answers are no, turn the alert into a graph or delete it.", "What can wait until morning becomes a ticket, and each alert that still wakes somebody gets a runbook that says what to do first.", "A few alerts on errors and response times catch the same problems as many alerts on causes like CPU or disk.", "The people on call agree to each alert you remove, and after a month you look at what you missed."],
      table: { head: ["For a 99.9% target over 30 days", "Errors", "Budget gone in"], rows: [
        ["Burn rate 1", "0.1% [[w-alert]]", "30 days"],
        ["Burn rate 10", "1% [[w-alert]]", "3 days"],
        ["Burn rate 1,000", "100% [[w-alert]]", "43 minutes"]
      ] },
      breaks: [
        "**Too many alerts.** People stop reading them, and then they miss the real one. Google writes that a person can react with urgency only a few times a day. [[s-mon]]",
        "**One failure, 200 messages.** Group them, and let the first alert hold back the ones that follow from it. Alertmanager can do both, and calls the second one inhibition. [[p-am]]",
        "**It flaps.** The value crosses the line for some seconds. Make the alert wait, for example with `for: 5m`. [[p-rules]]"
      ],
      checks: [
        "For each alert: who gets it, what should they do first, and where is that written down?",
        "In CloudWatch, decide what missing data means. For an alarm on errors, use `notBreaching`. For a number that should always be there, use `breaching`. [[cw-missing]]"
      ],
      q: "Your team gets 60 alerts a night, and nobody reads them anymore. What do you do?",
      a: "This is dangerous, because the one that matters is in there too. I'd take a week of alerts and put each one in a group. Did a user notice anything? Did a person have to do something? If both answers are no, it goes to a graph or gets deleted. If somebody did the same three steps each time, a script should do them. If it can wait until morning, it becomes a ticket. What's left should wake somebody up, and each of those needs a page that says what to do first. Then I'd change what we alert on. Many of those 60 are probably about causes, like CPU or disk, and a few alerts on errors and response times would catch the same problems. I wouldn't do it alone or in secret. The people on call should agree to each one we remove, and after a month we look at what we missed.",
      basis: "know", s: "s-mon p-alerting w-alert" },

    { id: "incident", group: "ops", imp: "more", title: "Running an incident",
      terms: ["incident", "incident-lead", "blast-radius", "rollback"],
      why: "More important: reported SRE interviews asked about incidents at Bloomberg (2025, a website down after a deployment), Cisco ThousandEyes (2025, scenarios on incident management) and Datadog (2026, a real past incident, decision by decision). On-call or incidents are named in 55% of the DevOps and platform postings counted for this guide.",
      what: "In a big outage, one person leads and doesn't fix. They keep the overview, give out the work and decide. One group changes the system, and nobody else does. Someone tells customers and managers what's going on, at fixed times. [[s-manage w-inc pd-roles]]",
      short: "First I say in the channel that there's an incident, check if it's every customer or some, and make sure one person leads. Then I look at what changed in the last hour, and if there was a release, we save the logs and roll it back, even before we understand it. Meanwhile someone tells customers what's broken and when they'll hear from us again. When it's back, I test it like a customer would.",
      points: ["Say early, in the channel where people look, that there's an incident.", "Check how bad it is: every customer or some, and since when.", "If it's big, ask for help and make sure one person leads, which in your first week may be somebody else.", "Look at what changed in the last hour, save the logs, and roll a release back even before you understand the cause.", "Tell customers what doesn't work, that you're on it, and when they'll hear from you again."],
      table: { head: ["Role", "Does", "Doesn't"], rows: [
        ["Incident commander", "Leads, decides, keeps the overview [[pd-roles s-manage]]", "Fix things [[pd-roles]]"],
        ["Operations", "The only ones who change the system [[s-manage]]", "Write to customers"],
        ["Communications", "Regular updates, inside and outside [[s-manage pd-roles]]", "Guess at a cause"],
        ["Scribe", "Writes down the times and the decisions [[pd-roles]]", "Tidy up the story"]
      ] },
      breaks: [
        "**Everybody fixes at once.** Two changes at the same time, and nobody knows which one helped. [[s-manage]]",
        "**Looking for the cause while users wait.** First make it work again: roll back, move the traffic, turn a feature off. [[s-trouble w-inc]]",
        "**Nobody says anything.** Write to customers at fixed times, even if there's nothing new. [[sre-atl]] PagerDuty also tells its managers about every 30 minutes how things stand. [[pd-during]]"
      ],
      checks: ["If you aren't sure how serious it is, treat it as the more serious one. Don't discuss the level during the incident. Do that in the review. [[pd-sev]]"],
      q: "It's your first week on call, and the shop is down. Take me through the first 30 minutes.",
      a: "First I say out loud that there's an incident, in the channel where people look. Declaring it early costs little. I check how bad it is: is it every customer or some, and since when? If it's big, I ask for help and make sure that one person leads. In my first week that may be somebody else, and I'll say that openly. Then I look at what changed in the last hour, because a release or a setting is the usual suspect. If there was one, rolling it back is our first move, even before we understand it. I save the logs before that. While we work, someone writes a short update for customers: what doesn't work, that we're on it, and when they'll hear from us again. I write down each step with the time. When it's back, I test it the way a customer would, and I keep watching for a while. After that comes the question of why.",
      basis: "know", own: "The Proptimal crash: who told the user, and what you said.", s: "w-inc s-manage s-trouble pd-during" },

    { id: "post", group: "ops", imp: "more", title: "The postmortem",
      terms: ["blameless", "post-incident-analysis", "incident"],
      why: "More important: a reported Datadog SRE on-call round (2026) went through a real past incident and asked for each decision point, and an Apple SRE hiring manager (2025) asked about incident management experience. A Google SRE question in a prep guide (2026) asks for both the short-term and the long-term fix after a bad release.",
      what: "A written record of what happened, what it did to users, what people did, why it happened, and what will change. Blameless means you ask why the system let it happen. You assume that people acted sensibly with what they knew. [[s-post]]",
      short: "A user's app crashed, because data in the database had a type that the new code didn't expect. First I got the user working again: I rolled back to the last good version and restored the data. Then I looked for the cause: nothing had checked the data on its way in. We added strict type checks, so a mistake like that stops in the pipeline, and today I'd also add an alert on errors.",
      points: ["Say in one sentence what broke and what it did to the user.", "The user came first: a rollback to the last good version, then the data restored from a backup.", "The cause came after that: nothing checked the data's type on its way in.", "What changed is strict type checks, so a mistake like that stops in the pipeline and doesn't reach a user.", "An alert on errors would tell us before a user has to."],
      breaks: [
        "**\"Human error\" as the cause.** Ask one more question: why was it so easy to do that? [[s-post]]",
        "**Twenty actions, no owner.** Three with a name and a date get done.",
        "**It's written only after big outages.** Agree before on what needs one: users were hit, data was lost, someone had to step in, it took too long, or your monitoring missed it. [[s-post]]"
      ],
      checks: ["Read it as somebody who wasn't there. Can you tell when it started, who noticed, what helped, and what's different now?"],
      deep: [
        "**Agree before on what needs one.** Users were hit, data was lost, someone had to step in, it took too long, or your monitoring missed it. [[s-post]]",
        "**Write down what happened,** so somebody who wasn't there can tell when it started, who noticed, what helped, and what it did to users. [[s-post]]",
        "**Ask why the system let it happen.** If the answer is \"human error\", ask one more question: why was it so easy to do that? [[s-post]]",
        "**Choose a few actions,** each with one owner, a date and a ticket. The ones that lower the risk most come first.",
        "**Have it reviewed, then share it** as widely as it would help, without customer data or secrets. Google's SRE book says that a postmortem nobody reviewed might as well not exist. [[s-post]]"
      ],
      q: "Tell me about a time something of yours broke in production. What changed afterwards?",
      a: "At Proptimal, a user's app crashed. The data in the database had a type that the new code didn't expect. My first job was to get the user working again, so I rolled production back to the last good version and restored the data from a backup and the entry history. Then I looked for the reason with less pressure. The app had trusted that the data would always have the right type, and nothing checked it on the way in. I ran a migration that repaired the data, and we released again. What changed afterwards is the part I care about. We added strict type checks, so a mistake like that stops in the pipeline and doesn't reach a user. What I'd add today is an alert on errors, so we hear about it before a user has to tell us. Those are the two questions I'd ask after any incident: how could we have known sooner, and what would have stopped it?",
      basis: "work", own: "How long it took from the crash to the rollback, and what you told the user.", s: "s-post" },

    // ---------------------------------------------------------------- monitoring products (added from the question bank map, 2026-12-23)
    { id: "ddagent", group: "ops", imp: "more", title: "Datadog: the Agent, its keys and checks, and a broken integration",
      terms: ["datadog-agent", "dogstatsd", "unified-service-tagging"],
      why: "More important if you interview at Datadog, or at a company that runs it: 2 of 35 saved support and infrastructure postings name it. Three reported Datadog interviews from 2024 to 2026 cover it, with an online task to install Docker and the Agent on a VM, a pair session to fix a broken integration, and questions on the product.",
      deep: [
        "In one of the reported pair sessions, the broken integration was PostgreSQL, with five problems in all. So don't stop at the first fix: test again after each one.",
        "Other vendors set the same kind of task with their own agent, such as New Relic, so the method carries over: read its status, find its settings file, fix one thing, test."
      ],
      what: "Datadog is a hosted monitoring service. The **Agent** runs on each host or as a container, collects metrics, logs and traces, and sends them to Datadog with the account's **API key**. Its main file is `/etc/datadog-agent/datadog.yaml`, with the API key, the `site` and switches such as `logs_enabled`. Each integration has its own file, such as `conf.d/postgres.d/conf.yaml`. An **application key** is something else: a script needs it, together with an API key, to use Datadog's API. For a new script or AI tool, Datadog now suggests a personal or service access token instead, which needs no API key. [[dd-conf dd-keys dd-pg]]",
      short: "I'd start with `datadog-agent status`, because it shows whether the postgres check runs and what error it got. If the check isn't listed, the Agent didn't load the file, often because it's still called `conf.yaml.example`. If it's listed with an error, I check the connection: host, port, user, password and the `pg_monitor` role. I test each fix with `datadog-agent check postgres`, and I restart the Agent after every change to a yaml file.",
      points: ["`datadog-agent status` shows under Running Checks whether the postgres check runs, and its error.", "A check that isn't listed means the Agent didn't load its file, for example because it's still `conf.yaml.example`.", "A check with an error points to the connection: host, port, user, password and the `pg_monitor` role.", "Test a fix at once with `datadog-agent check postgres`, and restart the Agent after every change to a yaml file.", "If nothing at all arrives from the host, the API key, the `site` and the proxy come first."],
      table: { head: ["You see", "Check first"], rows: [
        ["Nothing arrives from the host", "Outbound internet or the proxy, the API key and the `site` in datadog.yaml, and that only one Agent runs [[dd-trouble]]"],
        ["One integration is missing", "`datadog-agent status`, under Running Checks, and `datadog-agent configcheck` [[dd-cmds]]"],
        ["You changed a file, and nothing changed", "Restart the Agent after every change to a yaml file [[dd-trouble dd-linux]]"],
        ["The PostgreSQL check can't connect", "The datadog user and its password, the `pg_monitor` role, and host, port and dbname in conf.yaml [[dd-pg]]"]
      ] },
      breaks: [
        "**The file is still `conf.yaml.example`.** The Agent reads `conf.yaml`, so copy or rename the example first. [[dd-conf]]",
        "**The `site` doesn't match the account.** Datadog runs several sites, and the Agent sends to the one named in datadog.yaml. [[dd-trouble dd-docker]]",
        "**Logs don't arrive.** Log collection needs `logs_enabled: true` in datadog.yaml, a logs block in the integration's conf.yaml with the path of the file, and for PostgreSQL, the database writing its log to a file. [[dd-pg]]",
        "**Graphs from different services don't line up.** Put the same three tags, `env`, `service` and `version`, on metrics, logs and traces. Datadog calls it unified service tagging. [[dd-ust]]"
      ],
      cmds: [
        { c: "sudo datadog-agent status", m: "The Agent's state, and under Running Checks each integration with its last error. [[dd-cmds]]" },
        { c: "sudo datadog-agent check postgres", m: "Runs one check once and shows what it collects, or why it fails. [[dd-cmds]]" },
        { c: "sudo datadog-agent configcheck", m: "The integration settings the Agent really loaded. [[dd-cmds]]" },
        { c: "sudo systemctl restart datadog-agent", m: "Needed after every change to a yaml file. [[dd-linux dd-trouble]]" },
        { c: "sudo datadog-agent flare", m: "Collects the Agent's logs and settings and sends them to Datadog support. [[dd-cmds]]" }
      ],
      q: "A customer's PostgreSQL integration in Datadog sends nothing. Work through it with me.",
      a: "I'd start with the Agent's own view, because it usually names the problem. `datadog-agent status` shows whether the Agent reaches Datadog at all and, under Running Checks, whether the postgres check runs and what error it got. If the check isn't listed, the Agent didn't load the file. configcheck shows what it loaded, and a common cause is a file that's still called conf.yaml.example, or one in the wrong folder. If the check is there with an error, I go through the connection: host, port, the datadog user and its password, and whether that user has the pg_monitor role. Running the check once with `datadog-agent check postgres` lets me test each fix right away. After every change to a yaml file I restart the Agent. If nothing at all arrives from the host, the API key, the site and the proxy come first. I'd fix one thing at a time and say each finding out loud, so the other person can follow and correct me.",
      next: [
        { q: "Install the Agent in Docker on a VM.", a: "Run it as a container with the Docker socket and the host's /proc and cgroup folders mounted read-only, and the key and site as variables: `docker run -d --cgroupns host --pid host --name dd-agent -v /var/run/docker.sock:/var/run/docker.sock:ro -v /proc/:/host/proc/:ro -v /sys/fs/cgroup/:/host/sys/fs/cgroup:ro -e DD_SITE=SITE -e DD_API_KEY=KEY registry.datadoghq.com/agent:7`. Then check that the host shows up in Datadog. The key goes in from a secret store or the shell, never into a file in Git. [[dd-docker]]" },
        { q: "How does the Agent find an app in a new container?", a: "Autodiscovery. The Agent notices new containers, and a label or annotation on the container says which check to run, such as `ad.datadoghq.com/CONTAINER.checks` on a Kubernetes Pod. `%%host%%` in that setting stands for the container's IP address, which changes every time. [[dd-ad]]" },
        { q: "How does an app send its own numbers?", a: "Through DogStatsD, which comes with the Agent. The app sends small messages over UDP, to port 8125 by default, and the Agent adds them up and sends the result on every 10 seconds. [[dd-statsd]]" },
        { q: "Where are the Agent's own logs?", a: "On Linux in `/var/log/datadog/`: agent.log for the Agent, and separate files for the trace agent, the process agent and DogStatsD. [[dd-logs]]" }
      ],
      basis: "know", s: "dd-cmds dd-conf dd-pg dd-trouble" },

    { id: "newrelic", group: "ops", imp: "more", title: "New Relic: an APM agent in a demo app",
      terms: ["apm-agent"],
      why: "More important if you interview at New Relic. Three reports from 2024 and 2025, for support and account jobs there: two describe a take-home that sets up the New Relic agent in a demo project, and one asked which New Relic services you'd suggest for a customer's problems.",
      what: "New Relic is a hosted monitoring service. It covers APM (monitoring of apps and services), infrastructure, logs, browser and mobile monitoring, synthetic checks that act like a user, alerts, and NRQL, a query language like SQL. [[nr-intro]] An **APM agent** is a library inside your app's process. It needs the account's **license key**, and it should get an **app name**, which is what you look for in the UI. [[nr-pyconf nr-node]]",
      short: "For a Node.js app I'd install the `newrelic` package, set the license key and a clear app name, and start it with `node -r newrelic app.js`, so the agent loads first. The key stays in an environment variable, not in Git. Then I send traffic, and after two or three minutes the app should appear in APM. If it hasn't after five, I check where the agent is installed, the key and the agent's log.",
      points: ["The APM agent is a library inside the app, and it needs the license key and an app name.", "In Node.js, `node -r newrelic app.js` loads the agent before any other module.", "Pass the license key as an environment variable, so it never lands in Git.", "Send some traffic, then find the app under its name in APM, with response times and throughput.", "No data after five minutes: check that the agent is in the app's environment, then the license key, the agent's log and the way out to New Relic."],
      table: { head: ["Language", "Install", "Start it"], rows: [
        ["Node.js", "`npm install newrelic`, then copy `newrelic.js` from node_modules/newrelic into the app [[nr-node]]", "`node -r newrelic app.js`, so the agent loads before any other module [[nr-node]]"],
        ["Python", "The agent in the app's own environment, and a newrelic.ini made by `newrelic-admin generate-config` [[nr-pynodata]]", "Start the app under `newrelic-admin run-program`, with `NEW_RELIC_CONFIG_FILE` naming the file, or call `newrelic.agent.initialize()` with its path [[nr-pyadmin nr-pyconf]]"]
      ] },
      breaks: [
        "**Installed in another environment.** The agent has to be in the same Python environment as the app, such as the same virtualenv. [[nr-pynodata]]",
        "**A wrong license key** in the config file. [[nr-pynodata]]",
        "**Loaded too late.** In Node.js the agent has to load before any other module, which `-r newrelic` makes sure of. [[nr-node]]",
        "**A setting seems ignored.** In Python the config file beats environment variables, and server-side configuration, if it's turned on, beats the file. [[nr-pyconf]]"
      ],
      cmds: [
        { c: "npm install newrelic", m: "Adds the Node.js agent to the app. [[nr-node]]" },
        { c: "NEW_RELIC_LICENSE_KEY=KEY NEW_RELIC_APP_NAME=demo-app node -r newrelic app.js", m: "Starts the app with the agent, with the key and the name from environment variables instead of newrelic.js. [[nr-node]]" }
      ],
      q: "Set up New Relic APM in a small demo app, then show me that it works.",
      a: "I'd follow the agent's own steps for the app's language, then prove it from end to end. For a Node.js app: install the newrelic package, copy newrelic.js into the project, and set two things, the license key and a clear app name such as demo-checkout. I'd pass the key as an environment variable, not in the file, so it never lands in Git. Then I start the app with node -r newrelic, which loads the agent before anything else, and I send it some traffic, because an idle app has little to show. After two or three minutes the app should appear under its name in APM, with response times and throughput. If it still hasn't after five minutes, I check in this order: the agent is in the same environment as the app, the license key is right, the agent's log has no errors, and the agent can reach New Relic. In the write-up for a take-home I'd say what I set, how I tested it, and what I'd do next.",
      next: [
        { q: "A customer asks which New Relic features they should use.", a: "I start from their problem, not the product list. Slow pages for users: browser monitoring. A slow or failing API: APM. Outages they hear about from customers first: synthetic checks and alerts. Hosts and containers: infrastructure monitoring. Then I show one NRQL query on their own data, because that makes it concrete. [[nr-intro]]" },
        { q: "Still no data after five minutes. What's your order?", a: "The agent is in the same environment as the app, and a current version. The license key in the config is right. Then the agent's own log, with detailed logging turned on if needed; if no log file appears at all, check that the agent may write in that folder. For Python, New Relic also has a diagnostics tool and a test that sends data to the UI. [[nr-pynodata]]" }
      ],
      basis: "know", s: "nr-node nr-pyconf nr-pynodata nr-intro" },

    { id: "splunk", group: "ops", imp: "less", title: "Splunk: why a log file isn't indexed",
      terms: ["universal-forwarder", "siem"],
      why: "Less important unless you interview at Splunk or the job names it. Two reports from Splunk interviews in 2024 asked why the contents of a file would not be taken in, and about your experience with observability tools or SIEM (security event) products.",
      what: "Splunk collects machine data, such as log files, into indexes that you search. On a server, a **Universal Forwarder** reads the files and sends them on. A file is read through a monitor stanza in inputs.conf, such as `[monitor:///var/log/app.log]`, with an `index` and a `sourcetype`. Without `index`, the events go to the default index, usually `main`. [[sp-monitor sp-crc]]",
      short: "Other files from that server arrive, so the forwarder works, and I look at this one file. Maybe no monitor stanza covers it, or a whitelist, a blacklist or `ignoreOlderThan` leaves it out. Maybe it starts with the same bytes as a file already read, so the forwarder skips it. Or it was indexed after all, in another index, so I'd search all indexes for its path, and check that the forwarder may read it.",
      points: ["Other files from the same server arrive, so the forwarder and its connection work.", "`splunk btool inputs list --debug` shows if a monitor stanza covers the file, or if a whitelist, a blacklist or `ignoreOlderThan` leaves it out.", "`splunk list inputstatus` says if the forwarder found the file and how far it has read it.", "A CRC conflict means that the file starts with the same bytes as one it read before, so it's skipped.", "It may be in another index or under another sourcetype, so search all indexes for its path."],
      table: { head: ["Cause", "How you see it"], rows: [
        ["The start of the file matches a file it already read [[sp-crc]]", "`crc conflict` or `seekptr checksum` in splunkd.log, or in `splunk list inputstatus` [[sp-crc]]"],
        ["The file is older than `ignoreOlderThan` allows [[sp-monitor]]", "The stanza in `splunk btool inputs list --debug` [[sp-crc]]"],
        ["A whitelist or blacklist leaves it out [[sp-monitor]]", "The same btool output"],
        ["It arrived, but in another index or with another sourcetype [[sp-monitor]]", "Search all indexes for the file's path as the source"]
      ] },
      breaks: [
        "**Two files with the same first 256 bytes.** The forwarder knows a file by a checksum (CRC) of its start, kept in its fishbucket together with how far it has read. A new file with the same header looks like one it already read, so it's skipped. [[sp-crc]]",
        "**The fix can read things twice.** `crcSalt = <SOURCE>` adds the file's path to the checksum, and `initCrcLength` makes the checksum cover more bytes. Both change the checksums, so files can be indexed again, and with `<SOURCE>` a rotated file such as app.log.1 can be read a second time. [[sp-crc]]"
      ],
      cmds: [
        { c: "$SPLUNK_HOME/bin/splunk list inputstatus", m: "Whether the forwarder found the file, and how far it has read it. [[sp-crc]]" },
        { c: "$SPLUNK_HOME/bin/splunk btool inputs list --debug", m: "The monitor stanzas that really apply, with the file each setting comes from. [[sp-crc]]" }
      ],
      q: "A customer says one log file never shows up in Splunk, though other files from the same server do. What could cause it?",
      a: "Other files from that server arrive, so the forwarder and its connection work. I'd look at this one file and its input. First, does a monitor stanza cover it? btool with --debug shows the settings that really apply and where each comes from, and a whitelist, a blacklist or ignoreOlderThan can leave the file out. Second, did the forwarder see it? splunk list inputstatus says whether it found the file and how far it read. A message about a CRC conflict means the file starts with the same bytes as one it read before, such as a fixed header, so the forwarder thinks it already has it. Then crcSalt or a longer initCrcLength helps, but both can make files be read twice, so I'd agree on that with the customer first. Third, maybe it was indexed after all, in another index or under another sourcetype, so I'd search for its path in all indexes. And I'd check that the forwarder may read the file at all.",
      next: [
        { q: "What's your experience with observability tools or SIEM products?", a: "Say what you've used and for what, then link it to theirs: for example, metrics and dashboards in one tool, log searches in another, and one problem you found with them. A SIEM collects security events from many systems to find attacks. If you haven't used one, say so, and name the part that carries over, such as writing searches over logs." },
        { q: "Why does `crcSalt = <SOURCE>` cause trouble with log rotation?", a: "It adds the path to the checksum. When app.log is renamed to app.log.1, the path changes, so the forwarder sees a new file and can index data it already has. [[sp-crc]]" }
      ],
      basis: "know", s: "sp-monitor sp-crc" },

    // ---------------------------------------------------------------- real reports, scripts, tickets, AI tools
    { id: "rounds", group: "live", imp: "more", title: "What people report about these interviews",
      terms: ["recruiter-screen", "panel-interview", "bar-raiser", "interview-ai-policy"],
      why: "More important: it shows which rounds to expect. Five reported platform and support interviews from 2024 and 2025 (Capgemini, Couchbase, dunnhumby, Palo Alto Networks and Svitla) all cover Kubernetes, and three of them add coding or Python. The rules on AI tools differ by company and by round, so ask the recruiter before you prepare.",
      what: "Reports from candidates and interviewers, 2020 to 2026. Most rows are one person's view, and most people are anonymous. Glassdoor, Taro, Blind and PracHub block automated reading, so those were read only through the text that search results show.",
      short: "Yes, four short ones: what will we do in that hour, which area will the technical part go into, may I use documentation or an AI tool, and who will I be talking to? Then I know which tools to have ready, what to prepare, and which examples from my work to bring. Could you also send me the format in writing, so I don't get a detail wrong?",
      points: ["What will we do in that hour: talk, work in a terminal, or write something?", "Which area will the technical part go into, and do networking or Linux get the same weight as deployments and containers?", "May I use documentation, a search engine or an AI tool, and how should I say it when I do?", "Who will I be talking to, an engineer from the team or a manager?", "Could you send me the format in writing?"],
      table: { head: ["Where and when", "What happened", "What to take from it"], rows: [
        ["AWS cloud support, Herndon, June and July 2025", "A phone round, then four interviews: two technical, two with managers or about behavior. One person got the offer and called networking a must. The other didn't. [[e-gd-aws]]", "The person with the offer called networking a must, so do that guide too."],
        ["AWS cloud support, database area, Herndon, January 2025", "Turned down after the technical phone interview. The topics came from the area they had chosen. [[e-gd-aws2]]", "Know your own area for the first technical call. It isn't only general questions."],
        ["AWS cloud support, February 2025", "The technical part went well. They were turned down, and they blame their answers about behavior. [[e-gd-aws2]]", "Practice your stories as much as the technology."],
        ["Amazon, support engineer for DevOps work, Bangalore, December 2020", "An offer after five rounds: two about behavior, two mostly on the Linux command line, and one with a small coding task. In the debugging round, a wrong answer from an API was followed from the network down to the data. [[e-amz20]]", "Practice log lines, a full disk and a small shell script. Every round was also judged on the Leadership Principles."],
        ["Datadog support, several reports", "An engineer plays the customer while you look for faults in a running system. One report counts five faults. [[e-gd-dd]]", "Talk to the customer while you work, and go on after the first fix."],
        ["GitLab support, 2020 to 2025", "Repair a broken Linux server over SSH. One person was turned down for rushing to answers they knew from an earlier try. [[e-gd-gl]]", "Show how you get there, even when you know the answer."],
        ["PagerDuty support, January 2025", "A small task with the company's own API. Then one talk about behavior, with a Linux exercise over SSH in it. [[e-gd-pd]]", "Practice in a plain terminal, and try the product first."],
        ["Capital One, senior DevOps, June 2025", "Four interviews in one day: a case, one about behavior, two technical. The case was the hardest. [[e-gd-co]]", "Practice a case out loud: ask first, compare two ways, name the cost and the risk."],
        ["Glean, senior DevOps, May 2025", "Write Terraform for access rights, and filter a huge, broken CSV file. They hadn't written Terraform for a while. [[e-taro]]", "Write small files by hand, without help."],
        ["A senior DevOps role, told in January 2025", "The rejection called their answer on Terraform and Ansible \"overcomplicated\". About 30 short questions had followed it. [[e-hn-long]]", "Give one line first. Then ask if they want more."],
        ["A DevOps test, told by the interviewer, August 2025", "Search and ChatGPT were allowed for somebody who got stuck. One person asked at every step, and the team learned next to nothing about them. [[e-hn-ai]]", "Look up a detail. Do the thinking yourself, out loud."],
        ["Point72, cloud and platform engineer, September 2026", "Write Terraform from an empty file, in a plain terminal, while somebody watches. Questions weren't welcome. No offer. [[e-prac]]", "Write it from memory, and don't count on hints."],
        ["Apple, SRE, June 2024", "An offer after seven rounds. Linux and networking each had a round of their own. Every round had one or two questions about behavior. [[e-blind]]", "Have a short story ready in the technical rounds too."]
      ] },
      breaks: [
        "**You take one report for the rule.** It's one person, one team and one day. So ask the recruiter how many rounds there are, and what kind.",
        "**You learn questions by heart.** They change. The kind of task stays: repair, explain, review, write."
      ],
      deep: [
        "**What comes up.** Nine longer accounts by people with experience are linked here. [[e-etsy e-te e-bb e-meta1 e-meta2]] [[e-apple1 e-apple2 e-goog1 e-appledo]] All of them had some coding, almost all a round about behavior or with the manager, and most had Linux. A design task, a troubleshooting problem, and monitoring or incidents each came up in about half. Four of the accounts hide a part behind a paywall, so each of these may have come up more often. The Apple account from 2024 is by the same person as the last row of the table.",
        "**What an employer reads in your resume.** GitLab tells candidates for infrastructure jobs what it pays special attention to: Linux administration, CI/CD, a language such as Ruby or Go, monitoring, cloud and containers, and being on call. Then comes one technical interview of 90 minutes, and three talks about behavior or situations: with the manager, a colleague and a senior manager. The page changed in November 2026. [[e-gl-infra]]",
        "**Why people think they got a no.** One person at AWS and one at Bloomberg blame their answers about behavior. At Nvidia, the no came after that round, the last of five. [[e-gd-aws2 e-bb e-nvidia]] One more candidate names details of how Linux works inside, and an application log that they opened too late.",
        "**How people with an offer prepared.** For Meta, one person learned alone for four weeks without much progress. Then practice interviews with a person made the difference. For Apple, somebody did 116 easy and medium puzzles, wrote hundreds of flash cards, repaired broken servers on SadServers, and used the stories they had prepared for Amazon's Leadership Principles. [[e-meta2 e-apple1]]"
      ],
      checks: ["After each interview, write down the topics within an hour, and what you couldn't explain. That's your list for the next one."],
      q: "The recruiter asks if you have any questions about the next round. What do you ask?",
      a: "Yes, I have four short ones. First, what will we do in that hour: talk, work in a terminal, or write something? I'd like to have my tools ready. Second, which area will the technical part go into? I've prepared deployments and containers the most, so I'd like to know if networking or Linux gets the same weight. Third, may I use the documentation, a search engine or an AI tool while we work, and how should I say it when I do? If the answer is no, that's fine, and I'd rather know before. And last, who will I be talking to, an engineer from the team or a manager? Then I can bring the right examples from my work. Thank you, that helps. Could you send me the format in writing, so that I don't get a detail wrong?",
      basis: "know", s: "e-gd-aws e-gd-aws2" },

    { id: "coding", group: "live", imp: "more", title: "The coding round",
      terms: ["live-coding", "clarifying-question", "edge-case", "big-o", "sliding-window"],
      why: "More important: the question bank behind this site holds 57 reported coding tasks from SRE, DevOps and support interviews: 29 puzzles and 28 practical scripts. One interviewer's guide from 2025 looks at how you split the problem, explain your thinking and stay calm, so how you go about a task counts there too, not only the code.",
      what: "Ask the recruiter if there is one, and which kind. Every longer account linked here, by people with experience, had some coding. More than half had an algorithm puzzle. Some describe a practical script: read a log or a CSV file, or build a small tool. Others only say \"scripting\". But most of these accounts are about Apple, Meta, Google or Bloomberg. [[e-etsy e-te e-meta1 e-meta2 e-bb]] [[e-apple1 e-apple2 e-goog1 e-appledo]] Two people who talked to many companies disagree. One had no coding at all in six months. The other one, after about 32 companies in 2025, says that they want puzzles of medium difficulty, and not only scripts. [[e-hn-none e-many2]]",
      short: "I start with an example before any code: a few lines of input, the answer I'd expect, and the odd cases, such as an empty file. Then I say my plan in two sentences and write the simple version first, even if it's slow. I run it with my example and one odd case, and then talk about size. If I'm stuck, I say where, so you can help and still see how I think.",
      points: ["Agree on an example first: a few lines of input and the answer you expect.", "Ask about odd cases, such as an empty file, a broken line or two entries at the same second.", "Say the plan in two sentences, and take the simple way first, even if it's slow.", "Run it with the example and one odd case, then talk about size.", "If you're stuck, say where, so they can help and still see how you think."],
      table: { head: ["What you may get", "What to take care of", "How to practice"], rows: [
        ["Read a log or a CSV file, and count or compare something [[e-etsy e-meta1]]", "Does it survive a huge file and a broken line?", "The topic A script that reads a log, the small scripts in the cases, and the exercises on the Scenarios page"],
        ["Build a small version of a Linux tool [[e-te]]", "The same, and how you handle options and errors", "Write your own `tail -n` and `uniq -c`"],
        ["A puzzle, mostly easy or medium: lists, text, dictionaries. One, at Apple, was harder [[e-bb e-meta2 e-apple1 e-apple2]]", "Do you ask about odd input? Can you explain your idea?", "Eight patterns and small programs, in the guide for solutions engineers. The study plan has the links"],
        ["Write a small file, or review one [[e-prac e-honey]]", "Do you know why each line is there?", "The files to write and to review in the cases"],
        ["Call a web API page by page, or repair a broken program. None of the longer accounts has one, but a writer who collects such reports lists both [[e-many-levels]]", "The last page, and an answer that says \"too many requests\". For broken code: run it, and read the message first", "\"Get all pages\" on the Scenarios page, and \"Working in code you did not write\" in the guide for solutions engineers"]
      ] },
      breaks: [
        "**You type before you agreed on an example.** At Apple, the interviewer kept asking about odd input. So first write down two lines of input and the answer you expect. [[e-apple2]]",
        "**You read the whole file into memory.** It works with the sample, and it fails with the real log. One candidate did read line by line, and the interviewer still asked for a sliding window: keep a fixed number of lines, and let each new one push out the oldest. In Python, `deque(maxlen=10)` does that. [[py-coll]]",
        "**You look for the best solution first.** One person with an offer from Meta chose simple solutions that they could explain well. A candidate at Bloomberg, who didn't get the job, also started with a simple one, and then talked about how to make it faster. [[e-meta2 e-bb]]"
      ],
      deep: [
        "**Which kind is for whom.** One writer, who collects such reports, calls log scripts, small tools and API calls a must for every DevOps and reliability job. Hard puzzles are for the largest companies. It's one person's view. [[e-many-levels]]",
        "**What may be graded.** One interviewer's guide from 2025 starts with a small task and goes on with a longer one. It looks at how you split the problem, how clean the code is, how you take a new task, whether you explain your thinking, and whether you stay calm. After 15 to 20 minutes without progress, the interviewer should change to another task, and a good second one can still show that you're strong. So don't give up after a bad first task. [[e-many-grade]]"
      ],
      checks: ["Which language may I use, and may I look things up?", "What does one line of the input look like?", "What should happen with an empty file, or with a broken line?", "How big can it get?"],
      q: "Here's a task you haven't seen before. How do you go about it?",
      a: "I start with an example, before I write any code. I write down a few lines of input and the answer I'd expect, and I ask if that's right. Then I ask about the odd cases: an empty file, a broken line, two entries at the same second. After that I say my plan in two sentences, and I take the simple way first, even if it's slow. I'd rather have something that runs after ten minutes than a clever idea that's half done. While I type, I say what each part is for. Then I run it with my example and with one odd case. If there's time, I talk about size: does it read line by line, and what do I keep in memory? And if I'm stuck, I say where. \"I need the last value here, and I'm not sure where to keep it.\" Then you can help me, and you still see how I think.",
      basis: "know", s: "e-etsy e-te e-meta1 e-meta2 e-bb e-apple1 e-apple2 e-goog1 e-appledo e-hn-none",
      next: [
        { q: "How do you explain what it costs?", a: "In plain words. \"I look at every line once, so twice the lines take twice the time. In memory I only keep one number for each address.\" If you sort first, that's usually the slowest part." },
        { q: "What if you've forgotten the name of a function?", a: "Say so. Ask if you may look it up, or write what it does by hand. The plan counts more than the name." }
      ] },

    { id: "script", group: "live", imp: "more", title: "A script that reads a log",
      terms: ["regular-expression", "sort-uniq", "edge-case", "pipefail"],
      why: "More important: a junior DevOps interview (2025) asked for the error lines in a log, first with a shell script and then with Python, and an Etsy SRE coding round (2025) was a log parsing problem. 28 of the 57 reported coding tasks in the question bank behind this site are practical scripts.",
      what: "Some of these interviews have a small practical script in place of an algorithm puzzle: read a file, count something, print the top five. Python's standard library is enough. [[py-re py-coll py-csv]]",
      short: "First I look at five lines, and ask whether \"fail\" means only 500s. For a quick answer I use the shell: take the lines with a status that starts with 5, print the path, sort, count, and show the top five. If we'll need it again, I write a Python script that reads one line at a time. Last, I look at the share, because a page with many errors may simply have many visitors.",
      points: ["Look at a few lines first, and ask how big the file is and whether 400s count as failures too.", "In the shell, take the lines with a 5xx status, print the path, sort, count, and show the top five.", "For a script you'll need again, read one line at a time, so a huge file is no problem.", "Count the lines you can't read, because if that's a third of the file, the answer is wrong.", "Look at the share of failed requests too, because a page with many errors may simply have many visitors."],
      ex: { label: "Which pages fail most? (nginx or Apache log)", code: "import re\nimport sys\nfrom collections import Counter\n\nLINE = re.compile(r'\"(?P<method>\\S+) (?P<path>\\S+) [^\"]*\" (?P<status>\\d{3}) ')\n\nerrors, unread = Counter(), 0\nwith open(sys.argv[1], errors=\"replace\") as log:\n    for line in log:                       # one line at a time, so a huge file is fine\n        m = LINE.search(line)\n        if not m:\n            unread += 1                    # count what you can't read\n        elif m[\"status\"].startswith(\"5\"):\n            errors[m[\"path\"].split(\"?\")[0]] += 1\n\nfor path, count in errors.most_common(5):\n    print(f\"{count:6} {path}\")\nif unread:\n    print(f\"{unread} lines could not be read\", file=sys.stderr)",
        note: "This was run on a small sample log. The format is the usual one for web servers: address, time, request, status, size. [[nginx-log py-coll py-re]]" },
      breaks: [
        "**It loads the whole file.** `read()` on a 20 GB log fills the memory. Go line by line.",
        "**It dies on the first odd line.** Real logs have broken lines. Skip them, but count them.",
        "**It splits on commas.** Names can have commas in them. Use the `csv` module. [[py-csv]]",
        "**`uniq -c` without `sort`** counts only lines that are next to each other. [[man-uniq man-sort]]"
      ],
      cmds: [
        { c: "awk '$9 ~ /^5/ {print $7}' access.log | sort | uniq -c | sort -rn | head -5", m: "Nearly the same in the shell, for a quick look. Column 9 is the status, and column 7 is the path. It counts `/cart?id=1` and `/cart?id=2` as two pages. [[man-awk man-uniq man-sort nginx-log]]" }
      ],
      q: "Here's a web server's log. Tell me which pages fail most often. Talk while you work.",
      a: "Before I write anything, I'd look at five lines, so I know what a line looks like. Then I'd ask two things. How big is the file, and does \"fail\" mean 500s only or 400s too? I'll take the 500s, because those are ours. For a quick answer I'd use the shell: pick the lines with a status that starts with 5, print the path, sort, count, and show the top five. That takes a minute and may be all you need. If we'll need it again, I'd write a small Python script. It reads one line at a time, so a huge file is no problem. It takes the path and the status from the line and counts them. Lines it can't read are counted as well, because if that's a third of the file, my answer is wrong. Then I test it with a small file where I know the result. Last, I'd say what the count doesn't show: a page with many errors may simply have many visitors, so I'd look at the share too.",
      basis: "know", s: "py-coll py-re nginx-log" },

    { id: "design", group: "live", imp: "more", title: "The design round",
      terms: ["load-balancer", "single-point-of-failure", "static-stability", "graceful-degradation", "cache-aside"],
      why: "More important: design tasks are reported for SRE and platform jobs at Apple (2024), Etsy, Cisco ThousandEyes, HelloFresh and CoreWeave (2025) and NVIDIA (2026). Etsy's was the platform for an existing app, and CoreWeave's a Kubernetes platform that scales to load by itself. System design came up in 29% of one vendor's 134 recorded DevOps interviews.",
      what: "Several of the longer accounts from people with experience had one. At Etsy, the task was the platform for an app that already exists. At Apple, it was a system that survives failures, with releases, rollbacks and monitoring. At Cisco ThousandEyes, it was a service at scale. [[e-etsy e-appledo e-te]] Four tasks with a checklist are on the Scenarios page.",
      short: "With questions: who uses it, how many requests in the busiest hour, how long may it be down, how much data could we lose, and who looks after it at night? Then I draw the path of one request and add only what's needed. Next I break it on purpose: a copy, a zone or the new version fails. Last, I say how a change goes live, what we watch and what I left out.",
      points: ["Ask first: who uses it, how many requests in the busiest hour, how long it may be down, and how much data may be lost.", "Draw the path of one request, from the name to the database, and add only what's needed.", "Break it on purpose: a copy dies, a whole zone fails, or the new version is bad.", "Say how a change goes live, how you go back, and what you watch.", "Say what you left out, and what would make you add it."],
      table: { head: ["Step", "What you say"], rows: [
        ["1. Ask", "Who uses it, and how much? How long may it be down? How much data may be lost? How many people look after it?"],
        ["2. Do the numbers", "\"A million requests a day are about 12 a second on average. In the busiest hour it's several times that.\""],
        ["3. Follow one request", "Name, load balancer, app, cache, database. Say what each part is for."],
        ["4. Break it", "What happens if one copy, one zone, the database or the new release fails? [[sre-nalsd]]"],
        ["5. The data", "A second database in another zone helps when a machine dies. It doesn't help when somebody deletes a table, because the copy deletes it too. For that you need backups, and you need to have tried them. [[a-rdsaz a-rdspit]]"],
        ["6. The day after", "How a change goes live, how you go back, and which three or four numbers you watch."],
        ["7. Leave something out", "\"No Kubernetes yet, because two people look after this.\" Then say what would change your mind."]
      ] },
      breaks: [
        "**You name tools before you know the numbers.** A tool for forty people and a shop for a million need different answers.",
        "**Everything hangs on one part.** The numbers can be right, and one part still takes down the rest when it fails. [[sre-nalsd]]",
        "**You only draw the good day.** Ask for every part what happens when it fails, and say it before they do. [[sre-nalsd]]"
      ],
      checks: ["How many requests come in during the busiest hour?", "How long may it be down, and how much data may be lost?", "Is there something that has to stay as it is?", "How long do we have, and which part interests you most?"],
      q: "I'd like you to design something. Where do you start?",
      a: "With questions. Who uses it, and how many requests is that in the busiest hour? How long may it be down, and how much data could we lose? And who looks after it at night? The answers decide most of it. For a tool that forty people use at work, one server with a backup we've tried can be right. For a shop, it isn't. Then I draw the path of one request, from the name to the database, and I only add what's needed. After that I break it on purpose. What happens if a copy dies, or a whole zone, or if the new version is bad? That's where the second copy, the health check and the standby database come in. Then I talk about the day after: how a change goes live, how we go back, and what we watch. And at the end I say what I left out, and what would make me add it.",
      basis: "know", own: "One thing you left out of a system on purpose, and what would have changed your mind.", s: "sre-nalsd e-etsy e-appledo",
      next: [
        { q: "How do you size it?", a: "From the busiest hour, and not from the average. Then test one copy until it gets slow, and you know how many copies you need. Then add enough that the rest can carry the busiest hour when a whole zone is gone. With two zones, each one has to manage alone. With three, that's half as much again." },
        { q: "What do you do when they push back?", a: "Take it as new information. \"If it has to stay up when a whole region fails, the plan changes. Then I'd start with the data, because that's the hard part.\"" }
      ],
      deep: [
        "**Two numbers for the board.** 99.9% in 30 days leaves about 43 minutes of downtime. 100 requests a second are about 8.6 million a day.",
        "**A zone is gone.** AWS plans for that before it happens. With three zones, it runs 50% more than the busiest hour needs, so nothing has to start in the middle of the outage. [[a-static]]",
        "**Google goes further.** You add up storage, traffic and machines until you have a list of parts. [[sre-nalsd]]"
      ] },

    { id: "ticket", group: "live", imp: "more", title: "The written update",
      terms: ["support-case", "case-severity", "escalation"],
      why: "More important: GitLab's written assessment has customer scenarios to answer, a Datadog support interview (2026) asked how you'd write a reply to a ticket, and a Cloudflare question in a prep guide is about a customer whose fix takes longer than expected. 11 of 17 saved support engineer postings ask for written replies or live calls.",
      what: "Support work ends with writing: a reply to a customer, or a note for the colleague who takes over. GitLab's hiring starts with a written task, and PostHog looks for people who can explain a complex fix in plain words. [[e-gl-cs e-ph]]",
      short: "I'd write now, because silence is worse than \"not yet\". I'd say what I know for sure, what I've ruled out and what I'm looking at next, without guessing at a cause. I'd give them something they can do meanwhile, and a time when they'll hear from me again, even if I have nothing new. In the ticket I'd leave my colleagues the exact time, the request IDs and the commands I ran.",
      points: ["Write now, because silence is worse than \"not yet\".", "Say what you know for sure and what you've ruled out, and don't guess at a cause.", "Give them something they can do until it's fixed.", "Name the time when they'll hear from you again, even if there's nothing new.", "Leave colleagues a note in the ticket with the exact time, the request IDs and the commands you ran."],
      table: { head: ["For a customer", "For a colleague"], rows: [
        ["What doesn't work, in their words", "What's broken, for whom, since when"],
        ["What we've done, and what they can do now", "What you know for sure, with the command that showed it"],
        ["What we don't know yet", "What you've ruled out"],
        ["When they'll hear from us again", "The next check, and who does it"]
      ] },
      breaks: [
        "**The cause comes first, and the help last.** Turn it around. Start with what they can do now.",
        "**A guess written as a fact.** \"We think\" and \"we know\" are different sentences.",
        "**No next step.** Then they write again an hour later to ask."
      ],
      checks: ["Read it once as the customer. Do you know if you have to do something, and when you'll hear more?"],
      q: "You've looked into a customer's problem for an hour and haven't found the cause. What do you write to them?",
      a: "I'd write now, because silence is worse than \"not yet\". Something like this. \"I'm still working on the failed uploads you reported this morning. So far I know that they fail only for files over ten megabytes, and that small files are safe to send. I've checked your account settings and the storage, and both are fine. Next I'm looking at the part that receives the files, together with a colleague. Until it's fixed, you can split large files, or send me one and I'll add it for you. I'll write again by three o'clock, also if I have nothing new.\" So it says what I know, what I've ruled out, what they can do meanwhile, and when they'll hear from me. It doesn't guess at a cause. In the ticket itself, I'd add a note for my colleagues with the exact time, the request IDs and the commands I ran, so nobody has to start again.",
      basis: "know", s: "e-gl-cs e-ph" },

    { id: "ai", group: "live", imp: "more", title: "AI tools, in the interview and at work",
      terms: ["interview-ai-policy", "ai-overreliance", "package-hallucination", "log-redaction"],
      why: "More important: Datadog, Red Hat, GitLab and PostHog publish their own rules on AI in interviews, and the rules differ. PostHog allows it on its paid trial day and looks at how you use it. 14 of 32 saved postings for support, DevOps and IT jobs name AI tools, and three say to check the output before using it.",
      what: "The rules differ, so ask before the round. Datadog says no in live interviews, unless you're told in advance. Red Hat forbids it in business and panel interviews. In technical interviews some of its teams allow it, so you ask first and say what you use. PostHog allows it on the paid trial day, and looks at how you use it. [[e-dd e-rh e-ph]] GitLab wants you to say when you've used it, and to answer in your own words. [[e-gl-ai]] Amazon told CNBC in 2025 that candidates have to confirm they won't use unauthorized tools in an interview or an assessment. [[e-cnbc]]",
      short: "I use them for things I can check, such as a first version of a script or a summary of long documentation, and a line I can't explain doesn't go in. On a live system I'm stricter: I look up what a command does, try it somewhere safe, and start with commands that only read. Customer data, keys and internal addresses never go in. The tool suggests, and I decide and answer for it.",
      points: ["Use them for things you can check, such as a first version of a script or an unfamiliar error message.", "Read every line before it runs, and leave out what you can't explain.", "On a live system, look up what a command does, try it somewhere safe, and start with commands that only read.", "Never paste in customer data, keys or internal addresses.", "The tool suggests, and you decide and answer for it."],
      breaks: [
        "**You use it for every step.** One team allowed ChatGPT in its test. A candidate asked it everything, and the team learned next to nothing about them. [[e-hn-ai]]",
        "**You can't explain a line of your own take-home.** Expect a talk about it afterwards. [[e-dd]]",
        "**You paste a customer's data or a key into it.** That's a real mistake at work too."
      ],
      checks: ["Ask the recruiter in one sentence: \"May I use search or AI tools in this round?\" Without a clear yes, don't. Amazon's own page says that you have to do its assessments alone. [[e-atoz]]"],
      deep: [
        "**Ask for the rule first.** Before the round, ask the recruiter in one sentence whether you may use search or AI tools. Without a clear yes, don't.",
        "**Plan the steps yourself, out loud.** Then ask the tool for one detail, such as a flag or a syntax, and say that you're using it and for what.",
        "**Check it before it runs.** Read every line and look up the flags in the manual, because these tools can make up flags and names that look real.",
        "**Start where nothing can break.** Try the command on a test system or as a dry run, and on a live system begin with commands that only read.",
        "**Keep private data out.** Replace customer data, keys and internal addresses with placeholders, or use the tool the company approved for that kind of data."
      ],
      q: "How do you use AI tools when you work on a live system?",
      a: "I use them a lot, and I have some rules. I use them to go faster at things I can check: a first version of a script, an unfamiliar error message, a summary of long documentation. I read every line before it runs. If I can't explain a line, it doesn't go in. On a live system I'm stricter. The tool can suggest a command, but I look up what it does and try it somewhere safe, and I start with commands that only read. I don't paste in customer data, keys or internal addresses. With infrastructure code, I look for the things that often go wrong there: access that's too open, old versions, names that don't exist. The product I built at Proptimal works the same way. The model suggests a change, a person approves it, and fixed code does the calculation. I like that split at work too: the tool suggests, and I decide and answer for it.",
      basis: "work", s: "e-dd e-rh" }
  ]);
})();

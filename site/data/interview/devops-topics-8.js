// DevOps interview guide, part 8: how IIS handles a request, and a first pipeline where releases are done by hand.
// Written 2026-12-24. Each fact was read on the linked page that day. The commands were not run, because they need a Windows server.
(function () {
  var G = window.INTERVIEW.devops;
  var WIN = "Azure and Windows", OPS = "Running services: SRE books, PagerDuty, Atlassian and DORA";
  G.sources = G.sources || {};
  Object.assign(G.sources, {
    "g8-iis": { g: WIN, t: "IIS: architecture, and how a request is processed", u: "https://learn.microsoft.com/en-us/iis/get-started/introduction-to-iis/introduction-to-iis-architecture" },
    "g8-pool": { g: WIN, t: "IIS: application pools and their queue length", u: "https://learn.microsoft.com/en-us/iis/configuration/system.applicationhost/applicationpools/add/" },
    "g8-fail": { g: WIN, t: "IIS: rapid-fail protection", u: "https://learn.microsoft.com/en-us/iis/configuration/system.applicationhost/applicationpools/add/failure" },
    "g8-id": { g: WIN, t: "IIS: the worker process of a pool: its account and its idle time", u: "https://learn.microsoft.com/en-us/iis/configuration/system.applicationhost/applicationpools/add/processmodel" },
    "g8-log": { g: WIN, t: "IIS: where the log files are", u: "https://learn.microsoft.com/en-us/iis/manage/provisioning-and-managing-iis/managing-iis-log-file-storage" },
    "g8-httperr": { g: WIN, t: "Windows: the errors that HTTP.sys logs by itself", u: "https://learn.microsoft.com/en-us/windows/win32/http/types-of-errors-logged-by-the-http-server-api" },
    "g8-freb": { g: WIN, t: "IIS: failed request tracing", u: "https://learn.microsoft.com/en-us/iis/troubleshoot/using-failed-request-tracing/troubleshooting-failed-requests-using-tracing-in-iis" },
    "g8-core": { g: WIN, t: "ASP.NET Core inside the IIS worker process", u: "https://learn.microsoft.com/en-us/aspnet/core/host-and-deploy/iis/in-process-hosting" },
    "g8-auto": { g: OPS, t: "DORA: deployment automation", u: "https://dora.dev/capabilities/deployment-automation/" },
    "g8-ci": { g: OPS, t: "DORA: continuous integration", u: "https://dora.dev/capabilities/continuous-integration/" },
    "g8-vsm": { g: OPS, t: "DORA: value stream mapping", u: "https://dora.dev/guides/value-stream-management/" },
    "g8-keys": { g: OPS, t: "DORA: metrics for software delivery", u: "https://dora.dev/guides/dora-metrics-four-keys/" },
    "g8-env": { g: "GitHub and Git", t: "GitHub: environments and required reviewers", u: "https://docs.github.com/en/actions/how-tos/deploy/configure-and-manage-deployments/manage-environments" }
  });
  G.topics = (G.topics || []).concat([
    { id: "iis", group: "cloud", imp: "less", title: "How IIS handles a web request",
      why: "A support engineer candidate at Microsoft reported it, without a date, with troubleshooting cases right after it. You need it for support jobs at a company that runs on Windows servers.",
      what: "**IIS** is the web server of Windows. A driver called **HTTP.sys** takes the request and puts it in a queue. A **worker process** (`w3wp.exe`) of the right **application pool** takes it, runs it through a list of modules, and the answer goes back the same way. [[g8-iis]]",
      table: { title: "The way of a request, and the error at each place", head: ["Step", "What it does", "If it fails"],
        rows: [
          ["1. HTTP.sys", "Takes the request, and finds the site by address, port and host name", "400 or 503, and maybe only a line in the HTTPERR log [[g8-httperr]]"],
          ["2. Queue of the pool", "Holds the request until a worker is free. The default limit is 1,000 [[g8-pool]]", "503"],
          ["3. WAS", "The service that starts a worker process if none runs [[g8-iis]]", "503, if the pool is stopped"],
          ["4. Modules in the worker", "Sign-in, rights, static files, compression, log [[g8-iis]]", "401, 403, 404"],
          ["5. The app", "Your code, for example ASP.NET", "500"],
          ["6. Answer", "Goes back through HTTP.sys to the browser", "The client may have given up"]
        ] },
      more: [
        "**Why pools?** Each application pool has its own worker process and its own account. If one site crashes, the others go on. By default, the account has the name of the pool, `IIS AppPool\\name`, and that's the name you give rights to on a folder. [[g8-id]]",
        "**Why a site gives 503 after a release.** If a worker process crashes five times in five minutes (the default), IIS stops the pool, to protect the server. From then on, every request gets a 503. [[g8-fail]] So start the pool again, but read the event log first, because the crash comes back.",
        { title: "Where you look", items: [
          "The site's log, by default under `inetpub\\logs\\LogFiles`. [[g8-log]]",
          "The HTTPERR log of Windows, for requests that HTTP.sys refused by itself. The site's log doesn't have them. [[g8-httperr]]",
          "The Application event log, for a crash of the app.",
          "Failed Request Tracing. It writes down every step of a request, but only if it fails in the way you chose. [[g8-freb]]"
        ] },
        "**ASP.NET Core.** Since version 3.0, the app runs inside the IIS worker process by default. The way is HTTP.sys, IIS, the ASP.NET Core Module, then your app. [[g8-core]]"
      ],
      breaks: [
        "**Restarting IIS as the first step.** It stops all sites, and you lose what you wanted to see. Recycle the one pool.",
        "**\"503 is the network.\"** In IIS, it's mostly the pool: stopped, or its queue is full.",
        "**Looking only at the site's log.** If the request never got to a worker, it isn't there."
      ],
      checks: [
        "**Application pool:** One or more apps that share a worker process and an account.",
        "**Worker process, `w3wp.exe`:** The program that runs your app.",
        "**Binding:** The address, port and host name that belong to a site.",
        "**Recycle:** Start a new worker process, and end the old one when its requests are done."
      ],
      next: [
        { q: "The first request in the morning is slow. Why?", a: "The worker process ends after some time without requests. [[g8-id]] The first visitor starts it again, and the app has to load. If that's a problem, I let the pool run all the time, or send a small request before people come in." },
        { q: "One site uses 100% CPU. How do you find it?", a: "Each pool has its own `w3wp.exe`. In Task Manager, I add the column with the user name or the command line, and it shows the name of the pool. Then I look in that site's log for a page with many or slow requests." },
        { q: "Users get a 401 after a server move.", a: "The request got to the module for sign-in and stopped there. I compare the sign-in settings with the old server, for example Windows sign-in on and anonymous off. The log has a sub-status after the 401, and it says more about the reason." }
      ],
      q: "How does IIS handle a web request, step by step?",
      a: "A request comes in on port 443. The first part that sees it isn't IIS itself, but a Windows driver called HTTP.sys. It looks at the address, the port and the host name, and finds out which site it belongs to. It puts the request in the queue of that site's application pool. If a worker process is running there, it takes the request. If not, a Windows service starts one first. That's why the first request can be slow. In the worker process, the request goes through modules, one after the other. They check who the user is and what they may see. Then either a static file is sent, or the app runs. The answer goes back through HTTP.sys. That helps me to find a fault. A 503 tells me that the pool is stopped or the queue is full. A 401 comes from the sign-in step, and a 500 mostly from the app. If the request isn't in the site's log, I look in the HTTPERR log.",
      short: "HTTP.sys, a Windows driver, takes the request and finds the site by address, port and host name. It puts it in the queue of the site's application pool. A worker process takes it from there, or a service starts one first. The request goes through modules for sign-in and rights, and then the app runs. The answer goes back the same way. A 503 points to the pool, and a 500 mostly to the app.",
      points: ["**HTTP.sys takes it.** It finds the site by address, port and host name.", "**The pool's queue.** The request waits until a worker process takes it.", "**Worker process.** `w3wp.exe` runs the modules: sign-in, rights, files, then the app.", "**The answer** goes back through HTTP.sys.", "**Read the code.** 503 is the pool, 401 is sign-in, and 500 is mostly the app."],
      basis: "know", s: "g8-iis g8-pool g8-fail g8-id g8-log g8-httperr g8-freb g8-core" },

    { id: "firstpipe", group: "cicd", imp: "more", title: "Releases are done by hand: how you bring in CI/CD",
      why: "A DevOps candidate at a car maker reported it in 2024. The interviewer wants to hear where you start, and how you bring the people with you, not a list of tools.",
      what: "Start with the way it works today, and automate one step after the other. The team must be able to release at every point. The aim: one script, the same for test and production, that anybody in the team can start. [[g8-auto]]",
      table: { title: "A plan for the first three months (an example)", head: ["Weeks", "What you do", "What's better afterwards"],
        rows: [
          ["1 to 2", "Watch a release. Write down each step, who does it, how long it takes and what goes wrong [[g8-vsm]]", "Everybody sees the same list"],
          ["3 to 4", "Every merge builds the app and runs the tests [[g8-ci]]", "A broken build shows up in minutes"],
          ["5 to 6", "Keep each build as a package with a number", "You release exactly what you tested"],
          ["7 to 8", "A script releases to the test system. It's in Git, too", "Nobody copies files by hand"],
          ["9 to 10", "The same script for production, with an approval by a person", "A release is one button"],
          ["11 to 12", "Practice the way back, and measure", "A bad release is gone in minutes"]
        ] },
      more: [
        { title: "Choose what to automate first", items: [
          "The step that goes wrong most often, or that only one person can do.",
          "Not the whole system at once. Take one small service that many people release.",
          "Leave a step manual if it happens once a year."
        ] },
        "**Approval.** Production can wait for a person. In GitHub Actions, you set reviewers for an environment, up to six, and one of them has to approve. In a private repository, you need GitHub Enterprise for that. [[g8-env]]",
        { title: "What you measure, before and after", items: [
          "How often you release, and how long a change takes until users have it.",
          "How many releases need a fix, and how long it takes until it works again. [[g8-keys]]"
        ] },
        "**Databases.** A change of a table is the hard part, because you can't just put the old version back. Add a new column first, release the code that uses it, and delete the old column later."
      ],
      breaks: [
        "**Starting with the tool.** \"We'll use Jenkins\" is no plan.",
        "**Automating a bad process.** If two of twelve steps are useless, take them out first.",
        "**No tests, but releases on every merge.** Then you only break things faster.",
        "**Passwords in the pipeline file.** Use the secret store of the tool.",
        "**Leaving out the person who does it today.** That person knows all the special cases."
      ],
      checks: [
        "**CI:** Every change is merged often, built and tested by a machine.",
        "**CD:** Each good build can go to production at any time.",
        "**Artifact:** The package that the build makes, with a number.",
        "**Smoke test:** A quick check after a release that the main things work."
      ],
      next: [
        { q: "There are no tests. What do you do?", a: "I don't wait until there are hundreds. I write five that check the main path: the app starts, sign-in works, an order can be saved. They run on each merge and after each release. Then the team adds one test for each bug that we fix." },
        { q: "The person who does releases is against it.", a: "I'd listen first, because they often know why a step is there. I'd ask them to help write the script, and we'd run it side by side with the old way two or three times. It takes away the evening work, not the job." },
        { q: "The servers are old, and nobody knows how they were set up.", a: "Then I start with the release and leave the servers for later. I write down what's on them, and put the settings in Git. When one has to be replaced, we build the new one from a script. That's safer than changing all of them now." },
        { q: "How do you show the manager that it was worth it?", a: "With the numbers from week one. For example: a release took three hours and two people, and now it takes ten minutes. We release each week and not each month, and the last bad one was fixed in fifteen minutes." }
      ],
      q: "Releases are done by hand here. How would you bring in CI/CD, step by step?",
      a: "I'd start by watching one release. I write down each step, who does it, how long it takes and what goes wrong. Then I take one small service, not everything. The first step is that every merge builds the app and runs the tests. If there are no tests, I write a few for the main path. Next, each build is saved as a package with a number, so we release exactly what we tested. Then I write a script that puts the package on the test system. When it has worked there for a while, we use the same script for production, and a person approves it with one click. Before the first real release, we practice the way back. I'd do it together with the person who releases today, because they know the special cases. And I'd measure before and after: how long a release takes, how often we do it, and how many go wrong. When that service runs well, we take the next one.",
      short: "I watch one release first, and write down each step and what goes wrong. Then I start with one small service. Every merge builds it and runs the tests. Each build becomes a package with a number. A script puts it on the test system, and later the same script does production, with an approval. We practice the way back. I work with the person who releases today, and I measure time and failed releases.",
      points: ["**Watch first.** Write down each step, the time, and what goes wrong.", "**Start small.** One service, with build and tests on every merge.", "**One package, one script.** The same ones for test and production.", "**A person approves.** And the team practices the way back.", "**Bring people along, and measure.** Release time, how often, and how many fail."],
      basis: "know", s: "g8-auto g8-ci g8-vsm g8-keys g8-env" }
  ]);
})();

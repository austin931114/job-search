// Quiz questions, primary topics Networking in depth, Kubernetes and Helm, Working with customers, and Hiring process. Original practice questions written from the source in s. None is an employer's test question.
// Fields: as in the other question files.
window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
    "id": "fix-01",
    "t": "netdeep",
    "topics": ["netdeep"],
    "roles": ["support", "devops", "solutions"],
    "imp": { "support": "more", "devops": "more", "solutions": "less" },
    "q": "A script moves 12 subnets to a new route table, the list of paths for their traffic. It stops with an error. Now some servers reach the data center and others don't. What kind of fault is this, and what do you check first?",
    "o": [
      "It stopped halfway: start the script again, so that all 12 subnets are done",
      "It fails only sometimes: count the failed connections for each hour of the day",
      "It stopped halfway: list which route table each of the 12 subnets uses now",
      "It fails only here: compare the security groups of a good and a bad server"
    ],
    "a": [2],
    "e": "A subnet uses exactly one route table at a time, so the network is now split in two. The list shows which subnets moved, and a subnet without a table of its own uses the main route table. Then finish the change or take it back, whichever is quick and easy to undo.",
    "w": [
      "You don't know yet how far it got, or whether a second run does harm.",
      "The split follows the subnet and not the time, so the hours show no pattern.",
      "",
      "The script didn't touch the security groups, so first look at what it did change."
    ],
    "s": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html",
    "from": ["quiz-2026-12-24:fix-01"]
  },
  {
    "id": "fix-02",
    "t": "netdeep",
    "topics": ["netdeep"],
    "roles": ["support", "devops", "solutions"],
    "imp": { "support": "more", "devops": "more", "solutions": "less" },
    "q": "A function on AWS Lambda creates 100 DNS records in batches. It hits its time limit and stops. A colleague says: \"Just start it again.\" What do you find out first?",
    "o": [
      "Nothing, because AWS takes back all the records when a function is cut off",
      "Which records exist already, and what the code does when it finds one",
      "How high the time limit can go, because the first run has changed nothing",
      "Whether the old DNS answers have expired, because a second run depends on it"
    ],
    "a": [1],
    "e": "A function that stops early may have done all of its work, a part of it, or nothing. A plain create fails when the record is already there. An upsert (create or update) gives the same result each time, so it is safe to repeat. The word for that is idempotent.",
    "w": [
      "AWS takes nothing back: a single batch of changes is all or nothing, but the whole job is not.",
      "",
      "The first run may have created many records before the limit cut it off.",
      "Saved DNS answers decide what users see, not whether a record can be created."
    ],
    "s": "https://docs.aws.amazon.com/lambda/latest/dg/invocation-retries.html",
    "from": ["quiz-2026-12-24:fix-02"]
  },
  {
    "id": "fix-03",
    "t": "netdeep",
    "topics": ["netdeep"],
    "roles": ["support", "devops", "solutions"],
    "imp": { "support": "more", "devops": "more", "solutions": "less" },
    "q": "People on the company's AWS Client VPN (a VPN for single laptops) always reach the main network, but sometimes can't reach a second one. Reconnecting often helps. What kind of fault is this, and what do you compare first?",
    "o": [
      "It fails only sometimes: the routes of each subnet that the VPN is linked to",
      "It fails only sometimes: the size of the files that people send over the VPN",
      "It fails only here: the settings of two laptops, one that works and one that doesn't",
      "It stopped halfway: the second network's firewall rules before and after the last change"
    ],
    "a": [0],
    "e": "Each new connection can land on a different subnet that the VPN is linked to. If only one of them has a route to the second network, people on the others are cut off until a new connection lands on the right one. So every linked subnet needs the same routes.",
    "w": [
      "",
      "A new connection changes the result here, and the size of a file has nothing to do with that.",
      "The same laptop gets both results, so the difference is not in the laptop.",
      "Nobody reported a change, and the clue is that each new connection can bring another result."
    ],
    "s": "https://docs.aws.amazon.com/vpn/latest/clientvpn-admin/intermittent-access.html",
    "from": ["quiz-2026-12-24:fix-03"]
  },
  {
    "id": "fix-04",
    "t": "netdeep",
    "topics": ["netdeep"],
    "roles": ["support", "devops", "solutions"],
    "imp": { "support": "more", "devops": "more", "solutions": "less" },
    "q": "A third of a shop's requests fail. The log shows that all of them went to server C, one of three behind a load balancer. A and B have room to spare. What do you do first?",
    "o": [
      "Restart server C, because a fresh start clears most faults of this kind",
      "Leave C in use until you know the cause, so that you can still see the fault",
      "Add a fourth server, so that a smaller share of the requests goes to C",
      "Take C out of the load balancer, but keep it running for your search"
    ],
    "a": [3],
    "e": "Help first, then dig. When you take a target out, the load balancer sends it no new requests and lets the open ones finish. The server itself runs on, so its logs, its processes and its settings are still there for you to compare with A and B.",
    "w": [
      "A restart can wipe out the evidence, and the fault may come back an hour later.",
      "Until then a third of the requests fail, and you can study C without real customers on it.",
      "One in four requests would still fail.",
      ""
    ],
    "s": "https://docs.aws.amazon.com/elasticloadbalancing/latest/application/target-group-register-targets.html",
    "from": ["quiz-2026-12-24:fix-04"]
  },
  {
    "id": "fix-05",
    "t": "netdeep",
    "topics": ["netdeep"],
    "roles": ["support", "devops", "solutions"],
    "imp": { "support": "more", "devops": "more", "solutions": "less" },
    "q": "You call a web server directly with `curl` and get the page in one second. Through the load balancer, the same page ends in a 504 (gateway timeout). What do you do first?",
    "o": [
      "Raise the timeout of the load balancer, because it gives up too early",
      "Repeat the call as the load balancer makes it: its subnet, port and host name",
      "Count the errors for each hour, to see if the page fails only at busy times",
      "Open the web server to every address for a while, and see if the error goes away"
    ],
    "a": [1],
    "e": "It works here but not there, so put the two calls side by side. The server's firewall rules may allow your address and not the load balancer, and that ends in a 504. The port, the protocol and the host name can differ as well.",
    "w": [
      "Your own call took one second, so more time is not what is missing.",
      "",
      "That fits a fault that comes and goes, but this one depends on the path.",
      "It opens the server to everybody, and it changes something before you have compared the two calls."
    ],
    "s": "https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-troubleshooting.html",
    "from": ["quiz-2026-12-24:fix-05"]
  },
  {
    "id": "fix-06",
    "t": "netdeep",
    "topics": ["netdeep"],
    "roles": ["support", "devops", "solutions"],
    "imp": { "support": "more", "devops": "more", "solutions": "less" },
    "q": "Two servers and a database share one VPC. The server in subnet A connects to the database, the one in subnet B times out. Both servers have the same security group, and the database lets that group in. What do you compare first?",
    "o": [
      "The route tables: subnet B may have no way to the database at all",
      "The passwords: the app in subnet B may still use an old one",
      "The security group: it may not let the server in subnet B call out",
      "The network ACLs: they may treat the two subnets differently"
    ],
    "a": [3],
    "e": "It works here but not there, so cross out what both sides share: the security group, and the routes inside the VPC, which every subnet has. What can differ is the network ACL, the firewall of a subnet. Compare its rules in both directions, because it doesn't let replies through by itself.",
    "w": [
      "Every route table in a VPC has a route for the whole VPC, so this way is always there.",
      "The database answers a wrong password with an error, and not with silence.",
      "Both servers have the same group, so the same rules apply to both.",
      ""
    ],
    "s": "https://docs.aws.amazon.com/vpc/latest/userguide/vpc-network-acls.html",
    "from": ["quiz-2026-12-24:fix-06"]
  },
  {
    "id": "fix-07",
    "t": "k8s",
    "topics": ["k8s"],
    "roles": ["devops", "support"],
    "imp": { "devops": "more", "support": "less" },
    "q": "A service gets 500 requests a second on average, three times that at its peak. One server handles 250. It runs in three zones (separate data centers) and must carry the peak when one zone fails. What is the smallest number of servers?",
    "o": [
      "6, two in each zone",
      "7, so that one is a spare",
      "9, three in each zone",
      "18, six in each zone"
    ],
    "a": [2],
    "e": "The peak is 3 x 500 = 1,500 a second, and 1,500 / 250 = 6 servers. Those six must be left when a zone fails, so each zone needs three. AWS gives the same rule: with three zones, run 50 percent more than you need.",
    "w": [
      "Six carry the peak, but without one zone only four are left, for 1,000 requests a second.",
      "One spare covers a lost server, but a lost zone takes two or three of the seven.",
      "",
      "It works, but it is twice what you need, because two zones are left to share the peak."
    ],
    "s": "https://builder.aws.com/content/3K9SiqiJ369TGkkGzqPM95BuYWI/static-stability-using-availability-zones",
    "from": ["quiz-2026-12-24:fix-07"]
  },
  {
    "id": "fix-08",
    "t": "k8s",
    "topics": ["k8s"],
    "roles": ["devops", "support"],
    "imp": { "devops": "more", "support": "less" },
    "q": "1,000 servers each write 100 log lines a second, about 1 KB per line. Kafka, a store for streams of events, keeps them for 10 days in three copies. Roughly how much disk is that before compression?",
    "o": [
      "About 26 TB",
      "About 86 TB",
      "About 260 TB",
      "About 2,600 TB"
    ],
    "a": [2],
    "e": "1,000 x 100 x 1 KB is 100 MB a second. With about 86,000 seconds in a day, that makes 8.6 TB a day, 86 TB in ten days and about 260 TB in three copies. In your head, take 100,000 seconds a day: 300 TB is close enough for a first plan.",
    "w": [
      "That is one day in three copies, and you keep ten days.",
      "That is ten days in a single copy.",
      "",
      "That is ten times too much, as if you kept the logs for 100 days."
    ],
    "s": "https://kafka.apache.org/intro",
    "from": ["quiz-2026-12-24:fix-08"]
  },
  {
    "id": "fix-09",
    "t": "k8s",
    "topics": ["k8s"],
    "roles": ["devops", "support"],
    "imp": { "devops": "more", "support": "less" },
    "q": "A power failure takes down a rack with 40 servers. The person on call gets 41 messages in one minute: one for the rack and one per server. What do you change?",
    "o": [
      "Wait 30 minutes before an alert goes out, so that only long outages count",
      "Turn off the alerts for single servers, and keep only the one for the rack",
      "Send the messages to a chat channel, where they don't wake anybody up",
      "Group alerts by rack, and let the rack's alert mute those of its servers"
    ],
    "a": [3],
    "e": "One cause should give one message. Grouping puts similar alerts into one notification, and inhibition lets a bigger alert hold back the ones that follow from it. The list of servers stays visible for whoever looks into the outage.",
    "w": [
      "Every real outage would then reach a person half an hour late.",
      "Then nobody hears about a single dead server while the rest of the rack is fine.",
      "An outage of a whole rack needs a person at once, also at night.",
      ""
    ],
    "s": "https://prometheus.io/docs/alerting/latest/alertmanager/",
    "from": ["quiz-2026-12-24:fix-09"]
  },
  {
    "id": "fix-10",
    "t": "k8s",
    "topics": ["k8s"],
    "roles": ["devops", "support"],
    "imp": { "devops": "more", "support": "less" },
    "q": "You update 10,000 servers in waves, and each server is down while it restarts. One app runs on 200 of them and needs 160 at its peak. How many of these 200 may one wave safely take?",
    "o": [
      "30, because a few more can fail on their own",
      "40, because 160 servers are enough for the peak",
      "66, because a third at a time is a usual step",
      "100, because that is 1% of all the servers"
    ],
    "a": [0],
    "e": "Take the size of a wave from what the app can lose, not from the whole fleet. Here that is 200 minus 160, so 40, minus a margin for servers that fail on their own. AWS replaces up to a third at a time, but its services are built to lose a whole zone.",
    "w": [
      "",
      "This leaves nothing for a server that fails on its own during the wave.",
      "A third fits an app that can lose a third, and this one can lose a fifth.",
      "The size of the fleet says nothing here: with 100 servers left, the app can't carry its peak."
    ],
    "s": "https://builder.aws.com/content/3ErTKQOTKc5NIw031UePBPxTQ6I/automating-safe-hands-off-deployments",
    "from": ["quiz-2026-12-24:fix-10"]
  },
  {
    "id": "fix-11",
    "t": "k8s",
    "topics": ["k8s"],
    "roles": ["devops", "support"],
    "imp": { "devops": "more", "support": "less" },
    "q": "Three servers each hold a part of a cache in memory. The load balancer sends every request to the next server in turn. Saving an entry works, but seconds later about two reads in three don't find it. What do you change?",
    "o": [
      "Give each server more memory, so that entries aren't thrown out",
      "Let the load balancer choose the server by a hash of the key",
      "Send each read to the server with the fewest open connections",
      "Let each read try all three servers until one has the entry"
    ],
    "a": [1],
    "e": "In turn, a read finds the right server about one time in three. A hash is a number worked out from the key, so the same key leads to the same server each time. With consistent hashing, a fourth server later moves only a share of the keys.",
    "w": [
      "The entry isn't thrown out: it sits on one server while the read goes to another.",
      "",
      "A quiet server is no more likely to have the entry.",
      "It can work, but each miss then costs three calls, and an old copy on one server can answer first."
    ],
    "s": "https://nginx.org/en/docs/http/ngx_http_upstream_module.html",
    "from": ["quiz-2026-12-24:fix-11"]
  },
  {
    "id": "fix-12",
    "t": "k8s",
    "topics": ["k8s"],
    "roles": ["devops", "support"],
    "imp": { "devops": "more", "support": "less" },
    "q": "A short link pointed to your old price page. Last week you changed its target. New visitors reach the new page, but some regular visitors still land on the old one. The link answers with a 301. Why?",
    "o": [
      "Their browsers saved the redirect and skip the link now",
      "Their DNS server still has the old address of the short link",
      "One server of the link service still has the old target stored",
      "A 301 takes visitors back to the page that they saw last time"
    ],
    "a": [0],
    "e": "A 301 means moved permanently, so a browser may keep it and go straight to the old target next time. If a target can change, or you count the clicks, answer with a 302: browsers don't keep that one unless you allow it.",
    "w": [
      "",
      "DNS knows the address of the link service, but not the page behind a link.",
      "Then new visitors would land on the old page now and then as well.",
      "A 301 says where to go now, and it knows nothing about earlier visits."
    ],
    "s": "https://www.rfc-editor.org/rfc/rfc9110.html",
    "from": ["quiz-2026-12-24:fix-12"]
  },
  {
    "id": "fix-13",
    "t": "k8s",
    "topics": ["k8s"],
    "roles": ["devops", "support"],
    "imp": { "devops": "more", "support": "less" },
    "q": "Five people run three services on AWS. You recommend ECS, the simpler container service, over Kubernetes (EKS). Which answer from the team is a good reason to change your mind?",
    "o": [
      "\"We want to spend as little time as possible on upgrades.\"",
      "\"We expect twice as many visitors next year.\"",
      "\"We don't want to look after any servers.\"",
      "\"We have run Kubernetes for years and know it well.\""
    ],
    "a": [3],
    "e": "A tool that the team knows well can be the easier one, even if it has more parts. The other question is whether they need something from the Kubernetes world. AWS names the skills and the size of an organization among the main factors for this choice.",
    "w": [
      "That speaks for ECS, because Kubernetes has about three releases a year to keep up with.",
      "Both services can run more copies, so growth alone doesn't decide it.",
      "ECS can do that too, with Fargate, so there is no need to switch.",
      ""
    ],
    "s": "https://docs.aws.amazon.com/decision-guides/latest/decision-guides/choosing-aws-container-service.html",
    "from": ["quiz-2026-12-24:fix-13"]
  },
  {
    "id": "fix-14",
    "t": "k8s",
    "topics": ["k8s"],
    "roles": ["devops", "support"],
    "imp": { "devops": "more", "support": "less" },
    "q": "A change to a payment service is risky. Your monitoring shows only totals, not the errors of each version. There is room for a second full copy of the service. Which release do you choose?",
    "o": [
      "A canary: send 5% of the payments to the new version, and watch the total errors",
      "Blue/green: test a new copy, then switch all traffic to it, and back if it fails",
      "Rolling: replace the servers one at a time, and stop when the first customers complain",
      "All at once: replace every server at night, and put the old version back if it fails"
    ],
    "a": [1],
    "e": "With blue/green you test the new side before customers reach it, and going back is one switch. After the switch, the totals show only the new version. A canary is the better choice once you can compare the errors of the two versions.",
    "w": [
      "If the new version fails 20% of its share, the total rises by only one point, which is easy to miss.",
      "",
      "Old and new run mixed, so the totals hide a bad version, and going back is slow.",
      "The new version meets real payments untested, and going back means a second full release."
    ],
    "s": "https://sre.google/workbook/canarying-releases/",
    "from": ["quiz-2026-12-24:fix-14"]
  },
  {
    "id": "fix-15",
    "t": "k8s",
    "topics": ["k8s"],
    "roles": ["devops", "support"],
    "imp": { "devops": "more", "support": "less" },
    "q": "A production Pod (one or more containers that run together in Kubernetes) uses a small image without a shell or `curl`. You must test a connection from inside this Pod. What do you do?",
    "o": [
      "Open a shell with `kubectl exec`, and install `curl` in the container",
      "Build the image again with a shell and tools, and deploy it to production",
      "Add a temporary container with tools to the Pod, using `kubectl debug`",
      "Start a new Pod with `curl` in another namespace, and test from there"
    ],
    "a": [2],
    "e": "`kubectl debug` adds a temporary container to the running Pod, from an image that has your tools. It shares the network with the app, so your test takes the same way as the app's calls. The app's own image stays small.",
    "w": [
      "There is no shell to open, and nobody should install things in a running production container.",
      "This replaces the Pod that you wanted to test, and it leaves more tools for an attacker.",
      "",
      "Another Pod has another address, and other network rules may apply to it."
    ],
    "s": "https://kubernetes.io/docs/tasks/debug/debug-application/debug-running-pod/",
    "from": ["quiz-2026-12-24:fix-15"]
  },
  {
    "id": "fix-16",
    "t": "k8s",
    "topics": ["k8s"],
    "roles": ["devops", "support"],
    "imp": { "devops": "more", "support": "less" },
    "q": "In a live repair round, you have read a log for three minutes, and it tells you nothing. The interviewer is watching. What do you do?",
    "o": [
      "Say what you know and what you only assume, and test one assumption",
      "Read on quietly, because the important line is often near the end",
      "Restart the service, and see if the error goes away with the restart",
      "Ask the interviewer for the cause, so that you lose no more time"
    ],
    "a": [0],
    "e": "Say openly that this path is a dead end. You're often stuck on something that you assumed, for example that the requests reach this server at all. PostHog asks candidates on its trial day to speak up early and to share what blocks them (page read in December 2026).",
    "w": [
      "",
      "They can't follow a silent search, and more of the same log rarely helps.",
      "You would change something without a reason, and you may lose the evidence.",
      "You may ask for a hint, but first show what you know and which check comes next."
    ],
    "s": "https://posthog.com/handbook/people/hiring-process/support-hiring",
    "from": ["quiz-2026-12-24:fix-16"]
  },
  {
    "id": "fix-17",
    "t": "customers",
    "topics": ["customers"],
    "roles": ["support", "devops"],
    "imp": { "support": "more", "devops": "less" },
    "q": "The invitation to a support interview says: 90 minutes, share your screen, have a terminal and an SSH key (your login for servers) ready. What do you practice most?",
    "o": [
      "Algorithm puzzles on a whiteboard, with the cost of each solution",
      "Finding a fault on a broken server, while you say what you check",
      "Multiple-choice questions on networks, databases and operating systems",
      "A talk with slides about your best project, and the questions after it"
    ],
    "a": [1],
    "e": "The SSH key is the clue: you will sign in to a server. GitLab describes its technical support interview like this (page read in December 2026): 90 minutes with live faults to repair and customer situations. If an invitation says less, ask the recruiter what you will do and what you may use.",
    "w": [
      "Puzzles need an editor or a whiteboard, not a login for a server.",
      "",
      "A test like that runs in a web page and needs no terminal.",
      "You would share your screen for slides, but you wouldn't need a login for a server."
    ],
    "s": "https://handbook.gitlab.com/handbook/hiring/interviewing/customer-support-interviewing/",
    "from": ["quiz-2026-12-24:fix-17"]
  },
  {
    "id": "fix-18",
    "t": "customers",
    "topics": ["customers"],
    "roles": ["support", "devops"],
    "imp": { "support": "more", "devops": "less" },
    "q": "An interviewer asks about DNS, and each question goes deeper than the one before. You are only half sure about the fifth answer. What do you do?",
    "o": [
      "Give your best answer in a firm voice, so that nobody hears that you have doubts",
      "Say only that you don't know, and wait for the interviewer's next question",
      "Look it up quietly in another window, and then give the exact answer",
      "Say what you're sure of, call the rest a guess, and say how you'd check it"
    ],
    "a": [3],
    "e": "Such questions often go deeper until you stop, so reaching the end is no failure. Somebody who passed an AWS phone interview gave the same advice in 2025: admit the gap and explain how you'd look for the answer, because a wrong answer is worse.",
    "w": [
      "If it is wrong, a guess that you sold as a fact costs more trust than a gap.",
      "It is honest, but they don't see the half that you do know, or how you'd find the rest.",
      "A secret search is worse than a gap, because it makes them doubt everything else you said.",
      ""
    ],
    "s": "https://newsletter.bigtechcareers.com/p/the-aws-technical-phone-interview-tam-role",
    "from": ["quiz-2026-12-24:fix-18"]
  },
  {
    "id": "fix-19",
    "t": "customers",
    "topics": ["customers"],
    "roles": ["support", "devops"],
    "imp": { "support": "more", "devops": "less" },
    "q": "In a live round, a web page doesn't load. You correct a wrong port, and now the page shows a different error. What do you make of this?",
    "o": [
      "The repair worked, and this is the next fault: read the new error from the start",
      "The repair was wrong: put the old port back, and look for another cause",
      "The repair needs more time: wait for a few minutes, and then load the page once more",
      "Both errors have the same cause: check the rest of the port settings first"
    ],
    "a": [0],
    "e": "A different error is progress, so say that out loud. A broken system in an interview often has several faults, one behind the other: one interviewer wrote in 2022 about an exercise with seven. Load the page again after each repair, and start with what it says now.",
    "w": [
      "",
      "The port was wrong, so putting it back would only bring the first error back.",
      "The error has already changed, so the repair has taken effect.",
      "That may be so, but the new message tells you more than the old theory."
    ],
    "s": "https://news.ycombinator.com/item?id=30472440",
    "from": ["quiz-2026-12-24:fix-19"]
  },
  {
    "id": "fix-20",
    "t": "customers",
    "topics": ["customers"],
    "roles": ["support", "devops"],
    "imp": { "support": "more", "devops": "less" },
    "q": "In a coding round you use `awk` to count the lines of a sign-in log by country. The log has 10,000 lines, but your counts add up to 9,400. What do you do before you report them?",
    "o": [
      "Add the 600 lines to the largest group, because most of them belong there",
      "Report the counts, because 94 percent of the lines are enough for a trend",
      "Print some of the 600 missing lines, and find out why they don't count",
      "Count again with another tool, and report the numbers if they are the same"
    ],
    "a": [2],
    "e": "The groups must add up to the total. `awk` silently skips a line that doesn't fit your pattern, and `!~` (does not match) prints exactly those lines. They may be cut off, or the rest of a long error message. Then correct the pattern, or say how many lines you left out and why.",
    "w": [
      "That is a guess, and the missing lines may be the ones that matter, such as failed sign-ins.",
      "The missing lines may be of one kind, for example all from one country, so the trend can be wrong.",
      "",
      "If the pattern is the same, the second tool skips the same lines."
    ],
    "s": "https://www.gnu.org/software/gawk/manual/html_node/Regexp-Usage.html",
    "from": ["quiz-2026-12-24:fix-20"]
  },
  {
    "id": "fix-21",
    "t": "k8s",
    "topics": ["k8s"],
    "roles": ["devops", "support"],
    "imp": { "devops": "more", "support": "less" },
    "q": "An interviewer says: \"I have many short questions for you.\" The first has a one-line answer, but you know three exceptions to it. How do you answer?",
    "o": [
      "Give the answer and all three exceptions, so that they see how much you know",
      "Ask which situation they have in mind, because the answer depends on it",
      "Give the answer in one line, and keep quiet about the exceptions",
      "Give the answer in one line, and offer to explain the exceptions to it"
    ],
    "a": [3],
    "e": "Match the format. In a public account from January 2025, somebody answered a short question with all the options and risks, and the rejection called the answer overcomplicated. One line shows that you know it, and your offer lets them choose.",
    "w": [
      "That fits a design talk, but here it uses up the time and can sound too complicated.",
      "That is right in a design round, but a short question wants a short answer first.",
      "It is short enough, but they can't know that you see where the rule ends.",
      ""
    ],
    "s": "https://news.ycombinator.com/item?id=42821103",
    "from": ["quiz-2026-12-24:fix-21"]
  },
  {
    "id": "fix-22",
    "t": "k8s",
    "topics": ["k8s"],
    "roles": ["devops", "support"],
    "imp": { "devops": "more", "support": "less" },
    "q": "In a hands-on Linux test you may use search and an AI tool when you get stuck. Your screen is shared. How do you use them?",
    "o": [
      "For every step, so that no command goes wrong while they are watching",
      "For single details, while you plan each step yourself and out loud",
      "Not at all, because they would take it as a sign of weakness",
      "For the first idea about the cause, which you then check yourself"
    ],
    "a": [1],
    "e": "They want to see how you search for a fault. An interviewer wrote in August 2025 about somebody who asked ChatGPT at every step: the team learned almost nothing about that person's Linux skills. So look up an option, and do the thinking yourself.",
    "w": [
      "Then they see how you type questions, but not how you find a fault.",
      "",
      "You are allowed to look things up, and a forgotten option isn't worth five minutes.",
      "The first idea is exactly what they want to hear from you."
    ],
    "s": "https://news.ycombinator.com/item?id=44985254",
    "from": ["quiz-2026-12-24:fix-22"]
  },
  {
    "id": "fix-23",
    "t": "k8s",
    "topics": ["k8s"],
    "roles": ["devops", "support"],
    "imp": { "devops": "more", "support": "less" },
    "q": "A script reads a log line by line and counts the requests per user in a dictionary. The log grows from 1 million to 10 million lines, with the same number of users. What happens to time and memory?",
    "o": [
      "Time and memory both grow about ten times",
      "Time grows about ten times, memory stays about the same",
      "Memory grows about ten times, time stays about the same",
      "Time grows about a hundred times, memory about ten times"
    ],
    "a": [1],
    "e": "Each line costs one lookup, and a lookup in a dictionary takes about the same time, however large it is. The memory depends on the number of different users. Say both before they ask, because the cost is a common follow-up question.",
    "w": [
      "The script keeps one count per user and not the lines, so the memory doesn't grow with the log.",
      "",
      "Each line must be read once, so ten times the lines take about ten times as long.",
      "That would be true if each line were compared with all the others, but a dictionary finds the user directly."
    ],
    "s": "https://docs.python.org/3/faq/design.html",
    "from": ["quiz-2026-12-24:fix-23"]
  },
  {
    "id": "fix-24",
    "t": "k8s",
    "topics": ["k8s"],
    "roles": ["devops", "support"],
    "imp": { "devops": "more", "support": "less" },
    "q": "In two weeks you have a coding round for a site reliability job at a mid-size company. The recruiter says only: \"practical coding\". What do you practice most?",
    "o": [
      "Hard algorithm puzzles, because most coding rounds are built on them",
      "Kubernetes files, because coding in such a job means writing YAML",
      "Small scripts that read a file, count, and survive a broken line",
      "A web app with a database that you can show at the end of the round"
    ],
    "a": [2],
    "e": "Of 57 reported coding tasks for such jobs (December 2026), the puzzles came mostly from Google, Meta, Apple and Bloomberg. Elsewhere most were scripts, as in the linked account from 2025. Learn a few puzzle patterns as well, because you don't get to choose.",
    "w": [
      "In the reports behind this site, puzzles come mostly from a few very large companies.",
      "That helps in a Kubernetes round, but a coding round asks for a program that runs.",
      "",
      "They give you a task of their own, and there is rarely time to look at an app."
    ],
    "s": "https://reliabilitywhisperer.substack.com/p/2025etsy-sre-2-interview-experience",
    "from": ["quiz-2026-12-24:fix-24"]
  },
  {
    "id": "fix-25",
    "t": "hiring",
    "topics": ["hiring"],
    "roles": ["support"],
    "imp": { "support": "more" },
    "q": "A county panel asks: \"Two departments call at the same moment, and both say that it's urgent. What would you do?\" What does this kind of question ask for?",
    "o": [
      "The steps you would take, in order, with the reason for each",
      "A true story about a busy day when two people called you at once",
      "The county's own rule on which department has to go first",
      "Your view on why good service matters in a public office"
    ],
    "a": [0],
    "e": "This is a situational question: what would you do? The other kind is behavioral: tell us about a time. Here, say how you find out who can't work and how many people that is, what you do first, and what you tell the one who waits. A short example may follow.",
    "w": [
      "",
      "That fits \"Tell us about a time when\", which asks what you did and not what you would do.",
      "They don't expect you to know internal rules before your first day.",
      "A general view gives the panel nothing that it can score."
    ],
    "s": "https://www.opm.gov/policy-data-oversight/assessment-and-selection/other-assessment-methods/structured-interviews/",
    "from": ["quiz-2026-12-24:fix-25"]
  },
  {
    "id": "fix-26",
    "t": "hiring",
    "topics": ["hiring"],
    "roles": ["support"],
    "imp": { "support": "more" },
    "q": "A county invites you to a panel interview for an IT technician job and names no topics. You have two evenings. What do you base your preparation on?",
    "o": [
      "A list of 100 common IT questions from the internet",
      "The county's budget and its list of departments",
      "Your resume, with a longer version of each job you have had",
      "The duties in the posting, with a short answer for each"
    ],
    "a": [3],
    "e": "In a structured interview, the questions come from what the job needs, so the duty list is your best guess at the topics. Password resets: have a short spoken answer ready. Training staff: have a true story with your own part and the result.",
    "w": [
      "Most of them have nothing to do with this job, and learned answers sound learned.",
      "A little of it helps with \"Why this county?\", but it doesn't cover the work.",
      "The panel scores answers about this job, and the posting describes it better than your past ones do.",
      ""
    ],
    "s": "https://www.opm.gov/policy-data-oversight/assessment-and-selection/other-assessment-methods/structured-interviews/",
    "from": ["quiz-2026-12-24:fix-26"]
  },
  {
    "id": "fix-27",
    "t": "hiring",
    "topics": ["hiring"],
    "roles": ["support", "analyst"],
    "imp": { "support": "more", "analyst": "more" },
    "q": "Fairfax County tells an applicant that the application is on the Referred List. There is no interview date yet. What does this mean, and what comes next?",
    "o": [
      "It is the short list: more than half of it gets an interview, so prepare now",
      "It is a waiting list: the county calls only if its first choice says no to the job",
      "It is a soft no: the application has been passed on to another department",
      "It is an invitation: everybody on the list is interviewed within a few days"
    ],
    "a": [0],
    "e": "HR checks the minimum qualifications first, then the preferred ones, and passes the closest matches to the hiring department, usually 10 to 15 applications. At least half of them plus one get an interview. The others hear at the end, after 6 to 8 weeks (county page read in December 2026). So start to practice before the invitation comes.",
    "w": [
      "",
      "The list is made before the interviews, so there is no first choice yet.",
      "Referred means passed on to the department that is hiring for this job.",
      "Not everybody on the list is interviewed, and the county promises no such date."
    ],
    "s": "https://www.fairfaxcounty.gov/hr/hiring-process-overview",
    "from": ["quiz-2026-12-24:fix-27", "analyst-prep:gv-01"]
  },
  {
    "id": "fix-28",
    "t": "hiring",
    "topics": ["hiring"],
    "roles": ["support"],
    "imp": { "support": "more" },
    "q": "A job at Prince William County closed two weeks ago, and an applicant has heard nothing. What does the silence mean, and what comes next?",
    "o": [
      "It is over: the county calls people within three days, so there is no need to wait",
      "It was lost: send the application again before the job is filled",
      "It is normal: check the status online, and go on with other applications",
      "It needs a push: call the department every day until somebody answers"
    ],
    "a": [2],
    "e": "The county says that it typically takes one to three weeks after the closing date to hear from the hiring department (page read in December 2026). The online account shows the status, also when the job has been filled. So look there first, and don't wait for this one job.",
    "w": [
      "The county's own page says one to three weeks, so two weeks of silence is no answer yet.",
      "After the closing date, the county accepts no more applications for the job.",
      "",
      "Daily calls don't speed up the review, and they leave a bad impression."
    ],
    "s": "https://pwcva.gov/department/human-resources/job-portal-faqs-neogov",
    "from": ["quiz-2026-12-24:fix-28"]
  },
  {
    "id": "fix-29",
    "t": "hiring",
    "topics": ["hiring"],
    "roles": ["dc-capacity", "dc-tech"],
    "imp": { "dc-capacity": "more", "dc-tech": "more" },
    "q": "You have three evenings before the first phone interview for a data center technician job. What do you practice first?",
    "o": [
      "Learning the port numbers of 50 network services by heart",
      "Changing server parts by hand, because the first call has a hands-on test",
      "Reading about one routing protocol until you know each detail",
      "Saying a fault search out loud, such as for a server that won't start"
    ],
    "a": [3],
    "e": "In candidate reports, a server that won't start or can't be reached is the topic that comes up most (December 2026). Troubleshooting is also the largest part of the CompTIA A+ Core 1 exam, at 28 percent. Go from the outside in, and say what each check rules out.",
    "w": [
      "You can look up a port number, and knowing it doesn't show how you find a fault.",
      "Nobody can test your hands on the phone, and no report behind this site names a hands-on hardware test.",
      "Candidates report deep network questions less often than a server with a fault.",
      ""
    ],
    "s": "https://www.comptia.org/en-us/certifications/a/core-1-v15/",
    "from": ["quiz-2026-12-24:fix-29"]
  },
  {
    "id": "fix-30",
    "t": "hiring",
    "topics": ["hiring"],
    "roles": ["dc-capacity", "dc-tech"],
    "imp": { "dc-capacity": "more", "dc-tech": "more" },
    "q": "In an Amazon interview loop, one interviewer comes from another department and doesn't know the team's work. Why are they there, and how do you prepare?",
    "o": [
      "To keep the hiring standard equal: bring the same true stories as for the others",
      "To look at you for a second job: read up on the work of that person's own department",
      "To watch the other interviewers: keep it short, since this round doesn't count",
      "To talk about pay and the start date: have your numbers ready"
    ],
    "a": [0],
    "e": "Amazon calls this person the Bar Raiser (article from February 2025): an interviewer with special training, from outside the hiring team, who keeps the standard the same in all teams. Amazon doesn't say that the questions differ, so prepare the same stories, with your own part and the result.",
    "w": [
      "",
      "Amazon describes this person as a check on the standard, not as a way into another job.",
      "This person judges you like the others do, so the round counts.",
      "At Amazon, pay is a topic for the recruiter, after the interviews."
    ],
    "s": "https://www.aboutamazon.com/news/workplace/amazon-interview-process-phone-screens-loops",
    "from": ["quiz-2026-12-24:fix-30"]
  },
  {
    "id": "fix-31",
    "t": "hiring",
    "topics": ["hiring"],
    "roles": ["dc-capacity", "dc-tech"],
    "imp": { "dc-capacity": "more", "dc-tech": "more" },
    "q": "A friend likes a data center posting that says: \"A+, Network+ or Server+ preferred.\" The friend has none of these certificates, but could do the work. What do you advise?",
    "o": [
      "Skip it, because applications without one are sorted out first",
      "Apply, and list the certificate that is planned next as if it were passed",
      "Apply, be open about having none, and study the public exam topics",
      "Pass all three exams first, and apply once the certificates are there"
    ],
    "a": [2],
    "e": "In such postings the certificates are a plus and not a condition. CompTIA publishes the topics of each exam: for Server+, racking, cabling, RAID and troubleshooting, for example. That is a free map of the work, and in the interview your friend can say which parts are already studied.",
    "w": [
      "Preferred doesn't mean required, so this gives up a real chance.",
      "A false entry is easy to check, and it can cost the job later.",
      "",
      "That takes months, and by then the job is gone."
    ],
    "s": "https://www.comptia.org/en-us/certifications/server/",
    "from": ["quiz-2026-12-24:fix-31"]
  },
  {
    "id": "fix-32",
    "t": "hiring",
    "topics": ["hiring"],
    "roles": ["dc-capacity", "dc-tech"],
    "imp": { "dc-capacity": "more", "dc-tech": "more" },
    "q": "An interviewer says that every answer is scored on a written scale. You planned to say that you are careful and learn fast. What do you change?",
    "o": [
      "Nothing, but say it with more energy, because the scale rates confidence",
      "Give one real event for each trait, with what you did and the result",
      "Add more good traits, so that one of them fits each line of the scale",
      "Ask to see the scale, and shape each answer to fit its top score"
    ],
    "a": [1],
    "e": "A scale, also called a rubric, describes a strong, a fair and a weak answer. A trait is only a claim. An event with your own steps and a result is something that they can score. Google writes that it scores all candidates for a role on the same scale (guide updated in March 2026).",
    "w": [
      "The scale describes good answers, and energy is no evidence.",
      "",
      "More claims are still claims, and there is nothing to score in them.",
      "The scale is a tool for the interviewers, and a real example scores well even if you never see it."
    ],
    "s": "https://rework.withgoogle.com/intl/en/guides/a-guide-to-structured-interviewing-for-better-hiring-practices",
    "from": ["quiz-2026-12-24:fix-32"]
  }
]);

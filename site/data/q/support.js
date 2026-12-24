// Quiz questions, primary topic Support practice: severity, recovery, trade-offs and reviews. Original practice questions written from the source in s.
// Fields: as in the other question files. x is an exhibit, such as a log or a table.
window.QUESTIONS = (window.QUESTIONS || []).concat([
 {
  "id": "supq-01",
  "t": "support",
  "topics": [
   "support"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "q": "Two cases arrive at the same time. Customer A shouts, because a report page is slow. Customer B writes calmly that 5 percent of payments fail. Which one do you take first, and why?",
  "o": [
   "B, because money is being lost right now",
   "A, because the customer is angrier",
   "A, because a slow page affects more people",
   "Whichever came in first"
  ],
  "a": [
   0
  ],
  "e": "Severity is about the effect on the business. Failing payments cost money every minute. Still, answer A in a few words with a time, so that nobody waits in silence.",
  "w": [
   "",
   "Anger says how someone feels, not how much harm there is.",
   "It's annoying, but people can still work.",
   "Both came at the same time, and the harm is very different."
  ],
  "s": "https://docs.aws.amazon.com/awssupport/latest/user/case-management.html",
  "from": [
   "support-interview:supq-01"
  ]
 },
 {
  "id": "supq-02",
  "t": "support",
  "topics": [
   "support"
  ],
  "roles": [
   "support",
   "devops"
  ],
  "imp": {
   "support": "more",
   "devops": "more"
  },
  "q": "A shop owner says: \"We can be closed for an hour, but we must not lose any paid order.\" What are the two targets?",
  "o": [
   "RPO is one hour, and RTO is close to zero",
   "RTO is one hour, and RPO is close to zero",
   "Both are one hour",
   "Both are close to zero"
  ],
  "a": [
   1
  ],
  "e": "RTO is how long you may be down. RPO is how much recent data you may lose. The two are separate, and each one drives its own part of the design and the cost.",
  "w": [
   "It's the other way round. RTO is time down, and RPO is lost data.",
   "",
   "An RPO of one hour would allow the loss of an hour of paid orders.",
   "They accept an hour of being closed. A plan for zero would cost much more than they need."
  ],
  "s": "https://docs.aws.amazon.com/wellarchitected/latest/framework/rel13-bp01.html",
  "from": [
   "support-interview:supq-02"
  ]
 },
 {
  "id": "supq-03",
  "t": "support",
  "topics": [
   "support"
  ],
  "roles": [
   "support",
   "devops"
  ],
  "imp": {
   "support": "more",
   "devops": "more"
  },
  "q": "A faulty script deletes all orders in a production table. The data is also copied to a second Region at all times. What gets the orders back?",
  "o": [
   "A switch of the app to the copy in the second Region",
   "A second Availability Zone that takes over from the first",
   "A restore to a point in time before the delete",
   "A restart of the production database"
  ],
  "a": [
   2
  ],
  "e": "A live copy follows every change, also the wrong ones. Only a backup from an earlier moment helps. The restore makes a new table, so the app must be pointed to it.",
  "w": [
   "The delete was copied there within a moment.",
   "It holds the same current state, and there the orders are gone too.",
   "",
   "A restart doesn't undo a delete."
  ],
  "s": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/PointInTimeRecovery_Howitworks.html",
  "from": [
   "support-interview:supq-03"
  ]
 },
 {
  "id": "supq-04",
  "t": "support",
  "topics": [
   "support"
  ],
  "roles": [
   "support",
   "devops"
  ],
  "imp": {
   "support": "more",
   "devops": "more"
  },
  "q": "A system runs in two Availability Zones, and the servers in each are about 80 percent busy. The customer says: \"We're safe if one zone fails.\" Are they?",
  "o": [
   "Yes. There are two zones, so one can take over for the other",
   "Yes. New servers start by themselves in the other zone within 2 minutes",
   "No. A safe system needs servers in at least two Regions",
   "No. The other zone would need 160 percent, so it would fail too"
  ],
  "a": [
   3
  ],
  "e": "With two zones, each must stay under 50 percent. With three, each must stay under about 66 percent. AWS calls it static stability when the rest can go on without starting anything new.",
  "w": [
   "Only if the one that is left can carry everything.",
   "That takes time, and on such a day many others want new servers as well.",
   "Two zones can be enough. The missing part is spare room.",
   ""
  ],
  "s": "https://docs.aws.amazon.com/wellarchitected/latest/framework/rel11-bp05.html",
  "from": [
   "support-interview:supq-04"
  ]
 },
 {
  "id": "supq-05",
  "t": "support",
  "topics": [
   "support"
  ],
  "roles": [
   "support",
   "devops"
  ],
  "imp": {
   "support": "more",
   "devops": "less"
  },
  "q": "What is the difference between a pilot light and a warm standby?",
  "o": [
   "A warm standby already runs. A pilot light must start its servers first",
   "A pilot light holds no data. A warm standby has a copy that is a few minutes old",
   "A warm standby is a backup file. A pilot light is a small system that already runs",
   "They are two names for the same disaster recovery plan"
  ],
  "a": [
   0
  ],
  "e": "Both keep the data ready in a second place. The warm standby also runs a small version of the system, so it can answer some users at once. It's faster and costs more.",
  "w": [
   "",
   "A pilot light does hold the data, and it is live there. Only the servers are off.",
   "A plan with only a backup file is \"backup and restore\", the slowest one. And it's the warm standby that already runs.",
   "The difference is whether anything can answer users right away."
  ],
  "s": "https://docs.aws.amazon.com/wellarchitected/latest/framework/rel13-bp02.html",
  "from": [
   "support-interview:supq-05"
  ]
 },
 {
  "id": "supq-06",
  "t": "support",
  "topics": [
   "support"
  ],
  "roles": [
   "support",
   "devops"
  ],
  "imp": {
   "support": "more",
   "devops": "more"
  },
  "q": "A customer has backups but has never tested a recovery. What is a good first test of those backups?",
  "o": [
   "Switch the live system over at noon, when the whole team can watch",
   "Restore one into an empty place, time it and check the data",
   "Read the recovery document together, step by step, and sign it off",
   "Delete one production table and see how fast the team gets it back"
  ],
  "a": [
   1
  ],
  "e": "Start with something that can't hurt anyone. It already answers the two big questions: is the data complete, and is the time within the RTO? Then practice a switch with a test system, and later the real one.",
  "w": [
   "That's the last step, not the first, and not at the busiest hour.",
   "",
   "It's worth doing too, but reading doesn't show whether the restore works or how long it takes.",
   "Never risk real data in a first test."
  ],
  "s": "https://docs.aws.amazon.com/wellarchitected/latest/framework/rel13-bp03.html",
  "from": [
   "support-interview:supq-06"
  ]
 },
 {
  "id": "supq-07",
  "t": "support",
  "topics": [
   "support"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "q": "The recovery test took three hours. The agreed RTO is one hour. What do you tell the customer?",
  "o": [
   "The test was bad luck. Repeat it on a quiet day until it takes one hour",
   "The RTO is a wish, not a promise, so nothing in the plan needs to change",
   "The plan misses the goal. Accept three hours or pay for a faster plan",
   "Stop these tests for now, because the results worry people"
  ],
  "a": [
   2
  ],
  "e": "A test compares the promise with reality. Before anybody spends money, look at which step took the longest. Often one slow step, such as the restore, takes most of the time.",
  "w": [
   "A plan that works only on a good day isn't a plan.",
   "It's the promise that the business counts on.",
   "",
   "The test did its job. It found the gap before a real outage did."
  ],
  "s": "https://docs.aws.amazon.com/wellarchitected/latest/framework/rel13-bp03.html",
  "from": [
   "support-interview:supq-07"
  ]
 },
 {
  "id": "supq-08",
  "t": "support",
  "topics": [
   "support"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "q": "In a review you ask: \"How do you find out that something is wrong, and who does what then?\" Which Well-Architected pillar is that?",
  "o": [
   "Performance efficiency",
   "Cost optimization",
   "Sustainability",
   "Operational excellence"
  ],
  "a": [
   3
  ],
  "e": "Operational excellence is about running and improving the system: alarms, runbooks, small changes and learning from failures. The other two pillars are security and reliability.",
  "w": [
   "That one asks if the resources fit the load and what is full first.",
   "That one asks what you pay for and don't need.",
   "That one asks if the same work could run on less energy.",
   ""
  ],
  "s": "https://docs.aws.amazon.com/wellarchitected/latest/framework/definitions.html",
  "from": [
   "support-interview:supq-08"
  ]
 },
 {
  "id": "supq-09",
  "t": "support",
  "topics": [
   "support"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "q": "A bank wants every payment written to a second database before the customer sees \"done\". Which trade-off do you explain?",
  "o": [
   "No saved payment gets lost, but each write takes a little longer",
   "Each write gets faster, but some payments may get lost",
   "It costs nothing, because the copy is automatic",
   "It protects against a payment that was entered wrongly"
  ],
  "a": [
   0
  ],
  "e": "Waiting for the second copy trades speed for safety. For payments that's usually right. For a report database, a copy that runs a few seconds behind is often good enough.",
  "w": [
   "",
   "It's the reverse. Waiting for the second copy costs time and saves data.",
   "The second database costs money, and the wait costs time.",
   "A wrong payment is copied just the same."
  ],
  "s": "https://docs.aws.amazon.com/wellarchitected/latest/framework/rel-understanding-tradeoffs.html",
  "from": [
   "support-interview:supq-09"
  ]
 },
 {
  "id": "supq-10",
  "t": "support",
  "topics": [
   "support"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "q": "Which sentence explains a trade-off well to a customer?",
  "o": [
   "\"It depends on many factors. Every customer has to weigh them up carefully for their own situation.\"",
   "\"Checking all traffic stops more attacks, but adds delay and cost. For payment data, I'd do it.\"",
   "\"The most secure design is the best one. We should check the traffic between every pair of servers.\"",
   "\"You should turn on every security service that AWS offers, so that you don't have to worry later.\""
  ],
  "a": [
   1
  ],
  "e": "A good trade-off names the gain, the price and your choice. Then the customer can disagree with a clear reason.",
  "w": [
   "It's true and helps nobody. Say what it depends on, and what you would choose.",
   "",
   "Every control has a price, and a small internal tool may not need it.",
   "It costs money and work, and noise can hide the important alarm."
  ],
  "s": "https://docs.aws.amazon.com/wellarchitected/latest/framework/sec-understanding-tradeoffs.html",
  "from": [
   "support-interview:supq-10"
  ]
 },
 {
  "id": "supq-11",
  "t": "support",
  "topics": [
   "support"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "less"
  },
  "q": "Which two pillars usually improve together?",
  "o": [
   "Cost optimization and reliability",
   "Security and performance",
   "Cost optimization and sustainability",
   "Performance and cost optimization"
  ],
  "a": [
   2
  ],
  "e": "What nobody uses costs money and energy. When you turn it off, both get better. Most other pairs need a decision.",
  "w": [
   "They often pull apart, because spare parts cost money.",
   "Extra checks usually add some delay.",
   "",
   "Faster machines often cost more, though not always."
  ],
  "s": "https://docs.aws.amazon.com/wellarchitected/latest/framework/cost-understanding-tradeoffs.html",
  "from": [
   "support-interview:supq-11"
  ]
 },
 {
  "id": "supq-12",
  "t": "support",
  "topics": [
   "support"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "q": "A customer shows you a design with one server and one database. What do you ask first?",
  "o": [
   "\"Why didn't you use Kubernetes here?\"",
   "\"Which programming language do you use?\"",
   "\"Can we move it to three Regions before you go live?\"",
   "\"What does an hour of downtime cost you?\""
  ],
  "a": [
   3
  ],
  "e": "The answer decides everything after it: how much safety is worth paying for. For a small internal tool, one server can be right. For a hospital, it isn't.",
  "w": [
   "You don't know yet if they need it. Start with the business, not with a tool.",
   "It hardly matters for the biggest risks.",
   "That's a solution before you know the problem, and an expensive one.",
   ""
  ],
  "s": "https://docs.aws.amazon.com/wellarchitected/latest/userguide/wa-framework-review.html",
  "from": [
   "support-interview:supq-12"
  ]
 },
 {
  "id": "supq-13",
  "t": "support",
  "topics": [
   "support"
  ],
  "roles": [
   "support",
   "devops"
  ],
  "imp": {
   "support": "more",
   "devops": "more"
  },
  "q": "A click passes through three layers, and each layer tries a failed call three times. The service at the bottom is down. How many calls does one click cause there?",
  "o": [
   "27, because the tries multiply",
   "3, because the last layer makes three tries",
   "9, because each layer adds three tries",
   "6, because the two lower layers make three tries each"
  ],
  "a": [
   0
  ],
  "e": "Three times three times three is 27. That's how a small problem grows into a big one. Let one layer do the retries, with growing and random waits, and a limit.",
  "w": [
   "",
   "That's only the last layer. The layers above repeat the whole chain.",
   "That's three plus three plus three. The tries multiply.",
   "That's three plus three. One layer is missing, and the tries multiply."
  ],
  "s": "https://docs.aws.amazon.com/wellarchitected/latest/framework/rel05-bp03.html",
  "from": [
   "support-interview:supq-13"
  ]
 },
 {
  "id": "supq-23",
  "t": "support",
  "topics": [
   "support"
  ],
  "roles": [
   "support",
   "devops",
   "solutions"
  ],
  "imp": {
   "support": "more",
   "devops": "more",
   "solutions": "more"
  },
  "q": "A service was down for an hour and works again. But its queue is full of requests that the callers gave up on long ago, and new requests wait behind them. What do you do?",
  "o": [
   "Let the service work through the queue in order, because that is fair",
   "Give the callers a longer timeout, so that they wait for the queue",
   "Put the old requests aside, and answer the new ones first",
   "Delete the whole queue at once, and ask all users to try again"
  ],
  "a": [
   2
  ],
  "e": "Work that nobody waits for anymore uses up the capacity that the service needs to catch up. Compare the time of each entry with now. Drop what no longer helps anyone, and keep the rest for a quieter hour. For next time, set alarms on the length of the queue and the age of its oldest message.",
  "w": [
   "The old answers reach nobody, and every new request gets old while it waits. The service can stay behind for a very long time.",
   "Then more requests stay open at the same time, and each one holds memory and connections.",
   "",
   "That also deletes the new requests, and old ones that still matter, such as paid orders. Look at the age and kind of each entry first."
  ],
  "s": "https://docs.aws.amazon.com/wellarchitected/latest/framework/rel05-bp04.html",
  "from": [
   "quiz-2026-12-24:supq-23"
  ]
 },
 {
  "id": "supq-14",
  "t": "support",
  "topics": [
   "support"
  ],
  "roles": [
   "support",
   "devops"
  ],
  "imp": {
   "support": "more",
   "devops": "more"
  },
  "q": "The service for \"similar products\" gets slow, and then the whole shop hangs. What is the best change?",
  "o": [
   "A longer timeout, so that the slow service has enough time to answer",
   "A short timeout, after which the page leaves this part out",
   "More retries, with a short wait between them",
   "A bigger machine with more memory for that service"
  ],
  "a": [
   1
  ],
  "e": "A less important part must not take down the important one. AWS calls this graceful degradation: the shop keeps selling, with a little less on the page.",
  "w": [
   "Then every page waits even longer, and the shop fills up sooner.",
   "",
   "A slow service gets even more calls.",
   "It may help for a while, but the shop still depends on something it doesn't need."
  ],
  "s": "https://docs.aws.amazon.com/wellarchitected/latest/framework/rel05-bp01.html",
  "from": [
   "support-interview:supq-14"
  ]
 },
 {
  "id": "supq-15",
  "t": "support",
  "topics": [
   "support"
  ],
  "roles": [
   "support",
   "devops"
  ],
  "imp": {
   "support": "less",
   "devops": "less"
  },
  "q": "A service needs two others to work. Each of the two promises 99.99 percent, and they fail independently of each other. What can the service promise at best, if nothing else ever fails?",
  "o": [
   "99.99 percent",
   "99.999 percent",
   "99.98 percent",
   "99.995 percent"
  ],
  "a": [
   2
  ],
  "e": "Multiply them: 0.9999 times 0.9999 is about 0.9998. Every part that must work makes the total a bit worse. A spare part that can take over makes it better.",
  "w": [
   "Its own number can't be as good as each part when it needs both.",
   "Needing more parts never makes it better.",
   "",
   "That's half the failures of one part. When both must work, the failures add up."
  ],
  "s": "https://docs.aws.amazon.com/wellarchitected/latest/framework/rel-availability-and-recovery-objectives.html",
  "from": [
   "support-interview:supq-15"
  ]
 },
 {
  "id": "supq-16",
  "t": "support",
  "topics": [
   "support"
  ],
  "roles": [
   "support",
   "devops"
  ],
  "imp": {
   "support": "more",
   "devops": "less"
  },
  "q": "Before a team breaks something on purpose to test the system, what must be agreed first?",
  "o": [
   "That nobody outside the team hears about the test, so that it stays realistic",
   "That the test runs until the system fails and shows its limit",
   "Who gets the blame if the test goes wrong and users notice",
   "What normal looks like and when the test stops"
  ],
  "a": [
   3
  ],
  "e": "Write down \"normal\" in numbers. Without it, you can't see a change, and without a stop rule, a test turns into an outage. Start in a test system, and go to the live one later.",
  "w": [
   "People who might be affected need to know that it's planned.",
   "The goal is to learn, with as little harm as possible.",
   "It's a planned test. Looking for blame stops people from testing at all.",
   ""
  ],
  "s": "https://docs.aws.amazon.com/wellarchitected/latest/framework/rel12-bp04.html",
  "from": [
   "support-interview:supq-16"
  ]
 },
 {
  "id": "supq-17",
  "t": "support",
  "topics": [
   "support"
  ],
  "roles": [
   "support",
   "devops"
  ],
  "imp": {
   "support": "more",
   "devops": "more"
  },
  "q": "Which line from an incident review is the most useful?",
  "o": [
   "\"Alarm on failed orders per minute. Owner: Mia. Due: March 14.\"",
   "\"Everybody must be more careful with releases and check each step twice.\"",
   "\"Root cause: human error. On March 12 an engineer typed the wrong command.\"",
   "\"Improve the monitoring of the shop as soon as possible.\""
  ],
  "a": [
   0
  ],
  "e": "A good action changes the system, has one owner and one date, and somebody can check that it's done. To test this alarm, cause one failure.",
  "w": [
   "",
   "Nobody can check this, and it changes nothing.",
   "Ask why the mistake was possible and why nothing caught it.",
   "No owner, no date and no clear result."
  ],
  "s": "https://docs.aws.amazon.com/wellarchitected/latest/framework/ops07-bp01.html",
  "from": [
   "support-interview:supq-17"
  ]
 },
 {
  "id": "supq-18",
  "t": "support",
  "topics": [
   "support"
  ],
  "roles": [
   "support",
   "devops"
  ],
  "imp": {
   "support": "more",
   "devops": "less"
  },
  "q": "You let an AI agent help with incidents. Which right do you give it from the start?",
  "o": [
   "To delete resources that look unused",
   "To read logs and metrics, and to suggest the next step",
   "To change access rights, so that it isn't blocked",
   "The same rights as the most senior engineer"
  ],
  "a": [
   1
  ],
  "e": "Give it steps that are small and do no harm. Ask for the evidence behind each suggestion. Anything that deletes, pays or changes access needs a person.",
  "w": [
   "It can't be undone, so a person must decide.",
   "",
   "That turns a wrong guess into a security problem.",
   "It should get only what its task needs."
  ],
  "s": "https://docs.aws.amazon.com/wellarchitected/latest/framework/ops02-bp06.html",
  "from": [
   "support-interview:supq-18"
  ]
 },
 {
  "id": "supq-19",
  "t": "support",
  "topics": [
   "support"
  ],
  "roles": [
   "support",
   "devops"
  ],
  "imp": {
   "support": "more",
   "devops": "more"
  },
  "q": "A load test showed that the shop can take ten times the normal traffic. On launch day it broke at three times. The test always opened the same product page. What was wrong?",
  "o": [
   "The test was too short, so the memory of the web servers did not fill up",
   "The test had too few servers, so it sent less traffic than real users do",
   "The cache answered almost every call, so the database was not tested",
   "Load tests never match real traffic, so the result means little"
  ],
  "a": [
   2
  ],
  "e": "Test with many products, many users and the full size of the data. Then raise the load step by step until something breaks, and write down what broke first.",
  "w": [
   "Maybe, but one page for all requests is the bigger mistake.",
   "It reached ten times the traffic, so it had enough.",
   "",
   "A good one comes close. It needs real pages, real data sizes and many users."
  ],
  "s": "https://docs.aws.amazon.com/wellarchitected/latest/framework/rel07-bp04.html",
  "from": [
   "support-interview:supq-19"
  ]
 },
 {
  "id": "supq-20",
  "t": "support",
  "topics": [
   "support"
  ],
  "roles": [
   "support",
   "devops"
  ],
  "imp": {
   "support": "less",
   "devops": "less"
  },
  "q": "A company switches to its second Region during an outage. The new servers don't start, although the setup is a copy of the first. What did they forget?",
  "o": [
   "The second Region is slower, so servers need longer to start",
   "The users are in another country, far from the second Region",
   "The DNS name of the app still points to the first Region",
   "The quotas in the second Region were not raised"
  ],
  "a": [
   3
  ],
  "e": "Most quotas belong to one account and one Region. A raise in the first Region doesn't count in the second. Check them in advance, and practice the switch.",
  "w": [
   "Servers there start just as fast.",
   "Distance adds delay. It doesn't stop a server from starting.",
   "DNS sends users to the new place. It has no effect on starting servers.",
   ""
  ],
  "s": "https://docs.aws.amazon.com/wellarchitected/latest/framework/rel01-bp06.html",
  "from": [
   "support-interview:supq-20"
  ]
 },
 {
  "id": "supq-21",
  "t": "support",
  "topics": [
   "support"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "more"
  },
  "q": "A customer says: \"The AWS status page is green, so it can't be AWS.\" What do you tell them?",
  "o": [
   "The page shows broad events. Look at AWS Health for your own account",
   "You're right, a green page rules AWS out. The fault must be on your side",
   "The page is wrong most of the time. There is no point in looking at it",
   "Only support staff can see events that touch a single account, so open a case"
  ],
  "a": [
   0
  ],
  "e": "The public page shows broad events, while AWS Health can show one that touches only their account. Look at that view and check the customer's side at the same time. Don't let \"whose fault is it?\" stop the work.",
  "w": [
   "",
   "It rules out only broad, public events.",
   "It's useful for big events. It just doesn't show everything.",
   "Customers can see events for their account in the console."
  ],
  "s": "https://docs.aws.amazon.com/health/latest/ug/aws-health-dashboard-status.html",
  "from": [
   "support-interview:supq-21"
  ]
 },
 {
  "id": "supq-22",
  "t": "support",
  "topics": [
   "support"
  ],
  "roles": [
   "support",
   "devops"
  ],
  "imp": {
   "support": "more",
   "devops": "more"
  },
  "q": "\"Someone deleted the production table one minute ago!\" What do you do first?",
  "o": [
   "Create a new empty table with the same name right away, so that the app works again",
   "Pause all writes, note the exact time and find the backup",
   "Look for the person who did it and ask why they deleted the table",
   "Switch the app off and wait until AWS brings the table back"
  ],
  "a": [
   1
  ],
  "e": "Stop the damage first: pause the jobs and the app parts that write. Note the time, then restore. A deleted DynamoDB table comes back from the copy that AWS makes at the delete, if point-in-time recovery was on. The restore creates a new table. Check it before the app uses it.",
  "w": [
   "The app may fill it with half of the data, and that makes the repair harder.",
   "",
   "That can wait. First save the data.",
   "Nobody will bring the table back by themselves. You have to start the restore."
  ],
  "s": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/PointInTimeRecovery_Howitworks.html",
  "from": [
   "support-interview:supq-22"
  ]
 }
]);

// Solution design interview guide: more systems from interview reports (written 2026-12-24): a process over many systems, an auction, risky payments,
// a point of sale, a platform that runs apps, live speech to text, labels for training data.
// Each part: what to ask, a drawing in words, the numbers, two decisions, the code of the hard part, what breaks.
// The Python ran in 3.14 and the SQL in SQLite 3.51. The speech part ran with a fake recognizer. Kubernetes and Stripe were checked in their docs, not run.
(function () {
  var G = window.INTERVIEW.design;
  G.topicGroups = G.topicGroups || [];
  if (!G.topicGroups.some(function (x) { return x.id === "backend"; })) G.topicGroups.push({ id: "backend", title: "Systems that developers are asked to design" });
  G.sources = G.sources || {};
  Object.assign(G.sources, {
 v8_leave: {
  g: "Candidates, interviewers and prep sites",
  t: "PracHub: a software engineer report with a process over 7 to 10 systems, 2026",
  u: "https://prachub.com/interview-experiences/rippling-seniorplus-software-engineer-interview-experience-phone-screens-plus-a-four-part-ai-team-onsite-building-a-live-llm-chatbot"
 },
 v8_refund: {
  g: "Candidates, interviewers and prep sites",
  t: "PracHub: a forward deployed engineer report with a refund process, 2026",
  u: "https://prachub.com/interview-experiences/amazon-forward-deployed-engineer-interview-experience-singapore-l5-screen-and-refund-workflow"
 },
 v8_tax: {
  g: "Candidates, interviewers and prep sites",
  t: "Aced: a staff software engineer report with a refund status system, 2026",
  u: "https://www.aced.io/experiences/sierra-ai-staff-software-engineer-interview-2e6b7a"
 },
 azure_saga: {
  g: "Cloud, data and operations",
  t: "Microsoft: the saga pattern, with steps that undo and a point of no return",
  u: "https://learn.microsoft.com/en-us/azure/architecture/patterns/saga"
 },
 irs_status8: {
  g: "Integrations, APIs and queues",
  t: "IRS: how taxpayers can check the status of a refund",
  u: "https://www.irs.gov/newsroom/how-taxpayers-can-check-the-status-of-their-federal-tax-refund"
 },
 v8_auction1: {
  g: "Candidates, interviewers and prep sites",
  t: "Interview Experiences: an SDE 2 report with an auction platform, 2026",
  u: "https://interviewexperiences.in/experience/amazon/amazon-sde-2-3-yoe-accepted-offer"
 },
 v8_auction2: {
  g: "Candidates, interviewers and prep sites",
  t: "GeeksforGeeks: an SDE 2 report with an auction in memory, July 2025",
  u: "https://www.geeksforgeeks.org/interview-experiences/flipkart-interview-experience-for-sde2-2-5-yr-exp/"
 },
 ebay_auto: {
  g: "Integrations, APIs and queues",
  t: "eBay: automatic bidding and the steps between bids",
  u: "https://www.ebay.com/help/buying/bidding/automatic-bidding?id=4014"
 },
 v8_cards: {
  g: "Candidates, interviewers and prep sites",
  t: "Round Z: an SDE 2 report with stolen cards and pay-later bookings, 2025",
  u: "https://roundz.substack.com/p/interview-experience-144-bookingcom-sde2"
 },
 radar_score: {
  g: "Integrations, APIs and queues",
  t: "Stripe Radar: risk scores and levels",
  u: "https://docs.stripe.com/radar/risk-evaluation"
 },
 radar_rules: {
  g: "Integrations, APIs and queues",
  t: "Stripe Radar: rules that allow, block, review or ask for proof",
  u: "https://docs.stripe.com/radar/rules"
 },
 stripe_test8: {
  g: "Integrations, APIs and queues",
  t: "Stripe: card testing, and how to stop it",
  u: "https://docs.stripe.com/disputes/prevention/card-testing"
 },
 hpa8: {
  g: "Cloud, data and operations",
  t: "Kubernetes: the Horizontal Pod Autoscaler, with its formula",
  u: "https://kubernetes.io/docs/tasks/run-application/horizontal-pod-autoscale/"
 },
 knative8: {
  g: "Cloud, data and operations",
  t: "Knative: scaling by requests, down to zero",
  u: "https://knative.dev/docs/serving/autoscaling/"
 },
 buildpacks8: {
  g: "Cloud, data and operations",
  t: "Cloud Native Buildpacks: from source code to an image",
  u: "https://buildpacks.io/"
 },
 gvisor8: {
  g: "Security and identity",
  t: "gVisor: a kernel of its own for each container",
  u: "https://gvisor.dev/docs/"
 },
 firecracker8: {
  g: "Security and identity",
  t: "Firecracker: small virtual machines that start fast",
  u: "https://firecracker-microvm.github.io/"
 },
 docker_limit8: {
  g: "Cloud, data and operations",
  t: "Docker: limits for memory and CPU",
  u: "https://docs.docker.com/engine/containers/resource_constraints/"
 },
 k8s_netpol8: {
  g: "Security and identity",
  t: "Kubernetes: network policies",
  u: "https://kubernetes.io/docs/concepts/services-networking/network-policies/"
 },
 v8_speech: {
  g: "Candidates, interviewers and prep sites",
  t: "PracHub: a senior AI engineer report with speech to text, May 2026",
  u: "https://prachub.com/interview-experiences/distyl-seniorplus-ai-engineer-interview-experience-a-whisper-streaming-take-home-then-system-design-and-a-deploy-deep-dive"
 },
 whisper8: {
  g: "AI systems",
  t: "OpenAI Whisper: transcribe() reads the whole file, in windows of 30 seconds",
  u: "https://github.com/openai/whisper"
 },
 wstream8: {
  g: "AI systems",
  t: "Whisper-Streaming: fixed words by local agreement (2023)",
  u: "https://arxiv.org/abs/2307.14743"
 },
 wstream_gh8: {
  g: "AI systems",
  t: "Whisper-Streaming: the code and its settings",
  u: "https://github.com/ufal/whisper_streaming"
 },
 stripe_card8: {
  g: "Integrations, APIs and queues",
  t: "Stripe: the card object, with a fingerprint for each card number",
  u: "https://docs.stripe.com/api/cards/object"
 },
 v8_labels: {
  g: "Candidates, interviewers and prep sites",
  t: "Aced: an AI researcher report with labeling functions, 2026",
  u: "https://www.aced.io/experiences/snorkel-ai-ai-engineer-interview-819788"
 },
 snorkel_lm8: {
  g: "AI systems",
  t: "Snorkel: LabelModel, which learns how good each function is",
  u: "https://snorkel.readthedocs.io/en/latest/packages/_autosummary/labeling/snorkel.labeling.model.label_model.LabelModel.html"
 },
 snorkel_an8: {
  g: "AI systems",
  t: "Snorkel: LFAnalysis, with coverage and conflicts",
  u: "https://snorkel.readthedocs.io/en/latest/packages/_autosummary/labeling/snorkel.labeling.LFAnalysis.html"
 },
 v8_pci: {
  g: "Security and identity",
  t: "Stripe: security guide, and who must follow the PCI rules",
  u: "https://docs.stripe.com/security/guide"
 }
});
  G.topics = (G.topics || []).concat([
{
 id: "workflow",
 group: "backend",
 imp: "more",
 title: "One request, eight systems: a process that can stop and go on",
 why: "Three reports. One: somebody leaves the company, and one call must work through 7 to 10 systems. Some can't be called twice, some must come first, and a stopped process must go on by itself [[v8_leave]]. The others ask for a refund process [[v8_refund]] and a system that shows the state of a tax refund [[v8_tax]].",
 what: "One request starts many steps in systems that aren't yours. Any of them can fail, and your own server can die in the middle. So you write down each step before and after you do it. A process that stopped looks at that list and goes on from there.",
 table: {
  head: [
   "Ask first",
   "They say",
   "So you build"
  ],
  rows: [
   [
    "What must come first?",
    "\"Block the sign-in\"",
    "For each step, the steps it waits for"
   ],
   [
    "What may be sent twice?",
    "\"Not the card\"",
    "Ask that system first, before a second try"
   ],
   [
    "Can it be undone?",
    "\"A refund can't\"",
    "Do those steps last"
   ],
   [
    "How many a day, and how fast?",
    "\"40, within minutes\"",
    "One database is enough. Correct beats fast"
   ]
  ]
 },
 more: [
  {
   title: "The drawing",
   code: "POST /leavers {person 311, key}  --> 202 and case 7     (same key: same case)\n\ncase   id, person, request_key (unique), state, started_at\nstep   case_id + name (key), state: waiting / started / done / needs a person\n       tries, next_try, last_error\n\nblock sign-in --+--> close chat\n                +--> move files  --> wipe phone\n                +--> cancel card --> last pay\n\nWorkers take steps that are ready. A webhook marks a step as done.\nGET /cases/7 --> which steps are done, which one waits, and since when",
   note: "40 cases x 8 steps = 320 calls a day. The size is no problem here, and you should say so."
  },
  {
   title: "The hard part: stop anywhere, and go on",
   code: "# step: (what it waits for, may I simply send it again?)\nSTEPS = {\"block sign-in\": ([], True), \"close chat\": ([\"block sign-in\"], True),\n         \"move files\": ([\"block sign-in\"], True), \"cancel card\": ([\"block sign-in\"], False),\n         \"last pay\": ([\"cancel card\"], True), \"wipe phone\": ([\"move files\"], True)}\n\ndef start(db, case):                                  # the same request twice: one case\n    with db:\n        for step in STEPS:\n            db.execute(\"INSERT OR IGNORE INTO step VALUES (?, ?, 'waiting')\", (case, step))\n\ndef run(db, case, systems):                           # call it again after any crash\n    while True:\n        state = dict(db.execute(\"SELECT name, state FROM step WHERE case_id = ?\", (case,)))\n        ready = [s for s in state if state[s] != \"done\"\n                 and all(state[need] == \"done\" for need in STEPS[s][0])]\n        if not ready:\n            return state\n        for step in ready:                            # these could also run side by side\n            key, again = f\"{case}/{step}\", state[step] == \"started\"\n            with db:\n                db.execute(\"UPDATE step SET state = 'started' WHERE case_id = ? AND name = ?\",\n                           (case, step))              # written down BEFORE the call\n            if not (again and not STEPS[step][1] and systems.already_done(key)):\n                systems.call(step, key)               # not safe to repeat? then ask first\n            with db:\n                db.execute(\"UPDATE step SET state = 'done' WHERE case_id = ? AND name = ?\",\n                           (case, step))",
   note: "Tested in Python 3.14 with SQLite: I let the program die at each of the 12 points before and after a call. After a new start, every step was done, in the right order, and the card was cancelled once."
  },
  {
   title: "The two decisions",
   head: [
    "Decision",
    "One way",
    "The other way",
    "My choice"
   ],
   rows: [
    [
     "When a step fails for good",
     "Undo the steps before it",
     "Stop, and let a person decide",
     "Undo for an order. For a leaver, go on and call a person: a blocked sign-in stays blocked"
    ],
    [
     "Who leads",
     "One service has the list and calls the others",
     "Each system reacts to the event of the one before",
     "One service. I can see where each case is"
    ]
   ]
  }
 ],
 deep: [
  "**The name for it is saga:** a row of small transactions, each with a step that undoes it. After the point of no return you only go forward, and those steps must be safe to repeat [[azure_saga]].",
  "**Three kinds of systems.** It takes a key: send the same key again. It has a way to ask: ask, then decide. It has neither: after an unclear answer a person looks.",
  "Ready-made tools such as Temporal or AWS Step Functions store the steps for you. Say that you'd use one, and then explain what it does."
 ],
 breaks: [
  "**The call times out.** Was the card cancelled or not? The step says \"started\". Ask the card system before you try again.",
  "**The webhook never comes.** Give each open step a limit. After that, ask the system yourself.",
  "**One system is down for a day.** Only its step waits, with longer and longer breaks. The others go on.",
  "**Undoing fails too.** Then the case gets the state \"needs a person\", and somebody hears about it.",
  "**Two workers take the same case.** Then a call goes out twice. So one update gives the case to one worker for some minutes. If that worker dies, the time runs out and another one takes over."
 ],
 checks: [
  "You call eight systems inside one web request.",
  "\"I retry everything three times.\" The second try cancels a card that's already gone, or pays twice.",
  "You write \"done\" and forget to write \"started\". After a crash nobody knows if the call went out."
 ],
 q: "Somebody leaves the company. One call must close their access in eight systems. Design it so that it can stop and go on.",
 a: "I ask what must come first, which calls can't be repeated, and what can be undone.\n\nThe call only creates a case and answers with its number. The same request twice gives the same case. In the database I have one row for each step, with its state: waiting, started or done. Each step knows which ones it waits for. So the sign-in is blocked first, and then chat, files and card can run side by side.\n\nA worker writes \"started\" before it calls a system, and \"done\" after. If my server dies in between, the next worker sees \"started\". If the system takes a key, I simply send the same call again. If a repeat would do harm, I first ask that system whether it already happened. If it can't tell me, a person looks.\n\nSome systems answer later with a webhook. Then the step stays open, and after a time limit I ask them myself.\n\nIf a step fails for good, I don't undo the rest here, because a blocked sign-in should stay blocked. For an order I'd undo the steps before it. A page shows for each case what is done and what waits.",
 short: "Say somebody leaves, and eight systems must close their access. The request creates a case, and each step gets a row: waiting, started or done. A step knows which ones it waits for, so the sign-in is blocked first and others run side by side. I write \"started\" before a call and \"done\" after it. After a crash I repeat only what is safe. For the card, I first ask if it's already cancelled.",
 points: [
  "**Answer at once.** Create the case, return its number, work later.",
  "**One row for each step.** Write \"started\" before the call and \"done\" after it.",
  "**Order.** Each step knows what it waits for. The rest runs side by side.",
  "**Safe to repeat?** Same key, or ask first, or a person.",
  "**Undo or go on.** Decide it for each process, and do what can't be undone last."
 ],
 basis: "know",
 next: [
  {
   q: "Design a refund process with the same idea.",
   a: "The steps are: check the rule, get a yes from a person if the amount is high, send the money, change the books, tell the customer. The refund has one row with a unique order line, so nobody gets paid twice. The money step uses the ID of the refund as its key at the payment company. If the answer is unclear, I ask for the state of that key and don't start a new refund. The email comes last, because it can't be undone."
  },
  {
   q: "Millions of people look at the state of their refund every day. How do you build that?",
   a: "They read a lot, and the state changes rarely. The process writes each change to a small copy: person, state, date. The page reads only that copy, never the system that does the work. The IRS shows three states and updates them once a day, usually at night [[irs_status8]]. So a page may be stored for hours. I show the time of the last update, and I send a message on a change, so people don't look ten times."
  },
  {
   q: "Why not one transaction over all systems?",
   a: "Because they don't share a database, and most of them only have an API. A lock over eight systems would also last as long as the slowest one, and if one is down, nothing works. So each system does its own small transaction, and I keep the list. The price is that for some minutes the person is blocked in chat but still has a card. I choose the order so that this gap does the least harm."
  },
  {
   q: "How do you add a ninth system next month?",
   a: "A step is a row in a list: a name, what it waits for, whether it's safe to repeat, and a small adapter that calls the system. I add one row and one adapter. A case keeps the version of the list it started with, so old cases don't change in the middle. I test the adapter against a pretend system that times out, answers twice, and says no."
  }
 ],
 terms: [
  "webhook",
  "idempotency-key",
  "step-functions"
 ],
 s: "v8_leave v8_refund v8_tax azure_saga irs_status8"
},
{
 id: "auction",
 group: "backend",
 imp: "less",
 title: "An auction: many bids in the last second, and one winner",
 why: "Two reports of developers. One asks for the tables, fast APIs, changed bids and an almost live list of the bids [[v8_auction1]]. The other wants a small program where the highest bid that nobody else made wins [[v8_auction2]].",
 what: "Most auctions are quiet for a week and very busy in the last minute. Then hundreds of people change the same row. Each bid must be checked against the newest price, and the end must be the same moment for everybody. The server's clock decides, not the phone's.",
 table: {
  head: [
   "Ask first",
   "They say",
   "So you build"
  ],
  rows: [
   [
    "Which kind of auction?",
    "\"Open, the highest wins\"",
    "The price goes up in one row"
   ],
   [
    "What about the last second?",
    "\"No surprise endings\"",
    "After a late bid, two more minutes for all"
   ],
   [
    "Can a bid be taken back?",
    "\"No, only made higher\"",
    "Bids are only added, never changed"
   ],
   [
    "How many bids at the peak?",
    "\"100 a second on one item\"",
    "One row in the database can still do it"
   ]
  ]
 },
 more: [
  {
   title: "The drawing, and the numbers",
   code: "App --bid 52.00, key--> API --> one transaction: change the price, save the bid\n                                    |\n                                    +--> event --> everybody who watches\n\nauction   id, seller, price, leader, step, ends_at, state\nbid       id, request_key (unique), auction_id, person, amount, at\n\nEvery 5 s: end the auctions whose time is over --> winner, payment, email\n\n20,000 auctions a day x 15 bids = 300,000 bids, only 3 to 4 a second.\nThe problem is one row: at 5 ms for each bid, it takes 200 bids a second."
  },
  {
   title: "The hard part: one statement decides",
   code: "-- One bid. All rules stand in one statement. Money in cents, time in seconds.\nUPDATE auction\nSET price = :bid, leader = :me,\n    ends_at = max(ends_at, :now + 120)        -- a late bid gives everybody 2 more minutes\nWHERE id = :auction\n  AND :now < ends_at\n  AND :bid >= price + step\n  AND leader <> :me;\n-- 1 row: save the bid in the same transaction. 0 rows: too low, too late, or already leading.\nINSERT INTO bid (request_key, auction_id, person, amount, at)\nVALUES (:key, :auction, :me, :bid, :now);",
   note: "Tested in SQLite 3.51: 30 people bid 50.00 at the same moment, and one won. With 200 random bids at once, the accepted ones only went up. In PostgreSQL, write `greatest` for `max`. `leader` starts at 0 and not empty, because `<>` is never true for an empty value."
  },
  {
   title: "The two decisions",
   head: [
    "Decision",
    "One way",
    "The other way",
    "My choice"
   ],
   rows: [
    [
     "Where the bids are decided",
     "In the row of the auction, one after the other",
     "In a queue for each auction, with one reader",
     "The row. A queue only for a few very hot items"
    ],
    [
     "The end",
     "Fixed. Whoever is last wins",
     "A late bid makes it longer",
     "Longer. Prices are fairer, and there's less load in one second"
    ]
   ]
  },
  {
   title: "The program from the coding round: the highest bid that's alone",
   code: "def highest_unique(bids):                     # {person: amount}\n    how_often = Counter(bids.values())\n    alone = [(amount, person) for person, amount in bids.items() if how_often[amount] == 1]\n    return max(alone, default=None)           # None: nobody has an amount of their own",
   note: "Tested: with bids of 42, 42, 35, 35 and 28, the 28 wins, because it's the only one that's alone. A second bid of the same person replaces the first one, because the name is the key."
  }
 ],
 deep: [
  "**Automatic bids.** People enter their highest price, and the system bids for them in small steps, as on eBay [[ebay_auto]]. Store the highest price in secret. When a second person comes, the new price is the second highest limit plus one step, at most the highest limit."
 ],
 breaks: [
  "**A phone sends the bid twice.** The key is unique, so the second one gives back the first answer.",
  "**The job that ends auctions is late.** No harm: the statement checks the time, so late bids are refused anyway.",
  "**The live price doesn't arrive.** Somebody bids on an old price. Refuse it, and send the new price with the answer.",
  "**The winner doesn't pay.** Ask for a card before the first bid. After two days, offer the item to the next one."
 ],
 checks: [
  "You read the price, compare in the program, and then write. Two bids both see the old price.",
  "You use the time of the phone.",
  "You store only the highest bid. Then nobody can explain later who won and why."
 ],
 q: "Design an auction platform. Hundreds of people bid on the same item in the last seconds.",
 a: "First I ask which kind it is, what happens at the end, and whether bids can be changed. Let's say it's open, the highest wins, and a bid can only go up.\n\nI have two tables. The auction has the price, the leader and the end time. The bids are the history, and they're only added.\n\nA bid is one update. It changes the price only if the auction is still open and the bid is at least one step higher. The bid is saved in the same transaction. If two people press at the same moment, the database does one after the other, and the second one gets a no and the new price. The time comes from the server.\n\nAfter a bid in the last two minutes, everybody gets two more minutes to answer. So nobody wins only by being fast.\n\nPeople who watch get each new price over an open connection, at most a few times a second. If the price on their screen is old, the update refuses the bid, so nothing goes wrong.\n\nA job ends the auctions whose time is over and starts the payment. If one item gets more bids than a row can take, I put its bids into a queue with one reader.",
 short: "Two tables: the auction with price, leader and end time, and the bids as history. A bid is one update. It works only if the auction is open and the bid is at least one step higher. So the database takes bids one by one, and there's one winner. The server's clock decides. A bid in the last two minutes makes the auction longer. Watchers get the new price live.",
 points: [
  "**One statement.** Open, high enough, not already leading: then change the price.",
  "**Bids are only added.** They explain later who won.",
  "**The server's clock.** And a late bid makes it longer.",
  "**Live price.** It may be old, because the update decides.",
  "**One hot row.** About 200 bids a second. After that, a queue for this item."
 ],
 basis: "know",
 next: [
  {
   q: "Somebody wants to change a bid. How do you store that?",
   a: "I never change a bid that others have seen, because they've reacted to it. Making it higher is simply a new bid. If the rules allow taking one back, I add a row that cancels it, with the reason. Then the price is worked out again from the bids that are left, in one transaction. All of this stays visible in the history, so support can explain it."
  },
  {
   q: "How do you show the bids almost live to 10,000 people?",
   a: "They open a connection to a few servers that only do this. After each accepted bid, one event goes to all of these servers, and each one tells its own viewers. If there are fifty bids in a second, I send the newest price only a few times a second. When someone connects again after a break, the app loads the price once in the normal way."
  },
  {
   q: "How do automatic bids work when two people have a limit?",
   a: "Ana's limit is 80 and the price is 50. Ben enters 70. I don't play all the small steps. I compute the end: Ana leads, and the price is Ben's limit plus one step, so 71. If Ben enters 90, he leads at 81. If both have the same limit, the earlier one leads at that price. It's one transaction on the row of the auction, with both limits kept secret."
  },
  {
   q: "A seller bids on their own item to push the price. What do you do?",
   a: "The simple case is a rule: a seller can't bid on their own item. For a second account I look at signals after the auction: the same card, address or device, or an account that bids only on one seller and never wins. That gives points, and a person looks at the highest ones. I keep all bids with their time, so there's something to look at."
  }
 ],
 terms: [
  "race-condition",
  "transaction",
  "idempotency-key"
 ],
 s: "v8_auction1 v8_auction2 ebay_auto"
},
{
 id: "risk",
 group: "backend",
 imp: "less",
 title: "Stop risky payments: allow, ask for proof, or block",
 why: "Two reports of developers. One asks for a risk engine. The other has a special case: people book now and pay later, and a service outside sends lists of stolen cards [[v8_cards]].",
 what: "Before each payment you have a moment to decide: let it through, ask for one more proof, or stop it. Fraud costs money, and a blocked good customer costs money too. And for a booking that's paid in May, the card can become bad in March.",
 table: {
  head: [
   "Ask first",
   "They say",
   "So you build"
  ],
  rows: [
   [
    "How long may the check take?",
    "\"100 milliseconds\"",
    "Only data that's ready in memory"
   ],
   [
    "What if the check is down?",
    "\"Small amounts must go on\"",
    "A rule for that, decided before"
   ],
   [
    "When is the money taken?",
    "\"At check-in\"",
    "Check at booking, and again until then"
   ],
   [
    "Who looks at unclear cases?",
    "\"A team of four\"",
    "At most 200 cases a day for them"
   ]
  ]
 },
 more: [
  {
   title: "The drawing, and the numbers",
   code: "Payment --> CHECK (100 ms)  1. lists: stolen card, blocked account\n               |            2. counters: tries for each card, address, account\n               |            3. score from rules, later also from a model\n               v\n       allow / ask for proof / block  --> save: answer, score, reasons, version\n\nLISTS   outside service --> new stolen card --> save it\n                                 --> who has an open booking with this card?\n                                 --> hold it, and ask for another card\nLEARN   weeks later: the customer's bank says \"fraud\" --> mark the old decision\n\n50 payments a second. If 1 of 100 goes to a person: 43,000 a day. Too many!\nFour people x 50 cases a day = 200. So the line must be much higher."
  },
  {
   title: "The check in small",
   code: "class Check:\n    def __init__(self, bad_cards):\n        self.bad, self.tries = set(bad_cards), defaultdict(deque)\n    def count(self, key, now, seconds):           # tries in the last n seconds, with this one\n        q = self.tries[key]\n        q.append(now)\n        while q[0] <= now - seconds:\n            q.popleft()\n        return len(q)\n    def decide(self, p, now):\n        from_ip = self.count((\"ip\", p[\"ip\"]), now, 600)\n        tries = self.count((\"card\", p[\"card\"]), now, 3600)\n        if p[\"card\"] in self.bad:\n            return \"block\", [\"card is on the list\"]\n        points = []                               # every point has a reason\n        if from_ip > 10: points.append((60, f\"{from_ip} tries from one address in 10 minutes\"))\n        if tries > 5:  points.append((40, f\"card tried {tries} times in an hour\"))\n        if p[\"cents\"] > 100_000: points.append((25, \"more than 1,000.00\"))\n        if p[\"account_days\"] < 1: points.append((20, \"account is new today\"))\n        if p[\"card_country\"] != p[\"ip_country\"]: points.append((15, \"countries differ\"))\n        score = sum(n for n, _ in points)\n        action = \"block\" if score >= 80 else \"ask for proof\" if score >= 40 else \"allow\"\n        return action, [why for _, why in points]",
   note: "Tested in Python 3.14: a normal payment goes through, a listed card is blocked, and the twelfth card from one address in ten minutes must give proof. If the account is new today, it is blocked. The points are examples. Real ones come from your own old payments."
  },
  {
   title: "The two decisions",
   head: [
    "Decision",
    "One way",
    "The other way",
    "My choice"
   ],
   rows: [
    [
     "Rules or a model",
     "Rules: ready today, and everybody understands them",
     "A model: finds patterns, needs marked examples",
     "Rules first. The model gives one more number, and hard rules stay"
    ],
    [
     "When the check doesn't answer",
     "Let the payment through",
     "Stop it",
     "By amount: small ones go through and are checked later, large ones wait"
    ]
   ]
  }
 ],
 deep: [
  "**A real product.** Stripe Radar gives a score from 0 to 99. By default, 65 and more is elevated and 75 and more is high [[radar_score]]. Its rules can allow, block, send to a person, or ask for 3D Secure, where the customer proves to the bank who they are [[radar_rules]].",
  "**Card testing.** Somebody tries many stolen card numbers with small payments to see which ones work [[stripe_test8]]. So count failed tries too, and count new cards for each address.",
  "**Never store the card number.** The payment company gives you a token and a fingerprint that is the same for the same card number [[stripe_card8]]. Your lists and counters use that."
 ],
 breaks: [
  "**A rule blocks good customers.** Run a new rule silently for a week: it decides, and nobody acts on it. Then compare.",
  "**The list of stolen cards comes late.** The check at booking can't help. That's why each new entry also searches the open bookings.",
  "**You learn only from what you let through.** Blocked payments never show if they were good. Let a tiny part through, with small amounts.",
  "**The counters are lost.** Then everybody looks new. Fill them again from the last hour of payments."
 ],
 checks: [
  "You only talk about a model. Ask first what data is marked as fraud today.",
  "You block without saving the reason. Then support can't help a customer.",
  "You check once, at booking, though the money comes weeks later."
 ],
 q: "Design a check that blocks risky payments. Customers book now and pay weeks later.",
 a: "I ask how long the check may take, what happens if it's down, and who looks at unclear cases.\n\nThe check runs in three steps. First the lists, such as stolen cards. Then counters: how many tries came with this card, this account or this address in the last minutes. Then a score from a few rules, each with points and a reason. The answer is allow, ask for proof, or block. Asking for proof means the customer confirms with their bank, so a good customer can still pay.\n\nAll of that must be ready in memory, because I have about a hundred milliseconds. I save each decision with its reasons, so support can explain it.\n\nPaying later is the special part. A card can be fine today and on the list next month. So when a new stolen card comes in, I look for open bookings with that card, hold them and ask for another card. A second check runs some days before the payment.\n\nA new rule first runs without any effect, and I compare what it would have done. I watch two numbers together: the money lost to fraud, and the good customers I stopped.",
 short: "The check has three steps: lists of stolen cards, counters for tries, and a score from rules with reasons. The answer is allow, ask for proof, or block. Everything it needs is in memory, because it has about 100 milliseconds. For a booking that's paid later, one check isn't enough. When a new stolen card is reported, I search the open bookings with that card. I watch lost money and blocked good customers together.",
 points: [
  "**Three answers.** Allow, ask for proof, or block.",
  "**Lists, counters, score.** The cheap steps come first.",
  "**Look back.** A newly reported card is checked against open bookings.",
  "**Save the reasons.** For support, and to learn from later.",
  "**Two numbers.** Money lost to fraud, and good customers stopped."
 ],
 basis: "know",
 next: [
  {
   q: "How do you count the tries of the last ten minutes over many servers?",
   a: "The counters are in one shared store in memory, such as Redis. For each card and minute there's one counter that ends by itself after an hour, and I add up the last ten. That's not exact to the second, and it doesn't have to be. The first counter also needs a limit: many people in one office share an address, so an address alone never blocks."
  },
  {
   q: "How does the system find the bookings for a stolen card?",
   a: "The card itself isn't stored, only its fingerprint, and each open booking has it with an index. A new entry on the list becomes an event. A worker finds the open bookings with that fingerprint, sets them on hold and writes to the customer. The key is card and booking, so the same list twice does nothing new. The customer gets time to give another card, because the report can be wrong."
  },
  {
   q: "When would you add a model?",
   a: "When I have some thousand payments that turned out to be fraud, and rules start to block too many good ones. The model gives a number from 0 to 1, and it's one input next to the rules. I test it on newer payments than the ones it learned from. Fraud is rare, so I don't look at accuracy. I ask how much fraud it finds when I stop one in a thousand payments."
  },
  {
   q: "The bank asks why you refused a customer. What do you show?",
   a: "The saved decision: the time, the answer, the points with their reasons, and the version of the rules. I also have the values that the check saw, because the counters are different today. If a model was part of it, I show which inputs mattered most. And I offer a way out: another card, or a person who looks at the case."
  }
 ],
 terms: [
  "authorization",
  "ml-precision",
  "ml-recall"
 ],
 s: "v8_cards radar_score radar_rules stripe_test8 stripe_card8"
},
{
 id: "pos",
 group: "backend",
 imp: "less",
 title: "A point of sale: sell, pay, count the stock, also without internet",
 why: "One report of an integration engineer. The words can mean a counter in a shop or a checkout on a website, so ask first. A counter has a line of people, a card reader, a network that fails, and money that must be right in the evening.",
 what: "A tablet at the counter sells things. The shop can't stop when the internet does. So the tablet saves each sale itself and sends it later. The card reader talks to the payment company, and your system never sees the card number.",
 table: {
  head: [
   "Ask first",
   "They say",
   "So you build"
  ],
  rows: [
   [
    "A counter, or a checkout on a website?",
    "\"Counters in shops\"",
    "A tablet and a card reader"
   ],
   [
    "How many shops and sales?",
    "\"300 shops, 500 sales a day each\"",
    "A small system: 150,000 rows a day"
   ],
   [
    "What if the internet is down?",
    "\"We must go on selling\"",
    "Sales are saved on the tablet first"
   ],
   [
    "Do online orders use the same stock?",
    "\"Yes\"",
    "Every change of stock is a row"
   ],
   [
    "Who changes prices?",
    "\"Head office, overnight\"",
    "A price list with a number"
   ]
  ]
 },
 more: [
  {
   title: "The drawing, and the numbers",
   code: "SHOP    Tablet: products and prices, open sales, sales not sent yet\n          |          \\\n          |           Card reader ----> Payment company\nCLOUD   API --> sale, sale_line, payment, stock_move\n          |        --> every evening: my payments against their list\n          +<-- price list 18, changed products\n\nsale        id (made on the tablet), shop, till, at, total, price_list\npayment     id, sale_id, kind: cash or card, cents, provider_id, state\nstock_move  shop, item, pieces (+ or -), sale_id or delivery_id\n\n150,000 sales a day are 2 a second. At noon maybe 10."
  },
  {
   title: "The hard part: the same sale arrives twice",
   code: "-- The tablet made the sale's ID. The cloud may get the same sale twice.\nINSERT INTO sale (id, shop, at, total_cents, price_list) VALUES (:id, :shop, :at, :total, :list)\nON CONFLICT (id) DO NOTHING;\n-- 1 row: new, so save the lines and move the stock in the same transaction.\n-- 0 rows: I have it already. Answer \"saved\" and change nothing.\nINSERT INTO stock_move (shop, item, sale_id, pieces) VALUES (:shop, :item, :id, -:pieces);\n\n-- What is on the shelf: the sum of all moves. It may go below zero.\nSELECT sum(pieces) FROM stock_move WHERE shop = :shop AND item = :item;",
   note: "Tested in SQLite 3.51: I sent the same sale three times. One sale is saved, and the stock went down once."
  },
  {
   title: "The two decisions",
   head: [
    "Decision",
    "One way",
    "The other way",
    "My choice"
   ],
   rows: [
    [
     "Without internet",
     "Only cash",
     "Card too: the reader keeps the payment, and the bank answers later",
     "Card up to a small amount, because the bank can still say no"
    ],
    [
     "The stock",
     "One number that goes up and down",
     "A row for each change, added up",
     "Rows. They can come late or twice, and they explain a difference"
    ]
   ]
  }
 ],
 deep: [
  "**Card payments without internet.** The reader or the tablet stores the payment safely and sends it when the connection is back [[qb3_offline]]. Until then you don't know if it was accepted. Put a limit on each sale and on the sum for a shop.",
  "**Card numbers.** They go from the reader to the payment company. Whoever stores or sends card data must follow the PCI rules [[v8_pci]], so keep them out of your system."
 ],
 breaks: [
  "**The payment is made, and the tablet dies.** The sale was saved as \"paying\" before the card was read. After a restart the tablet asks the payment company with the ID of the sale.",
  "**Two tills sell the last cake.** Without internet that happens. The stock goes to minus one, and somebody corrects it. A shop doesn't refuse a customer who has the thing in the hand.",
  "**A price changes at noon.** Each sale has the number of its price list, so a refund uses the old price.",
  "**The sums don't match in the evening.** Compare payment by payment. Most differences are refunds, tips or sales that a tablet hasn't sent."
 ],
 checks: [
  "The tablet asks the server for each price.",
  "You design for a million sales a second. It's ten.",
  "A refund deletes the sale. It must be a new row with a minus."
 ],
 q: "How would you design an online point of sale?",
 a: "First I ask if it's a counter in a shop or a checkout on a website. Let's say a chain of 300 shops. I also ask what happens without internet, and whether the web shop uses the same stock.\n\nThe tablet at the counter has its own copy of the products and prices. Each sale gets an ID on the tablet and is saved there first. Then it's sent to the cloud. If the internet is down, sales wait and go out later. The cloud may get one twice, but the ID is the key, so it's saved once.\n\nCards go through a reader that talks to the payment company. My system never sees the number. I send the ID of the sale with the payment, so a second try doesn't charge twice. Without internet, some readers store a payment and send it later. The bank can still refuse it, so I allow that only for small amounts.\n\nThe stock is a list of changes: minus two from a sale, plus fifty from a delivery. The sum is what should be on the shelf.\n\nEvery evening I compare my payments with the list of the payment company, one by one. Three hundred shops are about ten sales a second at noon, so one database is enough.",
 short: "The tablet at the counter has its own copy of products and prices, so it can sell without internet. Each sale gets its ID there and is sent when the network is back. The ID is the key, so a sale counts once. The card reader talks to the payment company, and I never see card numbers. Stock is a list of changes, not one number. Every evening I compare my payments with theirs.",
 points: [
  "**The tablet first.** Save the sale there, then send it.",
  "**One ID.** Made on the tablet, used for the sale and the payment.",
  "**No card numbers.** The reader talks to the payment company.",
  "**Stock as changes.** They can come late or twice, and explain a difference.",
  "**Every evening.** Compare the payments one by one."
 ],
 basis: "know",
 next: [
  {
   q: "How do you connect it to the web shop, so that nobody sells the last piece twice?",
   a: "I can't fully prevent it, because a shop may be offline, and the piece is in somebody's hand. So the web shop doesn't offer the last two pieces of a shop. An online order reserves a piece with a row of its own, and a person in the shop puts it aside. If it's gone, the customer hears that within an hour and can choose another shop."
  },
  {
   q: "How does a refund work?",
   a: "The customer shows the receipt, and I find the sale by its ID. A refund is a new sale with a minus, linked to the old one, with the price of that day. The money goes back to the same card through the payment company, with the ID of the refund as the key. The rule \"not more than was paid\" is checked in the cloud. So without internet, a refund by card waits."
  },
  {
   q: "How do you bring a new version to 300 shops?",
   a: "Slowly. One shop first, for a week that has a Saturday in it. Then ten, then the rest in groups. The new version gets installed after closing time, and the old one stays on the tablet, so a shop can go back by itself. The API has to understand the old and the new version for some weeks. I watch failed payments and unsent sales for each version."
  },
  {
   q: "What if it's a checkout on a website and not a counter?",
   a: "Then the browser sends only the items, and the server works out the price, because a customer can change what the browser sends. The server saves an order first and starts a payment with the order's ID as the key [[stripe_idem]]. The payment company shows the card fields. The order counts as paid when their message comes to my server, not when the customer sees the thank-you page. Last pieces are held for some minutes."
  }
 ],
 terms: [
  "idempotency-key",
  "authorization"
 ],
 s: "qb3_offline stripe_idem v8_pci"
},
{
 id: "appplatform",
 group: "backend",
 imp: "less",
 title: "A platform that runs other people's apps and grows with the load",
 why: "One report of a platform engineer asks for it: users upload their app, and it scales by itself. It's what Heroku or Cloud Run do. The follow-ups are about strange code on your machines, and about how fast it grows.",
 what: "Somebody gives you code. You build it, start it, give it an address, and start more copies when more people come. The code isn't yours, so it may be broken, greedy or bad. Your design must keep it away from the other apps.",
 table: {
  head: [
   "Ask first",
   "They say",
   "So you build"
  ],
  rows: [
   [
    "What do users upload?",
    "\"Their source code\"",
    "A build step that makes an image"
   ],
   [
    "Who are the users?",
    "\"Anybody with a card\"",
    "A strong wall around each app"
   ],
   [
    "May an unused app sleep?",
    "\"Free ones, yes\"",
    "Down to zero, and a slow first call"
   ],
   [
    "Do apps store files?",
    "\"In a database\"",
    "Copies without data of their own"
   ]
  ]
 },
 more: [
  {
   title: "The drawing, and the numbers",
   code: "UPLOAD  code --> build in a closed room --> image --> store of images\nWANTED  table app: image 41, copies 1 to 20, memory, settings\nLOOP    compare what is wanted with what runs --> start or stop copies\nTRAFFIC shop.example.app --> router --> a copy that says \"I'm ready\"\nSCALE   every 15 s: requests in progress for each copy --> new number\n\n2,000 apps x 256 MB = 512 GB if all of them always run.\nIf 9 of 10 sleep: about 51 GB. That's why sleeping matters."
  },
  {
   title: "The hard part: how many copies? Fast up, slow down",
   code: "def wanted(copies, load, target, least=1, most=50):     # load and target for each copy\n    if copies and abs(load / target - 1) <= 0.1:        # close enough: change nothing\n        return copies\n    return max(least, min(most, math.ceil(copies * load / target)))\n\nclass Scaler:\n    def __init__(self, target, calm=300):\n        self.target, self.calm, self.seen = target, calm, deque()\n    def step(self, now, copies, load):                  # every 15 seconds\n        want = wanted(copies, load, self.target)\n        self.seen.append((now, want))\n        while self.seen[0][0] <= now - self.calm:\n            self.seen.popleft()\n        if want >= copies:\n            return want                                 # up: at once\n        return min(copies, max(w for _, w in self.seen))   # down: the highest of 5 minutes",
   note: "Tested in Python 3.14. The load goes from 100 to 1,000 requests at once: 20 copies in the next step. When it falls again, the number stays for five minutes. It's the formula of Kubernetes, with its 10% of tolerance and its five minutes [[hpa8]]. Kubernetes also limits how fast it goes up."
  },
  {
   title: "The two decisions",
   head: [
    "Decision",
    "One way",
    "The other way",
    "My choice"
   ],
   rows: [
    [
     "The wall between apps",
     "Containers. Light, but all share one kernel",
     "A small virtual machine, or a kernel for each one",
     "For strangers' code the stronger wall. Containers inside one company"
    ],
    [
     "What to scale by",
     "CPU",
     "Requests in progress for each copy",
     "Requests. An app that waits for a database is full with little CPU"
    ]
   ]
  }
 ],
 deep: [
  "**Parts you can buy.** Buildpacks make an image from source code, without a Dockerfile [[buildpacks8]]. Knative scales by requests and can go down to zero [[knative8]]. Say what you'd take and what you'd write.",
  "**The wall.** gVisor gives each container a kernel of its own that runs as a normal program [[gvisor8]]. Firecracker starts a small virtual machine in under 125 milliseconds with less than 5 MiB extra [[firecracker8]].",
  "**Limits.** A container has none by default and can take all of the machine [[docker_limit8]]. In Kubernetes, pods may talk to each other until a network policy says no [[k8s_netpol8]]."
 ],
 breaks: [
  "**A new version doesn't start.** Send traffic only to copies that say they're ready. The old version runs until then, so a bad upload hurts nobody.",
  "**An app wakes up slowly.** The router holds the first request until a copy is ready. Paid apps keep one copy awake.",
  "**One app eats a machine.** Limits for memory and CPU for each copy. At the limit, only that copy stops.",
  "**A machine dies.** The loop sees that three copies are missing and starts them somewhere else. So never put both copies of an app on one machine."
 ],
 checks: [
  "You start with Kubernetes and never say what the user does.",
  "You run strangers' code in normal containers next to your own database.",
  "You scale up and down with the same speed. Then the number jumps all day."
 ],
 q: "Design a platform where users upload their app, and it scales with the load by itself.",
 a: "I ask what they upload, who they are, and whether an unused app may sleep. Let's say source code from strangers.\n\nThe upload goes to a build step. It runs in a closed place without access to my network, and it makes an image. The image gets a number and goes into a store.\n\nThen I keep a table with what should run: this image, one to twenty copies, this much memory. A loop compares it with what really runs, and starts or stops copies. So if a machine dies, the loop repairs it without a special case.\n\nA router knows the address of each app and sends requests only to copies that say they're ready. It also counts the requests in progress. Every fifteen seconds, another loop works out how many copies I need. It goes up at once, and down only after five quiet minutes. Free apps can go down to zero, and then the first request waits for a start.\n\nThe code isn't mine, so each copy runs in a small virtual machine or with a kernel of its own. It has limits for memory and CPU, and it can't talk to other apps.\n\nA new version gets traffic only when it's ready. The old one stays for a quick way back.",
 short: "Three parts. A build step makes an image from the code. A table says what should run, and a loop compares that with what runs and starts or stops copies. A router sends requests to copies that are ready and counts them. That count gives the number of copies: up at once, down after five quiet minutes. The code comes from strangers, so each copy gets a strong wall and limits.",
 points: [
  "**Build.** Code becomes an image with a number, in a closed place.",
  "**Wanted and real.** A loop compares the two and repairs the difference.",
  "**Router.** Only copies that are ready get requests.",
  "**Scale.** By requests in progress: up at once, down slowly.",
  "**The wall.** A small virtual machine or own kernel, limits, no network to others."
 ],
 basis: "know",
 next: [
  {
   q: "What does the user see when a build fails?",
   a: "The log of the build, live, and the old version goes on running. That's most of the product for them. I'd also check a few things before the build: is there a start command, and does the app listen on the port that I give it? A clear message for the five most common mistakes saves more support than any other feature."
  },
  {
   q: "How do you bill for it?",
   a: "Each copy writes an event when it starts and when it stops, with its size. A job adds up seconds times memory for each app and hour. The events have IDs, so a double one counts once. A machine that dies sends no stop event, so the loop closes those copies with the last time they were seen. Users set a limit for a month, and at that limit the app sleeps."
  },
  {
   q: "Where do passwords for the app's database go?",
   a: "Not into the image and not into the log. The user stores them as settings, and I keep them encrypted with a key for each customer. A copy gets them only when it starts. When a setting changes, new copies start with it and the old ones end. People can replace a value, but the page never shows it again."
  },
  {
   q: "The load doubles in ten seconds. Is your loop fast enough?",
   a: "Not by itself. The loop looks every 15 seconds, and a new copy needs time to start. So I keep some room: the target is 70% of what a copy can do. The router holds requests in a short line for each app. And I keep some empty machines ready, because a new machine takes minutes. If a customer knows about a big day, they set the lowest number of copies higher before."
  }
 ],
 terms: [
  "hypervisor",
  "linux-namespace",
  "cgroup"
 ],
 s: "hpa8 knative8 buildpacks8 gvisor8 firecracker8 docker_limit8 k8s_netpol8"
},
{
 id: "livetext",
 group: "ai",
 imp: "less",
 title: "Speech to text while people are still talking",
 why: "One report of a senior AI engineer: a finished program waits for the whole recording, and you change it so that it works with sound as it arrives. The follow-ups were several speakers at the same time, and speed [[v8_speech]].",
 what: "The model wants a complete recording. You have sound that arrives in small pieces. So you run the model again and again on the newest seconds. The last words change from run to run, so you show them in gray, and you fix a word when two runs agree.",
 table: {
  head: [
   "Ask first",
   "They say",
   "So you build"
  ],
  rows: [
   [
    "How late may the text be?",
    "\"Two seconds\"",
    "A run each second"
   ],
   [
    "May words change on the screen?",
    "\"The newest ones\"",
    "Two kinds of text: fixed and not yet"
   ],
   [
    "How many people at once?",
    "\"200 calls\"",
    "One buffer for each call, one shared GPU"
   ],
   [
    "Who is speaking?",
    "\"Each has a microphone\"",
    "One stream for each person, no guessing"
   ]
  ]
 },
 more: [
  {
   title: "The drawing, and the numbers",
   code: "Microphone --pieces of 0.1 s, WebSocket--> buffer for this speaker\n                                              |  1 second of new sound?\n                                              v\n                       speech model on the last 15 seconds at most\n                                              |\n                        same words as in the last run? --> fixed: save, send\n                        the rest                       --> gray: send, may change\n\n16,000 samples x 2 bytes = 32 KB a second for each speaker.\n200 speakers x 1 run a second x up to 15 s = 3,000 s of sound for each second.",
   note: "The last line is the problem. One GPU must do 3,000 times real time, or you run less often, on less sound, or skip silence."
  },
  {
   title: "The hard part: which words are safe?",
   code: "RATE = 32_000                                     # bytes a second: 16,000 samples of 2 bytes\n\nclass LiveText:\n    def __init__(self, recognize, every=1.0, keep=15.0):\n        self.recognize, self.every, self.keep = recognize, every, keep\n        self.audio, self.fresh, self.offset = bytearray(), 0, 0.0\n        self.last, self.fixed_until = [], 0.0\n    def feed(self, chunk, end=False):             # gives (fixed words, words that may change)\n        self.audio += chunk\n        self.fresh += len(chunk)\n        if self.fresh < self.every * RATE and not end:\n            return [], None                       # not enough new sound yet\n        self.fresh = 0\n        words = [(w, self.offset + t) for w, t in self.recognize(bytes(self.audio))]\n        words = [(w, t) for w, t in words if t > self.fixed_until + 0.05]\n        same = 0                                  # how many words did the last run also give?\n        while same < min(len(words), len(self.last)) and words[same][0] == self.last[same][0]:\n            same += 1\n        fixed = words if end else words[:same]\n        self.last = words[len(fixed):]\n        if fixed:\n            self.fixed_until = fixed[-1][1]\n        if len(self.audio) > self.keep * RATE:    # drop sound whose words are fixed\n            cut = int((self.fixed_until - self.offset) * RATE / 2) * 2\n            del self.audio[:cut]\n            self.offset += cut / RATE\n        return [w for w, _ in fixed], [w for w, _ in self.last]",
   note: "Tested in Python 3.14 with a fake recognizer that always hears the last, cut word wrong. For four sizes of pieces, the fixed text was right to the last word. With a run each second, a word was fixed about 1.6 seconds after it was spoken, and the buffer stayed at 16 seconds."
  },
  {
   title: "The two decisions",
   head: [
    "Decision",
    "One way",
    "The other way",
    "My choice"
   ],
   rows: [
    [
     "How to cut",
     "Fixed pieces of 5 seconds, one after the other",
     "One growing buffer that runs again",
     "The buffer. Fixed pieces cut words in half"
    ],
    [
     "The model",
     "One that's made for whole files, run often",
     "One that's made for live sound",
     "In the interview the given one. For a product I'd compare both"
    ]
   ]
  }
 ],
 deep: [
  "**Why it waits.** Whisper's `transcribe()` reads the entire file and then moves over it with a window of 30 seconds [[whisper8]].",
  "**The rule with two runs** is called local agreement. A research group used it with Whisper and measured a delay of 3.3 seconds [[wstream8]]. Its code page says that it's becoming outdated and names a newer project, so look for the current one before you build [[wstream_gh8]]."
 ],
 breaks: [
  "**The model is slower than the talk.** The buffer grows, and each run takes longer. When one run is late, skip the next one and take all new sound together.",
  "**Silence.** Speech models can make up words when nobody talks. Look for speech first, and don't run without it.",
  "**The connection breaks.** Number the pieces. The app keeps the last 30 seconds and sends what the server doesn't have.",
  "**A word is fixed and wrong.** Names, mostly. Give the model a list of names, and run the whole recording once more at the end."
 ],
 checks: [
  "You cut the sound every second and join the texts. Half of the words are cut.",
  "The buffer never gets shorter.",
  "The model runs inside the loop that receives sound, so pieces get lost."
 ],
 q: "This speech-to-text program waits for the whole recording. Make it work while people are still talking.",
 a: "First I read the program and find the place where it waits. Then I ask how late the text may be and whether words may still change.\n\nThe sound arrives in small pieces, for example a tenth of a second. I put them into a buffer. When there's one second of new sound, I run the model on the whole buffer. So it always hears the words before, and that makes it better.\n\nThe last word is often cut, so the newest words can be wrong. I compare each run with the one before. Words at the front that are the same in both are fixed. I send them, and they never change again. The rest I show in gray.\n\nThe buffer can't grow forever. When it's longer than fifteen seconds, I drop the sound of the words that are fixed.\n\nReceiving and recognizing are two separate tasks. If the model is slow, no sound gets lost, and the next run takes everything that's new.\n\nFor several people I keep one buffer for each, and the GPU takes their runs together. At the end I run what is left and fix the last words. I'd test it by comparing with the text of the old program.",
 short: "The sound goes into a buffer in small pieces. Each second I run the model on the whole buffer, so it hears the words before. Words that are the same in two runs are fixed and sent. The newest ones stay gray, because they can change. When the buffer gets long, I drop the sound of the fixed words. Each speaker has a buffer, and receiving never waits for the model.",
 points: [
  "**A buffer.** Run the model on the last seconds again and again.",
  "**Two runs agree.** Then a word is fixed. The rest is gray.",
  "**Cut the buffer.** Drop the sound of words that are fixed.",
  "**Two tasks.** Receiving never waits for the model.",
  "**Test.** Compare with the text of the whole recording."
 ],
 basis: "know",
 next: [
  {
   q: "How do you support several people who speak at the same time?",
   a: "If each has a microphone, I keep one stream and one buffer for each person. Then I always know who said what, and two voices at once are no problem. The runs of all speakers go to the GPU together, as one batch. If there's only one microphone in the room, I need a step that tells voices apart, and that's harder and makes mistakes. So I'd ask for separate tracks first."
  },
  {
   q: "How do you make it faster?",
   a: "I measure first: waiting for new sound, waiting for the GPU, or the model itself. Then I skip silence, because that saves the most in a normal talk. I drop fixed sound earlier, so each run is shorter. I group the speakers into batches. A smaller model is the next step, and I check how many more words it gets wrong. Running twice a second helps only if the GPU has time left."
  },
  {
   q: "How do you know that it's still correct?",
   a: "I take twenty recordings with a correct text. I play them into the new program in real speed and count wrong, missing and extra words, and the same for the old program. The live version may be a little worse, but not much. I also measure how late each word was fixed. And I test with pieces of odd sizes and with a break in the middle, because errors sit at the borders."
  }
 ],
 terms: [],
 s: "v8_speech whisper8 wstream8 wstream_gh8"
},
{
 id: "labeling",
 group: "ai",
 imp: "less",
 title: "Labels by small functions: from raw data to a training set",
 why: "One report of an AI researcher job asks for it: users bring data, and the server runs labeling functions over it to make a data set for training [[v8_labels]]. It's a batch system that runs code of users, with one idea from machine learning.",
 what: "Labeling by hand is slow. So experts write small rules, such as \"a text with a link is spam\". Each rule may say yes, no, or \"I don't know\". Many weak rules together give a good label. The system runs them over millions of rows and combines the votes.",
 table: {
  head: [
   "Ask first",
   "They say",
   "So you build"
  ],
  rows: [
   [
    "How much data?",
    "\"2 million texts\"",
    "Pieces of 10,000 rows, on several workers"
   ],
   [
    "Who writes the functions?",
    "\"Our customers, in Python\"",
    "A closed box without network"
   ],
   [
    "How often do they change?",
    "\"Many times a day\"",
    "Try on 1,000 rows, and run only what's new"
   ],
   [
    "Is there a correct answer for some rows?",
    "\"500 by hand\"",
    "A test set that no function author sees"
   ]
  ]
 },
 more: [
  {
   title: "The drawing, and the numbers",
   code: "Upload --> object storage --> data set, version 3 (never changed)\nFunction \"has_link\", version 5 --> try on 1,000 rows, answer in seconds\nRun --> queue: (data 3, function 5, rows 0 to 9,999) ... 200 pieces\n          --> workers, each in a closed box --> votes as files\nCombine --> label, how sure, which functions voted --> training set, version 9\n\n2 million rows x 20 functions = 40 million calls.\nAt 0.1 ms each: 67 minutes on one core, about 8 minutes on eight.\nOne changed function: only 2 million calls, not 40."
  },
  {
   title: "The hard part: combine votes, also when a function is broken",
   code: "SPAM, OK, SKIP = 1, 0, None                       # a function may also say: I don't know\n\ndef has_link(row):    return SPAM if \"http\" in row[\"text\"] else SKIP\ndef is_short(row):    return OK if len(row[\"text\"].split()) < 4 else SKIP\ndef says_free(row):   return SPAM if \"free\" in row[\"text\"].lower() else SKIP\n\ndef label(row, functions, weights):\n    votes, errors = defaultdict(float), []\n    for f in functions:\n        try:\n            vote = f(row)\n        except Exception as e:                    # one broken function must not stop the job\n            errors.append((f.__name__, repr(e)))\n            continue\n        if vote is not SKIP:\n            votes[vote] += weights.get(f.__name__, 1.0)\n    if not votes:\n        return None, 0.0, errors                  # nobody knows: leave this row out\n    best = max(votes, key=votes.get)\n    share = votes[best] / sum(votes.values())\n    return (best if share > 0.5 else None), share, errors      # a tie is no label",
   note: "Tested in Python 3.14: a text with a link gets \"spam\", two equal votes give no label, and a function that crashes is written down while the others go on. A function that never ends needs a time limit for the whole process."
  },
  {
   title: "The two decisions",
   head: [
    "Decision",
    "One way",
    "The other way",
    "My choice"
   ],
   rows: [
    [
     "How to combine",
     "The majority. Simple to explain",
     "Learn how good each function is, and weigh the votes",
     "The majority as a base. The learned weights if they win on the 500 rows"
    ],
    [
     "Where the code runs",
     "On our workers, in a closed box",
     "On the customer's machines",
     "Our box. Theirs when the data may not leave"
    ]
   ]
  }
 ],
 deep: [
  "**The idea has a name:** weak supervision. The library Snorkel has a model that learns how reliable each function is without correct answers, and uses that to weigh the votes [[snorkel_lm8]].",
  "**What the author needs to see** for each function: how many rows it votes on, how often it disagrees with others [[snorkel_an8]], and how often it's right on the rows labeled by hand."
 ],
 breaks: [
  "**Two functions are nearly the same.** Then one idea votes twice. Show how often each pair agrees.",
  "**A function crashes on one row.** Write it down and go on. If it fails on more than 1% of the rows, stop it.",
  "**Rows without any vote.** Leave them out, and show the author examples. That's where the next function is needed.",
  "**A worker dies.** Its piece goes back to the queue. The result file has a fixed name, so a second run replaces it."
 ],
 checks: [
  "You train and test on the same labels made by functions.",
  "Users' code runs next to your keys and the data of other customers.",
  "Nobody can say which version of data and functions made a training set."
 ],
 q: "Users bring data, and your server runs labeling functions over it to make a training set. Design it.",
 a: "I ask how much data there is, who writes the functions, and whether some rows have a correct label.\n\nThe data goes to object storage and never changes. A new upload is a new version. A function gets a version too. So for each training set I can say what it was made from.\n\nPeople change functions all day, so the first path must be quick: try it on a thousand rows and see the result in seconds. How many rows does it label, where does it disagree, and how often is it right on the rows labeled by hand?\n\nThe full run is a batch job. I cut the data into pieces of ten thousand rows, and workers take them from a queue. I store the votes of each function by themselves. So when one function changes, only that one runs again.\n\nThe code is from users, so it runs in a closed box: no network, a limit for memory and for time.\n\nThen I combine the votes. The start is the majority, and a tie gives no label. A better way learns how reliable each function is. I choose by the rows labeled by hand, and the authors never see those.",
 short: "Data and functions both have versions, so I can say how each training set was made. A new function first runs on a thousand rows, and the author sees the result in seconds. The full run is cut into pieces for workers. The code comes from users, so it runs in a closed box with limits. I store the votes and combine them. A tie gives no label. Rows labeled by hand are my test.",
 points: [
  "**Versions.** Data, functions and training sets, so every result can be explained.",
  "**Quick try.** A thousand rows in seconds, before the full run.",
  "**Pieces and a queue.** Only a changed function runs again.",
  "**A closed box.** No network, and limits for time and memory.",
  "**Combine.** Majority or learned weights, checked on rows labeled by hand."
 ],
 basis: "know",
 next: [
  {
   q: "Can a language model be one of the functions?",
   a: "Yes, it's just one more vote. But it's slow and costs money for each row, so I don't run it on everything. I'd use it where the cheap functions disagree or say nothing. I store the prompt and the model as the version. And I check it on the rows labeled by hand like any other function, because it can be wrong and sound sure."
  },
  {
   q: "How do you know that the training set is good?",
   a: "I look at three things. On the rows labeled by hand, how many labels are right, for each class. How many rows got a label at all, and which kinds are missing. And then the real test: I train a small model on it and measure that model on the hand labels. If a new version of the functions makes that number worse, I don't publish the set."
  },
  {
   q: "A customer uploads 500 GB. What changes?",
   a: "The files go straight to storage in parts, not through my API. The pieces are made by size, and workers read only their own part of a file. I start more workers when the queue is long, with a limit for each customer, so one of them can't take all. I move the code to the data, in the same region, because 500 GB is slow and expensive to move."
  }
 ],
 terms: [
  "class-imbalance",
  "sandbox"
 ],
 s: "v8_labels snorkel_lm8 snorkel_an8"
}
  ]);
})();

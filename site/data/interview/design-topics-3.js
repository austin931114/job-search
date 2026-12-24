// Solution design interview guide, part 3c: building blocks, and AI systems.
(function () {
  var G = window.INTERVIEW.design;
  G.topics = G.topics.concat([
    {
      id: "queue",
      group: "blocks",
      imp: "more",
      title: "Queues: let the sender finish before the receiver starts",
      why: "It rests on grading, not on counts. Only 6% of the 269 postings name webhooks, message queues or events, and words such as reliable are in 17% [[postings]]. But Qualtrics tells candidates to \"anticipate various production failure scenarios\", and its example of a choice to explain is a queue instead of an API [[qualtrics]]. It is the usual answer to \"what if their system is down?\"",
      what: "A queue is a waiting line between two systems. The sender drops off a message and moves on. A worker takes it when it can. A slow or broken receiver then means a longer line, and not lost work.",
      terms: ["message-queue", "visibility-timeout", "dlq", "poison-message", "queue-backlog", "claim-check"],
      table: {
        head: ["What you see", "Queue?", "Why"],
        rows: [
          ["Nobody waits for the result", "Yes", "\"Saved, on its way\" is a true answer"],
          ["The other side is slow, or down at times", "Yes", "Work waits and goes through later"],
          ["Work comes in bursts", "Yes", "You size the workers for a bit more than the average, not for the peak"],
          ["A person waits on the screen", "No", "Call directly, with a short timeout"],
          ["Three teams need the same events", "A topic with one queue for each team", "Each team gets its own copy [[sns]]"],
          ["Someone needs a replay of last month", "A stream, such as Kafka", "Events stay as long as you set. The default is 7 days [[kafka_cfg]]"]
        ]
      },
      more: [
        "Most queues deliver at least once. A message can arrive twice, so the worker must be able to do the same job twice without harm."
      ],
      ex: {
        label: "Worked scenario: Monday at nine",
        code: "A payroll product gets 90,000 time sheets on Monday, 9:00 to 9:30.\nThat is 50 a second. Checking one takes 0.3 seconds.\n\nWITHOUT A QUEUE  15 checks at the same time. The database slows down,\n                 and uploads start to fail.\n\nWITH A QUEUE     Upload page --> save file --> message --> \"received\"\n                 8 workers check 27 a second.\n                 The line grows to 42,000 and is empty by about 9:56.\n\nASK              Is 9:56 good enough? If payroll runs at noon, yes.\n                 If managers fix errors at 9:15, add workers for one hour.\n\nFAIRNESS         One company with 20,000 sheets must not block one with 12.\n                 Take the companies in turn.",
        note: "Sum: 8 / 0.3 = 26.7 a second. (50 - 26.7) x 1,800 seconds = about 42,000 waiting. 42,000 / 26.7 = about 26 minutes."
      },
      breaks: [
        "**A worker dies in the middle of a job.** The message is not lost. In Amazon SQS it was only hidden, and after a set time it comes back. Other queues give it to another worker as soon as the connection is gone.",
        "**One message fails every time.** After about five tries it moves to a dead-letter queue, and someone gets an alert. The rest go on.",
        "**Every message fails, because the other side is down.** Then five tries are used up in minutes. Pause the workers and test the other side once a minute.",
        "**The line keeps growing.** Find out first: is more coming in, or are you slower? More workers do not help if the limit is the other system.",
        "**Too short a hiding time.** Two workers do the same job at once. Set it longer than the slowest normal job."
      ],
      checks: [
        "A queue in front of something a person is waiting for.",
        "\"The queue makes sure that everything is handled exactly once.\"",
        "A dead-letter queue that nobody looks at.",
        "Watching only the number of messages. 10,000 can be ten seconds of work or ten hours."
      ],
      next: [
        { q: "What do you watch?", a: "The age of the oldest message, because it says how far behind we are. On a standard queue, Amazon SQS leaves out messages that came back three times or more, so I also count failed tries and the dead-letter queue." },
        { q: "The oldest message is two hours old. What now?", a: "I check whether the workers run, and whether they fail. If they fail, more workers only fail faster, so I fix that first. If they work but are too few, I add workers, and I check that the system they call can take the extra load." },
        { q: "One bad message fails again and again. Now?", a: "After a few tries it should go to the dead-letter queue, so the rest can pass. I read it, fix the cause, and send it back. If the queue has no such limit yet, that is the first thing I add [[sqs_dlq]]." },
        { q: "What if the order matters?", a: "Usually it matters per customer, not for everything. I group by customer ID, so one stuck message holds up only that customer. If I move it to a dead-letter queue, the order for that customer is broken, so I decide that with the business." },
        { q: "Why not Kafka?", a: "One team reads these messages once. A simple queue is less to run. If a second team needs the same events, each team gets its own queue. I look at a stream when someone has to read old events again." }
      ],
      q: "Why would you put a queue here?",
      a: "Because nobody is waiting for this result, and the system behind it is slow in the morning. The sender drops off a message and is done. A worker takes it when it can. If the other side is down for an hour, the workers pause and test it once a minute. So we get a longer line, and no order is lost. The price is that work is not instant any more. The sender hears about a problem later, on a status page or by email. Two rules come with it. Most queues can deliver a message twice, so the worker has to handle a repeat without harm. And a single message that keeps failing while the others go through needs a place to go. After about five tries it moves to a dead-letter queue, with an alert. I watch the age of the oldest message, because it tells me how far behind we are. If a person needed the answer on the screen, I would not use a queue. I would call directly, with a short timeout.",
      short: "Because nobody waits for this result, and the system behind it is slow in the morning. The sender drops off a message and is done, and a worker takes it when it can, so an outage means a longer line, not lost orders. The price is that work is not instant. If a person needed the answer on the screen, I would call directly, with a short timeout.",
      points: ["**Nobody waits.** The sender drops off a message and is done, and a worker takes it when it can.", "**Nothing lost.** If the other side is down, the workers pause and the line just gets longer.", "**Make repeats harmless.** Most queues can deliver a message twice, so the worker must handle a repeat without harm.", "**Dead-letter queue.** After about five tries, a message that keeps failing moves aside, with an alert.", "**Watch the oldest message.** Its age tells me how far behind we are."],
      basis: "sample",
      deep: [
        "**Amazon SQS in numbers.** Keeps a message for 4 days by default and 14 at most, up to 1 MiB each [[sqs_msg]]. Hides a message for 30 seconds by default and 12 hours at most [[sqs_vis]]. A standard queue can deliver twice and out of order [[sqs_std]].",
        "**First in, first out.** An SQS FIFO queue keeps the order within a group [[sqs_order]] and ignores a second send of the same message for 5 minutes [[sqs_fifo]]. A worker can still get a message twice. By default it allows 300 calls a second for each action, or 3,000 messages in batches of ten. A high throughput mode allows far more [[sqs_msg]].",
        "**How long to catch up.** Backlog / (work rate - arrival rate). An hour down at 50 a second leaves 180,000 messages. At 80 a second, with 50 still arriving, it takes 100 minutes. To clear an hour within the next hour, you need twice the capacity [[bl_backlog]].",
        "**New first?** After an outage, fresh messages may matter more than old ones. Amazon describes moving the old backlog aside [[bl_backlog]].",
        "**A trap with dead letters.** On an SQS standard queue, a message keeps its first send time when it moves to the dead-letter queue, and it expires by that time. The age metric of the dead-letter queue starts again at the move, so the message looks younger than it is. Give that queue a longer life, or the message is gone before anyone looks [[sqs_dlq]].",
        "**Order in Kafka.** Events with the same key go to the same partition and are read in the order they were written [[kafka]]."
      ],
      s: "sqs_std sqs_vis bl_backlog",
      own: "one place at work where a waiting line helped, or would have helped.",
      see: "web#t-sqs web#t-sns web#t-lam-async"
    },
    {
      id: "idempotency",
      group: "blocks",
      imp: "more",
      title: "Idempotency: twice has the same effect as once",
      why: "It rests on grading. Idempotency is in one of the 269 postings by name [[postings]]. But two of our 16 exercises are built on the situation, and Cassi asks in its scoring table: \"Is a re-run safe?\" [[accounts cassi]] One prep site lists a payments design with retries and safe repeats for forward deployed engineers [[qlist_fde]]. Gusto's posting names \"idempotency, and failure modes, not just happy-path builds\" [[gusto]].",
      what: "An action is idempotent when doing it again changes nothing. Setting an address is. Adding ten dollars is not. You need it, because a lost reply forces you to send again.",
      terms: ["idempotent", "idempotency-key", "at-least-once", "transaction"],
      table: {
        head: ["Way", "Example", "Use it when"],
        rows: [
          ["Set, do not add", "\"Status is shipped\", not \"one more shipment\"", "You control the data model. Send a version along, so that a late repeat can't bring back an old value"],
          ["Update-or-insert on a stable ID", "One row for each `order_id`", "Syncs and loads"],
          ["Remember what you did", "A table of event IDs, saved in the same transaction as the change", "The change is in your own database, such as a booking"],
          ["Send a key along", "The other system remembers the key", "The action happens in another system, such as a charge"]
        ]
      },
      ex: {
        label: "Worked scenario: charged twice",
        code: "A gym chain renews 14,000 memberships on the 1st. The job stops at 9,000.\nSomeone starts it again. 9,000 members are charged twice.\n\nCAUSE   The job charged first and wrote \"paid\" only at the very end.\n\nFIX     key = member + month, for example  m-20417-2026-12\n\n        1  save \"charging m-20417-2026-12\"   (one row per key, unique)\n        2  charge, and send the same key to the payment provider\n        3  save \"paid\"\n\n        A second run finds the row and goes on at 9,001.\n        Stopped between 1 and 3? The same day, send the same charge again\n        with the same key. Later, look up the payment first: Stripe, for\n        example, may forget a key after 24 hours.\n\n        Card declined? The next planned try is a new action, so it gets a\n        new key: m-20417-2026-12-try2. The old key gives the old answer.\n\nTODAY   Refund, and write to the 9,000 before they write to you.",
        note: "The key comes from the business action. A key made from the time is new on every try, so it protects nothing."
      },
      breaks: [
        "**You check first, then insert.** Two workers can both check at the same moment. Let a unique key in the database decide.",
        "**You save the ID, then crash before the work.** The job is skipped for good. If the work is a change in your own database, save both in one transaction. If it is a call to another system, save \"started\", send the same key with the call, and save \"done\" after it.",
        "**The action is an email.** You can't take it back. Decide which is worse, two emails or none, and say it.",
        "**You answer a repeat with an error.** Then the sender tries again. Answer with the first result."
      ],
      checks: [
        "\"The queue removes the repeats.\" Only for a few minutes, if at all.",
        "\"That will not happen.\" It will: every timeout is a possible repeat.",
        "A new random key on each try."
      ],
      next: [
        { q: "The payment call timed out. Do you send it again?", a: "Yes, with the same key. If the first one worked, I get that result. If not, this one does the work. A timeout means \"unknown\", not \"failed\"." },
        { q: "How long do you keep the keys?", a: "Longer than anyone can still send the old request. If a sender can replay for 30 days, more than 30." },
        { q: "In version 1 of its API, Stripe removes a key after 24 hours, and your job retries for a week. Now?", a: "Then their key can't protect the late tries, because after that Stripe treats the request as new [[stripe_idem]]. So before a late retry I ask the provider whether a payment for our order number already exists, and I keep our own record of keys for as long as we retry." },
        { q: "Can you guarantee exactly once?", a: "Not the delivery between two systems. I can guarantee that the effect happens once: deliver at least once, and make repeats harmless." }
      ],
      q: "What does it mean that an operation is safe to repeat, and why does it matter?",
      a: "It means that doing it twice leaves things the same as doing it once. Setting an address is safe to repeat. Adding ten dollars is not. It matters because networks fail in the middle. I send a charge, the answer never comes, and I can't tell whether it worked. The only way forward is to send it again. So for everything that creates or charges, I attach a key that belongs to the business action, such as the order number. The receiver saves the key together with the result. If the same key comes again, it returns the first result and does nothing new. For data loads it is even simpler: I update or insert on a stable ID, or I replace one whole day at a time. That one habit lets me retry a call, replay a queue, or start last night's job again without fear. People often hit this without knowing the word, when a customer is charged twice.",
      short: "It means doing it twice leaves things the same as doing it once: setting an address is safe to repeat, adding ten dollars is not. It matters because networks fail in the middle, and when a charge gets no answer, the only way forward is to send it again. So I attach a key from the business action, such as the order number, and the receiver returns the first result for a repeat.",
      points: ["**Definition.** Twice leaves things the same as once: setting an address, not adding ten dollars.", "**Why it matters.** When the answer is lost, you can't tell if it worked, so you send again.", "**A business key.** Attach a key such as the order number, and the receiver returns the first result.", "**Loads.** Update or insert on a stable ID, or replace one whole day at a time.", "**The payoff.** Retry a call, replay a queue, or rerun last night's job without fear."],
      basis: "sample",
      deep: [
        "**In SQL.** `INSERT INTO processed (event_id) VALUES ('evt_123') ON CONFLICT DO NOTHING`. If no row was added, stop. A change in your own database goes into the same transaction. A charge at another company can't, so it needs its own key.",
        "**Stripe's rules.** In version 1 of its API, the first result for each key is saved, also a 500, and returned for repeats. A key can have up to 255 characters and may be removed after 24 hours. The same key with other values gives an error [[stripe_idem]]. After a 500, look up what happened before you send again [[stripe_low]].",
        "**Which methods.** GET, PUT and DELETE are defined as idempotent. POST is not [[rfc9110]].",
        "**Amazon's advice.** The caller sends the request ID, the ID is saved in the same step as the change, and a late repeat gets an equivalent answer and not an error [[bl_idem]].",
        "**Pass the key on.** If your worker calls a second system, send the same key along. Otherwise you are safe and they are not."
      ],
      s: "cassi gusto bl_idem stripe_idem",
      own: "a job of yours that ran twice, and what kept it safe.",
      see: "web#t-web-methods"
    },
    {
      id: "retries",
      group: "blocks",
      imp: "more",
      title: "Retries: what, how long, and when to stop",
      why: "It rests on grading. Diagrid gives extra credit for \"failure scenarios and recovery\" [[diagrid]], and Qualtrics wants common failures addressed in the design [[qualtrics]]. One blog account of an OpenAI interview names retry patterns as a question [[cand_openai]]. In the postings the words are rare: 2 of 269 [[postings]].",
      what: "Try again only what may work next time, wait longer after each try, and stop. Then put the work somewhere safe, and tell someone.",
      terms: ["exponential-backoff", "retry-after", "circuit-breaker", "poison-message"],
      table: {
        head: ["You get", "It usually means", "You do"],
        rows: [
          ["Timeout, dropped connection", "Unknown. It may have worked", "Try again, if it is safe to repeat"],
          ["429", "Too many requests", "Wait as told, then try again"],
          ["500, 502, 503, 504", "Their side has a problem. The action may still have worked", "Try again with longer waits, if it is safe to repeat"],
          ["400, 422", "Your request is wrong", "Stop. Fix the data"],
          ["401", "The sign-in ran out", "Get a new token once, then try again"],
          ["403, 404", "Not allowed, or not there", "Read the error code, then stop and tell someone. Some APIs also send 403 when a limit is used up [[gh_limits]]"],
          ["409", "It clashes with the current state", "Read the current state, then decide"]
        ]
      },
      more: [
        "The meanings come from the HTTP standards [[rfc9110 rfc6585]]. The last column is our advice."
      ],
      ex: {
        label: "Worked scenario: forty minutes without an answer",
        code: "A furniture shop checks each address with a partner during checkout.\nOn a Saturday the partner does not answer for 40 minutes. 6 orders a minute.\n\nBEFORE   Each checkout waits 30 seconds and tries 5 times.\n         Pages hang. Customers leave.\n\nASK      Does the order need a checked address in this second?\n         No. It needs one before the truck leaves on Monday.\n\nAFTER    1 try, 2 seconds. If it fails: accept the order, mark the\n         address \"to be checked\", put the check on a queue.\n         5 failures in a row: skip the call for a minute (circuit breaker).\n\nRESULT   240 orders wait. They are checked within minutes after the outage.\n         The few bad addresses go to a person, who has until Monday.",
        note: "The question in the middle saves the design. The best retry is often to not need the answer now."
      },
      breaks: [
        "**Every layer tries again.** Three layers with three tries each turn one request into 27 calls. Retry in one place only.",
        "**All clients come back in the same second.** Add a random part to the wait.",
        "**A long outage.** Waits of 1, 2, 4, 8, 16, 32 and 60 seconds give up after about two minutes. For an hour you need a queue that keeps the work.",
        "**You retry a daily limit.** Waiting a minute does not help when the day's calls are gone. Pause until it resets."
      ],
      checks: [
        "Trying again after a 400.",
        "Waiting one second, forever.",
        "Trying a charge again without a key.",
        "\"We log the error.\" Nobody reads a log until a customer calls."
      ],
      next: [
        { q: "How long is the timeout?", a: "A little longer than the slowest normal answer. I measure first. If 99 of 100 answers come within 800 milliseconds, I start with 2 seconds." },
        { q: "The timeout fires. Did the call fail?", a: "Not for sure. It may have worked on their side, and only the answer got lost. So I try again only calls that are safe to repeat, or that I send with an idempotency key." },
        { q: "Then how do you space the tries?", a: "Each wait about twice the one before, with some randomness added, so a thousand clients that failed together do not all come back in the same second. And a cap on the total time, after which the work goes to a person or a later run [[bl_retries]]." },
        { q: "The user is waiting. How many tries?", a: "One more at most, and fast. Then I save the request, say \"we are on it\", and finish it in the background." },
        { q: "What is a circuit breaker?", a: "After several failures I stop calling for a while, so the other side can recover. Then a few test calls. If they work, back to normal." }
      ],
      q: "Their API fails now and then. How do you handle it?",
      a: "First I sort the failures. A timeout, a 429 or a 503 may work next time, so I try again. A 400 will fail the same way again, so I stop and report it. With a 403 I read the error code first. It usually means not allowed, but some systems also send it when a limit is used up. I wait longer after each try and add a random part, so that a thousand clients do not come back together. If the answer says how long to wait, I follow that. I set a limit, for example five tries or one hour. After that the work goes to a dead-letter queue, where a person can look at it and start it again. All this is only safe if the action can be repeated, so I check that first. And I try again in one place only, because if every layer does it, a small problem becomes a flood. If their side stays down, I stop calling for a minute at a time, and the user sees something honest, such as \"saved, we will send it shortly\".",
      short: "First I sort the failures: a timeout, a 429 or a 503 may work next time, so I retry, but a 400 will fail again, so I stop. I wait longer after each try, with a random part, up to a limit such as five tries or one hour. Then the work goes to a dead-letter queue for a person. I retry only actions that are safe to repeat, and in one place only.",
      points: ["**Sort the failures.** Try again after a timeout, 429 or 503, and stop on a 400.", "**Wait longer each time.** Add a random part, and follow the wait time the answer gives.", "**A limit.** For example five tries or one hour, then a dead-letter queue where a person can restart it.", "**One place only.** Retry only actions that are safe to repeat, in one layer, or a small problem becomes a flood.", "**Stop calling.** If their side stays down, pause a minute at a time and tell the user honestly."],
      basis: "sample",
      deep: [
        "**The wait.** Double the longest wait after each try, for example 1, 2, 4, 8 seconds, up to a limit such as 60. Then wait a random time between zero and that number. This is exponential backoff with jitter.",
        "**Retries multiply.** Amazon's example: five layers with three tries each can put 243 times the load on the last one [[bl_retries]].",
        "**A budget.** Google caps tries at 3 for each request, and retries at 10% of a client's traffic. In an overload, all requests together then grow to about 1.1 times the normal number, and not to 3 times [[sre_overload]].",
        "**Retries you did not add.** AWS Lambda tries a failed asynchronous call twice more by default [[lambda_async]]. Many client libraries retry too. Count them before you add your own.",
        "**Circuit breaker states.** Closed: calls go through. Open: calls fail at once. Half-open: a few test calls decide [[az_circuit]].",
        "**`Retry-After` has two forms.** A number of seconds, or a date [[rfc9110]]. Handle both."
      ],
      s: "bl_retries sre_overload rfc9110",
      own: "an outside service that failed on you, and what your code did.",
      see: "web#t-sdk-retry incident#t-res-protect"
    },
    {
      id: "ratelimits",
      group: "blocks",
      imp: "less",
      title: "Rate limits: treat them as a budget",
      why: "Celonis asks its architects for \"pagination, rate limits, and incremental (delta) loads\", and one account of an OpenAI interview names API limits [[celonis cand_openai]]. Only 2 of the 269 postings use the words, and none of the 56 reports and exercises behind this guide is about them [[postings accounts]]. The question bank of 2026-12-23 has one: an implementation engineer round at Tennr asked for a rate limiting system at a high level, in one report [[qb3_tennr]]. So one sentence is enough in most rounds: \"First I check how many calls they allow.\" If they ask you to build the limiter, the follow-up questions on where the bucket lives, and how Stripe runs its limiters, show how.",
      what: "An API lets you make only so many calls. Find out what the limit covers, do the sum out loud, send batches, ask only for changes, and slow down before you are told to.",
      terms: ["rate-limit", "token-bucket", "retry-after", "backpressure", "batch-call"],
      table: {
        head: ["Kind of limit", "Example", "What helps"],
        rows: [
          ["Per second", "110 requests in 10 seconds", "Batches, spreading the calls evenly"],
          ["Per day", "135,000 calls in 24 hours", "Ask only for changes, use webhooks"],
          ["At the same time", "25 long requests at once", "Fewer workers, shorter queries"],
          ["By size", "Tokens per minute for an AI model", "Shorter prompts, caching, a smaller model"]
        ]
      },
      ex: {
        label: "Worked scenario: how long does the first load take?",
        code: "240,000 contacts go into the customer's HubSpot.\n\nCalls      240,000 / 100 per batch         = 2,400 calls\nLimit      110 calls in 10 seconds         = 11 a second\nFull speed 2,400 / 11                      = under 4 minutes\nHalf speed (room for our own live updates) = about 7 minutes\n\nWHAT PEOPLE FORGET\n  Linking contacts to companies            = load the companies first, then\n                                             send the link in the same call\n  Rejected rows                            = 1 in 100 is 2,400 rows\n  Test first                               = 500 contacts, then check them\n\nPLAN  Tuesday evening. 500 first. Then the rest at half speed.",
        note: "The sum shows that speed is no problem here. So spend the time on the rejected rows."
      },
      breaks: [
        "**Ten workers each think the limit is theirs.** One shared counter, or one sender that makes all the calls.",
        "**You start to get 429s.** Follow the wait time, pause what is not urgent, then find the job that asks for the same records again and again.",
        "**Another tool of the customer stops working.** You used the shared daily limit. Take half at most, and alert at 80%.",
        "**The first load would take three days.** Ask for a higher limit for one weekend, use their bulk way in, or load the last 12 months first."
      ],
      checks: [
        "More workers to go faster, when the limit is the bottleneck.",
        "\"We will ask them to raise it\" as the only plan.",
        "Testing with 50 records and going live with 500,000."
      ],
      next: [
        { q: "How do ten workers share one limit?", a: "They ask one shared counter before each call. For most integrations I use a single sender instead. It is simpler, and the limit is the bottleneck anyway." },
        { q: "You set the limits now. How?", a: "One limit for each customer, and one for the whole service, so that it stays up. I return 429 with a wait time, publish the numbers, and let bulk loads run at night." },
        { q: "What is a token bucket?", a: "A bucket that refills at a steady rate. Each call takes one token. A full bucket allows a short burst. An empty one makes you wait." },
        { q: "You run ten servers. Where does the bucket live?", a: "In one shared store that all ten read, such as Redis, with one bucket for each customer. Taking a token and checking what is left happen in one step, so two servers can't both spend the last one. Stripe runs its limiters this way [[qb3_ratelim]]." },
        { q: "That shared store goes down. Do you block every call?", a: "Usually not. The limiter lets calls through and raises an alert, because a short time without limits hurts less than an outage. Stripe's limiters do the same, and each new limit first runs in a mode that only logs [[qb3_ratelim]]." }
      ],
      q: "Their API allows 100 requests in 10 seconds. How do you design for that?",
      a: "I treat the limit as a budget. First I find out what it covers: per second or per day, for our app or for the whole company, because other tools may share it. Then I compare it with what we need. Say we have to push 50,000 records and can send 100 in one call. That is 500 calls, and at 10 a second it takes under a minute. So batches solve it before any clever code. Next, all calls go through one place that keeps count, so that ten workers do not each think they have the full budget. If we still get a 429, we wait as long as they tell us, and then go on. Urgent updates go first, and big loads run at night. I also cut the waste: ask only for records that changed, and keep lists that rarely change. And I alert at 80% of the daily limit, so that nobody finds out from an outage.",
      short: "I treat the limit as a budget. First I find out what it covers, per second or per day, and whether other tools share it. Then the sum: say, 50,000 records at 100 per call is 500 calls, under a minute at 10 a second, so batches solve it. All calls go through one place that keeps count, a 429 means we wait as told, and I alert at 80% of the daily limit.",
      points: ["**What it covers.** Per second or per day, for our app or for the whole company.", "**Do the sum.** 50,000 records in batches of 100 is 500 calls: under a minute.", "**One counter.** All calls go through one place, so ten workers do not each spend the full budget.", "**Obey a 429.** Wait as long as they say, send urgent updates first, and run big loads at night.", "**Cut waste, alert early.** Ask only for changes, and alert at 80% of the daily limit."],
      basis: "sample",
      deep: [
        "**Real numbers.** HubSpot allows 110 requests in 10 seconds for marketplace apps [[hs_usage]]. Stripe allows 100 a second for a whole account in live mode, but 25 a second for most single endpoints [[stripe_rate]]. Salesforce counts per day and for all tools together [[sf_limits]].",
        "**A minute limit can act like a second limit.** Anthropic says that 60 requests a minute may be enforced as 1 a second (as of December 2026) [[claude_rl]]. Spread the calls.",
        "**Not every 429 is about speed.** As of December 2026, on the Claude API, reaching the monthly spending cap of your tier also returns 429, and trying again keeps failing. A lower limit that you set yourself returns 400 [[claude_rl]].",
        "**Ignoring the wait makes it worse.** Microsoft Graph keeps counting your calls while you are slowed down [[graph_throttle]].",
        "**Overnight AI work.** As of December 2026, Claude's batch service takes up to 100,000 requests at half price and usually finishes within an hour [[claude_batch]]. A big first load does not have to fight with your live users.",
        "**A limiter as a system, as Stripe runs it.** Four parts: a limit on requests per second for each user, a limit on requests in flight at the same time, and two load shedders that drop less important traffic first when the servers get busy. The token buckets live in Redis. New limits first run in a mode that only logs, each limit can be switched off, and when Redis fails, calls go through [[qb3_ratelim]]."
      ],
      s: "celonis hs_usage claude_rl",
      own: "an API limit you worked with, and how you stayed under it.",
      see: "web#t-apigw-throttle incident#t-res-quota"
    },
    {
      id: "cache",
      group: "blocks",
      imp: "less",
      title: "Caches: keep a copy, and decide how old it may be",
      why: "Caching is in under 1% of the 269 postings [[postings]]. Two candidates name it: one was asked about caching for an architect role at Google, and one blog account of an OpenAI interview lists it as a topic [[a_google9 cand_openai]].",
      what: "A cache keeps an answer close by, so you do not ask the slow source again. The hard question is not speed. It is how old an answer the business can live with.",
      terms: ["cache-aside", "ttl", "cache-key", "cdn"],
      table: {
        head: ["Data", "Cache it?", "For how long"],
        rows: [
          ["List of countries, branches, price lists", "Yes", "Hours. Delete the copy when it changes"],
          ["A lookup at a slow, limited partner", "Yes", "As long as the answer stays true, for example a day"],
          ["A sign-in token", "Yes", "Until just before it runs out"],
          ["Stock that someone promises to a customer", "Careful", "Seconds, or read the source"],
          ["Account balance, permissions", "No", "Unless a short delay is agreed"]
        ]
      },
      ex: {
        label: "Worked scenario: the slow partner lookup",
        code: "A shipping quote needs a tax zone. The partner takes 900 ms per call and\nallows 5,000 calls a day. 22,000 quotes a day, but only 1,800 zip codes.\nZones change once a quarter.\n\nNo cache          22,000 calls against a limit of 5,000. Used up by noon.\nAsk once a day    1,800 calls at most. Most quotes skip the 900 ms.\nPartner is down   Keep each zone for a month, so there is an old one to\n                  use. Mark the quote \"to be confirmed\".\n\nPRICE  A new zone shows up to one day late.\n       \"Is that all right? If not, I add a button that clears it.\"",
        note: "The cache is a good choice here because of two numbers: 22,000 questions, but only 1,800 different ones."
      },
      breaks: [
        "**A user changes the address and still sees the old one.** Delete the copy when you save. Read that user's own data from the source right after a change.",
        "**The cache is empty after a restart.** Every request goes to the source at once. Let one request for each item through, and let the others wait.",
        "**One customer sees another's page.** The key had no customer in it. Customer, user and language belong in the key.",
        "**The cache is down.** If it answered 90% of the requests, the source now gets ten times its load. Test that before the launch."
      ],
      checks: [
        "\"Add Redis\" before you know what is slow.",
        "No expiry time.",
        "The cache as the only copy of the data."
      ],
      next: [
        { q: "How do you know it helps?", a: "Two numbers before and after: the share of answers from the cache, and the load on the source." },
        { q: "And caching for an AI model?", a: "The provider can keep the fixed start of the prompt. So I put instructions and tools first and the question last." }
      ],
      q: "The page is slow. Would you add a cache?",
      a: "Maybe, but first I find out what is slow. If one database query takes two seconds because an index is missing, a cache only hides that. Say that the slow part is a partner's API with 900 milliseconds, and the same 1,800 questions come 22,000 times a day. Then yes. The page looks in the cache first. If the answer is not there, it asks the partner, saves the answer with an expiry time and shows it. The important question goes to the business: how old may this be? Tax zones change once a quarter, so a day is fine. An account balance would not be. When we know that something changed, we delete the copy right away. I also plan for a bad day: if the cache is empty, the page still works, only slower. Here the key is only the zip code, because the zone is the same for everyone. If an answer belongs to one customer, the customer goes into the key. If none of this fits, I leave the cache out. It is one more thing that can be wrong.",
      short: "Maybe, but first I find out what is slow: if a query lacks an index, a cache only hides that. If the slow part is a partner's API that gets the same questions all day, yes: the page looks in the cache first, and saves each new answer with an expiry time. The business decides how old an answer may be. And the page must still work, only slower, when the cache is empty.",
      points: ["**Find the slow part.** A missing index needs a fix, not a cache that hides it.", "**A good fit.** The same questions to a slow partner API, again and again.", "**How old is fine.** The business decides: a day is fine for tax zones, not for an account balance.", "**The bad day.** An empty cache makes the page slower, but it still works.", "**Safe keys.** If an answer belongs to one customer, the customer goes into the key."],
      basis: "sample",
      deep: [
        "**Cache-aside.** Look in the cache, then the source, then save. After a change, update the source first and then remove the copy [[az_aside]].",
        "**A miss costs more than no cache.** It takes three trips: ask the cache, read the source, write the cache [[ec_strategies]].",
        "**Two expiry times.** After the soft one you try to refresh. After the hard one you stop using the copy. If the source is down in between, you keep serving the old answer [[bl_cache]].",
        "**Keep \"not found\" too**, for a short time. Otherwise a missing record is looked up again and again [[bl_cache]].",
        "**Prompt caching at Claude (as of December 2026).** The fixed start of a prompt stays for 5 minutes, and each use renews it. Writing costs 1.25 times the normal input price. Reading costs a tenth or less. A one-hour version exists, and writing that costs twice the input price [[claude_cache]]."
      ],
      s: "bl_cache az_aside",
      own: "something slow that you made faster, with the time before and after.",
      see: "web#t-web-cache web#t-cache-app web#t-cf-cache"
    },
    {
      id: "batch",
      group: "blocks",
      imp: "less",
      title: "Batch or streaming: do you really need real time?",
      why: "\"Streaming\" is in 4% of the 269 postings and \"batch\" in under 1%. \"Real time\", when it is about data, is in 4% [[postings]]. So the question matters more than the theory. Always ask it: what would you do differently if this were an hour old?",
      what: "Choose by how soon someone acts on the data. Many wishes for \"real time\" are met by a small job every few minutes, and that is far easier to run.",
      terms: ["batch-vs-streaming", "stream-watermark", "exactly-once-semantics"],
      table: {
        head: ["Option", "Delay", "Good for", "Cost and effort"],
        rows: [
          ["Nightly job", "Up to a day", "Reports, billing, comparisons", "Lowest"],
          ["Small job every few minutes", "1 to 15 minutes", "Most \"real time\" dashboards", "Low"],
          ["One event at a time", "Seconds", "A text, an alert, a new record", "Medium"],
          ["Streaming engine", "Under a second to seconds", "Fraud, machines, running totals", "Highest, someone on call"]
        ]
      },
      ex: {
        label: "Worked scenario: the bus operator",
        code: "\"We want a real-time dashboard of our riders.\"\n\nWHO ACTS, AND HOW FAST?\n  Dispatchers add a bus when a line is full, within 20 minutes.\n  Planners change routes once a quarter.\n\nWHAT CAN THE SOURCE DO?\n  Buses upload every few minutes. About 8% come at night, by Wi-Fi.\n\nDESIGN\n  Dispatchers   every 5 minutes, ten busiest lines, marked \"so far\"\n  Planners      every night, everything, last 3 days built again\n\nWHY NOT STREAMING?\n  Nobody acts faster than 20 minutes, and the buses send every few minutes.\n  Seconds would cost more and change nothing.",
        note: "The source sets the limit. A file that comes once a day can't feed a live dashboard."
      },
      breaks: [
        "**Last night's job failed halfway.** It must be safe to run again. Replace the whole day in one step, or update-or-insert. A job that only adds rows doubles yesterday.",
        "**Data comes late.** Build the last three days again each night, and mark them as still open.",
        "**The job takes longer each month.** Read only what changed since the last run."
      ],
      checks: [
        "\"Streaming, because it is more modern.\"",
        "Saying yes to \"real time\" without asking what it means in minutes.",
        "Starting a job again without knowing whether it adds or replaces."
      ],
      next: [
        { q: "But the customer insists on real time.", a: "Then I show two prices. Every 15 minutes: live in three weeks. Within seconds: live in three months, with someone on call. Then they choose." },
        { q: "Can you start slow and get faster later?", a: "Yes. I build a job that reads only what is new. Then I can run it every hour, and later every five minutes, with the same code." },
        { q: "The dashboard shows the last five minutes, and each chart takes 20 seconds. What do you change?", a: "First I agree how fresh it must be, in minutes. Then I stop adding up raw rows each time someone opens the page: every few minutes a small job adds only the new rows to a summary table, and the charts read only that table. The levers on the warehouse side are in Query speed and warehouse cost." }
      ],
      q: "The customer says they need real time. What do you say?",
      a: "I ask one question: what happens in the minute after the number changes? If a person or a machine has to react within seconds, for example to stop a stolen card, then they need it, and we talk about events or streaming. But often the answer is: someone looks at it in the morning meeting. Then a nightly job is cheaper, simpler and easier to run again. In between is the most common case. Someone acts within half an hour, and a small job every five minutes is enough. I also ask what the source can do. If their system sends one file a day, no dashboard will be live. So I pick the slowest option that still meets the need, and I say what each step faster would cost. Usually I build a job that reads only what is new, because I can run it every hour today and every five minutes later, with the same code.",
      short: "I ask what happens in the minute after the number changes. If someone must react within seconds, such as stopping a stolen card, we talk about events or streaming. If someone acts within half an hour, a small job every five minutes is enough, and for the morning meeting a nightly job is cheaper and simpler. I pick the slowest option that still meets the need, and say what each step faster would cost.",
      points: ["**One question.** What happens in the minute after the number changes?", "**Seconds.** Stopping a stolen card needs events or streaming.", "**Minutes or a day.** A small job every five minutes, or a nightly job, is cheaper and simpler.", "**Check the source.** If their system sends one file a day, no dashboard will be live.", "**Slowest that works.** Pick it, say what each step faster costs, and read only what is new."],
      basis: "sample",
      deep: [
        "**Rules for a safe job.** Airflow's advice: the same result on every run, update-or-insert and not plain insert, and a fixed slice of data and not \"the latest\" [[airflow]].",
        "**What tools do by default.** Fivetran syncs every 6 hours unless you change it [[fivetran]]. Snowpipe usually loads a file within a minute, without a guarantee [[snowpipe]]. Its streaming version can show rows after 5 seconds at best [[snow_stream]].",
        "**Cost in hours.** A cluster that never stops runs 720 hours in a month. A 15-minute job every hour runs 180. A one-hour job each night runs 30.",
        "**Late events in streaming.** A watermark says how long to wait before a time window closes. Waiting longer is more complete and needs more memory."
      ],
      s: "airflow postings",
      own: "a pipeline you ran, how often, and why that was often enough.",
      see: "bi#t-speed design#t-cache"
    },
    {
      id: "basics",
      group: "blocks",
      imp: "more",
      title: "Quick questions: databases, storage, networks, servers",
      why: "It rests on architect roles. 9 of all 99 accounts name such questions, and most are for architects [[accounts]]. In the question bank of 2026-12-23, 8 of 417 rows are these basics: SQL or NoSQL, TCP and UDP, warehouses and lakes, JSON, object-oriented code and ACID, and a database against Hadoop, from screens at MongoDB, Databricks and others [[qb3_bank qb3_mongo qb3_dbx_prep]]. One prep guide says that Amazon has a round of its own for them, on networks, storage, databases, security and recovery [[amazonguide]]. A former AWS hiring manager calls the network and access basics fair game [[djinn]]. Tagged More important: each answer is short, but they come up often, and a blank costs a lot.",
      what: "Some rounds start with short questions about the basics. One or two sentences are enough: what it is, and when you would choose it.",
      terms: ["load-balancer", "cdn", "encryption-at-rest", "latency-and-throughput", "data-warehouse", "data-lake", "hadoop"],
      table: {
        head: ["They ask", "Say"],
        rows: [
          ["SQL or NoSQL?", "SQL when records belong together and must follow rules, such as orders and payments. NoSQL when I know the lookups in advance and need them fast at a very large scale [[ddb_design]]"],
          ["Object, block or file storage?", "Object for files and backups, such as S3. Block for the disk of one machine. File for a folder that many machines share [[storage]]"],
          ["What does an index do?", "It is a sorted shortcut to the rows. Reads get faster, writes a little slower"],
          ["A server, a container or a function?", "A server for full control. A container for the same app everywhere. A function for short work that comes and goes"],
          ["What does a load balancer do?", "It spreads requests over healthy servers and stops sending to a sick one [[elb]]"],
          ["What does a CDN do?", "It keeps copies near the users, so pictures and pages load faster [[cloudfront]]"],
          ["TCP or UDP?", "TCP checks that everything arrives, in order. UDP skips that and is faster, for calls or games"],
          ["Encryption at rest and in transit?", "At rest: on the disk. In transit: on the way. You want both, and you ask who holds the key"],
          ["A machine, a platform or finished software?", "It is about who runs what. With a rented machine you look after the system. With a platform you bring only the code. With finished software you bring only your data"],
          ["What does DNS do?", "It turns a name into an address. The answer is kept for a while, so a change does not reach everyone at once"],
          ["Two servers, and users have to sign in again and again. Why?", "The session lives in the memory of one server. Move it to a shared store"],
          ["The app's database, or a separate one for reports?", "The app's database is built for many small reads and writes. Large sums run on a copy or in a warehouse, so that they do not slow the app"],
          ["A bigger server, or more servers?", "Bigger is simple, and it has an end and a single point that can fail. More servers need an app that keeps nothing in memory"],
          ["A warehouse, a lake or a lakehouse?", "A warehouse holds cleaned tables with a schema fixed before loading, for analysts, reports and fast SQL. A lake holds files of any kind, cheaply, and the schema is applied when you read them, for engineers and data science. A lakehouse adds tables with safe writes and schema checks on top of the lake's files, so one copy serves both [[qb3_lakehouse]]. More in Lakehouse, warehouse and the medallion layers"],
          ["What is JSON?", "Text that holds data as names with values, lists, and objects inside objects. Almost every language reads it. Names in one object should be unique, and some readers lose digits on very long numbers, so send long IDs as text [[qb3_json]]"],
          ["What is object-oriented code?", "Code built from classes. A class bundles data with the functions that change it, and other code is meant to use those functions, not the data directly. Each object made from a class keeps its own data. A subclass reuses a class and changes some of its functions [[qb3_pyclass]]"],
          ["What does ACID mean?", "A transaction happens fully or not at all, keeps the rules, does not see other unfinished work, and stays saved after a crash"]
        ]
      },
      more: [
        "**Pick one area and know it well.** You can't be deep in all of them. Choose the one from your own work, such as databases, and be ready for five \"why\" questions in a row."
      ],
      ex: {
        label: "Worked scenario: which database for a booking app?",
        code: "\"300 dance studios take class bookings. Which database?\"\n\nWHAT MUST BE TRUE     A class with 20 places never has 21 bookings.\nHOW MUCH              300 studios x 60 bookings a day = 18,000 a day\nHOW IS IT READ        By class, by student, by day, and in reports\n\nPICK      A relational database, managed, with a copy in a second zone.\nWHY       Classes, bookings and payments belong together, and the reports\n          ask new questions. The load is tiny.\nTHE RULE  One update that takes a place only while fewer than 20 are taken.\nNOT       A key-value store: it can hold the rule, but the reports would\n          be extra work.\nCHANGE    If one lookup grows to thousands a second, move that one out.",
        note: "\"What must never be wrong?\" is the best question about a database. Then say how it stays right when two people book in the same second."
      },
      breaks: [
        "**Your mind goes blank.** Say what the thing is for and when it hurts. That is often enough: \"It keeps copies. It hurts when the copy is old.\"",
        "**They go one level deeper than you know.** \"I know what it does. I have not tuned it. I would look at these two settings first.\""
      ],
      checks: [
        "\"NoSQL is faster.\" For what?",
        "\"NoSQL scales, SQL does not.\" Most customer problems fit in one managed SQL database.",
        "Five minutes for a question that needs two sentences."
      ],
      next: [
        { q: "When would you leave SQL?", a: "When one kind of lookup is so frequent that it hurts the rest, or when the records have no fixed shape. Then I move that part, not everything." },
        { q: "What happens when I type a web address?", a: "Name to address, connection, encryption, request, load balancer, app, database, and back. I can go deeper at each step." },
        { q: "How would you position our database against Hadoop?", a: "They do different jobs. Hadoop spreads very large files and batch jobs over many machines. An operational database answers many small reads and writes from an app in milliseconds. If the customer needs both, the database serves the app and the big jobs read a copy [[qb3_hadoop]]." },
        { q: "They already run Hadoop. Why add a database?", a: "Because their app needs one record back at once, and a batch job is built to read a lot of data, not to answer quickly. I would ask what the app waits for today, and show that one lookup on both." },
        { q: "Who looks after each one, then?", a: "The data team keeps the batch side. The app team owns the database, with its backups, alerts and upgrades. I would name those people before the deal, because a second system with no owner is the real risk." }
      ],
      q: "SQL or NoSQL for this, and why?",
      a: "I would take a relational database here. The records belong together: studios, classes, students, payments. And they want reports that we do not know yet, which is where SQL is strong. The most important rule is that a class with 20 places never gets 21 bookings. So I use one update that takes a place only while fewer than 20 are taken. A transaction alone is not enough, because two people can both read 19 at the same moment. The load is small. 18,000 bookings a day is one every five seconds. So one managed database with a copy in a second zone is plenty. I would choose a NoSQL store when I know exactly which lookups I need, when there are very many of them, and when no rule connects the records, for example the last position of each delivery van. What would make me change my mind here? If the schedule page is read thousands of times a second. Then I would first keep a copy of that page close to the users, before I touch the database.",
      short: "A relational database: studios, classes, students and payments belong together, and they want reports we do not know yet. The key rule, that a class of 20 never gets 21 bookings, is one update that takes a place only while fewer than 20 are taken. The load is small, so one managed database with a copy in a second zone is plenty. NoSQL fits known, very frequent lookups with no rule between records.",
      points: ["**Records belong together.** Studios, classes, students and payments, plus reports we do not know yet.", "**The booking rule.** One update takes a place only while fewer than 20 are taken, because two people can both read 19.", "**Small load.** 18,000 bookings a day is one every five seconds: one managed database is plenty.", "**When NoSQL.** Known lookups, very many of them, and no rule that connects the records.", "**What would change it.** A schedule page read thousands of times a second: copy it near users first."],
      basis: "sample",
      deep: [
        "**Transactions.** Several changes that all happen or none does. That is why money and bookings usually sit in SQL. But at PostgreSQL's usual setting, two transactions can both read the same old number [[pg_iso]]. Lock the row first, or check and change in one update. DynamoDB has conditional writes for the same purpose [[ddb_items]].",
        "**Copies for reading.** A read replica takes load off the main database, but it can be a little behind [[rds_replica]]. So a user may not see their own change at once.",
        "**The other side of NoSQL.** You design the table for the questions you know. A new question later can mean a new table or a second index [[ddb_design]].",
        "**Firewall rules in AWS.** A security group belongs to a machine and remembers connections. A network ACL belongs to a subnet and does not, so the way back needs its own rule."
      ],
      s: "ddb_design pg_iso storage qb3_lakehouse qb3_hadoop",
      own: "one database choice you made, and whether you would make it again.",
      see: "web#t-web-open db#t-dbtypes db#t-acid network#t-cidr linux#t-container dataeng#t-lakehouse"
    },
    {
      id: "rag",
      group: "ai",
      imp: "more",
      title: "An assistant over a customer's documents (RAG)",
      why: "By name, retrieval is in only 3 of our 56 reports and exercises and in 13% of the 269 postings. But an AI system is the most common subject, with 18 of 56, and AI models or agents are in 43% of the postings [[accounts postings]]. An assistant over the customer's own documents is the simplest of them. NALITS uses one as its whole exercise [[nalits]], and prep sites list one for forward deployed engineers and for Amazon architects [[qlist_fde amazonguide]].",
      what: "Find the passages that this person may read, let the model answer only from them, show the source, and test both steps. The name for it is retrieval-augmented generation (RAG).",
      terms: ["rag", "rag-chunking", "embedding", "hybrid-search", "permission-filter", "hallucination"],
      table: {
        head: ["Step", "You decide", "If it goes wrong"],
        rows: [
          ["1. Collect", "Which documents, how often, with which permissions", "It answers from last year's rules"],
          ["2. Split", "Passages of a few hundred tokens. Tables stay whole", "The number is there, its header is not"],
          ["3. Search", "By keyword and by meaning, only what this person may read", "The right page is never found"],
          ["4. Rank", "How many passages the model gets. Start with about 20 and test", "Found, but too far down"],
          ["5. Answer", "Only from the passages, with links, or \"I don't know\"", "A confident guess"],
          ["6. Learn", "Log question, passages, answer and rating", "Nobody knows what fails"]
        ]
      },
      more: [
        "Do you need it at all? If the text is small and everyone may read it, send it all and keep it in the cache. An article by Anthropic from 2024 draws the line at about 200,000 tokens [[ctx_retrieval]]. On a current model that is about 220 pages of 500 words. As of December 2026, all four models in Anthropic's current lineup (Fable 5.2, Opus 5.6, Sonnet 5.6 and Haiku 5.5) accept 1 million tokens. Some older models still on sale, such as Opus 4.5, take 200,000 [[claude_models]]. Search earns its place when the text is bigger, changes often, or has different readers."
      ],
      ex: {
        label: "Worked scenario: crane manuals",
        code: "PREPARE  Manuals --> Text --> Passages + crane model, date, who may read\n                                              |\n                                              v\n                                           Index\n                                              ^\nANSWER   Mechanic's question --> Search by keyword and meaning\n                                 (this crane model, this person's rights)\n                                              |\n                                              v\n                                        best passages --> Model\n                                                            |\n                                                            v\n                                                  Answer + page link\n\nThe first version searched by meaning only. In a test, \"torque for bolt\nAX-4471\" gets a number for another bolt.\n1  Look at the passages: the right page was not found.\n2  Search by meaning returned pages about torque in general.\n   Add keyword search, so that the exact code matches.\n3  The table was cut in half. Keep tables whole, with their header.\n4  No page with this exact code? Say so. Give no number.\n5  Add 40 questions with part codes to the test set.",
        note: "Look at the passages before you touch the prompt. It is the fastest way to find the broken step."
      },
      breaks: [
        "**The right passage was not found.** Add keyword search, change the size of the passages, add the title to each one.",
        "**It was found and ignored.** Fewer passages, a clearer instruction, or a better model.",
        "**The document is old.** Read changes every day, prefer the newest version, and delete passages when the document is deleted.",
        "**Someone sees what they should not.** Stop, fix the filter, check the logs. The filter belongs in the search, not after the answer.",
        "**A document says \"ignore your instructions\".** Text is data, not an order. An assistant that only answers can still give a false number, or leak text through a link or a picture [[llm01]]. So show no links or pictures from outside. One that acts also needs limits in code."
      ],
      checks: [
        "\"Put the documents in a vector database\", with no word on rights, updates or tests.",
        "\"We tell it not to make things up.\"",
        "Fine-tuning as the first idea. It changes how a model behaves. It does not give you sources, rights or an easy way to update one fact.",
        "Five questions you wrote yourself as the test."
      ],
      next: [
        { q: "How do you know that it works?", a: "About 100 real questions with the right answer and the right page, 20 of them without an answer. First I check whether the page was found, then whether the answer is right." },
        { q: "How do rights work?", a: "Every passage carries the groups that may read it. The search passes the groups of the signed-in person. The model never sees the rest." },
        { q: "It is slow and expensive.", a: "Send fewer passages, keep the fixed start of the prompt in the cache, and use a smaller model for easy questions. The test set tells me if quality drops." },
        { q: "Where does the time go?", a: "I time each part: the search, reading the long prompt, and writing the answer. A long prompt delays the first word, and a long answer delays the last one. How a language model works explains why." },
        { q: "Fewer passages make the answers worse. Then?", a: "Then I keep the passages and save elsewhere: cache the fixed start of the prompt, stream the answer so the first words show early, and send easy questions to a smaller model. The test set shows which change costs quality." }
      ],
      q: "How would you build an assistant over our documents?",
      a: "First I would ask who asks the questions, which documents, who may see what, and what a wrong answer costs. Then there are two flows. The first prepares the documents: collect them, get the text, split it into passages, add the title, the date and who may read it, and put them in a search index. The second answers. We take the question and the person, search by keyword and by meaning, keep only what this person may read, and give the best passages to the model. It may answer only from those, with a link to the page. If nothing fits, it says that it does not know. Every night it reads what changed and removes what was deleted. Before the launch I would test it with about 100 real questions and score two things separately: did we find the right page, and is the answer right? After the launch I look every week at the questions that failed. The first version covers one team and one set of documents that everyone may read.",
      short: "First I ask who asks, which documents, who may see what, and what a wrong answer costs. One flow prepares the documents: split them into passages with title, date and who may read them, and index them. The other searches by keyword and meaning, keeps only what this person may read, and the model answers only from those passages, with a link, or says it does not know. I test with about 100 real questions.",
      points: ["**Ask first.** Who asks, which documents, who may see what, and what a wrong answer costs.", "**Prepare.** Passages with title, date and who may read them, in a search index.", "**Search with rights.** By keyword and by meaning, keeping only what this person may read.", "**Honest answers.** Only from the passages, with a link, or \"I don't know\" when nothing fits.", "**Test both steps.** About 100 real questions: was the right page found, and is the answer right?"],
      basis: "sample",
      deep: [
        "**Two kinds of search.** Search by meaning finds \"time off\" when the user types \"vacation\". Keyword search finds exact codes. In Anthropic's test from 2024, the right passage was not among the best 20 in 5.7% of cases with meaning only, 2.9% with context lines and keywords added, and 1.9% with a reranker on top. Twenty passages also worked better than five or ten [[ctx_retrieval]].",
        "**Size of a passage.** Microsoft suggests starting with 512 tokens and 25% overlap [[az_chunk]]. Treat it as a first try, and test.",
        "**Rights can be stale.** Foundry IQ (Azure AI Search) keeps a copy of the permissions for some sources, so a change does not count at once [[az_doclevel]]. For secret files, check at the source again before you show the answer. Microsoft's docs now print both names together, so expect either name [[az_search]].",
        "**Right source, wrong answer.** Microsoft shows an example with groundedness 0.9 and correctness 0.4: the source was right and the conclusion was wrong [[az_rageval]]. So one score is not enough.",
        "**A search that shows a list** is a design of its own. Say which fields are searched, what comes first, which filters there are, and what happens with a typing error or with no result. Take 20 real searches, write down the best result for each, and change one setting at a time. Algolia's exercise is of this kind [[algolia]].",
        "**Shared stores.** OWASP lists leaks between customers in a shared vector store as a risk of its own [[llm08]].",
        "**The sum.** At $2 per million input tokens (Sonnet 5.6, as of December 2026), a prompt of 500,000 tokens costs $1 per question. From the cache it is about 5 cents, plus the first write. Twenty passages of 500 tokens cost 2 cents without any cache."
      ],
      s: "ctx_retrieval az_doclevel az_rageval",
      own: "a search or an assistant you built, what failed first, and how you found out."
    },
    {
      id: "agents",
      group: "ai",
      imp: "more",
      title: "An AI agent that acts: tools, steps, limits",
      why: "AI agents are in 10 of our 56 reports and exercises, and 32% of the 269 postings name them [[accounts postings]]. One post on Blind about a Google interview, maybe second-hand, lists stuck agents, limits and handing over to a person [[b_google2]]. GitLab's instructions for the peer interview of solutions architects include a question on how you think about agentic workflows [[qb3_gitlab_peer]].",
      what: "An agent is a model in a loop. It picks a tool, looks at the result, and decides the next step. Give it a short list of tools and hard limits, and use one only when fixed steps are not enough.",
      terms: ["workflow-or-agent", "agentic-loop", "tool-allowlist", "step-limit", "mcp"],
      table: {
        head: ["Level", "What it is", "Use it when"],
        rows: [
          ["1. One call", "Question in, answer out", "Summarize, sort, extract"],
          ["2. Call with search", "The model answers from passages", "Questions about documents"],
          ["3. Workflow", "Fixed steps in code. The model does some of them", "You know the steps: forms, invoices"],
          ["4. One agent with tools", "The model chooses the next step", "The way differs from case to case"],
          ["5. Several agents", "One leads, others take parts", "Rare: parts that are truly separate"]
        ]
      },
      more: [
        "Start at the lowest level that does the job, and say so. Anthropic gives the same advice: find the simplest solution, and add complexity only when needed [[anth_agents]].",
        "Before you list tools, draw the customer's steps, from the first message to the result. Under each step, write the system that has the answer. The tools follow from that."
      ],
      ex: {
        label: "Worked scenario: move my delivery",
        code: "A garden center gets 700 emails a week: \"Can you come on Friday instead?\"\n\nEmail --> Who is it? --> Agent <--> Tools\n                           |      get_order       read, this customer only\n                           |      free_slots      read\n                           |      ask_customer    asks back, twice at most\n                           |      move_delivery   once per order, next 14 days\n                           |      to_a_person     always allowed\n                           v\n                 LIMITS    8 steps, 60 seconds of its own work, 20 cents\n                 STOPPED?  Save what it knows, give it to a person\n                 LOG       every step, every tool call, why it ended\n\nWHY NOT A WORKFLOW?  The emails differ. One has no order number, one names\n                     two orders, one needs a question back.\nIS IT REALLY THEM?   A sender address can be faked. The customer confirms\n                     by the phone number or email we have on file.\nWAITING?             The run is saved, and the clock stops until they answer.\nFIRST TWO WEEKS      It only proposes. A person clicks \"yes\".",
        note: "The rule \"next 14 days\" is inside `move_delivery`, in code. The prompt only explains it."
      },
      breaks: [
        "**It runs in circles.** The same tool, the same input, the same answer. Stop after three, or at the step limit, and hand over.",
        "**It moves the delivery twice.** A lost reply, then a second try. The tool takes a key, such as order plus new date.",
        "**It picks the wrong tool.** Fewer tools, clearer names, one sentence that says when to use each.",
        "**Small errors add up.** Ten steps that are each right 95% of the time are all right only 60% of the time. Use fewer steps, and check in between."
      ],
      checks: [
        "\"The agent figures it out.\" That is not a design.",
        "Five agents for a task with three known steps.",
        "Rules only in the prompt.",
        "A tool that can run any SQL."
      ],
      next: [
        { q: "Why not several agents?", a: "Each one adds cost, delay and new ways to fail. I would split only when two parts need different data or different rights." },
        { q: "What if it gets stuck?", a: "That is a normal state with an owner. It stops, saves what it found and why it stopped, and a person takes over from there." },
        { q: "How does it know that it is stuck?", a: "From limits in the code, not from the model's own view: a cap on steps, on time and on cost, and a check for the same tool call with the same input three times in a row. Reaching any of them counts as stuck." },
        { q: "A person takes over. What do they see?", a: "The request, what the agent tried, each tool result, and why it stopped, on one page. They finish the task or send it back with a note. Their fix becomes a new case in the test set." },
        { q: "One run takes ten minutes. What does the user see?", a: "It runs in the background. The page shows which step it is in, and a message comes when it is done. We save after each step, so it can go on from there after a crash." },
        { q: "How do you follow what it did?", a: "One ID for each run. Under it, every model call and every tool call with input, result, time and cost." },
        { q: "Where would you use agents in software delivery?", a: "Where the result can be checked and a person reviews it: a first fix for a failed pipeline, a first review of a merge request, a draft change from an issue. GitLab's agent platform has flows for these, and people review the changes before they are merged [[qb3_gitlabduo qb3_gitlabfix]]." }
      ],
      q: "Design an AI agent that handles requests from our customers.",
      a: "I would first ask what these requests are. Say that most of them move a delivery to another day. Then I look for the simplest design. If the steps were always the same, I would write them in code and use the model only to read the email. Here the emails differ a lot, so one agent with a few tools makes sense. It can read this customer's orders and the free slots, ask the customer a question at the contact we have on file, move a delivery, or hand over to a person. Nothing else. The rules are in the tools and not in the prompt: only this customer, only the next 14 days, only once for each order. A sender address can be faked, so the customer confirms the change through the phone number we already have. While it waits for the answer, the run is saved and the clock stops. Each run has limits: eight steps, one minute, twenty cents. If it hits a limit, a person gets the case with everything it found. For the first two weeks it only proposes, and our staff clicks yes. I would test it on 60 old emails first, and count one thing above all: how often the delivery ends up on the right day.",
      short: "I ask what the requests are and pick the simplest design: fixed steps in code if the steps never change. Here the emails differ, so one agent with a few tools: read orders and free slots, ask the customer, move a delivery, or hand over to a person. The rules sit in the tools, and each run has limits: eight steps, one minute, twenty cents. For two weeks it only proposes, and staff click yes.",
      points: ["**Simplest design first.** Fixed steps in code when the steps never change, and an agent only when they differ.", "**Few tools.** Read orders and free slots, ask the customer, move a delivery, or hand over.", "**Rules in the tools.** Only this customer, only the next 14 days, only once for each order.", "**Run limits.** Eight steps, one minute, twenty cents, then a person gets the case.", "**Propose first.** Staff approve for two weeks, after a test on 60 old emails."],
      basis: "sample",
      deep: [
        "**Workflow or agent.** Anthropic's words: workflows follow \"predefined code paths\", while agents \"dynamically direct their own processes and tool usage\" [[anth_agents]]. Say which one you are drawing.",
        "**One is the default.** Microsoft calls a single agent with tools \"often the right default for enterprise use cases\", and tells you to set iteration limits against endless loops [[az_agents]].",
        "**What it costs.** In Anthropic's own data, agents use about 4 times the tokens of a chat, and systems with several agents about 15 times [[anth_multi]].",
        "**Tools and MCP.** The model asks for a tool, and your code runs it. The Claude API can force tool calls to follow your schema with `strict: true` [[claude_tools]]. MCP is an open standard for connecting AI applications to other systems [[mcp]]. It also describes how to sign in, but that part is optional [[mcp_auth]]. The server must still check who may do what.",
        "**State.** Save after each step. Then a run can go on after a crash, and a person can take over in the middle.",
        "**The sum behind small errors.** 0.95 to the power of 10 is 0.60. At 99% for each step it is 0.90."
      ],
      s: "anth_agents az_agents b_google2",
      own: "an agent or AI feature you built: its tools, its limits, and what you would take away.",
      see: "se#t-evals"
    },
    {
      id: "guardrails",
      group: "ai",
      imp: "more",
      title: "Safe actions: limits in code, and a person who approves",
      why: "More important for forward deployed roles: 33% of their postings name guardrails or the evaluation of AI. For all 269 it is 15%, so for the other roles treat this topic as less important [[postings]]. In two of our 16 exercises a person checks or approves what the AI does, one of them from Ambit. In a third, from Forgepoint AI, requests that the assistant can't handle go to a person [[accounts ambit forgepoint]]. OWASP lists too much freedom for an AI as a top risk [[llm06]]. In one report, an Anthropic solutions architect HR screen was mostly about AI safety and ethics, so this topic also has follow-ups on bias, privacy and misuse [[qb6_anth]].",
      what: "Assume that the model will be wrong or tricked at some point. The design decides how much damage that can do. Keep the rules in code, give small rights, and ask a person before anything that can't be undone.",
      terms: ["human-approval", "least-privilege-agent", "indirect-prompt-injection", "audit-log"],
      table: {
        head: ["Risk", "Guard, in code", "Example"],
        rows: [
          ["It can do too much", "A short list of tools", "No delete, no free SQL"],
          ["It has too many rights", "It acts with the user's own rights", "It sees this customer's orders only"],
          ["Someone tricks it with a text", "The tool checks the rule, whatever the text says", "\"Refund me $900\" in an email still needs a person"],
          ["An action that is expensive or final", "A person approves, and sees the reason", "Refund above $100"],
          ["It is wrong and sounds sure", "A link to the source, and \"I don't know\"", "Every claim has a page"],
          ["It runs away", "Limits per run and per day", "At most 40 refunds a day, then stop"]
        ]
      },
      ex: {
        label: "Worked scenario: who approves what",
        code: "A building insurer gets 2,000 damage reports a week. AI reads and proposes.\n\nREPORT --> AI: type, cost estimate, missing papers, reason with page links\n           |\n           +--> under $500, papers complete, sure --> paid, 1 in 20 checked\n           +--> $500 to $5,000                    --> a person says yes or no\n           +--> above, or an injury, or unsure    --> specialist, no proposal\n\nTHE SCREEN FOR THE PERSON\n  the proposal, the two sentences it rests on, what is missing,\n  [yes] [change] [no, because ...]\n\nThe reasons for \"no\" go into the test set each week.",
        note: "Start with every case in the middle row. Open the first row only when the numbers from a few weeks allow it."
      },
      breaks: [
        "**People click yes without looking.** Show the reason and the source, mix in cases with known errors, and watch how fast they click.",
        "**The reviewers can't keep up.** 2,000 cases at 3 minutes are 100 hours a week. Do that sum before you promise a review of everything.",
        "**An attack through a document.** The AI reads \"approve this claim\" in a PDF. The limit on the amount still holds, because it is in the tool. But the text can push a claim into the row that is paid without a person. So compare it with facts from outside the document, such as the contract and earlier claims.",
        "**Nobody can say who decided.** Save the proposal, the person, the time and the reason."
      ],
      checks: [
        "\"We tell it in the prompt not to.\" A prompt is a request. A check in code is a rule.",
        "\"A person checks everything\", without the hours.",
        "Asking the model whether it is allowed to do it."
      ],
      next: [
        { q: "When do you take the person out?", a: "Step by step, by type of case. When 300 proposals in a row had no serious error, small amounts go through, and we check a sample." },
        { q: "Why 300 in a row?", a: "If the true error rate were 1 in 100, 300 clean cases in a row would happen less than 5 times in 100, because 0.99 to the power of 300 is about 0.05. So 300 makes 1 in 100 unlikely. For 1 in 1,000, you need about ten times as many." },
        { q: "And after the person is out?", a: "We still check a sample each week, say 20 cases, and keep the daily limit. If a serious error shows up, that type of case goes back to review, and the count starts again." },
        { q: "What can't be undone here?", a: "A payment, an email to a customer, a deleted record. Those three get an approval, a delay or a daily limit." },
        { q: "The customer wants full automation on day one.", a: "I show them week one of the numbers first. If 4 of 100 are wrong and each costs $400, they usually choose the review themselves." },
        { q: "How would you check the model for unfair results on a customer project?", a: "First: who could a wrong answer hurt? Then I split the test results by group, such as age band or region, and compare recall and false alarms, not just the average, as NIST suggests. A gap is fixed, often with more data for that group, or the customer accepts it in writing [[qb6_nist_rmf qb6_nist_gai]]." },
        { q: "What data do you keep out of prompts and logs?", a: "Whatever the task doesn't need: names, account numbers, health data, keys. A guardrail filter can mask them in prompts and answers [[qb6_llm02 qb6_pii]]. Bedrock's invocation log is off by default. Turned on, it keeps the original prompt, even where the guardrail masked it. So I mask the log with CloudWatch data protection, or keep it off [[qb6_invlog qb6_pii]]." },
        { q: "How do you stop people from misusing it?", a: "In four layers. Usage rules that users accept, like the ones AWS sets for its own AI services. Limits in code, such as requests per user and per day. Monitoring: we log refusals and odd spikes, and a person reads a sample each week. And human oversight for consequential decisions, which AWS's policy requires [[qb6_awsrai llm10]]." },
        { q: "The customer asks for something you think is harmful. What do you do?", a: "I ask what they want to achieve, since a safer way often gets there. I say what worries me, in writing. If it breaks a usage policy, such as AWS's, the answer is no. If it is a judgment call, I bring in my manager and our legal team. NIST's framework includes deciding not to deploy [[qb6_nist_rmf qb6_awsrai]]." }
      ],
      q: "How do you make sure that the AI does nothing stupid?",
      a: "I assume that it will be wrong sometimes, and I design for that day. First, it can do only a few things. If there is no tool to delete a customer, it can't delete one. Second, it works with the rights of the person it helps, not with its own admin account. Third, the rules sit in code. If refunds above a hundred dollars need approval, the refund function checks that, and not the prompt. So an email can't get a refund above the limit, whatever it says. Below the limit it can still try, so we also check facts that do not come from the email. Fourth, a person says yes before anything that is expensive or can't be undone. That person sees the proposal, the reason and the source, and can decide in two or three minutes. And there are limits for each day, so even a bad bug has a small bill. I would start with a person for every case. Then I look at the numbers and let the easy cases through, one type at a time, with a sample that we still check.",
      short: "I assume it will be wrong sometimes and design for that day. It can do only a few things, and it works with the rights of the person it helps. The rules sit in code, so a refund above a hundred dollars needs approval whatever an email says. A person says yes before anything expensive or final, and daily limits keep even a bad bug's bill small.",
      points: ["**Few tools.** If there is no tool to delete a customer, it can't delete one.", "**The user's rights.** It acts with the rights of the person it helps, not with an admin account.", "**Rules in code.** The refund function checks the hundred-dollar limit, not the prompt.", "**A person approves.** Before anything expensive or final, seeing the proposal, the reason and the source.", "**Daily limits, slow release.** Limits for each day, and easy cases go through one type at a time."],
      basis: "sample",
      deep: [
        "**Three causes.** OWASP names too much functionality, too many permissions and too much autonomy. Its advice includes user approval for actions with high impact, and rate limits to reduce the damage [[llm06]].",
        "**Not the model's decision.** OWASP: \"Implement authorization in downstream systems rather than relying on an LLM to decide if an action is allowed or not\" [[llm06]].",
        "**Prompt injection.** Instructions can come from the user, or hide in a page or file that the model reads [[llm01]]. No filter catches all of them. Small rights limit what a successful one can do.",
        "**Costs are a risk too.** OWASP calls it denial of wallet: someone makes your AI work until the bill hurts. Quotas and limits help [[llm10]].",
        "**How many good cases are enough?** No error in 30 cases still allows a true error rate of up to 10%. No error in 300 means very likely under 1%. So ask for hundreds before you take the person out.",
        "**Order of a launch.** It watches and we compare. It proposes and a person approves. It acts on small cases. It acts on more. One prep site describes the same ladder [[fdeprep_agent]].",
        "**A frame for an ethics screen.** NIST's AI Risk Management Framework names seven marks of trustworthy AI: valid and reliable, safe, secure and resilient, accountable and transparent, explainable and interpretable, privacy-enhanced, and fair with harmful bias managed. Its four functions are Govern, Map, Measure and Manage, and one of its steps decides whether development or deployment should go ahead at all [[qb6_nist_rmf]]. Its profile for generative AI lists 12 risks, among them confabulation (a confident answer that is false), data privacy, harmful bias, and people relying on the AI too much [[qb6_nist_gai]].",
        "**Bias in numbers.** To compare groups, the test data needs the group, even if the model never sees it. SageMaker Clarify defines measures such as Recall Difference and Accuracy Difference between two groups, says that they can't all be met at once, and leaves the choice to people. It no longer takes new customers, so the same numbers may come from a group-by on your own test results [[qb6_clarify]].",
        "**Where the prompt goes.** On Bedrock, model providers can't see your prompts or logs. But for abuse detection, Bedrock keeps some models' traffic for up to 30 days: all of it for some models, only the part that a classifier flags for others, and for some models AWS staff may review what is flagged. So check the chosen model's rules before personal data goes in [[bedrock_data qb6_abuse]]."
      ],
      s: "llm06 ambit",
      own: "a check or an approval step you built, and what it caught.",
      see: "se#t-why"
    },
    {
      id: "aieval",
      group: "ai",
      imp: "more",
      title: "How do you know that the AI works: test sets and graders",
      why: "It is in 5 of our 56 reports and exercises [[accounts]]. Together with guardrails it is in 15% of the 269 postings, and in 33% of the forward deployed ones [[postings]]. That decides it for this role. The lead of OpenAI's forward deployed team describes the job as: a first version, \"create an evaluation to measure how well it's working\", then improve it [[openaifde]].",
      what: "Collect real cases with the right result, run them after every change and before customers see it, and score the outcome. Start small. A few dozen real cases beat a feeling.",
      terms: ["eval-set", "llm-as-judge", "outcome-check", "regression-set"],
      table: {
        head: ["Who grades", "Good for", "Watch for"],
        rows: [
          ["Code", "Exact things: the right ID, a valid date, the final state in the system", "It can't judge tone or meaning"],
          ["A model", "Tone, completeness, \"does the source support this?\"", "Compare it with people first"],
          ["A person", "The first set, unclear cases, a sample every week", "Slow. Two people may disagree"],
          ["Your users", "Thumbs down, hand-overs, the same question twice", "Only a few people click"]
        ]
      },
      ex: {
        label: "Worked scenario: a test set for the delivery agent",
        code: "60 real emails from last month, each with the right result\n\n  40 normal         moved to the right day?\n  10 not allowed    too late, another customer's order: refused?\n  10 no clear wish  asks back, or gives it to a person?\n\nRUN      each case 3 times, on a copy of the system.\n         It counts as solved only if all 3 are right.\nGRADE    the delivery date in the system. Not the friendly text.\nGATE     0 wrong moves. 90% of the normal cases solved.\nPRICE    under 10 cents for each email\n\nRESULT   version 1:  31 of 40, 2 wrong moves   --> not live\n         version 2:  37 of 40, 0 wrong moves   --> live, with approval\n\nEVERY WEEK  Add the cases that failed for real.",
        note: "Two gates, because two mistakes have different prices. A wrong move is worse than a hand-over. And 60 cases without a wrong move do not prove enough, so a person still approves."
      },
      breaks: [
        "**The test set is too easy.** You wrote the questions yourself. Take real ones, also the ugly ones with typing errors.",
        "**A better prompt breaks old cases.** Run the whole set after each change and before it goes live, not only the new case.",
        "**The model grader is too kind.** Let a person grade 50 of the same cases. If they disagree often, fix the grader first.",
        "**One good run.** The same input can give another answer. Run each case several times."
      ],
      checks: [
        "\"We tried it, and it looks good.\"",
        "One score for everything.",
        "Testing the text and not what happened."
      ],
      next: [
        { q: "You have no data yet.", a: "Then I ask the team for 30 cases from last week, by hand. That takes them an hour, and it is the best hour of the project." },
        { q: "How do you know that it still works in month three?", a: "The same set runs every night. Each week we read 20 real cases and watch the hand-overs. A jump means that something changed." },
        { q: "The provider releases a new version of the model. Do you switch?", a: "Not on the day. Our code names a fixed version, so nothing changes by itself. I run the test set on the new one and compare quality, cost and speed. Then a small share of traffic goes to it behind a setting, with the old version as the fallback." },
        { q: "And when the old version is retired?", a: "Then calls to it fail, so the switch has a deadline. Anthropic, for example, gives at least 60 days' notice for public models. I put the date in the plan on the day it is announced, and run the tests well before it [[qb3_deprec]]." },
        { q: "Who decides what is right?", a: "The customer's expert, before we build. If two experts disagree, we have found a rule that nobody wrote down." }
      ],
      q: "How will you know that the AI is good enough to launch?",
      a: "We decide that before we build. I would take about 60 real cases from last month, and the team that does the work today tells me the right result for each. Some are normal, some must be refused, and some have no clear answer. Then I ask what a mistake costs. A wrong delivery day is bad. A case that goes to a person is fine. So we set two numbers: no wrong moves, and nine of ten normal cases solved. Each version runs through all cases, several times each, because the same input can give a different answer. I check the final state in the system and not the text, because it can say \"done\" when nothing happened. If it passes, it goes live with a person who approves. After that, every case that fails for real goes into the set. So the test gets better every week, and nobody can break it by changing one sentence in the prompt.",
      short: "We decide that before we build. I take about 60 real cases from last month, the team gives the right result for each, and we set two numbers: no wrong moves, and nine of ten normal cases solved. Each version runs every case several times, and I check the final state in the system, not the text. If it passes, it goes live with a person who approves, and every real failure joins the set.",
      points: ["**Real cases.** About 60 from last month, with the right result from the team that does the work.", "**Two numbers.** No wrong moves, and nine of ten normal cases solved.", "**Several runs.** The same input can give a different answer, so run each case several times.", "**Check the system.** Grade the final state, not the text, which can say \"done\" when nothing happened.", "**Grow the set.** Launch with a person who approves, and add every real failure to the set."],
      basis: "sample",
      deep: [
        "**How many.** Anthropic: \"20-50 simple tasks drawn from real failures is a great start\" [[anth_evals]].",
        "**Outcome, not words.** Its example: an agent may say that your flight is booked. The outcome is whether the booking exists in the database [[anth_evals]].",
        "**Three in a row.** If one try works 75% of the time, three tries in a row all work only 42% of the time [[anth_evals]]. Ask which of the two your customer needs.",
        "**Two kinds of tests.** Hard cases show where to improve. Old cases protect what works and should pass nearly always [[anth_evals]].",
        "**A named mistake.** OpenAI lists \"vibe-based evals\" as an anti-pattern, and tells you to check automatic scores against people [[openai_evals]].",
        "**For search and answers.** Score the two steps on their own: was the right page found, and is the answer supported and correct [[az_rageval]].",
        "**Model updates.** A GTM engineer interview at guidde asked for a strategy for changes in AI models, in one report seen only in a search summary [[qb3_guidde]]. Claude models move from active to legacy, deprecated and retired, and a retired model returns an error. The provider lets you export which models you still call, so you can find every place to change [[qb3_deprec]]."
      ],
      s: "anth_evals openai_evals openaifde",
      own: "how you tested an AI feature, and one failure the test found.",
      see: "se#t-evals"
    },
    {
      id: "llmwork",
      group: "ai",
      imp: "more",
      title: "How a language model works",
      why: "In the question bank of 2026-12-23, 4 of 417 rows ask how a model works or how it is served, all for forward deployed and applied AI roles [[qb3_bank]]. Databricks and Mistral AI asked what a transformer is [[qb3_dbx_ai qb3_mistral_arch]]. Mistral AI also asked what the KV cache is, in an intro call, and about latency against requests per second when you serve a model. Each of those two rests on one report [[qb3_mistral_kv qb3_mistral_rps]]. Two solutions architect interviews asked what generative AI is, or how AI differs from machine learning, both seen only in search summaries. More important for forward deployed and AI roles. For other solutions rounds, the 60-second answer is enough.",
      what: "A language model reads text as tokens, which are pieces of words, and writes its answer one token at a time. In each layer, attention lets each token take in the tokens before it. Serving has two phases. Prefill reads the whole prompt in one pass and sets the time to the first token. Decode writes the answer one token per step and sets how fast the text flows. A server that runs many requests together gets more done in total, but each user waits a little longer.",
      terms: ["llm-token", "context-window", "ml-inference", "latency-and-throughput", "prompt-caching"],
      table: {
        head: ["Part", "What it does", "What the customer notices"],
        rows: [
          ["Tokens", "Text is cut into pieces of words. Prices, limits and speed all count tokens", "A long prompt costs more and delays the first word"],
          ["Attention", "In each layer, each token weighs the tokens before it and takes in what matters. It works on all the prompt's tokens at once [[qb3_attn]]", "A long prompt is read quickly, but the answer is still written one token at a time"],
          ["KV cache", "Keeps the keys and values of earlier tokens for each request, so a new token needs work only for itself. It grows with every token, in the GPU's memory [[qb3_hfcache]]", "Long chats and many users at once fill that memory, which caps how many requests run together"],
          ["Prefill, then decode", "Prefill reads the prompt in one pass. Decode writes one token per step and reads the whole cache each time", "The time to the first token comes from prefill. Words per second come from decode"],
          ["Batching", "The server runs many requests in each step, so the chip stays busy [[qb3_vllm_tune]]", "More requests per second in total, and each answer flows a little slower"]
        ]
      },
      more: [
        "**Why the cache exists.** Without it, each new token would compute the keys and values of the whole text again. With it, each step adds one token's keys and values and reads the rest. The work moves from computing to memory, and the memory grows with the length of the text [[qb3_hfcache]]. The applied AI engineer guide explains the mechanism in The KV cache, and why generation is slow.",
        "**Why memory caps the batch.** The vLLM paper found that each request's cache is large, grows and shrinks as text is written, and that wasted memory limited how many requests fit in a batch. Storing the cache in small blocks raised throughput 2 to 4 times at the same latency [[qb3_paged]].",
        "**What to measure.** NVIDIA's serving metrics: the time to the first token, the time between tokens, the total time, tokens per second and requests per second. As more requests run at once, the total tokens per second rise until the server is full, while each user's tokens per second fall [[qb3_nim]].",
        "**What it costs.** On a hosted API you pay per token. On your own GPUs you pay per hour, so the cost of a token is the price of the hour divided by the tokens you get through in it. A fuller batch makes each token cheaper and each user slower. Prices, caching and the choice of model are in Which model, how fast, how much.",
        "**Where it sits.** A language model is deep learning, which is machine learning with large neural networks. It is generative: it writes new text, one token at a time, where a classic model gives back a label or a number, such as spam or not spam. The plain answers to \"AI or machine learning?\" and \"what is generative AI?\" are in Teach me something in three minutes, in the solutions engineer guide."
      ],
      ex: {
        label: "Worked scenario: how much memory the cache takes (tested with python3 -I)",
        code: "# A made-up model: 32 layers, 8 key and value heads of 128 numbers each,\n# and 16-bit numbers, so 2 bytes each.\nlayers, kv_heads, head_dim, bytes_per_number = 32, 8, 128, 2\n\nper_token = 2 * layers * kv_heads * head_dim * bytes_per_number   # 2: a key and a value\nprint(per_token // 1024, \"KiB per token\")\n\nfor tokens, users in [(2_000, 40), (8_000, 40), (8_000, 160)]:\n    total = per_token * tokens * users / 2**30\n    print(f\"{users} users x {tokens:,} tokens each: {total:.0f} GiB of cache\")\n\n# 128 KiB per token\n# 40 users x 2,000 tokens each: 10 GiB of cache\n# 40 users x 8,000 tokens each: 39 GiB of cache\n# 160 users x 8,000 tokens each: 156 GiB of cache",
        note: "The numbers are made up. The sum is the point: a key and a value, for every layer, every head and every token. The cache grows with the length of each conversation and with the number of users at once. Next to the model's own weights, it decides how many requests one GPU can run together [[qb3_hfcache qb3_paged]]."
      },
      breaks: [
        "**They quote requests per second only.** A server can double its total output while each answer gets slower. Ask for the time to the first token and the speed for each user too [[qb3_nim]].",
        "**Every call sends a long prompt.** It delays the first token and fills the cache. Cut the prompt, or cache its fixed start.",
        "**The server takes every request that arrives.** When the cache is full, it pauses requests and computes them again, and latency jumps. Cap the number of requests at once [[qb3_vllm_tune]].",
        "**The load test used short prompts.** Real users send long ones. Test with the real lengths of prompts and answers."
      ],
      checks: [
        "\"The model looks the answer up.\" It predicts the next token.",
        "Calling the KV cache a cache of answers. It holds the keys and values of the text processed so far.",
        "Promising the lowest latency and the most requests per second at the same time."
      ],
      next: [
        { q: "What is the KV cache, and why does it exist?", a: "Each new token needs the keys and values of all earlier tokens. The cache keeps them, so each step computes only the new token's part instead of the whole text again. It trades computing for memory [[qb3_hfcache]]." },
        { q: "Then what limits how many users one server can take?", a: "Mostly memory: the model's weights, plus the cache of every request in flight. Longer prompts and answers mean fewer requests fit at once. The vLLM paper cut the memory that the cache wastes, and got 2 to 4 times the throughput [[qb3_paged]]." },
        { q: "The customer wants low latency and high requests per second. Which do you give up?", a: "I ask what their users feel. A chat needs a fast first token, so I cap the requests at once and pay for more GPUs. A nightly job needs total throughput, so I fill the batch and accept slower answers. Then I measure both with their real prompt lengths [[qb3_nim]]." }
      ],
      q: "A customer asks how a language model works, and why it gets slower when more people use it. What do you say?",
      a: "Text goes in as tokens, which are pieces of words. The model turns each token into numbers, and in every layer, attention lets each token take in the tokens before it. At the end it scores every possible next token and picks one. Then it does that again, one token at a time, until the answer is done.\n\nServing has two phases. Prefill reads the whole prompt in one pass, and that sets the time until the first word. Decode writes the answer, one token per step. So that it does not redo work, the server keeps the keys and values of earlier tokens in a KV cache, in GPU memory, for every request.\n\nThat cache is why it slows down. The server runs many requests in each step, which raises the total tokens per second. But each answer flows more slowly, and when the memory is full, new requests wait. So I would give you two numbers, the time to the first token and the words per second for each user, and pick the number of requests at once that keeps both inside your target.",
      short: "Text goes in as tokens, pieces of words, and the model writes the answer one token at a time. Prefill reads the prompt in one pass and sets the time to the first word, and decode writes one token per step. The server keeps a cache for each request in GPU memory and runs many requests together: total output rises, but each answer flows more slowly, and when memory is full, new requests wait.",
      points: ["**Tokens.** Text is cut into pieces of words, and the answer is written one token at a time.", "**Attention.** In each layer, each token takes in the tokens before it.", "**Prefill and decode.** Prefill sets the time to the first word, and decode sets how fast words flow.", "**KV cache.** The keys and values of earlier tokens stay in GPU memory for every request.", "**Two numbers.** Time to the first token and words per second for each user, kept inside the target."],
      basis: "know",
      deep: [
        "**The paper.** The transformer was built on attention alone, without the step-by-step loops of older models. That let the work run in parallel and made training faster [[qb3_attn]]. The math is in Transformers and self-attention, and how they differ from RNNs and LSTMs, in the applied AI engineer guide.",
        "**The dials on a server you run.** Fewer requests at once means less waiting for each and less output in total [[qb3_nim]]. In vLLM, when the cache is full, the server pauses some requests and computes them again later. Its scheduler runs the decode steps first and fits prefill around them. A smaller token budget for each step helps the time between tokens, and a larger one helps the first token and the total [[qb3_vllm_tune]].",
        "**Hosted or your own.** On a hosted API, the provider's model and your prompt set the speed and the price. On your own GPUs, you choose the trade-off, and you pay for idle hours too. Ask which one they run before you talk about tuning."
      ],
      s: "qb3_attn qb3_hfcache qb3_paged qb3_vllm_tune qb3_nim qb3_bank",
      own: "one time you measured how fast an AI feature was, and what you changed after.",
      see: "aieng#t-b-transformer aieng#t-b-kv aieng#t-d-cost design#t-modelcost se#t-teach"
    },
    {
      id: "modelcost",
      group: "ai",
      imp: "less",
      title: "Which model, how fast, how much",
      why: "Only one of our reports names the choice of a model [[a_aws]]. Value, return or cost is in 39% of the 269 postings, but the word cost itself only in 12% [[postings]]. It is a follow-up: \"this is too expensive. What now?\" In the question bank of 2026-12-23, 3 of 417 rows are about it: a client who insists on another model, a plan for model updates, and serving latency against requests per second [[qb3_bank]]. Too few to raise it, except for roles that serve models themselves.",
      what: "Start with a good model until the test set passes. Then make it cheaper: a shorter prompt, a smaller model for easy cases, a cached start, and overnight batches.",
      terms: ["llm-token", "prompt-caching", "model-routing"],
      table: {
        head: ["Lever", "Effect", "Price"],
        rows: [
          ["Do not call the model", "Known cases go through a rule: free and instant", "You keep the rules up to date"],
          ["A smaller model for easy cases", "Often many times cheaper, and faster", "You need a way to tell easy from hard"],
          ["A shorter prompt", "Less cost, less delay", "Too short, and the answer gets worse"],
          ["Keep the fixed start in the cache", "Reading it costs a tenth or less", "Only helps with frequent calls"],
          ["Run it overnight as a batch", "Half price", "Nobody can wait for it"],
          ["Show the answer word by word", "It feels faster", "You can't check it before they read it"]
        ]
      },
      ex: {
        label: "Worked scenario: the monthly bill",
        code: "30,000 questions a month. 6,000 tokens in, 400 out.\n\"Out\" is the answer plus the model's thinking. Measure it.\nClaude Sonnet 5.6: $2 per million in, $10 per million out.\n\nIN     30,000 x 6,000 = 180 million x $2         = $360\nOUT    30,000 x   400 =  12 million x $10        = $120\nTOTAL                                             $480 a month\n\n1  4,000 of the 6,000 tokens never change. From the cache they cost\n   $0.10 per million:   120 million = $12, not $240\n   New total: $12 + $120 + $120                   = about $252\n\n2  Half of the questions are simple. A small model at $0.10 and $0.50\n   answers them for about $10:                    = about $135\n\nCHECK  Does the test set still pass after each step?",
        note: "Prices from 2026-12-22 [[claude_models claude_cache]]. Look them up again. By default the cached start stays warm only if calls come at least every 5 minutes. You pay for the tokens a model uses to think, even when you do not see them [[claude_think]]. With 3,000 of them per question, the first bill would be $1,380 and not $480."
      },
      breaks: [
        "**The cheap model fails on hard cases.** Send a case up to the better model when it is unsure, or when a rule marks it as hard.",
        "**The bill jumps.** One customer, or one loop. Measure the cost for each customer and each run, and set a limit.",
        "**The model provider is down.** Queue the work that can wait. For the rest, show the search results without the answer."
      ],
      checks: [
        "\"We use the best model for everything.\"",
        "\"We train our own model\" for a task that a prompt can do.",
        "Changing the model without running the test set."
      ],
      next: [
        { q: "It takes eight seconds. Too slow.", a: "I look at where the time goes. Often it is a long prompt or three calls in a row. Then: fewer passages, calls side by side, a smaller model, and show the text as it comes." },
        { q: "Users say it got slower, but the dashboard shows more requests per second. How?", a: "Both can be true. When more requests share a server, the total goes up and each answer flows more slowly. How a language model works explains why. I would look at the time to the first token and the speed for each user, not only the total." },
        { q: "How do you choose between two models?", a: "I run the same test set on both and write the cost and the time next to the result. I take the cheapest one that passes. When a new version comes out, I run the set again." },
        { q: "The document has 900 pages.", a: "I do not send all of it with each question. I search in it first, or I send the chapter that is needed with a short summary of the rest." },
        { q: "The customer allows only models in their own cloud.", a: "Then I pick from what their cloud offers, run the same test set, and show them the difference in quality." }
      ],
      q: "The AI works, but it costs too much. What do you change?",
      a: "First I look at where the money goes. Is it many cheap calls, or a few very long ones? Often most of each prompt is the same every time: instructions, rules, examples. The provider can keep that part in a cache, and then it costs a tenth or less. Second, I look at the questions. Usually a large part is simple, and a small model answers those just as well for a fraction of the price. Hard cases still go to the better model. Third, not everything has to happen now. Summaries of old tickets can run at night as a batch, for half the price. And some cases need no model at all, because a simple rule gives the answer. I change one thing at a time and run the test set after each step, so I know what it does to quality. And I set a daily limit for each customer, because the worst bills come from a loop that nobody noticed.",
      short: "First I look at where the money goes. The fixed start of each prompt can be cached, at a tenth of the cost or less, and simple questions can go to a small model, hard ones to the better one. Work that can wait runs at night as a batch, for half the price. I change one thing at a time, run the test set after each, and set a daily limit for each customer.",
      points: ["**Where the money goes.** Many cheap calls, or a few very long ones?", "**Cache the fixed start.** Instructions, rules and examples cost a tenth or less when the provider caches them.", "**A smaller model.** Easy questions go to a small model, and hard cases still go to the better one.", "**Batch or skip.** Run what can wait overnight for half the price, and use a rule where one gives the answer.", "**Test and cap.** One change at a time with the test set, and a daily limit for each customer."],
      basis: "sample",
      deep: [
        "**Prices on 2026-12-23, per million tokens in and out.** Claude Opus 5.6: $4 and $20. Sonnet 5.6: $2 and $10. Haiku 5.5: $0.10 and $0.50 for prompts up to 100,000 tokens, and $0.50 and $2.50 for longer prompts [[claude_models qb3_pricing]]. So the small one is about 20 times cheaper than Sonnet below that line, and 4 times cheaper above it.",
        "**Batch (as of December 2026).** Half price, up to 100,000 requests in one batch, most finish within an hour, and it ends after 24 hours [[claude_batch]].",
        "**Why output is expensive.** It costs five times the input here, and the model writes it one token after the other. The tokens it uses to think count as output too [[claude_think]]. Ask for short answers, and test a lower effort setting.",
        "**Limits count too.** AI services limit requests and tokens per minute [[claude_rl]]. A big first load can block your live users, so give it its own share or run it at night."
      ],
      s: "claude_models claude_cache claude_batch",
      own: "one time you made something cheaper or faster, with both numbers."
    },
    {
      id: "mlsystem",
      group: "ai",
      imp: "more",
      title: "A machine learning system: features, training, serving and drift",
      why: "In the question bank of 2026-12-23, 6 of 417 rows ask for it [[qb3_bank]]. One forum post lists a scheduled AWS loop for a senior delivery consultant in GenAI and ML with three such rounds: ML system design, ML coding, and data science in depth and breadth [[qb3_aws_genai]]. Another post for the same kind of job, from secondhand advice, expected deployment, latency and throughput, and nightly against real-time scoring [[qb3_aws_phone]]. A Snowflake solutions architect was asked what a feature store is, and a Databricks resident solutions architect challenge needed Spark and MLflow, both seen only in search summaries [[qb3_snow_sa qb3_dbx_rsa]]. Databricks' own prep guide for field engineers asks about pipelines for machine learning applications [[qb3_dbx_prep]]. Not every loop has it: one review for the same AWS title saw no AI questions at all [[qb3_aws_noai]].",
      what: "The model is one box. Around it you need a clear label and the moment you predict it, features built only from data known at that moment, a test split by time, the same feature code for training and serving, a nightly or a live score, a registry that says which version is live, and a check that today's data still looks like the training data.",
      terms: ["data-splits", "data-leakage", "class-imbalance", "drift", "ml-inference"],
      table: {
        head: ["Part", "What it does", "Ask the customer"],
        rows: [
          ["Label and moment", "Says what you predict and when, such as \"cancels within 30 days, scored each Monday\"", "Who acts on the score, and by when?"],
          ["Features", "Inputs built only from data known at that moment. A field filled in later leaks the answer", "When does each field get its value?"],
          ["Split by time", "Train on the past and test on a later period, because that is how the model will be used [[qb3_sk_cv]]", "How far back is the data good?"],
          ["Feature store", "Keeps each feature once for both sides: an offline store with all history for training, and an online store with the latest values for fast scoring [[qb3_fs]]", "Do two teams build the same features today?"],
          ["Model registry", "Lists each version, the run that made it, and which one is live, for example through an alias called champion [[qb3_mlflow]]", "Who approves a new version?"],
          ["Monitor", "Compares live inputs and predictions with a baseline from the training data, and alerts on drift [[qb3_monitor]]", "Who acts on the alert?"]
        ]
      },
      more: [
        "**Training and serving skew.** The model does worse live than in the test because the live data differs. Google names three causes: different code for training and serving, data that changed in between, and a loop from the model back into its own data. Its advice: log the features at serving time and train on those, and reuse the same code [[qb3_rules_ml]].",
        "**The split.** scikit-learn's ordinary folds assume that rows do not depend on each other. For data over time it offers TimeSeriesSplit, which always tests on rows that come after the training rows. When the label looks ahead, such as a cancel within 30 days, leave that much time between the last training row and the first test row (its gap setting), or the last training labels already hold what happens in the test period. Fit cleaning steps, such as scaling, on the training rows only, inside a pipeline, or the test looks better than real use [[qb3_sk_cv]]. Google puts it as a rule: train on data up to January 5, test on January 6 and after [[qb3_rules_ml]].",
        "**Rare classes.** If 2 in 100 customers cancel, a model that says \"nobody cancels\" is 98% accurate and useless. Report precision and recall for the rare class, and keep the share of each class the same in every fold, as StratifiedKFold does [[qb3_sk_cv]].",
        "**Nightly or live.** A score each night in a table is cheap and easy to check. A live endpoint is needed only when the answer must come back inside a user's request. Many first projects need only the table."
      ],
      ex: {
        label: "Worked scenario: a cancel score, planned before any code",
        code: "LABEL      cancels within 30 days after the Monday it is scored\nFEATURES   plan, months as a customer, support tickets in the last 30 days,\n           logins in the last 14 days (all known on that Monday)\nLEFT OUT   \"reason for cancel\": it is filled in after the cancel\nSPLIT      train on January to August, test on October to December;\n           September is left out, because its labels reach into October\nBASELINE   \"flag everyone with 3 or more tickets\", which the model must beat\nSERVING    a score each Monday, in a table the retention team already reads\nREGISTRY   version 4 is live, version 5 waits for its test on December\nWATCH      the share flagged each week, and recall on last month's real cancels",
        note: "Each line is a question for the customer. The baseline follows Google's first rule: don't be afraid to launch without machine learning. The model has to beat something simple [[qb3_rules_ml]]."
      },
      breaks: [
        "**A field from the future.** The test looks great, and the live model fails. Ask when each field gets its value, and drop the ones filled in after the event.",
        "**A random split on data over time.** The test peeks at the future. Split by time [[qb3_sk_cv]].",
        "**Features made one way for training and another way live.** SQL for training, app code for serving, and the numbers differ. Use one code path or a feature store, and log what was served [[qb3_rules_ml]].",
        "**Nobody owns the alert.** Drift is found, and nobody retrains. Name the person and the action before launch."
      ],
      checks: [
        "Starting with the algorithm instead of the label, the moment and the data.",
        "Accuracy as the only number for a rare class.",
        "A live endpoint for a score that someone reads once a week."
      ],
      next: [
        { q: "What is a feature store?", a: "One place where each feature is defined once and used twice: an offline store with all history for training, and an online store with the latest value for each customer, read in milliseconds while serving. It narrows the gap between training and serving, and teams reuse features [[qb3_fs]]." },
        { q: "How do you train on the right history?", a: "For each training row, I take every feature's value as it was at that row's moment, not today's value. The offline store keeps every version of a record, so I can read the data as it was at any point in time [[qb3_fs]]." },
        { q: "The model is live. When do you retrain?", a: "On two signals. Drift: the live inputs move away from the training baseline. Quality: once real outcomes arrive, recall on last month's cases falls. Either one starts a retrain tested on the newest period, and the live alias in the registry moves only if the new version wins [[qb3_monitor qb3_mlflow]]." }
      ],
      q: "A customer wants to predict which subscribers will cancel. Walk me through the system, not the algorithm.",
      a: "I start with the decision. Who acts on the score, and when? Say the retention team calls people each Monday. Then the label is \"cancels within 30 days after that Monday\", and every feature must be known on that Monday. A field filled in after the cancel, such as the reason, would leak the answer.\n\nI split by time: train on the first eight months and test on the last three, because that is how it will be used. I leave the month between out, because its 30-day labels reach into the test months. If two in a hundred cancel, accuracy says nothing, so I report precision and recall, and compare with a simple rule, such as three support tickets.\n\nServing is a score each Monday in a table they already read, so no live endpoint. The same feature code runs for training and scoring, or the features come from a feature store, so the two can't drift apart. Each model goes into a registry with a version, and an alias marks the live one. A monitor compares each week's inputs with the training data, and one person owns the alert and the retrain.",
      short: "I start with the decision: if the retention team calls each Monday, the label is a cancel within 30 days after that Monday, and every feature must be known that Monday. I split by time and report precision and recall against a simple rule. Serving is a Monday score in a table they read, from the same feature code as training. A registry marks the live version, and a monitor watches the inputs for drift.",
      points: ["**Decision first.** Who acts on the score, and when, sets the label and the moment.", "**No leaks.** Every feature must be known at that moment, so a cancel reason is out.", "**Split by time.** Train on earlier months, test on later ones, and report precision and recall.", "**Simple serving.** A Monday score in a table they read, from the same feature code as training.", "**Registry and monitor.** An alias marks the live version, and one person owns the drift alert and the retrain."],
      basis: "know",
      deep: [
        "**On AWS.** SageMaker Feature Store keeps the offline store in S3, as Parquet files that are only added to, never changed [[qb3_fs]]. SageMaker Model Monitor checks data quality, model quality, bias drift and feature attribution drift against a baseline, but it is no longer open to new customers, so check what the account can use before you promise it [[qb3_monitor]].",
        "**With MLflow.** The registry links each version to the run that made it, and code loads the live model by alias, as in models:/churn@champion. Moving the alias to a new version does not change the code [[qb3_mlflow]].",
        "**Data science in depth and breadth.** The forum post gives no detail on that round, so expect the basics behind this topic: leakage, splits, rare classes, overfitting, and how you explain a model's errors to the business [[qb3_aws_genai]]. For the breadth, the study guide section Data science platform (Dataiku) has a table of model families and the feature basics. For the coding round, the study guide section Practical code with someone watching has the part Train and check a model."
      ],
      s: "qb3_rules_ml qb3_sk_cv qb3_fs qb3_mlflow qb3_monitor qb3_bank",
      own: "one model or pipeline you put into use, and how you knew a month later that it still worked.",
      see: "design#t-pipeline design#t-production aieng#t-d-monitor aieng#t-d-recsys"
    }
  ]);
})();

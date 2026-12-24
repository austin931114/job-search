// Solution design interview guide, part 3b: integrations, and access and security.
(function () {
  var G = window.INTERVIEW.design;
  G.topics = G.topics.concat([
    {
      id: "crm",
      group: "integ",
      imp: "more",
      title: "Connect a customer's CRM to a product",
      why: "62% of the 269 postings ask for APIs or integrations, and 15% name a CRM, ERP, HR or ticketing system. Integration is in 9 of our 56 reports and exercises [[postings accounts]].",
      what: "A CRM (customer relationship management system) is where sales teams keep customers and deals. Connect with little access, copy only the fields that someone uses, match on a stable ID, listen for changes, and check every night.",
      terms: ["field-owner", "field-map", "record-matching", "link-table", "upsert", "batch-call"],
      table: {
        head: ["Step", "What you do", "If you skip it"],
        rows: [
          ["1. Connect", "OAuth, and an integration user that belongs to no person", "It stops when an employee leaves"],
          ["2. Map", "A table: their field, our field, who owns it, what if it is empty. Their admin signs it", "Arguments after the launch"],
          ["3. Match", "Write by an external ID, so a second send updates the record", "Two records for one customer"],
          ["4. First load", "Note the time. Move the history in bulk, off-peak. Then ask for everything that changed since that time", "Changes made during the load are lost"],
          ["5. Changes", "Events if their plan has them. If not, ask \"changed since?\" every few minutes", "Old data on the screen"],
          ["6. Check", "Compare IDs and counts every night", "The customer finds the gap first"]
        ]
      },
      more: [
        "First ask whether you need a copy at all. Salesforce's own guide starts with avoiding copies unless you need them [[sf_dataint]]. A live panel inside the CRM is always current. A copy can be used in reports."
      ],
      ex: {
        label: "Worked scenario: a tent rental firm",
        code: "35 sales reps. Won deals in the CRM should create jobs in our planning tool.\nAbout 80 won deals a day.\n\nCRM --(events, or \"changed since\")--> Queue --> Worker --> Our database\n                                                   |\n                                                   +--> Errors: a person looks\nNIGHTLY  Compare IDs and counts on both sides --> Fix the differences\n\nTHEIR FIELD     OUR FIELD          OWNER                      IF EMPTY\nDeal ID         external_deal_id   CRM                        Reject\nSite address    job_address        CRM until the job starts   Hold, ask the rep\nEvent date      event_date         CRM until the job starts   Hold, ask the rep\nAmount          not copied         CRM                        Not needed",
        note: "Three decisions came out of the table: the flow is always one-way, after the job starts a changed date only alerts the planner, and the amount stays out. Our own plan has its own field, so that it never overwrites theirs. At 80 deals a day, batching would add work for nothing."
      },
      breaks: [
        "**Their admin deletes a field, changes its internal name, or makes a new field required.** The write fails. A new label alone does no harm. Check the fields before each run and alert.",
        "**The CRM is down for an hour.** Our questions fail, and we go on from the last saved point. What we want to write to the CRM waits in our queue.",
        "**You used up the day's calls.** Pause the jobs that are not urgent, and ask their admin at once whether more calls can be added, because their other tools share the limit. Salesforce counts the last 24 hours, so calls come back bit by bit [[sf_limits]]. Then ask only for changes, send batches, and set your own daily budget with an alert at 80%.",
        "**A success that hides a failure.** A Salesforce batch call can answer 200 while single records inside it failed [[sf_rest]]. Read the result of each record."
      ],
      checks: [
        "\"We just use their API\", with no direction, no volume and no limit.",
        "An employee's own login.",
        "Matching on the name.",
        "Copying every field in case someone needs it."
      ],
      next: [
        { q: "They have 40 custom fields.", a: "We sync the ten that someone uses this month. The rest come later, when someone asks." },
        { q: "Which access do you ask for?", a: "Read on deals and accounts, and nothing else. If we write back later, then only to the fields we own, and never delete. I send the list with one reason for each line." },
        { q: "Their admin won't give read access to all accounts. Now?", a: "I ask for an integration user that sees only the records we need, such as one region. The admin sets that up on their side, and we start with that slice and show that it works." },
        { q: "How do you keep that integration user safe?", a: "It has only the rights we listed, no person signs in with it, and its secret sits in our secret store and is changed on a schedule. Every change it makes carries its name in their history. If they want to stop us, they switch off one user." },
        { q: "Should reps see our data in the CRM?", a: "If they want reports, we copy a few totals each night. If they only want to look, a live panel is simpler." },
        { q: "The customer has two CRMs after a merger.", a: "Then I ask which one stays. Until then I connect one, and add a column that says where each record came from." }
      ],
      q: "A customer uses Salesforce. How would you connect it to our product?",
      a: "First I would ask which way the data moves and who needs to see it, because one-way is much simpler. Say that new customers in the CRM should appear in our product within a few minutes. I would connect with OAuth and a separate integration user that can reach only the objects we need. We agree on a field map, and I store the CRM's record ID next to ours, so that every later write is an update and not a second record. For changes, I would use the CRM's events if their plan has them. If not, we ask every few minutes for anything that changed since the last time. The changes go into a queue, and a worker writes them to our side. A record that fails goes to a list that a person looks at, and the rest go on. Before all that, I load the customers they already have, in bulk and at night. I watch the daily call limit, because other tools share it. Every night a job compares both sides and lists what is missing. I would start with one team and ten fields.",
      short: "First I ask which way data moves, because one-way is much simpler. I connect with OAuth and an integration user that reaches only the objects we need, agree on a field map, and store the CRM's record ID next to ours. Changes reach a queue from the CRM's events, if their plan has them, or a check every few minutes. A nightly job compares both sides, and I start with one team and ten fields.",
      points: ["**Direction first.** Ask which way the data moves and who needs it, because one-way is much simpler.", "**Narrow access.** OAuth and an integration user that can reach only the objects we need.", "**Match on their ID.** Store the CRM's record ID next to ours, so every later write is an update.", "**Changes and limits.** Events or a check every few minutes, through a queue, within the shared daily call limit.", "**Check every night.** A job compares both sides and lists what is missing."],
      basis: "sample",
      deep: [
        "**Daily limit.** Salesforce Enterprise Edition allows 100,000 API calls plus 1,000 per license in 24 hours, for all tools together. With 35 licenses that is 135,000 [[sf_limits]].",
        "**What asking costs.** Asking about 5 types of records every minute is 7,200 calls a day, about 5% of that. Asking about every record one by one is what empties the limit.",
        "**Batches.** Salesforce takes up to 200 records in one collections call [[sf_rest]] and points to its Bulk API 2.0 above 2,000 records [[sf_limits]]. HubSpot takes 100 in a batch [[hs_contacts]] and allows 110 requests in 10 seconds for marketplace apps [[hs_usage]].",
        "**Events do not wait forever.** Salesforce keeps high-volume events for 72 hours [[sf_patterns]]. If you are down longer, you need a full comparison.",
        "**Update-or-insert can surprise you.** If your ID was lost in a merge, nothing matches, and Salesforce creates a new record [[sf_rest]]. If you only ever update, say so in the call.",
        "**Pattern names.** Salesforce has six: request and reply, fire and forget, batch data synchronization, remote call-in, UI update based on data changes, and data virtualization [[sf_patterns]]. Can skip, unless the job is about Salesforce."
      ],
      s: "sf_dataint sf_patterns sf_rest",
      own: "a system you connected, the ID you matched on, and one limit you ran into.",
      see: "web#t-web-rest"
    },
    {
      id: "sync",
      group: "integ",
      imp: "more",
      title: "Keep two systems in sync",
      why: "Integration is in 9 of our 56 reports and exercises, and one Google candidate reports exactly this kind of design [[accounts a_google]]. One prep site lists 14 system design questions and 11 broad ones for forward deployed engineers. Two of these 25 are about keeping two systems the same [[qlist_fde qlist_fdebroad]]. Only 2% of the postings use the word sync, but \"and what if they edit it on their side?\" is the natural next question in every integration.",
      what: "Give every field one owner, match the records once, send only the changes, and never react to your own writes. Try one-way first, because two-way doubles the ways to fail.",
      terms: ["field-owner", "sync-loop", "pipe-high-watermark", "pipe-cdc", "soft-delete"],
      table: {
        head: ["Way to notice a change", "Good", "Weak spot"],
        rows: [
          ["Compare everything", "Finds every difference, even deleted records", "Slow, many calls"],
          ["Ask for \"changed since\"", "Simple, works almost everywhere", "Misses deleted records, and changes that do not move the timestamp [[airbyte]]"],
          ["Webhooks", "Fast, few calls", "Can be lost, repeated or out of order"],
          ["Read the database's change log", "Sees deletes, keeps the order", "Needs database access or a paid feature"]
        ]
      },
      more: [
        "A good default is one fast way plus a slow full comparison."
      ],
      ex: {
        label: "Worked scenario: one bad import",
        code: "A choir network keeps 30,000 singers in an events app and a mailing tool.\nBoth sides can edit. On Friday a volunteer imports an old spreadsheet into\nthe mailing tool. By Saturday, 9,000 phone numbers in the app are wrong.\n\n1  PREVENT   Singers edit their phone in the app, so the app owns it.\n             In the mailing tool the field becomes read-only.\n2  LIMIT     A normal day has 60 changes. More than 500 in an hour\n             pauses the sync and calls a person.\n3  REPAIR    Keep old value, new value and time for each change.\n             Then one script can undo Friday.",
        note: "Say the fixes in this order. The owner rule prevents it, the pause limits it, and the history repairs it."
      },
      breaks: [
        "**The loop.** Your write to B looks like a change, so it comes back to A, and so on. Compare before you write, and do nothing when the value is already there. Then your own change stops after one round. A mark on your own writes saves calls, but on its own it can hide what a person changed a second earlier [[virtuous]].",
        "**Two people change the same field.** The owner's value wins. Keep the other one in the history. Use \"latest wins\" only where a wrong value is cheap.",
        "**Deletes.** Mark the record as inactive first. A sudden wave of deletes stops the sync and calls a person.",
        "**The sync was off for five days.** Check whether your saved position is still valid. If not, save a new position first. Then compare everything, fix the differences in batches, and go on from the position you saved."
      ],
      checks: [
        "\"Two-way, to be safe.\" Two-way is the riskier choice.",
        "\"The last write wins\", with no word on which field and whose clock.",
        "A new sync that updates every record and sends thousands of emails to customers."
      ],
      next: [
        { q: "How do you do the first match?", a: "Export both sides, match on a strong field such as email plus phone, store both IDs in a link table, and give the unclear ones to a person." },
        { q: "How do you prove it is in sync?", a: "Three numbers every night: missing, extra, different. They should be small and falling." },
        { q: "Overnight it made 4,000 updates that nobody asked for.", a: "That looks like a loop. I stop one direction and read the history of one record. Then I add the missing rule: if the value is already the same, do not write." },
        { q: "How do you find which records it touched?", a: "From the change history: every write by our integration user since the loop began. That is why our writes carry their own user name. I list the records, with the old value of each field." },
        { q: "Can you undo them?", a: "If we kept the old values, yes. I write them back with the same tool, in small batches, and check a few by hand first. If not, the other system's history or last night's backup is the source. Then I tell the customer what changed and when." }
      ],
      q: "How would you keep two systems in sync?",
      a: "I would first try to make it one-way, because two-way doubles the ways to fail. If it has to be two-way, I settle four things with the customer. First, which system owns each field, so that there is rarely a conflict. Second, how records match: a shared ID stored on both sides, set up once in a careful first load. Third, how we notice changes: events if there are any, plus a question for everything that changed since the last run. Fourth, how we avoid loops: we compare before we write. If the other side already has the value, we do nothing, so our own change stops after one round. Each change goes through a queue and is written as update-or-insert, so repeats do no harm. Deletes are only flagged, and a sudden wave of them stops the sync. Every night a job compares both sides and reports what is missing, extra or different.",
      short: "I try one-way first, because two-way doubles the ways to fail. If it must be two-way, I settle which system owns each field, match records by a shared ID on both sides, and notice changes with events, if any, plus a check for changes since the last run. I compare before I write, so our own change stops after one round. Deletes are only flagged, and a nightly job reports missing, extra or different records.",
      points: ["**One-way first.** Two-way doubles the ways to fail.", "**One owner per field.** Agree on which system owns each field, so that conflicts are rare.", "**Match once.** A shared ID stored on both sides, set up in a careful first load.", "**No loops.** Compare before writing, and do nothing when the other side already has the value.", "**Safe deletes, nightly check.** Only flag deletes, and compare both sides every night."],
      basis: "sample",
      deep: [
        "**The timestamp trap.** If you ask for \"after 10:00:00\", a record saved in that same second can be missed. Ask from a little earlier, and let update-or-insert absorb the repeats.",
        "**Save the position last.** Store it only after the writes worked. A crash then repeats work and does not skip it. Use the source's clock, not yours.",
        "**Positions expire.** Microsoft Graph change tokens for directory objects last 7 days [[graph_delta]]. Salesforce keeps high-volume events for 72 hours [[sf_patterns]].",
        "**Conflict rules in real products.** HubSpot's Salesforce sync lets you choose a rule for each field, such as prefer Salesforce unless it is blank, always Salesforce, or two-way [[hs_map]]. One CRM maker describes three patterns: latest wins, one owner per field, one system in charge [[virtuous]].",
        "**Two writes and one crash.** You save the change and then send the event. If you crash in between, the event is lost. The outbox pattern saves both in one transaction, and a second process sends the event. It can send twice, so the receiver must accept repeats [[outbox]].",
        "**Cost of a full comparison.** 600,000 records at 100 per call are 6,000 calls. At 10 calls a second that takes 10 minutes, so every night is fine."
      ],
      s: "virtuous hs_map airbyte",
      own: "two systems at work that disagreed, and which one was right."
    },
    {
      id: "webhooks",
      group: "integ",
      imp: "more",
      title: "Webhooks and events: accept fast, work later",
      why: "It rests on exercises. Webhooks, message queues or events are in only 6% of the 269 postings [[postings]]. But two of our 16 employer exercises are built on events: Cassi with webhooks for invoices, and a payments company with payment events. In a third, from Ethyca, you find out why a customer's API call fails [[accounts cassi]]. Cassi grades whether \"replayed / out-of-order events\" are handled [[cassi]]. It is also the standard answer to \"how does the change reach us?\" In the question bank of 2026-12-23, an Adyen implementation round asked why you need a webhook when you already have event handlers, in one report seen only in a search summary [[qb3_adyen]].",
      what: "A webhook is a call that another system makes to you when something happens. Check it, save it, put it in a queue, answer, and do the work after that. Expect repeats, and expect gaps.",
      terms: ["webhook", "webhook-signature", "at-least-once", "dlq", "transactional-outbox"],
      table: {
        head: ["Box", "Why it is there", "Without it"],
        rows: [
          ["Signature check", "Anyone on the internet can call your address", "Somebody can invent an order"],
          ["Raw event store", "You can replay after a bug, and show what you received", "The data is gone with the error"],
          ["Queue", "Separates \"received\" from \"processed\"", "A slow step makes the sender time out"],
          ["Table of seen event IDs", "A repeat does no harm", "Two shipments for one order"],
          ["Dead-letter queue", "A bad event goes aside, and someone looks at it", "It comes back again and again. In a queue that keeps the order, everything waits behind it"],
          ["Hourly \"what changed?\"", "Finds events that never arrived", "A gap that nobody sees"]
        ]
      },
      ex: {
        label: "Worked scenario: parcel lockers",
        code: "3,000 lockers send \"stored\", \"collected\" and \"expired\", 40,000 a day.\nThe customer gets a text within a minute.\n\nLocker maker --webhook--> Receiver --> Queue --> Worker --> Text service\n                             |                      |\n                             v                      v  after 5 failures\n                       Raw event store        Dead-letter queue --> Alert\nHOURLY   Ask the locker maker \"what changed since?\" --> Fill the gaps\n\nLOAD     40,000 a day = one every 2 seconds, 5 a second at the peak.\n         200 ms each: one worker at the peak, so run two.\nOUTAGE   Text service down for an hour at the peak: 18,000 wait.\n         Two workers do 10 a second, 5 a second arrive: clear in an hour.\n         While it is down, the workers pause and test it once a minute.\n         These tests do not count toward the 5 failures.\nCATCH    \"Your parcel is here\" is useless six hours late.\n         After 30 minutes, check that the parcel is still there.",
        note: "The last line makes the answer good. The design follows what the message is for."
      },
      breaks: [
        "**The same event arrives twice.** Save its ID in the same transaction as the result. The second time, skip it and still answer with success. If the work is a call to another service, send the event's ID along as a key. If that service knows no such keys, a crash can cause one extra text, so say that.",
        "**\"Cancelled\" arrives before \"created\".** Do not trust the order. Fetch the current state from the source, or keep a version number and only move forward.",
        "**You were down for two hours.** Ask their API for everything that changed in that time, and run it through the normal path.",
        "**A wave after a sale.** The queue grows and nothing breaks. Add workers when the oldest event is too old."
      ],
      checks: [
        "Doing the work before you answer. The sender times out and sends it again.",
        "\"Webhooks are real time, so we need nothing else.\"",
        "Answering a repeat with an error. Then they keep sending it.",
        "Trying forever, with no dead-letter queue."
      ],
      next: [
        { q: "Webhooks, or asking every few minutes?", a: "If someone acts within minutes, webhooks. If hourly is fine, or their network can't call us, we ask. Every minute is 1,440 calls a day for each thing we check." },
        { q: "Our app already has event handlers. Why do we need a webhook?", a: "A handler in the page or the app hears only what happens while it runs there. Many payment events happen later and elsewhere: the bank confirms a payment, or a customer disputes a charge. Only the provider knows, and a webhook tells our server [[stripe_webhooks qb3_disputes]]. The study guide section APIs and integrations has more." },
        { q: "The page says paid, but no webhook came. Which do you trust?", a: "The provider's record. A page can be closed, faked or early. I mark the order as waiting, and if no webhook comes within a few minutes, my server asks the provider's API for the payment's status." },
        { q: "How would you notice that webhooks stopped coming?", a: "I count them each hour and compare with the same hour last week, and a drop to zero raises an alert. A nightly job also compares our orders with the provider's list, and catches the few that were missed." },
        { q: "How do you know that it is really them?", a: "Each call is signed with a secret we share. I compute it again over the raw body and compare. If the time is part of what they sign, I also refuse old calls." },
        { q: "How do you test it?", a: "I replay saved events on a test copy: a normal one, a repeat, a late one and a broken one." }
      ],
      q: "How would you process events from another system?",
      a: "My receiver does very little. It checks the signature, saves the raw event, puts a message on a queue and answers with success. The real work happens in a worker, so a slow step on our side never makes the sender time out. I assume that any event can arrive twice, late or out of order. So I save each event's ID in the same transaction as the result, and skip the ones that are already there. If the work is a call to another service, I send the ID along as a key. When the order matters, I fetch the current record from the source and do not trust the event. If the worker fails, the message comes back, and we try again with longer waits. After about five failures it moves to a dead-letter queue, someone gets an alert, and we replay it after the fix. Events can still get lost on the way. So a job asks the source once an hour what changed, and fills the gaps.",
      short: "My receiver checks the signature, saves the raw event, queues it and answers with success, and a worker does the real work, so a slow step never makes the sender time out. Any event can come twice, late or out of order, so I save each event ID with the result and skip repeats. Failures retry with longer waits, then go to a dead-letter queue with an alert. An hourly check fills the gaps.",
      points: ["**Thin receiver.** Check the signature, save the raw event, queue it, and answer success.", "**Work later.** A worker does the real work, so a slow step never makes the sender time out.", "**Repeats and order.** Skip event IDs already saved, and fetch the current record when order matters.", "**Failures aside.** Retry with longer waits, then a dead-letter queue, an alert and a replay after the fix.", "**Fill the gaps.** An hourly job asks the source what changed, because events can get lost."],
      basis: "sample",
      deep: [
        "**Senders differ, so look it up.** Slack wants an answer in 3 seconds and tries 3 more times [[slack]]. Shopify gives you 5 seconds, tries up to 8 times in 4 hours, and then removes the subscription [[shopify_trouble]]. HubSpot gives 5 seconds and up to 10 tries over 24 hours [[hs_webhooks]].",
        "**The two extremes.** Stripe tries for up to 3 days in live mode [[stripe_webhooks]]. GitHub does not send again on its own. You have to ask for it, by hand or with a script, within 3 days [[gh_failed gh_redeliver]]. So after a two-hour outage, one of them repairs itself, and with the other you have work to do.",
        "**Their own advice.** Shopify tells developers not to rely on webhooks alone and to run a comparison job [[shopify_hooks]]. Stripe does not promise the order [[stripe_webhooks]].",
        "**Signatures.** Use the raw body, because reading and rewriting JSON changes it. Compare in constant time. If the time is signed too, as with Stripe, refuse calls that are more than about 5 minutes off. GitHub signs only the body, so there you rely on work that is safe to repeat [[owasp_webhook]].",
        "**When not to use events.** Salesforce names two cases: a person waits for the answer, or the data changes so rarely that a batch is simpler [[sf_event]].",
        "**A huge event.** Store the body and put only a pointer on the queue. This is called a claim check."
      ],
      s: "stripe_webhooks shopify_hooks owasp_webhook",
      own: "an event or a job you processed twice, and how you noticed.",
      see: "web#t-sqs web#t-web-200 web#t-events"
    },
    {
      id: "reconcile",
      group: "integ",
      imp: "more",
      title: "Prove that two systems agree: matching and reconciliation",
      why: "It rests on exercises. Three of the 16 are built on it. At Cassi and at a payments company totals must match, and at Polar Analytics it is the same customer in several shops [[accounts polar]]. In the parts of the candidate reports that we can read, nobody names it. Cassi asks: \"Do the totals provably match, or is the drift surfaced?\" [[cassi]] For implementation work it is the daily question.",
      what: "Reconciliation compares both sides record by record and explains every difference. Compare by ID and not only by total, because two mistakes can cancel each other out.",
      terms: ["system-comparison", "record-matching", "data-migration-validation"],
      table: {
        head: ["Difference", "Likely cause", "What you do"],
        rows: [
          ["Missing: in A, not in B", "A lost event, a rejected row", "Send it again through the normal path"],
          ["Extra: in B, not in A", "A deleted record, a test record", "Flag it. Do not delete it yet"],
          ["Different: same ID, other value", "A late change, a wrong field map", "The owner's value wins. Log the old one"],
          ["Double: one in A, two in B", "No stable ID, or a second run", "Merge them, then add a unique key"],
          ["Only the day differs", "Time zones, late data", "Use one time zone, compare three days"]
        ]
      },
      ex: {
        label: "Worked scenario: Monday, 07:00",
        code: "                 BILLING       PRODUCT       DIFFERENCE\nInvoices           4,812         4,809       3 missing\nTotal           $918,440      $917,310       $1,130\n\nBy ID: INV-2207, INV-2231 and INV-2240 are missing in the product.\nAll three were created in the last two minutes before midnight.\n\nCause   Each run asks for everything since the last run. These three were\n        still being saved when the midnight run read the list. The next\n        run started after them.\nFix     Start each run 10 minutes before the last point. Repeats do no\n        harm, because we write by ID.\nRepair  Load the three. Run it twice to show that nothing doubles.\nTell    \"Three invoices, $1,130, were missing since Friday. They are in now.\n         From today you get this comparison every morning.\"",
        note: "The last line matters as much as the fix. Trust comes back when they can see the check themselves."
      },
      breaks: [
        "**You make the totals match by hand.** Then the next difference is hidden too. Show every difference, even the ugly ones.",
        "**You match people by name.** Use an exact ID first, then two strong fields together, such as email and phone. A person decides the unclear ones.",
        "**A wrong merge.** Two customers become one, and one of them sees the other's data. It is worse than a missed match, so set the bar high.",
        "**The report is always long.** Then nobody reads it. Fix the biggest cause each week until it fits on one screen."
      ],
      checks: [
        "\"The totals are close enough.\"",
        "Deleting the extra records before you know why they are there.",
        "A check that only an engineer can read."
      ],
      next: [
        { q: "How do you know your matching is good?", a: "I label 500 pairs by hand. Then I count two mistakes: wrong merges and missed matches. I tell the customer both numbers." },
        { q: "How sure are you that these two are the same person?", a: "I give each match a level: certain, likely, not enough. I save the reason with it, so that we can undo a merge. The likely ones go to a person." },
        { q: "The customer says that the numbers feel off.", a: "I ask for one number that looks wrong and follow that one record through both systems. One real case shows me more than ten totals." },
        { q: "The record shows that the mistake is ours. What next?", a: "I find the rule that caused it. Then I count with a query how many other records it touched, not by looking. I fix the rule first, so the number stops growing, and then the records." },
        { q: "How do you tell the customer?", a: "Early, and in writing: what was wrong, how many records, since when, what we fixed, and what they need to do, if anything. I tell them before they find more themselves." },
        { q: "How often do you compare?", a: "Every night for most things, and after each big load. Not every minute, because changes on their way would look like errors." }
      ],
      q: "The customer says: I don't trust your numbers. What do you do?",
      a: "I take it seriously, and I ask for one example. Which number looks wrong, and what did you expect? Then I follow that one record through both systems, step by step, and I write down where the two versions split. In parallel I compare the two lists by ID, not by total, because two mistakes can cancel each other out. That gives me three groups: missing, extra and different. Usually one cause explains most of them, such as a time zone or a filter. I tell the customer what I found the same day, with the size: three invoices, eleven hundred dollars, since Friday. Then I fix the cause, load what is missing, and run it twice to show that nothing doubles. And I leave the comparison running every morning, in their inbox. If it finds a difference next month, they should hear it from us first.",
      short: "I take it seriously and ask for one number that looks wrong, then follow that record through both systems to see where they split. In parallel I compare the two lists by ID, not by total, which gives missing, extra and different records. I tell the customer what I found the same day, with the size, then fix the cause and load what is missing. Then the comparison runs every morning, in their inbox.",
      points: ["**One example.** Ask which number looks wrong, and follow that record through both systems.", "**Compare by ID.** Not by total, because two mistakes can cancel each other out.", "**Three groups.** Missing, extra and different, and usually one cause explains most of them.", "**Tell them early.** The same day, with the size: how many, how much, since when.", "**Keep checking.** Fix the cause, run it twice to show nothing doubles, and compare every morning."],
      basis: "sample",
      deep: [
        "**Three levels of proof.** Counts catch missing rows. Sums catch wrong amounts. A comparison of the important fields for each ID catches what counts and sums hide, so do that one at least once a day for money. It can't catch a mistake that is the same on both sides.",
        "**Say what can't be matched.** If one side has no email and no phone for a record, no rule will find its twin. Count those records and show them. Show also how the number of customers changes, because sales will ask why it went down.",
        "**A fingerprint for each row.** For wide tables, compute a hash of the important fields on each side and compare the hashes. Format dates and decimals the same way first.",
        "**Tools exist.** AWS Entity Resolution offers matching by rules, by machine learning, or through a data provider [[aws_er]]. AWS DMS can compare every row after a database move [[dms_val]].",
        "**Allow for data on its way.** Compare only records that are older than the slowest normal path, for example 15 minutes.",
        "**Keep the ledger.** For a migration, store old ID, new ID, status and reason for each record."
      ],
      s: "cassi polar",
      own: "a time two reports did not match, and the cause you found.",
      see: "db#t-joins db#t-grouping"
    },
    {
      id: "files",
      group: "integ",
      imp: "less",
      title: "Old systems: files, SFTP and no API",
      why: "SFTP, EDI or CSV is in 3% of the 269 postings, and in 7% of those for solutions and sales engineers. One solutions engineer exercise starts from the XML data of an old banking system [[postings accounts]]. An Ibotta employee names APIs, webhooks and flat files as the daily work of a technical account manager [[b_ibotta]].",
      what: "Many customer systems can only drop a file at night. That is fine. Keep the file as it came, check it before you use it, and stop when it looks wrong.",
      terms: ["managed-file-transfer", "read-replica", "field-map"],
      table: {
        head: ["Way in", "Use it when", "Watch for"],
        rows: [
          ["A file every night over SFTP", "The old system can only export", "Half a file, the same file twice, a new column"],
          ["Read a copy of the database", "They let you in, and there is a copy", "Their tables are no promise. An upgrade breaks you"],
          ["XML or another fixed format", "Banks, insurers, hospitals", "Strict rules and long test phases"],
          ["A robot that clicks through screens", "Nothing else works", "It breaks when a screen changes"],
          ["A person and a template", "Ten records a week", "Fine as version one. Say so"]
        ]
      },
      ex: {
        label: "Worked scenario: the membership file",
        code: "02:00  members_2026-12-22.csv arrives\n   1   Keep the file exactly as it came\n   2   Complete?   The last line says 211,034 rows. We read 211,034\n   3   Sane?       Same columns, no double IDs, size close to yesterday\n   4   Compare with the last list we applied: 41 new, 17 changed, 9 gone\n   5   More than 5% gone? STOP. Keep the last list. Call a person\n   6   Apply the 67 differences in one step\n   7   Send a receipt: 211,034 read, 67 applied, 0 rejected",
        note: "Step 5 is the important one. A wrong filter on their side gives a complete file with a correct last line, and 40,000 people are missing."
      },
      breaks: [
        "**You read the file while it is still arriving.** Ask them to upload under a temporary name and rename it at the end, or to send a small \"done\" file after it.",
        "**The file does not come.** No file means no error, so nobody notices. Alert when it is not there by 03:00.",
        "**Someone opened it in a spreadsheet.** Leading zeros are gone, and long numbers are rounded. Check the length of every ID.",
        "**The project lead asks for real time.** Be honest: a file that comes once a day can't give live answers. Offer a small screen for the few urgent cases."
      ],
      checks: [
        "\"They need to build an API first.\" That can take a year.",
        "Loading the new file over the old list without a comparison.",
        "Sending the file by email."
      ],
      next: [
        { q: "They sent the same file twice.", a: "Nothing happens. The comparison finds zero differences. I also note the file's fingerprint, so I can tell them." },
        { q: "The format changed without notice.", a: "The column check stops the run and tells them which column is new. Yesterday's data stays in use." },
        { q: "Which day does 03/04 mean?", a: "I never guess. The field map says the date format, and I test it with a date after the 12th." }
      ],
      q: "Their system is from 2003 and has no API. How do you integrate?",
      a: "I ask what it can do, because there is almost always something. Can it export a file on a schedule? Is there a copy of the database that we may read? Most old systems can write a file at night, and for many needs that is enough. So the first version is a nightly file over SFTP. We keep each file as it came. Then we check it: all rows there, the right columns, no double IDs. We compare it with the last list we applied and write only the differences, in one step. If a file would remove more than five percent of the records, we stop and call someone, because a wrong export on their side looks just like that. For the few cases that can't wait until tomorrow, a person enters them on a small screen. And I say it openly: this gives you yesterday's truth every morning. If you need more, we talk about the old system's future.",
      short: "I ask what it can do, because most old systems can write a file at night, and for many needs that is enough. So version one is a nightly file over SFTP. We keep each file as it came, check it, and write only the differences. If a file would remove more than five percent of the records, we stop and call someone, and I say openly that this gives yesterday's truth.",
      points: ["**Ask first.** Can it export a file on a schedule, or is there a copy of the database we may read?", "**Nightly file.** Version one is a file over SFTP every night.", "**Keep and check.** Keep each file as it came, and check rows, columns and double IDs.", "**A safety stop.** A file that would remove more than five percent of the records stops the run.", "**Be honest.** It gives yesterday's truth, and a small screen covers the few urgent cases."],
      basis: "sample",
      deep: [
        "**Managed service.** AWS Transfer Family receives files over SFTP, FTPS, FTP and AS2 and stores them in S3 or EFS [[transfer]]. Then a file arrival can start the checks.",
        "**Safe delivery.** Use a key and not a password, accept only the customer's addresses, and delete files from the landing folder after you stored them.",
        "**A stop rule from a real product.** Microsoft Entra has a limit for accidental deletions: above it, an admin must approve before anyone is removed [[entra_delete]]. Copy that idea.",
        "**Text problems.** Agree on UTF-8, the separator, the decimal sign and how an empty value looks. A comma inside a name breaks a file without quotes.",
        "**Way out.** Files are a good first step and a poor last one. Write down what would make the customer move to an API: the number of urgent cases per day, for example."
      ],
      s: "transfer entra_delete",
      own: "a file import that failed, and the check you added after it.",
      see: "web#t-s3-upload"
    },
    {
      id: "apidesign",
      group: "integ",
      imp: "less",
      title: "API design: pages, long jobs, versions, REST or GraphQL",
      why: "REST, GraphQL or an SDK is in 16% of the 269 postings, and at least four employer exercises work with an API or webhooks, among them Cassi, Coframe and Ethyca [[postings accounts]]. One prep site lists one API to design among its 14 system design questions for forward deployed engineers [[qlist_fde]]. Another lists a question credited to Meta on privacy and permissions when you open an API to partners [[qb3_prep_sa]].",
      what: "Sometimes you design the API that the customer will call. Be predictable: lists come in pages, long work gives a job ID, repeats do no harm, and a change never breaks an old client without notice.",
      terms: ["pagination", "long-running-operation", "api-versioning", "idempotency-key", "graphql"],
      table: {
        head: ["Question", "Simple answer", "Why"],
        rows: [
          ["A long list", "Pages with a cursor, for example `after=ord_5512`", "Page numbers skip or repeat rows when data changes"],
          ["A job that takes minutes", "Answer at once with a job ID. Then they ask, or you send a webhook", "Nobody holds a call open for ten minutes"],
          ["A create that is sent twice", "An idempotency key", "One order, not two"],
          ["A change that breaks clients", "A new version. The old one stays for a stated time", "They can plan the work"],
          ["An error", "A code, one sentence, and what to do next", "They fix it without a ticket"],
          ["Which style", "REST for most. GraphQL when each screen needs other fields", "Fewer new things to learn"]
        ]
      },
      ex: {
        label: "Worked scenario: an export that takes five minutes",
        code: "POST /v1/exports                 202  { \"id\": \"exp_81\", \"status\": \"running\" }\n  Idempotency-Key: 7f3c-91aa-...  (a new random value for each export)\nGET  /v1/exports/exp_81          200  { \"status\": \"done\", \"file\": \"...\" }\n                                      or { \"status\": \"failed\", \"reason\": \"...\" }\n\nGET  /v1/orders?limit=100        200  { \"data\": ..., \"next\": \"ord_5512\" }\nGET  /v1/orders?limit=100&after=ord_5512\n\nPOST /v1/orders  { \"qty\": -3 }   422  { \"error\": \"qty_too_small\",\n                                        \"message\": \"qty must be 1 or more\" }",
        note: "Say the reason with each line. \"202 means: I accepted it, and it is not done yet.\""
      },
      breaks: [
        "**One customer asks for everything at once.** Set a largest page, and offer an export for big loads.",
        "**A client depends on something you never promised.** Such as the order of a list. Write down what is promised.",
        "**You add a required field.** Every old client breaks. New fields must be optional."
      ],
      checks: [
        "Putting \"v2\" in every answer. Most changes only add something and need no new version.",
        "\"GraphQL, because it is modern.\"",
        "200 for everything, with the error in the text."
      ],
      next: [
        { q: "REST or GraphQL?", a: "REST, unless clients need very different fields from the same data. GraphQL lets them ask for exactly what they need, but one query can become very heavy, so I limit it." },
        { q: "How do customers sign in to the API?", a: "Server to server: a client ID and a secret, or a key per customer with limited rights and a way to change it without downtime." },
        { q: "Outside partners will build on this API. What stops them from seeing too much?", a: "Each partner gets its own key, with only the scopes it needs, and we can revoke it alone. If it acts for a user, that user agrees on a consent screen, through OAuth. The server sends only the fields that partner needs, and each partner has its own rate limit and a log of every call." },
        { q: "How do you know who still uses the old version?", a: "I log the version and the customer for every call. Then I write to the eleven that are left, and not to everyone." }
      ],
      q: "Design an API that lets a customer export all their orders.",
      a: "I start with how they use it. Say one customer has two million orders and wants them once a month. One call with one answer would time out, so I make it a job. They send a request to create an export, with a date range. We answer right away with an ID. A worker writes the file in the background. They ask for the status with that ID, or we call them when it is done. The answer then holds a link to the file that works for an hour. Each export gets one random value, called an idempotency key, and a repeat carries the same value. So if they send it again after a timeout, they get the first job and not a second one. The customer comes from their sign-in and never from the request, so nobody can export another company's orders. For small, regular reads there is a second way: a list in pages of up to 100, with a cursor, and a filter for \"changed since\". And both are limited per customer, so a large export never slows down the others.",
      short: "Say a customer has two million orders: one call would time out, so the export is a job. They create it with a date range, get an ID at once, and a worker writes the file; when it is done, they get a link that works for an hour. An idempotency key makes a repeat return the first job. The customer comes from their sign-in, never from the request, and each customer has a limit.",
      points: ["**Make it a job.** Answer at once with an ID, and a worker writes the file in the background.", "**Status and link.** They ask with the ID, or we call them, and the answer holds a link that works for an hour.", "**Idempotency key.** A repeat after a timeout gets the first job, not a second one.", "**Customer from sign-in.** Never from the request, so nobody can export another company's orders.", "**Pages and limits.** Small reads use pages of up to 100 with a cursor, and limits are per customer."],
      basis: "sample",
      deep: [
        "**Pages.** Google's API guide: the page size is optional, the service may return fewer than asked, and the page token has no meaning for the client [[aip158]]. Stripe's lists give 10 items by default and 100 at most, with `starting_after` and `ending_before` [[stripe_page]].",
        "**Versions.** GitHub supports the previous version of its REST API for at least 24 months after a new one [[gh_versions]]. Stripe ships monthly versions without breaking changes and two major releases a year [[stripe_version]].",
        "**What breaks a client.** Removing or renaming a field, a new required field, a new meaning for an old value. Adding an optional field does not.",
        "**Two styles with a name.** For long work, Google has a standard shape: an operation that you can ask about until it is done [[aip151]]. With GraphQL, the client asks for exactly the fields it needs [[graphql]]. Caching is harder then, and you must limit how deep a query may go."
      ],
      s: "aip158 stripe_page gh_versions",
      own: "one API you built or used, and what you would change about it.",
      see: "web#t-web-rest web#t-web-methods web#t-web-status web#t-web-styles"
    },
    {
      id: "signin",
      group: "access",
      imp: "less",
      title: "Sign-in and access: company accounts, roles, and a login of your own",
      why: "Sign-in or access control is in 9% of the 269 postings, and only one of our 56 reports and exercises is about sign-in [[postings accounts]]. But a login system is 2 of the 14 system design questions that one prep site lists for forward deployed engineers [[qlist_fde]]. WorkOS says that it assesses \"organization-scoped authorization\" [[workos]]. In the question bank of 2026-12-23, a Blend integration engineer interview had a heavy focus on authentication against authorization, in one report seen only in a search summary [[qb3_blend]].",
      what: "Four separate questions: who are you, do you have an account, which customer do you belong to, and may you do this? Staff of a company use single sign-on (SSO). Private people get a login of your own, or a sign-in service that you rent.",
      terms: ["saml", "oidc", "scim", "oauth-2", "role-based-access", "password-hash", "session-web", "credential-stuffing", "active-directory"],
      table: {
        head: ["Need", "Use", "It does not"],
        rows: [
          ["Staff sign in with the company account", "SSO with SAML or OpenID Connect", "Remove accounts when people leave"],
          ["Accounts come and go on their own", "SCIM", "Sign anyone in"],
          ["Private people sign in", "A sign-in service, or your own login with a slow hash and a second factor", "Prove who the person is in real life"],
          ["An app acts for a person", "OAuth 2.0 with narrow scopes", "Say who the person is. OpenID Connect adds that"],
          ["Two servers talk", "A client ID and secret, or a cloud role", "Prove which person asked"],
          ["What may this person do?", "Roles in your app, checked on the server each time", "Follow from the sign-in by itself"]
        ]
      },
      more: [
        "**A login of your own has six parts:** confirm the email, store a slow hash, start a session with a protected cookie, offer a second factor, send a reset link that works once, and limit the tries. The prompt about the power company goes through all six.",
        "The study guide has the details of OAuth, SAML and SCIM. Here the question is how they fit into a design."
      ],
      ex: {
        label: "Worked scenario: 5,000 people, one sign-in",
        code: "JOIN     HR system --> Identity provider --SCIM--> Our app\n                       group \"nurses\"            account, role \"viewer\"\n\nSIGN IN  Browser --> Our app --> Identity provider --> Our app\n                                 password, second     signed answer: who, which\n                                 factor               company, valid until\n\nWORK     Every request: who is it? which customer? may they do this?\n         Checked on our server, not in the browser.\n\nLEAVE    Identity provider --SCIM: active = false--> Our app\n                                                   ends the open sessions\n         In a hurry: one button that ends all sessions of a person",
        note: "JOIN and LEAVE are the parts that customers' security teams ask about first. SCIM is not instant. Microsoft, for example, tells admins to let a run finish for 20 to 40 minutes [[entra_delete]]."
      },
      breaks: [
        "**Someone left, and still has access.** SSO stops the next sign-in, not the open session. End sessions when SCIM turns the account off, and keep sessions short.",
        "**SSO is down, and the admins are locked out.** Keep one emergency account, store it safely, and send an alert when someone uses it.",
        "**People get too much.** The default role is the smallest one. The customer's admin maps groups to roles."
      ],
      checks: [
        "\"SSO takes care of permissions.\"",
        "Hiding the button and leaving the server open.",
        "\"We keep a list of their passwords.\""
      ],
      next: [
        { q: "SAML or OpenID Connect?", a: "Whichever their identity provider supports well. Many large companies ask for SAML. For a new app I would start with OpenID Connect, because it is simpler to build and test." },
        { q: "They have no identity provider.", a: "Then a sign-in service, or an email link plus a second factor. If I must store passwords, only as slow hashes with a salt." },
        { q: "Would you build the login yourself?", a: "Rarely. A rented service does the resets, the second factor and the defense against attacks. I would build it only if the price for each user or a rule about the data says no to it." },
        { q: "Do they need SCIM from day one?", a: "With 50 people, no. An account can be created at the first sign-in. With 5,000 people and audits, yes, because of the leavers." },
        { q: "Authentication or authorization: what is the difference?", a: "Authentication proves who you are: a password, a second factor, or a signed answer from the company's identity provider. Authorization decides what you may do, here and now: this customer's records, this action. A person can pass the first and still fail the second." },
        { q: "A user signs in fine, but one page refuses them. Which one failed?", a: "Authorization. The server knows who they are, but their role or their customer does not allow that page. I read the server's log for that one request: which user, which customer, and which rule said no." },
        { q: "Their company runs Active Directory. Do we connect to it over LDAP?", a: "Only for an app inside their network. LDAP is the older protocol for reading and checking accounts in a directory, and it means opening their network to us. For a cloud product they usually sync AD to Microsoft Entra ID and sign in with SSO [[qb3_ldap qb3_entra]]. The study guide section APIs and integrations covers both under single sign-on." }
      ],
      q: "A customer with 5,000 employees wants to use our product. How do they sign in?",
      a: "They should use the company account they already have, so nobody gets a new password. We connect to their identity provider with SAML or OpenID Connect. Their system checks the password and the second factor, and sends us a signed answer that says who it is. We check that answer on our server and start a session. Their connection belongs to one customer in our database, so a person from another company can never land in their data. Next I ask how accounts are created and removed. With 5,000 people I would use SCIM: when HR adds someone, the account appears, and when someone leaves, it is switched off and we end the open sessions. Then permissions. Their admin maps groups to our roles, such as viewer or editor, and the default is the smallest one. Our server checks the role on every request. I would start with one department in test mode, and keep one emergency account in case the sign-in itself breaks.",
      short: "With the company account they already have: we connect to their identity provider with SAML or OpenID Connect and check its signed answer on our server. With 5,000 people I would use SCIM, so accounts appear when HR adds someone and are switched off when someone leaves. Their admin maps groups to our roles, the default is the smallest, and our server checks the role on every request.",
      points: ["**Company account.** SSO with SAML or OpenID Connect, so nobody gets a new password.", "**Check on the server.** Check the signed answer, and tie the connection to one customer.", "**SCIM.** Accounts appear when HR adds someone, and leavers are switched off and their sessions ended.", "**Roles.** Their admin maps groups to our roles, and the default is the smallest one.", "**Safe start.** One department in test mode, and one emergency account."],
      basis: "sample",
      deep: [
        "**How they relate.** OAuth 2.0 lets an app act with limited rights. OpenID Connect sits on top of it and adds who the person is, as a signed token [[oidc]].",
        "**Deny by default.** Two OWASP rules help in a design answer: nothing is allowed unless a rule allows it, and permissions are checked on every request [[owasp_authz]].",
        "**Storing passwords.** Argon2id first, and scrypt if you can't use it. bcrypt is for older systems. Each password gets its own salt. Fast hashes such as SHA-256 are not suitable [[owasp_pass]].",
        "**Password rules.** The US standard asks for at least 15 characters when a password is used alone, and 8 with a second factor. No rules about symbols, no change by date, but a check against a list of known bad passwords [[nist_pw]].",
        "**The session.** Keep it on the server, and put only its ID in a cookie. `HttpOnly` hides the cookie from scripts, `Secure` allows only HTTPS, `SameSite` limits calls from other sites. Make a new ID after each sign-in [[owasp_session]].",
        "**The reset link.** The answer is the same whether the account exists or not. The link works once and ends soon, and nothing changes before it is used [[owasp_reset]].",
        "**Stolen password lists.** Attackers try pairs from other leaks. OWASP calls a second factor the best defense [[owasp_stuff]]. Count wrong tries for each account, and not only for each address.",
        "**Leaving is the hard part.** SCIM exists because accounts must be created, changed and switched off in many apps [[okta_scim]]. Ask how fast a removed person must lose access: minutes or a day? That decides the length of a session."
      ],
      s: "oidc okta_scim owasp_authz",
      own: "a sign-in you connected or built, or a set of roles you used, and who could see what.",
      see: "web#t-web-cookies web#t-web-oauth web#t-sso web#t-crypto web#t-web-attacks"
    },
    {
      id: "tenants",
      group: "access",
      imp: "more",
      title: "Many customers, one product: nobody sees another's data",
      why: "The word multi-tenant is in only 1% of the 269 postings. But two of the few employers that publish what they grade name it: Cassi with \"Multi-tenant isolation\", and WorkOS with \"organization-scoped authorization\" [[postings cassi workos]]. For any product with more than one customer, say one sentence about it: \"The server checks who the person belongs to, and the customer's ID is part of every query.\"",
      what: "A tenant is one customer inside a shared product. Every row, file, cache entry, search and job must carry the customer's ID, and the server must check that the signed-in person belongs to that customer.",
      terms: ["tenant", "tenant-isolation", "role-based-access", "blast-radius"],
      table: {
        head: ["Model", "How", "Good", "Price"],
        rows: [
          ["Silo", "Each customer has their own database or account", "Strong separation, easy to delete", "More to run and to pay"],
          ["Pool", "One database, the customer ID on every row", "Cheap, one upgrade for all", "One missing filter shows the wrong data"],
          ["Bridge", "Some parts are shared, some are separate, such as one app for all and one database for each", "Strong separation where it counts", "Two ways to run it"]
        ]
      },
      more: [
        "AWS uses the names silo, pool and bridge, and a bridge splits by part of the system [[saas_models]]. If one bank gets a copy of everything and all the others share, that is a mix by customer. Many products do that too."
      ],
      ex: {
        label: "Worked scenario: where a leak can happen",
        code: "Request --> Who is it, and does this person belong to this customer?\n   |        An ID in the address or a header is only a request\n   |\n   +--> Database   WHERE customer_id = ...   plus a rule in the database\n   +--> Cache      key = customer + user + page\n   +--> Files      folder per customer, checked before each link\n   +--> Search     the filter is part of the search\n   +--> Jobs       the message carries the customer, the worker checks it\n   +--> AI         only this customer's passages reach the prompt\n   +--> Reports    no query without a customer, except for our own admins",
        note: "Walk down this list in the interview. Many people stop after the database."
      },
      breaks: [
        "**An unknown customer gets a default.** A new record has no mapping, so it lands with customer number 1. Refuse it and alert. Never guess.",
        "**Someone changes the ID in the address.** `/invoices/882` becomes `/invoices/883`. Check the owner on the server for every record.",
        "**One customer slows down all the others.** Limits per customer, and a separate queue for the largest.",
        "**Our own support staff sees everything.** Give access for one hour, with a reason, and log it."
      ],
      checks: [
        "\"Each customer signs in, so it is separate.\" Sign-in is not isolation.",
        "A filter that each developer must remember to add.",
        "A shared cache key without the customer."
      ],
      next: [
        { q: "A bank wants its own database.", a: "Possible, for a price. The same code runs for both, and only a setting says which database. I would not build a second product." },
        { q: "How do you test it?", a: "Two test customers in every test. Customer A asks for B's record and must get \"not found\"." },
        { q: "Which places do you test besides the API?", a: "Every place where data leaves in another shape: search, exports, reports, caches, file links, emails and background jobs. Those are often written later, by someone who did not think of the customer ID." },
        { q: "Who makes sure new code does not skip the check?", a: "The code, more than people. Every query goes through one helper that adds the customer ID, and the database applies its own rule to each row. The test with two customers runs on every change, so a new page that leaks fails before release." },
        { q: "One customer saw another's invoice. First step?", a: "I switch that page off and call our security lead at the same moment, because a legal clock may be running. Then we find out from the logs who saw what, and we keep those logs." }
      ],
      q: "We have 200 customers in one database. How do you keep their data apart?",
      a: "One rule first: an ID in the address or a form is only a request, because a user can change it. The server checks that the signed-in person belongs to that customer, and only then uses the ID. Then the ID is part of everything. Every table has it, and every query filters on it. I do not want each developer to remember that, so it sits in one place in the code, and the database has its own rule as a second lock. If a developer forgets the filter, the database still shows only this customer's rows, and if no customer is set, it shows none. The same goes for the places people forget: cache keys, files, search, background jobs and exports. In the tests there are always two customers, and one tries to read the other's records. For most customers, sharing one database is fine and cheap. A bank or a hospital may ask for its own. I would offer that with the same code and a different setting. And each customer gets a limit, so that one large import does not slow down the other 199.",
      short: "An ID in the address or a form is only a request, so the server checks that the signed-in person belongs to that customer. Every table has the customer ID and every query filters on it, from one place in the code, with a database rule as a second lock. The same goes for caches, files, search, jobs and exports. Tests always use two customers, and one tries to read the other's records.",
      points: ["**Never trust the ID.** The server checks that the signed-in person belongs to that customer.", "**ID everywhere.** Every table has it, and every query filters on it, from one place in the code.", "**Second lock.** A database rule shows only this customer's rows, and none if no customer is set.", "**Forgotten places.** Cache keys, files, search, background jobs and exports carry the ID too.", "**Two-customer tests.** In every test, one customer tries to read the other's records."],
      basis: "sample",
      deep: [
        "**Sign-in is not isolation.** AWS makes the same point: a user can be signed in and authorized and still reach another tenant's data if nothing else stops them [[saas_iso]].",
        "**Row rules in PostgreSQL.** When row security is on and no policy fits, no rows are visible. But table owners, superusers and roles with `BYPASSRLS` skip the rules, so the app must not connect as the owner [[pg_rls]]. Set the customer again inside every transaction, because a connection from the pool can still carry the last customer [[owasp_tenant]].",
        "**Do not trust the header.** OWASP calls a customer ID sent by the client an untrusted selector. Set the tenant early in the request, from verified data, and refuse a request without one [[owasp_tenant]].",
        "**Moving a customer.** Plan for \"export and delete customer 57\". It is easy in a silo. In a pool you need the ID on every table, or you will miss one."
      ],
      s: "cassi saas_iso owasp_tenant",
      own: "how a product you worked on kept customers or teams apart."
    },
    {
      id: "security",
      group: "access",
      imp: "more",
      title: "The security review: what data, where, who, how long",
      why: "Security or compliance is in a quarter of the 269 postings, and in 40% of those for architects and similar roles [[postings]]. The case that GitLab publishes for its architect panel is about risk and automated compliance at a financial company [[gitlabpanel]]. Expect it as a follow-up in other rounds too: some of this data is sensitive, so what changes? A prep site lists a question credited to AWS on how to secure a public S3 bucket that holds sensitive data [[qb3_prep_sa]].",
      what: "Before a large customer goes live, their security team asks questions. A good design already has the answers: a short list of fields, a map of every copy, and a date when each copy is gone.",
      terms: ["security-questionnaire", "soc-2-report", "audit-log", "encryption-at-rest", "data-residency", "business-associate-agreement", "fedramp", "s3-block-public-access", "sbom"],
      table: {
        head: ["They ask", "Your answer", "Example"],
        rows: [
          ["Which data?", "A list of fields, and what we leave out", "\"Name and order. No birth date.\""],
          ["Where is it?", "Region, every copy, every outside service", "\"US East, and the backups too.\""],
          ["Who can see it?", "Roles, our support staff, the logs", "\"Two people, for one hour, with a reason.\""],
          ["How long?", "Days for each copy, and how it is erased", "\"Raw events for 30 days.\""],
          ["How is it protected?", "Encrypted on the way and at rest, keys in a secret store", "\"No keys in the code.\""],
          ["What is the proof?", "An audit report, a test, answers to their list", "\"A SOC 2 report and last year's test.\""],
          ["And if something happens?", "Who calls whom, and how fast", "\"Your contact hears from us within a day.\""]
        ]
      },
      more: [
        "You are not their lawyer. Say what you would check, and with whom."
      ],
      ex: {
        label: "Worked scenario: notes from a clinic, and an AI service",
        code: "Clinic app --name, birth date, note--> Our intake --> Database\n                                          |           US, encrypted, 90 days\n                                          v\n                               Remove name and birth date\n                                          |\n                                          v\n                               AI service --> Draft --> Clinician approves\n                               no training on it, contract signed\n\nThe map answers: Which copy holds a name? Who can open it? When is it gone?\nEasy to forget: logs, error reports, backups, test systems, exports.\nThe note itself can still name the patient. So it stays patient data.",
        note: "Draw this map early. It often shows that you can leave a field out, and that shortens the review."
      },
      breaks: [
        "**The review starts at the end.** It can take weeks. Ask in the first meeting who must approve, and send them the map early.",
        "**Real data in the test system.** Use invented records. If you can't, protect the test system like the real one.",
        "**Personal data in the logs.** Log IDs and not names. Check one day of logs before the launch.",
        "**A key is in the wrong place.** In a web page, in a phone app, in the repository, in a prompt. Move it to a secret store on the server, and make a new one, because the old one counts as known.",
        "**A new outside service in month three.** Each one needs the same questions again. Keep a list."
      ],
      checks: [
        "\"It is all encrypted.\" Encrypted, and who has the key?",
        "\"The cloud provider is certified, so we are.\" Part of the work stays with you.",
        "Inventing a legal answer."
      ],
      next: [
        { q: "This data may not leave the country.", a: "I go box by box: storage, queue, logs, backups, the AI service, and our support staff. Then I ask which fields the rule covers. Removing them early may be cheaper than moving everything." },
        { q: "They are a hospital in the US.", a: "Then HIPAA probably applies. The hospital signs a business associate agreement with us. We sign one with each service that touches patient data, such as the cloud and the AI service. Their privacy officer confirms it." },
        { q: "They are a federal agency.", a: "Then I ask early about FedRAMP, because it can decide which cloud services we may use at all." },
        { q: "Our staff already paste customer data into a public AI tool.", a: "A ban alone will not stop it, because the tool helps them. I would give them one that is approved, with a contract, and say in one line what may go in. Then I look at which data has already left." },
        { q: "You find a storage bucket that anyone can read, and it holds contracts. What do you do in the first hour?", a: "I turn on Block Public Access for the bucket, which overrides any policy or access list that makes it public, and tell the security lead at once, because it may be a breach. Then I give the people who needed it a safer way: links that expire, or CloudFront in front of a bucket that stays private [[qb3_s3block s3_presign]]." },
        { q: "Can you tell who downloaded the files?", a: "Only if reads were logged. CloudTrail does not log reads of objects by default: those data events must be turned on, and they cost extra. If neither they nor the bucket's access logs were on, I say that we can't know, and the customer treats it as a possible leak [[qb3_s3trail]]." },
        { q: "How do you stop it from happening again?", a: "Block Public Access for every account, set once for the whole organization, so one bucket can't open up again. An alert from IAM Access Analyzer when anything becomes public. And one reviewed way to share files that must go out [[qb3_s3block]]." },
        { q: "A flaw is announced today in an open source library that you use. What do you do?", a: "Four steps. Find every place it runs, from the list of components in each build, the SBOM. Reduce the risk until a fix exists, for example turn off the feature that uses it. Patch, and let the scans confirm. Tell customers whether they were exposed. The study guide section DevSecOps and CI/CD (GitLab) has the details." }
      ],
      q: "Our security team has to approve this. What will they ask, and what do you tell them?",
      a: "I would bring one page with me. At the top is a map: every place where the data is stored, including the backups and the logs, and every outside service that sees it. Below it is the list of fields, and what we decided to leave out, because data that we do not have can't leak. Then the people: who in your company sees what, and that our support staff get access only for an hour, with a reason, and it is logged. Then time: how many days each copy lives, and how we erase a person. Then the basics: encrypted on the way and at rest, one sign-in with your accounts, keys in a secret store. I would add the audit report, and who calls you if something goes wrong, and how fast. And I would say what I don't know yet. Two questions go back to them: which rule applies to this data, and who has to sign? I would ask those in week one, because the answer can change the design.",
      short: "I bring one page: a map of every place the data is stored, including backups and logs, every outside service, and the fields we keep and leave out. Then who sees what, how long each copy lives, and the basics: encryption, one sign-in, keys in a secret store, and the audit report. In week one I ask which rule applies and who has to sign, because that can change the design.",
      points: ["**A data map.** Every place the data is stored, including backups and logs, and every outside service.", "**Fewer fields.** List the fields and what we leave out, because data we do not have can't leak.", "**People and time.** Who sees what, support access for an hour, and how long each copy lives.", "**The basics.** Encrypted on the way and at rest, one sign-in, and keys in a secret store.", "**Ask early.** Which rule applies and who has to sign, in week one."],
      basis: "sample",
      deep: [
        "**Shared responsibility.** AWS protects the cloud itself. The customer is responsible for what they put in it: systems, settings and access [[aws_srm]]. The same split goes for your product, so write down who does what.",
        "**SOC reports.** They are examination reports by an independent third party about a company's controls [[aws_soc]]. A Type 2 report covers a period, often 12 months, and tests that the controls worked. A Type 1 report looks at one date only [[ms_soc2]]. Ask which one they need.",
        "**HIPAA.** There is no HIPAA certification for a cloud provider. A business associate addendum is the contract that is needed when a cloud provider handles protected health information [[aws_hipaa]].",
        "**FedRAMP.** The US government's program that checks and certifies the security of cloud services. Each agency still authorizes its own use of a service [[fedramp]]. It matters in Northern Virginia, where many customers are agencies or work for them.",
        "**A wish that is not safe.** Name the harm in one sentence, and offer a safe way with nearly the same effort. \"If the key is in the page, every visitor can read it. Our server can make the call, and it takes the same day of work.\"",
        "**Questions with no clear answer.** \"I will find out by Thursday\" is a good answer, if you write it down and do it."
      ],
      s: "postings aws_srm aws_soc aws_hipaa qb3_s3block qb3_s3trail",
      own: "sensitive data you worked with, and what you left out or hid.",
      see: "se#t-rfp web#t-web-attacks devops#t-cisecret"
    },
    {
      id: "network",
      group: "access",
      imp: "less",
      title: "Private access, and a version in the customer's own cloud",
      why: "The customer's own cloud or data center is in 9% of the 269 postings, and private access is the heart of one of our 16 exercises and one of three parts in another [[postings accounts]]. The networking guide on this site has the details. A prep site lists a question for AWS solutions architects on laying out networks for production, staging and development [[qb3_prep_sa]].",
      what: "Some customers do not allow a connection over the public internet, or want the product to run in their own account. Ask what the rule really says, then take the lightest option that meets it.",
      terms: ["ip-allowlist", "privatelink", "external-id", "customer-cloud"],
      table: {
        head: ["They say", "Option", "Price"],
        rows: [
          ["\"No public internet between us\"", "A private connection inside the cloud, such as AWS PrivateLink", "Setup on both sides, and it fits best in the same cloud"],
          ["\"We open no port for you\"", "A small connector on their side that only calls out", "Your software on their machine: updates, monitoring"],
          ["\"Read our AWS account\"", "A role they create for you, with an external ID", "They must do the setup. No shared keys"],
          ["\"It must run in our account\"", "Deploy the product into their cloud", "You can't see it. Updates and support are harder"],
          ["\"No outside AI service\"", "A model that you reach privately in their cloud, such as Amazon Bedrock", "Maybe a smaller choice of models"]
        ]
      },
      ex: {
        label: "Worked scenario: an old system behind a firewall",
        code: "THEIR NETWORK                                OUR CLOUD\nOld ERP <-- Connector ---calls out, 443---> Gateway --> Queue --> Worker\n               |                               |\n               +-- reads three tables          +-- one identity per connector\n\nNo port is open on their side.\nThe connector is one small program. It updates itself at a time they choose.\nNo sign of life for 10 minutes: we alert, and tell their admin.",
        note: "Their firewall team usually says yes to \"it only calls out, to one address, on 443\"."
      },
      breaks: [
        "**The connector stops, and nobody notices.** It sends a sign of life every minute. Silence is an alarm.",
        "**Ten customers run ten versions.** Agree that the newest two versions are supported, and show each customer's version on one page.",
        "**You can't debug it.** Ask for one button that collects logs without personal data, which their admin sends to you."
      ],
      checks: [
        "Asking them to open a port to their database.",
        "Shared access keys in an email.",
        "Saying yes to \"in our account\" in the first meeting, without the price."
      ],
      next: [
        { q: "Why do they want it in their own account?", a: "I ask. Often the reason is one rule about one kind of data. Then a private connection or leaving out two fields may be enough." },
        { q: "What does it cost us?", a: "A second way to deliver: install, update, watch and support it without seeing it. I would only do it for a customer who pays for that." },
        { q: "How do you update it?", a: "The same version as everyone else, as a container and a template. They choose the evening. We test it in a copy first." },
        { q: "The team wants production, staging and development. How do you lay out the networks?", a: "One AWS account for each, or at least one VPC each, so that a mistake in development stays there [[qb6_accts]]. Address ranges planned up front that never overlap, because overlapping VPCs can't be peered later [[qb6_ipplan qb6_peer]]. No route from staging or development into production. And one template builds all three, with the range as a parameter [[qb6_cfn]]." },
        { q: "All three need the shared tools, such as logging and the build server. How, without a path between them?", a: "A Transit Gateway with two route tables. The environment VPCs use one that has routes to the shared services VPC, and none to each other. The shared services VPC uses the second, which knows every environment. So all reach the tools, and a packet from staging to production finds no route and is blocked [[qb6_tgw]]." }
      ],
      q: "The customer says that no data may leave their network. What do you do?",
      a: "First I ask what the rule says, word for word, and who wrote it. \"No data\" often means one kind of data, or it means not over the public internet. The answers lead to three different designs. If they only mean the public internet, we use a private connection between their cloud account and ours. If some fields must stay, a small program on their side removes those fields before anything is sent. It only calls out, so they open no port. If really everything must stay, the product has to run in their own account. That is possible, and I tell them the price: they give us a place to install it, updates need a date, and support takes longer, because we can't look inside. I would offer the first two, with a drawing for their security team, before I talk about the third. Most of the work is finding out which of the three they mean.",
      short: "First I ask what the rule says, word for word, and who wrote it. If it means no public internet, we use a private connection between their cloud account and ours. If some fields must stay, a small program on their side removes them and only calls out. If everything must stay, the product runs in their own account, and I name the price: updates need a date and support takes longer.",
      points: ["**Read the rule.** Ask for its exact words, and who wrote it.", "**No public internet.** A private connection between their cloud account and ours.", "**Some fields stay.** A small program on their side removes them and only calls out.", "**Everything stays.** The product runs in their account, so updates need a date and support takes longer.", "**Lightest first.** Offer the first two options, with a drawing for their security team."],
      basis: "sample",
      deep: [
        "**PrivateLink.** It connects a private network to a service without an internet gateway, a NAT device, a public IP address or a VPN [[privatelink]]. Amazon Bedrock can be reached this way [[bedrock_vpc]].",
        "**A role and not a key.** For access to a customer's AWS account, they create a role that you may use. The external ID stops another customer from tricking your product into using that role. This is called the confused deputy problem. You make the ID, not the customer. It is not a secret, but it must be different for each customer [[iam_third]].",
        "**Test the lock.** AWS advises testing the role both with and without the right external ID. If it works without, do not store that role until they fix it [[iam_third]].",
        "**Compare honestly.** Set your way next to the others: an open port, a VPN, a relay, a private connection. For each: who can reach it, who runs it, what breaks.",
        "**Keep one product.** One build, one template, settings per customer. The day a customer's version differs in code, you own two products.",
        "**Why accounts, not only VPCs.** An account is a hard line around permissions, costs and service quotas. AWS suggests separate accounts for production and the rest, so that a problem or a wrong setting in one stays there, and a test can't use up production's quota [[qb6_accts]].",
        "**Plan the ranges with a tool.** AWS advises planning every range up front, the same way for each environment and Region, and preventing overlaps on purpose. Amazon VPC IP Address Manager (IPAM) can hand out ranges to VPCs across accounts and Regions [[qb6_ipplan]].",
        "**One template, three environments.** CloudFormation's own advice: reuse one template for development, test and production, and let parameters, mappings and conditions set what differs, such as a cheaper instance type in development [[qb6_cfn]]."
      ],
      s: "privatelink iam_third",
      own: "a network rule that changed one of your designs.",
      see: "network#t-ife network#t-s2s network#t-overlap network#t-tgw network#t-vpc"
    }
  ]);
})();

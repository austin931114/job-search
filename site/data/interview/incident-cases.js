// Incidents and customer advice interview guide, part 4: role plays, then quick questions, easy to hard. All are original, and the numbers in them are examples.
(function () {
  var G = window.INTERVIEW.incident;
  G.scenarioGroups = [{ id: "calls", title: "Calls from customers" }];
  G.scenarios = [
    { id: "p-down", group: "calls", imp: "more", title: "The checkout is down", says: "Our checkout is down! We don't know why. Do something!",
      first: "Since when, and what changed in the hour before that?",
      steps: [
        "Say who leads, and ask for one contact on their side who can decide.",
        "Check how big it is: all checkouts or some? One country, one payment type, one app version?",
        "If a release or a setting changed: ask them to roll it back now, and save the logs first.",
        "If nothing changed: follow one failed checkout from the browser to the database, and find the last part that answered.",
        "Look at the parts that others own: the payment partner, and the AWS Health Dashboard for your account. [[health_dash]]"
      ],
      fix: "Get checkout working by the shortest safe way: roll back, switch over, or turn off the broken part. Find the cause after that, with the evidence you saved.",
      tell: "Checkout has failed for about a third of your customers since 10:05. Your team rolled back the 10:00 release, and the errors are falling. I'll write again at 10:30, whatever we know by then." },
    { id: "p-blame", group: "calls", imp: "more", title: "\"It's an AWS problem\"", says: "This is an AWS problem. We didn't change anything.",
      first: "\"That's possible, so let's check both sides at the same time. When was the last good moment?\"",
      steps: [
        "Look at the AWS Health Dashboard, for the public events and for their account. [[health_dash]]",
        "Look for changes nobody counts as changes: an expired certificate or secret, a full disk, a quota, more traffic, a new version of a library.",
        "CloudTrail shows who changed which AWS setting, and when. [[o_trail]]",
        "Compare a call that works with one that fails. Where do they first differ?"
      ],
      fix: "Show what you found, with times, and without the word \"fault\". If it is on AWS's side, say so at once, and give them a way around it.",
      tell: "You're right that nobody made a release. The certificate on your server ran out at midnight, and that looks the same from outside. Your team has just renewed it. Let's set an alarm for 30 days before the next date." },
    { id: "p-why", group: "calls", imp: "more", title: "The director wants the cause today",
      says: "It works again. But my director wants the root cause today.",
      first: "What does the director need today: a full report, or enough to be sure that it won't happen tonight?",
      steps: [
        "Split it in three: what we know, what we think, and what we're still checking.",
        "Give the timeline: when it started, when it was noticed, when it stopped.",
        "Say what protects them right now, until the real fix is in.",
        "Give a date for the full review, and keep it."
      ],
      fix: "Send a short first note today. Do the full review in the next days, with several causes, owners and dates. [[wa_pia]]",
      tell: "What we know: the new release sent twice as many calls to the database. What we don't know yet: why the test didn't catch it. Tonight you're safe, because the old release is running. You'll have the full report on Thursday." },
    { id: "p-repeat", group: "calls", imp: "more", title: "The third time this quarter", says: "This is the third time this quarter!",
      first: "\"Then fixing it a third time isn't enough. Can we look at all three side by side?\"",
      steps: [
        "Put the three incidents next to each other: the trigger, how you noticed, how long it took, what was fixed.",
        "Were the actions from the first two reviews really done? Ask for the date of each one.",
        "Look for what the three share. It's often not the bug. It may be the missing test, the late alarm or the slow rollback."
      ],
      fix: "Pick the one change that would have made all three smaller, give it an owner and a date, and look at it again together in two weeks. [[wa_pia]]",
      tell: "You're right, and I'm not going to promise that nothing will ever break. The three had different bugs, but each time it took 40 minutes to notice. So the first thing we fix is the alarm. I'll show you a test of it next Tuesday." },
    { id: "p-delete", group: "calls", imp: "more", title: "The production table is gone",
      says: "Someone deleted the production table. Please say you have a copy!",
      first: "Which table, at what time exactly, and is the app still writing somewhere?",
      steps: [
        "Stop the harm: pause the jobs and the app parts that write to it, or that would fill a new, empty table.",
        "Find what exists: point-in-time recovery, a backup, a copy, an export. [[ddb_pitr rds_pitr]]",
        "Choose a moment just before the delete. A deleted DynamoDB table has only one: the copy that AWS makes at the delete, if point-in-time recovery was on, and keeps for 35 days. A restore makes a new table or a new database, not the old one in place. [[ddb_pitr rds_pitr]]",
        "Check the restored data: the number of rows, the newest record, one known customer. Then set up what a DynamoDB restore leaves out, such as alarms, scaling and point-in-time recovery itself. [[ddb_pitrtut]]",
        "DynamoDB: point the app to the new table. Relational database: copy only the lost table back, because the rest of the restored database is old too. Then find out what was lost between that moment and now."
      ],
      fix: "Restore, check, switch. Afterwards: turn on deletion protection (for a DynamoDB table, or for a whole RDS database), take the delete right away from normal work accounts, and practice a restore.",
      tell: "The table can come back as it was at 14:02, just before the delete. I can't promise a time yet, because it's restored as a new table and has to be checked first. My next update is at 14:30. Please don't enter orders until I write that it's ready." },
    { id: "p-partner", group: "calls", imp: "more", title: "A partner is down", says: "Our payment partner is down. Can you fix it?",
      first: "What happens in your shop right now when a payment fails: does the page wait, or does the customer get a clear message?",
      steps: [
        "Confirm it: call the partner directly, and look at their status page.",
        "Look at how your own system behaves. Does it wait for a long time, and fill up?",
        "Can orders be saved now and paid later? Is there a second way to pay?",
        "When the partner comes back, will all the waiting payments hit them at the same second?"
      ],
      fix: "You can't fix the partner. You can shorten the timeout, show a clear message, save the orders in a queue, and let them go slowly when the partner is back. Each payment needs a unique key, so that nobody pays twice. [[wa_timeout wa_degrade wa_retry]]",
      tell: "The problem is at your payment partner, and we can't repair that. What we can do: your shop now saves the orders and tells customers that they'll be charged later. Nothing is lost, and the rest of the site is fast again." },
    { id: "p-again", group: "calls", imp: "more", title: "The third person to ask", says: "I've explained this to three people already!",
      first: "\"I'm sorry, that shouldn't happen. Here's what I've read. Please stop me if something's wrong.\"",
      steps: [
        "Read the whole case before you speak. It takes three minutes.",
        "Sum it up in four sentences: the effect, since when, what was tried, what was ruled out.",
        "Ask only for what is really missing, and say why you need it.",
        "Say that you'll stay on it, and give the next step with a time."
      ],
      fix: "Own the case until it's closed. If someone else must join, write the handover yourself, and stay in the call for the first minutes. [[wa_escal]]",
      tell: "Uploads have failed for your European users since 9:12, a rollback didn't help, and DNS is fine. So I don't need any of that again. I need one thing: the time of a failed upload in the last ten minutes. I'm staying on this until it works." },
    { id: "p-zone", group: "calls", imp: "less", title: "One in three requests is slow",
      says: "Some requests are slow, and your status page is green.",
      first: "How many are slow, and what do the slow ones share? One server, one zone, one kind of request?",
      steps: [
        "Split the times by target and by Availability Zone. One bad zone hides in a good average.",
        "One zone is slow: is it the servers there, or calls from there to another part?",
        "Does the AWS Health Dashboard of your account show something that the public page doesn't? [[health_dash]]",
        "Can the other zones carry all the traffic?"
      ],
      fix: "Take the slow zone out of the rotation first, if the others have room. Then study it without hurry. That's what several zones are for. [[wa_static]]",
      tell: "About one in three requests is slow, and all of those go through one zone. Your team has moved the traffic to the other two, and it's fast again. Now we'll find out what's wrong with the third." }
  ];
  G.practice = [
    { same: "sup-dep-incident", level: "easy", imp: "more", q: "What's the difference between stopping the harm and fixing the cause?",
      a: "Stopping the harm, called mitigation, gets users working again, for example by a rollback. Fixing the cause keeps it from coming back. You need both, in that order." },
    { same: "incident#res-dr", level: "easy", imp: "more", q: "\"We can lose five minutes of orders, but not more.\" Is that RTO or RPO?",
      a: "RPO, because it's about data. RTO is about how long you may be down. [[wa_rto]]" },
    { at: "survive", level: "easy", imp: "more", q: "A database runs in two zones. What does that protect against, and what not?",
      a: "It protects against the loss of a zone or of the main database server. It doesn't protect against a deleted table or a bad release, because the copy follows at once. [[rds_multiaz]]" },
    { same: "incident#adv-review", level: "easy", imp: "more", q: "Name the six pillars of the Well-Architected Framework.",
      a: "Operational excellence, security, reliability, performance efficiency, cost optimization and sustainability. If you forget one, say what it's about: \"and one is about using less energy\". [[wa_def]]" },
    { same: "incident#inc-update", level: "easy", imp: "more", q: "What goes into the first message after an outage starts?",
      a: "Who is affected and since when, what you're doing, and the time of the next message. No guess about the cause." },
    { at: "tam-account", level: "easy", imp: "less", q: "What is a business review with a customer, and what isn't it?",
      a: "A planned meeting with the customer's leaders, each quarter or each year, that looks back at their results and agrees on the next goals. It isn't a sales pitch, and it isn't a list of every ticket. In interviews for a Technical Account Manager job it can come up as a task, but candidates rarely report it. [[gl_ebr]]" },
    { at: "incident", level: "medium", imp: "more", q: "The error graph is back to normal. Can you close the incident?",
      a: "Not yet. Watch it through a busy hour, look for work that was lost, such as failed orders, tell the customer, and set a date for the review." },
    { at: "postmortem", level: "medium", imp: "more", q: "The alarm came 40 minutes after the first failed order. What do you change?",
      a: "Alarm on what users feel, such as failed orders per minute, and not only on servers. Then test the alarm by causing the failure on purpose." },
    { at: "survive", level: "medium", imp: "more", q: "Two zones, each 80 percent busy. One is lost. What happens?",
      a: "The other one would need 160 percent, so it fails too. With two zones, neither may go over 50 percent. [[wa_static]]" },
    { at: "survive", level: "medium", imp: "more", q: "The recovery test took three hours, and the RTO is one hour. What do you tell the customer?",
      a: "That the plan and the promise don't fit. Either they accept three hours, or they pay for a faster plan. Before that, look at which step took the longest. Often it's the restore. [[wa_drtest]]" },
    { same: "incident#res-dr", level: "medium", imp: "more", q: "How do you test a recovery plan without a big risk?",
      a: "In steps. First restore a backup into an empty place and check the data. Then switch over a test system. Then do the real switch at a quiet hour, with a way back. [[wa_drtest]]" },
    { same: "incident#adv-trade", level: "medium", imp: "more", q: "Name a case where two pillars pull in different directions.",
      a: "A spare zone makes the system more reliable, and it costs money every day. Checking all traffic makes it safer, and it adds delay. Say which one this customer needs more, and why. But don't give security away: look for the lightest check that still does the job. [[wa_trade wa_sect]]" },
    { same: "devops#slo", level: "medium", imp: "less", q: "A customer promises 99.9 percent. How long may they be down in a month?",
      a: "About 43 minutes. A month has roughly 43,000 minutes, and 0.1 percent of that is 43." },
    { at: "postmortem", level: "medium", imp: "more", q: "The broken server was replaced, and its logs are gone. What do you learn from that?",
      a: "Logs must leave the server at once, to one central place. And before you replace something, take what you need from it." },
    { at: "patterns", level: "hard", imp: "more", q: "You tried again, and it worked. Is the case closed?",
      a: "No. A second try hides the cause, and it'll be back. Note the time and the request ID, and find out how often it happens. Then decide if it's worth more work." },
    { at: "incident", level: "hard", imp: "more", q: "Your rollback made it worse. What now?",
      a: "Say so at once, and stop. Go to the last state that you know worked, and ask what else changed with the release, such as the database. Then one change at a time." },
    { at: "incident", level: "hard", imp: "more", q: "Two teams each say that it's the other one's fault. How do you end that?",
      a: "Take one failed request and follow it through both systems, in one call with both teams. The first place where it goes wrong decides, not the louder voice." },
    { at: "risk", level: "hard", imp: "more", q: "The customer's own fix works, but you think it's dangerous. What do you do?",
      a: "Say it clearly: when it breaks, and what that would cost. Offer a safer way. It's their system, so they decide, and you write down what was decided." },
    { at: "survive", level: "hard", imp: "more", q: "A quota blocks tonight's launch, and raising it may take days. What can you still do?",
      a: "Use less of it. Put a queue in front, switch off extras, cache more, or let users in step by step. Ask for the increase anyway, with the business reason in it, and contact AWS Support too, because the request alone gets no priority. [[wa_quota quota_req]]" },
    { at: "survive", level: "hard", imp: "less", q: "Why might a second Region make a system less reliable?",
      a: "There's more that can go wrong: two setups that drift apart, data that lags behind, and a switch that nobody has practiced. It only helps if it's tested. [[wa_multi]]" },
    { same: "incident#ai-work", level: "hard", imp: "more", q: "An AI tool gives you a likely root cause during an outage. What do you do with it?",
      a: "Treat it as an idea from a colleague who may be wrong. Ask for the evidence, check that one log line or graph yourself, and only then act. [[wa_ai]]" }
  ];
})();

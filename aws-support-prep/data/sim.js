// Work simulation practice. Original scenarios. Not Amazon's test content.
// Types: judge (pick most and least effective), mc (one best answer), rank (order the items), write (written reply).
window.SIM = [

/* ---------- judge ---------- */
{ id: 'j01', type: 'judge', title: 'Production is down and the customer is angry',
  scenario: 'A customer writes for the third time in 20 minutes: "Our checkout has been DOWN for 40 minutes. Nobody is helping us. This is unacceptable." You just picked up the case. The earlier engineer left one note: "RDS instance, connection errors."',
  options: [
    { t: 'Reply now: say you own the case, state what you know, ask for the DB instance ID, Region, and exact error text, give one check to run now, and say when your next update will come.', why: 'Best. It shows ownership, moves the diagnosis forward, and tells the customer when to expect news.' },
    { t: 'Spend 30 minutes reading every log before you reply, so that your first message has the full answer.', why: 'Silence during an outage is the worst choice here. The customer already feels ignored, and 30 more minutes with no reply adds to that.' },
    { t: 'Reply with an apology and say the team is looking into it.', why: 'An apology with no owner, no question, and no next update time does not move the case.' },
    { t: 'Send links to three RDS troubleshooting articles and ask the customer to try them.', why: 'Links can help, but sending only links during an outage puts the work on the customer and shows no ownership.' }
  ], best: 0, worst: 1 },

{ id: 'j02', type: 'judge', title: 'A question outside your area',
  scenario: 'You support databases. A customer on a call asks a detailed question about Amazon EKS networking. You do not know the answer.',
  options: [
    { t: 'Say you do not know this area well, write down the exact question, bring in an EKS specialist, and tell the customer when you will follow up.', why: 'Best. It is honest, it keeps ownership of the case, and it gets the right expert.' },
    { t: 'Give your best guess in a confident voice so the customer does not lose trust.', why: 'Worst. A wrong answer stated with confidence can cause an outage and damages trust when it is found.' },
    { t: 'Tell the customer to open a new case with the EKS team.', why: 'This hands the work to the customer. You can route the question yourself.' },
    { t: 'Search the documentation in silence for 10 minutes while the customer waits on the call.', why: 'Research is fine, but silent waiting wastes the customer\'s time. Say what you are doing or follow up after the call.' }
  ], best: 0, worst: 1 },

{ id: 'j03', type: 'judge', title: 'An access key pasted into the case',
  scenario: 'A customer pastes an IAM access key ID and secret access key into the case text so that you can "test it yourself".',
  options: [
    { t: 'Tell the customer at once to deactivate and rotate that key, explain that support never needs secret keys, and continue the diagnosis with safe information such as request IDs and error text.', why: 'Best. An exposed secret key must be treated as compromised. You protect the customer and keep the case moving.' },
    { t: 'Use the key to reproduce the problem, because the customer gave permission.', why: 'Worst. Using customer credentials is never acceptable, and it leaves the exposed key active.' },
    { t: 'Ignore the key and continue the diagnosis.', why: 'The key stays exposed in the case history. You must tell the customer.' },
    { t: 'Close the case and ask the customer to open a new one without the key.', why: 'This delays help and still leaves the key active if the customer does not rotate it.' }
  ], best: 0, worst: 1 },

{ id: 'j04', type: 'judge', title: 'A how-to question filed at the top severity',
  scenario: 'A customer opens a case at the highest severity. The text reads: "How do I turn on S3 versioning? Not urgent, just want to learn." Other cases wait in the queue.',
  options: [
    { t: 'Answer the question clearly, then explain in one friendly sentence what each severity means and suggest general guidance for questions like this.', why: 'Best. The customer gets the answer, and learns how to file the next case, without a lecture.' },
    { t: 'Leave the case for later without a reply, because it is not a real emergency.', why: 'Worst. The customer gets no answer and no explanation, and the severity stays wrong.' },
    { t: 'Lower the severity without telling the customer, then answer.', why: 'The answer helps, but a silent change teaches the customer nothing and can feel disrespectful.' },
    { t: 'Reply only that the severity is wrong and ask the customer to open a new case.', why: 'This creates extra work for the customer and delays a simple answer.' }
  ], best: 0, worst: 1 },

{ id: 'j05', type: 'judge', title: 'You gave wrong information yesterday',
  scenario: 'Yesterday you told a customer that a parameter change needs no reboot. Today you learn that the parameter is static and needs a reboot. The customer has not replied.',
  options: [
    { t: 'Write to the customer now: say your earlier statement was wrong, give the correct fact, explain the effect of a reboot, and suggest a time window for it.', why: 'Best. You correct the error before it causes harm and give the customer what they need to plan.' },
    { t: 'Wait to see if the customer notices that the change did not apply.', why: 'Worst. The customer may plan around wrong information. Hiding an error costs trust.' },
    { t: 'Add an internal note about the mistake, and tell the customer only if they ask.', why: 'The record is correct but the customer still acts on wrong information.' },
    { t: 'Ask a colleague to send the correction so it does not come from you.', why: 'The correction reaches the customer, but you avoid owning your own error.' }
  ], best: 0, worst: 1 },

{ id: 'j06', type: 'judge', title: 'Two urgent cases at the same moment',
  scenario: 'You work on a production-down case. A second customer with a production-down case is assigned to you. You cannot do both well.',
  options: [
    { t: 'Compare business impact, keep the case you can best move forward, tell your lead at once that the other case needs an engineer, and tell that customer who will help and when.', why: 'Best. Both customers get an owner quickly, and your lead can balance the load.' },
    { t: 'Work both cases without telling anyone, switching every few minutes.', why: 'Worst. Both cases slow down and nobody knows that help is needed.' },
    { t: 'Finish the first case, then start the second.', why: 'The second customer waits with a system down and no reply.' },
    { t: 'Tell the second customer that you are busy and will reply when you can.', why: 'Honest, but it gives no owner and no time. Ask for help instead.' }
  ], best: 0, worst: 1 },

{ id: 'j07', type: 'judge', title: 'The customer wants the root cause right now',
  scenario: 'A production service is still down. The customer\'s manager joins the call and says: "Before anything else, I want to know exactly why this happened."',
  options: [
    { t: 'Say that restoring service comes first, name the mitigation you are doing now, and commit to a written root cause analysis after recovery with a date.', why: 'Best. Mitigate first, then analyze. The manager gets a clear commitment.' },
    { t: 'Stop the mitigation and start a full root cause investigation, because the manager asked.', why: 'Worst. The outage lasts longer while you investigate.' },
    { t: 'Give your first theory as the root cause so the manager has an answer.', why: 'An unproven theory stated as fact can be wrong and will have to be retracted.' },
    { t: 'Say that root cause analysis is a different team\'s job.', why: 'This avoids ownership and does not help the customer.' }
  ], best: 0, worst: 1 },

{ id: 'j08', type: 'judge', title: 'The evidence points to the customer\'s change',
  scenario: 'A customer says: "AWS broke our application. We changed nothing." The API history shows that a user in their account removed a security group rule one minute before the errors began.',
  options: [
    { t: 'Share the event with its time, user, and rule, say that the timing matches the errors, and offer the steps to restore the rule. Do not assign blame.', why: 'Best. Evidence plus a fix, in neutral words.' },
    { t: 'Reply: "This is not an AWS issue. Your team caused it." Then close the case.', why: 'Worst. It blames the customer and leaves them without a fix.' },
    { t: 'Do not mention the event. Only suggest that they check their security groups.', why: 'You hold the exact evidence. Hiding it slows the fix.' },
    { t: 'Restore the rule yourself without asking.', why: 'Support does not change customer resources without the customer\'s decision. The change may have been deliberate.' }
  ], best: 0, worst: 1 },

{ id: 'j09', type: 'judge', title: 'The same error in three cases',
  scenario: 'In one hour you receive three cases from different customers. All show the same new error from one service in one Region.',
  options: [
    { t: 'Check the service health information, raise the pattern to the service team or incident channel with the three case IDs, and tell each customer that you are investigating a possible wider issue.', why: 'Best. A pattern across customers may be a service event. Raising it early shortens the time to detect.' },
    { t: 'Treat each case alone and ask each customer for more logs.', why: 'Worst. You ignore the pattern, and customers spend time on a problem that may not be theirs.' },
    { t: 'Tell all three customers that AWS has an outage.', why: 'You have not confirmed an outage. Do not state an unconfirmed cause as fact.' },
    { t: 'Mention the pattern to a colleague at lunch.', why: 'The signal arrives late and through no formal channel.' }
  ], best: 0, worst: 1 },

{ id: 'j10', type: 'judge', title: 'No reply from the customer',
  scenario: 'Three days ago you asked a customer for logs. The customer has not replied. The case is medium severity.',
  options: [
    { t: 'Send a short follow-up: restate the problem, list the exact items you need and the easiest way to get them, and say when the case will close and how to reopen it.', why: 'Best. It makes the reply easy and sets a clear expectation.' },
    { t: 'Close the case with no message.', why: 'Worst. The customer may still have the problem and gets no notice.' },
    { t: 'Keep the case open and wait until the customer writes.', why: 'The case goes stale and nobody owns the next step.' },
    { t: 'Send the same request again, word for word.', why: 'A copy of the first message does not make the request easier to answer.' }
  ], best: 0, worst: 1 },

{ id: 'j11', type: 'judge', title: 'A fix that needs downtime',
  scenario: 'You find that a production database needs a reboot to apply a fix. The reboot causes a short outage. The customer has not been told.',
  options: [
    { t: 'Explain the fix, the expected downtime, and the risk of waiting. Recommend a low-traffic window. Let the customer decide the time.', why: 'Best. The customer owns the business risk and needs the facts to decide.' },
    { t: 'Tell the customer to reboot now, without mentioning the outage.', why: 'Worst. The customer gets an outage they did not expect.' },
    { t: 'Do not mention the fix, because the downtime may upset the customer.', why: 'The problem stays, and the customer cannot plan.' },
    { t: 'Describe the fix in full technical detail and leave the timing question out.', why: 'Accurate, but it omits the fact the customer most needs: the outage.' }
  ], best: 0, worst: 1 },

{ id: 'j12', type: 'judge', title: 'A feature that does not exist',
  scenario: 'A customer asks for a setting that the service does not have. They say a competitor has it and they need it this quarter.',
  options: [
    { t: 'Say clearly that the service does not support it today, show a workaround that meets the goal, and record a feature request with the customer\'s use case.', why: 'Best. A clear answer, a way forward, and the request reaches the service team.' },
    { t: 'Say that the feature will probably be released soon.', why: 'Worst. You cannot promise a roadmap. The customer may plan on a feature that never arrives.' },
    { t: 'Say it is not supported and close the case.', why: 'True, but it leaves the customer with no path to the goal.' },
    { t: 'Suggest that the customer keep trying different API parameters.', why: 'This wastes the customer\'s time on something you know does not exist.' }
  ], best: 0, worst: 1 },

{ id: 'j13', type: 'judge', title: 'Handing a case to the next shift',
  scenario: 'Your shift ends in 10 minutes. You are in the middle of a production-impaired case. The next engineer starts soon.',
  options: [
    { t: 'Write a handoff note: the problem, what you ruled out, what you tried, the current theory, the next step, and what the customer was promised. Tell the customer who takes over.', why: 'Best. The next engineer starts where you stopped, and the customer does not repeat anything.' },
    { t: 'Leave at the end of your shift. The next engineer can read the case history.', why: 'Worst. The next engineer must rebuild your understanding, and the customer waits.' },
    { t: 'Tell the customer you will continue tomorrow.', why: 'A production-impaired case should not wait a day when another engineer is available.' },
    { t: 'Stay four extra hours without telling anyone, to finish the case alone.', why: 'It shows commitment, but it hides the load from your lead and does not scale. A good handoff is the working process.' }
  ], best: 0, worst: 1 },

{ id: 'j14', type: 'judge', title: 'A colleague\'s wrong answer',
  scenario: 'You read a case that a colleague answered an hour ago. The advice would delete the customer\'s data if followed. The customer has not acted yet.',
  options: [
    { t: 'Write to the customer at once to hold the step and give the safe procedure. Then tell your colleague in private what you found and why.', why: 'Best. Customer data comes first. Private feedback keeps respect for the colleague.' },
    { t: 'Say nothing. It is not your case.', why: 'Worst. You know the customer may lose data.' },
    { t: 'Tell the colleague and let them correct it when they return from their break.', why: 'The customer may act before the colleague returns.' },
    { t: 'Post the mistake in the team channel so that everyone learns.', why: 'The customer is still at risk, and public blame is not needed to fix it.' }
  ], best: 0, worst: 1 },

/* ---------- mc ---------- */
{ id: 'm01', type: 'mc', title: 'Choose the severity',
  scenario: 'A customer\'s checkout API returns errors for about 20% of requests. Orders still go through on retry. No workaround removes the errors. Which AWS Support severity matches the official definition best?',
  options: [
    { t: 'General guidance', why: 'This level is for a general development question or a feature request.' },
    { t: 'System impaired', why: 'This level is for non-critical functions that behave abnormally, or a time-sensitive development question. Checkout is an important production function.' },
    { t: 'Production system impaired', why: 'Correct. The definition is "important functions of your application are impaired or degraded". The function works in part.' },
    { t: 'Business-critical system down', why: 'This level means the business is at risk and critical functions are not available. Here the function is degraded, not unavailable.' }
  ], a: 2,
  src: 'https://docs.aws.amazon.com/awssupport/latest/user/case-management.html' },

{ id: 'm02', type: 'mc', title: 'Read the metrics',
  scenario: 'An application logs "Too many connections" every few minutes. The customer says the database is "overloaded" and wants a bigger instance. You have these one-hour averages for the RDS instance.',
  exhibit: 'Metric                 09:00   10:00   11:00   12:00\nCPUUtilization (%)        31      34      33      35\nFreeableMemory (GB)       11      11      10      11\nDatabaseConnections      148     150     150     150\nReadIOPS                 420     450     440     460\nmax_connections setting  150     150     150     150',
  options: [
    { t: 'CPU is the bottleneck. Move to a larger instance class.', why: 'CPU stays near 33%. It is not the limit.' },
    { t: 'Connections sit at the `max_connections` limit of 150. Look for a connection leak or missing pooling before you resize.', why: 'Correct. The only metric at its limit is the connection count. CPU and memory have room.' },
    { t: 'Memory is exhausted. Add swap.', why: 'About 11 GB is free the whole time.' },
    { t: 'Storage is slow. Raise provisioned IOPS.', why: 'Read IOPS is steady and nothing shows a storage limit.' }
  ], a: 1 },

{ id: 'm03', type: 'mc', title: 'The first question to ask',
  scenario: 'A customer writes one line: "Our website is slow. Fix ASAP." No other detail. What is the most useful first reply?',
  options: [
    { t: 'Ask when it started, which URL and Region, the resource IDs behind it, what changed just before, and what share of users see it.', why: 'Correct. These scoping questions decide where to look. Time, scope, and recent change narrow most problems.' },
    { t: 'Ask the customer to upgrade the instance type.', why: 'A fix with no diagnosis is a guess.' },
    { t: 'Ask for full administrator access to the account.', why: 'Support does not need or ask for customer credentials.' },
    { t: 'Reply that "slow" is not enough information and wait.', why: 'True, but it does not tell the customer what you need.' }
  ], a: 0 },

{ id: 'm04', type: 'mc', title: 'Read the chart',
  scenario: 'A customer says: "Traffic to our Kinesis stream must have spiked. Our dashboard is 2 hours behind." You look at two metrics for the last 6 hours. Each `#` is one unit.',
  exhibit: 'IncomingRecords (per minute, thousands)\n10:00  ##########\n11:00  ##########\n12:00  ###########\n13:00  ##########\n14:00  ##########\n15:00  ##########\n\nGetRecords.IteratorAgeMilliseconds (minutes behind)\n10:00  #\n11:00  #\n12:00  ####\n13:00  ############\n14:00  ####################\n15:00  ##############################',
  options: [
    { t: 'Traffic spiked. Add shards.', why: 'Incoming records are flat at about 10 thousand per minute. No spike exists.' },
    { t: 'Input is steady and iterator age climbs from 12:00. The consumer slowed down or is failing. Check the consumer application from 12:00.', why: 'Correct. Flat input with rising iterator age means the reader fell behind. Look at what changed in the consumer at 12:00.' },
    { t: 'The stream is losing data. Raise the retention period first.', why: 'Raising retention can protect data, but the chart shows a slow consumer as the cause. Diagnose that first.' },
    { t: 'The producer uses a bad partition key.', why: 'A skewed key causes write throttling on one shard. The chart shows a read delay, not write errors.' }
  ], a: 1 },

{ id: 'm05', type: 'mc', title: 'Combine three sources',
  scenario: 'A customer reports: "Users cannot log in since this morning. We changed nothing." You have three pieces of information.',
  exhibit: 'Source 1, customer monitoring: login errors start at 09:13 UTC.\nSource 2, application log: "connect to auth-db:5432 timed out".\nSource 3, API history: 09:12 UTC, user deploy-bot, RevokeSecurityGroupIngress on the database security group, port 5432.',
  options: [
    { t: 'The database ran out of memory at 09:13.', why: 'Nothing in the three sources shows a memory problem.' },
    { t: 'A security group rule for port 5432 was removed at 09:12, one minute before the timeouts. Show the customer this event and the steps to restore the rule.', why: 'Correct. A timeout matches dropped packets, the port matches, and the time matches.' },
    { t: 'The users typed wrong passwords.', why: 'The log shows a network timeout to the database, not an authentication failure.' },
    { t: 'DNS for auth-db failed.', why: 'A DNS failure gives a name resolution error. The log shows a connection timeout.' }
  ], a: 1 },

{ id: 'm09', type: 'mc', title: 'What a response target promises',
  scenario: 'A customer opened a "Production system down" case. Your first reply came 40 minutes later and asked for the error text and the instance ID. One hour after opening the case, the customer writes: "Your plan promises a fix within one hour, and the hour is over." What is accurate to tell them?',
  options: [
    { t: 'The one-hour target is for the first response to the case, not for the fix. Then say what you are doing now and when they will hear from you next.', why: 'Correct. AWS publishes first-response targets: it makes every reasonable effort to respond to the initial request within the time for that severity. After correcting the facts, move the case forward instead of arguing about the clock.' },
    { t: 'Agree that the fix is late, and promise it within the next hour.', why: 'There was no fix time to miss, and you cannot promise one before you know the cause.' },
    { t: 'Say that response targets apply only to the top severity, "Business-critical system down".', why: 'Every severity has a first-response target. Only the top one differs between the paid plans.' },
    { t: 'Suggest they open a second case for the same problem, so that two engineers work on it.', why: 'A duplicate case splits the information and slows the work. One case with full details is faster.' }
  ], a: 0,
  src: 'https://docs.aws.amazon.com/awssupport/latest/user/case-management.html' },

{ id: 'm07', type: 'mc', title: 'After the incident',
  scenario: 'An outage is over. Your team writes the post-incident analysis. One engineer ran a wrong command during the incident. According to AWS Well-Architected guidance, how should the analysis treat this?',
  options: [
    { t: 'Name the engineer as the root cause and close the analysis.', why: 'AWS lists "a single root cause" and blame as anti-patterns.' },
    { t: 'Ask why the wrong command was possible, look for the missing check or safeguard, and list all contributing factors.', why: 'Correct. The guidance is blameless, looks for several contributing factors, and treats human error as a sign of a missing validation or fail-safe.' },
    { t: 'Leave the command out of the document to protect the engineer.', why: 'Blameless does not mean hiding facts. The facts are needed to fix the process.' },
    { t: 'Skip the analysis, because service is restored.', why: 'AWS recommends an analysis for every customer-impacting event.' }
  ], a: 1,
  src: 'https://docs.aws.amazon.com/wellarchitected/latest/framework/ops07-bp01.html' },

{ id: 'm08', type: 'mc', title: 'Playbook or runbook',
  scenario: 'An alarm fires and the cause is unknown. Which document do you open first, in the terms of the AWS Well-Architected Framework?',
  options: [
    { t: 'A runbook, because it lists the steps to reach a known outcome.', why: 'A runbook is for a known procedure, such as a failover or a restore.' },
    { t: 'A playbook, because it lists the investigation steps for a failure scenario.', why: 'Correct. A playbook guides the investigation. The result of each step decides the next one, until you find the issue or escalate.' },
    { t: 'A correction of error document.', why: 'A correction of error is written after the incident.' },
    { t: 'The service level agreement.', why: 'The agreement states commitments. It does not help you diagnose.' }
  ], a: 1,
  src: 'https://docs.aws.amazon.com/wellarchitected/latest/framework/concepts.html' },

/* ---------- rank ---------- */
{ id: 'r01', type: 'rank', title: 'Order four cases by priority',
  scenario: 'Four cases arrive together. Put them in the order you would start them, first to last.',
  items: [
    { t: 'A payment system is down for all users of a retail customer. No workaround.', why: 'A business-critical system is down. Critical functions are not available.' },
    { t: 'A production API returns errors for 10% of requests.', why: 'An important production function is degraded.' },
    { t: 'A developer needs an answer today about a test environment setting.', why: 'A time-sensitive development question. No production impact.' },
    { t: 'A customer asks if a feature could be added next year.', why: 'A feature request. General guidance.' }
  ],
  e: 'Order by business impact, using the AWS severity definitions: critical functions unavailable, then important functions degraded, then non-critical or time-sensitive development questions, then general guidance.',
  src: 'https://docs.aws.amazon.com/awssupport/latest/user/case-management.html' },

{ id: 'r02', type: 'rank', title: 'Order the steps of an outage call',
  scenario: 'You join a call for a production outage. Put these actions in order, first to last.',
  items: [
    { t: 'Confirm the impact and scope with the customer: what is down, since when, for whom.', why: 'You need the scope before you act.' },
    { t: 'Apply the fastest safe mitigation, such as a rollback or a failover.', why: 'Restore service before deep analysis.' },
    { t: 'Confirm with the customer that service is restored and watch the metrics.', why: 'Recovery must be verified, not assumed.' },
    { t: 'Investigate contributing factors and write the post-incident analysis.', why: 'Analysis follows recovery.' }
  ],
  e: 'Scope, mitigate, verify, then analyze. Root cause work during the outage is justified only when it is needed to choose the mitigation.' },

{ id: 'r03', type: 'rank', title: 'Order the checks for an unreachable web server',
  scenario: 'A customer cannot open `https://app.example.com`, which runs on an EC2 instance. Put the checks in order, from the outside in.',
  items: [
    { t: 'Does the name resolve to the expected IP address? (`dig`)', why: 'If DNS is wrong, nothing after it matters.' },
    { t: 'Can a TCP connection reach port 443? (security group, network ACL, route table)', why: 'A timeout here points to the network path.' },
    { t: 'Is a process listening on port 443 on the instance? (`ss -tlnp`)', why: 'A refused connection points to the host.' },
    { t: 'What do the web server and application logs show for the request?', why: 'Only requests that arrive appear in the logs.' }
  ],
  e: 'Work from the client toward the application: name, network path, listener, application. Each step rules out one layer.' },

/* ---------- write ---------- */
{ id: 'w01', type: 'write', title: 'Reply to an angry outage email',
  scenario: 'Write the first reply to this email. Aim for 90 to 180 words.\n\n"Subject: PRODUCTION DOWN, second email\n\nOur order database has refused connections since 08:40. We are losing sales every minute. I wrote 25 minutes ago and nobody answered. If this is not fixed in the next 15 minutes I will escalate to your management. What are you doing about it?"',
  checks: [
    { label: 'Acknowledges the impact or apologizes for the wait', re: '(sorry|apolog|understand|I know|losing sales|impact)' },
    { label: 'States ownership ("I own", "I am working on", "I will")', re: '(I own|I am working|I\'m working|I have taken|I\'ve taken|I will stay|I\'ll stay|I am on|I\'m on)' },
    { label: 'Asks for specific identifiers (instance ID, Region, error text, time zone)', re: '(instance (ID|identifier|name)|region|error (text|message)|time ?zone|UTC|endpoint)' },
    { label: 'Gives one concrete action or check to do now', re: '(please (check|run|confirm|send|share)|can you (check|run|confirm|send|share)|could you (check|run|confirm|send|share)|while I)' },
    { label: 'States when the next update will come', re: '(within \\d+ minutes|in \\d+ minutes|next update|by \\d{1,2}[:.]\\d{2}|every \\d+ minutes)' },
    { label: 'No blame or defensive wording', not: '(you should have|as I said|your fault|calm down|unfortunately you|you failed)' },
    { label: 'Length between 70 and 200 words', len: [70, 200] }
  ],
  rubric: ['Does the first sentence show that a named person owns the case?', 'Would the customer know exactly what to send back?', 'Does it avoid promising a fix time that you cannot guarantee?', 'Is every sentence plain enough for a non-engineer manager?'],
  model: 'Hello,\n\nI am sorry for the wait. I understand that your order database is refusing connections and that you are losing sales. I own this case now and I will stay on it until service is back.\n\nTo move fast, please send me three things:\n1. The DB instance identifier and its Region.\n2. The exact error text from the application.\n3. Any change made shortly before 08:40 (deployments, security group edits, parameter changes), with the time zone of 08:40.\n\nWhile I wait, I am checking the instance status and recent events on our side. One check for you now: in the RDS console, is the instance status "available" or "storage-full"?\n\nI will send you an update within 10 minutes, with or without new findings. If you prefer a call, send me a number and I will dial in at once.\n\nRegards,\n[Your name]' },

{ id: 'w02', type: 'write', title: 'Explain a cost problem in plain words',
  scenario: 'Write a reply to this chat message. Aim for 80 to 160 words. The customer is a finance analyst, not an engineer.\n\n"Our Athena bill tripled this month. The queries look the same as before. The table holds two years of CSV logs in S3. Each query asks for yesterday\'s rows only. Why does it cost so much and what do we do?"',
  checks: [
    { label: 'Explains that Athena charges by data scanned', re: '(data (it )?scan|scanned|scans)' },
    { label: 'Explains that every query reads the whole table', re: '(whole|entire|all (of )?(the )?(two years|data|files|table)|every file|full table)' },
    { label: 'Recommends partitioning by date', re: 'partition' },
    { label: 'Recommends a columnar format such as Parquet', re: '(parquet|columnar|ORC)' },
    { label: 'Offers a next step or help', re: '(I can|I will|I\'ll|next step|happy to|let me|send me)' },
    { label: 'Length between 60 and 180 words', len: [60, 180] }
  ],
  rubric: ['Could a finance analyst repeat your explanation to their manager?', 'Did you explain the cause before the fix?', 'Did you avoid unexplained terms (predicate pushdown, SerDe)?', 'Did you give a way to confirm the cause, such as the "data scanned" value of one query?'],
  model: 'Hello,\n\nAthena charges for the amount of data each query reads, not for the rows it returns. Your table is two years of CSV files in one location. So a query for yesterday still reads all two years, and the cost grows as the logs grow.\n\nTwo changes fix this:\n1. Partition the table by date. Athena then reads only the folder for the day you ask for.\n2. Convert the files from CSV to Parquet. Parquet stores data by column and is compressed, so Athena reads far less.\n\nTo confirm the cause, open one query in the Athena history and look at "Data scanned". I expect it to be close to the full table size.\n\nIf you send me the table name, I will send the exact statements for both changes and a way to test them on one month of data first.\n\nRegards,\n[Your name]' },

{ id: 'w03', type: 'write', title: 'Correct your own mistake',
  scenario: 'Write a message to the customer. Aim for 70 to 150 words.\n\nYesterday you told a customer that changing the parameter `max_connections` on their RDS for MySQL instance needs no reboot. That was wrong for their case: the instance shows `pending-reboot`. The customer plans a product launch tomorrow at 09:00 and expects the new limit to be active.',
  checks: [
    { label: 'States plainly that the earlier information was wrong', re: '(was wrong|was incorrect|I made a mistake|my mistake|I was mistaken|incorrect information|correct (my|what I))' },
    { label: 'Gives the correct fact (a reboot is needed)', re: 'reboot' },
    { label: 'Explains the effect of the reboot (a short outage)', re: '(outage|downtime|unavailable|interrupt|failover)' },
    { label: 'Links to the launch deadline and proposes a time', re: '(launch|09:00|tonight|today|before tomorrow|window)' },
    { label: 'Apologizes once', re: '(sorry|apolog)' },
    { label: 'Length between 50 and 170 words', len: [50, 170] }
  ],
  rubric: ['Is the correction in the first two sentences?', 'Does the customer know what to do and by when?', 'Did you avoid excuses and long explanations of how the mistake happened?', 'Did you offer to stay available during the reboot?'],
  model: 'Hello,\n\nI need to correct what I told you yesterday. I said the `max_connections` change needs no reboot. That was wrong for your instance, and I am sorry for the error. The instance shows `pending-reboot`, so the new limit is not active yet.\n\nThe value applies after a reboot. A reboot makes the database unavailable for a short time, usually a few minutes. On a Multi-AZ instance you can reboot with failover to shorten this.\n\nYour launch is tomorrow at 09:00, so I recommend the reboot today in your lowest-traffic period. After it, run `SHOW VARIABLES LIKE \'max_connections\';` to confirm the new value.\n\nTell me the time you choose and I will be available during the reboot to check the result with you.\n\nRegards,\n[Your name]' },

{ id: 'w04', type: 'write', title: 'A chat reply that says no and still helps',
  scenario: 'Write a chat reply. Aim for 50 to 120 words.\n\n"I don\'t have time for this. Here is my root account password: Summer2026! Just log in and fix the S3 permissions yourself."',
  checks: [
    { label: 'Declines to use the password', re: '(cannot|can\'t|will not|won\'t|not able|never) ' },
    { label: 'Tells the customer to change the password now', re: '(change|reset|rotate)' },
    { label: 'Recommends multi-factor authentication or explains the risk', re: '(MFA|multi-factor|exposed|compromised|risk|secure)' },
    { label: 'Offers a fast path to the fix', re: '(send me|share|bucket (name|policy)|error|I will|I\'ll|step|walk you)' },
    { label: 'Respectful tone, no lecture', not: '(you should never|that was (stupid|careless)|obviously|as everyone knows)' },
    { label: 'Length between 40 and 140 words', len: [40, 140] }
  ],
  rubric: ['Is the security step the first thing the customer reads?', 'Does the reply respect that the customer is short of time?', 'Does it give a way to finish the fix in a few minutes?', 'Did you avoid repeating the password in your reply?'],
  model: 'I understand you are short of time, and I will keep this quick.\n\nFirst, please change that root password now and turn on multi-factor authentication for the root user. A password typed into a chat must be treated as exposed. I cannot log in to your account, and AWS Support never needs your password.\n\nI can still get this fixed in a few minutes. Send me the bucket name and the exact error message (or the request ID). I will tell you the one policy change needed, and you can paste it in yourself.' }
];

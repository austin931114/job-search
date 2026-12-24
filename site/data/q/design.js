// Quiz questions, primary topic Solution design. Original practice questions written from the source in s.
// Fields: id, t (primary topic), topics, roles, q, x (exhibit), o (options), a (right option indexes), e (explanation),
// w (why each option is wrong, empty for right ones), s (source), from (old track:id of every source question), imp (importance).
window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
    "id": "design-01",
    "t": "design",
    "topics": [
      "design"
    ],
    "roles": [
      "solutions"
    ],
    "q": "A customer writes: \"Our deliveries are often late. What can you do for us?\" What is the best first step?",
    "o": [
      "Propose a tracking app with live maps, because late deliveries are usually a problem of missing information",
      "Say it back in one sentence, then ask who is affected, how often, and for one real case from last week",
      "Draw the cloud setup you know best, so that they see something early, and fit it to their case later",
      "Ask which database, which cloud and which order system they use today, and how old each of them is"
    ],
    "a": [
      1
    ],
    "e": "The sentence has no system and no number in it. Repeating the need shows that you listened, and one real case shows where it hurts. Qualtrics tells candidates to begin with the requirements, and Palantir wants a simple idea that works first and grows after that.",
    "w": [
      "You do not know yet whether information is the problem.",
      "",
      "They may not need any cloud setup. You would be solving your own problem.",
      "Details of a solution, before you know the problem."
    ],
    "s": "https://www.qualtrics.com/articles/qualtrics-life/tips-candidates-system-design-interview-qualtrics/",
    "from": [
      "solutions-design:q01"
    ],
    "imp": {
      "solutions": "more"
    }
  },
  {
    "id": "design-02",
    "t": "design",
    "topics": [
      "design"
    ],
    "roles": [
      "solutions"
    ],
    "q": "You ask how many orders come in each day. The interviewer says: \"You tell me.\" What do you do?",
    "o": [
      "Tell them that you can't go on without a number, because every later choice depends on it",
      "Design for a million orders a day, so that you are safe whatever the real number is",
      "Say an assumption out loud, for example 500 a day, write it down, and go on",
      "Leave the size out for now, and come back to it when the drawing is finished"
    ],
    "a": [
      2
    ],
    "e": "They want to see that you can work with an assumption. Say the number, ask them to stop you if it is far off, and use it in your sums. If it changes later, you can say which box changes.",
    "w": [
      "It stops the interview over a number that you can assume.",
      "You pay for size that nobody asked for, and the design gets harder to explain.",
      "",
      "Without a number you can't tell whether a limit or a server is a problem."
    ],
    "s": "https://priyankavergadia.substack.com/p/design-an-ai-assistant-for-8000-field",
    "from": [
      "solutions-design:q02"
    ],
    "imp": {
      "solutions": "more"
    }
  },
  {
    "id": "design-03",
    "t": "design",
    "topics": [
      "design"
    ],
    "roles": [
      "solutions"
    ],
    "q": "\"Why did you choose a queue here?\" Which answer is the strongest?",
    "o": [
      "\"It is best practice for integrations, and I used a queue in my last three projects, so I know that it works well.\"",
      "\"Amazon and most large companies put a queue between two systems, so the choice is proven many times over.\"",
      "\"It scales better than a direct call, and we do not know yet how much this customer will grow in the next years.\"",
      "\"Nobody waits for this, and their system is down some nights. If a person had to see the result at once, I would call directly.\""
    ],
    "a": [
      3
    ],
    "e": "A good reason belongs to this customer: what you take, why it fits here, and when you would take the other option. Qualtrics uses the choice between a queue and an API as its example of a decision that you must be able to explain.",
    "w": [
      "It gives no reason that belongs to this customer.",
      "Another company's choice does not explain yours.",
      "For which load? You guess at growth that nobody mentioned.",
      ""
    ],
    "s": "https://www.qualtrics.com/articles/qualtrics-life/tips-candidates-system-design-interview-qualtrics/",
    "from": [
      "solutions-design:q03"
    ],
    "imp": {
      "solutions": "more"
    }
  },
  {
    "id": "design-04",
    "t": "design",
    "topics": [
      "design"
    ],
    "roles": [
      "solutions"
    ],
    "q": "The interviewer says: \"I think your cache is a bad idea.\" You still see a small advantage in the cache. What is the best reaction?",
    "o": [
      "Say what is right about the point, give your reason in one sentence, and say when you would drop the cache",
      "Explain your argument again with more detail and one more example, until they agree with you",
      "Take the cache out of the drawing at once, say sorry, and go on with the next part of the design",
      "Suggest that you both come back to this point at the end, because it is only a detail"
    ],
    "a": [
      0
    ],
    "e": "Pushback is part of the round. They look at how you think under pressure. Take the point seriously, hold your ground only as far as your reason goes, and name the condition that would change your mind.",
    "w": [
      "",
      "It turns into a contest. The goal is a good design, not a win.",
      "If you drop it without a reason, they learn that you had none.",
      "The question stays open, and they will write that down."
    ],
    "s": "https://github.com/algolia/solutions-hiring-assignment/blob/master/interview-next-steps.md",
    "from": [
      "solutions-design:q04"
    ],
    "imp": {
      "solutions": "more"
    }
  },
  {
    "id": "design-05",
    "t": "design",
    "topics": [
      "design"
    ],
    "roles": [
      "solutions"
    ],
    "q": "Five minutes are left. Which ending helps you most?",
    "o": [
      "Add a second region and a data lake, to show that you know the parts of a larger design as well",
      "Name the weakest point and how you would test it, then the first version and the number that should improve",
      "Go through the drawing again from the start, so that they can ask about each of the boxes",
      "Stop, ask if there are any questions, and wait, because they decide how to use the rest"
    ],
    "a": [
      1
    ],
    "e": "The end is where you show judgment: what is not solved, what comes first, and what it is worth. Algolia, for example, asks in its debrief what you would improve with more time.",
    "w": [
      "More boxes without a need make the design weaker.",
      "",
      "They have seen it. You use up the time for the points that count.",
      "It leaves the last five minutes to chance."
    ],
    "s": "https://github.com/algolia/solutions-hiring-assignment/blob/master/interview-next-steps.md",
    "from": [
      "solutions-design:q05"
    ],
    "imp": {
      "solutions": "more"
    }
  },
  {
    "id": "design-06",
    "t": "design",
    "topics": [
      "design"
    ],
    "roles": [
      "solutions"
    ],
    "q": "Staff change a person's status in the CRM. Volunteers change their own phone number in an app. Both systems should show the same. What is the simplest safe design?",
    "o": [
      "A two-way sync for all fields, in which the last change always wins on both sides",
      "Copy the whole record in both directions every hour, so that both sides stay the same",
      "One owner for each field: status goes from the CRM to the app, phone goes the other way",
      "A third database that holds the truth, and both systems read from it and write to it"
    ],
    "a": [
      2
    ],
    "e": "Nobody edits the same field on both sides. So it is two one-way flows and not a two-way sync, and there is no conflict to solve. To avoid a loop as well, each flow reacts only to changes of its own field, or it compares the value before it writes.",
    "w": [
      "It invents conflicts that do not exist here. A bad import on one side would overwrite good data.",
      "The copy that runs last wipes out the other side's changes.",
      "",
      "A new system for two fields. Both tools would have to be changed to use it."
    ],
    "s": "https://knowledge.hubspot.com/salesforce/map-hubspot-properties-to-salesforce-fields",
    "from": [
      "solutions-design:q06"
    ],
    "imp": {
      "solutions": "more"
    }
  },
  {
    "id": "design-07",
    "t": "design",
    "topics": [
      "design"
    ],
    "roles": [
      "solutions"
    ],
    "q": "You saved the CRM's ID for each account. Then someone in the CRM merges two accounts, and your nightly update for the old ID fails. What is the best design?",
    "o": [
      "If the update fails, create the account again, so that nothing is ever missing in the CRM",
      "Update only, never create, and put refused rows on a list that a person reviews",
      "Skip the rows that fail and write them to a log file, because there are only a few of them",
      "Match by company name each night, so that a merge of two accounts does not matter"
    ],
    "a": [
      1
    ],
    "e": "The failure tells you something true: the account is gone. If your job creates it again, you make a double. A short list each morning lets a person link the row to the account that is left.",
    "w": [
      "It brings back an account that someone merged on purpose.",
      "",
      "Nobody reads that file. This customer's numbers are wrong from now on.",
      "Names change and repeat. You would link the wrong ones sooner or later."
    ],
    "s": "https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/api_rest.pdf",
    "from": [
      "solutions-design:q07"
    ],
    "imp": {
      "solutions": "more"
    }
  },
  {
    "id": "design-08",
    "t": "design",
    "topics": [
      "design"
    ],
    "roles": [
      "solutions"
    ],
    "q": "A webhook from a shop must create a delivery. That takes about 40 seconds. What should your receiver do?",
    "o": [
      "Check the signature, create the delivery, and answer when it is really done",
      "Answer at once, save the event, and check the signature later in the worker",
      "Check the signature, save the event, answer \"received\", and do the rest from a queue",
      "Ask the shop to raise its time limit to one minute, and create the delivery first"
    ],
    "a": [
      2
    ],
    "e": "Most senders wait only a few seconds, and many then send again. So the receiver does three quick things and leaves the slow work to a worker. Stripe tells you to answer before any complex logic runs.",
    "w": [
      "The sender gives up after some seconds and sends it again. You get doubles.",
      "Then you have accepted a message from someone you did not check.",
      "",
      "You can't change the time limit of their platform."
    ],
    "s": "https://docs.stripe.com/webhooks",
    "from": [
      "solutions-design:q08"
    ],
    "imp": {
      "solutions": "more"
    }
  },
  {
    "id": "design-09",
    "t": "design",
    "topics": [
      "design"
    ],
    "roles": [
      "solutions"
    ],
    "q": "Your webhook receiver was down for two hours on Sunday. How do you make sure that no change is missing?",
    "o": [
      "Trust that the sender tries each event again, because webhook platforms do that until it works",
      "Write to the customers, and ask them to report everything that looks wrong or is missing",
      "Restart the receiver, and then watch the error log closely for the rest of the week",
      "Ask their system for everything that was changed or deleted since Saturday, and load the gaps"
    ],
    "a": [
      3
    ],
    "e": "You can't see an event that never came. A comparison finds it. Many senders do try again, but not forever and not always, so a nightly check belongs to the design from the start.",
    "w": [
      "Some senders stop after some hours or some tries, and GitHub does not try again by itself.",
      "They will notice only the most painful gaps, and late.",
      "It helps from now on. The two hours are still missing.",
      ""
    ],
    "s": "https://docs.github.com/en/webhooks/using-webhooks/handling-failed-webhook-deliveries",
    "from": [
      "solutions-design:q09"
    ],
    "imp": {
      "solutions": "more"
    }
  },
  {
    "id": "design-10",
    "t": "design",
    "topics": [
      "design"
    ],
    "roles": [
      "solutions"
    ],
    "q": "Your sync asks every ten minutes: \"Which orders changed since the last check?\" Which change does it usually miss?",
    "o": [
      "A new order that came in nine minutes ago",
      "A changed price in an order from last year",
      "A changed address in an order that is still open",
      "An order that someone has deleted"
    ],
    "a": [
      3
    ],
    "e": "A deleted record is not there any more, so it is not in the list of changed ones. Ask for deleted records separately, or compare all IDs once a night. Salesforce, for example, has its own call for deleted records.",
    "w": [
      "A new order has a new change date, so it is in the list.",
      "It updates the change date. The age of the order does not matter.",
      "It updates the change date.",
      ""
    ],
    "s": "https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/api_rest.pdf",
    "from": [
      "solutions-design:q10"
    ],
    "imp": {
      "solutions": "more"
    }
  },
  {
    "id": "design-11",
    "t": "design",
    "topics": [
      "design"
    ],
    "roles": [
      "solutions"
    ],
    "q": "The sync saves the time of the last check. When is the right moment to save it?",
    "o": [
      "Before it asks for changes, so that the time is exact",
      "After all changes from this check are written",
      "Once a day, at a fixed time in the night",
      "At any moment, because the next check corrects it"
    ],
    "a": [
      1
    ],
    "e": "If the job stops in the middle, the old time is still there, and the next run asks again from that point. Some records then come twice, which is harmless if the write updates by ID. Note the time before you ask, and save it only at the end. If you save the time when the job finished, you lose the changes made while it ran.",
    "w": [
      "Note it then, but do not save it yet. If the job stops, it would never ask for these changes again.",
      "",
      "After a stop it would repeat a whole day of work, or miss a part.",
      "It decides whether a crash costs you a few repeats or some lost records."
    ],
    "s": "https://docs.airbyte.com/platform/understanding-airbyte/airbyte-protocol",
    "from": [
      "solutions-design:q11"
    ],
    "imp": {
      "solutions": "more"
    }
  },
  {
    "id": "design-12",
    "t": "design",
    "topics": [
      "design"
    ],
    "roles": [
      "solutions"
    ],
    "q": "Your bill says 48,210 scans, the customer counts 46,900. You compare the lists line by line: 1,420 are only in yours, 110 only in theirs. How many lines need an explanation?",
    "o": [
      "1,310",
      "1,420",
      "1,530",
      "110"
    ],
    "a": [
      2
    ],
    "e": "The totals differ by 1,310, but 1,420 + 110 = 1,530 lines are only on one side. Errors in both directions hide each other in a total. So compare lines, group them by cause, and check a few examples from each group.",
    "w": [
      "That is the difference of the totals. It hides 220 lines.",
      "It leaves out the 110 that you never billed.",
      "",
      "It leaves out the 1,420 that the customer does not know."
    ],
    "s": "https://github.com/cassi-home/pawtrack-integration-challenge",
    "from": [
      "solutions-design:q12"
    ],
    "imp": {
      "solutions": "more"
    }
  },
  {
    "id": "design-13",
    "t": "design",
    "topics": [
      "design"
    ],
    "roles": [
      "solutions"
    ],
    "q": "Each night you load a file with all covered people. Tonight the file is cut off after half of the rows. What protects you best?",
    "o": [
      "A stop: if more than 5% of the people would disappear, keep yesterday's list and call someone",
      "Load it as it is, because the complete file from tomorrow night will repair the gap by itself",
      "Delete everyone who is not in the file, as on every other night, because the file is the truth",
      "Ask them to send the file again by email, and load what you have until the new one arrives"
    ],
    "a": [
      0
    ],
    "e": "A cut-off file looks exactly like thousands of people who left. A brake on large removals catches it. A count and a sum in the file help too, because then you know that it is not complete.",
    "w": [
      "",
      "Until tomorrow night, half of the people have no cover.",
      "This is how the damage happens.",
      "A new file is good. Loading the broken one does the damage in the meantime."
    ],
    "s": "https://learn.microsoft.com/en-us/entra/identity/app-provisioning/accidental-deletions",
    "from": [
      "solutions-design:q13"
    ],
    "imp": {
      "solutions": "less"
    }
  },
  {
    "id": "design-14",
    "t": "design",
    "topics": [
      "design"
    ],
    "roles": [
      "solutions"
    ],
    "q": "200 companies use one system. A user opens `/reports?company=57`. Where should the system take the company from?",
    "o": [
      "From the web address, because that is the company the user asked for",
      "From the signed-in session, and it refuses the address if it does not match",
      "From a hidden field on the page, because users do not see it and can't change it",
      "From the last page the user opened, because hardly anyone works for two companies"
    ],
    "a": [
      1
    ],
    "e": "Anyone can change an address or a hidden field. The session comes from the sign-in. It lives on the server or in a signed token, so the user can't change it. OWASP tells you to treat an ID from the browser only as a wish, and to check it.",
    "w": [
      "A user types 58 and sees another company.",
      "",
      "The browser sends it, so the user can change it.",
      "It is a guess, and the user controls it."
    ],
    "s": "https://cheatsheetseries.owasp.org/cheatsheets/Multi_Tenant_Security_Cheat_Sheet.html",
    "from": [
      "solutions-design:q14"
    ],
    "imp": {
      "solutions": "more"
    }
  },
  {
    "id": "design-15",
    "t": "design",
    "topics": [
      "design"
    ],
    "roles": [
      "solutions"
    ],
    "q": "Only managers may export invoices. The page hides the button for everyone else. What is missing?",
    "o": [
      "Nothing, because without the button a normal user has no way to start the export",
      "A warning next to the button that the export is only for managers of the company",
      "A log of all exports, so that you can see afterwards who has done it",
      "A check on the server each time the export is called"
    ],
    "a": [
      3
    ],
    "e": "The page runs on the user's machine. Anyone can call the export address directly. The rule has to be checked on the server for each request. Hiding the button is only friendly.",
    "w": [
      "A hidden button does not stop a direct call.",
      "A warning is not a rule.",
      "A log tells you afterwards who did it. It does not stop anyone.",
      ""
    ],
    "s": "https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html",
    "from": [
      "solutions-design:q15"
    ],
    "imp": {
      "solutions": "more"
    }
  },
  {
    "id": "design-16",
    "t": "design",
    "topics": [
      "design"
    ],
    "roles": [
      "solutions",
      "data-ai"
    ],
    "q": "An assistant answers questions from company documents. Some files are only for the finance team. Where do you apply this rule?",
    "o": [
      "In the prompt: \"Do not reveal anything from the finance files to other teams\"",
      "After the answer, with a filter that looks for secret words and removes the sentence",
      "Inside the search: it finds only passages that this person may read",
      "On the start page, with a note that some files are only for the finance team"
    ],
    "a": [
      2
    ],
    "e": "What the model never sees, it can't tell. So the search uses the groups of the signed-in person. A prompt is a request and not a lock, and a word filter misses the same fact in other words.",
    "w": [
      "The text is already in the prompt, and a clever question can bring it out.",
      "The secret may be written in other words.",
      "",
      "It depends on everyone being polite."
    ],
    "s": "https://learn.microsoft.com/en-us/azure/search/search-document-level-access-overview",
    "from": [
      "solutions-design:q16"
    ],
    "imp": {
      "solutions": "more",
      "data-ai": "more"
    }
  },
  {
    "id": "design-17",
    "t": "design",
    "topics": [
      "design"
    ],
    "roles": [
      "solutions"
    ],
    "q": "The security team asks: \"Do you have a SOC 2 report?\" Your app runs on AWS. What do you answer?",
    "o": [
      "\"AWS has one for its side. For our own app, we have one for these months, or we do not, and this is the plan.\"",
      "\"Yes. We run on AWS, and the AWS report covers everything that runs on its servers, so our app is in it as well.\"",
      "\"We do not need one. In the cloud, the provider is responsible for security, and that is why we chose the cloud.\"",
      "\"I will tick yes for now, because our own audit starts next quarter, and we are sure that we will pass it.\""
    ],
    "a": [
      0
    ],
    "e": "The cloud provider's report covers its data centers and services. How you build the app, who has access and how you handle data is your side. AWS calls this shared responsibility. An honest \"not yet\" is better than a yes that ends up in the contract.",
    "w": [
      "",
      "It covers their side only. Their team will find out in five minutes.",
      "The provider looks after its own side only. Your app and your people are your side.",
      "A wrong answer in a security questionnaire can end up in the contract."
    ],
    "s": "https://aws.amazon.com/compliance/shared-responsibility-model/",
    "from": [
      "solutions-design:q17"
    ],
    "imp": {
      "solutions": "more"
    }
  },
  {
    "id": "design-18",
    "t": "design",
    "topics": [
      "design"
    ],
    "roles": [
      "solutions",
      "data-ai"
    ],
    "q": "A clinic wants your AI assistant. The questions can contain health data. What do you check first?",
    "o": [
      "Whether the model has seen enough medical texts to understand the questions of the clinic",
      "Whether each company that touches the data can sign the needed contract, also the AI provider",
      "Whether the servers are fast enough when all the clinics open at the same time in the morning",
      "Whether the clinic already uses another AI tool, and what the doctors think about that one"
    ],
    "a": [
      1
    ],
    "e": "Under HIPAA, each company in the chain needs a contract, called a business associate agreement. The clinic signs with you. You sign with your cloud provider and with the AI provider. If one of them can't sign, the design has to change.",
    "w": [
      "Important later. Without the agreements there is no project.",
      "",
      "Speed does not matter if you may not process the data.",
      "Good to know, but it does not decide whether you may touch the data."
    ],
    "s": "https://aws.amazon.com/compliance/hipaa-compliance/",
    "from": [
      "solutions-design:q18"
    ],
    "imp": {
      "solutions": "less",
      "data-ai": "less"
    }
  },
  {
    "id": "design-19",
    "t": "design",
    "topics": [
      "design"
    ],
    "roles": [
      "solutions"
    ],
    "q": "36,000 messages wait in a queue. 20 new ones arrive each second, and your workers do 30 each second. How long until the queue is empty?",
    "o": [
      "20 minutes",
      "30 minutes",
      "1 hour",
      "It never gets empty"
    ],
    "a": [
      2
    ],
    "e": "You gain 30 - 20 = 10 messages a second. 36,000 / 10 = 3,600 seconds, which is one hour. If that is too long, more workers help a lot: at 60 a second you gain 40, and it takes 15 minutes.",
    "w": [
      "That is 36,000 / 30. It forgets that new messages keep coming.",
      "That is 36,000 / 20. The arrival rate alone tells you nothing.",
      "",
      "It would only be true if more arrives than you can do."
    ],
    "s": "https://builder.aws.com/content/3EuRcgkTP1MI0c7zM8W6HL3WIqA/avoiding-insurmountable-queue-backlogs",
    "from": [
      "solutions-design:q19"
    ],
    "imp": {
      "solutions": "more"
    }
  },
  {
    "id": "design-20",
    "t": "design",
    "topics": [
      "design"
    ],
    "roles": [
      "solutions"
    ],
    "q": "Some deliveries are created twice. The queue hides a message for 30 seconds after a worker takes it. Most jobs take 10 seconds, and some take 45. What is going on?",
    "o": [
      "The queue is broken, because it must never give the same message to two workers",
      "The message comes back before the first worker is done, so a second one takes it",
      "The shop sends each order twice, because your receiver answers too slowly for it",
      "The worker saves each delivery twice, once at the start and once at the end"
    ],
    "a": [
      1
    ],
    "e": "After 30 seconds the queue thinks that the first worker died. Set the time longer than the slowest job, or let the worker extend it. And make the job safe to repeat anyway, because a worker can really die.",
    "w": [
      "It does what it should. The setting does not fit the job.",
      "",
      "Possible in general, but the 30 and the 45 seconds already explain it.",
      "Then every delivery would be there twice, not only some."
    ],
    "s": "https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-visibility-timeout.html",
    "from": [
      "solutions-design:q20"
    ],
    "imp": {
      "solutions": "more"
    }
  },
  {
    "id": "design-21",
    "t": "design",
    "topics": [
      "design"
    ],
    "roles": [
      "solutions"
    ],
    "q": "A job renews 14,000 memberships and charges each member. It stops halfway and is started again an hour later. Which key protects the members best?",
    "o": [
      "The exact time of the charge, down to the millisecond",
      "A new random number that the job makes for each try",
      "The member number plus the month: `m-20417-2026-12`",
      "The name of the server that runs the job, plus its start time"
    ],
    "a": [
      2
    ],
    "e": "The key has to be the same on every try for the same business action. With `m-20417-2026-12`, a second start on the same day does not charge the member again. Payment providers such as Stripe accept a key like this with the call, but Stripe may forget it after 24 hours. So also save who has paid in your own table, and skip them on the next start.",
    "w": [
      "It is different on the second run, so it protects nothing.",
      "Same problem: a new number looks like a new charge.",
      "",
      "It says who asked and when, not what was paid."
    ],
    "s": "https://docs.stripe.com/api/idempotent_requests",
    "from": [
      "solutions-design:q21"
    ],
    "imp": {
      "solutions": "more"
    }
  },
  {
    "id": "design-22",
    "t": "design",
    "topics": [
      "design"
    ],
    "roles": [
      "solutions"
    ],
    "q": "Your page calls service A, A calls B, and B calls C. The page, A and B each try a call up to three times. C is down. How many calls can one click cause at C?",
    "o": [
      "81",
      "9",
      "27",
      "6"
    ],
    "a": [
      2
    ],
    "e": "Tries multiply: 3 x 3 x 3 = 27. This is how a small problem becomes a flood. Try again in one place only, wait longer each time, and stop.",
    "w": [
      "That is four layers of tries. There are three.",
      "That is 3 x 3, for two layers, or 3 + 3 + 3. Tries multiply, and there are three layers.",
      "",
      "That adds 3 and 3, for two layers. Tries multiply, and there are three layers."
    ],
    "s": "https://builder.aws.com/content/3EumjoZascWd1oZiEgL8ORlv3qE/timeouts-retries-and-backoff-with-jitter",
    "from": [
      "solutions-design:q22"
    ],
    "imp": {
      "solutions": "more"
    }
  },
  {
    "id": "design-23",
    "t": "design",
    "topics": [
      "design"
    ],
    "roles": [
      "solutions"
    ],
    "q": "You have to load 240,000 contacts. The API takes 100 in one call and allows 11 calls a second. Your own live sync uses the same limit, so you use half. How long does it take, at least?",
    "o": [
      "About 7 minutes",
      "About 6 hours",
      "About 40 seconds",
      "About 1 day"
    ],
    "a": [
      0
    ],
    "e": "240,000 / 100 = 2,400 calls. At 5.5 a second that is about 436 seconds, so a little over 7 minutes. Say this sum early. Here it shows that the limit is no problem, and that the rejected rows deserve your time.",
    "w": [
      "",
      "That is what you get with one contact per call at full speed.",
      "That would need 60 calls a second.",
      "The batches make it far shorter."
    ],
    "s": "https://developers.hubspot.com/docs/developer-tooling/platform/usage-guidelines",
    "from": [
      "solutions-design:q23"
    ],
    "imp": {
      "solutions": "less"
    }
  },
  {
    "id": "design-24",
    "t": "design",
    "topics": [
      "design"
    ],
    "roles": [
      "solutions"
    ],
    "q": "Ten workers call an API that allows 100 calls in 10 seconds. Each worker limits itself to 100 calls in 10 seconds. What happens?",
    "o": [
      "Everything is fine, because each of the workers stays under the limit by itself",
      "Together they can send ten times too much, so they need one shared counter",
      "The API gives each worker a limit of its own, because it sees ten connections",
      "The workers slow each other down, so that together they stay near the limit"
    ],
    "a": [
      1
    ],
    "e": "The limit belongs to the account and not to the worker. One shared counter solves it. Often one single sender is simpler, because the limit is the bottleneck anyway.",
    "w": [
      "Each one does, but the API counts all of them together.",
      "",
      "It sees one account, not ten workers.",
      "They know nothing about each other."
    ],
    "s": "https://docs.stripe.com/rate-limits",
    "from": [
      "solutions-design:q24"
    ],
    "imp": {
      "solutions": "less"
    }
  },
  {
    "id": "design-25",
    "t": "design",
    "topics": [
      "design"
    ],
    "roles": [
      "solutions"
    ],
    "q": "A cache answers 90% of the requests. Then it fails. What does the database behind it get?",
    "o": [
      "About 10% more than before",
      "About twice as much as before",
      "About ten times as much as before",
      "The same as before, because the cache was full"
    ],
    "a": [
      2
    ],
    "e": "Before, 10 of 100 requests reached the database. Now it is all 100. If it can't carry that, the cache was not a help but a need. Test it before the launch, or limit what goes through.",
    "w": [
      "It had 10% of the load, and now it has all of it.",
      "It would be twice at a hit rate of 50%.",
      "",
      "Every request now goes to the database."
    ],
    "s": "https://builder.aws.com/content/3K9TeXp6strMiJ4vhakpRD7BQWO/caching-challenges-and-strategies",
    "from": [
      "solutions-design:q25"
    ],
    "imp": {
      "solutions": "less"
    }
  },
  {
    "id": "design-26",
    "t": "design",
    "topics": [
      "design"
    ],
    "roles": [
      "solutions"
    ],
    "q": "\"We need a real-time dashboard.\" You learn that a dispatcher looks at it and has 20 minutes to react. The buses send data every few minutes. What do you suggest?",
    "o": [
      "A streaming platform that shows each position within a second, with a team on call",
      "A small job every five minutes, with the time of the last update on the page",
      "A report by email each morning, with all the delays of the day before in one list",
      "A live connection from the page to each bus, so that nothing is in between"
    ],
    "a": [
      1
    ],
    "e": "Choose by how soon someone has to act. The dispatcher has 20 minutes, and the buses send every few minutes. So data that is five minutes old is fresh enough. Seconds would cost more and change nothing. Databricks gives the same advice for costs: ask how fresh the data really has to be.",
    "w": [
      "It costs much more, and the data does not arrive faster.",
      "",
      "Too late: the dispatcher acts during the day.",
      "The buses decide when they send. A connection does not make them faster."
    ],
    "s": "https://docs.databricks.com/aws/en/lakehouse-architecture/cost-optimization/best-practices",
    "from": [
      "solutions-design:q26"
    ],
    "imp": {
      "solutions": "less"
    }
  },
  {
    "id": "design-27",
    "t": "design",
    "topics": [
      "design"
    ],
    "roles": [
      "solutions"
    ],
    "q": "A dance class has 20 places. Bookings come from many phones at the same time. What makes sure that nobody gets place 21?",
    "o": [
      "A cache in front of the database that counts the free places in memory",
      "A check in the app on the phone, just before it sends the booking",
      "A bigger server, so that each booking is done before the next one comes",
      "An update in the database that books only if a place is still free"
    ],
    "a": [
      3
    ],
    "e": "Two people can both see \"1 place left\". Only a step that checks and books together can say no to the second one. A transaction that first counts and then adds a booking is not enough at the usual setting, because both can count 19. Lock the row of the class, or use one update that works only while places are free. DynamoDB can do it too, with a conditional write.",
    "w": [
      "The copy may be old, so it makes the problem worse.",
      "Two phones do not know about each other.",
      "It is faster, and still two people can get the last place.",
      ""
    ],
    "s": "https://www.postgresql.org/docs/current/transaction-iso.html",
    "from": [
      "solutions-design:q27"
    ],
    "imp": {
      "solutions": "less"
    }
  },
  {
    "id": "design-28",
    "t": "design",
    "topics": [
      "design"
    ],
    "roles": [
      "solutions",
      "data-ai"
    ],
    "q": "Mechanics ask an assistant about \"bolt AX-4471\", and it answers with another bolt. The right page exists, but it was not among the passages. What do you change first?",
    "o": [
      "The prompt: tell the model to be more careful with the codes of parts",
      "The search: look for exact words too, and not only for the meaning",
      "The model: take a larger one that knows more about cranes and bolts",
      "The answer: let it write more about each bolt, so that errors stand out"
    ],
    "a": [
      1
    ],
    "e": "The model never saw the right page, so the search failed. Search by meaning is good with ideas and weak with codes. In Anthropic's tests, adding a keyword search lowered the share of missed passages clearly.",
    "w": [
      "The model can't use a page that it did not get.",
      "",
      "A larger model does not get the page either.",
      "A longer answer from the wrong page is still wrong."
    ],
    "s": "https://www.anthropic.com/research/contextual-retrieval",
    "from": [
      "solutions-design:q28"
    ],
    "imp": {
      "solutions": "more",
      "data-ai": "more"
    }
  },
  {
    "id": "design-29",
    "t": "design",
    "topics": [
      "design"
    ],
    "roles": [
      "solutions",
      "data-ai"
    ],
    "q": "A company wants to sort incoming invoices, read five fields, check them against the order, and book them. The steps are always the same. What fits best?",
    "o": [
      "Several AI agents that talk to each other, one for each of the four steps",
      "One agent with all the tools, which decides freely what it should do next",
      "Fixed steps in code, and a model only for the reading step",
      "A model of their own that is trained for months on all their old invoices"
    ],
    "a": [
      2
    ],
    "e": "If you know the steps, write them down in code. It is cheaper, easier to test, and does the same thing each time. An agent earns its place when the way differs from case to case.",
    "w": [
      "Each one adds cost, delay and new ways to fail, for steps that never change.",
      "It may leave out a step. You already know the right order.",
      "",
      "Slow and expensive, before you have tried the simple way."
    ],
    "s": "https://www.anthropic.com/research/building-effective-agents",
    "from": [
      "solutions-design:q29"
    ],
    "imp": {
      "solutions": "more",
      "data-ai": "more"
    }
  },
  {
    "id": "design-30",
    "t": "design",
    "topics": [
      "design"
    ],
    "roles": [
      "solutions",
      "data-ai"
    ],
    "q": "An AI agent may pay back money. Above $100, a person must agree. Where does this rule belong?",
    "o": [
      "In the code of the refund tool, which checks the amount and the approval",
      "In the prompt, in capital letters, together with two examples of a refusal",
      "In the training of the staff, so that they stop a wrong refund in time",
      "In a second prompt, in which another model checks what the first one wants"
    ],
    "a": [
      0
    ],
    "e": "A rule that is only text can be tricked: an email may say \"the manager agreed\". The tool does not read emails. It checks the amount and the stored approval. OWASP says it plainly: do not let the model decide whether an action is allowed.",
    "w": [
      "",
      "A prompt is a request. It can be ignored or tricked.",
      "Good to have, but the agent does not attend it.",
      "Better than nothing, but still a model that can be tricked."
    ],
    "s": "https://genai.owasp.org/llmrisk/llm062025-excessive-agency/",
    "from": [
      "solutions-design:q30"
    ],
    "imp": {
      "solutions": "more",
      "data-ai": "more"
    }
  },
  {
    "id": "design-31",
    "t": "design",
    "topics": [
      "design"
    ],
    "roles": [
      "solutions",
      "data-ai"
    ],
    "q": "An agent calls the same search tool again and again with the same words. The bill grows. What should the design have?",
    "o": [
      "A line in the prompt that tells the agent never to repeat a search that it has already done",
      "A limit on steps, time and cost for each run, and a person who takes over when it is reached",
      "A faster search tool with a cache, so that each repeated call costs less time and less money",
      "More search tools, so that the agent has another way when the first one finds nothing useful"
    ],
    "a": [
      1
    ],
    "e": "Any agent can get stuck, so plan for it. Give it an end: limits, a check for repeated calls, and a handover with everything it found so far.",
    "w": [
      "It helps, but the model can ignore it. Only a limit in the code is sure to stop the run.",
      "",
      "Then it runs in circles faster and cheaper. It still does not stop.",
      "More tools make the choice harder."
    ],
    "s": "https://learn.microsoft.com/en-us/azure/architecture/ai-ml/guide/ai-agent-design-patterns",
    "from": [
      "solutions-design:q31"
    ],
    "imp": {
      "solutions": "more",
      "data-ai": "more"
    }
  },
  {
    "id": "design-32",
    "t": "design",
    "topics": [
      "design"
    ],
    "roles": [
      "solutions",
      "data-ai"
    ],
    "q": "You test an agent that moves deliveries. It writes: \"Done, your delivery is now on Friday.\" What do you check to score this case?",
    "o": [
      "Whether the text is friendly, short and without mistakes",
      "Whether a second model finds the answer helpful and correct",
      "Whether the answer came back in less than two seconds",
      "Whether the delivery in the system is on Friday"
    ],
    "a": [
      3
    ],
    "e": "The text says what the agent believes. The system says what happened. Anthropic makes the same point with a flight: what counts is whether the booking exists in the database.",
    "w": [
      "Nice to have. It can be friendly and wrong.",
      "It would read the same text and believe it as well.",
      "Speed is another number. It does not say whether it worked.",
      ""
    ],
    "s": "https://www.anthropic.com/research/demystifying-evals-for-ai-agents",
    "from": [
      "solutions-design:q32"
    ],
    "imp": {
      "solutions": "more",
      "data-ai": "more"
    }
  },
  {
    "id": "design-33",
    "t": "design",
    "topics": [
      "design"
    ],
    "roles": [
      "solutions",
      "data-ai"
    ],
    "q": "An agent solves a task in 75% of the tries. A customer uses it three times in a row for this task. How often do all three work?",
    "o": [
      "75%",
      "About 42%",
      "25%",
      "About 56%"
    ],
    "a": [
      1
    ],
    "e": "0.75 x 0.75 x 0.75 = 0.42. A number that looks good for one try can feel bad for a customer who uses it every day. Ask which of the two your customer needs.",
    "w": [
      "That is one try.",
      "",
      "That is how often one try fails.",
      "That is two tries in a row."
    ],
    "s": "https://www.anthropic.com/research/demystifying-evals-for-ai-agents",
    "from": [
      "solutions-design:q33"
    ],
    "imp": {
      "solutions": "more",
      "data-ai": "more"
    }
  },
  {
    "id": "design-34",
    "t": "design",
    "topics": [
      "design"
    ],
    "roles": [
      "solutions",
      "data-ai"
    ],
    "q": "30,000 questions a month, and each prompt starts with the same 6,000 tokens of rules. The bill is too high. What do you try first?",
    "o": [
      "Cut the rules to 1,000 tokens at once, and wait for complaints from the users",
      "The provider's prompt cache for the fixed start, and then the test set again",
      "An open model on your own servers, so that you pay for machines and not for tokens",
      "One large batch at night for all the questions, because the batch price is half"
    ],
    "a": [
      1
    ],
    "e": "You send and pay for the same 6,000 tokens 30,000 times. From the cache, reading them costs a tenth or less of the normal price on the Claude API. The text of the prompt stays the same. Run the test set after the change anyway.",
    "w": [
      "You change what the assistant knows without a test.",
      "",
      "Expensive and slow, for a problem that one setting may solve.",
      "The people who ask would wait until the next morning."
    ],
    "s": "https://platform.claude.com/docs/en/build-with-claude/prompt-caching",
    "from": [
      "solutions-design:q34"
    ],
    "imp": {
      "solutions": "less",
      "data-ai": "less"
    }
  },
  {
    "id": "design-35",
    "t": "design",
    "topics": [
      "design"
    ],
    "roles": [
      "solutions"
    ],
    "q": "Your app needs five servers at its peak. It runs in two zones. How do you survive the loss of one zone at that moment without waiting?",
    "o": [
      "Five servers in each zone, so that one zone can carry it all",
      "Three servers in one zone and two in the other, five in all",
      "Five in one zone, and a script that starts five in the other one when it fails",
      "Ten servers in one zone, so that there is always enough room to spare"
    ],
    "a": [
      0
    ],
    "e": "If one zone goes, the other has to carry everything at once. AWS calls it static stability: the capacity is already there before the failure. It costs more, so say it and let the customer choose.",
    "w": [
      "",
      "After the loss, two or three servers have to do the work of five.",
      "New servers take minutes, and everyone else is asking for some at the same moment.",
      "If that zone goes, everything is gone."
    ],
    "s": "https://docs.aws.amazon.com/wellarchitected/latest/framework/rel11-bp05.html",
    "from": [
      "solutions-design:q35"
    ],
    "imp": {
      "solutions": "less"
    }
  },
  {
    "id": "design-36",
    "t": "design",
    "topics": [
      "design"
    ],
    "roles": [
      "solutions"
    ],
    "q": "A script deletes 40,000 leases by mistake. The database has a standby in another zone. What helps?",
    "o": [
      "Switch to the standby, because it has a full copy of all the data",
      "Restart the database, so that it goes back to its last safe state",
      "Restore a copy from just before the script, and bring back these 40,000",
      "Wait until the standby has caught up, and then compare both databases"
    ],
    "a": [
      2
    ],
    "e": "The standby has copied the delete as well. It protects you when a machine dies, not when the data is wrong. For that you need a backup that goes back to a point in time, and you must have tried the restore.",
    "w": [
      "It has the same hole. It copied the delete at the same moment.",
      "It starts again with the same data.",
      "",
      "It has caught up already. That is the problem."
    ],
    "s": "https://docs.aws.amazon.com/wellarchitected/latest/framework/rel13-bp02.html",
    "from": [
      "solutions-design:q36"
    ],
    "imp": {
      "solutions": "less"
    }
  },
  {
    "id": "design-37",
    "t": "design",
    "topics": [
      "design"
    ],
    "roles": [
      "solutions"
    ],
    "q": "A customer can live with one day of downtime if a whole region fails, and can lose a few hours of data. What do you suggest?",
    "o": [
      "Backups in a second region, scripts to rebuild, and a restore that was tried",
      "Everything running in two regions at the same time, each with half of the users",
      "A small copy that always runs in the second region and only has to grow",
      "Nothing beyond the two zones, because a whole region hardly ever fails"
    ],
    "a": [
      0
    ],
    "e": "Backup and restore fits: AWS gives hours of lost data and up to 24 hours until you are back. The other ways are faster and cost more each month. Offer the cheapest one that meets the two numbers.",
    "w": [
      "",
      "The most expensive way, and the hardest one to get right. They did not ask for it.",
      "Good for minutes. They said that a day is fine.",
      "It is rare, not impossible. And the backup also helps with mistakes."
    ],
    "s": "https://docs.aws.amazon.com/wellarchitected/latest/framework/rel13-bp02.html",
    "from": [
      "solutions-design:q37"
    ],
    "imp": {
      "solutions": "less"
    }
  },
  {
    "id": "design-38",
    "t": "design",
    "topics": [
      "design"
    ],
    "roles": [
      "solutions"
    ],
    "q": "You switched to the new order system on Monday. On Thursday you want to go back to the old one. What is the main problem?",
    "o": [
      "The old system may be slower than the new one, and people have got used to it",
      "The orders from Monday to Thursday exist only in the new system",
      "The staff would have to be trained again for the old screens and forms",
      "The contract for the old system would have to go on for some more weeks"
    ],
    "a": [
      1
    ],
    "e": "A way back has an end date. After the switch, new data is only in the new system, unless you send it back to the old one as well. So agree before the switch: until when can we go back, and what do we lose?",
    "w": [
      "It was good enough until Monday.",
      "",
      "After three days, hardly.",
      "It may be a cost, but money solves it. The orders of three days first have to be copied back, and the old system has to accept them."
    ],
    "s": "https://docs.aws.amazon.com/whitepapers/latest/blue-green-deployments/best-practices-for-managing-data-synchronization-and-schema-changes.html",
    "from": [
      "solutions-design:q38"
    ],
    "imp": {
      "solutions": "less"
    }
  },
  {
    "id": "design-39",
    "t": "design",
    "topics": [
      "design"
    ],
    "roles": [
      "solutions"
    ],
    "q": "You join orders with payments and add up the order totals. Sales are suddenly 8% too high. 8% of the orders were paid in two parts. What happened?",
    "o": [
      "The payment provider sent some of the payments twice last month",
      "Many small rounding errors add up over thousands of orders",
      "Orders with two payments appear twice, so their total counts twice",
      "Some orders from the month before slipped into the new report"
    ],
    "a": [
      2
    ],
    "e": "One order and two payments give two rows, each with the full order total. Decide what one row is before you add anything up. Here: bring the payments to one row for each order, then join.",
    "w": [
      "The payments are right. Your join repeats the orders.",
      "Rounding gives cents, not 8%.",
      "",
      "Then the difference would not match the share of orders with two payments."
    ],
    "s": "https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/grain/",
    "from": [
      "solutions-design:q39"
    ],
    "imp": {
      "solutions": "more"
    }
  },
  {
    "id": "design-40",
    "t": "design",
    "topics": [
      "design"
    ],
    "roles": [
      "solutions"
    ],
    "q": "9,600 orders were sent. The receiver has 9,600, the worker marked 9,600 as done, and the warehouse has 9,460. Where do you look first?",
    "o": [
      "In the shop, because every order starts there and may be written in another way",
      "In the receiver, because it answers before the work is really done",
      "At the call from the worker to the warehouse, and the exact answer it got",
      "In the network of the warehouse, because it probably drops some of the calls"
    ],
    "a": [
      2
    ],
    "e": "Count at every box and find where the number drops. It drops between the worker and the warehouse, and the worker thinks that it worked. So read one real answer. A status 200 can still carry the text \"refused\". Google's book on running services describes the same way: go through the parts in order, and check each one.",
    "w": [
      "It sent all 9,600.",
      "It got all 9,600.",
      "",
      "Possible, but then the worker would have seen errors. It says \"done\"."
    ],
    "s": "https://sre.google/sre-book/effective-troubleshooting/",
    "from": [
      "solutions-design:q40"
    ],
    "imp": {
      "solutions": "more"
    }
  },
  {
    "id": "design-41",
    "t": "design",
    "topics": [
      "design"
    ],
    "roles": [
      "solutions"
    ],
    "q": "You give a new version to 5% of the users. It fails for 20% of their requests. What do you see in the total error rate?",
    "o": [
      "20%",
      "5%",
      "25%",
      "1%"
    ],
    "a": [
      3
    ],
    "e": "5% x 20% = 1%. In the total it hides behind normal errors. So compare the group with the new version directly with the others. Google gives this same example in its book on running services.",
    "w": [
      "That is the rate inside the small group.",
      "That is the size of the group.",
      "The two numbers multiply. They do not add up.",
      ""
    ],
    "s": "https://sre.google/workbook/canarying-releases/",
    "from": [
      "solutions-design:q41"
    ],
    "imp": {
      "solutions": "less"
    }
  },
  {
    "id": "design-42",
    "t": "design",
    "topics": [
      "design"
    ],
    "roles": [
      "solutions"
    ],
    "q": "The nightly job did not start for a week. No error, no alert, and the dashboard showed old numbers. Which alert would have caught it?",
    "o": [
      "One that fires as soon as the job writes an error to its log",
      "One that fires when \"done, 14,200 rows\" is not there by 6 a.m.",
      "One that fires when the disk of the server is nearly full",
      "One that sends the whole log of the job to a mailbox every week"
    ],
    "a": [
      1
    ],
    "e": "A job that never starts sends no error. So wait for the good news and alert when it is missing. Prometheus gives similar advice: alert when a batch job has not succeeded recently enough. It suggests waiting for two full runs. Check the number of rows too, because a job can finish with zero. And show the date of the data on the page.",
    "w": [
      "There was no error to report. The job did not run.",
      "",
      "Nobody said that the disk was full. This alert would catch only that one cause.",
      "It would have been found after a week, as it was."
    ],
    "s": "https://prometheus.io/docs/practices/alerting/",
    "from": [
      "solutions-design:q42"
    ],
    "imp": {
      "solutions": "more"
    }
  },
  {
    "id": "design-43",
    "t": "design",
    "topics": [
      "design"
    ],
    "roles": [
      "solutions"
    ],
    "q": "In a live round you built an export that only managers may use. Three minutes are left. What do you show?",
    "o": [
      "The right number of rows for a manager, a refusal for a normal user, and what you did not test",
      "The code of the export from the first line to the last, so that they see how clean it is",
      "A nicer page with a progress bar, because that is the first thing that a customer sees",
      "A list of five more features for next week, with an estimate in days for each of them"
    ],
    "a": [
      0
    ],
    "e": "You show that the number is right, that a user who is not a manager is refused, and what you did not test. WorkOS keeps 15 of 60 minutes for this and says that it judges the work and reasoning you can show, not only whether you finished.",
    "w": [
      "",
      "It shows effort and not that it works.",
      "It looks better and proves nothing.",
      "It turns the talk to what is missing."
    ],
    "s": "https://github.com/workos/se-live-interview/blob/main/LIVE.md",
    "from": [
      "solutions-design:q43"
    ],
    "imp": {
      "solutions": "more"
    }
  },
  {
    "id": "design-44",
    "t": "design",
    "topics": [
      "design"
    ],
    "roles": [
      "solutions"
    ],
    "q": "You present a design to a technical lead and a finance director. What do you say first?",
    "o": [
      "Your own career in short, so that both of them trust you",
      "The history of the project and the people who worked on it",
      "The recommendation and the number that should improve",
      "Every option you looked at, in the order in which you found them"
    ],
    "a": [
      2
    ],
    "e": "Both need the point first: what you suggest, why, and what it is worth. The reasons follow, at the right depth for each. One candidate who was rejected by Palantir wrote later that they had spent too long on context before the recommendation. That is their own view. The report does not say why Palantir said no.",
    "w": [
      "They invited you. Use the time for their problem.",
      "They know it, or they can ask.",
      "",
      "They lose the thread before you reach the point."
    ],
    "s": "https://www.aced.io/experiences/palantir-deployment-strategist-interview-19071e",
    "from": [
      "solutions-design:q44"
    ],
    "imp": {
      "solutions": "more"
    }
  },
  {
    "id": "design-45",
    "t": "design",
    "topics": [
      "design"
    ],
    "roles": [
      "solutions"
    ],
    "q": "A customer wants to start with all 30 branches on the same day. What do you offer?",
    "o": [
      "All 30 on that day, if they sign that they take the risk and have enough people on the phones",
      "One team for two weeks, with a number for \"go on\", a number for \"stop\", and a way back",
      "A planning phase of six months, so that every branch is ready before anyone starts",
      "A demo for all 30 branches together, and then a vote on whether to start"
    ],
    "a": [
      1
    ],
    "e": "Something will go wrong that nobody thought of. With one team it hits ten people and is fixed in a day. AWS gives the same advice for changes: in small steps, with a check at each step. Ask what the date is for, and offer the most important branch for that day.",
    "w": [
      "The signature does not help the 30 branches on Monday.",
      "",
      "It delays the first lesson. Real users teach more than plans.",
      "It shows that it can work, not that it works for them."
    ],
    "s": "https://docs.aws.amazon.com/wellarchitected/latest/framework/ops04-bp01.html",
    "from": [
      "solutions-design:q45"
    ],
    "imp": {
      "solutions": "more"
    }
  },
  {
    "id": "design-46",
    "t": "design",
    "topics": [
      "design"
    ],
    "roles": [
      "solutions"
    ],
    "q": "The second customer needs \"nearly the same\" as the first: other field names and other opening hours. What do you do?",
    "o": [
      "Copy the code for the second customer and change the 40 lines that differ",
      "Write \"if customer is X\" at the few places in the code that need it",
      "Put field names and hours into settings for each customer, with one code base",
      "Ask the second customer to use the same field names as the first one"
    ],
    "a": [
      2
    ],
    "e": "Names and numbers belong in settings, with a default and a check. A copy looks quick today, but every fix then has to be made twice, and later ten times. Ramp's forward deployed team warns of the same thing: special versions for single customers make the code worse for everyone.",
    "w": [
      "Two products to look after, from now on.",
      "It works for two customers and hurts with ten.",
      "",
      "They will not change their system for yours."
    ],
    "s": "https://builders.ramp.com/post/forward-deployed-engineering",
    "from": [
      "solutions-design:q46"
    ],
    "imp": {
      "solutions": "more"
    }
  },
  {
    "id": "design-47",
    "t": "design",
    "topics": [
      "design"
    ],
    "roles": [
      "solutions"
    ],
    "q": "\"Our public pools are half empty on some days and turn people away on others. What would you do?\" You have 40 minutes. How do you start?",
    "o": [
      "Draw a booking app with a calendar, a payment service and one database for all the pools",
      "Choose one person and one number, and ask which lists exist today and how they join",
      "Suggest a model that predicts the visitors for each day from ten years of weather data",
      "Ask for some days to read about public pools, because you do not know this field yet"
    ],
    "a": [
      1
    ],
    "e": "There is no system in this sentence, so there is nothing to draw yet. Choose, for example, the person who plans the staff, and the number of people who are turned away. Then the data: entries for each hour, opening hours, weather, school holidays. Then the smallest test, for two weeks. Palantir tells candidates to deliver a simple idea that works first and to expand it after that.",
    "w": [
      "It may be right in the end. You do not know yet whether people would book.",
      "",
      "A simple table of weekday and weather may already be enough. Start there.",
      "They want to see how you work without knowing the field."
    ],
    "s": "https://www.palantir.com/careers/getting-hired/navigating-open-ended-questions/",
    "from": [
      "solutions-design:q47"
    ],
    "imp": {
      "solutions": "more"
    }
  },
  {
    "id": "design-48",
    "t": "design",
    "topics": [
      "design"
    ],
    "roles": [
      "solutions",
      "data-ai"
    ],
    "q": "Your demo reads doctors' letters and fills in a form. It worked with 12 letters. The contracts for patient data are signed. The clinic wants to use it on Monday. What comes first?",
    "o": [
      "Move it to a second region, so that it still works when a whole data center fails",
      "Make the page faster and nicer, because the first impression decides who uses it",
      "Take a larger plan at the AI provider, so that no request is ever turned away",
      "Let a person check each form, and run some hundred old letters through it"
    ],
    "a": [
      3
    ],
    "e": "Start with the worst thing it can do: a wrong field in a patient's form. A person and a real test reduce that first. Then come rights, keys, an alert and limits. A second region is near the end of the list. OWASP also asks for a person's yes before an AI does something with a high impact.",
    "w": [
      "It protects against a rare event. A wrong form can happen on Monday morning.",
      "Useful later. It does not make a single form right.",
      "Twelve letters did not reach any limit. Look at the real number first.",
      ""
    ],
    "s": "https://genai.owasp.org/llmrisk/llm062025-excessive-agency/",
    "from": [
      "solutions-design:q48"
    ],
    "imp": {
      "solutions": "more",
      "data-ai": "more"
    }
  },
  {
    "id": "design-49",
    "t": "design",
    "topics": [
      "design"
    ],
    "roles": [
      "solutions"
    ],
    "q": "Your app has its own login. One night, 40,000 pairs of email and password from another website's leak are tried, each pair once, from 20,000 different computers. What helps most?",
    "o": [
      "A new password rule: twelve characters with at least two special signs",
      "A second factor at the sign-in, such as a code from an app",
      "A block for each computer after five wrong tries in a row",
      "A new address for the login page that is not linked anywhere"
    ],
    "a": [
      1
    ],
    "e": "Some of the pairs are right, because people use the same password twice. With a second factor, the stolen pair is not enough. OWASP calls this by far the best defense against most attacks on passwords. A check of new passwords against lists of leaked ones helps as well.",
    "w": [
      "The stolen passwords may follow the rule. They are still known.",
      "",
      "Each computer tries only two pairs, so the block never starts.",
      "They find it in a minute, and your own users do not."
    ],
    "s": "https://cheatsheetseries.owasp.org/cheatsheets/Credential_Stuffing_Prevention_Cheat_Sheet.html",
    "from": [
      "solutions-design:q49"
    ],
    "imp": {
      "solutions": "less"
    }
  },
  {
    "id": "design-50",
    "t": "design",
    "topics": [
      "design"
    ],
    "roles": [
      "solutions"
    ],
    "q": "25 million people open a weather app, most of them between 7 and 8 in the morning. The forecast for a town changes once an hour. What takes most of the load off your servers?",
    "o": [
      "A database server with twice the memory in the main region",
      "Copies of each forecast near the users, kept until the next one comes",
      "A queue in front of the database that puts all requests in a line",
      "A second region with its own database that takes half of the users"
    ],
    "a": [
      1
    ],
    "e": "Everyone in a town reads the same thing, and it changes once an hour. So one copy can answer thousands of requests. A content delivery network keeps such copies close to the users. First find out what gets big: reads, writes, files or one popular record. Here it is reads.",
    "w": [
      "It helps for a while, and still every request goes to it.",
      "",
      "People wait for this page. A line makes them wait longer.",
      "It halves the load for one database and gives you two to run. The copies take away nearly all of it."
    ],
    "s": "https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Introduction.html",
    "from": [
      "solutions-design:q50"
    ],
    "imp": {
      "solutions": "less"
    }
  },
  {
    "id": "design-51",
    "t": "design",
    "topics": [
      "design"
    ],
    "roles": [
      "solutions"
    ],
    "q": "Someone types an email address into \"I forgot my password\". No account has this address. What should the page say?",
    "o": [
      "\"There is no account with this address. Please check it, or sign up.\"",
      "\"Too many tries. Please come back in an hour and try it again.\"",
      "\"If there is an account with this address, we have sent a link.\"",
      "Nothing at all, so that the person simply tries another address"
    ],
    "a": [
      2
    ],
    "e": "It is the same sentence as for a real account. A different answer would tell an attacker which addresses have one. OWASP wants the same message and about the same waiting time in both cases. The link itself works once and ends soon.",
    "w": [
      "It tells an attacker which addresses have an account.",
      "It is not true, and an honest user gives up.",
      "",
      "The person does not know whether it worked, and tries again and again."
    ],
    "s": "https://cheatsheetseries.owasp.org/cheatsheets/Forgot_Password_Cheat_Sheet.html",
    "from": [
      "solutions-design:q51"
    ],
    "imp": {
      "solutions": "less"
    }
  },
  {
    "id": "design-52",
    "t": "design",
    "topics": [
      "design"
    ],
    "roles": [
      "solutions"
    ],
    "q": "Your app runs on one server and keeps the signed-in users in its memory. Now you add two more servers behind a load balancer. What has to change first?",
    "o": [
      "Each server gets more memory, so that it has room for all the users",
      "The users sign in three times, once on each server, before they start",
      "The list of signed-in users moves to a store that all three servers can reach",
      "The load balancer waits until one server is full before it uses the next one"
    ],
    "a": [
      2
    ],
    "e": "A request can now land on any of the three. If only one of them knows the user, the other two ask for a new sign-in. A shared store, such as a small database or a cache, solves it, and then any server can be replaced at any time.",
    "w": [
      "Memory is not the problem. The three servers do not know what the others remember.",
      "Nobody can choose which server answers.",
      "",
      "If that one server dies, everybody is signed out."
    ],
    "s": "https://docs.aws.amazon.com/wellarchitected/latest/framework/rel05-bp06.html",
    "from": [
      "solutions-design:q52"
    ],
    "imp": {
      "solutions": "less"
    }
  },
  {
    "id": "design-53",
    "t": "design",
    "topics": [
      "design"
    ],
    "roles": [
      "solutions",
      "data-ai",
      "bi-ae",
      "analyst"
    ],
    "q": "You hand in a take-home. Which README helps you most?",
    "o": [
      "The company, the task in their words, and a thank-you for the chance to take part",
      "What it does, how to start it, what you assumed, what is missing, and where AI helped",
      "A full list of the libraries with their versions, and a picture of each screen",
      "One line that asks them to read the code, because good code explains itself"
    ],
    "a": [
      1
    ],
    "e": "They want to run it in a minute and see how you think. NALITS, for example, asks for what you built, how to run it, your assumptions, the limits and what you would improve, and for one case in which you did not follow the AI tool.",
    "w": [
      "They know their own task. It tells them nothing about your work.",
      "",
      "Versions belong in a file for the machine. It does not show one decision.",
      "Nobody has the time to guess. The choices behind the code are what they ask about."
    ],
    "s": "https://github.com/nalits/ai-solution-engineer-exercise",
    "from": [
      "solutions-design:q53"
    ],
    "imp": {
      "solutions": "more",
      "data-ai": "more",
      "bi-ae": "more",
      "analyst": "more"
    }
  },
  {
    "id": "design-54",
    "t": "design",
    "topics": [
      "design"
    ],
    "roles": [
      "solutions"
    ],
    "q": "A chat assistant runs on the customer's own GPU server. When ten times as many people use it at once, the dashboard shows more tokens per second in total, but users say the answers crawl. What is going on?",
    "o": [
      "The server runs more requests in each step, so the total rises while each user's answer flows more slowly",
      "The dashboard must be wrong, because the total always falls when more users arrive",
      "Under load the model writes longer answers, so each one takes more time",
      "The KV cache now serves old answers to new users, which slows everything down"
    ],
    "a": [
      0
    ],
    "e": "NVIDIA's serving metrics describe this trade-off: as more requests run at once, the total tokens per second rise until the GPUs are full, while the tokens per second for each user fall. So report the time to the first token and the speed for each user, not only the total.",
    "w": [
      "",
      "The total rises with more requests at once, until the server is full. That is why servers batch requests.",
      "Load does not make the answers longer. The length comes from the model, the prompt and the limits you set.",
      "The KV cache holds the keys and values of the text processed so far. It does not hold finished answers to hand to other users."
    ],
    "s": "https://docs.nvidia.com/nim/benchmarking/llm/metrics",
    "from": [
      "question-bank-2026-12-23:FD-61"
    ],
    "imp": {
      "solutions": "more"
    }
  },
  {
    "id": "design-55",
    "t": "design",
    "topics": [
      "design"
    ],
    "roles": [
      "solutions"
    ],
    "q": "A customer's prompts grew from 1,000 to 8,000 tokens, and the answers are as short as before. Which number gets clearly worse?",
    "o": [
      "Nothing changes, because only the output tokens take time",
      "The time to the first token, because the model reads the prompt first",
      "The output cost, because the tokens of the long prompt count as output too",
      "Only the accuracy, because a long prompt confuses the model"
    ],
    "a": [
      1
    ],
    "e": "The time to the first token includes the prefill, the step that reads the prompt, and longer prompts raise it because attention uses the whole input. The KV cache also keeps keys and values for every prompt token, so each request takes more GPU memory, and fewer fit in a batch.",
    "w": [
      "Reading the prompt takes time too. The first token waits for it.",
      "",
      "The prompt counts as input. The answers are as short as before, so the output costs the same, and only the input costs more.",
      "A long prompt can hurt quality, but the change you can count on here is the wait for the first word."
    ],
    "s": "https://docs.nvidia.com/nim/benchmarking/llm/metrics",
    "from": [
      "question-bank-2026-12-23:FD-60"
    ],
    "imp": {
      "solutions": "more"
    }
  },
  {
    "id": "design-56",
    "t": "design",
    "topics": [
      "design"
    ],
    "roles": [
      "solutions"
    ],
    "q": "You build a model that predicts which customers cancel next month, from three years of monthly data. Which test gives an honest picture of how it will do live?",
    "o": [
      "Shuffle all the rows and use 5-fold cross-validation, because then every row gets tested",
      "Test on the same rows you trained on, to confirm that the model learned them",
      "Pick 20% of the customers at random as the test set, with all their months",
      "Train on the older months and test on the latest, fitting the cleaning on training data"
    ],
    "a": [
      3
    ],
    "e": "Live, the model always predicts the future from the past, and a split by time copies that. scikit-learn's TimeSeriesSplit always tests on rows that come after the training rows. Fitting the cleaning on the training rows only keeps the test from seeing the future. A label that looks ahead, such as a cancel in the next month, also needs a gap of that length, so that no training label reaches the test months.",
    "w": [
      "Shuffled folds assume that rows do not depend on each other. With data over time, the test peeks at the future and looks better than real use.",
      "That measures memory, not prediction, and it hides overfitting.",
      "The training set still holds months that come after many test months, so trends from the future leak into training.",
      ""
    ],
    "s": "https://scikit-learn.org/stable/modules/cross_validation.html",
    "from": [
      "question-bank-2026-12-23:PD-9"
    ],
    "imp": {
      "solutions": "more"
    }
  },
  {
    "id": "design-57",
    "t": "design",
    "topics": [
      "design"
    ],
    "roles": [
      "solutions"
    ],
    "q": "A cancel model scored well in testing and much worse live. Its training features were built in SQL in the warehouse, and the live features are computed in the app's own code. What is the most likely cause, and the fix?",
    "o": [
      "The model is too small, so train a bigger one on the same features",
      "Training and serving skew, so build each feature in one place for both",
      "Live users act at random, so lower the threshold until the numbers match",
      "The test set was too large, so use a smaller one"
    ],
    "a": [
      1
    ],
    "e": "Google's Rules of Machine Learning name different code for training and serving as one cause of training and serving skew. Its advice: reuse code between the two, and save the features used at serving time so that you can train on them. A feature store also helps: it keeps one definition of each feature for both.",
    "w": [
      "A bigger model learns the training features even better. It does not fix features that differ live.",
      "",
      "Users do not act at random, and moving the threshold hides the gap instead of finding it.",
      "A larger test set gives a more reliable number. It does not explain why the live data differs."
    ],
    "s": "https://developers.google.com/machine-learning/guides/rules-of-ml",
    "from": [
      "question-bank-2026-12-23:PD-29"
    ],
    "imp": {
      "solutions": "more"
    }
  }
]);

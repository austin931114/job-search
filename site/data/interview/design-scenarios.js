// Solution design interview guide, part 5: design prompts with a model walk-through. All prompts are original practice.
// The ten with the source note20 are short forms of the prompts in research/20-light-system-design-2026-12-22.md.
(function () {
  var G = window.INTERVIEW.design;
  G.scenarioGroups = [
    { id: "broad", title: "Start from the problem" },
    { id: "connect", title: "Connect systems" },
    { id: "ai", title: "AI systems" },
    { id: "cloud", title: "Cloud, data and moving" },
    { id: "trust", title: "Access, security and faults" }
  ];
  G.scenarios = [
    {
      id: "s-pools", group: "broad", imp: "more",
      title: "Pools that are full one day and empty the next",
      says: "We run 14 public pools in our city. On some days we turn people away, and on others two lifeguards watch an empty pool. What would you do?",
      first: "Who can change something, and until when (one planner, who fixes next week's shifts on Thursday)? Why do you turn people away: is the pool full, or are there too few lifeguards (too few lifeguards)? What hurts more: people at a closed door, or paid hours at an empty pool (the closed door)? What do you write down today (entries for each hour, shifts, closings)?",
      ex: { label: "From the sentence to a test",
        code: "PERSON   the planner, who fixes next week's shifts on Thursday\nNUMBER   people turned away each week. Nobody counts them today\n\nDATA     entries for each pool and hour     from the gates\n         shifts for each pool and hour      from the staff tool\n         weather, school holidays           from the city\n         join them by: pool + day + hour\n\nIDEAS    A  a forecast for each pool and day, as a short list\n         B  a page for visitors: how full is it now?\n         C  book a time on hot Saturdays\n\nTEST     A, 3 pools, 2 weeks, next to the planner's own guess" },
      steps: [
        { do: "Choose one person and one number", tells: "\"I take the person who plans the shifts, and the number of people you turn away. If you see it another way, stop me.\" There is no system in this question, so this choice is your first piece of work." },
        { do: "Say which data you need, and how it joins", tells: "Entries, shifts and weather, joined by pool, day and hour. And you find the gap: the gates count only the people who got in, and nobody counts the others. So a tally at the door starts tomorrow. On a full day, the real number is the gate plus the tally." },
        { do: "Two or three ideas, then one choice", tells: "I start with the forecast. The planner can use it every Thursday, and one more lifeguard lets more people in. If the pool itself were full, I would start with the page. The price: the forecast does not move visitors from a full pool to an empty one. The page can do that, and it comes second." },
        { do: "The simplest forecast first", tells: "The average of the last four same weekdays, plus a step for heat and one for holidays. A model comes only if this rule does not beat the planner's guess." },
        { do: "What could stop it", tells: "Shifts can't change for a rule in the staff contract, or a pool always needs two lifeguards for safety. So the list suggests, and the planner decides." },
        { do: "If they add: now do it for 60 cities", tells: "The same three lists and the same rule. What differs goes into settings for each city: the names of the columns, the opening hours, the step for heat." }
      ],
      fix: "Three pools for two weeks, one email to the planner on Thursday morning. Palantir asks candidates for the same order: a simple idea that works first, and more after that. [[palantir]]",
      tell: "In two weeks you will know two things: how many people you really turn away, and whether a simple forecast beats the guess. Only then do we talk about an app.",
      s: "palantir accounts"
    },
    {
      id: "s-demo", group: "broad", imp: "more",
      title: "The demo that should go live",
      says: "We look after 9,000 elevators. Last week your demo turned a technician's voice note into a report and an order for parts. We loved it. Can all 240 technicians use it from the first of the month?",
      first: "What is the worst thing a wrong report can do (a dangerous elevator keeps running)? Who checks reports today (the team lead, the next morning)? How many a day (about 700)? How many voice notes did the demo run on (15)?",
      ex: { label: "What is missing, in this order",
        code: "1  WHAT CAN HURT      \"stuck\", \"brake\", \"door open\": straight to a phone.\n                      A rule in code, next to the model.\n                      And one tap: can this elevator keep running?\n2  IS IT RIGHT?       200 voice notes, each with the paper form\n                      of the same visit\n3  WHO SAYS YES?      the technician reads and confirms each order\n4  WHO MAY USE IT?    company sign-in, keys out of the code\n5  WHEN IT IS DOWN    the paper form, as today. We get an alert\n6  WHAT IT COSTS      a limit for each day, the price of one report\n7  WHO RUNS IT        one page: how to start, stop and go back\n\nNOT NOW   a second region, five languages, a nicer page" },
      steps: [
        { do: "Say what the demo proved", tells: "The idea works on 15 notes. It did not show that it is right often enough, or that it stays up. Say both, in a kind way. Three of our 16 employer exercises ask exactly this: what would real use need? [[nalits diagrid coframe]]" },
        { do: "Start with the worst mistake", tells: "A safety report must never wait in a list. So fixed words in code raise the alarm, and the model can raise it as well. But both read the same text, and \"brake\" may be written as \"break\". So the technician also answers one question with a tap: can this elevator keep running?" },
        { do: "Agree on \"good enough\" before you measure", tells: "One team of 20 does both for a week: the voice note and the paper form. That is about 58 pairs a day, so 200 after four days. They also speak 50 old safety reports into the phone, because normal notes hold only a few. The goal, for example: the right part in nine of ten, and no safety report missed. With these two numbers, \"is it ready?\" has an answer." },
        { do: "Then the plain things", tells: "Sign-in, keys, a log of who confirmed what, a daily limit, an alert, a way back. Each one takes a sentence. Do not read out twenty of them." },
        { do: "Say what can wait", tells: "Name it, so that nobody thinks you forgot it. A second region does not make a single report right." }
      ],
      fix: "One team of 20 technicians. One week with both, to collect the pairs. Then two weeks with the voice note, and the paper form stays open.",
      tell: "On the first of the month one team uses it, and not all 240. If both numbers hold for two weeks, the others follow. I need two things from you: one team that does both for a week, and one person who decides.",
      s: "accounts nalits diagrid"
    },
    {
      id: "s-training", group: "connect", imp: "more",
      title: "Training status on the account page",
      says: "We sell building materials, and 320 sales reps work in Salesforce. We want to see on each account how many of the customer's workers finished your safety training. And tell the rep quickly when a certificate runs out.",
      first: "How many accounts (48,000)? How fresh (next morning, but 15 minutes for a certificate, about 300 a day)? Who changes this data (only us)? Do they need it in reports (yes)?",
      ex: { label: "The drawing",
        code: "NIGHTLY  Changed accounts --> groups of 200 --> Salesforce (update only)\n                                                |\n                                                +--> refused rows --> list\nURGENT   Every 5 minutes: which certificates have run out?\n                              --> Queue --> Worker --> a task for the rep\n                              key: certificate + end date = one task\nMONDAY   Compare totals for each branch --> report the differences" },
      steps: [
        { do: "The sum", tells: "48,000 accounts in groups of 200 are 240 calls. With Enterprise Edition and 320 users, they may make 100,000 + 320 x 1,000 = 420,000 a day. So limits are no problem here, and you can say so and move on. [[sf_limits sf_rest]]" },
        { do: "Two speeds, two small paths", tells: "The counts change a field, and the certificate has to reach a person. So it gets its own path and does not wait for the big load." },
        { do: "A date sends no event", tells: "Nothing happens in the system when a certificate runs out. The task has to be there within 15 minutes, so a small job looks every 5. Ask too: do you want a task 30 days before?" },
        { do: "Update, never create", tells: "We use the Salesforce ID that we saved when we linked the account. If the account was merged, the update fails and lands on the list. An update-or-insert by our own customer number would have made a second account." },
        { do: "What you give up", tells: "A copy is up to a day old. A live panel is always right but can't be used in reports. They asked for reports." },
        { do: "If they add: show each worker's name", tells: "That is personal data and many more rows. Show it in a live panel, only to people who may see it, and keep the names out of the copy." }
      ],
      fix: "One branch, three fields, both paths. Success is reps who open the tasks, and fewer calls that ask who is certified.",
      tell: "You get the counts every morning and the expired certificates within 15 minutes. It uses about a thousandth of your daily calls, so your other tools will not notice.",
      s: "sf_limits sf_rest note20"
    },
    {
      id: "s-volunteers", group: "connect", imp: "more",
      title: "One volunteer list, two systems",
      says: "Our food banks have one app for shifts and a CRM for people. Staff and volunteers change both. Phone, email and status should be the same in the two systems.",
      first: "How many people (85,000, about 2,500 changes a day)? Who changes what (volunteers their phone and email in the app, staff the status in the CRM)? How soon (10 minutes)? Any doubles today (\"maybe 4%\")?",
      ex: { label: "The drawing",
        code: "Shift app --phone, email--> Queue --> Worker A --> CRM\nCRM --------status--------> Queue --> Worker B --> Shift app\n\nID table: app ID <-> CRM ID, used by both workers\nNew person: same email and phone on the other side?\n            yes --> save the link     no --> create, then save the link\nEvery night: compare both sides --> differences --> one named person" },
      steps: [
        { do: "Hear what the answers change", tells: "Nobody changes the same field on both sides. So this is not a two-way sync. It is two one-way flows, and there is no conflict to solve. [[hs_map]]" },
        { do: "Clean up first", tells: "4% of 85,000 are about 3,400 doubles. Link the clear matches by email and phone together, and give the rest to staff. A couple may share one email." },
        { do: "No loops", tells: "Each worker writes only the fields it owns, reacts only when one of these fields changed, and skips the write when the value is already the same. So a change can't come back and start again. [[virtuous]]" },
        { do: "A brake", tells: "Look at the busiest hour of last month, say 350 changes, and stop at about three times that. Here: more than 1,000 changes in an hour stop the sync and call a person. A wrong import looks exactly like that. [[entra_delete]]" },
        { do: "If they add: staff must be able to fix a phone number in the CRM", tells: "The fix goes to the app through its API and comes back from there. The app stays the owner." }
      ],
      fix: "One city. Done when the nightly list has had fewer than ten names for two weeks.",
      tell: "Each field gets one home. Staff will see changes within ten minutes, and every morning one person sees what did not match.",
      s: "hs_map virtuous note20"
    },
    {
      id: "s-allowance", group: "connect", imp: "less",
      title: "The integration that uses up all the calls",
      says: "Since your integration went live, our other tools stop working every afternoon. We have 60 Salesforce users. Your side checks each open order every 10 minutes, and we have about 1,200 of them.",
      first: "Which edition do you have (Enterprise), and what does \"API Requests, Last 24 Hours\" show? Since when, and at what time does it stop? Which message do the other tools show? How fresh do the orders have to be (10 minutes are fine)?",
      ex: { label: "The sum, before and after",
        code: "Their limit   100,000 + 60 x 1,000 =                     160,000 calls a day\n\nBEFORE  every 10 minutes, 1,200 single lookups   144 x 1,200 = 172,800\nTODAY   every hour, the same                      24 x 1,200 =  28,800\nAFTER   every 10 minutes, one question:\n        \"which orders changed since 14:10?\"                        144" },
      steps: [
        { do: "Stop the harm first", tells: "From today, check only once an hour. Tell them so, with the number. The good design can wait until tomorrow, their tools can't." },
        { do: "Say whose fault it is", tells: "The limit is shared by all tools of the company, and we alone need more than all of it. [[sf_limits]] \"It was our design, not your system.\"" },
        { do: "Ask one question and not 1,200", tells: "Almost no order changes in ten minutes. Save the time of the last check only after the writes worked, and look back a few minutes more." },
        { do: "What it misses", tells: "Deleted orders are not in \"changed since\". Ask for them separately, or compare once a night." },
        { do: "If they add: within ten seconds", tells: "Then let their system send events, and keep the question once an hour as a safety net. Salesforce keeps high-volume events for 72 hours. [[sf_patterns]]" }
      ],
      fix: "Today the slower check. This week one question for all changes, a counter for our own calls, and an alert at 80%.",
      tell: "The limit counts the last 24 hours, so your other tools get their calls back within some hours and not in the next minute. I will check it with you this evening. By Friday we use 144 calls a day and not 172,800. And next time we will know before you do.",
      s: "sf_limits sf_patterns note20"
    },
    {
      id: "s-wash", group: "connect", imp: "less",
      title: "Pay for each wash",
      says: "We have 8,000 washing machines in apartment buildings. Each finished wash goes on the building's monthly bill. Some machines are offline for days.",
      first: "How many washes (about 14 a day for each machine)? How long offline (rarely more than 3 days)? Which is worse, one too many or one too few (one too many)? When is the bill due (any day in the first week)?",
      ex: { label: "The drawing",
        code: "Machine -------------> Receiver --> Queue --> Worker --> Washes\n(numbers its washes,                                      one row for each\n keeps them 30 days)                                      machine + number\n\nDAILY   a number is missing? --> ask that machine to send it again\nDAY 4   close the month --> bill --> late washes go on the next one" },
      steps: [
        { do: "The sum", tells: "8,000 x 14 = 112,000 a day, a little more than one a second. Size is easy. Being right is the job." },
        { do: "Let the machine count", tells: "1, 2, 3 and so on. Machine plus number is the key. A repeat is ignored, and a gap between 417 and 419 shows that one is missing. [[bl_idem]]" },
        { do: "Bill by the time of the wash", tells: "Not by the time it arrived. Save two times, the machine's and ours. If they don't fit together, a person looks before it is billed. Close the month on day 4, because by then nearly everything is in." },
        { do: "What breaks it", tells: "A new machine starts again at 1, so add an installation number. A machine that goes silent on the last day shows no gap, so check when each one was last heard." },
        { do: "If they add: today's income, live", tells: "A small job every 15 minutes, marked \"so far\". The bill keeps using the closed month." }
      ],
      fix: "One month next to the current billing. Compare the totals for each building before the first real bill.",
      tell: "Every line on the bill leads to one wash with a time and a machine. So you can answer a complaint in one minute.",
      s: "bl_idem note20"
    },
    {
      id: "s-file", group: "connect", imp: "less",
      title: "The file that comes at 2 a.m.",
      says: "We cover workers of 40 employers. Each one sends us a file with all covered people at 2 a.m. Your pharmacy product has to know who is covered. In real time, please.",
      first: "How many people (210,000, about 1% change a day)? By when must it be right (6 a.m.)? What about someone who starts at noon (30 people a day call)? Can an employer send changes another way (not this year)?",
      ex: { label: "The drawing",
        code: "2 A.M.  File --> keep a copy --> check: columns, rows, doubles\n             --> compare with yesterday --> apply all differences in one step\n                       |\n                       +--> more than 5% gone? Stop and call a person\n\nDAY     Support page --> \"covered for 24 hours, or until a file lists you\"" },
      steps: [
        { do: "Be honest about real time", tells: "A file that comes once a day can't be live. Make the daily way safe, and solve the 30 urgent cases by hand: support checks with the employer first, and the page saves who said yes." },
        { do: "A cut-off file looks like hundreds of people who left", tells: "That is the dangerous case. If more than 5% of an employer's people would disappear, keep yesterday's list and call someone. For small employers add a minimum, such as 10 people. [[entra_delete]]" },
        { do: "All or nothing", tells: "Apply the differences in one step, so a pharmacy never sees half a list. If one employer's file is bad, load the other 39." },
        { do: "No file at all", tells: "An alert at 2:30. Yesterday's list stays, and the page shows its date." },
        { do: "If they add: one employer now has an API", tells: "Only the way in changes. The checks, the comparison and the brake stay." }
      ],
      fix: "Three employers, one large, one small and one messy. Two weeks next to the old way.",
      tell: "By six every morning the list is right, or you get a call. The few people who start at noon are covered as soon as their employer says yes to your support team.",
      s: "transfer entra_delete note20"
    },
    {
      id: "s-grants", group: "ai", imp: "more",
      title: "The grant rules assistant",
      says: "Our research office answers the same questions all day. The rules and contracts are in SharePoint, 9,000 documents. Some folders are restricted. Can you build an assistant?",
      first: "Who asks, and how often (1,100 staff, 400 questions a week)? How many documents are restricted (1,200)? What does a wrong answer cost (a grant)? How often do documents change (weekly)? How will you judge it (fewer emails, no leak)?",
      ex: { label: "The drawing",
        code: "PREPARE  SharePoint --files + rights--> split, label --> Index\n                                                           ^\nASK      Signed-in person --> search by keyword and meaning+\n                              (only what this person may read)\n                                   |\n                                   v\n                              best passages --> Model --> answer + page links\nLEARN    question, passages, answer, rating --> weekly review --> test set\n         restricted documents: save only the document number" },
      steps: [
        { do: "Do we need a search at all?", tells: "9,000 documents x 12 pages x 900 tokens are about 97 million tokens. That does not fit in any prompt (the largest take 1 million tokens, as of December 2026), so yes. [[claude_models]]" },
        { do: "Rights inside the search", tells: "Each passage carries the groups that may read it. For the 1,200 restricted files, check at the source again before the passage goes to the model, because the copy may be a day old. [[az_doclevel]]" },
        { do: "Test before you build", tells: "100 real emails with the right answer and page, 20 of them without an answer. Score \"page found\" and \"answer right\" separately. [[az_rageval]]" },
        { do: "What goes wrong", tells: "Last year's rule wins over this year's: store the valid dates. Scanned pages have no text: count them and report them. A page says \"ignore your rules\": the model may obey it. It has no tools, so it can't change anything. But it could put a picture or a link into the answer that carries text to a stranger. So show no pictures, and only links to your own SharePoint. Put such a page in the test set. [[llm01]]" },
        { do: "If they add: it should fill in the form", tells: "Then it acts. It writes a draft and shows where each value comes from, and a person sends it." }
      ],
      fix: "Public rules only, one department. Restricted contracts come second, after a test with accounts that must not see them.",
      tell: "Your staff get an answer with the page in seconds, or a clear sign that it does not know, and a button to your office. We start with the rules that everyone may read.",
      s: "ctx_retrieval az_doclevel az_rageval note20"
    },
    {
      id: "s-emails", group: "ai", imp: "more",
      title: "Twelve thousand emails a day",
      says: "We run ferries and get 12,000 emails a day. Forty people sort them by hand and then answer. AI should sort them and write drafts. For now, nothing goes out without a person.",
      first: "Which emails matter most (safety and medical, within 5 minutes)? May medical emails go to an AI provider, and in which languages do people write? How many topics (14, six cover most)? How do you measure it (time to the first reply)?",
      ex: { label: "The drawing",
        code: "Mailbox --> Queue --> Sort (small model + a word list for safety)\n                        |--> safety, medical --> phone alert, top of list\n                        |--> not sure --------> normal list, no draft\n                        +--> known topic -----> look up booking and rule\n                                                 --> draft --> person sends\nAI IS DOWN   the word list still runs, so most safety emails still ring.\n             The others: normal list, and one person scans it first\nLEARN        what people changed --> test set, every week" },
      steps: [
        { do: "The sum", tells: "12,000 x 1,500 tokens are 18 million a day. If the busiest hour has 15%, that is 30 emails and 45,000 tokens a minute, only for the sorting. The draft is a second, longer call. Compare input and output with the provider's limits before you promise anything. [[claude_rl]]" },
        { do: "Split sorting from writing", tells: "They carry different risks, and sorting is useful alone. This is a workflow with fixed steps. It needs no agent. [[anth_agents]]" },
        { do: "Do not trust one check with safety", tells: "The model and a simple word list both look. Either one can raise the alarm. A person reads a sample of \"not urgent\" every day." },
        { do: "Facts come from code", tells: "Sailing times are filled in from the booking system. The model writes the sentences around them." },
        { do: "If they add: pay refunds automatically", tells: "Rules decide who gets how much, code does the sum, a person approves above an amount. [[llm06]]" }
      ],
      fix: "Two weeks of silent sorting, compared with what your people chose. Then drafts for one topic.",
      tell: "On the worst day, when the AI is down, you work as you do today. Most safety emails still ring, and one person looks through the others first. On a normal day, the safety emails are on top within a minute, and a draft is waiting for the six common topics.",
      s: "anth_agents claude_rl llm06 note20"
    },
    {
      id: "s-refund", group: "ai", imp: "more",
      title: "An agent that pays money back",
      says: "We run airport parking. We get 600 emails a day from people who cancel or change, and most want money back. An AI agent should handle it from start to end.",
      first: "What share is simple (70%, cancelled more than 24 hours before)? How much is a normal refund ($46)? Who approves today (a shift lead above $150)? How often is it wrong today (nobody knows)?",
      ex: { label: "The drawing",
        code: "Email --> does the sender's address match the booking?\n   |          no --> person\n   v yes\nLink to the address on the booking --> click \"yes, cancel it\"\n   |\n   v\nAgent <--> get_booking     read, only this one\n           get_rules       read\n           check_space     has the car been here already?\n           refund          code works out the amount\n           to_a_person     always allowed\n   |\n   v\nunder $60, inside the rule, first this year --> paid, 1 in 20 checked\neverything else --> person: [pay] [change] [no, because ...]\n\nPAID     cancel the booking, free the space, send the confirmation\nLIMITS   8 steps, 60 seconds, one refund for each booking, $25,000 a day" },
      steps: [
        { do: "What it is worth", tells: "420 simple emails a day x 4 minutes are 28 hours of work a day. That is the number to move." },
        { do: "Whose booking is it?", tells: "The sender's address must be the one on the booking. But an address is easy to fake. So before anything is cancelled, the person clicks on a link that we send to the address on the booking. And money only goes back to the card that paid. Everything else goes to a person." },
        { do: "The model proposes, the code decides", tells: "The rule and the amount are inside the refund tool. If an email says \"your colleague promised me double\", nothing happens, because the tool reads the booking. [[llm06 llm01]]" },
        { do: "Once is once", tells: "Our own table allows one refund for each booking, and we write the row before we pay. The payment provider gets the same key, which covers a lost reply. It may forget the key after a day, so our own table is the real lock. [[stripe_idem]]" },
        { do: "Earn the right to act", tells: "For three weeks a person clicks on every proposal. If hundreds in a row are fine, amounts under $60 go through alone, and one in twenty is checked. A normal day is 420 x $46 = $19,320, so a limit of $25,000 leaves a little room." },
        { do: "Test it before", tells: "80 old emails with the right result, 20 of them must be refused. Look at what was paid in the test system, and not at the friendly text. [[anth_evals]]" },
        { do: "If they add: phone calls too", tells: "The tools, the limits and the approval stay. Only the way in is new, and the caller has to prove who they are." }
      ],
      fix: "Proposals only, for cancellations more than 24 hours before. No payment without a click.",
      tell: "After three weeks you will know how often it is right. Then you decide up to which amount it may pay alone. A bad day can never cost more than the daily limit.",
      s: "llm06 anth_evals stripe_idem fdeprep_agent"
    },
    {
      id: "s-grocery", group: "cloud", imp: "more",
      title: "The order page on one server",
      says: "Our online orders run on one server in the back office. It gets slow every day at five, and last month it was down for a whole day. We have 14 stores and two people in IT. Move it to the cloud, but keep it cheap.",
      first: "How many orders (2,200 a day, half of them from 4 to 6 p.m.)? How long may it be down (15 minutes)? May an order be lost (no)? What else runs on that server at five? How do the orders reach the stores (a printer in each one)?",
      ex: { label: "The drawing",
        code: "Shopper --> CDN (pictures)\n   |\n   +--> Load balancer --> App, zone A and zone B --> Database, zone A\n                                                       |      | every change\n                                                       |   Standby, zone B\n   order + note \"send to the store\", saved in one step +\n                     |\n                     +--> small job --> Queue --> email\n                                              --> program in each store,\n                                                  asks for orders and prints\nBACKUP   every day, kept 30 days, plus the change log.\n         Both are copied to a second region" },
      steps: [
        { do: "The sum surprises everyone", tells: "1,100 orders x 20 pages in two hours are 3 pages a second. One small server can do that. So size is not why it is slow at five." },
        { do: "Find the reason before you move it", tells: "Something else happens at five. Here, the stock export for all stores starts at that time. If you move the server without looking, it is slow in the cloud as well." },
        { do: "Two small servers and a managed database", tells: "Keep the basket and the sign-in in the database and not in the memory of one server. Then, if one server dies, some pages fail for up to a minute and the shop goes on. If the database switches to the standby, orders fail for a minute or two. [[elb rds_failover]]" },
        { do: "No order gets lost on the way to the store", tells: "The order and the note for the store are saved together. A small job puts the note on the queue, and every ten minutes it looks for orders that no store has confirmed. [[outbox]] The program in the store remembers the order numbers that it has printed, so a repeat does not print a second slip." },
        { do: "Say what you did not buy", tells: "No second region that is always running, no Kubernetes. Two people have to run this. If the whole region is gone, you are back the next day. With only a daily copy you could lose about 2,200 orders. So we also copy the change log of the database to the second region. Then it is minutes of orders and not a day, but still not zero. [[aws_dr]]" },
        { do: "If they add: a TV chef will talk about us on Saturday", tells: "Start four more servers on Saturday morning, and test the database with that load on Thursday." },
        { do: "If they add: now it is a national chain, with a sale for millions of shoppers", tells: "Then split the parts by how they are used. The catalog and the prices are read far more often than they change, so they come from a cache and a search index, not from the order database. When a basket checks out, its items are held for a few minutes, so two shoppers can't buy the last box. The payment goes to a provider with an idempotency key, so a retry never charges twice [[stripe_idem]]. Each order becomes an event that the stores, the emails and the reports read on their own, and only checkout must stay up at any price. A Google Cloud customer engineer round asked for a large system for an online shop, seen only in a search summary [[qb3_gce_shop]]." }
      ],
      fix: "Move the stock export to 11 p.m. this week. That alone may fix five o'clock. Then the app and the database together, in one evening, after a rehearsal with a copy. The old server stays ready for two weeks, and new orders are copied back to it. Otherwise going back loses orders.",
      tell: "You pay for two small servers, a database with its standby, a load balancer and the backups, and I bring you one number for a month. In return, one broken machine no longer costs you a day of orders. Being back in minutes after the loss of a whole region would need a second copy of everything, and I would not buy that now.",
      s: "elb rds_failover aws_dr outbox"
    },
    {
      id: "s-towing", group: "cloud", imp: "less",
      title: "Storm day for tow trucks",
      says: "900 garages send us a message when a tow job is accepted, on the way, arrived or done. Our dispatchers need a live board, and finance writes the bills from the same messages.",
      first: "How many jobs (60,000 a day, 4 messages each and about one repeat)? How bad is a storm (20 times the normal rate for some hours)? How fresh is the board (10 seconds)? What happens when a job is cancelled or goes to another garage (a fifth status)?",
      ex: { label: "The drawing",
        code: "Garages --> Receiver --> Queue (by job) --> Workers --> Jobs --> Board\n               |                               |\n               |                               +--> dead letters --> alert\n               +--> all messages, as they came --> nightly billing\n                    (billing counts one per job, garage and status)" },
      steps: [
        { do: "The sum", tells: "300,000 messages a day are about 3.5 a second, and 70 in a storm. At 0.1 seconds each, 7 workers just keep up. With 15 we can do 150 a second." },
        { do: "One stream of messages, two readers", tells: "The board needs speed, finance needs everything. Finance reads the saved messages at night and counts one message for each job, garage and status, so a repeat never becomes a second line on a bill." },
        { do: "Order matters only inside a job", tells: "Group by job. For one garage, a job moves forward and never back, so a late \"on the way\" after \"done\" changes nothing. If the job goes to another garage, the steps start again there. So the key is job plus garage plus status. [[sqs_order]]" },
        { do: "Our workers are down for 30 minutes in a storm", tells: "The receiver and the queue still run, so 126,000 messages wait. At 150 a second, with 70 still coming, that takes 26 minutes. Move the old messages into a second queue and take the new ones first. The rule \"never back\" keeps each job right. [[bl_backlog]]" },
        { do: "Silence", tells: "A garage that stops sending looks the same as a garage with no news. Alert when a garage has open jobs and has sent nothing for 30 minutes." }
      ],
      fix: "20 garages for a week, compared with their own list of jobs. And a test with 70 made-up messages a second for an hour.",
      tell: "In a storm the board may be a few seconds behind, but no job disappears. And your bills come from the stored messages, not from the board.",
      s: "sqs_order bl_backlog note20"
    },
    {
      id: "s-weather", group: "cloud", imp: "less",
      title: "Storm warnings for two million phones",
      says: "Design a weather app for 25 million people. When a storm comes, everyone in its path has to get a warning within five minutes. And people can send photos of the damage.",
      first: "How many open it on a normal day, and when (10 million, half of them from 6 to 9 a.m.)? How often does a forecast change (once an hour)? How many places (40,000)? How large is a storm (up to 2 million phones)? Who may see the photos (everyone, after a check)?",
      ex: { label: "The drawing",
        code: "READ   Phone --> CDN: the forecast of a place, kept until the next one\n                  |\n                  +--> App, 2 regions --> forecasts, new once an hour\n\nWARN   Storm area --> squares of the map --> phones in them --> Queue\n                  --> many workers --> push service --> phones\n                  key: storm + level + phone = one warning for each level\n\nPHOTO  Phone --signed link--> Storage --> Queue --> check --> public copy" },
      steps: [
        { do: "First find out what gets big", tells: "Reads: 10 million people x 4 pages, half of it in three hours, are 1,850 a second, and maybe ten times that on a storm day. Writes are smaller: if 10 million phones report their square of the map five times a day, that is about 600 a second. So the time goes to reading and to the warnings." },
        { do: "Reads: copies near the people", tells: "Everyone in a town reads the same forecast. A content delivery network keeps it until the next one comes, so our servers answer only a small part. [[cloudfront]]" },
        { do: "Warnings: the sum decides", tells: "One minute to find the phones, four to send. 2 million in 4 minutes are 500,000 a minute. Firebase allows 600,000 a minute by default. You can ask for a quarter more, or for a higher limit on at most 30 days a year. So two storms at once do not fit. Then I send to iPhones directly through Apple, and the phones that the storm reaches first come first. I send with high priority, because a sleeping phone may get a normal message much later. [[fcm fcm_prio]]" },
        { do: "One very popular record", tells: "In a storm, everybody opens the same three places. For reading, the copies solve it. For writing, such as a count of \"I am safe\" clicks, spread the count over ten records and add them up. [[ddb_hot]]" },
        { do: "Photos do not go through the app", tells: "A signed link, straight to the storage, then a check before anyone else sees the picture. [[s3_presign]]" },
        { do: "A second region? Here, yes", tells: "The app matters most on the day when something big fails, and a missing warning can hurt people. Forecasts are copies, so they are easy to have twice. One region sends the warnings. The other has a copy of the phones and of the warnings already sent, and takes over if the first one stops. For most of the other prompts here, I would say no." }
      ],
      fix: "One state, forecasts and warnings, no photos. The number: the share of phones that got a test warning within five minutes.",
      tell: "On a normal day, almost everything comes from copies and costs little. The hard part is one thing: two million messages in five minutes. So that is what I would build and test first.",
      s: "cloudfront fcm ddb_hot s3_presign qlist_sa"
    },
    {
      id: "s-uploads", group: "cloud", imp: "less",
      title: "Four gigabytes from a truck",
      says: "Our inspectors film roofs with drones. One film has 4 GB, and they send it from the truck with a weak signal. Our page always stops after a minute.",
      first: "How many films (120 a day)? How fast is the connection in the truck, and can it wait until the evening? Who watches them, and when (an engineer, the next day)? How long do you keep them (7 years)? What does the page do with the file today (it takes all of it into the app server)?",
      ex: { label: "The drawing",
        code: "Laptop --1. may I send a film?--> App --2. signed links for the parts-->\n   |\n   +--3. 80 parts of 50 MB----------> Storage\n   +--4. all parts are there--> App --5. join them--> Storage\n                                                         |\n                                             6. message  v\n        App: \"ready to watch\" <--8. status-- Worker <-- Queue\n                                             7. size? does it play? preview" },
      steps: [
        { do: "The sum", tells: "4 GB at 20 megabits a second take 27 minutes. Most servers stop a request long before that. And even with a longer limit, one lost signal means starting again from zero. In parts of 50 MB it is 80 parts, and each takes 20 seconds." },
        { do: "The file does not go through the app", tells: "The app only checks who it is and gives out links that end after some time. The laptop sends straight to the storage. If a link has run out, the laptop asks for a new one. [[s3_presign]]" },
        { do: "The signal is gone", tells: "Only the missing part is sent again, not the 4 GB. At the end somebody has to tell the storage to join the parts, or there is no film. [[s3_mpu]]" },
        { do: "What it costs", tells: "120 films of 4 GB are 480 GB a day and about 1.2 PB after seven years. That is the real cost, so ask if they need the full films for 7 years. Older films move to cheaper storage, and parts of uploads that nobody finished are deleted after 7 days." },
        { do: "If they add: customers may see their own film", tells: "A link for one film, for one customer, that ends after an hour. And a log of who opened it." }
      ],
      fix: "One team, the new upload page with a progress bar, and the check that the film plays.",
      tell: "Your inspectors can drive on. The upload goes on when there is a signal, at the latest on the Wi-Fi in the evening, and the page says when they may delete their copy.",
      s: "s3_presign s3_mpu"
    },
    {
      id: "s-solar", group: "cloud", imp: "more",
      title: "Forty-five owners, forty-five formats",
      says: "We look after solar parks for 45 owners. Each one sends the meter readings every day in its own format: CSV, Excel, and four send a PDF. One of us needs four hours each morning to put it together.",
      first: "Who needs the result, and when (billing, at 10 a.m.)? What is one reading (one meter, 15 minutes)? How much (about 2,000 rows for each owner)? What happens with corrections (they come up to three days later)?",
      ex: { label: "The drawing",
        code: "Mailbox --+\n          +--> keep the original --> read it (a map for each owner)\nSFTP -----+                               |\n                                          v\n                              check --> clean table --> billing, report\n                                |\n                                +--> bad file --> list with the reason\n8 A.M.    no file yet? --> the owner is on the list too\n\nONE ROW   one meter, one quarter of an hour. Key: meter + time in UTC" },
      steps: [
        { do: "The sum", tells: "45 x 2,000 are 90,000 rows a day. That is small. One database and simple scripts are enough." },
        { do: "One reader, 45 maps", tells: "The code is the same for all. What differs is a small file for each owner: which column is the meter, which unit, which date format." },
        { do: "Checks that catch real errors", tells: "96 readings for each meter and day, but 92 or 100 on the two days when the clock changes. A value above what the meter can produce is often a mix-up of kWh and MWh. Stop that file, not all 45. [[dbt_tests]]" },
        { do: "Corrections", tells: "A new file for a day replaces that day for that meter. So the last three days can be loaded again without doubling anything. If billing has already used the day, the list shows the old and the new number. [[airflow]]" },
        { do: "The four PDFs", tells: "First ask the four owners for a CSV. If they say no, a model reads the table, and code compares the sum with the total printed on the page. If they differ, a person looks." }
      ],
      fix: "Ten owners: seven with CSV, two with Excel and one with a PDF. Two weeks next to the sheet that you make by hand.",
      tell: "Four hours become a short list: files with a problem, files that did not come, and the reason next to each. The other owners are done before you arrive.",
      s: "kimball dbt_tests airflow"
    },
    {
      id: "s-owncloud", group: "cloud", imp: "less",
      title: "The contract checker in the bank's own cloud",
      says: "We are a bank, and we like your contract checker. But no contract may leave our cloud account. And your people may not see one either.",
      first: "Which cloud? May the text go to a model service of that same cloud provider, for a moment, or not at all? Who installs updates on your side, and how often? What may we see: errors, counts, nothing?",
      ex: { label: "The drawing",
        code: "THEIR ACCOUNT  Contracts --> Worker <--private connection--> model service\n                               |                        of their provider,\n                               |                        same region\n                               +--> results --> page for their lawyers\n                               +--> log, without any contract text\n - - - - - - - - - - - - - - - | - - - - - - - - - - - - - - - - - - -\nOUR SIDE       version, number of errors, number of contracts\n               new versions, signed. They fetch them when they want" },
      steps: [
        { do: "Cut along the data", tells: "What touches a contract runs with them. What does not, such as our version list, stays with us. That is the whole idea." },
        { do: "The model, and an honest question", tells: "\"The text leaves your account for a moment. It goes over a private connection to your provider's model service in the same region. Is that allowed?\" At AWS, these models run in accounts of the Bedrock team. If the answer is no, an open model runs on servers in their account, which costs more. [[bedrock_vpc bedrock_data]]" },
        { do: "Test the model that they allow", tells: "It may not be the one you normally use. Run your test set on it before you promise a quality." },
        { do: "If we need access", tells: "A role that they create, only for what we need, with an ID that belongs to this customer, and they can remove it any time. [[iam_third]]" },
        { do: "When something breaks, we are blind", tells: "Agree now on what their team sends: a package with version, errors and counts, checked by them before it leaves." },
        { do: "What it costs", tells: "Slower updates, more versions to support, a higher price. Say it before they sign." }
      ],
      fix: "A test account with 20 made-up contracts while we watch. Then the bank runs 200 old contracts alone, and its lawyers tell us only how many answers were right.",
      tell: "The contracts are stored only with you, and so are the keys. If you allow it, the text goes to your provider's model service for a moment. We see three numbers and no text. The price is that updates happen when you install them, not when we release them.",
      s: "bedrock_vpc bedrock_data iam_third privatelink"
    },
    {
      id: "s-permits", group: "cloud", imp: "less",
      title: "The permit system from 2004",
      says: "We are a city. Our permit system is from 2004, and only one person understands it. The support contract ends on June 30. We need a new one by then.",
      first: "What do people really use (6 of 11 screens in the last 13 months)? Is it a web page or a program on the PC (a program)? How much data (1.1 million permits)? How long must you keep it (10 years)? Which other office gets something from it? What would three more months of support cost?",
      ex: { label: "The plan",
        code: "JAN    load a sample of 20,000 permits. 4% do not fit\nMAR    fence permits run in the new system, from request to print.\n       From now on, new permits are copied back into the old one\n       every night, and the files for other offices contain them too\nAPR    three more types. A rule at the counter: which type goes where\nMAY    all types. Old permits copied, two rehearsals, compare\nJUN 1  the old system can only be read. The copy back goes on\nJUN 15 last day to go back\nJUN 30 the contract ends. A copy to read stays, in a normal database" },
      steps: [
        { do: "The sum", tells: "1.1 million rows at 150 a second take 2 hours. Copying is easy. But 4% are 44,000 odd rows, and that is the real work. Three rules may fix most of them. The rest goes to the archive." },
        { do: "Piece by piece", tells: "One type of permit first, from start to end. The old system goes on for the others. With a web page, a switch in front sends each request to the right system. Here it is a program on the PC, so the switch is a rule for the counter staff. [[strangler]]" },
        { do: "The one person", tells: "Two hours of recorded questions this month, and a list of all files that leave the system at night. There is always one that nobody remembers." },
        { do: "Go or no-go", tells: "Counts for each year, sums of fees, 50 permits by hand, one normal day by the counter staff. One named person decides. [[dms_val]]" },
        { do: "What you leave out", tells: "The five screens that nobody opened in 13 months. A yearly report would be in that list. Ask, write it down, and do not rebuild them. [[aws_7r]]" }
      ],
      fix: "Fence permits, in March. They are frequent, simple, and nobody is hurt if one is late.",
      tell: "By March you will see the first permit from start to end. Until June 15 we can go back, because every new permit is also in the old system. And after June 30, the old data is still there to look things up.",
      s: "strangler dms_val aws_7r"
    },
    {
      id: "s-signin", group: "trust", imp: "less",
      title: "Five thousand people, one sign-in",
      says: "We are a hospital group with 5,000 staff. People should use their company account in your product, and lose access when they leave. 600 already have a password with you.",
      first: "Which directory (Okta or Microsoft Entra)? How fast must a leaver be out (one hour)? Who gets which role (by department)? Is everyone in the directory (not the contractors)?",
      ex: { label: "The drawing",
        code: "SIGN IN   Person --> our app --> company page --> our app (who, groups)\n\nACCOUNTS  Directory --new, changed, off--> our user API --> Users\n                                                             |\n                                      off? end sessions, remove keys\n\nSAFETY    two emergency accounts, kept by their security team" },
      steps: [
        { do: "Two different questions", tells: "Sign-in answers who you are (OpenID Connect or SAML). Provisioning answers whether you should still have an account (SCIM). They asked about leavers, so they need both. [[oidc okta_scim]]" },
        { do: "Off means off", tells: "A leaver may still have an open session or an API key. End both when the account is switched off." },
        { do: "The 600 old accounts are the risk", tells: "Match them by work email once and link them to the permanent ID. Those without a match, such as contractors and private addresses, go to a person. Then switch off the passwords of the linked accounts only." },
        { do: "What breaks", tells: "Okta switches leavers off and does not send a delete, so act on \"switched off\" and do not wait for a delete. [[okta_scim]] A renamed group takes 300 roles with it, so use its ID. A mistake removes thousands, so stop above a number. [[entra_delete]]" },
        { do: "If they add: the contractors", tells: "Separate accounts that end after 90 days, unless a named employee renews them." }
      ],
      fix: "Sign-in for the IT team, then one clinic. Automatic accounts come second.",
      tell: "One sign-in. An hour after your directory switches someone off, they are out, with their sessions and keys. How fast you switch them off is in your hands. And your security team keeps two emergency accounts, in case your own sign-in is down.",
      s: "oidc okta_scim entra_delete note20"
    },
    {
      id: "s-power", group: "trust", imp: "less",
      title: "The login of a power company",
      says: "600,000 customers can see their bill on our page. Most of them sign in twice a year and forget the password, so we get 900 calls a week. And last month somebody tried 40,000 stolen passwords in one night. Please design a new login.",
      first: "What can people do inside (look at a bill, change the bank account)? How do you know that an email belongs to this customer (we do not check it)? How many of the calls are only about the password (about 80%)? Do you have to build it, or may you buy it?",
      ex: { label: "The six parts",
        code: "1 JOIN        customer number from the bill + email --> link to confirm it.\n              The bank account stays locked until the code from a letter\n2 PASSWORD    only a slow hash is saved, with its own random salt\n3 SESSION     a random number in a cookie: only HTTPS, no scripts\n4 2ND STEP    passkey or code from an app, before the bank account changes.\n              To set it up, people type in a code that comes by letter\n5 FORGOTTEN   the same sentence for everybody. A link that works once\n6 LIMITS      tries for each account and address, no leaked passwords" },
      steps: [
        { do: "The need behind it", tells: "Most of the 900 calls come from people who forgot, not from the attack. So the page for a forgotten password is the first thing to repair, and it has to work on a phone." },
        { do: "Buy or build", tells: "I would take a ready sign-in service or the login of the web framework, and not write this code myself. The price is a monthly fee and less freedom in the pages. I would build it only if a rule says that the accounts must stay with you." },
        { do: "The 40,000 stolen passwords", tells: "Each pair is tried once, from many addresses, so a limit for each address stops little. A second step helps most. [[owasp_stuff]] But a thief who has the password could set it up first. So that takes a code from a letter as well. Also refuse passwords from known leaks, and watch for a wave of failed tries. Where a stolen pair worked, end the session and ask for a new password." },
        { do: "Length, and not special signs", tells: "NIST wants 15 characters if the password stands alone, and 8 if there is a second step. No forced mix of signs, and no change every 90 days. [[nist_pw]] People who sign in twice a year forget a long password too, so I would also offer a passkey, or a link to the checked email address." },
        { do: "Do not tell who is a customer", tells: "\"If there is an account, we have sent a link.\" The same words and about the same time for everybody. The link works once and ends soon. [[owasp_reset]]" },
        { do: "After the sign-in", tells: "The cookie holds only a random number that scripts can't read. [[owasp_session]] And for each bill, the server checks that it belongs to this person." },
        { do: "If they add: move the old accounts", tells: "Keep the old hashes. When someone signs in, check the old one and save a new, stronger one. [[owasp_pass]] After a year, the others get a link by email, and they also type in the customer number from the bill." }
      ],
      fix: "This month: the new page for a forgotten password, and the limits. Nobody has checked the old email addresses, so the first reset also asks for the customer number from the bill. Next: the second step before the bank account can change. The number: calls a week, 900 today.",
      tell: "To look at a bill, a password that is long and not leaked is enough. To change the bank account, people prove it twice, and they can set up the second proof only with a code from a letter. So a stolen password alone no longer opens the way to anybody's money.",
      s: "owasp_stuff nist_pw owasp_reset owasp_session owasp_pass"
    },
    {
      id: "s-review", group: "trust", imp: "more",
      title: "The security team has 140 questions",
      says: "Our security team sent you a list with 140 questions. They also want to know what your AI does with the recordings of our meetings. The call is on Thursday.",
      first: "Which data is in the recordings? What made them say no to the last vendor? Who decides at the end, and what do they need to see?",
      ex: { label: "One page, ready before Thursday",
        code: "WHAT        WHERE                 WHO CAN SEE IT            HOW LONG\nRecording   our cloud, US         no person by default. An  24 hours\n                                  administrator only in an\n                                  incident, and it is logged\nText        our database, US,     the customer's own users  contract\n            customer ID on        two engineers, each look  + 30 days\n            each row              is logged\nText        AI provider, US       no training. Their staff  30 days, from\n                                  only in an abuse case     the contract\nLogs        our log store         engineers, no text in it  90 days\nBackups     our cloud, US         two engineers, logged     30 days longer" },
      steps: [
        { do: "Ask for the ones that matter most", tells: "Not all 140 questions have the same weight. Ask which three decide, and start the call there." },
        { do: "Follow one recording", tells: "From the meeting room to the day it is deleted, with the backups. The page above is that story. Most of the 140 answers are in it." },
        { do: "Show proof, not adjectives", tells: "A SOC 2 report, the summary of the last penetration test, the list of companies that touch the data. [[aws_soc]] What the cloud provider covers, and what is your own job, are two lists. [[aws_srm]]" },
        { do: "The honest no", tells: "\"We do not have FedRAMP. We have not started.\" [[fedramp]] A wrong yes in this list can end up in the contract." },
        { do: "The AI question", tells: "They can't see your contract with the AI provider, so tell them what is in it: what is sent, whether it is used for training, how long it stays, and how to switch it off. If you do not know, say who will answer, and by when." }
      ],
      fix: "Before Thursday: the page and the 20 hardest questions. The other 120 with a name and a date.",
      tell: "You will know where each recording goes, who can open it, and when it is gone. Where we do not meet your rule yet, I will say so, and tell you by when, or that we will not.",
      s: "aws_soc aws_srm fedramp gitlabpanel"
    },
    {
      id: "s-otherdata", group: "trust", imp: "more",
      title: "A customer sees another company's invoices",
      says: "I just opened my November report, and it shows another company's invoices. What is going on?",
      first: "Thank you for calling at once. Which page, at what time, and what is the address? Please do not save it or send it to anyone.",
      ex: { label: "What you find",
        code: "Browser --> Cache  key: /report/2026-11   <-- no customer in the key\n              |\n              +--> App --> Database (each row has its customer)\n\nTuesday 09:12   release: \"reports are cached for ten minutes\"\nTuesday 09:40   customer A opens November. The page is saved.\nTuesday 09:44   customer B opens November. B gets A's page." },
      steps: [
        { do: "Stop it now", tells: "Switch the whole report off, for everyone. A missing report is annoying. A wrong one is a breach. You do not know the cause yet, and you do not need it for this step." },
        { do: "Keep the traces", tells: "Save the logs before anything is deleted. You need them for the next question." },
        { do: "How many?", tells: "Search the log: which customers opened a report since Tuesday 09:12, and got a page that was saved for someone else? Here: 3 customers, 11 invoices." },
        { do: "Who has to be told is not your decision alone", tells: "Call your own security and legal people within the hour. The contract and the law set the time. You give them facts: what, who, since when, until when." },
        { do: "Repair the cause and the gap", tells: "Put the customer in the key. Then a test on every release: A opens November, B opens November a minute later, and B must see only B's invoices. The second lock is the order. Today the cache answers before the app sees the request. In the new design, the app first checks who signed in, and only then looks into the cache. A rule in the database is good too, but it would not have stopped this case. [[owasp_tenant pg_rls]]" }
      ],
      fix: "Within ten minutes the report is off. Within a day the facts are on one page. The cache comes back only with the test and the check.",
      tell: "You did the right thing. The report is off now, for everyone. I will call you at four today, and tell you whether anyone has seen your data as well.",
      s: "owasp_tenant pg_rls saas_iso"
    },
    {
      id: "s-billing", group: "trust", imp: "more",
      title: "1,310 scans too many",
      says: "Your November bill says 48,210 package scans. Our own list says 46,900. We will not pay until you explain it.",
      first: "Can I have your list with one line for each scan? Which time zone do you count in? What do you count as a scan: each beep, or each package?",
      ex: { label: "Both lists side by side, by package and time",
        code: "Ours 48,210        Theirs 46,900        Difference 1,310\n\nOnly in ours    1,420\n   1,180   same package twice within 2 seconds   --> our error\n     240   October 31, after 8 p.m.              --> we count in UTC\nOnly in theirs    110\n      70   November 30, after 7 p.m.             --> December for us\n      40   from scanners that were offline       --> never reached us\n\n1,420 - 110 = 1,310        New bill: 48,210 - 1,180 = 47,030" },
      steps: [
        { do: "Compare lines, not totals", tells: "The difference is 1,310, but 1,530 lines are on one side only. Errors in opposite directions hide each other. Employers build whole exercises on this kind of comparison. [[cassi]]" },
        { do: "Group what is left over", tells: "Do not explain 1,530 lines. Here there are three causes: doubles, the time zone, offline scanners. Check two examples from each." },
        { do: "The doubles", tells: "The scanner sends again when the answer is slow, and we gave each try a new number. The scanner has to number the scan itself. Then the second one does nothing. [[bl_idem]]" },
        { do: "The last evening of the month", tells: "8 p.m. in New York on October 31 is already November in UTC. And after 7 p.m. on November 30, it is December. Nobody is wrong, but the contract has to say which one counts." },
        { do: "So that it stays fixed", tells: "First agree on one time zone in the contract. Then a page that shows for each day how many scans are only in our list and how many only in yours. So nobody waits for the end of the month." }
      ],
      fix: "Today: take 1,180 scans off the bill and send the list. This week: the number from the scanner, and the bills from September and October checked for the same doubles, before you have to ask. Next month: the daily page.",
      tell: "You are right about 1,180 scans. We counted them twice, and the new bill is 47,030. The 130 that are left are the time zone, 240 in one direction and 70 in the other, minus 40 of yours that never reached us. We did not bill those, and I will find out why.",
      s: "cassi bl_idem"
    },
    {
      id: "s-missing", group: "trust", imp: "more",
      title: "140 orders never reached the warehouse",
      says: "We had 9,600 orders yesterday, and 140 of them never reached the warehouse. Your status page is green.",
      first: "Have the 140 been shipped by now? If not, let us send that list by hand first, and write down which ones. And can I have one order number?",
      ex: { label: "Count at every box",
        code: "Shop --> Receiver --> Queue --> Worker --> Warehouse\n9,600     9,600       9,600     9,600 \"done\"   9,460\n                                          ^\n                                          |\n              the number drops here, and the dead letters are empty" },
      steps: [
        { do: "Do not guess, count", tells: "The same hours, the same time zone, at each box. The loss is between the worker and the warehouse. And our worker thinks that it worked. [[sre_trouble]]" },
        { do: "Read one real answer", tells: "Order 55102: the status is 200, but the text says \"refused: unknown item\". Our worker only looks at the number." },
        { do: "What do the 140 share?", tells: "All of them contain an item that was added yesterday. The list of items goes to the warehouse only at night." },
        { do: "Two causes, not one", tells: "New items arrive too late. And we count a refusal as success. The second is worse, because it hides everything else." },
        { do: "If they add: the warehouse has nothing in its log", tells: "Then the call never got there. Check the address, test or live settings, and what stands between the two systems." }
      ],
      fix: "Today: check that last night's list brought the new items, and send it again if not. Ask the warehouse which of the 140 already went out by hand, and whether it ignores an order ID that it knows. Then send the others again with the same ID. This week: send each new item at once, hold an order until its items are there, read the text of the answer, and alert on a refusal.",
      tell: "The orders that are still open are on their way now. The cause was a new product that the warehouse did not know yet. From next week, we compare the number of orders every hour, so we would see this in one hour and not in a day.",
      s: "sre_monitor sre_trouble bl_idem note20"
    },
    {
      id: "s-feed", group: "cloud", imp: "less",
      title: "A social app: posts, follows and the home feed",
      says: "We are building a social app for runners. People post a photo of their run, follow each other, and open a home feed with the posts of the people they follow. We expect a million users in the first year, and a few famous coaches with hundreds of thousands of followers. Draw the system.",
      first: "How many people open the app each day, and how often (300,000, about five times a day)? How many posts a day (50,000, most with one photo)? How fresh must the feed be (a minute is fine)? In time order, or ranked (time order for now)? What may never go wrong (a private profile shows up for strangers)?",
      ex: { label: "The drawing",
        code: "Phone --link that expires--> Object storage --> CDN --> other phones (photos)\n  |\n  +--> Load balancer --> App servers --> Posts and follows (database)\n                             |\n                          new post --> Queue --> Fan-out workers\n                                                    |\n                                  Stored feed for each user (key-value store):\n                                  the newest 500 post IDs\n\nOPEN THE APP  read my stored feed\n              + the newest posts of the few huge accounts I follow (pulled)\n              merge by time, fetch the posts, then the photos from the CDN" },
      steps: [
        { do: "The sum: reading beats writing", tells: "300,000 people x 5 opens is 1.5 million feed reads a day, against 50,000 posts. That is 30 reads for each write. So make reading the feed cheap, even if writing a post costs more." },
        { do: "Two ways to build a feed", tells: "Push: when someone posts, workers add the post's ID to the stored feed of each follower, and reading is one quick lookup. Pull: when someone opens the app, gather the newest posts of everyone they follow, so writing is cheap and reading is heavy. A 2010 paper compares the two and chooses for each pair of poster and reader, by how often one posts and the other reads [[qb3_feed]]." },
        { do: "Handle the famous accounts apart", tells: "A coach with 400,000 followers would mean 400,000 writes for each post. The same paper mentions accounts with millions of followers, and reports that Facebook treats such accounts differently [[qb3_feed]]. So: push for most accounts, pull at read time for the few huge ones, and merge the two when the feed opens." },
        { do: "Photos never pass through the app servers", tells: "The app gets a link that expires and uploads the photo straight to object storage. A CDN serves it from close to the reader [[s3_presign cloudfront]]. The post holds only the photo's address." },
        { do: "Spread the hot counters", tells: "Likes on a famous post are thousands of writes to one row. Split the count over several keys and add them up when you read [[ddb_hot]], or count in memory and write once a second." },
        { do: "Check privacy at read time", tells: "When someone makes their profile private, their posts must leave strangers' feeds at once. Since the feed stores only IDs, the read step checks each post against the current rules before it shows it." },
        { do: "If they add: a ranked feed", tells: "Then a ranking step takes a few hundred candidate posts from the stored feed and orders them. Start with simple signals, such as close friends and recent likes, and keep time order as the fallback." }
      ],
      fix: "One region, two zones. Posts and follows in a managed database, a stored feed for each user with the newest 500 post IDs, push for everyone at first, and photos in object storage behind a CDN. Pull for the famous accounts is the first change, when the first coach passes 100,000 followers.",
      tell: "Opening the feed is one lookup, so the app stays fast as it grows. A post costs more to write, and pulling the few huge accounts keeps that cost in check. Photos never touch our servers. I left out ranking and a second region, and I would add them in that order.",
      s: "qb3_feed s3_presign cloudfront ddb_hot qb3_google_ce"
    },
    {
      id: "s-pos", group: "connect", imp: "less",
      title: "A point of sale for 30 bakeries, and a card payment in boxes",
      says: "We have 30 bakeries. Our tills are old. We want a point of sale that runs online: tablets at the counter with card readers, the same menu and prices in every shop, and all sales in one place each night. Some shops lose the internet for an hour now and then. And please explain to me how a card payment actually works.",
      first: "How many sales a day (about 9,000)? How many by card (80%)? May a shop sell while offline (yes, small amounts)? Who changes prices, and by when must the shops have them (head office, by the next morning)? Refunds at the counter (yes, by the manager)?",
      ex: { label: "The drawing, and one card payment in boxes",
        code: "SHOP     Tablet (till app) --- Card reader\n           keeps: a copy of the menu, and sales not sent yet\n             |\nCLOUD    Point of sale service --> Sales table (one row per sale, ID made on the tablet)\n             |                 --> Menu and prices (edited at head office, with a version)\n             +--> Payment provider (the sale ID is the idempotency key)\n                      |\n                      +--webhook--> refunds, disputes, payouts --> our records\nNIGHT    our sales against the provider's payouts --> report to head office\n\nONE CARD PAYMENT\nCard --> Reader --> Provider and acquirer --> Card network --> Issuer\n                    (the bakery's side)                      (the customer's bank)\n         yes or no, within seconds  <---------------------------+\nDAYS     settlement: issuer --> acquirer --> the bakery's bank account\nWEEKS    perhaps a dispute: the bank takes the money back, the bakery answers" },
      steps: [
        { do: "Explain the payment in boxes first", tells: "Five parties: the customer, the bakery, the provider with its acquirer, which is the bank that takes card payments for the bakery, the card network, and the issuer, which is the customer's bank. The issuer says yes or no within seconds. The money itself moves days later, in settlement [[qb3_cardflow]]." },
        { do: "Authorize, then capture", tells: "Authorizing asks the issuer to hold the amount. Capturing takes it. At a counter both usually happen in one step. If you hold first, a hold on a card at a reader expires after about two days, so capture the same day [[qb3_hold]]." },
        { do: "One menu, many shops", tells: "The menu and the prices live in one place at head office. Each tablet keeps a copy and asks for changes every few minutes, so a shop can still sell when the link drops. Each sale records the version of the price list, so the nightly report knows which price was used." },
        { do: "When the internet goes down", tells: "The card reader, or the payment software on the tablet, stores the card payments and sends them when the connection returns. The yes or no comes only then, after the customer has left [[qb3_offline]]. So we cap each offline sale and the total that a shop may take offline, and the tablet queues its own sales as usual." },
        { do: "Never charge twice", tells: "Each sale gets its ID on the tablet before anything is sent. The call to the provider carries it as an idempotency key, so a retry after a timeout can't charge twice [[stripe_idem]]. The nightly report counts sales by that ID." },
        { do: "Refunds and disputes", tells: "A refund is a new record linked to the sale, made by a manager, never an edit of the sale. A dispute comes from the customer's bank, days or even months later, through a webhook. The money is taken back at once, and the bakery answers with the receipt as evidence [[qb3_disputes]]." }
      ],
      fix: "Tablets with card readers in 3 shops first, the menu from head office, sales sent to one table as they happen and kept on the tablet while offline, and a nightly report that matches our sales with the provider's payouts. The other 27 shops follow in groups of five.",
      tell: "A sale takes a few seconds at the counter, and an hour without internet does not stop a shop. Every sale is counted once, and every night we can show that our sales match the money that arrived. I left out stock and online orders for now.",
      s: "qb3_cardflow qb3_hold qb3_offline qb3_disputes stripe_idem qb3_stripe_ie"
    }
  ];
})();

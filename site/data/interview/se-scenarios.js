// Solutions and forward deployed interview guide, part 5: customer situations. All customers, products and numbers are made up.
// The discovery ones are role-plays (sim: true): every step stays closed, so you say your line first and then read a good line and the reply.
// The group buy is for buyers (research/72, change 4): the one role play of the site with a supplier. It stands here, because the cases of this
// guide are the ones that a customer or a supplier speaks in.
(function () {
  var G = window.INTERVIEW.se;
  G.scenarioGroups = [
    { id: "disc", title: "Discovery role-plays" },
    { id: "demo", title: "Demo day" },
    { id: "pilot", title: "The pilot" },
    { id: "after", title: "After the sale" },
    { id: "build", title: "Building with a customer" },
    { id: "inside", title: "Inside your own company" },
    { id: "buy", title: "Buying: a supplier on the other side" }
  ];
  G.scenarios = [
    {
      id: "ss-1",
      group: "disc",
      imp: "more",
      sim: true,
      title: "Fourteen bakeries that throw bread away",
      says: "We saw your ad. Can you show us how it works?",
      ex: { label: "Your brief", code: "You sell software that tells a shop how much to bake and to order.\nThe buyer owns 14 bakeries. First call, 20 minutes.\nThey hold back at least four facts. How many can you find?" },
      steps: [
        { do: "\"Gladly. So that I show you the right part: what made you look for this now?\"", tells: "\"We throw away a lot of bread. And our best planner leaves in March.\" The first hidden fact: there is a date." },
        { do: "\"What does the planner do that nobody else can do?\"", tells: "\"She looks at the weather, the school holidays and last week, and she writes the numbers on paper. For all 14 shops.\" So the product has to replace a person, not a program." },
        { do: "\"How much bread is left over on a normal day?\"", tells: "\"About one loaf in eight. More on Mondays.\"" },
        { do: "\"What does that cost you in a month?\"", tells: "\"Maybe 9,000 dollars. Nobody has ever added it up.\" The second fact: they have not measured it. So the first step of a test is to measure." },
        { do: "\"Where are your sales numbers today? How would a tool get them?\"", tells: "\"In the registers. They're 12 years old. I think they send a file at night.\" The third fact, and the biggest technical risk." },
        { do: "\"Who else would have to agree?\"", tells: "\"My brother. He looks after the money. We once paid for a program that nobody used, and he still talks about it.\" The fourth fact: the objection you will hear later." },
        { do: "Say it all back, and ask what you got wrong.", tells: "\"That's right. And it has to work before Easter. That's our biggest week.\" The best fact often comes when you sum up." }
      ],
      fix: "No feature was shown, and that is fine. You leave with the cost, the date, the technical risk, the second decision maker, and the story of the program that nobody used. The next step is small and uses their own data.",
      tell: "So your planner leaves in March, one loaf in eight is thrown away, and it has to work before Easter. Could you send me the file from one night, for two shops, by Thursday? Then I'll show you and your brother your own numbers, not a demo.",
      s: "kore1 dg_sa"
    },
    {
      id: "ss-2",
      group: "disc",
      imp: "more",
      sim: true,
      title: "Nine clinics that miss calls, and want a price",
      says: "We miss too many phone calls. What does your assistant cost?",
      ex: { label: "Your brief", code: "You sell an AI assistant that answers the phone and books appointments.\nThe buyer runs operations for nine clinics. First call, 20 minutes.\nThe price is not yours to give." },
      steps: [
        { do: "\"It depends on the number of calls, and my colleague will send you a price tomorrow. To make it a real one: how many calls do you get, and how many do you miss?\"", tells: "\"About 1,100 on a Monday. We miss maybe 200.\" You answered the question, and you got a number back." },
        { do: "\"When do you miss them?\"", tells: "\"Mostly between eight and nine. The other days are fine.\" So this is one bad hour, not a bad week." },
        { do: "\"What do people want when they call in that hour?\"", tells: "\"Half want an appointment. A lot of them want test results.\" Test results are patient data. Leave them with the team, and ask the medical director what is allowed." },
        { do: "\"What happens to the ones you miss?\"", tells: "\"They call again, or they go to the clinic across the street.\" That is the cost. Ask how many patients are new." },
        { do: "\"Which system holds the appointments? Can another program write into it?\"", tells: "\"We've had trouble with that. The supplier only lets us read.\" The biggest risk of the project came out with one plain question." },
        { do: "\"Is there anyone who'd rather not have this?\"", tells: "\"Our medical director. She thinks patients will hate it.\" Ask to meet her early, and ask what she would need to hear." },
        { do: "\"Why look at this now?\"", tells: "\"The contract with our call center ends on 30 June.\" There is your date. Ask by when they have to cancel." }
      ],
      fix: "You did not refuse the price question, and you did not guess either. The plan gets smaller: only appointment calls, only Monday mornings at first, and two open questions: writing into the system, and patient data.",
      tell: "What I heard is that Monday from eight to nine is the problem, and that about half of those calls are appointments. Test results stay with your team. Your call center contract ends on 30 June, so we need a test before that. First I want to know two things: can we write into your appointment system, and what are we allowed to do with patient data? Could we have your supplier and your medical director on a call next week?",
      s: "kore1 quotain"
    },
    {
      id: "ss-3",
      group: "disc",
      imp: "more",
      sim: true,
      title: "The engineer who has read everything",
      says: "I've read your documentation. I doubt that it works at our size.",
      ex: { label: "Your brief", code: "You sell a tool that watches data pipelines and warns when data is late or wrong.\nThe buyer leads the data team of an insurance company.\nTheir manager asked for this call. They did not." },
      steps: [
        { do: "\"You may be right. What size are we talking about, and which part made you doubt it?\"", tells: "\"Six thousand tables. Your page on limits says nothing above two thousand.\" A real, precise worry. Take it seriously." },
        { do: "\"I don't know the answer for 6,000. I'll find out who has run that many, and write to you by tomorrow. May I ask what you use today?\"", tells: "\"Something that I built myself.\" Careful now. You are talking about their own work." },
        { do: "\"What does it do well?\"", tells: "\"It checks every table each night. It's fast.\" Praise from you would sound false. A question does more." },
        { do: "\"And when did it last let you down?\"", tells: "\"In October. A supplier changed a column, and we paid wrong bonuses for two weeks.\" There is the pain, and it has a price." },
        { do: "\"Who found out, and how?\"", tells: "\"A sales agent. He called my manager.\" So that is why the manager asked for this call." },
        { do: "\"Who looks after your tool when you're on holiday?\"", tells: "\"Nobody.\" Say nothing for a moment. They heard it too." },
        { do: "\"What would you need to see to change your mind?\"", tells: "\"That it finds the October error. On our data.\" They have just written the test for you. Add their first doubt to it, the size." }
      ],
      fix: "You did not defend the product once. You owe one answer by tomorrow, and you have a test that they invented themselves. That is worth more than any slide.",
      tell: "So the test has two parts. We run it on all 6,000 tables with the October data, change nothing, and see if it catches the column. And we count the false alarms of that week. If it misses the column, or wakes you up for nothing, you were right. I'll send you the answer about 6,000 tables by tomorrow noon, even if it's no.",
      s: "dg_sa kore1 quotain"
    },
    {
      id: "ss-4",
      group: "disc",
      imp: "more",
      sim: true,
      title: "The buyer who gives one-word answers",
      says: "So. What do you have for us?",
      ex: { label: "Your brief", code: "You sell a search tool for support teams.\nThe buyer is the head of support at a company that rents out tools.\nThey have had two sales calls today already." },
      steps: [
        { do: "\"Before I talk, one question. What would make this call useful for you?\"", tells: "\"If I hear something new.\" A short answer, but an answer." },
        { do: "\"Fair. Can you tell me about yesterday? What was the first bad ticket?\"", tells: "\"A customer with a broken saw. He waited three hours.\" Yesterday is easier to talk about than \"your process\"." },
        { do: "\"Three hours. What was happening in that time?\"", tells: "\"My colleague was looking for the manual.\" Now they are talking about the work, and not about you." },
        { do: "\"How often does somebody look for a manual like that?\"", tells: "\"All day.\" Stay on it. Ask for a number they can count: \"For the last ten tickets, how many?\"" },
        { do: "\"Of the last ten tickets, how many needed the manual?\"", tells: "\"Six? Seven?\" That is a fact to test, not to believe. Offer to count it with them." },
        { do: "\"What did you try before?\"", tells: "\"A shared folder. It's a mess now.\" So the problem will be who keeps the documents in order. Say that openly." }
      ],
      fix: "Short questions about something real opened the talk. \"Tell me about your challenges\" would have got one more word. If somebody stays closed, offer to stop early. That often opens them up as well.",
      tell: "Let me suggest something small. We count your next fifty tickets together, and see how many need a manual. If it's fewer than ten, I'll tell you not to buy this.",
      s: "dg_sa"
    },
    {
      id: "ss-5",
      group: "disc",
      imp: "more",
      sim: true,
      title: "A window maker whose quotes take three weeks",
      says: "Everything takes too long here. We need AI.",
      ex: { label: "Your brief", code: "You are a forward deployed engineer. Your company sells a platform for data and AI.\nThe customer makes windows to order, for builders.\nThe contract is signed. You have four weeks to show something." },
      steps: [
        { do: "\"Which kind of order takes too long, and who complains about it?\"", tells: "\"Small ones. A builder who needs four windows waits three weeks for a price. Our sales chief loses them to the shop next door.\" One kind, one number, and one person who cares." },
        { do: "\"Can we follow one of them, from the first email to the price?\"", tells: "\"It comes in by email. We type it into our system. Then a technician checks the sizes.\" Draw it while they talk." },
        { do: "\"Of the three weeks, how much is work, and how much is waiting?\"", tells: "\"Work? Maybe an hour and a half.\" So it is waiting. A faster check by AI would save minutes, not weeks." },
        { do: "\"Where does it wait the longest?\"", tells: "\"Something is always missing. We write back, and the builder answers a week later, from the next building site.\" That is the weak step." },
        { do: "\"What is missing most often?\"", tells: "\"How thick the wall is. Or which side it opens to.\" Two things. An answer could ask for both within a minute." },
        { do: "\"Do you have the old requests as files? Could I see twenty of them?\"", tells: "\"They're emails. Some are photos of a drawing on a piece of wood.\" Now you know the real work. Ask who may see them." }
      ],
      fix: "The customer asked for AI. The first version is small: an automatic reply to the builder's email that asks for what is missing. The builders keep sending emails and photos. It also shows how often each thing was missing.",
      tell: "In four weeks I'd like to have one thing working: a builder who sends an email gets an answer within a minute that says what's missing. We count how many requests are complete after one day, for fifty new ones and fifty old ones. May I sit next to your team on Tuesday morning?",
      s: "pal_open dg_fde"
    },
    {
      id: "ss-6",
      group: "disc",
      imp: "less",
      sim: true,
      title: "The fan who cannot buy",
      says: "I love it! Can we start on Monday?",
      ex: { label: "Your brief", code: "You sell a tool that writes and checks reports.\nThe buyer is an analyst at a large bank who found you at a conference.\nEverything in this call will feel good. That is the danger." },
      steps: [
        { do: "\"I'm glad! What would you do with it on Monday?\"", tells: "\"The weekly risk report. It takes me all of Friday.\" A real use. Good." },
        { do: "\"Who else gets that report, and what would change for them?\"", tells: "\"My director. She doesn't know about this yet.\" Here is the first gap." },
        { do: "\"What does your director care about most this year?\"", tells: "\"Mistakes. We had a finding from the auditors in spring.\" So saving a Friday will not sell it. Fewer mistakes might." },
        { do: "\"How does your bank bring in a new tool?\"", tells: "\"There's a security form. My colleague said it took him five months.\" Not Monday, then." },
        { do: "\"Is there money for it this year?\"", tells: "\"I'd have to ask.\" An honest answer. Do not make them feel small." },
        { do: "\"Would you like to show it to your director together with me?\"", tells: "\"Could you help me with what to say?\" Yes. This is how a fan becomes a champion." }
      ],
      fix: "Enthusiasm is not a decision. You found the use, the person who matters, what that person cares about, and five months of security. Plan for that, and tell your account executive the truth about the date.",
      tell: "I'd like this to work, so let's not start on Monday. Let's take twenty minutes to prepare one page for your director. It should be about mistakes, not about your Fridays. And let's ask for the security form now, because it's the slowest part.",
      s: "dg_sa psc_sec"
    },
    {
      id: "ss-7",
      group: "demo",
      imp: "more",
      title: "The evening before, the demo account is empty",
      says: "Your panel is at ten tomorrow. You log in to check, and somebody has deleted your data.",
      steps: [
        "Decide in ten minutes: rebuild it, or change the plan? Count the screens that you really need. It is often three.",
        "Rebuild only those three, with a handful of records that have believable names and numbers.",
        "Take screenshots of each one as soon as it works. That is your backup, and maybe your demo.",
        "Run through it once, out loud, with a clock.",
        "If it is the employer's account, write one short message now: the data is gone, you are rebuilding three screens, and you will be ready at ten."
      ],
      fix: "Three screens that tell the customer's story are better than twelve that you clicked through in a hurry. Next time, keep a script that loads your demo data, and run it two days before.",
      tell: "One note before we start. All names and numbers today are samples. The product itself is live, and I'll click through it with you.",
      s: "quotain kore1 workos"
    },
    {
      id: "ss-8",
      group: "demo",
      imp: "more",
      title: "A vice president joins, and nobody told you",
      says: "Hi everyone, I'm the VP of operations. I have fifteen minutes. Go ahead.",
      steps: [
        "Welcome them, and ask one question: \"What would make these fifteen minutes useful for you?\"",
        "Say the problem in one sentence, with the number that your contact gave you. Look at your contact, so that they can agree.",
        "Show the end result first. Leave out how it works.",
        "Stop after eight minutes and ask, \"Is this the right problem?\"",
        "When they leave, go back to the plan for the others. They still need the details."
      ],
      fix: "You had two audiences, and you served them one after the other. The vice president heard a problem, a result and a question. The team got its details afterwards.",
      tell: "Thanks for joining. What would make these fifteen minutes useful for you? My plan is this: your branches lose about half an hour every morning, because yesterday's returns are missing. In eight minutes I'll show you what a branch manager would see instead. Then I'd like to hear if that's worth solving this quarter.",
      s: "quota c_oaids"
    },
    {
      id: "ss-9",
      group: "demo",
      imp: "more",
      title: "They ask three times for something you do not have",
      says: "And it works offline, right? Our drivers have no signal.",
      steps: [
        "Answer in the first word: \"No.\" Then be quiet for a second.",
        "Ask what happens today when there is no signal, and how long it lasts.",
        "Find out if it is a must. \"If everything else fits and this is missing, would you still go on?\"",
        "If there is another way, show it and call it that: \"It saves the form and sends it later. It does not show new orders until then.\"",
        "Write it down where they can see it. Say what you will do with it, and by when they will hear from you."
      ],
      fix: "When somebody asks three times, it is a requirement and not a question. Better to lose half a day on it now than the customer in month two.",
      tell: "No, it doesn't work offline today. It keeps what your driver types and sends it later, but new orders don't arrive without a signal. How long are your drivers usually without one? If it's ten minutes, we may be fine. If it's half a day, we're not the right tool yet.",
      s: "gl_obj backblaze"
    },
    {
      id: "ss-10",
      group: "demo",
      imp: "less",
      title: "Thirty minutes of material, twelve minutes left",
      says: "This has been a great discussion. Sorry, we have to stop at eleven sharp.",
      steps: [
        "Say that you noticed, and give the choice to them: \"We have twelve minutes. I can show the morning report or the checks. Which one helps you more?\"",
        "Show that one, with the result first.",
        "Keep the last three minutes free, whatever happens.",
        "Use them for the next step: what, who and when.",
        "Send the rest as a short recording. Tell them which minute answers which of their questions."
      ],
      fix: "A good talk that took the time for the demo is not a loss. You know more now. Losing the last three minutes is the real loss, because then there is no next step.",
      tell: "We have twelve minutes, and I'd like to keep three of them for the plan. I can show you the morning report or the checks. Which one helps you more? The other one I'll send as a five-minute video today.",
      s: "gl_panel quotain"
    },
    {
      id: "ss-11",
      group: "pilot",
      imp: "more",
      title: "In the second week, nobody logs in",
      says: "We've been really busy. We'll get to it next week.",
      steps: [
        "Look at what happened: who logged in, when, and what they did last. Bring facts and no blame.",
        "Call the person who was supposed to use it, not only your contact. Ask what got in the way.",
        "Make the next step tiny: one task, twenty minutes, on a call with you.",
        "If they have no time at all, stop the clock openly. \"Let's pause, and start again on the 3rd.\"",
        "Tell your account executive today. An unused pilot is a sign about the whole deal."
      ],
      fix: "Silence is data. Either the problem does not hurt enough, or the wrong person got the job. Both are better found in week two than in week four.",
      tell: "I can see that nobody had time last week, and I understand it. I don't want you to judge this on an empty test. Could you and I do yesterday's report together on Thursday, for twenty minutes? If that doesn't work either, let's pause and pick a better month.",
      s: "gl_pov posthog_csm"
    },
    {
      id: "ss-12",
      group: "pilot",
      imp: "more",
      title: "They want to add a second use in the middle",
      says: "This is great. Could we also try it for our finance team?",
      steps: [
        "Be glad, out loud. It is a good sign.",
        "Go back to the page that you wrote together: one decision, three tests, one end date.",
        "Ask if finance would change the decision. If not, it comes after the pilot.",
        "If it would, make it a separate test with its own date, or move the end date for both. Say what that costs.",
        "Write the new wish on the list for later, with the name of the person who asked."
      ],
      fix: "The first test keeps its end. The new wish becomes a reason to finish on time, and maybe a second project.",
      tell: "I love that finance is asking. Let's keep this test as it is, because it ends on the 14th and we're close. Who in finance may my colleague call this week?",
      s: "gl_pov kore1"
    },
    {
      id: "ss-13",
      group: "pilot",
      imp: "more",
      title: "Your test data was clean, and theirs is not",
      says: "It worked in your demo. With our file, half of the names are wrong.",
      steps: [
        "Ask for ten of the wrong ones. Look at them together before you explain anything.",
        "Sort them: is it the file, the way it was loaded, or your product?",
        "Say what you find in plain words. \"Your system writes the family name first in one branch, and last in the others.\"",
        "Fix what belongs to you today. For the rest, agree on a rule with the person who knows the data.",
        "Load it again and count. Show the number before and after."
      ],
      fix: "Real data is always like this, and they know it. How you deal with the ten names is the pilot. From now on, ask for the ugliest file on the first day.",
      tell: "You're right, half of them are wrong. I looked at ten, and nine come from your largest branch, which writes the family name first. That's easy to handle once we know it. The tenth one is our mistake, and it's fixed. Can we go through the new list together at three?",
      s: "polar cassi"
    },
    {
      id: "ss-14",
      group: "pilot",
      imp: "less",
      title: "All tests passed, and then nothing happens",
      says: "Yes, it was very good. We're discussing it internally.",
      steps: [
        "Do not send another feature. Nothing about the product is open.",
        "Ask your contact what \"discussing\" means: who, about what, and on which day.",
        "Offer to help with that talk: one page with the problem, the result, the cost and the risk of waiting.",
        "Go back to the date that they gave you on the first call. What happens if they miss it?",
        "Together with the account executive, ask the plain question: \"Is there a reason not to go ahead?\""
      ],
      fix: "The technical yes is done, and the decision is not. Often one person was never asked. Find that person, and answer their question, not your own.",
      tell: "I'm glad that it passed. Who will be in the room when you decide, and what will they ask first? I can write that page with you today. It should be your page, not ours.",
      s: "gl_pov quota"
    },
    {
      id: "ss-15",
      group: "after",
      imp: "more",
      title: "A promise that nobody told you about",
      says: "The contract says that we get a connection to our old warehouse system. When does it start?",
      steps: [
        "Do not show surprise, and do not blame your colleagues. \"Let me look at the exact words, and I'll come back to you today.\"",
        "Read the contract. Then ask the account executive what was said, and why.",
        "Find out what the customer needs from that system. Often it is one table, once a day.",
        "Work out what it takes. If it is possible, plan it. If not, prepare two honest choices.",
        "Tell the customer yourself, on the same day, and say when they will get each date."
      ],
      fix: "The customer hears one voice. Inside your company you make sure that it doesn't happen again: someone technical reads the promises before the contract is signed.",
      tell: "You're right, it's in the contract, and we'll keep to it. I don't want to guess the date for the full connection. You'll have it by Friday, when our engineers have seen the system. What you asked me for last week is the stock list. That could come as a file every night from the 10th. Would that help you until then?",
      s: "kore1"
    },
    {
      id: "ss-16",
      group: "after",
      imp: "more",
      title: "Their number and your number do not match",
      says: "Your dashboard says 1,204 orders. Our system says 1,187. Which one is wrong?",
      steps: [
        "Do not defend yours. \"Let's compare the two lists.\"",
        "Check the simplest reasons first: the same day, the same time zone, the same kinds of order. Does one of them count cancelled ones?",
        "Compare the two lists by order number, in both directions. Which orders are only on your side, and which only on theirs? A gap of 17 can hide more.",
        "Look at five of them by hand. There is nearly always a pattern. Then check that it explains all of them, not only five.",
        "Explain it in one sentence, and agree with them on which rule should count.",
        "Write the rule next to the number on the dashboard."
      ],
      fix: "It is seldom that one number is simply wrong. The two systems count in different ways. The customer will trust the dashboard again when they can see its rule.",
      tell: "I compared both lists, and only ours has extra ones. The 17 are orders that were cancelled within the first hour. Your system drops them, and ours counts them. Which way does your finance team want it? I'll set it up like that, and write it under the number.",
      s: "cassi polar"
    },
    {
      id: "ss-17",
      group: "after",
      imp: "more",
      title: "The first morning after going live",
      says: "Nobody can log in! We have forty people standing here.",
      steps: [
        "Answer within a minute, even if you know nothing yet: \"I see it, and I'm on it. The next message comes in ten minutes.\"",
        "Get them working again before you look for the cause. Is there an older way in, or a paper list for the first hour?",
        "Ask three questions: all people or some, since when, and what changed last night?",
        "Bring in the right colleague early. Don't try for an hour alone.",
        "Send the update every ten minutes, also when there is nothing new.",
        "Afterwards write down what happened, what fixed it, and what you will check before the next group starts."
      ],
      fix: "They will remember two things: how fast you answered, and whether you did what you said. The topics on incidents go deeper into leading an outage and into writing updates.",
      tell: "I see it, and it's affecting everyone. Please let the first group start with the printed list from yesterday. I'll write to you again at 8:20, whatever I know by then.",
      s: "cresta terminal"
    },
    {
      id: "ss-18",
      group: "after",
      imp: "less",
      title: "Your best contact leaves the company",
      says: "Friday is my last day. My colleague will take over.",
      steps: [
        "Thank them, and ask for thirty minutes before Friday with both of them.",
        "Ask them to say to the new person, in their own words, why they bought this and what it changed.",
        "Ask what the new person will be measured on. It may be something else.",
        "Start again at the beginning with the new person. Ask, and don't present.",
        "Find a second friend in the company this month. One contact is a risk."
      ],
      fix: "The use of a product often hangs on one person. If you know two or three people, a goodbye is only a goodbye.",
      tell: "Thank you for telling me, and for this year. Could the three of us talk for half an hour before Friday? I'd love you to tell your colleague why you started this. You do that better than I do."
    },
    {
      id: "ss-19",
      group: "build",
      imp: "more",
      title: "The other system has no way in",
      says: "Our stock system is from 1998. There is no API. Just make it work.",
      steps: [
        "Ask what you need from it. All of it, or one list a day?",
        "Look for a door that exists already: a nightly file, a printed report, a database copy, an email.",
        "Talk to the person who looks after it. They know three ways that nobody has written down.",
        "Choose the simplest one that is safe. Read only at first. Ask who has to allow it.",
        "Add a check: did the file come, and is it about as large as yesterday's?",
        "Say what this way cannot do, such as live numbers."
      ],
      fix: "A nightly file with a check is not exciting, but it runs next week. Clicking through the old screens with a program comes last, because it is slow, and stops at every message that it doesn't expect.",
      tell: "We don't need all of it. We need the stock list once a night. Ms. Ortiz told me that a report is printed at two o'clock. If we save that as a file instead, we can start on Monday. You won't see live numbers with it, only last night's. Is that all right for the first month?",
      s: "pal_exist"
    },
    {
      id: "ss-20",
      group: "build",
      imp: "more",
      title: "Access takes three weeks and not three days",
      says: "Your account is still with our IT department. It should come soon.",
      steps: [
        "Write down on day one everything that you need from others, with a name and a date for each.",
        "Ask IT directly what is missing. Usually it is one signature.",
        "Work on what needs no access: sample files, the plan, the screens, talks with the users.",
        "Show the effect on the date in one line. \"Every day without access moves the end by a day.\"",
        "Go to the person who wants the result most, and ask for help. Be friendly, and be early."
      ],
      fix: "Waiting is normal in large companies. The mistake is to wait quietly. Next time you ask for access before the first meeting.",
      tell: "I've built the screens with your sample file, so we haven't lost the week. But from Monday on, each day without the account moves our end date by a day. IT says that only your manager's approval is missing. Could you ask for it today?"
    },
    {
      id: "ss-21",
      group: "build",
      imp: "more",
      title: "The agent passes your tests and fails with real people",
      says: "It was fine in your presentation. Our staff say it's useless.",
      steps: [
        "Read twenty real conversations before you change anything.",
        "Sort them: a wrong answer, a right answer to another question, or a question that you never expected.",
        "Compare them with your test cases. Real people write three words, with typing mistakes. Your cases were whole sentences.",
        "Add the twenty to the test set, with the answer that the staff wanted.",
        "Fix the largest group first. Then test with twenty new questions that you did not use for the fix.",
        "Go back to two of the people who complained, and let them try it."
      ],
      fix: "The test set did not look like the work. From now on it grows every week from real use, and the staff can see the result.",
      tell: "They're right, and I know why now. I tested it with full sentences, and your team types two words. I took twenty of their real questions, and it got eleven right. I'm fixing it with those. On Friday I'll test it with twenty new ones, and I'd like Sam and Lee to choose them.",
      s: "evals agents"
    },
    {
      id: "ss-22",
      group: "build",
      imp: "less",
      title: "Every customer wants a version of their own",
      says: "We need the report in our format. The other customers can keep theirs.",
      steps: [
        "Ask who reads the report, and what they do with it next. Often one more column is enough.",
        "Build it, if it is small and it helps. Write down why they want it.",
        "Look for the pattern across customers. Three different formats may be one setting.",
        "Keep the special part apart from the common part, so that an update doesn't break it.",
        "Bring it to the product team with the evidence: who, how often, and what they do without it.",
        "Say who looks after the special part when you leave. If the answer is \"nobody\", don't build it."
      ],
      fix: "A good forward deployed engineer solves it for one customer, and then helps to turn it into something for all. That second half is what people ask about in the interview.",
      tell: "Happy to look at it. Who reads the report, and what do they do with it next? If it's one more column, you'll have it on Thursday. I'll build it as a setting and not as a special version, so that you'll still get every update.",
      s: "ramp cassi"
    },
    {
      id: "ss-23",
      group: "build",
      imp: "less",
      title: "The person who knows everything does not want to help",
      says: "I've done this for twenty years. No program can do it.",
      steps: [
        "Agree with what is true. A good part of it can't be done by a program.",
        "Ask to watch, not to explain. \"May I sit with you for an hour?\"",
        "Find the part of the job that they hate. Start there.",
        "Name them as the judge. Their eye decides if the result is good.",
        "Never say what happens to jobs if you don't know. Ask the manager to answer that, and soon."
      ],
      fix: "They are not a problem to go around. They know why the odd cases are odd. A project against that person fails quietly, months later.",
      tell: "I believe you. I don't want to copy your judgment. I'd like to take away the two hours of typing before you even get to it. Would you show me tomorrow how you do it, and tell me where I'm wrong?"
    },
    {
      id: "ss-24",
      group: "inside",
      imp: "more",
      title: "Four account executives want you at the same time",
      says: "I need you on this call at two. It's my biggest deal of the quarter.",
      steps: [
        "Ask the same three questions for each: what must happen in this call, what do we know already, and what if I'm not there?",
        "Put them in order by what is at stake and by what only you can do. Not by who is loudest.",
        "Offer something to the others: a recording, a colleague, ten minutes of preparation.",
        "Tell all of them the order and the reason, in one message.",
        "If it happens every week, take the numbers to your manager and suggest a rule."
      ],
      fix: "Everyone gets an answer within the hour, and nobody hears about it from somebody else. Four account executives for one solutions engineer is a normal ratio, so expect this question.",
      tell: "I have four calls at two, and I'm taking the bank, because their security team is there only today. For yours, I can prepare you for ten minutes at one. Write down every question that you can't answer, and I'll send you the answers by four. Would that work?",
      s: "psc_metric survey"
    },
    {
      id: "ss-25",
      group: "inside",
      imp: "more",
      title: "You find a mistake in a result that you already sent",
      says: "Thanks for the results! We've put them into our board slides.",
      steps: [
        "Check it once more, quickly, so that you know the size. Is it 2% or 40%?",
        "Tell your account executive that you are about to call. You are not asking if you may.",
        "Call. Don't write. \"I made a mistake in the numbers. The slide on page three is wrong.\"",
        "Give the right number, how sure you are of it now, and why it happened, in one sentence each.",
        "Send the corrected page within the hour, ready to paste.",
        "Say what you changed, so that somebody else checks the numbers next time."
      ],
      fix: "It is an awful five minutes, and people remember it for years in your favor. A board that finds it by itself remembers it too.",
      tell: "I have to correct something, and I wanted to tell you before your meeting. The saving is 11 hours a week, not 19. I counted one team twice. I'll send you the new page in ten minutes. I'm sorry about the extra work. Do you have a minute to go through it with me?",
      s: "backblaze scorecard"
    },
    {
      id: "ss-26",
      group: "inside",
      imp: "less",
      title: "Your colleague's customer is about to become yours",
      says: "You're taking over the hospital on Monday. It's all in the notes.",
      steps: [
        "Read the notes, and write down five things that they don't tell you.",
        "Ask your colleague for thirty minutes. \"What are they unhappy about? What did we promise? Who really decides?\"",
        "Ask to be introduced on a call, not by email.",
        "In that call, say back what you know, and ask what you have wrong.",
        "Do one small thing for them in the first week, and do it on time."
      ],
      fix: "Customers hate to tell their story twice. If you say it back to them correctly, you have already gained something.",
      tell: "I've read everything, and I talked to Kim for half an hour. What I understand is that the night report is late, and that you were promised a fix by the end of the month. Is that right, and what did I miss?"
    },
    {
      id: "ss-27",
      group: "demo",
      imp: "more",
      sim: true,
      title: "The finance chief and the buyer, and your salesperson is ill",
      says: "I have a hard stop in twenty minutes. Why should we spend this money at all?",
      ex: { label: "Your brief", code: "You sell a tool that plans the jobs and the routes of technicians.\nIt costs 36,000 dollars a year, paid in one sum.\nThe customer repairs heating systems. 60 technicians.\nOn the call: the finance chief, and the person who negotiates contracts.\nYour account executive is ill. You lead the call alone." },
      steps: [
        { do: "\"Fair question. With your planners we went through two weeks of your trips. Each technician drives about 40 minutes a day more than needed. For 60 people that is 40 hours a day. Does that match what you see?\"", tells: "\"I've never seen that number. Where is it from?\" One minute, no product name, and one number that they can check." },
        { do: "\"From your own trips in October. I can send you the list. How would you put a price on such an hour?\"", tells: "\"We'd save it only if they do more repairs in it.\" Good. Finance has just told you what counts: more repairs, not less driving." },
        { do: "\"How many repairs do you turn away in a cold week? And what is left from one, after wages and parts?\"", tells: "\"Maybe thirty. About 100 dollars.\" That is 3,000 dollars in a cold week, so twelve cold weeks pay for a year. Check the time as well: thirty repairs of two hours are 60 hours, and there are up to 200 a week to win back. Write it down where they can see it, and say that it is their estimate." },
        { do: "The other person asks: \"What discount can you give us today?\" Say: \"I don't decide prices, and I won't guess. The person who does will call you. By noon tomorrow I'll write to you when. What should they know before they call?\"", tells: "\"We can't pay it in one sum. Our budget is monthly.\" You promised only what you can do yourself, and you found out what the real problem is." },
        { do: "They ask again: \"Surely you know if there is room?\" Say the same sentence, friendly and shorter.", tells: "\"All right. Tomorrow, then.\" The second no must sound like the first one. If it moves, they will ask a third time." },
        { do: "\"We have five minutes. What would you need to see to say yes in January?\"", tells: "\"Proof that it works in one region.\" Ask on: \"Which number would convince you?\" \"Two more repairs a day.\" That is your next step: one region, four weeks, two more repairs a day." }
      ],
      fix: "You answered money with their numbers, and you passed the price on, with a time that you can keep. Right after the call, write to your account executive and to their manager, because one of them has to make that call: the thirty repairs, the monthly budget, the question about a discount, and what you promised. Don't tell the customer that a colleague is ill. \"Can't be here today\" is enough.",
      tell: "So here's what I take with me. What counts for you is repairs in cold weeks. Thirty more a week would pay for the tool in twelve cold weeks. You'd like to see it in one region first: two more repairs a day, for four weeks. And by noon tomorrow I'll write to you when somebody calls about the price and your monthly budget. Did I miss anything?",
      s: "quotain kore1"
    },
    {
      id: "ss-28",
      group: "after",
      imp: "more",
      sim: true,
      title: "The customer's developer is stuck, and shares the screen",
      says: "Your API is broken. I get an error, and I've lost the whole morning.",
      ex: { label: "What you see", code: "POST /v1/orders\nauthorization: Bearer test_8f...\n{\"customer\": 4711, \"total\": \"19,90\"}\n\n-> 422\n{\"error\": \"validation failed\", \"field\": \"total\"}" },
      steps: [
        { do: "\"A whole morning is a lot. Let's look at it together. Can you run it once more, so that I see the full answer?\"", tells: "They run it again, and the same error comes back. You have seen it yourself, and they are no longer alone with it." },
        { do: "\"What does the answer say when you read it out loud?\"", tells: "\"Validation failed. Field: total.\" The answer already names the place. Let them find it. It is their code." },
        { do: "\"What type does the documentation want for the total?\"", tells: "\"A number, in cents.\" They sent the text \"19,90\", with a comma. Say nothing about how easy that was." },
        { do: "\"Where in your code does that text come from?\"", tells: "\"From the form. People type a comma here.\" So changing this one line is not enough. The form has to turn it into cents." },
        { do: "\"What should happen if somebody types 19.90, or nothing at all?\"", tells: "\"Oh. I'd better write a test for that.\" Now it is their idea, and it stays fixed." },
        { do: "They run it with 1990, and it works. Say: \"What would have saved you this morning?\"", tells: "\"If the error had said 'send cents, without a comma'.\" Take exactly this sentence to your own team." }
      ],
      fix: "The developer typed, and you asked. That feels slower, but next time they find it without you. So don't take the keyboard. Help them to find it. The error message is a fault on your side, and you should say that too.",
      tell: "The request works now. What is left is the form: it has to turn \"19,90\" into 1990, and your test will show if it does. Our error message should have told you to send cents, so part of this morning is on us. I'll ask our team to change that sentence, and by Friday I'll tell you what they say.",
      s: "aced_fde ac_stripe"
    },
    {
      id: "ss-29",
      group: "pilot",
      imp: "more",
      title: "You present the pilot to leaders who doubt it",
      says: "Our people say it's nice. I've seen a lot of nice tools. Why should we roll it out?",
      steps: [
        "Before the talk, ask your contact who doubts it, and why. Call that person the day before.",
        "First slide: the question of the pilot, the test that you agreed on, and the result. One of each.",
        "Say what did not work before they ask. One thing, what it means, and what you'd do about it.",
        "Say who took part, and why. If they were volunteers, say so.",
        "Show how many people used it in the last week, not how many tried it once.",
        "Give one recommendation with a limit: \"Two more teams until March. Not everyone.\"",
        "Say what would make you stop. Then ask for the decision, and be quiet."
      ],
      fix: "Doubtful leaders have heard \"everybody loves it\" before. A result with its limits, a small next step and a way to stop are easier to agree to than a big promise.",
      tell: "We agreed on one test: a quote must take ten minutes less. It takes 25 minutes and no longer 45. In the last week, 34 of 40 people used the tool. Together they write about 300 quotes a week, so that is 100 hours a week. They were volunteers, so I expect less from the next teams. It did not help with special orders, and I wouldn't use it there. My advice is two more teams until March. If they don't save ten minutes for each quote, stop it. Can we decide on those two teams today?",
      s: "ac_cursor gl_pov"
    },
    {
      id: "ss-30",
      group: "inside",
      imp: "more",
      title: "Six accounts, and time for two of them today",
      says: "Here is your list of customers. Which ones do you call first, and why?",
      ex: { label: "The list (made up)", code: "account  pays a year  renews in  use in 30 days  open problem\nA            180,000   11 months      up 20%  none\nB             40,000    1 month     down 60%  none reported\nC            120,000    2 months     down 15%  one, for 9 days\nD             15,000    3 weeks         even  wants a discount\nE            220,000    8 months     down 45%  their admin has left\nF             60,000    5 months      up 5%   asks for training" },
      steps: [
        "Say your rule before you read the list. For example: how much money is at risk, how fast it is getting worse, and whether a call today can change it.",
        "C and E come first. C renews in two months and has waited nine days for an answer. E pays the most, use fell by almost half, and nobody there runs it any more.",
        "B is third. One month is short, and a fall of 60% without a word is a bad sign. It may already be lost, so one honest call will tell you.",
        "D gets a short message today, and goes to the person who may talk about prices.",
        "F gets a date for the training. A is doing well, so ask it next week what made its use grow. That helps the others.",
        "Say what you don't know. What is the last day to cancel? For B it can be this week, and then B comes before E. Is a fall normal in December? Does E's use hang on one person?"
      ],
      fix: "Another order can be right, with B before C for example. They listen for a rule, for the reason behind each choice, and for what you do with the ones that have to wait. Everybody on the list hears from you.",
      tell: "I'd call C and E today. C, because we owe them an answer, and they decide in two months. E, because they pay the most, and the person who ran it has left. B gets my first call tomorrow, and D and F get a message with a date before I start.",
      s: "mongo_cs posthog"
    },
    {
      id: "ss-31",
      group: "buy",
      imp: "more",
      sim: true,
      title: "Your supplier wants 9 percent more",
      says: "Our costs went up. From January, the racks cost 9 percent more.",
      ex: { label: "Your brief", code: "You are the buyer: 2,000 racks a year at $1,000, all from this supplier.\nThe contract ends on December 31.\nYour target: 3 percent. Your walk-away point: 6 percent.\nYour alternative: a second maker, 4 percent more, but its racks need 10 weeks of tests.\nWhat you can give: two years instead of one, payment in 30 days instead of 60." },
      steps: [
        { do: "\"Thank you for telling me early. What went up, and by how much?\"", tells: "\"Steel, mostly. And wages.\" You said neither yes nor no. First you want to know what the 9 percent are made of." },
        { do: "\"How much of a rack's price is steel? And how much did it go up?\"", tells: "\"About 40 percent. And steel is up 10 percent.\" Do the sum out loud: 10 percent of 40 percent is 4 percent." },
        { do: "\"Then steel explains 4 of the 9 percent. What about the wages?\"", tells: "\"They're a quarter of the price, and they went up 4 percent.\" That is 1 percent. So 5 of the 9 have a reason, and the supplier has just heard that the other 4 have none." },
        { do: "\"So I can follow you to 5 percent, but I can't pay that for nothing. What would help you most: a longer contract, or your money earlier?\"", tells: "\"The money. Waiting 60 days is hard for us.\" You asked before you offered. Now you know what is worth most to them." },
        { do: "\"If you hold it at 2 percent, we pay in 30 days and sign for two years. Would that work?\"", tells: "\"Two is too low. I could do 4.\" You gave two things only for something in return, and you asked for less than your target. That leaves room to meet." },
        { do: "\"Let's say 3, and tie the second year to the price of steel. If steel falls, the rack gets cheaper.\"", tells: "\"And if it goes up?\" A fair question. Such a clause works in both directions." },
        { do: "\"Then the rack goes up too, but by 3 percent at most.\"", tells: "\"I have to ask my manager. But I think we can do that.\" Don't push now. Ask by when you will hear." },
        { do: "Read back what you agreed, what is still open, and who does what by when.", tells: "\"That's right. You'll hear from me on Thursday.\" Send it in writing the same day." }
      ],
      fix: "You end at 3 percent, your target: $60,000 a year more instead of $180,000. What you gave costs you little. Paying 30 days earlier on $2 million a year is worth about $10,000 at 6 percent interest. You never had to name the second maker. Keep it for the moment when the talk is stuck, and never claim an offer that you don't have.",
      tell: "Let me read back what we have. 3 percent from January, for two years. In year two the price follows steel, up or down, by 3 percent at most. We pay in 30 days. You ask your manager, and you tell me by Thursday. I'll send you this in writing today. Did I get anything wrong?"
    }
  ];
})();

// Solutions and forward deployed interview guide, part 4: three kinds of question, with original practice questions.
// Nothing here is an employer's question. basis: 'frame' has [blanks] for your own story, 'sample' is a sample answer.
(function () {
  var G = window.INTERVIEW.se;
  G.patterns = [
    {
      id: "story",
      name: "A story from your past",
      ask: "\"Tell me about a time...\", or \"Give me an example of...\". They want one real case. Your job is to pick it fast and to keep it short.",
      short: "Halfway through [the project], [what changed], and we still delivered [what you delivered] on [the date]. The [user] and the [goal] stayed the same, so I kept [part of the work] and listed what had to go. I asked [who decides], \"If we can keep only one of these two, which one hurts more to lose?\" They chose [which], and I told the people who were waiting for the other one myself. Now I test the riskiest assumption in the first week.",
      frame: [
        "**The result first.** One sentence that says what changed. It also tells them which story this is.",
        "**The problem.** Who had it, and what it cost them. Two sentences.",
        "**What you did.** Three steps at most. Say \"I\". Name one decision and the option you turned down.",
        "**The end.** The number, and what a real person said about it.",
        "**What you do differently now.** One sentence."
      ],
      word: "The answers below have [blanks]. Fill them with your own case, and then say the whole answer out loud twice. If you cannot fill a blank, choose another story. Never fill it with something that did not happen: the third question about it will show it.",
      qs: [
        {
          id: "sq-s4",
          imp: "more",
          q: "Tell me about a time when the plan changed in the middle of a project.",
          a: "Halfway through [the project], [what changed], and we still delivered [what you delivered] on [the date]. We had [how far you were], and the change meant that [what no longer worked]. I first wrote down what stayed true. The [user] and the [goal] had not changed, and [part of the work] could stay. Then I listed what had to go. I took that list to [who decides], with one question: \"If we can keep only one of these two, which one hurts more to lose?\" They chose [which]. I cut [what you cut], and I told the people who were waiting for it myself. [One detail about how you did the new part.] In the end [the result]. The part I'm glad about is that we didn't start again from zero. What I'd do earlier is ask what could change. Now I put the riskiest assumption into the first week, so that if it breaks, it breaks early.",
          basis: "frame",
          own: "A new data source, a lost colleague, a cut budget or a new rule all work. Show the list of what stayed. That is the part most people leave out.",
          s: "tally"
        },
        {
          id: "sq-s1",
          imp: "more",
          q: "Tell me about a time when a customer needed something different from what they asked for.",
          a: "They asked me for [what they asked for], and what helped them in the end was [what they needed]. It was [the customer or the team], and they had [the problem in their words]. I could have built what they asked. But I asked them to show me how they do [the task] today, and I noticed [what you saw that they had not said]. So I went back with a question, not with a plan: \"If [the smaller thing] worked by Friday, would you still need [the big thing]?\" They [their reaction]. I built [the smaller thing] in [time], and I left out [what you cut], because [the reason]. Afterwards [the number] went from [before] to [after]. What I took from it is that I now ask to watch the task once before I agree to anything. It takes half an hour, and it has saved me [weeks, or one clear example] since then.",
          basis: "frame",
          own: "Good places to look: a report that nobody opened, a feature that turned into a simple file, a dashboard that became one email a day.",
          s: "cresta scorecard"
        },
        {
          id: "sq-s2",
          imp: "more",
          q: "Tell me about a time when you said no to a customer, or to somebody important.",
          a: "I told [who] that we would not [what they wanted], and we [what you did instead]. They wanted it because [their reason], and it was a fair reason. The trouble was [the risk in one sentence, such as what would break or who would be hurt]. I didn't say no on the spot. I asked [the question that showed what mattered to them], and I went away for [a short time] to check two other ways. Then I came back with a choice. \"We can do [option one] by [date]. Or we can do [option two], which gives you [the main thing] and leaves out [the rest]. I'd take the second, because [reason].\" They were [honest reaction]. They chose [which one]. In the end [the result, with a number or a date]. What I learned is that people can live with a no when it comes early, with a reason and with something to choose. So now I say it on the first day that I know it.",
          basis: "frame",
          own: "If you have never said no to a paying customer, use a manager, a professor or another team, and say so in the first sentence.",
          s: "cresta"
        },
        {
          id: "sq-s3",
          imp: "more",
          q: "Tell me about something that went wrong because of you.",
          a: "I [the mistake, in plain words], and it cost [who] [what it cost]. It was during [the project], and I was the one who had to [your task]. I had assumed that [the wrong assumption], and I didn't check it, because [the honest reason, such as the date or because it had always been so]. We noticed when [how it came out]. The first thing I did was to tell [who], on the same day, before I had the full answer. I said what was wrong, who was affected, and when they'd hear from me again. Then I [the repair], and [how long it took]. After that I changed one thing for good: [the check, the test or the habit]. It has already caught [something] since then. Telling them the same day kept the damage small. Two days later, it would have been a different story.",
          basis: "frame",
          own: "Choose a real mistake with a cost. \"I worked too hard\" ends the conversation. Keep the repair shorter than the lesson.",
          s: "scorecard ashby"
        },
        {
          id: "sq-s5",
          imp: "more",
          q: "Tell me about something technical that you had to learn in a few days.",
          a: "I had [a few days] to learn [the thing], because [why it could not wait]. I knew [the closest thing you knew], and I had never touched [the new thing]. I didn't start with a course. I started with the smallest version of our real problem, and I tried to make it work in one day. That showed me the three things I had to understand: [one], [two] and [three]. I read the documentation for only those. When I was stuck on [the hard part], I asked [who], and I brought what I had already tried. By [day], I had [the first thing that worked]. By [day], [the result, and who used it]. There was one thing that I got wrong at first: [the mistake]. I still use the same way today. Real problem first, then the three things that matter, then somebody who knows it. The rest I learn when I need it.",
          basis: "frame",
          own: "Choose something close to this job if you can: a customer's industry, a new cloud, a tool that the posting names.",
          s: "quota posthog_csm"
        },
        {
          id: "sq-s6",
          imp: "more",
          q: "Tell me about working with someone whose goal was different from yours.",
          a: "[The other person or team] wanted [their goal], I wanted [your goal], and we ended with [the result]. Neither of us was wrong. They were measured on [their number], and I was responsible for [your part]. It showed when [the moment of conflict]. My first try didn't work: I [what you did first, such as sending a long message]. So I asked for twenty minutes in person, and I started with their side. \"What happens to you if this is late?\" I learned [what you had not known]. Then we looked for the part that we both needed, which was [the shared part]. I gave up [what you gave up], and they [what they gave]. We agreed on [the deal in one sentence], and we wrote it down. [The result, with a number or a date.] Since then I ask people early what they're measured on. It explains most of what looks like stubbornness.",
          basis: "frame",
          own: "Sales and engineering is the pair that this job is about. A story about product, security, finance or a teacher works too. Say one good thing about the other side.",
          s: "survey"
        },
        {
          id: "sq-s7",
          imp: "less",
          q: "Tell me about feedback that was hard to hear.",
          a: "[Who] told me that [the feedback, in their words], and they were right. It was after [the situation]. My first feeling was [honest feeling], and I nearly explained why they were wrong. Instead I asked for an example, and they gave me [the example]. I could see it then. So I did something small and visible. For the next [time], I [what you changed], and I asked [who] to tell me after each time whether it was better. The first time it [honest result]. By [when], [what was different, best said by someone else]. I still notice the old habit when I'm [tired, in a hurry, or nervous], and then I [what you do]. What I like about this story is that it cost them something to tell me. So now I say thank you first, and I think about it later.",
          basis: "frame",
          own: "Use real feedback about how you work with people or explain things. One hiring scorecard looks for exactly this: real, hard feedback, and what you did with it.",
          s: "scorecard pslc"
        },
        {
          id: "sq-s8",
          imp: "less",
          q: "Tell me about a decision that you made without all the information.",
          a: "I decided to [the decision] when I knew only [what you knew], and [how it turned out]. We had until [the date], and to be sure, I'd have needed [what was missing], which would have taken [how long]. So I asked myself what would happen if I was wrong. [The answer: easy to undo, or not.] Because we could go back within [time], I went ahead, and I set a point where I'd look again. \"If [the sign] hasn't happened by [the date], we turn it off.\" I told [who] about the decision and about the risk, so that it wouldn't be a surprise. Then [what happened]. I was right about [one thing] and wrong about [another]. What I'd keep is the date for looking again. A decision that you can undo doesn't need to be perfect. It needs somebody who watches it.",
          basis: "frame",
          own: "Say what you did not know. If you were sure all along, it is a different story.",
          s: "aws_hire"
        },
        {
          id: "sq-s9",
          imp: "more",
          q: "Tell me about a customer, a deal or a project that you lost.",
          a: "We lost [the customer, the project or the vote], and I think I know the moment it happened. It was [the moment]. [Who] had to decide between us and [the other option]. On paper we looked good, because [the test, the demo or the numbers] had gone well. But in [which meeting], [who] asked [the question], and I answered [how you answered]. I took it for a detail. For them it was [what it really meant]. Some days later they told us that they'd go with [the other option], because [their reason, in their words]. I called [who] and asked what we could have done differently. They said [the honest answer]. My part in it was [your part]. The part that nobody could change was [such as the price, or a new boss]. Since then I ask one question early: \"Who could still say no, and why?\" In [the next case], that question showed me [what it showed], and [how that one ended]. I'd rather hear a no in the first week than in the eighth.",
          basis: "frame",
          own: "An older Databricks guide (April 2025) names deals that you won and lost as a topic for the talk with the hiring manager. If you never sold anything, use a tool that your team did not choose, a project that was stopped, or a proposal that lost. Say it in the first sentence.",
          s: "dbx_pdf quota kore1"
        },
        {
          id: "sq-s10",
          imp: "less",
          q: "Tell me about a time when you got people to put real effort into something that was not their job.",
          a: "[Who] put [what effort] into [the work], and it was not part of their job. We needed it because [the reason, in one sentence], and I had no authority over them: they reported to [whom]. First I found out what they cared about, by asking [the question that you asked]. It turned out to be [what mattered to them]. So I made the work smaller and closer to that: I [the change, such as doing the dull part myself, or showing them the customer's message]. I also made their part visible: [how others saw it, such as their name on the result]. In the end [the result, with a number], and [what one of them said or did later]. What I do differently now: I ask what is in it for them before I ask for anything.",
          basis: "frame",
          own: "Good places to look: a colleague in another team who fixed data for you, a group project, or a customer's engineer who tested your fix. If you led nobody, say so, and tell how you won over a peer. Palantir names motivating others among the things that its interviews ask about.",
          s: "pal_hired"
        },
        {
          id: "sq-s11",
          imp: "less",
          q: "What are you passionate about, and where would we see it in your work?",
          a: "I care about [the thing, in plain words, such as numbers that people can trust]. You can see it in what I do when nobody asks: [a habit, such as checking a report against its source before it goes out]. It started when [the moment, in one or two sentences, such as a wrong number that reached a customer]. The last time it mattered was [a recent example], and it [the result: what it saved, or who it helped]. In this job I think it would show in [a part of the job from the posting], because [the reason]. It has a cost too: I can spend too long on [the cost], so I [how you keep it in check].",
          basis: "frame",
          own: "Choose something that shows in your work, not a list of hobbies. One proof beats three adjectives. If it is a hobby, link it to a habit at work in one sentence. Palantir names this question among the things that its interviews ask about.",
          s: "pal_hired"
        }
      ]
    },
    {
      id: "vague",
      name: "A vague problem",
      ask: "One open sentence from a made-up customer, such as \"People return our books late.\" Take 30 to 50 minutes for each one when you practice. The answers below show only the way in, and the first version.",
      frame: [
        "**Say it back** in one sentence, and ask if it is right.",
        "**One person, one number.** Who feels it daily, and what would move if it improved?",
        "**Today, step by step.** Where is the slowest or weakest step?",
        "**The data.** What exists, who writes it down, what is missing?",
        "**A two-week first version** for that step: maybe a list, a message or a form.",
        "**What you leave out, what could fail, and what comes next.**"
      ],
      word: "Do it out loud with a timer, or with a friend who plays the customer and answers only what you ask. Then compare. A different path is fine, if it has a person, a number and a small first version.",
      qs: [
        {
          id: "sq-v1",
          imp: "more",
          q: "A city library says: \"People return our books late. Help us.\"",
          a: "\"So books come back late, and other readers wait. Is that the part that hurts, or is it lost books?\" Say it's the waiting. Then my person is not the late reader. It's the next one in line. And my number is the days that a reserved book takes to reach them. That already makes it smaller, because a late book that nobody wants does no harm. Next I ask what happens today. Perhaps there's one letter, a week after the date. So the weak step is that people hear too late, and they don't know that somebody is waiting. The data is there: loans, due dates and reservations. I'd check if phone numbers and emails are up to date. The first version is one message, two days before the date, only for books with a waiting list. \"Three people are waiting for this one. Can you bring it by Thursday?\" After four weeks we compare the waiting days with last year. I leave out fines and a new app. If the messages don't work, I'd ask ten late readers why. Maybe the building is closed when they have time.",
          basis: "sample",
          s: "pal_open dg_fde"
        },
        {
          id: "sq-v2",
          imp: "more",
          q: "A food bank says: \"We run out of food every Friday.\"",
          a: "\"Every Friday the shelves are empty before the last families come. Did I get that right? About how many people leave with nothing?\" Say it's 30 out of 200. Then the person is the one who runs the Friday shift, and the number is those 30. Now I look for the reason, and there are three candidates. Too little comes in, too much goes out early in the week, or the food is in the building and not on the shelf. Each has a different fix, so I don't guess. I ask them to count three things for one week: what comes in each morning, what goes out each day, and what's left in the back room. A sheet of paper is enough. Suppose it shows that the big delivery comes on Friday at three, and most families come at noon. Then nobody needs software. The first version is a phone call to move the delivery, or two fixed shelves that nobody touches before Friday. If the problem is really too little food, then we'd need a forecast, and the count is where it starts. I'd say one thing openly: I came to build something, and the best answer may be a phone call.",
          basis: "sample",
          s: "pal_open dg_fde"
        },
        {
          id: "sq-v3",
          imp: "more",
          q: "A group of dental clinics says: \"We have too many empty chairs.\"",
          a: "\"Empty chairs can mean two things. Nobody booked, or somebody booked and didn't come. Which one is it?\" Suppose they don't know. That's my first finding, and I'd look at a month of appointments with them before anything else. Say it's one in eight who doesn't come. My person is the front desk, because they have to fill the hole. My number is the share of hours without a patient. Then I ask what happens today. There's one reminder, the evening before, and by then it's too late to find someone else. So the weak step is timing. The first version has two parts. A message three days before, where people answer with one tap: I'm coming, or I need another day. And a short list of patients who'd like to come earlier, which the desk calls when somebody cancels. I'd test it in one clinic for four weeks and compare it with a clinic that changes nothing. The data is sensitive, so the message says \"your appointment\", and no treatment. What I leave out is a model that predicts who won't come. It may help later, but first I want to know if a simple early question already solves half of it.",
          basis: "sample",
          s: "dg_fde"
        },
        {
          id: "sq-v4",
          imp: "more",
          q: "A bank says: \"We get 5,000 customer emails a day. Do something with AI.\"",
          a: "\"Let me ask what hurts first. Is it the cost, the time until customers get an answer, or wrong answers?\" Say it's time: two days until a reply. My person is the lead of the team that sorts the emails, and my number is hours until the first useful reply. Next I ask to see a hundred real emails, with the names removed, and I sort them by hand with that lead. I'd expect that a few kinds make up most of it. Say a third are \"Where is my card?\" Now I look at the path of one such email. If it waits a day only to be sorted, then sorting is the weak step, not writing. So the first version reads each email, puts it into one of six groups, and gives the clear ones to the right team at once. No email is answered by a machine yet. A person checks 200 of them, and we need at least 95 out of 100 in the right group. Complaints and anything about fraud always go to a person. Only then comes step two, a draft reply for the card question that a person sends. I'd leave out answering without a person until we have a month of numbers.",
          basis: "sample",
          s: "agents evals"
        },
        {
          id: "sq-v5",
          imp: "more",
          q: "A food company says: \"Our trucks reach the supermarkets late.\"",
          a: "\"Late compared with what? And what happens at the supermarket when a truck is late?\" I ask the second one because it tells me what late costs. Say the store has a two-hour window, and after that the truck has to come back the next day. So my number is missed windows per week, not minutes. My person is the dispatcher, who plans at five in the morning. Then I follow one late truck through its day: loading, leaving, driving, waiting at the store. I ask for times at each point for one week. Trucks usually have GPS, so driving is known, but loading often isn't. Suppose we find that a third of them leave 40 minutes late, because the frozen goods come last. Then a better route planner wouldn't help at all. The first version is a screen for the loading area. It lists the trucks by the tightest window, and the frozen goods for the first trucks are brought first. A shared list on a tablet would do for two weeks. If missed windows fall, we build it properly. If they don't, I was wrong about the cause, and we've lost two weeks and not a year. What I leave out is live traffic, until I know that the road is the problem.",
          basis: "sample",
          s: "dg_fde pal_open"
        },
        {
          id: "sq-v6",
          imp: "more",
          q: "A software company says: \"Our support team is drowning.\"",
          a: "\"What does drowning look like on a normal Tuesday?\" I want a picture, not a number, to begin with. Say there are 300 tickets a day, eight people, and customers wait two days. My person is a support agent, and my number is the time to the first real answer. Then I ask for last month's tickets, and I'd like to know three things. Which questions come again and again? Which customers write most? And how much of the time goes into finding the answer, and how much into writing it? Suppose one new screen in the product causes a quarter of all tickets. Then the best fix is not in support at all. It's a clearer sentence on that screen, and I'd take ten example tickets to the product team the same day. For the rest I'd build something small: the agent sees three similar solved tickets next to each new one. That needs only the old tickets and a search. We try it with two agents for two weeks, and compare them with two others. I'd leave out a bot that answers customers. If the answers aren't in good shape yet, a bot only gives the wrong ones faster.",
          basis: "sample",
          s: "agents dg_fde"
        },
        {
          id: "sq-v7",
          imp: "less",
          q: "A manager says: \"Our leadership wants a dashboard.\"",
          a: "\"Happy to help. What will they do differently on the day they have it?\" It sounds a bit direct, so I'd say it kindly. A dashboard is an answer, and I want to hear the question. Say the real story is that the sales chief was surprised by a bad quarter. So the question is, \"Will we miss the target, and can we know it a month earlier?\" Now I have a person, the sales chief, and a decision: where to send help in the last six weeks. That needs perhaps three numbers, not thirty. I'd ask what they look at today, probably a spreadsheet that somebody fills in by hand on Mondays. I'd talk to that person next, because they know where the numbers are wrong. The first version is one page, sent by email on Monday at eight. This quarter's deals against the target, the five biggest at risk, and what changed since last week. I'd draw it on paper first and ask, \"If you'd had this in September, what would you have done?\" If the answer is \"nothing\", it's the wrong page. Only when they've used it for a month would I build a real dashboard.",
          basis: "sample",
          s: "dg_fde"
        },
        {
          id: "sq-v8",
          imp: "more",
          q: "An online shop says: \"We want an AI agent that handles refunds.\"",
          a: "\"Which refunds, and what goes wrong with them today?\" Say there are 400 a day, a person needs six minutes for each, and most are simple. My person is the refund clerk, and my number is the minutes per refund. A second number must not get worse: wrong payments. Then I split the work into three questions. Is the customer allowed to have a refund? How much? And what do we write to them? The first two are rules. They're already in a policy, so I'd put them into plain code. A model is good at the third, and at reading what the customer wants. So version one works like this. The model reads the message and finds the order. The code checks the rule and the amount. A clerk sees it all on one screen and presses yes or no. Nothing is paid without that press. After two weeks we look at how often the clerk changed something. If it's almost never for amounts under 20 dollars, those could go through by themselves, with a limit per day. I'd test 40 old cases first, with some nasty ones: two orders, a gift, somebody who asks the agent to ignore its rules. What I leave out for now is phone calls and other languages.",
          basis: "sample",
          s: "agents evals"
        },
        {
          id: "sq-v9",
          imp: "less",
          q: "Two gyms have merged. They say: \"Nobody knows who our members are any more.\"",
          a: "\"So there are two member lists, and some people are on both, or on neither. What went wrong last week because of it?\" I want one real case. Say a member was charged twice, and somebody who had left still gets in. Now I have two kinds of harm, and I'd ask which one is worse. Say it's the double charge. My person is the one at the front desk who has to explain it, and my number is double charges per month. The data is two lists with different fields. The question is when two records are the same person. The same email is a strong sign. The same name and date of birth is good. The same name alone is not enough. So I'd sort the pairs into three groups: surely the same, surely not, and unclear. The first group can be joined by a rule. The unclear ones go on a list, and the front desk asks the member at the next visit. I keep both old numbers, so that every step can be undone. Version one doesn't join the two systems. It's only a list of members who pay twice, checked before the next billing day. The rest can wait. The next bill can't.",
          basis: "sample",
          s: "dg_fde cassi"
        },
        {
          id: "sq-v10",
          imp: "less",
          q: "A theater says: \"Every show sells out, and we still lose money.\"",
          a: "\"Sold out, and still a loss. So either an evening costs too much, or the seats bring in too little. Do you know which one?\" Suppose they know the total for the year, but not for a single show. That's my first finding. My person is the manager who decides in May what they'll play next season, and my number is the result per evening. I'd ask what one evening costs: people, rights, light, cleaning. And what comes in: full tickets, free tickets, the bar. \"Sold out\" can hide a lot. Say a third of the seats go to sponsors and friends. The weak step is the decision, because nobody has these numbers when they choose the plays. The first version is one table for the last ten shows, made by hand with the bookkeeper in a week. If two plays cause most of the loss, we talk about those two. If it's the free seats, we talk about a limit. I'd leave out a new ticket system with changing prices. It may be right next year. First they should see which evenings cost them money.",
          basis: "sample",
          s: "pal_open dg_fde"
        },
        { id: "vagu-m11", imp: "less", q: "A school bus company says: \"Parents call us all morning.\"", a: "\"So parents call, and your team can't do anything else. What do they ask?\" Nine of ten ask where the bus is. My people are the two in the office, from 6:30 to 8:30, and my number is the calls per morning, about 140 today. Then I ask what happens now. The bus is late, the parent waits and calls, the office asks the driver by radio and calls back. So the weak step is that the driver knows it first and the parents hear it last. The first version: at two stops, while the bus stands, the driver taps one of three buttons, on time, up to 20 minutes late, or more than 20, and the parents on that route get a message. One route, two weeks. I leave out a map, an app, and trackers in the buses. The biggest risk is that drivers forget to tap, so I'd test that first, this week, with three drivers and plain text messages. After two weeks we compare the calls with a route that changed nothing.", basis: "know" },
        { id: "vagu-m12", imp: "less", q: "They give you a year of bike-share trips: start and end station, start and end time, member or not. \"What could one of our teams have within a week?\"", a: "There is no customer with a wish, so I choose the goal myself. I read the columns aloud and say what each one lets me count: where, when, who. My group is the team that moves bikes between stations, and their problem is that some stations are empty at rush hour. What they get this week is a list, each evening: the 10 stations where the most bikes leave between 7 and 9 on weekday mornings, counted as trips that start there minus trips that end there. That needs counting, not a model, and the columns already hold it. The number: more morning trips start at those 10 stations than in the same weeks before. I close in their words: \"Every evening you get 10 stations to fill, so the morning rush finds bikes there.\"", basis: "know" }
      ]
    },
    {
      id: "push",
      name: "A push, or something goes wrong",
      ask: "The customer objects, the demo breaks, or a fact turns up that you did not want. They watch the first ten seconds: do you stay calm, and do you find out what is behind it?",
      frame: [
        "**Stop.** One breath. Do not answer the first sentence.",
        "**Say what you heard**, without agreeing or defending.",
        "**Ask one question.** What is behind it, or what does it do to them?",
        "**Answer that, with proof.** A fact, a test, or a plain \"we can't do that today\".",
        "**Check, and give a next step.** \"Does that settle it?\" Then a date and a name."
      ],
      word: "Practice these with a friend who keeps pushing for two more rounds. The first answer is easy. The third one is the interview.",
      qs: [
        {
          id: "sq-w1",
          imp: "more",
          q: "Your demo freezes in front of six people. What do you do in the next minute?",
          a: "I say it, once and calmly. \"That screen has stopped. I'll show you this step another way.\" Then I open my backup, which is a set of screenshots in the same order, and I go on with their task. I don't repair it in front of them. Six people watching me click costs more trust than the fault itself. And I don't apologize three times, because then everybody remembers it. While I go on, I bring them back in with a question. \"This is the point where your manager would approve it. Who does that today?\" At the end I come back to it. \"The live part stopped earlier. I'll find out why today, and I'll send you a short recording by five o'clock.\" Then I really send it, with one sentence about the cause. If somebody says, \"Does that happen often?\", I give the true answer. If I don't know, I say that I'll check the numbers. Before the next demo I'd run through everything an hour earlier, on the same network and the same account.",
          basis: "sample",
          s: "kore1 quotain"
        },
        {
          id: "sq-w2",
          imp: "more",
          q: "In the middle of the call, the security lead says: \"We can't allow this. Our data doesn't leave our network.\"",
          a: "\"Thank you for saying it now and not in three months. May I ask what the rule covers? All data, or data about people?\" Often the rule is narrower than the first sentence, and only they can tell me. Then I ask what they've allowed before. \"Is there another tool like this that you approved? What did it need to have?\" That gives me the real list. Now I answer only what I know. \"Here is what leaves your network and what doesn't. This part can stay inside. For that part, I need to check with our security team.\" I don't try to win the argument in front of everyone. I offer a separate call between their security people and ours, this week, with the documents sent the day before. And I ask one more question for the others in the room. \"If security is happy with it, is this still what you want?\" If the answer is no, then security was never the problem. If it's a hard rule and we can't meet it, I say so. It's better to stop now than after a month of work.",
          basis: "sample",
          s: "psc_sec dg_sa"
        },
        {
          id: "sq-w3",
          imp: "more",
          q: "\"We tried something like this two years ago. It was a disaster.\"",
          a: "\"I'd like to hear about that. What happened?\" And then I'm quiet, because this is the most useful thing they'll tell me all day. I listen for three things. What did they try to do? Where did it stop? And who still remembers it? Say the tool worked, but nobody used it after the first month, because it was one more place to log in. Then I don't say, \"We're different.\" Everyone says that. I say, \"So the tool wasn't the problem. It was one more thing in a full day. If we did this, it would have to live inside the program that they already have open. And we'd know after two weeks if they use it. Would that have helped back then?\" Then I use their story for the plan. The first test measures use, not features. And I ask who was hurt the most by it, because I'd like to talk to that person early. If they agree with the plan, it can go. If they don't, they'll tell me why it won't, and I'd rather know that on the first day.",
          basis: "sample",
          s: "dg_sa gl_obj"
        },
        {
          id: "sq-w4",
          imp: "more",
          q: "The customer's engineer says: \"We could build this ourselves in a month.\"",
          a: "\"You probably could build the first version. I'd like to know what your version would do.\" I mean that seriously. If they describe something small, they may be right, and I say so. Then I ask about the second month. \"Who looks after it when the source changes? Who answers when it's wrong on a Sunday? What does your team not build in that month?\" I ask these as questions, because an engineer will find the answers without my help. I also don't make them the enemy. They'll have to live with whatever gets chosen, and a good engineer on their side is worth more to me than a quick yes from their manager. So I offer something to look at. \"Take a key and the documentation, and try to break it this week. Write down what you'd do better.\" If their list has one hard thing on it that we've already solved, that's my best argument, and they found it themselves. If the list is empty and their case is simple, then they should build it. I'd stay in touch. In six months the case may be different.",
          basis: "sample",
          s: "gl_obj dg_sa"
        },
        {
          id: "sq-w5",
          imp: "more",
          q: "The pilot passed two of its three tests, and just missed the third. What do you tell the customer?",
          a: "Exactly that, and first. \"Two of the three tests passed. The third one didn't. We said that nine reports out of ten would be ready by 6:30, and it was eight.\" I tell my contact the day before the meeting, so that nobody is surprised in front of their boss. Then I bring the reason, not an excuse. \"On both late days, the file from your warehouse came after six. Here are the times.\" Now there's a real choice. If the file is the cause, we can say what happens when it's on time, and test that for one more week. If the cause is ours, I say so, with what we'd change and by when. What I don't do is change the test afterwards. \"Eight is nearly nine\" sounds small, but then they stop trusting the two that passed. And I ask the person who decides, \"With this result, what would you need to say yes?\" Sometimes eight is fine for them. That's their decision, and they should make it with the true number in front of them.",
          basis: "sample",
          s: "backblaze gl_pov"
        },
        {
          id: "sq-w6",
          imp: "more",
          q: "In front of everybody, the customer's engineer says that you are wrong.",
          a: "\"You may be right. Tell me what you're seeing.\" That's the whole first answer. I'm there to get it right, not to win. If they are right, I say it in the same room. \"Yes, you're right, and I had that wrong. Thank you.\" It costs me five seconds. People then believe the other things I say, because they've seen that I'd admit it. If I think that they're wrong, I ask how we could check it now. \"Let's look at the setting together\", or \"Can we run it once?\" The screen decides, not the louder voice. If we can't check it in a minute, I park it. \"I'll test it today and write to you both by five, whatever comes out.\" Then I go on, because there are four other people in the room. Afterwards I'd look for that engineer. Someone who catches mistakes in public knows the system well and cares about it. I'd ask what else they'd test. In most deals, that's the person who tells the others later whether it's any good.",
          basis: "sample",
          s: "dg_sa scorecard"
        },
        {
          id: "sq-w7",
          imp: "less",
          q: "The customer asks for a third extension of the pilot.",
          a: "\"I'd like to understand what we'd learn in those two weeks. Which question is still open?\" The first extension usually has a reason. The third one is often a sign that nobody wants to say no, or that nobody is allowed to say yes. So I ask about that, kindly. \"If it were only up to you, what would you do?\" If they'd say yes, then somebody else is missing, and I ask for a call with that person. If they'd say no, I'd like to hear it now, and I thank them for it. If there is a real open question, we write it down, with a test and a date, and I agree to exactly that. If there isn't one, I say it in the open. \"You've seen it for seven weeks. More of the same won't tell you anything new. Let's take 30 minutes with everyone on Thursday, and decide one way or the other.\" I'd agree on this with the account executive first, because it can end the deal. But a pilot without an end costs both sides, and mostly the people who do the work.",
          basis: "sample",
          s: "kore1 gl_pov"
        },
        {
          id: "sq-w8",
          imp: "more",
          q: "The AI gives a wrong answer in front of the customer's boss.",
          a: "\"That answer is wrong. Good that we see it here.\" I say it before they do. If I go on as if nothing had happened, they'll wonder what else I'm hiding. Then I show where it came from. \"It took the price from the 2024 list. Here's the page that it used.\" That's why I always show the source next to the answer. Now I use it. \"This will happen again. So the question isn't whether it makes mistakes. It's how often, which kind, and what catches them.\" Then I say what we do about it. We have a set of real questions with known answers, and we know the number before anything goes live. This price came from an old document, and that's the fault. I'd change it so that prices come only from your current price table. And a person looks at anything above a certain amount. Then I ask the boss, \"For which of your questions would one mistake in fifty be fine, and for which would it not?\" That's a better talk than the one I had planned. After the meeting I add this question to the set, and I tell them so.",
          basis: "sample",
          s: "evals"
        },
        {
          id: "sq-w9",
          imp: "less",
          q: "Ten minutes into the call, the person who decides has to leave.",
          a: "\"Before you go, may I ask you one thing? What do you need to see from this to say yes?\" It takes them twenty seconds, and it's the best thing I can get out of the hour. If they've already gone, I ask the others. \"What will they ask you about this tonight?\" Then I change the plan. The next half hour is for the people who stayed, so I go deeper into their daily work, and I save the result for the person who left. At the end I offer to make it easy. \"I'll send you one page: the problem in your words, what we showed, the two open questions, and what we suggest. Would you check it before I send it to them?\" That way my contact owns it. And I ask for fifteen minutes with the person who decides, on a fixed day, only for their question. What I wouldn't do is run the full demo to the end as planned, as if nothing had changed. A good plan is for the people who are in the room.",
          basis: "sample",
          s: "quota"
        },
        {
          id: "sq-w10",
          imp: "less",
          q: "Your own engineers say that the feature your customer needs will take six months.",
          a: "First I find out if the customer needs the feature or the result. I go back and ask, \"What would you do with it on the first day?\" Quite often there's another way today. It may be uglier, but it works. If there is, I show it, and I say that it's a way around. If there isn't, I tell them the truth, within a day. \"It isn't there today, and I can't give you a date. I'll ask our product team what I may tell you in writing. Here's what you can do until then, and here's what you can't.\" Inside my company, I make the case with facts and not with volume. \"Three customers asked for this in the last quarter. This is what each one tried to do, and this is what they do instead.\" That helps the product team more than \"It's urgent.\" Then I accept their answer, because they see all the requests and I see mine. What I never do is tell the customer that it's \"on the roadmap\", when all I know is that somebody has written it down. They plan their year around that sentence.",
          basis: "sample",
          s: "backblaze tally"
        },
        {
          id: "sq-w11",
          imp: "more",
          q: "\"We heard that you lost customer data last summer. Is that true?\" You have never heard of it.",
          a: "\"I haven't heard of that, so I can't tell you yes or no right now. And I won't guess about something like this. What exactly did you hear, and where?\" I write it down word for word, so that they can see it. Then I say what I'll do. \"I'll pass this to our security team as soon as we hang up. By noon tomorrow you'll hear from me, even if I can only say who is checking it and when you'll have it in writing.\" I don't say, \"That can't be true.\" If it is true, I've just told a customer something false. If it isn't, it still sounds like a reflex. Then I ask about the worry behind it. \"Whatever the answer is, what would you need to see from us?\" Usually it's how we'd find out, how fast we'd tell them, and what we'd change. Then I go on, since there are others in the room. After the call, security comes first, because a customer's remark can be the first sign of a real problem. My account executive gets the same message, since other customers may ask as well. What we may write is for security and our lawyers to decide, so I don't write my own version. The answer then goes to everybody who heard the question.",
          basis: "sample",
          s: "kore1 psc_sec"
        },
        {
          id: "sq-w12",
          imp: "more",
          q: "The customer's lawyer joins and asks: \"Who can read what our people type into your AI assistant?\"",
          a: "\"I'll say what is in the contract, and what I still have to check.\" Then I go through the people. \"On your side: the person who typed it, and [your administrators, if you give them that right]. On our side: [who, such as two people in support], [when, such as only after you open a ticket], and [if each look is written down]. Our engineers [can or can't] see it when they repair something. Then the company whose model we use. It runs the model in [country], keeps the text for [time], and [can or can't] have a person look at it if it suspects misuse. Our contract with it says [what it says about training]. The last group is other companies that store data for us. You'll get the list today.\" Each blank needs a page that I've read. For the rest I say: \"I don't know that yet. You'll have it by Thursday.\" Then I ask back: \"Is there anything that must never go in there, such as health data or names of clients?\" If there is, a rule that people forget isn't enough. We look for a filter: on your side, before the text is sent, or on our servers, before it goes to the model company. After the call I send the draft of the data agreement, too.",
          basis: "frame",
          own: "Fill the blanks for one product that you know. Its security page, its list of subprocessors (the other companies that handle the data) and the model company's page on data use answer most of them. Never use the word \"secure\" as an answer.",
          s: "kore1 psc_sec"
        }
      ]
    }
  ];
})();

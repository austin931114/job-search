// Rounds and customers interview guide, part 5: the customer, the evidence and getting ready.
(function () {
  var G = window.INTERVIEW.support;
  G.topics = (G.topics || []).concat([
    { id: "u-first", group: "customer", imp: "more", title: "The first reply", terms: ["first-meaningful-response", "time-to-resolution", "workaround", "repro-steps"],
      what: "A first reply does three jobs. It shows that you understood, it moves the problem forward, and it says when they'll hear from you. \"We've received your request\" does none of them. One support manager counts the time to the first reply that means something, not to the first reply. [[j_initial]] GitLab's engineers start every ticket by restating the problem. [[j_glresp]]",
      breaks: [
        "One question per email. Each round costs the customer hours.",
        "You ask for something they already sent.",
        "Several questions in one paragraph. People answer the first and miss the rest. [[j_structure]]",
        "A list of links instead of an answer."
      ],
      checks: [
        "Say the problem back in one sentence, with what it stops them from doing.",
        "Put the most important thing first. [[j_content]]",
        "Give them something to do now, together with the news. [[j_content]]",
        "Number the questions, and say where to find each answer. Ask only for what you'll use.",
        "End with a time and a time zone."
      ],
      q: "A customer writes only: \"It doesn't work.\" What do you write back?",
      a: "Hi [name], thanks for writing. I'd like to get you working again today, and I need three short answers to know where to look. One: what were you trying to do, and what did you see instead? A screenshot of the message is perfect. Two: when did you last try, and in which time zone? Three: does it happen every time, and do your colleagues see it too? While you look, I'm checking whether there's a problem on our side, and what your account did in the last hour. If this stops your whole team from working, please say so in your reply, and I'll treat it that way. I'll write again by [time and time zone], even if I don't have the full answer by then.",
      next: [
        { q: "The customer answers only one of your three questions. And now?", a: "\"I thank them, use what I have, and ask for the most important missing one. Only that one.\"" },
        { q: "What if you know the answer already?", a: "\"Then I give it, and ask for nothing.\"" }
      ],
      deep: [
        "What counts as a meaningful first reply for a hard case: steps to try, a request for specific information, or the offer of a screen share. [[j_initial]]",
        "It's hard to measure. One team read a random 20% of its tickets every month to do it. [[j_initial]]",
        "Two numbers matter to the customer: when somebody understood, and when it worked again. The first reply only starts the first clock."
      ],
      basis: "know" },

    { id: "u-angry", group: "customer", imp: "more", title: "The angry customer", terms: ["csat", "workaround", "known-issue", "blast-radius"],
      what: "6 of the 15 accounts had a question or a role play about handling a customer, and two asked about an upset one directly. [[c_ms2 c_git]] So do two of the short reports about Microsoft in Taiwan. [[c_mstw]] Elastic's support director names it too: being able to calm a heated situation and talk it through is key. [[i_sager]] The skill is to take the problem seriously and not take the anger personally.",
      breaks: [
        "\"Please calm down.\"",
        "\"I understand your frustration\", and then nothing that proves it.",
        "Five sentences of explanation before the first step.",
        "A promise you can't keep, just to end the moment.",
        "You argue about who's right."
      ],
      checks: [
        "Let them finish. Write down the facts inside the anger.",
        "Name the damage, not the feeling: \"Your shop can't take orders, and it's Friday evening.\"",
        "Own what's yours in one sentence.",
        "Say what happens now, who does it, and when you'll be back. Then be back at that minute.",
        "Anger is fine. Abuse isn't. Say once where the line is, then bring in your manager.",
        "Watch the quiet ones too. An unhappy, polite customer can still leave. Tell the person who looks after the account what happened. [[j_quiet]]"
      ],
      q: "A customer is shouting at you on the phone. What do you do?",
      a: "I let them finish, and I take notes, because there are usually facts inside the anger. I don't tell them to calm down. When there's a gap, I say back what I heard, with the damage in it: \"Your shop hasn't taken an order since six, and this is the second time this month.\" That's often the moment when the voice changes, because somebody finally understood. If part of it is our fault, I say so in one sentence, without a story around it. Then I give a next step they can hold me to: \"I'm staying on this. In twenty minutes I'll call you with what I know.\" And I call after twenty minutes, even if I know nothing new. If they're angry, that's fine. If they insult me, I say once that I want to help and can't do it like this. If it goes on, I bring in my manager.",
      next: [
        { q: "\"Do you even know what you're doing?\"", a: "\"I know this part well, and for the database I'm getting a colleague. Here's what I've found so far.\" Facts, not feelings." },
        { q: "What if the customer is wrong?", a: "\"The fact may be wrong. The damage is still real. I deal with the damage first, and correct the fact after that.\"" },
        { q: "A VIP or an executive calls in a panic: \"Everything is down!\"", a: "Calm them and move the fix in the same minute: \"I'm on it. What can't you do right now?\" Often everything is one thing, such as email on one laptop. Fix or work around that first, and give them a time. To visit an executive, you might book the slot through their assistant, so that you don't break into a meeting. That was the answer one candidate reported from a 2024 desktop support interview. [[r_qit]]" },
        { q: "Is the customer always right? Do you put the customer or the product first?", a: "\"About what hurts, yes. About the cause, not always.\" Take the damage as true, test the cause like any other idea, and show the evidence. When the request would break a rule or a safety check, say no to the request and yes to the need: what's the nearest safe thing you can do today? A Microsoft question in 2024 asked whether you'd put the customer or the product first. [[r_qtsec]]" }
      ],
      deep: [
        "What to pass on about an unhappy customer: what the original problem was, whether it's technical, since when they've been annoyed, and why it's still open. The account's owner takes the relationship, you keep the technical part. [[j_quiet]]",
        "Support managers look for calm. Slowing down on purpose is part of it: speak slower, do one thing at a time. [[i_calm]]",
        "After the call, write five lines: what happened, the damage, what you promised, by when, who else needs to know."
      ],
      basis: "know" },

    { id: "u-hand", group: "customer", imp: "less", title: "Handing over without losing the customer",
      what: "What goes into the note for the next engineer is in the guide Incidents on this site. This is the other half: the customer. A handover can be silent, with an introduction in the ticket, or in a short call for all three of you. The harder the case, the warmer the handover. [[j_handoff]]",
      breaks: [
        "Nobody tells the customer, because each side thinks that the other did.",
        "The customer has to tell the whole story again.",
        "You pass it on and forget it. The other team is busy, and a week goes by.",
        "You escalate because the customer is loud, not because the case needs it."
      ],
      checks: [
        "Read the ticket's whole history first. [[j_checklist]] Then look for a known issue.",
        "Set a limit before you start: \"If I know nothing new in 30 minutes, I ask.\" For an outage, ask at once.",
        "Tell the customer who's on it now, what they know already, and who writes next.",
        "Set yourself a reminder. While a bug waits for an engineer, the customer still hears from you, at least once a week. [[j_updates]]"
      ],
      q: "The product team has had your case for five days. The customer writes: \"Any news?\" What do you do?",
      a: "First I find out what's true, before I write anything. I ask the product team one clear question: is somebody working on it, and when will you look at it next? If nobody answers within the hour, I call, or I ask their lead. Then I answer the customer the same day, even if the news is thin: \"There's no fix yet. Our engineers reproduced the error on Tuesday, so we know that it's real and that it's on our side. I don't have a date yet that I can promise. I'll write again on Thursday by noon. Until then, the export by hand still works. Is that still good enough for you?\" That last question matters, because the damage may have grown since we talked. If it has, I take the new numbers to the product team, and that can change the order. What I don't write is \"we're still looking into it\" for the third time.",
      next: [
        { q: "The other team doesn't answer. What now?", a: "\"I ask again with a time. Then I ask their lead. And I tell the customer the truth: who I'm waiting for, and when I'll write next.\"" },
        { q: "Why didn't you solve it yourself?", a: "\"I got as far as this. The next step needs access that I don't have.\"" },
        { q: "How do you speak up for a customer inside the company?", a: "With evidence that adds up: how many customers, what it costs them, and a link to each ticket. Bring it to the team that decides, in the form they use, such as an issue with a clear title. Then tell the customer what you did, without promising the result. Snowflake asked about customer advocacy in a 2025 support loop. [[r_qtsed]]" }
      ],
      deep: [
        "Three kinds of handover to a new contact: none, a cool one with an introduction in the ticket, and a warm one with a short call. The warm one takes the most time and keeps the most trust. [[j_handoff]]",
        "Read your note as if you'd been woken up by it. Which question would you ask back? Answer it in the note."
      ],
      basis: "know" },

    { id: "u-unsure", group: "customer", imp: "more", title: "When you don't know yet",
      why: "More important since 2026-12-23. Atlassian and Microsoft questions from 2024 to 2026 ask what you do with a problem, a question or a product that you don't know. [[r_qtsea r_qtsec]]",
      what: "\"I don't know\" is fine. \"I don't know\" and nothing else isn't. Add what you do know, what you'll do next, and when they'll hear from you. The same three parts work in the interview when a question is too hard.",
      breaks: [
        "You guess, and the customer builds on it.",
        "You go quiet until you have the full answer.",
        "\"We're looking into it\", for the third day."
      ],
      checks: [
        "Split it: what's certain, what's likely, what's open.",
        "Give a time for the next message, not for the solution.",
        "Write at that time, even with no news. One support manager's rule: at most two days between updates, and in an outage at least once a day. [[j_updates]] For people who can't work right now, Atlassian says never more than an hour. [[j_atlcomm]] PostHog also writes when there's nothing to report. [[j_ph]]"
      ],
      q: "The customer asks why it happened, and you don't know yet. What do you write?",
      a: "Hi [name], your exports have been running again since 10:40. I don't know yet why they stopped, and I don't want to guess. Here's what's certain: they stopped at 08:15, for your account only. The number of rows is the same as before, so I see no sign of missing data. What's likely: it's connected to the change you made to the schedule at 08:10, because that's the only thing that changed. What's open: why that change would stop all exports and not just one. I've asked the team that owns this part, with the exact times. You'll hear from me by 16:00 your time today, with the cause or with where we are. You don't need to do anything until then. If an export fails again before that, please send me its name and the time.",
      next: [
        { q: "\"So you don't know?\"", a: "\"Not yet. I know A and B for certain. By four o'clock I'll know whether it's C.\"" },
        { q: "\"Can you at least give me a guess?\"", a: "\"My best guess is C, and I'd call it a guess. Please don't change anything because of it yet.\"" },
        { q: "A customer calls in five minutes about a product you've never used. What do you do?", a: "Use the five minutes for three things: read the ticket and its history, open the product's overview page for its main parts, and search for the error text. On the call, say it plainly: \"I'm new to this part, so I'll ask a few questions, and bring in a colleague if we need one.\" Then use the method: what's broken, since when, what changed. Microsoft asked this in a 2024 problem-solving round. [[r_qtsec]]" },
        { q: "Where do you start on an issue you know nothing about?", a: "With what the user sees, not with the product's insides: the exact error, the steps, the time. Then look for the same error in the known issues and the docs, and find out who owns that part. Tell the customer what you know, what you're checking, and when you'll be back." }
      ],
      deep: [
        "Even \"we're still working on it\" is an update, as long as it comes when you said it would. [[j_ph]]",
        "If you're waiting for the customer, it's still your ticket. Send a friendly reminder. Your request isn't at the top of their list. [[j_updates]]"
      ],
      basis: "know" },

    { id: "u-wrong", group: "customer", imp: "less", title: "When you gave a wrong answer",
      what: "Tell them as soon as you know. Don't make it smaller, don't explain it away, and don't wait to see if they notice. Get the facts right first, and come with a plan. [[j_wrong]]",
      breaks: [
        "You correct it quietly, further down in the next message.",
        "You talk about yourself: how sorry, how busy, how it could happen.",
        "The second answer is a guess too."
      ],
      checks: [
        "Check the new answer with someone who knows.",
        "First sentence: what was wrong. Second: what's right. Third: what to undo.",
        "Ask what they already did with the wrong answer.",
        "Then fix what misled you: the note, the page, the template."
      ],
      q: "Yesterday you told a customer to change a setting. It made things worse. What now?",
      a: "I tell them right away, before they find out by themselves. But first I spend a few minutes making sure that the second answer is right, and I ask a colleague to look at it. Then I call, or write if that's faster for them: \"The setting I gave you yesterday was wrong for your version. Please set it back to 30. That undoes it. Here's the step that does what you wanted, and I've tested it on your version.\" One sorry is enough. Then I ask what happened since yesterday because of it, and I help to clean that up. I stay with them until it works. Afterwards I look at why I got it wrong. If an old note misled me, I correct the note, because the next colleague would make the same mistake tomorrow.",
      next: [
        { q: "\"So I lost a day because of you.\"", a: "\"Part of one, yes, and I'm sorry. Let me do the cleanup with you now, so it doesn't cost you another hour.\"" }
      ],
      deep: [
        "Four ways to make it worse: make it smaller, explain it away, put it off, or hope that they don't notice. [[j_wrong]]",
        "If you aren't sure of the facts this time, find someone who is before you call. A second wrong answer costs more than ten minutes. [[j_wrong]]",
        "In an interview, tell a real one. \"I can't think of a mistake\" is the weakest answer there is."
      ],
      basis: "know" },

    { id: "u-idea", group: "customer", imp: "less", title: "The customer insists on their own idea",
      what: "They're sure that they know the cause, and you're not. Take the idea seriously, because they know their system better than you do. Then judge it like any other idea. If it doesn't make sense, say so kindly and offer something else. [[j_assume]]",
      breaks: [
        "You follow them for two days to keep the peace.",
        "You say \"it's not our side\" with nothing to show for it."
      ],
      checks: [
        "Ask what made them think of it. There may be a fact in it that you don't have.",
        "Find the one test that would prove them right, and offer to run it.",
        "Show the result, not your opinion.",
        "Leave a door open for them: \"It looked like that to me too at first.\""
      ],
      q: "The customer is certain that your database is the problem. You don't think so. What do you say?",
      a: "I'd take it as an idea to test. \"You may be right, so let's check that first. What made you think of the database?\" Perhaps they saw something I haven't. Then I name the test that would settle it: \"If the database is slow, these queries should take longer than yesterday. Give me ten minutes.\" Then I show what I found, with the numbers: \"Here are yesterday's times and today's. They're the same, about 20 milliseconds. But the calls to your address service went from 100 to 900. That's where the time goes.\" I don't say \"it's not us\", because that ends the conversation. I say where the evidence points, and what we can do next. And if the test proves them right, I say that just as clearly, and I thank them. They've saved us an hour.",
      next: [
        { q: "\"A friend of mine had exactly this, and it was the database.\"", a: "\"That's worth ten minutes. If it's the same, we'd see slow queries at 14:02. Let's look at that minute.\"" },
        { q: "\"Just restart it.\"", a: "\"It may help, but it cuts off everybody who's connected. Give me two minutes to save what's running now. Then we decide.\"" }
      ],
      deep: [
        "Strong engineers sometimes give in too fast, because they know how much they don't know. [[j_assume]] Judge the idea, not how sure it sounds.",
        "Asked to do something that makes no sense, say what it would cost and what you'd do instead. Then let them choose, unless it does harm."
      ],
      basis: "know" },

    { id: "u-call", group: "customer", imp: "less", title: "The live call or screen share",
      what: "A call needs a goal: what has to be true when it ends? Agree on the problem, agree on the plan, take notes, agree on the next steps, and send them right after the call. [[j_live]] GitLab's engineers move from writing to a call when things are unclear or the customer is upset. [[j_glresp]]",
      breaks: [
        "You join without having read the ticket.",
        "You solve a different problem from the one they have now.",
        "The person who can change the setting isn't there. Say in advance who you need. [[j_live]]",
        "The call ends with \"we'll look into it\"."
      ],
      checks: [
        "Before: read the ticket, look for similar ones, send them the plan.",
        "Start: \"I understand that X happens when you do Y. Is that still the problem?\"",
        "During: say what you're looking at. Ask before you change anything, and note every change.",
        "After: a message within the hour. What we found, what we changed, who does what by when."
      ],
      q: "When do you stop writing and suggest a call?",
      a: "I suggest a call when writing has become the slow way. For me that means three things. We've gone back and forth twice, and I still don't have a clear picture. Or the customer is upset, because a voice does more than a paragraph. Or I need to see it happen, step by step, on their screen. I don't suggest one just because I'm out of ideas, since then we'd both sit there without a plan. So I say what the call is for: \"In 20 minutes I'd like to watch the import fail once, and look at two settings. Could someone join who may change them?\" At the end I read the next steps out loud, and I write them in the ticket right after. The colleague who takes over at night wasn't on the call.",
      next: [
        { q: "The call has lasted an hour without a result. What now?", a: "\"Here's what we know. I'd like to stop here, test two things on my side, and call you at three.\"" },
        { q: "The customer has five colleagues on the call. How do you run it?", a: "\"I ask who decides and who types. Then I say the plan in three steps, so everyone can follow.\"" }
      ],
      deep: [
        "Before the call, look for other tickets from the same customer and for the same error from others, and find out which expert you could reach. [[j_live]]",
        "If the real problem turns out to be a different one, say so, and make a new plan together before you touch anything. [[j_live]]",
        "Ask for the smallest view that shows the problem. A whole shared desktop can show things that you shouldn't see.",
        "Learn which way in is allowed at that company, because it differs. AWS Support doesn't log in to customers' systems, and its screen sharing is view-only. [[j_awsfaq]] At Okta, a customer can give support read-only admin access for 24 hours. [[d_ok_sup]] At Databricks, an admin can open the workspace for up to 48 hours, and every login is logged. [[d_dbx_acc]]"
      ],
      basis: "know" },

    { id: "u-queue", group: "customer", imp: "more", title: "Several tickets at once",
      why: "More important since 2026-12-23. Prioritizing is asked in reports from Microsoft, Atlassian, Salesforce, ServiceNow, MongoDB and IT panels, ServiceNow gives it a discussion of its own, and 14 of 32 saved postings ask for it. [[r_qtsea r_qtam r_depth]]",
      what: "Sort by damage first, then by the promise you've made, then by age. Loud isn't the same as urgent. Teams set targets: PostHog aims for a first reply in 8 hours for its largest customers and 72 for the smallest. [[j_ph]] GitLab aims to answer at least 95% of priority tickets in time. [[j_glresp]]",
      breaks: [
        "You start with the easiest, because it feels good.",
        "You start with the loudest.",
        "You work on one for three hours, and nobody else hears from you."
      ],
      checks: [
        "Three questions for each: can they still work, how many people, is there a way around it?",
        "Send the others a short message with a time before you go deep.",
        "Look for the same error in several tickets. Then it's one problem.",
        "Say it early when you can't keep a target. A colleague can take one."
      ],
      q: "Three tickets arrive at once. How do you decide where to start?",
      a: "I ask the same three questions about each. Can they still work? How many people are affected? Is there a way around it? A shop that can't take payments comes before a report that looks wrong, even if the report's owner writes in capital letters. If two are equally bad, I take the one whose deadline is closer. Before I go deep into the first, I send the other two a short message: I've read it, this is what I think, and you'll hear from me by eleven. That takes four minutes, and it saves two more emails. I also check whether the three are the same problem. If they are, it's one incident, and I say so to my team at once. And if I see that I can't do all three in time, I ask a colleague now, not five minutes before the deadline.",
      next: [
        { q: "\"They're all urgent.\"", a: "\"Then I compare the damage. Who can't work at all right now?\"" },
        { q: "You promised an update at ten, and you're in an outage call.", a: "\"I ask a colleague to send two sentences for me. The promise counts, not who types.\"" },
        { q: "How do you handle the pressure?", a: "Say what you do, not how you feel: \"I write the list, decide the order out loud, and tell each person when they'll hear from me. Then I work on one thing at a time.\" Add one real day when that worked, and one thing you stopped doing, such as reading every new message the moment it comes in." },
        { q: "Here are six tickets. Rank them out loud.", a: "Read all six first. Then sort by damage: an outage or a security report first, then whoever can't work, then deadlines, then questions and feature requests. Say what each one hears from you while it waits. ServiceNow has run a separate prioritization discussion with priority 1 and priority 2 cases. [[r_qtsea]]" }
      ],
      deep: [
        "PostHog's targets, first and next replies alike: 8, 24, 48 or 72 hours, by plan, on weekdays. [[j_ph]]",
        "An engineer in AWS support writes that many of their customers pick the shortest response time because of their own deadline, not because something is down. [[j_eason]] Ask for the effect, then agree on the level.",
        "Note for each open ticket what it waits for: me, the customer, or another team. The first group is your work list. [[j_updates]]"
      ],
      basis: "know" },

    { id: "t-count", group: "tools", imp: "less", title: "Counting things in a log",
      what: "Two accounts outside the 15 describe tasks like this. One person had met it three times in six months. [[c_beops]] At Amazon, another worked on a log file in one round and on other text files in a second. [[c_amz]] You need four small tools: `grep` finds lines, `awk` picks a column, `sort` puts equal lines together, and `uniq -c` counts them.",
      ex: { label: "A web server log, and three questions to it",
        code: "203.0.113.7 - - [22/Dec/2026:14:03:11 +0000] \"GET /cart HTTP/1.1\" 502 157\n\n# How many of each status code?\nawk '{print $9}' access.log | sort | uniq -c | sort -rn\n\n# Which addresses got the most 502s?\nawk '$9 == 502 {print $1}' access.log | sort | uniq -c | sort -rn | head -5\n\n# Since when? The number of 502s per minute\nawk '$9 == 502 {print substr($4, 2, 17)}' access.log | uniq -c",
        note: "In this format, column 9 is the status code. Count the columns in one line before you trust that." },
      breaks: [
        "`uniq -c` without `sort` before it. It only counts equal lines that stand next to each other.",
        "`grep 502` also finds a page of 502 bytes, or a path with 502 in it.",
        "You count in one file, and yesterday's part is in `access.log.1`."
      ],
      checks: [
        "Look at one line first. Count its columns out loud.",
        "Build it step by step, and add `| head` until it looks right.",
        "Check the sum: do all the counts together make the number of lines?",
        "Answer in words at the end: \"312 errors, all since 14:02, nearly all from one address.\""
      ],
      cmds: [
        { c: "wc -l access.log", m: "How many lines there are. Compare your counts with this." },
        { c: "grep -c ' 502 ' access.log", m: "A quick count. The spaces help, but `awk` on the right column is safer." },
        { c: "zgrep -h ' 502 ' access.log.*.gz", m: "The same in older, compressed files." }
      ],
      q: "How many requests failed today, and what do they have in common?",
      a: "First one line, to see which column holds the status. In this log it's the ninth. Then I count by status code: `awk` for column nine, `sort`, `uniq -c`, `sort -rn`. Say that I see 312 times 502, and before today there were two or three a day. Now I look for what those lines share, one column at a time. By address: spread over many, so it isn't one customer. By path: nearly all are `/cart`. By minute: they start at 14:02, and there's none before that. So my answer is: 312 failed requests, all on the cart page, since 14:02, for everyone. That's already most of a diagnosis, because my next question is what changed at 14:02. I'd check the sum of all codes against `wc -l`, so I know that I haven't missed lines in another format.",
      next: [
        { q: "Only between 14:00 and 14:15, please.", a: "`awk '$4 >= \"[22/Dec/2026:14:00\" && $4 < \"[22/Dec/2026:14:15\"' access.log`. It compares text, so it only works within one day." },
        { q: "Can you do it without sorting the whole file?", a: "`awk '{n[$9]++} END {for (s in n) print n[s], s}' access.log`. It counts while it reads." }
      ],
      deep: [
        "For JSON logs, use `jq`: `jq -r .status app.json | sort | uniq -c` counts, and `jq -c 'select(.ms > 1000)' app.json` shows the slow ones.",
        "Look for the first error, not the most frequent one. The frequent ones are often its fallout.",
        "A count needs something to compare it with: the same hour yesterday, or the share of all requests."
      ],
      basis: "know" },

    { id: "t-proof", group: "tools", imp: "less", title: "Proof that someone else can read",
      what: "Support runs on evidence that travels: from the customer to you, and from you to an engineer. Three kinds cover most cases. A `curl` command shows what the server answers. A HAR file is the browser's recording of every request on a page. A request ID points to one line in a log.",
      table: { head: ["Ask for", "When", "Careful"],
        rows: [
          ["One failed request: address, time with zone, ID", "Always", "Ask for the whole error text, not a summary"],
          ["The output of one command", "It fails outside a browser too", "Send the exact command, tested by you"],
          ["A HAR file", "It fails only in a browser, or only for some users", "It can hold cookies and tokens. Explain how to remove them, and delete the file afterwards"],
          ["Two timestamps: last good, first bad", "\"It used to work\"", "Dates without a zone mislead you by hours"]
        ] },
      breaks: [
        "\"Please send the logs.\" Which ones, from when, and how?",
        "A screenshot of text. Nobody can search it.",
        "A token or a password in a ticket. Tell them at once, and ask them to replace it."
      ],
      checks: [
        "For each thing you ask for, know what you'll look for in it.",
        "Give the exact steps: where to click, what to copy.",
        "Send the engineer one line that repeats the problem. It's worth more than ten pages."
      ],
      cmds: [
        { c: "curl -sv -o /dev/null https://api.example.com/orders", m: "The conversation with the server, without the page: the connection, what was sent and what came back." },
        { c: "jq -r '.log.entries[] | select(.response.status >= 400 or .response.status == 0) | [.startedDateTime, .response.status, .request.url] | @tsv' page.har", m: "Every failed request in a HAR file, with its time. Status 0 means that no answer came." },
        { c: "jq -r '.log.entries | sort_by(-.time)[:5][] | [(.time | floor), .request.url] | @tsv' page.har", m: "The five slowest requests in a HAR file, in milliseconds." }
      ],
      q: "What do you ask a customer to send you, and why?",
      a: "As little as I can, and exactly what I'll use. Nearly always I want one failed request: the address, the time with its zone, the full error text, and the request ID if there is one. That ID takes me straight to one line in the logs. If I'm not sure that it's on our side, I send one command and ask for its output. If it only fails in the browser, I ask for a HAR file, and I say why: it shows every request the page made, in order. I also warn them that it can contain login tokens, and tell them how to take those out. What I don't write is \"please send all logs\". It costs them an hour, it may contain private data, and I wouldn't know what to look for. Each thing I ask for has a question behind it, and I tell them the question.",
      next: [
        { q: "The customer doesn't want to send a HAR file. What now?", a: "\"That's fine. Open the Network tab, click the red line, and send me its address, the status and the response text.\"" },
        { q: "You have 200 lines of log. What do you send the engineer?", a: "\"The three lines that matter, with the ID and the time, and where the rest is stored.\"" }
      ],
      deep: [
        "Chrome leaves cookies and authorization headers out of an exported HAR file by default since version 130. [[d_ch130]] Bodies can still hold private data.",
        "Why teams are strict: in 2023, someone read files that customers had uploaded to Okta's support system. Some were HAR files with session tokens, and the tokens were used to take over sessions. [[d_okhar]]",
        "Write times as `14:03 UTC`, not \"around two\". Most time zone confusion starts in the first message."
      ],
      basis: "know" },

    { id: "g-labs", group: "ready", imp: "less", title: "Free places to practice",
      why: "Less important, because no interview asks about these sites. They are tools for practicing the More important rounds: the broken system and the customer on the line. Use one or two of them, and don't study the list.",
      what: "The live rounds test what your hands and your voice do under time pressure. Reading doesn't train that. These sites do, and all of them have a free part.",
      table: { head: ["Site", "What you practice", "Good to know"],
        rows: [
          ["SadServers", "Repairing a broken Linux server", "Real machines in the browser. The free plan has a daily limit. Clues are there if you're stuck. [[p_sad]]"],
          ["Command Challenge", "Small command-line tasks", "Runs in the browser, nothing to install. [[p_cmd]]"],
          ["Linux Upskill Challenge", "A month of server tasks", "Free, 1 to 2 hours a day, starts again on the first Monday of each month. You need your own small server. [[p_upskill]]"],
          ["Bandit", "Linux basics, as a game", "For complete beginners. [[p_bandit]]"],
          ["SQL Murder Mystery", "`JOIN` and reading data for clues", "For practice, not for learning SQL from zero. [[p_sql]]"],
          ["Mess with DNS", "DNS records", "You make real records and watch the lookups arrive. [[p_dns]]"],
          ["badssl.com", "Certificate faults", "One page for each fault: expired, wrong name, missing chain. On a Mac, the built-in `curl` accepts the missing chain and Python refuses it. [[p_badssl]]"],
          ["httpbin.org", "HTTP requests with `curl`", "Ask for any status code, or a delay of up to 10 seconds, and see what comes back. [[p_httpbin]]"]
        ] },
      breaks: [
        "You read about commands and never type them.",
        "You open the solution after two minutes.",
        "You practice in silence. The round is spoken."
      ],
      checks: [
        "Set a timer, and talk while you work, as if someone were watching.",
        "Write the customer's reply after each one: what it was, what I did, how to avoid it.",
        "Order: DNS, certificates, HTTP, Linux, logs, SQL.",
        "Practice with a person, not only alone. Someone hired at Meta calls four weeks of solo study slow, and practice interviews with others the turning point. [[c_meta]]",
        "Record yourself. One person who passed AWS's loop did it more than 75 times. [[c_tamloop]]"
      ],
      q: "How have you prepared for this kind of work?",
      a: "I looked at what the day would be made of, and then I practiced that. For the technical side I repaired broken servers on a practice site, [number] so far, with a timer and talking out loud, because I noticed that I go quiet when I think. After each one I wrote the reply that a customer would get. The one that taught me the most was [which fault]: I looked at [wrong place] for ten minutes, and it was [the real cause]. Now I check that first. For your product, I [set it up, followed the first tutorial, broke it on purpose]. And for the customer side, I read how [a support team that publishes its handbook] works, and I rewrote some of my own old emails with that in mind. What I haven't practiced is [honest gap]. How do new people learn that here?",
      next: [
        { q: "What did you find hardest?", a: "A real fault from your practice, where you looked first, and what you check first now." }
      ],
      deep: [
        "Three short things to read: Google's chapter on troubleshooting, Julia Evans's debugging manifesto, and Brendan Gregg's list for the first 60 seconds on a slow server. [[p_sre p_manifesto p_gregg]]",
        "Break your own server. Install a web server on a small machine, then stop it, change its port, fill the disk, block the port. Come back the next day and repair it without your notes.",
        "The candidate who looked at the application's log too late also recommends the 60-second list. [[c_gsre]]",
        "The founder of an engineering school kept hearing the same thing from employers: the graduates lacked practice in troubleshooting. So the students got servers that were broken on purpose. [[i_school]]"
      ],
      basis: "frame" },

    { id: "g-how", group: "ready", imp: "more", title: "How people who were hired prepared",
      why: "More important since 2026-12-23, for its question: how you learn and keep up is asked in reports from Atlassian, Elastic and IT panels, and 9 of 32 saved postings ask for it. The table of how people prepared is background. [[r_qtsea r_qtam r_depth]]",
      what: "Seven people who got the job wrote down what they did. Four of them practiced their answers, and three of those did it with other people. A fifth tells you to practice out loud, in front of a mirror.",
      table: { head: ["Who", "What they did"],
        rows: [
          ["AWS technical account manager, 2025", "Wrote 22 stories and used 13. Recorded themselves more than 75 times. Practiced with family, friends and a group. [[c_tamloop]]"],
          ["Meta production engineer, 2025", "Four weeks alone brought little. Then ten paid practice interviews for about $3,000, free ones with friends, and an AI voice chat for theory. [[c_meta]]"],
          ["AWS network engineer, 2022", "Wrote 26 stories and used 16. Paid a coach for practice interviews. Went to interviews at other companies for practice. [[c_nde]]"],
          ["AWS Cloud Support Engineer, 2022", "Practiced stories in the order situation, task, action, result. The technical part went poorly, and the offer came anyway. [[c_l4]]"],
          ["AWS support, from college, 2021", "Added no new topics after the online test, and went through the list again and again. Their tips: read out loud, use a mirror, and ask yourself the questions. [[c_csa21]]"],
          ["Google support engineering, from college, 2020", "Years of Linux as a hobby, and more than 600 coding problems for all their applications together. [[c_gt20]]"],
          ["Automattic support, 2015", "Had read the public support forum and knew what people struggle with. [[c_ais]]"]
        ] },
      breaks: [
        "You add new topics until the last day.",
        "You learn other people's questions by heart. An AWS engineer who sees many candidates says that it doesn't help. [[i_eason]]",
        "You practice what you're already good at, because it feels better."
      ],
      checks: [
        "Find one person who asks you questions for half an hour, twice a week. For the customer's role, someone who knows nothing about computers is ideal.",
        "Record one answer a day. Listen once, and change one thing.",
        "Keep one list: the questions where I stopped. Start every session with it.",
        "Let an AI voice chat ask you theory questions and interrupt you. Check its facts yourself.",
        "Start with friends and free sites. You can still pay for practice later."
      ],
      q: "How do you learn something new when there isn't much time?",
      a: "I start with what I have to be able to do at the end, not with page one of a book. For [topic], that was [the concrete task]. Then I look for the smallest real thing that I can build or break, and I do it on the first day, even if I don't understand all of it yet. Every place where I get stuck goes on a list, and that list is my plan. In the evening I explain to [someone] what I learned, or I record it, because I hear the gaps as soon as I speak. One example: in [role] I had [number] days for [tool]. By [when] I could [result]. What I still couldn't do was [gap], and I told the team so. What I don't do is read for a week before I touch anything. And I learn a list by heart only if I need it while somebody is waiting.",
      next: [
        { q: "How do you know that you've understood it?", a: "\"When I can answer the second question about it, or repair it after I've broken it.\"" },
        { q: "What have you learned in the last month?", a: "One thing, what for, and what you can do with it now." },
        { q: "How do you keep up with changes in this field?", a: "Two habits that you really have, and one thing they taught you lately: the release notes of a product you use, a status page or a newsletter you read, a lab you rebuild. Then one time you used it at work. A long list of sources sounds as if nobody reads them." },
        { q: "What do you think of [a recent change in the industry]?", a: "Say what changed in one sentence, and only what you've checked. Then who it affects, what their customers would ask, and your view in one sentence. If you don't know the change, say so, and ask what they see from inside. An IT panel asked about VMware after Broadcom bought it, and Elastic asked how customer expectations are changing. [[r_qit r_qtam]]" }
      ],
      deep: [
        "Look at who's telling the story. The AWS account of 2025 is published by someone who sells interview coaching, and the person had taken that course. [[c_tamloop]] The hours of practice are real. The praise for the course is also an advertisement. The Meta story has no name on it, and that newsletter passes on stories from several people. [[c_meta]]",
        "There can be more time between rounds than you think: 22 days before that loop, and about seven weeks between the phone screen and the last rounds at Meta. [[c_tamloop c_meta]] Prepare the next round while you wait.",
        "For Linux, an AWS support engineer points to one long beginner's book in Chinese, VBird's, and guesses that working through every chapter covers 60 to 80 percent of what comes up. [[i_eason]]"
      ],
      basis: "frame" },

    { id: "g-fail", group: "ready", imp: "more", title: "Why people weren't hired", terms: ["bar-raiser", "work-sample", "star-method"],
      what: "Companies rarely say why. These are the reasons that candidates and interviewers give themselves. Two things come back: a gap in the basics, and a weak round about the person.",
      table: { head: ["What happened", "What to take from it"],
        rows: [
          ["Last round, not hired: a few Linux commands and one protocol were missing, and the director pointed at the developer profile. [[c_nx21]]", "Simple questions can come late. Have your answer to \"why support?\" ready."],
          ["Three failed interviews at Amazon, roles not named, before one for AWS's Deployment area. The network questions went on until no answer was left. [[c_dep21]]", "Learn networking one step deeper than it seems to need."],
          ["Two people at AWS: one lacked load balancers, the other server administration. [[c_l4]]", "Read the posting for basics that you've never touched at work."],
          ["Seen by a student who was hired: others knew networks and operating systems well, and were turned down after the round with HR and the manager. [[c_csa21]]", "Practice your stories as much as your commands."],
          ["A strong resume, and no idea how to see what's running on port 80. [[i_pair]]", "Type the basics until you don't have to think: `ss -ltnp`."],
          ["Looked at the application's log only at the end. [[c_gsre]]", "Read the app's own log early."],
          ["Azure Linux support at Microsoft in Europe. Both interviews went well, and it ended over the salary they named. [[c_msel]]", "Know the range for this job in this place before somebody asks."],
          ["AWS phone interviews: too thin in several answers, long or unclear answers, or a resume that promises more than the person can show. [[i_nick]]", "One weak answer isn't the end. Answer the question that was asked, and keep it short."]
        ] },
      breaks: [
        "One answer goes badly, and you think about it during the next three.",
        "You write nothing down afterwards, so the same question catches you again."
      ],
      checks: [
        "Within ten minutes after each interview, write down every question you remember, where you stopped, and what you'd say now.",
        "Study first what drew the most follow-up questions. That's the advice of someone who passed a virtual loop and got the job. [[c_dep21]]",
        "Ask the recruiter for one thing to work on. You may not get an answer. Ask anyway.",
        "Ask if another team could be a better fit. Someone in Taipei was turned down for one AWS support area and hired for another. [[j_leo]]"
      ],
      q: "If we decide against you, what will the reason be?",
      a: "Probably [one true gap], so let me say it before you have to. I've [what you've done with it], but I haven't [what's missing]. In this job it would show when [situation]. Since I applied, I've [one concrete thing, with a number], and in the first month I'd [one concrete thing]. What makes me think that it can be closed: in [role] I started without [another skill], and after [time] I [what you could do]. I'm not asking you to ignore it. I'm asking you to weigh it against [your strongest point for this job], because that one takes much longer to learn. Is there anything else you've seen today that worries you? If there is, I'd rather talk about it now than read about it in an email.",
      next: [
        { q: "What was your weakest answer today?", a: "\"The one about [topic]. Now I'd say: [two sentences].\" It shows that you learn during the conversation." },
        { q: "And if we say no?", a: "\"Then I'd ask you for one thing to work on, and when I may apply again.\"" }
      ],
      deep: [
        "The AWS interviewer looks for things that make up for a gap, such as how fast you found your way into a new role before. [[i_nick]] Have one example ready.",
        "The answer can also be \"yes, one level lower\". One of the two at AWS was asked about the lower role three weeks later, and someone hired at Meta was moved down a level after the first round. [[c_l4 c_meta]] Decide before the last round whether you'd take it.",
        "Read these as hints, not as statistics. Each one is somebody's own explanation."
      ],
      basis: "frame",
      own: "Choose a real gap that the posting mentions. A made-up one is easy to hear." },

    { id: "g-day", group: "ready", imp: "more", title: "What the day looks like",
      why: "More important since 2026-12-23. The typical day, shifts, onsite work and how you'd help the team are asked in reports from Atlassian, Zendesk, Bloomberg and IT employers, and 12 of 32 saved postings name shifts, weekends or on-call. [[r_qtsea r_qsre r_depth]]",
      what: "Knowing the job helps with \"why support?\" and with your own decision. At MongoDB, engineers take cases from a queue, and most of the skill is in reproducing the customer's problem. [[j_mdb]] At Sonar, engineers assign tickets to themselves, and most contact is in writing, not in calls. [[j_sonar]] Redgate counted about 25 calls and 100 emails a month for each person, in 2017. [[j_redgate]] A former web developer at GitLab picked one part of the product to become the expert for. [[j_gldev]]",
      breaks: [
        "You picture a help desk with a script to read from. In AWS support it's closer to consulting: you may sit in a customer's meeting, one of you and ten of them. [[i_eason]]",
        "You picture a developer job with a few tickets.",
        "You find out about night or weekend shifts after the offer."
      ],
      checks: [
        "Read the posting for shift, on-call and weekend words. Ask about the rest.",
        "Ask for numbers: tickets a day, how many still open, how many people on a shift.",
        "Ask what happens to the bugs you find, and whether you may fix them yourself."
      ],
      q: "What do you think you'd do here on a normal Tuesday?",
      a: "I'd expect most of it to be writing and testing, not talking. In the morning I'd look at what came in overnight, take over what a colleague in another time zone left for me, and answer the ones that are waiting for a word from us. Then I'd pick one hard case and try to rebuild the customer's problem on a test system, because I can't explain what I can't repeat. Somewhere in between there'd be a call with a customer who's stuck, and a question to an engineer about something I can't see from outside. In the afternoon I'd write up what I found, perhaps correct a page in the documentation, and hand over what's still open. What I can't judge from outside is the amount. How many cases does one person have open here, and how many of them are new problems?",
      next: [
        { q: "How do you feel about shifts and weekends?", a: "Decide before the interview. \"Weekends in turn are fine. Nights for months aren't.\" A clear answer is worth more than a brave one." },
        { q: "Can you work onsite, or travel?", a: "Know your answer before the call, and say it plainly, with your limit: \"Onsite three days a week is fine. Travel for a few days a month works.\" IT employers ask this early, often in the first call. [[r_qit]]" },
        { q: "How would you help your team?", a: "Name what you'd do in the first months that saves others time: write up each new case so that the next person finds it, take the cases nobody likes, pair with a new colleague. Zendesk asked this as a situational question in 2025. [[r_qtsea]]" },
        { q: "What's your working style?", a: "Two or three true habits, each with an example: how you plan the day, how you write things down, when you ask for help. Then one way it fits a support team, such as updates sent at the time you named. Bloomberg asked this together with how you explain technical ideas. [[r_qsre]]" }
      ],
      deep: [
        "At AWS support in Taipei, shifts include weekends, and open cases move on to Dublin and then Seattle. An urgent case can turn into a live call at once, with the customer's screen in front of you. [[j_leo]]",
        "Another AWS engineer says that solving cases is only part of it. Teaching customers, fixing tools and suggesting product fixes count too. [[j_eason]]",
        "New people there feel the pull of short response times, and get too little time for one case. [[j_eason]] Ask how the team protects that time."
      ],
      basis: "know" },

    { id: "g-ask", group: "ready", imp: "less", title: "Questions to ask them",
      what: "Someone in the room takes notes on this part as well. Good questions show that you've thought about the work. They also tell you whether you want it.",
      breaks: [
        "\"No, I think you've answered everything.\"",
        "A question that the job posting answers.",
        "Only questions about time off and pay. Ask those too, but ask the recruiter."
      ],
      checks: [
        "To an engineer: \"What was the last ticket that you enjoyed?\"",
        "To the manager: \"How do you see that someone is doing well after three months?\"",
        "About the work: \"What happens when the same bug brings the tenth ticket?\"",
        "About access: \"May support look into a customer's system here, or do we work with what they send?\"",
        "About the hours: \"Who's on call, how often, and what happens the day after a bad night?\"",
        "About the future: \"Where are the people now who did this job two years ago?\""
      ],
      q: "Do you have any questions for us?",
      a: "Yes, three. The first is about the work: when the same bug brings in the tenth ticket, what happens? I'd like to know how support gets heard by the people who build the product. The second is about learning: what do new people here find hardest in the first two months, and who do they ask? And the third is for you personally: what was the last case you enjoyed, and why? If there's time for one more, I'd like to know how you measure good work. Some teams count closed tickets, others look at whether the customer had to write again, and I think that changes how people behave. And before we finish: is there a part of my answers that you'd like to hear more about?",
      deep: [
        "Should you ask how you did? One AWS interviewer avoids that question, because giving candidates feedback can bring legal trouble. [[i_nick]] Two people who were hired for AWS support asked for feedback anyway, in 2017 and 2019. The one in Japan heard later that it had counted in their favor. [[c_jp17 c_csa19]] The last question in the answer above is a safe way to do it.",
        "Write down the answers right after the call. You'll need them for the next round, and for your decision.",
        "Someone who passed at AWS warns against basic questions about what the role is. By the last round you should know that. [[c_tamloop]]"
      ],
      basis: "know" }
  ]);
})();

// Rounds and customers interview guide, part 5: the customer, the evidence and getting ready.
(function () {
  var G = window.INTERVIEW.support;
  G.topics = (G.topics || []).concat([
    { id: "u-first", group: "customer", imp: "more", title: "The first reply", terms: ["first-meaningful-response", "time-to-resolution", "workaround", "repro-steps"],
      why: "More important: written exercises ask for replies like this one. GitLab's assessment has written customer scenarios, and a Datadog support candidate was asked in 2026 how they'd write a reply to a ticket. In 11 of 17 saved support engineer postings, customer calls or written updates are a core part of the job. [[r_qtsea r_qtsed r_depth]]",
      what: "A first reply does three jobs. It shows that you understood, it moves the problem forward, and it says when they'll hear from you. \"We've received your request\" does none of them. One support manager counts the time to the first reply that means something, not to the first reply. [[j_initial]] GitLab's engineers start every ticket by restating the problem. [[j_glresp]]",
      short: "I'd like to get you working again today, and I need three short answers: what you were trying to do and what you saw instead, when you last tried and in which time zone, and whether it happens every time, to your colleagues too. Meanwhile I'm checking our side and your account. If your whole team is stopped, please say so. I'll write again by [time and time zone], even without the full answer.",
      points: ["I say that I want to get them working again, and ask three numbered questions in one message.", "One: what were you trying to do, and what did you see instead?", "Two: when did you last try, and in which time zone?", "Three: does it happen every time, and do your colleagues see it too?", "I say what I'm checking meanwhile and when I'll write again, and ask them to tell me if the whole team is stopped."],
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

    { id: "u-angry", group: "customer", imp: "more", title: "The angry customer", terms: ["csat", "workaround", "known-issue", "blast-radius", "escalation"],
      why: "More important: 14 questions from 2024 to 2026 in the question bank are about an angry or unhappy customer, 11 of them from candidates, at Cloudflare, Salesforce, Datadog, New Relic and Microsoft among others. 6 of the 15 support interview accounts counted for this guide had a question or a role play about handling a customer. [[r_bank]]",
      what: "The skill is to take the problem seriously and not take the anger personally. In 2 of 15 support interview accounts, the question was directly about an upset customer. [[c_ms2 c_git]] Two short reports about Microsoft in Taiwan name such a question too. [[c_mstw]] Elastic's support director names it too: being able to calm a heated situation and talk it through is key. [[i_elastic]]",
      short: "I let them finish and take notes, because there are usually facts inside the anger. I say the damage back, such as \"Your shop hasn't taken an order since six\", and if part of it is our fault, I say so in one sentence. I name the next step and a time, and call then, even with nothing new. If they insult me, I say once where the line is, then bring in my manager.",
      points: ["I let them finish, take notes, and don't tell them to calm down.", "I say back what I heard, with the damage in it.", "If part of it is our fault, I say so in one sentence, without a story around it.", "I name the next step and a time, and I call then, even if I know nothing new.", "Anger is fine, but if they insult me, I say once where the line is, and then bring in my manager."],
      breaks: [
        "\"Please calm down.\"",
        "\"I understand your frustration\", and then nothing that proves it.",
        "Five sentences of explanation before the first step.",
        "A promise you can't keep, just to end the moment.",
        "You argue about who's right.",
        "You blame another team or a supplier.",
        "You go quiet until it is solved."
      ],
      checks: [
        "Let them finish. Write down the facts inside the anger.",
        "Name the damage, not the feeling: \"Your shop can't take orders, and it's Friday evening.\"",
        "Own what's yours in one sentence.",
        "Say what happens now, who does it, and when you'll be back. Then be back at that minute.",
        "Anger is fine. Abuse isn't. Say once where the line is, then bring in your manager.",
        "Watch the quiet ones too. An unhappy, polite customer can still leave. Tell the person who looks after the account what happened. [[j_quiet]]",
        "Practice with a friend who raises their voice. The first ten seconds are the hard part."
      ],
      q: "A customer is shouting at you on the phone. What do you do?",
      a: "I let them finish, and I take notes, because there are usually facts inside the anger. I don't tell them to calm down. When there's a gap, I say back what I heard, with the damage in it: \"Your shop hasn't taken an order since six, and this is the second time this month.\" That's often the moment when the voice changes, because somebody finally understood. If part of it is our fault, I say so in one sentence, without a story around it. Then I give a next step they can hold me to: \"I'm staying on this. In twenty minutes I'll call you with what I know.\" And I call after twenty minutes, even if I know nothing new. If they're angry, that's fine. If they insult me, I say once that I want to help and can't do it like this. If it goes on, I bring in my manager.",
      next: [
        { q: "\"Do you even know what you're doing?\"", a: "\"I know this part well, and for the database I'm getting a colleague. Here's what I've found so far.\" Facts, not feelings." },
        { q: "What if the customer is wrong?", a: "\"The fact may be wrong. The damage is still real. I deal with the damage first, and correct the fact after that.\"" },
        { q: "A VIP or an executive calls in a panic: \"Everything is down!\"", a: "Calm them and move the fix in the same minute: \"I'm on it. What can't you do right now?\" Often everything is one thing, such as email on one laptop. Fix or work around that first, and give them a time. To visit an executive, you might book the slot through their assistant, so that you don't break into a meeting. That was the answer one candidate reported from a 2024 desktop support interview. [[r_qit]]" },
        { q: "Is the customer always right? Do you put the customer or the product first?", a: "\"About what hurts, yes. About the cause, not always.\" Take the damage as true, test the cause like any other idea, and show the evidence. When the request would break a rule or a safety check, say no to the request and yes to the need: what's the nearest safe thing you can do today? A prep vendor's guide to Microsoft support interviews, from 2024, lists the question of the customer or the product first. [[r_qtsec]]" },
        { q: "\"This is the third time this month. Why should we stay with you?\"", a: "\"You're right to ask that. Three times in a month is not what you pay for. Before I say anything about the cause, tell me what it did to you today.\" Listen, write it down and say it back, without defending anybody. Then give only what you know, with times: \"By four o'clock I'll send you what happened, and by Friday what we change so that it can't happen the same way again.\" Ask what would help until then. Don't argue about staying: \"I'd like to earn that with the next four weeks. Let's agree now on what you'd need to see.\" After that, every small thing on time is the answer that counts." },
        { q: "\"When will it be fixed?\"", a: "\"I don't know yet, and I won't guess. I'll know more after this test, and I'll call you at 10:30.\"" },
        { q: "\"I want to speak to your boss.\"", a: "\"Of course. I'll set it up now. Is there something I can do for you in the meantime?\" Then really set it up." },
        { q: "How do you stay calm when a customer escalates?", a: "Say what you do in the first minute: let them finish, write down their words, and say back the damage. Then tell one true story, and what you did on time afterwards. A list of questions that users report has this one from PwC." }
      ],
      deep: [
        "What to pass on about an unhappy customer: what the original problem was, whether it's technical, since when they've been annoyed, and why it's still open. The account's owner takes the relationship, you keep the technical part. [[j_quiet]]",
        "Support managers look for calm. Slowing down on purpose is part of it: speak slower, do one thing at a time. [[i_calm]]",
        "After the call, write five lines: what happened, the damage, what you promised, by when, who else needs to know.",
        "**An update in five lines, for a made-up fault.** What you see: orders placed since 9:10 are missing from your dashboard. What we know: the orders are safe, and the copy to the dashboard has stopped. What we are doing: two people are testing a restart now. What you can do: use the order list in the shop system until then. Next update: 10:30, even if nothing has changed. Write one like it, and cut every word that the customer does not need.",
        "**In other jobs with customers too.** 7 of 417 reported questions are about a difficult or unhappy customer, for example at Adyen, Google and Stripe. In 9 of the 54 jobs that print their steps, somebody plays a customer for you, and 3 of 24 employers of implementation jobs run a role play. A posting of Ashby for a manager of implementations has a 45-minute mock escalation call, and one of Sira for customer success has a played customer too. A prep site says that Stripe mixes a played support call into a design round, and a task that Ethyca has published asks for the reply to the customer as well as the technical finding. Most of them ask for a true story, so prepare one."
      ],
      basis: "know" },

    { id: "u-identity", group: "customer", imp: "less", title: "A caller who can't prove who they are", terms: ["mfa", "phishing", "escalation"],
      why: "Less important by numbers: one report. In a story from November 2024, a technical support candidate at EXL had it in the last round and got the offer: you have to confirm the customer's identity before you help. The candidate's tip is to balance the check with a good relationship. The lost phone is this site's own example. [[c_exl]]",
      what: "Attackers call support and pretend to be a user, because support can reset a password or move the second factor of a sign-in to another device. [[d_cisa]] The name for this trick is social engineering. So the order is always the same: first the proof, then the change. Without proof nothing changes, and the caller gets the official way for lost access.",
      short: "I stay friendly, and I change nothing yet. It can be an honest customer, or somebody who wants the account. A name or a birthday proves nothing, so I ask for what a stranger can't give: another admin of theirs confirms it, or I call back the number on file. If neither works, I open the official way for lost access and say how long it takes. A hurry doesn't change the rule.",
      points: ["I stay friendly, and I change nothing before I know who it is.", "A name, an address or a birthday proves nothing, because strangers can find them.", "I ask for what a stranger can't give: another admin confirms it, or I call back the number on file.", "No proof: I open the official way for lost access, and say how long it takes.", "I write down who asked and how I checked, and the owner of the account gets a message."],
      breaks: [
        "**An exception for a hurry, for anger or for a big title.** Attackers play on exactly that: they say that it's urgent, name the boss, or ask for pity. [[d_ncsc]]",
        "**Calling back the number that the caller gives you.** Use the one on file. [[d_unc]]",
        "**Telling the caller what the check asks for.** One group of attackers first called help desks only to learn the steps of a reset, and then called again. [[d_cisa]]",
        "**Treating an honest customer like a thief.** Say what the check is for, and that it's the same for everybody."
      ],
      checks: [
        "Who may ask for this change? Look it up in the account, and don't rely on what the caller says.",
        "Which proof does the procedure accept? For example, another admin confirms it from their own login, or you call back the number on file. [[d_unc]]",
        "No proof: name the official way for lost access, and how long it takes.",
        "Write down who asked, how it was checked and what was changed. The owner of the account gets a message each time. [[d_nistrec]]"
      ],
      q: "A customer calls. They lost their phone, and you should turn off the second factor for their account right now. What do you do?",
      a: "I stay friendly, and I change nothing yet. This can be an honest customer with a bad day, or somebody who wants to take over the account, and on the phone they sound the same. I say: \"I want to get you back in today, but first I have to be sure that it's you, because that protects your account.\" A name, an address or a birthday proves nothing, since strangers can find them. So I follow our procedure for lost access and ask for something that a stranger can't give. Another admin of the same customer can confirm it from their own login. Or I call back the number that we have on file, not the one they give me now. If neither works, I open the official way for lost access and say how long it takes. A hurry doesn't change the rule, because attackers make one up on purpose. But I help with the goal behind it: maybe a second admin can do the urgent part today. At the end I write down who asked, how I checked and what I changed, and the owner of the account gets a message about it.",
      next: [
        { q: "They get angry and want your manager. What now?", a: "\"Of course, I'll get my manager. They'll need the same proof, so let's start it now.\" Then I tell my manager what is missing before they take the call, so that nobody gets a yes for being loud. If it really is the customer, the rule protects their account, and I say that once." },
        { q: "A support call wakes you at 2 a.m. What do you do first?", a: "First I find out who is calling and for which customer, with the same check as by day. Then I ask what doesn't work, for how many people and since when, and I write down the time. After that I decide by the rules for on-call whether it can wait until the morning. A candidate for a manager job at BP was asked this in 2023, and thought that the interviewer wanted to hear the caller's identity first. [[c_bp]]" },
        { q: "How does AWS handle a lost device for the second factor?", a: "It depends on who lost it. A user can have up to eight devices, and any of them is enough to sign in, so a second one solves it. If an IAM user has no other device, an administrator of the account turns off the lost one. For the root user, AWS checks the account's email address and calls its phone number. Only if that fails does AWS Support step in. So keep that phone number up to date before anything is lost. [[d_awsmfa]]" }
      ],
      deep: [
        "**Why personal facts don't count.** Attackers find them on social media and in data leaks before they call. [[d_cisa]] Microsoft says too that security questions no longer stop them. [[d_msid]]",
        "**A call back is good, but not perfect.** Attackers have also talked phone companies into moving a number to their own SIM card. [[d_cisa]]",
        "**Why the owner always gets a message.** NIST's rules for sign-ins ask for it each time somebody gets an account back, because it helps to notice when it was the wrong person. [[d_nistrec]]"
      ],
      basis: "know" },

    { id: "u-hand", group: "customer", imp: "more", title: "Handing over without losing the customer",
      why: "More important: 5 of 17 saved support engineer postings name hand-offs between people, shifts or teams, and 8 more ask you to escalate cases to another team (our count). Questions from 2025 come close: keep the customer and internal teams informed (Zendesk), a customer annoyed by slow progress (New Relic), and speaking up for the customer (Snowflake). [[r_depth r_qtsea r_qtam r_qtsed]]",
      what: "What goes into the note for the next engineer is in the guide Incidents on this site. This is the other half: the customer. A handover can be silent, with an introduction in the ticket, or in a short call for all three of you. The harder the case, the warmer the handover. [[j_handoff]]",
      short: "I'd tell them before they have to ask: it isn't fixed yet, here's what we know, and I can't promise a date that I don't have. I'd say when I'll write again, and what they can use until then. Then I'd ask if that's still good enough, because the damage may have grown. If it has, I'd take the new numbers to the product team and ask them to move it up.",
      points: ["I write before they ask, even if the news is thin.", "I say what's certain, and that I have no date to promise yet.", "I say when I'll write again, and what works until then.", "I ask if that's still good enough for them.", "I take new numbers to the product team, with one clear question."],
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
      terms: ["workaround", "request-id"],
      why: "More important since 2026-12-23. Four questions from 2024 to 2026, in prep vendor guides to Atlassian and Microsoft support interviews, ask what you do with a problem, a question or a product that you don't know. [[r_qtsea r_qtsec]]",
      what: "\"I don't know\" is fine. \"I don't know\" and nothing else isn't. Add what you do know, what you'll do next, and when they'll hear from you. The same three parts work in the interview when a question is too hard.",
      short: "I'd say it plainly: \"I don't know that yet, and I don't want to guess. Let me check and come back to you.\" Then I'd ask one or two questions, so I know what they need and how urgent it is. I'd read the documentation, try it in a test account, and ask a colleague who knows the product. And I'd call back when I said I would, even without the full answer.",
      points: ["I say plainly that I don't know yet, and I don't guess.", "I ask what they need it for, and how urgent it is.", "I check the documentation, try it in a test account, then ask a colleague.", "I give a time, and I keep it, even without the full answer.", "Afterwards I write the answer down, so the next person finds it."],
      breaks: [
        "You write a guess as a fact, and the customer builds on it. \"We think\" and \"we know\" are different sentences.",
        "You go quiet until you have the full answer.",
        "\"We're looking into it\", for the third day.",
        "The cause comes first, and the help last. Start with what they can do now.",
        "There is no next step, so they write again an hour later to ask."
      ],
      checks: [
        "Split it: what's certain, what's likely, what's open.",
        "Give a time for the next message, not for the solution.",
        "Write at that time, even with no news. One support manager's rule: at most two days between updates, and in an outage at least once a day. [[j_updates]] For people who can't work right now, Atlassian says never more than an hour. [[j_atlcomm]] PostHog also writes when there's nothing to report. [[j_ph]]",
        "Read it once as the customer. Do you know if you have to do something, and when you'll hear more?"
      ],
      q: "The customer asks why it happened, and you don't know yet. What do you write?",
      a: "Hi [name], your exports have been running again since 10:40. I don't know yet why they stopped, and I don't want to guess. Here's what's certain: they stopped at 08:15, for your account only. The number of rows is the same as before, so I see no sign of missing data. What's likely: it's connected to the change you made to the schedule at 08:10, because that's the only thing that changed. What's open: why that change would stop all exports and not just one. I've asked the team that owns this part, with the exact times. You'll hear from me by 16:00 your time today, with the cause or with where we are. You don't need to do anything until then. If an export fails again before that, please send me its name and the time.",
      next: [
        { q: "\"So you don't know?\"", a: "\"Not yet. I know A and B for certain. By four o'clock I'll know whether it's C.\"" },
        { q: "\"Can you at least give me a guess?\"", a: "\"My best guess is C, and I'd call it a guess. Please don't change anything because of it yet.\"" },
        { q: "A customer calls in five minutes about a product you've never used. What do you do?", a: "Use the five minutes for three things: read the ticket and its history, open the product's overview page for its main parts, and search for the error text. On the call, say it plainly: \"I'm new to this part, so I'll ask a few questions, and bring in a colleague if we need one.\" Then use the method: what's broken, since when, what changed." },
        { q: "Where do you start on an issue you know nothing about?", a: "With what the user sees, not with the product's insides: the exact error, the steps, the time. Then look for the same error in the known issues and the docs, and find out who owns that part. Tell the customer what you know, what you're checking, and when you'll be back." },
        { q: "You've looked into it for an hour and haven't found the cause. What do you write to them?", a: "I write now, because silence is worse than \"not yet\". \"Only files over ten megabytes fail, and small files are safe to send. I've checked your account settings and the storage, and both are fine. Next I'm looking at the part that receives the files, together with a colleague. Until it's fixed, you can split large files, or send me one and I'll add it for you. I'll write again by three o'clock, also if I have nothing new.\" So they know what is certain, what I have ruled out, what they can do, and when they hear from me." },
        { q: "The customer is angry and wants a call now.", a: "Answer quickly and briefly, say that you understand what it costs them, and give the time of the next message. If a call would help, offer one at a set time. In the call, first repeat their problem in their own words. Afterwards write in the ticket what you agreed." },
        { q: "It turns out that the cause was our bug. What do you write?", a: "Say it plainly: what happened, what it did to them, whether it's fixed or when it will be, and what changes so that it doesn't happen again. No blame on a person, no internal names, and no date for a fix that isn't planned yet." },
        { q: "The workaround that you sent doesn't work.", a: "Correct it at once, in the same thread, before they find out alone: what was wrong, what to do instead, and when they'll hear from you next. A quick correction keeps more trust than a silent one." }, { q: "The customer asks why it happened, and you don't know yet. What do you write?", a: "I'd tell them what's true now: it's running again, I don't know yet why it stopped, and I don't want to guess. Then I'd say what's certain, what's likely and why I think so, and what's still open. And I'd give a time for my next message." }],
      deep: [
        "Practice the call in five minutes about a product you've never used. A prep vendor places it in the problem-solving round of Microsoft support interviews. [[r_qtsec]]",
        "Even \"we're still working on it\" is an update, as long as it comes when you said it would. [[j_ph]]",
        "If you're waiting for the customer, it's still your ticket. Send a friendly reminder. Your request isn't at the top of their list. [[j_updates]]",
        "**One ticket, two readers.** For the customer: what doesn't work, in their words, what you've done, what they can do now, what you don't know yet, and when they'll hear from you again. For a colleague: what's broken, for whom and since when, what you know for sure with the command that showed it, what you've ruled out, the exact times and request IDs, the next check and who does it. Then nobody has to start again.",
        "**Reported:** a prep site lists a Cloudflare question about a customer whose fix takes longer than expected. GitLab starts its hiring for support with a written task [[e_gl]], and PostHog looks for people who can explain a complex fix in plain words [[e_ph]]."
      ],
      basis: "know" },

    { id: "u-wrong", group: "customer", imp: "less", title: "When you gave a wrong answer",
      why: "Less important: the question about being wrong that a Meta candidate reported in 2025 wants a story of your own, and the topic \"Stories that end in what you learned: mistakes, feedback, growth mindset\" covers it. This one is the practical side: what you do after a wrong answer to a customer. The tag is our judgment, not a count. [[r_qsre]]",
      what: "Tell them as soon as you know. Don't make it smaller, don't explain it away, and don't wait to see if they notice. Get the facts right first, and come with a plan. [[j_wrong]]",
      short: "I tell them right away, before they find out by themselves, but first I make sure that the second answer is right and ask a colleague to look at it. Then I say what was wrong, how to undo it, and which step does what they wanted, tested on their version. One sorry is enough. I help them clean up what it caused, and afterwards I correct the note that misled me.",
      points: ["I check the second answer first, with a colleague, so it isn't a guess too.", "I tell them right away, before they find out by themselves.", "I say what was wrong, how to undo it, and the step that does what they wanted.", "I say sorry once, then ask what happened because of it and help to clean that up.", "Afterwards I fix what misled me, such as an old note."],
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
      why: "Less important: our judgment, not a count. Two questions in the question bank come close to it, both from a prep vendor's lists for account managers: change a client's view (Google), and a client who resists change (Elastic). The habit behind it, testing an idea and not arguing about it, also helps in a troubleshooting round. [[r_qtam]]",
      what: "They're sure that they know the cause, and you're not. Take the idea seriously, because they know their system better than you do. Then judge it like any other idea. If it doesn't make sense, say so kindly and offer something else. [[j_assume]]",
      short: "\"You may be right, so let's check that first: what made you think of the database?\" Then I name the test that would settle it: if the database is slow, these queries should take longer than yesterday. I show the numbers instead of saying \"it's not us\", and I say where the evidence points and what we can do next. If the test proves them right, I say that just as clearly, and thank them.",
      points: ["I take it as an idea to test: \"You may be right, so let's check that first.\"", "I ask what made them think of it, because they may have seen something I haven't.", "I name the one test that would settle it.", "I show the result with numbers, and say where the evidence points.", "If they were right, I say that just as clearly and thank them."],
      breaks: [
        "You follow them for two days to keep the peace.",
        "You say \"it's not our side\" with nothing to show for it."
      ],
      checks: [
        "Ask what made them think of it. There may be a fact in it that you don't have.",
        "Find the one test that would prove them right, offer to run it, and say before it what each result would mean.",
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

    { id: "u-call", group: "customer", imp: "more", title: "The live call or screen share",
      why: "More important: at least 6 of 17 saved support engineer postings name calls with customers, and one asks for someone who can own a live call with a frustrated customer (our count). A Datadog support candidate was asked in 2024 how they'd handle one. Interviews often test it as a role play, so practice it with \"The customer role play\". [[r_depth r_qtsed]]",
      what: "A call needs a goal: what has to be true when it ends? Agree on the problem, agree on the plan, take notes, agree on the next steps, and send them right after the call. [[j_live]] GitLab's engineers move from writing to a call when things are unclear or the customer is upset. [[j_glresp]]",
      short: "When writing has become the slow way: we've gone back and forth twice and I still don't have a clear picture, the customer is upset, or I need to see it happen on their screen. I don't suggest one just because I'm out of ideas. I say what the call is for and ask for someone who may change the settings. Afterwards I write the next steps in the ticket.",
      points: ["I suggest one when we've gone back and forth twice and I still don't have a clear picture.", "I suggest one when the customer is upset, because a voice does more than a paragraph.", "I suggest one when I need to see it happen, step by step, on their screen.", "I say what the call is for, and ask for someone who may change the settings.", "I read the next steps out loud at the end and write them in the ticket right after."],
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
      terms: ["case-severity"],
      why: "More important since 2026-12-23. Prioritizing is asked in 2024 to 2026 candidate reports and prep vendor guides for Microsoft, Atlassian, Salesforce, Zendesk, Cloudflare and ServiceNow, and 14 of 32 saved postings ask for it. [[r_qtsea r_qtsec r_qtam r_depth]]",
      what: "Sort by damage first, then by the promise you've made, then by age. Loud isn't the same as urgent. Teams set targets: PostHog aims for a first reply in 8 hours for its largest customers and 72 for the smallest. [[j_ph]] GitLab aims to answer at least 95% of priority tickets in time. [[j_glresp]]",
      short: "I ask the same three questions about each: can they still work, how many people are affected, and is there a way around it? The worst damage goes first, and if two are equally bad, I take the one whose deadline is closer. Before I go deep, I send the other two a short message with a time. I also check whether all three are the same problem, because then it's one incident.",
      points: ["I ask three questions about each: can they still work, how many people are affected, is there a way around it?", "Damage decides the order, not capital letters, and a closer deadline breaks a tie.", "Before I go deep into the first, the other two get a short message with a time.", "I check whether the three are the same problem, because then it's one incident.", "If I can't do all three in time, I ask a colleague now, not five minutes before the deadline."],
      breaks: [
        "You start with the easiest, because it feels good.",
        "You start with the loudest.",
        "You work on one for three hours, and nobody else hears from you.",
        "Everything is called critical, and then nothing is.",
        "Nobody changes the severity when the facts change."
      ],
      checks: [
        "Three questions for each: can they still work, how many people, is there a way around it?",
        "Send the others a short message with a time before you go deep.",
        "Look for the same error in several tickets. Then it's one problem.",
        "Say it early when you can't keep a target. A colleague can take one.",
        "Two more questions when it is serious: is money or safety at risk, and is it getting worse?"
      ],
      q: "Three tickets arrive at once. How do you decide where to start?",
      a: "I ask the same three questions about each. Can they still work? How many people are affected? Is there a way around it? A shop that can't take payments comes before a report that looks wrong, even if the report's owner writes in capital letters. If two are equally bad, I take the one whose deadline is closer. Before I go deep into the first, I send the other two a short message: I've read it, this is what I think, and you'll hear from me by eleven. That takes four minutes, and it saves two more emails. I also check whether the three are the same problem. If they are, it's one incident, and I say so to my team at once. And if I see that I can't do all three in time, I ask a colleague now, not five minutes before the deadline.",
      next: [
        { q: "\"They're all urgent.\"", a: "\"Then I compare the damage. Who can't work at all right now?\"" },
        { q: "You promised an update at ten, and you're in an outage call.", a: "\"I ask a colleague to send two sentences for me. The promise counts, not who types.\"" },
        { q: "How do you handle the pressure?", a: "Say what you do, not how you feel: \"I write the list, decide the order out loud, and tell each person when they'll hear from me. Then I work on one thing at a time.\" Add one real day when that worked, and one thing you stopped doing, such as reading every new message the moment it comes in." },
        { q: "Here are six tickets. Rank them out loud.", a: "Read all six first. Then sort by damage: an outage or a security report first, then whoever can't work, then deadlines, then questions and feature requests. Say what each one hears from you while it waits. Undated ServiceNow reports describe a prioritization discussion as a round of its own, with priority 1 and priority 2 cases. [[r_qtsea]]" },
        { q: "Two customers call at the same time. One is angry about a slow report page. The other says calmly that some payments fail. Who comes first?", a: "The payments. A failed payment costs money right now and may get worse, while people can still work with a slow report. Ask the payments customer two quick questions: since when, and how many fail? Write to the angry one right away: \"I saw your message, I know what it means for your team, and I'll look at it at two o'clock.\" Then keep that time. If you can't do both well, ask a colleague to take one." },
        { q: "Here are two tickets, one priority 1 and one priority 2. Which first, and what does the other one get?", a: "The one with more harm now, which is usually the priority 1: people can't work, or money is lost. The other still gets a short reply with a time, and a workaround if you have one. Check the levels again when the facts change." }
      ],
      deep: [
        "PostHog's targets, first and next replies alike: 8, 24, 48 or 72 hours, by plan, on weekdays. [[j_ph]]",
        "A customer may pick the shortest response time because of their own deadline, not because something is down. Ask for the effect, then agree on the level.",
        "Note for each open ticket what it waits for: me, the customer, or another team. The first group is your work list. [[j_updates]]",
        "**Severity** says how much the business is hurt, not how hard the problem is. It decides how fast people respond, so get it right in the first minutes.",
        "**Also reported:** prep sites list such a question for Microsoft support (which of several problems first) and for IT support (a clinician who is locked out against possible data loss)."
      ],
      basis: "know" },

    { id: "t-proof", group: "tools", imp: "more", title: "Proof that someone else can read",
      why: "More important: 13 of 17 saved support engineer postings ask you to reproduce a problem or to give engineers evidence they can act on (our count). You practice it inside \"The customer role play\" and \"The written ticket exercise\". One question in the question bank comes close, from a prep vendor's list for Microsoft support interviews. [[r_depth r_qtsec]]",
      what: "Support runs on evidence that travels: from the customer to you, and from you to an engineer. Three kinds cover most cases. A `curl` command shows what the server answers. A HAR file is the browser's recording of every request on a page. A request ID points to one line in a log.",
      short: "As little as I can, and exactly what I'll use: one failed request with its address, time and zone, full error text and request ID, because the ID takes me straight to one line in the logs. If it only fails in the browser, I ask for a HAR file, a recording of every request the page made, and warn them that it can hold login tokens. I tell them why I need each thing.",
      points: ["I ask for as little as I can, and only what I'll use.", "I ask for one failed request: address, time with its zone, full error text, request ID.", "I ask for the output of one command if I'm not sure it's on our side.", "If it fails only in the browser, I ask for a HAR file, warn about login tokens, and say how to take them out.", "I tell them the question behind each thing I ask for."],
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
      short: "I looked at what the day would be made of, and practiced that. I repaired broken servers on a practice site, [number] so far, with a timer and talking out loud, and after each one I wrote the reply that a customer would get. The one that taught me most was [which fault]: I looked at [wrong place], and it was [the real cause]. What I haven't practiced yet is [honest gap].",
      points: ["I say what the day is made of, and that I practiced exactly that.", "I repaired broken servers on a practice site, with a timer, talking out loud.", "After each one, I wrote the reply that a customer would get.", "I tell one fault that taught me something: where I looked first, and what it really was.", "I name one honest gap: what I haven't practiced yet."],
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
        "The founder of an engineering school kept hearing the same thing from employers: the graduates lacked practice in troubleshooting. So the students got servers that were broken on purpose. [[i_school]]"
      ],
      basis: "frame" },

    { id: "g-how", group: "ready", imp: "more", title: "How people who were hired prepared",
      why: "More important since 2026-12-23, for its question: how you learn and keep up is asked in 2024 to 2026 candidate reports and prep vendor guides for Atlassian, Elastic and IT employers, and 9 of 32 saved postings ask for it. The table of how people prepared is background. [[r_qtsea r_qtam r_qit r_depth]]",
      what: "Seven people who got the job wrote down what they did. Four of them practiced their answers, and three of those did it with other people. A fifth tells you to practice out loud, in front of a mirror.",
      short: "I start with what I have to be able to do at the end, and build or break the smallest real thing on the first day. Every place where I get stuck goes on a list, and that list is my plan. In the evening I explain what I learned to someone, or record it, because I hear the gaps. In [role] I had [number] days for [tool], and by [when] I could [result].",
      points: ["I start from what I have to be able to do at the end, not from page one.", "I build or break the smallest real thing on the first day.", "I keep a list of the places where I got stuck, and use it as my plan.", "I explain it to someone, or record myself, to hear the gaps.", "I give one example: how many days I had, what I could do at the end, and what I still couldn't."],
      table: { head: ["Who", "What they did"],
        rows: [
          ["AWS technical account manager, 2025", "Wrote 22 stories and used 13. Recorded themselves more than 75 times. Practiced with family, friends and a group. [[c_tamloop]]"],
          ["Meta production engineer, 2025", "Four weeks alone brought little. Then ten paid practice interviews for about $3,000, free ones with friends, and an AI voice chat for theory. [[c_meta]]"],
          ["AWS network engineer, 2022", "Wrote 26 stories and used 16. Paid a coach for practice interviews. Went to interviews at other companies for practice. [[c_nde]]"],
          ["AWS Cloud Support Engineer, 2022", "Practiced stories in the order situation, task, action, result. The technical part went poorly, and the offer came anyway. [[c_l4]]"],
          ["AWS support, from college, 2021", "Added no new topics after the online test, and went through the list again and again. Their tips: read out loud, use a mirror, and ask yourself the questions. [[c_csa21]]"],
          ["Automattic support, 2015", "Had read the public support forum and knew what people struggle with. (A personal blog, not linked.)"]
        ] },
      breaks: [
        "You add new topics until the last day.",
        "You learn other people's questions by heart, instead of the reasons behind the answers.",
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
        { q: "What do you think of [a recent change in the industry]?", a: "Say what changed in one sentence, and only what you've checked. Then who it affects, what their customers would ask, and your view in one sentence. If you don't know the change, say so, and ask what they see from inside. A system administrator interview in 2024 asked about VMware after Broadcom bought it, and a prep vendor's guide for Elastic TAM candidates asks how customer expectations are changing. [[r_qit r_qtam]]" }
      ],
      deep: [
        "Look at who's telling the story. The AWS account of 2025 is published by someone who sells interview coaching, and the person had taken that course. [[c_tamloop]] The hours of practice are real. The praise for the course is also an advertisement. The Meta story has no name on it, and that newsletter passes on stories from several people. [[c_meta]]",
        "There can be more time between rounds than you think: 22 days before that loop, and about seven weeks between the phone screen and the last rounds at Meta. [[c_tamloop c_meta]] Prepare the next round while you wait."
      ],
      basis: "frame" },

    { id: "g-fail", group: "ready", imp: "more", title: "Why people weren't hired", terms: ["bar-raiser", "work-sample", "star-method"],
      why: "More important: it shows you what to practice first. The question itself is a form of the weakness question, which candidates reported from Microsoft (2024) and NASA (2025). [[r_qtsec r_qdev]]",
      what: "Companies rarely say why. These are the reasons that candidates and interviewers give themselves. Two things come back: a gap in the basics, and a weak round about the person. [[c_nx21 c_l4 c_csa21]]",
      short: "[One true gap]. In this job it would show when [situation]. I've [what I've done with it], but I haven't [what's missing]. Since I applied, I've [one concrete thing], and in the first month I'd [one concrete thing]. I've closed a gap like this before: in [role] I started without [another skill], and after [time] I [what I could do]. Please weigh it against [my strongest point].",
      points: ["I name one true gap myself, and what I've done with it so far.", "I say when it would show in this job.", "I say what I've done about it since I applied, and what I'd do in the first month.", "I give proof that I close gaps: a skill I started without before, and how long it took.", "I ask them to weigh it against my strongest point for this job."],
      table: { head: ["What happened", "What to take from it"],
        rows: [
          ["Last round, not hired: a few Linux commands and one protocol were missing, and the director pointed at the developer profile. [[c_nx21]]", "Simple questions can come late. Have your answer to \"why support?\" ready."],
          ["Three failed interviews at Amazon, roles not named, before one for AWS's Deployment area. The network questions went on until no answer was left. [[c_dep21]]", "Learn networking one step deeper than it seems to need."],
          ["Two people at AWS: one lacked load balancers, the other server administration. [[c_l4]]", "Read the posting for basics that you've never touched at work."],
          ["Seen by a student who was hired: others knew networks and operating systems well, and were turned down after the round with HR and the manager. [[c_csa21]]", "Practice your stories as much as your commands."],
          ["A strong resume, and no idea how to see what's running on port 80. [[i_pair]]", "Type the basics until you don't have to think: `ss -ltnp`."],
          ["One candidate's own reason: they looked at the application's log only at the end.", "Read the app's own log early."],
          ["Azure Linux support at Microsoft in Europe. Both interviews went well, and it ended over the salary they named. [[c_msel]]", "Know the range for this job in this place before somebody asks."],
          ["AWS phone interviews, in an interviewer's public advice: too thin in several answers, long or unclear answers, or a resume that promises more than the person can show.", "One weak answer isn't the end. Answer the question that was asked, and keep it short."]
        ] },
      breaks: [
        "Calling a strength a weakness, such as \"I work too hard\". Name a true gap.",
        "One answer goes badly, and you think about it during the next three.",
        "You write nothing down afterwards, so the same question catches you again."
      ],
      checks: [
        "Within ten minutes after each interview, write down every question you remember, where you stopped, and what you'd say now.",
        "Study first what drew the most follow-up questions. That's the advice of someone who passed a virtual loop and got the job. [[c_dep21]]",
        "Ask the recruiter for one thing to work on. You may not get an answer. Ask anyway.",
        "Ask if another team could be a better fit."
      ],
      q: "What is your greatest weakness, and what do you do about it?",
      a: "For this job it's [one true gap]. I've [what you've done with it], but I haven't [what's missing]. It would show when [situation]. Since I applied, I've [one concrete thing, with a number], and in the first month I'd [one concrete thing]. What makes me think that it can be closed: in [role] I started without [another skill], and after [time] I [what you could do]. I'm not asking you to ignore it. I'm asking you to weigh it against [your strongest point for this job], because that one takes much longer to learn.",
      next: [
        { q: "If we decide against you, what will the reason be?", a: "Probably [one true gap], so let me say it before you have to: I've [what I've done with it], but I haven't [what's missing]. Since I applied, I've [one concrete thing], and in the first month I'd [one concrete thing]. I've closed a gap like this before: in [role] I started without [another skill], and after [time] I [what I could do]. Please weigh it against [my strongest point], because that takes longer to learn." },
        { q: "What was your weakest answer today?", a: "\"The one about [topic]. Now I'd say: [two sentences].\" It shows that you learn during the conversation." },
        { q: "And if we say no?", a: "\"Then I'd ask you for one thing to work on, and when I may apply again.\"" }
      ],
      deep: [
        "An AWS interviewer's public advice: they look for things that make up for a gap, such as how fast you found your way into a new role before. Have one example ready.",
        "The answer can also be \"yes, one level lower\". One of the two at AWS was asked about the lower role three weeks later, and someone hired at Meta was moved down a level after the first round. [[c_l4 c_meta]] Decide before the last round whether you'd take it.",
        "Read these as hints, not as statistics. Each one is somebody's own explanation."
      ],
      basis: "frame",
      own: "Choose a real gap that the posting mentions. A made-up one is easy to hear." },

    { id: "g-day", group: "ready", imp: "more", title: "What the day looks like",
      why: "More important since 2026-12-23. The typical day, shifts, onsite work and how you'd help the team are asked in 2024 to 2026 candidate reports and prep vendor guides for Atlassian, Zendesk, Bloomberg and an IT employer, and 12 of 32 saved postings name shifts, weekends, on-call or handoffs across time zones. [[r_qtsea r_qsre r_qit r_depth]]",
      what: "Knowing the job helps with \"why support?\" and with your own decision. At MongoDB, an engineer starts the day with two queues, their own and the support queue, and works on the cases by urgency and severity. [[j_mdbts]] Another post on MongoDB's blog puts most of the skill in reproducing the customer's problem. Redgate counted about 25 calls and 100 emails a month for each person, in 2017. [[j_redgate]] A former web developer at GitLab picked one part of the product to become the expert for. [[j_gldev]]",
      short: "I'd expect most of it to be writing and testing, not talking. In the morning I'd take over what came in overnight and answer the people who are waiting, then try to rebuild one hard case on a test system, because I can't explain what I can't repeat. There'd be a call with a customer who's stuck, and in the afternoon I'd write up what I found and hand over what's still open.",
      points: ["I expect most of it to be writing and testing, not talking.", "In the morning: what came in overnight, and the people who are waiting for an answer.", "One hard case: rebuild the problem on a test system, because I can't explain what I can't repeat.", "In between, a call with a customer who's stuck, and a question to an engineer.", "In the afternoon: write up what I found, and hand over what's still open."],
      breaks: [
        "You picture a help desk with a script to read from.",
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
        { q: "Can you work onsite, or travel?", a: "Know your answer before the call, and say it plainly, with your limit: \"Onsite three days a week is fine. Travel for a few days a month works.\" A help desk interview in 2024 asked about travel and onsite work in the same breath as whether you can do the job. [[r_qit]]" },
        { q: "How would you help your team?", a: "Name what you'd do in the first months that saves others time: write up each new case so that the next person finds it, take the cases nobody likes, pair with a new colleague. Zendesk asked this as a situational question in 2025. [[r_qtsea]]" },
        { q: "What's your working style?", a: "Two or three true habits, each with an example: how you plan the day, how you write things down, when you ask for help. Then one way it fits a support team, such as updates sent at the time you named. Bloomberg asked this together with how you explain technical ideas. [[r_qsre]]" }
      ],
      deep: [
        "Ask about shifts: weekends and nights, how open cases pass to the next region, and how often an urgent case turns into a live call with the customer's screen in front of you.",
        "Ask what counts besides solved cases, such as teaching customers, fixing the team's tools or suggesting product fixes.",
        "Ask how the team protects time for one hard case when short response times pull at new people."
      ],
      basis: "know" },

    { id: "a-role", group: "account", imp: "more", title: "What a technical account manager does, and how the loops differ", terms: ["tam", "csm", "health-score", "churn"],
      see: "support#t-a-churn",
      why: "More important: for account jobs. The question bank has 48 questions from 2024 to 2026 for technical account and customer success jobs, and a Microsoft candidate was asked why Microsoft and why the customer success account manager role. The rounds differ by employer, so find yours in the table first. [[r_qtam]]",
      what: "A technical account manager (TAM) or customer success manager (CSM) owns a small set of customers for months or years. Support fixes one case. The TAM watches all of them, plans with the customer, and is measured on whether the customer stays and grows. At GitLab, CSMs are measured on net ARR, which means keeping and growing the yearly revenue of their accounts, and they write success plans and run executive business reviews. [[e_glcsm]] In the reports collected for this site, 48 TAM and customer success questions from 2024 to 2026 fall into four kinds: technical and product knowledge (18 of the 48), the account (adoption, risk, priorities), a presentation or role play, and the same stories as support. [[r_qtam]]",
      short: "Support fixes the problem in front of you, and the case ends. A technical account manager keeps the same customers for a long time, and makes sure that they use the product well, problems are caught early, and the next renewal is easy. I want that longer view, because what I've liked most in my work was [a real example of users I kept talking to]. What I'd need to learn is the commercial side.",
      points: ["Support fixes one case, and then the case ends.", "A technical account manager keeps the same customers for a long time: they use the product well, problems are caught early, the renewal is easy.", "I give one real example of users I kept talking to after a project shipped.", "I say what I'd need to learn: how renewals and expansion work, and how to work with the account executive.", "I'd measure myself as the team is measured: how much customers use, how many cases they open, and whether they renew."],
      table: { head: ["Employer", "What the loop adds", "Source"], rows: [
        ["Microsoft (Customer Success Account Manager, CSAM)", "Candidates report a service review role play with the panel as the customer, and a demo of a delivery review. STAR(R) answers.", "Candidate reports [[r_qtam e_mstips]]"],
        ["Google (TAM)", "A prep vendor reports a case study or presentation for some roles, with the prompt sent ahead, such as cutting cloud cost or a data migration.", "Prep vendor [[v_pfgtam]]"],
        ["Datadog", "Screen, then several rounds or panels, a take-home for some roles, an executive interview for some. One of the steps is expected to happen in person. Its page names no presentation.", "Employer page [[e_ddcand]]"],
        ["Elastic", "A panel presentation of 45 to 90 minutes, with role-playing scenarios and product demos.", "Employer page [[e_elhire]]"],
        ["MongoDB", "A use case sent ahead and talked through as if you'd just inherited the account. A mock onboarding meeting for a new Atlas customer, with a prep call. Specialists got mock accounts and data to prioritize.", "Employer blog, 2021 and 2022 [[e_mdbcs e_mdbcs22]]"],
        ["GitLab", "A written questionnaire, then manager and peer calls, and a 60-minute panel with a live demonstration.", "Employer handbook [[e_glcsm]]"]
      ] },
      checks: [
        "Say in two sentences how the TAM job differs from support: the time span, and what it's measured on.",
        "For your target employer, find the row above and practice that exact round: a presentation, a role play, or a written exercise.",
        "Learn four words and what they mean: adoption (how much of what they bought the customer really uses), health score, churn (a customer who leaves) and renewal (the customer signs again when the contract ends). The key terms of this topic explain health score and churn.",
        "Prepare one support story and one account story. Many TAM loops ask both."
      ],
      breaks: [
        "You describe the job as support with fewer customers. The difference is the time span and what you're measured on: whether the customer stays and grows.",
        "You say that you'd own the deal. The account executive owns the deal and the contract. You own how the product gets used after it, and the case for the renewal.",
        "You prepare one kind of round for every company. One asks for a service review role play, another starts with a written questionnaire, another wants a panel presentation."
      ],
      q: "Why technical account management, and how is it different from support?",
      a: "Support fixes the problem in front of you, and the case ends. A technical account manager keeps the same customers for a long time, and the work is to make sure that they get what they paid for: that they use the product well, that problems are caught early, and that the next renewal is easy. I want that longer view. In my data work, the part I liked most was [real example: the users I kept talking to after a project shipped, and the changes we made because of what they told me]. I'm also used to explaining technical choices to people who decide on budgets. What I'd need to learn is the commercial side: how renewals and expansion work here, and how you work with the account executive. I'd measure myself on the same things the team is measured on: how much of what they bought customers actually use, how many cases they open, and whether they renew.",
      next: [
        { q: "What tools would you use to manage your accounts?", a: "Name the kind, then the tool you know: a CRM for contacts and renewal dates, the product's own usage data, the ticket system, and a shared plan with the customer. Say how you'd use them weekly: look at usage and open cases for every account, and act on what changed." },
        { q: "How would you measure your own success?", a: "Leading signs: active use of what they bought, open critical cases, and whether the sponsor still comes to meetings. Lagging signs: renewal and growth. Say that you'd agree on the goals with the customer at the start, so that both of you measure the same thing." },
        { q: "What's the difference between a CSM and an account executive?", a: "The account executive owns the deal and the contract. The CSM or TAM owns the use of the product after the deal: adoption, health, and the case for the renewal. They plan the account together." }
      ],
      deep: [
        "Cloud vendors also have TAM roles inside their premium support plans. The AWS material on this site covers that version.",
        "**AWS (TAM):** an assessment, a one-hour technical screen, then four to five final interviews without coding. One person who passed describes four one-hour rounds over two days: one was a fast quiz over six areas, another went deeper after each right answer [[c_tamloop]]. Being pushed until you do not know is normal there. Go wide over the main areas first, and choose two or three that you can defend in depth.",
        "**PostHog:** for customer success, a short pitch and \"what would you do\" questions, then a paid day with a demo. For technical account managers, a demo of your current product for 15 to 20 minutes, then a paid day. It shared its numbers for one job: about 6,000 people applied or were contacted, 479 had a first call, 187 a technical interview, 41 a paid day, 12 an offer. Silence after an application says little about you.",
        "**ClickHouse (TAM):** four to five hours of work at home, then SQL written and tuned live, without AI tools.",
        "**One title, two jobs.** A customer success manager at Amazon works with the companies whose products Amazon.com sells, not with AWS customers."
      ],
      basis: "frame" },

    { id: "a-churn", group: "account", imp: "more", title: "An account at risk: low adoption, a quiet customer, a lost champion", terms: ["churn", "health-score", "champion", "use-case-adoption"],
      why: "More important: for account jobs, a customer who might leave is the most common account question. In the question bank it comes from Microsoft, MongoDB, Elastic and New Relic, as a customer who goes quiet, may leave, resists change or is annoyed. 6 of 32 saved postings name account work, 5 of them for account and customer success jobs. [[r_qtam r_depth]]",
      what: "They describe an account in trouble and ask what you'd do: usage is low, nobody answers, the person who bought it left, or they're unhappy after an outage. A good answer starts with evidence, not a call to sell: what changed, since when, and who's still there.",
      short: "First I'd find out why, before I talk about the renewal: usage by team and feature, open cases, and the notes from the last meetings. Then I'd ask the customer for 30 minutes on what they hoped for and what's in the way, and agree on one or two goals with a number and a date. I'd send a short note on progress every two weeks, and meet the sponsor and one more team lead.",
      points: ["I find out why first: usage by team and feature, open cases, the notes from the last meetings.", "I ask the customer for a short talk: what they hoped for, and what's in the way.", "We agree on one or two goals with a number and a date before the renewal.", "I bring in what it takes, such as a workshop or a support engineer, and send a note on progress every two weeks.", "I meet the sponsor and one more team lead, so the account doesn't rest on one person."],
      breaks: [
        "You start with a discount, or with a call that pushes the renewal.",
        "You plan without looking at the data: usage by team, open cases, the last meetings.",
        "You talk only to your champion. When that person leaves, nobody knows you.",
        "Your plan has no date and no number, so nobody can see whether it worked.",
        "You only make friendly calls. PostHog asks whether the customer set the product up and uses it.",
        "You say \"I'll raise a ticket\" when something breaks. PostHog wants you to look into it yourself first."
      ],
      checks: [
        "Name three warning signs and where you'd see them: usage falling, more severe cases, the sponsor missing meetings.",
        "Write a 30-day plan: find out why, agree on one goal with the customer, and show progress before the renewal talk.",
        "Prepare one sentence for when a champion leaves: who you'd meet next, and what you'd show them.",
        "Know a health score: a few weighted signs, such as product use, support cases and sentiment, combined into one rating per account.",
        "Prepare one story where you noticed a problem before the customer did."
      ],
      q: "One of your accounts uses less than half of what it bought, and renewal is in four months. What do you do?",
      a: "First I'd find out why, before I talk about the renewal. I'd look at usage by team and by feature, the open and recent cases, and the notes from the last meetings. Low use often has a plain cause: one team never finished the setup, a key person left, or an outage hurt trust. Then I'd ask the customer for 30 minutes, with a short agenda: what they hoped for when they bought it, what's in the way, and what success would look like by the renewal. From that I'd agree on one or two goals with a number and a date, such as getting the second team live by next month. I'd bring in what it takes: a workshop, a support engineer for the blocking problem, or a product specialist. Every two weeks I'd send them a short note on progress. I'd also widen the contacts: meet the sponsor and one more team lead, so the account doesn't rest on one person. By the renewal talk, the account executive and I can point to real use.",
      next: [
        { q: "The customer won't take your meetings.", a: "Try another way in: the person who files the tickets, a short written summary of what they're missing with one number, or an offer that costs them little, such as a 20-minute health check. Ask the account executive whom they know. Then tell your manager that the account is at risk, with what you've tried." },
        { q: "The customer is risk-averse and doesn't want to change anything.", a: "Make the first step small and reversible: one team, one feature, a test in a separate setup. Show what it costs them to stay as they are, with their own numbers. Let them choose the date." },
        { q: "Your champion left the company.", a: "Act that week. Ask the champion, if possible, who takes over. Meet that person and the sponsor, with a one-page summary of what the product does for them now. Then rebuild the plan with them, because the new person's goals may differ." },
        { q: "They had a bad outage and say that they're looking at a competitor.", a: "Don't argue. Send the written review of what happened and what changed, offer a call with the engineering owner, and agree on how they'll see that it doesn't happen again. Then go back to their goals. The guide Incidents has the topic \"Talk to leaders about risk and cost\" for that talk." }
      ],
      deep: [
        "GitLab's handbook page on customer health scoring builds the score from weighted measures, with product use worth half of it, and asks the CSM to read the score against where the customer is in its life with the product. \"Customer success and onboarding\" covers that, in the same topic. [[e_glhealth]]",
        "A strong answer names who does what: the TAM owns the plan, the account executive owns the commercial talk, support owns the cases.",
        "**Look at when the use dropped and what they tried last.** Then call the person who uses it, not only the one who signed: \"Show me how you did this task last week.\" Often the cause is small.",
        "**One job, not ten features.** Get one job that matters working with them in two weeks. After a month, show their manager the number, such as hours saved a week.",
        "**Be honest about the renewal.** If it isn't working, say so. A smaller contract can be the right answer. PostHog tells of a customer whose bill they helped to cut by about a fifth, and who later signed again for about double."
      ],
      basis: "frame" },

    { id: "a-book", group: "account", imp: "more", title: "Many accounts at once: where your week goes", terms: ["health-score", "nrr", "churn"],
      why: "More important: for account jobs. A MongoDB candidate was asked how to prioritize a set of customers, MongoDB's specialist loop gave candidates mock accounts with mock data (2021), and ServiceNow asked about two critical incident calls at the same time (2025). [[r_qtam e_mdbcs]]",
      what: "Account roles ask how you'd split your time across 20 or 50 customers, and what you do when two of them need you at once. Sometimes you get a list of made-up accounts to put in order, and you explain your order.",
      short: "I'd sort them by two things: how much is at risk, and how much could grow. The few at risk or near renewal get real time every week, the middle group gets a review every month or quarter, and the healthy, small accounts get shared help, such as office hours, a newsletter and training. Every Monday I'd look again, and I'd tell my manager what I won't do this week.",
      points: ["I sort by two things: how much is at risk, and how much could grow.", "I see risk in falling use, open severe cases, a sponsor who stopped coming, and a close renewal.", "The few at risk or near renewal get real time every week.", "The middle group gets regular reviews, and the rest shared help, so nobody is ignored.", "I look again every Monday, and tell my manager what I won't do this week."],
      breaks: [
        "You give every account the same time, so the one at risk gets no more than the one that's fine.",
        "You go by who shouts loudest, not by damage and renewal dates.",
        "You can't say what you'd drop or hand over.",
        "With two emergencies, you try to be on both calls yourself."
      ],
      checks: [
        "Sort accounts by two things: how much is at risk (revenue, renewal date, health) and how much could grow.",
        "Say what each group gets: the top few weekly time, the middle monthly reviews, the rest a shared program such as webinars and newsletters.",
        "For two emergencies at once, say who covers the second one, and how both customers hear from you on time.",
        "Practice a mock-accounts exercise: five made-up accounts with usage, cases and renewal dates. Rank them out loud and say why."
      ],
      q: "You own 30 accounts. How do you decide where your time goes each week?",
      a: "I'd sort them by two things: how much is at risk, and how much could grow. For risk I'd look at the health signs: falling use, open severe cases, a sponsor who stopped coming, and how close the renewal is. For growth I'd look at teams that aren't on the product yet, and new projects the customer has told us about. That gives me three groups. The few accounts at risk or near renewal get real time every week: a call, a plan, someone from engineering if needed. The middle group gets a review every month or quarter, and a check on their numbers every week. The rest, the healthy and small accounts, get shared help, such as office hours, a newsletter and training, so they're not ignored. Each Monday I'd look again, because one bad outage can move an account to the top. And I'd write down what I won't do this week, and tell my manager, so nobody is surprised.",
      next: [
        { q: "Two of your customers have a critical incident at the same time.", a: "Get each one an owner on the call. Support or engineering runs the fix; I join the one with more damage, and ask my manager or a peer to stay on the other. Both customers get updates at named times. Afterwards I'd talk to each, so neither feels second." },
        { q: "You're not meeting your targets. What do you do?", a: "Find out which accounts are behind and why, then change the plan, not just the effort. Tell your manager early, with what you'll do differently and by when. Cut work that doesn't move the numbers. Microsoft candidates for customer success account manager report this question. [[r_qtam]]" },
        { q: "Here are five accounts with their data. Which do you call first?", a: "Read all five before you choose. Say what you sort by, then rank them: the account with damage now, then the one near renewal with falling use, then the one with a growth opening, then the healthy ones. Say what you'd send each one this week." }
      ],
      basis: "frame" },

    { id: "a-plan", group: "account", imp: "less", title: "A joint account plan with sales, and saying no", terms: ["account-executive", "success-plan", "executive-sponsor", "nrr"],
      why: "Less important: it's the sales side of an account job. A MongoDB candidate was asked about a joint account plan, and a prep vendor's list for Google adds objections, upsells and growing revenue. Read it if a sales partner is in your loop. [[r_qtam]]",
      what: "A TAM plans each large account with the account executive (AE), who owns the deal. Interviews ask how you'd build that plan, how you'd find growth, and how you'd say no to a customer. In the bank this came from MongoDB and Google in 2024 to 2026: a joint account plan, objections, an upsell, and growing revenue over years. [[r_qtam]] At GitLab, the success plan is the roadmap to the customer's business goals, and the CSM is measured on both keeping and growing the account. [[e_glsp e_glcsm]]",
      short: "I'd start with what we each know: the account executive knows the contract, the budget and who signs, and I know how they use the product and what's still open. Together we'd write one plan with the customer's goals, the people, the risks and where it could grow, each with an owner and a date. Then we'd check it with the customer, update it every two weeks, and speak with one voice.",
      points: ["The account executive brings the contract, the budget and the people who sign.", "I bring how they use the product, the open problems and what their teams say.", "One plan holds their goals, who decides, health, risks and growth, each with an owner and a date.", "We check it with the customer, because a plan they haven't agreed to is only a guess.", "We update it every two weeks, speak with one voice, and put a risk before any talk of growth."],
      breaks: [
        "You treat growth as selling more licenses, not as solving another team's problem.",
        "You and the account executive tell the customer different things.",
        "You say yes to every request, then miss the dates.",
        "Your no has no reason and no other offer."
      ],
      checks: [
        "Know what goes in an account plan: the customer's goals, who is who, health, risks, the next renewal, and openings to grow, each with an owner.",
        "Practice a no with a reason and the nearest yes: \"We can't add that before your date. Here's what we can do, and when.\"",
        "Say how you'd split roles with the AE: you bring what you see in their use, the AE brings the commercial terms.",
        "Prepare one example of growth that came from the customer's own goal."
      ],
      q: "How would you build an account plan together with the account executive?",
      a: "I'd start with what we each know. The account executive knows the contract, the budget and the people who sign. I know how they use the product, their open problems, and what their teams say. Together we'd write one plan: the customer's goals for the year in their own words, the people and who decides what, the health of the account, the risks, and where it could grow, such as another team with the same problem. Each item gets an owner and a date. Then we'd check it with the customer, ideally with their sponsor, because a plan they haven't agreed to is only a guess. We'd meet every two weeks to update it, and before each meeting with the customer we'd agree on what each of us says, so they hear one voice. If the plan shows a risk, such as low use before a renewal, that comes first, before any talk of growth.",
      next: [
        { q: "How would you find a chance to upsell or cross-sell?", a: "From their goals and their use: a team that hits a limit, a project that needs a feature they don't have, a workaround they keep using. Bring it as a fix for their problem, with numbers, and let the account executive take the commercial part." },
        { q: "The customer asks for a feature or a date that you can't give.", a: "Say no early and with the reason. Offer the nearest thing: a workaround, a later date, or a request to the product team with their case attached. Then tell them when they'll hear back." },
        { q: "How would you grow revenue in an account you inherit?", a: "Listen before you sell: meet the people, learn why they bought it and what's in the way. MongoDB's interview asked candidates to treat a use case as if they'd just inherited the account and say what they'd learn from the customer. [[e_mdbcs]] Growth follows when the first goal is met." }
      ],
      deep: [
        "Objections about price, a competitor or security belong to the solutions side. Read the topic \"Objections and competitors\" if the loop includes a sales partner."
      ],
      basis: "frame", see: "se#t-objections" },

    { id: "a-review", group: "account", imp: "more", title: "The service or business review role play", terms: ["ebr", "executive-sponsor", "health-score"],
      why: "More important: for account jobs. Microsoft customer success account manager candidates report a service review role play and a demo of a delivery review. A guide for customer success candidates calls the mock business review the most common presentation format. [[r_qtam b_csinsider]]",
      what: "A business review is a regular meeting, often every quarter, where the TAM shows the customer's leaders what they got, what went wrong, and what comes next. People call it a QBR (quarterly business review) or an EBR (executive business review). In interviews it turns into a role play: you present a made-up review and the panel plays the customer. A guide written for customer success candidates says that a review recaps the goals, the key numbers and what they mean, the problems and openings, and the next steps. [[b_csinsider]]",
      short: "You had two goals this year: resolve incidents faster, and move the second business unit onto the platform. Time to resolve is down from about four hours to about two and a half, and the second unit is half done. One thing went wrong, the outage in March: here's what caused it and what we changed. For next quarter I suggest finishing that move by June, and for that I need a sponsor from you.",
      points: ["I start with their goals for the year, not with my numbers.", "I show a few numbers, and say what each one means for them.", "I bring the bad news early: what went wrong, what caused it and what we changed.", "I say what's next, with dates.", "I end with one decision I need from them, such as a sponsor, and not with \"Any questions?\""],
      breaks: [
        "You show every number you have, and the leaders can't tell which one matters.",
        "You hide the bad month. They know about it already, and now they don't trust the rest.",
        "Your next steps have no owner and no date.",
        "When they interrupt, you go back to your slides instead of answering."
      ],
      checks: [
        "Build a review with five parts: their goals, three numbers and what each means, what went wrong and what changed, what's next, and what you need from them.",
        "Put the bad news on the second slide, not the last.",
        "Practice with someone who interrupts with \"So what?\" and \"Why should I care?\"",
        "End with a decision for them to make, not with \"Any questions?\""
      ],
      q: "Run a short service review for this customer. We're their leadership team.",
      a: "Thank you for the time. I'll take 15 minutes and leave 10 for you. When we started this year, you had two goals: cut the time to resolve incidents, and move the second business unit onto the platform. Here's where we are. Time to resolve is down from about four hours to about two and a half, mostly because both teams now use the same alerts. The second unit is half done. Their data is moved, and their dashboards are planned for next month. One thing went wrong: the outage in March cost you most of a day. Here's what caused it, what we changed, and how you'd see it if it started again. For next quarter, I suggest three things: finish the second unit by June, train the new on-call team, and review cost, because your use has grown faster than planned. What I need from you is a sponsor for the second unit's move. Which of these matters most to you?",
      next: [
        { q: "\"Why should I care about this number?\"", a: "Tie it to their goal or their money in one sentence: \"Faster resolution means about six fewer hours of downtime a month for your stores.\" If you can't, drop the number from the deck." },
        { q: "\"We're not happy, and we're thinking of leaving.\"", a: "Don't defend. Ask what would have to be true by next quarter for them to stay, write it down in their words, and agree on how you'll show progress. Then name the person on your side who owns each item." },
        { q: "The panel interrupts every two minutes.", a: "That's part of the test. A customer success hiring guide says that panels interrupt on purpose. [[b_csinsider]] Answer the question, then say where you were: \"Good question. In short, yes. Back to the plan for next quarter.\"" }
      ],
      deep: [
        "GitLab's handbook describes executive business reviews and success plans in detail. It starts to prepare a review at least three months ahead, and builds each review on the success plan. [[e_glebr e_glsp]] For a review that comes after a bad incident, read the topic \"Talk to leaders about risk and cost\" in the guide Incidents.",
        "Microsoft candidates also report a demo of a Customer Success delivery review. [[r_qtam]] No public Microsoft page found for this site describes one. If you get that prompt, ask what it should cover, and build it like a review of the support work: what the customer used, the cases and how they went, and what to change."
      ],
      basis: "frame" },

    { id: "a-present", group: "account", imp: "more", title: "The presentation round: a mock review, onboarding or demo", terms: ["ebr", "role-play", "success-plan"],
      why: "More important: for account jobs. Elastic, MongoDB and GitLab describe such a round themselves. Candidates also report a pitch to a panel that plays the client at New Relic (2024) and a mock presentation at Cloudflare (2025). [[e_elhire e_mdbcs22 e_glcsm r_qtam]]",
      what: "Many account loops end with a presentation. Elastic's hiring page lists a panel presentation of 45 to 90 minutes with role-playing scenarios and product demos. [[e_elhire]] MongoDB has asked for a mock onboarding meeting for a new Atlas customer, with slides, a basic script and demo instructions supplied, and a prep call for feedback. [[e_mdbcs22]] GitLab's panel includes a live demonstration. [[e_glcsm]] A guide for customer success candidates lists the formats: a mock business review, a strategy presentation, \"teach me something\", and a product demo. For a 30-minute mock review, it advises about 20 minutes of talk and 10 for questions. [[b_csinsider]]",
      short: "First I'd ask who plays the customer, how long I have, and whether there's a prep call, because its feedback shows what they score. I'd build it like a real first meeting: why they bought it, what success looks like at 30, 60 and 90 days, who does what, a short demo, the risks, and the next steps with dates. I'd say my assumptions out loud, and keep a third of the time for questions.",
      points: ["I ask who plays the customer, how long it runs, and whether there's a prep call, and I use its feedback.", "I start with why they bought it, and what success looks like at 30, 60 and 90 days.", "I show who does what, on their side and ours.", "I give a short demo of the first thing their team will do.", "I end with the risks and the next steps with dates, and leave time for questions."],
      breaks: [
        "You run over time, and lose the questions, which are often what's scored.",
        "You present to the panel as interviewers, not as the customer they say they are.",
        "You fill gaps in the prompt with facts you made up, and don't say so.",
        "You skip the prep call that the company offers."
      ],
      checks: [
        "Ask the recruiter who the audience is, how long it runs, and whether there's a prep call. Take the call, and use the feedback.",
        "Plan two thirds talk and one third questions. Practice with a timer.",
        "Write your assumptions on one slide: \"I've assumed 200 users and a renewal in June.\"",
        "End with next steps, owners and dates, as you would with a real customer."
      ],
      q: "You'll present a mock onboarding for a new customer. How do you prepare, and what's in it?",
      a: "First I'd ask the recruiter who plays the customer, how long I have, and whether there's a prep call. If there is one, I'd take it and change the deck after it, because the feedback shows what they score. Then I'd build it like a real first meeting. One slide on why they bought it, in their words from the prompt. One on what success looks like at 30, 60 and 90 days, with a number for each. One on who does what, on their side and ours. Then a short demo of the first thing their team will do, because seeing it beats any slide. Then risks, such as a team that's busy with other work, and how we'd handle them. And last, the next three steps with dates. Where the prompt leaves gaps, I'd say my assumption out loud. I'd plan 20 minutes of talk for a 30-minute slot, and leave the rest for questions, because how I answer those is what they'll remember.",
      next: [
        { q: "We didn't give you enough information. What did you assume?", a: "Have the list ready, on its own slide. Say which assumption matters most, and what you'd ask the real customer to check it in the first call." },
        { q: "\"This is too technical for me.\"", a: "Stop, ask what they'd like to see, and give the one-sentence version: what it does for their team. Then go on at that level. The question \"Explain it simply\" has the method." },
        { q: "Teach us something in ten minutes.", a: "Pick a topic that you know well and that has one clear idea, such as how a data pipeline catches bad rows. Use one example, check that they follow halfway, and end with a question to them." }
      ],
      deep: [
        "MongoDB says that its customer success challenge looks at passion for technology, a strategic mindset, adaptability and coachability. Coachability is why the prep call matters: show that you used the feedback. [[e_mdbcs22]]",
        "A presentation for a sales engineer or solutions role is scored differently: more discovery and the product, less on the account. See the topic \"Presenting your own work\"."
      ],
      basis: "frame", see: "se#t-present" }
  ]);
})();

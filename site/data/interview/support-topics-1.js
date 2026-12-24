// Rounds and customers interview guide, part 3: the rounds, one by one.
// "The 15 accounts" are the support interview accounts counted in research/29-support-interview-experiences-2026-12-22.md.
(function () {
  var G = window.INTERVIEW.support;
  G.topicGroups = [
    { id: "rounds", title: "The rounds" },
    { id: "you", title: "Questions about you" },
    { id: "customer", title: "The customer" },
    { id: "account", title: "Technical account manager rounds" },
    { id: "tools", title: "Logs and evidence" },
    { id: "ready", title: "Getting ready" }
  ];
  G.topics = (G.topics || []).concat([
    { id: "r-path", group: "rounds", imp: "more", title: "The usual path, round by round", terms: ["interview-loop", "work-sample", "panel-interview", "role-play"],
      why: "More important: rounds differ from company to company, so ask before you prepare. Of the 15 support interview accounts counted for this guide, 14 had a round about the person, 9 had a multiple-choice test, and in 4 the interviewer played the customer. GitLab's published process has a written exercise and a technical interview of 90 minutes. [[e_gl]]",
      what: "Support interviews are put together from these six parts, in different orders and under different names, so ask which ones you'll get. The numbers here come from 15 accounts about support jobs at 7 companies, written between 2020 and 2024. None of them has all six parts: the writing exercise and the broken machine come from companies that publish their process. One account is advice from a Microsoft engineer who runs interviews, and 9 people applied from college. Each is one person's memory.",
      short: "I'd like to prepare for the right things, so I ask: which rounds are there, how long is each one, and who will I talk to? Is any round hands-on, and will I share my screen? Is there a writing exercise, and what may I use: my notes, the documentation, an AI tool? And if I could prepare only one thing, what would you pick?",
      points: ["Which rounds are there, how long is each one, and who will I talk to?", "Is any round hands-on, and will I share my screen or work on one of your machines?", "Is there a writing exercise, and do I do it during the call or at home?", "What may I use: my notes, the documentation, an AI tool?", "If I could prepare only one thing, what would you pick?"],
      table: { head: ["Part", "What it tests", "Examples"],
        rows: [
          ["Recruiter call", "Do you talk clearly, and do the hours fit?", "At Crest Data, the first talk was about communication and time zones. [[c_crest]]"],
          ["Multiple-choice test", "Networking, operating systems, Linux, sometimes SQL", "9 of 15, nearly all college hiring. [[c_nx21 c_nx24]]"],
          ["Technical talk", "How deep your basics go, and what you do when they end", "30 to 40 minutes at Cisco, 45 planned at Microsoft, about 2 hours at NetApp. [[c_cisco c_az c_netapp]]"],
          ["Scenario or hands-on round", "How you search for a fault while someone watches", "90 minutes at GitLab. 45 at PostHog, with no live coding. [[e_gl e_ph]]"],
          ["Writing exercise", "Can a customer act on what you write?", "GitLab gives you 6 calendar days. [[e_gl]]"],
          ["Manager, HR or team talk", "Why support, your past work, how you treat people", "14 of 15. [[c_ms2 c_sfj c_nx25]]"]
        ] },
      breaks: [
        "You prepare only the technical part. One person who was hired calls the last round, about the person, the most important one. [[c_nx25]]",
        "The order changes. One candidate expected the manager second and got the manager first. [[c_amz]]",
        "You learn the format on the day itself, because you didn't ask."
      ],
      checks: [
        "Ask the recruiter: which parts, how long, who's in the room, and do I share a screen?",
        "Ask what you may use: notes, documentation, AI tools.",
        "Write one line for each round: what does it test? Prepare that.",
        "If they offer a preparation call, take it. Someone who passed at AWS says the same. [[c_tamloop]]"
      ],
      q: "What do you ask the recruiter before the interviews start?",
      a: "I'd like to prepare for the right things, so I have a few short questions. Which rounds are there, and how long is each one? Who will I talk to: a support engineer, a manager, or both? Is any round hands-on, and will I share my screen or work on one of your machines? Is there a writing exercise, and do I do it during the call or at home? What may I use: my notes, the documentation, an AI tool? Which products does this team support most? If I could prepare only one thing, what would you pick? And one for my planning: when do you expect to decide? Before I go: is there anything on my resume that you'd like me to explain to the team?",
      next: [
        { q: "Do you have other interviews running?", a: "\"Yes, and this is the one I'd like most, because [reason]. I expect to hear from the others by [date].\" It's fine to have a deadline. Say it early." },
        { q: "What pay do you expect?", a: "\"What range do you have for this role?\" Then name yours in one sentence, and stop talking. Look up the posted range before the call. One Microsoft candidate named a figure far above what others in that country asked for, and the process ended there. [[c_msel]]" },
        { q: "Can you do the writing exercise this week?", a: "\"Yes. When does the clock start, and may I ask questions while I work on it?\"" }
      ],
      deep: [
        "GitLab, as published: the written take-home comes first (6 calendar days), then a 40-minute recruiter call, the 90-minute technical interview, a 60-minute panel with two support managers, 60 minutes with a senior manager or director, and three references. [[e_gl]]",
        "PostHog, as published: a first talk, 45 minutes of support scenarios with the team lead, 30 minutes with an executive, then a paid day of work. [[e_ph]]",
        "One support manager's five steps: a first call, a broken Linux machine with a written reply, a critique of old tickets, a talk with the manager, and a small cloud project shown to the team. [[i_process]]",
        "Google, a candidate with 4 years of experience, 2020: the first round was mostly Unix and networking, with a couple of questions on databases. There was code to read and debug, and none to write. What came in the later rounds isn't known. [[c_gtx]]",
        "Microsoft, support for Azure Linux, Europe, 2022: one technical round and one about behavior. [[c_msel]]",
        "AWS's order is in the other guides on this site. It is a phone interview first, then a loop. Amazon's own guide gives four to six interviews of 45 to 60 minutes, and support candidates mostly report four. [[a_guide]] Reports from 2025 about AWS cloud support are in the guide \"Containers and pipelines\", in its topic \"What people report about these interviews\"."
      ],
      basis: "frame" },

    { id: "r-ladder", group: "rounds", imp: "more", title: "Questions that get harder until you stop", terms: ["bar-raiser", "interview-loop", "panel-interview"],
      why: "More important: 3 of the 15 support interview accounts counted for this guide, at Google, Nutanix and NetApp, describe questions that go deeper until the candidate can't answer. Someone hired as an AWS technical account manager in 2025 saw the same. Reaching the end is part of the plan, so practice what you say there. [[c_gtse c_nx25 c_netapp c_tamloop]]",
      what: "The interviewer starts with something easy and goes one step deeper each time, until you can't answer. They may then start again with another topic. Reaching the end is part of the plan. It isn't a failure. 3 of the 15 accounts describe it. [[c_gtse c_nx25 c_netapp]] Someone who passed at AWS saw the same: the deeper they answered, the deeper the next question went. [[c_tamloop]] At Amazon, one person met it with network questions. [[c_dep21]] An AWS interviewer's public advice says it from the other side: they push every candidate until they hear \"I don't know\".",
      short: "That's where my knowledge ends, so let me show you exactly where. I know that a resolver works its way down from the root servers to the ones in charge of the name, and that each answer may be kept for a set time, the TTL. What I don't know from memory is [the exact thing], and my guess is [one sentence]. To find out, I'd run `dig +trace` and compare it with the documentation.",
      points: ["I say plainly that this is where my knowledge ends.", "I say what I'm sure of: the resolver works its way down from the root servers, and each answer may be kept for the TTL.", "I name the exact thing that I don't know from memory.", "I give one guess, and I call it a guess.", "I say how I'd find out: `dig +trace` on a real name, compared with the documentation."],
      breaks: [
        "You guess when you reach the end, and you say it as a fact. In a 2012 blog post, a Microsoft support engineer who interviewed students described two camps: people who say \"I don't know\", and people who make up a reason. For them, the first was the right answer. An AWS interviewer's public advice counts a wrong answer four times worse than \"I don't know\", and a secret search during the call as worse still.",
        "You use a big word you can't explain. Every word you say can be the next question.",
        "You give one short sentence and stop. They can't see how much more you know."
      ],
      checks: [
        "Take one topic. Write five questions about it, each deeper than the last. Answer them out loud until you stop. Learn one step past that.",
        "Have one topic where you can go very deep. For one person who was hired it was Linux. [[c_nx25]]",
        "At the end of what you know, say three things: what you're sure of, where it stops, and how you'd find out. [[c_tamphone]] Someone who passed a virtual loop believes that being honest at this point helped them get the job. [[c_dep21]]"
      ],
      q: "You've answered four questions about DNS. The fifth is more than you know. What do you say?",
      a: "That's where my knowledge ends, so let me show you exactly where. I know that my computer asks a resolver, and that the resolver works its way down from the root servers to the ones in charge of the name. I know that each answer may be kept for a set time, the TTL, and that this is why a change can look different from two places. What I don't know from memory is [the exact thing they asked]. My guess would be [one sentence], and please take it as a guess. To find out, I'd run `dig +trace` on a real name and compare it with the documentation. That takes a few minutes. If a customer had asked me, I'd tell them the part I'm sure of, and give them a time for the rest.",
      next: [
        { q: "And how does that work underneath?", a: "One more layer, if you have it. If not: \"I know what it does. How it does it, I'd have to look up.\"" },
        { q: "Are you sure?", a: "\"Here's why I think so. And here's how I'd check it.\" Don't change your answer only because they asked." },
        { q: "What if that's not it?", a: "The next idea, and what the first one's failure tells you." }
      ],
      deep: [
        "Build one ladder on paper. For a web error: What does 502 mean? Who sends it? How does a load balancer decide that a server is healthy? What happens to a request that's running while the server is taken out? How would you prove that from the logs?",
        "When they jump to another topic, that's normal. They've found your limit there and want to find the next one. One hired candidate then had a second round that went deeper into what the first one had left open. [[c_nx25]]",
        "There's a second kind of follow-up. It doesn't go deeper, it takes something away: you name a check, and they say that it isn't possible here. [[c_ms2]] For each check you like, have a second way to find out the same thing. The guide Web and mobile on this site has a table for that, under \"They take your tool away\".",
        "Some companies ask you to rate yourself in several areas first. Expect the first questions where you rated yourself highest. Someone at Amazon and another commenter wrote that in 2022. [[c_tam22]] So give a high number only to what you can go deep in.",
        "The networking guide on this site practices the same thing with network questions. It also has the very wide question: tell me everything you know about load balancers. Ask what they're after before you start. Amazon's own tips say that it's okay to ask for more information when a question doesn't give you enough. [[a_loop]]"
      ],
      basis: "know" },

    { id: "r-method", group: "rounds", imp: "more", title: "\"How do you troubleshoot?\" Your method, out loud", terms: ["triage", "repro-steps", "workaround", "root-cause"],
      why: "More important: it's the most reported topic in this site's question bank. 65 of its 481 questions from 2024 to 2026 are about troubleshooting, and reports from 2025 on Datadog, Zendesk and MongoDB support interviews ask for the method itself. 28 of 32 saved postings ask for it too. [[r_bank r_depth]]",
      what: "Many loops ask for the method itself, with no system in front of you. In this site's question bank, 65 of the 481 reported questions from 2024 to 2026 are about the troubleshooting method or a scenario that tests it, at Datadog, Zendesk, MongoDB, Microsoft, Splunk, Snowflake, ServiceNow, Meta and two county IT departments. [[r_bank]] 28 of 32 saved postings ask for it too. [[r_depth]] The follow-ups go three ways: how you keep people informed while it gets fixed, what you do with little information, and \"what else?\" until you run out.",
      short: "I say the problem back, who can't do what and since when, and ask what changed, because most faults follow a change. If people can't work, I help them first, perhaps by rolling back. Then I find the smallest test that shows the fault, and narrow it down from the outside in, one change at a time. When it works, I run that test again and write down the cause and what prevents it.",
      points: ["I say the problem back in one sentence: who can't do what, since when, and how many people.", "I ask what changed just before, because most faults follow a change.", "If people can't work, I look for a way to help them now, before I know the cause.", "I see the fault myself with the smallest test that shows it, then narrow it down from the outside in, one change at a time.", "I run that test again at the end, then write down the cause and what stops it from coming back."],
      breaks: [
        "You list tools, not steps. \"I'd check the logs\" says nothing about which logs, or why.",
        "You start to fix it before you've said what's broken, for whom, and since when.",
        "You change two things at once, so nobody knows which one helped.",
        "Your method ends at the fix. A Zendesk follow-up asked how you get it fixed while engineering and the customer stay informed. [[r_qtsea]]",
        "You give a textbook list and no example. Follow it with one real case, two minutes long."
      ],
      checks: [
        "Learn the eight steps in the part \"How to answer\" of this guide, and say them in this order: say it back, ask, stop the damage, see it, guess, narrow down, repair and test, close.",
        "Prepare one real case where your first idea was wrong, and say how the method found the real cause.",
        "Have one sentence for each kind of evidence: what a log shows, what a metric shows, what a reproduction shows.",
        "End every answer with the handover: what an engineer would need from you if you had to escalate."
      ],
      q: "How do you troubleshoot? Walk me through your method.",
      a: "I start by making sure that I'm solving the right problem. I say it back in one sentence: who can't do what, since when, and how many people. Then I ask what changed just before, because most faults follow a change. If people can't work, I look for a way to help them now, such as going back to the last version, before I know the cause. Next I try to see the fault myself, with the smallest test that shows it, because I'll run the same test at the end. Then I narrow it down one layer at a time, from the outside in: the name, the connection, the service, the app, the data. Before each check I say what I expect, and afterwards what it ruled out. I change one thing at a time. When it works, I run the first test again and look for a second fault. Last, I write two sentences for the customer and one for the team: the cause, and what stops it from coming back. If I've found nothing new for about 30 minutes, I escalate with what I've ruled out.",
      next: [
        { q: "And how do you get it fixed while the customer and the engineers stay informed?", a: "\"I own the updates, even when someone else owns the fix. The engineers get one written summary: the effect, the steps to reproduce it, what I ruled out, and one question. The customer gets an update at the time I named, with what changed since the last one. If nothing changed, I still write.\" This is the follow-up from the Zendesk report. [[r_qtsea]]" },
        { q: "It happens only sometimes. What do you collect?", a: "The exact times of a few failures, with the time zone, and of a success close to them. What differs between them: user, network, server, size of the data. Then more logging or a request ID, so that the next failure leaves a trace. One clean failure with an ID is worth more than a week of guesses." },
        { q: "What else could it be?", a: "Name one more cause, and the check that tells the two apart. If they ask again, do it again. When you run out, say so: \"Those are the causes I know. Next I'd search our known issues and ask the team that owns this part.\"" },
        { q: "Tell me about a time your usual steps didn't find it.", a: "A real case: the steps you took, the clue they missed, and what you did differently, such as reading the code, comparing a working and a failing setup line by line, or building a copy of the customer's setup. End with what you check first now. A prep vendor's guide to Microsoft support interviews lists this question. [[r_qtsec]] The topic \"Stories that end in what you learned: mistakes, feedback, growth mindset\" has the frame." }
      ],
      deep: [
        "Some loops score the same method live. GitLab's technical interview is a broken system with customer scenarios. [[e_gl]] In a Datadog report from 2026, the interviewer played a customer with a live problem, and a prep vendor says that Datadog's customer success engineer final round scores your questions, your debugging and how you calm the client. [[r_qtsed]]",
        "If the question names a product you don't know, say so and use the method anyway: \"I don't know your product, so I'll start with what the user sees and work inward.\" Microsoft's careers page says that it doesn't expect candidates to know everything, and asks them to ask clarifying questions and state their assumptions. [[e_mstips]]",
        "Expect \"what else could it be?\" more than once. In a 2021 thread about Google Cloud's technical solutions engineer interview, a reply says that the interviewers ask about each answer you give until you run out of answers, to check how well you know the topic. [[r_qtsec c_gtse]]",
        "Have a 30-second version for a phone screen: say it back, what changed, see it, narrow it down, prove the fix, close it."
      ],
      basis: "know" },

    { id: "r-broken", group: "rounds", imp: "more", title: "The broken system round", terms: ["work-sample", "mitigation", "workaround", "root-cause"],
      why: "More important: GitLab's technical interview for support engineers is built on a broken system. Datadog had a support candidate repair a broken Agent integration (2024), PagerDuty gave one a Linux exercise on a test server (2025), and candidates report a round like this at ThousandEyes and at a large cloud provider. [[e_gl r_qtsed c_te c_beops]]",
      what: "You get a machine or a web page that's broken on purpose, often in more than one place. You type, or you tell the interviewer what to type. They score how you search. GitLab's technical interview is built on this. [[e_gl]] Candidates report it at a large cloud provider and, for a reliability engineer, at ThousandEyes. [[c_beops c_te]] At Google, one person got only the spoken version. [[c_gtse]] In one support team, the engineer who runs the round is asked a single question afterwards: would you want to work on a problem with this person again? [[i_pair]]",
      short: "I start with the exact error you see, then go from the outside in, and I say what each step rules out. First the name: `dig`, once as it is and once with `@8.8.8.8`. Then the connection: with `curl -v`, refused means something answered, and a long wait means something drops our traffic. If it connects, I read the status code and the server's log, and after each fix we load the page again.",
      points: ["I start with the exact error, then go from the outside in: the name, the connection, the server.", "The name: if `dig` comes back empty as it is and with `@8.8.8.8`, the name is missing.", "The connection, with `curl -v`: refused means something answered, a long wait means something drops our traffic.", "I say what each step rules out.", "I expect more than one fault, so after each fix we load the page again."],
      table: { head: ["Version", "What happens"],
        rows: [
          ["You type", "One team shares a Linux machine with faults both easy and hidden. About an hour, then you write the reply a customer would get. [[i_process]]"],
          ["They type", "One interviewer runs any command you name on a web server that's broken at several layers. You get hints. [[i_hn]]"],
          ["You lead a junior", "The interviewer plays a new colleague who only does exactly what you say. [[i_sre]]"],
          ["Several short tasks", "Short jobs on one Linux machine, one after the other: its logs, the system itself, its speed. [[c_beops]]"]
        ] },
      breaks: [
        "You skip the first step. A third of one interviewer's candidates get stuck on the very first fault: the name doesn't exist in DNS. [[i_hn]]",
        "You suspect your own laptop for too long. One lookup against a public resolver rules it out. [[i_hn]]",
        "You run commands that aren't needed, or one that does harm. Both are on a published scoring list. [[i_exercises]]",
        "You can't say why you chose this check and not another. For example, `ping` can't test a website's port 80: it sends ICMP echo messages, and ICMP has no ports.",
        "You look at the application's log last. A candidate who wasn't hired names that as one of their mistakes.",
        "You fix what hurts and stop. They also want the cause, and how to keep it from coming back. [[i_sre]]",
        "You type in silence."
      ],
      checks: [
        "Go from the outside in: name, connection, certificate, web server, app, disk.",
        "Before each command, say what you expect. After it, say what it ruled out.",
        "After each fix, load the page again and read the new error from the start. Expect a second fault.",
        "Ask if you may look things up. Some teams allow manual pages and Google, because they score thinking, not memory. But know the basics: strong resumes failed there because the person couldn't see what was running on port 80. [[i_pair]]",
        "Keep two lists where they can see them: what I know, what I've ruled out.",
        "Finish with the two sentences you'd send the customer."
      ],
      q: "Here's a web page that doesn't load. I'll type whatever you tell me. Where do you start?",
      a: "I'd start with what you see. Please open the page and read me the exact error. Then I'll go from the outside in, and I'll say what each step rules out. First the name: please run `dig` on it, once as it is and once with `@8.8.8.8`. If both come back empty, the name is missing, and the server doesn't matter yet. If I get an address, I want to know about the connection, so please run `curl -v`. Refused means that something answered, and usually that nothing listens on that port. A long wait means that something drops our traffic. If it connects, I read the status code and go to the server's log. I expect more than one fault, so after each fix we load the page again. If I'm stuck for a few minutes, I'll tell you what I've ruled out and ask for a hint.",
      next: [
        { q: "What do you expect to see?", a: "Say it before you press Enter. A wrong guess is fine. No guess isn't." },
        { q: "You've gone quiet. What are you thinking?", a: "Read out what's on the screen, and what it rules out." },
        { q: "That check isn't possible here. What else could show you the same thing?", a: "\"What I wanted to know is whether the app is busy or waiting, and for what. `ps` and `ss -tnp` show both. After that, I look at the other side: the database, or the service it calls.\" First say what you wanted to learn, then find another way to it. The case One page never loads, and the log stays silent trains that." },
        { q: "It works now. Are we done?", a: "\"Not yet. I want to know why it broke, and that it survives a restart.\"" },
        { q: "Would you do that on a customer's server?", a: "\"Not without asking. I'd copy the file first, and tell them what I'm about to change.\"" }
      ],
      deep: [
        "One interviewer publishes what's broken in the exercise, layer by layer: the DNS name, two network rules in the cloud, the server's own firewall, the stopped web server, the address it listens on, and the certificate. Exact commands aren't required. Knowing where to look is. [[i_hn]]",
        "One published scoring list: did they find the cause, how long did it take, did they run commands that weren't needed or did harm, and was the suggested fix right and useful? [[i_exercises]]",
        "A guide for hiring reliability engineers looks at six things: the range of tools, a methodical search, a quick way to help the users now, a full fix, the root cause, and what would prevent a repeat. [[i_sre]]",
        "Someone who has sat several of these rounds usually met files that can't be changed, access rules of SELinux and typing mistakes in configuration files, now and then a missing package. [[i_faults]] `lsattr` shows if a file is locked against changes.",
        "The blocks can be short. One account of the last round at Meta describes 15 minutes for each. [[c_meta]] Practice at that length too.",
        "Some teams do it together with you: 30 minutes of live Linux, to see how you work and talk with others. [[i_team]] Small slips are normal. One interviewer learned the most from the reaction to them: a laugh and a quick repair, or no idea what just happened. [[i_slip]]",
        "A plan for 60 minutes: 5 for questions, 40 for the search, 10 for the fix and the proof, 5 for the message to the customer."
      ],
      basis: "know" },

    { id: "r-role", group: "rounds", imp: "more", title: "The customer role play", terms: ["role-play", "triage", "workaround", "known-issue"],
      why: "More important: in 4 of the 15 support interview accounts counted for this guide, the interviewer played the customer. A Datadog report from 2026 describes a live role play, and GitLab puts a customer scenario inside its technical interview. In 11 of 17 saved support engineer postings, customer calls or written updates are a core duty. [[r_qtsed r_qtsea r_depth]]",
      what: "The interviewer becomes the customer. Sometimes you get the story before the call. Sometimes they just start. 4 of the 15 accounts had one. [[c_ms2 c_sfj c_git c_nx25]] In a fifth, the task was to explain something to a client. [[c_nx24]] A Microsoft candidate in Taiwan got the situation in advance and played it in English. [[c_mstw]] Elastic says that its panel may include one. [[e_elhire]]",
      short: "Thanks for calling: nobody in your office can open the dashboard, and your boss needs it at ten, is that right? What do you see when you try, does it work for anyone outside the office, and did anything change there since yesterday? If a colleague at home can open it, could they send the numbers before ten? I'll call you at a quarter to ten with what I know, even if I'm not finished.",
      points: ["I say it back first: nobody in the office can open it, and the boss needs it at ten.", "I ask what they see, and whether it works for anyone outside the office.", "I ask what changed since yesterday, such as a new internet line.", "I help with the ten o'clock meeting first: someone who can open it sends the numbers.", "I name the time when I'll call, even if I'm not finished."],
      breaks: [
        "You solve it in your head and forget the person.",
        "You describe what you'd say. Say it.",
        "You don't ask what changed. In one account the customer had changed something just before, and only questions brought it out. [[c_nx25]]",
        "You promise something so that the call ends well."
      ],
      checks: [
        "Stay in the role until they stop it.",
        "Keep this order: say it back, ask two or three questions, say what you'll do, give a time.",
        "Always ask: does anyone else see it, and what changed just before?",
        "Expect a small push, such as \"are you sure?\". It's a calm version of a hard customer, to see if you stay steady. [[i_calm]]",
        "Practice with a friend, and tell them to interrupt you."
      ],
      q: "I'm your customer. Since this morning nobody in our office can open the dashboard, and my boss has a meeting at ten. Go.",
      a: "Thanks for calling. Let me make sure that I've got it: nobody in your office can open the dashboard, and your boss needs it at ten. Is that right? (They say yes.) Two quick questions. What do you see when you try? (\"Access denied.\") And does it work for anyone outside the office? (A colleague at home can open it.) Then the dashboard is running, and your accounts look fine. It's something about the office. Did anything change there since yesterday, such as a new internet line? (They got one last night.) That could be it. Your account has a list of addresses that may come in, and your office may have a new one now. First, your boss: could the colleague at home send the numbers before ten? Meanwhile I'll check that list. I'll call you at a quarter to ten with what I know, even if I'm not finished. Is this the best number for you?",
      next: [
        { q: "\"That's what the last person told me too.\"", a: "\"Then you've been through this once already, and I'm sorry. What happened when you tried it?\"" },
        { q: "\"Can't you just fix it?\"", a: "\"I can do this part now. For the other part we need your administrator. I'll send you the exact sentence for them.\"" },
        { q: "How do you think that went?", a: "One thing that worked, one thing you'd do differently. Two sentences." },
        { q: "You may open our docs while we talk. How do you use them without losing me?", a: "Say what you're looking for, and keep the customer with you: \"I'm opening the page on agent status. Give me ten seconds.\" Read out the one line that matters, then ask them to run it and tell you what they see. Datadog's role play in 2026 allowed the documentation: ask questions and use the docs provided. [[r_qtsed]]" }
      ],
      deep: [
        "There's usually a hidden cause. You get to it with three questions: what changed, who else has it, and since when.",
        "If it's not your first language, slow down. Short sentences sound calm.",
        "After it ends, they may switch back and ask why you asked something. Have a reason for every question."
      ],
      basis: "know" },

    { id: "r-tickets", group: "rounds", imp: "more", title: "The written ticket exercise",
      why: "More important since 2026-12-23. GitLab's written assessment and Datadog's question on how you'd write a ticket reply are in the reports of 2024 to 2026, and 11 of 17 saved support engineer postings ask for written replies or live calls. [[r_qtsea r_qtsed r_depth]]",
      what: "You get made-up tickets and write the replies. Some teams give you days, some give you an hour. Some show you an old reply and ask what you'd do better.",
      short: "I read all eight before I answer any, and note for each how many people are affected, whether they can work, and whether I know the answer already. Customers who can't work come first, with a short reply now, then the ones I can finish in minutes, then the long ones in order of damage. In the last five minutes I check my replies for a question I missed or a step I haven't tested.",
      points: ["I read all eight first, and answer none.", "For each I note how many people are affected, whether they can still work, and whether I know the answer already.", "A customer who can't work at all comes first, with a short reply now, even if the ticket is hard.", "Then the ones I can finish in a few minutes, then the long ones in order of damage.", "I keep five minutes to check my replies for a question I missed or a step I haven't tested."],
      table: { head: ["Version", "What it looks like"],
        rows: [
          ["At home", "Questions and tickets, answered in your own time. GitLab: 6 calendar days. [[e_gl]]"],
          ["A queue against the clock", "Easy and hard tickets mixed, 60 to 90 minutes, then a talk about how you did it. [[i_labs]]"],
          ["Three channels", "A phone ticket, a public forum post and a GitHub issue. [[e_crdb]]"],
          ["Critique", "An old ticket: how could the engineer have handled it better? [[i_process]]"]
        ] },
      ex: { label: "One ticket, and a reply that needs no second one",
        code: "TICKET\nSince this morning every call from our integration gets 401. Nothing changed\non our side. This is urgent.\n\nREPLY\nSubject: 401 since 08:12 UTC: the API key in use was revoked\n\nHi [name],\n\nYour calls fail because the key they send was revoked at 08:12 UTC today.\nYour account and your data are fine.\n\nWhat we saw:  1,284 calls with 401 since 08:12 UTC, all with the key ending\n              in 7f3a. The key was revoked in your admin console at 08:12.\nTo do:        1. In Settings, API keys, create a new key.\n              2. Put it where the integration reads its key, and restart it.\nTest:         curl -i -H \"Authorization: Bearer NEW_KEY\" https://api.example.com/v1/ping\n              should answer 200.\nGood to know: a call that got 401 did nothing, so you can send it again.\n\nIf it still fails, reply with the time and request ID of one failed call.\nI'll look at this ticket again at 15:00 UTC either way.",
        note: "Made up for practice. The answer comes in the first two lines, then the evidence, the steps, a test, and when they'll hear from you. The customer said that nothing changed, and the reply corrects that with a fact, not with blame." },
      breaks: [
        "You start with ticket 1, and time runs out before the urgent one.",
        "You answer the first question in a ticket and miss the second.",
        "You rush. The designer of one such test scores accuracy first, then how clear and professional it is. Half the speed of a trained colleague is plenty. [[i_labs]]",
        "On a public forum, you ask for private data."
      ],
      checks: [
        "Read every ticket once before you answer any. Note for each: how many people, how bad, how long to solve?",
        "Send short first replies to the worst ones. Then work.",
        "Write down what you assumed, and what you'd do with more time.",
        "For a critique: name one good thing, then say what the customer still can't do after reading it."
      ],
      q: "You have one hour and eight tickets. How do you spend it?",
      a: "The first five minutes, I read all eight and answer none. For each one I note three things: how many people are affected, whether they can still work, and whether I know the answer already. Then I sort. A customer who can't work at all comes first, even if the ticket is hard. They get a short reply now: what I understood, what I'm checking, and when I'll write again. Next come the ones I can finish in a few minutes, because each of those frees a customer. The long ones get the time that's left, in order of damage. If I can't finish one, I write down the next step and the open question, so a colleague can take over. In the last five minutes I read my replies again and look for two mistakes: a question I didn't answer, and a step I haven't tested. If I finish only six, I want six that are right.",
      next: [
        { q: "Why did you start with this one?", a: "\"It was the only one where the customer couldn't work at all.\"" },
        { q: "This customer has written three times. What do you notice?", a: "\"That nobody ever answered the second question. I'd start there.\"" },
        { q: "What would you do with one more hour?", a: "Read it from the list you kept while you worked." },
        { q: "Write the reply to this one ticket. You have ten minutes.", a: "The answer in the first two lines, then what you saw, the steps with a test, and when they'll hear from you. The example above has that shape. The guide Incidents has another one, with a weak version next to it, in its topic \"A written reply that needs no second one\"." },
        { q: "Your written English will be checked too. What do you watch?", a: "Short sentences, one idea each, and numbered steps. No guesses written as facts. Read it once out loud before you send it. GitLab says that its assessment checks written English as well as the technical answers. [[e_glhire r_qtsea]]" }
      ],
      deep: [
        "Things that can hide in a ticket: two problems in one message, a password in plain text, a wrong assumption, a request for a date you can't promise, and a feature that doesn't exist. Find them before you write.",
        "Score yourself on five points. Understood: did I say the problem back? Complete: is every question answered? Correct: did I test it? Next step: who does what by when? Tone: would I like to get this?",
        "Read each reply out loud, and cut a fifth."
      ],
      basis: "know" },

    { id: "r-learn", group: "rounds", imp: "less", title: "Learn something new, then explain it",
      why: "Less important: 1 of the 15 support interview accounts counted for this guide had this round, at Microsoft, and a later Microsoft candidate in Taiwan got a technical article to work from. Cockroach Labs has published an exercise like it. Our advice, not a count: practice it once, and more if the recruiter names it. [[c_ms1 c_mstw e_crdb]]",
      what: "They give you a topic you don't know and a little time. Then you explain it, or answer a ticket with it. That's close to the real job. A Microsoft group round gave ten minutes to look a topic up and three to present it, and a later candidate in Taiwan got a technical article to work from. [[c_ms1 c_mstw]] Cockroach Labs has published an exercise like this, last changed in 2019. [[e_crdb]] MongoDB said in 2021 that it checks how quickly its consulting engineers take in new information. [[e_mdbce]]",
      short: "[The feature] is for [the problem it solves], so you'd use it when [situation]. It works in three steps: [step one], then [step two], and at the end you get [result]. If it went wrong, I'd expect [the most likely fault], and I'd check [where to look] first. One thing isn't clear to me from this page, [honest question], so I'd look it up or ask a colleague before I told a customer.",
      points: ["I say what it's for, and when you'd use it.", "I explain how it works in three steps, in my own words.", "I pick one detail and say why it matters to you as the customer.", "I name the most likely fault, and what I'd check first.", "I name one thing that the page leaves open, and where I'd look for the answer."],
      breaks: [
        "You try to read everything, and then you have no time to think.",
        "You repeat the document's own words. They hear that at once.",
        "You hide what you didn't understand. A good question about it scores better."
      ],
      checks: [
        "Ten minutes: two for the headings and pictures, five for what matters, three to prepare what you'll say.",
        "Always answer the same four questions. What's it for? How does it work, in one picture? What breaks? What would I check first?",
        "End with one honest open question.",
        "Practice: take any page from a product's docs, set a timer for ten minutes, then record yourself for two."
      ],
      q: "Take ten minutes with this page, then explain it to me as if I were a customer.",
      a: "Here's what I understood. [The feature] is for [the problem it solves], so you'd use it when [situation]. It works in three steps. First [step one]. Then [step two]. At the end you get [result]. One detail surprised me: [detail]. It matters to you, because [what it means for the customer]. If it went wrong, I'd expect one of two things: [most likely fault] or [second fault]. The first thing I'd check is [where to look], and if all is well you'd see [what it shows]. One thing isn't clear to me from this page: [honest question]. I'd look for it in the reference, or ask a colleague who knows this part, before I told a customer anything about it. Shall I go through one of the steps again, or would an example help more?",
      next: [
        { q: "What didn't you understand?", a: "Name it. \"What happens when two of these run at once. The page doesn't say.\"" },
        { q: "Now explain it in one sentence.", a: "What it does, and for whom. Leave out how." }
      ],
      deep: [
        "Cockroach Labs says what its version is for: how well you learn something unfamiliar, ask questions about it, and explain it to a third person. [[e_crdb]]",
        "Look for the page's limits and exceptions first. That's where many tickets about a feature begin.",
        "An example with real numbers beats a definition. \"If you send 100 requests and the limit is 60, the last 40 get an error.\""
      ],
      basis: "frame" },

    { id: "r-code", group: "rounds", imp: "more", title: "A small script or a few SQL queries",
      why: "More important: 12 of 17 saved support engineer postings ask for scripting or reading code, and 8 of those also name SQL. In the question bank, 6 support questions are about scripts or code (Datadog, GitLab, Google, Microsoft, Twilio), and 15 are tagged SQL. 4 of the 15 support interview accounts counted for this guide had a coding task. [[r_depth r_bank]]",
      what: "How much code you meet depends on the employer. Of the 15 accounts, 4 had a coding task, 2 say outright that there was none, and the other 9 don't mention one. 6 had questions about databases or SQL. [[c_sfj c_sfi c_cisco c_nx24]] At Google in 2020, a candidate with 4 years of experience had only code to read and debug in the first round. What came later isn't known. [[c_gtx]] Hands-on tasks are often about text: read a log, count, filter. [[c_beops c_amz]] A senior role at ThousandEyes asked for a small command-line tool in 45 minutes. [[c_te]]",
      short: "First I look at five lines, because the format decides everything. Then I keep the lines where the level is ERROR, take the hour, count per hour and show the largest: `awk`, `sort` and `uniq -c`, or Python that reads line by line, so a million lines don't fill the memory. Before I trust the number, I check that the hours add up to all ERROR lines, and count lines that don't fit the format.",
      points: ["I look at a few lines first, because the format decides everything.", "I keep the ERROR lines, take the hour, count per hour and show the largest.", "I use `awk`, `sort` and `uniq -c`, or Python that reads line by line, so the memory doesn't fill.", "I check that the hours add up to all ERROR lines, and count the lines that don't fit the format.", "I compare the result with a normal hour, because 500 errors may be usual for this system."],
      ex: { label: "Which hour had the most errors? Eight lines of Python",
        code: "from collections import Counter\n\nerrors = Counter()\nwith open(\"app.log\") as log:\n    for line in log:                      # one line at a time, so a huge file is fine\n        parts = line.split()              # date, time, level, message...\n        if len(parts) > 2 and parts[2] == \"ERROR\":\n            errors[parts[1][:2]] += 1     # \"14:03:11\" -> \"14\"\nfor hour, count in errors.most_common(3):\n    print(hour, count)",
        note: "For lines such as `2026-12-22 14:03:11 ERROR payment timed out`." },
      breaks: [
        "You practice algorithm puzzles for weeks, and then you can't count lines in a log.",
        "You start to type before you've said what it should print.",
        "You forget the empty file, the short line and the last hour.",
        "You start before you've understood the text. A Stripe candidate found the code easy and the long task hard to read, because they were nervous. The given tests passed. Then the interviewer tried other inputs. [[c_st]]"
      ],
      checks: [
        "Be able to do three things without looking them up: read a file line by line, count by a key, print the top three.",
        "In SQL: `JOIN`, `GROUP BY`, `HAVING`, a missing value and a duplicate.",
        "Read the task twice and say it back. Then say the plan, write a small piece, run it, and go on.",
        "Try an odd input yourself before they do: nothing, one line, a broken line.",
        "If you only have to read code, go line by line and say what each line does. [[c_gtx]]",
        "At the end, say what you'd add if it ran every day: a test, a log line, an alert."
      ],
      q: "Here's a log file with a million lines. Which hour had the most errors? Talk me through it.",
      a: "First I look at five lines, because the format decides everything. I see a date, a time, a level and a message. My plan: keep the lines where the level is ERROR, take the hour, count per hour, show the largest. On the command line that's one line with `awk`, `sort` and `uniq -c`. In Python I'd read the file line by line, so a million lines don't fill the memory, and count in a dictionary. Before I trust the number, I check two things. Do all the hours together add up to the number of ERROR lines? And are there lines that don't fit the format, such as the rest of a long error message? I'd count those and tell you how many I skipped. Then I'd give you the hour, the count, and how that compares with a normal hour, because 500 errors may be usual for this system.",
      next: [
        { q: "The file has 50 gigabytes. Does that still work?", a: "\"Yes, it reads one line at a time. It'll take a while, so I'd test it on the first million lines.\"" },
        { q: "How would you test it?", a: "\"Ten lines where I know the answer, and one of them broken.\"" },
        { q: "Can you make it faster?", a: "\"I'd measure first. Then do less work: filter early, read the file once.\"" }
      ],
      deep: [
        "When the posting names a language, expect questions about the language itself. One Salesforce account is mostly Java, down to threads and collections. A Microsoft web apps candidate lists about 50 questions over two rounds, many of them on .NET. [[c_sfj c_ms2]]",
        "Ask the recruiter whether you'll write code or read it. At Google, two employees gave different answers within two weeks in 2021: easy to medium puzzles, and then only code to read. [[c_gq]]",
        "SQL worth practicing for support: the newest row for each customer, customers with no orders, finding duplicates, and a total that doubles after a `JOIN`.",
        "A shell loop counts as code too. An Amazon candidate wrote small shell scripts for everyday work on a server. [[c_amz]]"
      ],
      basis: "know" },

    { id: "r-trial", group: "rounds", imp: "skip", title: "Build something, or work a paid day",
      why: "Can skip: read it only if the recruiter says there's a project to present or paid trial work. A few companies do this: PostHog publishes a paid day of work, one support manager describes a small cloud setup shown to the team, and Automattic's hiring page describes a trial of up to 20 hours for some roles. [[e_ph i_process e_auto]]",
      what: "A few companies end with a small project that you present, or with paid trial work. PostHog pays 1,000 USD for one full day of tickets and technical work, and gives you more than anyone could finish. [[e_ph]] One support manager asks for a small cloud setup, an hour or two of work, shown to the team. [[i_process]] Automattic's hiring page says that some roles have a practical test, or a trial of up to 20 hours on real work. [[e_auto]] Skip this unless the recruiter says that there is one.",
      short: "I'd spend the first half hour choosing: I read everything once and ask what a good day would look like to you. Customers who can't work come first, then one larger thing I can finish, not three half done. I'd tell you early what I chose, what I left and why, and send a short note around midday: done, doing, stuck. For everything I didn't reach, I'd write one line on what I'd do first.",
      points: ["I spend the first half hour on the choice, and ask what a good day would look like to you.", "Customers who can't work come first.", "Then I take one larger thing I can finish, not three that are half done.", "I say early what I chose, what I left and why, so you can correct me.", "I send a midday note (done, doing, stuck), and write one line for everything I didn't reach."],
      breaks: [
        "You try to finish everything. Choosing what matters is the test. [[e_ph]]",
        "You go quiet for hours.",
        "You don't write down what you left out, so nobody can give you credit for it."
      ],
      checks: [
        "Set up the product before the day starts. [[e_ph]]",
        "Ask early: what would a good result look like to you?",
        "Send a short note at midday: done, doing, stuck.",
        "Keep a list called \"With more time\"."
      ],
      q: "You have one day and more work than fits into it. How do you choose?",
      a: "I'd spend the first half hour on the choice itself. I read everything once, and I ask what a good day would look like to you. Then I sort by who's waiting. Customers who can't work come first, so I'd take those tickets before anything that improves next month. After that I pick one larger thing where I can show a finished result, not three that are half done. I'd tell you what I chose and what I left, and why, so you can correct me early. Around midday I'd send a short note: done, doing, stuck. For everything I didn't reach, I'd write one line on what I'd do first. At the end, you should be able to see what I did, what I decided, and what I'd do tomorrow, without asking me.",
      next: [
        { q: "Why did you leave this out?", a: "\"It helps next month. These three customers needed help today.\"" }
      ],
      deep: [
        "PostHog's advice for its day: ask early, share progress and blockers, stop after 8 to 10 hours, write down your assumptions, and open at least one pull request. [[e_ph]]",
        "At AWS in Japan, a beginner's process in 2024 had a design to draw up at home and a five-minute talk about it. The questions after that were about reasons, limits and security. [[c_jp]]",
        "Unpaid exercises should be short. One support manager calls more than an hour or two too long, and says that real work should be paid. [[i_exercises]] You may ask how much time they expect."
      ],
      basis: "know" }
  ]);
})();

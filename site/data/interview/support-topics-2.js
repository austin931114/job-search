// Rounds and customers interview guide, part 4: questions about you.
// Text in [square brackets] is a blank to fill with your own facts. No answer here describes a real person.
(function () {
  var G = window.INTERVIEW.support;
  G.topics = (G.topics || []).concat([
    { id: "y-why", group: "you", imp: "more", title: "Why support, and not development?", terms: ["on-call", "follow-the-sun", "swarming"],
      why: "More important: 10 of the 15 support interview accounts counted for this guide were asked why they want this work, or had a developer's background pointed out. In the question bank, 15 of 481 questions from 2024 to 2026 carry the tag for why this company or role, at Google, Microsoft, Apple and MongoDB among others. [[r_bank]]",
      what: "10 of the 15 accounts were asked why they want this kind of work, or had a developer-style resume pointed out. In 5 of them it was clearly about the development background. [[c_ms2 c_nx21 c_nx23 c_nx25 c_netapp]] The worry behind it: will you be bored, and will you leave? One support manager wants every hiring process to find out whether you even want to deal with customers. [[i_process]]",
      short: "What I like most is when something is broken, someone is waiting, and I find out why. In [your last role] I [one real example], and that gave me more than the feature I was building. I can read the code and the logs, reproduce a bug, and hand your engineers a report they can use. I know I'd write less new code, and this isn't a stop on the way to something else.",
      points: ["I say what I like most: something is broken, someone is waiting, and I find out why.", "I give one real example: who had the problem, what I found, and what they could do afterwards.", "I say what I'd give up: less new code, and some questions answered more than once.", "I say what I bring: I read code and logs, reproduce a bug, and hand engineers a report they can use.", "I say why this isn't a stop on the way to something else, and what I did to be sure, such as using the product."],
      breaks: [
        "\"I couldn't find a developer job.\" Even when it's true, it says that you'll leave.",
        "\"It's a way into the company.\" The same problem.",
        "\"I like helping people\", with no example. Everybody says it.",
        "You're not ready for it. One person who reached the last round and wasn't hired gave the developer profile as one of the reasons. [[c_nx21]]"
      ],
      checks: [
        "Answer three questions for yourself. What do I like about this work? What have I done that's like it? What do I bring because I can code?",
        "Use one real moment when you helped someone with a technical problem, and what they could do afterwards.",
        "Say what you did to check that you'd like the job: used the product, read a support team's handbook, talked to someone who does it.",
        "Don't talk development down. You're choosing something. You aren't running away.",
        "You're not a strange case. Elastic's support director names developers who want more contact with people as one of the usual kinds of hire. [[i_sager]] Former developers at GitLab and MongoDB describe the move. [[j_gldev j_mdbts]]"
      ],
      q: "Your resume looks like a developer's. Why support?",
      a: "I understand why you ask, so let me be direct. The part of my work I like most is when something is broken, someone is waiting, and I find out why. In [your last role] I [one real example: who had the problem, what you found, what they could do afterwards]. I got more out of that than out of the feature I was building that week. In development I had days like that now and then. In support, it's the job. I know what I'd give up: I'd write less new code, and I'd answer some questions more than once. What I bring is that I can read the code and the logs myself, reproduce a bug, and hand your engineers a report they can use. To be sure, I [what you did: used your product, read how your support team works, talked to someone who does this]. So this isn't a stop on the way to something else.",
      next: [
        { q: "And if a developer job opens here in a year?", a: "\"I'd want to be good at this first. What I look for is hard problems, and people who need them solved. That's here.\"" },
        { q: "What won't you like about support?", a: "Something true and small, and what you do about it." },
        { q: "What did your friends say about this change?", a: "The honest version. It's a friendly way to ask if you've thought it through." },
        { q: "Why DevOps or cloud work, then, and not support?", a: "The same frame works. Name the part of your past work that's already like it, give one real example, and say what you'd give up. For a data engineer that's often the pipelines you kept running, the failures you debugged at night, and the scripts that made a manual step go away. Then say which part you want more of: building the platform, or keeping it running." }
      ],
      deep: [
        "What a former developer at GitLab says they like: following a problem through its twists, and becoming the expert for one part of the product. [[j_gldev]]",
        "A test to run on yourself: do you enjoy talking with people as much as digging into code, and finding a cause as much as building a feature?",
        "The old skills still count. The GitLab engineer built a browser extension that sorted the files from customers' tickets for the whole team. [[j_gldev]]",
        "Read the other side as well. Support can feel closer to a service job than to solving interesting technical problems, and some people leave for that reason. Know which part you'd find hard, and say it before they do."
      ],
      basis: "frame",
      own: "Put in one real person and one real problem. This answer stands or falls with the example." },

    { id: "y-resume", group: "you", imp: "more", title: "Your resume, line by line", terms: ["star-method", "panel-interview", "interview-loop"],
      why: "More important: 10 of the 15 support interview accounts counted for this guide had questions about the person's own resume or projects, and in one that was the whole technical round. In the question bank, 37 of 481 questions from 2024 to 2026 ask about the resume, the person or a project. [[c_crest r_bank]]",
      what: "10 of the 15 accounts had questions about the person's own resume or projects. In one, that was the whole technical round. [[c_crest]] In another, nearly all of the last round. [[c_nx25]] A Microsoft engineer who runs these interviews says that the technical questions come from the resume, so know every item on it in depth. [[c_az]]",
      short: "I'll take [project]: it did [what, and for whom], and my part was [what I did myself]. One day [what went wrong, as the user saw it]. My first idea was [idea], but my test showed that it was wrong, and [the log line, the number or the comparison] gave the real cause away. I fixed it by [fix], then added [a test or an alert], and next time I'd [one change].",
      points: ["I name the project in one sentence: what it did, and for whom.", "I say what I did myself, and what a colleague did.", "I say what went wrong, as the user saw it.", "I tell my first idea, how I tested it, and what gave the real cause away.", "I end with the fix, what I added afterwards, and what I'd do differently."],
      breaks: [
        "A tool you used once, three years ago. That's the one they'll pick.",
        "\"We built\" in every sentence. They can't tell what you did.",
        "A number you can't explain."
      ],
      checks: [
        "Print it. For every line, answer five questions. What was it for? What did I do myself? What broke? How did I find out? What would I change?",
        "Mark each tool: used daily, used sometimes, tried once. When they ask, say which.",
        "Take out what you couldn't talk about for three minutes. A Cisco candidate's advice is never to list something you don't know. [[c_cisco]]",
        "Prepare one project as a two-minute story about a fault, not about features."
      ],
      q: "Pick one project from your resume and tell me how it broke.",
      a: "I'll take [project], because it taught me the most. It was [what it did, and for whom, in one sentence]. My part was [what you did yourself], and [role of a colleague] did [their part]. One day, [what went wrong, as the user saw it]. My first idea was [idea], because [reason]. I tested it by [check], and it was wrong. What gave the answer away was [the log line, the number, or the comparison]. The cause was [cause]. I fixed it by [fix], and it took [time]. Afterwards I added [a test, an alert or a note], and [what happened since]. If I did it again, I'd [one change], because [reason]. The tool I know best from this project is [tool], so please go as deep there as you like. [Other tool] I only touched, and I'd have to look things up.",
      next: [
        { q: "What did the others on the team do?", a: "Name the roles and what each one did. Then yours again." },
        { q: "Why did you choose this tool?", a: "What else you looked at, and one thing about it that you regret." },
        { q: "How did you measure that number?", a: "Where it comes from, from when to when, and what it doesn't show." },
        { q: "Introduce yourself in under a minute.", a: "Three sentences: what you do and for how long, one result with a number, and why this job. Then stop, and let them choose where to go. Practice it with a timer. The one-minute version is harder to write than the two-minute one." },
        { q: "What do you do day to day in your current or last job?", a: "Three real tasks, in the order of the time they take, each with its tool. Expect them to pick one and go technical. In a 2024 Microsoft support report, this question opened the technical round, and in an older one it led straight into how you'd troubleshoot sign-in problems. [[r_qtsec]] So name only tasks that you can go deep on." }
      ],
      deep: [
        "One page for each project, five lines: what it was for, my part, one fault, one number, one thing I'd do differently.",
        "Follow each tool one level down. If the resume says Docker, expect: what's the difference between an image and a container, where do the logs go, what happens to the data when it stops?",
        "A gap or a short job isn't a secret. One true sentence, then what you did with the time."
      ],
      basis: "frame",
      own: "Write it down once with every blank filled. Then tell it from memory, not from the page." },

    { id: "y-stories", group: "you", imp: "more", title: "Stories about people", terms: ["star-method", "bar-raiser", "interview-loop"],
      why: "More important: 14 of the 15 support interview accounts counted for this guide had a round, or part of one, about the person. In the question bank, 33 of 481 questions from 2024 to 2026 ask for stories, such as a conflict, a hard project or a difficult customer, at Google, Meta, Datadog and Microsoft among others. [[r_bank]]",
      what: "14 of the 15 accounts had a round, or part of one, about the person: with a manager, HR or a director. Themes that came up: an upset customer (twice), feedback, a colleague who's wrong, and working with other teams. [[c_ms2 c_git c_sfj c_az]] At Amazon, such questions come in nearly every round, and one of them was about a conflict. [[c_amz]] One person who passed there prepared 22 stories and used 13. [[c_tamloop]] Another wrote 26 and used 16, none of them twice. [[c_nde]]",
      short: "In [role], I had promised [who] that [what] would be ready by [when], and it wouldn't be. I called them the same day and started with the news, not the reasons: the new date, and what they could use until then. I said which part was my fault, asked what hurt most about the delay, and [what I did for exactly that]. In the end [the result], and since then I [what I changed].",
      points: ["I set the scene: what I had promised, to whom, and by when.", "I told them the same day, while they could still do something about it.", "I started with the news and the new date, not with the reasons.", "I said which part was my fault, and asked what hurt most about the delay.", "I end with the result, and what I've done differently since then."],
      breaks: [
        "One story for every question.",
        "A story with no ending. What happened, and what did you do differently after that?",
        "\"We\" from start to end. Amazon's own tips ask for your part, with \"I\" instead of \"we\", even for work in a team. [[a_loop]] An AWS interviewer's public advice has a test for it: if you hadn't been there, what would have been different?",
        "A weakness that's really a compliment to yourself.",
        "You blame a colleague or a customer."
      ],
      checks: [
        "Eight real situations cover most themes: an upset customer, a conflict, a mistake, feedback, a hard fault, too much to do, learning fast, helping a colleague. For Amazon, prepare more.",
        "Write each one in four lines: the situation, your task, what you did, the result. Then say it out loud.",
        "Say \"I\" for what you did, and \"we\" for what the team did.",
        "End with the other person: what could they do afterwards that they couldn't before?"
      ],
      q: "Tell me about a time when you had to give someone bad news.",
      a: "In [role], I had promised [who] that [what] would be ready by [when]. On [day] I found out that it wouldn't be, because [reason in plain words]. My task was to tell them early enough that they could still do something about it. I called them the same [morning or day], and I started with the news, not with the reasons: \"It won't be ready on [day]. It will be [new date], and here's what you can use until then.\" Then I explained in two sentences what had happened, and which part was my fault: [your part]. They were [how they reacted]. I asked what hurt most about the delay. It was [answer], so I [what you did for exactly that]. In the end, [the result]. Since then I [what you changed, such as giving a date only after a test run].",
      next: [
        { q: "What would you do differently today?", a: "One concrete thing, and a time when you've done it since." },
        { q: "What exactly did they say?", a: "The real words, if you remember them. It makes the story yours." },
        { q: "Tell me about a conflict with a colleague.", a: "Pick a disagreement about the work, not about a person: a design, a priority, a deadline. Say what each side wanted, and why theirs made sense too. Then what settled it: data, a small test, or asking the person who decides. End with how you work together now." },
        { q: "Tell me about a time you had little help, or worked on your own.", a: "Show how you got unstuck without waiting: what you read, what you tried, whom you asked, and when. Name the moment you did ask, because on your own doesn't mean never asking. Datadog support asked this in 2024, and an Apple reliability hiring manager and a county analyst interview in 2025. [[r_qtsed r_qsre r_qit]]" },
        { q: "Our values are on our website. Tell me about a time you showed one of them.", a: "Before the interview, write each value next to one of your stories. In the answer, name the value in the first sentence, tell the story in STAR order, and end with what it changed. Etsy's reliability loop had a round tied to its core values. [[r_qsre]]" }
      ],
      deep: [
        "At Amazon, each round is built on two or three principles, so the same story shouldn't come twice. [[c_amz]]",
        "The stories can decide it. One person with an offer for an entry-level AWS support role says that the technical interviews went poorly, and that practicing the behavioral answers got them the job. [[c_l4]]",
        "Someone hired for AWS support from college saw others who knew their networks well fail in the round about the person. [[c_csa21]]",
        "The follow-ups in an AWS interviewer's public advice: what else could you have done, what was the hard part, what did it change, what did you give up for it, and what would you change today? Have those five answers for each story.",
        "Have a story about a conflict with a colleague. Google, Meta and Bloomberg reliability loops and a desktop support interview asked for one in 2024 to 2026. One Google round of this kind ran to about ten questions: conflict, ownership, unclear goals, hard decisions. [[r_qsre r_qit]]",
        "No story fits the question? Say so, and ask for another one. The person with the 26 stories did that once, and got the offer. [[c_nde]]",
        "The stories don't wait for their own round. One person at AWS was asked for three of them in the middle of the round on technical depth. [[c_tamloop]] Practice the jump: a technical answer, then a story, without a break.",
        "Next to each story, write the two themes it fits. Then you can move it when a question surprises you.",
        "Practice with interruptions. Real interviewers cut in with questions, and you need to find your way back."
      ],
      basis: "frame",
      own: "Choose news that was partly your fault. It shows more than news from somebody else." },

    { id: "y-reflect", group: "you", imp: "more", title: "Stories that end in what you learned: mistakes, feedback, growth mindset", terms: ["star-method", "star-r", "growth-mindset"],
      why: "More important: Microsoft's careers page asks for answers in STAR(R) order, and the last R is Reflection. A Meta production engineer loop in 2025 asked for a story much like this one, and Microsoft, Capital One and Chick-fil-A reports ask about missed targets, changing requirements and feedback. [[e_mstips r_qsre r_qtam r_qdev r_qit]]",
      what: "Some questions want the lesson more than the success: a time you were wrong, missed a target, got hard feedback, or had to change course. Microsoft's careers page asks candidates to answer in STAR(R) order: Situation, Task, Action, Result and Reflection. It names growth mindset among the traits it looks for, and describes it as true learners who pick up new skills fast. [[e_mstips]] In the reports and prep guides collected for this site, questions like these came up for Meta, Microsoft, Google, Capital One and an IT employer in 2024 to 2026. [[r_qsre r_qtam r_qdev r_qit]]",
      short: "In [role], I was sure that [my view], and I convinced [who] to go with it. Then [a number, a failure or a user] showed I was wrong, and I said so the same day, with the data and a new suggestion. We [what we changed], and it cost us [time or money]. I hadn't tested it on [what I skipped], so now I [the habit], and last time it caught [what it caught].",
      points: ["I say what I was sure of, why, and whom I convinced.", "I say what showed me that I was wrong: a number, a failure or a user.", "I told them the same day, in plain words, with what I suggested instead.", "I say what we changed, what it cost, and the result.", "I end with one habit I have since then, and a later time when it helped."],
      breaks: [
        "A mistake that was really someone else's, or one so small that it says nothing.",
        "The story ends at the result. The Reflection is what they listen for: what you've done differently since.",
        "A lesson in general words, such as \"I learned to communicate better\". Name the habit.",
        "You sound defensive about the feedback, or you agree with it only to look good."
      ],
      checks: [
        "Choose three stories: a time you were wrong after you'd convinced others, a target you missed, and feedback that you didn't like at first.",
        "For each, write the Reflection as one habit and one later time when you used it.",
        "Say the mistake early and plainly, in the first two sentences. Spend most of the time on what you did about it.",
        "For Microsoft, read the other traits on the same page: customer obsession, One Microsoft, diverse and inclusive. [[e_mstips]] Match one story to each."
      ],
      q: "Tell me about a time you were sure you were right, convinced others, and then found out you were wrong.",
      a: "In [role], we had to choose [the decision]. I was sure that [your view], because [your reason], and I convinced [who] to go with it. Two weeks later, [what showed that you were wrong: a number, a failure, a user]. My task then was to say so quickly, before more work was built on it. I told [who] the same day: \"I was wrong about [point]. Here's what the data shows, and here's what I suggest now.\" We [what you changed], and it cost us [time or money]. In the end, [the result, with a number]. Looking back, my reason wasn't the problem. I hadn't tested it on [what you skipped] before I argued for it. Since then, before I push for a decision, I [the habit, such as running a small test or asking who would disagree]. The last time I did that was [later example], and it caught [what it caught].",
      next: [
        { q: "What did you learn from it?", a: "One habit, not a feeling, and a later time when you used it. \"Since then I test the idea on one real case before I argue for it. Last month that showed me I was wrong before anyone else had to.\"" },
        { q: "Tell me about feedback that was hard to hear.", a: "The feedback in the words you heard it, how you reacted at first, and what you checked to see whether it was right. Then the change, and how you know that it worked, such as asking the same person a month later." },
        { q: "You missed a target. What did you do?", a: "When you saw it coming, whom you told and how early, and what you cut or changed. Then the number you reached, and what you changed so that the next target is real. A target that nobody heard about until the deadline is the weak version." },
        { q: "The goal or the requirements changed halfway. What did you do?", a: "What changed and when, what it cost, what you kept and what you dropped. Show that you asked early what the new goal was, and told people the new date. Capital One asked this in a 2025 DevOps loop. [[r_qdev]]" },
        { q: "Did you ever change a customer's mind?", a: "With evidence they could check themselves: a test, a number from their own system, or a small trial. End with whether you turned out to be right, and say so if you weren't." }
      ],
      deep: [
        "Microsoft also says that candidates may be asked how they'd approach a role-related task or scenario, that they should ask clarifying questions and state their assumptions, and that it doesn't expect them to know everything. [[e_mstips]] A growth mindset fits there too: say what you'd learn first, and how.",
        "Amazon asks similar questions under its Leadership Principles. The Amazon material on this site covers them, so don't prepare a second set of stories. Prepare a second ending.",
        "The extra R costs ten seconds. Ending every story with one sentence of reflection answers the most common follow-up before they ask it."
      ],
      basis: "frame",
      own: "Use a real mistake. A made-up one has no detail, and the follow-up questions find that out." },

    { id: "y-product", group: "you", imp: "more", title: "Homework on the product",
      why: "More important: 13 of 17 saved support engineer postings ask for knowledge of their own product, or work that needs it, and 36 of 481 questions in the question bank are about the employer's product, 26 of them from support jobs. 4 of the 15 support interview accounts counted for this guide were asked about the company or its products. [[r_depth r_bank c_sfj c_nx21 c_cisco c_netapp]]",
      what: "4 of the 15 accounts were asked what they knew about the company or its products. [[c_sfj c_nx21 c_cisco c_netapp]] Elastic's support director calls it the number one frustration when someone doesn't know what the software does, and suggests that you download it and dig in before the interview. [[i_sager]] It's also the cheapest preparation there is.",
      short: "As I understand it, [product] helps [who] to [do what], so that they don't have to [the painful way]. I opened the free plan and did [the first real task]: I liked [one specific thing], and I got stuck at [one specific thing]. I also read recent threads in your forum, and many of them are about [theme]. What I couldn't find out from outside is [honest question].",
      points: ["I say what it does and for whom, in one sentence.", "I say what I did myself: opened the free plan and finished a first real task.", "I name one thing I liked and one place where I got stuck.", "I say what people struggle with in the public forum.", "I end with one honest question that I couldn't answer from outside."],
      breaks: [
        "You've read the home page, and you can't say who uses the product or what for.",
        "You only praise it. What confused you is more interesting to them."
      ],
      checks: [
        "Take two hours. Open the free plan, do the first tutorial, then break something on purpose and read what the error says.",
        "Read ten recent threads in its public forum. What do people struggle with? One person who got hired at Automattic in 2015 had done this.",
        "Read the last three incidents on its status page.",
        "Have two sentences ready: what it is, and who needs it. For Cisco, one candidate also had to name competitors. [[c_cisco]]"
      ],
      q: "What do you know about our product?",
      a: "As I understand it, [product] helps [who] to [do what], so that they don't have to [the painful way]. I opened the free plan and did [the first real task]. It took me about [time]. What I liked was [one specific thing]. Where I got stuck was [one specific thing]: I expected [this], and it did [that]. I found the answer in [the docs or the forum], and I think that other new customers stumble there too. I also read some recent threads in your forum, and many of them are about [theme]. If I worked here, I'd want to know that part really well. What I couldn't find out from outside is [honest question]. How does your team see that?",
      next: [
        { q: "Who else does this?", a: "Two names, and one honest difference." },
        { q: "What would you change about it?", a: "The thing that stopped you, and what you'd expected instead." }
      ],
      deep: [
        "Homework doesn't replace method. MongoDB said in 2021 that its consulting interviews dig into how you attack problems and use what's at hand. [[e_mdbce]]",
        "Read how their support works before you ask about it. Look for the plans, the response times and the hours."
      ],
      basis: "frame" },

    { id: "y-ai", group: "you", imp: "less", title: "AI: what you may use, and what to say about it",
      why: "Less important: it takes one question to the recruiter, not study time. Ask it before the first round, because the rules differ: Datadog allows no AI in live or technical interviews unless it tells you in advance, and PostHog allows it on its trial day. [[e_ddai e_ph]]",
      what: "Several companies now publish a rule, and the rules differ. Datadog allows no AI in live or technical interviews unless it tells you in advance. A take-home must be your own work, and you must be able to explain it. [[e_ddai]] Elastic is fine with AI while you prepare, and wants the conversations to be between people. [[e_elai]] PostHog allows AI on its trial day and looks at how well you use it. [[e_ph]] A report from Microsoft in Taiwan, 2023, says that using ChatGPT was not allowed. [[c_mstw2]] How you'd use it in the job itself is in the guide Incidents on this site.",
      short: "Yes, as a practice partner: it [what it did, such as playing a customer and asking follow-up questions]. [Say only what's true: I wrote my answers myself, and I looked up its facts, because it was wrong about one real example.] Right now I have [what's really open] in front of me. If an exercise allows AI, I'll say when I use it and what I checked.",
      points: ["I start with a straight yes or no.", "I say what I used it for, such as playing a customer and asking follow-up questions.", "I say what I didn't let it do, such as writing my answers, only if that's true.", "I say which of its facts I looked up, only if I did, with one real example where it was wrong.", "I say what's open in front of me now, and that I'll tell them if I use it where they allow it."],
      breaks: [
        "You assume. The rule can change from round to round.",
        "You hand in something you can't explain.",
        "Your eyes move to a second screen after every question."
      ],
      checks: [
        "Ask before the first round: \"What's your rule on AI in this process?\"",
        "If it's allowed, say what you used it for, and what you checked yourself.",
        "If it isn't, close it. A gap that you admit costs less than a rule that you broke.",
        "Don't paste the company's exercise, or a customer's data, into a public tool."
      ],
      q: "Did you use AI to prepare for this interview?",
      a: "Yes, and I'll tell you how. I used it as a practice partner. It played a customer, and it asked me one follow-up question after another until I got stuck, because my friends don't have time for that every evening. I also let it read one of my stories and tell me where it got boring. What I didn't do is let it write my answers. I tried that once, and [what was wrong: it sounded like somebody else, or it said something I never did]. When it told me facts about [a product or a protocol], I looked them up. It was wrong about [one real example]. Right now I have [my resume and a blank page] in front of me, and nothing else is running. If there's an exercise where you allow it, I'll say when I use it and what I checked. How does your team use it?",
      next: [
        { q: "The tool gives you a wrong answer. How do you notice?", a: "\"I try it on a case where I know the answer, and I look up any setting it names.\"" },
        { q: "Won't AI do this job soon?", a: "\"It takes the questions that many people have asked before. What's left is the case that nobody has written down yet, with a customer who's waiting. That's the part I want.\"" }
      ],
      deep: [
        "Elastic says that it uses monitoring tools during hiring to find people who use AI for an unfair advantage. [[e_elai]]",
        "A company that sells support software sees it like this: AI takes the simple, frequent questions first, and what stays is closer to an investigation. So they advise learning logs, request IDs, status codes and APIs. [[j_plain]] They have something to sell, but it fits the postings.",
        "Good uses while you prepare: let it play the customer, let it ask you five follow-ups, let it find the weak sentence in your story. Someone who was hired at Meta practiced theory questions that way, by voice. [[c_meta]]"
      ],
      basis: "frame" }
  ]);
})();

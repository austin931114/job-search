// Rounds and customers interview guide, part 4: questions about you.
// Text in [square brackets] is a blank to fill with your own facts. No answer here describes a real person.
(function () {
  var G = window.INTERVIEW.support;
  G.topics = (G.topics || []).concat([
    { id: "y-why", group: "you", imp: "more", title: "Why support, and not development?", terms: ["on-call", "follow-the-sun", "swarming"],
      what: "10 of the 15 accounts were asked why they want this kind of work, or had a developer-style resume pointed out. In 5 of them it was clearly about the development background. [[c_ms2 c_nx21 c_nx23 c_nx25 c_netapp]] The worry behind it: will you be bored, and will you leave? One support manager wants every hiring process to find out whether you even want to deal with customers. [[i_process]]",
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
        "You're not a strange case. Elastic's support director names developers who want more contact with people as one of the usual kinds of hire. [[i_sager]] Former developers at GitLab, MongoDB, Sonar and CircleCI describe the move. [[j_gldev j_mdb j_sonar j_circle]]"
      ],
      q: "Your resume looks like a developer's. Why support?",
      a: "I understand why you ask, so let me be direct. The part of my work I like most is when something is broken, someone is waiting, and I find out why. In [your last role] I [one real example: who had the problem, what you found, what they could do afterwards]. I got more out of that than out of the feature I was building that week. In development I had days like that now and then. In support, it's the job. I know what I'd give up: I'd write less new code, and I'd answer some questions more than once. What I bring is that I can read the code and the logs myself, reproduce a bug, and hand your engineers a report they can use. To be sure, I [what you did: used your product, read how your support team works, talked to someone who does this]. So this isn't a stop on the way to something else.",
      next: [
        { q: "And if a developer job opens here in a year?", a: "\"I'd want to be good at this first. What I look for is hard problems, and people who need them solved. That's here.\"" },
        { q: "What won't you like about support?", a: "Something true and small, and what you do about it." },
        { q: "What did your friends say about this change?", a: "The honest version. It's a friendly way to ask if you've thought it through." }
      ],
      deep: [
        "What former developers say they like. At Sonar: learning something new with the next ticket, where the old job meant building one more similar service. At GitLab: following a problem through its twists, and becoming the expert for one part of the product. [[j_sonar j_gldev]]",
        "A test from someone who went from eight years of software engineering to support at CircleCI: do you enjoy talking with people as much as digging into code, and finding a cause as much as building a feature? [[j_circle]]",
        "The old skills still count. The GitLab engineer built a browser extension that sorted the files from customers' tickets for the whole team. [[j_gldev]]",
        "Read the other side as well. An engineer left AWS support after about 15 months. They'd expected interesting technical problems, and it felt closer to a service job. [[j_leo]] Know which part you'd find hard, and say it before they do."
      ],
      basis: "frame",
      own: "Put in one real person and one real problem. This answer stands or falls with the example." },

    { id: "y-resume", group: "you", imp: "more", title: "Your resume, line by line", terms: ["star-method", "panel-interview", "interview-loop"],
      what: "10 of the 15 accounts had questions about the person's own resume or projects. In one, that was the whole technical round. [[c_crest]] In another, nearly all of the last round. [[c_nx25]] A Microsoft engineer who runs these interviews says that the technical questions come from the resume, so know every item on it in depth. [[c_az]]",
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
        { q: "How did you measure that number?", a: "Where it comes from, from when to when, and what it doesn't show." }
      ],
      deep: [
        "One page for each project, five lines: what it was for, my part, one fault, one number, one thing I'd do differently.",
        "Follow each tool one level down. If the resume says Docker, expect: what's the difference between an image and a container, where do the logs go, what happens to the data when it stops?",
        "A gap or a short job isn't a secret. One true sentence, then what you did with the time."
      ],
      basis: "frame",
      own: "Write it down once with every blank filled. Then tell it from memory, not from the page." },

    { id: "y-stories", group: "you", imp: "more", title: "Stories about people", terms: ["star-method", "bar-raiser", "interview-loop"],
      what: "14 of the 15 accounts had a round, or part of one, about the person: with a manager, HR or a director. Themes that came up: an upset customer (twice), feedback, a colleague who's wrong, and working with other teams. [[c_ms2 c_git c_sfj c_az]] At Amazon, such questions come in nearly every round, and one of them was about a conflict. [[c_amz]] One person who passed there prepared 22 stories and used 13. [[c_tamloop]] Another wrote 26 and used 16, none of them twice. [[c_nde]]",
      breaks: [
        "One story for every question.",
        "A story with no ending. What happened, and what did you do differently after that?",
        "\"We\" from start to end. An AWS interviewer: if you hadn't been there, what would have been different? [[i_nick]]",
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
        { q: "What exactly did they say?", a: "The real words, if you remember them. It makes the story yours." }
      ],
      deep: [
        "At Amazon, each round is built on two or three principles, so the same story shouldn't come twice. [[c_amz]]",
        "The stories can decide it. One person with an offer for an entry-level AWS support role says that the technical interviews went poorly, and that practicing the behavioral answers got them the job. [[c_l4]]",
        "Someone hired for AWS support from college saw others who knew their networks well fail in the round about the person. [[c_csa21]]",
        "The follow-ups that an AWS interviewer uses again and again: what else could you have done, what was the hard part, what did it change, what did you give up for it, and what would you change today? [[i_nick]] Have those five answers for each story.",
        "No story fits the question? Say so, and ask for another one. The person with the 26 stories did that once, and got the offer. [[c_nde]]",
        "The stories don't wait for their own round. One person at AWS was asked for three of them in the middle of the round on technical depth. [[c_tamloop]] Practice the jump: a technical answer, then a story, without a break.",
        "Next to each story, write the two themes it fits. Then you can move it when a question surprises you.",
        "Practice with interruptions. Real interviewers cut in with questions, and you need to find your way back."
      ],
      basis: "frame",
      own: "Choose news that was partly your fault. It shows more than news from somebody else." },

    { id: "y-product", group: "you", imp: "less", title: "Homework on the product",
      what: "4 of the 15 accounts were asked what they knew about the company or its products. [[c_sfj c_nx21 c_cisco c_netapp]] Elastic's support director calls it the number one frustration when someone doesn't know what the software does, and suggests that you download it and dig in before the interview. [[i_sager]] It's asked only sometimes, but it's the cheapest preparation there is.",
      breaks: [
        "You've read the home page, and you can't say who uses the product or what for.",
        "You only praise it. What confused you is more interesting to them."
      ],
      checks: [
        "Take two hours. Open the free plan, do the first tutorial, then break something on purpose and read what the error says.",
        "Read ten recent threads in its public forum. What do people struggle with? One person who got hired at Automattic had done this. [[c_ais]]",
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
      what: "Several companies now publish a rule, and the rules differ. Datadog allows no AI in live or technical interviews unless it tells you in advance. A take-home must be your own work, and you must be able to explain it. [[e_ddai]] Elastic is fine with AI while you prepare, and wants the conversations to be between people. [[e_elai]] PostHog allows AI on its trial day and looks at how well you use it. [[e_ph]] A report from Microsoft in Taiwan, 2023, says that using ChatGPT was not allowed. [[c_mstw2]] How you'd use it in the job itself is in the guide Incidents on this site.",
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

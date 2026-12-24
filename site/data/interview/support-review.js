// Rounds and customers interview guide, part 2: the quick review and the steps for a live round.
(function () {
  var G = window.INTERVIEW.support;

  G.ideas = [
    { same: "support#r-broken", imp: "more", t: "They watch how you search", d: "The way to the answer counts as much as the answer. Say what you expect, check it, and say what it ruled out. [[e_gl i_sre]]" },
    { same: "support#r-method", imp: "more", t: "Ask three things before you touch anything", d: "Since when? Who else has it? What changed just before?" },
    { same: "support#r-ladder", imp: "more", t: "Reaching your limit is part of the plan", d: "The questions get harder until you stop. An AWS interviewer's public advice counts a wrong answer four times worse than \"I don't know\". Say what's sure, where it ends, and how you'd find out." },
    { same: "support#y-why", imp: "more", t: "Have a true answer to \"why support?\"", d: "It came up in 10 of 15 accounts, or somebody pointed at a developer background. One real person whom you helped is worth more than any reason." },
    { same: "support#y-resume", imp: "more", t: "Every line of your resume is a question", d: "10 of 15 accounts had questions about the person's own resume or projects. Take out what you couldn't talk about for three minutes." },
    { same: "support#r-broken", imp: "more", t: "Talk while you work", d: "They can only judge what they hear. If you're reading, say what you're reading." },
    { same: "support#r-method", imp: "more", t: "First stop the damage, then find the cause", d: "Go back to the last version, switch over, or work around it. One published scoring guide counts this step by itself. [[i_sre]]" },
    { same: "support#u-first", imp: "more", t: "A first reply has to move the problem forward", d: "Say what you understood, give them one thing to do, and say when you'll write again. [[j_initial]]" },
    { same: "support#u-angry", imp: "more", t: "Name the damage, not the feeling", d: "\"Your shop can't take orders, and it's Friday evening\" calms people. \"I understand your frustration\" doesn't." },
    { same: "incident#inc-update", imp: "more", t: "Promise the next message, not the solution", d: "You control when you write. You don't control when it's fixed." },
    { same: "incident#inc-escalate", imp: "more", t: "Escalating means getting help", d: "The customer stays yours. Send the damage, what you saw, what you ruled out, and one question." },
    { same: "support#g-labs", imp: "more", t: "Practice out loud, and with a person", d: "Someone hired at Meta calls four weeks alone slow, and practice interviews the turning point. [[c_meta]]" },
    { same: "support#r-path", imp: "more", t: "Ask which rounds you'll get", d: "Rounds are built from the same few parts in different orders: a recruiter call, a test, a technical talk, a hands-on round, a writing task and a talk about you. Ask which ones, how long, and who is in the room." },
    { same: "support#y-stories", imp: "more", t: "Bring five true stories in STAR order", d: "14 of 15 accounts had a round, or part of one, about the person. Situation, task, action, result: say \"I\" for your part, end with a number, and keep it to 2 to 3 minutes, as Amazon's guide says. [[a_guide]]" },
    { same: "support#g-fail", imp: "more", t: "People who weren't hired name two reasons", d: "A gap in the basics, or a weak round about the person. Prepare both halves, not only the technical one." },
    { same: "support#r-broken", imp: "less", t: "Expect a second fault", d: "Exercises often hide more than one. After each fix, run the first test again and read the new error from the start. [[i_hn]]" },
    { same: "support#r-broken", imp: "less", t: "Look into the log early, and count before you read", d: "One candidate who wasn't hired names the log they opened too late. Group equal lines first. A thousand errors are often three." },
    { at: "scripts", imp: "less", t: "The loud error is often a result", d: "Look for the first one, and for the one that happened only once." },
    { same: "network#numbers", imp: "less", t: "The same number every time is a clue", d: "Exactly 100 rows is a page size. Exactly 5 seconds is a timer. Exactly one hour is a token." },
    { same: "network#p-here", imp: "less", t: "\"Works here, fails there\" is half the answer", d: "List what's different between the two places: network, account, version, time, data. The cause is on that list." },
    { same: "support#y-ai", imp: "less", t: "Ask what you may use", d: "Notes, the web, AI tools: the rules differ from company to company, and even from round to round. [[e_ddai e_ph]]" },
    { same: "support#g-ask", imp: "less", t: "Bring real questions", d: "What happens when the same bug brings the tenth ticket? The answer tells you whether you want the job." }
  ];

  G.patternLines = [
    { t: "Why you, and why this?", d: "One true reason, one real example, one sentence about this job. Two minutes at most." },
    { t: "Explain it simply", d: "What it's for, one picture from daily life, what goes wrong. Then stop." },
    { t: "The customer on the line", d: "Say the damage back. Say what's true. Say what happens next, and when." }
  ];

  G.symptoms = [
    { at: "hire-intro", imp: "more", see: "Tell me about yourself.", check: "Can you sum up? One AWS interviewer's public advice: three to four minutes, and they don't read the resume before.", do: "What you do, one example with a person in it, why you're here. Stop after a minute or two and ask if they want more." },
    { same: "support#y-why", imp: "more", see: "Why support?", check: "Will you be bored, and will you leave?", do: "The part of your work that's already like this, with one real case." },
    { same: "support#y-resume", imp: "more", see: "Tell me more about this line.", check: "Did you do it yourself?", do: "What it was for, your part, and what broke." },
    { same: "support#r-ladder", imp: "more", see: "How does that work underneath?", check: "Where does your knowledge end?", do: "One layer down. Then what's sure, where it ends, and how you'd find out." },
    { same: "support#r-ladder", imp: "more", see: "Are you sure?", check: "Do you give in, or can you say why?", do: "Your reason, and the check that would prove you wrong." },
    { same: "support#r-method", imp: "more", see: "What else could it be?", check: "Do you have a second idea?", do: "One more cause, and the check that tells the two apart." },
    { same: "support#r-ladder", imp: "more", see: "That didn't work.", check: "Do you have a next step, or do you get stuck?", do: "What it rules out. Then your next idea." },
    { same: "support#p-plain", imp: "more", see: "Say that without the technical words.", check: "Could a customer follow you?", do: "What it's for, one picture, what goes wrong." },
    { same: "devops#p-live", imp: "more", see: "You share your screen, please.", check: "Is there an order in your work?", do: "Your plan in two sentences, before you type." },
    { same: "support#u-queue", imp: "more", see: "The customer says that it's urgent.", check: "Do you ask, or do you only react?", do: "\"What can't they do right now, and how many people is that?\"" },
    { same: "support#r-broken", imp: "less", see: "What are you looking at now?", check: "They've lost you.", do: "What's on the screen, and what you'd hoped to see." },
    { at: "rounds-support", imp: "less", see: "(Silence after your answer)", check: "They're writing. Or they'd like more.", do: "Wait three seconds. \"Shall I go deeper into one part?\"" },
    { same: "support#r-learn", imp: "less", see: "Here's a page. You have ten minutes.", check: "How fast do you learn, and what do you do with a gap?", do: "The headings, then the limits and errors. Prepare one open question." },
    { same: "network#limit", imp: "less", see: "Have you worked with this tool?", check: "Are you honest, and how far away are you?", do: "\"No. The closest I know is this one. Here's what I think is the same, and what I'd read first.\"" },
    { same: "support#y-product", imp: "less", see: "What do you know about us?", check: "Have you tried it?", do: "Who uses it for what, one thing you tried, one thing that confused you." },
    { same: "support#y-stories", imp: "less", see: "What would you do differently?", check: "Can you judge your own work?", do: "One concrete change, and a time when you've made it since." },
    { at: "rounds-support", imp: "less", see: "We're nearly out of time.", check: "Can you close?", do: "What you know, what you'd check next, what you'd tell the customer. Three sentences." }
  ];

  G.method = {
    intro: "Use these steps for a broken server, for a case that the interviewer tells you, and for a ticket on the screen. They're the same.",
    steps: [
      { imp: "more", t: "Say it back", d: "One sentence: who can't do what, since when." },
      { imp: "more", t: "Ask two or three questions", d: "Since when? Who else? What changed? And: may I change things here?" },
      { imp: "more", t: "Stop the damage, if you can", d: "Is there a way to help them now, before you know the cause? Going back to the last version is often the fastest." },
      { imp: "more", t: "See the fault yourself", d: "Find the smallest test that shows it. You'll run it again at the end." },
      { imp: "more", t: "Say your guess, and what would prove it wrong", d: "\"I think that it's the name. If `dig` gives me an address, I'm wrong.\"" },
      { imp: "more", t: "One check at a time, from the outside in", d: "Name, connection, certificate, web server, app, disk, database. Say what each result rules out." },
      { imp: "more", t: "Repair it, and run the same test again", d: "Then look for a second fault, and check that it survives a restart." },
      { imp: "more", t: "Close it", d: "Two sentences for the customer. One for your team: the cause, and what prevents it." }
    ],
    table: { title: "What they look for, and how you can show it", head: ["What they look for", "How to show it"],
      rows: [
        ["You can work on a problem that you've never seen, in a careful way, and check that the fix works. [[e_ph]]", "Say the plan first. At the end, run the first test again."],
        ["Users get help before the cause is known. [[i_sre]]", "Ask: can we go back to the last version, or switch over?"],
        ["No commands that aren't needed, and none that do harm. [[i_exercises]]", "Say what a command will tell you before you run it."],
        ["You know when to keep digging and when to ask. [[e_ph]]", "Set a limit out loud: \"Ten more minutes on this, then I'd ask.\""],
        ["A written answer that's right, clear and professional, in this order. [[i_labs]]", "Leave time to read it once more."],
        ["Plain words, and no long list of options for the customer. [[e_ph]]", "One recommendation, one next step, one time."],
        ["You really want this kind of work. [[e_ph i_process]]", "Your true example, ready."],
        ["Would I like to work on a problem with this person again? [[i_pair]]", "Take a hint and say thank you. Correct yourself out loud."]
      ] },
    phrases: [
      "\"Let me say back what I heard, so that I solve the right problem.\"",
      "\"What are you after with this question: a short overview, or one part in depth?\"",
      "\"My guess is the certificate. If I'm right, this command shows it.\"",
      "\"That rules out the network. Next I'd look at the app.\"",
      "\"I've been here for five minutes without anything new. May I ask for a hint?\"",
      "\"I don't know that one. The closest thing I know is this, and here's how I'd find out.\"",
      "\"I said something wrong a minute ago. Here's the right version.\""
    ],
    tip: "Set a timer for 30 seconds while you practice. Each time it rings, you should have said something."
  };
})();

// First calls and final steps, part 4c: three more questions about how you work (more for a customer than you had to, the procedure
// although a shortcut was faster, a hard problem and its cause). Written 2026-12-28, because reports by data center technicians name them.
// Every answer is a frame: the [blanks] are for a true story of your own. The one example in each is made up and says so.
// Load it after hire-topics-5.js, which has the heading "people" and most of the sources.
(function () {
  var G = window.INTERVIEW.hire;
  var OWN = "Employers' and agencies' own pages and postings";
  Object.assign(G.sources, {
    amz_lpint: { g: OWN, t: "Amazon: how to answer questions on the Leadership Principles (May 14, 2025; read December 28, 2026)", u: "https://www.aboutamazon.com/news/workplace/amazon-leadership-principles-interview" },
    sre_trouble: { g: OWN, t: "Google SRE book: effective troubleshooting (read December 28, 2026)", u: "https://sre.google/sre-book/effective-troubleshooting/" }
  });
  Object.assign(G.sources, {
    amz_loop9: { g: OWN, t: "Amazon: interview loop (read December 29, 2026)", u: "https://atoz.amazon/en-us/jobs/hiring-process/interview-loop" },
    amz_seven: { g: OWN, t: "Amazon: job interview tips (2024; read December 29, 2026)", u: "https://www.aboutamazon.com/news/workplace/amazon-job-interview-tips" }
  });
  G.topics = (G.topics || []).concat([
    {
      id: "mypart",
      group: "people",
      imp: "more",
      title: "Your own part in a story",
      why: "Amazon's interviewers ask about details after a story, and they want to hear what you did yourself. [[amz_loop9 amz_seven]]",
      terms: ["star-method"],
      what: "The story is only the beginning. The questions after it check whether it is true, whether you did the work yourself, and whether you learned from it. Answer each one in two or three sentences, and then stop.",
      table: {
        head: ["They ask", "They want to know"],
        rows: [
          ["What was your part?", "Your own actions, apart from the team's"],
          ["Why did you do it that way?", "Your reason, and what you decided against"],
          ["How did you know that it worked?", "A check or a number"],
          ["What would you do differently?", "One honest change"]
        ]
      },
      more: [
        "**You don't remember a number.** Say so: \"I don't remember the exact number. It was about [an honest estimate].\" An invented number falls apart with the next question.",
        "**The story had no good result.** That is allowed. Amazon says that not every story has to be a success. Say what it cost, what your share was, and what you do differently since then. [[amz_loop9]]",
        "**A made-up example.** \"My part was the test. I plugged each of the 20 cables into a tester, and found two bad ones. My colleague ordered the new ones. I began with the cables, because all the failures were on one shelf.\""
      ],
      breaks: [
        "You tell the whole story again.",
        "You say \"we\", and nobody knows what you did.",
        "You invent a number.",
        "You get annoyed, because it feels like doubt. It is their normal way of asking."
      ],
      checks: [
        "For each story, write one sentence that begins with \"My part was\".",
        "Know one thing that you decided against, and why.",
        "Know one number, or how you saw that it worked."
      ],
      next: [
        { q: "Who else worked on it, and what did they do?", a: "Name the roles, and not only yourself: \"[A colleague] did [their part]. I did [mine].\" Giving credit makes your own part easier to believe." },
        { q: "What would have happened if you had done nothing?", a: "One sentence on the damage: who would have waited, for how long, or what would have been lost." },
        { q: "Can you give me another example?", a: "Have a second story for your three most important principles. If you have none, say so: \"My best example is the one I told you. A smaller one is [one sentence].\"" },
        { q: "What was the hardest moment?", a: "One moment, and what you did in it. Don't begin a new story." }
      ],
      q: "\"You said that the team solved it. What exactly was your part?\"",
      a: "You're right, I should say that more clearly. My part was [one or two actions]. [The role of a colleague] did [the rest], and [another person] decided [what was not yours to decide]. I began with [your first step], because [your reason]. I also thought about [another way], but I decided against it, because [why]. I knew that it worked, because [a check or a number that you saw yourself]. Without that step, [what would have happened]. Today I would [one change], because [what you learned].",
      short: "My part was [one or two actions]. [A colleague's role] did [the rest]. I did it this way because [reason], and I knew that it worked because [a check or a number]. Today I would [one change].",
      points: ["**Your part.** One or two actions, with \"I\".", "**Why.** Your reason, and what you decided against.", "**The proof.** A check or a number that is true.", "**What you'd change.** One honest thing.", "**Short.** Two or three sentences, then stop."],
      basis: "frame",
      own: "Go through your own stories, and say these answers for each one out loud.",
      s: "amz_loop9 amz_seven"
    },
    {
      id: "customer",
      group: "people",
      imp: "more",
      title: "More for a customer than you had to",
      why: "Customer Obsession is the first of Amazon's Leadership Principles. [[amz_lp]] Amazon advises you to prepare several examples for each principle, and to say what you did yourself. [[amz_lpint]]",
      terms: ["star-method"],
      what: "They want one real person who had a problem, and your decision to do more than the task. The follow-ups are always the same: why did you do it, how did the person react, and what was the result?",
      table: {
        head: ["They ask next", "Have this ready"],
        rows: [
          ["Why did you do it?", "What would have happened to the person without it"],
          ["How did they react?", "One sentence that they said or wrote"],
          ["What was the result?", "A number, a date, or what works since then"],
          ["What did it cost?", "Your hours, and what you moved for it"]
        ]
      },
      more: [
        "**A customer can be a colleague.** In a data center, the people who use the servers are customers too. So is another team that waits for your work.",
        "**Not a story about breaking rules.** \"I gave them access without asking\" sounds helpful and is a risk. Choose one where you did more work, and not where you left a check out.",
        "**A made-up example.** \"A school called our repair desk: 12 laptops had to be ready for an exam on Monday. Our time for repairs was 5 days, and it was Friday. I sorted them first. Eight only needed a new battery. I did those the same day, and lent them four of ours for the rest, with my manager's okay. All 12 students wrote their exam. The school sent us its next 40 devices.\""
      ],
      breaks: [
        "It was your normal job. They'll ask what was extra.",
        "You say \"we\" all the time, and nobody knows what you did.",
        "You don't know how the customer reacted.",
        "You promised something without asking, and somebody else had to do it."
      ],
      checks: [
        "Say who the customer was in five words.",
        "Know the answer to \"Why?\" in one sentence.",
        "Have a second story, because Amazon may ask for another one."
      ],
      next: [
        { q: "Why did you do that, and not just the normal thing?", a: "Say what you saw. \"The normal way would have taken [time], and by then [what would have gone wrong for them].\" One sentence about the person is stronger than one about you." },
        { q: "How did the customer react?", a: "Use their words. \"They wrote: [one sentence].\" If they said nothing, say what they did next, such as coming back or asking for you by name." },
        { q: "Would you do it for every customer?", a: "\"Not in the same way. If the same problem comes again, I'd rather change the process, so that nobody needs the extra work. In this case I [told my manager, wrote it down, or changed one step].\"" },
        { q: "When did you say no to a customer?", a: "Tell when a wish was not safe or not fair to others. \"I couldn't do [the wish], because [reason]. I said so at once, and offered [what you could do].\" A clear no with another way out is good service too." }
      ],
      q: "Tell me about a time you did more for a customer than you had to.",
      a: "I was [your role], and [the customer, in five words] had a problem: [the problem]. The normal way was [the normal way], and it would have taken [time]. But they needed it by [when], because [what was at stake for them]. So I looked at what I could do myself. I asked [your manager or the owner] whether it was okay, and then I [step one]. After that I [step two], and I called them at [when], so that they didn't have to ask. It cost me [hours], and I moved [your other task] to [when]. In the end, [the result, with a number or a date]. They said: \"[one sentence].\" I also [what you changed], so that the next customer doesn't have the same problem.",
      short: "[The customer] had [the problem], and needed it by [when]. The normal way would have taken [time]. I asked [your manager] whether it was okay, and then I [what you did]. I kept them informed, so that they didn't have to ask. The result: [a number or a date]. They said, \"[one sentence].\" Afterwards I [what you changed], so that it doesn't happen to the next one.",
      points: ["**The person.** Who it was, and what was at stake for them.", "**The normal way.** What you had to do, and why it wasn't enough.", "**What you did more.** Two steps, with \"I\".", "**The reaction.** One sentence in their words.", "**The result.** A number or a date, and what changed for the next one."],
      basis: "frame",
      own: "Choose a real person, also a colleague or somebody you helped outside work. Without the reaction, the story has no end.",
      s: "amz_lp amz_lpint"
    },
    {
      id: "procedure",
      group: "people",
      imp: "more",
      title: "The procedure, although a shortcut was faster",
      why: "One data center candidate reports the question \"Tell me about a time you had to cut corners.\" It can be a trap. Amazon's principle Insist on the Highest Standards asks leaders to see that defects don't get sent down the line. [[amz_lp]]",
      terms: ["star-method"],
      what: "They want to hear whether you stay careful when there is hurry. Never defend a skipped safety step or a missing approval. Tell how you kept the check, and saved the time somewhere else.",
      table: {
        head: ["Okay to leave out", "Never leave out"],
        rows: [
          ["A nice-to-have that you can add tomorrow", "A safety step, such as cutting the power or calling a second person"],
          ["A report in full, when a short one is enough for now", "The check that it is the right device"],
          ["A step that its owner agreed to move", "An approval, or a backup before a change"]
        ]
      },
      more: [
        "**Asked for cutting corners?** Say what you left out, who agreed, and when you did it after all. If there was no such time, say so, and tell how you handled the hurry.",
        "**Did you really skip a step once?** Then tell it as a mistake: what you skipped, what happened, whom you told, and what you do since then.",
        "**A made-up example.** \"In our stockroom we counted each delivery twice. One Friday, the driver was in a hurry, and a colleague wanted to sign without the second count. I said that I'd count, and that he could unload the next pallet in the meantime. Two boxes were missing. We wrote it on the delivery note before the driver left, so the supplier paid for them. It took 6 minutes.\""
      ],
      breaks: [
        "You are proud of the shortcut.",
        "You followed the rule, and don't know what it is for.",
        "You blame the colleague who wanted to be faster.",
        "Nothing was at stake, so the choice was easy."
      ],
      checks: [
        "Say what the step protects against.",
        "Know how much time the careful way took.",
        "Have an answer for \"Your lead tells you to skip it.\""
      ],
      next: [
        { q: "Your lead tells you to skip a safety step. What do you do?", a: "\"I don't skip it. I say calmly what could happen, and ask if we can move the time or get a second person. If the answer is still no, I stop the work and ask the next person who may decide.\"" },
        { q: "What if the procedure itself is wrong?", a: "\"Then I stop at that step, and don't invent a new way. I ask the owner of the procedure, and we agree on how to go on. Afterwards I send them the correction, so that the next person has the right text.\"" },
        { q: "How did the others react when you slowed them down?", a: "Say it as it was. \"[Name of the role] was annoyed for a moment. I offered [what you did to save time], and we were done by [when].\"" }
      ],
      q: "Tell me about a time you kept to the procedure, although a shortcut was faster.",
      a: "I was [your role], and we had to [the task] by [when]. The procedure had a step that took [time]: [the step]. It is there because [what it protects against]. We were late, and [who] wanted to leave it out. I said that I didn't want to do that, and why. But I also wanted to be done in time, so I [how you saved time somewhere else, such as doing the step while somebody prepared the next one]. We did the step, and it [what it showed, or that everything was right]. We were done at [when]. Afterwards I [what you changed, such as moving the step to an earlier time], so that nobody has to choose between careful and on time.",
      short: "We had to [the task] by [when], and we were late. [Who] wanted to leave out [the step]. It is there because [what it protects against], so I said no, and why. I saved the time somewhere else: [how]. The step showed [what], and we were done at [when]. Afterwards I [what you changed], so that the hurry doesn't come back.",
      points: ["**The hurry.** What had to be done, and by when.", "**The step.** What it protects against.", "**You said no.** Calmly, and with the reason.", "**The time.** Where you saved it instead.", "**Afterwards.** What you changed, so that it doesn't come back."],
      basis: "frame",
      own: "Take a true case, also a small one: a count, a checklist, a backup before a change. If you did skip a step once, tell that as a mistake.",
      s: "amz_lp amz_lpint"
    },
    {
      id: "rootcause",
      group: "people",
      imp: "more",
      title: "A hard problem, and how you found its cause",
      why: "Amazon calls it Dive Deep: leaders stay connected to the details, and no task is beneath them. [[amz_lp]] Several data center candidates report a question about a hardware or technical problem that they solved themselves.",
      terms: ["star-method"],
      what: "They listen to how you think: what you saw, what you thought it was, how you tested that, and how you knew that it was really solved. The order matters more than how big the problem was.",
      table: {
        head: ["Part of the story", "What to say"],
        rows: [
          ["What you saw", "The exact sign, since when, and for whom"],
          ["What you ruled out", "Two causes, and the test for each"],
          ["The cause", "One sentence that also explains why it began then"],
          ["The proof", "How you checked that it stays away"]
        ]
      },
      more: [
        "**Asked for hardware?** A computer at home counts: a machine that didn't start, a disk that failed, a network that dropped. Say that it was at home. If you only have a software problem, say so, tell it, and add one sentence on how the same order works for a server.",
        "**Test before you replace.** Trying parts until it works is the answer that they don't want to hear. A good test says yes or no to one idea, and you change one thing at a time. [[sre_trouble]]",
        "**A made-up example.** \"A computer at our club switched off every evening. Everybody thought of a virus. I wrote down the times: always about 40 minutes after the start. So I thought of heat. I looked at the temperature, and it went up to 95 degrees. The fan was full of dust. I cleaned it, and it stayed at 60. I watched it for a week, and then we put the cleaning into the calendar.\""
      ],
      breaks: [
        "You changed five things, and don't know which one helped.",
        "\"I gave it to another team\" is the whole story.",
        "The cause doesn't explain why it began on that day.",
        "Ten minutes of details, and no result."
      ],
      checks: [
        "Name two causes that you ruled out, and how.",
        "Say how you knew that it was solved.",
        "Tell it in 90 seconds, and keep the details for the follow-ups."
      ],
      next: [
        { q: "How did you know that this was really the cause?", a: "\"I could switch the fault on and off. With [the change] it was gone, and without it, it came back.\" If you couldn't test that, say how long you watched it afterwards." },
        { q: "What did you try that didn't work?", a: "Name one, and what it told you. \"I thought it was [idea]. I tested it with [test], and it wasn't, so I knew that the fault had to be [where].\"" },
        { q: "What would you do differently today?", a: "Something small and true, such as looking at the log first, writing down the times earlier, or asking somebody after an hour and not after a day." },
        { q: "What did you do so that it doesn't happen again?", a: "One change with a date: a check, an alert, a note in the instructions. Then say who does it now." }
      ],
      q: "Tell me about a hard problem that you followed to its cause.",
      a: "In [where and when], [the system or device] had a problem: [the exact sign]. It hurt [who], because [what they couldn't do]. First I looked at what was the same every time, and I saw [the pattern]. I had two ideas. The first was [idea one]. I tested it with [test one], and it wasn't that. The second was [idea two], so I [test two], and this time [what you saw]. The cause was [the cause, in one sentence]. It began on that day because [what had changed]. I [the fix], and checked for [how long] that it stayed away. The result was [a number, or what worked again]. To keep it that way, I [the lasting change]. Since then I [what you do differently].",
      short: "[The device or system] had [the exact sign], and it hurt [who]. I looked at what was the same every time. My first idea was [idea one], and a test showed that it wasn't that. My second was [idea two], and that was it: [the cause]. I [the fix], and checked for [how long] that it stayed away. Then I [the lasting change], so that it doesn't come back.",
      points: ["**The sign.** What you saw, since when, and for whom.", "**One idea at a time.** What you ruled out, and with which test.", "**The cause.** One sentence, and why it began then.", "**The proof.** How you knew that it was solved.", "**So that it stays away.** One lasting change."],
      basis: "frame",
      own: "Take the problem that you can explain best, not the biggest one. The follow-ups go into the details.",
      s: "amz_lp amz_lpint sre_trouble"
    }
  ]);
})();

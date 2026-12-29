// First calls and final steps, part 4b: questions about how you work (work that wasn't your job, a decision with data, a better
// process, a higher standard, speed and quality, your strengths, honesty with a customer). Written 2026-12-24.
// Every answer is a frame: the [blanks] are for a true story of your own. The one example in each is made up and says so.
// Load it after hire-topics-5.js, which has the heading "people" and most of the sources.
(function () {
  var G = window.INTERVIEW.hire;
  var OWN = "Employers' and agencies' own pages and postings";
  Object.assign(G.sources, {
    gl_ops: { g: OWN, t: "GitLab handbook: the three operating principles (changed November 2, 2026; read December 24, 2026)", u: "https://handbook.gitlab.com/handbook/company/operating-principles/" },
    gl_owner: { g: OWN, t: "GitLab handbook: what \"Ownership Mindset\" means, with three examples (November 2, 2026; read December 24, 2026)", u: "https://handbook.gitlab.com/handbook/company/operating-principles/ownership-mindset/" }
  });
  G.topics = (G.topics || []).concat([
    {
      id: "notmyjob",
      group: "people",
      imp: "more",
      title: "Work that was not your job, and things you started yourself",
      why: "Amazon writes it into its principle Ownership: a leader never says \"that's not my job\". [[amz_lp]] GitLab expects every person to act on a problem, also outside their job description and their team. [[gl_owner]] Google looks for people who take the first step without a title. [[goog_si]]",
      terms: ["star-method"],
      see: "revops#t-ownership",
      what: "They want a problem that nobody owned, and your decision to take it. The good story also has an end: the problem is solved, and somebody owns it now. Otherwise it sounds like you collect work.",
      table: {
        head: ["They listen for", "What shows it"],
        rows: [
          ["Why nobody did it", "It was between two teams, or everybody thought that somebody else had it"],
          ["Why you did it", "You saw who was hurt by it: a customer, a colleague, the next shift"],
          ["You didn't push anybody aside", "You asked the person who was closest to it, and you told your manager"],
          ["Your own work didn't suffer", "How many hours it took, and what you moved for it"],
          ["Somebody owns it now", "A name, a short note, a date"]
        ]
      },
      more: [
        "**Choose the story in 5 minutes.** What did people complain about at your last job, until you did something? A shared list, a broken door, a form, a new colleague nobody trained. Small is fine when the result is clear.",
        "**Little work experience?** Use a club, a class, a neighborhood or your family. One reported question asks for something you started in your personal life. Take something that ran for some weeks and that other people used.",
        "**A made-up example.** \"Customers called our shop for the opening hours of the repair desk, because the website had the old ones. Marketing thought that we'd told them, and we thought that they knew. I asked both, wrote the right hours down, and had them online on the same day. Then we agreed that the repair desk checks the page on the first of each month. The calls stopped.\""
      ],
      breaks: [
        "The task was in your job description. They'll ask.",
        "You did it secretly, and somebody had to repair it later.",
        "You sound angry at the lazy others.",
        "You still do it today, on top of your job, and nobody else knows how it works."
      ],
      checks: [
        "Say in one sentence what your job was, so that they see the difference.",
        "Know the hours that it took, and the name of the role that has it now.",
        "Write it under My stories, at \"Tell me about a problem that was not your job that you took on anyway.\""
      ],
      next: [
        { q: "Didn't your own work suffer?", a: "\"It took [hours] over [weeks]. I told my manager before I started, and we moved [one task] by [days]. If it had needed more, I'd have asked for a decision first.\" If your work did suffer, say it, and say what you'd do today." },
        { q: "How did the person who should've done it react?", a: "Say that you asked first. \"I went to [their role] and said, 'I'd like to try this, is that okay for you?' They were glad, because [reason].\" If they were annoyed, say what you did about it, such as showing them the draft before anybody else saw it." },
        { q: "What did you start in your personal life without being asked?", a: "One true thing, in four sentences: what you saw, what you started, who used it, and what you learned. A language course, a running group, a tool for your family's bills, a repair day. Then one sentence that links it to the job: \"I like it when people keep using something without me.\"" },
        { q: "Which community matters to you, and what would you do for it?", a: "Choose one that you know, such as your neighborhood, a school, a sports club, or the users of a tool. Say one thing that you've done for it, even a small one, and one thing that you'd do next. You don't have to name a group that shows your religion, your health or your politics." }
      ],
      q: "Tell me about a problem that was not your job, and that you took on anyway.",
      a: "I was [your role], and my job was [your job in five words]. For [how long], [the problem] had been hurting [who]. Everybody knew it, and nobody owned it, because [why]. I noticed how bad it was when [the moment]. First I asked [the person closest to it] if I could try. Then I told my manager that it would take about [hours], and that [your own task] would still be ready on time. I started small. I [step one], and that showed me that [what you found out]. Then I [step two]. The hard part was [the hard part], so I [how you solved it]. After [time], [the result, with a number or a sentence that somebody said]. I didn't want it to depend on me. So I wrote it down on one page, showed [the new owner] how it works, and checked again a month later. It [still runs, or what became of it].",
      short: "[The problem] kept hurting [who], and nobody owned it. It wasn't my job: I was [your role]. I asked [the person closest to it] if I could try, and I told my manager that it would take [hours]. I [step one] and [step two], and [the result, with a number]. Then I wrote down how it works and showed it to [the new owner], so that it didn't depend on me.",
      points: ["**The problem.** Whom it hurt, for how long, and why nobody owned it.", "**You asked first.** The person closest to it, and your manager.", "**Two steps.** What you did, and what was hard.", "**The result.** A number, or what somebody said.", "**The new owner.** Who has it now, and how they learned it."],
      basis: "frame",
      own: "Start with your real job in five words. Without that, the interviewer can't see that you did more.",
      s: "amz_lp gl_owner goog_si"
    },
    {
      id: "datachoice",
      group: "people",
      imp: "more",
      title: "A decision you made with data",
      why: "Amazon's interview guide speaks of a \"data-driven culture\", and it asks for exact numbers in your stories. [[amz_guide]] GitLab asks its people to base decisions on data, and also to say openly how good the data was. [[gl_decide]]",
      see: "analytics#t-ba-leaders",
      what: "They don't want a dashboard. They want a decision that would've been different without the numbers. The best part of the story is the check: how you knew that the numbers were right, and what they couldn't tell you.",
      table: {
        head: ["Part of the story", "What to say"],
        rows: [
          ["The question", "What had to be decided, by when, and what most people wanted"],
          ["The number", "The one number that could change the decision"],
          ["The data", "Where it came from, how much of it, and for which time"],
          ["The check", "What you compared it with, and what was wrong or missing"],
          ["The decision", "What was chosen, and the same number later"]
        ]
      },
      more: [
        "**Choose the story in 5 minutes.** When did a count surprise you? It doesn't have to be big: tickets, returns, hours, visitors, empty seats. Counting something by hand for two weeks is data, too.",
        "**You've never worked with data?** Think of a choice where you made a list and compared: a supplier, a tool, a shift plan, a school project. Say what you counted, and how.",
        "**It's okay when the data was thin.** GitLab's guide says that a judgment with little data is fine, as long as you say it. [[gl_decide]] \"We had only 30 cases, so I called it a first sign, and we looked again after a month.\"",
        "**A made-up example.** \"Our help desk wanted to hire a second person. I read 400 tickets from two months, and 240 of them, 60%, were forgotten passwords. I checked the count with a colleague, because some tickets had two topics. We bought a tool for password resets, not a new position. Three months later we had about 90 of those tickets in two months, not 240.\""
      ],
      breaks: [
        "You describe the tool, and nobody knows what was decided.",
        "The data only confirmed what you'd already done.",
        "You can't say where the number came from, or how you checked it.",
        "Four numbers in one sentence. Say the one that mattered."
      ],
      checks: [
        "Write the decision in one sentence: \"We chose [A], not [B], because [number].\"",
        "Do the math of your story again before the interview. They may do it with you.",
        "Write it under My stories, at \"Tell me about a time you used data to change a plan or a decision.\""
      ],
      next: [
        { q: "Tell me about a decision that you made without asking your manager.", a: "\"[The problem] had to be decided by [time], and my manager was not there. I asked myself two things: can it be undone, and am I allowed to decide it? It could be undone by [how], so I chose [the decision]. I told my manager the same day, with my reason. The result was [the result].\" Add where your limit is: with safety, customer data or a live system, you stop and call the next person." },
        { q: "How did you know that the data was right?", a: "\"I compared the total with [a second source], and I read [number] rows by hand. I found [one problem], such as cases that were counted twice, and I took them out. After that, the difference was [small number], and I told people about it.\"" },
        { q: "What did you do when the numbers and your experience didn't agree?", a: "\"I didn't choose one of them at once. I looked at five single cases. Often the number counts something else than we think, or my experience comes from two loud examples.\" Then say which one was right in your story, and what you changed." },
        { q: "Tell me about a time you used a lot of data to solve a problem.", a: "The same frame, with one more part: how you made it smaller. Say how many rows, which question you asked, what you removed and why, and the one table or chart that was left at the end. Then what somebody did because of it." },
        { q: "Which formula did you use, and how did you get to it?", a: "Take one that you really used, even a simple one, such as cost per order: all costs of a month divided by its orders. Name each part in plain words, say where the numbers come from, and do one example with round numbers. Then say when it stops being true, such as in a month with one very big order." }
      ],
      q: "Tell me about a decision that you made with data.",
      a: "In [role], we had to decide whether to [A] or [B], and we had until [date]. Most people wanted [A], because [their reason]. I asked the group, \"Which number would change our minds?\" We agreed on [the number]. I took [the data: how much, from where, for which months]. Before I used it, I checked it: I compared [it] with [a second source] and read [number] cases by hand. I found [a problem], so I [how you fixed it or left it out]. The result was [what it showed]. That surprised us, because [why]. I showed it on one page, with my suggestion in the first line, and I also said what the data couldn't tell us: [the limit]. We chose [the choice]. After [time], I looked again, and [the number] had gone from [before] to [after]. Without that count, we'd have [what you'd have done].",
      short: "We had to choose between [A] and [B], and most people wanted [A]. I asked which number would change our minds, and we picked [the number]. I took [the data, and from where] and checked it against [a second source]. It showed [what it showed], so we chose [the choice]. After [time], [the number] went from [before] to [after]. I also said what the data couldn't tell us: [its limit].",
      points: ["**The choice.** A or B, by when, and what most people wanted.", "**One number.** The one that could change the decision.", "**The check.** A second source, and cases that you read by hand.", "**The decision.** What the data showed, and what you chose.", "**Later.** The same number after some time, and what the data couldn't tell."],
      basis: "frame",
      own: "Don't share numbers that your old employer keeps secret. A percentage or \"about a third\" is enough.",
      s: "amz_guide gl_decide"
    },
    {
      id: "faster",
      group: "people",
      imp: "more",
      title: "A process that you made faster or better",
      why: "Interviews for program managers, schedulers and buyers ask it. Amazon has a principle for it, Invent and Simplify. [[amz_lp]] The US government looks for it in its senior executives: simplify, and remove requirements that aren't needed. [[opm_ecq]]",
      terms: ["root-cause"],
      see: "analytics#t-ba-process",
      what: "Tell it as a before and an after. What did the old way cost, which step was slow, what did you change, and who had to agree? Then the number after it, and what made people keep the new way.",
      table: {
        head: ["They listen for", "What shows it"],
        rows: [
          ["You measured first", "You wrote down the steps, and timed them for some days"],
          ["You found one cause", "\"The form waited three days for a signature\", not \"everything was slow\""],
          ["The people who do the work helped", "What they told you, and what you changed because of it"],
          ["You tried it small", "One team, one week, then everybody"],
          ["It lasted", "It's written down, and you know how it runs today"]
        ]
      },
      more: [
        "**Choose the story in 5 minutes.** What did you do every week that was boring and too slow? What did you copy by hand, or wait for? If you changed it and others used your way, you have the story.",
        "**Little experience?** Small is fine: the order of steps when a shop opens, a shared calendar, a checklist for a lab. Say the size honestly: \"It was only our team of four.\"",
        "**Technology in the story.** Some interviewers ask how technology helped. Say the problem first and the tool second. Then one thing that the tool couldn't do, and who did it.",
        "**A made-up example.** \"New colleagues waited five days for a laptop. I wrote down the steps of ten orders. The work took two days, and three days went by while the order waited for a signature. I asked the director what she looked for, and it was only the price. So orders under $2,000 don't need her signature now. New colleagues wait two days, and she signs four papers a month, not forty.\""
      ],
      breaks: [
        "\"I improved efficiency\", without a before and an after.",
        "You made your own step faster, and the next team got slower.",
        "You left out a check without asking why it was there.",
        "The new way ended when you left."
      ],
      checks: [
        "Write the number before and after, and how you measured it.",
        "Know the one sentence that made people agree to the change.",
        "Write it under My stories, at \"Tell me about a time you made a process simpler or faster for others.\""
      ],
      next: [
        { q: "Tell me about a complex problem that you solved in a simple way.", a: "\"[The problem] looked complex, because [two signs]. The plan was [a large solution]. I looked at [number] single cases, and most of them came from [one cause]. So I tried [a small change, such as a label or a checklist]. [The number] went from [before] to [after]. It didn't solve [an honest limit].\"" },
        { q: "Did people push back? What did you do?", a: "\"Yes. [Who] was afraid that [their worry]. I asked them to try it with me for one week, and I promised that we'd go back if it was worse. They found [one mistake in my plan], so we changed that. After the week, they [what they did].\"" },
        { q: "How do you know that your change made the difference?", a: "\"I looked at the same number for [weeks] before and after, and I asked what else had changed in that time. [One other thing] had, and I think that it was a small part of it.\" An honest limit makes the number stronger." },
        { q: "Tell me about a rule that was wrong, but not worth the work to change.", a: "Say what the rule cost, such as ten minutes a month. Then what a change would've cost, such as three departments and a new contract. Then what you did: \"I followed it, wrote down why it bothers us, and gave the note to its owner for the next yearly review.\" Don't say that you ignored it. GitLab's guide warns that skipping a check quietly can create a risk that you didn't see. [[gl_owner]]" },
        { q: "Did you ever find waste in the middle of a project?", a: "The same frame, plus one question: stop now, or after the next date? \"We saw that [the waste] cost [amount] a week. Changing it took [days]. I showed both numbers to [who decides], and we changed it after [the next date], so that nothing else moved.\"" }
      ],
      q: "Tell me about a process that you made faster or better.",
      a: "At [employer], [the process] took [time], and [who] had to [what was annoying or expensive]. It came up again and again, so I wanted to know where the time went. For [how long], I wrote down each step and how long it took. The work itself was only [time]. The rest was waiting, mostly at [the step], because [the cause]. I talked to [the people who do the work], and they told me [what you hadn't known]. My idea was [the change]. I needed a yes from [who], so I showed them the times, and I asked what they were afraid of. We tried it with [a small group] for [time], and we fixed [one thing]. Then everybody used it. The process went from [before] to [after], and [what people could do with the time]. I wrote the new way down on one page, and [who] looks after it now.",
      short: "[The process] took [time], and [who] had to [what was annoying]. I wrote down each step and timed it for [how long]. The slow part was [the step], because [the cause]. I asked the people who do it, tried [the change] with [a small group], and then everybody used it. It went from [before] to [after]. I wrote the new way down, and [who] looks after it now.",
      points: ["**Before.** How long it took, and whom it cost time or money.", "**The slow step.** You timed the steps, and you found one cause.", "**The people.** What they told you, and who had to agree.", "**A small test.** One group first, then everybody.", "**After.** The new number, the written page, and who looks after it."],
      basis: "frame",
      own: "If you don't know the exact number, say how you estimated it: \"about ten minutes each, 40 times a week\".",
      s: "amz_lp opm_ecq gl_owner"
    },
    {
      id: "standard",
      group: "people",
      imp: "more",
      title: "Raising the standard of your team's work",
      why: "Amazon has a principle for it, Insist on the Highest Standards: raise the bar all the time, and fix a problem so that it stays fixed. [[amz_lp]] GitLab says that a higher standard goes together with speed. [[gl_ops]]",
      terms: ["bar-raiser"],
      see: "se#t-stories",
      what: "The question isn't about you as a perfect person. It's about a team that works better than before, because you showed a better way and the others took it on. The hard part is that the old way was good enough for most people.",
      table: {
        head: ["They listen for", "What shows it"],
        rows: [
          ["You saw what others accepted", "\"One in ten reports had an error, and nobody was surprised anymore\""],
          ["You started with your own work", "You did it that way for some weeks before you asked others"],
          ["The team helped to make the rule", "It got shorter, or better, because of them"],
          ["It was worth it", "The number before and after, and what it cost in time"],
          ["It stayed", "The team does it without you"]
        ]
      },
      more: [
        "**Choose the story in 5 minutes.** Which check, list, template or habit did others copy from you? That's the story. If nobody copied it, it's a story about your own work, and that's another question.",
        "**No team story?** Use one other person: a colleague who began to use your checklist, a trainee, a partner in a school project. Then say, \"It was a small team, only two of us.\"",
        "**A made-up example.** \"In our clinic, about 1 in 10 forms came back, because a field was empty. I put a list with five fields on my own desk, and for a month none of my forms came back. I showed that to the others, and they cut the list to three fields. Then we all used it. After two months, it was 1 in 50.\""
      ],
      breaks: [
        "You only tell what was bad about the others' work.",
        "A new rule that you wrote alone and sent by email.",
        "More checks, and no word about the time that they cost.",
        "A high standard for something that nobody needed."
      ],
      checks: [
        "Write the old standard and the new one, each in one sentence.",
        "Prepare the sentence for \"Wasn't that just more work?\"",
        "Write it under My stories, at \"Tell me about a time you raised the quality of a deliverable beyond what was required.\""
      ],
      next: [
        { q: "Did people see it as extra work?", a: "\"At first, yes. It cost two minutes for each [piece of work]. I showed that one mistake costs [time] to repair, and that we had [number] of them a week. And we took something else away: [an old step that nobody needed].\" The trade makes the answer strong." },
        { q: "How did you do that when the deadline was close?", a: "\"I didn't raise everything. I asked what would hurt most if it was wrong, and we raised the standard only there. We added one check: a second person looks at [the riskiest part] for ten minutes. The rest stayed as it was until after the date. We delivered on [date], with [the result].\"" },
        { q: "Tell me about a team that worked better after you gave it a new routine.", a: "Say what was missing, such as nobody knew who was stuck. Then the routine in one sentence: \"15 minutes every Tuesday, one question: what blocks you?\" Then what you dropped for it, and what was different after a month. End with whether they still do it." },
        { q: "What makes a very senior engineer great?", a: "\"Other people's work gets better around them. They choose the right problem, keep the design simple, and write down why. They say early when something won't work. And they let others do the interesting parts.\" Then one question back: \"What does your team need most right now: depth in one system, or somebody who connects the teams?\"" }
      ],
      q: "Tell me about a time you raised the standard of your team's work.",
      a: "Our team's [work, such as reports or handovers] was good enough for most people. But [the problem] happened about [how often], and it cost [who] [what it cost]. We'd all got used to it. I thought that we could do better, and I didn't want to start with a rule for others. So for [time] I did it on my own work first: [the new check or habit]. It took [minutes], and my [errors or questions] went from [before] to [after]. Then I showed that to the team, and I asked, \"What would make this easy for you?\" They cut it down to [the short version], and [who] added [one good idea]. We agreed to try it for [time]. One person didn't like it, because [the reason], so we [what you changed]. After [time], the whole team went from [before] to [after]. I've checked since then, and they [still do it].",
      short: "Our [work] was good enough for most people, but [the problem] happened about [how often]. So I tried [the new check] on my own work first, for [time]. Then I showed the team the numbers and asked what would make it easy for them. They cut it down to [the short version], and we all used it. [The number] went from [before] to [after], and the team still does it today.",
      points: ["**The old standard.** What everybody accepted, and what it cost.", "**You first.** You did it on your own work, and you had a number.", "**The team made it better.** They cut it down or added an idea.", "**The result.** Before and after, for the whole team.", "**It stayed.** They do it without you."],
      basis: "frame",
      own: "If the team doesn't use it anymore, say so and say why. That's a better answer than a story that's too perfect.",
      s: "amz_lp gl_ops"
    },
    {
      id: "fastgood",
      group: "people",
      imp: "more",
      title: "Moving fast without losing quality",
      why: "Amazon's principle Bias for Action says that speed matters, and that many decisions can be undone and need no long study. [[amz_lp]] GitLab's first operating principle is Speed with Quality. [[gl_ops]] Interviews for forward deployed engineers and program managers ask for the story behind such words.",
      see: "se#t-stories",
      what: "They want to know what you left out, what you didn't touch, and who decided it with you. \"We all worked at night\" is no answer: it shows effort, not judgment.",
      table: {
        title: "Four things to decide when time is short",
        head: ["Question", "What it gives you"],
        rows: [
          ["What must be right on the first day?", "The part where you keep every check"],
          ["What can wait?", "A list of what's missing, sent to the person who asked for the work"],
          ["Can we undo it?", "If yes, decide now. If no, take the time to check"],
          ["When do we finish the rest?", "A date, so that the short way doesn't stay forever"]
        ]
      },
      more: [
        "**Choose the story in 5 minutes.** When did you get half of the time that you needed? A sick colleague, a customer who came a week early, a system that stopped. Take the one where you can say what you left out on purpose.",
        "**Little experience?** An exam project, a kitchen on a full evening or an event with rain in the forecast has the same four questions.",
        "**If the date couldn't be kept,** that's another story: telling people early. The question \"Tell me about a difficult situation at work\" covers it.",
        "**A made-up example.** \"A school needed 200 tablets in three days, not in two weeks. A tablet that shows a child the wrong pages was the one thing that couldn't happen. So we tested the filter on every tablet. We left out the stickers and the printed guide, and I told the principal on day one. All 200 were ready on Thursday, and the stickers came a week later.\""
      ],
      breaks: [
        "The hero story: you worked all night, and nothing else is in it.",
        "You left out the tests and told nobody.",
        "You say that nothing was left out. Then the time wasn't really short.",
        "No date for the rest."
      ],
      checks: [
        "Write three lists for your story: kept, left out, done later.",
        "Know who agreed to the short version, and when.",
        "Write it under My stories, at \"Tell me about a time you had to deliver fast without cutting corners.\""
      ],
      next: [
        { q: "What did you leave out, and who decided that?", a: "\"We left out [the part], because [the reason]. I suggested it, and [who] agreed on the first day, in writing. I also told them what it meant: [what users didn't have until later].\" The word \"agreed\" matters. A cut that nobody knew about is a mistake." },
        { q: "Did something go wrong because of the speed?", a: "Say yes if it did, and it often did. \"[One thing] was wrong, and we saw it on [day], because we kept [the check]. It took [time] to repair.\" Then what you'd check first today." },
        { q: "What did it teach you?", a: "One habit: \"Now I ask on the first day what can wait. I used to ask it on the last day.\" Then a later time when it helped." }
      ],
      q: "Tell me about a time when you had to move fast. How did you keep the quality?",
      a: "We had [time] for [the work], and normally it takes [the normal time]. The date was fixed, because [the reason]. On the first morning, I asked [who]: \"What must be right on day one, and what would only be nice?\" The answer was [the one thing]. So I made two lists. On the first list was everything that touches [the one thing], and there we kept every check. On the second was [what you left out], with a date for later. I sent both lists to [who asked for the work] on the same day, and they agreed. I also made sure that we could go back: [how you could undo it]. Every evening we looked at [the one number or test]. On [day] it showed [a problem], and we fixed it in [time]. We delivered on [date]. [The result, with a number.] The second list was finished by [date]. What I took from it: decide early what can wait.",
      short: "We had [time] for [the work], and normally it takes [the normal time]. I asked what must be right on the first day, and it was [the one thing]. There we kept every check. We left out [what], and I told [who] on day one. I also made sure that we could undo it, with [how]. We delivered on [date], with [the result], and finished the rest by [when].",
      points: ["**Why it was urgent.** The time you had, and the normal time.", "**What must be right.** One thing, with all its checks.", "**What could wait.** Left out on purpose, and agreed with the person who asked.", "**A way back.** How you could undo it.", "**The end.** Delivered when, with what result, and the rest by when."],
      basis: "frame",
      own: "Say the normal time and the time you had. Without both numbers, the interviewer can't see how fast it was.",
      s: "amz_lp gl_ops"
    },
    {
      id: "strengths",
      group: "people",
      imp: "more",
      title: "Your strengths, and why they should hire you",
      why: "It comes in first calls and in final rounds, for every kind of job, and often together with the weakness. An Amazon interviewer advises you to show how you added value in each example, and to end with a result. [[amz_bars]]",
      see: "hire#t-manager support#t-g-fail",
      what: "This is no story, it's a short claim with proof. Take two strengths that the posting asks for. Give each one a result. Then one sentence that links them to this job.",
      table: {
        head: ["Not enough", "Say this"],
        rows: [
          ["\"I'm a team player.\"", "\"Two teams send me their drafts before they go out, because I find what's unclear.\""],
          ["\"I'm a fast learner.\"", "\"I had [number] days to learn [tool], and on day [number] I did [task] with it.\""],
          ["\"I'm very organized.\"", "\"I had [number] open orders at a time, and in [time] none was late.\""],
          ["\"I'm a hard worker.\"", "Leave it out. Everybody says it, and nobody can check it"]
        ]
      },
      more: [
        "**Find your two strengths in 5 minutes.** Read the first three duties in the posting. Write next to each one what you've done that comes closest. Where you have the best proof is your first strength. Then ask one former colleague, \"What did you come to me for?\" That's often the second.",
        "**Little experience?** The proof can come from a course, a project or volunteer work. Say where it's from. \"In my certificate course, I helped three others with SQL, and all three passed\" is better than an adjective.",
        "**Compare yourself with the job, not with the others.** You don't know the other candidates. \"I can start with [the duty] in the first week\" is enough.",
        "**A made-up example.** \"First, I explain hard things simply. At the bank, my one-page guide cut the questions about a new card from 50 a week to 12. Second, I finish things. I took over a move of 300 customers that was two months late, and we finished it in five weeks. You need somebody for new customers in the first 30 days, and that's both.\""
      ],
      breaks: [
        "Five strengths without one example.",
        "A strength that the job doesn't need.",
        "A weakness that's really a strength, such as \"I work too much\".",
        "You sound sorry for being good at something. The facts aren't bragging."
      ],
      checks: [
        "Write each strength as one sentence with a number or with what somebody said.",
        "Change the first strength for each posting. The proof can stay the same.",
        "Practice the version under My stories, at \"What are your strengths, and why should we hire you?\""
      ],
      next: [
        { q: "What score would your last manager give you, and why?", a: "Choose a number that you can explain, such as an eight. Give the reason in their words: \"They'd say [a real sentence from a review or a talk].\" Then what's missing for a ten: \"[One true thing], and I've worked on it with [what you do].\" They may call this manager, so say only what the manager would say, too." },
        { q: "How would your teammates describe you?", a: "One word, one real sentence, one case. \"Calm. A colleague said, 'When you're on the shift, I sleep better.' That was after [the case].\" If nobody ever told you, ask two former teammates today. It takes one message." },
        { q: "In your last job, how was your work measured?", a: "Name the one or two numbers that your manager looked at, such as days until a customer could start, projects on time, or answers within a day. Then your result, and compared with what. \"The goal was [goal]. I was at [result] in [time].\" No numbers at that job? Say how you knew that your work was good." },
        { q: "What does your ideal team look like?", a: "Two or three things that you've really had, with the reason: \"People say early when something goes wrong. On my last team we did that every morning, and I learned faster.\" Then what you add to such a team. Look at the posting first: don't ask for quiet work if the job is on the phone all day." },
        { q: "What do you expect from your manager?", a: "Two or three things, and how each one helps you work: \"Clear goals, so that I know what counts. Feedback soon after something happened, and not once a year. And time for a question when I'm stuck.\" Then what they get from you: \"I say early when something goes wrong.\" Add one true sentence about a manager who worked like that. Don't list what the last one did wrong." },
        { q: "And what's your weakness?", a: "One true weakness that isn't the main skill of this job, a time when it showed, and what you do about it every week. \"I say yes too fast. In [month], I had to move a date because of it. Now I say, 'I'll tell you by four o'clock', and I look at my list first.\"" }
      ],
      q: "What are your strengths and weaknesses, and why should we hire you?",
      a: "I'd name two. The first is [strength one, in the words of the posting]. At [employer], I [what you did], and [the result, with a number]. People noticed it: [who] [what they said, or what they gave you to do because of it]. The second is [strength two]. The best example is [the case]. We had [the problem], I [what you did], and in the end [the result]. Now to your job. The posting says that you need somebody who [the duty from the posting]. That's what I did in the first example, only with [what was different, such as smaller numbers or another tool]. So I could start with [a first task] in the first weeks. My weakness is [a true one that isn't the main skill of this job]. It showed when [a short case], so every week I [what you do about it]. If you want to check one of these, ask [the role of a reference], who saw both.",
      short: "I'd name two. First, [strength one, from the posting]. At [employer], I [what you did], and [the result, with a number]. Second, [strength two]. For example, [one case, and who noticed it]. Your posting asks for somebody who [the duty], and that's what I did in the first example. My weakness is [a true one that isn't the main skill of this job], so every week I [what you do about it].",
      points: ["**Two strengths.** Both are in the posting.", "**One proof each.** What you did, and a result with a number.", "**Somebody noticed.** What a manager, a colleague or a customer said.", "**This job.** The duty that you could start with.", "**One true weakness.** Not the main skill of this job, and what you do about it every week."],
      basis: "frame",
      own: "Say it in under a minute. If they want more, they'll ask for the story behind one of the two.",
      s: "amz_bars"
    },
    {
      id: "honest",
      group: "people",
      imp: "less",
      title: "A \"what would you do?\" case: a customer finds your company's mistake",
      why: "Google and GitLab use both kinds of questions: a real case from your past, and a made-up case. [[goog_si gl_interview]] This one was reported for a program manager job: a customer checks the site and sees a problem. Amazon's principle Earn Trust asks people to speak openly and to be critical of themselves. [[amz_lp]]",
      see: "se#t-sales",
      what: "In a made-up case, there's no perfect sentence to know. They listen to how you think: what you ask first, what you'd do first, whom you tell, and which rule is behind it. Honest and careful go together here: tell the truth about what you know, and don't guess the rest.",
      table: {
        title: "Four steps for any made-up case about people",
        head: ["Step", "In this case"],
        rows: [
          ["1. Ask one question, or name what you assume", "\"Can the customer see only this problem, or does it affect their own systems?\""],
          ["2. Say the first thing you'd do", "Thank them, say that they're right about what they see, and make it safe"],
          ["3. Say whom you'd tell, and when", "The owner and your manager, at once. The customer again, at the time you named"],
          ["4. Say the rule, then a true case", "\"They should hear it from us.\" Then something like it that happened to you"]
        ]
      },
      more: [
        "**What they may ask next.** The government's list of follow-ups for made-up cases has these: what's the first thing you'd do, what would change your plan, how would people take it, and what would you do if they took it badly? [[opm_si]] Have one sentence for each.",
        "**Honest doesn't mean everything.** Say what this customer needs to know about their own service. Don't talk about other customers, don't name the colleague who made the mistake, and don't promise money. If you're not the person who may speak about contracts or safety, say who is, and bring them in.",
        "**Never been in such a case?** Say so in one sentence, and give the closest one: a wrong bill that you found yourself, a mistake in a class, a customer who got the wrong order.",
        "**A made-up example of a true case.** \"A guest at our hotel saw that the date on a fire extinguisher was too old. I said, 'You're right, thank you. I'll have it changed today, and I'll check the others.' I told my manager, and we found two more. I called the guest in the evening. She booked again, and she told us that it was because of the call.\""
      ],
      breaks: [
        "You protect the company first: \"That's normal\", or \"I'm sure that it's fine.\"",
        "You guess the reason in front of the customer.",
        "You blame another team or a colleague.",
        "You talk only about rules, and never say what you'd tell the customer in your own words."
      ],
      checks: [
        "Practice the sentence that you'd say to the customer. Say it calmly, in under 15 seconds.",
        "Prepare one true case in which you told somebody an unpleasant truth.",
        "Write the true case under My stories, at \"Describe a time you had to tell a customer or a manager something they did not want to hear, such as a missed date or a risky design.\""
      ],
      next: [
        { q: "Your manager says, \"Don't tell the customer.\" What do you do?", a: "\"I ask why, because there may be a good reason, such as that we don't know enough yet. Then I suggest a sentence that's true and short: 'We're checking it, and you'll hear from us by [time].' I won't tell the customer something that's false. If it's about safety or the law, I go to the person who is responsible for that.\"" },
        { q: "What if the best thing for the customer costs your company or you something?", a: "\"I'd say it openly inside the company, with the cost of both ways. I don't decide it alone and secretly. But I wouldn't sell a customer something that I know doesn't fit. They'd find out, and we'd lose more.\" Then one true case, even a small one." },
        { q: "Has something like it happened to you?", a: "If yes: the case in four sentences, with what you said to the person. If no: \"Not exactly. The closest was [the case]. I did [what you did], and I'd do [the same or something else] here.\" Don't invent one. The next question will ask for details." }
      ],
      q: "A customer finds a problem in your company's process. What do you tell them?",
      a: "I'd tell them the truth about what I know, and what I don't know yet. First I'd make sure that nobody is in danger and that it doesn't get worse. Then I'd say, \"Thank you for showing me. You're right, it shouldn't look like this. I don't know yet why it happened, or if it touches your service. I'll find out, and I'll call you by [time].\" I wouldn't play it down, and I wouldn't guess. Right after that, I'd tell the person who owns the process, and my manager, so that they don't hear it from the customer first. I'd call back at the time I named, even if I didn't have the full answer. When we know the cause, the customer gets it in writing: what happened, what it means for them, and what we changed. Something like that happened to me at [employer]: [the case, in two sentences]. [What the person said afterwards.]",
      short: "I'd tell them the truth. I'd say, \"You're right, it shouldn't look like this. I don't know the reason yet. I'll find out and call you by [time].\" Then I'd tell the person who owns the process, and my manager, at once. I wouldn't guess, play it down or blame a colleague. And later I'd send the answer in writing: what happened, what it means for them, and what we changed.",
      points: ["**Safe first.** Nobody is in danger, and it doesn't get worse.", "**The truth.** What you know, what you don't know yet, and when they hear from you.", "**Inside, at once.** The owner of the process and your manager.", "**Call back on time.** Also when the answer isn't complete.", "**In writing.** The cause, what it means for them, and what changed."],
      basis: "frame",
      own: "Add your own case at the end only if it's true. Without one, stop after the sentence about writing.",
      s: "goog_si gl_interview amz_lp opm_si"
    }
  ]);
})();

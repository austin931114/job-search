// First calls and final steps, part 4a: questions about you and other people (conflict, your manager, help without authority,
// a teammate who does not do their part, leading people, a low performer, sharing out work). Written 2026-12-24.
// Every answer is a frame: the [blanks] are for a true story of your own. The one example in each is made up and says so.
// What interviewers listen for comes from published guides of employers, not from candidates.
(function () {
  var G = window.INTERVIEW.hire;
  var LAW = "Laws, regulations and government guidance", OWN = "Employers' and agencies' own pages and postings", SURV = "Surveys and research";
  if (!G.topicGroups.some(function (x) { return x.id === "people"; })) G.topicGroups.splice(2, 0, { id: "people", title: "Questions about you and other people" });
  Object.assign(G.sources, {
    opm_si: { g: LAW, t: "U.S. Office of Personnel Management: Structured interviews, a practical guide, with a rating scale and follow-up questions (September 2008; read December 24, 2026)", u: "https://www.opm.gov/policy-data-oversight/assessment-and-selection/structured-interviews/guide.pdf" },
    opm_train: { g: LAW, t: "U.S. Office of Personnel Management: training slides for interviewers (read December 24, 2026)", u: "https://www.opm.gov/policy-data-oversight/assessment-and-selection/structured-interviews/structured-interviews.pdf" },
    opm_comp: { g: LAW, t: "U.S. Office of Personnel Management: competencies and their definitions (read December 24, 2026)", u: "https://www.opm.gov/policy-data-oversight/assessment-and-selection/competencies/mosaic-studies-competencies.pdf" },
    opm_ecq: { g: LAW, t: "U.S. Office of Personnel Management: executive core qualifications (updated October 1, 2025; read December 24, 2026)", u: "https://www.opm.gov/policy-data-oversight/senior-executive-service/executive-core-qualifications/" },
    amz_lp: { g: OWN, t: "Amazon: the 16 Leadership Principles (read December 24, 2026)", u: "https://www.aboutamazon.com/about-us/leadership-principles" },
    amz_guide: { g: OWN, t: "Amazon: the interview process, step by step (April 8, 2025; read December 24, 2026)", u: "https://www.aboutamazon.com/news/workplace/amazon-interview-guide" },
    amz_bars: { g: OWN, t: "Amazon: 8 interview tips from Bar Raisers (May 22, 2024; read December 24, 2026)", u: "https://www.aboutamazon.com/news/workplace/amazon-job-interview-questions-tips-bar-raisers" },
    goog_si: { g: OWN, t: "Google re:Work: a guide to structured interviewing (updated March 2026; read December 24, 2026)", u: "https://rework.withgoogle.com/intl/en/guides/a-guide-to-structured-interviewing-for-better-hiring-practices" },
    goog_mgr: { g: SURV, t: "Google re:Work: the research behind great managers, with the 10 behaviors (read December 24, 2026)", u: "https://rework.withgoogle.com/intl/en/guides/following-the-data-the-research-behind-great-managers" },
    gl_interview: { g: OWN, t: "GitLab handbook: how to conduct an interview (read December 24, 2026)", u: "https://handbook.gitlab.com/handbook/hiring/conducting-a-gitlab-interview/" },
    gl_decide: { g: OWN, t: "GitLab handbook: making decisions (changed October 30, 2026; read December 24, 2026)", u: "https://handbook.gitlab.com/handbook/leadership/making-decisions/" },
    gl_lead: { g: OWN, t: "GitLab handbook: leadership, with the four questions of a good escalation (read December 24, 2026)", u: "https://handbook.gitlab.com/handbook/leadership/" },
    gl_feedback: { g: OWN, t: "GitLab handbook: guidance on feedback (read December 24, 2026)", u: "https://handbook.gitlab.com/handbook/people-group/guidance-on-feedback/" },
    gl_under: { g: OWN, t: "GitLab handbook: underperformance (updated September 4, 2025; read December 24, 2026)", u: "https://handbook.gitlab.com/handbook/leadership/underperformance/" },
    gl_delegate: { g: OWN, t: "GitLab handbook: effective delegation (read December 24, 2026)", u: "https://handbook.gitlab.com/handbook/leadership/effective-delegation/" },
    gl_dri: { g: OWN, t: "GitLab handbook: directly responsible individuals and RACI (changed October 30, 2026; read December 24, 2026)", u: "https://handbook.gitlab.com/handbook/people-group/directly-responsible-individuals/" },
    ccl_sbi: { g: SURV, t: "Center for Creative Leadership: Situation, Behavior, Impact, a way to give feedback (August 19, 2025; read December 24, 2026)", u: "https://www.ccl.org/articles/leading-effectively-articles/closing-the-gap-between-intent-vs-impact-sbii/" }
  });
  G.topics = (G.topics || []).concat([
    {
      id: "conflict",
      group: "people",
      imp: "more",
      title: "A conflict with a coworker, another team or a stakeholder",
      why: "Candidates report it for every kind of job, from support to program management. The US government's guide for its interviewers has a similar sample question: a time you dealt with people who were difficult, hostile or distressed. [[opm_si]]",
      terms: ["star-method"],
      see: "se#t-stories",
      what: "They want one true disagreement: what each side wanted, what you did about it, and how it ended. They don't check who was right. They check whether people can work with you when you don't agree.",
      table: {
        head: ["They listen for", "What shows it"],
        rows: [
          ["A disagreement about work", "A decision, a date or a method. Not somebody's character"],
          ["Both sides, told fairly", "You can say why their wish made sense. The government guide's sample scale puts finding common goals at level 4 of 5 [[opm_si]]"],
          ["Your own action", "\"I asked\", \"I offered\". US government interviewers are trained to ask again when you say \"we did\" [[opm_train]]"],
          ["An ending", "What was agreed, by whom, and how you two work together now"]
        ]
      },
      more: [
        "**Choose the story in 5 minutes.** Write down three times when a decision took longer because two people wanted different things. Take the one where you can say the other person's reason in one sentence. If you can't say it, take another one.",
        "**No big conflict in your past?** A small one is fine: the date of a handover, the format of a report, who does which part of a school or volunteer project. \"I never have conflicts\" gives them nothing to rate. GitLab tells its interviewers that a missing story is okay, but they note that they got no data. [[gl_interview]] So say: \"Not a big one. The closest is [the small one].\"",
        { title: "The same story for other wordings", head: ["They say", "What you change"], rows: [
          ["A difficult stakeholder", "Start with what this person was measured on. End with the short update you agreed to send"],
          ["You and the engineers clashed, or the technical lead", "Give the technical point in one sentence, and say who had the last word"],
          ["You both wanted the same goal, but not the same way", "Say the shared goal first. Then the small test that settled it"],
          ["A conflict with your manager", "Use the topic \"You disagreed with your manager\""]
        ] },
        "**A made-up example.** \"A nurse and I disagreed about a new form. She wanted one page, and I wanted every field. I watched her use it with two patients, and she skipped the same six fields each time. We cut those six and kept the rest. The forms came back complete, and she asked me to help with the next one.\""
      ],
      breaks: [
        "You make the other person look stupid or lazy. An Amazon interviewer warns against sharing too many negative details about managers or colleagues. [[amz_bars]]",
        "You won, and that's the whole ending.",
        "The conflict ends because your manager decided, and you did nothing before that.",
        "Two minutes about who said what, and ten seconds about what you did."
      ],
      checks: [
        "Fill in the blanks, then put your version under My stories, at \"Tell me about a conflict with a coworker or another team.\"",
        "Say the other side's reason out loud. It must sound fair to a stranger.",
        "Prepare a second story with a person outside your team, such as a customer, a supplier or another department."
      ],
      next: [
        { q: "What would you do differently today?", a: "Name one step that you'd take earlier, such as asking for the talk in the first week. It's on the government's list of follow-up questions, so have the answer ready. [[opm_si]] \"I'd ask what worries them before I show my own plan. I did that with [a later case], and it took one meeting.\"" },
        { q: "How do you handle conflict at work in general?", a: "\"I talk to the person alone, and soon. I ask for their reason first, and I say mine in one sentence. Then we look for the facts that can settle it, or a small test. If we still don't agree, we go together to the person who decides, and I support the decision.\" Then your story, because they'll ask for one." },
        { q: "Tell me about a conflict that never got solved.", a: "Be honest that it stayed open. Say what you tried, what you agreed so that the work could go on, and what you learned. \"We never agreed on [the point]. We split the work so that it didn't block anyone, and I told our lead. Today I'd bring in a third person after the second try.\"" },
        { q: "What do you do with a stakeholder who makes things difficult?", a: "\"I meet them alone and ask what happens to them if this goes wrong. Then I repeat it in my own words, so that they can correct me. I tell them what I can do, what I can't, and when they hear from me next. If we still don't agree, I write down both options and ask the person who decides.\"" },
        { q: "How is it between you two now?", a: "One fact, not a feeling: \"We did [the next project] together\", or \"She asks me to check her drafts.\" If it stayed distant, say so: \"We're polite, and the work gets done.\"" }
      ],
      q: "Tell me about a conflict with a coworker. How did it end?",
      a: "In [role], a coworker and I disagreed about [the decision]. They wanted [their way], because [their reason]. I wanted [my way], because [my reason]. We both had a point, and the work stood still for [how long]. In our meetings we only repeated ourselves. So I asked them for 20 minutes alone, and I started with their side. I asked, \"What worries you most if we do it my way?\" It was [what you hadn't known]. Then I told them my one worry, which was [yours]. We looked for a way that covered both, and we agreed on [the deal in one sentence]. I wrote it down and sent it to [who], so that nobody had to guess. In the end, [the result, with a number or a date]. We still work together, and [one sign of it]. What I learned is to ask about the worry first. My first try was to argue better, and that didn't help.",
      short: "A coworker and I disagreed about [the decision]. They wanted [their way], because [their reason], and I wanted [my way], because [my reason]. In meetings we only repeated ourselves, so I asked them for 20 minutes alone. I asked what worried them most, and it was [what I hadn't known]. We agreed on [the deal], and [the result]. We still work well together, and now I ask about the worry first.",
      points: ["**Both sides.** What they wanted and why, then what you wanted and why.", "**The step you took.** A talk alone, soon, that started with their side.", "**What you learned about them.** The worry or the number behind their wish.", "**The deal.** One sentence, in writing, that covered both worries.", "**The end.** The result, and how you two work together now."],
      basis: "frame",
      own: "Leave the person's name out. Choose a story in which you changed something too, not only the other person.",
      s: "opm_si opm_train gl_interview amz_bars"
    },
    {
      id: "disagree",
      group: "people",
      imp: "more",
      title: "You disagreed with your manager",
      why: "Amazon has a Leadership Principle for it: people must challenge a decision that they disagree with, with respect, and fully support it once it's made. [[amz_lp]] GitLab writes the same rule into its handbook: disagree, and commit. [[gl_decide]]",
      terms: ["star-method"],
      see: "se#p-story",
      what: "The question has two halves. Did you say it, early and with facts? And did you help the final decision to work, also when it wasn't yours? Many people prepare only the first half.",
      table: {
        head: ["How it ended", "What to say", "What to leave out"],
        rows: [
          ["Your manager changed the plan", "The one fact that did it, and how you both checked it later", "\"I was right\""],
          ["Your manager kept the plan", "What you did in the first week to make it work", "How you complained to others"],
          ["You were wrong", "When you saw it, and that you told them", "Excuses"]
        ]
      },
      more: [
        "**What to bring to that talk.** GitLab asks people who want to change a decision to use data, use cases and past examples, and no personal attacks. [[gl_decide]] One number and one example are enough.",
        "**Choose the story in 5 minutes.** The best one had a real cost: a date, money, a customer, or people's time. A disagreement about lunch or a logo is too small. The ending in which your manager kept the plan is a good choice, because it shows both halves.",
        "**You never disagreed with a manager?** Take a senior colleague, a client, a teacher or the leader of a volunteer group. Say who it was in your first sentence. The person must have had the last word.",
        "**A made-up example.** \"My manager wanted to send all 900 letters on one day. I expected about 200 calls, and we had three people on the phones. I showed him last year's numbers and offered three smaller groups. He kept one day, because the law set the date. So I wrote a one-page answer sheet and moved my own work to help with the calls.\""
      ],
      breaks: [
        "You disagreed in front of everybody, or you told your coworkers and not your manager.",
        "You kept arguing after the decision.",
        "A story in which your manager is a fool. The interviewer may be your next manager.",
        "You say that you never disagree. They hear that you stay silent."
      ],
      checks: [
        "Write your manager's best reason in one sentence. If you can't, the story isn't ready.",
        "Prepare two stories: one in which they changed the plan, and one in which they didn't.",
        "Write it under My stories, at \"Tell me about a time you disagreed with your manager or a senior colleague.\""
      ],
      next: [
        { q: "How did you change their mind?", a: "Name the one thing that did it, and keep it small. \"It wasn't my opinion. I ran [a small test] with [real cases], and [who] saw [the number]. Then I asked, 'What would you need to see to try it for two weeks?' That made it easy to say yes.\" Then say how the two weeks went." },
        { q: "What if you still think that the decision is wrong?", a: "\"If it's a matter of judgment, I support it, and I agree on a sign with my manager: if [number] isn't there by [date], we look again. If it's unsafe, against the law or dishonest, I don't do it. I say that in writing, and I go to the person who is responsible for it.\"" },
        { q: "How do you deal with a conflict with your manager in general?", a: "\"I ask for a talk alone, and I ask what they're trying to protect. Often they know something that I don't. I say my worry once, clearly, with an example and another way. After they decide, I do it properly. And I don't talk about it behind their back.\"" }
      ],
      q: "Tell me about a time you disagreed with your manager.",
      a: "My manager wanted to [the plan], and I thought that it would [the risk]. It mattered, because [who or what would be hurt]. I didn't say it in the meeting, because I wasn't sure yet. I looked at [the evidence], and it showed [what]. The next day I asked for ten minutes alone. I said, \"I see one risk, and I have another way. Can I show you?\" I showed [the evidence] and offered [the other way]. My manager listened and said that [their best reason]. I hadn't known that, and it was a fair reason. In the end we decided [the decision]. From that moment I worked for that plan. I [what you did to help it], and when [who] asked me about it, I explained why we were doing it. The result was [the result, with a number]. I'd do one thing differently: [such as asking for the reason first]. Since then I [the habit].",
      short: "My manager wanted to [the plan], and I saw a risk: [the risk]. I asked for ten minutes alone, before it was final. I showed [the evidence] and offered [another way]. My manager's reason was [their best reason], and it was a fair one. We decided [the decision]. From then on I worked for that plan, and I [what you did to help it]. In the end, [the result].",
      points: ["**Early and alone.** You said it before the decision was final, and not in front of everybody.", "**Facts.** One number or one example, and another way to do it.", "**Their best reason.** You listened, and you can repeat it fairly.", "**The decision.** Who decided, and what.", "**You helped it work.** What you did for the final plan, then the result."],
      basis: "frame",
      own: "If they ask about a disagreement with leaders, a client or a teacher, the same frame works. Change only the person.",
      s: "amz_lp gl_decide"
    },
    {
      id: "nopower",
      group: "people",
      imp: "more",
      title: "Help from people who don't report to you",
      why: "Most work needs somebody from another team. The government's list of skills calls it influencing and negotiating: to persuade others and to gain their cooperation. [[opm_comp]] Google looks at how a candidate gets things done in a group, also for people who aren't managers. [[goog_si]]",
      terms: ["escalation", "star-method"],
      see: "se#p-story",
      what: "They want to see how you get help when you can't give an order. The strong answer shows that you learned what the other team cares about, made your request small, and went to their boss only as a last step.",
      table: {
        title: "If they say no: the steps, in order",
        head: ["Step", "What you say"],
        rows: [
          ["1. Ask why", "\"What would you have to drop to do this?\""],
          ["2. Make it smaller", "\"If I do [the dull part], could you do only [the part that needs you]?\""],
          ["3. Talk to their lead, together", "\"Here's what we both need. What fits into your week?\""],
          ["4. Bring in the leader you share", "Why it matters, the details, what you tried, what you need. [[gl_lead]] Tell the other team first"],
          ["5. Change your own plan", "\"Then we go without it on [date], and this is what will be missing.\""]
        ]
      },
      more: [
        "**Choose the story in 5 minutes.** Think of three things that you couldn't finish alone. Who helped, and what did they get out of it? Take the one in which the other person had a good reason to say no.",
        "**Never led a project?** You asked for help anyway: a driver who came earlier, a teacher who opened a room, a colleague from another shift who showed you the machine, neighbors for an event. Say the size honestly.",
        "**A made-up example.** \"I needed stock counts from four stores by Friday, and none of the managers worked for me. The first two said that they had no time. I asked how they count, and it was on paper. So I sent them a list that was filled in already. They only had to correct it, and that took 15 minutes. All four sent it on Thursday.\""
      ],
      breaks: [
        "Your first step was their boss.",
        "\"I explained how important it was.\" Important for you, not for them.",
        "You sent the same email three times.",
        "No word about what the other team got, or how you thanked them."
      ],
      checks: [
        "Finish this sentence for your story: \"They said yes because...\"",
        "Keep the five steps in your head. The interviewer may ask \"And if that doesn't work?\" several times.",
        "Write it under My stories, at \"Tell me about a time you needed another team to do something for your project, and you had no authority over them.\""
      ],
      next: [
        { q: "What if the other team refuses?", a: "\"I ask why, because the reason tells me what to change. Then I make the request smaller, or I offer to do a part of their work. If it still blocks us, I ask their lead for a talk with both of us. Only then do I go to the leader we share, and I tell the other team before I do it.\"" },
        { q: "You made a decision that people didn't like. How did you win them over?", a: "Say who was against it and why they had a point. Then what you changed because of them, and what you didn't change. \"I told them the reason and what it would cost them, before they heard it from others. I changed [one thing] after their comments. After [weeks], [the sign that it worked].\"" },
        { q: "How do you get people from different departments to work together?", a: "\"I start with one goal that all of them would sign, in one sentence. Then each department gets one named person and one clear part. We look at the open points every week for 15 minutes, and I write down who does what by when.\" Add one real project of yours." },
        { q: "Tell me about an agreement in which both sides got what they needed.", a: "Say what each side needed, not only what they asked for. Then the trade: \"They needed [their need], and I needed [mine]. I gave [what], and they gave [what].\" End with whether both sides would do it again." }
      ],
      q: "Tell me about a time you needed help from people who did not report to you.",
      a: "For [the project], I needed [what you needed] from [the team], and they didn't report to me or to my manager. Without it, [what would happen]. My first request got no answer, because they were busy with [their priority]. So I went to see their lead, and I asked, \"What would make this easy for you?\" I learned that [what they told you]. I changed my request. I cut it down to [the small part], and I did [the dull part] myself. I also showed them [why it mattered to them, such as the calls they'd get if it failed]. They agreed to [what] by [when]. I kept them informed with [a short note, how often], and I didn't add anything later. In the end, [the result, with a number]. I thanked them by name in front of [who]. What I'd do earlier next time is ask about their week before I ask for anything.",
      short: "I needed [what] from [the team], and they didn't report to me. They were busy with [their priority]. So I asked their lead what would make it easy, and it was [what they told you]. I cut my request down to [the small part], and I did [the dull part] myself. They gave me [what] by [when], and [the result]. Afterwards I thanked them by name in front of [who].",
      points: ["**What you needed.** From whom, by when, and what would happen without it.", "**Their side.** What they were busy with, and what they cared about.", "**A smaller request.** You cut it down and did the dull part yourself.", "**The result.** What they gave, when, and what it made possible.", "**Thanks in public.** By name, so that they help again."],
      basis: "frame",
      own: "If the interviewer keeps asking \"And if that doesn't work?\", go one step further in the list each time. Don't repeat a step.",
      s: "opm_comp goog_si gl_lead"
    },
    {
      id: "teammate",
      group: "people",
      imp: "more",
      title: "A teammate who doesn't do their part, and hard feedback",
      why: "Everybody has worked with somebody who didn't deliver. The question shows whether you talk to the person, stay silent, or go straight to the boss. GitLab tells its teams to give feedback soon, about the behavior, and in private when it's a problem. [[gl_feedback gl_under]]",
      terms: ["escalation"],
      see: "support#t-y-reflect",
      what: "They want the talk that you had: what you saw, what you said, and what you found out. A clear way to say it is Situation, Behavior, Impact: when and where, what the person did, and what it caused. [[ccl_sbi]] Then you ask about the reason.",
      table: {
        title: "What to say in the talk",
        head: ["Step", "Say", "Don't say"],
        rows: [
          ["Situation", "\"On Tuesday, before the customer call...\"", "\"You always...\""],
          ["Behavior", "\"...the list wasn't there, and I heard nothing.\"", "\"You don't care.\""],
          ["Impact", "\"I had to move the call, and the customer lost a day.\"", "\"Everybody is angry with you.\""],
          ["Ask", "\"What got in the way?\"", "\"Why are you like this?\""]
        ]
      },
      more: [
        "**Choose the story in 5 minutes.** Take one where the reason surprised you: a sick child, an unclear task, a second boss with other wishes. It shows that you asked. If the person only was lazy in your story, take another one.",
        "**No such story from a job?** Group work at school, a sports team or a shared apartment is fine for a first job. Say where it was, and use the same steps.",
        "**When to tell the boss.** After you talked to the person, when the agreed step didn't happen, and when others would be hurt by the delay. Tell the person first. If it's about safety, harassment or theft, don't wait: report it at once.",
        "**A made-up example.** \"A colleague sent his part of our weekly report late three times. I told him alone: 'The last three came on Sunday, not on Friday, and I finished the report at night. What gets in the way?' He got his numbers only on Friday evening. We moved the report to Tuesday, and it was never late again.\""
      ],
      breaks: [
        "You did the work for them and told nobody. It worked once, and nothing changed.",
        "You went to the manager first.",
        "You talk about the person, not about what happened.",
        "No ending. What did the person do in the weeks after?"
      ],
      checks: [
        "Write the first two sentences that you said to the person. The interviewer will ask for them.",
        "Check that the story is fair: could this person listen to it and nod?",
        "Prepare the hard feedback story too, at \"Tell me about a time you had to give someone negative feedback.\" under My stories."
      ],
      next: [
        { q: "A coworker struggles to keep up. Do you step in and help?", a: "\"If there is danger, I step in at once. If not, I ask first: 'Do you want a hand, or a second pair of eyes?' [Person] was behind with [task]. I checked that my own work could wait. I helped with [part] and explained it, so that they could do it alone the next time. The result was [the result].\"" },
        { q: "What if nothing changes after your talk?", a: "\"I say it once more, with the new date that we agreed and missed. I tell them that I'll now bring in our lead, so it's no surprise. Then I give the lead facts: what was agreed, what happened, and what it does to the work. I also bring a proposal, such as moving one part to somebody else.\"" },
        { q: "Tell me about hard feedback that you had to give.", a: "Use the same four steps, and start with why it was hard: \"She was my friend\", or \"He had more experience than me.\" Then your words, how they took it, and what changed. \"I told [who] alone, on the same day, that [behavior] had [impact]. First they were [reaction]. A week later [what changed].\"" },
        { q: "Somebody let you down. How did you react?", a: "Say the honest feeling in three words, then what you did. \"I was annoyed. I waited an hour, and then I called and asked what had happened.\" Then what you changed in your own way of working, such as asking for a sign two days before the date." }
      ],
      q: "Tell me about a teammate who did not do their part. What did you do?",
      a: "On [the project], a teammate had to deliver [their part], and it was late for the second time. Because of that, [what it cost the work or a customer]. I wasn't their manager. I didn't want to finish it silently, and I didn't want to go to our lead before I'd talked to them. So on the same day I asked for ten minutes alone. I said, \"[The part] was due on [day], and it isn't there. I had to [what you had to do]. What's in the way?\" It turned out that [the cause]. I hadn't known that. We agreed on [one small step] by [date], and I offered [your help]. I also told them that I'd have to speak to our lead if we missed that date. [What happened then.] In the end, [the result, for the work and for the person]. Since then I [what you changed, such as a short check halfway].",
      short: "A teammate was late with [their part] for the second time, and [what it cost the work]. I talked to them alone on the same day. I said what I saw and what it caused, and I asked what was in the way. It was [the cause]. We agreed on [one small step] by [date], and I helped with [your help]. After that, [the result]. I didn't need to go to our lead.",
      points: ["**What you saw.** The missed part, the date and the cost. No judgment.", "**Alone and soon.** You talked to the person first, on the same day.", "**The question.** \"What's in the way?\", and the cause that you found.", "**One small step.** With a date, and with your help.", "**The end.** What changed, and when you'd have told your lead."],
      basis: "frame",
      own: "If you did go to your lead, change the last sentence and say so. Tell why, and that the person knew it before.",
      s: "gl_feedback gl_under ccl_sbi"
    },
    {
      id: "lead",
      group: "people",
      imp: "more",
      title: "How you lead people, and your leadership style",
      why: "Interviews for project managers, planners and engineering managers ask it directly. Google names leadership as one of three things to rate in an interview. For people who aren't managers, it looks for initiative, work across teams and the wish to grow. For managers, it looks at how they give the team room and develop people. [[goog_si]]",
      see: "hire#t-manager",
      what: "A name for your style, such as \"servant leader\", proves nothing. Say two habits that others would see in a normal week, and one real case that shows them. Then say what you're still working on.",
      table: {
        title: "Habits that Google found in its best managers [[goog_mgr]]",
        head: ["Habit", "Your proof could be"],
        rows: [
          ["Be a good coach", "A question that you asked instead of giving the answer, and what the person did next"],
          ["Give the team room, without micromanaging", "A decision that somebody else made, and that you'd have made differently"],
          ["Focus on results", "One goal that everybody on the team could repeat"],
          ["Communicate well", "A short meeting or a note that people kept using"],
          ["Support people's careers", "Somebody who got a harder task or a better job"]
        ]
      },
      more: [
        "**Nobody ever reported to you? Say it first.** \"I haven't had direct reports yet. I've led work: on [project], I made the plan for [number] people, shared out the tasks and checked the results. I helped [who] to learn [what]. What would be new for me are reviews, hiring and pay. I'd start by asking [your manager or HR] how you do them here.\" An interviewer who finds out later that you \"managed\" nobody stops believing the rest.",
        "**Who counts.** A person you trained, an intern, a shift that you organized, volunteers, or colleagues from other teams on your project. A person whose vacation you didn't approve isn't your report.",
        "**Fit it to the job.** Read the posting: does it say \"manage a team of\", \"lead cross-functional teams\" or \"mentor\"? Take the case that's closest.",
        "**A made-up example.** \"I ran the evening shift in a warehouse, with eight people. At the start, everyone asked me what to do next. I put the day's goal and the open tasks on one board, and people took a task themselves. I only walked around and asked what was missing. After a month, they asked me about problems, not about tasks.\""
      ],
      breaks: [
        "A label without a case.",
        "\"I treat everybody the same.\" People need different help. The government's definition of leadership includes changing your style to the situation. [[opm_comp]]",
        "You make your role bigger than it was.",
        "Only nice words. Leading also means that you say when something isn't good enough."
      ],
      checks: [
        "Write two habits, each with one case and one sentence that somebody said about it.",
        "Say your true role in one sentence: how many people, for how long, and whether they reported to you.",
        "Prepare one story under My stories, at \"How would you describe your leadership style, when most of the people on your program do not report to you?\""
      ],
      next: [
        { q: "Tell me about a team that you led well.", a: "Start with your true role and the size of the team. Then the goal, one thing that was hard for the team, what you did about it, and the result with a number. Give the team the credit for the result, and keep one decision for yourself: \"The team did the work. My part was [the decision].\"" },
        { q: "How do you keep your best people motivated?", a: "\"I ask them. One wants harder problems, and another wants a calm week. Then I give them a task that fits, with the room to do it their way, and I say thank you for something specific. I also tell them early what comes next for them.\" Add one person, without the name, and what you did for them." },
        { q: "You lead several programs. How deep do you go into the technology of each?", a: "\"Deep enough to ask why a date is at risk and to understand the answer. In a new program I spend the first two weeks with the engineers, draw the system on one page and let them correct it. I go deeper where the risk is: [a part that's late or new]. The decision about the design stays with them.\"" },
        { q: "Which projects do you like most, and which least?", a: "Two true sentences each. For the first, take something that this job has. For the second, take something that this job has little of, and say how you do it anyway: \"Long approval rounds aren't my favorite. I make them easier with one page that has the decision at the top.\"" },
        { q: "Which advice about this work helped you most?", a: "One sentence of advice, who gave it to you, and one time when you used it. \"My first lead told me [the advice]. I thought of it when [the case], so I [what you did].\" A sentence from your own life is better than a famous quote." }
      ],
      q: "How would you describe your leadership style?",
      a: "I'd describe it with two habits. The first is clarity. At the start, everybody knows the goal, their own part and who decides. The second is room. People choose how they do their part, and I ask what's in the way instead of telling them each step. An example is [the project]. I led [number] people for [how long], and [whether they reported to you]. At the start, [what was hard]. So I [what you did, step one], and I [step two]. One person, [their role, no name], [what changed for them]. In the end, [the result, with a number]. I also say it when something isn't good enough: alone, soon, and with an example. What I'm still working on is [one habit, such as stepping in too fast]. So now I [what you do about it]. If you asked the team, I think they'd say that [what they'd say].",
      short: "I make the goal and each person's part clear, and then I let people choose how they do it. Every [week] we look at the work together, and I ask what's in the way. For example, on [project] I led [number] people. I [one thing you did], and [the result]. I'm still working on [one habit, such as stepping in too fast], so I [what you do about it].",
      points: ["**Two habits.** What others would see you do in a normal week.", "**Your true role.** How many people, and whether they reported to you.", "**One case.** What was hard, what you did, and what changed.", "**Clear words.** You also say when something isn't good enough.", "**What you work on.** One habit, and what you do about it."],
      basis: "frame",
      own: "Without direct reports, say so in the first sentence and tell how you led work. It's a normal answer, and no follow-up question can hurt it.",
      s: "goog_si goog_mgr opm_comp"
    },
    {
      id: "lowperf",
      group: "people",
      imp: "more",
      title: "Someone on your team who isn't doing well",
      why: "Interviews for managers ask it, and a softer form goes to everybody: how did you help a colleague who had fallen behind? GitLab calls it one of the more challenging parts of a manager's job, and says that the kindest thing is to act early. [[gl_under]] The US government expects swift action from its senior executives when somebody's work isn't good enough. [[opm_ecq]]",
      see: "support#t-y-reflect",
      what: "They listen for four things: you noticed early, you asked for the cause, you agreed on a clear goal with help, and you decided something in the end. The story may end well or not. Both are fine when you were fair.",
      table: {
        title: "Find the cause first. GitLab asks: is it skill or will? [[gl_under]] The last two rows are ours",
        head: ["Cause", "What you may see", "What helps"],
        rows: [
          ["Skill", "Tries hard, makes the same mistake", "Training, a partner, a mentor, a smaller first step"],
          ["Will", "Can do it, but stopped trying", "An open talk: what changed, and what would bring the interest back"],
          ["The work", "Unclear task, two bosses, too much at once", "One list with an order, and one person who decides"],
          ["Life", "Somebody reliable changes suddenly", "Ask how they are. Accept that they may not tell you. Offer time or HR"]
        ]
      },
      more: [
        "**You weren't their manager? Say it, and tell what you could do.** \"I wasn't his manager, so I couldn't change his goals or his tasks. I could show him my way, check his first two reports, and tell him honestly what I saw. When that wasn't enough, I asked him to talk to our lead, and I offered to come with him.\"",
        "**Choose the story in 5 minutes.** Think of a person you helped to get better: a new colleague, an intern, somebody after a long leave, a classmate. What could they do afterwards that they couldn't do before? Take the one with the clearest answer.",
        "**Protect the person.** No name, no health details, nothing that a former colleague could recognize.",
        "**A made-up example.** \"A new colleague on our help desk closed 5 tickets a day, and the others closed 15. I sat next to her for an hour. She wrote every answer from zero. I showed her our saved replies, and we did ten tickets together. After three weeks she closed 13 a day, and she had written four new replies for all of us.\""
      ],
      breaks: [
        "You waited for the yearly review.",
        "You only talk about the rules and the warning, not about the person.",
        "You did their work for them, so nothing changed.",
        "\"I would...\" from start to end, when they asked for a real case. If you have none, say so once, and then say what you'd do."
      ],
      checks: [
        "Write the goal that you agreed on, with its date. \"Do better\" isn't a goal.",
        "Know the number before and after, or one thing that the person could do afterwards.",
        "Write it under My stories, at \"Tell me about somebody who got better at their work because of you. What exactly did you do?\""
      ],
      next: [
        { q: "Did you ever have to let someone go?", a: "Say yes or no first. If yes: the person knew the goal, had help and time, and heard it from you, with respect. If no: \"No, I haven't. I'd make sure that the goals, the help and our talks were written down, and I'd work with HR from the start. The person shouldn't be surprised on the last day.\"" },
        { q: "Tell me about a colleague who needed help to get back on track.", a: "Use the same frame, without the manager part. \"I noticed that [what]. I asked if I could help, and I didn't tell others. We [what you did together] for [how long]. After that, [what they could do alone].\" End with their success, not with your help." },
        { q: "A colleague struggles to get the information they need from customers. What would you advise?", a: "\"First I'd listen to one of their calls, so that I don't guess. Often the questions are too closed, or they come too fast. We'd write three open questions together, such as 'Show me how you do it today.' We'd practice once, and I'd listen to the next call. Then I'd ask what they noticed themselves.\"" },
        { q: "How do you get a team to do better work?", a: "\"I pick one thing, not ten. I show the team what good looks like with a real example, and I ask what stops us. We change one step and look at one number every week. When it gets better, I say who did it.\" Add your own case with the number." }
      ],
      q: "Tell me about someone on your team who was not doing well. What did you do?",
      a: "Someone on my team, [their role], started to [what you saw, such as miss dates or make the same mistake]. It affected [who]. [Your role: \"I was their manager\", or \"I led the project, and they reported to somebody else\".] I didn't wait for the review. We talked alone in the same week. I gave two real examples, said what they caused, and asked, \"What's going on?\" The cause was [skill, interest, too much work, or something private]. So we agreed on one goal: [the goal] by [date]. I helped with [the help], and we met for 15 minutes every week. After each meeting I sent two lines, so that we both remembered the same thing. After [time], [what changed, with a number]. [Or: it didn't work, and we moved them to another role.] The rest of the team noticed, too: [one sign]. What I'd do sooner is [one thing].",
      short: "Someone on my team, [their role], started to [what you saw]. I didn't wait for the review. We talked alone that week, with two real examples, and I asked what was going on. The cause was [skill, interest, too much work or something private]. We agreed on [the goal] by [date], I helped with [the help], and we met every week. After [time], [what changed]. Next time I'd [one thing you'd do sooner].",
      points: ["**Early.** You saw it and talked in the same week, alone.", "**Facts.** Two real examples, and what they caused.", "**The cause.** Skill, interest, too much work, or something private.", "**A goal with help.** One goal, a date, your help, and a short talk every week.", "**The end.** What changed, or the fair decision when it didn't."],
      basis: "frame",
      own: "Say in one sentence whether this person reported to you. Interviewers ask, and the answer changes what you were allowed to do.",
      s: "gl_under opm_ecq"
    },
    {
      id: "split",
      group: "people",
      imp: "less",
      title: "Splitting up the work, and handing a task to someone",
      why: "An interview for an operations engineer asked it as a small case. Implementation jobs ask for a story about handing work to others. The government's definition of accountability has it in one line: set the goals, set the priorities, share out the work. [[opm_comp]]",
      terms: ["raci", "dri"],
      see: "hire#t-nopower",
      what: "Show an order: what matters most, what must wait for something else, who fits, and one owner for each task. GitLab uses the same rule: a task has only one person who is responsible in the end. [[gl_dri]]",
      table: {
        title: "A made-up plan for a small move to a new office",
        head: ["Task", "Waits for", "Owner, and why"],
        rows: [
          ["Order the internet line", "Nothing. It takes 4 weeks, so it starts first", "Ana. She did it last time"],
          ["Plan the desks", "Nothing", "Ben. He wants to learn it, so Ana checks it"],
          ["Tell the staff the date", "The date of the line", "Carla. People ask her anyway"],
          ["Move the computers", "Line and desks", "Ben and Dan, with Dan as the owner"]
        ]
      },
      more: [
        "**How to choose the person.** GitLab names three things to look at: how much work the person has now, what they're good and not so good at, and their experience with this kind of task. [[gl_delegate]] Say a fourth one, too: who wants to learn it.",
        "**In a group interview, they watch how you do it.** Suggest a way in one sentence and ask if it works for the others. Write the list where all can see it. Ask the quiet person which part they'd like. Watch the time. Don't take the best task for yourself.",
        "**If you have little experience:** a school project, a family event, a kitchen shift or a volunteer day has tasks, people and a date. Use that.",
        "**A made-up example of handing over work.** \"Every Monday I spent three hours on a sales report. I gave it to a colleague who wanted to learn Excel. I showed him once, he did it twice while I watched, and then it was his. We agreed that he asks me only when two totals differ. In week five he found a faster way.\""
      ],
      breaks: [
        "Everybody gets the same number of tasks, although one task takes a day and another one a month.",
        "Two owners for one task, or \"the team\" as the owner.",
        "You start with the easy tasks, and the long one starts too late.",
        "You hand over a task and forget it. GitLab's guide says that this isn't delegating, it's abandoning the task. [[gl_delegate]]"
      ],
      checks: [
        "Practice out loud with any list of six tasks and three people. Give yourself two minutes.",
        "Have one true story about a task that you handed over, with the first thing that went wrong.",
        "Learn the sentence: \"Which task blocks the others?\""
      ],
      next: [
        { q: "Tell me about a time you handed work to other people.", a: "\"I gave [the task] to [their role], because [the reason]. I said what the result must look like and by when, and I left the way to them. We agreed on [two short checks]. When [the first problem] came, I asked what they'd do, and I didn't take it back. In the end, [the result], and now [they do it alone].\"" },
        { q: "Somebody is stuck and wants to give the task back. What do you do?", a: "\"I ask what they tried and what they'd try next. Often they need one decision or one contact, not a new owner. I help with that part. I take the task back only when the date is in real danger, and I say that it's because of the date.\"" },
        { q: "What if two people want the same task?", a: "\"I ask both why. If one wants to learn it and the other one knows it, the first can do it and the second can check it. If both are equal, I decide by who has time now, and the other one gets the first choice next time. I tell both the reason.\"" }
      ],
      q: "Your team has many tasks. How would you split them up?",
      a: "First I'd ask two questions: what has to be ready first, and which tasks wait for another one? Then I'd write all tasks on one list that everybody can see. The long and the risky ones start first, because we need the most time there. Next, I'd match people to tasks. I look at who knows the work, who has time, and who wants to learn it. Somebody who's new to a task gets a partner. Each task gets one owner, a date, and one sentence that says when it's done. Then I'd ask the team, \"What did I miss, and who has too much?\" After [a day or a week], we'd look at the list again and move work if somebody is stuck. I did it like that on [your project]: we had [number] tasks and [number] people, and [the result]. The thing I'd watch is [such as the one person everybody needs].",
      short: "First I'd ask what has to be ready first, and which tasks wait for another one. I'd put them all on one list, with one owner and a date for each. Long and risky tasks start first. Then I'd look at who knows the work, who has time, and who wants to learn it. We'd check after [a short time] and move work if somebody is stuck. I did that on [project], and [the result].",
      points: ["**Order.** What must be ready first, and what waits for something else.", "**One list.** Everybody sees it. Each task has one owner and a date.", "**Long and risky first.** The rest can move around them.", "**People.** Who knows it, who has time, who wants to learn it.", "**Check again.** Soon, and then move work to where it's needed."],
      basis: "frame",
      own: "If you have no project for the last sentence, leave it out. The steps alone answer the question.",
      s: "opm_comp gl_dri gl_delegate"
    }
  ]);
})();

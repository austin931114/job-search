// The reader's own stories, for every page: the questions about the reader, the saved stories in every shape an older page wrote, and which
// story fits which question. behavioral.html (My stories) shows and changes them. A practice page shows the story that answers its question
// (Stories.card), and the plan asks what is not written yet (Stories.missing). No document in here: tests/stories-test.js runs this file on its own.
//
// Saved in prepSite.v1 under beh, and on every device that uses serve.js (sync.js). The first four keys are those of the older pages and keep their names:
//   stories: { <prompt id>: { s, t, a, r, text, bank, notes, at } }   s, t, a, r: the four fields. text: a draft in one field.
//                                                                     bank: the title of a bank story used for this question.
//   bank: [{ title, st, a, r }]                                       st: situation and task in one field.
//   done, choices, emp, converted
// Added by this page: title in a story, id and t in a bank story, use: { <prompt id>: 's:<key>' or 'b:<id>' } for a story chosen
// for a question, and told: { <prompt id>: { rate, secs, n, t, pts, of, own } } for the last time it was told out loud (pts: the parts of the
// own story that were ticked, or without own the points of a good answer).
(function () {
  'use strict';
  var FIELDS = ['s', 't', 'a', 'r'];

  // Each kind: id, group, how many reports ask it (the 15 lists in research_notes/Asked questions by job, sorted by their words on
  // 2026-12-24), the question, what they want to hear, and the prompts of data/behavioral.js that ask the same thing, the best one
  // first. The most asked kinds come first in every list.
  var KINDS = [
    ['intro', 'you', 89, 'Tell me about yourself.', 'What you do now, two results that led here, and why this job. 60 to 90 seconds.', 'all-b02'],
    ['why', 'you', 113, 'Why do you want to work here, in this job?', 'One true reason that fits this employer, and one part of the posting that matches your work.', 'all-b04 dct-b11 all-b05 p12 cb-09 nf-04 dcc-b25'],
    ['proudest', 'work', 108, 'Walk me through the most complex project you led.', 'The goal, your own part, one hard choice, and a result with a number.', 'all-b06 pm-s01 ae-p01 sef-p06 ana-b12'],
    ['conflict', 'people', 67, 'Tell me about a conflict with a coworker or another team.', 'Both sides told fairly, what you said, and what was agreed.', 'all-b07 sup-b19 ana-b13 pm-s13'],
    ['mistake', 'wrong', 56, 'Tell me about a mistake you made at work.', 'A real mistake, how fast you told people, and what you changed after it.', 'pm-s09 dcc-b04 cc-02 p03 dct-b02 sup-b18 sef-p05 ana-b02'],
    ['hard', 'wrong', 45, 'Tell me about a hard problem, and how you solved it.', 'What broke, how you found the real cause, and what you changed afterwards.', 'sup-b02 dcc-b16 ae-p05 sup-b22'],
    ['simplify', 'work', 18, 'Tell me about something you made simpler or faster.', 'What the old way cost, how you got people to use the new one, and what it saved.', 'pm-s08 p10 cb-06 dcc-b21 dcc-b26 sup-b14 ana-b06'],
    ['lead-team', 'people', 22, 'Tell me about a time you led other people.', 'Your real role, the help you gave, and what changed for the person.', 'all-b08 pm-s16 pm-s15 sef-p11 pm-s20'],
    ['team', 'you', 17, 'How do you work with other people?', 'Two or three habits, each with a short real example.', 'all-b09'],
    ['difficult-customer', 'people', 24, 'Tell me about a customer who was upset with you.', 'What upset them, how you listened first, and how things are between you now.', 'p05 sup-b17'],
    ['urgent', 'wrong', 44, 'Tell me about a time when everything was urgent.', 'What each one would cost if it was late, the rule you used, and who you told.', 'all-b10 dcc-b15 sup-b03'],

    ['leaving', 'you', 25, 'Why are you leaving your job, or why did you leave the last one?', 'One calm, true sentence. Then what you want next.', 'all-b01'],
    ['strengths', 'you', 9, 'What are your strengths, and why should we hire you?', 'Two strengths that the posting asks for, each with one real result.', 'all-b11 pm-s18 pm-s19'],
    ['weakness', 'you', 9, 'What is a weakness you are working on?', 'A real weakness that is not the main skill of the job, and what you do about it every week.', 'all-b03 sef-p13'],
    ['ai-use', 'you', 36, 'How do you use AI in your work, and how do you know it helped?', 'One real task, how you checked the output, and a number before and after.', 'all-b13 sup-b07 sef-p09'],
    ['ethics', 'you', 4, 'What do you do when the right thing could cost you or the company?', 'One question to make it clear, a clear decision, and the rule behind it.', 'all-b12'],
    ['gov', 'you', 1, 'What experience do you have with government contracts?', 'An honest first sentence, then the work that comes closest to it.', 'pm-s21'],
    ['shifts', 'you', 1, 'Tell me about a time you worked nights, weekends or on call.', 'What the schedule was, how people could count on you, and how you handled it.', 'dcc-b24 dct-b05'],

    ['ambiguity', 'work', 28, 'Tell me about a project where the goal was unclear, or changed halfway.', 'What you did first, who you checked it with, and what came out of it.', 'pm-s10 sef-p04 ana-b09'],
    ['not-my-job', 'work', 9, 'Tell me about a problem that was not your job, and you took it on anyway.', 'Why nobody else did it, what you did, and who looks after it now.', 'pm-s12 p02 cb-03 dcc-b01'],
    ['facts', 'work', 11, 'Tell me about a decision you made before you had all the facts.', 'What you did not know, why it could not wait, and how you checked it soon after.', 'sup-b10'],
    ['safety', 'work', 3, 'Tell me about a risk you saw early, and what you did about it.', 'How you noticed it, what you chose to do, and what happened then.', 'pm-s07 nf-02 dcc-b19 dct-b03 sup-b13'],
    ['learn-fast', 'work', 6, 'Tell me about something you had to learn quickly.', 'How little you knew at the start, how you learned it, and what you delivered with it.', 'p08 dcc-b08 cc-05 nf-05 dct-b07 ana-b08'],
    ['idea', 'work', 4, 'Tell me about an idea of yours that went further than your task.', 'Where the idea came from, how you tried it small, and what changed.', 'sef-p08 ana-b07'],
    ['fast-quality', 'work', 16, 'Tell me about a time you had to deliver fast and still do it well.', 'What you left out on purpose, what you did not cut, and the result.', 'p07 cb-02 cc-01'],
    ['decision', 'work', 11, 'Tell me about a time data changed a decision.', 'The question, how you checked the data, and the decision that changed.', 'pm-s05 dcc-b11 sef-p02 ana-b01'],
    ['raise-bar', 'work', 3, 'Tell me about a time you raised the quality of some work.', 'What was good enough before, what you changed, and what it prevented.', 'dcc-b10 cb-08'],
    ['built-used', 'work', 0, 'Tell me about something you built that other people used.', 'Who used it, what they did with it, and what changed for them.', 'dcc-b12 ae-p03 sef-p12'],
    ['cost', 'work', 0, 'Tell me about a time you saved money or time.', 'How you found it, how you measured it, and how it stayed that way.', 'dcc-b17 sup-b12'],
    ['reliability', 'work', 0, 'Tell me about something you made more reliable.', 'How it failed before, what you changed, and how you know that it holds.', 'cc-04'],
    ['procedure', 'work', 0, 'Tell me about a time you followed a written procedure when a shortcut looked faster.', 'Why the rule was there, what you did, and what it prevented.', 'dct-b01'],
    ['sensitive', 'work', 0, 'Tell me about a time you handled sensitive or personal data.', 'The rule you followed, and one protection you added.', 'ana-b14'],
    ['equity', 'work', 0, 'Tell me about a time you made sure a group was not overlooked.', 'Which group, how you noticed, and what changed in the result.', 'ana-b11'],

    ['influence', 'people', 12, 'Tell me about a time you needed help from a team that you do not manage.', 'What they cared about, how you made it easy to say yes, and what came of it.', 'pm-s03 dcc-b14 sef-p14 pm-s17 p09 dcc-b06 sup-b04 sup-b09 sef-p01 ae-p02 ana-b03'],
    ['explain', 'people', 12, 'Tell me about a time you explained something technical to people who are not technical.', 'What they needed to decide, what you changed for them, and how you knew that they understood.', 'all-b14 p04 dcc-b22 cb-01 sup-b06 ana-b05'],
    ['persuade', 'people', 21, 'Tell me about a time you disagreed with your manager or someone senior.', 'You said it early and with facts, heard the other side, and helped the final decision to work.', 'pm-s04 dcc-b13 p11 sef-p10 sup-b15 sup-b16 ana-b04'],
    ['feedback', 'people', 12, 'Tell me about hard feedback that you gave or received.', 'What was said, close to the real words, and what changed after it.', 'all-b15 sup-b21 cb-04 sef-p07'],
    ['real-need', 'people', 1, 'Tell me about a customer who needed something different from what they asked for.', 'How you found the real need, what you did, and what changed for them.', 'dcc-b05 pm-s11 p01 nf-01'],
    ['say-no', 'people', 2, 'Tell me about a time you had to say no to a request.', 'The reason in their words, what you offered instead, and how they took it.', 'p06 ae-p04 sef-p03'],
    ['vendor', 'people', 5, 'Tell me about a supplier or a contractor who did not deliver.', 'What you asked them first, what you agreed, and the result with a number.', 'pm-s06 dcc-b23 dcc-b07'],
    ['negotiation', 'people', 6, 'Tell me about a negotiation you took part in.', 'Your part in it, what each side wanted, and what was agreed.', 'dcc-b18'],
    ['diff-style', 'people', 3, 'Tell me about working with someone whose style is very different from yours.', 'The difference without blame, what you changed, and how it worked after that.', 'cc-03 dct-b09 sef-p15'],
    ['team-first', 'people', 0, 'Tell me about a time you put the work of the team before your own.', 'What you put aside, who you told, and what the team got done.', 'cc-06'],
    ['teaching', 'people', 4, 'Tell me about a person who got better at their work because of you.', 'Where they were, what you did with them, and what they could do afterwards.', 'sup-b11 cc-07 ep-06'],
    ['handover', 'people', 3, 'Tell me about handing your work over to someone else.', 'What you wrote down, how you checked that it was clear, and how it went.', 'ep-03 dct-b06'],

    ['bad-news', 'wrong', 21, 'Tell me about a date you were going to miss. What did you do?', 'You said it early, with options and a new date, before anyone asked.', 'pm-s02 dcc-b02 ep-02 sup-b20 pm-s14 dcc-b03 sup-b01'],
    ['outage', 'wrong', 3, 'Tell me about an outage while a customer was waiting for you.', 'How big it was, what you told them and when, and how it came back.', 'ep-01'],
    ['fix-returned', 'wrong', 1, 'Tell me about a problem that came back after you had fixed it.', 'Why the first fix did not hold, the real cause, and how you proved that it was gone.', 'sup-b05 dct-b12'],
    ['forecast-wrong', 'wrong', 1, 'Tell me about a plan or a forecast that turned out wrong.', 'What you had assumed, when you noticed, and what you do differently now.', 'dcc-b09 ae-p06'],
    ['detail', 'wrong', 1, 'Tell me about a small detail that made a big difference.', 'How you noticed it, what it would have cost, and the check you added.', 'cb-05 dct-b04'],
    ['messy-deadline', 'wrong', 0, 'Tell me about a deadline you met with messy data.', 'What you cleaned, what you said openly about its limits, and whether the date held.', 'ana-b10'],
    ['risky-change', 'wrong', 0, 'Tell me about a risky change that you made or had to approve.', 'The risk, how you could go back, and how it went.', 'dcc-b20 sup-b08 ep-04'],
    ['blame', 'wrong', 0, 'Tell me about a time people were looking for someone to blame.', 'How you moved the talk from the person to the cause, and what was fixed.', 'cb-07'],
    ['on-call', 'wrong', 0, 'Tell me about something you did to make on-call work calmer.', 'What woke people up, what you changed, and the number before and after.', 'ep-05'],
    ['part-mismatch', 'wrong', 0, 'The part in your hand does not match the ticket, and they want it done now. What do you do?', 'You stop, say what you see, and get a written yes before you go on.', 'dct-b10']
  ].map(function (k) { return { id: k[0], group: k[1], n: k[2], ask: k[3], want: k[4], ids: k[5].split(' ') }; }).sort(function (a, b) { return b.n - a.n; });
  // The questions of the guides that a story or a short answer about the reader answers, by their ref (data/guide/), with the kinds above. When
  // there are more kinds, the closest one comes first: its story counts, and else that of the next one. tests/stories-test.js finds a question
  // of the topic "stories" that is missing here. NO_STORY: those where a story of the reader is no answer.
  var ASKED = {
    'hire#intro': 'intro', 'hire#manager': 'why', 'dct-hire': 'why', 'hire#switch': 'why leaving', 'se#leader': 'why strengths', 'hire#strengths': 'strengths weakness', 'support#g-fail': 'weakness', 'hire#gap': 'leaving', 'dct-shift': 'shifts',
    'incident#ai-work': 'ai-use', 'psk-aicode': 'ai-use', 'bi#ai': 'ai-use', 'support#g-how': 'learn-fast',
    'se#manager': 'proudest', 'se#present': 'proudest', 'devops#p-why': 'proudest', 'support#y-resume': 'proudest hard', 'aieng#ps-project': 'built-used proudest', 'revops#gtmloop': 'simplify built-used', 'oa#hirevue': 'built-used simplify',
    'hire#conflict': 'conflict', 'hire#disagree': 'persuade', 'hire#teammate': 'feedback conflict', 'hire#nopower': 'influence', 'hire#lead': 'lead-team', 'hire#lowperf': 'teaching lead-team', 'it-hire': 'difficult-customer', 'dcc-interview': 'vendor',
    'support#y-reflect': 'mistake forecast-wrong', 'hire#aiscreen': 'hard', 'sup-dep-lp': 'hard outage', 'devops#post': 'outage hard mistake', 'se#stories': 'difficult-customer hard bad-news', 'hire#honest': 'ethics mistake', 'revops#ownership': 'safety raise-bar',
    'se#p-story': 'ambiguity', 'hire#notmyjob': 'not-my-job', 'hire#customer': 'real-need difficult-customer', 'hire#procedure': 'procedure safety', 'hire#rootcause': 'hard facts', 'hire#faster': 'simplify', 'hire#datachoice': 'decision', 'hire#standard': 'raise-bar', 'hire#fastgood': 'fast-quality', 'incident#adv-trade': 'decision facts', 'analytics#ba-push': 'urgent'
  };
  var NO_STORY = 'sol-values network#stories hire#mypart'.split(' ');
  var GROUPS = [['work', 'Projects and results'], ['people', 'Working with people'], ['wrong', 'When things go wrong'], ['you', 'About you']];
  // The stories to write first: the five that people were asked for most, and what else each of them can answer. Together they
  // answer about 8 in 10 of the reported questions that need a story (tests/stories-test.js counts it). In support, people were
  // asked about an upset customer more than about a full day.
  var FIRST = ['proudest', 'conflict', 'mistake', 'hard', 'urgent'], FIRST_AT = { support: ['difficult-customer', 'conflict', 'hard', 'mistake', 'proudest'] };
  var ALSO = { proudest: 'ambiguity lead-team influence decision', conflict: 'persuade diff-style', mistake: 'bad-news feedback', hard: 'facts learn-fast outage', urgent: 'fast-quality say-no', 'difficult-customer': 'explain real-need' };
  // What helps to remember one.
  var THINK = {
    proudest: 'work that took weeks and that people still use.', conflict: 'a plan, a date or a rule that you and somebody else saw differently.', mistake: 'something you had to put right, and who you told first.',
    hard: 'something that broke, and nobody knew why at first.', urgent: 'a day with three requests and time for one.', 'difficult-customer': 'somebody who called or wrote again and again.'
  };
  // Two short answers that nearly every first call asks for.
  var TALKS = ['intro', 'why'];

  // The fields of a question that is answered with a short talk, not with a story. The order is that of the older pages.
  var LABELS = {
    intro: ['What I do now', 'A job or project before, with a result', 'One more, with a result', 'Why this job'],
    why: ['What they do that I care about', 'The part of this job that fits my work, with a result', 'What I want to learn or build there', 'A second reason, if they ask again'],
    leaving: ['The reason, in one sentence', 'What I did there, or after it', 'Why this kind of job', 'What I bring to it'],
    strengths: ['Strength one, with a result', 'Strength two, with a result', 'Why that fits this job', 'What a manager said about my work'],
    weakness: ['The weakness, and a time it showed', 'Why it matters a little in this job', 'What I do about it every week', 'One sign that it is getting better'],
    team: ['Habit one, with an example', 'Habit two, with an example', 'How I keep people informed', 'The team I do my best work in'],
    'ai-use': ['The task and the tool', 'How I check the output', 'The number, before and after', 'What it got wrong once, and what I changed'],
    ethics: ['What I would ask first', 'What I would decide', 'The rule behind it', 'Who I would tell, and when'],
    gov: ['What I have done, said honestly', 'Work that comes close to it', 'What I know about such contracts', 'Why I want this work'],
    'part-mismatch': ['What I would say first', 'What I would check', 'What I would do', 'Who I would tell']
  };
  var STAR = [['Situation', 'Where, when, what was wrong. Two sentences.'], ['My task', 'What was yours to do. One sentence.'], ['What I did', 'Your steps, with "I". The longest part.'], ['Result', 'What changed, with a number.']];

  // Neutral wording for prompts that were written for one person, and the short names of kinds that are not a cluster.
  var ASK = {
    'all-b01': 'Why did you leave your last job, and why this kind of job now?', 'all-b05': 'Why do you want this kind of job?',
    p12: 'Why do you want a technical job that works with customers?', 'dct-b07': 'Tell me about a time you had to learn a new technical area quickly.',
    'ana-b08': 'Tell me about a time you had to learn a new tool or a new field quickly.'
  };
  var NAMES = {
    proudest: 'A project you led', conflict: 'A conflict at work', mistake: 'A mistake you made', hard: 'A hard problem', urgent: 'Too much at once', 'difficult-customer': 'An upset customer', simplify: 'Something you made simpler',
    ambiguity: 'An unclear goal', 'lead-team': 'Leading people', influence: 'Help from another team', decision: 'A decision with data', persuade: 'A disagreement with your manager', 'diff-style': 'A coworker with another style', 'bad-news': 'A date you missed',
    feedback: 'Hard feedback', facts: 'A decision without all the facts', 'learn-fast': 'Something you learned quickly', outage: 'An outage', 'fast-quality': 'A tight deadline', 'say-no': 'Saying no', explain: 'Explaining something technical', 'real-need': 'What a customer really needed',
    team: 'How you work with others', gov: 'Government contracts', leaving: 'Why you are leaving', why: 'Why this job'
  };
  // What the data leaves out for some kinds: the points to say, and the common mistake.
  var LOOK_ANY = ['The situation in one or two sentences.', 'What you did yourself, step by step.', 'A result with a number.', 'What you do differently since then.'];
  var TRAP = { leaving: 'Saying something bad about the old employer, or telling a long story.', 'messy-deadline': 'Hiding what was wrong with the data.', equity: 'A general wish to be fair, with no real example.' };
  var LOOK = {
    leaving: ['The reason in one calm sentence.', 'Nothing bad about the old employer or the people there.', 'Why this kind of job, tied to work you have done.', 'It ends on this job, not on the old one.']
  };
  var FRAMES = {
    leaving: ['The reason: \'I left [employer] because [one true, calm reason].\'', 'What you take from it: \'There I [what you did or learned], for example [one result].\'', 'What you want: \'Now I want [kind of work], because [reason].\'', 'Why here: \'That is why I applied for this job.\' Then stop, and let them ask.'],
    mistake: ['\'The mistake was mine: [what you did, in one sentence].\'', '\'It affected [who], for [how long]. I saw it when [how you noticed].\'', '\'I told [who] at once, before they found it, and said what I was doing about it.\'', '\'First I repaired it: [your steps]. Then I changed [the check, the test, the habit].\'', '\'Since then [what is different today].\''],
    hard: ['\'Users saw [what], since [when].\'', '\'My first idea was [what], but [the fact that did not fit].\'', '\'I compared a good case with a bad one, and saw [the difference].\'', '\'Before I changed anything, I proved it: [how].\'', '\'The fix took [how long]. I added [an alarm, a test], so that it does not come back.\''],
    persuade: ['\'[Person or team] wanted to [their plan]. I saw a risk: [one sentence].\'', '\'I said it [when and how], showed [the facts], and offered [another way].\'', '\'The decision was [what was decided].\'', '\'After that there was one plan, and I [what you did to make it work].\'', '\'The result was [a number or an effect].\''],
    facts: ['\'We had to choose by [when], and I did not know [what] yet.\'', '\'It was easy to undo, because [why], so I did not wait.\'', '\'I decided [what], and told [who].\'', '\'[Days] later I checked [what]. It was [right or wrong], so I [what you did].\'']
  };
  // Invented examples, one for each of the most asked questions. The other kinds use the strong answer of a drill (EX_PICK).
  var EXAMPLES = {
    intro: ['I look after the booking system of a hotel group, and I am best at finding out why something broke.', 'Before that I ran the help desk of a school. I cut the waiting time from 2 days to 4 hours.', 'Then I wrote the checks that now stop 9 of 10 bad files before they go out.', 'I want this job because your customers run hospitals, and the answer has to be right the first time.'],
    why: ['You publish a report after every outage, and I like that openness.', 'The posting asks for clear writing. I wrote the weekly report that 40 managers used.', 'I want to learn how you do this for ten times as many users.', 'And I spoke with someone on the team, who said that new people get real work in week one.'],
    proudest: ['A group of 14 clinics booked visits in 3 old systems, and 1 visit in 10 was booked twice.', 'I led the move to one system: 6 people, 5 months.', 'I listed every way a visit could be booked, and moved the 2 smallest clinics first. A supplier was 3 weeks late, so I changed the order and moved the clinics that did not need that part. I left the old reports out, and told the managers why.', 'All 14 clinics moved in 5 months. Double bookings fell from 10% to under 1%. Next time I would train the front desk a week earlier.'],
    conflict: ['Another team wanted to release on Friday. I wanted to wait until Monday, because one test still failed.', 'I had to agree on a date with their lead that same day.', 'I asked for 15 minutes alone with them. I asked what Friday meant for them: a customer demo. I showed the failing test, and what it would do to that demo. Then I offered to release only the part for the demo on Friday.', 'We released that part on Friday and the rest on Tuesday, with no errors. Since then our teams share one list of release rules.'],
    hard: ['Every morning at 9 our booking page was slow for about 20 minutes.', 'I had to find the cause. Two people had already restarted the server.', 'My first idea was too many users, but at 10 there were just as many. I compared a slow minute with a fast one, and saw a report that started at 9. I ran it by hand on a test copy, and the page got slow. I moved the report to 5 in the morning and made its query faster.', 'The slow time went from 20 minutes to zero. I added an alarm for slow queries, and it found a second one a month later.'],
    mistake: ['I sent 40 customers a price list with last year\'s prices.', 'I had to correct it before anyone ordered.', 'I told my manager in the first ten minutes. I wrote to all 40 customers the same morning, said plainly what was wrong, and attached the right list. Then I made a rule: a second person opens the file before it goes out.', 'Nobody ordered at a wrong price. In the 9 months since then, that check has caught 2 more errors.'],
    simplify: ['Every Monday, 3 people spent half a day copying numbers from 5 files into one report.', 'Nobody had asked me to change it, but I was one of the 3.', 'I wrote down each step, and saw that 4 of the 5 files had the same columns. I made one template that reads them, and ran it next to the old way for two weeks. I showed the others that the numbers were the same, and asked what they would miss.', 'The report now takes 20 minutes. All 3 of us use it, and there has been no copying error in the 6 months since then.'],
    urgent: ['One morning a customer\'s export failed, my manager needed numbers for a meeting at noon, and a new colleague was waiting for me.', 'All three needed me, and I could not do all of it by noon.', 'I asked one question for each: what happens if this is two hours late? The export kept 30 people from working, so I took it first. I sent my manager last week\'s numbers at once, and said that the new ones come at two. I asked a teammate to start with the new colleague.', 'The export ran again at 10:40. The meeting was fine with the old numbers. I now ask that question first, every time.'],
    'lead-team': ['I led the technical work of 4 people for 3 months. One of them was late with 3 tasks in a row.', 'I was not their manager. I had to get the work back on time without hurting the team.', 'I asked them alone what was in the way. The tasks were too big and not clear. We cut them into parts of 1 or 2 days, and for two weeks I looked at each part with them in the morning.', 'They finished the next 6 parts on time, and later explained that system to a new colleague. Next time I would ask after the first late task.'],
    team: ['I write the plan down early, so nobody has to guess. On one project that one page replaced a weekly meeting.', 'I ask the other team first what they need from me. Once that was only a date, not a report.', 'I keep one list that everyone can see, and I update it every Friday.', 'I do my best work in a small team that says early when something is late.'],
    'difficult-customer': ['A customer was angry: their report had failed for the third time, and their own boss was waiting for it.', 'I had to get them the report that day, and win back their trust.', 'I let them finish, and said back what it had cost them. I told them what I knew, and when I would write again. I made the report by hand first. Then I looked for the cause: a file name that changed every month.', 'They had the report in 2 hours. It has not failed in the 6 months since then.']
  };
  var EX_PICK = { 'not-my-job': 'dcc-k01', 'bad-news': 'dcc-k02', 'real-need': 'dcc-k03', influence: 'dcc-k04', 'learn-fast': 'dcc-k05', 'raise-bar': 'dcc-k06', decision: 'dcc-k07', persuade: 'dcc-k08', cost: 'dcc-k10', safety: 'dcc-k11', vendor: 'dcc-k14' };
  // Amazon also asks "what would you do" (from the Linux and network pages of this site, before 2026-12-23).
  var WOULD = {
    amazon: [
      ['Dive Deep', 'The dashboard is green, but a customer says that the service is slow. What do you do?', 'I believe the customer first. A dashboard shows only what somebody chose to measure. I ask which page, since when, from where, and if it is always slow. Then I try to see it myself, from the customer\'s side. I look at the slowest requests, because one slow request in fifty hides in an average. I check the way step by step: the name, the connection, the server, the app, the database. At the end I add a check that sees what the customer sees.'],
      ['Ownership', 'The customer\'s problem turns out to be outside your product. What do you do?', 'I do not stop at "this is not our problem", because they still have one. First I make sure that I am right, and I show the proof, such as a test that reaches the server while the app does not answer. Then I say in plain words what is wrong, send the right page, and say who can fix it. I also say where my help ends, so that they do not wait for me.'],
      ['Earn Trust', 'You do not know the answer, and the customer is getting angry. What do you do?', 'I stay calm and tell the truth. I repeat the problem in my own words, and what it costs them. Then: "I do not know the reason yet. This is what I know, this is what I check next, and I will write to you again at three o\'clock." I write at three, even without news. I bring in a colleague early and give them all the facts, so that the customer does not have to start again.'],
      ['Earn Trust', 'How deep is your knowledge of this? Please be honest.', 'Three parts. What you have done yourself, with one example. What you have only read about, said plainly. What you do when you reach that limit: the documentation, a colleague early, and you stay on the case. Say the first part with the same energy as the second.'],
      ['Customer Obsession', 'How do you keep the user in mind when you support many people?', 'I start with what the person cannot do right now, not with the technology. If one tool does not open, I test that tool. I say when they will hear from me again, even if I have no answer yet. And I ask how many others have the same problem and did not write. If it is many, I fix the cause and not only the ticket.'],
      ['Customer Obsession', 'A customer under pressure wants to open a server to the whole internet. What do you do?', 'I take the pressure seriously, but I do not simply say yes. I say the risk in one sentence: open to everyone means that anyone can try to get in. Then I offer something as fast: we allow only the address that needs it. It is their account, so it is their decision. If they still want it, I suggest one port only, a fixed time to close it again, and I write it down in the case.'],
      ['Bias for Action', 'A customer\'s site is down. What do you do in the first ten minutes?', 'First the size: everyone or some users, since when, and what changed just before. Then I tell the customer that I am on it, and when I will write again. Next I check the way quickly: does the name resolve, does the port answer, are the servers healthy, what does the log say? If it started with a change, I suggest to undo it now, and I save the logs first. If I am stuck, I ask a colleague early. When the site is back, we look for the cause in peace.']
    ]
  };
  // The three things interviewers ask most after a story (research_notes/Program and supply question bank, section 2).
  var NEXT = [
    { q: 'What exactly did you do yourself?', a: 'Your own steps, with "I", in the order you did them.' },
    { q: 'How did you measure the result?', a: 'The number before, the number after, and where it came from.' },
    { q: 'What would you do differently now?', a: 'One change, in one sentence.' }
  ];

  // Follow-ups for kinds where the ones of the data belong to another question.
  var NEXTS = {
    hard: [
      { q: 'What was your first idea, and why was it wrong?', a: 'The fact that did not fit, and when you saw it.' },
      { q: 'How did you prove the cause before you changed anything?', a: 'One test, and what it showed.' },
      { q: 'What did you do so that it does not come back?', a: 'An alarm, a test or a check, and whether it has caught something since.' }
    ],
    leaving: [
      { q: 'Why now?', a: 'One true sentence, then back to this job.' },
      { q: 'What did you like most in that job?', a: 'The part that is also a big part of this job, with one example.' },
      { q: 'What would your old manager say about you?', a: 'One good point they really said, and one thing you work on.' }
    ],
    shifts: [
      { q: 'What do you do when you cannot make a shift?', a: 'Who you tell, how early, and who takes over.' },
      { q: 'How do you stay careful in the middle of the night?', a: 'One habit that works for you, such as a checklist for each round.' }
    ],
    'part-mismatch': [
      { q: 'And if they say: just put it in?', a: 'You stay polite, say both part numbers again, and ask for the yes in the ticket.' },
      { q: 'Who else would you tell?', a: 'The shift lead and the person who ordered the part, with both numbers and a photo.' }
    ]
  };

  // The question to expect for a value, where the data names several or none.
  var PREFER = {
    'amzn-customer': 'pm-s11', 'amzn-ownership': 'pm-s12', 'amzn-dive': 'sup-b02', 'amzn-backbone': 'pm-s04', 'amzn-results': 'pm-s02', 'amzn-trust': 'pm-s09', 'amzn-bias': 'sup-b10',
    'amzn-standards': 'sup-b05', 'amzn-simplify': 'pm-s08', 'amzn-learn': 'p08', 'amzn-right': 'sup-b18', 'amzn-develop': 'sup-b11', 'amzn-big': 'sup-b15', 'amzn-frugality': 'sup-b12', 'amzn-employer': 'sup-b14', 'amzn-scale': 'sup-b13',
    'gitlab-speed': 'p07', 'gitlab-ownership': 'p02', 'gitlab-customer': 'pm-s11', 'twilio-customer': 'pm-s11', 'microsoft-respect': 'all-b07', 'microsoft-diverse-inclusive': 'cc-03', 'coresite-have-fun': 'all-b09', 'coresite-build-connections': 'cc-03', 'coresite-win-as-a-team': 'dcc-b06'
  };
  // Amazon's own order of its principles, which people learn them in.
  var ORDER = 'amzn-customer amzn-ownership amzn-simplify amzn-right amzn-learn amzn-develop amzn-standards amzn-big amzn-bias amzn-frugality amzn-trust amzn-dive amzn-backbone amzn-results amzn-employer amzn-scale'.split(' ');
  var GUESS = [
    [/customer|member|mission|resident|government|purpose|everyone/i, 'real-need explain'], [/vulnerab/i, 'feedback mistake'], [/integrity|right thing|ethic|responsib/i, 'mistake ethics bad-news'],
    [/inclus|respect|welcom|divers|empath|open-?mind|equit|one fairfax/i, 'diff-style conflict'], [/team|collab|camaraderie|competenc/i, 'influence team-first lead-team'], [/learn|curio|agil/i, 'learn-fast idea'],
    [/communicat/i, 'explain'], [/balance/i, 'urgent'], [/bold|big|innov|growth/i, 'idea simplify built-used'], [/talent/i, 'teaching'], [/excellen|mastery|rigor|standard/i, 'raise-bar decision'], [/win|result|action|own/i, 'proudest not-my-job']
  ];

  // ------------------------------------------------------------ small helpers
  function str(v) { return v == null ? '' : String(v); }
  function full(v) { return !!str(v).trim(); }
  function words(t) { t = str(t).trim(); return t ? t.split(/\s+/).length : 0; }
  function stop(t) { return /[.!?'"]$/.test(t) || !t ? t : t + '.'; }
  // Takes out of a text of the data what only made sense on the older pages, or for one person.
  function clean(t) {
    return str(t).replace(/^\*\*(More|Less) important\.\*\*\s*/, '').replace(/ \(see the prompt on [^)]*\)/g, '').replace(/, such as the \w+, then /g, ', then ')
      .replace(/; the employer picker on this page has some of them/, '; "For one employer" on this site has some of them').replace(/; your \w+ said about \d+/g, '').replace(/ All 16 principles are in the study guide section[^.]*\./, '').replace(/\bThe lesson:/g, 'What you learned:').replace(/^Lesson:/, 'What you learned:')
      .replace(/\ba piece of (work|advice)\b/g, function (all, x) { return x === 'work' ? 'a task' : 'advice'; }).replace(/\bOne piece of advice\b/g, 'The advice').replace(/\bpiece of advice\b/g, 'advice').replace(/\bpieces of (work|advice)\b/g, function (all, x) { return x === 'work' ? 'tasks' : 'advice'; })
      .replace(/\bone lesson\b/g, 'what you learned').replace(/\bOne honest lesson\b/g, 'One honest thing that you learned').replace(/\bthe lesson\b/g, 'what you learned').replace(/\ba lesson\b/g, 'something you learned')
      .replace(/^How you noticed the pattern\./, 'How you noticed that the cases were alike.');
  }

  // B: window.BEHAVIORAL. Without it (on every page but My stories) it still finds, reads and counts stories, but knows no words of a prompt.
  function make(B) {
    var PROMPT = {}, KIND = {}, OF = {}, CLUSTER = {}, EMP = {}, VALUE = {}, PICK = {};
    B = B || { prompts: [], employers: [], choices: [] };
    B.prompts.forEach(function (p) { PROMPT[p.id] = p; });
    KINDS.forEach(function (k) { KIND[k.id] = k; k.ids.forEach(function (id) { OF[id] = k.id; }); });
    (B.clusters || []).forEach(function (c) { CLUSTER[c.id] = c.label; });
    B.employers.forEach(function (e) { EMP[e.id] = e; e.values.forEach(function (v) { VALUE[v.id] = v; }); });
    B.choices.forEach(function (c) { PICK[c.id] = c; });

    // ---------------------------------------------------------- questions
    function inRole(p, role) { return role === 'all' || !role || p.roles.indexOf(role) >= 0; }
    function kindOf(pid) { return KIND[OF[pid]] || null; }
    // The prompt of a kind that this job family asks, or else its best one.
    function lead(id, role) { var ids = KIND[id].ids; return ids.filter(function (x) { return inRole(PROMPT[x], role); })[0] || ids[0]; }
    function ofRole(id, role) { return KIND[id].ids.some(function (x) { return inRole(PROMPT[x], role); }); }
    function wording(pid, role) { var p = PROMPT[pid], v = ((p && p.variants) || []).filter(function (x) { return x.role === role; })[0]; return ASK[pid] || clean((v && v.q) || p.q); }
    // The first field that a prompt of the kind has: this prompt first, then the others in their order.
    function field(pid, name) {
      var k = kindOf(pid), ids = [pid].concat(k.ids.filter(function (x) { return x !== pid; })), i, v;
      for (i = 0; i < ids.length; i++) { v = PROMPT[ids[i]][name]; if (v && v.length && !(ASK[ids[i]] && name !== 'follow')) return v; }
      return [];
    }
    function freq(k) { return k.n >= 40 ? 3 : k.n >= 15 ? 2 : k.n ? 1 : 0; }
    function example(k) {
      if (EXAMPLES[k.id]) return { parts: EXAMPLES[k.id] };
      var c = PICK[EX_PICK[k.id]];
      return c ? { text: c.strong } : null;
    }
    // A question ready to show. own: the wording of this prompt, for a question that one employer asks.
    function question(pid, role, own) {
      var k = kindOf(pid), talk = !!LABELS[k.id], ask = own ? wording(pid, role) : k.ask;
      var others = k.ids.filter(function (x) { return inRole(PROMPT[x], role); }).concat(k.ids.filter(function (x) { return !inRole(PROMPT[x], role); }));
      var follow = field(pid, 'follow'), look = field(pid, 'look'), model = ASK[pid] ? [] : PROMPT[pid].model || [];
      return {
        id: pid, kind: k.id, group: k.group, ask: ask, want: k.want, freq: freq(k), talk: talk, secs: talk ? 90 : 120,
        fields: talk ? LABELS[k.id].map(function (l) { return [l, '']; }) : STAR,
        look: (LOOK[k.id] || (look.length ? look : LOOK_ANY)).map(clean).map(stop), trap: stop(TRAP[k.id] || clean(field(pid, 'avoid')[0])),
        next: (NEXTS[k.id] || (follow.length ? follow : NEXT)).map(function (f) { return { q: clean(f.q), a: clean(f.a) }; }),
        frames: (FRAMES[k.id] || model).map(clean).map(function (t) { return t.replace(/^'(.*)'$/, '$1'); }), example: example(k),
        also: others.map(function (x) { return wording(x, role); }).filter(function (q, i, l) { return q !== ask && l.indexOf(q) === i; }).slice(0, 6)
      };
    }

    // ---------------------------------------------------------- saved stories
    function hasText(o) { return !!o && FIELDS.concat(['text', 'bank', 'notes']).some(function (k) { return full(o[k]); }); }
    function told(o) { return !!o && FIELDS.concat(['text', 'st']).some(function (k) { return full(o[k]); }); }
    // A second story for the same question has the key "pm-s09.2".
    function base(key) { return str(key).replace(/\.\d+$/, ''); }
    function bankAt(b, id) { var l = b.bank || [], i; for (i = 0; i < l.length; i++) if (str(l[i].id) === str(id)) return i; return -1; }
    // One story in the shape of the form, whatever page wrote it. Null when it is not there.
    function read(b, sid) {
      var kind = str(sid).slice(0, 2), key = str(sid).slice(2), x, i;
      if (kind === 's:') { x = (b.stories || {})[key]; if (!told(x)) return null; }
      else if (kind === 'b:') { i = bankAt(b, key); x = i < 0 ? null : b.bank[i]; if (!told(x) && !(x && full(x.title))) return null; }
      else return null;
      var o = { id: sid, pid: kind === 's:' ? base(key) : '', title: str(x.title), s: str(kind === 'b:' ? x.st : x.s), t: str(x.t), a: str(x.a), r: str(x.r), text: str(x.text), at: str(x.at) };
      o.name = full(o.title) ? o.title.trim() : short(o.s || o.text || o.a || o.t || o.r);
      return o;
    }
    // The name of a story without a title: its first sentence, or the first words of a long one.
    function short(t) {
      var x = str(t).trim().replace(/^S(ituation)?:\s*/i, '').split(/(?:[.!?](?=\s|$)|\n)/)[0].replace(/\s+/g, ' ');
      x = x.charAt(0).toUpperCase() + x.slice(1);
      return x.length > 64 ? x.slice(0, 60).replace(/\s+\S*$/, '').replace(/[,;:]$/, '') + '...' : x;
    }
    function list(b) {
      return Object.keys(b.stories || {}).map(function (k) { return read(b, 's:' + k); })
        .concat((b.bank || []).map(function (x) { return read(b, 'b:' + x.id); })).filter(Boolean);
    }
    // Bank stories get an id once, so that deleting one of them does not move the others. True when something was added.
    function ids(b) {
      var n = 0, had = {};
      (b.bank || []).forEach(function (x) { if (x.id) had[x.id] = 1; });
      (b.bank || []).forEach(function (x, i) { if (x.id) return; var k = i + 1; while (had['k' + k]) k++; x.id = 'k' + k; had[x.id] = 1; n++; });
      return n > 0;
    }
    // The bank story that an older page noted for a question: by its title, or "Story 3" for one without a title, which has the id k3 (see ids).
    function noted(b, pid) {
      var t = str(((b.stories || {})[pid] || {}).bank).trim(), l = b.bank || [], i, m;
      if (!t) return null;
      for (i = 0; i < l.length; i++) if (str(l[i].title).trim() === t) return read(b, 'b:' + l[i].id);
      m = /^Story (\d+)$/.exec(t);
      return m ? read(b, 'b:k' + m[1]) : null;
    }
    // The story of one prompt itself: the one chosen for it, its own, or the bank story noted for it.
    function own(b, pid) {
      var u = (b.use || {})[pid], x = u && read(b, u);
      if (x) return x;
      var keys = Object.keys(b.stories || {}).filter(function (k) { return base(k) === pid; });
      return keys.map(function (k) { return read(b, 's:' + k); }).filter(Boolean).sort(function (m, n) { return n.at < m.at ? -1 : n.at > m.at ? 1 : 0; })[0] || noted(b, pid);
    }
    // The story for a question: its own, or the latest one of another prompt that asks the same thing.
    function forQ(b, pid) {
      var x = own(b, pid), k = kindOf(pid);
      if (x || !k) return x;
      return k.ids.filter(function (y) { return y !== pid; }).map(function (y) { return own(b, y); }).filter(Boolean).sort(function (m, n) { return n.at < m.at ? -1 : n.at > m.at ? 1 : 0; })[0] || null;
    }
    // The kinds of questions that a story is used for.
    function fits(b, sid, role) { return KINDS.filter(function (k) { var x = forQ(b, lead(k.id, role)); return !!x && x.id === sid; }); }
    function name(k) { return NAMES[k.id] || CLUSTER[k.id] || k.ask; }
    function isTalk(x) { var k = x.pid && kindOf(x.pid); return !!(k && LABELS[k.id]); }
    // The story bank: each story once, in the area of the question it was written for, the most asked question first.
    // [{ id, name, list: [{ x, kind, fit }] }], fit: the questions that it is used for. Areas without a story are left out.
    function shelves(b, role) {
      var l = list(b).filter(function (x) { return !isTalk(x); }).map(function (x) {
        var fit = fits(b, x.id, role), k = (x.pid && kindOf(x.pid)) || null;
        return { x: x, fit: fit, kind: fit.length && fit.indexOf(k) < 0 ? fit[0] : k };
      }).sort(function (m, n) { return KINDS.indexOf(m.kind) - KINDS.indexOf(n.kind) || n.fit.length - m.fit.length || (m.x.at < n.x.at ? 1 : m.x.at > n.x.at ? -1 : 0); });
      return GROUPS.concat([['', 'Not used for a question yet']]).map(function (g) {
        return { id: g[0], name: g[1], list: l.filter(function (y) { return (y.kind ? y.kind.group : '') === g[0]; }) };
      }).filter(function (g) { return g.list.length; });
    }
    // The other stories for a question, those that fit it best first: written for the same question, for one that goes with it (ALSO),
    // in the same area, then the rest.
    function near(b, pid) {
      var k = kindOf(pid), x = forQ(b, pid);
      function far(y) { var m = y.pid && kindOf(y.pid); return !m ? 4 : m === k ? 0 : also(m).indexOf(k) >= 0 || also(k).indexOf(m) >= 0 ? 1 : m.group === k.group ? 2 : 3; }
      return list(b).filter(function (y) { return (!x || y.id !== x.id) && !isTalk(y); }).map(function (y, i) { return { y: y, far: far(y), at: KINDS.indexOf(y.pid && kindOf(y.pid)), i: i }; })
        .sort(function (m, n) { return m.far - n.far || m.at - n.at || m.i - n.i; }).map(function (z) { return z.y; });
    }
    // The latest story of a question counts. So a correction in an older one would put it in the place of the one that is used:
    // change(b, role, fn) runs fn, and then every question that had a story has the same one as before.
    function change(b, role, fn) {
      var pids = KINDS.map(function (k) { return lead(k.id, role); }), was = pids.map(function (p) { return (forQ(b, p) || {}).id; });
      fn();
      pids.forEach(function (p, i) { if (was[i] && (forQ(b, p) || {}).id !== was[i] && read(b, was[i])) use(b, p, was[i]); });
    }
    // The reader's story for a question of the guides: { kind, talk, pid, x, may }, or null when no story answers it. x: the story, or null. may:
    // one that was written for another question and can answer this one too. pid: the question of My stories that shows the same story.
    function forRef(b, ref) {
      var l = str(ASKED[ref]).split(' ').filter(Boolean).map(function (id) { return KIND[id]; }), k = l.filter(function (y) { return !!forQ(b, y.ids[0]); })[0] || l[0];
      return !k ? null : { kind: k, talk: !!LABELS[k.id], pid: k.ids[0], x: forQ(b, k.ids[0]), may: offer(b, k.ids[0]) };
    }
    // The stories to write first in this job, and the other questions that such a story can answer.
    function first(role) { return (FIRST_AT[role] || FIRST).map(function (id) { return KIND[id]; }); }
    function also(k) { return (ALSO[k.id] || '').split(' ').filter(Boolean).map(function (id) { return KIND[id]; }); }
    // For a question without a story: the one that is written for another question and can answer this one too.
    function offer(b, pid) {
      var k = kindOf(pid);
      return !k || forQ(b, pid) ? null : KINDS.filter(function (x) { return also(x).indexOf(k) >= 0; }).map(function (x) { return forQ(b, x.ids[0]); }).filter(Boolean)[0] || null;
    }
    // How many true stories there are: an answer about yourself is not a story.
    function count(b) { return list(b).filter(function (x) { var k = x.pid && kindOf(x.pid); return !(k && LABELS[k.id]); }).length; }
    // A free key for one more story of this prompt.
    function fresh(b, pid) { var s = b.stories || {}, n = 2; if (!told(s[pid])) return 's:' + pid; while (s[pid + '.' + n]) n++; return 's:' + pid + '.' + n; }
    // v: { s, t, a, r, text, title, notes }, only the keys to write. A story without any text is taken out, as before.
    function write(b, sid, v, now) {
      var key = str(sid).slice(2), x, i;
      if (str(sid).slice(0, 2) === 'b:') {
        i = bankAt(b, key); if (i < 0) return false;
        x = b.bank[i];
        Object.keys(v).forEach(function (k) { x[k === 's' ? 'st' : k] = str(v[k]); });
        x.at = now;
        return true;
      }
      b.stories = b.stories || {};
      x = b.stories[key] || {};
      Object.keys(v).forEach(function (k) { if (full(v[k])) x[k] = str(v[k]); else delete x[k]; });
      x.at = now;
      if (hasText(x)) b.stories[key] = x; else delete b.stories[key];
      return true;
    }
    // Chooses a story for a question, or with '' goes back to the question's own.
    function use(b, pid, sid) { b.use = b.use || {}; if (sid) b.use[pid] = sid; else delete b.use[pid]; }
    function remove(b, sid) {
      var key = str(sid).slice(2), i;
      if (str(sid).slice(0, 2) === 'b:') { i = bankAt(b, key); if (i >= 0) b.bank.splice(i, 1); }
      else if ((b.stories || {})[key]) {
        // What an older page noted for this question stays: its notes, and the bank story it used.
        FIELDS.concat(['text', 'title']).forEach(function (k) { delete b.stories[key][k]; });
        if (!hasText(b.stories[key])) delete b.stories[key];
      }
      Object.keys(b.use || {}).forEach(function (p) { if (b.use[p] === sid) delete b.use[p]; });
    }

    // ---------------------------------------------------------- one line of help under the form
    function secs(v) { return Math.round(FIELDS.concat(['text']).reduce(function (n, k) { return n + words(v[k]); }, 0) / 140 * 60); }
    function coach(v, talk) {
      var W = {}, all = FIELDS.map(function (k) { W[k] = words(v[k]); return str(v[k]); }).join(' '), n = W.s + W.t + W.a + W.r, i = 0;
      if (!n) return '';
      if (talk) return n > 230 ? 'Cut it to 90 seconds.' : '';
      for (; i < 4; i++) if (!W[FIELDS[i]]) return 'Next: write "' + STAR[i][0] + '".';
      var we = (all.match(/\b(we|our|us)\b/gi) || []).length, me = (all.match(/\b(I|my|me)\b/g) || []).length;
      if (!/\d/.test(v.r)) return 'Add a number to the result.';
      if (we > me) return 'Say "I" more often than "we".';
      if (W.a <= Math.max(W.s, W.t, W.r)) return 'Make "What I did" the longest part.';
      if (n > 350) return 'Cut it to 2 minutes.';
      if (n < 60) return 'Add one more step to "What I did".';
      return 'Ready to tell.';
    }

    // The paragraphs of a story in the order of the page: what the reader ticks after telling it. [{ k: 'a', p: 'I first listed ...' }]
    function beats(x) { return [].concat.apply([], ['text'].concat(FIELDS).map(function (k) { return paras(x[k]).map(function (p) { return { k: k, p: p }; }); })); }
    // The paragraphs of a text, and the first words of each one: what helps to go on while telling. [{ k: 'a', l: ['I moved the', ...] }]
    function paras(t) { return str(t).split(/\n\s*\n/).map(function (p) { return p.trim(); }).filter(Boolean); }
    function cues(x) {
      return FIELDS.concat(['text']).map(function (k) {
        return { k: k, l: paras(x[k]).map(function (p) { var w = p.split(/\s+/); return w.length > 9 ? w.slice(0, 8).join(' ').replace(/[,;:.]+$/, '') + ' ...' : p; }) };
      }).filter(function (c) { return c.l.length; });
    }
    // The lines of a note: [{ name, text, asks }]. name: the words before a colon at its start. "They will ask: How? (So.) Why?" also has
    // asks: [{ q: 'How?', a: 'So.' }, { q: 'Why?', a: '' }], because the answer stands in brackets after its question.
    function lines(t) {
      return str(t).replace(/([.!?)"]) +(They will ask[^.:?!]{0,30}: )/g, '$1\n$2').split('\n').map(function (l) { return l.trim(); }).filter(Boolean).map(function (l) {
        var m = /^([^.:?!]{2,40}):\s+(?=\S)/.exec(l), o = { name: m ? m[1] : '', text: m ? l.slice(m[0].length) : l, asks: [] };
        if (/^They (will|may|might) ask/i.test(o.name)) o.asks = asks(o.text);
        return o;
      });
    }
    function asks(t) {
      var out = [], i = 0, j, k, deep, a, rest;
      while ((j = t.indexOf('?', i)) >= 0) {
        a = ''; k = j + 1; while (t.charAt(k) === ' ') k++;
        rest = j + 1;
        if (t.charAt(k) === '(') {
          for (deep = 0, j = k; j < t.length; j++) { if (t.charAt(j) === '(') deep++; else if (t.charAt(j) === ')' && !--deep) break; }
          if (j < t.length) { a = t.slice(k + 1, j).trim(); out.push({ q: t.slice(i, rest).trim(), a: a }); i = j + 1; continue; }
        }
        out.push({ q: t.slice(i, rest).trim(), a: '' }); i = rest;
      }
      rest = t.slice(i).trim();
      if (rest && out.length) out[out.length - 1].a += (out[out.length - 1].a ? ' ' : '') + rest;
      return out;
    }
    // Can it be told? Not while one of the four parts is empty.
    function ready(v, talk) { return secs(v) > 0 && !/^Next/.test(coach(v, talk)); }

    // ---------------------------------------------------------- practice
    function last(b, pid) {
      var k = kindOf(pid), best = null;
      (k ? k.ids : [pid]).forEach(function (x) { var t = (b.told || {})[x]; if (t && (!best || t.t > best.t)) best = t; });
      return best;
    }
    // It was told out loud: in My stories, or as the answer in a mock interview (Stories.said). v: { rate, secs, pts, of, own }.
    function mark(b, pid, v, now) { v.n = ((last(b, pid) || {}).n || 0) + 1; v.t = now; (b.told = b.told || {})[pid] = v; }
    // The words of the question for the next telling: its own the first time, then the other ways people ask it, one after the other. So the
    // reader learns to find the story, and not the answer to one sentence.
    function asked(b, pid, role) {
      var q = question(pid, role), n = (last(b, pid) || {}).n || 0, l = q.talk ? [] : q.also.filter(function (y) { return /^(Tell me|Describe|Walk me)/.test(y); });
      return n && l.length ? l[(n - 1) % l.length] : q.ask;
    }
    // The question to tell next. 0: rated Not yet some time ago. 1: one of the seven that are asked most (TALKS and first) and that nobody told
    // yet. 2: one of the seven whose time has come again (AGAIN: hours after the first, the second and each later telling). 3: another one that
    // nobody told. 4: the one told longest ago. 5: rated Not yet just now. o.soon: the interview is close, so nothing new comes, only the seven
    // again. o.due: only 0 to 2, and '' says that it is enough for now.
    var AGAIN = [4, 20, 72];
    function nextTell(b, role, now, skip, o) {
      var top = TALKS.concat(first(role).map(function (k) { return k.id; })), l; o = o || {};
      l = KINDS.map(function (k, i) { var n = top.indexOf(k.id); return { pid: lead(k.id, role), top: n >= 0, i: n < 0 ? i + top.length : n }; }).filter(function (x) { return x.pid !== skip && !!forQ(b, x.pid); });
      l.forEach(function (x) {
        var t = last(b, x.pid), h = t ? (now - t.t) / 3600000 : 0; x.t = t ? t.t : 0;
        x.rank = !t ? (x.top ? 1 : o.soon ? 4.5 : 3) : t.rate !== 'got' ? (h > 1 / 6 ? 0 : 5) : x.top && h > (o.soon ? 1 : AGAIN[Math.min(t.n || 1, AGAIN.length) - 1]) ? 2 : 4;
      });
      l.sort(function (m, n) { return m.rank - n.rank || m.t - n.t || m.i - n.i; });
      if (o.due) return l.length && l[0].rank < 3 ? l[0].pid : '';
      return l.length ? l[0].pid : skip && forQ(b, skip) ? skip : '';
    }
    // The first question that needs a story and has none: one of the first five, then the most asked of the others.
    function nextWrite(b, role, skip) {
      var five = first(role), l = five.concat(KINDS.filter(function (k) { return five.indexOf(k) < 0 && !LABELS[k.id] && ofRole(k.id, role); })).map(function (k) { return lead(k.id, role); }).filter(function (p) { return p !== skip && !forQ(b, p); });
      return l[0] || '';
    }

    // ---------------------------------------------------------- pick the best answer
    // At most n questions of one drill: those never answered first, then those answered wrong, then the oldest ones.
    function drill(kind, role, log, shuffle, n) {
      var l = B.choices.filter(function (c) { return c.kind === kind; }), mine = l.filter(function (c) { return inRole(c, role); }), last = {};
      (log || []).forEach(function (e) { if (e.kind === 'beh-choice') last[e.id] = e; });
      return shuffle(mine.length ? mine : l).map(function (c, i) { var e = last[c.id]; return { c: c, i: i, k: !e ? 0 : !e.ok ? 1 : 2, at: e && e.ok ? str(e.at) : '' }; })
        .sort(function (x, y) { return x.k - y.k || (x.at < y.at ? -1 : x.at > y.at ? 1 : 0) || x.i - y.i; }).slice(0, n).map(function (x) { return x.c; });
    }

    // ---------------------------------------------------------- one employer
    function valuesOf(e, role) {
      var seen = {};
      function at(v) { return e.id === 'amazon' ? ORDER.indexOf(v.id) : v.role === role ? 0 : 1; }
      return e.values.filter(function (v) { return !/^From the /.test(v.name); }).map(function (v, i) { return [v, i]; }).sort(function (x, y) { return at(x[0]) - at(y[0]) || x[1] - y[1]; }).map(function (x) { return x[0]; }).filter(function (v) {
        var n = v.name.replace(/\(.*$/, '').toLowerCase().replace(/[^a-z]/g, '');
        return seen[n] ? false : (seen[n] = true);
      });
    }
    // The story behind a question, in a few words: "Tell me about a time you were wrong. What did you do?" gives "A time you were wrong".
    function brief(q) {
      var t = q.replace(/^Tell me about a time (when )?/, 'A time ').replace(/^(Tell me about|Describe) /, '').split(/[.?!](?:\s|$)/)[0];
      return t.charAt(0).toUpperCase() + t.slice(1) + (/^(What|How|Why|Who|Do|Did|Would|Have|Are|Is) /.test(t) ? '?' : '');
    }
    // Each value with the question to expect. Two values get two different questions while there are enough.
    function expect(e, role) {
      var used = {};
      return valuesOf(e, role).map(function (v) {
        var l = B.prompts.filter(function (p) { return p.values.indexOf(v.id) >= 0; });
        if (!l.length && v.themes) l = B.prompts.filter(function (p) { return p.themeKey && v.themes.indexOf(p.themeKey) >= 0; });
        l = l.filter(function (p) { return !ASK[p.id]; });
        var pid = PREFER[v.id], sure = !!(pid || l.length);
        if (!pid) {
          var mine = function (p) { return p.values.filter(function (x) { return e.values.some(function (y) { return y.id === x; }); }).length; };
          l = l.map(function (p, i) { return [p, i]; }).sort(function (x, y) { return (inRole(x[0], role) ? 0 : 1) - (inRole(y[0], role) ? 0 : 1) || mine(x[0]) - mine(y[0]) || x[1] - y[1]; }).map(function (x) { return x[0]; });
          pid = (l.filter(function (p) { return !used[OF[p.id]]; })[0] || l[0] || {}).id;
        }
        if (!pid) {
          var said = v.name.replace(/^[^:]*:\s*/, ''), g = GUESS.filter(function (x) { return x[0].test(said); }).concat(GUESS.filter(function (x) { return x[0].test(str(v.text)); })).map(function (x) { return x[1]; }).join(' ').split(' ').filter(Boolean);
          pid = lead(g.filter(function (k) { return !used[k]; })[0] || g[0] || 'proudest', role);
        }
        used[OF[pid]] = true;
        return { v: v, pid: pid, sure: sure };
      });
    }

    // ---------------------------------------------------------- stories of the one-role pages before 2026
    // Reads what the old pages saved (state.behOld, copied by common.js) into beh, once for each of them. True when it changed.
    function convert(s, now) {
      var old = s.behOld || {}, changed = false;
      s.beh = s.beh || {};
      var b = s.beh;
      b.converted = b.converted || {};
      Object.keys(old).forEach(function (role) {
        if (b.converted[role]) return;
        var o = old[role] || {}, map = (B.idMap || {})[role] || {};
        changed = true; b.converted[role] = now;
        b.stories = b.stories || {}; b.emp = b.emp || {}; b.choices = b.choices || {}; b.done = b.done || {};
        function id(k) { return map[k] || k; }
        function story(k, rec) {
          var o2 = {};
          FIELDS.forEach(function (x) { var v = rec[x] != null ? rec[x] : rec[x.toUpperCase()]; if (v) o2[x] = v; });
          if (rec.at) o2.at = rec.at;
          if (!hasText(o2)) return;
          var cur = b.stories[id(k)] || {};
          Object.keys(o2).forEach(function (x) { if (!cur[x]) cur[x] = o2[x]; });
          b.stories[id(k)] = cur;
        }
        function choice(kind, r) {
          if (!r) return;
          var c = { at: r.at, right: r.right != null ? r.right : r.ok, n: r.n };
          if (!b.choices[kind] || String(c.at) > String(b.choices[kind].at)) b.choices[kind] = c;
        }
        var ob = o.beh;
        if (ob) {
          if (typeof ob.emp === 'string' && b.emp[role] == null) b.emp[role] = EMP[ob.emp] ? ob.emp : '';
          if (Array.isArray(ob.stories)) b.bank = (b.bank || []).concat(ob.stories);
          else Object.keys(ob.stories || {}).forEach(function (k) { story(k, ob.stories[k]); });
          Object.keys(ob.notes || {}).forEach(function (k) { story(k, ob.notes[k]); });
          Object.keys(ob.done || {}).forEach(function (k) { if (!b.done[id(k)]) b.done[id(k)] = ob.done[k]; });
          choice('match', ob.match); choice('pick', ob.pick);
        }
        Object.keys(o.bh || {}).forEach(function (k) {
          var t = o.bh[k]; if (!full(t)) return;
          var cur = b.stories[id(k)] || {};
          if (!cur.text) cur.text = t;
          b.stories[id(k)] = cur;
        });
        if (o.stories && !Array.isArray(o.stories)) Object.keys(o.stories).forEach(function (k) { story(k, o.stories[k]); });
        choice('pair', o.pairs);
      });
      return ids(b) || changed;
    }

    return {
      would: WOULD, kinds: KINDS, groups: GROUPS, first: first, also: also, offer: offer, think: THINK, talks: TALKS.map(function (id) { return KIND[id]; }), fields: FIELDS, emp: EMP, value: VALUE, prompt: PROMPT,
      kindOf: kindOf, lead: lead, own: own, values: valuesOf, ofRole: ofRole, question: question, name: name, freq: freq, clean: clean, words: words,
      hasText: hasText, told: told, read: read, list: list, forQ: forQ, forRef: forRef, fits: fits, count: count, fresh: fresh, write: write, use: use, remove: remove,
      shelves: shelves, near: near, change: change, paras: paras, beats: beats, cues: cues, lines: lines, secs: secs, coach: coach, ready: ready, last: last, mark: mark, asked: asked, drill: drill, nextTell: nextTell, nextWrite: nextWrite, brief: brief, expect: expect, convert: convert
    };
  }

  // ------------------------------------------------------------ for the other pages
  var ONE = null;
  function saved() { return window.Prep.load().beh || {}; }
  function logic() { return (ONE = ONE || make()); }
  // What is not written yet and comes first in an interview, as kinds: for a recruiter call the two short answers, else true stories until there
  // are three, the most asked ones first. The plan gives time to write them (day.js).
  function missing(round, role) {
    var S = logic(), b = saved(), l = round === 'recruiter' ? S.talks : S.first(role), n = round === 'recruiter' ? l.length : Math.max(0, 3 - S.count(b));
    return l.filter(function (k) { return !S.forQ(b, k.ids[0]); }).slice(0, n);
  }
  // For a practice page, with the answer to a question of the guides (ref). card: the reader's own story, with the first words of each part, or all
  // of it (whole), and a link to it. start: when there is none yet, a link to write one, or to the story that can answer this too. Both are '' for
  // a question that no story answers, and one of them always is. b: the saved stories, when they are not those of this browser (tests).
  function link(f, text, more) { return '<p class="links"><a href="' + window.Prep.esc(window.Prep.href('behavioral.html', 'q=' + f.pid + (more || ''))) + '">' + text + '</a></p>'; }
  function card(ref, whole, b) {
    var S = logic(), f = S.forRef(b || saved(), ref), esc = window.Prep.esc, my, names, parts;
    if (!f || !f.x) return '';
    my = f.talk ? 'answer' : 'story'; names = f.talk ? LABELS[f.kind.id] : STAR.map(function (y) { return y[0]; });
    parts = whole ? ['text'].concat(FIELDS).filter(function (k) { return full(f.x[k]); }).map(function (k) { return { k: k, l: S.paras(f.x[k]) }; }) : S.cues(f.x);
    return '<section class="mystory" data-nogloss><h2>My ' + my + (f.talk ? '' : ': ' + esc(f.x.name)) + '</h2><dl' + (f.talk ? ' class="talk"' : '') + '>' + parts.map(function (c) {
      var i = FIELDS.indexOf(c.k);
      return '<dt>' + esc(i < 0 ? 'My draft' : names[i]) + '</dt><dd>' + c.l.map(function (p) { return '<p>' + esc(p).replace(/\n/g, '<br>') + '</p>'; }).join('') + '</dd>';
    }).join('') + '</dl>' + link(f, 'Open my ' + my) + '</section>';
  }
  // The first five words of each part, in one line: what is enough to remember it by. '' without an answer of one's own.
  function cue(ref, b) {
    var f = logic().forRef(b || saved(), ref);
    return !f || !f.x ? '' : logic().beats(f.x).slice(0, 4).map(function (y) { return y.p.split(/\s+/).slice(0, 5).join(' ').replace(/[,;:.]+$/, ''); }).join(' \u00b7 ');
  }
  // The stories to have ready for this round, those that are asked most first, as on My stories: at most n of [{ id, name }]. not: the ids that
  // the page shows already.
  function ready(round, role, n, not, b) {
    var S = logic(), by = {}, seen = {}, me = { recruiter: 'intro why leaving strengths', final: 'why strengths weakness' }[round]; b = b || saved();
    S.kinds.forEach(function (k) { by[k.id] = k; });
    me = me ? me.split(' ').map(function (id) { return by[id]; }) : [];
    return (round === 'recruiter' ? me.concat(S.first(role)) : S.first(role).concat(me)).map(function (k) { return S.forQ(b, k.ids[0]); }).concat(S.list(b)).filter(function (x) {
      return x && !seen[x.id] && (seen[x.id] = true) && (not || []).indexOf(x.id) < 0;
    }).slice(0, n).map(function (x) { return { id: x.id, name: x.name }; });
  }
  function start(ref) {
    var f = logic().forRef(saved(), ref);
    if (!f || f.x) return '';
    return f.may ? '<p>Your story "' + window.Prep.esc(f.may.name) + '" can answer this too.</p>' + link(f, 'Use it here, or write another one') : link(f, 'Write my ' + (f.talk ? 'answer' : 'story') + ' for this question', '&edit=1');
  }
  // A question of the guides was answered out loud in a mock interview, and the reader has a story for it: it was told now.
  function said(ref, rate, secs) {
    var f = logic().forRef(saved(), ref);
    if (f && f.x) window.Prep.update(function (s) { logic().mark(s.beh = s.beh || {}, f.pid, { rate: rate, secs: secs }, Date.now()); });
  }
  // How many stories and answers went wrong the last time, for Review.
  function missed() { var t = saved().told || {}; return logic().kinds.filter(function (k) { var x = logic().last({ told: t }, k.ids[0]); return x && x.rate !== 'got' && logic().forQ(saved(), k.ids[0]); }).length; }
  window.Stories = { make: make, asked: ASKED, none: NO_STORY, missing: missing, card: card, cue: cue, ready: ready, start: start, said: said, missed: missed };
})();

// First calls and final steps, part 6: applying again, what happens after the last round, an offer that depends on a contract,
// and a pay range that depends on the place. Written 2026-12-24 from gaps 6 to 9 of research/67-check-interviews-employers.md.
// The answers are frames for any candidate. Facts that only guides and candidates tell say so.
(function () {
  var G = window.INTERVIEW.hire;
  var OWN = "Employers' and agencies' own pages and postings", PREP = "Career guides, references, news and vendors";
  Object.assign(G.sources, {
    goog_apply: { g: OWN, t: "Google: how often you may apply (read December 24, 2026)", u: "https://support.google.com/googlecareers/answer/6095391?hl=en" },
    c1_limit: { g: OWN, t: "Capital One: careers FAQ, with the limit of open applications (read December 24, 2026)", u: "https://www.capitalonecareers.com/faq/" },
    gl_again: { g: OWN, t: "GitLab handbook: questions of candidates, with the waiting times (read December 24, 2026)", u: "https://handbook.gitlab.com/handbook/hiring/candidate-faq/" },
    amz_faqapp: { g: OWN, t: "Amazon: questions about applying (read December 29, 2026)", u: "https://atoz.amazon/en-us/faq/application" },
    amz_bie: { g: OWN, t: "Amazon: interview prep for business intelligence engineers, with the wait after an online test (read December 24, 2026)", u: "https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/business-intelligence-engineer" },
    pf_goog: { g: PREP, t: "Prepfully: Google site reliability engineer, with the committee and the team match (read December 24, 2026)", u: "https://prepfully.com/interview-guides/google-site-reliability-engineer.md" },
    pf_meta: { g: PREP, t: "Prepfully: Meta production engineer, with the committee, the level and the team match (read December 24, 2026)", u: "https://prepfully.com/interview-guides/meta-production-engineer.md" },
    iio_meta: { g: PREP, t: "interviewing.io: Meta's hiring process, with the team match before the offer (read December 24, 2026)", u: "https://interviewing.io/guides/hiring-process/meta-facebook" },
    meta_mgr: { g: PREP, t: "A former Meta manager on the team match (Mastering the Behavioral Interview, 2025; read December 24, 2026)", u: "https://thebehavioral.substack.com/p/metas-interview-loop-structure-team" },
    c_metape: { t: "Meta production engineer, hired one level lower: a story passed on by a newsletter (2025)", u: "https://reliabilitywhisperer.substack.com/p/2025-meta-from-prep-to-offer-my-meta" },
    c_googsre: { t: "Google site reliability engineer: the team match can take very long (Aced, about April 2026)", u: "https://www.aced.io/experiences/google-site-reliability-engineer-interview-3f10d4" },
    usfcr: { g: PREP, t: "USFCR, a consulting firm: contingent job offers in government contracting (August 3, 2026)", u: "https://blogs.usfcr.com/contingent-job-offers-government-contracting" },
    csj_award: { g: PREP, t: "CyberSecJobs: contingent and funded roles in job ads (October 26, 2026)", u: "https://cybersecjobs.com/spotting-contingent-and-funded-roles-in-cyber-job-ads/" },
    mtt_award: { g: PREP, t: "Military Transition Toolkit: contingent offers, with the clause that keeps you out of other bids (September 10, 2026)", u: "https://www.militarytransitiontoolkit.com/blog/contingent-offers-government-contracting-guide" },
    leidos_award: { g: OWN, t: "Leidos: a posting \"contingent upon award\" (December 21, 2026)", u: "https://leidos.wd5.myworkdayjobs.com/External/job/Huntsville-AL/Missile-Systems-Engineer-Intern_R-00199701" },
    toast_zone: { g: OWN, t: "Toast: its pay zones in the US (read December 24, 2026)", u: "https://careers.toasttab.com/us-pay-zones" },
    dbx_zone: { g: OWN, t: "Databricks: its list of four pay zones (PDF, 2024)", u: "https://www.databricks.com/sites/default/files/2024-08/us-pay-zone-mapping.pdf" },
    cf_zone: { g: OWN, t: "Cloudflare: a posting with a range for each group of cities (December 2026)", u: "https://boards.greenhouse.io/cloudflare/jobs/8495039?gh_jid=8495039" },
    dropbox_zone: { g: OWN, t: "Dropbox: a posting that is closed to one of its zones (December 2026)", u: "https://jobs.dropbox.com/listing/8487913?gh_jid=8487913" },
    samsara_zone: { g: OWN, t: "Samsara: a posting whose range depends on the place of work (December 2026)", u: "https://www.samsara.com/company/careers/roles/8162034?gh_jid=8162034" }
  });
  G.topics = (G.topics || []).concat([
    {
      id: "again",
      group: "after",
      imp: "more",
      title: "Applying again, or for several jobs at one employer",
      why: "It comes up when you apply to the same company twice, or for two of its jobs at once. The rules differ a lot: Google makes you wait 90 days for the same job, and GitLab six months. [[goog_apply gl_again]]",
      terms: [],
      see: "hire#t-follow hire#t-rtr",
      what: "Some employers print how long you wait after a no, and how many applications they take at once. The others don't, so ask the recruiter. And have one honest sentence ready: how far you got last time, and what has changed since.",
      table: {
        title: "Rules that employers print",
        head: ["Employer", "The same job again", "How many at once"],
        rows: [
          ["Google", "After 90 days. For technical jobs, people did best with 12 to 18 months more experience [[goog_apply]]", "Up to 3 applications in any 30 days [[goog_apply]]"],
          ["GitLab", "After 6 months, or as soon as you have the skill that was missing. For a similar job, sometimes longer [[gl_again]]", "Not printed there"],
          ["Capital One", "Not printed there", "Up to 5 open applications in the US. Then you wait until one is closed [[c1_limit]]"],
          ["Amazon, all jobs", "Not printed there. Ask the recruiter", "Up to 10 open applications [[amz_faqapp]]"],
          ["Amazon, for business intelligence engineers", "Six months after an online test that you didn't pass [[amz_bie]]", "Not printed there"]
        ]
      },
      more: [
        "**After a no, ask two things.** \"When may I apply again?\" and \"Does that hold for other teams as well?\" Write down both answers with the date.",
        "**For several jobs at once, choose first.** Two or three that fit are better than ten. Google tells you to concentrate on the most suitable ones. [[goog_apply]] If two recruiters of one company call you, tell each of them about the other.",
        "**Don't take an application back only because your resume is newer.** At Capital One you can't apply for that job again if you do. You send them the new resume by email. [[c1_limit]]"
      ],
      breaks: [
        "\"No, I don't think so\", although you did apply. Assume that they can look it up.",
        "The same resume again, a week after the no.",
        "A long story about why the no was unfair.",
        "Ten applications at one company, for jobs that have nothing in common."
      ],
      checks: [
        "Keep a list: the employer, the job, the date, how far you got, and what they said.",
        "Before you apply again, look for \"reapply\" on the employer's careers page.",
        "Change two things before the second try: the resume for this job, and one thing that you have done or learned since."
      ],
      next: [
        { q: "\"Why didn't it work out last time?\"", a: "One sentence, and nobody to blame: \"I got to the technical round, and my SQL was too slow. Since then I've written queries nearly every day, for example [one task].\"" },
        { q: "\"You applied for two of our jobs. Which one do you want?\"", a: "\"The support engineer job, because I like the direct work with customers. The other one is close: the same product. If you think that I fit better there, I'd like to hear why.\"" },
        { q: "\"We've decided to go with somebody else.\"", a: "\"Thank you for telling me. Can I ask two things? What would have made me a stronger candidate? And when may I apply again, also for other teams?\"" }
      ],
      q: "\"Have you applied or interviewed with us before?\"",
      a: "\"Yes, once. In [month and year] I applied for [the job], and I got as far as [the round]. It didn't work out then because [the reason, in half a sentence, if you know it]. Since then I've [what has changed: a project, a course, a year in a job]. For example, I [one concrete thing, with a number]. That's why I'm applying now: this job needs [the skill], and that's what I've been doing most. I should also say that I've applied for [the other job] at your company. This one is my first choice, because [the reason]. Is there anything about the earlier application that matters for the next step, such as a time that I have to wait?\"",
      short: "\"Yes, once: in [month and year], for [the job], and I got as far as [the round]. Since then I've [what has changed], for example [one concrete thing, with a number]. That's why I'm applying now: this job needs [the skill]. I've also applied for [the other job] here, and this one is my first choice. Do I have to wait for anything because of the first time?\"",
      points: ["**Yes or no first.** The truth, in one word.", "**When, and how far.** The month, the job and the round.", "**What has changed.** One concrete thing that you've done since.", "**Your other applications.** Name them, and say which job comes first.", "**The rule.** Ask whether you have to wait."],
      basis: "frame",
      own: "If it's your first time, say so in one sentence, and go on to why you're applying now.",
      s: "goog_apply gl_again c1_limit amz_bie amz_faqapp"
    },
    {
      id: "decide",
      group: "offer",
      imp: "less",
      title: "After the last round: who decides, which team, and which level",
      why: "At some large companies, a yes in the interviews isn't an offer yet. At Google, says a prep guide, finding a team often takes four to six weeks more, and sometimes months. [[pf_goog]] We found no page of Google or Meta on this, only guides and candidates.",
      terms: ["interview-loop"],
      see: "hire#t-timeline hire#t-manager",
      what: "After the last interview, three things can still be open: who says the final yes, which team takes you, and at which level. Ask about all three before you wait.",
      table: {
        head: ["What is open", "What guides and candidates say", "What you do"],
        rows: [
          ["Who decides", "At Google, four or five senior people from other teams read the ratings of your interviewers. [[pf_goog]] At Meta, a group of senior engineers makes the final call. [[pf_meta]]", "Ask when they meet, and when you'll hear."],
          ["Which team", "At Meta you have short, informal talks with managers. You and the manager both have to say yes, and the offer comes after that. [[pf_meta iio_meta]]", "Prepare each talk like one with a hiring manager."],
          ["Which level", "At Meta, the same group decides on it. [[pf_meta]] One candidate was moved down a level after the phone screen, and still got an offer. [[c_metape]]", "Ask before the last round which level they have in mind."]
        ]
      },
      more: [
        "**A yes can run out.** A former Meta manager says that you're very likely to be hired at this point. But if no manager takes you, your candidacy ends at some point. [[meta_mgr]] And a candidate at Google warns that finding a team can take very long, depending on open jobs and on the fit. [[c_googsre]]",
        "**How to prepare for the talk with a manager.** That manager's advice: find out about the team first, take a little longer for \"Tell me about yourself\", bring your own questions, and stay in touch with the recruiter. [[meta_mgr]]",
        "**How long it can take.** One candidate at Meta had the last round in early December, and the offer in the middle of January. [[c_metape]] So go on with your other applications until you have the offer in writing."
      ],
      breaks: [
        "You stop applying, because the last round went well.",
        "You hear \"We'd like to move forward\", and take it for an offer.",
        "You go into the talk with a manager unprepared, because \"the interviews are over\".",
        "You first hear about the lower level when the offer is there."
      ],
      checks: [
        "Before the last round, ask the recruiter: \"Who makes the decision, is the job tied to one team, and which level do you have in mind for me?\"",
        "Have three questions ready for a manager: what the team is building, what a good first half year looks like, and why the job is open.",
        "Write down the date when they want to call, and ask again on that day."
      ],
      next: [
        { q: "\"We'd like to hire you, but one level below.\"", a: "\"Thank you for telling me. What was missing for the higher one? And what is the pay range for this level?\" Then compare it with what you have. Ask also when the level is looked at again, and get the answer in writing." },
        { q: "A manager asks: \"What kind of team are you looking for?\"", a: "Two things that matter to you, and one that doesn't: \"I'd like to work close to customers, and with people who review each other's work. The product area matters less to me. What is your team working on right now?\"" },
        { q: "Three weeks have gone by, and there's no team yet.", a: "Write to the recruiter once a week, and make it easier for them: \"I'm still very interested. I'd also talk with teams in [two other areas or places]. Is there a date when this ends?\"" }
      ],
      q: "\"Your interviews went well. Next come the hiring committee and the team match.\" What do you ask?",
      a: "\"Thank you, I'm really glad to hear that. Can I ask how it goes from here, so that I can plan? First, the committee. When does it meet, and is there anything that I could still add, such as a reference or a project? Second, the team. Will I talk with the managers myself, and how long does it usually take until there's a match? And what happens if there isn't one? Third, the level. Which one are you considering me for, and can that still change? I also want to be open with you: I'm in the last round at another company, and I expect an answer in about two weeks. You're my first choice, so I'd like to keep both on time. When may I call you if I haven't heard anything?\"",
      short: "\"Thank you, I'm glad to hear that. Can I ask three things? When does the committee meet, and can I still add something? Will I talk with the managers myself, and how long does it usually take to find a team? And which level are you considering me for? I'm also in the last round elsewhere, with an answer in about two weeks, and you're my first choice. When may I call you if I haven't heard anything?\"",
      points: ["**Who decides, and when.** And whether you can still add something.", "**The team.** Who talks with whom, how long it takes, and what happens without a match.", "**The level.** Which one they have in mind, and whether it can change.", "**Your other dates.** Say them early and truthfully.", "**The next call.** A day on which you may ask again."],
      basis: "sample",
      own: "Say the part about another company only if it's true.",
      s: "pf_goog pf_meta iio_meta meta_mgr c_metape c_googsre"
    },
    {
      id: "award",
      group: "offer",
      imp: "more",
      title: "An offer that depends on a contract: contingent on award",
      why: "Companies that work for the government write it into postings and offers, often in half a line: Leidos wrote \"contingent upon award\" in a posting of December 21, 2026. [[leidos_award]] Whoever resigns on such an offer can lose both jobs.",
      terms: ["contingent-offer"],
      see: "hire#t-timeline hire#t-sign",
      what: "\"Contingent on award\" means that the company has bid for a contract, or is about to. The job exists only if it wins. [[usfcr]] You can say yes to such an offer. But it isn't a job until there's a second letter without conditions, and with a start date.",
      table: {
        title: "What the offer can depend on",
        head: ["It depends on", "What that means", "Your risk"],
        rows: [
          ["The contract", "The company hasn't won the work yet. If another company wins, there is no job. [[usfcr]]", "The highest"],
          ["The customer", "The company has the contract. Now the agency has to approve you, by your resume. [[usfcr]]", "In between"],
          ["A clearance, or a background check by the government", "The job is there. You wait for the result. [[usfcr]]", "Usually the lowest, but the wait is the longest. [[usfcr]]"]
        ]
      },
      more: [
        "**Other words in a posting that point to it:** \"anticipated award\", \"pending funding\" and \"proposal position\". [[csj_award]] If a posting says \"immediate hire\" as well, ask which of the two is true.",
        "**Why they want your signature so fast.** They need names and resumes for the bid, and the bid has a deadline. [[usfcr mtt_award]] A letter of intent only says that you'd work there if they win. It isn't an offer. [[mtt_award]]",
        "**One clause to look for.** Some letters forbid you to appear in the bid of another company, in one case for 90 days. [[mtt_award]] If that company loses, the winner couldn't name you in the meantime. Ask before you sign, and ask for a shorter time.",
        "**Dates move.** Agencies decide late, and a company that lost can protest. That says nothing about you. [[usfcr]] Who won is public on SAM.gov, so ask for the name of the contract. [[mtt_award]]",
        "**Winning isn't a promise either.** The company can still hire somebody cheaper for the job. And a company that bids to keep its contract can lose it. [[usfcr]]"
      ],
      breaks: [
        "You resign because you signed a letter. A real offer has a start date. [[mtt_award]]",
        "You stop applying, or you turn down another offer.",
        "You sign, and don't see the clause that keeps you out of other bids.",
        "You take silence for a no. During the wait there's usually nothing to report. [[usfcr]]"
      ],
      checks: [
        "Ask your questions by email, so that you have the answers in writing.",
        "Ask for a status every two to three weeks, in two friendly lines. [[usfcr]]",
        "Decide today how long you'll wait, and write the date down.",
        "Give notice only when you have a firm offer with a confirmed start date. [[usfcr]]"
      ],
      next: [
        { q: "\"We need your signature today. The proposal goes out tomorrow.\"", a: "\"I'd like to be in it. One question before I sign: does this letter keep me out of other companies' bids, and for how long? And could you confirm by email that the pay and the title in it are what I'd be offered if you win?\"" },
        { q: "\"The award has slipped by two months.\"", a: "\"Thank you for telling me. I'm still interested. Until there's a firm offer I'm going on with my other applications, so please write to me as soon as you have a new date.\"" },
        { q: "\"How soon could you start once we win?\"", a: "\"Two weeks after I have the firm offer with a start date, because that's my notice.\" Count from the letter, and not from the day of the award." }
      ],
      q: "\"We'd like to make you an offer. It's contingent on award. Can you sign this week?\"",
      a: "\"Thank you, I'm glad, and I'd like to do this work. Before I sign, I want to understand what the offer depends on. Is this work that you already have, or are you still bidding for it? If it's a bid, who is the customer, and when do you expect the decision? What exactly makes the offer firm: do I get a second letter, with a start date? What happens if that date moves by two months, or if another company wins? Would you have another job for me then? And does the letter keep me out of other companies' bids? If you could send me the answers by email, I can sign by Friday. I also want to be open about one thing. I'll give notice at my job only when I have a firm offer with a start date, and until then I'm going on with my other applications.\"",
      short: "\"Thank you, I'd like to do this work. Before I sign: is this a contract that you already have, or are you still bidding? What makes the offer firm, and when do you expect that? What happens if the date moves, or if another company wins? And does the letter keep me out of other bids? If you send me the answers by email, I can sign by Friday. I'll give notice only when I have a firm offer with a start date.\"",
      points: ["**Won, or still a bid?** That decides how much you risk.", "**What makes it firm.** One event, and then a letter with a start date.", "**If it goes wrong.** What happens when the date moves, or another company wins.", "**Other bids.** Whether the letter keeps you out of them.", "**Your line.** No notice, and no end to your search, before the offer is firm."],
      basis: "frame",
      own: "If you don't have a job right now, leave out the notice and keep the last half sentence.",
      s: "usfcr csj_award mtt_award leidos_award"
    },
    {
      id: "payzone",
      group: "pay",
      imp: "more",
      title: "A pay range that depends on where you work",
      why: "The top of a wide range may belong to San Francisco or New York, and not to you. On December 24, 2026 we read the postings of 12 employers, and 5 of them tie the pay to the place. That's no fair sample, but it's reason enough to ask.",
      terms: ["pay-transparency"],
      see: "hire#t-expect hire#t-paylaw",
      what: "Some employers divide the country into pay zones. The office decides which zone is yours, and for a remote job your home does. [[toast_zone]] So ask for the range of your zone first, and name a number after that.",
      table: {
        title: "How five employers do it",
        head: ["Employer", "What decides", "Around Washington, D.C."],
        rows: [
          ["Toast", "The office. For a remote job, the zip code of your home [[toast_zone]]", "The middle one of three zones [[toast_zone]]"],
          ["Databricks", "The state, on a list of 2024 [[dbx_zone]]", "Virginia and D.C. are in zone 2 of 4, and Maryland is in zone 3 [[dbx_zone]]"],
          ["Cloudflare", "A range for each group of cities [[cf_zone]]", "In one posting, the same as New York and Seattle: $178,000 to $245,000. Around San Francisco it's $186,000 to $256,000 [[cf_zone]]"],
          ["Dropbox", "A range for each zone [[dropbox_zone]]", "Look up your zone first: one posting was closed to zone 1 [[dropbox_zone]]"],
          ["Samsara", "The place where you mostly work [[samsara_zone]]", "Ask: your range can be narrower than the one that is printed [[samsara_zone]]"]
        ]
      },
      more: [
        "**Virginia has a rule for this.** In Virginia, one posting for several places must show a separate range for each of them. The rule can also cover remote jobs, if the work is regularly done there. [[doli_pay]] \"Virginia's pay rules: posted ranges and no salary history\" has the rest.",
        "**Give the place where you'll really work.** Your pay goes by it, and so do your payroll taxes.",
        "**Zones change.** Toast says that it updates them, and asks you to confirm yours with the recruiter. [[toast_zone]]"
      ],
      breaks: [
        "You name the top of a range that belongs to another city.",
        "You accept a remote job, plan to move, and don't say so.",
        "You miss the line that the job isn't open where you live."
      ],
      checks: [
        "Search the posting for \"zone\", \"location\" and \"geographic\" before the call.",
        "Look for a page of the employer on its pay zones. Toast and Databricks have one. [[toast_zone dbx_zone]]",
        "Write down the range for your place, and put your number into that one."
      ],
      next: [
        { q: "\"For your area, the range ends at $140,000.\" (a made-up number)", a: "\"Thank you, that helps. Then I'm looking at the upper part of it, because [the skill that the posting names first]. Is the level fixed, or could the next one up be possible?\"" },
        { q: "\"Are you planning to move?\"", a: "The truth, and then your question: \"Not at the moment. If I did one day, would my pay change, and would I need your yes first?\"" },
        { q: "The posting says $110,000 to $190,000 (made-up numbers), and nothing about places.", a: "Ask what makes it so wide: \"Is that one level and one place, or several?\" Then ask for the part that is meant for you." }
      ],
      q: "\"Where would you be working from? The pay range depends on it.\"",
      a: "\"From home, in [city and state], and I plan to stay here. Which range applies to that? The posting shows [the range], and I'd like to look at the right one before I name a number. [They tell you.] Thank you. In that range, I'd expect to land in the [middle or upper part], because I've worked with [the skill that the posting names first] for [time]. Can I ask two more things? Is the place the only thing that moves the range, or does the level do that as well? And if I moved one day, what would happen to my pay? I'm not planning to. I'd only like to know how you handle it.\"",
      short: "\"From home, in [city and state], and I plan to stay here. Which range applies to that? I'd like to look at the right one before I name a number. [They tell you.] Thank you. Then I'd expect to land in the [middle or upper part] of it, because of my work with [the skill]. Does the level move the range as well, and what would happen to my pay if I moved?\"",
      points: ["**The real place.** City and state, and whether you plan to stay.", "**The range for it.** Ask before you name a number.", "**Your number.** Inside that range, with one reason.", "**The level.** It often moves the range as well.", "**If you move.** Ask what happens to the pay."],
      basis: "frame",
      s: "toast_zone dbx_zone cf_zone dropbox_zone samsara_zone doli_pay"
    }
  ]);
})();

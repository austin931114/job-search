// First calls and final steps, part 3b: the hard questions (the gap, the switch, pay, overqualified, freelance work,
// work authorization, citizenship, personal questions) and the offer (negotiating, comparing, stock options, the timeline,
// background checks and references, Form I-9, what you sign). Every company and number in a sample answer is made up.
(function () {
  var G = window.INTERVIEW.hire;
  G.topics = G.topics.concat([
    // ------------------------------------------------------------ hard questions
    {
      id: "gap",
      group: "hard",
      imp: "more",
      title: "Why did you leave, and what have you done since?",
      why: "Recruiters ask it in nearly every first call, and the hiring manager often asks again. In a 2026 online poll by Resume Genius, a career-tools company, 63% of hiring managers said a gap raises questions that deserve an explanation, and only 12% treated it as a big negative. [[rgtrends]]",
      what: "The interviewer wants a short, true answer: why your last job ended, and what you have done since. Layoffs were common: US employers announced 1.2 million job cuts in 2025, and tech cuts from January to November 2026 were 16% above the same months of 2025. [[challenger25 challenger26]] In November 2026, 28% of unemployed people had been looking for 27 weeks or more, so a long search is not unusual. [[bls_ted]]",
      table: {
        head: ["They ask", "Say", "Don't say"],
        rows: [
          ["\"Why did you leave?\"", "The role ended in a restructuring, in a month and year. One sentence.", "A story about the company's mistakes"],
          ["\"Were you laid off?\"", "Yes, and the true scope: my team, or a group of roles", "\"I resigned\" or \"I left to freelance\", when it isn't true"],
          ["\"What have you done since?\"", "The real work: contract projects, hours, results, and what you studied", "\"Just looking\", or work you can't back up"],
          ["\"Why is it taking so long?\"", "You have been choosing roles carefully, and contract work kept you busy", "Market numbers as an excuse"]
        ]
      },
      more: [
        "**Two or three sentences, then turn to the job.** A university career office advises an answer that is honest, brief and about what comes next, and says a gap of a few months usually needs no explanation. If you are asked whether it was about performance, answer calmly and directly, and if it is true, say it was not. [[wgu]]",
        "**Show what filled the time.** In an experiment with 294 recruiters in Belgium (run in 2025, published in 2026), the penalty for a break faded as the break lay further back, and breaks for burnout or mental health were penalized most. The authors also cite an earlier study that found productive activity, such as training, can cancel the penalty for a long time out of work. [[iza]]",
        "**Never say you resigned when you were laid off.** In a 2026 online survey of 1,000 laid-off workers by Resume Genius, half had told someone they resigned. [[rg_layoffs]] A reference call or an employment check can show the truth, and a false answer can cost the offer.",
        "**Contract work changes the story.** If you kept working on contract after a full-time role ended, the gap is in full-time employment, not in work. Claim only the real hours, clients and dates. \"Tell me about your freelance work\" explains how that work gets checked.",
        "**The numbers are for you, not for them.** Use one short phrase at most, such as \"there were wide cuts in tech this year\". More than that sounds like an excuse."
      ],
      breaks: [
        "A long answer that explains every step of the restructuring.",
        "Anger at the old employer, or at the market.",
        "Rounding part-time contract work up to full time.",
        "A different reason on the application form, the resume and the call."
      ],
      checks: [
        "Write the one-sentence reason, with the month and year, and say it the same way everywhere.",
        "List what you did since: projects, hours a week, results, courses.",
        "If a form asks for the reason you left, pick the accurate option, such as Position eliminated, never Resigned.",
        "Ask a former manager now whether they will be a reference."
      ],
      next: [
        { q: "\"Was it about performance?\"", a: "Only if it is true: \"No. My whole team was affected, and my manager there will be a reference.\"" },
        { q: "\"Why haven't you found something yet?\"", a: "\"I've kept doing contract work, and I've been choosing carefully which full-time roles to go after. This one is a close fit because...\" Then name one must-have from the posting." },
        { q: "\"Have you been working at all?\"", a: "The true answer, with hours and one result. If not, say what you studied or built, and stop there." },
        { q: "You still have a job. \"Why are you looking?\"", a: "Point forward, not back: \"I've learned a lot at [employer], and now I'm looking for [more scope / a team that does X / work closer to customers], which is what this role offers.\" Don't criticize your current employer, and keep the search confidential: you can ask them not to contact your employer before an offer." }
      ],
      q: "\"I see your last full-time role ended this year. What happened, and what have you been doing since?\"",
      a: "My full-time role at [employer] ended in [month and year], when [the company cut a group of roles in a restructuring]. [Only if true: it wasn't about performance, and my manager there is one of my references.] Since then I've kept working as [your contract title], about [true hours] a week, mostly [the kind of work]. The project I'd point to is [one project], where [the result, with its number]. I've also been [a course, a certificate or a project] to get ready for [this kind of role]. I've been choosing carefully which full-time roles to go after, and this one stands out because [one must-have from the posting that matches your work]. I can start [your true start date].",
      short: "My full-time role at [employer] ended in [month and year], when [the company cut a group of roles in a restructuring]. Since then I've worked as [your contract title], about [true hours] a week, and the project I'd point to is [one project], where [the result, with its number]. I've been choosing carefully which full-time roles to go after, and this one stands out because [one must-have from the posting].",
      points: ["**What ended.** One true sentence, with the month and year.", "**Performance, only if true.** Say it wasn't about performance, and that your manager there is a reference.", "**What since.** Your real contract work, true hours and one result with its number.", "**Turn to the job.** Two or three sentences, then one must-have from the posting."],
      basis: "frame",
      own: "Your own version, with the real dates, is kept outside this public site.",
      s: "challenger26 bls_ted rgtrends wgu iza rg_layoffs"
    },
    {
      id: "switch",
      group: "hard",
      imp: "more",
      title: "Why this kind of job, after a different one?",
      why: "Every application in a new job family invites this question, from the recruiter and again from the manager. Behind it are three worries: you will leave soon, you lack the experience, or you will slow the team while you learn. [[bu_change]]",
      see: "hire#t-manager",
      what: "The question asks why you want a different kind of job. The answer that works has four parts: the pull toward the new work, proof you have done some of it, your plan for the gaps, and a reason to stay. The last part matters: in a 2025 Harris Poll of 1,000 hiring decision makers for Express Employment Professionals, a staffing firm, 74% worried that an overqualified hire will leave when something better comes along. [[express]]",
      table: {
        head: ["Part", "What it sounds like", "Why it works"],
        rows: [
          ["Pull", "\"The part of my work I liked best was...\"", "A move toward something, not away from something"],
          ["Proof", "\"I already did this when...\", with a result", "The change becomes a step you have already taken"],
          ["Plan", "\"The gap is X, and I'm closing it by...\"", "Honest about what is missing"],
          ["Stay", "\"I'd like to grow into...\", a step inside this job family", "Answers the fear that you will leave"]
        ]
      },
      more: [
        "**An example: angles that are true for an AI and data engineer.** Technical support: you debug production problems and you write things down. Solutions: you can build what you demo and explain it to buyers. Data analyst or BI: you already work with SQL, pipelines and metrics, and you want to answer business questions instead of running the infrastructure. Supply chain or operations: use it only with a true link, such as a client project or a degree in the field. Every other background has its own angles; find the true ones the same way. [[bu_change]]",
        "**Job hopping is the top red flag.** It was named by 65% of 1,500 hiring managers in Resume Genius's 2026 poll, so the answer must point to staying. [[rgtrends]]",
        "**Don't promise never to leave.** It isn't believable. Name a realistic next step inside this job family instead.",
        "**If the market played a part, one clause is enough.** \"The market made me think hard about what I want\" is honest. Then move to the pull.",
        "**Support, after development.** \"What I like most is when something is broken, someone is waiting, and I find out why. In [your last role] I [one real example]. I know that I'd write less new code, and answer some questions more than once. I can read code and logs, reproduce a bug, and hand your engineers a report they can use.\" In 5 of 15 support interview accounts, the question was clearly about a developer's background. [[c_ms2 c_nx21 c_nx23 c_nx25 c_netapp]] One person who reached the last round names it as one reason for the no. [[c_nx21]]",
        "**Solutions and forward deployed jobs, after engineering.** \"The part I like best is finding out what the problem really is. On [a project] I spent time with its users, and learned [something no ticket had said]. It changed what we built.\" Then say how you tested it: a demo, a class or a workshop. Managers of presales teams rate motivation 9.3 out of 10, and the technical skills that a person has on the first day 6.1. [[survey]]",
        "**What employers look for.** Baseten's lead looks for people who choose this job on purpose, over another technical one. [[baseten]] A staffing firm says that former software engineers are among the best and the worst people it places in presales. The difference is whether they enjoy the customer's problem more than the code. [[kore1]] One support manager wants every hiring process to find out whether you even want to deal with customers. [[i_process]]",
        "**You're not unusual.** Elastic's support director names developers who want more contact with people as one of the usual kinds of hire. [[i_elastic]] Former developers at GitLab and MongoDB describe the move. [[j_gldev j_mdbts]] One of them built a browser extension that sorted the files from customers' tickets for the whole team, so the old skills still count. [[j_gldev]] Others had been the customer first, and then joined the vendor. [[infisical hn_move]] So start with the vendors whose products you have used.",
        "**Know the other side.** Support can feel closer to a service job than to solving interesting technical problems, and some people leave for that reason. Know which part you'd find hard, and say it before they do."
      ],
      breaks: [
        "Explaining why the old field was bad.",
        "\"I'm open to anything\", which sounds like a stopgap.",
        "An angle with no true link to your past work.",
        "\"I couldn't find a developer job.\" Even when it's true, it says that you'll leave. \"It's a way into the company\" has the same problem.",
        "\"I like helping people\" or \"I'm a people person\", with no example. Everybody says it."
      ],
      checks: [
        "Pick the one part of your past work that looks most like this job, with its number.",
        "Name the biggest gap the posting shows, and what you are doing about it.",
        "Write one sentence about where you'd like to be in two years, inside this job family.",
        "Do one thing that shows you mean it, and name it: use the product, read a support team's handbook, give a demo, teach a short class, or talk to someone who does the job.",
        "Prepare one real moment when you helped someone with a technical problem, and what they could do afterwards."
      ],
      next: [
        { q: "\"Won't you go back to your old field when the market recovers?\"", a: "\"I've thought about that. What I'm choosing is this work itself, and my background makes me better at it, not restless.\" Then name a next step inside this job family." },
        { q: "\"Why not stay in your old field?\"", a: "The pull first, then at most one clause about the market. No complaints." },
        { q: "\"You are an engineer. Why do you want to spend your day with customers?\"", a: "Finding out what the problem really is, with one moment with users that changed what you built. Then the trade: less code, and some things that you start are finished by others. Then your gap, such as how a deal is run from start to end: \"In my first weeks I'd ask to sit in on as many customer calls as I can.\"" },
        { q: "\"And if a developer job opens here in a year?\"", a: "\"I'd want to be good at this first. What I look for is hard problems, and people who need them solved. That's here.\"" },
        { q: "\"What won't you like about support?\"", a: "Something true and small, and what you do about it." },
        { q: "\"What did your friends say about this change?\"", a: "The honest version. It's a friendly way to ask if you've thought it through." },
        { q: "\"Why DevOps or cloud work, then, and not support?\"", a: "The same frame works. For a data engineer the link is often the pipelines you kept running, the failures you debugged at night, and the scripts that made a manual step go away. Then say which part you want more of: building the platform, or keeping it running." }
      ],
      q: "\"You've been a [your last kind of job]. Why move into [this kind of role]?\"",
      a: "In my work as a [your last title], the part I did best and enjoyed most was [one true example, for an engineer: debugging production problems with users, turning messy data into answers, or explaining systems to customers]. At [employer], for example, I [one piece of work that looks like this job], and [its result, with a number]. I want a job where that is the center of the work, not a side task. The gap I see for this role is [one honest gap], and I'm closing it by [what you are doing: a course, practice, a project]. My background helps here, because [one way your past work makes you better at this job]. I'm looking for a team to grow with: in two years I'd like to be [a realistic next step inside this job family].",
      short: "The part of my work as a [your last title] I enjoyed most was [one true example]. At [employer] I [work that looks like this job], with [its result, with a number], and I want that at the center of my job. The gap I see is [one honest gap], and I'm closing it by [what you are doing]. In two years I'd like to be [a next step inside this job family].",
      points: ["**Pull.** The part of your past work you liked best: a move toward something.", "**Proof.** One piece of work like this job, with its result and number.", "**Plan for the gap.** One honest gap, and what you're doing to close it.", "**Reason to stay.** A realistic next step inside this job family, not a promise never to leave.", "**The trade.** What you give up, such as writing less new code, and why that is fine. An answer with only good sides is hard to believe."],
      basis: "frame",
      s: "bu_change express rgtrends"
    },
    {
      id: "lesspay",
      group: "hard",
      imp: "more",
      title: "\"This role pays less than your last one. Is that OK?\"",
      why: "It comes up when your resume shows a higher-paid title than the job, and the worry behind it is real. In Resume Genius's 2026 poll of 1,500 hiring managers, 47% feared that an overqualified person's pay expectations would exceed the budget, and 82% had stopped replying to a candidate whose expectations were above it. [[rgtrends]]",
      terms: ["pay-transparency", "salary-history-ban"],
      what: "The interviewer wants to hear that the lower pay is really fine with you. A pay cut is common now: in ZipRecruiter's survey of new hires, 27% of those hired in late 2025 took one. [[zip_q4]] So a plain yes, with a reason, is believable.",
      more: [
        "**Say yes to the range out loud.** If the posting shows a range and it works for you, say so. Since July 1, 2026, Virginia has required a good-faith pay range in every job posting, so a Virginia posting gives you one to point to. [[va_law]]",
        "**Steady income is a fair reason.** In a 2025 survey for a staffing firm, the need for income was the most common reason job seekers gave for applying to roles they were overqualified for (59%), just ahead of better work-life balance (56%). [[express]] Pair it with a reason about the work.",
        "**Don't name your old salary.** A private Virginia employer may not ask for it, and may not hold it against you if you decline. If you volunteer it, they may use it only to offer more. [[va_law]] \"Virginia's pay rules: posted ranges and no salary history\" has the details, and \"What are you expecting?\" has the answer to the pay question itself."
      ],
      breaks: [
        "A long pause, then \"I guess so\".",
        "\"Money doesn't matter to me\", which nobody believes.",
        "Naming your old salary, which ties the talk to it."
      ],
      checks: [
        "Before the call, check that the posted range really works for you.",
        "Write one sentence on why you want this work, apart from the pay."
      ],
      next: [
        { q: "\"Won't you leave when a better-paid offer comes along?\"", a: "Point to the work and a next step inside this team. \"You seem overqualified. Won't you be bored, or leave?\" has the full answer." }
      ],
      q: "\"Your last role probably paid more than this one. Is that a problem?\"",
      a: "No, it isn't. I saw the range of [the posted range] before I applied, and it works for me. I've planned for the change. What I'm choosing here is [the work, the team or the growth path], because [one true reason tied to this job]. Pay matters to me, of course, so I'd hope to land [where in the range you are aiming], given my experience with [the skill the posting asks for most]. But I'd rather do work I'm good at, on a team I want to stay with, than chase a title. I'm also flexible on [something true: the start date, onsite days, or the timing of the first review], and I'm glad to talk about the full offer when we get there.",
      short: "No, it isn't. I saw the range of [the posted range] before I applied, and it works for me. What I'm choosing here is [the work, the team or the growth path], because [one true reason tied to this job]. I'd rather do work I'm good at, on a team I want to stay with, than chase a title.",
      points: ["**Plain yes.** Answer first: no, it isn't a problem.", "**The posted range.** You saw it before you applied, and it works for you.", "**A work reason.** What you're choosing here besides the pay, tied to this job.", "**Where in the range.** Where you hope to land, given the skill the posting asks for most.", "**Still flexible.** One true thing, such as the start date, onsite days or the first review."],
      basis: "frame",
      s: "rgtrends zip_q4 express va_law"
    },
    {
      id: "overq",
      group: "hard",
      imp: "more",
      title: "\"You seem overqualified. Won't you be bored, or leave?\"",
      why: "The worries behind it are common: in the 2025 Harris Poll for Express, 74% of hiring decision makers worried the person would leave, and 75% that they would lose motivation. [[express]] In Resume Genius's 2026 poll, 36% of hiring managers had passed on someone they expected to be hard to manage. [[rgtrends]]",
      what: "A master's degree and an engineering title can make an analyst, support or operations job look like a step down. Most employers will still consider you: 70% of hiring decision makers said they do in the 2025 Harris Poll for Express, a staffing firm. [[express]] But in Resume Genius's 2026 poll, only 20% of hiring managers judged overqualified applicants like everyone else. [[rgtrends]]",
      table: {
        head: ["Their worry", "Answer it with"],
        rows: [
          ["You will leave for something better", "A work reason to stay, and a next step inside this team"],
          ["You will be bored", "The part of this job you want to do every day"],
          ["You will be hard to manage", "You are glad to learn this team's way of working"],
          ["You will cost more", "\"The posted range works for me\""]
        ]
      },
      more: [
        "**Don't argue that you are not overqualified.** And don't hide the degree or the titles. Name the worry, answer it with a fact, and say how the extra experience helps the team.",
        "**What employers say they gain.** In the 2025 Harris Poll for Express: more confidence on the job (50%), higher productivity (48%), better decisions (47%), mentoring junior staff (46%) and little training needed (45%). [[express]] One of these, with an example, makes a good last line."
      ],
      breaks: [
        "\"I'm not overqualified\", which argues with the interviewer.",
        "Hinting that this job is a stopgap.",
        "Talking down the role: \"this should be easy for me\"."
      ],
      checks: [
        "Pick the one part of this job you truly want to do every day.",
        "Prepare one example of taking direction well, from a manager or a client."
      ],
      next: [
        { q: "\"Why would someone with a master's want this job?\"", a: "\"The degree gave me [a true skill], which I use every day in this kind of work. What I want now is [the work], and this role is where that happens.\"" }
      ],
      q: "\"Honestly, you look overqualified for this. Won't you be bored here?\"",
      a: "I understand the concern, and I'd ask the same thing. I'm applying because [a specific part of this job] is the work I want to do every day. In my last role, [an example where you did that work], and that was the part I enjoyed most. My background means I'll ramp up fast on [tools or systems in the posting], so the team gets value early. At the same time, your team knows this product and these customers far better than I do, and I'm glad to learn your way of doing things from the people who built it. I'd like to stay and grow into [a realistic next step inside this team]. And on pay, the posted range works for me.",
      short: "I understand the concern. I'm applying because [a specific part of this job] is the work I want to do every day; in my last role, [an example] was what I enjoyed most. I'll ramp up fast on [tools in the posting], and I'm glad to learn your team's way of doing things. I'd like to grow into [a next step inside this team], and the posted range works for me.",
      points: ["**Name the worry.** Accept the concern calmly; don't argue that you're not overqualified.", "**The daily work.** The part of this job you want to do every day, with an example.", "**Fast and coachable.** You'll ramp up fast, and you're glad to learn the team's way.", "**Reason to stay.** A realistic next step inside this team.", "**Pay is fine.** The posted range works for you."],
      basis: "frame",
      s: "express rgtrends"
    },
    {
      id: "freelance",
      group: "hard",
      imp: "more",
      title: "Tell me about your freelance work",
      why: "Any line of freelance or contract work on a resume draws this question. Your answer must match your 1099s and contracts, because the background check after the offer looks at them.",
      terms: ["contract-1099"],
      what: "Freelance work counts as real experience when it reads like a job: a title with Freelance or Contract in it, true dates, named or clearly described clients, the scope, the results and proof. Background check companies verify self-employment with documents, not with a call to HR. HireRight, for example, asks for 1099 forms covering the start and end years, a business name record, a business license, or a Schedule C prepared by someone else. [[hireright_self]]",
      table: {
        head: ["Looks real", "Looks weak"],
        rows: [
          ["\"Freelance AI engineer\" or \"Contract technical lead\" as the title", "A made-up company that looks like a permanent employer"],
          ["Month and year dates, and true hours", "\"2023 to present\" with no detail"],
          ["Clients by name, or by industry and size when an NDA applies", "No clients at all"],
          ["Results with numbers, and two client references", "A list of tools"],
          ["1099s, invoices or contracts on hand", "Nothing to show at the background check"]
        ]
      },
      more: [
        "**Label it so nobody is surprised.** A 2026 guide from a resume-tools company advises putting Freelance, Self-employed or Independent contractor in the title, and warns that presenting freelance work as a permanent job can hurt at the reference check. [[resumeworded]]",
        "**Overlap with a full-time job.** If you took contract projects while you had a full-time job, list them as their own entry, with true dates and a part-time label, so the overlap is visible. Be ready to say the work was done outside work hours and, if true, allowed by your employer. No authoritative source covers this; it is common practice.",
        "**Collect the documents now.** The background check comes after the offer, and missing papers slow it down. Ask two clients now whether they will take a reference call."
      ],
      breaks: [
        "Rounding part-time work up to full time.",
        "A title that hides that the work was freelance.",
        "Naming a client whose NDA forbids it."
      ],
      checks: [
        "Write the title, dates, hours a week and clients exactly as your resume shows them.",
        "Pick one project with a result and its number.",
        "Find your 1099s, contracts or invoices for each year."
      ],
      next: [
        { q: "\"Was that full time?\"", a: "The true answer: \"It was part-time, about N hours a week, alongside my full-time job until that job ended. Since then it has been my main work.\" Keep each part only if it is true." },
        { q: "\"Can we verify it?\"", a: "\"Yes. I have the 1099s and contracts for those years, and two clients who can confirm the work.\"" }
      ],
      q: "\"I see freelance work on your resume since [year]. Tell me about it.\"",
      a: "Since [year] I've done contract work as [your title], under [your business name, or my own name]. My clients have included [a named client, or a description such as a mid-size logistics company when an NDA applies]. A typical engagement ran [length] and covered [the tasks]. For example, for [a client] I [what you built], and [the result, with its number]. Until [month and year] it was part-time, about [hours] a week outside my full-time job. Since then it has been my main work, at about [hours] a week. It taught me [one skill this job needs, such as scoping work with a customer]. I can share references from [number] clients, and I have the contracts and tax forms if you need to verify it.",
      short: "Since [year] I've done contract work as [your title], for clients such as [a client, named or described if an NDA applies]. For [a client] I [what you built], and [the result, with its number]. [Only if true:] Until [month and year] it was part-time, about [hours] a week outside my full-time job; since then it has been my main work. I have client references, and the contracts and tax forms to verify it.",
      points: ["**Title and dates.** A freelance or contract title, true dates and true hours a week.", "**Clients.** Named, or described by industry and size when an NDA applies.", "**One result.** One project: what you built, and its number.", "**Proof.** Client references, plus the 1099s, contracts or invoices to verify it."],
      basis: "frame",
      own: "Keep the part-time sentence only if it is true for you.",
      s: "hireright_self resumeworded"
    },
    {
      id: "auth",
      group: "hard",
      imp: "more",
      title: "Work authorization: the two questions",
      why: "Almost every application, and many first calls, ask these two questions. A wrong click on either one can end the application before a person reads it.",
      terms: ["form-i-9", "e-verify"],
      what: "The two questions are: are you legally authorized to work in the US, and will you now or in the future need sponsorship for a work visa? The Justice Department's office for immigrant and employee rights (IER) calls both appropriate. [[ier_letter]] A US citizen or a green card holder answers yes, then no. Someone whose permission to work is temporary or tied to one employer, such as a student on OPT or an H-1B worker, usually answers yes, then yes. This is general information, not legal advice.",
      table: {
        head: ["Question", "A US citizen or a green card holder", "Someone who needs a visa now or later"],
        rows: [
          ["Are you legally authorized to work in the US?", "Yes", "Usually yes, if your status lets you work now. Read the exact words: \"for any employer\" is a narrower question"],
          ["Will you now or in the future need sponsorship?", "No", "Yes, if a new employer would have to file for you, now or later, as for an H-1B transfer or after OPT ends"],
          ["What is your visa status?", "\"I'm a [citizen / permanent resident], so I don't need a visa or sponsorship.\"", "Your status and the date that matters, in one sentence"],
          ["Can you send a copy of your passport, green card or work permit?", "\"I'll complete Form I-9 when I start. For now I can confirm I'm authorized to work.\"", "The same answer"]
        ]
      },
      more: [
        "**What they shouldn't ask.** IER calls it best practice not to ask about citizenship or immigration status at all, unless a law, regulation, executive order or government contract requires it. [[ier_fact]]",
        "**Sponsorship stays costly and uncertain.** From September 21, 2025, a new H-1B petition for a worker outside the US needed a $100,000 payment. Courts have blocked it since mid-2026, and USCIS is not collecting it now. But a September 2026 proclamation extends it on paper to September 21, 2027, the government is appealing, and DHS has proposed a separate $103,265 fee on H-1B petitions that go through the lottery. [[uscis_h1b gnf_order procl_h1b dhs_fee]] The government has also acted against employers that favor visa holders over US workers: 15 Justice Department settlements by October 2026 under an initiative relaunched in 2025, and an EEOC lawsuit in September 2026 over an \"ONLY H-1B\" recruiting email. [[doj_compunnel doj_instacart eeoc_sibi]] Whichever answer is true for you, say it plainly once. This is general information as of December 2026, not legal advice.",
        "**Documents come after you accept.** Form I-9 and E-Verify may not be run before you accept an offer, and you choose which documents to show. [[eeoc_cit]] \"Form I-9 and E-Verify\" has the steps.",
        "**Who federal law protects.** Citizenship status discrimination is barred against \"protected individuals\": US citizens and nationals, most permanent residents, refugees and people granted asylum. Protection against national origin discrimination covers everyone authorized to work. [[usc1324b]] This is background, not an interview answer, and not legal advice."
      ],
      breaks: [
        "Explaining your whole immigration history.",
        "Sending a photo of your passport or other ID to a recruiter before an offer.",
        "A wrong click on either question: it can end the application before a person reads it."
      ],
      checks: [
        "Read how each application form words the two questions before you answer.",
        "Keep the one-sentence answer ready for calls."
      ],
      next: [
        { q: "\"Are you a US citizen?\"", a: "Answer truthfully, then ask whether citizenship is a real requirement. \"Are you a US citizen? Clearances and Northern Virginia\" has the full answer." }
      ],
      q: "\"Before we go further: are you authorized to work in the US, and will you need sponsorship?\"",
      a: "Yes, I'm authorized to work in the US, and [no, I won't need sponsorship, now or in the future / yes, I will: I'm on (your status), so a new employer would need to (file an H-1B transfer, or sponsor me by a date)]. When we get to an offer, I'll complete Form I-9 like everyone else. Is there anything about the role itself, such as a security clearance or a citizenship requirement from a government contract, that I should know about? I'd rather we both find that out now than later, so neither of us loses time on a role that doesn't fit.",
      short: "Yes, I'm authorized to work in the US, and [no, I won't need sponsorship, now or in the future / yes, I will: I'm on (your status), so a new employer would need to (file an H-1B transfer, or sponsor me by a date)]. When we get to an offer, I'll complete Form I-9 like everyone else. Does the role need a security clearance, or citizenship for a government contract?",
      points: ["**Two answers.** One true sentence each: authorized to work, then sponsorship now or later.", "**Keep it short.** Say it plainly once, with no immigration history.", "**Documents later.** Form I-9 comes after you accept an offer; send no ID copies before.", "**Ask back.** Whether a clearance or a government contract requires citizenship."],
      basis: "frame",
      own: "Keep only the part that is true for you.",
      s: "ier_letter ier_fact eeoc_cit dla_h1b uscis_h1b gnf_order"
    },
    {
      id: "citizen",
      group: "hard",
      imp: "more",
      title: "\"Are you a US citizen?\" Clearances and Northern Virginia",
      why: "In Northern Virginia many jobs are federal or sit on classified contracts, so recruiters often ask about citizenship. Asking early whether it is a real requirement saves both sides weeks.",
      terms: ["us-person"],
      what: "Some jobs can lawfully require US citizenship: those that need a security clearance, with only rare exceptions tied to one contract, and federal competitive service jobs. [[cfr117 cfr5_73]] Virginia law lets an employer require citizenship where a federal national security rule applies. [[va_2905]] Export control is not such a reason: ITAR and the EAR cover US persons, a wider group than US citizens, and they contain no hiring rules. [[itar ear ier_export]]",
      table: {
        head: ["The job needs", "Who is eligible", "What to say"],
        rows: [
          ["A security clearance (Secret, Top Secret)", "US citizens, with rare exceptions", "A citizen: whether you hold one, or that you would go through the investigation. Anyone else: \"Does the team have work without a clearance?\""],
          ["A federal civil service job", "Usually US citizens only", "Read the citizenship line in the announcement"],
          ["Public Trust", "Depends on the agency", "A non-citizen: \"Is a non-citizen eligible for this one?\""],
          ["Data under ITAR or the EAR", "US persons: citizens, green card holders, refugees and people granted asylum", "Anyone on that list: \"Under ITAR and the EAR I count as a US person.\""],
          ["None of these", "Anyone authorized to work", "\"Is citizenship a real requirement for this role?\""]
        ]
      },
      more: [
        "**Ask early, kindly.** \"Is citizenship a requirement for this role, for example because of a clearance or a federal contract?\" saves both sides weeks.",
        "**The exception is rare.** A Limited Access Authorization for a non-citizen is started by the employer and the government, tied to one contract, and not valid for Top Secret or intelligence work. [[cfr117]]",
        "**Know the words.** \"Clearance required\", \"active Secret\", \"TS/SCI\", \"US citizenship required\" and \"Public Trust\" each set a different bar, so read them closely before you answer. [[clearancejobs]]",
        "**\"US citizens only\" with no reason can be unlawful.** IER lists that wording as a risk when no law or contract requires it. [[ier_fact]] Filing a complaint is your choice; in an interview, just ask what is behind it.",
        "**Equal finalists.** Federal law lets an employer prefer a US citizen over an equally qualified non-citizen. [[usc1324b]]"
      ],
      breaks: [
        "Saying \"I can get a clearance\" when you are not a citizen, or \"I'm getting one\" when no employer has started it.",
        "Arguing the law with a recruiter.",
        "A false answer because the question shouldn't have been asked."
      ],
      checks: [
        "Read each Northern Virginia posting for clearance and citizenship words before the call.",
        "Have your one-line answer ready."
      ],
      next: [
        { q: "\"Can you obtain a security clearance?\"", a: "A citizen: \"I'm a US citizen. I don't hold one now, and I'm willing to go through the investigation.\" Don't predict the result. A non-citizen: \"No. Clearances require US citizenship. I can do the unclassified work.\" A non-citizen who counts as a US person under the export rules (a green card holder, a refugee or someone granted asylum) can add: \"And I'm a US person for export control.\"" },
        { q: "\"Do you hold an active clearance?\"", a: "The level, whether it is active, and when the last investigation was, in one sentence. If you have none, say so, and say whether you would go through one." },
        { q: "\"The client requires citizens only.\"", a: "First ask what is behind it: \"Is that because of a clearance or a government contract?\" A law, regulation or government contract makes it lawful. A client's preference alone does not, and an agency that goes along can share the liability; \"green card holders only\" is unlawful in the same way. [[osc_staff]] If it's real and you aren't a citizen: \"Then I'm not eligible. Any roles without a clearance, or commercial clients?\" Not legal advice." }
      ],
      q: "A Reston recruiter asks: \"Are you a US citizen?\"",
      a: "If you are a citizen: \"Yes, I am. Does the role need a clearance? I [hold an active (level) clearance / don't hold one now, and I'm willing to go through the investigation].\" If you are not: \"No. I'm [your status, in a few words]. I'm authorized to work [for any employer], and I [won't / will] need sponsorship. Is citizenship a requirement for this role, for example because it needs a security clearance or sits on a federal contract? If it is, I'm not eligible, and I'd rather tell you now than waste your time. If the team also has work without a clearance, or commercial clients, I'd like to be considered for that.\" If they name export control, a non-citizen who counts as a US person under those rules (a green card holder, a refugee or someone granted asylum) can add: \"Under ITAR and the EAR I count as a US person, so that wouldn't be a barrier.\"",
      short: "[Yes, I am / No, but I'm authorized to work, and I (will / won't) need sponsorship]. Does the role need a clearance, or citizenship for a federal contract? [A citizen: I (hold an active one / am willing to go through the investigation).] [Anyone else: If it does, I'm not eligible, but I'd like to be considered for work without a clearance.]",
      points: ["**True answer first.** A plain yes or no, never a false answer, even to a question that shouldn't be asked.", "**Ask what's behind it.** Whether a clearance or a federal contract makes citizenship a requirement.", "**Clearance status.** A citizen says whether they hold one, or will go through the investigation.", "**Not eligible? Redirect.** Say so early, and ask about work without a clearance or commercial clients.", "**US person, if true.** Under ITAR and the EAR, citizens, green card holders, refugees and people granted asylum are US persons."],
      basis: "frame",
      own: "Say only the version that is true for you.",
      s: "cfr117 cfr5_73 va_2905 itar ear ier_export ier_fact osc_staff"
    },
    {
      id: "illegal",
      group: "hard",
      imp: "less",
      title: "Personal questions they shouldn't ask",
      why: "These questions are not common, but they are useful to recognize. Behind most of them is a job concern, such as your schedule or your experience, so the skill is a calm answer to that concern.",
      what: "Most personal questions, such as age, birthplace, marriage and children, are not banned outright by federal law, but employers may not base decisions on the answers, and the questions themselves can be evidence of discrimination. Disability questions before an offer are banned. [[eeoc_prohib eeoc_marital]]",
      table: {
        head: ["They ask", "The concern behind it", "A calm answer"],
        rows: [
          ["\"Where are you from originally?\"", "Language, or work authorization", "\"I've worked in the US for [N] years. If you mean work authorization: [your two answers].\""],
          ["\"Do you have kids?\" or \"Are you married?\"", "Your schedule", "\"Nothing gets in the way of the schedule this role needs. Is there on-call I should know about?\""],
          ["\"When did you graduate?\"", "Age, or experience", "\"I have about [N] years of experience[, plus a (degree)].\""],
          ["\"Any health conditions?\" before an offer", "Whether you can do the job", "\"I can perform the duties of this role. Is there a specific requirement?\""]
        ]
      },
      more: [
        "**In Virginia.** Since July 1, 2026, the Virginia Human Rights Act covers employers with 5 or more employees, down from 15, and gives two years to file a complaint. [[crowell]] It protects marital status, age (40 and over), national origin, pregnancy and more, but not citizenship. [[va_2905]]",
        "**If they mean work authorization, give the two answers and stop.** \"Work authorization: the two questions\" has them.",
        "**Answer the job concern, briefly and truthfully.** Share personal facts only if you want to, ask without accusing how the question relates to the job, and note it for later, when you decide whether you want that employer. Never give a false answer.",
        "**Language is fair game for a bilingual role.** If the job needs Mandarin, questions about your languages are about the job, so answer them fully.",
        "**Salary history is the one you will hear most.** \"Virginia's pay rules: posted ranges and no salary history\" covers it.",
        "**The page with voluntary questions is something else.** At the end of many application forms you're asked about race, gender and veteran status, and sometimes about a disability. You may answer or decline. Government contractors must tell you so when they ask about veterans, and also that a no has no bad effect. [[cfr_vets]] The EEOC, the federal agency for equal treatment at work, describes how an employer can keep the answers on race apart from what it judges you by. [[eeoc_race]] We read the public forms of 28 employers on December 24, 2026: 26 ask about race or gender, 25 about veterans and 6 about a disability, and every one of these questions had a choice not to answer.",
        "**The government's own form about disability has ended.** The Labor Department discontinued it on September 21, 2026. [[ofccp_form]] If an employer still asks, you may still decline."
      ],
      breaks: [
        "A lecture on the law.",
        "A false answer."
      ],
      checks: [
        "Prepare one neutral sentence about where you are from."
      ],
      next: [
        { q: "\"Is English your first language?\"", a: "The true answer, then the fact that matters for the job: \"I've studied and worked in English for [N] years.\" If the role is bilingual, your other language is a strength, so say so." },
        { q: "The application form asks about a disability, and you need more time in the online test. Is that the place to say it?", a: "No. Those answers are meant to be kept apart from your application, so the people who plan the test may never see them. Write to the recruiter: \"I need [30 more minutes] for the test because of a disability. Who can arrange that?\"" }
      ],
      q: "\"So where are you originally from? Is your family here with you?\"",
      a: "I grew up in [place, only if you are comfortable saying], and I've worked in the US for [N] years. [If they mean work authorization: your two answers, in one sentence.] As for family, nothing in my personal life gets in the way of the hours or the travel this role needs. Is there a particular schedule, on-call rotation or travel pattern I should know about? I'd like to make sure I understand what the job asks for day to day, so I can tell you honestly whether it fits.",
      short: "I grew up in [place, only if you're comfortable saying], and I've worked in the US for [N] years. [If they mean work authorization: your two answers.] As for family, nothing in my personal life gets in the way of the hours or travel this role needs. Is there a schedule, on-call rotation or travel pattern I should know about?",
      points: ["**Answer the job concern.** Address what's behind it, such as your schedule, briefly and truthfully.", "**Your choice.** Share personal facts only if you want to, but never give a false answer.", "**No lecture.** Don't argue the law; turn calmly back to the job.", "**Ask back.** The schedule, on-call or travel the role really needs."],
      basis: "frame",
      s: "eeoc_prohib eeoc_marital crowell va_2905 cfr_vets eeoc_race ofccp_form"
    },
    // ------------------------------------------------------------ the offer and the final checks
    {
      id: "negotiate",
      group: "offer",
      imp: "more",
      title: "Negotiating the offer, and the sign-on bonus",
      why: "It comes with every offer, and most people who negotiate get something: in ZipRecruiter's survey of people hired in late 2025, 90.2% of those who negotiated got some added benefit, and 69% got better base pay. Yet only 30.4% negotiated. [[zip_q4]]",
      terms: ["sign-on-clawback"],
      see: "hire#t-expect",
      what: "Negotiating an offer means asking once, for one number, with a reason. In a 2026 Resume Genius survey of 1,000 hiring managers (its dates were not stated), the median raise they would accept over a first offer was about 22%, and only 10% would accept 40% or more. [[rg_insights]]",
      table: {
        head: ["Step", "What to say or do"],
        rows: [
          ["Thank them", "\"Thank you. I'm excited about the role.\" Ask for the offer in writing before you discuss details."],
          ["Base first", "\"Based on the range of A to B and the scope we discussed, I was hoping for X. Is there room?\""],
          ["If base is fixed", "A sign-on bonus, an early review with a set raise, a higher title or level, a training or equipment budget, a remote day, more PTO, or a later start date. With stock options: more of them, or a longer window to buy them after you leave"],
          ["Close", "\"Could you send the updated offer in writing, with the start date, the level and the sign-on terms?\""]
        ]
      },
      more: [
        "**Base comes first because it compounds.** Raises, bonus targets and the 401(k) match are usually a percent of base. One-time money is the usual trade when the band is maxed.",
        "**Late 2026 gives a mid-level candidate moderate room.** Tech job postings from January to November 2026 were up 16% on 2025, and the unemployment rate for tech jobs was 2.9% in November. [[comptia]] But quits stayed low, at 2.1% in October [[jolts]], and the growth in postings leaned toward senior roles. [[indeed_senior]] A competing offer, or an AI skill named in the posting, gives you the most room.",
        "**Sign-on bonuses are the exception.** In ZipRecruiter's survey, 15.4% of new hires got one in late 2025 [[zip_q4]], and about 3% of US job postings on Indeed offered one in December 2025. Healthcare jobs were the most likely to offer one. [[indeed_signon]] Read the repayment terms: what triggers repayment, whether it is prorated by month, and whether you repay the gross or the net amount. Ask for no repayment if you are laid off. Federal tax on a bonus is usually withheld at the flat 22% supplemental rate. [[p15]]",
        "**Virginia has no rule on sign-on repayment.** New York's Trapped at Work Act bans most \"stay or pay\" terms in agreements made on or after December 19, 2026, though a sign-on bonus can still be taken back if you quit. [[ny_taw]] California passed a similar law in 2025, but a 2026 law moved its start to contracts signed on or after January 1, 2027. [[ca_ab1697]] Virginia's Code has no such rule, so the contract wording decides.",
        "**A contract role negotiates the rate.** \"The hourly rate, and turning it into a salary\" covers that."
      ],
      breaks: [
        "Accepting on the call, before you have read the written offer.",
        "Several asks at once, each with a different number.",
        "A bluff about a competing offer.",
        "Resigning anywhere before every agreed change is in writing."
      ],
      checks: [
        "Know your number, and the number below which you would say no, before the call.",
        "Have the posted range, and one reason for your number.",
        "List two things to ask for if the base is fixed."
      ],
      next: [
        { q: "\"This is our best offer.\"", a: "\"I understand the base is fixed. Could we look at a sign-on bonus, or a review at six months with a set raise if I meet agreed goals?\"" },
        { q: "\"What would it take for you to sign today?\"", a: "One number and one condition: \"If you can bring the base to X, I'm ready to sign this week.\" Say it only if it is true." }
      ],
      q: "The recruiter calls: \"We'd like to offer you the role at $99,000.\" The posted range was $92,000 to $116,000 (made-up numbers).",
      a: "Thank you, that's great news, and I'm excited about the role and the team. Before I accept, I'd like to talk about the base. Based on the posted range of $92,000 to $116,000, and the scope we discussed, especially owning the pipeline work and the reporting for the finance team, I was hoping for $109,000. Is there room to get there? If the base is fixed, I'd also be glad to look at a sign-on bonus or a review at six months. Could you send the offer in writing, with the start date, the level and any bonus terms, so I can read it carefully? I can get back to you by Thursday.",
      short: "Thank you, I'm excited about the role. Based on the posted range of $92,000 to $116,000 and the scope we discussed, I was hoping for $109,000: is there room to get there? If the base is fixed, I'd be glad to look at a sign-on bonus or a review at six months. Could you send the offer in writing, so I can read it and answer by Thursday?",
      points: ["**Thanks first.** Say you're glad and excited before any numbers.", "**One number, one reason.** One figure, tied to the posted range and the scope.", "**If base is fixed.** A fallback: a sign-on bonus or a review at six months.", "**Get it in writing.** Ask for the written offer and give a date; don't accept on the call."],
      basis: "sample",
      s: "zip_q4 rg_insights comptia jolts indeed_senior indeed_signon p15 ny_taw ca_ab1697"
    },
    {
      id: "timeline",
      group: "offer",
      imp: "more",
      title: "From the verbal offer to your start date",
      why: "Every offer goes through these steps. A contingent offer can be withdrawn until its conditions are met, so resigning too early is the costly mistake.",
      terms: ["contingent-offer", "exploding-offer"],
      what: "An offer often comes first by phone, then in writing, and most are contingent on a background check, references and Form I-9. A verbal number can change: only the written offer shows the bonus terms, the level, the start date and the contingencies.",
      table: {
        head: ["Stage", "Do", "Don't"],
        rows: [
          ["Verbal offer", "Thank them, say you're glad, ask for it in writing", "Accept, or negotiate details, on the spot"],
          ["Written offer", "Check base, bonus, sign-on terms, level, start date, place, PTO, contingencies", "Sign with an item missing"],
          ["Deciding", "Ask for a short, specific extension, with a reason", "Go silent"],
          ["Background check and references", "Return forms fast, and brief your references", "Resign before the check clears"],
          ["Before day one", "Confirm the start date in writing, and bring your I-9 documents", "Stop every other search too early"]
        ]
      },
      more: [
        "**How long you get to decide.** No reliable 2025 or 2026 data shows how many days experienced hires get to decide. A few business days to a week seems common, though that is an estimate, and a 24 to 48 hour deadline is a pressure tactic more than a rule.",
        "**Asking for time is normal.** \"Could I have until Friday to decide? I have a final round on Thursday and want to give you a firm answer.\"",
        "**Tell the other employers.** If you have an offer with a deadline, tell the companies you are still talking with. Some can speed up.",
        "**Wait for the check to clear.** A contingent offer can be withdrawn until its conditions are met, so if you have a job to resign from, resign after written clearance when the timeline allows.",
        "**Read the restrictive clauses before you sign.** \"What you sign: non-compete and invention clauses\" lists what to check.",
        "**What employers print about timing.** OpenAI answers within a week after the final interviews. [[openai]] PostHog aims for 48 hours after its paid day. [[posthog]] Databricks aims to give feedback within 48 hours after the last interview, and says that the whole process typically takes two to three months. [[dbx_prep]]"
      ],
      breaks: [
        "Resigning on a verbal offer.",
        "Accepting an exploding offer in a panic.",
        "Letting a deadline pass without a word.",
        "Using another offer as a threat."
      ],
      checks: [
        "Ask which contingencies apply: the background check company, references, a drug test, Form I-9, E-Verify.",
        "Ask when benefits start."
      ],
      next: [
        { q: "\"We need an answer by tomorrow.\"", a: "\"I want to give you a real yes. Could I have until Friday? I'm finishing one other process.\" If they refuse, decide on what you know." },
        { q: "\"Another company has made you an offer. How do you tell the one you like more?\"", a: "On the same day, simply and truthfully: \"I have another offer that needs an answer by the 14th. Your job is the one I'd like most, because of the work with customers. Can we finish the last step before then?\" The date is what they can work with. Name the other company only if they ask and you don't mind. Don't name the pay unless it helps, and never invent an offer." },
        { q: "\"We can't move any faster.\"", a: "Ask the other company for a few more days. That's a normal request. If they do speed up, still prepare the last round as if there were no offer." }
      ],
      q: "You get a verbal offer on a Tuesday, and you have a final round elsewhere on Thursday. What do you say?",
      a: "Thank you so much, I'm really glad to hear it, and this team is one of my top choices. Could you send the offer in writing, so I can read the details carefully, including the bonus terms, the level, the start date and any contingencies? I want to be open with you: I have one final round on Thursday that I committed to before this. Could I give you a firm answer by Friday afternoon? If anything in the written offer needs a conversation, I'll raise it as soon as I've read it, so we don't lose time. And please tell me the next steps, such as the background check, so I can start any forms right away.",
      short: "Thank you, I'm really glad, and this team is one of my top choices. Could you send the offer in writing, with the bonus terms, level, start date and contingencies? I have one final round on Thursday that I committed to before this, so could I give you a firm answer by Friday afternoon? And what are the next steps, such as the background check, so I can start any forms?",
      points: ["**Glad, not yes.** Thank them warmly, but don't accept or negotiate on the spot.", "**In writing.** The bonus terms, level, start date and contingencies.", "**A short extension.** A specific date, with an honest reason.", "**Next steps.** The background check and any forms, so nothing stalls."],
      basis: "sample"
    },
    {
      id: "checks",
      group: "offer",
      imp: "more",
      title: "Background checks and references",
      why: "Most offers are contingent on a background check and references, so a date that doesn't match or a reference who doesn't expect the call can stall an offer.",
      terms: ["adverse-action"],
      what: "When an employer uses a background check company, the federal Fair Credit Reporting Act applies. The employer must tell you in a separate written notice and get your written permission. Before rejecting you because of the report, it must give you a copy and a summary of your rights, then a final notice. You may refuse consent, but the employer may then stop the process. [[ftc_bg fcra_b fcra_m]]",
      table: {
        head: ["Part", "What to prepare"],
        rows: [
          ["Employment history", "Every employer with exact dates, your title, a manager and an HR contact"],
          ["Freelance work", "1099s, contracts or invoices for each year"],
          ["Education", "Degree certificates and transcripts, especially from abroad"],
          ["Records abroad", "If you lived or worked in another country, tell the recruiter early and ask which records they need. Some countries issue a record only to you: in Sweden, for example, you request the extract yourself, and it takes up to two weeks [[polisen]]"],
          ["References", "Two or three people who agreed, each sent the posting and the stories you told"]
        ]
      },
      more: [
        "**If they turn you down.** The final notice must name the screening company and say that you may get a free copy of the report from it within 60 days and dispute anything wrong. [[fcra_m]]",
        "**What a check covers.** A typical check covers identity, employment dates and titles, education and criminal records, and sometimes credit or a drug test. References usually come at the end, often called before or alongside the written offer. Two or three is a common request, though no survey we found counts it.",
        "**Back-channel references happen.** In a 2026 survey of more than 1,000 US workers for Zety, a resume-tools company, 37% said a potential employer had contacted someone they never listed. [[cpa_backdoor]] You can ask the recruiter not to contact a current employer before an offer, and offer the names you'd prefer they call.",
        "**What a former employer may say in Virginia.** When another employer asks, a Virginia employer that shares your performance, conduct or reasons for leaving can't be held liable unless it acted in bad faith. Good faith is presumed, and overcoming it takes clear and convincing evidence that it knew the information was false, didn't care whether it was, or meant to mislead. [[va_ref]] Some employers give only dates and title, by their own policy; no source we found says how many.",
        "**Virginia's Clean Slate rule.** Since July 1, 2026, public employers, and private employers that no federal law or rule governs in hiring, may not require you to disclose sealed criminal records, with exceptions such as police jobs and federal national security positions. [[va_seal ml_cleanslate]]",
        "**From $75,000 on, the seven-year limit doesn't apply.** For a job paying $75,000 or more, a background check may report items older than seven years, and convictions are never time-limited. [[fcra_c]]",
        "**Who to pick as references.** A recent direct manager first, then a senior peer or partner team, then someone you supported, such as a client. For a manager abroad, say which time zone they are in.",
        "**References can come before the offer.** Databricks asks for them after the presentation, before the offer. [[dbx_pdf]] OpenAI may ask after the final interviews. [[openai]] Anthropic may ask early, says a prep guide. [[ac_anth]] In a survey of presales managers published in 2023, about 67% asked people they knew about a candidate, and about 60% took formal references. [[survey]]",
        "**References by online form.** Some employers don't call. You enter names and email addresses, and each person gets a form by email. Wisconsin's state government wants three people, and the University of Missouri-St. Louis wants five. At both, two of them have to be managers, and the employer gets one report with all the answers together. [[wi_refs umsl_refs]] On the tool Crosschq, the form takes about 10 minutes. [[cq_refs]] We found no number on how many employers do this.",
        "**The references are checked too.** One of these tools marks answers that come from the same internet address as yours. [[wi_refsfaq]] So nobody should fill in the form on your computer."
      ],
      breaks: [
        "A date on the resume that doesn't match the employer's records.",
        "References who don't know a call is coming.",
        "Ignoring a pre-adverse action notice instead of answering it quickly."
      ],
      checks: [
        "Make the list of employers with exact dates now.",
        "Ask your three people now, not on the day you need them: a manager, a close colleague, and somebody from the customer's side. A salesperson who worked with you is a good choice as well. [[psc_inside]] Send each of them the posting and two things that they saw you do.",
        "If you worked abroad, start any record requests early.",
        "For an online form, call each person first. Ask which email address they read every day, and tell them to look in the spam folder. [[wi_refs]] Then look every day who has answered, and remind the others."
      ],
      next: [
        { q: "\"Can we contact your current employer?\"", a: "\"Yes, after an offer. Before that, I'd rather you didn't; here are two other people who know my work.\"" },
        { q: "The check shows a date that doesn't match.", a: "Answer the pre-adverse action notice at once, with documents: an offer letter, a pay stub or a tax form." },
        { q: "The online form wants your current manager as a reference.", a: "Call the recruiter before you enter the name: \"My manager doesn't know that I'm looking. Can I name a former manager now, and this one after the offer?\" Wisconsin's state government, for example, wants the current one, unless you've agreed on something else with its HR office. [[wi_refs]]" }
      ],
      q: "\"We'll need three references. Who would you give us?\"",
      a: "Sure. First, [name], who was my direct manager at [employer] for [time], and can speak to [the work most like this job]. Second, [name], a senior engineer on [a partner team], who worked with me on [a project] and can speak to how I handle problems in production. Third, [name], [a client or stakeholder] from my contract work, who can speak to how I scope work and keep a customer informed. [One of them] is in [time zone], so email works best to set up a time. I'll let each of them know you may call this week, and I'll send them the job description so the conversation is useful for you.",
      short: "First, [name], my direct manager at [employer], who can speak to [the work most like this job]. Second, [name], a senior engineer on [a partner team], who saw how I handle problems in production. Third, [name], [a client] from my contract work, who can speak to how I scope work and keep a customer informed. I'll let each of them know you may call, and send them the job description.",
      points: ["**Manager first.** A recent direct manager who knows the work most like this job.", "**Peer and client.** A senior peer or partner team, then someone you supported, such as a client.", "**One strength each.** Say what each person can speak to.", "**Brief them.** Tell each one a call may come, and send the job description.", "**Time zones.** For a reference abroad, say which time zone, and how to reach them."],
      basis: "frame",
      s: "ftc_bg fcra_b fcra_m fcra_c polisen cpa_backdoor va_ref va_seal wi_refs wi_refsfaq umsl_refs cq_refs"
    },
    {
      id: "compare",
      group: "offer",
      imp: "less",
      title: "Comparing offers on one page",
      why: "It matters only when you hold two offers at once. Then base pay alone misleads: in the made-up example, the offer with the lower base leads by $15,250 in year 1.",
      what: "Put each offer on the same one-year cash basis: base, the bonus you expect to be paid, the first-year sign-on, the retirement match you will really get, and any employer HSA deposit. Subtract the costs that differ: your share of health premiums, your likely out-of-pocket costs, and the commute. Keep private-company stock in its own column, at zero in the base case.",
      table: {
        head: ["Line", "Offer A, hybrid (made up)", "Offer B, remote startup (made up)"],
        rows: [
          ["Base", "$118,000", "$128,000"],
          ["Bonus paid, sign-on, 401(k) match", "$11,800, $10,000 and $4,720", "None"],
          ["Health costs you pay", "$2,800", "$3,600, after a $1,000 HSA deposit"],
          ["Commute, 3 days a week", "$2,070 and 207 hours", "None"],
          ["Year 1 cash after costs", "$139,650", "$124,400"],
          ["Year 2, with no sign-on", "$129,650", "$124,400"]
        ]
      },
      more: [
        "**If you start in January 2027.** The 2027 limits apply: you can put up to $25,500 in a 401(k), and Social Security tax stops after $192,300 of pay. [[irs_2027 p15]]",
        "**Ask what the bonus really paid.** Use the target times a realistic payout, and ask what it paid in each of the last two years.",
        "**Health costs vary a lot.** In KFF's 2026 survey, workers paid $7,471 a year on average toward family coverage, and the average single deductible was $1,955. [[kff]] Price the plan tier you need.",
        "**Base outweighs one-time money.** In the example, A leads by $15,250 in year 1 but only $5,250 in year 2, and if A's bonus pays half, B leads in year 2.",
        "**Then weigh what money doesn't show:** PTO, onsite days and commute hours, the title and level (ask for the level's pay band), the first raise review, and the contingencies.",
        "**A contract offer is not a salary offer.** \"The hourly rate, and turning it into a salary\" shows how to compare one."
      ],
      breaks: [
        "Comparing base alone.",
        "Counting startup options at the investors' price.",
        "Forgetting that a sign-on comes only once."
      ],
      checks: [
        "Get every offer in writing before you compare.",
        "Ask each employer for the benefits summary and the premium for your tier.",
        "Work out year 1 and year 2 separately."
      ],
      next: [
        { q: "One offer is a W2 contract at an hourly rate.", a: "Turn it into yearly cash using the hours you will really be paid for, then subtract the benefits you would pay for yourself." }
      ],
      q: "How would you compare a $118,000 hybrid offer with a $128,000 remote startup offer?",
      a: "I'd put both on the same one-year basis. For the first offer I'd add the bonus I expect to be paid, the first-year sign-on and the 401(k) match I'd really get, then subtract my share of the health premium, the deductible I'm likely to reach, and the cost of commuting three days a week. For the startup I'd do the same, and I'd count its stock options at zero in the base case, with an upside case beside it, because private shares can't be sold and sit behind the investors. Then I'd repeat it for year two, without the sign-on, since base pay is what compounds. In this example the hybrid offer leads by about $15,000 in year one and about $5,000 in year two. Last, I'd weigh what money doesn't show: commute hours, PTO, the level and the team.",
      short: "I'd put both on the same one-year cash basis: base, the bonus I expect to be paid, the sign-on and the 401(k) match, minus my health costs and the commute. I'd count the startup's options at zero, with an upside case beside them. Then I'd redo it for year two without the sign-on. Here the hybrid offer leads by about $15,000 in year one and $5,000 in year two.",
      points: ["**Same cash basis.** Base, expected bonus, sign-on and the real 401(k) match for one year.", "**Subtract costs.** Your share of health premiums, likely out-of-pocket costs and the commute.", "**Options at zero.** Private stock at zero, with an upside case beside it.", "**Year two too.** Redo it without the sign-on, since base pay compounds.", "**Beyond money.** Then weigh commute hours, PTO, the level and the team."],
      basis: "sample",
      s: "irs_2027 p15 kff"
    },
    {
      id: "equity",
      group: "offer",
      imp: "less",
      title: "Startup stock options, in plain words",
      why: "It matters only for offers from private companies. Their options can look large on paper, so you need to know how to value them.",
      terms: ["vesting-cliff", "strike-price"],
      what: "A stock option is the right to buy common shares at a fixed strike price. For an incentive stock option (ISO) the law requires a strike of at least the fair market value on the grant date, which a private company sets with a 409A valuation. [[usc422 cfr409a]] Private options can't be sold easily, sit behind investors' liquidation preferences, and shrink with each funding round, so value them at zero in the base case.",
      table: {
        head: ["Ask", "Why it matters"],
        rows: [
          ["How many fully diluted shares are there?", "Your options divided by this is your percentage"],
          ["What is the strike price, and the date of the last 409A?", "What you pay to buy each share"],
          ["What was the last preferred price, and what are the preferences?", "Investors are paid back first in a sale"],
          ["How long is the exercise window after leaving?", "90 days can force you to pay cash fast, or lose the options"],
          ["ISOs or NSOs? Early exercise? Acceleration on a sale?", "The tax treatment, and what happens in a sale"]
        ]
      },
      more: [
        "**Vesting and leaving.** Grants commonly vest over four years with a one-year cliff, and many must be exercised within about 90 days of leaving (common terms reported by Carta, an equity software company, seen here only in summaries). Three months after leaving is also the legal deadline to keep ISO tax treatment. [[usc422]]",
        "**Cliff.** Nothing vests until the first anniversary; then 25% vests at once, and the rest usually monthly. Leaving at month 11 means leaving with nothing.",
        "**Paper value.** Options times (a price per share minus the strike). At the 409A price on the grant date this is about zero by design. At the last preferred price it is an optimistic upper marker, not a value.",
        "**The cost to keep them when you leave.** Options times the strike, paid inside the window, plus tax: income tax on the spread for non-qualified options (NSOs), or possibly the alternative minimum tax for ISOs. [[irs427]] A window of years instead of 90 days has real value.",
        "**The $100,000 ISO limit.** Options covering more than $100,000 of stock, at its grant-date value, that first become exercisable in one year are treated as NSOs. Most mid-level grants are under it. [[usc422]]"
      ],
      breaks: [
        "Valuing options at the investors' price.",
        "Not asking for the total share count, so the number of options means nothing.",
        "Missing the 90-day window after leaving."
      ],
      checks: [
        "Ask the five questions in the table before you accept.",
        "Write the base case at zero, and the upside case beside it."
      ],
      next: [
        { q: "\"We can't share the share count.\"", a: "Then the grant can't be valued. Treat it as zero, and negotiate the base instead." }
      ],
      q: "A startup offers 12,000 options at a $1.50 strike. How do you value them?",
      a: "I'd start with five questions: the total fully diluted shares, the strike price and the date of the last 409A valuation, the last preferred price and its preference terms, the exercise window after leaving, and whether these are ISOs or NSOs. Say there are 12 million shares, so my grant is 0.1%. At the 409A price the options are worth about zero today, by design. At a $6 preferred price the paper spread is $4.50 a share, or $54,000 over four years, but employees hold common stock, which sits behind the investors' preferences, so that is an upper marker, not a value. Keeping the options after leaving would cost $18,000 in cash within the window, plus tax. So in my comparison I'd count them at zero and show the upside separately.",
      short: "I'd ask five things first: fully diluted shares, the strike and last 409A date, the preferred price and its preferences, the exercise window, and ISO or NSO. If there are 12 million shares, my grant is 0.1%. At the 409A price it's worth about zero; at a $6 preferred price the paper spread is $54,000 over four years, an upper marker, not a value. So I'd count it at zero and show the upside separately.",
      points: ["**Five questions.** Share count, strike and 409A date, preferred price and preferences, exercise window, ISO or NSO.", "**Your percentage.** Options divided by fully diluted shares: 12,000 of 12 million is 0.1%.", "**Zero by design.** At the 409A price, the options are worth about zero today.", "**Upper marker.** The preferred price gives a paper value, but common stock sits behind investors' preferences.", "**Cost to keep.** Keeping them after leaving costs $18,000 within the window, plus tax."],
      basis: "sample",
      s: "usc422 cfr409a irs427"
    },
    {
      id: "i9",
      group: "offer",
      imp: "less",
      title: "Form I-9 and E-Verify",
      why: "Every new hire fills it in, though it rarely needs preparation. Knowing the steps lets you answer an early request for ID copies calmly.",
      terms: ["form-i-9", "e-verify"],
      what: "Form I-9 is how an employer checks who you are and that you may work in the US. You complete Section 1 by your first day of paid work, and only after accepting the offer; the employer completes Section 2 within three business days. [[i9_s1 i9_s2]] A List A document proves both identity and permission to work by itself: for example a US passport, a green card (Form I-551) or a work permit card (Form I-766). The current edition of the form is dated 01/20/25. [[uscis_i9]]",
      table: {
        head: ["Step", "What happens"],
        rows: [
          ["Section 1", "Tick the box that fits you: citizen, noncitizen national, permanent resident, or noncitizen authorized to work, and fill in every field it asks for. A blank one can be a substantive error, which ICE can fine the employer for [[ice_i9 foley_i9]]"],
          ["Section 2", "The employer looks at your documents, in person or, for an E-Verify employer, on a live video call [[i9_remote]]"],
          ["E-Verify", "A case by the third business day. A US passport, a green card or a work permit card triggers photo matching [[everify_overview everify_photo]]"],
          ["A document expires later", "A US passport or a green card: no reverification for that job. A work permit or another time-limited permission: the employer reverifies before it expires [[m274]]"]
        ]
      },
      more: [
        "**Your choice.** You choose which documents to show, so an employer may not insist on one of them if you show, for example, a driver's license and an unrestricted Social Security card. [[m274 ier_export]]",
        "**Not before the offer.** Form I-9 and E-Verify may not be run before you accept an offer. [[eeoc_cit]] If a recruiter asks early for a copy of your documents, say you'll complete Form I-9 when you start."
      ],
      breaks: [
        "Bringing a photocopy instead of the original document.",
        "Leaving a field in Section 1 blank."
      ],
      checks: [
        "Check the expiry dates of the documents you plan to show.",
        "On day one, bring one document from List A, or one from List B and one from List C, such as a driver's license and an unrestricted Social Security card."
      ],
      next: [
        { q: "HR asks you to bring one particular document.", a: "Say politely that Form I-9 lets you choose from its lists, and offer the documents you brought. The employer may not insist on one. [[m274 ier_export]]" }
      ],
      q: "Explain what Form I-9 asks of a new hire.",
      a: "After you accept the offer, and by your first day of paid work, you fill in Section 1 of Form I-9. You tick the box for your status and fill in the fields it asks for. Within three business days the employer looks at your documents and fills in Section 2. You choose the documents: one from List A, such as a US passport, or one from List B and one from List C, such as a driver's license with an unrestricted Social Security card. If the employer uses E-Verify, it opens a case by the third business day, and the photo on a passport, a green card or a work permit card is matched.",
      short: "After you accept the offer, and by your first day of paid work, you fill in Section 1: you tick the box for your status. Within three business days the employer checks your documents and fills in Section 2. You choose the documents: one from List A, such as a US passport, or one from List B and one from List C. An E-Verify employer opens a case by the third business day.",
      points: ["**After the offer.** Section 1 comes after you accept, by your first day of paid work.", "**Employer's part.** It checks your documents and completes Section 2 within three business days.", "**Your choice.** One List A document, or one from List B plus one from List C.", "**E-Verify.** A case by the third business day, with photo matching for some documents."],
      basis: "know",
      s: "i9_s1 i9_s2 m274 uscis_i9 everify_photo"
    },
    {
      id: "sign",
      group: "offer",
      imp: "less",
      title: "What you sign: non-compete and invention clauses",
      why: "Restrictive clauses come in some offer letters, and they can limit your next job or claim your side projects. Virginia's ban on non-competes does not protect everyone.",
      what: "Offer papers often include a non-compete, a non-solicitation clause, confidentiality, an invention assignment and sometimes arbitration. Virginia bans non-competes for low-wage employees: those who earn less than the state's average weekly wage ($1,507.01 a week in 2026, about $78,365 a year) and, since July 1, 2025, anyone entitled to overtime, whatever the pay. A hire who earns more and has no right to overtime can still be bound, if a court finds the terms reasonable. This is general information, not legal advice.",
      table: {
        head: ["Clause", "What to check"],
        rows: [
          ["Non-compete", "How long, where, and which competitors"],
          ["Non-solicitation", "Customers only, or coworkers too"],
          ["Invention assignment", "List your prior work and side projects; ask to carve out your own time and equipment"],
          ["Sign-on repayment", "What triggers it, and whether it is prorated"],
          ["Arbitration", "Whether disputes go to a court or to an arbitrator"]
        ]
      },
      more: [
        "**Who the ban covers.** People paid mainly by commission or bonus don't count as low-wage, and since July 1, 2026 the ban also covers licensed health care professionals at any pay. [[va_nc doli_aww]]",
        "**New in 2026.** A non-compete signed, changed or renewed on or after July 1, 2026 can't be enforced against someone fired without cause, unless the employer pays severance or other money that was disclosed when the clause was signed. [[ml_noncompete]]",
        "**The federal ban is gone.** In September 2025 the FTC dropped its appeals and accepted that its 2024 nationwide ban was set aside, and in February 2026 it took the rule out of the federal regulations. It now acts case by case, for example against one employer's non-competes in April 2026. [[ftc_nc ftc_nc_page]]",
        "**No Virginia law on invention clauses was found.** California limits what an invention assignment may claim. This review found no such rule in Virginia's employee protection laws, so the contract wording decides what the employer owns."
      ],
      breaks: [
        "Signing without reading the restrictive clauses.",
        "Leaving side projects off the list of prior inventions."
      ],
      checks: [
        "Ask for every agreement before day one, not on day one.",
        "List the prior inventions and side projects you want to keep."
      ],
      next: [
        { q: "The non-compete covers any AI company in the US for two years.", a: "Ask to narrow it to named competitors, a shorter time and the work you actually do." }
      ],
      q: "The offer includes a two-year non-compete. What do you ask?",
      a: "I'd ask four things, politely and in writing. First, how long it lasts and where: two years nationwide is broad for a mid-level role, so I'd ask for twelve months and a list of named competitors. Second, whether it applies if I'm let go without cause; for agreements signed after July 1, 2026, Virginia doesn't enforce it then unless severance was promised when I signed. Third, I'd check whether the role is overtime-eligible, because then Virginia bans the non-compete outright. Fourth, I'd ask to list my prior work and side projects on the invention assignment, and to carve out what I build on my own time with my own equipment. None of this is legal advice; for a big clause, a short call with an employment lawyer is worth it.",
      short: "I'd ask for twelve months and named competitors instead of two years nationwide. I'd ask whether it applies if I'm let go without cause: for agreements signed after July 1, 2026, Virginia doesn't enforce it then unless severance was promised when I signed. I'd check whether the role is overtime-eligible, because then Virginia bans it outright. And I'd list my prior work and side projects on the invention assignment.",
      points: ["**Narrow it.** A shorter time, named competitors and the work you actually do.", "**Let go without cause.** For agreements signed after July 1, 2026, Virginia won't enforce it then unless severance was promised.", "**Overtime-eligible.** If the role is entitled to overtime, Virginia bans the non-compete outright.", "**Invention assignment.** List prior work and side projects; carve out your own time and equipment.", "**In writing.** Ask politely and in writing; for a big clause, call an employment lawyer."],
      basis: "sample",
      s: "va_nc doli_aww ml_noncompete ftc_nc ftc_nc_page"
    }
  ]);
})();

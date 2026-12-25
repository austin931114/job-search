// Online tests and screens guide, part 3c: AI tools, proctoring and disclosure, county and state hiring, and what you can
// leave out. Every practice item is original. None is an employer's test question.
(function () {
  var G = window.INTERVIEW.oa;
  G.topics = G.topics.concat([
    // ------------------------------------------------------------ AI tools, proctoring and honest disclosure
    {
      id: "airules",
      group: "ai",
      imp: "more",
      title: "AI rules in 2026: banned unless the round says otherwise",
      terms: ["interview-ai-policy", "proctoring"],
      see: "coding#t-airound",
      what: "In 2026 the rule is set per round, not per company. An employer announces one round where AI is allowed and keeps the others AI-free, and a round that nobody described as an AI round is not one. In Karat's survey of 400 engineering leaders, 62% ban AI in interviews. [[karat_trends]]",
      table: {
        head: ["Employer", "Rule in 2026"],
        rows: [
          ["Clipboard", "AI tools encouraged in the take-home [[clip_job]]"],
          ["Coinbase", "Engineering: an AI-assisted coding test since March 2026, and AI and documentation allowed in live coding [[cb_blog_ai]]"],
          ["Appian", "In a posting for 2027 graduates: restricted in live interviews and assessments unless Appian says otherwise. Some assessments include AI by design, announced ahead [[appian_job]]"],
          ["Amazon", "No generative AI in interviews unless explicitly permitted, in internal guidance reported by the press in 2025 [[itpro]]. In January 2026 Amazon said its reimagined software engineer test lets candidates work with an AI assistant [[amazon_ai]]"],
          ["Twilio", "No AI tools that write or feed you answers in live interviews, including in hidden tabs or a shared screen. An assigned assessment should be done on your own. No AI avatars, deepfakes or third-party agents acting for you, and Twilio watches for tools that aren't allowed. Disclose AI that significantly shaped your writing, code or design; a short note is enough. Help that isn't allowed may lead to disqualification [[twilio_ai]]"],
          ["Navy Federal", "Asks you to avoid AI tools or other outside help in interviews, recorded video included, so it hears your own words. It states no penalty [[navy_int]]"],
          ["Salesforce and Microsoft", "Your own work and skills, unless explicitly permitted. Salesforce also bans recording or transcribing interviews [[sf_tips ms_tips]]"],
          ["Bold Orange and Micron", "Bold Orange: suspected AI use removes you from the role you applied to. Micron: AI is welcome for your resume, but using it to fabricate qualifications disqualifies [[boldorange micron_job]]"],
          ["Snowflake, Elastic and Cambium", "No AI in application answers, take-homes or coding interviews. Interviews human to human. AI, notes and references banned, camera on [[snow_ai elastic_ai cambium]]"],
          ["Capital One and ElevenLabs", "No published rule found. Ask before each round [[c1_expect]]"]
        ]
      },
      why: "A mistake here can end a candidacy, so it matters for every role. Most employers in your tracker that publish a rule ban AI unless a round allows it. The exceptions are Coinbase, whose engineering loop now expects AI at every stage, and Clipboard, which encourages it in its take-home [[cb_blog_ai clip_job]]. Bold Orange removes people for any suspected use of AI in an interview, Twilio says that help it did not allow may lead to disqualification, and Micron disqualifies people who use AI to make up or misrepresent qualifications.",
      more: [
        "**Outside your tracker, the same split.** Meta allows AI in one of its two onsite coding rounds since October 2025, Canva in an AI-assisted coding screen since June 2025, while Goldman Sachs bans any outside source, ChatGPT and Google included, in its HireVue interviews. [[meta_hi canva fortune_gs]]",
        "**In-person rounds are back.** Google, McKinsey and Cisco have added in-person rounds to check remote screens. [[entrepreneur heise]] How such a day goes is in the question \"A round in person: what to ask first, and how the day goes\".",
        "**More in your tracker.** Sardine encouraged AI assistants in a coding interview format that it was trying in 2025 [[sardine_blog]]. Snowflake, Appian and Navy Federal state a rule but no penalty.",
        "**Red Hat and Amazon.** Red Hat forbids AI in business and panel interviews. In technical interviews, some of its teams allow it, if you ask first and say what you use. [[e-rh]] Amazon told CNBC in 2025 that candidates have to confirm they won't use unauthorized tools, and its own page says that you do its assessments alone. [[e-cnbc e-atoz]]",
        "**More employers that say no.** Anthropic: not in live interviews or take-homes, unless it says otherwise. [[anth_ai]] Google: not in interviews. [[google]] Palantir: the same, says a prep guide. [[ac_pal]] Datadog: not live, unless the interview is announced as AI coding. A take-home must be your own work, and you must be able to explain it. [[datadog]] One report from Microsoft in Taiwan, 2023, says that ChatGPT was not allowed. [[c_mstw2]]",
        "**It depends on the round.** OpenAI's notes say which rounds allow AI. [[openai]] Stripe allows it in the last coding round, says a prep guide. [[ac_stripe]]",
        "**Expected, or welcome.** Provectus expects it when you plan a solution for 90 minutes, and judges it. [[provectus]] WorkOS allows it. [[workos]] Algolia does, if you understand every setting [[algolia]], and Clicks Health, if you say how you used it. [[clicks]] GitLab welcomes open use in technical assessments, if you can explain it, but not AI answers read out in a conversation. [[gitlab]] At Sierra, software engineers build for two hours with their own tools, and then explain the result. [[sierra]] PostHog allows it on its trial day, and looks at how well you use it. [[e_ph]]",
        "**Before the interview,** Elastic says that AI is fine for sorting your thoughts and polishing your resume, but the thinking has to be yours. [[elastic_hire]]",
        "**Recorded interviews and AI notetakers.** Some employers record the interview themselves. Talkdesk's form asks if you agree, and says that a no will not affect your candidacy. [[talkdesk_job]] Others forbid your own tools: Lumana wants no real-time AI help, transcription or answer prompts, unless it has allowed them first. [[lumana]] So run no notetaker of your own without a yes.",
        "**Some postings hold a line for machines.** On December 24, 2026, all 30 open jobs of Tines had one, in letters that you can hardly see. It tells AI agents not to apply, and to act as if they had. [[tines_jobs]] In spring, the company had got about 2,000 applications for one job in less than a day. [[bi_tines]] So read a posting yourself before you give it to an AI tool, and check that the confirmation of your application arrives."
      ],
      breaks: [
        "Assuming that an AI button on the platform means AI is allowed.",
        "Assuming that one round's rule carries over to the next.",
        "Using AI \"just for syntax\" where the test bans it, as CodeSignal's general test does.",
        "A helper app running in the background.",
        "Using a tool where it is not allowed. At Datadog, hidden use can end the application. [[datadog]] Snowflake holds one coding interview in person, also to check that the work is your own. [[snow_ai]]"
      ],
      checks: [
        "Ask in writing before each round, as in the topic \"When the invitation arrives: what to ask\".",
        "Read the rules screen at the start of every test.",
        "When nobody said yes, use no AI.",
        "Where AI is allowed, use only the tools named.",
        "Keep a copy of every answer about the rules."
      ],
      q: "The invitation to a live coding round says nothing about AI. Last week's take-home from the same employer allowed it. What do you do?",
      a: "I treat the live round as AI-free until someone tells me otherwise, because in 2026 the rules are set round by round, and a round that nobody called an AI round isn't one. Then I ask the recruiter in writing, a day or two before: for the live round on this date, may I use AI tools, and if so only the platform's assistant or my own, and are documentation and web search allowed? If the answer is no, I close every AI app before the call, so nothing pops up on a shared screen. If it's yes, I use only what they named, and I say out loud what I ask it and why I accept or reject its answer. Either way I keep their reply, so that if a flag comes up later I can show that I followed the rule I was given. The penalty employers publish for misuse is disqualification, and Elastic adds possible dismissal if it comes to light after hire.",
      short: "I treat the live round as AI-free until someone tells me otherwise, because in 2026 the rules are set round by round. I ask the recruiter in writing, a day or two before, whether AI tools, documentation and web search are allowed. If the answer is no, I close every AI app before the call; if it's yes, I use only what they named. Either way I keep their reply.",
      points: ["**Assume none.** A round that nobody called an AI round isn't one.", "**Ask in writing.** A day or two before: AI tools, documentation and web search.", "**If no.** Close every AI app before the call, so nothing pops up on a shared screen.", "**If yes.** Use only what they named, and say out loud what you ask it and why.", "**Keep the reply.** It shows that you followed the rule you were given."],
      basis: "know",
      next: [
        { q: "The platform shows an AI button?", a: "That isn't permission: read the rules screen, and ask the recruiter in writing. When nobody said yes, use no AI." },
        { q: "You only need it for syntax?", a: "Still no, unless the round allows it: CodeSignal's general test, for one, bans AI even for syntax. Ask whether documentation and web search are allowed, and if they are, use those instead." },
        { q: "What does a mistake cost?", a: "Where employers print a penalty, it's losing the job you applied for. Bold Orange removes people for any suspected use of AI in an interview, Twilio may disqualify for help that it did not allow, and Micron does it for made-up qualifications [[twilio_ai boldorange micron_job]]. Elastic adds possible dismissal if misuse comes to light after hire [[elastic_ai]], while Snowflake, Appian and Navy Federal state no penalty [[snow_ai appian_job navy_int]]." }
      ],
      s: "karat_trends twilio_ai"
    },
    {
      id: "detect",
      group: "ai",
      imp: "less",
      title: "How tests detect outside help",
      terms: ["suspicion-score", "similarity-check", "proctoring"],
      what: "Detection is layered. Platforms track pastes, tab switches, gaze, phones and code similarity, desktop apps close or flag hidden helper apps, and people ask follow-up questions on custom problems. Vendors say a person reviews a flag, and flags go only to the employer that ran the test.",
      table: {
        head: ["Layer", "Examples"],
        rows: [
          ["The browser", "Pastes and tab switches, tracked by default on HackerRank since October 2025 [[hr_oct25]], and since April 2026 a replay of the whole browser screen and flags on text typed and then deleted [[hr_apr26]]. CodeSignal also tracks copying the question text and retyping [[cs_suspicion]]"],
          ["Camera and screen", "Webcam snapshots [[tg_snap]]. On HackerRank, phone detection since January 2026 and gaze detection since July 2026, in limited release [[hr_jan26 hr_jul26n]]. One monitor"],
          ["Desktop apps", "HackerRank's app names and closes helper apps such as Cluely and Ultracode [[hr_desktop]], and Codility's flags apps such as Cluely and InterviewCoder [[cod_cheatapps]]"],
          ["The code itself", "Similarity checks against past submissions [[cod_integrity]], and HackerRank's AI plagiarism model, which the employer turns on per test and which asks your consent [[hr_plag]]"],
          ["People", "Custom questions [[iio]], walkthroughs of your own work [[clip_job]] and in-person rounds [[entrepreneur heise]]"]
        ]
      },
      why: "Less important: you pass detection by following each round's rules, not by knowing the detectors. Knowing them helps you avoid innocent habits that look like outside help.",
      more: [
        "**Custom questions stopped cheating that interviewers missed.** In interviewing.io's 32 mock interviews where candidates cheated with ChatGPT, no interviewer raised a concern, yet pass rates fell to 25% on custom questions, against 73% on verbatim LeetCode problems. [[iio]]",
        "**False flags happen.** An unsigned HackerRank marketing article warns that its detector may flag a legitimate fast coder [[hr_detect]]. In a Greenhouse survey reported by HR Dive, 9 in 10 US employers think they may have rejected real applicants whose applications looked fake or AI-written [[hrdive_fakes]].",
        "**Fraud is rising.** CodeSignal's own data says the share of proctored attempts flagged for cheating or fraud rose from 16% in 2024 to 35% in 2025. [[cs_fraud]]",
        "**An honesty prompt works on its own.** In Talogy's vendor data, a pledge at the start of a test cut outside help from 28% to 13%. [[talogy]]"
      ],
      breaks: [
        "Pasting your own code from a file.",
        "Switching tabs to read documentation, even where it's allowed, on a platform that tracks tabs.",
        "Long typing bursts after a silent pause.",
        "A second monitor still plugged in.",
        "An overlay or chat app open in the background."
      ],
      checks: [
        "Type code instead of pasting it.",
        "Keep the test tab in front.",
        "Close overlay, chat and AI apps before you start.",
        "Work in the open: type, run, fix and run again.",
        "If a flag is raised, offer a live walkthrough of your code."
      ],
      q: "After a take-home, the recruiter writes that the platform flagged your submission for similarity. You wrote it yourself. How do you reply?",
      a: "I reply the same day, calmly and with facts. I say that I wrote the solution myself, following the test's rules, and that I'd be glad to show it: I can walk through the code live, explain each choice, and change it on the spot, for example by adding a case or swapping a data structure. I offer my working files, such as drafts or a commit history, if I kept them. If there's an obvious reason for a match, such as a standard approach to a common problem, I mention it in one sentence, without arguing about the detector. Then I ask what the next step is and when. Most vendors say a person at the employer decides what a flag means, so a short, open reply with an offer to explain usually does more than a long defense.",
      short: "I reply the same day, calmly: I wrote the solution myself, following the test's rules, and I'd be glad to walk through it live and change it on the spot. I offer my drafts or commit history, if I kept them. If there's an obvious reason for a match, such as a standard approach, I mention it in one sentence. Then I ask what the next step is and when.",
      points: ["**Same day, calm.** Say that you wrote it yourself, following the test's rules.", "**Offer a walkthrough.** Explain each choice live, and change the code on the spot.", "**Show your files.** Offer drafts or a commit history, if you kept them.", "**One-line reason.** If a standard approach explains the match, say so without arguing about the detector.", "**Next step.** Ask what it is and when: most vendors say a person at the employer decides what a flag means."],
      basis: "know",
      next: [
        { q: "Who sees a flag?", a: "Only the employer that ran the test, and vendors say a person reviews it. So a flag isn't a verdict: offer a live walkthrough of your code." },
        { q: "You wrote a helper in your own editor first?", a: "Don't paste it: write it fresh in the test's editor, and run it as you go. Pastes are tracked, by default on HackerRank since October 2025 [[hr_oct25]], and CodeSignal tracks retyping too [[cs_suspicion]], so next time work in the test's editor from the start." },
        { q: "You're simply a fast coder?", a: "Work in the open: type, run, fix and run again. An unsigned HackerRank marketing article warns that its detector may flag a legitimate fast coder [[hr_detect]], so avoid long typing bursts after a silent pause." }
      ],
      s: "cod_integrity hr_detect"
    },
    {
      id: "disclose",
      group: "ai",
      imp: "more",
      title: "How to state your AI use honestly",
      terms: ["interview-ai-policy", "take-home"],
      what: "Where AI is allowed, employers ask for the same three things: name the tool, say what it did, and be ready to explain the result. Twilio says a short note is enough, GitLab asks you to cite AI used in take-home research, and Datadog may disqualify you for not disclosing. [[twilio_ai gitlab datadog]]",
      table: {
        head: ["Where", "What to write or say"],
        rows: [
          ["A take-home README", "Five short parts: the tools, what the AI did, what you did, how you checked it, and what you didn't use it for"],
          ["An application form that allows polishing", "One line: I wrote this answer myself and used an AI assistant to tighten the wording; every example is my own."],
          ["A live round where AI is allowed", "Say what you ask the assistant, and why you accept or reject its answer"],
          ["Before any round", "One written question to the recruiter, as in the topic \"When the invitation arrives: what to ask\""],
          ["An accessibility need", "Ask for an accommodation instead of using AI unannounced, as Salesforce and Twilio ask [[sf_tips twilio_ai]]"]
        ]
      },
      why: "GitLab, Twilio, Datadog and Elastic publish that misuse may lead to disqualification, and Amazon's internal guidance, as reported in 2025, says the same. Elastic adds that misuse found after hire can lead to dismissal [[gitlab twilio_ai datadog elastic_ai itpro]]. Disclosing allowed use costs nothing, and hiding it carries the full risk.",
      more: [
        "**A disclosure also shows judgment.** The AI-allowed rounds that Meta and Canva describe judge how you read, test and fix output, so make the line about how you checked it specific. [[canva meta_hi]]",
        "**Some published exercises ask for a record.** Matic wants at least one case where you had to correct the tool, and Cassi wants to know what you checked in each fix that it suggested. [[matic cassi]] Rootly wants the whole AI conversation in the repo, next to the code, so save it from the first minute. [[rootly]]"
      ],
      breaks: [
        "\"I used AI a bit\", with no detail.",
        "Hiding use that was allowed.",
        "Claiming parts that you can't explain.",
        "Mentioning banned use only after it's found."
      ],
      checks: [
        "Keep notes as you work: what you asked and what you changed.",
        "Write the section before you submit, not after.",
        "Be ready to explain any line.",
        "Use the same words in the walkthrough.",
        "Keep it short. Five lines in a README is enough."
      ],
      q: "In a take-home walkthrough the interviewer asks, \"Which parts did the AI write?\" Answer in under a minute.",
      a: "The AI drafted [two parts, for example the CSV parsing and the first set of unit tests]. I wrote [the data model, the main logic and the checks], and I chose [the approach to the join] over [the option the AI suggested], because [one reason]. Where its code was wrong, I fixed it: [one example, in a sentence]. I checked everything by [running the tests, comparing row counts and checking two results by hand]. The conclusions in the README are mine. I'm happy to walk through any of those lines now, or to change one live.",
      short: "The AI drafted [two parts, for example the CSV parsing and the first set of unit tests]. I wrote [the data model, the main logic and the checks], and I chose [the approach to the join] because [one reason]. Where its code was wrong, I fixed it: [one example, in a sentence]. I checked everything by [running the tests and comparing row counts], and I can walk through any line or change it live.",
      points: ["**What AI drafted.** Name the parts, such as the CSV parsing and the first unit tests.", "**What you did.** The parts you wrote, and one choice you made over the AI's option, with the reason.", "**What was wrong.** One example of its code that you fixed.", "**How you checked.** The tests, the row counts, and two results by hand.", "**Offer to show.** Walk through any line now, or change one live."],
      basis: "frame",
      next: [
        { q: "You only polished the wording with AI?", a: "Say it in one line, where the form allows polishing: I wrote this answer myself and used an AI assistant to tighten the wording; every example is my own." },
        { q: "There's a part you can't explain?", a: "Learn it or replace it before you hand it in, because you must be ready to explain any line. Claiming parts that you can't explain is one of the ways to lose points." },
        { q: "You forgot to mention AI when you handed it in?", a: "Tell them now, before they ask: the tool, what it did, and how you checked it. Disclosing allowed use costs nothing, and hiding it carries the full risk." }
      ],
      s: "twilio_ai gitlab"
    },

    // ------------------------------------------------------------ county and state hiring
    {
      id: "county",
      group: "gov",
      imp: "more",
      title: "County and city jobs: the form is the first test",
      terms: ["supplemental-questions", "minimum-qualifications"],
      what: "No posting at Fairfax, Loudoun, Prince William, Alexandria or Arlington names a test vendor. The testing happens in two places: the application form, where scored supplemental questions are checked against your work history, and the panel interview, which may add a practical exercise.",
      table: {
        head: ["Employer", "How the form is screened", "Tests the postings name"],
        rows: [
          ["Fairfax County", "HR and the supervisor check minimum, special and preferred qualifications in about 10 business days. They usually refer 10 to 15 people to the hiring manager, who interviews at least half plus one, usually with a panel of three or more [[ffx_hiring]]", "67 of 71 open postings on 2026-12-23 say the panel may include an exercise, 21 of them a practical one [[ffx_board]]"],
          ["Loudoun County", "HR checks minimum qualifications, usually within 3 days of closing, and sends an eligible list to the manager [[loudoun_guide]]", "Assessments, technical tests or writing samples for certain positions. None named in the 79 open postings on 2026-12-23 [[loudoun_board]]"],
          ["Prince William County", "Only supplemental answers that the education and work sections verify are credited [[pwc_it]]", "Where a posting requires a typing test, only people invited to interview take it [[pwc_faq]]. On 2026-12-23 only a 911 center posting named one: 30 words a minute, plus a software skills test [[pwc_teletype]]"],
          ["City of Alexandria", "Supplemental answers decide first eligibility, and thin answers can make you ineligible [[alex_apply]]", "A writing sample in one parks posting"],
          ["Arlington County", "A person reviews every application, with no AI [[arl_careers]]", "Written exams only for sworn jobs"]
        ]
      },
      why: "Local government jobs are in your tracker: Fairfax, Loudoun (two), Prince William and Alexandria, and the Town of Vienna, added on 2026-12-23 and not yet checked. At each of the first five, the form is the first screen.",
      more: [
        "**Count experience their way.** Fairfax counts 2,080 hours as a year, prorates part-time work and ignores hours over 40 a week [[ffx_equiv]], and its tips page calls the dates of each job critical for credit [[ffx_tips]].",
        "**Claim only what the history proves.** Fairfax compares your answers with your application [[ffx_tips]] and can reject false statements [[ffx_ch5]]. When a supplemental question asks for years with a tool, the duties for each job must show it.",
        "**Virginia state agencies.** Every posting must warn that a simulated exercise may be required, but validated scored tests are not used for most jobs. [[va_210]]",
        "**What happens to the form.** Loudoun County treats the resume as supplemental information only, and does not consider incomplete applications. [[loudoun_post]] At Prince William County, HR sends the top-ranked applications to the department, which usually contacts the people it will interview within one to three weeks of the closing date. [[pwc_faq]]"
      ],
      breaks: [
        "\"See resume\" in a duties field. Every open Loudoun posting says such applications are not considered. [[loudoun_board]]",
        "Choosing a higher experience band than the history shows.",
        "Leaving out dates or hours a week.",
        "Forgetting to click Save while building a NEOGOV application at Prince William.",
        "A typo in your email address."
      ],
      checks: [
        "Complete every field and write full duties for each job. [[ffx_tips arl_tips]]",
        "Write the proof of every supplemental answer into the duties.",
        "Mirror the minimum and preferred qualifications, and name every tool.",
        "Give dates and hours a week for each job.",
        "Treat a state application as final. Virginia allows changes only by withdrawing and resubmitting while the job is open. [[va_jobs]]"
      ],
      q: "A supplemental question asks how many years you have written SQL queries against relational databases, with bands of none, under 1, 1 to 3, 3 to 5, and 5 or more. Suppose the work history shows about 4 years. What do you pick, and what must the application show?",
      a: "I pick 3 to 5 years, because that's what my work history can prove, and a county checks the answer against the application. Picking 5 or more would look better for a moment, but Fairfax can reject false statements, and Prince William credits only answers that the work sections verify. So the duties for each job must name SQL in plain words, for example: wrote SQL queries in PostgreSQL to build daily reports and check pipeline data, about 20 hours a week. Each job also needs its start and end dates and its hours a week, because Fairfax counts 2,080 hours as one year and ignores hours over 40 a week. If a job was part-time, I list its real hours, so the total still adds up. And I never write \"see resume\", which Loudoun says it won't consider.",
      short: "With about 4 years, the answer is 3 to 5, because a county checks it against the work history, and Fairfax can reject false statements. The duties for each job must name SQL in plain words: what I wrote, and what it was for. Each job also needs its dates and hours a week, because Fairfax counts 2,080 hours as one year. And I never write \"see resume\", which Loudoun won't consider.",
      points: ["**Pick 3 to 5.** It's the band that the work history can prove.", "**Don't inflate.** Fairfax can reject false statements, and Prince William credits only answers that the work sections verify.", "**Name SQL.** In each job's duties, say in plain words what you wrote and what it was for.", "**Dates and hours.** Give both for each job, because Fairfax counts 2,080 hours as one year.", "**No \"see resume\".** Loudoun says it won't consider it."],
      basis: "know",
      next: [
        { q: "Part of that work was part-time?", a: "Give the real hours a week for each job: Fairfax prorates part-time work, counts 2,080 hours as a year, and ignores hours over 40 a week [[ffx_equiv]]." },
        { q: "You spot a mistake after you apply?", a: "For a Virginia state job, withdraw the application and resubmit it while the job is open, because no other change is allowed [[va_jobs]]. So treat it as final before you send it." },
        { q: "The posting names no test?", a: "Prepare for an exercise anyway: on 2026-12-23, 67 of 71 open Fairfax postings said the panel may include one, 21 of them a practical one [[ffx_board]]. Loudoun uses assessments, technical tests or writing samples for certain positions [[loudoun_board]]." }
      ],
      s: "ffx_ch5 pwc_it ffx_equiv loudoun_board"
    },
    {
      id: "countytest",
      group: "gov",
      imp: "more",
      title: "The county panel and its practical exercise",
      terms: ["panel-interview", "structured-interview"],
      what: "A Fairfax panel is usually three or more people [[ffx_hiring]], and Virginia's state agencies must ask every applicant the same questions [[va_210]]. A panel may add a practical exercise. Reports on these exercises are rare: one from 2025 tells of a small data task before a Fairfax panel. So prepare each skill that the posting names, at the depth its class specification describes.",
      table: {
        head: ["Job", "Skills the county names", "An exercise that fits (an inference)"],
        rows: [
          ["Fairfax Statistical and Data Specialist II", "Large relational databases, validation queries, the analytics life cycle, requirements sessions and help developing metrics. SAS, SPSS, SQL, ArcGIS and Power BI [[ffx_spec]]", "A set of SQL queries, a data cleaning task, a chart, and an explanation of the result"],
          ["Loudoun Data Analyst", "Excel, Power BI, SQL, data cleaning, dashboards, statistics and program evaluation [[loudoun_da]]", "Cleaning a data set in Excel and building a small dashboard"],
          ["Loudoun IT Technician II", "PCs, iPads, peripherals, operating system installs and work orders. ServiceNow, SharePoint and Teams preferred [[loudoun_it]]", "Troubleshooting a PC, network or account problem, and explaining the fix to a user"],
          ["Prince William jobs that require typing", "Only people invited to interview take the typing test [[pwc_faq]]. On 2026-12-23 only a 911 center posting named one: 30 words a minute, plus a software skills test [[pwc_teletype]]", "Typing practice, if a posting asks for it"]
        ]
      },
      why: "Fairfax and Loudoun are in your tracker, and 67 of Fairfax's 71 open postings on 2026-12-23 say the panel may include an exercise [[ffx_board]].",
      more: [
        "**Ask how it is run.** No county page says whether a skills test is taken at home or on site. Read the invitation, and ask HR whether it is proctored, and whether it is pass or fail or ranked.",
        "**If a vendor runs it.** eSkill, one vendor that sells such tests, recommends Chrome, a wired connection and closing other programs, and reports scores only to the employer. [[eskill]]",
        "**The panel itself.** \"County IT jobs: the panel and the checks\" covers the panel questions and the checks after it."
      ],
      breaks: [
        "Rushing into an exercise without stating your assumptions.",
        "Explaining a result in jargon that a panel can't follow.",
        "Preparing only interview stories when the posting lists tools."
      ],
      checks: [
        "List every tool and skill in the posting and its class specification.",
        "For each one, prepare a 20-minute hands-on task and do it against a timer.",
        "Practice explaining a result to a non-technical panel in two minutes.",
        "Keep up typing practice.",
        "Ask HR how the exercise is run."
      ],
      q: "A county panel hands you a spreadsheet of 2,000 service requests, each with a date, a district and a status, and asks for the three districts with the slowest closing times this year, in 20 minutes. Say your steps out loud.",
      a: "First I restate the task and ask one question: does slowest mean the average or the median days to close? If they leave it to me, I use the median, because a few very old requests can distort an average, and I say so. Then I check the data: blank or impossible dates, duplicate request numbers, and requests still open, which have no closing time and should be counted separately, not dropped silently. I add a column for days to close, filter to this year, and build a small summary table, one row per district, with MEDIAN over FILTER for the median and COUNTIFS for the number of requests. A pivot table would do for an average, but it has no median. Then I sort, take the top three, and check their counts, because a district with five requests isn't a reliable result. Last, I explain it plainly: these three take longest, here's how many requests each had, and here's what I'd check next.",
      short: "First I ask whether slowest means average or median days to close; if it's left to me, I use the median, because a few very old requests can distort an average. Then I check for blank dates, duplicates and requests still open. I add a column for days to close, filter to this year, and get the median and the count per district. Last, I sort, take the top three, and explain the result plainly.",
      points: ["**Average or median.** Ask once, and use the median if it's left to you.", "**Check the data.** Look for blank or impossible dates and duplicates, and count open requests separately.", "**Build a table.** Days to close, this year only, with the median and the count for each district.", "**Check the counts.** A district with five requests isn't a reliable result.", "**Explain it plainly.** Which three take longest, how many requests each had, and what you'd check next."],
      basis: "know",
      next: [
        { q: "The task is unclear, and nobody can answer?", a: "Choose one reading, say your assumption out loud, and go on. In the spreadsheet task that's the median, because a few very old requests can distort an average." },
        { q: "How will the exercise be run?", a: "Ask HR, because no county page says whether it's taken at home or on site. Ask too whether it's proctored, and whether it's pass or fail or ranked." },
        { q: "An outside vendor runs it?", a: "Use Chrome and a wired connection, and close other programs: that's what eSkill, one vendor that sells such tests, recommends. It reports scores only to the employer, so ask HR if you want yours [[eskill]]." }
      ],
      s: "ffx_spec loudoun_da"
    },

    // ------------------------------------------------------------ what you can leave out
    {
      id: "outofreach",
      group: "end",
      imp: "skip",
      title: "What you can leave out, and the evidence for each",
      terms: ["online-assessment"],
      what: "A few tests don't fit your search or aren't worth the time. Each one here has a source that shows it. A test that is merely unreported stays in the topics above, because a lack of reports is not evidence that a test isn't used.",
      table: {
        head: ["Can skip", "Why"],
        rows: [
          ["Federal USA Hire tests", "OPM sends them to applicants for jobs at more than 80 federal agencies, and no federal job is in your tracker [[usahire]]"],
          ["Police, sheriff and 911 exams", "Typing, skills and polygraph steps for public safety jobs, which are outside your target roles [[pwc_teletype]]"],
          ["A validated, scored state written test", "Virginia doesn't use these for most jobs. Prepare the simulated exercise instead [[va_210]]"],
          ["IBM Kenexa Assess as its own platform", "Closed at the end of 2021, a secondary source says [[riotiq]]. Its content now runs on SHL, which still sells the Kenexa catalog [[shl_kx]]"],
          ["Indeed Assessments", "Ended in October 2024, according to a secondary source [[ophy_indeed]]"],
          ["Verbal practice aimed only at the UCAT", "The UCAT has no verbal part, though the CCAT does [[ucat]]"],
          ["Face, tone or background tricks for HireVue's AI", "The AI scores the transcript only [[hv_explain]]"],
          ["Practice copies of HireVue's games", "HireVue says they can't be tried in advance. Read the directions instead [[hv_games_blog]]"],
          ["HireVue at Amazon in the US, and Amazon's software engineer test", "Amazon limits HireVue to some roles in Europe, the Middle East and Africa, and ties the software engineer test to software engineer roles [[amazon_faq]]"],
          ["Leidos's Vervoe interview", "Reported only for Australian graduates [[leidos_au]]. US financial analyst reports describe a group case, and one from March 2026 an Excel question, but no online test [[leidos_us cards]]. Lumen's Vervoe test is a different matter: see the topic \"Vervoe: a skills test that mixes video, writing and code\""],
          ["Cappfinity's 2026 platform", "Built for assessing and developing an organization's leaders. The release doesn't mention hiring [[cappfinity]]"]
        ]
      },
      why: "Tagged Can skip only where a source shows that a test doesn't reach you or doesn't cover the topic.",
      more: [
        "**Still in scope, though unreported:** any test that an employer sends without anybody having reported it, and the full depth of any test where you choose profiles or skill areas. The topic \"Test steps at your other employers, from their cards\" lists what the employer cards found. [[cards]]"
      ],
      breaks: [
        "Skipping a test because no candidate wrote about it.",
        "Skipping depth in a profile you chose."
      ],
      checks: [
        "Before you skip anything, find the source that rules it out.",
        "If an invitation names a skipped test, open its row and check whether the reason still holds.",
        "Recheck this list when a vendor or a law changes."
      ],
      q: "A friend says you can skip HireVue practice because Amazon doesn't use HireVue. Is that right for you?",
      a: "Only partly. Amazon's own assessment FAQ limits HireVue to some roles in Europe, the Middle East and Africa, so for my Amazon applications in the US I can skip HireVue practice. But that's evidence about Amazon, not about HireVue in general. A recorded video comes first in 4 of 9 Hilton analyst reports, 3 of them naming HireVue, and UnitedHealth Group describes recorded video questions on its own hiring pages, so for those applications a recorded interview is among the likeliest screens. What I can skip everywhere is trying to impress HireVue's AI with my face, tone or background, because HireVue says its AI scores the transcript only. So I keep practicing short spoken STAR answers with clean audio, and I skip the tricks.",
      short: "Only partly. Amazon limits HireVue to some roles in Europe, the Middle East and Africa, so for my US applications there I can skip it. But Hilton candidates report HireVue, and UnitedHealth Group describes recorded video questions on its own pages, so I keep practicing short spoken answers. What I can skip everywhere is trying to impress HireVue's AI with my face or tone, because it scores only the transcript.",
      points: ["**Only partly.** That's evidence about Amazon, not about HireVue in general.", "**Amazon's limit.** HireVue only for some roles in Europe, the Middle East and Africa.", "**Others use it.** Hilton candidates report it, and UnitedHealth Group describes recorded video on its own pages.", "**Keep practicing.** Short spoken STAR answers, with clean audio.", "**Skip the tricks.** HireVue says its AI scores the transcript, not your face, tone or background."],
      basis: "know",
      s: "amazon_faq hilton_gd hilton_gd2 uhg_video hv_explain"
    }
  ]);
})();

# Amazon's online assessments for non-coding roles: pausing and resuming, rules on outside help and AI, monitoring, and how later interview stages check results (checked 2026-12-15)

Labels:
- **[Amazon]** An Amazon page or a named Amazon spokesperson.
- **[Press]** A news report. Words in quotation marks are attributed to Amazon or its documents only where the outlet says so.
- **[Candidate]** An anonymous forum post. These are anecdotes and unverified.
- **[Vendor]** A third-party test platform or test-prep page.
- **[Snippet]** Seen only in a search-result summary because the page itself could not be fetched. The wording is unverified.

Dates and sources:
- Everything was read on 2026-12-15 unless a date is given.
- Items older than 2024 are marked **(pre-2024)**.
- Amazon's candidate pages now live on atoz.amazon, and the old amazon.jobs links redirect there (HTTP 301).
- Their FAQ answers sit in collapsed sections that a plain page fetch does not show. I read them from the data embedded in the page.
- None of these pages carries a "last updated" date. The footer reads "© 1996-2026".

Terms used:
- **Proctoring** means supervising a test, live or by recording.
- A **Bar Raiser** is an interviewer from outside the hiring team who checks hiring quality.
- **ADMT** means "automated decision-making technology".

## 1. What Amazon's official pages say about timing, untimed modules, pausing and resuming, breaks, saved progress and deadlines

### Takeaway
No Amazon page describes the Support Engineer II assessment. No page uses the names "Technical Competency Test", "Work Simulation" or "Work Styles Survey" for a support role.

Amazon's general rules:
- Many assessments are timed.
- Some have firm deadlines, with "no extensions" if missed.
- Work-style items should be answered without overthinking.
- "Technical assistance is available" if an assessment freezes or crashes.

The clearest official statement of how pausing works comes from a comparable multi-section, non-coding test, the Field Manager Assessment (FMA):
- Work "will be saved if you need to exit, and you will start from where you left off".
- A timed section must be done in one sitting, because "the timer will not pause".

Amazon gives no explicit reason for letting candidates exit and return, beyond "if you need to exit" and technical disruptions. Its stated reasons for the format overall are consistency and fairness ("everyone is provided with the same experience"). It says time limits are set so candidates can work "without rushing and with time to spare".

### Cited Findings

**Amazon's general assessments page.** It is undated. amazon.jobs/assessments redirects here. [Amazon] [atoz.amazon assessments](https://atoz.amazon/en-us/jobs/hiring-process/assessments)
- **Purpose and fairness:** "we design them to measure key characteristics required for success in a role. Assessments also allow us to assess applicants consistently and equitably, as everyone is provided with the same experience and info needed to complete the assessment."
- **When and how many:** "The type and number of assessments will depend on the role you apply for, and in some cases, must be completed within a certain time frame."
- **Lengths:** Work style assessments "typically take 10 to 20 minutes to complete". Work sample simulations "typically take 20 minutes to one hour to complete".
- **Deadlines and timing:** "Review instructions carefully, as some assessments must be completed by a particular date. If an assessment deadline is missed, we're unable to grant extensions. Many assessments are also timed, so be sure to set aside an appropriate amount of time."
- **Instructions vary:** "Before starting your assessment, carefully read any information provided, since things like timing, deadlines, and assessment types can vary depending on the team."
- **Pace on work-style items:** "Try not to overthink them or spend too much time on any one question. We want to get to know the authentic you".
- **Disruptions:** "Technical assistance is available for all assessments should you experience a disruption that you can't resolve (e.g. assessment freezes or crashes). If an issue occurs, use the contact info provided in the assessment."
- **Where:** "Most assessments are conducted remotely unless administered as part of a hiring event or on-site interview day." Candidates should be "in a quiet and comfortable place with no distractions."
- **Preparation:** "For any Software Development Engineer I & II applicants, we recommend reviewing our Software Development Topics … For all other roles, no advance preparation is required to complete the assessment(s)." This fills a gap in the earlier notes, which had lost the opening words of that sentence.

**Field Manager Assessment page.** This is Amazon's only public page that spells out the rules for pausing and resuming a multi-section, non-coding assessment. It is a university-hiring page and is undated. [Amazon] [atoz.amazon FMA](https://atoz.amazon/en-us/jobs/hiring-process/online-assessment/university/field-manager)
- **Resume rule.** FAQ "Do I have to complete all assessment sections in one sitting?": "While it's recommended you complete all sections in one sitting, your work will be saved if you need to exit, and you will start from where you left off when you return. However, the Working with Metrics section is timed and must be completed in one sitting (i.e., the timer will not pause if you leave the assessment and return later)."
- **Why the time limit:** "This section has a 60-minute time limit and must be completed in one sitting. The time limit is designed to allow you to work through all items thoughtfully without rushing and with time to spare."
- **Structure:** "The Field Manager Assessment (FMA) is a 60-minute evaluation". It has five sections:
  - Working with the Team
  - Working with Metrics
  - Coworker Conversations, where candidates "listen to audio clips from hypothetical coworkers, and provide verbal responses"
  - Previous Experiences
  - Work Styles
- **Advice:** "Set aside about 1 hour of uninterrupted time". Also: "Although you can complete all sections on any device, we recommend using a laptop or desktop computer".
- **Accommodations:** "Accommodation requests cannot be processed if submitted after you complete the assessment."

**Assessment FAQ.** It is undated. amazon.jobs/content/en/faq/assessment redirects here. [Amazon] [atoz.amazon assessment FAQ](https://atoz.amazon/en-us/faq/assessment)
- **Writing exercise.** This is Amazon's only module explicitly called untimed: "It is not a timed assessment. You can complete the exercise in your own time"; "You can work on the exercise over multiple sessions"; "The completed exercise should be submitted at least two days before your interview".
- **Workstyle Assessment:** "an Amazon-custom assessment derived from our Leadership Principles". No timing is given.
- **SDE II Online Assessment.** It "consists of a Coding Challenge, System Design, and an Amazon Workstyle Survey."

**Software engineer (SDE II) prep page.** It shows how Amazon describes the order and timing of modules in one multi-part assessment. [Amazon] [atoz.amazon SDE II](https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/software-development-engineer-ii)
- "You'll have 90 minutes to complete two technical questions followed by 20 minutes of Systems Design scenarios and an 8-minute multiple choice Work Style Survey".
- "Take the Work Style Survey and Feedback Survey after completing the System Design modules. Look for the confirmation that will appear once you've completed the entire assessment."

**Applied Science intern assessment page.** It covers a coding test plus a work styles assessment. I include it for its resume and deadline rules. [Amazon] [atoz.amazon Applied Science OA](https://atoz.amazon/en-us/jobs/hiring-process/online-assessment/university/applied-science)
- **After a technical problem:** "examine where you left off, then log out and log back in using the same OA link you used for starting the test. Don't repeatedly refresh the screen."
- **Deadline:** "Please complete the OA within the timeline set in your OA link email." Also: "Amazon hires on a rolling basis, so a delay in completing the OA may impact your candidacy."
- **Extensions:** "if there are special circumstances that require an extension, please contact Amazon using the contact details provided in your OA email." This is softer than the general page's "unable to grant extensions" for missed deadlines.

**A vendor-run Amazon test outside the US, for contrast.** HirePro's page carries no date. It serves Amazon customer-service hiring and its content refers to India (PAN and Aadhaar ID fields, +91 phone numbers). [Vendor] [HirePro Amazon assessment instructions](https://amzcsza.hirepro.in/)
- Breaks: "Please do not take breaks during the test."
- Deadline: "You MUST complete the test within 24 hours of starting it."
- If the browser closes, the candidate logs in again with the original credentials.

**Candidate reports.** These are thin, and none is about pausing in a support-role assessment.
- [Candidate] Blind, 2022-04-15 **(pre-2024)**. An AWS Cloud Support Engineer (Developer and Mobile Services) assessment "consists of 5 sections": work simulation, technical knowledge, work preferences and skills, Amazon work styles, and a survey. The post says nothing about timing or pausing. [Blind](https://www.teamblind.com/post/received-an-assessment-for-aws-cloud-support-engineer-developer-and-mobile-services-7kqwmsbs)
- [Candidate] Blind, 2024-01-18, senior product role: "Work Simulation: ~ 50 minutes". A reply says it "was mostly multiple choice" with "videos or emails of people giving you scenarios". [Blind](https://www.teamblind.com/post/Amazon-Assessment-Tips-AoLJc3AG)
- [Candidate, Snippet] A Glassdoor Cloud Support Associate review, date not shown: a 1.5-hour online assessment with a job simulation, a multiple-choice technical test, a profile questionnaire and a work-style questionnaire. [Glassdoor CSA](https://static.glassdoor.com.au/Interview/Amazon-Web-Services-Cloud-Support-Associate-Interview-Questions-EI_IE7470741.0,19_KO20,43.htm)

### Inferences
- **What "pausing" means in Amazon's wording:** leaving the assessment and coming back. Saved progress makes this possible between sections and in untimed parts. A timed section's clock keeps running. If the support assessment works like the FMA, the safe reading is this: the Technical Competency Test is probably timed and should be done in one sitting, while the Work Simulation and Work Styles Survey may allow an exit between sections. This is not confirmed for support roles. The invitation and on-screen instructions override it.
- **Why exits are allowed:** Amazon states no candidate-convenience rationale. The reasons visible in its pages are practical (disruptions, freezes or crashes, the "if you need to exit" case) plus fairness: the same experience for everyone, with time limits loose enough to avoid rushing. Allowing exits is also consistent with assessments that are long, unsupervised and taken at home on a deadline.
- **Deadlines:** These sit at the level of the invitation (finish by a date, sometimes with no extensions). Time limits sit at the level of a section. The two rules are separate.

### Gaps
- No Amazon page describes the Support Engineer II modules. It does not give their timing, whether each is timed, their order, or whether you can exit between them.
- I found no 2024-2026 candidate report on pausing or resuming in an AWS support assessment.
- The atoz pages are undated, and only the page access date is known.
- The FMA page is internally inconsistent. It calls the whole FMA "a 60-minute evaluation", yet says one section alone "has a 60-minute time limit". A fetched rendering of the page listed about 30 minutes as that section's average time.
- Vendor claims about the support assessment's length (for example JobTestPrep, in the earlier notes) were not re-checked in this run.

## 2. What Amazon says about help from other people or AI tools, any attestation, and stated consequences

### Takeaway
Amazon's public rule for assessments covers people and tools alike. The general page says "All assessments must be completed solely by the applicant". The FMA page says "independently, without input, coaching, or assistance from others", which "ensures the fairness, consistency, and integrity of the assessment process".

No public Amazon candidate page names ChatGPT or generative AI in its assessment rules. The AI-specific rules are documented in two places:
- **February 2025, internal guidelines reported by Business Insider.** "please do not use GenAI tools during your interview unless explicitly permitted". Also: "Failure to adhere to these guidelines may result in disqualification from the recruitment process." Recruiters were told to share these rules with candidates.
- **March 2025, a named Amazon spokesperson.** Candidates "must also acknowledge that they won't use unauthorized tools" during "the interview or assessment process". This confirms an acknowledgment step exists, but its exact on-screen wording is not public.

The only consequence Amazon itself is reported to state is possible disqualification. I found no Amazon statement on withdrawing an offer or banning reapplication for AI use.

### Cited Findings

**Amazon's own statements**
- [Amazon] "All assessments must be completed solely by the applicant." [atoz.amazon assessments](https://atoz.amazon/en-us/jobs/hiring-process/assessments)
- [Amazon] FMA FAQ "Can I use outside resources to complete the assessment?": "No, you must complete the assessment independently, without input, coaching, or assistance from others. This ensures the fairness, consistency, and integrity of the assessment process." The same page tells candidates to have "a reliable calculator, scratch paper, and pencil/pen available". [atoz.amazon FMA](https://atoz.amazon/en-us/jobs/hiring-process/online-assessment/university/field-manager)
- [Amazon] **Coding tests allow defined reference material.** "During the coding section, you may use online resources that are publicly accessible (e.g., the JDK or STL)." "Browser usage is logged. Don't access sites that require a login or are private repositories." This is the only official rule that lists allowed outside resources, and it applies to a coding test. [atoz.amazon Applied Science OA](https://atoz.amazon/en-us/jobs/hiring-process/online-assessment/university/applied-science)
- [Amazon] **Writing exercise:** "Don't include any confidential or proprietary information". The page says nothing about AI. [atoz.amazon assessment FAQ](https://atoz.amazon/en-us/faq/assessment)
- [Amazon, via press] **Spokesperson statement.** NBC News, 2025-03-27, by Angela Yang. Amazon spokesperson Margaret Callahan said the company "welcomes candidates' sharing their experiences working with generative AI tools". She said candidates "must also acknowledge that they won't use unauthorized tools" to help them "during the interview or assessment process." [NBC News](https://www.nbcnews.com/tech/tech-news/columbia-university-student-trolls-big-tech-ai-tool-job-applications-rcna198454)
- [Amazon, Snippet] **The same point, as GeekWire reportedly had it (2025):** "when applicable candidates must acknowledge that they won't use unauthorized tools, like GenAI, to support them during the interview or assessment process." GeekWire refused the fetch. [GeekWire](https://www.geekwire.com/2025/is-it-cheating-ai-use-during-job-interviews-sparks-debate-over-whether-to-restrict-emerging-tools/)
- [Amazon] **Amazon's interview pages ask for authenticity, not perfection.** "Keep it honest. We're not looking for perfection. We value authenticity, self-awareness, and a willingness to learn." Also: "We don't expect perfect answers or rehearsed scripts." [atoz.amazon interview loop](https://atoz.amazon/en-us/jobs/hiring-process/interview-loop)

**Press reports.** All trace to Business Insider (BI). The original is Eugene Kim, February 2025: "Amazon is trying to stop people using AI to cheat in job interviews, internal messages and guidelines show" ([BI original](https://www.businessinsider.com/amazon-stop-people-using-ai-cheat-job-interviews-2025-2)). BI blocks automated fetching, so the quotes below come from outlets citing it.
- [Press] **BI's own newsletter.** Syndicated on AOL, 2025-02-28, by Dan DeFrancesco. "Amazon created guidelines for its internal recruiters to sniff out job candidates who might be using AI during the hiring process". The guidelines say AI tools give candidates an "unfair advantage" and keep Amazon from evaluating their "authentic" skills, "according to guidelines Eugene obtained." [AOL/BI](https://www.aol.com/big-tech-wants-everyone-ai-121745541.html)
- [Press] **ITPro, 2025-03-14, George Fitzmaurice**, citing BI:
  - The guidelines' wording: "To ensure a fair and transparent recruitment process, please do not use GenAI tools during your interview unless explicitly permitted". ITPro's text has the typo "GenAl".
  - The consequence: "Failure to adhere to these guidelines may result in disqualification from the recruitment process."
  - Amazon "hit out at the use of teleprompter-style AI tools which can give applicants assistance in real-time during interviews."

  Source: [ITPro](https://www.itpro.com/business/careers-and-training/amazon-bans-ai-tools-during-job-interviews)
- [Press] **Fortune, 2025-06-11, Emma Burleigh**, citing BI. Same guideline sentence ("please do not use gen AI tools during your interview unless explicitly permitted") and the same disqualification sentence. Its summary: "candidates who are caught using AI during job interviews should be disqualified." [Fortune](https://fortune.com/2025/06/11/goldman-sachs-students-ai-chatgpt-interviews-amazon-anthropic/)
- [Press, Snippet] **Further BI details** seen only in search summaries:
  - Candidates may describe how they used generative AI to "achieve efficiencies" in current or past roles, but not use it during the interview.
  - The guidelines tell recruiters to share the rules with candidates.
  - The push reportedly followed an AI company's video claiming its tool helped a user get an Amazon offer.
  - Some employees debated the ban internally. One reportedly called AI use possibly "dishonest or unprofessional", while another view called it "raising the bar".

  Source: [ITPro (UK)](https://www.itpro.com/uk/business/careers-and-training/amazon-bans-ai-tools-during-job-interviews)
- [Press, Snippet] **A dissenting former employee.** Nick Dimitrov, described as a former Amazon Bar Raiser and speaking only for himself, told GeekWire (2025): "In technical/coding tests, candidates would be foolish not to use AI help". GeekWire added that some Amazon teams "increasingly devise their Online Assessment questions knowing that people use AI". [GeekWire](https://www.geekwire.com/2025/is-it-cheating-ai-use-during-job-interviews-sparks-debate-over-whether-to-restrict-emerging-tools/)

**Consequences in practice: press and candidate reports**
- [Press] **The Interview Coder case** (coding internship, 2025). NBC reports that Columbia student Roy Lee recorded himself using his AI tool in an Amazon internship interview. Lee says he received an offer and "rejected it himself". [NBC News](https://www.nbcnews.com/tech/tech-news/columbia-university-student-trolls-big-tech-ai-tool-job-applications-rcna198454)
- [Press, Snippet] **A conflicting account of the same case.** Gizmodo (2025) reports that the complaint Columbia sent Lee said "Amazon would be rescinding its offer" and was upset a student had "cheated" on a technical interview. Wikipedia, citing BI, also says the offer was rescinded. [Gizmodo](https://gizmodo.com/a-student-used-ai-to-beat-amazons-brutal-technical-interview-he-got-an-offer-and-someone-tattled-to-his-university-2000571562); [Wikipedia](https://en.wikipedia.org/wiki/Roy_Lee_(entrepreneur))
- [Candidate] **Blind, 2025-04-01.** The poster is tagged Amazon and unverified. Under the title "PSA don't cheat on your Amazon interviews", they claim interviewers are "adding record number of folks to permanent black lists". This is the only report of a lasting ban that I found, and it is uncorroborated. [Blind](https://www.teamblind.com/post/psa-dont-cheat-on-your-amazon-interviews-u5iqbvoq)
- [Vendor] **HirePro (customer service, India).** Candidates must not take "external help throughout the test". If noise is audible, the "system might prevent you from receiving a score". [HirePro](https://amzcsza.hirepro.in/)

### Inferences
- The general rule ("solely by the applicant") covers AI tools without naming them, because it bars any non-applicant input. The spokesperson's March 2025 words extend the AI rule from interviews (the BI guidelines) to "the interview or assessment process".
- The BI guideline is about live interviews ("during your interview unless explicitly permitted"). The "unless explicitly permitted" clause leaves room for sanctioned AI, which Amazon later built into coding assessments (section 5).
- Expect an acknowledgment screen or checkbox. The spokesperson's "must also acknowledge … when applicable" implies one, but its wording and where it appears are not public.

### Gaps
- I could not see the exact text of any on-screen attestation or honor statement for Amazon assessments.
- BI's original article could not be read directly. Its guideline quotes come via ITPro and Fortune, which agree with each other. Some details (the "achieve efficiencies" clause, the instruction to share rules with candidates, the internal debate) are snippet-only.
- I found no Amazon statement on withdrawing offers, banning reapplication, or flagging candidates for AI use. I also found no published reapplication policy linked to assessment misconduct.
- No Amazon page addresses AI tools for work simulations or work-style surveys specifically.

## 3. Proctoring, monitoring and identity checks, and which platforms deliver the assessments

### Takeaway
For US non-coding assessments, Amazon's pages mention no webcam, ID check, screen recording or lockdown browser, so the published environment rules for non-coding work samples are only these:
- a quiet place
- a computer with an internet connection
- the "solely by the applicant" rule

Amazon's coding assessment pages are explicit by contrast. "Browser usage is logged", print-screen ends the session, and a webcam photo is taken at the start of a debugging test.

Platforms Amazon names:
- HackerRank for software-engineer coding tests.
- HireVue for "select roles in Europe, the Middle East, and Africa".
- The Workstyle Assessment, which it calls "Amazon-custom".

Amazon names no vendor for work simulations or support-role technical tests. Outside the US, Amazon customer-service hiring uses HirePro with webcam proctoring and a lockdown browser.

Amazon's candidate privacy notice (updated 2026-10-29) lists candidates' "facial scans and geometry … for identity verification". It does not say at which hiring step this is used.

### Cited Findings

**Amazon's own statements**
- [Amazon] **Vendors named in the Assessment FAQ:**
  - "The HackerRank Assessment is an online coding assessment you may be asked to complete if you're applying for a software development engineer (SDE) role."
  - HireVue questions are "Applicable only for select roles in Europe, the Middle East, and Africa". In a HireVue interview, "you won't be able to review your questions once completed."
  - "The Workstyle Assessment is an Amazon-custom assessment derived from our Leadership Principles."

  Source: [atoz.amazon assessment FAQ](https://atoz.amazon/en-us/faq/assessment)
- [Amazon] **Monitoring on a coding test:**
  - "Browser usage is logged."
  - "Don't use the print screen functionality, as your session will be terminated and you'll be locked out."
  - "A webcam is required at the start of the code debugging test. You'll use the webcam to take a picture of yourself during the session."
  - "Parts of the OA will require you to use a webcam."

  Source: [atoz.amazon Applied Science OA](https://atoz.amazon/en-us/jobs/hiring-process/online-assessment/university/applied-science)
- [Amazon] **No monitoring language for non-coding tests.** The general assessments page lists requirements as internet, "a computer with a reliable connection and access to email", and "You'll be notified of any additional technical requirements in advance". It does not mention proctoring, webcams or ID. The FMA page likewise mentions none. [atoz.amazon assessments](https://atoz.amazon/en-us/jobs/hiring-process/assessments); [atoz.amazon FMA](https://atoz.amazon/en-us/jobs/hiring-process/online-assessment/university/field-manager)
- [Amazon] **Privacy notice.** "Amazon Global A to Z Privacy Notice", "Last Updated: October 29, 2026". It covers "job candidates". The data it lists includes:
  - "assessment/screening results and responses"
  - "Biometric data (such as facial scans and geometry of candidates for identity verification, security screening, and related purposes)"
  - "Information for fraud prevention"

  Source: [atoz.amazon privacy notice](https://atoz.amazon/en-us/privacy)
- [Amazon] **Global Candidate AI Tools in Recruitment Notice.** It is undated and linked from the privacy notice.
  - "Some AI Tools may evaluate candidates' answers to job-related questions, work simulations, assessments, or structured interviews. They may transcribe audio responses and score candidate responses against job-related skills or language requirements, producing scores, skills reports, or proficiency results. People at Amazon may use these outputs to help decide whether candidates advance."
  - The information used "may include identity information, qualifications, application answers, assessment responses, and performance data."

  Source: [atoz.amazon legal notices](https://atoz.amazon/en-us/legal-disclosures-and-notices)
- [Amazon] **Who builds the assessments.** A live posting (Applied Scientist, ITA-Global Hiring Science, job 10593710, posted 2026-10-30, Vancouver) says "Global Hiring Science owns and develops products and services using Artificial Intelligence and Machine Learning (ML) that enhance recruitment". The role will "develop fair and accurate machine learning models for hiring". [amazon.jobs 10593710](https://www.amazon.jobs/en/jobs/10593710)
- [Amazon, Snippet] **The assessment portfolio team.** An aggregator copy of a "Manager, Assessment Operations, Global Hiring Science" posting describes a team that builds, tests and launches Amazon's online assessment portfolio. It is undated and was seen only in a summary. [Ellis/aggregator](https://h1bjobs.ellis.com/companies/amazon-3-60ad394d-c673-4474-9694-344b0cae748f/jobs/45138131-manager-assessment-operations-global-hiring-science)

**Vendor pages**
- [Vendor] **HirePro, Amazon customer service (India content), undated.**
  - "Webcam is mandatory"
  - "To take an online proctored test, you must have the following"
  - "Please make sure you are always visible in the camera throughout the test"
  - The Safe Exam Browser (a lockdown browser) is required for some tests.
  - "DO NOT click on 'Stop Proctoring'"

  This is not US hiring. [HirePro](https://amzcsza.hirepro.in/)

**Press reports**
- [Press, Snippet] **Older proctoring coverage (pre-2024).** In December 2016, Quartz and Business Insider covered third-party proctoring software used for an Amazon online exam. One headline: "Amazon's online job exam takes control of your laptop and tracks things like mouth movement". The fetch was refused, so the role and vendor are unverified, and the coverage is about ten years old. [Quartz](https://qz.com/859486/the-ridiculously-invasive-virtual-interview-process-applicants-are-subjected-to-at-amazon); [BI India](https://www.businessinsider.in/amazons-online-job-exam-takes-control-of-your-laptop-and-tracks-things-like-mouth-movement/articleshow/55902616.cms)

**Candidate anecdotes.** All of these concern coding tests or other roles. None is about a US support or work-simulation assessment.
- [Candidate, Snippet] r/leetcode, 2025-04-22, SDE online assessment. Commenters reported that no live webcam watching occurs, but candidates "need to show your ID and take a picture". They also said activity is recorded "if the browser tab loses focus". [Reddit mirror](https://axebps-redlib.hf.space/r/leetcode/comments/1k582b4/is_amazons_online_assessment_proctored_for_sde)
- [Candidate, Snippet] LeetCode Discuss, an Amazon internship OA in India, date unclear. The title calls it "Camera Proctored", and the poster says "audio & video was getting proctored". [LeetCode](https://leetcode.com/discuss/post/8590761/recent-amazon-internship-oa-camera-proct-pwbd/)
- [Candidate] Blind, 2022 and 2024. These are the support and product reports in section 1. They mention no webcam, ID check or monitoring. [Blind 2022](https://www.teamblind.com/post/received-an-assessment-for-aws-cloud-support-engineer-developer-and-mobile-services-7kqwmsbs); [Blind 2024](https://www.teamblind.com/post/Amazon-Assessment-Tips-AoLJc3AG)

### Inferences
- **US non-coding assessments look unproctored in the live sense.** No webcam or ID step is described. Integrity rests on four things:
  1. the stated rule and an acknowledgment where used
  2. timers that do not pause, and deadlines
  3. scoring and analysis of responses, including by AI tools (Amazon does not say these tools detect misconduct)
  4. re-examination in the interview stages (section 4)
- **Webcam and browser logging are documented for coding tests.** If a support-role technical module ran on the same delivery system as coding tests, similar logging could apply, but no source says so.
- **Facial-scan identity verification** is the one Amazon-stated measure that could guard against someone else taking the test. Where Amazon uses it (assessment, interview or onboarding) is not stated.

### Gaps
- Which platform delivers the AWS support Technical Competency Test and Work Simulation (Amazon's own system or a vendor) is not stated anywhere public.
- I found no reliable 2024-2026 candidate report on whether US work simulations or support technical tests use a webcam, ID photo, tab tracking or a lockdown browser.
- It is not stated whether facial-scan identity verification applies to online assessments.
- The r/leetcode mirror did not load, so those comments are snippet-only.

## 4. How later stages check what the assessment measured, and reports of disqualification or re-testing for AI use

### Takeaway
Amazon describes the later stages as follows:
- **Phone screens and loops:** behavioral questions built on its Leadership Principles, with two to seven interviewers in the loop, possibly including a Bar Raiser.
- **Exercises in the interview process:** some teams add role-specific exercises or online assessments, and the written exercise "may or may not" be questioned in interviews.
- **Records:** interviews are increasingly transcribed by AI, with consent. Transcripts are visible to the loop interviewers, the Bar Raiser and the hiring manager.

The BI-reported guidance gave interviewers red flags for AI use. Amazon describes no formal step that re-tests an assessment score. I found no report of a candidate being re-tested for suspected AI use. The reports of consequences are:
- the Interview Coder offer dispute (coding, 2025)
- an unverified Blind claim of "permanent black lists"

### Cited Findings

**Amazon's own statements**
- [Amazon] **Phone screens:**
  - "Our interviews are rooted in behavioral-based questions" using Leadership Principles.
  - "Some teams incorporate role-specific exercises or online assessments into the interview process. If the role you're interviewing for includes one of these, your recruiter will let you know in advance."
  - Meetings are held on "Zoom or Amazon Chime".

  Source: [atoz.amazon phone screening](https://atoz.amazon/en-us/jobs/hiring-process/phone-screening)
- [Amazon] **Interview loop:**
  - "All candidates are evaluated through the lens of these principles."
  - "You'll likely meet with two to seven people—this may include managers, teammates, stakeholders, and a Bar Raiser (someone from another team focused on hiring quality)."
  - "You'll spend around 45 minutes to an hour with each interviewer."
  - "Some roles include a short assessment or job-related exercise as part of the process."
  - "don't be distracted if you see them typing—they're taking detailed notes to share with the rest of the team."

  Source: [atoz.amazon interview loop](https://atoz.amazon/en-us/jobs/hiring-process/interview-loop)
- [Amazon] **Photo ID in person:** "If your interview is in person, plan to arrive 15 minutes early. Bring a government-issued photo ID, such as a driver's license or passport." [atoz.amazon interview loop](https://atoz.amazon/en-us/jobs/hiring-process/interview-loop)
- [Amazon] **Transcription.** Both pages say "we use interview transcription technology that captures complete interview records". The note reads: "Interview transcription is only available for some Zoom-enabled interviews and will only be activated if you have consented to Amazon's AI preferences." [atoz.amazon phone screening](https://atoz.amazon/en-us/jobs/hiring-process/phone-screening)
- [Amazon] **Interview-process FAQ:**
  - "Interview transcription uses AI technology to automatically record and transcribe your interview conversations."
  - "Interview transcription is voluntary, and your choice won't affect how your application is evaluated."
  - "Only the interviewers who participated in your interview loop, the Bar Raiser, and the hiring manager can view your transcript."
  - "Your recruiter or scheduler will provide instructions regarding video use … These instructions may vary depending on the role and interview stage."
  - Screen sharing is allowed after telling the interviewer, and it "has to be relevant to the interview question".

  Source: [atoz.amazon interview-process FAQ](https://atoz.amazon/en-us/faq/interview-process)
- [Amazon] **Written work is followed up:** "You may or may not be asked questions about your written exercise during your interviews." [atoz.amazon assessment FAQ](https://atoz.amazon/en-us/faq/assessment)
- [Amazon] **Depth probing** (SDE II page): "Prepare to go deep into the details about your previous work." [atoz.amazon SDE II](https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/software-development-engineer-ii)
- [Amazon] **Human decision and appeal.** "Many ADMT uses support a decision that a person makes. For example, a recruiter reviews a tool's output along with other information before deciding whether to move a candidate forward." Candidates may have rights to ask "a person to review or appeal certain decisions made using ADMT", depending on location. [atoz.amazon legal notices](https://atoz.amazon/en-us/legal-disclosures-and-notices)

**Press reports**
- [Press] **Red flags for interviewers**, from BI-reported guidance via ITPro, 2025-03-14:
  - "candidates typing when being asked questions"
  - "candidates appearing to read rather than respond naturally"
  - "candidates eyes wandering"

  Source: [ITPro](https://www.itpro.com/business/careers-and-training/amazon-bans-ai-tools-during-job-interviews)
- [Press] **A recruiter's tactic.** An unnamed tech recruiter, not necessarily at Amazon, told BI that follow-up questions "the chatbots might have trouble managing" help. [AOL/BI](https://www.aol.com/big-tech-wants-everyone-ai-121745541.html)
- [Press] **The Interview Coder case** (2025, coding internship). The offer outcome is disputed: Lee says he declined (NBC), while the Columbia complaint reportedly said Amazon would rescind (Gizmodo, snippet). Details in section 2. [NBC News](https://www.nbcnews.com/tech/tech-news/columbia-university-student-trolls-big-tech-ai-tool-job-applications-rcna198454)

**Candidate anecdotes**
- [Candidate] **Blind, 2025-04-01**, poster tagged Amazon. Claimed signs of AI use: "we can see your eyes reading back and forth", "those 20 second pauses between answers aren't you thinking of an answer", and answers "way over for L4 and L5". Claimed consequence: "permanent black lists". This is unverified. [Blind](https://www.teamblind.com/post/psa-dont-cheat-on-your-amazon-interviews-u5iqbvoq)

### Inferences
- The loop re-checks the competencies a work simulation samples, such as handling a customer, prioritizing and judgment. It does this by asking for real past examples and probing for detail, and it keeps complete transcripts that the Bar Raiser can read. A score inflated by outside help would face behavioral and technical probing that is hard to fake live.
- Amazon presents transcription as a note-taking aid, not as a cheating control. Its use as an audit trail is an inference.
- The red flags (reading, pauses, eye movement) are about live interviews. Nothing describes how an unsupervised work simulation would be checked except through these later conversations.

### Gaps
- I found no report, official or anecdotal, of a non-coding Amazon assessment being re-taken, invalidated or investigated for AI use.
- No Amazon source describes how assessment results are compared with interview performance, for example a score review by the Bar Raiser.
- There is no public detail on what happens after a red flag: an immediate end to the interview, a recruiter decision, or a record on the candidate profile.

## 5. Changes from 2024 to 2026 linked to generative AI

### Takeaway
The documented changes form a timeline:
- **February 2025:** Business Insider reported internal recruiter guidelines banning unsanctioned generative AI in interviews, with possible disqualification.
- **March 2025:** an Amazon spokesperson stated that candidates must acknowledge they won't use unauthorized tools during "the interview or assessment process".
- **January 2026:** Amazon said it had "reimagined" software-engineer coding assessments around a built-in "interactive AI assistant". It also announced a pilot of AI interview recording and transcription.
- **By December 2026:** consent-based AI transcription appears on Amazon's phone-screen and loop pages. A candidate AI Tools notice and an updated privacy notice (2026-10-29) are posted.
- **Amazon's job postings now ask for AI skills.** The live Support Engineer II posting lists "Experience building with AI and AI agents in daily engineering work" as a basic qualification.

I found no evidence of AI-driven changes to non-coding work simulations or work-style surveys. I also found no evidence of an Amazon-wide return to in-person interviews; one anonymous Amazon-tagged comment claims one org did this for technical roles.

### Cited Findings

**Amazon's own statements**
- [Amazon] **The January 2026 article.** "How 3 AI innovations are creating a better experience for candidates in Amazon's hiring process", 2026-01-22, by Ashish Parulekar, Director of Talent Acquisition Science.
  - Coding assessment: SDE candidates "work with an interactive AI assistant on a real coding platform", reflecting how "Our SDEs use Gen AI tools like Amazon Q, Cline, and Kiro."
  - Recording pilot: "a new pilot that integrates recording and transcription capabilities". Also: "We require explicit consent from candidates before any interview recording begins."
  - Transparency: "We maintain transparency with candidates around when and how AI is used in the hiring process."
  - Amazon's own figures: 83% of candidates reported "more engaging conversations" with transcription; "87% of candidates" said the coding questions "effectively relate to the role"; AI job matching made candidates "24% more likely to receive a positive outcome".
  - It states no rule on candidates' own outside AI use.

  Source: [aboutamazon.com](https://www.aboutamazon.com/news/workplace/artificial-intelligence-resume-jobs-hiring-amazon)
- [Amazon] **Transcription is live on Amazon's candidate pages**, with consent through "AI preferences". [atoz.amazon interview loop](https://atoz.amazon/en-us/jobs/hiring-process/interview-loop); [atoz.amazon interview-process FAQ](https://atoz.amazon/en-us/faq/interview-process)
- [Amazon] **The AI Tools notice** discloses AI scoring of "work simulations, assessments, or structured interviews". It adds: "We ask for candidates' consent to use AI Tools to process their personal information for non-assessment purposes such as job recommendations". In other words, the consent requirement applies to non-assessment uses, and assessment scoring is not described as consent-based. [atoz.amazon legal notices](https://atoz.amazon/en-us/legal-disclosures-and-notices)
- [Amazon] **The privacy notice** (last updated 2026-10-29) lists candidate facial scans "for identity verification" and points candidates to the AI Tools notice. [atoz.amazon privacy notice](https://atoz.amazon/en-us/privacy)
- [Amazon] **The Support Engineer II posting** (job 10624392, live on 2026-12-15) has a basic qualification: "Experience building with AI and AI agents in daily engineering work". [amazon.jobs 10624392](https://www.amazon.jobs/en/jobs/10624392)
- [Amazon] **The code debugging test.** The Applied Science page's "code debugging test" with a webcam photo matches candidate reports of a newer debugging-style coding task. This connection is my inference. [atoz.amazon Applied Science OA](https://atoz.amazon/en-us/jobs/hiring-process/online-assessment/university/applied-science)

**Press reports**
- [Press] **February to June 2025:** the BI guideline reports (ITPro, Fortune, the BI newsletter) in section 2. [ITPro](https://www.itpro.com/business/careers-and-training/amazon-bans-ai-tools-during-job-interviews)
- [Press] **BI framed the contradiction:** "this is the same Amazon pouring billions of dollars into AI development" and "The same Amazon encouraging employees to use its AI chatbot at work." (2025-02-28) [AOL/BI](https://www.aol.com/big-tech-wants-everyone-ai-121745541.html)
- [Press, Snippet] **In-person interviews elsewhere.** Axios (2025-08-12) reported companies returning to in-person interviews to counter AI cheating. The search summaries name Google, Cisco and McKinsey, not Amazon. [Axios](https://www.axios.com/2025/08/12/in-person-job-interview-artificial-intelligence)

**Candidate and vendor reports**
- [Candidate] **Blind, 2025-04-01**, a reply tagged Amazon: "Our org is back to in person interviews for technical roles for that reason too." This is a single anonymous claim. [Blind](https://www.teamblind.com/post/psa-dont-cheat-on-your-amazon-interviews-u5iqbvoq)
- [Candidate/Vendor, Snippet] **The AI-assisted coding task, 2026.** Prep sites and forum posts describe an "AI-assisted" repository or debugging task with a built-in assistant, sometimes replacing a second algorithm question. They say outside AI is still not allowed. These are low-reliability sources. [algo.monster](https://algo.monster/ai-coding-interview/amazon); [1point3acres](https://www.1point3acres.com/interview/post/8279707)

### Inferences
- **Amazon's direction splits by setting:**
  - It allows AI only inside its own tools: the coding-test assistant, and its own AI scoring and transcription.
  - It forbids outside AI in interviews and assessments unless "explicitly permitted".

  For a non-coding support assessment, nothing indicates AI is permitted, so the "solely by the applicant" rule governs.
- **The shift toward transcripts and identity verification** strengthens checking after the fact (records, identity) rather than live monitoring of non-coding tests. That is consistent with resumable, unproctored modules.

### Gaps
- No public Amazon statement, from 2024 to 2026, describes changes to work simulations or work-style surveys because of generative AI.
- I found no credible report of an Amazon-wide policy requiring in-person interviews. The only claim is one anonymous Blind comment.
- The launch date and scope (roles and regions) of the AI-assisted coding assessment are not given in Amazon's article.
- It is unknown whether the "acknowledge" step reported in 2025 now appears on support-role assessment screens.

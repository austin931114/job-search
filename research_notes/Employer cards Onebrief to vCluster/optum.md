# Optum (UnitedHealth Group), Associate AI/ML Engineer (tracker #47): research notes for the interview card

Researched 2026-12-23 for the card `career-data/interview-prep/optum-associate-ai-ml-engineer.md`. Inputs read: evaluation report `career-data/reports/047-optum-2026-12-18.md`, JD file `career-data/jds/047-2026-12-18_optum_associate-ai-ml-engineer.md`, tracker row 47 (status Applied 2026-12-18, batch 2), site file `site/data/guide/ai-rounds.js`, and the repo note `research_notes/Data and AI interview verification/coverage-ai-eng.md`.

- Posting: UnitedHealth Group requisition 2394474, careers site job 104401357872, team "Optum Health Financial Tech", location tag Eden Prairie, MN, "telecommute from anywhere within the U.S.", $77,000 to $137,600 (as of 2026-12-18; [posting](https://careers.unitedhealthgroup.com/job/eden-prairie/associate-ai-ml-engineer/34088/104401357872), JD file above).
- Posting status: the repo's 2026-12-23 AI engineer note says the posting was "closed by 2026-12-23" (as of 2026-12-23; `research_notes/Data and AI interview verification/coverage-ai-eng.md`). I could not recheck it: fetches to unitedhealthgroup.com were rate-limited. Rechecked on 2026-12-23 in the review: the posting URL returns HTTP 404 and UHG's careers search for "2394474" shows 0 results; report 047 saw it live with Apply buttons on 2026-12-18, so it closed between those dates (the exact date is not shown). No repost was found; a similar open US remote job is Associate Software Engineer, requisition 2397898 (posted 2026-11-06, $60,200 to $107,400, LangGraph, RAG and evals in Python; [posting](https://careers.unitedhealthgroup.com/job/minneapolis/associate-software-engineer/34088/102958121536)). A closed posting usually means the applicant pool is being reviewed, not that the application failed (inference).
- Legitimacy: High Confidence (report 047, section G).

## 1. Interview steps in order, number of rounds, time to offer

### Takeaway
UnitedHealth Group prints five steps: application, an online assessment for some positions, recruiter review, then phone, video or in-person interviews (live, or recorded one-way on HireVue), then the offer and onboarding. Candidate reports for AI/ML engineer titles (almost all from India) describe 2 to about 5 rounds: basic coding, ML and LLM concepts, an AI system design talk, and a manager or HR round. No US report for this exact title was found, and no source gives a time to offer.

### Cited Findings
- Step 1, Application: review the qualifications, tailor the resume, submit online (as of 2026-12-23; [UHG hiring process](https://www.unitedhealthgroup.com/careers/en/hiring-process.html)).
- Step 2, "Assessment (if applicable): Some positions require an online assessment to evaluate skills and competencies." The page puts this step before the recruiter review (as of 2026-12-23; [UHG hiring process](https://www.unitedhealthgroup.com/careers/en/hiring-process.html)).
- Step 3, Application review: recruiters check the qualifications; "This process can take several days or weeks depending on applicant volume." (as of 2026-12-23; [UHG hiring process](https://www.unitedhealthgroup.com/careers/en/hiring-process.html)).
- Step 4, Interview: "If selected, a recruiter may schedule a phone, video or in-person interview." Interview types listed: in person, "Virtual live: A real-time conversation over video", and "Digital recorded: Record your answers to preset questions, which are then reviewed by a human." (as of 2026-12-23; [UHG hiring process](https://www.unitedhealthgroup.com/careers/en/hiring-process.html)).
- Step 5, Hiring decision and onboarding: "If you receive an offer, your recruiter will guide you through the onboarding process." (as of 2026-12-23; [UHG hiring process](https://www.unitedhealthgroup.com/careers/en/hiring-process.html)).
- Drug test: "Candidates are required to pass a drug test before beginning employment." (as of 2026-12-23; [UHG hiring process](https://www.unitedhealthgroup.com/careers/en/hiring-process.html); also in the JD).
- Recorded interviews run on HireVue: UHG's video interview advice page says HireVue is "the only authorized online interviewing tool used by UnitedHealth Group"; most answers can be re-recorded up to three times; each answer has 3 minutes; a warm-up practice question is not recorded and is not sent to recruiters; recordings can be shared with several people at UHG. Another UHG page still points to Modern Hire's support page, so vendor naming is out of date in places (as of 2026-12-23; [UHG digital video interviewing](https://unitedhealthgroup.com/careers/en/hiring-process/advice/digital-video-interviewing.html), read only through a search summary because the page fetch was rate-limited). Re-read in the 2026-12-23 review: that link now opens UHG's "Interview tips" page, which gives up to 3 minutes per answer, up to 3 takes in most cases and a practice question, and does not name HireVue; the HireVue quote rests on the search summary of an earlier version only. A 2022 US review that names HireVue ([RVW71780700](https://www.glassdoor.com/Interview/Optum-Interview-E2409113-RVW71780700.htm)) is not re-read: blocked, since Glassdoor pages may not be fetched.
- UHG's recruiter advice page: digital video interviews can be done "anytime, anywhere"; every candidate answers the same questions; the video can be shared with multiple teams; other formats are a recruiter phone screening, a phone interview and a virtual video interview with the hiring team; prepare "prior work examples" for each responsibility and qualification in the JD; research the business line or team (undated page with a 2026 footer, read 2026-12-23; [UHG blog, preparing for the hiring process](https://www.unitedhealthgroup.com/careers/en/job-seeker-resources/blog/preparing-for-the-hiring-process-at-uhg.html)).
- Pune, July 2026, Associate AI/ML Engineer: two rounds, a virtual coding round with basic questions and discussion, then a design question about a system that ingests a company's internal documents; no offer; the candidate felt agentic AI experience was expected [candidate reports only] (as of 2026-07; [Jointaro](https://www.jointaro.com/interviews/companies/optum/experiences/associate-aiml-engineer-pune-maharashtra-july-1-2026-no-offer-negative-f037b5d2/), seen through a search summary; the page returned HTTP 429).
- A prep site's guide to Optum ML Engineer interviews (a nearby title) describes about 5 rounds and says interviewers often ask for a walk-through of a recent AI/ML project: the problem, the implementation and the impact [candidate reports only; secondary] (as of 2026-12-23; [Interview Query, Optum ML engineer](https://www.interviewquery.com/guides/optum-ml-engineer), seen through a search summary; the page returned HTTP 429).

### Inferences
- For this US remote seat, the likely order is: maybe an online assessment, maybe a HireVue recorded screen, a recruiter call, one or two technical interviews (Python and SQL coding at a basic level, ML and LLM concepts, a RAG or agent design talk), and a hiring manager interview on behavior and fit. About 3 to 5 contacts.
- Time to offer is unknown. Plan for "several days or weeks" just for the review step, as UHG says.

### Gaps
- No 2025 or 2026 US report for "Associate AI/ML Engineer" at Optum.
- Whether requisition 2394474 uses an online assessment, and which platform, is not published.
- No total time from application to offer.

## 2. What each round tests, from candidate reports (counted)

### Takeaway
Reports point to easy or basic coding (a stack problem, pandas, SQL), ML and deep learning concepts with some probability, LLM fine-tuning terms (LoRA, QLoRA, transformer internals), and a system design talk about an agent or a document ingestion system. Older UHG reports show HackerRank tests with coding, SQL and multiple choice. Senior UHG reports show Spring Boot and front-end questions, which matter because this JD requires Java, Spring Boot and React or Angular.

### Cited Findings
- Bengaluru, May 2025, AI/ML engineer (via a staffing agency, 6+ years): a probability question built on the binomial theorem; tagged "easy interview" but called a poor process; no offer [candidate reports only] (as of 2025-05; Glassdoor Optum interview reviews such as [RVW96975056](https://www.glassdoor.co.in/Interview/Optum-Interview-E2409113-RVW96975056.htm), seen only as search snippets; Glassdoor returns HTTP 403 to automated reading, so statements are not matched to review IDs with certainty).
- Bengaluru, dated May 2025 in the repo note: case studies, machine learning and deep learning concepts, Python coding and SQL coding [candidate reports only] (as of 2025-05; [Glassdoor Optum reviews](https://www.glassdoor.sg/Interview/Optum-Interview-E2409113-RVW104137733.htm), search snippets; `research_notes/Data and AI interview verification/coverage-ai-eng.md`).
- Bengaluru, undated: a Python and pandas coding round, then system design [candidate reports only] ([Glassdoor Optum reviews](https://www.glassdoor.ca/Interview/Optum-Interview-E2409113-RVW92545569.htm), search snippets).
- Undated: easy stack-based coding, then a system design question for an agentic application [candidate reports only] ([Glassdoor Optum reviews](https://www.glassdoor.co.uk/Interview/Optum-Interview-E2409113-RVW97407563.htm), search snippets).
- Undated: a live coding round, then questions on LLMs, LoRA, GRPO, QLoRA and transformer architecture. GRPO is a recent fine-tuning method, so this report is probably from 2025 or 2026 (inference) [candidate reports only] ([Glassdoor Optum reviews](https://www.glassdoor.co.in/Interview/Optum-Interview-E2409113-RVW102158211.htm), search snippets).
- UnitedHealth Group, 2019, associate role, Coimbatore: a HackerRank online round with coding problems, SQL queries and multiple choice on basic C. Older source; the platform may have changed [candidate reports only] (as of 2019; [Glassdoor UHG reviews](https://www.glassdoor.co.in/Interview/UnitedHealth-Group-Interview-E1991-RVW24908692.htm), search snippets).
- UnitedHealth Group, 2020, associate level: a coding assessment with 6 questions and 170 minutes allowed; the candidate finished in about 50 minutes and found it easy. Older source [candidate reports only] (as of 2020; [Glassdoor UHG reviews](https://www.glassdoor.com/Interview/UnitedHealth-Group-Interview-E1991-RVW14690211.htm), search snippets).
- UnitedHealth Group, senior candidates, undated: a technical round on Spring Boot, Spring AOP, OWASP vulnerabilities, databases and Angular; another senior candidate had a React UI coding exercise [candidate reports only] ([Glassdoor UHG reviews](https://www.glassdoor.co.in/Interview/UnitedHealth-Group-Interview-E1991-RVW19415436.htm), search snippets).
- UnitedHealth Group, senior, December 2025: the candidate received a take-home assignment and then heard nothing back [candidate reports only] (as of 2025-12; [Glassdoor UHG reviews](https://www.glassdoor.co.in/Interview/UnitedHealth-Group-Interview-E1991-RVW22361118.htm), search snippets).
- HireVue step: some Glassdoor reviewers describe it as a quick screen before a live behavioral interview with a manager; one reviewer declined the one-way format as impersonal [candidate reports only] (undated; [Glassdoor UHG reviews](https://www.glassdoor.com.au/Interview/UnitedHealth-Group-Interview-E1991-RVW63943387.htm), search snippets).
- Other 2026 UHG requisitions under the same "Associate AI/ML Engineer" title ask for Java, JUnit and MongoDB, or "basic software engineering concepts, data structures, and algorithms" (as of 2026-12-23; `research_notes/Data and AI interview verification/coverage-ai-eng.md`).
- Glassdoor rates the Optum Data Scientist interview 2.9 of 5 for difficulty, with 46% positive experiences against a company average of 68.3% (as of 2026-12-23; Glassdoor Optum Data Scientist page, search summary only).

### Inferences
- The coding bar reported for associate AI/ML seats is easy to basic, not LeetCode hard. A timed online test is possible because UHG prints one "for some positions" and older UHG reports show HackerRank.
- The ML depth varies by interviewer: probability, deep learning, and fine-tuning methods all appear. Expect follow-ups into how LoRA or QLoRA work if fine-tuning is on the resume.
- Java and Spring Boot questions are plausible because the JD requires 2+ years, and senior UHG loops asked Spring questions.

### Gaps
- No report states a follow-up chain beyond the topic list.
- No 2025 or 2026 report names the online test platform for UHG technology roles.

## 3. Reported questions and follow-up depth

### Takeaway
The reports list topics, not the follow-up chains. The deepest chain reported goes from live coding into LLM fine-tuning internals (LoRA, QLoRA, GRPO, transformers). Everything else is one level deep in the reports. 1point3acres (一亩三分地) was not searched: the run's shared web search budget ran out before the Mandarin-source rule arrived.

### Cited Findings
- Project walk-through: the problem, how you built it, and the impact [candidate reports only; prep site summary] (as of 2026-12-23; [Interview Query](https://www.interviewquery.com/guides/optum-ml-engineer)). Follow-up depth: not reported.
- Design a system that ingests a company's internal documents (Pune, July 2026) [candidate reports only] ([Jointaro](https://www.jointaro.com/interviews/companies/optum/experiences/associate-aiml-engineer-pune-maharashtra-july-1-2026-no-offer-negative-f037b5d2/)). Follow-up depth: not reported.
- Design an agentic application, after an easy stack-based coding problem (undated) [candidate reports only] ([Glassdoor](https://www.glassdoor.co.uk/Interview/Optum-Interview-E2409113-RVW97407563.htm)). Follow-up depth: not reported.
- Live coding, then LLMs, LoRA, GRPO, QLoRA and transformer architecture (undated): the one report where the interview moved from code into model internals [candidate reports only] ([Glassdoor](https://www.glassdoor.co.in/Interview/Optum-Interview-E2409113-RVW102158211.htm)).
- A probability question based on the binomial theorem (May 2025) [candidate reports only] ([Glassdoor](https://www.glassdoor.co.in/Interview/Optum-Interview-E2409113-RVW96975056.htm)).
- Case studies plus ML and deep learning concepts plus Python and SQL coding (Bengaluru, May 2025) [candidate reports only] ([Glassdoor](https://www.glassdoor.sg/Interview/Optum-Interview-E2409113-RVW104137733.htm)).
- Senior UHG (not this level): Spring Boot, Spring AOP, OWASP, databases, Angular; a React UI exercise [candidate reports only] ([Glassdoor UHG](https://www.glassdoor.co.in/Interview/UnitedHealth-Group-Interview-E1991-RVW19415436.htm)).

### Inferences
- Likely follow-ups for the document ingestion design, not reported [inferred from JD]: how documents are split and embedded, how access rules carry over so a user only sees allowed documents (PHI), how updates and deletions reach the index, and how answers are tested.
- Likely follow-ups on fine-tuning, not reported: what LoRA changes in the model, why QLoRA saves memory, and when fine-tuning beats RAG.

### Gaps
- No report from 1point3acres, Blind, Reddit or LeetCode Discuss was read for this role. One LeetCode Discuss post on an Optum data engineering interview in Mumbai ([LeetCode](https://leetcode.com/discuss/interview-experience/7426368)) was found but could not be opened (rate-limited).
- Follow-up depth: no reports either way for most rounds.

## 4. Rules on AI tool use during interviews

### Takeaway
UHG says a person, not AI, reviews recorded interviews. It prints no rule on whether candidates may use AI tools. Inside the company, AI coding is normal: more than 80% of its 22,000 engineers use AI to write code or build agents.

### Cited Findings
- "All digital interviews are reviewed by a team member and not artificial intelligence." (as of 2026-12-23; [UHG hiring process](https://www.unitedhealthgroup.com/careers/en/hiring-process.html)).
- No candidate AI-use rule was found on UHG's hiring pages (as of 2026-12-23; [UHG hiring process](https://www.unitedhealthgroup.com/careers/en/hiring-process.html); `research_notes/Data and AI interview verification/coverage-ai-eng.md`).
- UnitedHealth employs 22,000 software engineers; more than 80% use AI to write code or build new agents, executives told STAT (as of 2026-04-06; [STAT News](https://www.statnews.com/2026/04/06/unitedhealth-group-massive-artificial-intelligence-push-patient-implications/)).

### Inferences
- Ask the recruiter before any coding round whether an AI assistant is allowed. Without a yes, do not use one.

### Gaps
- No rule found for AI use during the online assessment or HireVue answers.

## 5. Values and the behavioral round

### Takeaway
UHG's mission and six values are printed on its site. The behavioral part runs through HireVue preset questions and the manager interview. Integrity and Compassion are the values most likely to come up, given the company's 2025 and 2026 scrutiny (inference).

### Cited Findings
- Mission: "To help people live healthier lives and help make the health system work better for everyone." (as of 2026-12-23; [UHG mission and values](https://www.unitedhealthgroup.com/mission)).
- Values, exact names and lines (as of 2026-12-23; [UHG mission and values](https://www.unitedhealthgroup.com/mission)):
  1. Integrity: "We do the right thing and follow through on our commitments."
  2. Compassion: "We listen, advocate and act with urgency for each other and those we serve."
  3. Inclusion: "We welcome, value, hear and respect all voices and diverse points of view."
  4. Relationships: "We work together to deepen connections and collaboration for better outcomes."
  5. Innovation: "We invent a better future by learning from the past."
  6. Performance: "We strive for high quality results in everything we do."
- An older 2019 culture statement did not list Inclusion as a separate value, so the list has changed over time (as of 2019; [UHG 2019 investor conference PDF](https://www.unitedhealthgroup.com/content/dam/UHG/PDF/investors/2019/UHG_IC2019_mission_culture.pdf), search summary only).
- The JD closes its intro with "Caring. Connecting. Growing together." (as of 2026-12-18; JD file).
- UHG recruiters advise preparing a work example for each responsibility and qualification in the JD (as of 2026-12-23; [UHG blog](https://www.unitedhealthgroup.com/careers/en/job-seeker-resources/blog/preparing-for-the-hiring-process-at-uhg.html)). The UHG pages read do not mention STAR.

### Inferences
- Prepare one short story per value. For Integrity: a time you refused to ship a number or a model you could not verify. For Compassion: a user whose problem you fixed with urgency. For Performance: a measured result.

### Gaps
- No report quotes UHG's behavioral questions for this role.

## 6. Company facts and recent news (2025 to 2026)

### Takeaway
UnitedHealth Group runs two businesses, UnitedHealthcare (insurance) and Optum (care, pharmacy, data and technology, financial services). 2025 brought a CEO change, a suspended outlook and DOJ investigations. 2026 brought 0 to 2% raises, layoffs and clinic closures, but also rising AI spending ($3.6 billion across 2026 and 2027) and better results. In December 2026 a judge dismissed the long-running DOJ civil Medicare Advantage case.

### Cited Findings
- Q3 2026 (released 2026-10-13): revenue $112.7 billion (Q3 2025: $113.2 billion); earnings from operations $6.6 billion (Q3 2025: $4.3 billion); GAAP EPS $4.56; adjusted EPS $4.69; 2026 adjusted EPS outlook raised to at least $20.50 (from $19.50 to $20.00); medical care ratio 88.4% (89.9% a year earlier) (as of 2026-10-13; [UHG Q3 2026 release on SEC](https://www.sec.gov/Archives/edgar/data/0000731766/000073176626000255/earningsrelease3q26unh.htm), [Fierce Healthcare](https://www.fiercehealthcare.com/payers/unitedhealth-group-beats-street-41b-profit-q3), read through search summaries).
- Optum in Q3 2026: revenue $66.9 billion (Q3 2025: $69.2 billion); Optum Health operating margin 3.2% (0.2% a year earlier); Optum Rx revenue $39.9 billion; Optum Insight revenue $5.5 billion, up 3% (as of 2026-10-13; [Healthcare Finance News](https://www.healthcarefinancenews.com/news/unitedhealth-targets-growth-q3-profit-rises), search summary).
- UnitedHealthcare in Q3 2026: revenue $86.3 billion; Medicare membership down about 935,000 since the end of 2025 (as of 2026-10-13; [UHG Q3 2026 release on SEC](https://www.sec.gov/Archives/edgar/data/0000731766/000073176626000255/earningsrelease3q26unh.htm), search summary).
- 2027 outlook (SEC filing 2026-12-15, investor event 2026-12-16): adjusted EPS above $23.50 and revenue above $457 billion; 2026 adjusted EPS outlook raised to about $20.75; AI spending of $3.6 billion across 2026 and 2027 (up from $3 billion disclosed earlier in 2026), with about $8 billion of returns expected through 2028, about half from productivity; no Medicare Advantage membership growth in 2027; commercial membership down about 1.2 to 1.5 million; pharmacy care delivery services realigned from 2027-01-01 (as of 2026-12-16; [Bloomberg Government](https://news.bgov.com/mergers-and-acquisitions/unitedhealths-initial-2027-profit-view-tops-estimates-by-a-hair), [Becker's Payer](https://www.beckerspayer.com/payer/unitedhealth-to-reorganize-optum-pharmacy-business-projects-no-medicare-advantage-growth-in-2027/), [Fierce Healthcare](https://www.fiercehealthcare.com/payers/unitedhealth-cfo-wayne-deveydt-says-company-targeting-2027-see-rebound-initiatives-fully-pay), [stockanalysis](https://stockanalysis.com/news/unitedhealth-2027-outlook-profit-beats-revenue-trails/); all read through search summaries, the pages were blocked or rate-limited; the summary did not say which outlet gave which AI figure).
- AI push: STAT reports "a $3 billion bet on AI"; hundreds of postings for data science and AI; uses in fraud detection, clinical documentation, claims processing and auditing, and billing code selection; the head of Optum Insight said the goal is to "speed up decision-making" and cut insurance paperwork; STAT notes patients may not know when AI shapes decisions about their care (as of 2026-04-06; [STAT News](https://www.statnews.com/2026/04/06/unitedhealth-group-massive-artificial-intelligence-push-patient-implications/), partly paywalled).
- Leadership, 2025: Andrew Witty stepped down as CEO in May 2025 and the 2025 outlook was suspended; Stephen Hemsley (CEO 2006 to 2017) returned as CEO (as of 2025-05; [Star Tribune](https://www.startribune.com/unitedhealth-group-lost-half-its-value-in-6-months-what-the-ceo-shakeup-may-mean-for-its-future/601350918), search summary). The head of Optum Rx was named Optum's chief executive on 2025-04-29, effective 2025-05-06; in late June 2025 the head of Optum Health stepped down and Optum's new chief executive also took that role (as of 2025-06; Healthcare Dive and Fierce Healthcare reports on UnitedHealth leadership changes, June 2025, search summaries; links left out because their addresses carry staff names).
- DOJ: in July 2025 UnitedHealth disclosed criminal and civil DOJ investigations of its Medicare business and said it was cooperating (as of 2025-07; [NBC News](https://www.nbcnews.com/business/business-news/unitedhealth-says-facing-doj-investigation-medicare-billing-practices-rcna220768), [PBS](https://www.pbs.org/newshour/nation/unitedhealth-says-it-is-under-a-federal-investigation-and-cooperating)). In December 2026 a federal judge in the Central District of California dismissed, with prejudice, the long-running DOJ civil case claiming at least $2.1 billion in Medicare Advantage overbilling, after a special master found the evidence insufficient (as of 2026-12-15; [Bloomberg Government](https://news.bgov.com/insurance/unitedhealth-defeats-dojs-2-1-billion-medicare-fraud-case-1), [stockanalysis](https://stockanalysis.com/news/unitedhealth-wins-dismissal-doj-medicare-fraud-case/), search summaries). No source on the status of the criminal probe was found.
- Pay and layoffs, 2026: Bloomberg reported on 2026-02-27 that 2026 raises were capped at 0% to 2% by performance and that an unspecified number of workers had been told of layoffs (as of 2026-02-27; [Becker's Payer](https://www.beckerspayer.com/workforce/unitedhealth-pay-raises-not-to-exceed-2-amid-layoffs-bloomberg), [Bloomberg Government](https://news.bgov.com/esg/unitedhealth-group-limits-employees-raises-to-2-this-year)). New Jersey WARN notices: 572 Optum roles (Optum Care 390, Optum Services 49, Optum Select Management 11), some effective 2026-02-02 (as of 2025-10; [Becker's Payer](https://www.beckerspayer.com/workforce/optum-to-lay-off-572-across-new-jersey/)). Reports also describe plans to divest or close about 550 Optum Health clinics and "planned right-sizing across the enterprise" (as of 2026-03; same search summary of Becker's and Bloomberg coverage).
- Technology hiring: a Becker's piece says Optum Insight, "still recovering from the Change Healthcare cyberattack", is rebuilding its technology footprint with thousands of new AI engineers (date not shown; [Becker's Payer](https://www.beckerspayer.com/?p=8958), search summary only).

### Inferences
- The company is cutting cost in care delivery and insurance while spending more on AI that saves labor. An AI engineering seat sits on the growing side, but expect questions about measurable productivity and safe use of PHI.

### Gaps
- Exact layoff totals for 2026 are not public in the sources read.
- No source checked on whether "Optum Health Financial Tech" was affected by 2026 cuts.

## 7. The team for this role

### Takeaway
The JD names "Optum Health Financial Tech". UHG's careers site lists that division with about 28 roles, mostly AI/ML engineering, architecture and software. Its tie to Optum Financial (payments, health savings accounts, member support) is likely but not confirmed.

### Cited Findings
- The team designs, builds and deploys "GenAI, Agentic AI, LLM, and RAG-based solutions for enterprise use cases", REST APIs and microservices, web apps in React, Angular, TypeScript or .NET on Azure, GCP or AWS; works with product owners, architects, UX designers and Quality Engineering; follows "enterprise engineering and AI governance standards"; mentors junior engineers (as of 2026-12-18; JD file).
- UHG's careers site has a division filter "Optum Health Financial Tech" with about 28 results, mostly AI/ML engineering, architecture and software roles, largely Eden Prairie, MN and often remote (as of 2026-12-23; [UHG careers, Optum Health Financial Tech](https://careers.unitedhealthgroup.com/business/custom_fields.division/optum%20health%20financial%20tech/34088/5), search summary).
- Optum Financial uses AI in member support: call center tools help most callers resolve questions quickly and flag high-risk and deepfake callers (undated; [Optum, AI-powered member support](https://business.optum.com/en/insights/ai-powered-member-support.html), search summary). A July 2026 Optum article says Optum Financial is exploring AI to connect healthcare payments and information, for example automating payment reconciliation (as of 2026-07; [Optum, healthcare payments with AI](https://business.optum.com/en/insights/advancing-future-healthcare-payments-with-ai.html), search summary).
- Optum's enterprise AI team builds models across UnitedHealthcare, Optum Financial, Optum Health, Optum Insight and Optum Rx and maintains an enterprise AI/ML development platform (June 2026 posting); a principal engineer posting (August 2026) describes the AI platform that healthcare agents run on, with secure model access for protected health information and a gateway for licensed models (as of 2026-08; [UHG posting, Principal AI/ML Engineer](https://careers.unitedhealthgroup.com/job/eden-prairie/principal-ai-ml-engineer/34088/99401201328), search summary).

### Inferences
- The person who builds features in this team probably uses that internal model gateway and approved-model list, rather than calling public APIs with PHI.

### Gaps
- Team size, manager level and the Java share of the work are not published. Report 047 lists these as recruiter questions.

## 8. Five questions to ask the interviewer

### Takeaway
Ask about the Java and Python split, the users of the team's GenAI work, PHI and model access, how quality is measured, and how the AI investment is judged.

### Cited Findings
- Basis for each question: the JD's Java and Spring Boot requirement (JD file); Optum Financial's AI work in member support and payments ([Optum](https://business.optum.com/en/insights/ai-powered-member-support.html)); the internal AI platform with secure PHI model access ([UHG posting](https://careers.unitedhealthgroup.com/job/eden-prairie/principal-ai-ml-engineer/34088/99401201328)); the JD's "AI governance standards"; the $3.6 billion AI plan with returns expected through 2028 ([Bloomberg Government](https://news.bgov.com/mergers-and-acquisitions/unitedhealths-initial-2027-profit-view-tops-estimates-by-a-hair)).

### Inferences
1. "How much of the daily work is Java and Spring Boot versus Python, and which service would I touch first?" [inferred from JD]
2. "Which Optum Financial or Optum Health products use this team's GenAI work today, and who are the users: members, call center staff, or finance operations?"
3. "How does the team reach models when the data includes PHI: is there an internal gateway and an approved-model list, and what does the AI governance review check before launch?"
4. "How do you decide that a RAG or agent feature is good enough to ship: a test set, human review, or business numbers after launch?" [inferred from JD]
5. "With the company's AI investment expected to pay back through 2028, how is this team's impact measured, in hours saved or in cost per case?"

### Gaps
- None.

## 9. Site topics to study, ordered by importance, and topics the site lacks

### Takeaway
RAG, agents, the project deep dive, ML basics and basic coding matter most. The site lacks Java and Spring Boot, React or Angular, HIPAA and PHI basics, and a HireVue practice page.

### Cited Findings
- Site subjects exist for all ids below (as of 2026-12-23; `/private/tmp/claude-501/s/277804118444/scratchpad/subject-ids.txt`, `site/data/subjects.js`).
- Site text search on 2026-12-23: "Spring Boot" 0 hits, "Angular" 0, "HireVue" 0, "PHI" 0, "protected health" 1, "HIPAA" 20 hits spread over 9 files with no subject of its own (`grep` over `site/data/`).

### Inferences
More important, in order:
1. `rag` (Assistants over documents): the JD's core; a 2026 report asked for a design that ingests internal documents.
2. `agents` (Agents that act, and their limits): the JD names agentic AI; an agentic application design was reported.
3. `project` (Walk me through your project): the project walk-through is reported, and UHG recruiters say to bring work examples.
4. `ml` (Machine learning basics): ML and deep learning concepts, probability, LoRA and QLoRA were reported.
5. `code-data` (Practical code on messy data): Python and pandas coding was reported.
6. `code-puzzle` (Algorithm puzzles and small functions): easy stack-based and basic coding was reported, and other 2026 requisitions under this title ask for data structures and algorithms. Easy level only.
7. `sql` (SQL): SQL coding was reported; the JD asks for databases.
8. `tests` (Online tests): UHG prints an online assessment for some positions and uses HireVue for recorded interviews.
9. `stories` (Stories: mistakes, conflict, bad news): six values and preset video questions.

Less important:
- `api` (REST APIs and microservices in the JD; no reports either way).
- `design-how` (system design reported in two reports).
- `aieval` (the JD's quality and AI governance duties; no reports either way).
- `design-access` (secure apps with PHI; no reports either way).
- `aicost` (the JD's performance optimization; no reports either way).
- `azure` (the JD prefers Azure; no reports either way).
- `pipeline` and `docker` (CI/CD readiness in the JD; no reports either way).
- `stream` (Kafka, required with Java in the JD; no reports either way).
- `why`, `recruiter`, `questions`, `ai-tools`.

Can skip: none. No evidence shows any round leaves out a topic that the JD names.

Not on the site yet: Java and Spring Boot basics; React or Angular basics; HIPAA and PHI rules for engineers; one-way video interview (HireVue) practice; healthcare payments and health savings account basics (Optum Financial).

### Gaps
- None beyond the missing topics.

## 10. Risks for this candidate

### Takeaway
The biggest risk is the required 2+ years of Java and Spring Boot (plus Kafka). A timed online test and a HireVue one-way video are possible. There is no citizenship or clearance wording.

### Cited Findings
- Required: "2+ years of experience in Proficiency in Java and familiarity with Spring Boot, REST APIs, and event-driven architecture such as Kafka"; report 047 rates it a critical gap (as of 2026-12-18; JD file; report 047 section B).
- No citizenship, clearance, polygraph or public trust language; a drug test is required (as of 2026-12-18; report 047 section A).
- Online assessment "for some positions" (as of 2026-12-23; [UHG hiring process](https://www.unitedhealthgroup.com/careers/en/hiring-process.html)); older UHG reports used HackerRank [candidate reports only].
- Remote under "UnitedHealth Group's Telecommuter Policy"; no travel stated (as of 2026-12-18; JD file).
- 2026 raises capped at 0% to 2% ([Becker's Payer](https://www.beckerspayer.com/workforce/unitedhealth-pay-raises-not-to-exceed-2-amid-layoffs-bloomberg)).

### Inferences
- Timed algorithm test: possible, reported as easy. Flag it: practice easy problems (stacks, hash maps, strings) in Python under a timer.
- Not a senior bar: "Associate", 2+ years.
- On-call: not stated.

### Gaps
- Whether this requisition has an online test, and on which platform.

## Coverage

- **Candidate reports counted: 14.** Glassdoor 12 (Optum and UnitedHealth Group pages, seen only as search snippets because Glassdoor returns HTTP 403: 2019 one, 2020 one, 2025 three (May, May, December), undated seven, two of them about the HireVue step); Jointaro 1 (July 2026, seen through a search summary); a prep site guide 1 (Interview Query, secondary, undated). Blind 0, Reddit 0, Indeed 0, LeetCode Discuss 0 read (one post found, rate-limited), 1point3acres 0 (not searched). **From 2025 or 2026: 4 dated** (May 2025 twice, December 2025, July 2026), and the GRPO report is probably recent.
- **Employer pages: 4** (UHG hiring process, UHG mission and values, UHG recruiter advice blog, UHG digital video interviewing page through a search summary), plus the JD and one UHG job posting.
- **News: 12 items** (STAT, UHG Q3 2026 release, Fierce Healthcare twice, Healthcare Finance News, Bloomberg Government three times, Becker's three times, Healthcare Dive, NBC, PBS, Star Tribune, stockanalysis); many read only through search summaries because the pages were paywalled, blocked or rate-limited.
- **Where intel is sparse:** no US report for this title; no time to offer; no follow-up chains; the online test platform for 2025 and 2026; the team's tie to Optum Financial.
- **Search limits in this run:** the shared web search budget (200 calls) ran out during this research, before the coordinator's rule on Mandarin sources arrived. 1point3acres ("Optum 面经", "UnitedHealth 面试") was not searched. unitedhealthgroup.com, leetcode.com, jointaro.com and interviewquery.com fetches were rate-limited or refused. A follow-up run can search 1point3acres and Blind.
- **Agreement with the study site:** `site/data/guide/ai-rounds.js` says the Optum process is "The application, a review, interviews in person, live by video, or recorded", that "Some positions have an online assessment", and that recorded interviews are reviewed by a team member, not AI. This matches UHG's page. Additions the site lacks: the page puts the assessment before the recruiter review; HireVue is the named tool with up to three re-records and 3 minutes per answer; a drug test is required. `site/data/paths.js` says classic ML is "More important for Optum": consistent with the reports (ML and deep learning concepts, probability, LoRA). No disagreement found.
- **Missing site topics:** Java and Spring Boot basics; React or Angular basics; HIPAA and PHI for engineers; HireVue one-way video practice; healthcare payments and health savings accounts.

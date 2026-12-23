# Behavioral prep coverage: the site against reported non-Amazon questions

Checked on 2026-12-23. The site and the story bank were read, not changed.

Summary. Of the 121 dated non-Amazon behavioral questions, 78 are Covered, 38 Shallow and 5 Missing when every prompt on the site counts. A program manager reader sees far less: about 26 of the 121 have no prompt on that sheet, and about 54 only a weak one. The biggest gaps, most frequent first: "why this kind of job" for someone coming from engineering, the end-to-end project walkthrough (pm-s01 asks for no lesson, stakeholders or trade-off), conflict with a coworker or team (no prompt for pm, dc-capacity or all), leading people (no Covered row anywhere), competing priorities, strengths, ethics hypotheticals and AI use (none for pm). No prompt in `behavioral.js` carries a follow-up chain, and the recorded follow-ups are what turn most dated rows Shallow. The story bank answers the problem-solving, process, AI and technical-depth types well. It answers none of the conflict, disagreement, missed date, difficult stakeholder, priorities or pressure types, and it has a mistake story only if the lost Proptimal rows came from the owner's own earlier work.

## Method

Inputs: `behavioral-questions.md` (this folder; 121 dated rows marked C, 75 unclear-date rows marked U, 2 older rows marked O, 33 probe chains), the behavioral rows of `pm-tpm-questions.md`, `controls-dc-questions.md` and `procurement-supply-ie-questions.md`, the 136 prompts in `site/data/behavioral.js`, the coaching texts in `site/data/subjects.js` (subjects `stories`, `why`, `project`, `recruiter`), `site/data/interview/support-topics-2.js` (`y-why`, `y-resume`, `y-stories`), `site/data/interview/se-topics-1.js` (`recruiter`, `manager`, `why`, `stories`), `site/data/interview/network-topics-3.js` (`stories`), `site/data/guide/pm.js` (`pm-hiring`, `pm-stakeholders`, `pm-risk` and the "Say it in 60 seconds" blocks), `site/data/guide/analyst.js` (`ana-behav`), `career-data/interview-prep/story-bank.md` (14 stories) and `research/38-program-behavioral-verification-2026-12-23.md` ("Prepare first: 6 behavioral stories").

How a prompt was scored. Section 2 of `behavioral-questions.md` tallies what interviewers asked after an answer. Four probe families recur across most chains, and each prompt in `behavioral.js` was checked for guidance (in its `tip`, `look`, `avoid` or `model`) that prepares each one:

- **Own part** (S): what exactly happened and what you did yourself (chains 2, 9, 10, 13, 20, 28).
- **Result** (R): the outcome, or a number for it (chains 5, 6, 7, 15, 23, 26).
- **Lesson** (L): what you learned, what you would do differently, or what you changed afterwards (chains 4, 5, 31, 32).
- **People** (P): how the other side saw it, stakeholders, dependencies, who was told (chains 1, 5, 14, 19).

Scores:

- **Covered**: a prompt asks this question, or one close enough that the same story answers it, and its guidance prepares at least three of the four families. Where the same candidate report recorded a follow-up for that question (a chain in section 2 of the bank), the prompt must prepare that follow-up too.
- **Shallow**: a prompt of this kind exists, but it prepares two families or fewer, or it misses the follow-up that the report recorded.
- **Missing**: no prompt asks this question or one close enough that its story would serve.

About-you questions (tell me about yourself, why us, why leaving, strengths) were scored on whether a prompt gives each part the question asks for, with one result as proof. "How do you" questions were scored on the story prompt behind them, because interviewers follow them with "give me an example" (chain 20); where a guide section gives the method, the row says so. Hypotheticals were scored on whether a prompt or guide gives a decision and the next step when it fails.

Each row names the best prompt anywhere on the site, with its roles in brackets. Prompts reach only their roles, so the type tables in section 4 also give the best prompt that a `pm` or `dc-capacity` reader sees. The choice drills (`choices`) were read but not scored; they are named where they are the only material on a question. Guide texts outside `behavioral.js` are named in the notes column when they answer a probe that the prompt leaves open, but they do not change a score.


## 1. Dated questions (C), scored

78 Covered, 38 Shallow, 5 Missing, of 121. Row numbers and question types are the bank's own. A note such as "pm-s01 is Shallow for pm" means the best prompt sits in another role, and the prompt a program manager reader sees is weaker.

| # | Question (short) | Type | Employer | Best prompt (roles) | Score | Probes the prompt leaves open, or a note |
|---|---|---|---|---|---|---|
| 1 | Tell me about a time you had to learn something new for a task or project | Learning fast, growth | Capital One | cc-05 (data-ai); p08, dcc-b08 | Covered | No pm prompt on learning fast; dcc-b08 asks for no lesson. |
| 2 | Tell us about a time you had to navigate changing requirements | Adapting to change | Capital One | sef-p04 (solutions) | Covered | pm-s10 asks about an unclear start, not a change; ana-b09 is a one-line tip. |
| 4 | Describe a time you helped a colleague who had gone off track | Teamwork and collaboration | Capital One | sup-b11 (support) | Covered | No pm or dc-capacity prompt on helping a colleague. |
| 5 | Tell me about a time you made a mistake | Mistake or failure | Capital One | pm-s09 (pm, support, devops) | Covered | No number asked for. |
| 6 | How would your supervisor rate you? | Strengths, weaknesses, self-assessment | Capital One | all-b03 (all) | Shallow | Weakness only; nothing on how a manager would rate you or on strengths. |
| 7 | What does your ideal team look like, and what kind of people do you like working with? | Teamwork and collaboration | Capital One | cc-03 (data-ai), dct-b09 (dc-tech) | Shallow | Nearest prompts are about a coworker's different style, not the team you want. |
| 8 | Would it be ethical to use AI to profile people coming into a branch? | Ethics (hypothetical) | Capital One | sup-b13 (support), nf-02 (data-ai) | Shallow | Past-behavior prompts only. Chain 29 (where is the line: known facts or a guess from looks) is not prepared. |
| 10 | Tell me about yourself | Tell me about yourself | Google | all-b02 (all) | Covered |  |
| 11 | Why do you want to be a program manager at Google? | Why this company or role | Google | all-b04 with all-b01 step 3 (all) | Shallow | Why program management gets one sentence, inside the layoff answer. |
| 14 | Tell me about a decision that did not work out. What did you learn? | Mistake or failure | Google | sup-b10 (support); pm-s09 for pm | Covered |  |
| 15 | Tell me about a time you struggled to meet a deadline | Missed deadline | Google | pm-s02 (pm, support) | Covered | No number for the slip or the new date. |
| 16 | Describe a conflict you dealt with | Conflict with a coworker | Google | sef-p01 (solutions) | Covered | Solutions only; ana-b13 (analyst) is a one-line tip; nothing for pm or all. |
| 17 | Share a time you failed to achieve your goal | Mistake or failure | Google | dcc-b02 (dc-capacity); pm-s02 for pm | Covered |  |
| 18 | Tell me about a community you care about, and how you would contribute | Values and goals | Google | cc-07 (data-ai) | Covered | No pm or all prompt. |
| 19 | How do you approach documentation? Tell me about a time you improved documentation that helped your team | A change you led, process improvement | Google | pm-s08 (pm, support, devops) | Covered | No lesson asked for. |
| 20 | Tell me about a tough decision and what you considered | Decision with incomplete data | Google | sup-b10 (support) | Covered | pm-s05 and dcc-b11 are about data changing a decision, not weighing a hard call. |
| 22 | What is the project you are most proud of? | Complex or proudest project | Google | ae-p01 (bi-ae) | Covered | pm-s01, the pm prompt, asks for no lesson and no stakeholders. |
| 23 | Why do you want to work at Google? | Why this company or role | Google | all-b04 (all) | Covered |  |
| 24 | Tell me about a time you handled a difficult stakeholder | Difficult stakeholder | Google | p05 (solutions, support) | Covered | No pm prompt on a difficult stakeholder; dcc-b14 for dc-capacity. |
| 25 | Tell me about a time you dealt with a conflict with engineers | Conflict with a coworker | Google | sef-p01 (solutions) | Covered | Conflict with engineers: no pm prompt. |
| 26 | How do you use AI in your personal life? | AI use | Google | sup-b07 (support) | Shallow | Work use only, and no lesson asked for. |
| 27 | Tell me about an end-to-end product you worked on | Complex or proudest project | Google | ae-p01 (bi-ae) | Covered | pm-s01 is Shallow for pm. |
| 28 | Have you worked on any AI agents? | AI use | Google | nf-05, nf-01 (data-ai) | Covered |  |
| 29 | A customer offers you free concert tickets as thanks. How do you respond? | Ethics (hypothetical) | Google | none; drill pm-p10 nearest | Missing | No prompt on gifts or conflicts of interest. |
| 30 | Tell me about a time you had to deliver negative feedback | Giving or receiving feedback | Google | none; cb-04, sef-p07 cover receiving feedback | Missing | No prompt on giving hard feedback. |
| 31 | Tell me about the most complex project you have managed end to end | Complex or proudest project | Google | ae-p01 (bi-ae) | Covered | pm-s01 is Shallow for pm. |
| 32 | Tell me about a time you managed risk | Risk | Google | pm-s07 (pm, support) | Covered | No lesson asked for. |
| 33 | Tell me about a time you managed difficult stakeholders | Difficult stakeholder | Google | p05 (solutions, support) | Covered |  |
| 34 | Tell me about a time you made a mistake | Mistake or failure | Google | pm-s09 (pm, support, devops) | Covered |  |
| 35 | How did you make your workplace a better place? | Above and beyond | Google | sup-b14 (support) | Covered | No pm or all prompt. |
| 36 | Tell me about a time you took initiative | Initiative and ownership | Google | dcc-b01 (dc-capacity), pm-s12 (pm) | Covered |  |
| 37 | Tell me about a time you adapted to changing priorities | Adapting to change | Google | sef-p04 (solutions) | Covered | No pm prompt on changed priorities. |
| 38 | Tell me about a time you were more proactive than others | Initiative and ownership | Google | dcc-b01, pm-s12 | Covered |  |
| 39 | Tell me about a time you had to prioritize multiple projects | Competing priorities | Google | dcc-b15 (dc-capacity, dc-tech), sup-b03 (support) | Covered | No pm prompt on priorities. |
| 50 | Tell me about yourself | Tell me about yourself | Microsoft | all-b02 | Covered |  |
| 51 | Why do you want to be a product manager? | Why this company or role | Microsoft | all-b04 with all-b01 step 3 | Shallow | As row 11. |
| 52 | Why do you want to work at Microsoft? (three reports) | Why this company or role | Microsoft | all-b04 | Covered | Three reports in one row. |
| 53 | Tell me about your past projects | Complex or proudest project | Microsoft | all-b02, ae-p01 | Covered |  |
| 54 | Tell me about a time you raised the bar | Above and beyond | Microsoft | cb-08 (data-ai), dcc-b10 (dc-capacity) | Covered | No pm prompt on raising the bar. |
| 55 | What is a technical challenge you faced in your last project? | Obstacle or hard problem | Microsoft | ae-p05 (bi-ae), sup-b02 (support) | Covered |  |
| 56 | Why are you leaving your company, and why Microsoft? | Why leaving | Microsoft | all-b01 and all-b04 | Covered |  |
| 57 | How do you encourage collaboration among cross-functional teams? | Teamwork and collaboration | Microsoft | sup-b09 (support) | Covered | pm-stakeholders gives the method; the story prompt is support only. |
| 58 | Tell me about a time you had to change the strategy of a product | A change you led, process improvement | Microsoft | sef-p08 (solutions, bi-ae) | Covered |  |
| 59 | Tell me about a project at risk of missing its launch date | Missed deadline | Microsoft | pm-s02 | Covered |  |
| 60 | Tell me about a time you disagreed with a stakeholder on a project | Disagreement with a manager, lead or stakeholder | Microsoft | pm-s04 (pm, support, devops) | Covered |  |
| 61 | How would you handle a difficult stakeholder? | Difficult stakeholder | Microsoft | p05; pm-stakeholders for the method | Covered |  |
| 62 | Tell me about a successful project, and one that showed perseverance | Complex or proudest project | Microsoft | ae-p01 | Covered |  |
| 70 | Describe a time your stakeholder disagreed with your approach, how you resolved it and what you learned | Difficult stakeholder | Meta | pm-s04 | Covered | Chain 31 (how you resolved it, what you learned) is prepared. |
| 71 | Describe working in a cross-functional team | Teamwork and collaboration | Meta | sup-b09 (support) | Covered |  |
| 72 | Tell me about a complex program you managed and how you handled stakeholders | Complex or proudest project | Meta | sup-b09 (support) | Covered | Chain 1 (how you usually align stakeholders) is prepared by sup-b09, not by pm-s01. |
| 73 | Tell me about a technically complex program you solved end to end | Technical depth of your own work | Meta | ae-p01 | Shallow | Chain 2: draw the architecture, the flow in each part, your own architecture decisions. Not prepared. |
| 74 | How do you manage risks, dependencies and stakeholders on a program? | Risk | Meta | pm-s07; pm-risk 60-second answer for the method | Covered |  |
| 75 | How do you work with cross-functional teams? How do you resolve conflicts with internal partners? | Conflict with a coworker | Meta | pm-s03, sef-p01 | Shallow | Chain 3: how you work with product managers in particular. Not prepared. |
| 76 | Tell me about a time you moved fast, why speed mattered, and what you learned | Working under pressure, speed | Meta | cc-01 (data-ai), dcc-b16 (dc-capacity) | Shallow | Chain 4: tie the story to the employer's mission and values. The page has no Meta values. |
| 77 | Why Meta? | Why this company or role | Meta | all-b04 | Covered |  |
| 78 | Tell me about the most difficult project you have worked on | Obstacle or hard problem | Meta | ae-p05, ae-p01 | Covered |  |
| 79 | Tell me about the most complex project you have led | Complex or proudest project | Meta | ae-p01 | Covered | pm-s01 is Shallow for pm. |
| 83 | How do you manage a low performer? (pressed on whether you had really done it) | Leading people | Stripe | sup-b11 (support) | Shallow | Chain 28: have you actually done it. No guidance on expectations, follow-up, or saying plainly what you have not done. |
| 84 | What makes an ideal staff engineer that you would hire? | Leading people | Stripe | cb-08 (data-ai) | Shallow | Mentions a hire in passing; no hiring bar guidance. |
| 85 | Talk through your past experience and your personal goals | Values and goals | Stripe | all-b02, all-b04 | Shallow | No prompt on personal goals. |
| 87 | Tell me about yourself | Tell me about yourself | Intel | all-b02 | Covered |  |
| 88 | Why should we hire you? | Strengths, weaknesses, self-assessment | Intel | all-b04, all-b02 | Shallow | Nothing on what sets you apart. |
| 89 | Tell me about your past projects | Complex or proudest project | Intel | all-b02, ae-p01 | Covered |  |
| 90 | Tell me about a time you solved a complex problem and how you went about it | Obstacle or hard problem | Intel | ae-p05, sup-b05 | Covered |  |
| 91 | How do you motivate your team to perform better? | Leading people | Intel | none | Missing | No prompt on leading or motivating a team you manage. |
| 92 | Tell me about a time you made a mistake | Mistake or failure | Intel | pm-s09 | Covered |  |
| 96 | What prioritization techniques do you use, and why is one better than another? | Competing priorities | Nvidia | dcc-b15 | Shallow | A ranking rule, but no named techniques and no reason one beats another; pm.js has none either. |
| 97 | Tell me about your experience with AI programs | AI use | Nvidia | nf-05, nf-01 | Covered |  |
| 98 | What challenges have you faced in conflict and decision making, and how do you stay focused on results? | Conflict with a coworker | Nvidia | sef-p01 | Covered |  |
| 99 | Walk me through an end-to-end program you led that had a big impact | Complex or proudest project | Nvidia | ae-p01, pm-s01 | Shallow | Chain 23: which KPIs you used and how you judged the program. Neither prompt asks for measures set before the start. |
| 100 | A cross-functional program was blocked: how did you get it moving again? | Obstacle or hard problem | Nvidia | pm-s03, sup-b09 | Covered |  |
| 101 | How do you lead cross-functional teams and keep stakeholders informed? | Communicating with stakeholders | Nvidia | sup-b09; pm-stakeholders for the method | Covered |  |
| 102 | Tell me about a decision people did not like. How did you bring them along? | Influence without authority | Nvidia | dcc-b14 (dc-capacity), sup-b16 (support) | Covered | No pm prompt on bringing people along. |
| 103 | How do you bring clarity when a program starts with vague requirements? | Ambiguity | Nvidia | pm-s10 | Covered |  |
| 104 | Why Nvidia, and why this group? | Why this company or role | Nvidia | all-b04 | Covered |  |
| 105 | How do you work with customers? Can you work under stress when customers are demanding and internal teams... | Difficult customer | Nvidia | p05, sup-b17, pm-s03 | Covered |  |
| 106 | What is your framework for managing ambiguity? | Ambiguity | Nvidia | pm-s10 | Shallow | Chain 24: two high-priority projects and you cannot do both. No prompt on choosing between projects. |
| 107 | Describe a time you had a conflict with the team | Conflict with a coworker | Nvidia | sef-p01 | Covered |  |
| 108 | How do you make a tough decision with limited data? | Decision with incomplete data | Nvidia | sup-b10 | Covered |  |
| 109 | If a customer auditing our site saw something wrong with the process, would you tell them? | Ethics (hypothetical) | Nvidia | sef-p03 (solutions) | Shallow | Chain 27: balancing transparency with protecting the company. Not prepared. |
| 110 | What metrics did you track for AI adoption, and how did you show success after bringing AI into your work? | AI use | Nvidia | cb-06, sef-p02 | Shallow | Chain 26: no prompt on AI adoption measures; cb-06 measures tool use in general. |
| 111 | Tell me about a program you delivered and the difficulties you faced | Obstacle or hard problem | Anduril | ae-p01 | Covered | Chain 19 (tie delivery to stakeholder and customer needs) is prepared by 'who needed what'. |
| 112 | How do you manage risk on a program? Give me an example | Risk | Anduril | pm-s07 | Covered | Chain 20 (give an example) is prepared. |
| 113 | Tell me about a technical project you led: your part and the technical details | Technical depth of your own work | Anduril | ae-p01 | Covered |  |
| 114 | When do you decide a new process is needed, and how do you create it? | A change you led, process improvement | Anduril | pm-s08 | Covered |  |
| 115 | When a risk derails a program, how do you communicate it and handle the trade-offs? | Bad news and escalation | Anduril | pm-s02; pm-stakeholders 60-second answer | Covered |  |
| 116 | Tell me about a time you took ownership of a project you were not responsible for | Initiative and ownership | Anduril | pm-s12, dcc-b01 | Shallow | Chain 21: the interviewer kept adding ambiguity and a last-minute blocker. Not prepared. |
| 117 | How do you make decisions and back them up? | Decision with incomplete data | Anduril | sup-b10, dcc-b11 | Shallow | Chain 22: which decision processes you use and why. pm-stakeholders (RACI, DACI) gives the method; no prompt asks. |
| 118 | How do you fit in a startup environment? | Why this company or role | Anduril | all-b04 | Shallow | Nothing on fitting a startup. |
| 119 | Tell me about a complex project you did | Complex or proudest project | Apple | pm-s01 with pm-s07 | Shallow | Chain 17: planning and coordination, then risks. pm-s01 covers planning, not coordination, and asks for no lesson. |
| 120 | Why Apple? (asked by nearly every interviewer) | Why this company or role | Apple | all-b04 | Covered | Asked by nearly every interviewer: keep a second and third reason ready. |
| 121 | Tell me about a technical project, its challenges, and how you work with engineering stakeholders | Complex or proudest project | Apple | ae-p01 | Shallow | Chain 14: a difficult engineering manager, then technical trade-offs. The trade-off is prepared, the manager is not. |
| 122 | If you are not meeting the deadline, how would you manage it? | Missed deadline | Apple | pm-s02; pm-stakeholders 60-second answer | Shallow | Chain 15: why 90 rather than 95. Defending the numbers in a recovery plan is not prepared. |
| 123 | You need help from a team you do not usually work with and they will not help. What do you do? | Influence without authority | Apple | pm-s03; pm-stakeholders | Shallow | Chain 16: what if that still does not work, asked again and again. pm-s03 gives one escalation step. |
| 124 | How do you prioritize, personally and at work? | Competing priorities | Apple | dcc-b15, sup-b03 | Covered |  |
| 125 | Why do you like program management? | Why this company or role | Apple | all-b01 step 3 | Shallow | As row 11. |
| 126 | Tell me about a time you failed or could not deliver on time | Mistake or failure | Apple | pm-s09, pm-s02 | Shallow | Chains 9 and 12: what exactly happened and your role, then someone who failed you. Neither is prepared. |
| 127 | Tell me about a time you tailored your message for different audiences | Communicating with stakeholders | Apple | dcc-b22, sup-b06, cb-01 | Shallow | Chain 10: one message told to engineers and to leaders. Every prompt has a non-technical listener only. |
| 128 | Tell me about a time you had to pivot mid-project | Adapting to change | Apple | sef-p04 | Covered | Chain 11 (why you pivoted, how you corrected course) is prepared. |
| 129 | Tell me about a time someone failed you, and how you reacted | Conflict with a coworker | Apple | pm-s06 (a vendor) nearest | Shallow | No prompt on a colleague who let you down. |
| 130 | Why are you looking to leave your current company? | Why leaving | Apple | all-b01 | Covered |  |
| 131 | What is the best advice you have received about TPM work? | Learning fast, growth | Apple | sef-p07 (solutions) | Shallow | Nearest is advice you disliked at first. |
| 132 | How would you describe your collaboration style? | Teamwork and collaboration | Apple | cc-03, dct-b09 | Shallow | No prompt on your own collaboration style. |
| 133 | What are your strengths and weaknesses? | Strengths, weaknesses, self-assessment | Apple | all-b03 | Shallow | Weakness only. |
| 134 | How do you bring information to the head of the organization? | Bad news and escalation | Apple | ep-02; pm-stakeholders 'Writing for executives' | Covered |  |
| 135 | How would you resolve a conflict between very senior leaders? | Conflict among others (hypothetical) | Apple | none; pm-stakeholders escalation paragraph nearest | Missing | Chain 18 (bring in the layer below them) is not prepared. |
| 136 | Tell me about a conflict that could not be resolved | Conflict with a coworker | Verizon | sup-b16 (support) | Covered |  |
| 148 | Walk me through your job history and what brought you to this posting | Why this company or role | Booz Allen Hamilton | all-b02, all-b01 | Covered |  |
| 149 | How do you deal with difficult situations? | Obstacle or hard problem | Booz Allen Hamilton | dcc-b16, ae-p05 | Covered |  |
| 164 | Tell me about improving a procurement process (asked with questions on the procure-to-pay cycle) | A change you led, process improvement | Eaton | pm-s08, dcc-b21 | Covered |  |
| 165 | Why are you switching jobs? | Why leaving | Eaton | all-b01 | Covered |  |
| 170 | How does your client experience (financial services) make you a fit? | Why this company or role | Snowflake | all-b04 | Covered |  |
| 171 | A salesperson says something untrue on a customer call. What do you do? | Ethics (hypothetical) | Snowflake | sef-p03, sef-p01 (solutions) | Covered |  |
| 175 | Walk me through your background and why this role fits. Why change if you are happy where you are? | Why leaving | Netflix | all-b01, all-b04 | Covered | Chain 8 (why change; have you read the culture memo) is prepared: the layoff answers why, and all-b04 asks for the employer's own words. |
| 176 | Tell me about a big cross-team change you wanted to make and how you went about it | A change you led, process improvement | Netflix | pm-s08, sup-b09 | Shallow | Chain 5: why it was controversial, what you did differently from people who tried before. Not prepared. |
| 177 | Tell me about a time you handled low performance, and whether you have had to let someone go | Leading people | Netflix | sup-b11 | Shallow | Chain 6: did you work with the person first or let them go, and how did it affect the team. Not prepared. |
| 178 | Tell me about a conflict inside your team or between your team and another team | Conflict with a coworker | Netflix | sef-p01, ae-p02 | Shallow | Chain 7: how you handled the tough discussion. Not prepared. |
| 179 | How do you keep high performers motivated and challenged? | Leading people | Netflix | none | Missing | No prompt on motivating people you lead. |
| 180 | How do you manage priorities, build a roadmap, and balance old technical debt against new work? | Competing priorities | Netflix | dcc-b15, cb-02 | Shallow | No prompt on a roadmap or on old technical debt against new work. |
| 181 | Where did you do well in these interviews, and where could you do better? | Strengths, weaknesses, self-assessment | Netflix | all-b03 | Shallow | Nothing on reviewing your own interview. |
| 182 | Walk me through your background. Why are you suited for a government-facing role? | Why this company or role | Palantir | all-b02, all-b04 | Shallow | Nothing on a government or public mission. |

## 2. Unclear-date questions (U), scored

65 Covered, 9 Shallow, 1 Missing, of 75. Rows 40 and 168 are probe chains, not questions, and are not scored. None of these rows is counted in section 1.

| # | Question (short) | Type | Employer | Best prompt (roles) | Score | Probes the prompt leaves open, or a note |
|---|---|---|---|---|---|---|
| 3 | Show times you went above and beyond for a client | Above and beyond | Capital One | p01 (solutions) | Covered |  |
| 9 | Tell me about handling a workplace conflict | Conflict with a coworker | Capital One | sef-p01 (solutions) | Covered | No pm or all prompt on a conflict. |
| 12 | Tell me about a time you managed a team successfully | Leading people | Google | none; pm-s12 nearest | Missing | No prompt on leading a team you were given; pm-s12 is leading without the title. |
| 13 | Tell me about a project you are really proud of | Complex or proudest project | Google | ae-p01 (bi-ae) | Covered | pm-s01 is Shallow for pm. |
| 21 | What was your biggest disappointment, and why did it happen? | Mistake or failure | Google | ae-p06 (bi-ae), pm-s09 | Covered |  |
| 40 | (A story was judged too small: "the scope of this project doesn't seem to be as big"; the interviewer... | Scope probe | Google | probe chain, not a question | not scored | Chain 30: the story was judged too small for L5. |
| 41 | How do you handle saying no to stakeholders? | Difficult stakeholder | Google | p06 (solutions, support), ae-p04 (bi-ae) | Covered | pm-stakeholders 'Saying no or negotiating scope' gives the method. |
| 42 | Describe a challenging project and what made it difficult | Complex or proudest project | Google | ae-p01 | Covered |  |
| 43 | Tell me about a time you had difficulty communicating with key stakeholders and how you aligned them | Difficult stakeholder | Google | sup-b09 (support), dcc-b14 | Covered |  |
| 44 | Describe a time your software release hurt another team | Mistake or failure | Google | pm-s09, sef-p05 | Covered |  |
| 45 | Tell me about a time you managed a project without the project manager title | Influence without authority | Google | pm-s12 (pm, support) | Covered |  |
| 46 | Describe a time a project did not meet the client's expectations | Difficult customer | Google | sup-b01 (support) | Covered |  |
| 47 | Describe a time you found an inefficiency midway through a project | A change you led, process improvement | Google | pm-s08 | Covered |  |
| 48 | Describe a time a project lacked key information | Ambiguity | Google | pm-s10 (pm, support) | Covered |  |
| 49 | Give me an example of a time you used technical judgment | Decision with incomplete data | Google | sup-b10, ae-p01 | Covered |  |
| 63 | Tell me a story about overcoming a challenge | Obstacle or hard problem | Microsoft | dcc-b16, ae-p05 | Covered |  |
| 64 | Tell me about a time you had to manage a difficult customer | Difficult customer | Microsoft | p05, sup-b17 | Covered |  |
| 65 | Tell me about a conflict. How did you resolve it and what did you learn? | Conflict with a coworker | Microsoft | sef-p01 | Shallow | The question asks what you learned; sef-p01 asks for no lesson. |
| 66 | Tell me about your biggest failure | Mistake or failure | Microsoft | pm-s09, ae-p06 | Covered |  |
| 67 | Tell me about a time you needed to be analytical | Decision with incomplete data | Microsoft | dcc-b11 (dc-capacity) | Covered |  |
| 69 | Tell me about a time a project did not go your way and how you adjusted | Mistake or failure | Meta | sef-p04, dcc-b09 | Covered |  |
| 80 | How do you handle roadblocks or obstacles? | Obstacle or hard problem | Meta | pm-s03, sup-b04 | Covered |  |
| 81 | Tell me about a time you took a strategic risk | Decision with incomplete data | Meta | sup-b10 | Covered |  |
| 82 | Tell me about a time you were forced to prioritize multiple projects | Competing priorities | Meta | dcc-b15 | Covered |  |
| 86 | Tell me about a time you dealt with difficult stakeholders | Difficult stakeholder | Stripe | p05 | Covered |  |
| 93 | How do you handle competing priorities and still deliver on time? | Competing priorities | Intel | dcc-b15 | Covered |  |
| 94 | Tell me about a time you took the lead on a project with colleagues | Influence without authority | Intel | pm-s12 | Covered |  |
| 95 | How do you handle conflict with a manager? | Disagreement with a manager, lead or stakeholder | Intel | pm-s04, dcc-b13 | Covered |  |
| 137 | Tell me about a policy or procedure that needed changing but was not worth the effort | A change you led, process improvement | Verizon | pm-s08 | Shallow | A change you chose not to make: not prepared. |
| 138 | Tell me about a time you worked with people with differing opinions | Conflict with a coworker | Verizon | sef-p01 | Covered |  |
| 139 | Tell me about managing multiple projects | Competing priorities | Verizon | dcc-b15 | Covered |  |
| 140 | Tell me about a difficult conversation you had | Difficult conversation | Verizon | ep-02 | Covered |  |
| 141 | Tell me about managing and mentoring people | Leading people | Verizon | sup-b11 | Shallow | Coaching one person only; nothing on managing people. |
| 142 | Tell me about your experience working with budgets, timelines and group projects | Budget and schedule | Leidos | pm-s01; pm-cost guide section | Shallow | No story prompt on a budget. |
| 143 | How did you handle a difficult situation in the past? | Obstacle or hard problem | Leidos | dcc-b16 | Covered |  |
| 144 | Why are you leaving your current job? | Why leaving | Leidos | all-b01 | Covered |  |
| 145 | Tell me about a time you faced a challenge and how you handled it | Obstacle or hard problem | Leidos | dcc-b16, ae-p05 | Covered |  |
| 146 | What is the biggest issue you have run into with members of your team? | Conflict with a coworker | Leidos | sef-p01 | Covered |  |
| 147 | Tell us about Leidos, and why you applied for this role | Why this company or role | Leidos | all-b04 | Covered |  |
| 150 | Tell me about a time you had to work in a team | Teamwork and collaboration | Booz Allen Hamilton | cc-06, sup-b09 | Covered |  |
| 151 | Tell me about a time you had to deal with a difficult customer or client | Difficult customer | Booz Allen Hamilton | p05 | Covered |  |
| 152 | When did you not work well with a teammate? | Conflict with a coworker | Booz Allen Hamilton | cc-03 | Covered |  |
| 153 | How did you handle a heavy workload while still growing as a professional? | Working under pressure, speed | Booz Allen Hamilton | dcc-b15, sup-b03 | Shallow | The 'still growing' half is not prepared. |
| 154 | How have you measured the success of an internal initiative? | Results in numbers | Booz Allen Hamilton | cb-06 | Covered |  |
| 155 | What was one thing you struggled with in this project? | Mistake or failure | Booz Allen Hamilton | ae-p01, ae-p06 | Covered |  |
| 156 | How do you explain technical content to a non-technical audience? | Communicating with stakeholders | Booz Allen Hamilton | sup-b06, dcc-b22 | Covered |  |
| 157 | Why Booz Allen? | Why this company or role | Booz Allen Hamilton | all-b04 | Covered |  |
| 158 | Tell me about something on your resume that did not go as planned | Mistake or failure | Deloitte | ae-p06, sef-p05; support y-resume | Covered |  |
| 159 | Why Deloitte? (with questions on teamwork and handling conflict) | Why this company or role | Deloitte | all-b04 | Covered |  |
| 160 | Tell me about persuading a stakeholder who had no incentive to act | Influence without authority | Micron | pm-s03 | Covered |  |
| 161 | Tell me about handling a stressful situation | Working under pressure, speed | Micron | dcc-b16 | Covered |  |
| 162 | Tell me about one difficult situation you met and how you overcame it | Obstacle or hard problem | Micron | dcc-b16 | Covered |  |
| 163 | How do you prioritize projects within a program? | Competing priorities | Micron | dcc-b15 | Covered |  |
| 166 | Tell me about handling an internal conflict | Conflict with a coworker | Eaton | sef-p01 | Covered |  |
| 167 | How would you handle resistance from shop-floor workers on a project? | Influence without authority | Eaton | dcc-b14 | Covered |  |
| 168 | Describe a situation: how you managed it, what you learned, what you would do differently | (probe chain; see section 2) | Eaton | probe chain, not a question | not scored | Chain 32: how you managed it, what you learned, what you would do differently. |
| 172 | What would you do in this situation, and have you been in a similar one? | Situational | Snowflake | pm-hiring 'Three kinds of question' table | Shallow | No prompt pairs a hypothetical with 'have you been in one'. |
| 173 | What was your best customer-facing experience, and what did you learn? | Difficult customer | Databricks | p01, p05 | Shallow | The question asks what you learned; neither prompt asks for a lesson. |
| 174 | Why Databricks? | Why this company or role | Databricks | all-b04 | Covered |  |
| 183 | Tell me about a time you disagreed with the technical lead | Disagreement with a manager, lead or stakeholder | not named | pm-s04 | Covered |  |
| 184 | What was the most difficult part of the project? | Obstacle or hard problem | not tied to one employer | ae-p01 | Covered |  |
| 185 | Tell me about a conflict with your manager or leadership | Disagreement with a manager, lead or stakeholder | not tied | pm-s04 | Covered |  |
| 186 | Tell me about a time you received feedback from your manager | Giving or receiving feedback | not tied | cb-04, sef-p07 | Covered |  |
| 187 | Tell me about a time you worked through a conflict to negotiate a win-win outcome | Supplier negotiation | not named | dcc-b18 (dc-capacity) | Covered |  |
| 188 | Walk me through a time you made a big impact with no authority | Influence without authority | not named | pm-s03, pm-s12 | Covered |  |
| 189 | Tell me about a negotiation you did: the situation and the outcome | Supplier negotiation | not named | dcc-b18 | Covered |  |
| 190 | You have late deliveries and long lead times from a sole-source supplier. How would you handle it? | Vendor or supplier failure | not named | dcc-b23; pm-vendors guide section | Covered |  |
| 191 | Tell us about a teammate who was not pulling their weight | Conflict with a coworker | not named | pm-s06 nearest | Shallow | No prompt on a teammate who did not pull their weight. |
| 192 | Name a time a project did not come in on time, on budget or within scope. What did you do? | Budget and schedule | not named | pm-s02 | Shallow | Budget and scope overruns are not covered. |
| 193 | How will you deal with a difficult stakeholder who has conflicting views on a project? | Difficult stakeholder | not named | p05, pm-s04 | Covered |  |
| 194 | Tell me about a difficult situation you have had to resolve | Obstacle or hard problem | not named | dcc-b16 | Covered |  |
| 195 | Share an example of how you navigated uncertainty | Ambiguity | not named | pm-s10 | Covered |  |
| 196 | Tell me about a time you found a problem before it affected production | Risk | Lockheed Martin | pm-s07, dcc-b01 | Covered |  |
| 197 | How would you handle a supplier that misses a critical delivery date? | Vendor or supplier failure | Northrop Grumman | dcc-b23 | Covered |  |
| 198 | What would you do about late deliveries from a supplier? | Vendor or supplier failure | Intel | dcc-b23 | Covered |  |
| 199 | Tell me about a time you solved a complex problem and how you went about it | Obstacle or hard problem | Microsoft and Google | ae-p05 | Covered |  |
| 200 | Tell me about a time you disagreed with someone and how you resolved it | Disagreement with a manager, lead or stakeholder | Microsoft | pm-s04 | Covered |  |

The two older rows (O), not counted: row 68 (a calculated risk when speed was critical, Microsoft, about 2023) is Covered by sup-b10 and cc-01; row 169 (prioritizing when you cannot finish everything, Eaton, 2022) is Covered by dcc-b15.


## 3. Behavioral rows in the other three question files

These files keep behavioral rows only when they came in the same report, so there are few. Each row has its file and id. The type was assigned here, using the bank's type names. Amazon rows are listed but not counted. Rows that repeat a bank row are scored but kept out of the new-row counts.

### 3a. `pm-tpm-questions.md` (kind "behavioral"; every row there is dated, row 70 is borderline)

| Id | Question (short) | Employer | Date | Type (assigned here) | Best prompt (roles) | Score | Note |
|---|---|---|---|---|---|---|---|
| 38 | Raising a team's maturity with an agile method, a reporting structure or a communication protocol | Google | about 2026-08 | A change you led | cb-08 (data-ai), pm-s08 (pm) | Covered | |
| 39 | Taking over a critical workstream that had no owner | Google | about 2026-03 | Initiative and ownership | pm-s12, dcc-b01 | Covered | pm-hiring's 60-second answer (taking over a running project) gives the method. |
| 40 | Switching between programs and adjusting your technical depth for each | Google | about 2026-03 | Communicating with stakeholders | none | Missing | No prompt on changing depth between audiences or programs. |
| 46 | Technical judgment that changed a project's direction | Google | about 2026-02 to 03 | Decision with incomplete data | ae-p01, p11 | Covered | |
| 48 | A time data failed you | Google | about 2024 | Decision with incomplete data | dcc-b09, cb-05 | Covered | |
| 49 | Changing strategy when stakeholders disagreed | Google | about 2024 | Disagreement with a manager, lead or stakeholder | pm-s04 | Covered | |
| 50 | Handling a difficult stakeholder | Google | 2026-08 | Difficult stakeholder | p05 | Covered | Same report as bank row 24. |
| 51 | A conflict with engineers | Google | 2026-08 | Conflict with a coworker | sef-p01 | Covered | Same report as bank row 25. |
| 52 | How do you use AI in your own life? | Google | 2026-08 | AI use | sup-b07 | Shallow | Same report as bank row 26. |
| 56 | A technical failure and how you diagnosed it with engineering | Microsoft | about 2026-10 | Obstacle or hard problem | sef-p05, sup-b02 | Covered | |
| 57 | Owning a project you were not first responsible for | Microsoft | about 2026-12 | Initiative and ownership | pm-s12, dcc-b01 | Covered | |
| 59 | A major decision you made without consulting anyone | Meta | about 2026-09 | Decision with incomplete data | sup-b10 nearest | Shallow | No prompt on deciding alone: when that was right, and who you told afterwards. |
| 60 | The hardest technical program you ran, and the technical decisions you made yourself | Meta | about 2026-06 | Technical depth of your own work | ae-p01 | Shallow | Chain 7 in that file: the interviewer kept the candidate on one architecture end to end. |
| 62 | The most complex project you have led | Meta | 2025-10 | Complex or proudest project | ae-p01 | Covered | Probably the same report as bank row 79. |
| 63 | Working on a cross-functional team | Meta | 2025-09 | Teamwork and collaboration | sup-b09 | Covered | Probably the same report as bank row 71. |
| 64 | Negotiating a win-win outcome | Salesforce | about 2026-06 | Supplier negotiation | dcc-b18 | Covered | |
| 65 | A process change you drove from the ground up for speed or quality | Salesforce | about 2026-06 | A change you led | pm-s08 | Covered | |
| 67 | A high-visibility project missed its targets; what did you learn? | Salesforce | about 2026-03 | Mistake or failure | dcc-b02, pm-s02 | Covered | |
| 69 | Raising a group's standards on a hardware sync under a tight deadline | Salesforce | about 2026-03 | Above and beyond | cb-08, dcc-b10 | Covered | |
| 70 | A major setback and how you overcame it | Google | about 2024-12, borderline | Obstacle or hard problem | dcc-b16, ae-p05 | Covered | |
| 92 | Forced to prioritize several projects | Capital One | about 2026-03 | Competing priorities | dcc-b15 | Covered | No pm prompt. |
| 95 | A project that missed its KPIs or delivery targets, and what went wrong | Snowflake | about 2026-11 | Mistake or failure | dcc-b02, ae-p06 | Covered | |
| 96 | Using data to make a key program decision | Snowflake | about 2026-03 | Decision with incomplete data | dcc-b11; pm-s05 for pm | Covered | pm-s05 asks for no lesson and no stakeholders. |
| 101 | A difficult customer and how you resolved it | ADP | 2025 | Difficult customer | p05 | Covered | |
| 103 | How you use AI daily, and how you manage a team | Salesforce | 2026 | AI use; leading people | sup-b07; none for managing | Shallow | |
| 104 | A time you failed (20 to 25 minutes on one story, about three follow-ups per answer) | Google | 2025-12 | Mistake or failure | pm-s09 | Shallow | Chain 6 in that file: no prompt prepares that depth. |
| 105 | A time you disagreed with leadership | Amazon | 2026-07 | not counted (Amazon) | pm-s04 | Covered | |
| 106 | A time you influenced a technical decision | Amazon | 2026-07 | not counted (Amazon) | p11, pm-s04 | Covered | |

Counts: 26 non-Amazon rows, 20 Covered, 5 Shallow, 1 Missing. Without the 5 that repeat bank rows (50, 51, 52, 62, 63): 21 new rows, 16 Covered, 4 Shallow (59, 60, 103, 104), 1 Missing (40).

### 3b. `controls-dc-questions.md` (kind "behavioral", plus C78 "technical and behavioral")

| Id | Question (short) | Employer | Date | Type (assigned here) | Best prompt (roles) | Score | Note |
|---|---|---|---|---|---|---|---|
| C35 | A time you worked on a team | Mortenson (scheduler) | Mar 2026 | Teamwork and collaboration | cc-06, sup-b09 | Covered | No pm or dc-capacity prompt on teamwork itself. |
| C36 | A time you made a mistake | Mortenson | Mar 2026 | Mistake or failure | pm-s09, dcc-b04 | Covered | |
| C78 | Your controls background and a past project, then schedule and vendor management | Microsoft (data center) | May 2024 | Complex or proudest project | pm-s01, pm-s06 | Shallow | pm-s01 asks for no lesson and no stakeholders. |
| C82 | How would you describe your leadership style? | QTS | Mar 2025 | Leading people | none | Missing | |
| C86 | How do you handle stakeholders with competing priorities? | CoreSite | Nov 2025 | Competing priorities | dcc-b06, sef-p01 nearest | Shallow | No prompt where two stakeholders want opposite things and you broker the trade-off. CoreSite is on the owner's list. |
| R01 | Your largest project and three decisions you owned yourself | recruiter guide | 2026-11-12 | Complex or proudest project | ae-p01, pm-s01 | Shallow | ae-p01 asks for one hard choice; pm-s01 for none. |
| C27 | A time you missed a deadline | not shown | undated | Missed deadline | pm-s02 | Covered | |
| C30 | A time you improved a process | not shown | undated | A change you led | pm-s08 | Covered | |
| C64 | Systems you worked on, and how you like guiding young engineers | not shown | undated | Leading people | sup-b11, ep-06 | Shallow | |
| C66 | A time you disagreed with management | not shown | undated | Disagreement with a manager, lead or stakeholder | pm-s04, dcc-b13 | Covered | |
| C67 | A time you had several deadlines, and the outcome | not shown | undated | Competing priorities | dcc-b15 | Covered | |
| C68 | A time you took over a project, and the outcome | not shown | undated | Initiative and ownership | dct-b06 (dc-tech) | Covered | pm-hiring's 60-second answer gives the method for pm. |
| C83 | Favorite and least favorite kinds of project, and your management style | QTS | undated | Values and goals | none | Missing | |
| C85 | How do you juggle several priorities, and when do you bring in the right stakeholders? | Vantage | undated | Competing priorities | dcc-b15 | Covered | |
| C87 | Lessons from complex projects on aggressive schedules | Equinix | undated | Working under pressure, speed | pm-s01, cb-02 | Shallow | No pm prompt asks for a lesson from a project. |
| C90 | A project where a key vendor's delivery slipped | Google | undated | Vendor or supplier failure | dcc-b23, pm-s06 | Covered | |
| R36 | Helping a team build an effective WBS | vendor list | undated | Complex or proudest project | pm-s01 | Shallow | pm-planning gives the WBS method; pm-s01 asks only how you broke the work down. |
| C76, C95 | Requirements changed; big data to solve a problem | Amazon | 2025 | not counted (Amazon) | sef-p04; dcc-b11 | Covered | |
| O05, O15 | Experience in IT, data centers and leadership; program management experience | Meta; Iron Mountain | older | not counted | all-b02 | Covered | |

Counts: dated non-Amazon rows 6, 2 Covered, 3 Shallow, 1 Missing. Undated 11, 7 Covered, 3 Shallow, 1 Missing.

### 3c. `procurement-supply-ie-questions.md` (kind B, B/T or T/B)

| Id | Question (short) | Employer | Date | Type (assigned here) | Best prompt (roles) | Score | Note |
|---|---|---|---|---|---|---|---|
| Q16 | Projects you have worked on | Applied Materials | Oct 2026, pinned | Complex or proudest project | all-b02, ae-p01 | Covered | |
| Q17 | Adapting when an assignment changed, or delivering under a tight deadline (2 reports) | Oxford Instruments; Haleon | Aug and Oct 2025, pinned | Adapting to change | sef-p04, dcc-b16 | Covered | |
| Q18 | A time a problem came up and how you handled it | Amici Procurement | 2024 to 2025, likely | Obstacle or hard problem | dcc-b16 | Covered | |
| Q20 | Walk me through your background | Tesla | 2025, likely | Tell me about yourself | all-b02 | Covered | |
| Q21 | Why Tesla? | Tesla | 2025, likely | Why this company or role | all-b04 | Covered | |
| Q22 | What kind of supply chain work excites you most? | Tesla | 2025, likely | Why this company or role | dcc-b25 | Covered | |
| Q38 | Why do you want to join? | Microsoft | Feb 2026, pinned | Why this company or role | all-b04 | Covered | |
| Q41 | Walk me through your resume | Applied Materials | Dec 2024, pinned | Tell me about yourself | all-b02; support y-resume | Covered | |
| Q42 | Why this supply chain analyst role here? | Applied Materials | Dec 2024, pinned | Why this company or role | all-b04 | Covered | |
| Q46 | A time you led a project | The Home Depot | Aug 2024, pinned | Complex or proudest project | ae-p01; pm-s01 for pm | Covered | pm-s01 is Shallow for pm. |
| Q47 | Tough feedback from a stakeholder | The Home Depot | Aug 2024, pinned | Giving or receiving feedback | cb-04, sef-p07 | Covered | No pm or dc-capacity prompt. |
| Q48 | What is your leadership style? | The Home Depot | Aug 2024, pinned | Leading people | none | Missing | |
| Q52 | What do you know about our values; have you read our website? | Flipkart | Sep 2026, pinned | Why this company or role | all-b04 | Covered | |
| Q55 | A time you used data to make a decision (the Intel report; the Amazon report is not counted) | Intel | Mar 2024, pinned | Decision with incomplete data | dcc-b11 | Covered | |
| Q57 | Your industrial experience; your strengths and weaknesses | Micron | Dec 2024, pinned | Strengths, weaknesses, self-assessment | all-b03, all-b02 | Shallow | Weakness only. |
| Q62 | A bottleneck you found in a production process and how you fixed it | Micron | Jul 2025, pinned | A change you led | pm-s08, dcc-b21 | Covered | Interviewers were checking lean and process improvement; no prompt names lean terms. |
| Q63 | Teamwork: how would you split up many tasks? | Micron (Taiwan) | Mar 2026, pinned | Teamwork and collaboration | dcc-b15 | Shallow | Splitting work among peers in a group is not covered. |
| Q64 | A five-minute self introduction, candidates taking turns | Micron (Taiwan) | Mar 2026, pinned | Tell me about yourself | all-b02 | Shallow | all-b02 is for 60 to 90 seconds. |
| Q65 | Why should we hire you? | Intel | Mar 2024, pinned | Strengths, weaknesses, self-assessment | all-b04, all-b02 | Shallow | As bank row 88. |
| Q70 | A challenge you hit on a project | Texas Instruments | 2025, pinned | Obstacle or hard problem | dcc-b16, ae-p05 | Covered | |
| Q71 | Describe your resume in detail | TSMC | Aug 2025, pinned | Tell me about yourself | all-b02; support y-resume | Covered | |
| Q72 | A mistake you made; one area you want to improve | TSMC | 2025, likely | Mistake or failure | pm-s09, all-b03 | Covered | |
| Q73 | How do you make plans and stay organized? | TSMC | 2025, likely | Competing priorities | pm-s01, dcc-b15 | Shallow | No prompt on how you organize your own work. |
| Q74 | Self introduction, past projects, and your understanding of the job | TSMC | Jan 2026, likely | Tell me about yourself | all-b02, dcc-b25 | Covered | |
| Q75 | Previous work, customer service, working at a fast pace | Samsung Austin Semiconductor | Aug 2025, pinned | Tell me about yourself | all-b02, p05 | Covered | |
| U17 | A negotiation: the situation and the outcome | not shown | undated | Supplier negotiation | dcc-b18 | Covered | |
| U53 | Motivating a team member; managing conflict in a project | Intel | not pinned | Leading people | sup-b11, sef-p01 | Shallow | |
| U54 | A managerial or a technical career track? | Texas Instruments | not pinned | Values and goals | none | Missing | |
| U55 | A complex supplier issue you owned; then root cause, actions, measurable results | not shown | undated | Vendor or supplier failure | dcc-b23, pm-s06 | Shallow | dcc-b23 asks for no measured result; the recorded probe asks for one. |
| Q1 to Q6, Q53, Q54 | Amazon loop questions | Amazon | 2025 | not counted (Amazon) | | | |
| U40 | Why industrial engineering, a six sigma project, tools | GlobalFoundries | 2016 | not counted (older) | | | |

Q67 is omitted in the source file and is not scored here. Counts: dated non-Amazon rows 25, 19 Covered, 5 Shallow, 1 Missing. Undated 4, 1 Covered, 2 Shallow, 1 Missing.

What these rows add to the bank: leadership style (C82, Q48) and management style (C83) are asked at data center and supply employers, and the site has no prompt for either. CoreSite asked how you handle stakeholders with competing priorities (C86), which no prompt prepares. Program and controls rows ask for decisions you owned and lessons learned from a project (R01, C87), which pm-s01 does not ask for.

## 4. Rollups

### 4a. Totals

| Set | Rows | Covered | Shallow | Missing |
|---|---|---|---|---|
| Bank, dated (C) | 121 | 78 | 38 | 5 |
| Bank, unclear date (U) | 75 | 65 | 9 | 1 |
| `pm-tpm-questions.md`, new non-Amazon rows | 21 | 16 | 4 | 1 |
| `controls-dc-questions.md`, dated non-Amazon | 6 | 2 | 3 | 1 |
| `controls-dc-questions.md`, undated | 11 | 7 | 3 | 1 |
| `procurement-supply-ie-questions.md`, dated non-Amazon | 25 | 19 | 5 | 1 |
| `procurement-supply-ie-questions.md`, undated | 4 | 1 | 2 | 1 |

The dated rows score worse than the unclear-date rows because the dated rows come mostly from candidate reports with recorded follow-ups. A recorded follow-up that no prompt prepares turns a row Shallow. Most unclear-date rows are Glassdoor snippets with no follow-ups at all.

Reach by role. The scores above use the best prompt anywhere on the site. A reader on the program manager or capacity sheet sees fewer prompts. Judged type by type (each dated row takes its type's reach, so these are approximate):

| Reader | Dated rows whose type is Covered for that reader | Shallow | Missing |
|---|---|---|---|
| Any role (best prompt on the site) | 78 | 38 | 5 |
| `pm` (all-b01 to all-b04 and pm-s01 to pm-s12) | 34, plus 7 of the 12 "why" rows | 49, plus 5 "why" rows | 26 |
| `dc-capacity` (all-b01 to all-b04 and dcc-b01 to dcc-b25) | 64, including 10 of the 12 "why" rows (all-b04 and dcc-b25) | 40 | 17 |

So for program manager readers about one dated question in five has no prompt at all (leading people, competing priorities, ethics, AI use, raising the bar, communicating, learning fast, pressure, feedback, conflict among others), and nearly half have only a weak one (most of all the project walkthrough and conflict).

### 4b. Per question type

Most frequent first, by dated count (unclear-date count breaks ties). C, S and M are Covered, Shallow and Missing.

| Question type | Dated: rows (C, S, M) | Unclear date: rows (C, S, M) | Best prompt on the site | What a `pm` reader sees | What a `dc-capacity` reader sees |
|---|---|---|---|---|---|
| Why this company or role | 12 (7, 5, 0) | 4 (4, 0, 0) | all-b04, all-b01 | all-b04: Covered for "why us", Shallow for "why this kind of work" | all-b04, dcc-b25: Covered |
| Complex or proudest project | 11 (8, 3, 0) | 2 (2, 0, 0) | ae-p01 (bi-ae) | pm-s01: Shallow | none; dcc-b12 nearest: Shallow |
| Conflict with a coworker or team | 8 (5, 3, 0) | 7 (5, 2, 0) | sef-p01 (solutions), sup-b16 (support) | pm-s04, pm-s03 (upward and other teams only): Shallow | dcc-b13, dcc-b06: Shallow |
| Obstacle or hard problem solved | 6 (6, 0, 0) | 8 (8, 0, 0) | ae-p05 (bi-ae), dcc-b16 | pm-s03 for a blocked program only: Shallow | dcc-b16: Covered |
| Mistake or failure | 6 (5, 1, 0) | 6 (6, 0, 0) | pm-s09 | pm-s09: Covered | dcc-b04, dcc-b02: Covered |
| Leading people | 5 (0, 3, 2) | 2 (0, 1, 1) | sup-b11 (support) nearest | none: Missing | none: Missing |
| A change you led, process improvement | 5 (4, 1, 0) | 2 (1, 1, 0) | pm-s08 | pm-s08: Covered | dcc-b21: Covered |
| Teamwork and collaboration | 5 (3, 2, 0) | 1 (1, 0, 0) | sup-b09, sup-b11 (support) | pm-s03: Shallow | dcc-b06: Shallow |
| Difficult stakeholder | 4 (4, 0, 0) | 4 (4, 0, 0) | p05 (solutions, support) | pm-s04 nearest: Shallow | dcc-b14: Covered |
| Competing priorities | 4 (2, 2, 0) | 4 (4, 0, 0) | dcc-b15 | none: Missing | dcc-b15: Covered |
| Why leaving | 4 (4, 0, 0) | 1 (1, 0, 0) | all-b01 | Covered | Covered |
| Strengths, weaknesses, self-assessment | 4 (0, 4, 0) | 0 | all-b03 | Shallow | Shallow |
| Ethics (hypothetical) | 4 (1, 2, 1) | 0 | sef-p03 (solutions), sup-b13 (support) | none (drills pm-p05, pm-p10): Missing | none: Missing |
| AI use | 4 (2, 2, 0) | 0 | nf-05, nf-01 (data-ai), sup-b07 (support) | none: Missing | none: Missing |
| Decision with incomplete data | 3 (2, 1, 0) | 3 (3, 0, 0) | sup-b10 (support) | pm-s05: Shallow | dcc-b11: Covered |
| Risk | 3 (3, 0, 0) | 1 (1, 0, 0) | pm-s07 | Covered | dcc-b19, dcc-b20: Covered |
| Adapting to change | 3 (3, 0, 0) | 0 | sef-p04 (solutions) | pm-s10 nearest: Shallow | dcc-b09 nearest: Shallow |
| Tell me about yourself | 3 (3, 0, 0) | 0 | all-b02 | Covered | Covered |
| Missed or at-risk deadline | 3 (2, 1, 0) | 0 | pm-s02 | Covered | dcc-b02: Covered |
| Initiative and ownership | 3 (2, 1, 0) | 0 | dcc-b01, pm-s12 | pm-s12: Covered | dcc-b01: Covered |
| Influence without authority | 2 (1, 1, 0) | 5 (5, 0, 0) | pm-s03, dcc-b14 | pm-s03: Covered | dcc-b14: Covered |
| Ambiguity | 2 (1, 1, 0) | 2 (2, 0, 0) | pm-s10 | Covered | none: Missing |
| Above and beyond | 2 (2, 0, 0) | 1 (1, 0, 0) | cb-08, dcc-b10, sup-b14 | none: Missing | dcc-b10: Covered |
| Communicating with stakeholders | 2 (1, 1, 0) | 1 (1, 0, 0) | sup-b09, dcc-b22 | none (pm-stakeholders gives the method): Missing | dcc-b22: Covered |
| Learning fast, growth | 2 (1, 1, 0) | 0 | cc-05 (data-ai), p08 | none: Missing | dcc-b08: Shallow |
| Values and goals | 2 (1, 1, 0) | 0 | cc-07 (data-ai) | all-b02, all-b04: Shallow | Shallow |
| Technical depth of your own work | 2 (1, 1, 0) | 0 | ae-p01 | pm-s01: Shallow | dcc-b11: Shallow |
| Bad news and escalation | 2 (2, 0, 0) | 0 | pm-s02, ep-02 | pm-s02: Covered | dcc-b03: Covered |
| Working under pressure, speed | 1 (0, 1, 0) | 2 (1, 1, 0) | cc-01, dcc-b16 | none: Missing | dcc-b16: Covered |
| Disagreement with a manager, lead or stakeholder | 1 (1, 0, 0) | 4 (4, 0, 0) | pm-s04 | Covered | dcc-b13: Covered |
| Giving or receiving feedback | 1 (0, 0, 1) | 1 (1, 0, 0) | cb-04, sef-p07 (receiving only) | none: Missing | none: Missing |
| Difficult customer | 1 (1, 0, 0) | 4 (3, 1, 0) | p05, sup-b17, sup-b01 | pm-s11 nearest: Shallow | dcc-b05 nearest: Shallow |
| Conflict among others (hypothetical) | 1 (0, 0, 1) | 0 | none | Missing | Missing |
| Vendor or supplier failure | 0 | 3 (3, 0, 0) | dcc-b23, pm-s06 | pm-s06: Covered | dcc-b23: Covered |
| Budget and schedule | 0 | 2 (0, 2, 0) | pm-s02 | Shallow | dcc-b17: Shallow |
| Supplier negotiation | 0 | 2 (2, 0, 0) | dcc-b18 | none: Missing | dcc-b18: Covered |
| Difficult conversation | 0 | 1 (1, 0, 0) | ep-02 | pm-s02: Covered | dcc-b03: Covered |
| Results in numbers | 0 | 1 (1, 0, 0) | cb-06 | pm-s08: Covered | dcc-b21: Covered |
| Situational | 0 | 1 (0, 1, 0) | pm-hiring table | Shallow | none: Missing |

What the counts show:

- No behavioral prompt has a follow-up chain. Each has `look` and `avoid` lists, and the solutions and bi-ae prompts are the most complete. The follow-ups live in other texts: `y-stories` (support guide) lists five generic follow-ups and has two of its own, `stories` and `manager` (solutions guide) have three each, and `network#stories` says to keep the exact setting name. A reader on the behavioral page does not see them.
- The pm prompts most often lack a lesson (pm-s01, pm-s03, pm-s05, pm-s07, pm-s08, pm-s10, pm-s11 and pm-s12 do not ask what you learned or would do differently) and a number (pm-s02, pm-s03, pm-s04, pm-s06, pm-s07, pm-s09, pm-s10 and pm-s12 do not ask for one).
- The most frequent pm question after "why us", the project walkthrough, is the pm prompt with the least guidance: pm-s01 asks for no lesson, no stakeholders and no trade-off.
- Leading people is the only common type with no Covered row anywhere.

## 5. The 10 most frequent question types among the dated rows

Six types are tied at 4 dated rows. Difficult stakeholder and competing priorities take places 9 and 10 because each also has 4 unclear-date rows. The other four (why leaving, strengths and weaknesses, ethics, AI use) follow the table.

| Rank | Question type | Dated rows | Site score (dated rows) | Prompt id | Story that answers it (story bank heading), or the story still needed |
|---|---|---|---|---|---|
| 1 | Why this company or role | 12 | 7 Covered, 5 Shallow | all-b04, with all-b01 step 3 for "why this kind of job" | A prepared answer, not a story. Proof sentence from [Leadership] Technical lead and product owner at Proptimal (program roles) or [Capacity] Platform capacity at Volvo Cars (capacity roles). Still needed: one real moment when planning or coordinating was the part of a project you liked best. |
| 2 | Complex or proudest project, end to end | 11 | 8 Covered, 3 Shallow (pm-s01 Shallow for pm) | ae-p01 (bi-ae); pm-s01 (pm) | [Leadership] Technical lead and product owner at Proptimal, told with the figures from the other Proptimal stories. Fits with a change: scope, one risk, the measures tracked, one trade-off, one thing you would change. |
| 3 | Conflict with a coworker or team | 8 | 5 Covered, 3 Shallow (Shallow for pm and dc-capacity) | sef-p01 (solutions), sup-b16 (support) | None fits. Still needed: a time you and a teammate or another team disagreed on how to do the work, and how it ended. |
| 4 | Mistake or failure | 6 | 5 Covered, 1 Shallow | pm-s09; dcc-b04 | [Data Accuracy] Lost rows in the Proptimal extraction pipeline, only if the lost rows came from your own earlier work. Otherwise still needed: a mistake of your own that affected other people. |
| 5 | Obstacle or hard problem solved | 6 | 6 Covered (Shallow for pm) | ae-p05, dcc-b16 | [Data Accuracy] Lost rows in the Proptimal extraction pipeline. Fits well; add the first wrong idea about the cause. |
| 6 | Leading people | 5 | 3 Shallow, 2 Missing | sup-b11 (nearest) | [Leadership] Technical lead and product owner at Proptimal. Fits with a change: one real coaching moment, and an honest line on what you have not done as a manager. |
| 7 | A change you led, process improvement | 5 | 4 Covered, 1 Shallow | pm-s08; dcc-b21 | [Automation] Validation automation at Stampin' Up! (50%) or [Efficiency] Support processing time at Volvo Cars (90%). Fits well; add how people adopted it. |
| 8 | Teamwork and collaboration | 5 | 3 Covered, 2 Shallow | sup-b09, sup-b11 (support) | [Community] Guiding the Aden/Hive open-source project. Fits with a change: one contributor and what changed for them. |
| 9 | Difficult stakeholder | 4 | 4 Covered (Shallow for pm) | p05 (solutions, support); dcc-b14 | None fits. Still needed: a stakeholder or customer who disagreed with your plan or was unhappy. |
| 10 | Competing priorities | 4 | 2 Covered, 2 Shallow (Missing for pm) | dcc-b15 | None fits. Still needed: a time several requests or projects competed, and how you chose. |

Also at 4 dated rows: why leaving (4 Covered, all-b01; a prepared answer), strengths and weaknesses (4 Shallow, all-b03; a strength from [Data Accuracy] or [Efficiency], and a real weakness still needed), ethics hypotheticals (1 Covered, 2 Shallow, 1 Missing; [Agentic] Human-in-the-loop LLM agent at Proptimal fits the AI questions) and AI use (2 Covered, 2 Shallow; [Agentic], [Efficiency] and [Cost] fit well).

## 6. Story map: which story-bank story answers each question type

The story bank has 14 stories, all technical wins. Labels below are the headings in `career-data/interview-prep/story-bank.md`. "Fits with a change" says what to add; anything added must be true, so where only the owner can say whether an event happened, the row says so. Where no story fits, the story still needed is described as a kind of real event.

| Question type (dated + unclear) | Best story | Fit | What to add, or the story still needed |
|---|---|---|---|
| Why this company or role (12 + 4) | Not a story: all-b04. Proof from [Leadership] Technical lead and product owner at Proptimal, or [Capacity] Platform capacity at Volvo Cars | Fits with a change | The proof needs a number, and neither story has one in cv.md; use a Proptimal figure such as 40 to 301 rows. Still needed for "why program management": a real moment when planning or coordinating was the part you liked best. |
| Complex or proudest project (11 + 2) | [Leadership] Technical lead and product owner at Proptimal, with the results of [Data Accuracy] Lost rows in the Proptimal extraction pipeline, [Finance] Excel export for a financial modeling platform, [Agentic] Human-in-the-loop LLM agent at Proptimal and [Cost] Prompt caching at Proptimal | Fits with a change | Scope (the 4 engineers, the users, how long), one risk and the response, the measures you tracked, one trade-off and the option turned down, one thing you would change. Chain 30: a story with no team scope can be judged too small. For capacity roles, [Capacity] Platform capacity at Volvo Cars, with a number if you have one. |
| Conflict with a coworker or team (8 + 7) | none | Does not fit | Still needed: a real time you and a teammate or another team disagreed about how to do the work, what you said in the hard conversation, and how it ended. The Proptimal lead story's reflection ("Written specs keep work moving when people want different things") hints that such moments happened; only the owner can say. |
| Obstacle or hard problem solved (6 + 8) | [Data Accuracy] Lost rows in the Proptimal extraction pipeline | Fits well | Add the first idea about the cause that was wrong and the fact that showed it (note 38 asks for how you found the cause). |
| Mistake or failure (6 + 6) | [Data Accuracy] Lost rows in the Proptimal extraction pipeline | Fits with a change, only if the lost rows came from your own earlier design or code | Say your part in the cause, who relied on the rows, how fast you told them, and the check you added (the story's reflection names one). If the cause was not yours, still needed: a real mistake of your own that affected other people. |
| Leading people (5 + 2) | [Leadership] Technical lead and product owner at Proptimal | Fits with a change | One real coaching moment: someone on the team who was stuck or behind, what you did, and what they could do afterwards. For "have you actually managed one?" (chain 28), say plainly what the role was: a technical lead who assigned work and reviewed code. |
| A change you led, process improvement (5 + 2) | [Automation] Validation automation at Stampin' Up!; [Efficiency] Support processing time at Volvo Cars | Fits well | How people adopted the change and who had to agree. For chain 5, why it was controversial, if it was. |
| Teamwork and collaboration (5 + 1) | [Community] Guiding the Aden/Hive open-source project | Fits with a change | One contributor you worked with, a review that was hard, and what changed for them. |
| Difficult stakeholder (4 + 4) | none | Does not fit | Still needed: a real stakeholder or customer who disagreed with your plan or was unhappy, and how it ended. [Agentic] Human-in-the-loop LLM agent at Proptimal fits only if someone really pushed for letting the model produce the numbers. |
| Competing priorities (4 + 4) | none | Does not fit | Still needed: a real week or quarter when several requests or projects competed, the rule you used, what you dropped and who you told. |
| Why leaving (4 + 1) | Not a story: all-b01 | Not a story | One result as proof, from any story with a figure. |
| Strengths, weaknesses (4 + 0) | Strength: [Data Accuracy] Lost rows in the Proptimal extraction pipeline, or [Efficiency] Support processing time at Volvo Cars | Fits well for a strength | A weakness needs a real moment when it showed; none is in the bank. |
| Ethics, hypothetical (4 + 0) | [Agentic] Human-in-the-loop LLM agent at Proptimal | Fits with a change, for the AI questions (rows 8, 110) | Say what could go wrong if the model produced the numbers, and who would be hurt. Gifts, an auditing customer and a colleague's untrue claim (rows 29, 109, 171) need a decision rule, not a story. |
| AI use (4 + 0) | [Agentic] Human-in-the-loop LLM agent at Proptimal; [Efficiency] Support processing time at Volvo Cars; [Cost] Prompt caching at Proptimal | Fits well | For chain 26 (AI adoption measures), say how the 90% and the 69% were measured, and over what period. |
| Decision with incomplete data (3 + 3) | [Agentic] Human-in-the-loop LLM agent at Proptimal (the design choice); [Fine-Tuning] Patent classification at UC Berkeley Haas | Fits with a change | The options you weighed, what you did not know yet, and what would have shown you were wrong. |
| Risk (3 + 1) | [Agentic] Human-in-the-loop LLM agent at Proptimal | Fits with a change | How likely and how bad you judged wrong model numbers, who owned the risk, and whether it happened. [Deployment] Cancer-detection model on AWS fits a question on how a model was validated. |
| Adapting to change (3 + 0) | [Leadership] Technical lead and product owner at Proptimal | Fits with a change, only if a goal really changed midway | What changed, what you kept and what you threw away, how you told people. |
| Tell me about yourself (3 + 0) | Not a story: all-b02. "Before" uses two results, for example [Efficiency] Volvo (90%) and [Data Accuracy] Proptimal (40 to 301 rows) | Not a story | |
| Missed or at-risk deadline (3 + 0) | none | Does not fit | Still needed: a real date you were going to miss, when you told people, and what you offered. |
| Initiative and ownership (3 + 0) | [Community] Guiding the Aden/Hive open-source project; [Automation] Validation automation at Stampin' Up! | Fits with a change | Say why it was not formally yours, if that is true. If not, still needed: a real problem outside your job that you fixed or got fixed. |
| Influence without authority (2 + 5) | [Community] Guiding the Aden/Hive open-source project | Fits with a change | One contributor or maintainer who pushed back, and how you got agreement without authority. |
| Ambiguity (2 + 2) | [Leadership] Technical lead and product owner at Proptimal (requirements turned into specs) | Fits with a change | What was unclear, the first small step, and how you checked your assumptions. |
| Above and beyond (2 + 1) | [Finance] Excel export for a financial modeling platform (checked against IronCalc recalculation); [Standards] Normalized CVE database at CrowdStrike | Fits well | Who relied on the result, and what the check caught, if anything. |
| Communicating with stakeholders (2 + 1) | [Reporting] KPI dashboards for Aden | Fits with a change | Who read the dashboards and what they decided. For chain 10, how the same point changed for engineers and for leaders. |
| Learning fast (2 + 0) | [Fine-Tuning] Patent classification at UC Berkeley Haas; [Capacity] Platform capacity at Volvo Cars | Fits with a change | How little you knew at the start, how you learned, how long it took. |
| Values and goals (2 + 0) | [Community] Guiding the Aden/Hive open-source project | Fits well for "a community you care about" (row 18) | Goals are a prepared answer. |
| Technical depth of your own work (2 + 0) | [Agentic] Human-in-the-loop LLM agent at Proptimal; [Data Accuracy] Lost rows in the Proptimal extraction pipeline | Fits well | Be ready to draw it and to name the decisions you made yourself (chain 2). |
| Bad news and escalation (2 + 0) | none | Does not fit | Still needed: a real time you told a manager or customer something they did not want to hear. |
| Working under pressure, speed (1 + 2) | none | Does not fit | Still needed: a real incident, launch or deadline when you had to act before all the facts were in (note 38, story 6). |
| Disagreement with a manager, lead or stakeholder (1 + 4) | none | Does not fit | Still needed: a real time you disagreed with your manager or lead, said so with evidence, and then supported the decision, best of all one you lost. |
| Giving or receiving feedback (1 + 1) | [Community] Guiding the Aden/Hive open-source project (review feedback to outside contributors) | Fits with a change, for giving feedback | One review that was hard to give and how it landed. Still needed for receiving: real feedback on your own work that you disagreed with at first. |
| Difficult customer (1 + 4) | none | Does not fit | Still needed: a real unhappy customer or user. [Efficiency] Volvo is about support processing time, not about a customer. |
| Conflict among others, hypothetical (1 + 0) | Not a story: a method answer | Not a story | |
| Vendor failure, negotiation, budget (0 + 7) | [Cost] Prompt caching at Proptimal, for cost | Fits with a change, for cost questions | Still needed for procurement roles: a real negotiation you took part in, and a real vendor or service that let you down (dcc-b23 counts a cloud provider or a data vendor as a supplier). |

## 7. Gaps to fill on the site, most frequent first

Each entry names the prompt to add or deepen, its follow-up chain (the opening question, then probes taken from the chains in section 2 of the bank, with what a good answer holds at each level) and its roles. New shared prompts take ids from all-b05 on. Prompts for one role follow that role's pattern (pm-s13, dcc-b26). None of this has been applied; the site is unchanged.

A structural point first. `behavioral.js` has no field for follow-ups. Adding one, for example `next: [{ q, a }]` as the interview guides already use, would let every prompt below carry its chain. The guides' existing follow-ups (`y-stories`, `se#stories`, `se#manager`) could then be reused instead of written again.

### G1. Why this company or role (12 dated, 4 unclear; 5 Shallow)

Deepen all-b04 (all roles). Chain:
1. Opening: "Why do you want to work here, in this job?" Good answer: the three sentences the prompt already asks for.
2. Chain 8: "Why change, if you are happy where you are?" Good answer: one true sentence on why you are looking (for the owner, the layoff answer, all-b01), then back to this job.
3. Chain 8 and chain 4: "Have you read our culture memo?" or "How does that connect to our mission and values?" Good answer: one value in the employer's own words, and one story that shows it.
4. Row 120 (asked by nearly every interviewer): the same question from the next interviewer. Good answer: a second true reason (the team, the product, the customers), not the first one again.

Add **all-b05**: "Your background is in data and AI engineering. Why this kind of job?" Roles: pm, dc-capacity, dc-tech, analyst, bi-ae, data-ai, devops. Support and solutions already have p12, `y-why` and `se#why`. Chain:
1. Opening. Good answer: one real moment when the planning, coordinating or analysis part of a project was the part you liked best, and what you did in it.
2. Chain 13: "What exact product? What was your last launch like?" Good answer: the product, your part in it, and one result.
3. Chain 8: "Why change now?" Good answer: what you did to check that you want this work (a course, a project, talking to people in the job), and one thing you know you will give up.

Rows: 11, 51, 118, 125, 182; the startup row (118) and the government row (182) need one line each on the setting (pace and ownership; a public mission).

### G2. Complex or proudest project, end to end (11 dated; Shallow for pm, nothing for dc-capacity)

Add **all-b06**: "Walk me through the most complex project or program you led, end to end." Roles: all. pm-s01 can stay as the planning probe or be folded into it. Chain:
1. Opening, in two minutes. Good answer: the goal, the scope (people, teams, months), your own role, and the result with a number.
2. Chain 17: "How did you handle planning and coordination? How did you deal with risks?" Good answer: how you broke down the work, the main dependency, how you tracked it, one risk and the response you chose.
3. Chain 23: "What KPIs did you use? How did you judge the program's performance?" Good answer: the measures set before the start, the values at the end, and the one that was missed.
4. Chain 14: "Tell me about a difficult engineering manager you worked with, and the technical trade-offs you made." Good answer: what that person wanted, told fairly; one trade-off and the option turned down, with its cost.
5. For technical retrospective rounds, chain 2: "Draw the architecture. What did you decide yourself?" Good answer: five boxes or fewer, the data flow, and two decisions that were yours.
Add a line on scope from chain 30: a story where you alone did the work can be judged too small at senior levels.

### G3. Conflict with a coworker or team (8 dated, 7 unclear; Shallow for pm and dc-capacity)

Add **all-b07**: "Tell me about a conflict with a coworker or another team. How did it end?" Roles: all. Chain:
1. Opening. Good answer: the disagreement in one sentence, and each side's goal told fairly.
2. Chain 7: "How did you handle the tough discussion? What was the resolution?" Good answer: what you said, in your own words, what you asked and listened for, and what was agreed, by whom.
3. Chain 3: "How do you resolve conflicts with internal partners? How do you work with product managers in particular?" Good answer: your usual steps (meet one to one, agree on the goal, bring data, escalate together to the shared leader only after that), then one example.
4. Chain 12 and row 136: "Tell me about a time someone failed you" or "a conflict that could not be resolved." Good answer: what you did to help their choice work, and the working relationship afterwards, with no "I told you so."

### G4. Mistake or failure (6 dated; 1 Shallow, plus `pm-tpm-questions.md` row 104)

Deepen pm-s09 and dcc-b04, and give the same chain to the other mistake prompts (ana-b02, p03, cc-02, dct-b02, sef-p05). Roles: all, through those prompts. Chain:
1. Opening: "Tell me about a mistake you made." Good answer: the mistake in one plain sentence, who it affected, and how fast you told them.
2. Chain 9: "What exactly happened? What was your role?" Good answer: the step-by-step version of the part you would rather skip, rehearsed. The Apple interviewer pressed on what the candidate moved past quickly.
3. Chain 32: "What did you learn? What would you do differently?" Good answer: one change you made, and a later time you used it.
4. Chain 12: "Now tell me about a time someone failed you." Good answer: a second, short story, ready in advance.
`pm-tpm-questions.md` chain 6 (20 to 25 minutes on one failure story, about three follow-ups per answer) argues for a tip: prepare one failure story to the depth of these four levels.

### G5. Leading people (5 dated, 2 unclear; plus C64, C82, C83, Q48, U53; no Covered row)

Add **all-b08**: "Tell me about leading a team. Describe a time someone on it was struggling, and what you did." Roles: all except dc-tech. Add an about-you line to it, or a separate short prompt: "How would you describe your leadership style?" (C82, Q48). Chain:
1. Opening. Good answer: your real role and the team size (a technical lead is not a people manager; say which you were), and what the person struggled with.
2. Chain 6: "What was the problem? Did you work with the person first or let them go? How did it affect the team?" Good answer: the expectation you set, the help you gave and by when, what changed, and how the rest of the team saw it.
3. Chain 28: "Have you actually done this?" Good answer: an honest yes or no. If no, what you have done that comes closest, and how you would handle it.
4. Rows 91 and 179: "How do you keep people motivated?" Good answer: one thing you did for one person, and what they did next.

### G6. A change you led (5 dated; row 176 Shallow)

Deepen pm-s08 and dcc-b21 (pm, support, devops, dc-capacity). Chain 5:
1. Opening: "Tell me about a big change you wanted to make across teams, and how you went about it." Good answer: the old cost, measured, and the change.
2. "What challenges did you run into? How did you manage stakeholders and dependencies?" Good answer: who had to agree, who resisted and why.
3. "Why was it controversial? What did you do differently from people who tried before?" Good answer: what earlier attempts missed, and the first small step you took.
4. "What was the outcome?" Good answer: the measured saving, and what you would change.
Add a probe from row 137: "Tell me about a change that was needed but not worth the effort." Good answer: how you weighed cost against benefit, and who agreed.

### G7. Teamwork and collaboration style (5 dated; rows 7 and 132 Shallow; Q63)

Add **all-b09**: "How would you describe the way you work with others, and the kind of team you do your best work in?" Roles: all. Chain:
1. Opening. Good answer: two or three habits, each with a one-line example.
2. Chain 3: "How do you work with product managers (or engineers, or the business) in particular?" Good answer: what that role needs from you, and how you give it.
3. Chain 1: "How do you usually keep everyone aligned?" Good answer: one plan, one place for the facts, a fixed time for updates (the sup-b09 list).
Q63 (Micron group interview) adds splitting many tasks among peers; one line in the tip is enough.

### G8. Competing priorities, and two urgent projects (4 dated, 4 unclear; Missing for pm; row 106 in Ambiguity)

Add **all-b10**: "Tell me about a time two important projects needed you at once, and you could not do both." Roles: all; it gives pm its first priorities prompt. Chain:
1. Opening. Good answer: the two projects, what each would cost if late, and the rule you used.
2. Row 96: "What prioritization techniques do you use, and why is one better than another?" Good answer: one or two named methods you have used, and when each fails. The site teaches none yet, so this needs a short study item too, sourced before it is written.
3. Chain 24: "And if both are top priority?" Good answer: you take the trade-off to the person who owns both priorities, with the cost of each choice, instead of deciding silently.
4. Chain 15: "Why that number?" Good answer: where your estimate of the delay or the cost came from.
Row 180 (a roadmap, old technical debt against new work) and C86 (stakeholders with competing priorities, CoreSite) fit as further probes.

### G9. Strengths and self-assessment (4 dated, all Shallow; Q57, Q65)

Add **all-b11**: "What are your strengths, and why should we hire you?" Roles: all. Chain:
1. Opening. Good answer: two strengths, each with one result as proof, tied to the posting.
2. Row 6: "How would your supervisor rate you?" Good answer: what a former manager actually said or wrote, good and less good.
3. Row 181: "Where did you do well in these interviews, and where could you do better?" Good answer: one honest point each way, and what you would add now.
Link all-b03 for the weakness half.

### G10. Ethics hypotheticals (4 dated: 1 Covered, 2 Shallow, 1 Missing; Missing for pm and dc-capacity)

Add **all-b12**: "A situation where doing the right thing costs you or your company. What do you do?" with the four reported cases as variants: AI profiling of people entering a branch (row 8), a customer's gift (row 29), a process problem an auditing customer might see (row 109), a salesperson's untrue claim on a call (row 171). Roles: all. Chain:
1. Opening. Good answer: ask one clarifying question, state your decision, and the rule behind it (the employer's code of conduct, the law, honesty with the customer).
2. Chain 29: "What if the risk is inferred from looks or clothing rather than known facts?" Good answer: where the line is and why, said plainly.
3. Chain 27: "How do you balance transparency with protecting the company?" Good answer: tell the facts, not guesses; bring in your own leaders before or right after; never hide a known problem.
4. "Have you been in a situation like this?" (row 172's pattern). Good answer: a short real story if there is one (sef-p03, sup-b13), or say there is none.
The choice drills pm-p05 and pm-p10 can be linked from it.

### G11. AI use (4 dated: 2 Covered, 2 Shallow; Missing for pm and dc-capacity)

Add **all-b13**: "How do you use AI in your work, and how do you know it helped?" Roles: all. Chain:
1. Opening. Good answer: one real task, the tool, and how you checked the output (sup-b07's list).
2. Row 28: "Have you worked on AI agents?" Good answer: one project, what the agent may do and what a person approves.
3. Chain 26: "What metrics did you track for AI adoption? How did you show success?" Good answer: a measure set before the start (time per task, error rate, cost per run), the before and after values, and over what period.
Link the subject `ai-tools` for the rules on AI in interviews.

### G12. Decisions: the process behind them (row 117 Shallow; pm-s05 Shallow for pm)

Deepen pm-s05 and sup-b10 (pm, support), and give dc-capacity the same chain through dcc-b11. Chain 22:
1. Opening: "How do you make decisions and back them up?" Good answer: one decision, the options, the data and its gaps.
2. "What processes do you use, and why did you set them up?" Good answer: a named practice you really used (a decision log, a written proposal, a DACI), and what went wrong before you used it. pm-stakeholders already defines DACI.
3. `pm-tpm-questions.md` row 59: "Tell me about a major decision you made without consulting anyone." Good answer: why it could not wait, and who you told right after.

### G13. Missed or at-risk deadline: defending the numbers (row 122 Shallow)

Deepen pm-s02 and dcc-b02. Chain:
1. Opening: "If you are not going to meet the deadline, how do you manage it?" Good answer: the pm-stakeholders 60-second answer (early, in writing, with options).
2. Chain 15: "Why 90 rather than 95? How do you decide those numbers?" Good answer: where each number in your recovery plan comes from (a schedule model, past velocity, a vendor date), and how sure you are.
3. Chain 9: "What exactly happened? What was your role?" Good answer: your own part in the slip.

### G14. Ownership under pressure (row 116 Shallow)

Deepen pm-s12 and dcc-b01. Chain 21:
1. Opening: "Tell me about a time you took ownership of a project you were not responsible for." Good answer: why it needed an owner and why you.
2. "How did you handle the ambiguity?" Good answer: the first safe step and the assumptions you wrote down.
3. "What did you do about a last-minute blocker?" (the interviewer kept adding more). Good answer: the blocker, the options, who you told, the call you made. Practice it with a partner who keeps adding problems.

### G15. Influence: when asking does not work (row 123 Shallow)

Deepen pm-s03 (pm, support, devops) and dcc-b14. Chain 16:
1. Opening: "You need help from a team you do not usually work with, and they will not help. What do you do?" Good answer: learn their priorities, make the ask small and clear, show what is in it for them.
2. "What if that still does not work?" Good answer: the next step on a ladder you can name: a meeting with their lead, together; the cost of the delay in writing to the leader you share; a change to your own plan so you need less from them.
3. "And if that does not work either?" Good answer: escalate with the four parts pm-stakeholders gives (why it matters, the details, what you tried, what you need), tell them first, and accept the decision.

### G16. One message for engineers and for leaders (row 127 Shallow; `pm-tpm-questions.md` row 40 Missing; Missing for pm)

Add **all-b14**: "Tell me about a time you explained the same problem to engineers and to leaders." Roles: all. Chain:
1. Opening. Good answer: the news, and what each audience needed to decide.
2. Chain 10: "How did you talk to engineering versus leadership?" Good answer: the concrete changes: for leaders, the decision and the date first; for engineers, the cause and the plan.
3. `pm-tpm-questions.md` row 40: "How do you change your technical depth when you switch between programs?" Good answer: how you find out what each group already knows.

### G17. Smaller gaps

- **Learning fast** (row 131 Shallow; Missing for pm): add pm to p08's roles, and add the probe "What is the best advice you have received about this work?" (row 131).
- **Values and goals** (row 85 Shallow; C83, U54 Missing): add to all-b02 a probe "What are your personal goals?" and "Do you want a managerial or a technical track?" Good answer: a direction this job leads to, said honestly.
- **Working under pressure** (row 76 Shallow; Missing for pm): add pm to dcc-b16's roles, and add chain 4's probe "How does that connect to our mission and values?" to the shared chains. The employer list on the behavioral page has no entry for Meta, Apple, Nvidia, Netflix, Stripe, Intel or Anduril, the employers behind most dated rows; adding them would need their values pages read first.
- **Giving hard feedback** (row 30 Missing): add **all-b15**: "Tell me about a time you had to give someone negative feedback." Chain: what you saw and why it mattered; chain 9's "What exactly did you say?"; chain 31's "How did it land, and what did you learn?" Roles: all.
- **Conflict between senior leaders** (row 135 Missing): add **pm-s13** (pm; the program role meets it most): "Two senior leaders disagree, and your program needs a decision. What do you do?" Chain 18: "How would you bring in the leadership layer below them?" Good answer: meet each one alone, write the options and their costs on one page, agree with both on who decides, and bring their staff in to work out the details.
- **Budget, scope and schedule** (rows 142 and 192 Shallow, unclear date only): add **pm-s14** (pm) or **dcc-b26** (dc-capacity): "Tell me about a project that went over budget or scope. What did you do?" Chain 15 ("How did you decide those numbers?") and chain 23 ("What did you measure?"). Lower priority: no dated report.
- **Hypotheticals in general** (row 172 Shallow): pm-hiring's "Three kinds of question" table gives the method; a tip on the behavioral page could add "then say whether you have been in one."

### G18. Role reach: prompts that are Covered but hidden from pm or dc-capacity

These need no new text, only a role added to an existing prompt:

| Type | Prompt to open | Add role |
|---|---|---|
| Difficult stakeholder (4 dated, 4 unclear) | p05 | pm, dc-capacity |
| Obstacle or hard problem (6 dated, 8 unclear) | dcc-b16 (or ae-p05) | pm |
| Adapting to change (3 dated) | sef-p04 | pm, dc-capacity |
| Decision with incomplete data (3 dated, 3 unclear) | sup-b10 | pm, dc-capacity |
| Above and beyond (2 dated) | dcc-b10 | pm |
| Teamwork: helping a colleague (row 4) | sup-b11 | pm, dc-capacity |
| Ambiguity (2 dated) | pm-s10 | dc-capacity |
| Communicating with stakeholders (2 dated) | dcc-b22 | pm |
| Supplier negotiation (unclear date only) | dcc-b18 | pm |

## 8. Stories the owner still needs, most important first

Each is a kind of real event. None was drafted, and none should be until the owner names a real one. The order weighs how many dated and unclear-date rows each story would answer, and whether pm and dc-capacity readers have any prompt for it.

1. **A conflict with a coworker or another team, and how it ended.** Answers: conflict with a coworker or team (8 + 7), teamwork (5 + 1), a colleague who failed you (rows 129, 191), and most "how do you resolve conflicts" questions. Note 38's first story covers this one and the next.
2. **A disagreement with your manager or lead, said with evidence, then supported; best of all one you lost.** Answers: disagreement with a manager or lead (1 + 4), difficult stakeholder when the stakeholder is senior (row 70), influence (row 102), and the controls row C66. It is also the weakest Leadership Principle in the owner's practice runs (AGENTS.md), so it serves Amazon too.
3. **A mistake of your own that affected other people, what it cost, and what you changed.** Answers: mistake or failure (6 + 6, plus C36, Q72 and `pm-tpm-questions.md` rows 67, 95, 104), and the weakness answer (all-b03). [Data Accuracy] Lost rows can serve only if the cause was the owner's own.
4. **A date or commitment you were going to miss: when you told people and what you offered.** Answers: missed deadline (3, plus C27), bad news and escalation (2), the failure rows that end in a missed date (rows 15, 59, 126), and budget and schedule (rows 142, 192).
5. **A stakeholder or customer who was unhappy or hard to work with.** Answers: difficult stakeholder (4 + 4), difficult customer (1 + 4, plus `pm-tpm-questions.md` row 101), and "how do you work with customers under stress" (row 105).
6. **A time several projects or requests competed, and how you chose.** Answers: competing priorities (4 + 4, plus C67, C85, C86 and `pm-tpm-questions.md` row 92), and chain 24's two high-priority projects.
7. **Acting under pressure before all the facts were in: an incident, a launch or a deadline.** Answers: working under pressure (1 + 2), decision with incomplete data (3 + 3), and "moved fast" (row 76). Note 38's sixth story.
8. **A person on your team who was stuck or behind, and what you did.** Answers: leading people (5 + 2, plus C64, Q48 and U53), and helping a colleague (row 4). Built on [Leadership] Technical lead and product owner at Proptimal only if the event is real.
9. **A goal or requirement that changed halfway through, and what you kept and threw away.** Answers: adapting to change (3, plus Q17), ambiguity (row 106), and the pivot chain (chain 11).
10. **Hard feedback you gave, and feedback on your own work you disagreed with at first.** Answers: giving or receiving feedback (1 + 1, plus Q47).
11. **For procurement and supply roles: a negotiation you took part in, and a vendor or service that let you down.** Answers: supplier negotiation, vendor failure (0 + 5 in the bank, plus U17, U55, C90 and `pm-tpm-questions.md` row 64). No dated report, so lower in this list, but note 38 names it as needed for procurement.
12. **For the data center technician role: a time you followed a procedure or stopped work for safety.** Not in the bank (it holds no dated safety question), but note 38 names it, and dct-b01 and dct-b03 ask for it.

Existing stories to deepen first, because they already carry real figures: [Data Accuracy] Lost rows in the Proptimal extraction pipeline (add how you found the cause), [Efficiency] Support processing time at Volvo Cars (add how you learned the real need and how the 90% was measured) and [Leadership] Technical lead and product owner at Proptimal (add a situation, a result and a coaching moment). These are the three that note 38 lists, and together with the Proptimal figures they also give the project walkthrough of G2.

## 9. Limits of this check

- The scores are judgment calls against the four probe families, made by one reader. A stricter rule (all four families required) would make most rows Shallow, because only pm-s02, pm-s04, pm-s06 and pm-s09 among the pm prompts ask for all four.
- The pm and dc-capacity reach in section 4 is judged by type, not row by row, so those counts are approximate.
- Choice drills and guide texts were read but did not change a score.
- The bank leans on big technology program loops (95 of 121 dated rows come from one candidate-report site), so the type ranking describes those loops best and the owner's local employers least, as the bank itself says.
- No site file and no story was changed. The story map uses only `story-bank.md` and the public notes; the owner's private story audit was not read or used.

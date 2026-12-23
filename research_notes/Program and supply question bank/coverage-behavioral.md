# Behavioral prep coverage: the site against reported non-Amazon questions

Checked on 2026-12-23. Work in progress: the scoring tables follow.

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

(Sections to follow: rows from the other three files, rollups, top 10, story map, site gaps, story gaps.)

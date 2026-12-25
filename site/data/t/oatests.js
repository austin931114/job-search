// Term cards, primary topic Online tests and screens. Same fields as in the other term files.
window.GLOSSARY = (window.GLOSSARY || []).concat([
 {
  "id": "online-assessment",
  "term": "Online assessment",
  "topic": "oatests",
  "match": [
   "online assessment",
   "online assessments",
   "online test",
   "online tests"
  ],
  "short": "A test you take on your own computer as an early hiring screen, such as a coding test, a timed reasoning test, a survey or a recorded video.",
  "more": "The platform scores it, and the employer sees the result and any flags. Each platform has its own rules on time, retakes, AI tools and proctoring, so read the invitation and the onboarding screen before you start. Most vendors say a person makes the hiring decision, and flags go only to the employer that ran the test.",
  "ex": "A CodeSignal coding test for Capital One, or Amazon's work style survey and work sample simulation.",
  "vs": "A take-home is a longer task that people score against the role, with only a deadline. An online assessment is usually shorter, and the platform scores it first.",
  "test": "For your next invitation, can you name the platform, the time limit, the retake rule and the AI rule?",
  "see": [
   "proctoring",
   "retake-cooldown",
   "take-home",
   "work-sample-simulation"
  ],
  "topics": [
   "oatests"
  ],
  "roles": [
   "support",
   "pm",
   "analyst",
   "solutions",
   "data-ai",
   "dc-capacity",
   "dc-tech",
   "devops",
   "bi-ae"
  ],
  "imp": {
   "support": "more",
   "pm": "more",
   "analyst": "more",
   "solutions": "more",
   "data-ai": "more",
   "dc-capacity": "more",
   "dc-tech": "more",
   "devops": "more",
   "bi-ae": "more"
  },
  "from": [
   "oa-2026-12-23:online-assessment"
  ]
 },
 {
  "id": "proctoring",
  "term": "Proctoring",
  "topic": "oatests",
  "match": [
   "proctoring",
   "proctored"
  ],
  "short": "A test platform's own watch for cheating: webcam pictures, screen capture, a locked browser, or tracking of pastes and tab switches.",
  "more": "The employer picks how much to switch on, and some of it starts on: HackerRank's paste and tab tracking is on by default. CodeSignal's proctored tests take a face photo and a government photo ID before the timer starts, then record camera, microphone and screen. Only CodeSignal reviews those recordings, and it deletes them within 15 days. On most other platforms, a flag goes to a person at the employer, who decides.",
  "ex": "HackerRank's Proctor Mode takes a screenshot every 15 seconds (every 5 after a suspicious event), turns copy and paste off, and allows one monitor. In tests that collect personal details, it also takes a webcam image every 5 seconds.",
  "vs": "A similarity check compares your finished code with other answers. Proctoring watches how you work while the test runs.",
  "test": "Which of these does your next test use: webcam, screen recording, a locked browser, paste tracking?",
  "see": [
   "suspicion-score",
   "similarity-check",
   "online-assessment"
  ],
  "topics": [
   "oatests"
  ],
  "roles": [
   "support",
   "pm",
   "analyst",
   "solutions",
   "data-ai",
   "dc-capacity",
   "dc-tech",
   "devops",
   "bi-ae"
  ],
  "imp": {
   "support": "more",
   "pm": "more",
   "analyst": "more",
   "solutions": "more",
   "data-ai": "more",
   "dc-capacity": "more",
   "dc-tech": "more",
   "devops": "more",
   "bi-ae": "more"
  },
  "from": [
   "oa-2026-12-23:proctoring"
  ]
 },
 {
  "id": "suspicion-score",
  "term": "Suspicion Score",
  "topic": "oatests",
  "match": [
   "Suspicion Score"
  ],
  "short": "CodeSignal's rating of how suspicious a test session looks, built from signals such as pastes and code similarity.",
  "more": "It draws on code similarity, suspicious pastes, language switches, copying the question text and retyping. CodeSignal's October 2026 update reportedly stopped flagging text pasted from the chat of Cosmo, its own AI assistant, but that page could not be read to confirm it, so don't count on it. The score goes to the employer, and a person makes the decision.",
  "ex": "You paste a helper function from your notes and switch from Python to Java halfway through: both feed the score.",
  "vs": "A similarity check looks only at the code. The Suspicion Score also weighs how you worked, such as pastes and language switches.",
  "test": "Name three things that raise a CodeSignal Suspicion Score.",
  "see": [
   "proctoring",
   "similarity-check"
  ],
  "topics": [
   "oatests"
  ],
  "roles": [
   "support",
   "pm",
   "analyst",
   "solutions",
   "data-ai",
   "dc-capacity",
   "dc-tech",
   "devops",
   "bi-ae"
  ],
  "imp": {
   "support": "less",
   "pm": "less",
   "analyst": "more",
   "solutions": "more",
   "data-ai": "more",
   "dc-capacity": "less",
   "dc-tech": "less",
   "devops": "less",
   "bi-ae": "less"
  },
  "from": [
   "oa-2026-12-23:suspicion-score"
  ]
 },
 {
  "id": "hidden-test-case",
  "term": "Hidden test case",
  "topic": "oatests",
  "match": [
   "hidden test case",
   "hidden test cases"
  ],
  "short": "An input that the platform runs your code on to grade it, where you never see the output it expects.",
  "more": "HackerRank gives credit for each hidden case passed and recommends 8 to 15 of them to employers. It says they target boundary values and error handling, so empty input, ties, duplicates, nulls and very large inputs are the usual traps. Its Run Code button runs the hidden cases too and shows your own output and debug prints, but not the expected output, unless the question setter turned that off. HackerRank suggests print statements for debugging them, and passing the sample cases you can see says little about the score.",
  "ex": "A function passes both sample cases but crashes on an empty list, so it fails every hidden case built on empty input.",
  "vs": "A sample case shows its input and expected output while you work. A hidden case never shows its expected output, and CoderPad says its graders differ from the checks you see.",
  "test": "Before you submit, can you name four inputs that the hidden cases probably use?",
  "see": [
   "edge-case",
   "partial-credit"
  ],
  "topics": [
   "oatests"
  ],
  "roles": [
   "support",
   "pm",
   "analyst",
   "solutions",
   "data-ai",
   "dc-capacity",
   "dc-tech",
   "devops",
   "bi-ae"
  ],
  "imp": {
   "support": "more",
   "pm": "less",
   "analyst": "more",
   "solutions": "more",
   "data-ai": "more",
   "dc-capacity": "less",
   "dc-tech": "less",
   "devops": "more",
   "bi-ae": "more"
  },
  "from": [
   "oa-2026-12-23:hidden-test-case"
  ]
 },
 {
  "id": "partial-credit",
  "term": "Partial credit",
  "topic": "oatests",
  "match": [
   "partial credit"
  ],
  "short": "Points for part of an answer, such as some test cases passed or some right options chosen.",
  "more": "Tests differ a lot here. HackerRank coding questions earn credit per hidden case passed, but its SQL questions are full marks or zero by default, unless an employer awards partial credit by hand. IKM gives partial credit for partial understanding but takes heavy losses on extreme wrong answers, and an Excel simulation task counts only if it is done exactly as asked.",
  "ex": "A HackerRank coding answer that passes 6 of 10 hidden cases earns credit for 6. A SQL answer with one column out of order earns nothing.",
  "vs": "No guessing penalty means a wrong answer costs nothing. Partial credit means a half-right answer earns something. A test can have one without the other.",
  "test": "For your next test, do you know whether a half-working answer earns any points?",
  "see": [
   "hidden-test-case",
   "adaptive-test"
  ],
  "topics": [
   "oatests"
  ],
  "roles": [
   "support",
   "pm",
   "analyst",
   "solutions",
   "data-ai",
   "dc-capacity",
   "dc-tech",
   "devops",
   "bi-ae"
  ],
  "imp": {
   "support": "more",
   "pm": "less",
   "analyst": "more",
   "solutions": "more",
   "data-ai": "more",
   "dc-capacity": "less",
   "dc-tech": "less",
   "devops": "more",
   "bi-ae": "more"
  },
  "from": [
   "oa-2026-12-23:partial-credit"
  ]
 },
 {
  "id": "percentile-score",
  "term": "Percentile score",
  "topic": "oatests",
  "match": [
   "percentile score",
   "percentile scores",
   "benchmark percentile"
  ],
  "short": "The share of a comparison group that scored below you, so the 84th percentile beats about 84 of every 100 test takers.",
  "more": "Speed tests report it next to the raw count, because a count means little alone. Criteria's CCAT norm group has a median of 24 right and a standard deviation of 7, so, assuming a normal spread, 31 right sits near the 84th percentile and 35 near the 94th; that is arithmetic, not a Criteria table. Employers set their own target ranges by job family.",
  "ex": "24 of 50 right on the CCAT is the middle of Criteria's norm group, about the 50th percentile.",
  "vs": "A raw score counts right answers. A percentile score says where that count falls among other test takers.",
  "test": "With a median of 24 and a standard deviation of 7, about what percentile is 31 right?",
  "see": [
   "norm-group",
   "cognitive-aptitude-test"
  ],
  "topics": [
   "oatests"
  ],
  "roles": [
   "support",
   "pm",
   "analyst",
   "solutions",
   "data-ai",
   "dc-capacity",
   "dc-tech",
   "devops",
   "bi-ae"
  ],
  "imp": {
   "support": "more",
   "pm": "more",
   "analyst": "more",
   "solutions": "more",
   "data-ai": "more",
   "dc-capacity": "less",
   "dc-tech": "less",
   "devops": "less",
   "bi-ae": "more"
  },
  "from": [
   "oa-2026-12-23:percentile-score"
  ]
 },
 {
  "id": "norm-group",
  "term": "Norm group",
  "topic": "oatests",
  "match": [
   "norm group",
   "norm groups"
  ],
  "short": "The large group of earlier test takers that your score is compared with.",
  "more": "Criteria's CCAT norm group is 106,740 adults, with a median of 24 right and a standard deviation (the typical spread around the middle) of 7. A percentile means something only next to its norm group. Criteria's public sample report suggests score ranges for 42 job families, such as 20 to 50 for IT Support and 24 to 50 for Data Analytics and Statistics, and employers can set their own.",
  "ex": "On the CCAT, 24 of 50 right is the median of Criteria's norm group, so finishing far short of 50 is normal.",
  "vs": "A target range is what one employer wants for one job. The norm group is who you are compared with.",
  "test": "What is the median CCAT score in Criteria's norm group?",
  "see": [
   "percentile-score",
   "cognitive-aptitude-test"
  ],
  "topics": [
   "oatests"
  ],
  "roles": [
   "support",
   "pm",
   "analyst",
   "solutions",
   "data-ai",
   "dc-capacity",
   "dc-tech",
   "devops",
   "bi-ae"
  ],
  "imp": {
   "support": "less",
   "pm": "less",
   "analyst": "less",
   "solutions": "less",
   "data-ai": "less",
   "dc-capacity": "less",
   "dc-tech": "less",
   "devops": "less",
   "bi-ae": "less"
  },
  "from": [
   "oa-2026-12-23:norm-group"
  ]
 },
 {
  "id": "adaptive-test",
  "term": "Adaptive test",
  "topic": "oatests",
  "match": [
   "adaptive test",
   "adaptive tests",
   "adaptive testing"
  ],
  "short": "A test that picks each next item from your answers so far, so different people can get different items.",
  "more": "Criteria's CTRS Express gives 12 adaptive items in about 5 minutes on average, SHL's Verify tests are adaptive, and IKM adapts too. Because the next item depends on your last answer, plan to answer each item once and move on: prep sites say Verify doesn't let you go back, but no SHL page says so. HireVue's games are adaptive as well, at under 20 minutes each.",
  "ex": "On CTRS Express, the difficulty adapts to your answers, with up to 60 seconds for an item.",
  "vs": "Wonderlic's cognitive items get harder as the test goes on, but that alone does not make a test adaptive. In an adaptive test, the next item depends on your answers.",
  "test": "On an adaptive test, should you plan to go back and change answers?",
  "see": [
   "cognitive-aptitude-test",
   "partial-credit"
  ],
  "topics": [
   "oatests"
  ],
  "roles": [
   "support",
   "pm",
   "analyst",
   "solutions",
   "data-ai",
   "dc-capacity",
   "dc-tech",
   "devops",
   "bi-ae"
  ],
  "imp": {
   "support": "less",
   "pm": "less",
   "analyst": "less",
   "solutions": "less",
   "data-ai": "less",
   "dc-capacity": "less",
   "dc-tech": "less",
   "devops": "less",
   "bi-ae": "less"
  },
  "from": [
   "oa-2026-12-23:adaptive-test"
  ]
 },
 {
  "id": "cognitive-aptitude-test",
  "term": "Cognitive aptitude test",
  "topic": "oatests",
  "match": [
   "cognitive aptitude test",
   "cognitive ability test",
   "cognitive test",
   "speed reasoning test",
   "CCAT"
  ],
  "short": "A short timed test of reasoning, with verbal, math, logic and spatial items, such as the CCAT, the Wonderlic or PI's cognitive test.",
  "more": "The CCAT gives 50 items in 15 minutes, and Wonderlic and PI give 50 in 12, so 14 to 18 seconds an item. Almost nobody finishes: fewer than 1% answer all 50 CCAT items, and the median is 24 right. The CCAT takes no points for wrong answers and PI counts only correct ones, so a guess beats a blank.",
  "ex": "Coinbase's 2024 hiring blog describes a test of about 30 minutes on cognitive ability and culture fit, for applicants who pass the screens, from a vendor it doesn't name.",
  "vs": "A personality questionnaire has no right answers and usually no clock. A cognitive aptitude test has right answers and a tight clock.",
  "test": "How many seconds an item does the CCAT allow, and does a wrong answer cost points?",
  "see": [
   "percentile-score",
   "norm-group",
   "adaptive-test"
  ],
  "topics": [
   "oatests"
  ],
  "roles": [
   "support",
   "pm",
   "analyst",
   "solutions",
   "data-ai",
   "dc-capacity",
   "dc-tech",
   "devops",
   "bi-ae"
  ],
  "imp": {
   "support": "more",
   "pm": "more",
   "analyst": "more",
   "solutions": "more",
   "data-ai": "more",
   "dc-capacity": "less",
   "dc-tech": "less",
   "devops": "less",
   "bi-ae": "more"
  },
  "from": [
   "oa-2026-12-23:cognitive-aptitude-test"
  ]
 },
 {
  "id": "forced-choice",
  "term": "Forced choice",
  "topic": "oatests",
  "match": [
   "forced choice",
   "forced-choice"
  ],
  "short": "A questionnaire format where you rank or pick among statements that all sound good, instead of rating each one on its own.",
  "more": "SHL's OPQ32r uses 104 blocks of three statements that you rank, untimed, in 15 to 25 minutes. The result shows your relative preferences, mapped to the job's competencies. As with any personality questionnaire, answer for how you behave at work.",
  "ex": "Rank three statements for how well they fit you: \"I finish what I start\", \"I enjoy meeting new people\", \"I plan my week ahead\".",
  "vs": "On a rating scale you can agree strongly with everything. Forced choice makes you put one statement first.",
  "test": "Do you rank by what the job seems to want, or by what is truest of you at work?",
  "see": [
   "work-style-assessment",
   "game-based-assessment"
  ],
  "topics": [
   "oatests"
  ],
  "roles": [
   "support",
   "pm",
   "analyst",
   "solutions",
   "data-ai",
   "dc-capacity",
   "dc-tech",
   "devops",
   "bi-ae"
  ],
  "imp": {
   "support": "less",
   "pm": "less",
   "analyst": "less",
   "solutions": "less",
   "data-ai": "less",
   "dc-capacity": "less",
   "dc-tech": "less",
   "devops": "less",
   "bi-ae": "less"
  },
  "from": [
   "oa-2026-12-23:forced-choice"
  ]
 },
 {
  "id": "game-based-assessment",
  "term": "Game-based assessment",
  "topic": "oatests",
  "match": [
   "game-based assessment",
   "game-based assessments",
   "gamified assessment",
   "gamified assessments"
  ],
  "short": "A hiring test made of short browser games that measure traits and some reasoning, instead of questions.",
  "more": "Harver, which absorbed pymetrics, runs 11 core games covering 14 traits plus 4 cognitive games. The trait games have no correct answer, so play as you naturally would, and use a laptop with a keyboard and a stable connection for the reaction-time games. You can take the pymetrics games once in 330 days, and other employers that use them get the same results in that time, so the first attempt is the one that counts.",
  "ex": "Criteria's Cognify: 3 games in about 10 minutes, where scoring considers more than correct answers.",
  "vs": "A cognitive aptitude test asks questions with right answers. Trait games show how you tend to act, and they have no right answer.",
  "test": "Before each game, did you read its instructions and play the practice round?",
  "see": [
   "cognitive-aptitude-test",
   "forced-choice",
   "accommodation-request"
  ],
  "topics": [
   "oatests"
  ],
  "roles": [
   "support",
   "pm",
   "analyst",
   "solutions",
   "data-ai",
   "dc-capacity",
   "dc-tech",
   "devops",
   "bi-ae"
  ],
  "imp": {
   "support": "less",
   "pm": "less",
   "analyst": "less",
   "solutions": "less",
   "data-ai": "less",
   "dc-capacity": "less",
   "dc-tech": "less",
   "devops": "less",
   "bi-ae": "less"
  },
  "from": [
   "oa-2026-12-23:game-based-assessment"
  ]
 },
 {
  "id": "one-way-video-interview",
  "term": "One-way video interview",
  "topic": "oatests",
  "match": [
   "one-way video interview",
   "one-way video",
   "recorded video interview"
  ],
  "short": "An interview where you record answers to set questions on your own, with nobody on the call, for the employer or its software to review later.",
  "more": "HireVue is the common one: 5 to 8 questions in 20 to 30 minutes, with preparation time and retakes set by the employer. Its AI scores the transcript of what you say, not your face, and you can opt out of AI scoring. UnitedHealth Group says a person, not AI, reviews its recorded answers.",
  "ex": "One Hilton report: 1 minute to prepare, 2 minutes to answer, and 3 takes.",
  "vs": "An AI interviewer reacts to your answers with follow-up questions. A one-way video only records answers to fixed questions.",
  "test": "When 3 minutes are allowed, about how long should an answer run?",
  "see": [
   "ai-interviewer",
   "star-method",
   "bias-audit"
  ],
  "topics": [
   "oatests"
  ],
  "roles": [
   "support",
   "pm",
   "analyst",
   "solutions",
   "data-ai",
   "dc-capacity",
   "dc-tech",
   "devops",
   "bi-ae"
  ],
  "imp": {
   "support": "less",
   "pm": "more",
   "analyst": "more",
   "solutions": "less",
   "data-ai": "more",
   "dc-capacity": "more",
   "dc-tech": "less",
   "devops": "less",
   "bi-ae": "less"
  },
  "from": [
   "oa-2026-12-23:one-way-video-interview"
  ]
 },
 {
  "id": "ai-interviewer",
  "term": "AI interviewer",
  "topic": "oatests",
  "match": [
   "AI interviewer",
   "AI interviewers"
  ],
  "short": "Software that runs an interview by voice, video or chat, asks follow-up questions, and scores your answers on a rubric for people to review.",
  "more": "HackerRank's Chakra, CodeSignal's AI Interviewer and HireVue's voice AI Interviewer, which asks follow-ups and offers an opt-out, are examples. Chakra's rules say that specific examples count for more, longer answers do not score higher, and a follow-up does not mean an answer was wrong. In Greenhouse's 2026 survey, 63% of US job seekers had faced an AI interview, and 70% of those who had one said it wasn't clearly disclosed beforehand.",
  "ex": "CodeSignal's AI Interviewer typically runs 15 minutes by phone or browser, a length the employer can change, and scores every candidate 1 to 5 on the same rubric.",
  "vs": "A one-way video records answers to fixed questions with no reply. An AI interviewer reacts to what you say.",
  "test": "Does a follow-up question from an AI interviewer mean your last answer was wrong?",
  "see": [
   "one-way-video-interview",
   "bias-audit",
   "interview-ai-policy"
  ],
  "topics": [
   "oatests"
  ],
  "roles": [
   "support",
   "pm",
   "analyst",
   "solutions",
   "data-ai",
   "dc-capacity",
   "dc-tech",
   "devops",
   "bi-ae"
  ],
  "imp": {
   "support": "less",
   "pm": "less",
   "analyst": "less",
   "solutions": "less",
   "data-ai": "less",
   "dc-capacity": "less",
   "dc-tech": "less",
   "devops": "less",
   "bi-ae": "less"
  },
  "from": [
   "oa-2026-12-23:ai-interviewer"
  ]
 },
 {
  "id": "bias-audit",
  "term": "Bias audit",
  "topic": "oatests",
  "match": [
   "bias audit",
   "bias audits",
   "four-fifths rule",
   "adverse impact"
  ],
  "short": "A check of whether a hiring tool passes one group of people at a lower rate than another.",
  "more": "HireVue says its models are retrained yearly and must pass the four-fifths rule: no group's pass rate may fall below 80% of the highest group's. The rule comes from the federal Uniform Guidelines of 1978. On 2026-12-08 the EEOC voted to rescind their selection standards, the four-fifths rule among them, and to keep their recordkeeping parts. The change starts 30 days after it appears in the Federal Register, and it had not appeared by 2026-12-23, so the rule still stood. The EEOC says this does not end disparate-impact liability under Title VII: if a test screens out one group more than others, the employer can still be asked to show that the test fits the job. New York City requires yearly bias audits of automated hiring tools, while Virginia has no AI hiring law. Where the job is based, not where you live, usually decides which rules apply.",
  "ex": "If 50% of one group pass and 30% of another, the ratio is 30 / 50 = 0.6, below the 0.8 line.",
  "vs": "A bias audit looks at the pass rates of whole groups. It does not explain why one person passed or failed.",
  "test": "A tool passes 60% of one group and 45% of another. Does it meet the four-fifths rule?",
  "see": [
   "ai-interviewer",
   "one-way-video-interview",
   "game-based-assessment"
  ],
  "topics": [
   "oatests"
  ],
  "roles": [
   "support",
   "pm",
   "analyst",
   "solutions",
   "data-ai",
   "dc-capacity",
   "dc-tech",
   "devops",
   "bi-ae"
  ],
  "imp": {
   "support": "less",
   "pm": "less",
   "analyst": "less",
   "solutions": "less",
   "data-ai": "less",
   "dc-capacity": "less",
   "dc-tech": "less",
   "devops": "less",
   "bi-ae": "less"
  },
  "from": [
   "oa-2026-12-23:bias-audit"
  ]
 },
 {
  "id": "supplemental-questions",
  "term": "Supplemental questions",
  "topic": "oatests",
  "match": [
   "supplemental question",
   "supplemental questions",
   "supplemental questionnaire",
   "supplemental answer",
   "supplemental answers"
  ],
  "short": "Extra questions on a government job application, often about years of work with named tools, that HR scores to decide who moves on.",
  "more": "They count only when the work history proves them: Prince William County credits only answers that the education and work sections verify, and Fairfax checks answers against the application. At the City of Alexandria, supplemental answers decide first eligibility, and thin answers can make you ineligible.",
  "ex": "Loudoun's Data Analyst posting asks about years of data analysis, Power BI, SQL and sector experience.",
  "vs": "A knockout question ends the application on one answer. Supplemental answers are scored, and each one must be backed by your work history.",
  "test": "For each supplemental answer, can you point to the job entry that proves it?",
  "see": [
   "minimum-qualifications",
   "structured-interview",
   "panel-interview"
  ],
  "topics": [
   "oatests"
  ],
  "roles": [
   "support",
   "pm",
   "analyst",
   "solutions",
   "data-ai",
   "dc-capacity",
   "dc-tech",
   "devops",
   "bi-ae"
  ],
  "imp": {
   "support": "more",
   "pm": "less",
   "analyst": "more",
   "solutions": "less",
   "data-ai": "less",
   "dc-capacity": "less",
   "dc-tech": "less",
   "devops": "less",
   "bi-ae": "less"
  },
  "from": [
   "oa-2026-12-23:supplemental-questions"
  ]
 },
 {
  "id": "minimum-qualifications",
  "term": "Minimum qualifications",
  "topic": "oatests",
  "match": [
   "minimum qualification",
   "minimum qualifications"
  ],
  "short": "The education and experience a posting says you must have to be considered at all.",
  "more": "HR checks them from the application form: Loudoun usually within 3 days of closing, and Fairfax in about 10 business days, together with special and preferred qualifications. Fairfax keeps applicants who meet all minimums and as many preferred qualifications as possible, then usually refers 10 to 15 to the hiring manager, who interviews at least half plus one, usually with a panel of three or more.",
  "ex": "A posting asks for 2 years of data analysis. Two years at 20 hours a week count as 1 year at Fairfax, which counts 2,080 hours as a year.",
  "vs": "Preferred qualifications rank the applicants who meet the minimums. Missing a minimum screens you out.",
  "test": "Do the dates and hours a week on your form add up to the years the posting asks for?",
  "see": [
   "supplemental-questions",
   "structured-interview"
  ],
  "topics": [
   "oatests"
  ],
  "roles": [
   "support",
   "pm",
   "analyst",
   "solutions",
   "data-ai",
   "dc-capacity",
   "dc-tech",
   "devops",
   "bi-ae"
  ],
  "imp": {
   "support": "more",
   "pm": "less",
   "analyst": "more",
   "solutions": "less",
   "data-ai": "less",
   "dc-capacity": "less",
   "dc-tech": "less",
   "devops": "less",
   "bi-ae": "less"
  },
  "from": [
   "oa-2026-12-23:minimum-qualifications"
  ]
 },
 {
  "id": "retake-cooldown",
  "term": "Retake cooldown",
  "topic": "oatests",
  "match": [
   "retake cooldown",
   "retake cooldowns",
   "retake limit",
   "retake limits"
  ],
  "short": "The wait before you may take the same test again, or the cap on attempts in a set period.",
  "more": "CodeSignal allows 1, 2 or 3 attempts per 180 days depending on the test (3 for its General Coding Assessment), never more than 2 in 30 days. PI gives one attempt by default, and the employer can resend it up to 2 more times; an invitation that expires unstarted, or a test started and not finished, uses an attempt. The pymetrics games can be taken once in 330 days. Criteria allows no restart, and only the employer can send a new link.",
  "ex": "You spend your one CodeSignal attempt in March on a test you had not prepared for; under a 1-per-180-days rule, the next try waits until about September.",
  "vs": "Retakes inside one sitting, such as HireVue's takes per question, are set by the employer for that interview. A retake cooldown is the wait between whole attempts.",
  "test": "Before you click Start, do you know how many attempts this test allows and how long the wait is?",
  "see": [
   "online-assessment",
   "suspicion-score"
  ],
  "topics": [
   "oatests"
  ],
  "roles": [
   "support",
   "pm",
   "analyst",
   "solutions",
   "data-ai",
   "dc-capacity",
   "dc-tech",
   "devops",
   "bi-ae"
  ],
  "imp": {
   "support": "more",
   "pm": "more",
   "analyst": "more",
   "solutions": "more",
   "data-ai": "more",
   "dc-capacity": "more",
   "dc-tech": "more",
   "devops": "more",
   "bi-ae": "more"
  },
  "from": [
   "oa-2026-12-23:retake-cooldown"
  ]
 },
 {
  "id": "similarity-check",
  "term": "Similarity check",
  "topic": "oatests",
  "match": [
   "similarity check",
   "similarity checks",
   "code similarity",
   "plagiarism detection"
  ],
  "short": "A comparison of your code with other candidates' answers, to flag work that looks copied.",
  "more": "HackerRank runs one by default, with an optional AI plagiarism model claimed at 85% precision. Codility compares against more than 12 million assessments, not for SQL, and rates the risk none, low, moderate or high. A HackerRank marketing article grants that its detector may flag a legitimate fast coder, and these vendors say a person makes the decision.",
  "ex": "Two candidates paste the same answer from a forum. Their code matches, and the check flags both for a person to review.",
  "vs": "Proctoring watches how you work during the test. A similarity check compares the finished code afterwards.",
  "test": "Does Codility's similarity check cover SQL answers?",
  "see": [
   "suspicion-score",
   "proctoring"
  ],
  "topics": [
   "oatests"
  ],
  "roles": [
   "support",
   "pm",
   "analyst",
   "solutions",
   "data-ai",
   "dc-capacity",
   "dc-tech",
   "devops",
   "bi-ae"
  ],
  "imp": {
   "support": "more",
   "pm": "more",
   "analyst": "more",
   "solutions": "more",
   "data-ai": "more",
   "dc-capacity": "more",
   "dc-tech": "more",
   "devops": "more",
   "bi-ae": "more"
  },
  "from": [
   "oa-2026-12-23:similarity-check"
  ]
 },
 {
  "id": "accommodation-request",
  "term": "Accommodation request",
  "topic": "oatests",
  "match": [
   "accommodation request",
   "accommodation requests",
   "reasonable accommodation",
   "reasonable accommodations",
   "testing accommodation"
  ],
  "short": "A written request for a change to a test, such as extra time, because of a disability.",
  "more": "Send it in writing before the test starts, since asking after you start is a common mistake. In HireVue's example notice, sent before the interview, a button relaxes the time limits for a qualified disability, and other requests go to the employer, which decides. Virginia's law requires reasonable accommodation, with an interactive process (a back-and-forth to agree on a change) for employees who ask; for a test while you apply, the federal Americans with Disabilities Act (ADA) is the clearer right, and Justice Department guidance on it names online interactive games and personality assessments. If you would need AI as an accessibility aid, Salesforce and Twilio ask you to request an accommodation rather than use it unannounced.",
  "ex": "PI's cognitive test runs 12 minutes, or 18 or 24 with approved extra time.",
  "vs": "An AI opt-out asks for people to score you instead of software. An accommodation request changes the test itself, such as its time limit.",
  "test": "Did you send the request in writing before you clicked Start?",
  "see": [
   "online-assessment",
   "game-based-assessment",
   "one-way-video-interview"
  ],
  "topics": [
   "oatests"
  ],
  "roles": [
   "support",
   "pm",
   "analyst",
   "solutions",
   "data-ai",
   "dc-capacity",
   "dc-tech",
   "devops",
   "bi-ae"
  ],
  "imp": {
   "support": "less",
   "pm": "less",
   "analyst": "less",
   "solutions": "less",
   "data-ai": "less",
   "dc-capacity": "less",
   "dc-tech": "less",
   "devops": "less",
   "bi-ae": "less"
  },
  "from": [
   "oa-2026-12-23:accommodation-request"
  ]
 },
 {
  "id": "skills-assessment",
  "term": "Skills assessment",
  "topic": "oatests",
  "match": [
   "skills assessment",
   "skills assessments"
  ],
  "short": "A test of tasks from the job itself, usually taken online, that can mix multiple choice, written answers, recorded video or audio, spreadsheet tasks and code, scored against answers the employer set.",
  "more": "Vervoe is one vendor. The employer picks the question types, sets the timers and the scoring criteria, and makes the decision. Vervoe's AI grades only the content, and for video and audio it reads the transcript, not your face, tone or accent. Lumen, for one, uses a Vervoe assessment for some roles and scores it against answers its own leaders and experts define.",
  "ex": "A support assessment that asks you to reply to a customer email in writing, answer one question on video, and fix a formula in a spreadsheet.",
  "vs": "A cognitive aptitude test asks general reasoning puzzles with one right answer. A skills assessment gives you tasks from the job, scored against answers the employer set.",
  "test": "Before you start, do you know which question types it holds, how long each timer runs, and when the deadline is?",
  "see": [
   "online-assessment",
   "work-sample",
   "take-home",
   "cognitive-aptitude-test"
  ],
  "topics": [
   "oatests"
  ],
  "roles": [
   "support",
   "pm",
   "analyst",
   "solutions",
   "data-ai",
   "dc-capacity",
   "dc-tech",
   "devops",
   "bi-ae"
  ],
  "imp": {
   "support": "more",
   "pm": "more",
   "analyst": "more",
   "solutions": "more",
   "data-ai": "more",
   "dc-capacity": "more",
   "dc-tech": "more",
   "devops": "more",
   "bi-ae": "more"
  },
  "from": [
   "oa-2026-12-23:skills-assessment"
  ]
 },
 {
  "id": "second-camera",
  "term": "Second camera (dual camera proctoring)",
  "topic": "oatests",
  "match": [
   "second camera",
   "secondary camera",
   "dual camera"
  ],
  "short": "Your phone on a stand during a proctored test, filming you, your keyboard and your screen as a second view next to the webcam.",
  "more": "It runs in the phone's browser, with no app. You pair it by scanning a QR code on the test screen or by opening the same test link on the phone, and on some platforms, such as Testlify, the test won't start until it connects. Vendors differ on where it goes: Talview says diagonally and no more than 2 to 2.5 feet away, Mettl about 3 meters, so follow the setup screen of your test.",
  "ex": "A proctored coding test shows a QR code before it starts. You scan it with your phone, allow the camera, and set the phone on a shelf to your left, so that it shows you, the keyboard and the screen.",
  "vs": "A webcam films your face from the front. A second camera films you from the side, so it also sees your hands, your desk and your screen.",
  "test": "Before the test starts, is your phone charged, on the same Wi-Fi as the computer, set not to lock, and on a stand?",
  "see": [
   "proctoring",
   "online-assessment"
  ],
  "topics": [
   "oatests"
  ],
  "roles": [
   "support",
   "pm",
   "analyst",
   "solutions",
   "data-ai",
   "dc-capacity",
   "dc-tech",
   "devops",
   "bi-ae"
  ],
  "imp": {
   "support": "less",
   "pm": "less",
   "analyst": "less",
   "solutions": "less",
   "data-ai": "more",
   "dc-capacity": "less",
   "dc-tech": "less",
   "devops": "less",
   "bi-ae": "less"
  },
  "from": [
   "oa-2026-12-23:second-camera"
  ]
 },
 {
  "id": "number-series",
  "term": "Number series",
  "topic": "oatests",
  "match": [
   "number series",
   "number sequence",
   "number sequences"
  ],
  "short": "A reasoning task that shows numbers made by a hidden rule and asks for the next or the missing one.",
  "more": "Write down the step from each number to the next. Equal steps continue, and steps with a pattern of their own continue that pattern. If the numbers grow very fast, divide each one by the one before it. If they go up and down, read every second number, because two series may take turns. Test the rule on every number before you use it.",
  "ex": "In 4, 11, 18, 25 each step adds 7, so the next number is 32. In 30, 32, 36, 42, 50 the steps are 2, 4, 6 and 8, so 10 comes next, which gives 60. In 5, 15, 45, 135 each number is 3 times the one before, so the next is 405. In 10, 3, 12, 6, 14, 9 two series take turns (10, 12, 14 and 3, 6, 9), so the next number is 16.",
  "vs": "A number series gives you the results and you find the rule, while a syllogism gives you the rules and asks what must follow. The same task also exists with shapes in place of numbers.",
  "test": "In a study, series whose steps follow a rule of their own, such as 3, 7, 15, 31 (steps 4, 8, 16), were harder on average than series with one rule.",
  "see": [
   "cognitive-aptitude-test",
   "syllogism",
   "adaptive-test"
  ],
  "topics": [
   "oatests"
  ],
  "roles": [
   "support",
   "pm",
   "analyst",
   "solutions",
   "data-ai",
   "dc-capacity",
   "dc-tech",
   "devops",
   "bi-ae"
  ],
  "from": [
   "missing-concepts-2026-12-24:number-series"
  ],
  "imp": {
   "support": "more",
   "pm": "more",
   "analyst": "more",
   "solutions": "more",
   "data-ai": "more",
   "dc-capacity": "more",
   "dc-tech": "more",
   "devops": "less",
   "bi-ae": "more"
  }
 },
 {
  "id": "syllogism",
  "term": "Syllogism",
  "topic": "oatests",
  "match": [
   "syllogism",
   "syllogisms"
  ],
  "short": "Two statements that you take as true and one conclusion, with the question whether the conclusion must follow.",
  "more": "A syllogism is valid when the conclusion can't be false while both statements are true. It doesn't matter whether the statements are true in real life. To test one, look for a single case where both statements hold and the conclusion fails: one such case makes it invalid. \"All A are B\" doesn't mean that all B are A, and \"some\" says nothing about the whole group.",
  "ex": "Valid: all managers have a badge, and nobody with a badge is a visitor, so no manager is a visitor. Invalid: all managers have a badge, and all drivers have a badge, so all drivers are managers. A driver can have a badge without being a manager.",
  "vs": "A true conclusion doesn't prove that the argument is valid, because it can be true by luck. A valid argument with true statements is called sound.",
  "test": "If all A are B and some B are C, it doesn't follow that some A are C.",
  "see": [
   "cognitive-aptitude-test",
   "number-series",
   "adaptive-test"
  ],
  "topics": [
   "oatests"
  ],
  "roles": [
   "support",
   "pm",
   "analyst",
   "solutions",
   "data-ai",
   "dc-capacity",
   "dc-tech",
   "devops",
   "bi-ae"
  ],
  "from": [
   "missing-concepts-2026-12-24:syllogism"
  ],
  "imp": {
   "support": "more",
   "pm": "more",
   "analyst": "more",
   "solutions": "more",
   "data-ai": "more",
   "dc-capacity": "more",
   "dc-tech": "more",
   "devops": "less",
   "bi-ae": "more"
  }
 }
]);

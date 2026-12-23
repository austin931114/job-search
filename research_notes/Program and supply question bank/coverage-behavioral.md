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

(Sections to follow: dated rows, unclear-date rows, rows from the other three files, rollups, top 10, story map, site gaps, story gaps.)

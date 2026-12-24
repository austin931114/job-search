# Notes for AI assistants

This repository is one person's job search: the career-ops tracker and its data, search write-ups, and one practice site for interviews and online assessments in 9 roles. `README.md` has the folder map and the setup steps for a new computer.

The repository is public on GitHub (austin931114/job-search). The owner chose that on 2026-12-16, after being told it publishes their CV, contact details, pay targets and applications. Do not change its visibility unless they ask. Never add anything that is not theirs to publish, such as passwords, API keys, tokens or `.env` files.

The owner's form answers and call scripts live only in `private/career-profile/profile-private.md` (owner's choice, 2026-12-23). Tracked files and commit messages say what a posting requires. They never say, rate or hint how the owner meets it. What an online test or an interviewer asked the owner also stays in `private/`, or outside this repository.

## Keeping GitHub current

In Claude Code, `.claude/settings.json` runs `tools/git-sync.mjs`. When a session starts, it commits anything left over, pulls, and pushes. After each reply, it commits every change, puts it on top of anything new on GitHub, and pushes it. If it finds anything shaped like a secret, a secrets file or a file over 50 MB, it commits nothing at all, not just that file, and says where to look.

These hooks run only when Claude Code is opened in this folder. Opened from a parent folder, it does not load them and nothing syncs. In that case, and in other assistants, run `node tools/git-sync.mjs push` after changing files. Add `--dry-run` to see what would be committed without committing.

- Commit straight to `main`, as the GitHub noreply identity: `git -c user.name=austin931114 -c user.email=77635726+austin931114@users.noreply.github.com commit ...`. Pass the same `-c` options to `git rebase`. Do not change git config.
- Never force-push. If the sync reports a clash, rebase onto `origin/main`, resolve the conflicts, push, and tell the owner what you merged.
- Work in this folder, not in a git worktree. `career-ops/` is not in git, so a worktree has no copy of it.

## career-ops

- The program lives in `career-ops/`, outside git; each computer installs its own copy, and a computer may not have one yet. If `career-ops/` is missing, set it up with the steps in `README.md` before running its commands. Its data lives in `career-data/`, which `career-ops/.career-ops-data` points to. Run its commands from `career-ops/`, and follow `career-ops/AGENTS.md` on how the tool works.
- The owner's limits and house rules are in `career-data/modes/_profile.md`, `career-data/modes/_custom.md` and `career-data/config/profile.yml`. Where the tool's docs, this file and those files disagree about the owner's limits, those files win.
- Never send an email or message, type a password, or create an account.
- Applications: draft them in batches, and submit a batch only after the owner says yes to it in chat, as `_custom.md` sets out (Custom Workflows and Off-Limits). Consent, NDA and AI-evaluation checkboxes, demographic answers and legal disclosures need the owner's yes. The owner signs in, creates accounts, enters email codes and solves CAPTCHAs. career-ops itself never submits.
- After a submission, record it in four places: the tracker row in `career-data/data/applications.md` (status Applied, with a note naming the batch), the first line of the draft in `career-data/application-drafts/`, the `**Status:**` line of the report in `career-data/reports/`, and that day's `REPORT.md`.
- Daily routine (owner, 2026-12-18): scan (`/career-ops scan`, or `node scan.mjs` in `career-ops/`), search the wider sources listed in `_custom.md`, triage the new postings in `career-data/data/pipeline.md`, and evaluate them. 3.5 and up is Apply; 3.0 to 3.4 is Consider and is listed for the owner. Since 2026-12-22 there is no daily cap, but at most 2 applications go to one employer in any 30 days unless the owner says yes to more. After each scan, run `node tools/title-review.mjs` to list the jobs the title filter dropped in Northern Virginia or remote US, and read the promising ones. Then run `node tools/jazzhr-sitemap.mjs` (since 2026-12-23): it checks the new JazzHR jobs the scanner cannot list and adds the fits to `pipeline.md`. Its header says what it checks; open any job it dropped on clearance or citizenship wording that looks wrong.
- Ask the owner before recording the status of an earlier application in the tracker.

## Where things stand (2026-12-18)

- Job search: each day's work is in `research_notes/job-search-YYYY-MM-DD/REPORT.md`; read the newest first. The tracker, `career-data/data/applications.md`, is the record of each application's status. On 2026-12-18 it had 36 Applied, 14 Evaluated and 2 skipped, and 26 postings waited in `pipeline.md`.
- `research/18-job-search-setup-2026-12-18.md` maps the whole setup. Its section 4.6 lists the questions still open for the owner, and section 7 the loose ends.
- AWS Support Engineer II (Amazon job 10624392): the owner has taken the online assessment. Its result and its content are not recorded here. Interview prep now centers on the technical interviews: Deployment first, or Web and Mobile Development. Interview details the owner has not cleared for this public repository, such as an interviewer's questions and some work stories, are kept in `private/`. Ask the owner before moving them out.
- Amazon and AWS jobs are allowed again (owner, 2026-12-22). The cap of 2 applications per employer in 30 days in `_custom.md` still applies to Amazon unless the owner says yes to more.
- Practice site: `site/`. On 2026-12-23 it was rebuilt around real interview questions, because the owner found the old pages long, confusing and hard to follow (`research/55-interview-first-rebuild-2026-12-23.md`). `README.md` describes its pages. In the owner's practice runs the weakest Leadership Principle was Have Backbone; Disagree and Commit, so start interview prep there. (The answer log behind that, `private/answers.jsonl`, stays on the computer that recorded it.) The rules for the site:
  - The unit is one interview question with its answer. A plan for a job and a round lists the questions that candidates report most, in sets of 5 unless the owner chooses another size. The site is for interviews, not for exams.
  - One question per screen, and one main button. The start page, a plan, Practice and All topics take at most 2 iPad screens before the reader opens something, and a quick answer takes 1.5. Details stay closed. Don't add a page, a filter or a tag that the owner didn't ask for.
  - Words on screen: My plan, Question, Topic, Set, Mock interview, Quick quiz, Task, Review, Important, Highlight, My stories, Cheat sheet, Word, Quick review, Deep dive. Don't bring back subject, guide, study sheet, section, lesson, exercise, scenario, block, or the tags More important, Less important and Can skip. The data files keep the old names: an entry of `site/data/subjects.js` is a topic on screen, and a topic of a guide or a section is a question.
  - Highlights and Important marks (`site/marks.js`, owner, 2026-12-24) are found again by the words of the answer. When an answer is reworded, its highlight stays only in the list of `review.html`.
  - The owner chooses how many questions, everywhere (2026-12-24). Never fix a number: take it from `Prep.many(kind, first number)` and show `Prep.manyField` (`site/common.js`), with `small: true` on a card or a last screen.
  - Practice has three choices: what, how, how many (owner, 2026-12-24: Questions and Practice as two menu entries were confusing). How takes several ways at once, and Tasks several kinds: `Practice.startFlow` runs them one after another, and the last screen of each part shows `Practice.flowCard()`. Every way takes any number of topics, chosen with `Practice.topicPicker` (`site/practice.js`). A page that starts a session calls `Prep.startRun()`, so that its answers come back under Review, History (`site/history.js`).
  - Every page that asks something shows where the reader is with `site/steps.js` (owner, 2026-12-24): "Question 2 of 5" with arrows, a line for the whole practice, and a menu of all parts and questions to jump to. A new kind of practice calls `Steps.html`, `Steps.segs` and `Steps.use`. Because the reader can jump, a page never counts on the order: after an answer it goes to the next open question (`Steps.nextOpen`), a part is done in `flows[id].done`, and a set is done when all its parts are.
  - Any number of plans and practices go on at the same time (owner, 2026-12-24). Every practice starts with `Practice.startFlow`, also one with a single part. A page keeps the reader's place with `Practice.hold` and takes it up with `Practice.held`, not only in `sessionStorage`, so it goes on later and on any device. `Practice.going` lists what is open: on the start page, on Practice and in "My other plans" of a plan.
  - A plan holds the timeline, the topics and the progress, and no steps of its own (owner, 2026-12-24). Its sets are practiced on Practice: `Practice.setHref(plan, number, true)` starts a set with the ways the reader chose for sets, or goes on where it was left, and the last part marks the set as done. The plan mixes the four ways by itself and gives quizzes and tasks about the same time (`balance` in `site/ask.js`: `s.parts`); what the reader changes for sets (`practice.setOwn`) takes its place.
  - Everything saved with `Prep.update` goes to all devices (`site/sync.js`). Save new things that way, not in a storage key of their own. When a branch of the state only makes sense as a whole, name it in `ATOM` there. `private/state.json` and `private/state-history.jsonl` hold the owner's own texts: never copy them into a tracked file.
  - The cheat sheet (`site/read.html`, owner, 2026-12-24) is the one place to read instead of to practice, so other rules hold there. It has no questions, no ratings and no advice for an interview, and one small link "Practice questions" for each topic. The owner asked for its filters, its tags (Must know, Good to know, Extra) and its tables of ports, status codes, limits and commands. The question pages keep the rules above.
  - The sheet is built from pieces. Nothing is written for one length: a longer version is the shorter one plus the next parts (`PARTS` and `VERSIONS` in `site/concepts.js`). The plan decides the topics and what is Must know, and the reader's changes on the tab Customize lie on top. `site/data/concepts.js` holds choices: which concepts a topic has, and pointers to checked sentences such as `tcp.more:1-2`. Only the short cells of its tables are written there, each with its source. Correct a fact in the word or the text that it points to. When you reword a sentence or change the order of sentences in a word (`site/data/t/`) or a text (`site/data/interview/`), run `node tests/concepts-test.js`, and `--show ID` prints what a concept now says.
  - Search the site before you write a new text. If a question already has an answer, improve that one. A question or topic that you merge or rename goes into `site/data/moved.js`, so that old links and the owner's progress keep working.
  - Every new question, task, quiz question and word needs a topic in `site/data/subjects.js`. The order in a plan comes only from interview reports, which are in `research_notes/Asked questions by job/`. After a change run `node tools/subject-picks.js`, `node tools/build-asked.mjs`, `node tools/build-search.js`, `node check-data.js` and the tests in `tests/`.
  - In a text, name another topic by its title. "The next topic", "part 4" or "on this page" is wrong, because every plan has another order.
  - A corrected fact can stand in several places: the site, the research note behind it, and the private version of the guide. Search for the old words in all three.
  - Test the site with a scratch log, so that no test answer gets into the owner's log: `ANSWERS_FILE=/some/temp/file.jsonl node serve.js 8391`.
  - Don't run `private/web-mobile-guide/guide/install.py` or `private/networking-guide/tools/site_export.py` into the site again. They write the old files over later corrections.
- Evidence for the texts in `site/data/interview/`, by the first part of the file name. When a fact changes, change it there too. The private versions hold the owner's own answers, so don't copy personal parts into a tracked file.

  | Files | Evidence in `research/` | Private version |
  |---|---|---|
  | `linux` | `26-linux-interview-coverage-2026-12-22.md` | |
  | `web`, `incident` | `27-web-mobile-interview-coverage-2026-12-22.md` | `private/web-mobile-guide/` |
  | `network` | `25-support-interviews-networking-2026-12-22.md` | `private/networking-guide/`: change its text files, then run its `tools/build.py` |
  | `db` | `22-database-troubleshooting-2026-12-22.md`, which is also the long version | |
  | `support` | `29-support-interview-experiences-2026-12-22.md` | `private/support-engineer-guide/` |
  | `devops` | `23-containers-and-pipelines-2026-12-22.md`, `30-devops-interview-experiences-2026-12-22.md` | |
  | `bi` | `32-bi-analytics-engineer-interviews-2026-12-22.md` | `private/bi-ae-guide/`, with the links to published take-homes. Tracked files don't name or link them |
  | `se` | `31-solutions-and-forward-deployed-interviews-2026-12-22.md` | `private/solutions-fde-guide/` |
  | `design` | `33-design-rounds-second-pass-2026-12-22.md`, `20-light-system-design-2026-12-22.md` | `private/design-round/`, with the employers of six exercises that only candidates published |
  | `oa`, `hire`, `industry` | `39-online-assessments-and-screening-tests-2026-12-23.md`, `42-recruiter-screens-and-offers-2026-12-23.md`, `41-industry-knowledge-2026-12-23.md` | |
  | `revops` | `36-solutions-gtm-verification-2026-12-23.md`, `45-question-bank-solutions-gtm-2026-12-23.md` | |
  | `analytics`, `coding`, `dataeng`, `aieng` | `46-question-bank-data-ai-2026-12-23.md` | |

## Writing for the owner

- Plain English. No em dashes.
- Study material: real interview questions first, in the order of how often candidates report them. The data keeps the tags More important, Less important and Can skip, and the pages don't show them. Explain terms, and skip memorized trivia such as port lists unless it settles a diagnosis. The owner studies on an iPad as well as a computer.

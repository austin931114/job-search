# job-search

A job search in data, AI, cloud support, program management and data center roles: the career-ops tracker and its data, search research, and one practice site for interviews and online assessments. Written with Claude in December 2026.

## Job search with career-ops

The job search runs on [career-ops](https://github.com/career-ops-hq/career-ops), an open-source job search tool driven by an AI coding assistant. This repository holds everything except the tool's own code.

| Folder | Content |
|---|---|
| `career-data/` | career-ops' data folder: the CV (`cv.md`), profile and limits (`config/profile.yml`, `modes/_profile.md`), house rules (`modes/_custom.md`), the short profile used for triage (`modes/_brief.md`), the employer list the scanner reads (`portals.yml`), the application tracker (`data/applications.md`), postings waiting for review (`data/pipeline.md`), employers not to apply to (`data/blacklist.md`), evaluation reports (`reports/`), form answer drafts (`application-drafts/`), tailored CVs and cover letters (`output/`), saved job descriptions (`jds/`), the STAR story bank (`interview-prep/story-bank.md`) and writing voice rules (`voice-dna.md`) |
| `research_notes/` | Search write-ups, one folder per day (`job-search-YYYY-MM-DD/REPORT.md`): start with the newest. `Asked questions by job/` holds the interview questions behind the plans. The other folders hold sources that the site links to, and the records of fact checks |
| `career-ops/` | The tool itself. It is not in this repository: each computer downloads its own copy (below) |

`research/18-job-search-setup-2026-12-18.md` maps how all of this fits together, with the open questions and loose ends as of 2026-12-18.

**Daily routine:** scan the employer list and the wider sources in `modes/_custom.md`, triage the new postings, and evaluate them. 3.5 and up is Apply; 3.0 to 3.4 is Consider. There is no daily cap (since 2026-12-22), but at most 2 applications go to one employer in any 30 days. After each scan, `node tools/title-review.mjs` lists the jobs the title filter dropped in Northern Virginia or remote US, for a second look, and `node tools/jazzhr-sitemap.mjs` checks the new jobs on JazzHR's 7,000 employer boards, which the scanner cannot list. `node detect-reposts.mjs --summary` in `career-ops/` names the jobs that were posted again, and `tools/prescreen.mjs` gives a repeated job the earlier decision by itself. Before a draft for a Greenhouse posting, `node tools/form-gates.mjs <link>` lists the form's required questions that are answered from a list (since 2026-12-24, `research/77-job-search-improvements-2026-12-24.md`). The assistant drafts applications in batches and submits a batch only after the owner approves it in chat; the owner signs in, creates accounts and enters codes. career-ops itself never submits an application.

**Private files stay off GitHub.** `.gitignore` keeps out the files career-ops treats as private: intake documents (`documents/`), received offers (`data/offers/`), interview transcripts (`interview-prep/sessions/`), writing samples, contact lists (`data/contacts.tsv`, `data/Connections.csv`) and anything named like a passport or diploma. Only their README and `.gitkeep` files are in git. The rest of `career-data/`, apart from caches and scratch files, is published.

### Set up on another computer

Install Git, Node.js 22.13 or newer, the GitHub CLI and an AI coding assistant such as Claude Code. Run `gh auth login` and let it set up Git, so that pushes work. Then, in a terminal, in a folder that OneDrive, iCloud Drive or Dropbox does not sync:

```sh
git clone https://github.com/austin931114/job-search.git
cd job-search
git clone --branch career-ops-v1.41.0 https://github.com/career-ops-hq/career-ops.git career-ops
cd career-ops
npm install
npx playwright install chromium
node -e "require('fs').writeFileSync('.career-ops-data', '../career-data\n')"
node doctor.mjs
```

The `node -e` line tells career-ops to keep its data in `career-data/`. `node doctor.mjs` should end with "All checks passed". Then open the assistant in the `job-search` folder. If the app offers a git worktree, choose the folder itself: `career-ops/` is not in git, so a worktree has no copy of it.

Git does not carry `private/`. Copy that folder by hand from the computer that has it, by AirDrop or a USB drive: the form answers, the practice log and the owner's notes are in it, and a search stops and asks when they are missing.

On the first laptop, this repository is the `job` folder in OneDrive's Desktop. If another computer signs in to the same OneDrive, work in the clone there, not in the OneDrive copy: two computers running git in one synced folder can corrupt it.

### Automatic sync

Claude Code runs `tools/git-sync.mjs` through `.claude/settings.json`. When a session starts, it commits anything left over, then pulls what the other computer pushed. After each reply, it commits every change, puts it on top of anything new on GitHub, and pushes it to `main`. It commits nothing at all, and says where to look, if it finds anything shaped like a password, API key or token, a secrets file such as `.env`, or a file over 50 MB. It does not look for personal details: `.gitignore` decides what stays private. It never force-pushes: if both computers changed the same lines, it stops and asks for a merge. Use one computer at a time.

The hooks run only when Claude Code is opened in the `job-search` folder itself. Opened from a parent folder, nothing syncs. To sync by hand, run `node tools/git-sync.mjs push`. Add `--dry-run` to list what would be committed without committing.

## The practice site

Open `site/index.html` in a browser (or `index.html` at the top, which opens it). Pick the interview that is coming up: the job title or the employer, the round, and the time you have. You get a plan made of real interview questions, the ones that candidates report most first, in sets of 5. You choose how to practice a set. At first you read the 5 answers, and then you say them out loud in a mock interview.

Behind it is one shared knowledge base: a question, term, scenario or guide section is stored once and tagged with every role it serves. The search at the top of every page finds a question, a topic, an employer or a word.

**The order comes from real interviews.** `research_notes/Asked questions by job/` holds the questions of 2,783 reports by candidates, each with its source. `tools/build-asked.mjs` counts them per job and round, and a question says how often it was asked.

**The plan fits the time you have,** from 1 hour to 2 days, or no limit. It ends with the questions that did not fit. A job you applied to brings its own employer card. A second interview, or topics that you add, can join the same plan.

**Two jobs with the same title can need different topics.** Under "Focus (optional)" on the start page, pick a specialty, such as Deployment, and the tools of the posting, such as Python and AWS. One line says what that changes. Without a focus, you get the standard plan of the job. A plan can also start empty, with only the parts you add.

**Or paste the job posting.** The page finds the job, the specialty and the tools in its text, shows the words that led to each, and names the products that the site has nothing on. You check it, and then you make the plan. This works by matching words in the browser. The text is not sent anywhere and not saved.

**You can change every part of a plan.** "Edit topics" shows why each topic is there, with More, Normal and Off for a topic, a single question or a whole area. There you also move a topic, pin it as the first one, and save your choices as your own specialty for other plans. On My plan, sets can be moved and pinned. Its tab Change has "Change the job", which also takes a posting and keeps your own changes. It has the number of questions and sets, the name, a second interview, and "Copy this plan": for a similar job, or as a link that opens the same plan on another device. The link holds only your choices.

**One question per screen.** It asks first. Then it shows a 30-second answer, the key points and the common mistake, with the follow-up questions and the details closed below. The most important ideas have a chart. A quick review stops there, a deep dive opens the details too, and one tap switches.

The 9 roles:

| Role id | Role |
|---|---|
| `support` | Cloud support engineer (Amazon Support Engineer II: technical interviews and online assessment) |
| `devops` | DevOps, platform and SRE engineer (containers, pipelines, Terraform, monitoring, live rounds) |
| `pm` | Program and project manager |
| `analyst` | Data and business analyst |
| `bi-ae` | BI and analytics engineer (SQL, data models, dbt, Power BI, Tableau, Looker, take-homes) |
| `solutions` | Solutions, customer success and forward deployed engineer |
| `data-ai` | Data and AI engineer |
| `dc-capacity` | Data center capacity, procurement and supply chain |
| `dc-tech` | Data center technician |

The role travels in the address: `site/quiz.html?role=analyst&topics=sql&start=1`. The quick quiz and the tasks have a switch: this role only (default), plus related items from other roles, or all roles (`&scope=related`, `&scope=all`). `?role=all` shows everything.

| Page | Content |
|---|---|
| `site/index.html` | The start page: go on with the last plan, or pick the interview that is coming up, by hand or from a pasted job posting. With `?change=1` it has the choices of a plan, to change its job or its posting |
| `site/plan.html` | One plan: its sets of 5 questions, what is done, and the one next step. The time left decides how many sets are enough: 1, 3, about 5 or about 8 for 1 hour, 4 hours, 1 day and 2 days. A set is read and then said out loud, in a technical round also with a task in between or a quick quiz at the end, and is practiced on `practice.html`. For a set that you know already, a tap on it offers only the mock interview. Each step until the interview has its time, also the breaks, the repeats and your stories between the sets, and the main button offers the one whose time has come. With 1 day or 2 days left the interview is taken to be at 10:00 AM, until you set the exact time. That also picks the time left that fits. After the interview time the plan goes on as without a limit. `?job=fde&kind=tech&time=1d` for a job family, `?card=<id>` for a job in the tracker |
| `site/edit.html` | Edit topics: the focus of one plan and its topics by area, why each is there, and More, Normal or Off for each. A topic opens with its questions, its place in the plan and the same choice for each question. A search adds any other topic, and Undo takes a tap back. Your own specialties are made and changed here. The same addresses as `plan.html` |
| `site/learn.html` | One question at a time: the question, its answer, then "Got it" or "Not yet". `?topic=dns` opens a topic, `?topic=dns&q=network%23dns` one question of it. The last screen of a topic holds the rest: more questions, short questions, commands and tasks |
| `site/topics.html` | All topics in 21 groups, and the search over questions, topics, tasks, employers and words |
| `site/practice.html` | Where practice starts, in three choices: what (the plan, the whole job, any topics, what was missed), how (read the answers, mock interview, quick quiz, tasks, one or several in a row) and how many |
| `site/history.js` | The history of all sessions, shown under Review: each question with the answer given, and a button to do them again. The choices made in a task are kept in the state (`wrote`), not in the answer log. A voice interview in Claude Code is listed too, with its notes |
| `site/review.html` | Review: the questions rated Not yet, the questions and topics marked Important, and the highlights, in one place. One button asks them all, the missed ones first |
| `site/mock.html` | A mock interview: any number of questions in mixed order. You answer out loud or in your head, then tick the key points that you had, and rate yourself. Nothing is typed, and no microphone is used |
| `site/listen.html` | Listen and answer: it reads a question aloud, waits 10, 20 or 40 seconds, and then reads the short answer. Closed in between, it goes on at the same question. The same addresses as `mock.html` |
| `site/read.html` | Cheat sheet: what a plan needs to know, as concepts to read, not as questions. 15 min has one line for each concept, 60 min adds how it works, an example and what it is not, and Full has a page for each topic with charts, commands and faults. The plan picks the topics, a tab customizes them, and a list shows one area at a time, and filters show one kind, typed words or all areas. 15 min is also the first part of set 1 of a plan: then one button leads from area to area and on to the answers. `?job=aws-support&kind=tech` |
| `site/brief.html` | Last 10 minutes: the likely questions with a few words each, from your own answer where you wrote one, your stories, questions to ask, and a checklist on one page that prints. `?job=fde&kind=tech` |
| `site/case.html` | Tasks to say out loud: find the cause of a fault, answer a customer, design a solution, or plan a config file or a script. `?topic=dns` or `?kind=fault` |
| `site/subject.html`, `subjects.html`, `guide.html`, `interview.html`, `prepare.html`, `study.html` | The pages before the rebuild of 2026-12-23. Each one opens the new address of what it showed (`site/old-links.js`), so old bookmarks and the links in the notes keep working |
| `site/terms.html` | Words: those of the last plan first, then all by letter, with a search. Each one has its meaning, an example, what it is confused with and what to remember. Merged words keep the other roles' wording. Mandarin for the technician words |
| `site/quiz.html` | The quick quiz: multiple-choice questions of a plan, a topic (`?subjects=dns,tls`) or a role, with a reason for every option, how sure you were, exhibits, diagrams, videos and sources. `?mode=missed` asks the missed ones again |
| `site/scenarios.html` | Tasks that work with taps only. The page checks judgment, read-and-decide, ordering and debugging. Queries, commands and scripts, replies, designs and numbers are worked out in the head or on paper: then the good answer opens, and you tick what you had and rate yourself |
| `site/behavioral.html` | My stories: the questions about you that candidates report most, your own stories in STAR form with your notes, to read and, with Edit, to change; a story bank sorted by area, which story fits which question, and a timer to tell them, with the first words when you are stuck. `?employer=amazon` for one employer |
| `site/workstyles.html` | The Amazon work styles drill with a consistency report |

The pages are plain HTML, CSS and JavaScript and need no server and no build step. Progress is saved in this browser (localStorage key `prepSite.v1`), with a log of every answer. Opened through `serve.js`, the pages also send each answer to that computer's answer log (see below). The only other network requests are video thumbnails from YouTube's image server, when a video card scrolls into view.

**All questions and scenarios are original practice written from public sources. None are an employer's interview or assessment questions, and this project is not affiliated with any employer named.** Take every real assessment and interview yourself.

### Where the data lives

| Path | Content |
|---|---|
| `site/data/files.js` | The data files of each kind, in load order. A new data file must be listed here |
| `site/data/subjects.js` | The subject map: 283 subjects in 21 groups. For each one, what to be able to do, what to read (the best place first), what stays closed until there is time, the same subject in other guides, and which cases, questions, exercises and terms belong to it. The comment at the top explains the fields |
| `site/data/paths.js` | The study sheets: 25 job families with the titles that belong to them, their rounds, and the subjects of each round in order of importance |
| `site/data/picks.js` | Written by `tools/subject-picks.js` from the map and the data: which items each subject shows, which files its page has to load, and what a plan has to know about a task before it chooses one (`EX_ABOUT`: type, level, tags and the questions that it practices). Don't edit it by hand |
| `site/ask.js`, `site/data/asked.js`, `site/data/asked-src.js` | The question engine: every text of the guides as one interview question, how often candidates report it, and the plan made from them. `asked.js` is written by `tools/build-asked.mjs`. Don't edit it by hand |
| `site/concepts.js`, `site/data/concepts.js`, `site/data/concepts/` | The cheat sheet. The files in `data/concepts/`, one for each area, say which concepts a topic has, their short lines, and which checked sentences of the words and texts each one shows. `concepts.js` makes the sheet of a plan from them. `node tests/concepts-test.js --show tcp` prints an entry with the place of every sentence |
| `site/stories.js` | Your own stories for all pages: which story answers which question (`make`), which questions of the guides are about you and what kind of story each one asks for (`ASKED`), the box with your story beside an answer (`card`), which one to tell next (`nextTell`), and what is not written yet (`missing`), so that the plan can give time for it |
| `site/search.js`, `site/data/search.js` | The menu search and its index, written by `tools/build-search.js` |
| `site/map.js` | Reads the map and the job families for all pages: which quiz questions a topic has, the links to a quiz, and where to read about a question |
| `site/old-links.js`, `site/data/moved.js` | Where each old address leads now, and which question took the place of a repeated one. `tests/links-test.js` checks every link inside the site |
| `site/sync.js` | The same plan, stories and settings on every device, through `serve.js` |
| `site/marks.js` | Highlights and Important marks. They are entries of the answer log, so they go to every device that uses `serve.js` |
| `site/data/plans.js`, `site/plan.js` | The rounds and the times to choose from, the topics that each round covers and their order, the kinds of tasks that the interviews test (`tasks`), the time of the interview, and the plans you made yourself. The sets of a plan are made in `site/ask.js`, which also picks the task of each set (`chooser`) and has all minutes of the site (`MIN`) |
| `site/day.js` | The times of a plan, from now until the interview: its sets, and the breaks, the repeats, your stories and the last morning between and after them. It works them out again each time from the clock and the answers, so they are right after a late start or a long pause too. The numbers, such as the length of a break or when an evening ends, are in `clock` of `site/data/plans.js`, each with its meaning |
| `site/data/focus.js`, `site/focus.js` | The specialties and tools of a plan's focus, one entry each: the jobs it fits, the topics it brings forward, the topics that go to extra without it, the words that find it in a posting, and its source. `focus.js` draws the buttons and says what they do. How the parts of a plan count, and in which order, is in one place: `levels` in `site/plan.js` |
| `site/data/skills.js`, `site/posting.js` | "Paste the job posting": the other skills that a posting can name, with their topics, and the products that the site has nothing on. `posting.js` reads the text |
| `site/data/cards.js` | The employer cards, written by `tools/card-digest.js` from `career-data/interview-prep/`. Don't edit it by hand |
| `site/data/topics.js` | Every topic id with its name |
| `site/roles/<role>.js` | One profile per role: its name, its topics in study order with their tier, the related topics of other roles, and the advice for its kinds of task (`scenarioHow`) |
| `site/data/q/<topic>.js` | Quiz questions, by primary topic |
| `site/data/scen/<type>.js` | Scenario items, by type |
| `site/data/t/<topic>.js` | Term cards, by primary topic |
| `site/data/guide/<role>.js` | Study guide sections, by the role they were written for |
| `site/data/interview/` | Interview guides, one object per guide (`window.INTERVIEW.<id>`), split over several files. `<id>-sources.js` holds the title and the list of sources and is loaded first; `[[key]]` in a text points to a source in that list. A guide may leave out symptoms, commands, patterns, scenarios and leadership. It may use its own headings (`labels`), and a topic may add what its tag rests on (`why`), its key terms (`terms`, ids of term cards), a second level with lists, tables and code (`more`), what they ask next (`next`), a deeper level (`deep`) and matching topics in other guides (`see`) |
| `site/data/diagrams.js`, `media.js` | Diagrams (SVG) and videos and reading per guide section |
| `site/data/behavioral.js`, `workstyles.js` | Employers, values, prompts and drills; the work styles items |
| `site/data/sites.js` | Labels for source links, such as "AWS documentation" for `docs.aws.amazon.com` |
| `site/chart.js` | The small bar and line charts in the data interpretation scenarios |
| `labs/support/` | Practice files for the support role: `make_log.py` writes log files with faults to find, and `web_lab.py` is a small web server that misbehaves on purpose. The tasks and answers are in `site/learn.html?q=sup-labs`. They need only Python, and they aren't served to other devices |
| `site/interview.js`, `interview.css` | Draws the texts of the interview guides: sources, tables, spoken answers and the long part of a topic. `site/ask.js` makes the questions from them |
| `site/sections.js` | The same for the sections of `site/data/guide/` |

Every item has `roles` (role ids), `topics` (topic ids, first one primary) and `from` (the old `track:id` of every source item; items added on 2026-12-21, the web and mobile term cards and the networking items added on 2026-12-22 use `support-interview:id`, the general sales operations items added on 2026-12-22 use `sales-ops-takehome:id`, the support role's Deployment items added on 2026-12-22 use `support-deploy:id`, its database items added on 2026-12-22 use `support-db:id`, and its web, API, log, operating system, customer, AI and security items added on 2026-12-22 use `support-reports:id`, the term cards about support teams and interview rounds added on 2026-12-22 use `support-rounds:id`, the solutions role's interview items added on 2026-12-22 use `se-fde:id`, the DevOps role's items added on 2026-12-22 use `devops:id`, the BI and analytics engineer role's items added on 2026-12-22 use `bi-ae:id`, and the solutions role's design items added on 2026-12-22 use `solutions-design:id`). A question, term or scenario can also have `imp`, how important it is for a role, such as `{ "support": "more" }` (`more`, `less` or `skip`). The pages show it as a tag, the quiz puts unseen More important questions first, and `quiz.html?topics=spark&imp=more&count=all&start=1` leaves out the rest. A scenario can also have `asks`, the interview questions that it practices, such as `coding#hashmap`: a plan opens it in the set that asks one of them. To add a role: add `site/roles/<id>.js`, list it in `site/data/files.js`, and tag new or existing items with the id.

### How to add a job, a specialty, or a tool

A specialty or a tool is one entry in `site/data/focus.js`, and nothing else changes. The start page, the plan, Edit topics and "Paste the job posting" all read it from there. The comment at the top of the file explains every field. This would add the specialty Storage to two jobs:

```js
{ id: 'storage', name: 'Storage',
  jobs: { 'aws-support': 0, devops: 0 },       // the jobs it fits, and how many interview reports name it there
  up: 'objstore hosting cdn disk cloud-cost',  // the topics it brings forward, the most important one first
  own: '',                                     // the topics that a job needs only for it: extra when another specialty is chosen
  find: '\\bobject storage\\b|\\bblock storage\\b|\\bS3\\b',  // the words that find it in a posting
  source: 'research/63, part 3' },             // where the topics and the numbers come from
```

It goes under `specialties`. A tool looks the same and goes under `tools`. Its numbers say how many of 100 postings ask for it, and `group` names the tools that take each other's place, such as AWS and Azure. The ids of the topics are in `site/data/subjects.js`.

A job has an entry in three files:

1. `site/data/paths.js`: the job, with the titles that belong to it (`match`), the topics of each round, and the jobs next to it (`near`), whose questions fill a long plan. Its id also goes into one of the `groups`. A few titles from real postings go into `tests/lib/titles.js`, so that the tests check that they open this job.
2. `site/data/plans.js`: one line under `rounds`, which says what each of its rounds is: a recruiter call, an online test, a technical round or a final loop. When its interviews test some kinds of tasks more than others, a line under `tasks` says how often each comes. Without it, all kinds take turns. When its last day has technical interviews too, a line under `techSets` says how often a set of the final loop comes from the technical round, and a line under `first` which questions this loop begins with.
3. `site/data/focus.js`: the topics that every version of the job needs (`basics`), and its id under `jobs` of the specialties and tools that fit it.

Then run these, and the tests in `tests/`:

```sh
node tools/subject-picks.js
node tools/build-asked.mjs
node tools/build-search.js
node check-data.js
```

The last one names what is missing or wrong, such as a topic that doesn't exist or an entry without a source.

### Check the data

```sh
node tools/subject-picks.js
node check-data.js
```

Other checks and lists:

| Command | What it does |
|---|---|
| Each file in `tests/`, such as `node tests/links-test.js` | Test the server, the question engine, the search, the pages, the plans, the learning rules, and every link inside the site |
| `node tools/card-digest.js` | Copies the employer cards into the site. Run it after a change in `career-data/interview-prep/`. The layout of a card is in `tools/card-template.md` |
| `node tools/jd-skill-coverage.mjs` | Counts the skills in the saved job postings and how well the site covers each one |

To be quizzed out loud, ask Claude Code in this folder, for example "quiz me on DNS". The skill in `.claude/skills/voice-quiz/` asks the site's own questions and records the answers in the same log. For a whole mock interview, say for example "interview me for the AWS job, technical round, 20 minutes". The skill in `.claude/skills/mock-interview/` asks follow-up questions like an interviewer, and gives feedback after each answer. The site shows its notes under Review, History.

The first command updates `site/data/picks.js` and is needed after any change to questions, exercises, terms, guides or the subject map. The second one checks everything.

It loads the data the way a page does and checks duplicate ids, missing fields, answer keys, a reason for every wrong option, a source on every item (scenarios written without one carry `basis: 'original'`), links between items, role, topic and importance tags, unlisted data files, the interview guides (importance tags, https sources, the spoken length of the model answers, and tables of at most 4 columns), that every topic, case, section, question, exercise and term belongs to a subject and no text is shown by two, that every study sheet leads somewhere, and the writing rules (no em dash, en dash or emoji). It exits with an error on any problem.

### Study on an iPad or phone

`serve.js` serves the site from this computer to other devices on the same Wi-Fi. It needs Node.js and no packages. A page gets all its data files in one zipped answer (`/site/files`, used by `fetchFiles` in `site/common.js`), so it also opens quickly away from home. Pages and scripts are zipped too. On another server the files load one by one.

```sh
node serve.js
```

It prints an address such as `http://192.168.68.52:8080`. Open it on the other device. Press Ctrl+C to stop. `node serve.js 8081` uses another port. On an iPhone or iPad, open the start page, tap Share, then "Add to Home Screen": after that it opens like an app.

While it runs, anyone on the same network can open the pages, so use it on a network you trust. It serves only the top-level `index.html` and the `site` folder, read-only. Everything else, including `.git`, `serve.js`, `README.md`, `research/`, `tests/` and `private/`, returns 404.

**The same on every device.** Opened through `serve.js`, the pages keep one state for all devices: ratings, missed questions, highlights and Important marks in `private/answers.jsonl`, and plans, stories and settings in `private/state.json` (`site/sync.js`, `POST /api/state`). A page takes over what other devices changed when it opens. When two devices changed the same text, the later one counts, and the other one is kept in `private/state-history.jsonl`. A device without a connection keeps its changes and sends them later. Devices of the same Tailscale network can use it from anywhere. "For another device" on a plan (its tab Change) makes a link for a device that does not share this state. On a page opened with `localhost`, the link gets the name of this computer (`GET /api/host`).

**How many questions.** Every start has a box for any number, and the choice is kept for the next time. The tab Change of My plan has the number of questions in the plan and in a set, and the number of sets.

**Always on (macOS).** A LaunchAgent in `~/Library/LaunchAgents` can start the server at login: run `node serve.js` with the variable `RESTART=1` and the key `KeepAlive`. Then the server also starts again by itself when `serve.js` changes. Use the name of the computer as the address, such as `http://my-mac.local:8080`, because its number can change.

### The answer log

Every answer is recorded: quiz answers (question, topic, options chosen, right or wrong, the "I'm guessing" tick, mode, seconds), scenario results (points of the maximum), work styles answers and behavioral drill answers. Each entry also has the time, the role and a random id for the browser.

- Each browser keeps its own log, so recording works with no server.
- Opened through `serve.js`, a page sends each answer to `POST /api/answers`, which appends one JSON line to `private/answers.jsonl` on this computer. `private/` is in `.gitignore`, and the server writes nothing if it is not. Answers that could not be sent wait in the browser and go out with the next answer or page load. An answer sent twice is stored once.
- `GET /api/answers` returns the whole log, so the laptop and an iPad share one history. Any other address under `private/` returns 404.
- Only this computer and private network addresses (10.x, 172.16 to 31.x, 192.168.x, and IPv6 local addresses) may read or write the log. A request may carry at most 500 answers in 256 KB, must be `application/json` from the same site, and only known fields with valid values are kept.

Test the server and both endpoints with:

```sh
node tests/serve-test.js
```

It starts `serve.js` on a free port with a temporary log file, so `private/` is not touched.

### What comes back

The pages read the answer log (the server's when served, plus this browser's) and work out what to repeat by fixed rules, with no account, key or web request. A question rated "Not yet" comes back once at the end of the same practice, and then after 10 minutes in Review and in the next mock interview. After a second try that went well, it waits an hour when an interview is near. "Got it" with less than half of the key points ticked keeps its rating and comes back like a "Not yet". "Got it" on the first reading of an answer says that it was understood, so it is not yet one of the right answers from memory that end the repeats. In a mock interview, less than 5 seconds can only be "Not yet". In the last 36 hours before an interview, each question of its plan that was said before comes once more, and none is planned for later. A repeat of a plan takes the missed ones first and then the others, both with the most asked first. A question that was missed three times in a row comes last, until it was right once, so that the others get their turn. A task rated "Not yet" comes back after an hour when an interview is less than 2 days away, and else on the next day. For the quick quiz:

- A miss comes back once at the end of the same quiz session. That repeat is logged but not counted, so the question stays missed until a later session.
- A right answer with "I'm guessing" ticked counts as missed.
- A question is mastered after right answers on 2 different days. A study day starts at 4 AM, so an evening that goes past midnight is one day.
- A question answered right is due again 1, 3 and 7 days after its 1st, 2nd and 3rd right day.
- The ones missed come first, the ones that were marked sure before the others.
- In a plan for an interview less than 2 days away, a shorter schedule counts in minutes and hours.

Every number is a labelled setting in `site/learn/review.js`. They are design choices. `research/65-study-site-organization-2026-12-24.md` holds them against studies.

## Research notes

Working notes, raw tables and long reports that nothing used any more were deleted on 2026-12-24. The notes below link to the last version of each. The folders as they were before: [research_notes](https://github.com/austin931114/job-search/tree/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/research_notes), [reports](https://github.com/austin931114/job-search/tree/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/reports), [research](https://github.com/austin931114/job-search/tree/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/research). To bring a file back: `git checkout 1d7f9c79 -- "<path>"`.

| File | Content |
|---|---|
| `research/02-amazon-support-engineer-ii.md` | Amazon job 10624392: assessment modules, profile choice, study checklist, free official study material, job level and team, interview reports, pay data |
| `research/07-interview-depth-and-practice-tool.md` | AWS support interview format from Amazon's own guide, 6 new troubleshooting topics with AWS sources, and the evidence behind the Study next rules |
| `research/10-program-manager-hiring.md` | What eight employers with program and project manager openings publish about their hiring stages, scoring and values |
| `research/11-analyst-hiring.md` | What analyst interviews test at five employers |
| `research/12-solutions-engineer-hiring.md` | Solutions, sales, customer success, and forward deployed engineer hiring at eight employers |
| `research/13-data-ai-engineer-hiring.md` | Data and AI engineer hiring at five employers |
| `research/14-datacenter-capacity-procurement-hiring.md` | Data center capacity, procurement, and supply chain roles: what hiring tests |
| `research/15-datacenter-technician-hiring.md` | What data center technician hiring tests |
| `research/17-knowledge-verification-2026-12-16.md` | Every question, scenario, guide section, term card and employer checked against its source on 2026-12-16: counts by role, every change, flagged items, and what was not checked |
| `research/18-job-search-setup-2026-12-18.md` | How the whole setup fits together on 2026-12-18: folders, the sync, career-ops and its data, where the search stands, how submissions happen, open questions and loose ends |
| `research/19-deployment-interview-guide-2026-12-22.md` | The support role's Deployment interview guide: what Amazon confirms about the interviews, how the facts were checked, the corrections that matter most, and what stays unconfirmed. Section 9 records the second pass (the two postings, 16 candidate accounts, 2026 changes) |
| `research/20-light-system-design-2026-12-22.md` | Light system design rounds for solutions, forward deployed and implementation engineers: what 858 postings, employer guides and candidate reports show, 12 topics at 3 depths, 10 original prompts with model answers and text diagrams, and the 20 things to learn first. The posting counts, fact checks and 12 more practice prompts are in `research_notes/light-system-design-2026-12-22/` |
| `research/21-job-search-improvements-2026-12-22.md` | What to change in the job search: verified research on referrals, cold-application baselines, volume, AI-written applications, employer application limits and remote versus hybrid; the repository's own numbers (75 applications, one outcome recorded only in a note); and the setup fixes |
| `research/22-database-troubleshooting-2026-12-22.md` | Database troubleshooting for support engineer interviews: what 116 candidate reports, 20 sources from the hiring side and 25 current support roles name, how people who got such jobs prepared, 16 topics at 3 depths (query plans, indexes, locks, connection pools, replication, restores and more) for PostgreSQL, MySQL, MongoDB, Snowflake and DynamoDB, 15 more topics with their place on the site, 26 original scenarios with walk-throughs, and the 20 things to learn first |
| `research/23-containers-and-pipelines-2026-12-22.md` | What DevOps, platform and support interviews test about Docker, Kubernetes, Helm, GitHub Actions, Jenkins, Terraform and CloudFormation: a count of 856 postings, interview data and employer guides, 18 topics at 3 depths, 67 practice questions, 22 original troubleshooting scenarios with model answers, and the 20 things to learn first |
| `research/24-web-fundamentals-interviews-2026-12-22.md` | Web fundamentals that support and customer-facing engineering interviews test: a count of 75 US support postings at 47 employers and 562 other customer-facing postings, what employers publish about their interviews, 16 topics at 3 depths (HTTP, cookies, caching, CORS, TLS, DNS, proxies, REST APIs, rate limits, webhooks, OAuth, JWTs, SAML, SCIM, curl and HAR files), 50 practice questions, 30 original "works here, fails there" and "fails only sometimes" scenarios with model answers, and the 20 things to learn first |
| `research/25-support-interviews-networking-2026-12-22.md` | Real interviews for AWS support and similar jobs, and what they ask about networks: how the phone interview and the loop run, the topics ranked by 20 interview reports and by AWS's own postings, what separates strong answers from weak ones, what other employers add, how the networking guide was built and checked, and what stays unknown |
| `research/26-linux-interview-coverage-2026-12-22.md` | What real interviews for AWS support and similar jobs ask about Linux: 33 reports counted by theme, in which form the questions come, what was missing in the Linux guide and where it is now |
| `research/28-support-interview-topics-2026-12-22.md` | What support interviews ask besides the AWS services, and where to study it: 20 accounts from AWS and Amazon with how each one was read, 243 open Amazon postings counted, 13 of them by the exact skills they name, whether scripts come up, how people who were hired prepared, and what stays unknown |
| `research/29-support-interview-experiences-2026-12-22.md` | Support interviews outside AWS, from people who were there: what 15 full accounts have in common, what interviewers say they score, why people weren't hired, how those who were hired prepared, what the daily work is like, and what stays unknown |
| `research/30-devops-interview-experiences-2026-12-22.md` | DevOps, platform and reliability interviews, from people who were there: what 19 accounts have in common, counted next to the support interviews and 721 postings, what interviewers say they look for, why people weren't hired, how those with an offer prepared, what was missing on the practice site and where it is now, and what stays unknown |
| `research/31-solutions-and-forward-deployed-interviews-2026-12-22.md` | Interviews for solutions engineers, forward deployed engineers and the jobs next to them: the printed steps of 54 jobs, the rounds counted in 76 candidate reports, the topics counted in 826 postings, what employers and hiring managers say they look for, why people were turned down, how others prepared, the rules on AI tools, and what stays unknown |
| `research/32-bi-analytics-engineer-interviews-2026-12-22.md` | Interviews for analytics engineers and BI roles: what 46 postings name, the rounds as employers and candidates describe them, how published take-homes are graded, what hiring managers look for, how six people prepared, what was missing on the practice site and where it is now, and what stays unknown |
| `research/33-design-rounds-second-pass-2026-12-22.md` | Design rounds for solutions, forward deployed and implementation engineers, second pass: 99 candidate reports, 16 employers' exercises, 8 interviewers and 269 postings counted by topic, which round each role gets, why people were turned down, what they used to prepare, the updated 20 things to learn first, and what stays unknown. One row per report is in `research_notes/light-system-design-2026-12-22/accounts.csv`, and the posting counts are in `posting-topic-counts.csv` next to it. They replace the percentages in guide 20 |
| `research/34-study-map-and-knowledge-check-2026-12-22.md` | How all study material is organized since 2026-12-22 (job family, round, subject), how the best text for each subject was chosen, the second fact check of all interview guides with the corrections worth knowing, what nobody could check, what is still missing, and how to add something. Every checked claim, the findings and the corrections are in `research_notes/knowledge-check-2026-12-22/` |
| `research/35-support-infra-verification-2026-12-23.md` | Second check of the support, cloud and infrastructure prep: what nine checks read, what they fixed and what stays open |
| `research/36-solutions-gtm-verification-2026-12-23.md` | Check of the solutions, forward deployed, implementation and go-to-market prep, with the evidence behind each change |
| `research/37-data-ai-verification-2026-12-23.md` | Check of the data, analytics and AI prep: about 1,500 claims tested, 83 facts corrected in 166 places, 15 topics and 171 practice items added |
| `research/38-program-behavioral-verification-2026-12-23.md` | Check of the program, supply chain and behavioral prep: every fix, added topic and tag change with its source |
| `research/39-online-assessments-and-screening-tests-2026-12-23.md` | Online assessments and screening tests: the sources, test by test. To study, open `site/topics.html#screens` |
| `research/40-recent-changes-2025-2026-2026-12-23.md` | What changed in 2025 and 2026 in AWS, Azure, Google Cloud, Linux, the web, containers, data platforms, BI, AI and business tools, and how the site caught up |
| `research/41-industry-knowledge-2026-12-23.md` | The evidence behind the site's answers to "What do you know about our industry?" for eight industries |
| `research/42-recruiter-screens-and-offers-2026-12-23.md` | Recruiter screens, staffing agencies, pay and offers: what the first calls and the final steps ask, with sources |
| `research/43-amazon-question-gap-audit-2026-12-23.md` | How well the site covers the questions that candidates report for AWS support jobs, how that was measured question by question, and what was added |
| `research/44-question-bank-support-infra-2026-12-23.md` | Support and infrastructure question bank: 481 reported questions scored against the site. It answers 449 at the depth asked, up from 229 |
| `research/45-question-bank-solutions-gtm-2026-12-23.md` | Solutions, forward deployed, implementation and go-to-market question bank: reported questions from 2024 to 2026 scored against the site |
| `research/46-question-bank-data-ai-2026-12-23.md` | Data, analytics and AI question bank: 594 reported questions scored against the site. It answers 586 at the depth asked, up from 224 |
| `research/47-question-bank-program-supply-2026-12-23.md` | Program, supply chain and behavioral question bank: the site answers 316 of 335 dated role questions, up from 166 |
| `research/48-job-posting-skill-coverage-2026-12-23.md` | What 170 saved job postings ask for (223 skills), and how well the site covers each skill |
| `research/49-gaps-infra-2026-12-23.md` | Infrastructure and operations topics that the employer cards found missing: what was added and from which sources |
| `research/49-short-plans-2026-12-23.md` | The short plans for an interview 1 hour to 2 days away: how they are built, the two study modes, and what was measured |
| `research/50-gaps-data-biz-2026-12-23.md` | Data, analytics and business systems topics that the employer cards found missing |
| `research/51-gaps-health-risk-2026-12-23.md` | Healthcare, fraud and compliance topics that the employer cards found missing |
| `research/52-gaps-industries-2026-12-23.md` | Industry topics that the employer cards found missing: voice agents, public sector work, shipment tracking, crypto, export controls, sales tax and more |
| `research/53-gaps-markets-2026-12-23.md` | Market primers for 22 employers: what the company sells, to whom, how it earns money and who it competes with |
| `research/54-learning-skills-2026-12-23.md` | Learning skills for AI assistants that were read and checked, and what they changed on the site |
| `research/55-interview-first-rebuild-2026-12-23.md` | The rebuild around the interview question: which duplicate parts, topics and quiz questions were merged, and what was compared and kept apart |
| `research/63-cloud-support-specialties-2026-12-24.md` | The specialties of cloud support engineers at AWS: which are real, what each one needs, whether the site has it, and the tools that postings name. The source of `site/data/focus.js` |
| `research/65-study-site-organization-2026-12-24.md` | How the study site is organized, held against studies on learning and measured: when a question comes back, how people rate themselves, speed, and what is open |
| `research/63-check-…`, `64-check-…`, `66-check-…`, `67-check-…` | Fact checks of the site from 2026-12-24, one per area: what is wrong or out of date, with sources, and which topics are missing |
| `research/68-aws-support-role-and-similar-jobs-2026-12-16.md` | The job at AWS that the interviews are for (10624392) and similar jobs elsewhere: what the team does, what 53 people who say they worked in AWS support report, pay, and what separates those who do well |
| `research/70-plan-review-support.md`, `71-plan-review-ai-dev-data.md`, `72-plan-review-datacenter-program.md` | Do the study plans prepare for the interview? Three reviews from 2026-12-24, tested with interview reports that the plans had not seen: support and cloud jobs, AI, software and data jobs, and data center, buying and program jobs. Verdicts, gaps, the changes they propose, and what the ones that were built brought |
| `research/73-plan-review-study-method.md` | The best way to study for 1 hour, 4 hours, 1 day and 2 days: what studies say about reading, recalling, repeating, breaks and sleep, how far the site did that, four time tables, rules for code, and ten changes with what was built |
| `research/74-data-center-operations-plan.md` | The plan for data center operations and the new order of the technician plan: what 69 interview reports ask, where the new answers come from, and what is open |
| `research/75-specialties-and-tools-for-every-job-2026-12-24.md` | The specialties and tools that the start page offers for each job: how they were counted, what is thin, and how well "Paste the job posting" reads saved postings |
| `research/78-machine-learning-engineer-2026-12-24.md` | The plan for machine learning engineers: what 110 interview reports ask, the eight new answers and their sources, and what is open |
| `research/79-plan-and-practice-layout-2026-12-24.md` | The layout of My plan and Practice on a phone, an iPad and a computer: what was measured, what the sources say, and what was built |
| `research/80-review-and-stories-layout-2026-12-24.md` | The layout of Review and My stories on a phone, an iPad and a computer: what was measured, what the sources say, and what was built |
| `research/81-technical-sets-final-loop-2026-12-24.md` | Technical questions in the final loop: which jobs have them and how often, the evidence for each job, what they bring in a test with new reports, and what is open |
| `research/82-buyer-and-technician-questions-2026-12-24.md` | Two questions for buyers (category strategy, savings) and one for technicians (cross-connects, remote hands, returned parts): what candidates report, the sources, and what is open |
| `research/83-missing-concepts-2026-12-24.md` | The 26 basic concepts that no word explained, from JSON, HTML and Git branch to should-cost, HEDIS and FERPA: each fact with its official source and a quote, what ran on a computer, what the second readers corrected, and what is open |
| `research/84-practice-without-typing-2026-12-24.md` | Practice with taps only: every kind of practice that had a field to type in, which commit added it, when the plans began to lead to it, and what stands in its place |
| `research/86-interview-gaps-2026-12-24.md` | What interviews ask and the site does not answer yet, for every job: 1,009 gaps by how often they are asked, answers that a plan shows too late, how it was checked, and its limits. The list with questions, short answers and sources is `research_notes/Interview gaps/gaps.json` |
| `research/87-study-site-review-2026-12-25.md` | Review of the whole study site by sixteen agents: what is better now, with the numbers before and after, what waits for the owner, what research says about learning fast, and how sure all of this is |
| `research/88-technician-online-test-2026-12-28.md` | Practice for a data center technician's online test: why work situations come first, what was added to the site, and what rests on judgment |
| `research/89-technician-learning-kit-2026-12-28.md` | New questions, tasks and 45 videos for the technician interview: what reports name, what is judgment, and how the videos were checked |
| `research/90-technician-fact-check-2026-12-28.md` | Fact check of the technician plan: reports that had the wrong job, questions that did not fit, 18 corrected sentences, videos checked by their transcripts, and what is not verified |
| `research/91-technician-coverage-2026-12-29.md` | What the technician plan still lacked, compared with the posting and with new reports: 7 new questions, and the list `named` in the plans |
| `research/92-question-format-and-cues-2026-12-29.md` | Which kinds of questions technicians get, and how heavy the answer pages are: six server faults, key words, follow-up questions in a row |

## How reliable the content is

- **Checked on 2026-12-23, new topics:** the topics that the employer cards found missing (research notes 49 to 53). AI reviewers compared 5,456 statements about markets, health, fraud, compliance, infrastructure, data and business systems with the source that each one names. A second reviewer tried to refute each correction before it went in. 1,196 texts changed.
- **Checked on 2026-12-23, question banks:** interview questions reported from 2024 to 2026 were matched to the site and scored, area by area (research notes 44 to 47). What was missing was added, with sources.
- **Checked on 2026-12-23, all areas:** a second fact check of the support, solutions, data and program prep (research notes 35 to 38), and of everything that changed in 2025 and 2026 (note 40).
- **Checked again on 2026-12-22:** all 10 interview guides, the Deployment sections, and the whole site for contradictions. Seven AI checkers, each with one part, compared 2,541 claims with the documentation, standards, man pages or source code that own them. 70 texts needed a change, none of them serious, and all are corrected. 16 claims stay open, mostly because a site refuses automated readers. Details: `research/34-study-map-and-knowledge-check-2026-12-22.md`.
- **Checked against sources on 2026-12-16:** every quiz question (732), scenario (156), guide section (63), term card (1,246) and employer entry (30). An agent opened each cited source, recomputed every number with a script and ran every SQL exercise in SQLite; a second agent tried to refute each proposed fix before it was applied. 2,129 items were correct as written, 84 were fixed (51 facts, 33 sources only), 4 are flagged and 10 cite a page that blocks automated readers. No answer key was wrong. Details, every change and the flagged items: `research/17-knowledge-verification-2026-12-16.md`.
- **Checked twice:** the support role's questions, scenarios and guide sections. On 2026-12-15 review agents checked each question then in the quiz; on 2026-12-16 a full pass and a second, adversarial pass checked all of them again.
- **Added and checked on 2026-12-21:** 105 questions, 45 term cards and 3 guide sections of the support role on Spark, Hadoop, AWS analytics, networking and Linux. They are original and written from official documentation. A separate agent opened each cited source and tried to refute each answer. No answer key was wrong; about 50 explanations, options and sources were corrected.
- **Added and checked on 2026-12-22:** the support role's Deployment guide: 19 guide sections, 59 questions and 92 term cards, original and written from official documentation. A research run took three votes on each interview fact. Then seven agents, one per area, opened all 272 cited pages and tried to refute each claim. They found about 150 problems, mostly outdated facts, and each fix was read again on the live page. A second pass the same evening, with three more fact checks, brought it to 23 guide sections, 79 questions and 115 term cards. It added what the interviews cover (the two postings and 16 candidate accounts), a release that causes an incident, configuration management, load balancers and 2026 changes. Details: `research/19-deployment-interview-guide-2026-12-22.md`.
- **Added and checked on 2026-12-22:** the support role's web and mobile interview guide: 91 topics, 41 pattern questions, 62 scenarios (10 of them are outputs to read, and 8 are small programs with one bug), 68 practice questions, 75 term cards and 45 quiz questions (`site/data/q/webaws.js`). And a guide on incidents and customer advice: 20 topics, 8 role plays, 20 quick questions, 12 term cards and 22 quiz questions (`site/data/q/support.js`). All are original and written from official documentation. Five agents, each with its own part, compared the texts with the cited pages, answered the quiz questions on their own and ran the code. They found 281 places to correct, 7 of them wrong statements, and all were corrected. AWS Knowledge Center articles refuse automated readers, so the guides do not cite them. What candidates report about these interviews, without any question they were asked, is in `research/27-web-mobile-interview-coverage-2026-12-22.md`.
- **Added and checked on 2026-12-22:** the support role's networking interview guide (`?guide=network`): 84 topics, 48 pattern questions, 50 scenarios, 84 practice questions and a drill of 27 commands, with 33 quiz questions, 27 term cards, 9 behavioral prompts and one study guide section. It is original and written from official documentation. Eleven agents, each with its own part, tried to refute it against the saved pages of its 370 sources. They found 185 problems, 18 of them wrong statements, and each fix was read again on the page. What people report about the interviews is labelled as reported. Details: `research/25-support-interviews-networking-2026-12-22.md`.
- **Added and checked on 2026-12-22:** the support role's databases interview guide (`?guide=db`): 36 topics, 61 model answers, 33 scenarios, 51 practice questions and a drill of 33 short tasks, with 30 quiz questions, 25 term cards and 13 exercises. It is original and written from official documentation. Six agents, each with its own part, tried to refute it, and each problem they found was checked again before the text was corrected. The PostgreSQL commands were run on version 16. The commands for MySQL, SQL Server, MongoDB and AWS were compared with the documentation and not run. What comes up in interviews is counted from 116 candidate reports, 77 of them seen only as search summaries. Details: `research/22-database-troubleshooting-2026-12-22.md`.
- **Added and checked on 2026-12-22:** the support role's Linux interview guide (`?guide=linux`): 39 topics, 75 model answers, 40 scenarios (5 of them are simulations with real outputs), 56 practice questions and a fast round of 78 short questions, with 107 term cards and 56 quiz questions. It is written from man pages and from AWS, Red Hat, Ubuntu, Docker and kernel documentation. Five agents tried to refute the new texts and found about 95 points, all corrected. The commands were run on Amazon Linux 2023 and Ubuntu 24.04 in containers, not on a real EC2 instance.
- **Added and checked on 2026-12-22:** the support role's guide on the rounds, questions about you, and the customer (`?guide=support`): 28 topics, 30 pattern questions, 30 cases (5 of them are simulations) and 48 practice questions, with 14 term cards. The questions, customers and numbers are original. The parts about interviews come from 15 accounts read in full, from interviewers' own posts and from employers' pages, and are labelled with their source. The outputs in four simulations were recorded on test machines broken on purpose, and the other cases follow each product's documentation. A research run took three votes on each of its 25 main statements, and 24 held. Then four agents, each with its own part, tried to refute the guide. They reported more than 100 points, 38 of them wrong statements, and each was checked on the page before the text was corrected. Details: `research/29-support-interview-experiences-2026-12-22.md`.
- **Added and checked on 2026-12-22:** what every support area shares: web basics, logs and scripts, operating systems, customers, AI tools at work and attacks, with more on APIs, sign-in and networks. That is 162 quiz questions, 53 term cards, 11 study guide sections, 44 scenarios (16 of them commands and small scripts) and two sets of practice files in `labs/support/`. The practice material is original. Five reviewers (AI agents), each with one part, opened the cited pages, ran the commands and tried to prove the texts wrong. All 162 marked answers held. They found 107 points in explanations, examples and sources, about 15 of them plain mistakes, and each correction was checked on the page or by running it. Details: `research/28-support-interview-topics-2026-12-22.md` and `research/24-web-fundamentals-interviews-2026-12-22.md`.
- **Added and checked on 2026-12-22:** the containers and pipelines guide (`research/23-...`). Four agents, one per area, tried to refute it against the cited pages and the tools' source code. They found 76 problems, 11 of them wrong statements, and the text was corrected. Its Helm, Terraform, GitHub Actions and Jenkins examples were checked against the documentation and not run.
- **Added and checked on 2026-12-22:** the DevOps role (`site/index.html?role=devops`) and its interview guide (`?guide=devops`): 46 topics, 47 cases (live rounds, files and scripts to write, files to review) and 52 practice questions, with 61 quiz questions, 14 scenarios, 59 term cards and 4 study guide sections. All are original. Five AI reviewers tried to prove the texts wrong, and what they found is corrected. The small scripts and the Docker, Git and Python examples were run. The Kubernetes, Helm, Terraform, GitHub Actions and Jenkins examples were compared with documentation and source code, and nobody ran them. Details: `research/30-devops-interview-experiences-2026-12-22.md`.
- **Added and checked on 2026-12-22:** the solutions role's interview guide (`?guide=se`): 39 topics, 70 model answers, 30 customer situations and 47 practice questions, with 58 quiz questions, 32 scenarios, 43 term cards and 4 study guide sections. All are original. The rounds are counted in 54 jobs whose employers print the steps, 76 candidate reports and 826 postings. Only a summary and the first round of each report can be read without a membership, so the numbers from the reports are lower limits. Four AI reviewers compared the texts with the sources. 53 of the 254 sentences that name a source needed a change. 49 of the 89 role-plays, practice questions and cases needed at least a small one, and 12 of those were wrong. All 53 quiz answers held. Everything they found is corrected, and the Python and SQL examples were run. Two more reviewers then read what came later, and the cases and study guide sections once more. 19 of 36 cases and sections, and 11 of the 12 new topics, role-plays and questions, needed at least a small change. That is corrected, too. Details: `research/31-solutions-and-forward-deployed-interviews-2026-12-22.md`.
- **Added and checked on 2026-12-22:** the BI and analytics engineer role (`site/index.html?role=bi-ae`) and its interview guide (`?guide=bi`): 25 topics at 3 levels, 75 questions with model answers, 25 cases and 49 quick questions, with 105 quiz questions, 32 scenarios, 77 term cards and 8 study guide sections. The role also shows 122 quiz questions, 22 scenarios and 148 term cards that other roles already had. All are original. Published take-homes are described and not named, because some may still be in use. Four AI reviewers tried to prove the texts wrong. They found 81 points, 11 of them wrong statements, and all are corrected. One of them answered the 105 quiz questions without the key, and all 105 answers matched. 45 older questions of this role got options of similar length, because the right one was clearly the longest, and a fifth reviewer checked them the same way. The SQL, Python and dbt examples were run. DAX, Tableau, Looker, Snowflake, BigQuery and Airflow were compared with documentation, and nobody ran them. 15 of the 26 candidate reports were seen only as search summaries. Details: `research/32-bi-analytics-engineer-interviews-2026-12-22.md`.
- **Added and checked on 2026-12-22:** the solutions role's guide on the light system design round (`?guide=design`): 41 topics at 3 levels with their key terms, 34 follow-up questions, 23 design prompts and 53 practice questions, with 53 quiz questions, 45 term cards, 9 timed scenarios and one study guide section. All prompts, customers and numbers are original. Ten AI readers checked it in two rounds. The first seven found more than 250 points and 15 gaps, the last three sent 112 more, and nearly all were worked in. The two that mattered most: my own labels for the reports and some word counts in the postings had been too generous, so both were counted again. What people report about the interviews is labelled as reported. Details: `research/33-design-rounds-second-pass-2026-12-22.md`.
- **Reported:** interview stages, interview questions, and pay figures from candidate reports. Each is labelled where it appears.
- **Not checked against sources:** the diagrams, the videos and reading lists, and the advice in `site/roles/`.
- **Unknown:** no employer here publishes question content, a scoring method or a pass mark for its assessments.


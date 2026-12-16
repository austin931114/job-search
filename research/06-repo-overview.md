# Repo overview: what this repository holds and how to use it

Written on 2026-12-16 from a read of the working tree at commit `baf805e`. Each claim cites a repo-relative path, with a line number where one exists. "Counted" means the number comes from loading `aws-support-prep/data/*.js` in a Node `vm` context on 2026-12-16, not from the README. Nothing in the repo was changed except this file. It replaces an earlier draft of 281 lines that another run wrote at the same path. That draft was untracked, so no copy of it remains. The last section says which parts of it I read and re-checked.

The file name follows the numbering already used in `research/` (`01-` to `05-`), so the path is `research/06-repo-overview.md`, not `research/repo-overview.md`.

## What this repo is

This repo holds 6 static practice pages for the Amazon online assessment for Support Engineer II (AWS Support Engineering), 5 research notes, and one small Node.js file server (`README.md:3-46`). The pages contain 166 multiple-choice technical questions, 29 work simulation items, 42 work style items, a 9-section study guide, and 523 term cards (`README.md:11-16`, counted). The research notes are the "other things": a job search with 17 open postings, research on the Amazon role, its interviews and pay, and the evidence behind the study method (`README.md:40-46`). Everything is plain HTML, CSS, and JavaScript with no build step, no `package.json`, no tests, and no license file (`README.md:7`, top-level listing). No file claims to contain real or leaked Amazon assessment questions, and every practice page says its content is original (`README.md:24`, `aws-support-prep/index.html:12`, `aws-support-prep/index.html:238`).

The start page is a plan for one day of study. A research note says the candidate decided on 2026-12-15 to take the assessment the next day, which is 2026-12-16 (`research/04-preparation-method.md:5`).

## File map

28 files are tracked by git (`git ls-files`), 1,179,463 bytes in all. Lines and bytes come from `wc -lc`.

| Path | Lines, bytes | Purpose |
|---|---|---|
| `README.md` | 62, 8,219 | Describes the pages, the server, the research notes, how reliable the content is, and a data check command |
| `serve.js` | 75, 3,597 | Read-only HTTP server for `aws-support-prep/`, for an iPad or phone on the same Wi-Fi |
| `.gitignore` | 3, 92 | Excludes `private/` and `.DS_Store`. Line 1 says the GitHub repository is public |
| `.git/` | folder | Git history: 4 commits on `main` |
| `aws-support-prep/` | folder, 9 files and `data/` | The practice pages |
| `aws-support-prep/index.html` | 311, 28,148 | Start page: one-day priority list, test-day checklist, background with sources |
| `aws-support-prep/cheatsheet.html` | 631, 63,388 | Study guide in 9 sections |
| `aws-support-prep/glossary.html` | 127, 6,391 | Terms page: the 523 term cards by topic, with search and a quick review mode |
| `aws-support-prep/technical.html` | 570, 30,294 | Technical quiz: setup, 4 modes, feedback, results, history |
| `aws-support-prep/simulation.html` | 336, 19,887 | Work simulation practice: 4 item types with scoring and reasons |
| `aws-support-prep/workstyles.html` | 229, 21,002 | Work styles drill. Its 42 items are inside this file, not in `data/` |
| `aws-support-prep/common.js` | 206, 9,747 | Shared helpers: local storage, navigation bar, topic table, source labels, video cards |
| `aws-support-prep/gloss.js` | 342, 17,173 | Finds glossary terms in page text, underlines them, and shows the term card |
| `aws-support-prep/style.css` | 725, 39,249 | Shared styles: light and dark themes, phone layout, print, reduced motion |
| `aws-support-prep/data/` | folder, 11 files | Question, simulation, term, diagram, and media data |
| `aws-support-prep/data/q-networking.js` | 192, 32,316 | 27 networking questions |
| `aws-support-prep/data/q-linux.js` | 157, 23,429 | 22 Linux questions |
| `aws-support-prep/data/q-bigdata.js` | 122, 17,250 | 17 big data questions |
| `aws-support-prep/data/q-analytics.js` | 157, 24,093 | 22 analytics questions |
| `aws-support-prep/data/q-aiml.js` | 303, 29,362 | 25 AI and machine learning questions |
| `aws-support-prep/data/q-databases.js` | 185, 27,991 | 26 database questions |
| `aws-support-prep/data/q-aws-core.js` | 192, 34,418 | 27 AWS core questions |
| `aws-support-prep/data/sim.js` | 297, 34,998 | 29 work simulation items |
| `aws-support-prep/data/glossary.js` | 528, 503,374 | 523 term cards, one per line. The largest file in the repo |
| `aws-support-prep/data/diagrams.js` | 542, 34,547 | 19 SVG diagrams drawn in code, each with the question ids it explains |
| `aws-support-prep/data/media.js` | 302, 36,000 | 54 YouTube videos and 63 reading links for the 9 guide sections |
| `research/` | folder, 5 tracked files and this file | Research notes |
| `research/01-job-search-2026-12-14.md` | 79, 10,937 | 17 open job postings, near misses, checks before applying |
| `research/02-amazon-support-engineer-ii.md` | 161, 13,839 | The Amazon job: assessment modules, profile choice, study material, team, interviews, pay |
| `research/03-assessment-fact-bank.md` | 176, 27,074 | 15 verified fact entries on AWS Support practice and the Leadership Principles |
| `research/04-preparation-method.md` | 240, 35,820 | Evidence review on how to prepare, with a six-day rule set |
| `research/05-test-focus-and-relearning.md` | 140, 46,828 | What the test asks, how to relearn in one day, and how the pages apply it |
| `research/06-repo-overview.md` | this file | Untracked. Not staged or committed |

## How to run it

No command in this section was run, except the data check, which is marked.

**Open the pages directly (no server).** The README says to open `aws-support-prep/index.html` in a browser, and that the pages need no server (`README.md:7`). On macOS that is a double-click in Finder, or this command. The `open` command is mine, not from the README. Not run.

```bash
open aws-support-prep/index.html
```

**Serve the pages to an iPad or phone on the same Wi-Fi.** From the repo root (`README.md:30-32`, `serve.js:3`). Not run.

```bash
node serve.js
```

On another port (`serve.js:4`; the README does not mention this form). Not run.

```bash
node serve.js 8081
```

The server prints `On this computer:  http://localhost:8080` and one `On your iPad:      http://<address>:8080   (same Wi-Fi)` line for each network address (`serve.js:70-71`). Open that address in Safari on the iPad. Press Ctrl+C to stop (`README.md:34`, `serve.js:74`).

**Check the practice data.** From `README.md:57-60`. I ran this one on 2026-12-16, and it printed `166 questions, 29 simulation items`, which is the expected output in `README.md:62`.

```bash
cd aws-support-prep
```

```bash
node -e 'const fs=require("fs"),vm=require("vm");const c={window:{}};vm.createContext(c);for(const f of fs.readdirSync("data"))vm.runInContext(fs.readFileSync("data/"+f,"utf8"),c);console.log(c.window.QUESTIONS.length,"questions,",c.window.SIM.length,"simulation items")'
```

### What `serve.js` does, line by line

| Topic | Behavior | Source |
|---|---|---|
| Dependencies | Only Node built-in modules: `http`, `fs`, `path`, `os`. No `npm install` is needed and no `package.json` exists | `serve.js:10-13`, `README.md:28` |
| Node version | None is stated anywhere. The code uses the global `URL` class and arrow functions, so any current Node release works. This Mac has Node v20.20.2 (`node --version`) | `serve.js:39` |
| Directory served | `aws-support-prep/` next to the script, and nothing outside it | `serve.js:15`, `serve.js:44-46` |
| Port | The first command-line argument, or 8080 when it is missing or not a number | `serve.js:16` |
| Address | Listens on `0.0.0.0`, which means every network interface of the computer | `serve.js:63` |
| Methods | GET and HEAD only. Anything else gets 405 | `serve.js:37` |
| Routes | No named routes. The URL path maps to a file. A path that ends in `/` gets `index.html` added, so `/` serves the start page. The query string is ignored by the server; the pages read it in the browser | `serve.js:39-40` |
| File types | Only `.html`, `.css`, `.js`, `.json`, `.svg`, `.png`, `.jpg`, `.ico`. Any other extension, or none, gets 404. So `/data` without a slash is 404, and there is no directory listing | `serve.js:17-26`, `serve.js:45-46` |
| Blocked paths | Names that start with a dot (this also blocks `..`), names with a colon, Windows device names such as `CON` and `NUL`, and null bytes. All get 404 | `serve.js:28`, `serve.js:41-43` |
| Response headers | `Content-Type`, `Content-Length`, `Cache-Control: no-cache`, `X-Content-Type-Options: nosniff` | `serve.js:51` |
| Logging | Prints `Connected: <address>` once for each new client address | `serve.js:49-50` |
| Errors | When the port is in use or not permitted, it prints a hint to try the next port and exits with code 1 | `serve.js:57-61` |
| Security | No password and no HTTPS. Anyone on the same network can read the pages while it runs. It writes nothing | `serve.js:7`, `serve.js:74`, `README.md:36` |

### Where progress is stored

All pages save progress in the browser's local storage under one key, `awsSupportPrep.v1` (`aws-support-prep/common.js:4-12`). Nothing is sent to a server (`aws-support-prep/common.js:1-2`, `aws-support-prep/technical.html:90`). Local storage is separate for each browser and each address, so the same page opened from a file, from `http://localhost:8080`, and on the iPad keeps three separate records. The README states only the device part (`README.md:34`); the per-address part is standard browser behavior, not a statement in the repo.

The only outside request the pages make is for video thumbnails from `i.ytimg.com` in the study guide (`aws-support-prep/common.js:154`, `README.md:7`). I searched the HTML, CSS, and JavaScript for other outside scripts, styles, fonts, and requests and found none.

## Assessment preparation

### What the real assessment contains, as the repo records it

| Module | Length | Source in the repo |
|---|---|---|
| Work Simulation | About 20 minutes | `aws-support-prep/index.html:179` |
| Work Styles Survey | About 10 minutes | `aws-support-prep/index.html:180` |
| Technical Competency Test, up to 3 role profiles | 35 to 45 minutes | `aws-support-prep/index.html:181` |
| Feedback survey, optional, not scored | Not given | `aws-support-prep/index.html:182` |

The start page says the assessment is untimed, takes 60 to 75 minutes, and can be paused and resumed (`aws-support-prep/index.html:185`). Amazon publishes no question content, question count, scoring method, or pass mark (`README.md:53`).

### Topics and profiles covered

The planned profiles in the repo are AI & Machine Learning, Analytics, and Big Data. Big Data replaced Databases on 2026-12-15 because the resume shows Spark work and no database administration (`aws-support-prep/index.html:188`, `research/02-amazon-support-engineer-ii.md:25`).

| Topic | Kind | Tier | Quiz questions | Term cards | Guide section | Videos, reading |
|---|---|---|---|---|---|---|
| Networking | General | More important | 27 | 86 | 1 | 9, 8 |
| Linux | General | More important | 22 | 68 | 2 | 7, 10 |
| Leadership Principles | General | More important | None (work styles drill) | None | 3 | 2, 1 |
| Support practice | General | More important | None (work simulation) | 27 | 4 | 4, 3 |
| Big data | Profile, chosen | More important | 17 | 35 | 5 | 5, 6 |
| Analytics | Profile, chosen | Less important | 22 | 67 | 6 | 5, 8 |
| AI and machine learning | Profile, chosen | Less important | 25 | 66 | 7 | 6, 9 |
| Databases | Profile, dropped | Less important | 26 | 89 | 8 | 8, 9 |
| AWS core | General | Less important | 27 | 85 | 9 | 8, 9 |
| Deployment | Profile | Not covered | 0 | 0 | None | 0, 0 |
| Total | | | 166 | 523 | 9 | 54, 63 |

Sources: tiers and section numbers from `aws-support-prep/common.js:84-92` and `aws-support-prep/cheatsheet.html:14-24`; quiz topics from `aws-support-prep/technical.html:111-119`; all counts counted and equal to `README.md:13`, `README.md:20`, and `README.md:22`.

The topic lists for Analytics and for AI and machine learning are the repo's best guess, not an Amazon list (`aws-support-prep/index.html:69`, `aws-support-prep/index.html:75`, `research/02-amazon-support-engineer-ii.md:58-62`).

### Technical quiz: 166 questions

- **Page and data.** `aws-support-prep/technical.html` with the 7 `aws-support-prep/data/q-*.js` files.
- **Item format.** Each question has an id, a topic, the question text, options, the right answer or answers, an explanation, a reason for each wrong option, and a source link (`aws-support-prep/data/q-networking.js:3-9`). Counted: all 166 have an explanation, a source, and a reason for every wrong option. 164 have 4 options and 2 have 3 (`db-32` at `aws-support-prep/data/q-databases.js:87`, `db-33` at `:129`). 159 have one right answer and 7 have two, shown as "Select all that apply" (`aws-support-prep/technical.html:292`).
- **Sources.** 114 questions link to `docs.aws.amazon.com`, 17 to `man7.org`, 7 to `developers.google.com`, 5 to `repost.aws`, 5 to `spark.apache.org`, 4 to `aws.amazon.com`, and 14 to 10 other sites (counted).
- **Modes.** Practice (feedback after each question), Test (no feedback until the end), Missed questions, and Second pass for questions last answered about a day ago (`aws-support-prep/technical.html:27-30`).
- **Options.** 10, 24 (default), 40, or all questions; unseen questions first; and "Recall first", on by default, which hides the options until you have tried to answer from memory (`aws-support-prep/technical.html:32-37`). A set smaller than "all" is spread evenly across the chosen topics (`aws-support-prep/technical.html:218-226`). The order of options is shuffled each time (`aws-support-prep/technical.html:233`).
- **Start state.** The three More important topics are ticked: Networking, Linux, Big data (`aws-support-prep/technical.html:144`).
- **Feedback.** The verdict, the right answer, the explanation, why your choice is wrong, why the others are wrong, the terms behind a missed question, a diagram when one fits, and links to the guide section, a video, and the source (`aws-support-prep/technical.html:362-413`). Counted: 87 questions have a diagram and 64 have a video.
- **"I'm guessing" box.** A right answer marked as a guess counts in the score but stays on the redo list (`aws-support-prep/technical.html:64`, `:438-447`).
- **Term cards in a question.** Before you answer, a card shows only the definition. A term the question asks about is held back until the answer; opening it anyway marks the question as a guess (`aws-support-prep/technical.html:295-298`, `aws-support-prep/gloss.js:205-208`).
- **Results.** Score by topic, a review list, "Retry the ones I missed or guessed", and "Copy results for Claude" (`aws-support-prep/technical.html:72-87`). The results line says to aim for 80% or more in each topic (`aws-support-prep/technical.html:468`).
- **Keyboard.** Letters or numbers choose, Enter shows the options, checks, and moves on (`aws-support-prep/technical.html:60`, `:529-549`).
- **Links that set up a quiz.** For example `technical.html?topics=networking&count=all&start=1` (`aws-support-prep/technical.html:554-566`).

### Work simulation: 29 items

- **Page and data.** `aws-support-prep/simulation.html` with `aws-support-prep/data/sim.js`.
- **Counts by type (counted).** 14 "most and least effective response" items (`j01` to `j14`), 8 "diagnosis, charts, and sources" items, 3 ordering items, and 4 written replies (`aws-support-prep/simulation.html:97`). The start page splits them as 25 choice, diagnosis, and ordering items and 4 written items (`aws-support-prep/index.html:47`, `:95`).
- **Scoring.** Most and least effective: 2 points, one for each mark (`aws-support-prep/simulation.html:202-206`). Diagnosis: right or wrong, with a reason under every option (`:232-236`). Ordering: the number of pairs in the right order (`:258-265`). Written reply: keyword checks, a self-check list, a model reply, and a "Copy for Claude feedback" button (`:277-299`).
- **Exhibits.** 3 diagnosis items have a table or text chart to read: `m02`, `m04`, `m05` (`aws-support-prep/data/sim.js:143-180`).
- **Basis of the feedback.** Five working rules. The page says two parts come from AWS Well-Architected guidance and the rest is common support practice and the author's reading of the Leadership Principles (`aws-support-prep/simulation.html:41-48`). Amazon does not publish how it scores the real simulation (`aws-support-prep/simulation.html:49`).
- **Link that selects types.** `simulation.html?types=judge,mc,rank` (`aws-support-prep/simulation.html:101`).

### Work styles drill: 42 items

- **Page.** `aws-support-prep/workstyles.html`. The items are in the page itself.
- **Part 1.** 18 pairs of statements, "Which statement describes you better?" (`aws-support-prep/workstyles.html:81-101`). In 10 pairs one statement works against a principle. In 8 pairs both statements reflect a principle and the report shows which way you lean (`:92`).
- **Part 2.** 24 statements rated on a 5-point scale: 12 behaviors, each as one statement that fits a principle and one that works against it (`aws-support-prep/workstyles.html:104-130`).
- **Report.** Seconds per item, choices against a principle, your lean where two principles compete, and for part 2 a consistency check that marks a pair as inconsistent when the two ratings disagree by 2 or more (`aws-support-prep/workstyles.html:160-206`).
- **Limits the page states.** It cannot predict your result, and Amazon asks you to answer as yourself (`aws-support-prep/workstyles.html:18-22`). The start page says this drill is only to see the format (`aws-support-prep/index.html:99`).

### Study guide: 9 sections

- **Page.** `aws-support-prep/cheatsheet.html`, sections in order of importance (`:14-24`).
- **Each section has** a one-minute summary, the facts in tables and lists, diagrams, a "Common trap" box (7 of the 9 sections; sections 3 and 4 have none), 3 "Check yourself" questions with hidden answers, a button to the matching quiz or drill, and a "Watch" and "Read more" card filled from `data/media.js` (for example section 1 at `aws-support-prep/cheatsheet.html:51-139`).
- **Reliability labels.** Sections 3 and 4 are tagged Verified. Sections 1, 2, and 5 to 9 are tagged Documented: the page says their facts were not verified one by one (`aws-support-prep/cheatsheet.html:42-43`).
- **Diagrams.** 19, placed in the guide by id (`aws-support-prep/data/diagrams.js:1-3`, counted). 17 of them are also shown in quiz feedback; `sup-incident` and `lp-star` have no quiz question (counted).
- **Videos and reading.** 54 videos and 63 pages (`aws-support-prep/data/media.js:1-5`, counted). The videos add up to 12.1 hours; 38 are under 10 minutes and the longest is 57 minutes (counted from the `seconds` field). The start page tags all of them "Can skip" (`aws-support-prep/index.html:109`).

### Term cards: 523

- **Page and data.** `aws-support-prep/glossary.html` with `aws-support-prep/data/glossary.js`, in 8 topic groups (`aws-support-prep/glossary.html:35-39`).
- **Card format.** Term, full name, one-line definition, fuller explanation, example, "Not the same as", "For the test", and related terms (`aws-support-prep/glossary.html:46-57`). Counted: all 523 have a definition, an example, a test tip, and related terms; 514 have a fuller explanation; 352 have a "Not the same as" line.
- **Use.** A search box, a "Quick review" switch that shows only the definition and the test tip, and links such as `glossary.html?topic=networking&brief=1` (`aws-support-prep/glossary.html:16-18`, `:94-105`). In the guide, quiz, and simulation, terms have a dotted underline and open a card on tap or on mouse rest (`aws-support-prep/gloss.js:1-4`).

### Order of use and study plans

The repo holds three plans. The first is the current one.

**1. One-day priority list on the start page** (`aws-support-prep/index.html:14-115`). For each topic: skim its terms for about 5 minutes, take its quiz, then read the guide only for what you missed (`aws-support-prep/index.html:19`). Each step has a checkbox that is saved in the browser.

| Step | What | Time | Source |
|---|---|---|---|
| 1 | Networking: terms, 27 questions, guide | 35 min | `aws-support-prep/index.html:25-30` |
| 2 | Linux: terms, 22 questions, guide | 30 min | `:31-36` |
| 3 | Leadership Principles: read section 3, one real example each for 5 principles | 15 min | `:37-42` |
| 4 | Work simulation: read section 4, then the 25 choice, diagnosis, and ordering items | 40 min | `:43-48` |
| 5 | Big data: terms, 17 questions, guide | 20 min | `:49-54` |
| 6 | Before the test: redo your misses, then the checklist | 15 min | `:55-60` |
| | More important, total | 2 h 35 min | `:23` |
| 7 | Analytics: terms, 22 questions, guide | 30 min | `:67-72` |
| 8 | AI and machine learning: terms, 25 questions, guide | 30 min | `:73-78` |
| 9 | Databases: terms, 26 questions, guide | 30 min | `:79-84` |
| 10 | AWS core: terms, 27 questions, guide | 30 min | `:85-90` |
| 11 | Written customer replies: 4 items | 20 min | `:91-96` |
| 12 | Work styles drill: 42 items | 10 min | `:97-102` |
| | Less important, total | 2 h 30 min | `:65` |

Both tiers together are 5 hours 5 minutes (my sum). "Can skip": the videos and reading, the official AWS practice sets, the quiz's Second pass and Test modes, and the background section (`aws-support-prep/index.html:106-113`).

**Test-day checklist**, 8 items (`aws-support-prep/index.html:160-170`): reply to the recruiter's 6 questions first; a laptop, a stable connection, and a quiet 90 minutes; close chat tools and AI tools because the work must be yours alone; choose the three profiles decided in advance; remove clearly wrong options and move on; in the simulation prefer the response that owns the problem, asks for the missing fact, and gives a next step and a time; answer the work styles survey as you really work; pause only between modules.

**2. One-day session schedule in research note 05** (`research/05-test-focus-and-relearning.md:88-96`): a 60-minute cold pretest, 90 minutes of targeted relearning, a break of at least 2 to 3 hours, 60 minutes of mixed recall in the afternoon, 45 to 60 minutes in the evening on missed items, a full night of sleep, and 15 minutes on the test morning. The note says this is a synthesis that no study tested (`:86`).

**3. Six-day rule set in research note 04** (`research/04-preparation-method.md:178-184`), with a time split of 80 to 85% on the technical test (`:165`). It was on the start page until 2026-12-15 and was replaced by the one-day list (`research/04-preparation-method.md:5`).

### Feedback through Claude

Each page has a copy button that puts your practice results, or your written reply with its criteria, on the clipboard, to paste into a Claude session (`aws-support-prep/index.html:233`, `aws-support-prep/technical.html:512-522`, `aws-support-prep/simulation.html:296`, `aws-support-prep/workstyles.html:208`). This is for practice only. The pages say the real assessment must be done alone, with no other person and no AI tool (`aws-support-prep/index.html:164`, `:186`).

### Real or leaked Amazon questions

No file claims to contain real or leaked Amazon assessment questions.

- Every practice page and data file says the content is original and not Amazon's (`README.md:24`, `aws-support-prep/index.html:12`, `aws-support-prep/technical.html:13`, `aws-support-prep/simulation.html:27`, `aws-support-prep/workstyles.html:12`, `aws-support-prep/data/q-networking.js:1`, `aws-support-prep/data/sim.js:1`).
- Two research notes say no search for leaked or copied questions was run (`research/02-amazon-support-engineer-ii.md:19`, `research/04-preparation-method.md:3`).
- Research note 05 read 21 candidate reports for topics only, and says no candidate wrote down an actual question (`research/05-test-focus-and-relearning.md:16`).
- The closest thing to test content is a one-sentence description of a sample item that a test-prep vendor publishes, a customer slowdown traced to storage (`research/02-amazon-support-engineer-ii.md:37`, `research/05-test-focus-and-relearning.md:68`). It is the vendor's sample, not an Amazon item, and the practice data does not copy it: the nearest item, `m02`, is about a connection limit (`aws-support-prep/data/sim.js:143-151`).
- Research note 02 lists interview questions that candidates reported, such as "What happens when you type www.amazon.com" (`research/02-amazon-support-engineer-ii.md:144-145`). These are interview reports, not assessment questions.

## Other contents

### Job search results (`research/01-job-search-2026-12-14.md`)

A list of 17 open postings read on 2026-12-14 that fit the search limits: Northern Virginia or remote, mid-level data, AI, analytics, or operations work (`:5`, table at `:11-29`). Each row has the employer, title, job ID, location, posted pay, years required, weakest requirement, and link; Comcast, CoreSite, and Navy Federal are ranked first (`:13-15`). It also lists 20 near misses with the reason each fails (`:39-60`) and 14 checks to make before applying (`:66-79`). Three deadlines are close: Navy Federal 34692 was listed to close at the end of 2026-12-15, and Fairfax County 26-01265 and Navy Federal 32243 close on 2026-12-18 (`:66`).

### The Amazon role, interviews, and pay (`research/02-amazon-support-engineer-ii.md`)

Research on Amazon job 10624392, Support Engineer II, at Dallas, Herndon, and Seattle, with posted base pay of $95,600 to $160,000 (`:3`). It confirms the level as L5 (`:115`), describes the AWS Unified Operations product the team supports (`:127-135`), and lists free official study material (`:64-104`). Candidate reports give the interview shape as a recruiter call, a one-hour technical phone screen, and a loop of 4 one-hour interviews (`:141`). Pay data: H-1B median base $124,800 for the title in the US and $106,900 in Herndon, and a Levels.fyi L5 total of $171,917 (`:153-155`). It found no reliable account of the test questions for each profile (`:7`).

### Assessment fact bank (`research/03-assessment-fact-bank.md`)

25 claims, merged into 15 fact entries (H1 to H11 and I1 to I4), each checked against a live AWS or Amazon page on 2026-12-15 with a 3 to 0 vote (`:3`, `:13-155`). They cover the 5 case severity levels and first-response targets, the current support plans, what a good support case contains, Well-Architected incident terms, and the wording of Leadership Principles 1 to 14. Its main caveat: it verified no technical facts for networking, Linux, databases, analytics, AI, or AWS core, so the technical questions rest on the source link beside each one (`:5`, `:159`). The support plan facts are the most time-sensitive: the old plans end on 2027-01-01 (`:163`).

### Preparation method (`research/04-preparation-method.md`)

An evidence review on how to prepare in about 6 days (`:3`). Main conclusions: Amazon says no advance preparation is required and publishes no topic list for support roles (`:17`); practice testing beats rereading by about half a standard deviation, g = 0.51 (`:126`); answering from memory before looking at the options is safe under both views of the format debate (`:138`); and a second self-test 1 to 2 days after the first fits a test about a week away (`:153`). It marks its ranked action list, time split, and day plan as synthesis, not sourced fact (`:163`, `:180`, `:222`). It found no verified research on how situational judgment tests or work style surveys are scored (`:196`).

### Test focus and relearning (`research/05-test-focus-and-relearning.md`)

Research from 2026-12-15 on two questions: whether the technical test asks for memorized facts or for troubleshooting, and how to relearn forgotten material in one day (`:3`). Conclusion one: none of 21 candidate reports names a specific port, status code, flag, or permission value, so the test most likely asks for troubleshooting, with facts as steps in a diagnosis (`:16`, `:24`). Conclusion two: the best one-day method is a cold pretest, feedback that explains the answer (average effect 0.49 against 0.05 for right or wrong alone), repeating misses in later sessions, and a full night of sleep (`:78-86`). The top section lists how the pages apply this: 47 questions rewritten, 7 removed, 19 added, a reason for every wrong answer, the "I'm guessing" box, and the term cards (`:7-12`). The note states its own limit: Amazon publishes nothing about the technical section, and one 2025 report describes an assessment with no technical section at all (`:16`).

### The Wi-Fi file server (`serve.js`)

Covered under "How to run it". It is a convenience for studying on an iPad and is not needed on the computer itself (`README.md:26-36`).

### `.gitignore`

Excludes a `private/` folder and `.DS_Store` (`.gitignore:2-3`). The comment says personal notes stay on the computer and the GitHub repository is public (`.gitignore:1`). This copy has no `private/` folder.

## Git state

- **Commits.** 4 on `main` (`git rev-list --count HEAD`).
  - `7c5ed23`, 2026-12-15 12:41: first version with 154 questions, 29 simulation items, 42 work style items, and research notes 01 to 03.
  - `212bfa8`, 2026-12-15 12:56: fact-check of the 154 questions, 1 answer key fixed.
  - `4f1de3f`, 2026-12-15 13:02: recall-first option, second-pass mode, research note 04.
  - `baf805e`, 2026-12-16 09:44: terms page, diagrams, videos, 166 questions, new topic order, `serve.js`, research note 05.
- **Last commit.** `baf805e2b983436a8193dfb39b48d81786075d9d`, 2026-12-16 09:44:57 -0500, "Update practice pages: terms page, diagrams, new topic order".
- **Remote.** `origin` at `https://github.com/austin931114/job-search.git`. `main` equals `origin/main` in the local tracking data. I ran no fetch.
- **Uncommitted.** 1 untracked file, `research/06-repo-overview.md` (this file). Nothing is staged, no tracked file is modified, and there are no stash entries (`git status --short`, `git stash list`).
- **Dates on disk.** Every tracked file is dated 2026-12-16 09:48, 4 minutes after the last commit, so this copy looks like a fresh clone.

## Mismatches and gaps

### README claims that check out

Every file the README names exists. Counted and equal to the README: 166 questions and the 7 per-topic counts (`README.md:22`), 29 simulation items, 42 work style items, 523 terms in 8 topics, 19 diagrams, 87 questions with a diagram, 54 videos, 63 reading pages, and 64 questions with a video (`README.md:13-20`). The data check command works and prints the expected line (`README.md:57-62`). `serve.js` needs no packages, serves only `aws-support-prep/`, and is read-only (`README.md:28`, `README.md:36`). No file is empty, no two files are identical, and no `TODO` or placeholder text was found.

### Mismatches

1. **Guide first or quiz first.** The start page and research note 05 say terms, then the quiz, then the guide only for what you missed (`aws-support-prep/index.html:19`, `research/05-test-focus-and-relearning.md:12`). The study guide says to read a section first and then press its quiz button (`aws-support-prep/cheatsheet.html:36`).
2. **Windows wording on a Mac.** `serve.js` and the README were written on a Windows computer: the port comment, the device-name filter, the error message, and the firewall advice all name Windows (`serve.js:16`, `serve.js:27-28`, `serve.js:59`, `README.md:36`). The code uses cross-platform Node modules, so it should work on macOS, but I did not run it. On macOS the message "reserved by Windows" would be wrong, and the system firewall may ask whether to allow incoming connections for `node`.
3. **Port argument.** `serve.js:4` accepts a port number. The README shows only `node serve.js` (`README.md:31`). A port above 65535 would make Node reject the `listen` call at `serve.js:63` with a stack trace, not the friendly message at `serve.js:59`. This is from Node's documented behavior, not from a run.
4. **Link checks.** `aws-support-prep/data/media.js:2` says every reading page returned HTTP 200 on 2026-12-15. `README.md:51` says `repost.aws` pages refuse automated requests. `media.js` has 7 `repost.aws` links (lines 67, 81, 83, 114, 118, 153, 159).
5. **Verification wording.** `README.md:50` says three independent checks read the live page or paper for each claim in notes 03 and 04. Note 04 records one 2 to 1 vote (`research/04-preparation-method.md:112`), numbers read from another copy after an HTTP 403 (`:128`), figures one verifier could not confirm (`:140`), and statements from verifier memory (`:220`).
6. **Leadership Principles wording.** The guide says the wording of all 16 principles was verified (`aws-support-prep/cheatsheet.html:244`). The fact bank says one sentence of "Insist on the Highest Standards" was reworded and cannot be called verbatim (`research/03-assessment-fact-bank.md:142`). The guide does not quote that sentence, so no quote on the page is affected.
7. **Stale profile advice in the notes.** `research/02-amazon-support-engineer-ii.md:23` still recommends Databases, Analytics, and AI & Machine Learning; line 25 overrides it. `research/04-preparation-method.md:165` and `:228` still assume the old three profiles and a six-day window.
8. **Written reply length.** Each written task states one word range and the automatic check accepts a wider one: 90 to 180 against 70 to 200, 80 to 160 against 60 to 180, 70 to 150 against 50 to 170, and 50 to 120 against 40 to 140 (`aws-support-prep/data/sim.js:246`, `:254`, `:260`, `:267`, `:273`, `:280`, `:286`, `:293`).
9. **Second pass label.** The label says "1 or more days ago" (`aws-support-prep/technical.html:30`). The code uses 20 hours, and its comment says this is deliberate (`aws-support-prep/technical.html:171`).
10. **Keyboard hint.** The page says A to D or 1 to 4 (`aws-support-prep/technical.html:60`). The code accepts A to H and 1 to 8 (`:544-545`). No question has more than 4 options, so this has no effect.
11. **Total time.** The start page says the assessment takes 60 to 75 minutes (`aws-support-prep/index.html:185`). Its own module lengths add up to 65 to 75 minutes (`:179-181`). The checklist asks for a quiet 90 minutes (`:163`).
12. **README source list.** `README.md:51` lists the kinds of source the questions link to. One question links to `www.kernel.org`, which the list does not name (counted). This changes nothing in use.

### Gaps

13. **No Deployment profile.** The repo has no questions, terms, or guide section for a Deployment profile. The word appears only as the name of a job posting and in a 2020 list of self-rating areas (`research/02-amazon-support-engineer-ii.md:47`, `research/05-test-focus-and-relearning.md:70`). If Deployment is still a candidate profile, nothing here prepares for it.
14. **Two of the three chosen profiles are in the second tier.** Analytics and AI and machine learning are planned profiles (`aws-support-prep/index.html:165`) but are tagged Less important (`:69`, `:75`). The first 2 hours 35 minutes cover only Big data among the three. The page gives its reason: their topic lists are a best guess (`aws-support-prep/index.html:198`).
15. **Databases is no longer a planned profile.** The repo still has 26 database questions and 89 terms, kept as Less important background (`aws-support-prep/index.html:81`). If Databases is still under consideration, the material is there, but the plan no longer gives it priority.
16. **The real questions are unknown.** Amazon publishes no question content, count, scoring, or pass mark (`README.md:53`). No candidate report describes profile-specific questions (`research/05-test-focus-and-relearning.md:70`). The 80% target in the quiz results has no source (`aws-support-prep/technical.html:468`).
17. **Technical facts are checked to a lower standard than sections 3 and 4.** The fact bank has no verified technical facts (`research/03-assessment-fact-bank.md:159`), and the guide says its technical facts were not verified one by one (`aws-support-prep/cheatsheet.html:43`). The quiz questions had a separate review against their sources (`README.md:51`).
18. **Module lengths have no cited source.** The start page gives 20, 10, and 35 to 45 minutes and tags them "Amazon" (`aws-support-prep/index.html:179-181`). No research note cites a page for these figures, and note 04 says the candidate's login-only status page was not read (`research/04-preparation-method.md:205`).
19. **Work styles coverage.** No item covers principle 15 or 16. Think Big and Frugality appear once each, in one pair (`aws-support-prep/workstyles.html:98`). Part 2 covers 12 of the 16 principles (`:105-128`).
20. **Features that research note 05 describes and the pages do not have.** A port card deck (`research/05-test-focus-and-relearning.md:72`, `:93-94`) and a "sure / unsure" tap that opens the term card automatically after a wrong or unsure answer (`:82`, `:104`). The pages have an "I'm guessing" box and a "Terms behind this question" list instead (`aws-support-prep/technical.html:64`, `:385-392`).
21. **Things the pages refer to that are not in the repo.** "The recruiter's 6 questions" (`aws-support-prep/index.html:162`), the resume (`aws-support-prep/index.html:188`), and the per-topic source files the glossary was generated from (`aws-support-prep/data/glossary.js:3`). `.gitignore:2` excludes `private/`, and this copy has no such folder.
22. **Answer position in the raw data.** In 165 of 166 questions every right option is at index 0 or 1; the exception is `bd-09` (`aws-support-prep/data/q-bigdata.js:66`). All 14 most and least effective items store `best: 0, worst: 1` (counted). The pages shuffle options before display (`aws-support-prep/technical.html:233`, `aws-support-prep/simulation.html:171`, `:210`), so this does not show in use. It would show if someone read the data files or pasted raw questions elsewhere.
23. **Id gaps, not errors.** `sim.js` has no `m06`, and `m09` sits between `m05` and `m07` (`aws-support-prep/data/sim.js:172-192`). Question ids skip numbers because rewritten questions got new ids (`research/05-test-focus-and-relearning.md:7`).
24. **Public repository.** The GitHub repository is public (`.gitignore:1`). The tracked files name the job applied for, pay research, target employers, and two facts from the resume (`research/02-amazon-support-engineer-ii.md:3`, `:25`, `research/01-job-search-2026-12-14.md:11-29`). This overview is untracked; a commit and push would publish it too.
25. **No tests.** The README's data check command is the only automated check (`README.md:55-62`).

### Not checked

26. **AWS facts dated 2025 and 2026.** I made no web request, so I did not confirm any technical fact myself. One looked doubtful and is now settled: the repo gives the AWS Lambda maximum timeout as 1,800 seconds (`README.md:51`, `aws-support-prep/data/glossary.js:466`), where the long-standing figure was 900 seconds. The session that started this review reports that it checked the live AWS "Lambda quotas" page on 2026-12-16 and that 1,800 seconds is correct. That check is theirs, not mine, and it is not recorded in any repo file. The quiz question on this topic names no number (`aws-support-prep/data/q-aws-core.js:144-147`). Other time-sensitive claims that nobody re-checked in this review: Performance Insights ending on 2026-07-31 (`aws-support-prep/cheatsheet.html:500`), the support plan lineup (`aws-support-prep/cheatsheet.html:283`), and Athena billing by engine (`aws-support-prep/cheatsheet.html:394`).
27. **`serve.js` on this Mac.** Not started, as instructed. The behavior table above comes from reading the code.
28. **Whether GitHub matches this copy.** I ran no fetch, so `origin/main` is the local record only.

## How this overview was produced

- **Read in full:** `README.md`, `serve.js`, `.gitignore`, all 5 research notes (`01` to `05`), and in `aws-support-prep/`: `index.html`, `cheatsheet.html`, `glossary.html`, `technical.html`, `simulation.html`, `workstyles.html`, `common.js`, `gloss.js`.
- **Read in part, with programmatic checks of the whole file:**
  - `data/sim.js`: lines 1 to 30 and 128 to 297, which is `j01` to `j03`, the end of `j14`, and all 8 diagnosis, 3 ordering, and 4 written items in full. For `j04` to `j13` I read titles and checked fields by script.
  - The 7 `data/q-*.js` files: the first 2,600 bytes and last 500 bytes of each, plus a script check of every question (fields, counts, answer indexes, source hosts, id gaps).
  - `data/glossary.js`: the header, the first 3 entries, the last entry, and a script check of all 523 entries.
  - `data/media.js`: the header, the first 6 videos, the last 2 reading links, and script counts.
  - `data/diagrams.js`: the first 2,500 and last 2,600 bytes, the list of 19 ids, and a script check of which questions each explains.
  - `style.css`: the first 30 lines and every section comment and media query line.
  - The earlier draft of this file (281 lines, by another run): lines 1 to 40 and 231 to 281, which are its summary, file map, git state, mismatches and gaps, and method. I re-checked each point there against the files before keeping it. I did not read its lines 41 to 230 before replacing the file, so the "How to run it", "Assessment preparation", and "Other contents" sections here come from my own read only.
- **Skipped:** the inside of `.git/`, beyond `git log --stat`, `git status`, `git remote -v`, `git branch -a -vv`, `git stash list`, `git rev-list --count`, and `git ls-files`.
- **Commands run:** read-only shell commands, the README's data check command, and two Node scripts kept outside the repo that load the data files and count items. The server was not started. `npm install` was not run. No web request was made. No file was edited, moved, deleted, staged, or committed, except this one.

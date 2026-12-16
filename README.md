# job-search

Research notes and practice material for a job search in data, AI, and cloud support roles. Written with Claude in December 2026.

## Practice tracks

`index.html` at the top of the repository links one practice track per kind of role. A track that is not on this copy of the repository shows as "Not available" when the page is served with `node serve.js`.

| Folder | Track |
|---|---|
| `aws-support-prep/` | Cloud and technical support engineer (Amazon Support Engineer II online assessment) |
| `pm-prep/` | Program and project manager |
| `analyst-prep/` | Data, business and operations analyst |
| `solutions-prep/` | Solutions, customer success and forward deployed engineer |
| `data-ai-prep/` | Data, analytics and applied AI engineer |
| `datacenter-ops-prep/` | Data center capacity, procurement and supply chain |
| `technician-prep/` | Data center technician |

## Practice pages for program and project manager interviews

Open `pm-prep/index.html` in a browser. Like the AWS pages, they need no server and save progress only in the browser. They load nothing from the internet.

| Page | Content |
|---|---|
| `pm-prep/index.html` | A study plan in order of importance with times and progress, links to each page, and one card per employer (Google, Amazon, Micron, GitLab, Twilio, Verizon, DataBank, Eaton) with its hiring stages, each tagged Employer, Reported or Unknown by source |
| `pm-prep/guide.html` | Study guide: how these employers hire, then 8 topic sections in order of importance, each with a one-minute summary, tables, worked examples, traps, "Check yourself" questions and sources |
| `pm-prep/terms.html` | 114 term cards in 8 topics, with an example, what each is confused with, and what an interviewer tends to probe |
| `pm-prep/quiz.html` | 84 multiple-choice questions in 8 topics (planning 12, risk 10, stakeholders 10, data center 14, vendors 10, cost 10, delivery 10, fab 8), with an explanation, a reason for every wrong option, and a source link on each |
| `pm-prep/scenarios.html` | 21 scenario items: most and least effective response, reading a schedule, risk register or capacity report, ordering steps, and written answers with a model |
| `pm-prep/behavioral.html` | A STAR story builder with 12 prompts, each employer's stated values, and 14 "two ways to act" items |

`node pm-prep/check.js` (run from the top of the repository) checks every data file of the track: answer keys, one reason per option, source links, required fields, and the writing style rules. The research behind the track is in `research/10-program-manager-hiring.md`.

Every question links to its source: US government project and cost guides (GAO, NASA, DOJ, DoD, FAR), the Scrum and Kanban guides, Uptime Institute, The Green Grid, ASHRAE, US DOE, Equinix and CoreSite documentation, university course pages, Atlassian and the GitLab handbook. PMI's learning pages refused automated requests, so no PMI page is cited; PMI's exam outlines were used only to set which topics are in scope. Each content writer recomputed every number with a script, and the checker passes, but no second, independent review has read each question against its source yet, as was done for the AWS quiz.

**These are original practice questions. They are not any employer's interview or assessment questions, and this project is not affiliated with any employer named.**

## Practice pages for the AWS support online assessment

Open `aws-support-prep/index.html` in a browser. The pages are plain HTML, CSS, and JavaScript, and they need no server. Progress is saved in the browser's local storage. The only network requests are the video thumbnails in the study guide, which load from YouTube's image server (`i.ytimg.com`) when you scroll to them. Videos open on YouTube only when you click one.

| Page | Content |
|---|---|
| `aws-support-prep/index.html` | A priority list for one day of study. Each step is tagged More important, Less important, or Can skip, with a time, the reason, your progress, and links straight to the work: each topic links to its terms, its quiz, and its study guide section. Then a test-day checklist, and background: the assessment overview, the evidence behind the order, official AWS practice sets, and exam guides |
| `aws-support-prep/cheatsheet.html` | Study guide in 9 sections, in order of importance and tagged the same way. Each has a one-minute summary, diagrams, the facts with sources, common traps, "Check yourself" questions, a quiz button, and short videos and official reading. Terms with a dotted underline open a short explanation |
| `aws-support-prep/glossary.html` | 523 terms in 8 topics. Each has a one-line definition, a fuller explanation, an example, what it is often confused with, and what the test asks. `?topic=databases` shows one topic, and a search box filters the list. The study guide, quiz, and simulation underline these terms with a dotted line: tap one, or rest the mouse on it, to open its card. The terms are in `data/glossary.js`, and `gloss.js` finds them in the text and shows the cards |
| `aws-support-prep/technical.html` | 166 multiple-choice questions in 7 topics, mostly troubleshooting scenarios, tagged by importance, with the "More important" topics selected at the start. Each answer explains why the right answer is right and why each wrong answer is wrong, lists the terms behind a missed question, shows a diagram when one fits, and links to the study guide section and the source. An "I'm guessing" box keeps a lucky guess on the list of questions to redo. Before a question is answered, a term card shows only the definition, and a term the question asks about stays closed until the answer, unless you open it anyway, which counts as a guess. Practice, test, missed-questions, and second-pass modes, with a recall-first option and keyboard shortcuts |
| `aws-support-prep/simulation.html` | 29 work simulation items: most and least effective response, charts and sources, ordering, and written replies with a model answer. `?types=judge,mc,rank` in the address selects item types |
| `aws-support-prep/workstyles.html` | 42 work style items mapped to the Amazon Leadership Principles, with a consistency report |

The 19 diagrams in `data/diagrams.js` are original drawings of the facts in the study guide, as SVG that follows the light or dark theme. 87 of the 166 questions show one in their feedback.

`data/media.js` lists 54 videos and 63 reading pages across the 9 study guide sections, most from AWS (Knowledge Center videos, re:Invent talks, documentation). 64 questions link to the video that explains them. On 2026-12-15 every video ID passed YouTube's oEmbed check and every page loaded. Each video's description says where to start in long talks and notes when a video is older than a current fact, such as a renamed service or a changed limit. The descriptions come from titles, chapters, and video descriptions, not from watching every video in full.

Question counts by topic: networking 27, Linux 22, AWS core 27, databases 26, analytics 22, AI and machine learning 25, big data 17.

**These are original practice questions. They are not Amazon's assessment questions, and this project is not affiliated with Amazon or AWS.** Amazon requires that candidates complete its assessments alone.

### Study on an iPad or phone

`serve.js` serves the pages from this computer to other devices on the same Wi-Fi. It needs Node.js and no packages.

```sh
node serve.js
```

It serves the top-level `index.html` and every track folder. It prints an address such as `http://192.168.68.52:8080`. Open that address in Safari on the iPad, and add it to the Home Screen if you like. Press Ctrl+C to stop the server. Each device keeps its own progress.

While it runs, anyone on the same network can open the pages, so use it on a network you trust. It serves only the top-level `index.html` and the files in the track folders listed above, read-only. If the iPad cannot connect, check that both devices are on the same Wi-Fi and not on a guest network, and that Windows Firewall allows Node.js.

## Research notes

| File | Content |
|---|---|
| `research/01-job-search-2026-12-14.md` | 17 open postings read on 2026-12-14, with job IDs, pay as posted, and links, plus near misses and checks to make before applying |
| `research/02-amazon-support-engineer-ii.md` | Amazon job 10624392: assessment modules, profile choice, study checklist, free official study material, job level and team, the Unified Operations product, interview reports, pay data |
| `research/03-assessment-fact-bank.md` | 25 claims about AWS Support practice, incident handling, and the Leadership Principles, each verified against a live AWS or Amazon page on 2026-12-15 |
| `research/04-preparation-method.md` | Evidence review on how to prepare: what Amazon says about each module, AWS exam guides as topic maps, and research on self-testing, practice format, and spacing, with a ranked action list and a six-day rule set |
| `research/05-test-focus-and-relearning.md` | What the online technical test asks, judged from 21 candidate reports and AWS's own material (troubleshooting, not memorized ports, codes, or flags), and how to relearn in one day (pretest, explained feedback, term cards, sleep), with how the practice pages apply it |
| `research/10-program-manager-hiring.md` | What eight employers with program and project manager openings publish about their hiring stages, scoring and values, checked on 2026-12-16, with each fact's evidence tier and what the research did not answer |

## How reliable the content is

- **Verified:** the facts in `research/03-assessment-fact-bank.md` and `research/04-preparation-method.md`. Three independent checks read the live page or paper for each claim. The second file marks its ranked action list, time split, and day plan as synthesis, not as sourced facts.
- **Fact-checked:** the technical quiz questions. On 2026-12-15, 7 review agents opened the cited source for each of the 154 questions then in the quiz. The review found 1 wrong answer key (the AWS Lambda maximum timeout is now 1,800 seconds), which is fixed. It also led to wording fixes in 38 other questions and 43 replaced source links. Later that day, a second review applied `research/05-test-focus-and-relearning.md`: it rewrote 47 questions that asked for a memorized number, option, or definition as troubleshooting scenarios, removed 7, added 19, and wrote a reason for every wrong answer. Its reviewers checked new facts against current documentation and left out or reworded most facts they could not confirm on an official page; a few standard behaviours, such as `tcpdump` seeing a packet before the host firewall drops it, rest on general Linux knowledge. Each question links to its source: AWS documentation for most, otherwise a man page, an RFC, an Apache, PostgreSQL, MySQL, or Google machine learning page, or the curl, tcpdump, MDN, or Microsoft documentation. Most links in the pages return HTTP 200 to a plain request. The AWS Knowledge Center pages on repost.aws and the PubMed pages refuse automated requests and open in a browser.
- **Reported:** interview stages, interview questions, and pay figures come from candidate reports, H-1B filings, and Levels.fyi. Each is labelled in the file.
- **Unknown:** Amazon publishes no question content, question count, scoring method, or pass mark for the assessment.

## Check the practice data

From the top of the repository:

```sh
node check-data.js
```

It counts the questions, simulation items and terms in each track folder that exists, and lists the others as missing. The AWS line must read `aws-support-prep: 166 questions, 29 simulation items, 523 terms`. The program manager line must read `pm-prep: 84 questions, 21 simulation items, 114 terms, 12 story prompts, 14 value pairs`. It exits with an error if a data file is listed but missing or does not run.

For the program manager track's full format check, run `node pm-prep/check.js`.

The older check for the AWS track alone still works:

```sh
cd aws-support-prep
node -e 'const fs=require("fs"),vm=require("vm");const c={window:{}};vm.createContext(c);for(const f of fs.readdirSync("data"))vm.runInContext(fs.readFileSync("data/"+f,"utf8"),c);console.log(c.window.QUESTIONS.length,"questions,",c.window.SIM.length,"simulation items")'
```

Expected output: `166 questions, 29 simulation items`.

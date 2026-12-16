# job-search

Research notes and practice material for a job search in data, AI, and cloud support roles. Written with Claude in December 2026.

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

It prints an address such as `http://192.168.68.52:8080`. Open that address in Safari on the iPad, and add it to the Home Screen if you like. Press Ctrl+C to stop the server. Each device keeps its own progress.

While it runs, anyone on the same network can open the pages, so use it on a network you trust. It serves only the files in `aws-support-prep/`, read-only. If the iPad cannot connect, check that both devices are on the same Wi-Fi and not on a guest network, and that Windows Firewall allows Node.js.

## Research notes

| File | Content |
|---|---|
| `research/01-job-search-2026-12-14.md` | 17 open postings read on 2026-12-14, with job IDs, pay as posted, and links, plus near misses and checks to make before applying |
| `research/02-amazon-support-engineer-ii.md` | Amazon job 10624392: assessment modules, profile choice, study checklist, free official study material, job level and team, the Unified Operations product, interview reports, pay data |
| `research/03-assessment-fact-bank.md` | 25 claims about AWS Support practice, incident handling, and the Leadership Principles, each verified against a live AWS or Amazon page on 2026-12-15 |
| `research/04-preparation-method.md` | Evidence review on how to prepare: what Amazon says about each module, AWS exam guides as topic maps, and research on self-testing, practice format, and spacing, with a ranked action list and a six-day rule set |
| `research/05-test-focus-and-relearning.md` | What the online technical test asks, judged from 21 candidate reports and AWS's own material (troubleshooting, not memorized ports, codes, or flags), and how to relearn in one day (pretest, explained feedback, term cards, sleep), with how the practice pages apply it |

## How reliable the content is

- **Verified:** the facts in `research/03-assessment-fact-bank.md` and `research/04-preparation-method.md`. Three independent checks read the live page or paper for each claim. The second file marks its ranked action list, time split, and day plan as synthesis, not as sourced facts.
- **Fact-checked:** the technical quiz questions. On 2026-12-15, 7 review agents opened the cited source for each of the 154 questions then in the quiz. The review found 1 wrong answer key (the AWS Lambda maximum timeout is now 1,800 seconds), which is fixed. It also led to wording fixes in 38 other questions and 43 replaced source links. Later that day, a second review applied `research/05-test-focus-and-relearning.md`: it rewrote 47 questions that asked for a memorized number, option, or definition as troubleshooting scenarios, removed 7, added 19, and wrote a reason for every wrong answer. Its reviewers checked new facts against current documentation and left out or reworded most facts they could not confirm on an official page; a few standard behaviours, such as `tcpdump` seeing a packet before the host firewall drops it, rest on general Linux knowledge. Each question links to its source: AWS documentation for most, otherwise a man page, an RFC, an Apache, PostgreSQL, MySQL, or Google machine learning page, or the curl, tcpdump, MDN, or Microsoft documentation. Most links in the pages return HTTP 200 to a plain request. The AWS Knowledge Center pages on repost.aws and the PubMed pages refuse automated requests and open in a browser.
- **Reported:** interview stages, interview questions, and pay figures come from candidate reports, H-1B filings, and Levels.fyi. Each is labelled in the file.
- **Unknown:** Amazon publishes no question content, question count, scoring method, or pass mark for the assessment.

## Check the practice data

```sh
cd aws-support-prep
node -e 'const fs=require("fs"),vm=require("vm");const c={window:{}};vm.createContext(c);for(const f of fs.readdirSync("data"))vm.runInContext(fs.readFileSync("data/"+f,"utf8"),c);console.log(c.window.QUESTIONS.length,"questions,",c.window.SIM.length,"simulation items")'
```

Expected output: `166 questions, 29 simulation items`.

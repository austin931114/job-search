# job-search

Research notes and practice material for a job search in data, AI, and cloud support roles. Written with Claude in December 2026.

## Practice pages for the AWS support online assessment

Open `aws-support-prep/index.html` in a browser. The pages are plain HTML, CSS, and JavaScript. They need no server and make no network calls. Progress is saved in the browser's local storage.

| Page | Content |
|---|---|
| `aws-support-prep/index.html` | Assessment overview, study rules with their evidence, a 6-day plan, links to official AWS practice sets and exam guides, a test-day checklist |
| `aws-support-prep/technical.html` | 154 multiple-choice questions in 7 topics, each with an explanation and a source link. Practice, test, missed-questions, and second-pass modes, with a recall-first option |
| `aws-support-prep/simulation.html` | 29 work simulation items: most and least effective response, charts and sources, ordering, and written replies with a model answer |
| `aws-support-prep/workstyles.html` | 42 work style items mapped to the Amazon Leadership Principles, with a consistency report |
| `aws-support-prep/cheatsheet.html` | A fact sheet in 9 sections with sources |

Question counts by topic: networking 24, Linux 22, AWS core 24, databases 24, analytics 22, AI and machine learning 22, big data 16.

**These are original practice questions. They are not Amazon's assessment questions, and this project is not affiliated with Amazon or AWS.** Amazon requires that candidates complete its assessments alone.

## Research notes

| File | Content |
|---|---|
| `research/01-job-search-2026-12-14.md` | 17 open postings read on 2026-12-14, with job IDs, pay as posted, and links, plus near misses and checks to make before applying |
| `research/02-amazon-support-engineer-ii.md` | Amazon job 10624392: assessment modules, profile choice, study checklist, free official study material, job level and team, the Unified Operations product, interview reports, pay data |
| `research/03-assessment-fact-bank.md` | 25 claims about AWS Support practice, incident handling, and the Leadership Principles, each verified against a live AWS or Amazon page on 2026-12-15 |
| `research/04-preparation-method.md` | Evidence review on how to prepare: what Amazon says about each module, AWS exam guides as topic maps, and research on self-testing, practice format, and spacing, with a ranked action list and a six-day rule set |

## How reliable the content is

- **Verified:** the facts in `research/03-assessment-fact-bank.md` and `research/04-preparation-method.md`. Three independent checks read the live page or paper for each claim. The second file marks its ranked action list, time split, and day plan as synthesis, not as sourced facts.
- **Fact-checked:** the 154 technical quiz questions. On 2026-12-15, 7 review agents opened the cited source for every question. The review found 1 wrong answer key (the AWS Lambda maximum timeout is now 1,800 seconds), which is fixed. It also led to wording fixes in 38 other questions and 43 replaced source links. Each question links to AWS documentation, an RFC, a man page, or an Apache project page. Most links in the pages return HTTP 200 to a plain request. The AWS Knowledge Center pages on repost.aws and the PubMed pages refuse automated requests and open in a browser.
- **Reported:** interview stages, interview questions, and pay figures come from candidate reports, H-1B filings, and Levels.fyi. Each is labelled in the file.
- **Unknown:** Amazon publishes no question content, question count, scoring method, or pass mark for the assessment.

## Check the practice data

```sh
cd aws-support-prep
node -e 'const fs=require("fs"),vm=require("vm");const c={window:{}};vm.createContext(c);for(const f of fs.readdirSync("data"))vm.runInContext(fs.readFileSync("data/"+f,"utf8"),c);console.log(c.window.QUESTIONS.length,"questions,",c.window.SIM.length,"simulation items")'
```

Expected output: `154 questions, 29 simulation items`.

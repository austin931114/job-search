# Brief: score the site against the question bank, then fill the gaps (2026-12-23)

REPO = /Users/zhangyongnan/Desktop/Tools/Job Finding/job-search
NOTES = REPO/research_notes/Support infra question bank

## Who this is for

The owner is a laid-off AI and data engineer in Northern Virginia with about 4 years of Python, SQL, data pipelines and ML and LLM work. Green card, no clearance possible, weak at LeetCode, fluent in Mandarin. They applied to support, TAM, DevOps, SRE, platform, cloud operations and IT jobs and want prep that is quick to study, covers what interviews really ask, and is ordered by importance. They study on an iPad as well as a computer.

## Read first

- REPO/AGENTS.md (house rules; the section on the study map and subjects matters).
- The comment headers at the top of REPO/site/data/subjects.js and REPO/site/data/paths.js.
- NOTES/00-method.md (topic tags).
- Your slice of the bank: NOTES/bank-<FAMILY>.tsv. Columns: ID, Family, Question, Role, Employer, Round, Date, SourceType, ReadHow, Tags, File, RoleGroup. Every row is a question reported from 2024 to 2026.
- The depth notes (section 5, "Depth notes") of the q-*.md files that hold your rows: they give the follow-up chains interviewers went down. Also the "older" tables there, for chains (not counted, but they show depth).
- NOTES/depth-certs-and-postings.md, section 4 (depth expected per tag) and section 2 (posting counts).
- A generated index of the whole site: /private/tmp/claude-501/s/875090214123/scratchpad/site-inventory.txt (540 KB; grep it, do not read it whole). Lines: `S <section id>` with its `h3:` topics, `topics <guide>#<id> [imp] title`, `scenarios ...`, `practice ...`, `Q <quiz id> | topic | imp | question`, `T <term id>`, `J <subject id>`. Then read the real content in REPO/site/data/ to judge depth.

How content is stored:
- Interview guides (site/interview.html?guide=X): site/data/interview/<guide>-topics-*.js. A topic has `q` (the opening question), `a` (a spoken model answer, 75 to 225 words), `next` (an array of `{q, a}`: "What they ask next", short answers), `deep` (strings: "Go deeper" points), `what`, `breaks`, `checks`, `cmds`, `terms`, `s` (source keys), `imp` ('more', 'less' or 'skip'), `basis` (work, bridge, know, frame, points or sample). Use `know` or `frame` for answers you write. Never write `work` (that means the owner's own job) and never invent a story about the owner's work. Sources are keys into the guide's sources file (site/data/interview/<guide>-sources.js); `[[key]]` inside text cites one. Every new fact needs a source key that exists, so add a primary source (official docs, man7.org man pages, RFCs, kubernetes.io, learn.microsoft.com) to that sources file when you need one.
- Study guide sections: site/data/guide/*.js (window.GUIDE entries with `html`). A topic inside a section is an `<h3>` heading with a tag span: `<span class="tier tier-more">More important</span>`, `tier-less` (Less important) or `tier-skip` (Can skip). Each section starts with an "In one minute" callout.
- Quiz items: site/data/q/*.js. Copy the shape of the neighbors (id, t, topics, roles, imp, q, o, a, e, w, s). `imp` is per role and the role must be in `roles`. Every wrong option needs a reason in `w`. Every item needs a source.
- Scenarios in interview guides need says, 3 or more steps and a fix.

## Step 1. Score "before"

Group your rows into topics (for example "DNS resolution and caching", "CrashLoopBackOff", "a difficult customer"). For each row find the best site item and score it:
- **Covered**: the site answers this question at the depth asked: the opening question and the follow-ups the reports show (see the depth notes), at the depth set by depth-certs-and-postings.md. An interview topic with a model answer plus `next` or `deep` points that reach the reported follow-ups is Covered. A guide h3 with the facts and a worked example is Covered.
- **Shallow**: the topic is on the site, but not the follow-ups the reports show, or not at the depth asked, or only for AWS when the question is about Azure, GCP or a vendor's own product.
- **Missing**: nothing on the site answers it.
- Behavior and customer questions: Covered if the site gives a method and a model answer or story frame for that kind of question.
- Coding questions: Covered if the site has practice of that kind and level (a log parser in Python, an easy or medium algorithm pattern). Do not write a LeetCode course; for algorithm puzzles, say how often and where they are asked, and point to the coding practice that exists.
- A product question (for example Redis AOF, a Snowflake warehouse, the Datadog Agent): Covered only if the site explains that product feature. General knowledge alone is Shallow.

Write the scores before you change anything.

## Step 2. Fill, frequent gaps first

Rank the topics by how many rows ask them. Work down the list: Missing and Shallow topics asked by 3 or more rows first, then 2, then 1 if time allows.

- Before writing a new text, find the subject page of the topic (grep `J ` lines in the inventory and the subject's read list). If a guide already explains it, improve that text. Do not write a second one.
- Prefer, in this order: add `next` rows (the follow-up chain) to an existing interview topic; add `deep` points; extend an existing guide h3; add a quiz item; add a new interview topic; add a new guide h3.
- **Follow-up chains.** For every More important topic in your area that the bank asks about, make sure the site has the chain: the opening question (`q`) with a model answer (`a`), then 2 to 3 deeper follow-ups in `next`, each with a short answer (2 to 5 sentences), in the order an interviewer would go deeper. Use the reported follow-ups first; then the follow-ups the depth file says the level expects.
- Site items must be original practice questions on the same topics. Never copy a reported question word for word as "the question company X asks", and never include leaked or confidential test items. You may say in the text how often a topic is asked ("asked in 9 of the 101 SRE reports in research/44").
- New facts: check each against a primary source and cite it. WebSearch may be out of budget; WebFetch official docs URLs directly. If you cannot check a fact, leave it out.
- New interview topics need all the fields check-data.js asks for (read the "interview guides" part of REPO/check-data.js). New quiz items, terms and topics need a subject (see below).

## Step 3. Re-tag by frequency

For topics in your area, set the tag by how often the bank asks it (and the posting and cert depth): asked in 3 or more rows across at least 2 sources, or core in the depth file, is More important; 1 or 2 rows is Less important unless the depth file makes it core; Can skip only with evidence that interviews do not test it (a lack of reports is not evidence). Change a tag only where the evidence supports it, and record every change: item, old tag, new tag, rows that support it.

## Step 4. Score "after"

Score every row again after your edits.

## Rules

- The repository is public on GitHub. No recruiter or interviewer names, no personal details, nothing from REPO/private/.
- Plain, literal English. No em dashes, no en dashes, no emoji (check-data.js rejects them). Explain terms. Skip memorized trivia unless it settles a diagnosis. No day-by-day plans. In a text, name another topic by its title, never "the next topic" or "part 4".
- Other sessions edit this folder at the same time. Edit only the files and sections your prompt gives you. Use the Edit tool for site files, re-read the region right before each edit, and keep each edit small. If an edit fails because the file changed, read it again and retry. Never rewrite a whole site file, and never use sed on site files.
- Do NOT edit shared files: site/data/subjects.js, site/data/paths.js, site/data/topics.js, site/data/picks.js, site/data/files.js, site/roles/*.js. Write the change you need under "## Shared file changes for the coordinator" in your map file, exactly (which subject id, which field, which ids to add, or a full new subject entry and where it goes). A new file needs a files.js entry: propose it there too.
- Do not run git commands. Hooks commit.
- After your edits, run `node check-data.js` from REPO. It must report no problems in your files except "has no subject" or "not listed in data/files.js" for the items you proposed in the shared file section. Also run `node tools/subject-picks.js --check` if it has such an option; otherwise do not run subject-picks (the coordinator runs it after applying the shared changes).

## Your output: NOTES/map-<FAMILY>.md

1. Summary: rows scored; Covered, Shallow and Missing counts before and after; number of follow-up chains added; topics added; quiz items added; tags added and changed.
2. Topic table, sorted by row count: topic, rows (IDs), main role groups, before (C/S/M counts), after, site items, tag before and after.
3. Row table: ID | Question (short) | Topic | Site item before | Before | Site item after | After.
4. Every edit: file, item id, what was added or changed, source keys used.
5. Every tag change with its evidence.
6. Your top 5 topics for the owner to study first in this area, with one-line reasons and where they are.
7. "## Shared file changes for the coordinator".
8. check-data.js output (the problems only) and anything left open.

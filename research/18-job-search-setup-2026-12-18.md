# 18. How the job search setup fits together, 2026-12-18

> **Update, 2026-12-24:** the seven old practice folders, `reports/`, most working notes in `research_notes/`, `career-data/data/discover/` and the tracker rows already merged were deleted, because nothing used them. Links to them open their last version on GitHub. `README.md` has the layout of today.

Written on 2026-12-18 from a read of this repository at commit `82ca236` (the newest commit, 2026-12-18 14:16), plus the upstream career-ops source at the tag this repository pins. It is a map for the owner and for future AI sessions: what each part is for, how the parts connect, where the search stands, and what is out of date.

How to read the citations:

- `path:line` or `path` (section) points into this repository.
- `upstream:path:line` points into career-ops at tag `career-ops-v1.41.0` (commit `22a615dd`), read through the GitHub API on 2026-12-18 because career-ops is not installed on this machine (section 3.1).
- A short hash such as `7b06102` is a commit in this repository.
- "Inferred" marks a conclusion drawn from evidence rather than read directly.

Personal details are left out on purpose. The repository is public (`AGENTS.md:5`), so this note points to the files that hold contact details, address and pay figures instead of repeating them.

## How it all fits together

- **One public repository holds everything except the career-ops program.** The tracker data, the search write-ups, the AWS research and a 7-role practice site all live here; the career-ops code is downloaded separately into `career-ops/`, which git ignores (`README.md:7`, `README.md:14`, `.gitignore:6-7`).
- **career-ops reads and writes `career-data/`.** A one-line marker file, `career-ops/.career-ops-data`, holds `../career-data` (`README.md:29`, `README.md:33`); career-ops resolves its data root from that marker (`upstream:path-resolver.mjs:122-147`).
- **career-ops is not installed on this machine.** There is no `career-ops/` folder in this clone, so scans and evaluations cannot run here until the setup steps in `README.md:18-33` are followed (section 3.1).
- **Every change is published automatically.** Claude Code hooks run `tools/git-sync.mjs` at session start and after every reply: it commits everything git does not ignore, rebases on GitHub's `main`, and pushes, after a secrets and big-file check (`.claude/settings.json:3-26`, `tools/git-sync.mjs:289-358`).
- **The owner's rules live in three user-layer files** that win over the tool's defaults: `career-data/modes/_profile.md` (who, targets, limits, scoring), `career-data/modes/_custom.md` (procedures and house rules) and `career-data/config/profile.yml` (target titles, dealbreakers) (`AGENTS.md:18`, `upstream:modes/_shared.md:22-31`).
- **The search went broad on 2026-12-18.** Fewer hard limits, 53 target titles, an apply bar of 3.5 instead of 4.0, and a goal of at least 10 applications each weekday (`career-data/modes/_profile.md`, Hard Limits and Apply bar; `career-data/modes/_custom.md`, Custom Workflows).
- **Applications are now submitted by the AI assistant after the owner approves a batch in chat**, which `_custom.md` (Off-Limits) allows as an exception to "draft only". `AGENTS.md:19` and `README.md:16` still say it never submits (section 4.4).
- **The tracker shows 52 evaluated jobs: 36 Applied, 14 Evaluated, 2 SKIP**; 19 of the 36 were submitted on 2026-12-18 alone (`career-data/data/applications.md`, counted). The inbox holds 26 postings not yet evaluated (`career-data/data/pipeline.md:5-37`, counted).
- **The AWS Support Engineer II online assessment has already been taken** (by 2026-12-17), according to a correction in [`reports/AWS support test focus and relearning.md:3`](https://github.com/austin931114/job-search/blob/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/reports/AWS%20support%20test%20focus%20and%20relearning.md) (commit `dc6facf`). `AGENTS.md:26` still says it is open until about 2026-12-21.
- **The practice site is one shared base for 7 roles** (732 questions, 156 scenarios, 1,246 terms, 63 guide sections), checked clean by `node check-data.js` today; the 7 old `*-prep/` folders now hold only redirect pages (section 5).

## 1. Layout

### 1.1 Top level

| Path | What it is for | Relations |
|---|---|---|
| `AGENTS.md` | House rules for AI assistants: publishing, sync, career-ops, writing style, and a "Where things stand (2026-12-16)" section (`AGENTS.md:1-31`) | `CLAUDE.md` imports it (`CLAUDE.md:3`) |
| `CLAUDE.md` | Three lines: says the instructions are in `AGENTS.md`, then `@AGENTS.md` (`CLAUDE.md:1-3`) | Loaded by Claude Code |
| `README.md` | Folder map, setup on a new computer, sync, the practice site, research note index, reliability notes (`README.md:1-169`) | Points to every other part |
| `.claude/settings.json` | Two hooks, SessionStart and Stop, that run `tools/git-sync.mjs` (`.claude/settings.json:1-28`) | Section 2 |
| `tools/git-sync.mjs` | The sync script (381 lines) | Section 2 |
| `.gitignore` | Keeps out `private/`, `career-ops/`, the career-ops cache and scratch files, local Claude Code files, `.env` files and `node_modules/` (`.gitignore:1-35`) | Decides what the sync publishes |
| `.gitattributes` | Forces LF line endings because career-ops writes LF (`.gitattributes:1-4`) | |
| `career-data/` | career-ops' data root: CV, profile, rules, scanner config, tracker, inbox, reports, tailored CVs, drafts (section 3.3) | Read and written by career-ops through the marker file |
| `research/` | Numbered notes 01 to 07 and 10 to 18 (there is no 08 or 09) | Notes 01 to 07 are AWS and early search work; 10 to 15 are hiring research per role; 16 is the site design; 17 is the content verification |
| `research_notes/` | Source material: dated search folders and topic folders of research-agent output (section 1.3) | Backs `research/`, `reports/` and the daily search |
| `reports/` | Three long write-ups on the AWS support role and its assessment (section 5.1) | Their sources are in the matching `research_notes/` folders |
| `site/` | The practice site (section 5.2) | Served by `serve.js`, checked by `check-data.js` |
| `index.html` | Redirects to `site/index.html`, keeping `?role=` and `#anchor` (`index.html:10-17`) | |
| `serve.js` | Serves the site to an iPad on the same Wi-Fi and keeps a private answer log (section 5.3) | Tested by `tests/serve-test.js` |
| `check-data.js` | Validates the site data and the writing rules (section 5.4) | |
| `tests/serve-test.js` | 41 checks of `serve.js` (section 5.4) | |
| `aws-support-prep/`, `pm-prep/`, `analyst-prep/`, `solutions-prep/`, `data-ai-prep/`, `datacenter-ops-prep/`, `technician-prep/` | The old one-role practice tracks, now only small redirect pages that open the same page of `site/` with the role set (`README.md:72`; for example `aws-support-prep/technical.html:9-20`) | Section 5.5 |

Not present in this clone: `career-ops/` (not installed) and `private/` (the answer log folder; git-ignored, so it never travels between computers).

### 1.2 `research/`

The README indexes the notes (`README.md:143-160`). In short: `01` is the first job list (2026-12-14); `02` to `05` and `07` are the Amazon Support Engineer II research (job, fact bank, preparation method, test focus, interview depth and the "Study next" evidence); `06` is the earlier repository overview; `10` to `15` cover hiring for the other six roles; `16` is the one-site design; `17` is the source check of all site content on 2026-12-16. `06` is missing from the README table (section 7).

### 1.3 `research_notes/`

| Folder | Files | What it holds |
|---|---|---|
| `job-search-2026-12-15/` | 10 | First career-ops run: `REPORT.md` (20 ranked postings, open questions in section 6), `NEW-SOURCES.md` (deeper second search and new scanner sources), `_brief.md` (the brief given to research agents, with rules such as "never submit" and "never put the candidate's name ... into a web search", `_brief.md:1-8`), and agent outputs `A1` to `A7` by employer group |
| `job-search-2026-12-16/`, `-17/`, `-18/` | 1 each | Daily `REPORT.md`: what was scanned, evaluated, submitted and still open (section 4.5) |
| `Employer values verification A`, `B`, `C` | 58, 50, 51 | One file per claim and voter from a three-vote adversarial check of employer values and hiring facts (sampled: `gitlab-claim-voter3.md` records a URL fetch and a verdict) |
| `Amazon support research recheck` | 61 | The same method applied to the Amazon research |
| `Dated facts recheck 2026 12` | 35 | Time-sensitive facts rechecked (sampled: `items-09-11-nec-cbre-uptime.md`) |
| `Role hiring research recheck` | 22 | Rechecks of notes 10 to 15 |
| `AWS support role and similar jobs`, `Amazon assessment pausing and AI safeguards`, `AWS support test focus and relearning` | 3, 4, 4 | Sources for the three files in `reports/` |
| `Data center technician hiring` | 7 | Sources for `research/15` (added in `7b06102`) |

The verification folders are the raw material behind `research/17` (`research/17-knowledge-verification-2026-12-16.md:50`, "Deep research"). They were added in `027822a`. I sampled them and did not read every file.

## 2. Automation

### 2.1 The hooks

`.claude/settings.json` has no permissions block, only two hooks:

- **SessionStart** runs `node "$CLAUDE_PROJECT_DIR/tools/git-sync.mjs" pull` with a 300-second timeout and the status "Syncing with GitHub" (`.claude/settings.json:3-14`).
- **Stop** runs the same script with `push` after every reply, 300 seconds, "Saving changes to GitHub" (`.claude/settings.json:15-26`).

Other assistants are told to run `node tools/git-sync.mjs push` by hand (`AGENTS.md:9`).

### 2.2 What `tools/git-sync.mjs` actually does

Read from the code, not the docs:

1. **Setup.** It works on the folder above `tools/`, remote `origin`, branch `main`, and passes the GitHub noreply identity with `git -c` on every commit and rebase, so git config is never changed (`tools/git-sync.mjs:30-37`). The mode is `pull` only if that word is an argument; anything else is `push`. `--dry-run` lists what would be committed and runs the checks without committing (`:41-43`, `:10-11`, `:238-243`).
2. **Every git call** runs with prompts disabled (`GIT_TERMINAL_PROMPT=0`), so a missing login fails at once instead of hanging (`:77-90`).
3. **Session start only: a setup check** (`:115-141`, called at `:291`). If the folder is a git worktree, it tells the assistant that `career-ops/` is missing there and names the main folder. Otherwise it reports, in this order, a missing `career-ops/package.json` ("career-ops is not installed in this folder"), a missing `.career-ops-data` marker, or missing `node_modules`. On this machine the first message would fire (inferred from section 3.1).
4. **Stops if git is mid-operation.** A rebase, merge, cherry-pick or revert left half done means nothing is synced (`:143-157`, `:293-297`).
5. **Stages everything:** `git add -A` (`:300`). What is committed is decided only by `.gitignore`.
6. **Safety checks on the staged set** (`:305-320`): file names that usually hold secrets (`.env`, private keys, `.pem`, `credentials.json`, `.npmrc` and similar, `:63-64`), files over 50 MB (`:38`, `:174-189`), and every added line tested against patterns for OpenAI or Anthropic keys, GitHub tokens, AWS access keys, Google API keys, Slack tokens, private keys, key settings and passwords (`:46-61`, `:192-225`). If any check hits, it unstages everything and commits nothing at all, not just the flagged file, and says where the hit is (`:313-319`). It does not look for personal data such as names or addresses.
7. **Commits** with a generated message, "Auto-sync: N files in <first two folders> and N more folders", listing up to 200 files in the body (`:227-236`, `:321`).
8. **Decides whether to go online** (`:333-337`). `pull` always fetches. `push` returns quietly when no local commit is waiting, so most replies cost no network call.
9. **Rebases local commits on `origin/main`** when GitHub has commits this machine lacks (`:339-348`). On a conflict it lists the clashing files, aborts the rebase, keeps the local commits, and tells the user and the assistant to merge by hand (`:255-272`). So `push` also pulls, whenever it has something to send.
10. **Pushes** `HEAD` to `main`, never with force. If GitHub moved on between fetch and push, it fetches, rebases and retries once (`:274-287`, `:350-357`).
11. **Reports** through JSON on stdout: a `systemMessage` for the user, and at session start an `additionalContext` note for the assistant. It always exits 0, even if the script itself throws (`:360-381`).

History check: of 102 commits, 40 are "Auto-sync" commits from this script; descriptive commits such as "Batch 1: 9 applications submitted" are made by the assistant by hand, and 49 commits carry a `Co-Authored-By: Claude` trailer (`git log`, counted). The script and hooks were added on 2026-12-16 in `7fa2c8b`.

## 3. career-ops and `career-data/`

### 3.1 Installed here? No

- `career-ops/` does not exist in this clone, and there is none in the home folder either (`ls`, 2026-12-18). Every tracked file carries the same timestamp, 2026-12-18 16:39, which suggests a fresh clone (inferred).
- Node.js v22.23.3 is installed, which meets the README's "22.13 or newer" (`README.md:20`).
- career-ops was installed on other computers: on 2026-12-15 on the first laptop, a Windows machine with the repository in OneDrive (`research_notes/job-search-2026-12-15/REPORT.md`, `README.md:35`), and again on 2026-12-16, v1.41.0 with Node 22 through nvm (`research_notes/job-search-2026-12-16/REPORT.md`). The notes do not say which computer the 2026-12-16 install was on.
- To run career-ops here, follow `README.md:18-33`: clone tag `career-ops-v1.41.0` into `career-ops/`, `npm install`, `npx playwright install chromium`, write the marker, run `node doctor.mjs`.

### 3.2 How career-ops works (upstream)

career-ops is the open-source project named in `README.md:7`, MIT licensed, pinned to tag `career-ops-v1.41.0` (`README.md:25`). Its own description on GitHub ends "You press Submit".

- **Data root.** Scripts resolve the user's data folder in this order: the `CAREER_OPS_ROOT` or `CAREER_OPS_DATA_DIR` environment variable, then a `.career-ops-data` marker file next to the code, then a plugin default, then the checkout itself (`upstream:path-resolver.mjs:122-147`, `upstream:DATA_CONTRACT.md:242-250`). This repository uses the marker (`README.md:29`). Code, `modes/` system files and `node_modules/` always resolve against the checkout (`upstream:README.md:501`), while user-layer files such as `modes/_profile.md` and `modes/_custom.md` resolve against the data root (`upstream:modes/_shared.md:22`, `:26`, `:38`).
- **User layer and system layer.** Personal files (`cv.md`, `config/profile.yml`, the three `modes/_*.md` user files, `portals.yml`, `data/*`, `reports/*`, `output/*`, `jds/*` and others) are never touched by updates (`upstream:AGENTS.md:7`, `upstream:DATA_CONTRACT.md:5-80`).
- **Flow of a job.** `scan` reads `portals.yml` and adds new postings to the inbox `data/pipeline.md`; `pipeline` works through the inbox; pasting a URL runs a liveness check, an evaluation with report sections A to G (H at high scores), a tailored CV and a tracker row (`upstream:README.md:303-305`). A cheap first pass, `triage`, reads only `modes/_brief.md` (`upstream:modes/triage.md`, "Context"); its pass line is 3.5 unless the profile sets another (`upstream:modes/_shared.md:103`).
- **Scores.** Upstream bands: 4.0 and up Apply, 3.0 to 3.9 Consider ("Do not apply unless the user names a reason"), below 3.0 Skip (`upstream:modes/_shared.md:94-99`).
- **Tracker.** A new row is one TSV per evaluation in `batch/tracker-additions/`, merged by `node merge-tracker.mjs`; agents must never add rows to `applications.md` by hand, and should change a status with `node set-status.mjs`, which also appends to `data/status-log.tsv` (`upstream:AGENTS.md:282-287`, `upstream:DATA_CONTRACT.md:64`). Valid states are Evaluated, Speculative, Applied, Responded, Assessment, Interview, Offer, Rejected, Discarded, SKIP and Hired (`upstream:templates/states.yml`).
- **Submitting.** Upstream is absolute: the `apply` mode fills a form and stops before Submit; the agent must wait for the candidate to confirm they submitted (`upstream:README.md:166`, `:178`, `:306`, `upstream:AGENTS.md:204`, `:216`). Its "Ethical Use" section also says career-ops is "for a few well-matched applications", discourages anything below 4.0, and prefers quality over volume (`upstream:AGENTS.md:200-206`).

### 3.3 What lives in `career-data/`

| Path | What it holds |
|---|---|
| `cv.md` | The master CV career-ops tailors from. Contact details are in its header; not repeated here. Freelance work is listed above Volvo Cars (`career-data/cv.md:18`, `:48`) |
| `config/profile.yml` | Candidate block with contact details, 53 primary target titles broadened on 2026-12-18, four archetypes, narrative and proof points, compensation, location, `spend_tier: standard`, dealbreakers, culture screen with coding tests now a flag only. Most of the rest is commented template text; the triage threshold is not set, so the default 3.5 applies |
| `modes/_profile.md` | Ranked target archetypes, hard limits, flags, apply bar, form answers, framing per archetype, level, exit narrative, pay targets and scripts, location policy |
| `modes/_custom.md` | House rules, the 2026-12-18 broad-search workflow, off-limits actions |
| `modes/_brief.md` | Compact profile and scoring guide for triage |
| `portals.yml` (about 4,800 lines) | Scanner config: location filter (`:285`), postings up to 45 days old (`:539`), experience and title filters (`:742`, `:760`), 64 search queries (`:1234`), 288 tracked companies (`:3052`), job boards (`:4761`) (counts of `- name:` entries) |
| `data/applications.md` | The tracker: 52 rows (section 4.1) |
| `data/pipeline.md` | The inbox: "Pending" (26 open entries) and "Processed" (227 entries, each with a report number or a skip reason) (`career-data/data/pipeline.md:5`, `:38`) |
| `data/blacklist.md` | Amazon, Amazon Web Services, AWS and amazon.jobs, all since 2026-12-15 (`career-data/data/blacklist.md:5-10`) |
| `data/scan-history.tsv` (12 MB, 44,611 lines), `scan-runs.tsv`, `portal-health.tsv`, `liveness-checks.tsv`, `discard.log`, `scan-2026-12-15.log` | Scanner records. The last run, 2026-12-18 15:37 UTC, read 37,460 jobs from 195 companies and added 80 (`career-data/data/scan-runs.tsv:17`) |
| `data/pdf-index.tsv` | Links each tailored PDF to its report; "written by generate-pdf.mjs, do not edit" (`career-data/data/pdf-index.tsv:1`) |
| `data/discover/` | Employer and board discovery output from the 2026-12-15 setup |
| `reports/NNN-company-date.md` | 52 evaluation reports (001 to 052), sections A to G plus verdict, score evidence, the archived job description and a machine summary (for example `career-data/reports/045-freestar-2026-12-18.md`) |
| `jds/` | Saved job descriptions, from 002 on |
| `output/` | Tailored CV HTML and PDF for every report 001 to 052, plus four cover letters as `.txt` |
| `application-drafts/NNN-company-date.md` | Form-by-form answer drafts for 006 to 051, and `cover-letters/` for 8 letters used in batch 1. Upstream's data contract has no such folder, so this is a convention of this repository (inferred from `upstream:DATA_CONTRACT.md:5-80`) |
| `batch/tracker-additions/merged/` | The TSVs already merged into the tracker, one per report from 001 to 051 |
| `interview-prep/story-bank.md`, `voice-dna.md`, `writing-samples/`, `documents/` | STAR story bank, writing voice rules, and the scaffolds for writing samples and intake documents (only README and `.gitkeep` files today) |

### 3.4 The owner's limits and house rules

Where career-ops' docs and these files disagree about the owner's limits, these files win (`AGENTS.md:18`).

**Scope and level** (`career-data/modes/_profile.md`, Your Target Roles). Four archetypes in order: customer-facing technical (support, solutions, TAM, forward deployed); data, analytics and automation; planning, supply chain, procurement and program; applied AI without a LeetCode-style loop. Entry or mid level only.

**Hard limits, a stated fact means Skip** (`career-data/modes/_profile.md`, Hard Limits; the same list is under `dealbreakers` in `career-data/config/profile.yml`):

1. On-site or hybrid only in Northern Virginia, defined county by county; fully remote US is fine; edge counties are to be asked about. Widened from "about 25 miles from home" in the afternoon of 2026-12-18.
2. No senior, staff, principal or director roles, and no role whose base pay sits mostly above the owner's ceiling signal.
3. No new Amazon or AWS postings while the Amazon Support Engineer II assessment is open (also in `career-data/data/blacklist.md`).
4. No low-pay remote-hands, cabling-only, field service or licensed electrical trade jobs.
5. Travel above about 30%.

**Flags, still apply** (`career-data/modes/_profile.md`, Flags): missing years, a likely coding test, travel up to about 30%, data center technician work as a backup, and pay below the owner's floor (listed as Consider, never Apply).

**Apply bar** (`career-data/modes/_profile.md`, Apply bar): 3.5 and up Apply, 3.0 to 3.4 Consider (listed for the owner), below 3.0 Skip; at least 10 good applications each weekday, prepared in batches.

**Pay.** A target, a floor and a ceiling signal are set in `career-data/modes/_profile.md` (Your Comp Targets) and `career-data/config/profile.yml` (`compensation`), with the form answer rule "a figure inside the posted range". Not repeated here.

**Procedural rules** (`career-data/modes/_custom.md`):

- Plain English, no em dashes; never invent a link, job ID, pay figure or CV fact; only list postings actually opened; link the employer's own posting; check facts; ask before recording the status of an earlier application (`:33-38`).
- Broad daily search across the scanner and wider sources, confirmed on the employer's page (`:49`); apply bar (`:50`); volume (`:51`); **batch approval**: show each batch with every non-standard form answer, and submit only after a yes for that batch; consent, NDA and AI-evaluation boxes need the owner's yes in that batch (`:52`).
- Off-limits: never submit, send an email or a message, "Draft only. Exception: an application batch I approve in chat may be submitted" (`:83`); never type a password or create an account (`:84`); ask before demographic answers or legal disclosures (`:85`); keep contact details out of web searches and outside requests except approved forms (`:86`).
- On forms, say "4+ years" of experience and do not add a breakdown.

**Where these override upstream defaults:** the 3.5 apply bar against upstream's 4.0 (`upstream:modes/_shared.md:97-98`), the volume goal against upstream's "few well-matched applications" (`upstream:AGENTS.md:202-206`), and the batch-approval exception against upstream's "never submits" (`upstream:AGENTS.md:204`). The template header of `_custom.md` itself says house rules win only "as long as they don't break the Data Contract (... we never auto-submit an application for you)" (`career-data/modes/_custom.md:14-17`). The owner chose these settings; the tension is recorded here so a future session does not rediscover it.

## 4. Current state of the search

All numbers here are counted from the data files and `git log` on 2026-12-18, after commit `82ca236`.

### 4.1 Tracker and inbox

**Tracker** (`career-data/data/applications.md`, 52 rows):

| Status | Rows |
|---|---|
| Applied | 36 |
| Evaluated (not applied) | 14: rows 6, 10, 14, 18, 19, 21, 25, 29 to 34, 43 |
| SKIP | 2: row 15 (owner: no Senior titles, `790a612`) and row 27 (owner: outside the location limit) |

By evaluation date and score band:

| Date | Rows | 3.5 and up | 3.0 to 3.4 | Applied |
|---|---|---|---|---|
| 2026-12-15 | 5 | 5 | 0 | 5 |
| 2026-12-16 | 14 | 10 | 4 | 8 |
| 2026-12-17 | 5 | 2 | 3 | 4 |
| 2026-12-18 | 28 | 20 | 8 | 19 |

No row scores below 3.0; rows below that bar are skipped at triage and recorded only in `pipeline.md` "Processed". The Amazon application, with its assessment, is not in the tracker (searched: no Amazon, Cisco or Google row).

**Inbox** (`career-data/data/pipeline.md`): 26 postings wait in "Pending", among them the 7 Marginal scanner jobs named in `research_notes/job-search-2026-12-18/REPORT.md` (Affirm, two Twilio roles, Capital One, ElevenLabs, Mistral, Vultr) and others from Oracle, Northern Virginia Community College, Switch, HPE and more.

### 4.2 Evaluations on 2026-12-18

28 full evaluations, reports 025 to 052 (025 to 051 in the morning search, `research_notes/job-search-2026-12-18/REPORT.md`, section 3; 052 in the afternoon, `26c5ab8`). Scores and statuses from the tracker:

| # | Company | Role | Score | Status |
|---|---|---|---|---|
| 045 | Freestar | Data Support Engineer | 4.2 | Applied (batch 1) |
| 051 | Coinbase | Data Analytics Engineer | 4.0 | Applied (batch 1) |
| 036 | Chainguard | Technical Support Engineer, AMER East | 3.9 | Applied (batch 1) |
| 037 | Fieldguide | Implementation Analyst | 3.7 | Applied (batch 1) |
| 038 | Appspace | Junior Sales Engineer | 3.7 | Applied (batch 1) |
| 039 | Verisign | SRE, AI Platform | 3.7 | Applied (batch 1) |
| 040 | Navy Federal Credit Union | Platform Engineer | 3.7 | Applied (batch 2) |
| 042 | Capital One | Associate, Data Scientist, US Card | 3.7 | Applied (batch 2) |
| 049 | Evio | Associate AI Software Engineer | 3.7 | Applied (batch 1) |
| 027 | OVHcloud US | Technical Account Manager | 3.6 | SKIP (location) |
| 035 | Recidiviz | Impact Analytics Data Analyst | 3.6 | Applied (batch 1) |
| 041 | Loudoun County Government | Data Analyst | 3.6 | Applied (batch 2) |
| 044 | Twilio | Software Engineer (L2) | 3.6 | Applied (batch 1) |
| 046 | Micron Technology | New College Grad, Industrial Engineer | 3.6 | Applied (batch 2) |
| 047 | Optum | Associate AI/ML Engineer | 3.6 | Applied (batch 2) |
| 048 | OpenX | Support Engineer II | 3.6 | Applied (batch 1) |
| 026 | Vultr | TPM, Data Center Architecture | 3.5 | Applied (batch 1) |
| 028 | OVHcloud US | Product Enablement Engineer | 3.5 | Applied (batch 2) |
| 043 | Coinbase | Software Engineer (VM Platform) | 3.5 | Evaluated (held to keep a Coinbase slot, `REPORT.md:134`) |
| 050 | RVO Health | Data Analyst | 3.5 | Applied (batch 1) |
| 030 | Snowflake | Implementation Engineer, Observe | 3.4 | Evaluated (Consider) |
| 033 | Verizon | PM, AI Connect Contract Administration | 3.4 | Evaluated (Consider) |
| 025 | Eaton | Area Projects Operation Lead | 3.3 | Evaluated (Consider) |
| 031 | Verizon | PM, AI Connect Control Tower | 3.3 | Evaluated (Consider) |
| 032 | Verizon | PM, AI Connect Budget and Reporting | 3.3 | Evaluated (Consider) |
| 034 | QTS Data Centers | Enterprise AI Enablement Engineer II | 3.2 | Evaluated (Consider) |
| 029 | Align Communications | Procore Administrator | 3.1 | Evaluated (Consider) |
| 052 | Loudoun County Government | IT Technician | 3.1 | Applied (owner said "Yes, apply") |

### 4.3 What was submitted recently

36 Applied rows break down as follows (tracker notes and the dated reports):

- **5 applied by the owner before the tracker existed**, rows 1 to 5, recorded on 2026-12-17 after the owner confirmed them (`research_notes/job-search-2026-12-17/REPORT.md`, `3708766`).
- **4 on 2026-12-16**: Honeycomb, Backblaze, Yugabyte, SingleStore (`research_notes/job-search-2026-12-16/REPORT.md`, `5218e6e`).
- **8 on 2026-12-17**: Salesforce and Navy Federal Associate AI Engineer from the 2026-12-16 list (`research_notes/job-search-2026-12-16/REPORT.md`), then CircleCI, Holder Construction, Legrand, Fairfax County, Talkdesk and Shopify (`research_notes/job-search-2026-12-17/REPORT.md`).
- **19 on 2026-12-18**: batch 1, 12 forms that needed no account (`research_notes/job-search-2026-12-18/REPORT.md`, section 6, `501e62d`, `905a56e`); batch 2, 6 forms that needed the owner to sign in or pass a CAPTCHA (section 7, `f112483`, `d75ad23`, `cdb8d3f`); and Loudoun County IT Technician on its own (`26c5ab8`, `82ca236`).

Four Applied rows sit in the Consider band (016 Holder 3.4, 020 Fairfax County 3.4, 024 Shopify 3.3, 052 Loudoun IT Technician 3.1). That matches the rule that Consider jobs are listed for the owner to choose (`career-data/modes/_profile.md`, Apply bar).

### 4.4 How submissions actually happen and get recorded

`AGENTS.md:19` says "Draft only. Never submit", and the upstream tool never submits. Yet the history shows "submitted" commits. The files explain it:

1. **The rule changed.** Since the owner's setup prompt, `_custom.md` has allowed one exception: "an application batch I approve in chat may be submitted" (`career-data/modes/_custom.md:83`), with the batch procedure at `:52`. `AGENTS.md:19` was not updated.
2. **The assistant prepares a batch:** a report, a tailored CV, a cover letter where there is a field, and an answer draft per form in `application-drafts/`, then lists the batch with every answer that is not yet a standard answer (for example `research_notes/job-search-2026-12-18/REPORT.md`, section 4).
3. **The owner approves in chat**, and gives the answers only they can give. Those become "standing answers" for later forms.
4. **The assistant fills and submits the forms in a browser**, not through career-ops' `apply` mode: the reports say "in the built-in browser" or "in your Chrome" (`research_notes/job-search-2026-12-17/REPORT.md`; `research_notes/job-search-2026-12-16/REPORT.md`, "You approved, and I submitted"). The owner does what the rules forbid the assistant to do: signs in, creates accounts, enters email codes and solves CAPTCHAs (`research_notes/job-search-2026-12-18/REPORT.md`, `research_notes/job-search-2026-12-17/REPORT.md`). Which browser tool was used is not recorded (inferred: a browser tool of the AI app, since upstream's `apply` mode must launch its own Playwright browser and stop before Submit, `upstream:AGENTS.md:214-216`).
5. **The assistant records the result by hand** in four places, then commits with a descriptive message:
   - the tracker row: status Evaluated to Applied, PDF column set, and a note such as "Applied 2026-12-18 (batch 1, approved by owner in chat)" (diff of `82ca236` on `career-data/data/applications.md`);
   - the first line of the draft: "Submitted 2026-12-18 (batch 1, approved by the owner in chat)" (`career-data/application-drafts/045-freestar-2026-12-18.md:3`);
   - a `**Status:**` line in the report (`career-data/reports/052-loudoun-county-it-technician-2026-12-18.md:18`);
   - a results section in the dated `REPORT.md`.

   No `data/status-log.tsv` exists, so the status changes were not made with upstream's `set-status.mjs`, which appends to that file (inferred from `upstream:AGENTS.md:287` and `upstream:DATA_CONTRACT.md:64`).

### 4.5 Newest dated search folders

| Folder | Content |
|---|---|
| `research_notes/job-search-2026-12-18/REPORT.md` | The rule changes, what each source returned, 27 evaluations with Apply and Consider lists, batch 1 proposal and owner-only questions, still open, batch 1 and batch 2 results |
| `research_notes/job-search-2026-12-17/REPORT.md` | Rows 1 to 5 confirmed, two pay-rule changes, six submissions, an afternoon search of blocked boards, failed commands |
| `research_notes/job-search-2026-12-16/REPORT.md` | First submissions, a ranked list of 90 new postings, decisions needed, the 2026-12-16 install, and the questions still open from 2026-12-15 |
| `research_notes/job-search-2026-12-15/` | Setup and first run (`REPORT.md`, `NEW-SOURCES.md`, agent outputs) |

### 4.6 Open questions for the owner

Collected from the reports and checked against the data files today:

1. **Earlier applications not in the tracker.** Cisco Sales Operations Analyst, the Amazon Support Engineer II application and its assessment status, the other Amazon applications, Micron Program Manager, and three Google roles. Asked on 2026-12-15 and again on 2026-12-16 (`research_notes/job-search-2026-12-15/REPORT.md`, `research_notes/job-search-2026-12-16/REPORT.md`); still no rows.
2. **CV length**, 1 or 2 pages (`research_notes/job-search-2026-12-16/REPORT.md`). No answer recorded.
3. **Cover letter inputs A to D** (why this company, the problem, the first move, tone). No answer recorded.
4. **cv.md role order.** Tailored CVs put Volvo Cars first; `cv.md` still lists freelance work first (`career-data/cv.md:18`, `:48`).
5. **Daily 10 AM weekday search schedule**: offered, not answered (`research_notes/job-search-2026-12-18/REPORT.md`, section 5).
6. **Coinbase Software Engineer (043)**: held to keep one of Coinbase's application slots (`research_notes/job-search-2026-12-18/REPORT.md`, section 6).
7. **Consider list**: 010 Elastic, 014 Tailscale, 021 ClickHouse, 025 Eaton, 029 to 034 (Align, Snowflake, three Verizon roles, QTS) are waiting for a yes or no.
8. **Rows 018 TransUnion (3.6) and 019 Freddie Mac (3.7)** were judged Consider under the old 4.0 bar (their reports say `final_decision: "Consider"`); under the 3.5 bar they would be Apply. Nothing shows they were looked at again (inferred).
9. **Amazon rule after the assessment.** The Amazon limit and the blacklist apply "while the assessment is open" (`career-data/modes/_profile.md`, Hard Limits); the assessment has been taken (section 5.1). Keep or lift?
10. **Boards that need a person**: Indeed, Handshake, state government, LCPS and staffing-firm pages (`research_notes/job-search-2026-12-18/REPORT.md`, section 5).
11. **Follow-ups.** With the default cadence, the first follow-up comes 7 days after an application (`research_notes/job-search-2026-12-15/REPORT.md`), so the earliest ones fall around 2026-12-22 (inferred; the follow-up command was not run here because career-ops is not installed).
12. **Edge locations** such as Fauquier or Stafford County are to be asked case by case (`career-data/modes/_profile.md`, Hard Limits).

## 5. Prep material

### 5.1 AWS Support Engineer II assessment

- **The job and the plan.** Amazon job 10624392; research in `research/02-amazon-support-engineer-ii.md`. The profiles changed on 2026-12-15 from Databases, Analytics and AI & ML to AI & ML, Analytics and Big Data after reading the resume (`research/02-amazon-support-engineer-ii.md:21-25`). Interview stages after the assessment are at `:137`.
- **Evidence notes.** `research/03` (25 verified claims on AWS support practice and the Leadership Principles), `04` (how to prepare), `05` (what the technical test asks, one-day relearning), `07` (interview depth and the rules behind "Study next") (`README.md:148-152`).
- **Long reports.** `research/68-aws-support-role-and-similar-jobs-2026-12-16.md` (the role, its level and comparable jobs), [`reports/Amazon assessment pausing and AI safeguards.md`](https://github.com/austin931114/job-search/blob/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/reports/Amazon%20assessment%20pausing%20and%20AI%20safeguards.md) (why the assessment can be paused), [`reports/AWS support test focus and relearning.md`](https://github.com/austin931114/job-search/blob/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/reports/AWS%20support%20test%20focus%20and%20relearning.md) (what to drill), each with its sources in the matching `research_notes/` folder.
- **Status: taken.** The test-focus report opens with a correction of 2026-12-17: a lack of candidate reports does not show that a topic is not tested ([`reports/AWS support test focus and relearning.md:3`](https://github.com/austin931114/job-search/blob/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/reports/AWS%20support%20test%20focus%20and%20relearning.md), committed by the sync hook in `dc6facf`, 2026-12-17 12:55). `AGENTS.md:26` ("open until about 2026-12-21") predates this.
- **Next step for this role.** `AGENTS.md:26` says the weakest Leadership Principle in practice runs was "Have Backbone; Disagree and Commit" and that interview prep should start there. No file in git records those practice runs; they would be in the git-ignored answer log `private/answers.jsonl` on another computer (inferred).

### 5.2 The practice site (`site/`)

- **Pages** (`README.md:59-68`): `index.html` (role picker, or a role's study plan), `guide.html`, `terms.html`, `quiz.html`, `scenarios.html`, `behavioral.html`, `workstyles.html` (support role only) and `study.html` ("Study next"). Plain HTML, CSS and JavaScript with no build step; progress in `localStorage` key `prepSite.v1` (`README.md:70`, `site/common.js:11`); progress from the old one-role pages is copied in on first load ([`research/16-one-site-design.md:98-115`](https://github.com/austin931114/job-search/blob/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/research/16-one-site-design.md)).
- **One shared base.** Each item is stored once with `roles`, `topics` and `from` (the old `track:id`) ([`research/16-one-site-design.md:46-56`](https://github.com/austin931114/job-search/blob/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/research/16-one-site-design.md)). Role profiles are in `site/roles/<role>.js`; data files are listed in `site/data/files.js` (`README.md:76-91`). The design and every merge are in [`research/16-one-site-design.md`](https://github.com/austin931114/job-search/blob/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/research/16-one-site-design.md).
- **Roles and counts**, from `node check-data.js` run on 2026-12-18:

| Role id | Role | Questions | Scenarios | Terms | Guide sections | Behavioral prompts | Topics tagged More important |
|---|---|---|---|---|---|---|---|
| `support` | Cloud support engineer (AWS online assessment) | 166 | 29 | 523 | 9 | 12 | networking, linux, bigdata |
| `pm` | Program and project manager | 84 | 21 | 114 | 9 | 12 | planning, risk, stakeholders, datacenter |
| `analyst` | Data and business analyst | 89 | 23 | 65 | 12 | 14 | sql, stats, excel, bi |
| `solutions` | Solutions, customer success and forward deployed engineer | 134 | 25 | 243 | 10 | 12 | discovery, demo, cs, api |
| `data-ai` | Data and AI engineer | 139 | 20 | 240 | 9 | 27 | sql, python, modeling, pipelines |
| `dc-capacity` | Data center capacity, procurement and supply chain | 74 | 21 | 105 | 7 | 22 | power, cooling, capacity |
| `dc-tech` | Data center technician | 75 | 17 | 51 | 7 | 12 | hardware, diag, safety, storage, rack |

Shared base: 732 questions, 156 scenarios, 1,246 terms, 63 guide sections, 44 diagrams, 37 media lists, 97 behavioral prompts, 57 topics; 26 questions and 79 terms serve two or more roles. Tiers come from loading `site/roles/*.js`. Only `support` is an assessment ("test"); the other six prepare for interviews. The support role still frames itself as prep for the online assessment (`site/roles/support.js:1`).

- **Reliability.** All 732 questions, 156 scenarios, 63 guide sections, 1,246 terms and 30 employer entries were checked against their sources on 2026-12-16; 84 items were fixed and 4 are flagged (`README.md:164`, `research/17-knowledge-verification-2026-12-16.md`).

### 5.3 `serve.js`

Read in full (195 lines, Node built-ins only):

- Listens on `0.0.0.0`, port from the first argument, then `PORT`, then 8080 (`serve.js:23`, `:183`), and prints a localhost address and one iPad address per network interface (`:184-194`).
- Serves only the top-level `index.html`, files under `site/`, and `.html` files directly inside the 7 old folders, and only known file types; hidden names, `..`, colons, Windows device names and null bytes get 404 (`serve.js:19-35`, `:151-163`). ETag and `no-cache` let the iPad revalidate cheaply (`:169-171`).
- `/api/answers` (`serve.js:100-146`): only loopback and private network addresses may use it (`:67-71`, `:101`). GET returns the whole log. POST must be `application/json`, same origin if an Origin header is sent, at most 256 KB and 500 answers; every field is checked against a whitelist and unknown fields are dropped; answers already in the log (by `uid`) are skipped (`:47-65`, `:90-99`, `:111-136`). It writes to `private/answers.jsonl` only if `.gitignore` lists `private/`, so the log can never be published (`:72-76`, `:114`). `ANSWERS_FILE` overrides the path, which the test uses (`:46`).

### 5.4 `check-data.js` and `tests/`

- `check-data.js` (221 lines) loads every file in `site/data/files.js` in a Node `vm` the way a page does, and checks duplicate ids, required fields, answer keys, a reason for every wrong option, a source (or `basis: 'original'`) on every item, links between items, role and topic tags, unlisted data files, that every item of the 7 old tracks is named in a `from` list (against counts frozen at the merge), and no em dash, en dash or emoji in any site file, `index.html` or `README.md` (`check-data.js:1-7`, `:180-202`). It only reads files. Run on 2026-12-18: "No problems found."
- `tests/serve-test.js` (97 lines) starts `serve.js` on a free port with a temporary log file, makes 41 checks (17 path checks, 24 answer-log checks), and deletes the temporary folder (`tests/serve-test.js:3`, `:31-95`). I counted 41, which matches `README.md:128`. Not run here, because it writes a temporary file and starts a server.
- There is no `package.json`, so neither runs through `npm test`.

### 5.5 The role prep folders

`aws-support-prep/`, `pm-prep/`, `analyst-prep/`, `solutions-prep/`, `data-ai-prep/`, `datacenter-ops-prep/` and `technician-prep/` each hold 6 small HTML pages (about 1.3 KB each) with the old file names. Each loads `site/data/migrate.js`, maps old ids and anchors to the shared ones, sets the role, and opens the matching page of `site/` (`aws-support-prep/technical.html:9-20`; all 42 pages carry the same "moved into the one practice site" text, checked with `grep -L`). They keep old bookmarks working (`README.md:72`). The content itself now lives only in `site/`.

## 6. What changed since `06-repo-overview`

[`research/06-repo-overview.md`](https://github.com/austin931114/job-search/blob/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/research/06-repo-overview.md) describes the repository at `baf805e` on the morning of 2026-12-16 ([`research/06-repo-overview.md:3`](https://github.com/austin931114/job-search/blob/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/research/06-repo-overview.md)). Since then:

| Topic | In 06 | Now |
|---|---|---|
| Scope | Practice pages for one AWS assessment plus 5 research notes (`:9`) | The whole job search: career-ops data, daily search reports, research for 7 roles, one shared practice site |
| Size | 28 tracked files, 4 commits (`:15`, `:269`) | 870 tracked files, 102 commits |
| Practice pages | `aws-support-prep/` with its own `data/` folder (`:23-44`) | `site/` with a shared base for 7 roles; `aws-support-prep/` holds 6 redirect pages (section 5.5) |
| Content counts | 166 questions, 523 terms, support only (`:9`) | Support unchanged at 166 and 523; shared base 732 questions, 1,246 terms (section 5.2) |
| Progress key | `awsSupportPrep.v1`, nothing sent anywhere (`:107`) | `prepSite.v1`, old keys copied in; answers also sent to `serve.js` when served (`README.md:70`) |
| `serve.js` | 75 lines, read-only, serves `aws-support-prep/` only (`:20`, `:91-103`) | 195 lines, serves `index.html`, `site/` and redirect pages, and writes a private answer log (section 5.3) |
| Checks and tests | One `node -e` data check; "No tests" (`:84`, `:314`) | `check-data.js` and `tests/serve-test.js` |
| `.gitignore` | 3 lines: `private/`, `.DS_Store` (`:21`) | 35 lines, including `career-ops/` and the career-ops cache (`.gitignore`) |
| AI rules and sync | None | `AGENTS.md`, `CLAUDE.md`, hooks and `tools/git-sync.mjs` (`7fa2c8b`) |
| career-ops | Not mentioned | `career-data/` holds the whole search; the program is installed per computer |
| Public repository | Flagged as a risk: the files named the job, pay research and target employers (`:313`) | Public by the owner's choice on 2026-12-16 (`AGENTS.md:5`), now including the CV, profile and tracker (`.gitignore:1-2`) |
| The assessment | Planned for 2026-12-16 (`:11`) | Taken by 2026-12-17 (section 5.1) |
| Node on the Mac | v20.20.2 (`:92`) | v22.23.3 on this machine |
| 06 itself | Untracked (`:51`, `:276`) | Committed by the sync hook in `c23ce5a` on 2026-12-16 |

What carries over: the Windows wording in `serve.js` (06 mismatch 2, `:288`) is still there (`serve.js:23`, `:179`). Most other mismatches and gaps in 06 cite files that no longer exist at those paths (`aws-support-prep/technical.html` and others are now redirect pages). I did not check whether each of them survived into `site/`.

## 7. Loose ends and inconsistencies

**Rules that disagree**

1. **Submitting.** `AGENTS.md:19` ("Draft only. Never submit an application") and `README.md:16` ("it never submits an application") contradict `career-data/modes/_custom.md:52` and `:83` (batch approval exception) and the 31 applications the assistant submitted (section 4.3). Upstream forbids it outright (`upstream:AGENTS.md:204`), and the `_custom.md` template header says house rules may not break "never auto-submit" (`career-data/modes/_custom.md:14-17`).
2. **Apply bar.** `AGENTS.md:20` and `README.md:16` still say 4.0; the owner's files say 3.5 since 2026-12-18 (`career-data/modes/_profile.md`, Apply bar; `career-data/modes/_custom.md`, Custom Workflows).
3. **Pay and experience wording differ between the two profile files.** `career-data/modes/_brief.md` (Comp Strategy) gives an acceptable pay band with an upper bound below the ceiling signal in `career-data/modes/_profile.md` (Your Comp Targets); `_brief.md` (Soft Red Flags) penalizes "5+ years" while `_profile.md` (Flags) flags "3 or more years". Triage reads `_brief.md` and full evaluation reads `_profile.md`, so they can score the same job differently (inferred).
4. **Volume against upstream ethics.** "At least 10 good applications each weekday" (`career-data/modes/_custom.md:51`) against upstream's "a few well-matched applications ... quality over speed" (`upstream:AGENTS.md:202-206`). The owner's files win by `AGENTS.md:18`; recorded so the tension is known.
5. **Browser use.** The reports say forms were filled "in your Chrome" (`research_notes/job-search-2026-12-16/REPORT.md`, `research_notes/job-search-2026-12-17/REPORT.md`). Upstream's apply scope forbids connecting to the user's Chrome and requires its own Playwright browser (`upstream:AGENTS.md:214`). The submissions happened outside career-ops (inferred).

**Stale statements**

6. **AWS assessment.** `AGENTS.md:26` says it is open until about 2026-12-21; it was taken by 2026-12-17 ([`reports/AWS support test focus and relearning.md:3`](https://github.com/austin931114/job-search/blob/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/reports/AWS%20support%20test%20focus%20and%20relearning.md)). Knock-on effects: the Amazon limit and the blacklist still apply "while the assessment is open" (`career-data/modes/_profile.md`, `career-data/config/profile.yml`, `career-data/data/blacklist.md`); `README.md:49` and `site/roles/support.js:1` still present the support role as assessment prep; and the correction withdraws the profile advice, yet nothing under `site/` changed after 2026-12-16 (`git log -- site/`).
7. **`AGENTS.md:25`** points to the 2026-12-15 report as the place to start; reports for 2026-12-16, 17 and 18 exist. Its Bechtel item ("waiting in the pipeline, closes 2026-12-17") is out of date: Bechtel is tracker row 6, Evaluated at 3.4, processed in `career-data/data/pipeline.md:144`, and its tracker note gives a close of 2026-12-18 01:00 ET, now past, with no application recorded.
8. **`AGENTS.md:26`, weakest Leadership Principle.** No file in git supports it (section 5.1).
9. **README.** `README.md:11` lists only part of `career-data/` (no `application-drafts/`, `batch/`, `modes/_brief.md`, `data/blacklist.md`, `interview-prep/`, `voice-dna.md`); `README.md:12` points to the 2026-12-15 report; the research table (`README.md:143-160`) leaves out `06` (and the numbering skips 08 and 09); "Where the data lives" (`README.md:76-89`) leaves out `site/data/sites.js` and `site/chart.js`.
10. **Sync description.** `README.md:39` and `AGENTS.md:9` are right in outline but leave out that `push` also rebases on GitHub's new commits when it has something to send, that one flagged file blocks the whole commit, and that `--dry-run` exists (`tools/git-sync.mjs:10-11`, `:313-319`, `:339-348`). README also omits that `pull` pushes.
11. **[`research/16-one-site-design.md:308-313`](https://github.com/austin931114/job-search/blob/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/research/16-one-site-design.md)** lists the answer log and "Study next" as "Not built now"; both were built the same day (`6794438`, `392abb7`), with the endpoint `POST /api/answers`, not the `POST /save` the note sketches. Its base commit `d5415e4` (`:3`) is not in `main`'s history.
12. **[`research/06-repo-overview.md`](https://github.com/austin931114/job-search/blob/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/research/06-repo-overview.md)** describes a layout that no longer exists, and nothing marks it as superseded (section 6).
13. **`serve.js:23` and `:179`** say a busy port is "reserved by Windows", which is wrong on a Mac.

**Records that disagree with each other**

14. **Same-file contradictions in the dated reports.** `research_notes/job-search-2026-12-16/REPORT.md` says at the top that nothing was submitted, and then lists submissions. `research_notes/job-search-2026-12-18/REPORT.md` says the same, and its sections 6 and 7 list 18 submissions. That report also gives the old "about 25 miles" location rule that a change the same afternoon replaced, counts 027 OVHcloud TAM as Apply although it was skipped, and does not mention 052.
15. **Draft headers.** The drafts for 007, 008, 009, 011, 012, 013, 016, 017, 020, 022, 023 and 024 still begin "Draft only. Nothing has been submitted" (line 3 of each), while the tracker marks all 12 Applied. Only the 2026-12-18 drafts were updated.
16. **Tracker procedure.** Row 052 was added straight into `applications.md` in `26c5ab8` with no TSV (it is the only report number missing from [`career-data/batch/tracker-additions/merged/`](https://github.com/austin931114/job-search/tree/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/career-data/batch/tracker-additions/merged)), and no `data/status-log.tsv` exists, so status changes bypass `set-status.mjs`. Upstream says never to add rows by hand (`upstream:AGENTS.md:286-287`). Follow-up and funnel tools that read the status ledger will see no history (inferred).
17. **Old Consider labels.** Rows 018 and 019 keep `final_decision: "Consider"` from the 4.0 era although they clear the 3.5 bar (section 4.6, item 8).
18. **Rule changes hidden in auto-sync commits.** The form pay answer and "4+ years" rule and the location change to all of Northern Virginia with the new `portals.yml` place names were committed only as "Auto-sync: N files ...", so `git log --oneline` does not show these decisions.

**Risks and gaps**

19. **Personal files would be published automatically.** Upstream treats `documents/*`, `interview-prep/sessions/*`, `data/offers/*`, `data/contacts.tsv` and `data/Connections.csv` as private and gitignored (`upstream:DATA_CONTRACT.md:27-28`, `:61`, `:68-69`). This repository's `.gitignore` does not exclude them under `career-data/` (`git check-ignore` matched none), and the Stop hook runs `git add -A` and pushes to a public repository after every reply; its secret scan looks for keys and passwords, not personal data (`tools/git-sync.mjs:46-61`, `:300`). Today those folders hold only README and `.gitkeep` files. The first offer letter, intake document or contacts export saved there would go public at the end of that reply (inferred from the code).
20. **career-ops is not installed on this machine** (section 3.1). `AGENTS.md:17` and the daily routine assume it is; the SessionStart hook will say so.
21. **Earlier open questions** from 2026-12-15 are still open (section 4.6, items 1 to 4), including the missing Amazon row.
22. **Small leftovers.** `career-data/data/.community-asks/star` is committed although upstream says those markers are never committed (`upstream:DATA_CONTRACT.md:30`); harmless. Cover letters are stored in three places: `application-drafts/cover-letters/` (8), `output/*-cover-letter-*.txt` (4) and inside some drafts.

## How this note was produced

- **Read in full:** `AGENTS.md`, `CLAUDE.md`, `README.md`, `.claude/settings.json`, `.gitignore`, `.gitattributes`, `index.html`, `tools/git-sync.mjs`, `serve.js`, `tests/serve-test.js`, `career-data/modes/_custom.md`, `career-data/modes/_profile.md`, [`research/06-repo-overview.md`](https://github.com/austin931114/job-search/blob/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/research/06-repo-overview.md), `research_notes/job-search-2026-12-18/REPORT.md`.
- **Read in part:** `check-data.js` (header, old-track counts, writing rules, report), `career-data/config/profile.yml` (keys, targets, dealbreakers, location; not the candidate block), `career-data/modes/_brief.md`, `career-data/data/applications.md` (every row, parsed with `awk`), `career-data/data/pipeline.md` (structure and counts), `career-data/data/blacklist.md`, `scan-runs.tsv`, sample reports and drafts, the 2026-12-15, 16 and 17 reports (sections named above), [`research/16-one-site-design.md`](https://github.com/austin931114/job-search/blob/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/research/16-one-site-design.md) (schema, URLs, migration, later plans), the heads of `reports/*`, `research/02`, `07` and `17`, `site/roles/*.js` (loaded in Node), and a sample of `research_notes/` topic folders.
- **Upstream career-ops** at tag `career-ops-v1.41.0`, fetched read-only with `gh api` into a scratch folder outside the repository: `README.md`, `AGENTS.md`, `DATA_CONTRACT.md`, `path-resolver.mjs`, `modes/_shared.md`, `modes/apply.md`, `modes/triage.md` (head), `docs/SETUP.md`, `templates/states.yml`.
- **Commands run:** read-only `git` (`log`, `show`, `status`, `ls-files`, `check-ignore`, `cat-file`), `ls`, `grep`, `awk`, `wc`, `du`, `node --version`, Node one-liners that load `site/roles/*.js` in memory, and `node check-data.js` after reading it to confirm it only reads files.
- **Not run:** `tools/git-sync.mjs`, `tests/serve-test.js` (writes a temporary file and starts a server), `serve.js`, any career-ops command, any fetch from a job site. No file in the repository was changed except this one; the sync hook commits and pushes it.

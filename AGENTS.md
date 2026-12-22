# Notes for AI assistants

This repository is one person's job search: the career-ops tracker and its data, search write-ups, and one practice site for interviews and online assessments in 7 roles. `README.md` has the folder map and the setup steps for a new computer.

The repository is public on GitHub (austin931114/job-search). The owner chose that on 2026-12-16, after being told it publishes their CV, contact details, pay targets and applications. Do not change its visibility unless they ask. Never add anything that is not theirs to publish, such as passwords, API keys, tokens or `.env` files.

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
- Daily routine (owner, 2026-12-18): scan (`/career-ops scan`, or `node scan.mjs` in `career-ops/`), search the wider sources listed in `_custom.md`, triage the new postings in `career-data/data/pipeline.md`, and evaluate them. 3.5 and up is Apply; 3.0 to 3.4 is Consider and is listed for the owner. Aim for at least 10 good applications each weekday.
- Ask the owner before recording the status of an earlier application in the tracker.

## Where things stand (2026-12-18)

- Job search: each day's work is in `research_notes/job-search-YYYY-MM-DD/REPORT.md`; read the newest first. The tracker, `career-data/data/applications.md`, is the record of each application's status. On 2026-12-18 it had 36 Applied, 14 Evaluated and 2 skipped, and 26 postings waited in `pipeline.md`.
- `research/18-job-search-setup-2026-12-18.md` maps the whole setup. Its section 4.6 lists the questions still open for the owner, and section 7 the loose ends.
- AWS Support Engineer II (Amazon job 10624392): the owner has taken the online assessment (correction dated 2026-12-17 at the top of `reports/AWS support test focus and relearning.md`). The result is not recorded here. The test went deep on the chosen profiles (AI & ML, Analytics and Big Data), with detailed Spark and Hadoop questions, and asked networking topics the practice pages leave out. Interview prep now centers on the technical interviews: Deployment first, or Web and Mobile Development. Interview details the owner has not cleared for this public repository, such as an interviewer's questions and some work stories, are kept in `private/`. Ask the owner before moving them out.
- The rule against new Amazon or AWS postings (hard limit 4 in `_profile.md`, and `career-data/data/blacklist.md`) applies "while the assessment is open". Ask the owner whether to keep it.
- Practice site: `site/`, with role `support` for the Amazon job (`site/index.html?role=support`; `node serve.js` serves it on port 8080 for an iPad). It covers 7 roles from one shared base; `README.md` describes it, and the research is in `research/` and `reports/`. On 2026-12-21 the support role gained three topics (Spark; Hadoop, YARN, Hive and HBase; Networking in depth) with an importance tag on each item. On 2026-12-22 it gained seven Deployment topics, placed first, for the technical interviews; `research/19-deployment-interview-guide-2026-12-22.md` explains how their facts were checked. In the owner's practice runs the weakest Leadership Principle was Have Backbone; Disagree and Commit, so start interview prep there. (The answer log behind that, `private/answers.jsonl`, stays on the computer that recorded it.)
- Interview guides: `site/interview.html`, with `?guide=linux` (its evidence is in `research/26-linux-interview-coverage-2026-12-22.md`), `?guide=web` (web and mobile apps on AWS, added 2026-12-22) and `?guide=network` (networking, added 2026-12-22; its evidence is in `research/25-support-interviews-networking-2026-12-22.md`). The networking guide also has a longer version with the owner's own answers in `private/networking-guide/`, under the same rule as the web one below: change its text files there, run its `tools/build.py`, and keep its personal parts out of tracked files. `?guide=incident` (incidents, reviews and customer advice, added 2026-12-22) is shared by every support area, so link to it instead of writing that part again. It is built together with the web guide; the evidence for both is in `research/27-web-mobile-interview-coverage-2026-12-22.md`. `?guide=support` (the rounds, questions about you, and the customer on the line, added 2026-12-22) is shared by every support area too; its evidence is in `research/29-support-interview-experiences-2026-12-22.md`. The version with the owner's own answers is in `private/support-engineer-guide/`, under the same rule as the networking one. The web guide has a longer version with the owner's own answers in `private/web-mobile-guide/`, only on the computer that made it. That one is private on purpose, so do not copy its personal parts into a tracked file.

## Writing for the owner

- Plain English. No em dashes.
- Study material: tag each item More important, Less important or Can skip, instead of writing day plans. Explain terms, and skip memorized trivia such as port lists unless it settles a diagnosis. The owner studies on an iPad as well as a computer.

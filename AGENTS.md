# Notes for AI assistants

This repository is one person's job search: the career-ops tracker and its data, search write-ups, and practice material for an AWS support assessment. `README.md` has the folder map and the setup steps for a new computer.

The repository is public on GitHub (austin931114/job-search). The owner chose that on 2026-12-16, after being told it publishes their CV, contact details, pay targets and applications. Do not change its visibility unless they ask. Never add anything that is not theirs to publish, such as passwords, API keys, tokens or `.env` files.

## Keeping GitHub current

In Claude Code, `.claude/settings.json` runs `tools/git-sync.mjs`. When a session starts, it commits anything left over, pulls, and pushes. After each reply, it commits every change and pushes it. Other assistants should run `node tools/git-sync.mjs push` after changing files.

- Commit straight to `main`, as the GitHub noreply identity: `git -c user.name=austin931114 -c user.email=77635726+austin931114@users.noreply.github.com commit ...`. Pass the same `-c` options to `git rebase`. Do not change git config.
- Never force-push. If the sync reports a clash, rebase onto `origin/main`, resolve the conflicts, push, and tell the owner what you merged.
- Work in this folder, not in a git worktree. `career-ops/` is not in git, so a worktree has no copy of it.

## career-ops

- The program lives in `career-ops/`, outside git; each computer installs its own copy. Its data lives in `career-data/`, which `career-ops/.career-ops-data` points to. Run its commands from `career-ops/`, and follow `career-ops/AGENTS.md` on how the tool works.
- The owner's limits and house rules are in `career-data/modes/_profile.md`, `career-data/modes/_custom.md` and `career-data/config/profile.yml`. Where the tool's docs and these files disagree about the owner's limits, these files win.
- Draft only. Never submit an application, send an email or message, type a password, or create an account.
- Daily routine: scan (`/career-ops scan`, or `node scan.mjs` in `career-ops/`), triage the new postings in `career-data/data/pipeline.md`, then run full evaluations for up to 10 a day that score 4.0 or higher.
- Ask the owner before recording the status of an earlier application in the tracker.

## Where things stand (2026-12-16)

- Job search: read `research_notes/job-search-2026-12-15/REPORT.md`, then `NEW-SOURCES.md`. Section 6 of REPORT.md lists the questions still open for the owner. Bechtel Supply Chain Specialist 302202, waiting in the pipeline, closes 2026-12-17.
- AWS Support Engineer II (Amazon job 10624392): the online assessment is open until about 2026-12-21, with the profiles AI & ML, Analytics and Big Data. Practice pages are in `site/`, role `support` (`site/index.html?role=support`; `node serve.js` serves them on port 8080 for an iPad). The site covers 7 roles from one shared base; `README.md` describes it; the research is in `research/` and `reports/`. In practice runs the weakest Leadership Principle was Have Backbone; Disagree and Commit, so start interview prep there.

## Writing for the owner

- Plain English. No em dashes.
- Study material: tag each item More important, Less important or Can skip, instead of writing day plans. Explain terms, and skip memorized trivia such as port lists unless it settles a diagnosis. The owner studies on an iPad as well as a computer.

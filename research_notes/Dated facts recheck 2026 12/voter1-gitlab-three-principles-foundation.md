# Voter 1: GitLab's three operating principles and their foundation (fact 4)

Checked 2026-12-16. Web search was unavailable (the shared search budget was used up), so this rests on direct fetches of GitLab's own pages and the GitLab API for its handbook repository.

## Claim checked

"GitLab has exactly three operating principles: Speed with Quality, Ownership Mindset and Customer Outcomes. All three rest on a foundation called Culture of Excellence."

Cited source: MR !20038, https://gitlab.com/gitlab-com/content-sites/handbook/-/merge_requests/20038

Verdict: correct and current. Not refuted.

## Evidence

- MR !20038 ("Add new operating principles page", merged 2026-06-10T15:11Z, squash commit 7c0a88b0) adds one file. Its front-matter description is the supporting quote word for word. The same file says "These three principles are built on a foundation of **Culture of Excellence**, which we expect every team member to uphold." and, under the Culture of Excellence heading, "All three principles are built on a culture of excellence". So the cited source backs both sentences of the claim, not only the first.
- Current source on `main` (branch head 98290013, committed 2026-12-16): https://gitlab.com/gitlab-com/content-sites/handbook/-/raw/main/content/handbook/company/operating-principles/_index.md . Same description, same foundation sentence, and a table with exactly three rows (Speed with Quality, Ownership Mindset, Customer Outcomes). It adds: "Culture of Excellence has no emoji: it is the baseline we expect from everyone, not something we tag."
- File history (GitLab API, commits on that path): 7c0a88b0 (2026-06-10, page added), a7a90140 (2026-10-21, emoji added), 767fadd1 (2026-11-02, Ownership Mindset link added). Nothing later, so the claim is not outdated.
- Live page https://handbook.gitlab.com/handbook/company/operating-principles/ (HTTP 200): meta description and lead match; H2 headings are Speed with Quality, Ownership Mindset, Customer Outcomes, Culture of Excellence, Acknowledging CREDIT. No "four" or "fourth principle" anywhere.
- GitLab careers page https://about.gitlab.com/jobs/ has an "Our Operating Principles" block with the same two sentences (three principles, built on a foundation of Culture of Excellence).
- CEO Bill Staples, "GitLab Act 2", https://about.gitlab.com/blog/gitlab-act-2/ (2026-05-11): "Our three new operating principles are:" and the principles are "built on a culture of excellence". His letter also lists "Culture of excellence" as one of the Act 2 core beliefs. That gives it a second role, but it is still not a fourth operating principle.
- Handbook pages changed in November 2026 (MR !21954, merged 2026-11-09) call Culture of Excellence "the foundation of our Operating Principles".

## Small caveats (they do not overturn the claim)

- Some teams have their own "operating principles". For example, an internal R&D "Act 2 operating principles" page, and the old AI Engineering operating principles page, which was deleted in June 2026 (MR !20027). The company-wide set is the three above.
- The discretionary bonus page (total-rewards/incentives.md) still describes bonuses in terms of the CREDIT values. Two open MRs (!21650, !22069) would change that. This affects how complete the switch from CREDIT is, not how many principles there are.

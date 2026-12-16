# Voter 2: GitLab three operating principles (fact 4)

Checked 2026-12-16 against primary sources. Web search budget was used up, so this rests on GitLab's own pages and its handbook repository.

## Claim checked

The handbook now lists exactly three operating principles: Speed with Quality, Ownership Mindset and Customer Outcomes.

Verdict on that claim: correct (not refuted).

## Evidence

- Live page https://handbook.gitlab.com/handbook/company/operating-principles/ : the meta description matches the claimed quote word for word. The headings are, in order: Operating Principles (H1), then Speed with Quality, Ownership Mindset, Customer Outcomes, Culture of Excellence, Acknowledging CREDIT (H2). The body calls Culture of Excellence the foundation the three principles rest on, not a fourth principle. Footer: "Last modified November 2, 2026" (commit 767fadd1, which added the Ownership Mindset child page).
- Repository source (main): https://gitlab.com/gitlab-com/content-sites/handbook/-/raw/main/content/handbook/company/operating-principles/_index.md has status: active and the same three principles.
- The old values page https://handbook.gitlab.com/handbook/values/ now returns HTTP 301 to the operating principles page.

## Problem with the date in fact 4 ("November 2026")

The three principles did not arrive in November 2026. The record shows:

| Date | What happened | Source |
|---|---|---|
| 2026-05-11 | CEO Bill Staples announces in the "GitLab Act 2" blog post that CREDIT is being retired as the values framework and names the three new operating principles | https://about.gitlab.com/blog/gitlab-act-2/ (datePublished 2026-05-11) |
| 2026-06-10 | Operating Principles handbook page added, already with the three principles and the "Acknowledging CREDIT" section | MR !20038, https://gitlab.com/gitlab-com/content-sites/handbook/-/merge_requests/20038 |
| 2026-10-21 | Official emoji added to the page | MR !21649 |
| 2026-10-30 | The Values (CREDIT) page deleted; /handbook/values/ redirected to the operating principles page | MR !21784, https://gitlab.com/gitlab-com/content-sites/handbook/-/merge_requests/21784 |
| 2026-11-02 | Ownership Mindset child page added; this is the "Last modified" date shown on the live page | MR !21840 |

The "November 2026" date most likely comes from the page footer "Last modified November 2, 2026", which records a later edit, not the change of values.

Suggested wording for the site: GitLab announced in May 2026 that it was retiring its CREDIT values in favor of three operating principles (Speed with Quality, Ownership Mindset, Customer Outcomes); the handbook page went up in June 2026, and the old Values page was removed on 2026-10-30.

The "late 2026" wording in the solutions role is also off, for the same reason. Fact 4's "three operating principles" part is right; its date is wrong.

# Voter 1: GitLab commit 7c0a88b0 and the "November 2026" date

Checked 2026-12-16 against the GitLab repository API and the commit page.

## Claim checked

"GitLab's handbook gained a new 'Operating Principles' page (content/handbook/company/operating-principles.md, +85 lines) in commit 7c0a88b0, authored 2026-06-10, not November 2026; front matter last_updated is 2026-05-15. Any claim that the change happened in November 2026 is contradicted on timing by this commit."

## Verdict: supported (not refuted)

- GitLab API, https://gitlab.com/api/v4/projects/gitlab-com%2Fcontent-sites%2Fhandbook/repository/commits/7c0a88b0 : id 7c0a88b0a2d507f04620d3dea7dee1da53db3854, title "Add new operating principles page", author Matt Pensworth, authored 2026-06-10T08:10:58-07:00, stats 85 additions, 0 deletions.
- The diff adds one new file, `content/handbook/company/operating-principles.md` (later moved to `operating-principles/_index.md`). Front matter includes `last_updated: "2026-05-15"` and a description naming the three principles: Speed with Quality, Ownership Mindset, Customer Outcomes.
- Other primary records agree the change predates November: CEO blog "GitLab Act 2" (2026-05-11) announced retiring CREDIT; MR !21784 deleted the CREDIT Values page on 2026-10-30. The only November event is MR !21840 (2026-11-02, Ownership Mindset sub-page), which set the "Last modified November 2, 2026" footer.

## Caveat

The commit alone shows when the new page appeared, not when the CREDIT page was removed. That removal was 2026-10-30, which is still not November, so "November 2026" is wrong either way.

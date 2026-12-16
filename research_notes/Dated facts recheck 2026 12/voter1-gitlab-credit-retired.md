# Voter 1: GitLab retired CREDIT (fact 4)

Checked 2026-12-16 against GitLab's own pages and the handbook's source repository (gitlab.com/gitlab-com/content-sites/handbook).

## Claim checked

"GitLab has retired the CREDIT values in favor of the operating principles. The old /handbook/values/ URL now serves the Operating Principles page."

Verdict: correct (not refuted).

## Evidence

- GitLab blog "GitLab Act 2", https://about.gitlab.com/blog/gitlab-act-2/, published 2026-05-11 (page metadata): "We will be retiring CREDIT as our values framework." It then names the three new operating principles: Speed with Quality, Ownership Mindset, Customer Outcomes.
- Handbook page https://handbook.gitlab.com/handbook/company/operating-principles/ has a section "Acknowledging CREDIT": "We aren't retiring CREDIT because those values were wrong." Footer: "Last modified November 2, 2026".
- https://handbook.gitlab.com/handbook/values/ returns HTTP 301 to /handbook/company/operating-principles/ (checked 2026-12-16, 17:40 GMT).
- The redirect rule is in `layouts/index.redirects`. It was added by MR !21784, "Delete Values page and all it's dependent references", merged 2026-10-30 18:17 UTC. Its comment: "Deleted GitLab Values handbook page, superseded by Operating Principles - remove 2027-01-28". So the old URL is due to stop redirecting on 2027-01-28.
- about.gitlab.com/jobs/ now shows "Our Operating Principles" and does not mention CREDIT.

## Date caution for fact 4 ("in November 2026")

The primary sources do not support November 2026:

| Date | Event | Source |
|---|---|---|
| 2026-05-11 | Blog announces retiring CREDIT and the three principles | GitLab Act 2 blog post |
| 2026-06-10 | Operating Principles handbook page added, with "Acknowledging CREDIT" | MR !20038, commit 7c0a88b0 |
| 2026-10-30 | CREDIT Values handbook page deleted, old URL redirected | MR !21784, commit 2666725a |
| 2026-11-02 | Ownership Mindset guidance added (the "Last modified" date) | MR !21840, commit 767fadd1 |

Safer wording: GitLab announced in May 2026 that it was retiring CREDIT for three operating principles, and removed the CREDIT values page from its handbook on 2026-10-30. The site's "November 2026" and "late 2026" wording looks like it came from the page footer date.

Limit: the web search budget was used up, so no news coverage was checked. The blog post and repository history are primary records.

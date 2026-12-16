# Voter 1: GitLab /handbook/values/ redirect and three operating principles

Checked 2026-12-16 with curl against the live handbook.

## Claim checked

GitLab's handbook replaced CREDIT with three operating principles (Speed with Quality, Ownership Mindset, Customer Outcomes), and /handbook/values/ now redirects (HTTP 301) to /handbook/company/operating-principles/.

## Verdict: supported (not refuted)

- `curl -I https://handbook.gitlab.com/handbook/values/` returns `HTTP/2 301` with `location: https://handbook.gitlab.com/handbook/company/operating-principles/`, which returns `HTTP/2 200`.
- Page title: "Operating Principles | The GitLab Handbook". Opening text names the three principles and says they "define how we work in the AI era", built on a foundation called Culture of Excellence.
- Section "Acknowledging CREDIT" lists the old six values and says "We aren't retiring CREDIT because those values were wrong", so the page itself says CREDIT is retired.
- Footer: "Last modified November 2, 2026" (Ownership Mindset guidance edit, commit 767fadd1).

## Caveat on timing

The claim states no date. The November 2, 2026 footer is a later edit, not the switch date. See voter1-gitlab-commit-7c0a88b0-timing.md: the new page was added 2026-06-10 and the CREDIT page was removed 2026-10-30. So "replaced in November 2026" would be wrong on timing, but this claim does not say that.

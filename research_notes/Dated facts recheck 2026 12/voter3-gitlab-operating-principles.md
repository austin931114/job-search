# Voter 3: GitLab operating principles (fact 4, "three operating principles" part)

Checked 2026-12-16. Web search budget was used up, so this check rests on direct fetches of the primary source and its public git repository.

## Claim checked

The handbook now lists exactly three operating principles: Speed with Quality, Ownership Mindset and Customer Outcomes.

## Verdict: supported (not refuted)

- https://handbook.gitlab.com/handbook/company/operating-principles/ (HTTP 200). The page lead and meta description both name "three operating principles" followed by the three names. The quote in the claim matches word for word.
- The page's emoji table has exactly three rows: Speed with Quality, Ownership Mindset, Customer Outcomes.
- "Culture of Excellence" is not a fourth principle. The page calls it the foundation and says it has no emoji because it is "the baseline we expect from everyone".
- The page footer says it was last modified November 2, 2026 (commit 767fadd1, which added the Ownership Mindset sub-page).
- https://handbook.gitlab.com/handbook/values/ now returns HTTP 301 to the operating principles page.
- The CREDIT Values page was deleted on 2026-10-30, in commit 2666725a ("Delete Values page and all it's dependent references").

## Caveat for the date part of fact 4 (not the claim under review)

From the GitLab API, the commit history of the page (gitlab-com/content-sites/handbook) shows:

- 2026-06-10, commit 7c0a88b0, "Add new operating principles page". This first version already had the same three principles, the Culture of Excellence section and the "Acknowledging CREDIT" section. Its front matter set `last_updated: "2026-05-15"`, `status: active` and `public: true`.
- 2026-10-21, commit a7a90140: the emoji table was added.
- 2026-10-30, commit 2666725a: the CREDIT Values page was deleted (from the values page's own history).
- 2026-11-02, commit 767fadd1: the Ownership Mindset sub-page was added.

So the principles were published in June 2026, and the CREDIT page was removed on October 30, 2026. Nothing in the repository supports "replaced in November 2026". A safer wording: "published the three principles in June 2026 and removed the CREDIT Values page on October 30, 2026".

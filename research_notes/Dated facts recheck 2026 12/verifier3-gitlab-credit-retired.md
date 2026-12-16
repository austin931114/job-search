# Verifier 3: GitLab retired CREDIT (fact 4, "replaced CREDIT" part)

Checked 2026-12-16 by direct fetches of GitLab's own pages and its public handbook repository. Web search was not available (the shared search budget was used up), so no news coverage was checked. For a company's own values, GitLab's handbook and CEO letter are the primary sources anyway.

## Claim checked

GitLab has retired the CREDIT values in favor of the operating principles, and the old /handbook/values/ URL now leads to the Operating Principles page.

## Verdict: supported (not refuted)

- https://handbook.gitlab.com/handbook/company/operating-principles/ returned HTTP 200. Its "Acknowledging CREDIT" section contains the quote word for word: "We aren't retiring CREDIT because those values were wrong." The next sentences say GitLab is choosing a different focus and that the CREDIT values "live in the principles above".
- The same section spells CREDIT out as Collaboration, Results, Efficiency, Diversity & Inclusion, Iteration, Transparency. That matches the claim's list. (Older handbook versions used "Results for Customers" and "Diversity, Inclusion & Belonging"; the claim follows the current page.)
- https://handbook.gitlab.com/handbook/values/ returned HTTP 301 with `location: https://handbook.gitlab.com/handbook/company/operating-principles/` (response dated Wed, 16 Dec 2026 17:41 GMT). Strictly, the old URL redirects rather than serving the page itself; the effect for a reader is the same.
- Repository: `content/handbook/values/_index.md` returns 404 on `main`. Commit 2666725a (2026-10-30, "Delete Values page and all it's dependent references") deleted it.
- The page source front matter has `status: active` and `public: true`.
- Second primary source: CEO letter "GitLab Act 2", https://about.gitlab.com/blog/gitlab-act-2/, datePublished 2026-05-11: "We will be retiring CREDIT as our values framework." It then names Speed with Quality, Ownership Mindset and Customer Outcomes as the three new operating principles.
- The public careers page https://about.gitlab.com/jobs/ now shows an "Our Operating Principles" card with the same three principles, and the culture handbook page refers to "GitLab Operating Principles". No current GitLab page found presents CREDIT as the live values.

## Limits of this check

- The claim only confirms that CREDIT was replaced. It does not confirm the "November 2026" date in fact 4. The page history shows: first published 2026-06-10 (commit 7c0a88b0), emoji added 2026-10-21 (a7a90140), CREDIT page deleted 2026-10-30 (2666725a), Ownership Mindset sub-page added 2026-11-02 (767fadd1). The change was announced on 2026-05-11, so "November 2026" is not the date of the replacement.
- Nuance worth keeping on the site: GitLab says the CREDIT values were not wrong and still live on inside the new principles. "CREDIT kept as heritage" fits that.

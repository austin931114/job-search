# Voter 2: GitLab's new page retires CREDIT (fact 4)

Checked 2026-12-16 by fetching GitLab's own pages and the GitLab API for its handbook repository (gitlab-com/content-sites/handbook). Web search was not available (the shared search budget was used up), so no news coverage was checked. For a company's own values, its handbook and CEO letter are the primary sources.

## Claim checked

"The new page explicitly retires the CREDIT values (Collaboration, Results, Efficiency, Diversity & Inclusion, Iteration, Transparency) in favor of the operating principles. It says the values CREDIT represented live on inside the principles."

Source given: MR !20038. Quote given: "We aren't retiring CREDIT because those values were wrong."

## Verdict: supported (not refuted)

- MR !20038, "Add new operating principles page", by Matt Pensworth. The API shows state `merged`, created 2026-06-09, merged 2026-06-10 15:11 UTC (squash commit 7c0a88b0). It adds one new file, `content/handbook/company/operating-principles.md`.
- That file's "Acknowledging CREDIT" section lists CREDIT as Collaboration, Results, Efficiency, Diversity & Inclusion, Iteration, Transparency, in that order. The claim's list matches it. It says CREDIT "was the right framework for the era that put GitLab on the map" (past tense).
- The same section has the quote word for word, followed by: "We are choosing to focus on something different for an era that demands a different operating posture. The values CREDIT represented remain part of who we are. They live in the principles above and still show up in various ways at GitLab." That supports "live on inside the principles".
- Still live on 2026-12-16: the page https://handbook.gitlab.com/handbook/company/operating-principles/ returned HTTP 200 with the same section. The footer reads "Last modified November 2, 2026". The source on `main` (head 98290013, 2026-12-16) has the same text. The only later commits to the page are a7a90140 (2026-10-21, emoji) and 767fadd1 (2026-11-02, Ownership Mindset sub-page). Neither changed the CREDIT section.
- https://handbook.gitlab.com/handbook/values/ returned HTTP 301 to the operating principles page (2026-12-16 17:45 GMT).

## How far "explicitly" holds

The page itself never says "we are retiring CREDIT" as a plain statement. It assumes the retirement ("We aren't retiring CREDIT because...") and talks about CREDIT in the past tense. So "explicitly retires" stretches the page's wording a little, but the meaning is not in doubt. Two other GitLab primary sources say it outright:

- CEO blog post "GitLab Act 2", https://about.gitlab.com/blog/gitlab-act-2/, datePublished 2026-05-11: "We will be retiring CREDIT as our values framework." It then lists the three new operating principles.
- MR !21784, "Delete Values page and all it's dependent references", merged 2026-10-30 18:17 UTC. Its description: "Deprecating the Values page in the Handbook as we shift all focus to new Operating Principles". `content/handbook/values/_index.md` now returns 404 on `main`.

## Small naming point

The old Values page (last version at commit 4469685d) named two of the values "Results for Customers" and "Diversity, Inclusion & Belonging". The new page uses shorter names, "Results" and "Diversity & Inclusion". The claim quotes the new page correctly. If the site lists the old names, both forms are defensible.

## Date caution for fact 4 (not part of this claim)

None of this supports "November 2026" as the date of the change. The record shows: announced 2026-05-11 (blog), Operating Principles page published 2026-06-10 (MR !20038), old Values page deleted 2026-10-30 (MR !21784), last edit 2026-11-02. "November 2026" matches only the "Last modified" footer.

# Voter 3: what GitLab's new Operating Principles page says about CREDIT (fact 4)

Checked 2026-12-16 against primary sources only: the GitLab API record of the merge request, the live handbook page, the handbook source on `main`, and the CEO blog post. Web search was not available (the shared search budget was used up), so no news coverage was checked.

## Claim checked

"The new page explicitly retires the CREDIT values (Collaboration, Results, Efficiency, Diversity & Inclusion, Iteration, Transparency) in favor of the operating principles. It says the values CREDIT represented live on inside the principles."

Source given: MR !20038. Quote given: "We aren't retiring CREDIT because those values were wrong."

## Verdict: supported (not refuted)

- MR !20038, "Add new operating principles page", by mattpensworth, state merged, merged 2026-06-10 15:11 UTC (squash commit 7c0a88b0). Its diff creates one new file, `content/handbook/company/operating-principles.md`, with a section headed "Acknowledging CREDIT".
- That section lists CREDIT as "Collaboration, Results, Efficiency, Diversity & Inclusion, Iteration, Transparency" and says it "was the right framework for the era that put GitLab on the map". The list in the claim matches word for word.
- The quote is in the diff word for word. The next sentences: "We are choosing to focus on something different for an era that demands a different operating posture. The values CREDIT represented remain part of who we are. They live in the principles above and still show up in various ways at GitLab." So "live on inside the principles" is a fair paraphrase.
- Still current: the live page https://handbook.gitlab.com/handbook/company/operating-principles/ (HTTP 200, 2026-12-16 17:45 GMT) and the source on `main` (now `content/handbook/company/operating-principles/_index.md`) carry the same section. A script comparison found the section text identical to the MR !20038 version. Only three commits ever touched the file: 7c0a88b0 (2026-06-10), a7a90140 (2026-10-21, emoji), 767fadd1 (2026-11-02, Ownership Mindset guidance).
- https://handbook.gitlab.com/handbook/values/ returns HTTP 301 to the Operating Principles page. MR !21784, "Delete Values page and all it's dependent references", was merged 2026-10-30 18:17 UTC.
- A second primary source states the retirement outright. The CEO blog post "GitLab Act 2", https://about.gitlab.com/blog/gitlab-act-2/ (datePublished 2026-05-11), says: "We will be retiring CREDIT as our values framework." It names "Speed with Quality, Ownership Mindset, and Customer Outcomes" as "our new operating principles".

## Small points worth keeping

- On the handbook page itself, the retirement is stated through the sentence "We aren't retiring CREDIT because those values were wrong", plus past tense ("was the right framework"). The plain statement "We will be retiring CREDIT" is in the blog post, not on the page. The meaning is the same.
- The page's spelling of CREDIT ("Results", "Diversity & Inclusion") is shorter than the old Values page's names ("Results for Customers", "Diversity, Inclusion & Belonging").
- The switch is not finished everywhere in the handbook. Open MRs on 2026-12-16 include !22069 "Discretionary bonuses: refer to Operating Principles instead of CREDIT (terminology only)" and draft !21650 "Base discretionary bonuses on the Operating Principles". So some policy pages still use CREDIT wording.
- Dates (they matter for fact 4's "November 2026", not for this claim): announced 2026-05-11, page published 2026-06-10, CREDIT Values page deleted 2026-10-30. None of these is in November 2026. The page footer's "Last modified November 2, 2026" is a later edit.

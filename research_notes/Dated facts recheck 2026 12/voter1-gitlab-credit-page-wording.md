# Voter 1: what GitLab's Operating Principles page says about CREDIT (fact 4)

Checked 2026-12-16 against GitLab's handbook repository and live pages. Web search was not available (the shared search budget was used up), so no news coverage was checked. GitLab's own handbook is the primary source for its values.

## Claim checked

"The new page explicitly retires the CREDIT values (Collaboration, Results, Efficiency, Diversity & Inclusion, Iteration, Transparency) in favor of the operating principles. It says the values CREDIT represented live on inside the principles."

Source given: MR !20038, https://gitlab.com/gitlab-com/content-sites/handbook/-/merge_requests/20038

Verdict: correct (not refuted).

## Evidence

- MR !20038 "Add new operating principles page" (GitLab API): merged 2026-06-10 15:11 UTC, squash commit 7c0a88b0. It adds `content/handbook/company/operating-principles.md` with a section headed "Acknowledging CREDIT".
- That section spells CREDIT out as Collaboration, Results, Efficiency, Diversity & Inclusion, Iteration, Transparency. This is the same list as the claim, word for word.
- It contains the quote: "We aren't retiring CREDIT because those values were wrong." The next sentence says GitLab is "choosing to focus on something different". So the page states that CREDIT is being retired; it only denies that the values were wrong.
- It ends: "The values CREDIT represented remain part of who we are. They live in the principles above and still show up in various ways at GitLab." The claim's "live on inside the principles" is a fair paraphrase.
- Still current: the same text is on `main` (`content/handbook/company/operating-principles/_index.md`) and on the live page https://handbook.gitlab.com/handbook/company/operating-principles/ (footer "Last modified November 2, 2026", commit 767fadd1). The page has had three commits (7c0a88b0 on 2026-06-10, a7a90140 on 2026-10-21 for emoji, 767fadd1 on 2026-11-02 for the Ownership Mindset sub-page). None changed the CREDIT section.
- No open MR touches that section. Searched open MRs for "operating principles" and "CREDIT" in titles: !22069 and draft !21650 both change only `total-rewards/incentives.md`.
- Corroboration:
  - The CEO letter "GitLab Act 2" (https://about.gitlab.com/blog/gitlab-act-2/, published 2026-05-11) says: "We will be retiring CREDIT as our values framework."
  - https://handbook.gitlab.com/handbook/values/ returns HTTP 301 to the Operating Principles page (checked 2026-12-16 17:45 GMT).

## Nuances for the site

- The page dates from June 2026, not November 2026. This voter's claim does not depend on the date.
- The changeover is not finished everywhere in the handbook. As of 2026-12-16, the Discretionary Bonuses section still uses CREDIT terms. Open MR !22069 (terminology only) and draft MR !21650 would move it to the Operating Principles. The description of !21650 says: "We've retired CREDIT in favour of the Operating Principles".

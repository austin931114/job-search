# Voter 1: GitLab's three operating principles (fact 4)

Checked 2026-12-16 against primary sources only. Web search was unavailable (shared search budget used up), so everything below comes from fetching GitLab's own pages and its handbook source repository.

## Claim checked

"GitLab's official handbook now lists exactly three operating principles: Speed with Quality, Ownership Mindset and Customer Outcomes."

Verdict: correct and current. Not refuted.

## Evidence

- Live page https://handbook.gitlab.com/handbook/company/operating-principles/ returned HTTP 200 on 2026-12-16. The lead sentence and the meta description both match the supporting quote word for word.
- The page's table has exactly three rows: Speed with Quality, Ownership Mindset, Customer Outcomes. Culture of Excellence is described as the foundation and baseline under the three, not as a fourth principle, and it gets no emoji.
- The page also has a section called "Acknowledging CREDIT", which says CREDIT is being retired and its values live on in the new principles.
- The source file on the `main` branch of gitlab.com/gitlab-com/content-sites/handbook lists the same three rows. The last edits to the page were on 2026-11-02 (MR 21840, Ownership Mindset guidance). The branch head on 2026-12-16 had no later change to the page.
- The old values URL https://handbook.gitlab.com/handbook/values/ now gives a 301 redirect to the operating principles page.

## Timeline (affects the "November 2026" date in fact 4, not this claim)

| Date | Event | Source |
|---|---|---|
| 2026-05-11 | CEO blog post "GitLab Act 2" says GitLab will retire CREDIT and names the three new operating principles | https://about.gitlab.com/blog/gitlab-act-2/ (datePublished 2026-05-11) |
| 2026-06-10 | Operating Principles handbook page first published, already with the three principles and the "Acknowledging CREDIT" section | MR 20038, merged 2026-06-10T15:11Z |
| 2026-10-21 | Emoji added to the page | MR 21649 |
| 2026-10-30 | Values (CREDIT) handbook page deleted; its URL redirected to Operating Principles | MR 21784, merged 2026-10-30T18:17Z |
| 2026-11-02 | Ownership Mindset sub-page added. The page footer reads "Last modified November 2, 2026", which may be where "November 2026" came from | MR 21840 |

## What this means for the site

- "Three operating principles: Speed with Quality, Ownership Mindset, Customer Outcomes" is correct.
- "Culture of Excellence as the baseline" is correct.
- "Replaced CREDIT in November 2026" is wrong. GitLab announced the change on 2026-05-11, put the new page up on 2026-06-10, and deleted the CREDIT page on 2026-10-30. A safer wording: "announced in May 2026; the CREDIT values page was removed from the handbook in October 2026." "Late 2026" is right only for when the old page was removed, not for when the change was made.

# Voter 2: GitLab MR !21784 deleted the Values page

Checked 2026-12-16 against GitLab's own handbook repository (public API) and the live handbook.

Claim: "GitLab handbook MR !21784 deletes the Values page (/content/handbook/values/_index.md) so the company can focus on new Operating Principles. This is consistent with GitLab retiring its values page in late 2026."

Verdict: supported. Not refuted.

## What the primary sources show

- MR !21784, "Delete Values page and all it's dependent references": state merged; created 2026-10-29; merged 2026-10-30 18:17 UTC by Devin Rogozinski; author Matt Pensworth. Merge commit 8e50964b, squash commit 2666725a.
  https://gitlab.com/gitlab-com/content-sites/handbook/-/merge_requests/21784
- The MR description has the quoted sentence word for word: "Deprecating the Values page in the Handbook as we shift all focus to new Operating Principles and building a culture of excellence at GitLab."
- The MR diff deletes content/handbook/values/_index.md and adds this redirect in layouts/index.redirects: "/handbook/values/ /handbook/company/operating-principles/ 301".
- Still in effect today: content/handbook/values/_index.md returns 404 on main, and https://handbook.gitlab.com/handbook/values/ answers HTTP 301 to /handbook/company/operating-principles/.
- Later GitLab MRs !21954 and !21963 (both merged 2026-11-09) say: "The Values page was deprecated and redirected in" MR 21784.

## Caveat on dates (matters for other site sentences, not for this claim)

- 2026-05-11: the GitLab Act 2 blog post says "We will be retiring CREDIT as our values framework" and names Speed with Quality, Ownership Mindset and Customer Outcomes as the new operating principles. https://about.gitlab.com/blog/gitlab-act-2/
- 2026-06-10: MR !20038 "Add new operating principles page" merged. From then on the handbook named the three principles. An earlier MR to delete the Values page (!20051, opened 2026-06-10) was closed unmerged on 2026-10-26.
- 2026-10-30: MR !21784 deleted the Values page. This was October, not November.
- 2026-11-09: MRs !21954 and !21963 replaced CREDIT references on culture and People pages.

So "late 2026" is right for the Values page going away (30 October 2026). But dated-facts lines 569 ("Three operating principles since November 2026") and 605 ("Since late 2026 its handbook names three operating principles") are off. GitLab announced the switch in May 2026, and the handbook has named the three principles since 10 June 2026.

Web search budget was used up, so no secondary search was run. All findings come from GitLab's API, the live handbook and GitLab's blog.

# Voter 1: GitLab MR !21784 deleted the Values page (fact 4)

Checked 2026-12-16 against GitLab's own repository API and live pages. Web search was not available (the shared search budget was used up), so no news coverage was checked. For a change to GitLab's own handbook, the merge request and the repository history are the primary record.

## Claim checked

"GitLab handbook MR !21784 deletes the Values page (/content/handbook/values/_index.md) so the company can focus on new Operating Principles. This is consistent with GitLab retiring its values page in late 2026."

## Verdict: supported (not refuted)

## Evidence

- GitLab API, https://gitlab.com/api/v4/projects/gitlab-com%2Fcontent-sites%2Fhandbook/merge_requests/21784 : title "Delete Values page and all it's dependent references", state "merged", draft false, created 2026-10-29T16:28:54Z, merged 2026-10-30T18:17:29Z into `main`. Squash commit 2666725a, merge commit 8e50964b.
- The description has the supporting quote word for word: "Deprecating the Values page in the Handbook as we shift all focus to new Operating Principles and building a culture of excellence at GitLab." It also lists "`/content/handbook/values/_index.md` deleted" and points to the Act 2 blog post for the reason.
- The MR diff touches 501 files and deletes 9. One is `content/handbook/values/_index.md`: all 1,113 lines removed, starting with "title: GitLab Values" and the six CREDIT values. The other 8 are values images. It adds to `layouts/index.redirects`: "# Deleted GitLab Values handbook page, superseded by Operating Principles - remove 2027-01-28" and "/handbook/values/ /handbook/company/operating-principles/ 301". `data/toc.yaml` swaps the "Values" link for "Operating Principles".
- It went live the same day. Merge commit 8e50964b is on `main` (the merge base of `main` and that commit is the commit itself). Main pipeline 3009810422 succeeded, and its `pages` deploy job finished at 2026-10-30T18:24:21Z.
- It has not been undone. `content/handbook/values/_index.md` returns 404 on `main`, and the folder `content/handbook/values` no longer exists. The only commit on `main` that touched the file since 2026-09-01 is the deletion, 2666725a.
- Live check, 2026-12-16 17:45 GMT: https://handbook.gitlab.com/handbook/values/ returns HTTP 301 to https://handbook.gitlab.com/handbook/company/operating-principles/ . That page returns HTTP 200, has the "Acknowledging CREDIT" section ("We aren't retiring CREDIT because those values were wrong."), and its footer reads "Last modified November 2, 2026".

## Limits and context

- "Late 2026" fits the removal of the page (2026-10-30). It does not fit the change of values itself. GitLab's CEO letter "GitLab Act 2" (https://about.gitlab.com/blog/gitlab-act-2/ , datePublished 2026-05-11) already said "We will be retiring CREDIT as our values framework" and named the three operating principles, and the Operating Principles page went up on 2026-06-10 (MR !20038). So the claim is right as worded ("retiring its values page"), but it does not back the site's "replaced its CREDIT values with three operating principles in November 2026".
- The redirect comment schedules the /handbook/values/ redirect for removal on 2027-01-28. After that the old URL may stop forwarding.
- The MR's comments need a sign-in (the API returned 401), so they were not read.

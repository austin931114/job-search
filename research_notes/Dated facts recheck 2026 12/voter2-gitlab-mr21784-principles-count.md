# Voter 2: what GitLab MR !21784 says about the operating principles (fact 4)

Checked 2026-12-16. Web search was not available (the shared search budget was used up), so this rests on GitLab's own API, the MR's public discussion data, and the GitLab blog.

## Claim checked

"The MR does not say how many operating principles there are and does not name them. For the claim of 'three operating principles', it points readers to GitLab's Act 2 blog post (https://about.gitlab.com/blog/gitlab-act-2/), which has to be checked separately."

Source: https://gitlab.com/gitlab-com/content-sites/handbook/-/merge_requests/21784

Verdict: supported (not refuted).

## Evidence

MR metadata (API: https://gitlab.com/api/v4/projects/gitlab-com%2Fcontent-sites%2Fhandbook/merge_requests/21784):

- Title "Delete Values page and all it's dependent references", state merged, created 2026-10-29T16:28Z, merged 2026-10-30T18:17Z by drogozinski, squash commit 2666725a, 501 changed files. Description last touched 2026-11-18 (checklist boxes ticked).

Description:

- The "Why" section reads: "Deprecating the Values page in the Handbook as we shift all focus to new Operating Principles and building a culture of excellence at GitLab. Further details on why we are making this change can be found in the Act 2 Update we shared publicly through the GitLab blog:" and then gives https://about.gitlab.com/blog/gitlab-act-2/ . The supporting quote matches word for word.
- No number of principles and none of the names (Speed with Quality, Ownership Mindset, Customer Outcomes) appear anywhere in the description.

Diff (all 501 files, 6 API pages, none truncated):

- Added or removed lines never contain "Speed with Quality", "Ownership Mindset", "Customer Outcomes", "Culture of Excellence", "three operating" or "3 operating".
- The only new uses of "Operating Principles" are the table of contents entry (`- name: Operating Principles`, pointing to /handbook/company/operating-principles/) and the redirect comment "Deleted GitLab Values handbook page, superseded by Operating Principles - remove 2027-01-28". Other "operating principle" lines are old CREDIT-era wording with links removed.
- One small nuance: in `content/handbook/engineering/devops/plan/work-items.md` an unchanged context line shown in the diff links to "ownership mindset" and "customer outcomes" on the operating principles page. That is existing handbook text, not something the MR adds, and it still gives no count.

Discussion (41 notes, read through the public discussions.json endpoint with cursor paging) and commit messages (0c9ef67c, 7c2ed3f8, 76bc3e7e, squash 2666725a):

- No note or commit message gives a count or names the principles. The one note that mentions them is a GitLab Duo review comment suggesting the text name "the Operating Principles page instead".

The pointer target:

- https://about.gitlab.com/blog/gitlab-act-2/ returns HTTP 200, datePublished 2026-05-11. It says "Our three new operating principles are:" followed by Speed with Quality, Ownership Mindset and Customer Outcomes, and "We will be retiring CREDIT as our values framework." So the count is confirmed there, not in the MR.

## Small caveat

The MR cites the blog post for "further details on why we are making this change", not specifically for the count. It also sends readers to /handbook/company/operating-principles/ through the new redirect and the table of contents, and that page lists the three principles. This adds to the claim rather than contradicting it.

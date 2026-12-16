# Voter 3 of 3: GitLab handbook MR !20038 merge date (fact 4, date part)

Checked 2026-12-16. Web search was not available (the shared search budget was used up), so this rests on GitLab's own API and pages, plus one archived copy of the page.

## Claim checked

MR !20038, which added `content/handbook/company/operating-principles.md`, was merged on 2026-06-10 (created 2026-06-09, merged by Devin Rogozinski; API state "merged", merged_at 2026-06-10T15:11:27Z). So the operating principles page went into the public handbook in June 2026, not November 2026.

## Verdict: supported (not refuted)

## Evidence

GitLab API, https://gitlab.com/api/v4/projects/gitlab-com%2Fcontent-sites%2Fhandbook/merge_requests/20038

- title "Add new operating principles page", state "merged", draft false
- created_at 2026-06-09T22:13:09.758Z, merged_at 2026-06-10T15:11:27.670Z, target_branch main
- author Matt Pensworth; merged_by and merge_user Devin Rogozinski (drogozinski)
- The description has the quoted sentence word for word: "As we focus on Act 2 Update, a new Operating Principles page needs to be created under the `/company/` directory."

MR diffs (same API, /diffs): one new file, `content/handbook/company/operating-principles.md`. Its front matter has `status: active`, `public: true`, `canonical_path: "/handbook/company/operating-principles/"` and no draft flag. The body already had the three principles (Speed with Quality, Ownership Mindset, Customer Outcomes), the Culture of Excellence section and the "Acknowledging CREDIT" section.

It was deployed the same day:

- Merge commit 770bd713 is on `main` (the merge base of `main` and that commit is the commit itself).
- Its `main` pipeline 2591690174 succeeded. The `pages` deploy job finished at 2026-06-10T15:20:52Z.

It was publicly visible:

- The Wayback Machine has copies of https://handbook.gitlab.com/handbook/company/operating-principles/ that returned HTTP 200 on 2026-07-06, 2026-07-10 and 2026-07-12.
- The 2026-07-06 copy shows the title "Operating Principles | The GitLab Handbook", the same three principles, "Acknowledging CREDIT" and the footer "Last modified June 10, 2026".

The file's history on `main` has no revert:

| Date | Commit | Change |
|---|---|---|
| 2026-06-10 | 7c0a88b0 | page added |
| 2026-10-21 | a7a90140 | emoji added |
| 2026-11-02 | 767fadd1 | Ownership Mindset guidance added |

Other dates:

- MR !21784 deleted the old Values (CREDIT) page and redirected `/handbook/values/` to the operating principles page. It was merged 2026-10-30T18:17:29Z.
- Today the live page's footer says "Last modified November 2, 2026", and `/handbook/values/` returns a 301 redirect to it. That footer is the most likely source of the "November 2026" date on the site.

## What this means for the site

"Replaced CREDIT in November 2026" does not match the record:

- The operating principles page went public on 2026-06-10.
- The CREDIT Values page was removed on 2026-10-30.
- November 2026 only saw a later edit (2026-11-02).

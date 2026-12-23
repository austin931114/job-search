# Review: PointClickCare, Database Analyst, Data Operations (2026-12-23)

Card: `career-data/interview-prep/pointclickcare-database-analyst-data-operations.md`. Notes: `research_notes/Employer cards Onebrief to vCluster/pointclickcare.md`.
Tracker match: row #157, Database Analyst, Data Operations (SQL Server); Remote - US; $84,300 to $105,400; shared on-call rotation; status Applied (2026-12-23, batch 5). The Lever posting is live (created 2026-12-22, read 2026-12-23). Title, location, pay and on-call match.
Counts: 22 facts checked, 5 wrong, 6 fixed (5 wrong, 1 source missing), 7 could not be re-read.
Evidence strength: Weak to Weak: the Database Analyst reports are old and seen only as search summaries, and the recent reports are for other roles.

| # | Claim (short) | Source | Verdict | Fix |
|---|---|---|---|---|
| 1 | Posting live; Remote - US; $84,300 to $105,400; shared on-call rotation | [1] Lever, read 2026-12-23 | right | none |
| 2 | A required screening question "asks for 3+ years" of SQL Server (header, note) | [20] Lever apply page, read 2026-12-23 | partly wrong | it asks how many years (less than 3, or 3+); made literal |
| 3 | One required screening question (table row 1, note) | [20] | partly wrong | a second required question asks whether you have changed live production data with SQL scripts (yes or no); added to the header, the 15-minute version, row 1 and the note |
| 4 | hCaptcha on the form | [20] | right | none |
| 5 | "30,000+ provider organizations" (quoted) | [4] about page, read 2026-12-23 | partly wrong | the page says "more than 30,000"; quote replaced in the card and note |
| 6 | 400+ partners; "independent"; mission; 20+ years founder-led | [4] [5] | right | none |
| 7 | Co-founder Dave Wessinger CEO since 2021-09-01; his brother Mike, co-founder, Executive Chair | [6] [8]; search summary | right | none |
| 8 | 2026 news: Discharge Intel (March), Advisor Suite (2026-06-02), Vox Advantage (2026-08-12), VA contract (2026-12-09) | [7] press pages | right | Advisor Suite quote paraphrased |
| 9 | CMS draft MDS V3.11.0 "for comment in September and October 2026" | [14] CMS page, read 2026-12-23 | partly wrong | posted 2026-10-06 for use from 2027-10-01, vendors asked to review; the prior final V3.10.2 is dated 2025-08-19 in the note, not 2025-07-24 |
| 10 | Revelio: about 2,824 employees in June 2026, down 3.3% | [9] Revelio Labs, read 2026-12-23 | partly wrong | 2,827, down 4.0% in a year |
| 11 | Other estimates run 1,298 to 1,557 | [9] | source missing | not on the cited page; replaced with TrueUp's about 1,500 (search result, [21]) |
| 12 | Anonymous layoff mentions (November 2025, January 2026) | [10] search summary | not re-read: blocked | added TrueUp's no layoffs on record (December 2026) and an October 2026 review's claim, both from a search summary ([21]) |
| 13 | `SET XACT_ABORT` rolls back the whole transaction; `THROW` honors it | [11] Microsoft Learn, updated 2026-09-21 | right | none |
| 14 | `TRY...CATCH` catches errors above severity 10 that keep the connection; `XACT_STATE()` values | [12] Microsoft Learn, updated 2026-10-19 | right | none |
| 15 | An `OUTPUT ... INTO` target cannot have enabled triggers, foreign keys or CHECK constraints | [13] Microsoft Learn, updated 2026-11-02 | right | none |
| 16 | Glassdoor average of about 20 days | [15] | not re-read: blocked | none |
| 17 | Database Analyst reports from 2016 to 2017 or undated; a diagram-to-SQL and SSIS task (undated) | [15] | not re-read: blocked | none |
| 18 | Primary and foreign keys in live coding (undated) | [15] | not re-read: blocked | none |
| 19 | Director talk of 30 minutes (software role, August 2025) | [17] | not re-read: blocked | none |
| 20 | Junior DBA loop (2023), half behavioral | [16] | not re-read: blocked | none |
| 21 | A sixth round (2024); a 2025 co-op loop of about 3 weeks | [17] | not re-read: blocked | none |
| 22 | No new CEO and no 2026 acquisition | search summary, 2026-12-23 | right | none |

Public repository fixes: `pointclickcare.md` line 23 called the screening item "the 3+ years SQL Server answer", which implies the owner's form answer; it now says "the SQL Server years question". The note's closing line now states both questions literally, and "answer it the same way in interviews as on the form" stays as a pointer. No staff names below the founders, and no form answers.
Study list fixes: the `ind-health` note and the SSIS and SSRS line shortened; "Can skip: none (no reports either way)". The `oa-start` and `oa-code` lines are unchanged: no report names the SQL test's platform.
Length: 2,980 words before Sources (was 3,012); 15-minute version 451 words (was 443).
Left open: Method: before the coordinator's fetch rule changed on 2026-12-23, some Glassdoor review pages were read directly. Under the new rule those reads are not used, so the Glassdoor interview claims (rows 16 to 21) stay as written and are marked not re-read. Employee review pages were blocked. The tracker note for row #157 also says the question "asks 3+ years"; the owner may want it worded literally, since this review may not edit `career-data/data/`.

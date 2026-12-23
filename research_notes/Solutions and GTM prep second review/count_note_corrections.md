# Corrections to the count notes of the first pass, from the second review (2026-12-23)

This file records every correction that the second review of 2026-12-23 found in the three count notes of the first pass: `coverage_se_presales.md`, `coverage_fde_implementation.md` and `coverage_sales_revops.md`, in [Solutions and GTM prep verification](../Solutions%20and%20GTM%20prep%20verification/). Those notes belong to an earlier research request, so that folder is kept as it was written on 2026-12-23, and the notes in it are not changed. Where a count note and this file disagree, this file wins. The site already uses the corrected counts.

**How the entries were made.** A script copied each text as written and each corrected text from the fix blocks of the review notes in this folder, and the reason and source from the verification row that each fix names. Where a review names a place in a count note but gives no replacement text, a script copied the text as written from the count note, and the corrected text was written for this file from that review's facts; the entry says so. Line numbers are those of the count notes on 2026-12-23. "The sheets review, section 4" is the list of count note items outside its scope in section 4 of [sheets_and_note36_check.md](sheets_and_note36_check.md). Entries are in the order of their lines in each note.

## coverage_se_presales.md

Note: [coverage_se_presales.md](../Solutions%20and%20GTM%20prep%20verification/coverage_se_presales.md). 3 corrections here, and 3 more in the section on the GTM engineer postings recount.

### RE-32: Veeva's printed steps

- **Fix ID:** RE-32 in [se_guide_changes_check.md](se_guide_changes_check.md) (row V-103, Partly right)
- **Place:** consultant table, row on printed steps; line 116, and its copy on line 302

As written:

```text
Veeva prints the same steps in 22 of its 35 postings
```

Corrected:

```text
Veeva prints the same steps in 19 of its 32 postings (recount on 2026-12-23; an earlier read gave 22 of 35)
```

Also on line 302, as written (RE-32 names this line in its reason, but gives no replacement for it):

```text
Add Veeva (required in all 22 of its postings that print steps)
```

Line 302, corrected (written for this file from RE-32 and row V-103):

```text
Add Veeva (required in all 19 of its postings that print steps, in a recount on 2026-12-23; an earlier read gave 22)
```

- **Reason:** Same recount. Line 302 of the note repeats the 22. Row V-103 (Partly right): Two reads of Veeva's Lever board on 2026-12-23: 32 postings with solution consultant titles, 19 of them with printed steps, and all 19 with the test; the 13 without steps are all in Asia. The note's 22 of 35 did not reproduce with any title filter tried. "All" holds.
- **Source:** https://api.lever.co/v0/postings/veeva?mode=json

### RE-48: The AWS partner architect's reply

- **Fix ID:** RE-48 in [se_guide_changes_check.md](se_guide_changes_check.md) (row V-138, Partly right)
- **Place:** partner section, AWS reply; line 154

As written:

```text
working with a partner manager on sell-to and sell-through goals
```

Corrected:

```text
working with an account manager on sell-to and sell-through goals
```

- **Reason:** The note mis-quotes the Blind reply, and the site copied it. Row V-138 (Partly right): The reply says account manager. The site copied the note's wording (V-46).
- **Source:** https://www.teamblind.com/post/how-to-prep-for-partner-solution-architect-role-in-aws-fwbk6hjj

### RA-30, and the sheets review, section 4: the founder or CEO call, "usually first"

- **Fix ID:** RA-30 in [revops_rounds_gtm_check.md](revops_rounds_gtm_check.md) (row N-5, Partly right). The list in section 4 of [sheets_and_note36_check.md](sheets_and_note36_check.md) names the same line (the founder call "usually first"), with its facts in row N-34.
- **Place:** section 6, GTM table, row "Founder, CEO or executive call"; line 197

As written:

```text
| 15 to 60 minutes, usually first |
```

Corrected:

```text
| 15 to 60 minutes, first in at least 3 of 6 (Bluejay, Harper, Reason) |
```

- **Reason:** Row N-5 (Partly right): First in at least 3 of 6 (Bluejay, Harper, Reason). Weave's first step is a 15-minute intro call with an unnamed person; at Secfix and lemlist the founder or CEO comes later. The site's "often first" is right. Row N-34 of the sheets review (Partly right): The counts are right. In steps.tsv the leader is the first step in 6 of the 25 forward deployed jobs and 4 of the 22 solutions jobs (GrowthBook, Finto, SalesJack, Terminal); in the GTM loops, in at least 3 of 8 (Bluejay, Harper, Reason). "Often" is vague for a third of the loops.
- **Source:** the 8 GTM engineer postings (rows L-6 to L-12 and I-25 of [revops_rounds_gtm_check.md](revops_rounds_gtm_check.md)); row N-34 of the sheets review: research_notes/se-fde-interviews-2026-12-22/steps.tsv; https://www.ycombinator.com/companies/bluejay/jobs/bJ6qvpe-gtm-engineer; https://www.ycombinator.com/companies/harper/jobs/pDx68zo-gtm-engineer; https://www.ycombinator.com/companies/reason/jobs/Sd6rTgj-gtm-engineer

## coverage_fde_implementation.md

Note: [coverage_fde_implementation.md](../Solutions%20and%20GTM%20prep%20verification/coverage_fde_implementation.md). 9 corrections.

### RE-51: Honeycomb's sources

- **Fix ID:** RE-51 in [se_guide_changes_check.md](se_guide_changes_check.md) (row V-142, Outdated)
- **Place:** forward deployed table, Honeycomb row, sources; line 52

As written:

```text
Employer: [blog](https://www.honeycomb.io/blog/observations-on-the-enterprise-of-hiring) and [talk slides by its VP of Engineering, 2021](https://leaddev.com/sites/default/files/2021-11/hiring%20for%20culture%20add%20not%20culture%20fit.pdf).
```

Corrected:

```text
Employer: [blog, 2018, archived copy](https://web.archive.org/web/20260123113502/https://www.honeycomb.io/blog/observations-on-the-enterprise-of-hiring). The live blog page and the 2021 talk slides both returned 404 on 2026-12-23.
```

- **Same links elsewhere:** RE-51's reason refers to the rows on debugging (line 64) and take-homes (line 69), which cite the same two links. The review gives no replacement text for them; read their Honeycomb sources as the archived copy above.
- **Reason:** The note's rows on debugging and take-homes cite the same two dead links. Row V-142 (Outdated): Both links return 404; the archived copy of the blog opens (V-06).
- **Source:** https://web.archive.org/web/20260123113502/https://www.honeycomb.io/blog/observations-on-the-enterprise-of-hiring

### RE-38: What implementation postings name

- **Fix ID:** RE-38 in [se_guide_changes_check.md](se_guide_changes_check.md) (row V-116, Partly right)
- **Place:** implementation section, line on what postings name; line 375

As written:

```text
0 of 24 interviews ask about them, but 50% to 71% of postings name them, according to the `implementation` round in [paths.js](../../site/data/paths.js).
```

Corrected:

```text
0 of 24 interviews ask about them. Of 28 postings, 57% name troubleshooting and 50% going live, according to the `implementation` round in [paths.js](../../site/data/paths.js); its 71% is for APIs or integrations, and mapping data has no share of its own there.
```

- **Reason:** The note's own line on the tech round gives the same four shares; 71% is not one of these three. Row V-116 (Partly right): coverage_fde, line 375, says that 0 of 24 interviews ask about mapping data, going live and troubleshooting, while 50% to 71% of postings name them. But the count it cites (paths.js, research/33 line 47, and the note's own line 687) gives 57% for troubleshooting, 50% for going live, 71% for APIs or integrations and 39% for SQL or data models; mapping data has no share of its own. Enforce's SQL and Excel tests take about 15 minutes each. The take-home is neither named nor linked, as the site says; it was not opened here.
- **Source:** `research_notes/Solutions and GTM prep verification/coverage_fde_implementation.md`

### Rows V-80 and P-1 of the enablement review: the enablement counts

- **Fix ID:** none. Rows V-80 (again) and P-1 in [enablement_roles_check.md](enablement_roles_check.md) (Partly right, Cannot verify) find the problem but propose no change to the count note.
- **Place:** section 4, the takeaway (line 412), the first two rows of the table of similar enablement jobs (lines 432 and 433) and the recommended tags (lines 443 and 444)

As written (line 412):

```text
In 12 reports and sources for similar enablement jobs, two items lead, at 4 of 12 each:
```

Corrected (written for this file from rows V-80 and P-1):

```text
In 12 reports and sources for similar enablement jobs, two items lead, at 4 of 12 each. The 12 sources are review excerpts on Glassdoor and Reddit, which refuse automated reads, so the counts could not be checked again on 2026-12-23. Readable sources add no interview evidence: none of 11 enablement postings open on 2026-12-23 prints a teaching session, a teach-back or a presentation, but 8 of them include training other people. The two items:
```

- **Tags:** row V-80 (again) finds that the site's More important tag, which rests on these counts, follows the guide's quarter rule. The review proposes no change to the tags on lines 443 and 444; read their counts with the caveat above.
- **Reason:** Row V-80 (again) (Partly right): The tag follows the guide's quarter rule on the note's own counts (4 of 12, 33%), as V-80 found. But the 12 sources are review excerpts on Glassdoor and Reddit, which refuse automated reads, so the counts could not be checked again. Readable sources add no interview evidence: 0 of 11 postings and 0 of 2 employer hiring pages print a teaching session, a teach-back or a presentation; OVHcloud's FAQ prints a practical assessment if the role needs one, without saying what it is. Readable postings do show that teaching is part of the job: 8 of 11 include training other people. The fde sheet sends every enablement title to this topic first, so More stays right for those readers; the why should add what the postings show (RX2-2). Row P-1 (Cannot verify): The counts match coverage_fde section 4, as V-75 found for the topic, but rest on the same unreadable excerpts. No readable source gives a length for this round: the only length in the notes is the 15 minutes from the Reddit thread, and the notes give no basis for 30 to 60 minutes. No fix is proposed, because no source gives a better number.
- **Source:** https://careers.ovhcloud.com/en/faq/ ; the 11 posting URLs in section 1 ; https://github.com/austin931114/job-search/blob/main/site/data/paths.js; https://github.com/austin931114/job-search/blob/main/research_notes/Solutions%20and%20GTM%20prep%20verification/coverage_fde_implementation.md. The 11 postings are listed in section 1 of [enablement_roles_check.md](enablement_roles_check.md).

### RE-20: ProServe phone screens, the takeaway

- **Fix ID:** RE-20 in [se_guide_changes_check.md](se_guide_changes_check.md) (row V-72, Partly right)
- **Place:** ProServe takeaway, phone screen line; line 472

As written:

```text
- a one-hour phone screen that mixes cloud basics with LPs in 6;
```

Corrected:

```text
- a phone screen in 6, with technical questions and LPs in 4 of them;
```

- **Reason:** R1, R2, R3 and R4 describe both; R6 does not say what was asked, and R8 calls it technical fundamentals. Only R2 and R3 give its length, one hour. Row V-72 (Partly right): 7 of the 9 open, all on Blind: R1 (2025-04-01), R2 (2022-08-04), R3 (2022-09-21), R4 (2022-09-21), R6 (2021-07-16), R7 (2021-07-21), R8 (2020-01-23). Their dates, principle questions, phone screens and loops match the note. But R8's only account of an interview, a reply by a ProServe consultant, says that there were no specific coding questions and nothing like LeetCode. So coding is 3 of 9 (R1, R5, R10), and no LeetCode or coding 4 of 9. The phone screens mix technical questions with the principles in R1, R2, R3 and R4; R6 does not say what was asked, R8 calls it technical fundamentals, and R1's technical part was a medium coding problem. R5 (Glassdoor) and R10 (Blind, HTTP 202 with an empty page) could not be opened.
- **Source:** https://www.teamblind.com/post/looking-for-insights-on-aws-proserve-interview-associate-cloud-consultant-app-dev-l4-agwsh6zh ; https://www.teamblind.com/post/technical-phone-screen-associate-cloud-app-dev-a2c-proserve-zlbzhbro ; https://www.teamblind.com/post/aws-proserve-w5fcxwtk ; https://www.teamblind.com/post/amazon-associate-security-consultant-interview-advice-oi7xgwkg ; https://www.teamblind.com/post/aws-proserv-interview-experience-xssfekfr ; https://www.teamblind.com/post/aws-proserve-virtual-loop-5bdicuhk ; https://www.teamblind.com/post/amazon-devops-consultant-interview-pg0uthy2 ; https://www.teamblind.com/post/aws-interview-prep-help-sr-delivery-consultant-genaiml-0egt2gxj

### RE-21: ProServe coding, the takeaway

- **Fix ID:** RE-21 in [se_guide_changes_check.md](se_guide_changes_check.md) (row V-72, Partly right)
- **Place:** ProServe takeaway, coding line; line 474

As written:

```text
- some coding in 4, while 3 say there was no LeetCode;
```

Corrected:

```text
- some coding in 3, while 4 say there was no LeetCode or no coding question;
```

- **Reason:** R8's reply says that there were no specific coding questions. Row V-72 (Partly right): 7 of the 9 open, all on Blind: R1 (2025-04-01), R2 (2022-08-04), R3 (2022-09-21), R4 (2022-09-21), R6 (2021-07-16), R7 (2021-07-21), R8 (2020-01-23). Their dates, principle questions, phone screens and loops match the note. But R8's only account of an interview, a reply by a ProServe consultant, says that there were no specific coding questions and nothing like LeetCode. So coding is 3 of 9 (R1, R5, R10), and no LeetCode or coding 4 of 9. The phone screens mix technical questions with the principles in R1, R2, R3 and R4; R6 does not say what was asked, R8 calls it technical fundamentals, and R1's technical part was a medium coding problem. R5 (Glassdoor) and R10 (Blind, HTTP 202 with an empty page) could not be opened.
- **Source:** https://www.teamblind.com/post/looking-for-insights-on-aws-proserve-interview-associate-cloud-consultant-app-dev-l4-agwsh6zh ; https://www.teamblind.com/post/technical-phone-screen-associate-cloud-app-dev-a2c-proserve-zlbzhbro ; https://www.teamblind.com/post/aws-proserve-w5fcxwtk ; https://www.teamblind.com/post/amazon-associate-security-consultant-interview-advice-oi7xgwkg ; https://www.teamblind.com/post/aws-proserv-interview-experience-xssfekfr ; https://www.teamblind.com/post/aws-proserve-virtual-loop-5bdicuhk ; https://www.teamblind.com/post/amazon-devops-consultant-interview-pg0uthy2 ; https://www.teamblind.com/post/aws-interview-prep-help-sr-delivery-consultant-genaiml-0egt2gxj

### RE-49: ProServe machine learning postings

- **Fix ID:** RE-49 in [se_guide_changes_check.md](se_guide_changes_check.md) (row V-140, Outdated)
- **Place:** ProServe section, postings; line 493

As written:

```text
**ProServe machine learning postings** prefer hands-on SageMaker, Bedrock and EMR ([posting](https://amazon.jobs/en/jobs/2774442/ai-ml-consultant-professional-services)).
```

Corrected:

```text
**Some ProServe machine learning postings** prefer hands-on SageMaker, Bedrock and EMR: of 48 AI/ML consultant postings in the United States on 2026-12-23, 14 named SageMaker or Bedrock and 9 named EMR ([posting](https://www.amazon.jobs/en/jobs/10578465/sr-delivery-consultant-genai-ml-data-science-professional-services-aws-industries)).
```

- **Reason:** The cited posting returns 404, and one posting does not show what postings in general prefer. The new link is a United States posting (Atlanta, October 2026) that names all three services. Row V-140 (Outdated): The cited posting returns 404. Of 48 AI/ML consultant postings in the United States on 2026-12-23, 14 name SageMaker or Bedrock and 9 name EMR (V-63).
- **Source:** See V-10 and V-63 (row V-10: https://amazon.jobs/en/jobs/2774442/ai-ml-consultant-professional-services ; https://www.amazon.jobs/en/jobs/10626473/consultant-machine-learning-proserve-shared-delivery-team-data-ai ; https://www.amazon.jobs/en/jobs/10625948/senior-delivery-consultant-ai-ml-professional-services ; https://www.amazon.jobs/en/jobs/10578465/sr-delivery-consultant-genai-ml-data-science-professional-services-aws-industries; row V-63: https://www.amazon.jobs/en/search.json?base_query=professional%20services%20machine%20learning%20consultant&normalized_country_code%5B%5D=USA&result_limit=100&sort=recent (and offset=100))

### RE-22, and the sheets review, section 4: ProServe coding, the table (report R8)

- **Fix ID:** RE-22 in [se_guide_changes_check.md](se_guide_changes_check.md) (row V-72, Partly right). The list in section 4 of [sheets_and_note36_check.md](sheets_and_note36_check.md) names the same line (report R8 counted as coding), with its facts in row N-22.
- **Place:** ProServe table, row Some coding, count cell; line 513

As written:

```text
4 of 9 (R1, R5, R8, R10). 3 of 9 say no LeetCode or no live coding (R1 for the loop, R2, R3)
```

Corrected:

```text
3 of 9 (R1, R5, R10). 4 of 9 say no LeetCode or no live coding (R1 for the loop, R2, R3, R8)
```

- **Reason:** Same reason. R5 (Glassdoor) and R10 (Blind returned HTTP 202 with an empty page) could not be opened and are kept as the note gives them. Row V-72 (Partly right): 7 of the 9 open, all on Blind: R1 (2025-04-01), R2 (2022-08-04), R3 (2022-09-21), R4 (2022-09-21), R6 (2021-07-16), R7 (2021-07-21), R8 (2020-01-23). Their dates, principle questions, phone screens and loops match the note. But R8's only account of an interview, a reply by a ProServe consultant, says that there were no specific coding questions and nothing like LeetCode. So coding is 3 of 9 (R1, R5, R10), and no LeetCode or coding 4 of 9. The phone screens mix technical questions with the principles in R1, R2, R3 and R4; R6 does not say what was asked, R8 calls it technical fundamentals, and R1's technical part was a medium coding problem. R5 (Glassdoor) and R10 (Blind, HTTP 202 with an empty page) could not be opened. Row N-22 of the sheets review (Wrong) agrees.
- **Source:** https://www.teamblind.com/post/looking-for-insights-on-aws-proserve-interview-associate-cloud-consultant-app-dev-l4-agwsh6zh ; https://www.teamblind.com/post/technical-phone-screen-associate-cloud-app-dev-a2c-proserve-zlbzhbro ; https://www.teamblind.com/post/aws-proserve-w5fcxwtk ; https://www.teamblind.com/post/amazon-associate-security-consultant-interview-advice-oi7xgwkg ; https://www.teamblind.com/post/aws-proserv-interview-experience-xssfekfr ; https://www.teamblind.com/post/aws-proserve-virtual-loop-5bdicuhk ; https://www.teamblind.com/post/amazon-devops-consultant-interview-pg0uthy2 ; https://www.teamblind.com/post/aws-interview-prep-help-sr-delivery-consultant-genaiml-0egt2gxj

### RE-50: AWS feedback, the takeaway

- **Fix ID:** RE-50 in [se_guide_changes_check.md](se_guide_changes_check.md) (row V-141, Partly right)
- **Place:** reasons for a no, takeaway on AWS; line 574

As written:

```text
**AWS:** the recruiter often says that Amazon gives no feedback.
```

Corrected:

```text
**AWS:** two candidates for other AWS jobs got no feedback, and one was told that AWS gives none as a rule.
```

- **Reason:** See V-65 and V-66. Row V-141 (Partly right): Two posts: in 2024 the candidate was told that AWS cannot give feedback as a rule; in 2022 the caller only had none to share. Neither is a ProServe report.
- **Source:** Same two Blind posts as V-65 (row V-65: https://www.teamblind.com/post/aws-interview-experience-no-feedback-no-communication-2jvzwap8 ; https://www.teamblind.com/post/amazons-no-interview-feedback-is-garbage-bjeydntk ; https://www.teamblind.com/post/aws-proserv-interview-experience-xssfekfr)

### RE-16: AWS feedback, the reasons for a no

- **Fix ID:** RE-16 in [se_guide_changes_check.md](se_guide_changes_check.md) (row V-66, Wrong)
- **Place:** section on reasons for a no, row on AWS feedback; line 592

As written:

```text
2 or more (2024 to 2025, roles not confirmed)
```

Corrected:

```text
2 (one from July 2022, for a marketing role, and one from February 2024, role not stated)
```

- **Reason:** Dates and roles as the two Blind posts show them. Row V-66 (Wrong): The two posts are from 2022 and 2024, and one names its job (marketing).
- **Source:** Same two Blind posts as V-65 (row V-65: https://www.teamblind.com/post/aws-interview-experience-no-feedback-no-communication-2jvzwap8 ; https://www.teamblind.com/post/amazons-no-interview-feedback-is-garbage-bjeydntk ; https://www.teamblind.com/post/aws-proserv-interview-experience-xssfekfr)

## coverage_sales_revops.md

Note: [coverage_sales_revops.md](../Solutions%20and%20GTM%20prep%20verification/coverage_sales_revops.md). 22 corrections.

### RA-27: A small live change

- **Fix ID:** RA-27 in [revops_rounds_gtm_check.md](revops_rounds_gtm_check.md) (row N-3, Partly right)
- **Place:** table "Tested items, Sales Ops and RevOps", row "A small live change"; line 59

As written:

```text
A practitioner guide says interviewers change a fact mid-session "to see how the candidate adapts" (practitioner opinion)
```

Corrected:

```text
A recruiter's guide suggests an exercise in which the interviewer stops a prepared presentation and changes one fact, to see whether the candidate can let go of part of the plan (recruiter's guide, read 2026-12-23)
```

- **Reason:** Row N-3 (Partly right): Those words are not on the GTM Engineer Search page today; the page has no form of the word adapt. What it says is as WT-6. Row WT-6: The page has one exercise in which the candidate presents an outbound plan prepared beforehand, and the interviewer stops them at some point to change one fact. What it looks for is whether they can let go of part of a rehearsed plan. It is not given as a rule for live exercises, and it does not say halfway.
- **Source:** same as WT-5 (row WT-5: https://gtmengineersearch.com/gtm-engineer-case-study-interview/)

### RA-28 and RB-21: commission calculation, the tested items table

- **Fix ID:** RA-28 in [revops_rounds_gtm_check.md](revops_rounds_gtm_check.md) (row N-4, Partly right) and RB-21 in [revops_growth_and_terms_check.md](revops_growth_and_terms_check.md) (row N-06, Partly right). Both change the same sentence: RA-28 its first words, RB-21 the whole of it.
- **Place:** section 1, table "Tested items, Sales Ops and RevOps", row "Commission calculation"; line 68

As written (RB-21; RA-28 quotes only its first words):

```text
Found only in tests for commission analysts: tiered commissions in Excel with one tier's logic broken on purpose, or a goal-seek to fit a commission budget
```

Corrected (RB-21):

```text
Found only in Excel practice material, not in any hiring process for these roles: a tiered commission question framed as an analyst's task, with one answer choice whose formula has a logical error (JobTestPrep), and a self-study challenge that uses Goal Seek to fit a commission budget (GoSkills)
```

Corrected first words (RA-28):

```text
Found only as exercises in general Excel practice tests:
```

- **Which text:** both fixes say the same about the first words, and RB-21 also corrects the rest of the sentence, so RB-21's text is the one to use.
- **Reason:** Row N-4 (Partly right), as row I-33 says: The note's two sources are general Excel practice pages: JobTestPrep's free Excel assessment practice (one tiered commission IF formula question) and GoSkills Excel Challenge 36 (commission lookups and a what-if analysis to fit a commission budget, January 2024). Neither is a test for commission analysts. Row N-06 (Partly right): JobTestPrep frames its question as an analyst's task and has one answer choice whose formula "has a logical error"; GoSkills is a self-study challenge that uses Goal Seek to fit a 700,000 commission budget. Neither is tied to commission analysts or to hiring for these roles.
- **Source:** same as I-33 (row I-33: https://www.jobtestprep.co.uk/free-excel-test ; https://www.goskills.com/excel/resources/excel-challenge-36); [JobTestPrep](https://www.jobtestprep.co.uk/excel-assessment-test); [GoSkills](https://goskills.com/Resources/Excel-challenge-36)

### The sheets review, section 4: SQL at Kin, the postings table

- **Fix ID:** none. Listed in section 4 of [sheets_and_note36_check.md](sheets_and_note36_check.md) (SQL "required" at Kin), with its facts in rows N-19 and N-36 there, and in RC-23 and row V-109 of [revops_pipeline_crm_check.md](revops_pipeline_crm_check.md).
- **Place:** the table of what the postings ask for, row SQL, last cell; line 84

As written:

```text
Kin: basic SQL required, joins and aggregation a bonus.
```

Corrected (written for this file in RC-23's words, as the site and research note 36 now use them):

```text
Kin: basic SQL is on Kin's list of what you'll bring; joins and aggregation a bonus.
```

- **Reason:** Row V-109 of the pipeline review (Partly right): Clipboard: SQL and Python experience are strong pluses. Kin's list of what you'll bring has basic SQL and familiarity with Looker or Databricks-style reporting, or the ability to pick them up quickly; SQL proficiency with joins and aggregation is a bonus. Whether the pick-up option covers SQL is unclear, so "required" claims more than the posting says. The count note (lines 84 and 312) says required too. Fix RC-23. Row N-19 of the sheets review (Partly right): Kin lists basic SQL among what you will bring, with "or the ability to pick them up quickly"; SQL with joins is a bonus. Same wording as RC-23 in revops_pipeline_crm_check.md, which fixes the site.
- **Source:** https://jobs.ashbyhq.com/clipboard/5981222f-7c67-410f-a898-f9eb525c2cc3; https://jobs.ashbyhq.com/kin/f3ee1362-49aa-4edb-a99a-a9efb7bcdfbc

### RA-24: Leidos interviews, the takeaway

- **Fix ID:** RA-24 in [revops_rounds_gtm_check.md](revops_rounds_gtm_check.md) (row N-2, Partly right)
- **Place:** section on Growth Operations, takeaway paragraph; line 122

As written:

```text
Leidos interviews look like behavioral panels (4 of 4 reports), with a case in 1 of 4 and no take-home found.
```

Corrected:

```text
Leidos interviews look like behavioral and resume questions (4 of 4 reports), mostly in panels (3 of 4), with a case in 1 of 4 and no take-home found.
```

- **Reason:** Row N-2 (Partly right): The note's own L1 to L4 record a panel in 3 of 4 (L2 has none), with interviewers in pairs (L1) and three or more people (L4). All four have behavioral or resume questions.
- **Source:** same as I-1 (row I-1: https://github.com/austin931114/job-search/blob/main/research_notes/Solutions%20and%20GTM%20prep%20verification/coverage_sales_revops.md)

### RB-27: The G4 listing

- **Fix ID:** RB-27 in [revops_growth_and_terms_check.md](revops_growth_and_terms_check.md) (row N-10, Cannot verify)
- **Place:** section 2, G4 entry; line 145

As written:

```text
([The Muse listing](https://themuse.com/jobs/leidos/business-development-operations-analyst-83dc21), search summary).
```

Corrected:

```text
([The Muse listing](https://themuse.com/jobs/leidos/business-development-operations-analyst-83dc21), search summary; on 2026-12-23 the page refused the fetch tool with HTTP 403, so it was not reopened).
```

- **Reason:** Row N-10 (Cannot verify): G2 returns HTTP 410; G3's link opens the Leidos careers home page; G4 (The Muse) returns HTTP 403; G8 (Himalayas) returns HTTP 404; the Glassdoor reports were not opened by rule. The note already says this for G2, G3 and the Glassdoor reports, but not for G4 and G8.
- **Source:** [G2](https://jobs.jobg8.com/job/business-development-operations-analyst-in-cabin-john-maryland-4658-2740761259AB); [G3](https://careers.leidos.com/jobs/17519151-business-development-operations-analyst); [G4](https://themuse.com/jobs/leidos/business-development-operations-analyst-83dc21); [G8](https://himalayas.app/companies/vetsez/jobs/growth-operations-business-development-analyst-remote-opportunity)

### RB-29: The G6 quote

- **Fix ID:** RB-29 in [revops_growth_and_terms_check.md](revops_growth_and_terms_check.md) (row N-11, Partly right)
- **Place:** section 2, G6 entry; line 147

As written:

```text
"capture briefings, gate review materials, and PWin assessments"
```

Corrected:

```text
"capture briefings, gate review materials, PWin assessments, and pursuit recommendations"
```

- **Reason:** Row N-11 (Partly right): The posting's words are "Develop and present capture briefings, gate review materials, PWin assessments, and pursuit recommendations." The quote adds "and" and leaves out "pursuit recommendations". The rest of the G6 entry matches the live posting.
- **Source:** [Capture analyst posting](https://www.clearancejobs.com/jobs/9348109/capture-analyst)

### RB-16: The G7 posting, read in full

- **Fix ID:** RB-16 in [revops_growth_and_terms_check.md](revops_growth_and_terms_check.md) (row N-01, Partly right)
- **Place:** section 2, G7 entry; line 148

As written:

```text
- G7. A federal consulting firm, Sales Operations Analyst, federal practice: coordinate data calls, schedule color team reviews (Pink, Red, Gold) and track action items for on-time submission ([freehire listing](https://freehire.me/jobs/sales-operations-analyst-federal-practice-management-science-innovation-25rz3qmz), search summary).
```

Corrected:

```text
- G7. A federal consulting firm, Sales Operations Analyst, federal practice (read in full on 2026-12-23; the posting closed on 2026-12-15): monitor federal procurement portals for RFIs, RFPs, Sources Sought notices and recompetes; analyze agency budgets, strategic plans and spending trends; keep pipeline tracking with lead data, agency org charts, incumbent contract details and competitor intelligence; help draft non-technical proposal sections and keep the proposal content library; coordinate data calls, schedule color team reviews (Pink, Red, Gold) and track action items for on-time submission; build pipeline dashboards, win/loss analyses and quarterly business review (QBR) presentations; tools named: GovWin IQ, SAM.gov, Excel and PowerPoint; no CRM, gate review, PWin or AI duty ([freehire listing](https://freehire.me/jobs/sales-operations-analyst-federal-practice-management-science-innovation-25rz3qmz)).
```

- **Reason:** Row N-01 (Partly right): Read in full today (closed on December 15, 2026), it also has pipeline tracking with competitor intelligence, pipeline dashboards, win/loss analyses and QBR presentations, monitoring of procurement portals, agency budgets and spending trends with GovWin IQ and SAM.gov, and drafting of non-technical proposal sections.
- **Source:** [G7 posting](https://freehire.me/jobs/sales-operations-analyst-federal-practice-management-science-innovation-25rz3qmz)

### RB-28: The G8 listing

- **Fix ID:** RB-28 in [revops_growth_and_terms_check.md](revops_growth_and_terms_check.md) (row N-10, Cannot verify)
- **Place:** section 2, G8 entry; line 149

As written:

```text
([Himalayas listing](https://himalayas.app/companies/vetsez/jobs/growth-operations-business-development-analyst-remote-opportunity), search summary).
```

Corrected:

```text
([Himalayas listing](https://himalayas.app/companies/vetsez/jobs/growth-operations-business-development-analyst-remote-opportunity), search summary; the page returned HTTP 404 on 2026-12-23).
```

- **Reason:** Row N-10 (Cannot verify): G2 returns HTTP 410; G3's link opens the Leidos careers home page; G4 (The Muse) returns HTTP 403; G8 (Himalayas) returns HTTP 404; the Glassdoor reports were not opened by rule. The note already says this for G2, G3 and the Glassdoor reports, but not for G4 and G8.
- **Source:** [G2](https://jobs.jobg8.com/job/business-development-operations-analyst-in-cabin-john-maryland-4658-2740761259AB); [G3](https://careers.leidos.com/jobs/17519151-business-development-operations-analyst); [G4](https://themuse.com/jobs/leidos/business-development-operations-analyst-83dc21); [G8](https://himalayas.app/companies/vetsez/jobs/growth-operations-business-development-analyst-remote-opportunity)

### RB-17: Pipeline, the section 2 table

- **Fix ID:** RB-17 in [revops_growth_and_terms_check.md](revops_growth_and_terms_check.md) (row N-02, Partly right)
- **Place:** section 2 table, pipeline row; line 187

As written:

```text
| 6 of 8 postings | Monthly Sector and annual CGO pipeline reviews at Leidos | "actionable insights to leadership" | G1, G2, G3, G4, G6, G8 |
```

Corrected:

```text
| 7 of 8 postings | Monthly Sector and annual CGO pipeline reviews at Leidos | "actionable insights to leadership" | G1, G2, G3, G4, G6, G7, G8 |
```

- **Reason:** Row N-02 (Partly right): G7 qualifies: 7 of 8.
- **Source:** [G7 posting](https://freehire.me/jobs/sales-operations-analyst-federal-practice-management-science-innovation-25rz3qmz)

### RB-18: Federal market research, the section 2 table

- **Fix ID:** RB-18 in [revops_growth_and_terms_check.md](revops_growth_and_terms_check.md) (row N-03, Partly right)
- **Place:** section 2 table, federal market research row; line 190

As written:

```text
| Federal market research (GovWin IQ, SAM.gov, FPDS, USAspending) | 3 of 8 | Research, opportunity briefs | Briefs backed by sources | G5, G6, G8 |
```

Corrected:

```text
| Federal market research (GovWin IQ, SAM.gov, FPDS, USAspending) | 4 of 8 | Research, opportunity briefs, agency budgets and spending trends | Briefs backed by sources | G5, G6, G7, G8 |
```

- **Reason:** Row N-03 (Partly right): G7 qualifies (procurement portals, agency budgets, GovWin IQ and SAM.gov): 4 of 8.
- **Source:** [G7 posting](https://freehire.me/jobs/sales-operations-analyst-federal-practice-management-science-innovation-25rz3qmz)

### RB-19: PWin and competitive assessment, the section 2 table

- **Fix ID:** RB-19 in [revops_growth_and_terms_check.md](revops_growth_and_terms_check.md) (row N-04, Partly right)
- **Place:** section 2 table, PWin row; line 193

As written:

```text
| PWin and competitive assessment | 2 of 8 | PWin assessments; competitive intelligence | | G6, G8 |
```

Corrected:

```text
| PWin and competitive assessment | 3 of 8 | PWin assessments; competitive or competitor intelligence | | G6, G7, G8 |
```

- **Reason:** Row N-04 (Partly right): G7 keeps "competitor intelligence", the same kind of item G8 was counted for: 3 of 8.
- **Source:** [G7 posting](https://freehire.me/jobs/sales-operations-analyst-federal-practice-management-science-innovation-25rz3qmz)

### RB-20: Executive reporting, the section 2 table

- **Fix ID:** RB-20 in [revops_growth_and_terms_check.md](revops_growth_and_terms_check.md) (row N-05, Partly right)
- **Place:** section 2 table, executive reporting row; line 194

As written:

```text
| Executive reporting: weekly updates, briefings, dashboards, PowerPoint | 2 of 8 | Weekly "5-15" leadership updates at Leidos | Short and actionable | G1, G4 |
```

Corrected:

```text
| Executive reporting: weekly updates, briefings, dashboards, PowerPoint | 3 of 8 | Weekly "5-15" leadership updates at Leidos; pipeline dashboards and QBR presentations (G7) | Short and actionable | G1, G4, G7 |
```

- **Reason:** Row N-05 (Partly right): G7's pipeline dashboards and QBR presentations fit the row: 3 of 8. (G6's capture briefings could also be argued; I did not count them.)
- **Source:** [G7 posting](https://freehire.me/jobs/sales-operations-analyst-federal-practice-management-science-innovation-25rz3qmz)

### RA-25, and the sheets review, section 4: Leidos panels, the Growth Operations table

- **Fix ID:** RA-25 in [revops_rounds_gtm_check.md](revops_rounds_gtm_check.md) (row N-2, Partly right). The list in section 4 of [sheets_and_note36_check.md](sheets_and_note36_check.md) names the same line ("4 of 4" Leidos panels), with its facts in row N-33.
- **Place:** table "Tested or expected items, Growth Operations", panel row; line 196

As written:

```text
| Behavioral and resume questions in a panel | 4 of 4 Leidos reports | Panels of two to four people; about 45 minutes in one report | Specific examples | L1 to L4 |
```

Corrected:

```text
| Behavioral and resume questions, mostly in a panel | 4 of 4 Leidos reports; a panel in 3 of 4 (L1, L3, L4) | Interviewers in pairs (L1); three or more people (L4); about 45 minutes in one report | Specific examples | L1 to L4 |
```

- **Reason:** Row N-2 (Partly right): The note's own L1 to L4 record a panel in 3 of 4 (L2 has none), with interviewers in pairs (L1) and three or more people (L4). All four have behavioral or resume questions. Row N-33 of the sheets review (Partly right): 3 of the 4 describe a panel; L2 calls the interview straightforward and behavioral, with no panel. The other counts in the item (95% of 103, 13 of 45, 7 of 9) are right.
- **Source:** same as I-1 (row I-1: https://github.com/austin931114/job-search/blob/main/research_notes/Solutions%20and%20GTM%20prep%20verification/coverage_sales_revops.md)

### The sheets review, section 4: the dates of the Leidos reports

- **Fix ID:** none. Listed in section 4 of [sheets_and_note36_check.md](sheets_and_note36_check.md) ("mostly from before 2024"), with its facts in row N-37 there.
- **Place:** section 2, the gaps after the Growth Operations tables; line 207

As written:

```text
L1 to L4 are for other roles and mostly from before 2024.
```

Corrected (written for this file from row N-37):

```text
L1 to L4 are for other roles: L1 is from 2018 and L2 from 2017, and L3 and L4 have no date.
```

- **Reason:** Row N-37 (Partly right): L1 is from 2018 and L2 from 2017; L3 and L4 have no date.
- **Source:** research_notes/Solutions and GTM prep verification/coverage_sales_revops.md, lines 172 to 175

### The sheets review, section 4: SQL at Kin, the tag table

- **Fix ID:** none. Listed in section 4 of [sheets_and_note36_check.md](sheets_and_note36_check.md), with the same facts as line 84 (rows N-19 and N-36 there; RC-23 and row V-109 of [revops_pipeline_crm_check.md](revops_pipeline_crm_check.md))
- **Place:** the recommended tag table, row SQL, last cell; line 312

As written:

```text
Strong plus at Clipboard; required at Kin
```

Corrected (written for this file in RC-23's words, as the site and research note 36 now use them):

```text
Strong plus at Clipboard; basic SQL is on Kin's list of what you'll bring
```

- **Reason:** as for line 84. Row N-36 of the sheets review (Partly right): 6 of 8 and 16 of 20 are right. Kin lists basic SQL among what you will bring, with "or the ability to pick them up quickly", so "required" is too strong.
- **Source:** https://jobs.ashbyhq.com/clipboard/5981222f-7c67-410f-a898-f9eb525c2cc3; https://jobs.ashbyhq.com/kin/f3ee1362-49aa-4edb-a99a-a9efb7bcdfbc

### RA-29: Commission calculation, the tag table

- **Fix ID:** RA-29 in [revops_rounds_gtm_check.md](revops_rounds_gtm_check.md) (row N-4, Partly right)
- **Place:** Recommended tag, Sales Ops and RevOps, row "Commission calculation"; line 325

As written:

```text
| Commission calculation | Can skip | 0 of 21 | Only in commission analyst tests |
```

Corrected:

```text
| Commission calculation | Can skip | 0 of 21 | Only in general Excel practice tests |
```

- **Reason:** Row N-4 (Partly right), as row I-33 says: The note's two sources are general Excel practice pages: JobTestPrep's free Excel assessment practice (one tiered commission IF formula question) and GoSkills Excel Challenge 36 (commission lookups and a what-if analysis to fit a commission budget, January 2024). Neither is a test for commission analysts.
- **Source:** same as I-33 (row I-33: https://www.jobtestprep.co.uk/free-excel-test ; https://www.goskills.com/excel/resources/excel-challenge-36)

### RB-22: Pipeline, the section 4 table

- **Fix ID:** RB-22 in [revops_growth_and_terms_check.md](revops_growth_and_terms_check.md) (row N-02, Partly right)
- **Place:** section 4 table, pipeline row; line 334

As written:

```text
| More important | 6 of 8 postings | First duty in the Leidos posting |
```

Corrected:

```text
| More important | 7 of 8 postings | First duty in the Leidos posting |
```

- **Reason:** Row N-02 (Partly right): G7 qualifies: 7 of 8.
- **Source:** [G7 posting](https://freehire.me/jobs/sales-operations-analyst-federal-practice-management-science-innovation-25rz3qmz)

### RB-23: Capture words, the section 4 table

- **Fix ID:** RB-23 in [revops_growth_and_terms_check.md](revops_growth_and_terms_check.md) (row N-04, Partly right)
- **Place:** section 4 table, capture words row; line 336

As written:

```text
4 of 8 (gates and Win Plan); 2 of 8 (PWin)
```

Corrected:

```text
4 of 8 (gates and Win Plan); 3 of 8 (PWin or competitive intelligence)
```

- **Reason:** Row N-04 (Partly right): G7 keeps "competitor intelligence", the same kind of item G8 was counted for: 3 of 8.
- **Source:** [G7 posting](https://freehire.me/jobs/sales-operations-analyst-federal-practice-management-science-innovation-25rz3qmz)

### RA-26: Leidos panels, the tag table

- **Fix ID:** RA-26 in [revops_rounds_gtm_check.md](revops_rounds_gtm_check.md) (row N-2, Partly right)
- **Place:** Recommended tag, Growth Operations, panel row; line 337

As written:

```text
| Behavioral panel with resume questions | More important | 4 of 4 Leidos reports | |
```

Corrected:

```text
| Behavioral panel with resume questions | More important | 4 of 4 Leidos reports (a panel in 3 of 4) | |
```

- **Reason:** Row N-2 (Partly right): The note's own L1 to L4 record a panel in 3 of 4 (L2 has none), with interviewers in pairs (L1) and three or more people (L4). All four have behavioral or resume questions.
- **Source:** same as I-1 (row I-1: https://github.com/austin931114/job-search/blob/main/research_notes/Solutions%20and%20GTM%20prep%20verification/coverage_sales_revops.md)

### RB-24: Weekly leadership updates, the section 4 table

- **Fix ID:** RB-24 in [revops_growth_and_terms_check.md](revops_growth_and_terms_check.md) (row N-05, Partly right)
- **Place:** section 4 table, weekly updates row; line 338

As written:

```text
| Weekly leadership updates, briefings, dashboards, PowerPoint | More important | 2 of 8 | In the Leidos posting |
```

Corrected:

```text
| Weekly leadership updates, briefings, dashboards, PowerPoint | More important | 3 of 8 | In the Leidos posting |
```

- **Reason:** Row N-05 (Partly right): G7's pipeline dashboards and QBR presentations fit the row: 3 of 8. (G6's capture briefings could also be argued; I did not count them.)
- **Source:** [G7 posting](https://freehire.me/jobs/sales-operations-analyst-federal-practice-management-science-innovation-25rz3qmz)

### RB-25: Federal market data, the section 4 table

- **Fix ID:** RB-25 in [revops_growth_and_terms_check.md](revops_growth_and_terms_check.md) (row N-03, Partly right)
- **Place:** section 4 table, federal market data row; line 342

As written:

```text
| Federal market data: GovWin IQ, SAM.gov, FPDS, USAspending | Less important | 3 of 8 | |
```

Corrected:

```text
| Federal market data: GovWin IQ, SAM.gov, FPDS, USAspending | Less important | 4 of 8 | Not among the duties in the Leidos growth operations posting |
```

- **Reason:** Row N-03 (Partly right): G7 qualifies (procurement portals, agency budgets, GovWin IQ and SAM.gov): 4 of 8.
- **Source:** [G7 posting](https://freehire.me/jobs/sales-operations-analyst-federal-practice-management-science-innovation-25rz3qmz)

### RB-26: Writing or pricing proposals, the section 4 table

- **Fix ID:** RB-26 in [revops_growth_and_terms_check.md](revops_growth_and_terms_check.md) (row N-08, Wrong)
- **Place:** section 4 table, proposals row; line 347

As written:

```text
| Writing proposals or pricing them | Can skip | 0 of 8 growth operations duties | Capture managers and proposal teams do this |
```

Corrected:

```text
| Writing proposals or pricing them | Can skip | 1 of 8 growth operations postings (G7: help draft non-technical sections); not in the Leidos posting | Capture managers and proposal teams do this |
```

- **Reason:** Row N-08 (Wrong): G7 asks the analyst to "Assist in drafting, formatting, and tailoring non-technical proposal sections," such as executive summaries and past performance narratives, and to manage the proposal content library. That is 1 of 8. The Can skip tag still holds, because the Leidos posting lists no proposal work.
- **Source:** [G7 posting](https://freehire.me/jobs/sales-operations-analyst-federal-practice-management-science-innovation-25rz3qmz)

## GTM engineer postings recount

The count note [coverage_se_presales.md](../Solutions%20and%20GTM%20prep%20verification/coverage_se_presales.md) counted what the postings of 20 employers with GTM engineer titles ask for, but it never listed the 20 employers, so that count cannot be rerun. The recount read 30 open GTM engineer postings in the United States, at 26 employers, on 2026-12-23, and counts by posting where the old count went by employer. Its method and the list of all 30 postings are in [gtm_postings_recount.md](gtm_postings_recount.md). The numbers below were copied from section 3 of that file by a script.

| Item | Recount: 30 postings read on 2026-12-23 | Share | Old count: 20 employers (line 208 of the count note) | Share |
|---|---|---|---|---|
| Enrichment | 20 of 30 | 66.7% | 18 of 20 | 90% |
| APIs or webhooks | 22 of 30 | 73.3% | 17 of 20 | 85% |
| Intent or signals | 22 of 30 | 73.3% | 16 of 20 | 80% |
| SQL | 18 of 30 | 60.0% | 16 of 20 | 80% |
| Lead scoring or routing | 17 of 30 | 56.7% | 14 of 20 | 70% |
| Experiments | 17 of 30 | 56.7% | 10 of 20 | 50% |
| Deliverability | 5 of 30 | 16.7% | 3 of 20 | 15% |

The count note's claim on line 213, taken from a career site (GTME Pulse), that about 30% of GTM postings require Python or SQL conflicts with the recount: SQL is named in 18 of 30 postings, and Python or JavaScript in 15 of 30. No site text uses that 30% figure: a search of the site files on 2026-12-23 found GTME Pulse cited only for its point that not tying the work to revenue is a common reason for a no.

### RX1-9: The GTM posting count, section 6

- **Fix ID:** RX1-9 in [gtm_postings_recount.md](gtm_postings_recount.md)
- **Place:** section 6, the count sentence of coverage_se_presales.md; line 208

As written:

```text
deliverability 3. AI models or agents appear in all 20 (a broad pattern).
```

Corrected:

```text
deliverability 3. AI models or agents appear in all 20 (a broad pattern). The 20 employers were not listed, so this count cannot be rerun. A recount of 30 listed postings on 2026-12-23 found enrichment 20, APIs or webhooks 22, intent or signals 22, SQL 18, lead scoring or routing 17, experiments 17, Clay 14 and deliverability 5 ([recount](../Solutions%20and%20GTM%20prep%20second%20review/gtm_postings_recount.md)).
```

- **Reason:** The recount (section 3) found enrichment in 20 of 30 postings, APIs or webhooks in 22 of 30, intent or signals in 22 of 30, SQL in 18 of 30, lead scoring or routing in 17 of 30, experiments in 17 of 30, Clay in 14 of 30 and deliverability in 5 of 30. The 20 employers behind the old count were never listed, so it cannot be rerun. The recount read 30 open GTM engineer postings in the United States, at 26 employers, on 2026-12-23. From its limits: "The site's 20 employers are still unknown, so this compares two samples; it does not recheck the same postings. The old count was also by employer, this one by posting.".
- **Source:** [gtm_postings_recount.md](gtm_postings_recount.md), sections 2.2 and 3

### RX1-7: GTM build skills, the tag table

- **Fix ID:** RX1-7 in [gtm_postings_recount.md](gtm_postings_recount.md)
- **Place:** Recommended tag table, row "GTM build skills" of coverage_se_presales.md; line 271

As written:

```text
| GTM build skills: enrichment, APIs, SQL, scoring and routing | More important (GTM) | 18, 17, 16 and 14 of 20 GTM employers' postings |
```

Corrected:

```text
| GTM build skills: enrichment, APIs, SQL, scoring and routing | More important (GTM) | 20, 22, 18 and 17 of 30 GTM engineer postings in the recount of 2026-12-23 (the 20 employers above were never listed) |
```

- **Reason:** The recount (section 3) found enrichment in 20 of 30 postings, APIs or webhooks in 22 of 30, SQL in 18 of 30 and lead scoring or routing in 17 of 30. The 20 employers behind the old count were never listed, so it cannot be rerun. The recount read 30 open GTM engineer postings in the United States, at 26 employers, on 2026-12-23. From its limits: "The site's 20 employers are still unknown, so this compares two samples; it does not recheck the same postings. The old count was also by employer, this one by posting.".
- **Source:** [gtm_postings_recount.md](gtm_postings_recount.md), sections 2.2 and 3

### RX1-8: Clay hands-on, the tag table

- **Fix ID:** RX1-8 in [gtm_postings_recount.md](gtm_postings_recount.md)
- **Place:** Recommended tag table, row "Clay hands-on" of coverage_se_presales.md; line 272

As written:

```text
| Clay hands-on | More important (GTM, if named) | 14 of 20 postings name Clay;
```

Corrected:

```text
| Clay hands-on | More important (GTM, if named) | 14 of 30 postings name Clay in the recount of 2026-12-23;
```

- **Reason:** The recount (section 3) found Clay by name in 14 of 30 postings (46.7%). The 20 employers behind the old count were never listed, so it cannot be rerun. The recount read 30 open GTM engineer postings in the United States, at 26 employers, on 2026-12-23. From its limits: "The site's 20 employers are still unknown, so this compares two samples; it does not recheck the same postings. The old count was also by employer, this one by posting.".
- **Source:** [gtm_postings_recount.md](gtm_postings_recount.md), sections 2.2 and 3

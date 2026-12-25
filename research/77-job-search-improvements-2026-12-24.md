# 77. More ways to improve the job search, 2026-12-24

Written on 2026-12-24 to answer the owner's request: "do a deep research to find other ways to improve the job search system". It adds to `research/21-job-search-improvements-2026-12-22.md` and `research/60-job-search-system-2026-12-23.md`. It leaves out what those two settled: referrals, application volume, tailoring with AI, cover letters, applying early, holidays and weekdays, ghost-job rates, remote against hybrid jobs, fraud flags and job sources.

It has two parts:

- **Web research.** The deep-research workflow searched 5 topics and fetched 24 sources. It took 120 claims from them, and three independent reviewers checked the 25 most useful ones. 21 held up and 4 were rejected.
- **The repository's own data,** read on 2026-12-24: career-ops' read-only `detect-reposts.mjs --summary`, the tracker and the drafts.

How to read it:

- "Verified" means the claim held up in that check. The vote is given as reviewers for and against.
- "Inference" marks a step from the evidence to this search that the sources do not state.
- "Checked live" marks a test of a public API on 2026-12-24, outside the vote.
- Most sources are the vendors' own documents. They say what a product can do, not what a given employer turned on, and an applicant usually cannot see which features are on. Most of these pages changed between August and December 2026, so check them again before building a rule on them.

Personal details are left out because the repository is public.

## 1. The short answer

Ranked by strength of evidence and by how much each could change:

1. **Read the closed questions on a form before drafting.** Verified. The AI features of Greenhouse, Workday HiredScore, Ashby and Eightfold sort applicants. Every documented automatic rejection comes from rules on screening answers instead: yes/no and multiple-choice answers in Greenhouse, knock-out answers in SmartRecruiters. The reader already asks Greenhouse for each form's questions, but it keeps only their labels. With each question's type and options, the evaluation could show the possible gates before a draft uses one of the 2 slots for that employer.
2. **Give every required qualification one plain, true line in the CV.** Verified, high confidence for HiredScore. Meeting all required qualifications is what puts an applicant in grade A or B. Preferred skills only separate A from B and C from D. Greenhouse matches by meaning, so a list of synonyms earns nothing. Conventional job titles and clear dates let these systems read seniority and years.
3. **Treat the posts of one job as one job.** Verified, medium confidence. career-ops already has a repost detector, but the daily run does not use it. So the Micron HR Applied AI Engineer job was triaged twice, on December 16 and December 21. Greenhouse gives every post an `internal_job_id` for the job behind it, in the same list that the board sweep already fetches. On five large boards, post counts overstated the distinct jobs by 9 percent (checked live).
4. **At an Ashby employer, apply to the best fit first, and answer every recruiter.** Verified, high confidence for the feature; the advice is inference. Ashby scores past applicants again for new jobs. By default it hides anyone rejected in the last six months, and anyone who left a recruiter's personal message unanswered. A withdrawal counts as a good sign. 24 of the 131 drafts so far went to Ashby forms.
5. **When a posting shows no pay, estimate it, and expect a figure on Virginia postings.** Verified, high confidence. Since July 1, 2026, Virginia law requires a wage or a range in every job posting. Washington's labor agency applies its own rule to remote postings that a worker in Washington could fill. Where pay is missing, the BLS figures for the Washington metro area give an estimate for each occupation. 28 of the 124 applications show no pay figure in the tracker.
6. **Do not test CV versions against each other.** Inference from arithmetic. Telling a 5 percent response rate from a 10 percent one takes about 435 applications for each version. Record which CV went with each application, as the drafts already do. From January 6, compare the scores with the outcomes.

Nothing survived the check on two questions: whether talent communities, job alerts, alumni networks or career centers bring recruiter contact, and when to treat an application as dead.

## 2. What the repository's own data show

**Repeated jobs.** `node detect-reposts.mjs --summary` (in `career-ops/`, read-only) found 5 repeated jobs in the 10 days of scan history, 2026-12-15 to 2026-12-24:

| Employer | Job | Posts | First and last seen |
|---|---|---|---|
| NTT Global Data Centers | Data Center Technician L2 | 2 | 12-22, 12-23 |
| Prince William County | Human Services Program Manager | 2 | 12-16, 12-22 |
| Micron | HR Applied AI Engineer | 2 | 12-16, 12-21 |
| Capital One | AI Engineer 5 | 2 | 12-16, 12-21 |
| Capital One | Data Engineer 4 (Manager, IC) | 4 | 12-16, 12-18 |

- Micron's two posts (JR117807 and JR120514) have the same title, the same three places and the same minimum of "8 - 10+ years". Only the top of the pay range changed, from $227,000 to $302,000. Both were triaged, 5 days apart.
- Some of these may be separate openings and not reposts. The detector cannot tell. For Greenhouse jobs, `internal_job_id` can (section 3.5).

**Form systems.** 131 drafts name the form's system. The most common are Greenhouse (41), Ashby (24), Workday (13), Lever (7), iCIMS (5) and BambooHR (5). So half of the forms are on the two systems whose AI features are best documented below.

**Pay.** 28 of the 124 applications marked Applied name no pay figure in the tracker. 26 of them mention remote work, and 4 name a place in Virginia (some name both). The pay rules in `tools/job-rules.mjs` already read a single figure as well as a range, so the Virginia law needs no change there.

**career-ops tools that the routine does not use:**

- `detect-reposts.mjs`, above.
- `close-stale.mjs` closes Applied rows that have been silent longer than a chosen number of days. It is a dry run unless `--confirm` is given.
- The `calibrate` mode compares the scores with real outcomes. It needs outcomes first; the first count is due on January 6 (`research/60`).
- `salary-gap.mjs` has a place for pay estimates from third parties, marked unverified.
- `templates/benchmarks.yml` puts a typical first reply at about 7 days (5 to 14), but calls that figure an estimate with no published source.

## 3. What the research found

### 3.1 Rules reject; AI scores sort

- **Greenhouse Talent Matching** is an add-on that the employer turns on. In the first review stage, it sorts applicants into Strong, Good, Partial or Limited, by fit to a calibration that the hiring team sets: required skills, relevant experience, job titles, and optionally industry and a minimum number of years. Related terms count, and several CV terms can map to one skill, so more synonyms do not raise the match. "Needs manual review" marks people the AI did not evaluate, for example because their CV could not be read. Greenhouse says that the feature never rejects or advances anyone by itself. Verified 3-0 twice, high confidence. The last point is the vendor's own statement.
- **Greenhouse rules do reject.** On the Plus and Pro tiers, application rules can reject on yes/no, single-select and multi-select answers. Since September 2026, a post can also stop at an application limit. The reviewers found these pages while checking; they were not voted on separately.
- **SmartRecruiters** rejects an applicant who picks an answer marked as a knock-out, as soon as the application is completed. The email can wait 1 hour (the default), 2 days or 5 days, or not go out at all. Verified 3-0 twice, medium confidence, because the only source is one undated SAP training lesson. A claim that only yes/no and dropdown questions can be knock-outs was rejected 0-3.
- A claim that Greenhouse's matching reads only the CV, so that form answers reach only people, was rejected 0-3. Treat form answers as read by machines too.
- **Checked live:** Greenhouse's "Retrieve a job" answer, which `tools/read-posting.mjs` already requests, gives each question's field type, whether it is required, and its answer options. The reader keeps only the label today.

What an applicant can do (inference):

- Read every closed question before drafting.
- Skip a posting when a truthful answer fails a stated hard requirement.
- When a rejection arrives about 1 hour, 2 days or 5 days after an application on SmartRecruiters, look at the closed answers before changing the CV. The timing fits a knock-out but does not prove one, because a person can schedule a rejection email too.

### 3.2 HiredScore grades on the required qualifications

- Workday HiredScore Spotlight grades applicants A to D. Meeting all the scoped required ("basic") qualifications gives A or B. The preferred qualifications only separate A from B and C from D. Since 2026-10-09, meeting all required and all preferred qualifications gives an A.
- Since August 2026, a large language model checks each qualification that a CV can show against the parsed CV, one at a time. Existing customers have to opt in; new customers on Workday's Unified Experience get it at once.
- HiredScore gives no grade without a CV, or for a file type it cannot read.

Verified 3-0 twice, high confidence. An applicant cannot see whether an employer uses HiredScore.

Inference: strong preferred skills cannot lift an applicant who misses one required qualification out of C or D. So each required qualification needs its own visible, true line, in a file that the parser reads.

### 3.3 Eightfold's match score

- Eightfold's own documents describe a score from 0 to 5 in half steps, for one candidate and one job. It ranks that job's applicants against the employer's calibration, where uploaded profiles of ideal candidates weigh most.
- It combines a comparison of the CV and the job by meaning with skill overlap, title progression and seniority fit, and likeness of industry and company.
- Eightfold says it never removes an applicant on the score. Its own Responsible AI paper shows a recruiter filtering at 3.5.

Verified 3-0 three times, high confidence. A class action (Kistler v. Eightfold, N.D. Cal. 4:26-cv-01768) alleges that low-ranked applicants are often discarded unseen. That is unproven, and no ruling was found as of early December 2026.

Inference: each score belongs to one job, so plain and conventional titles, visible progression and roles at the right level matter more than keywords. Micron's career site runs on Eightfold (`micron.eightfold.ai`).

### 3.4 Ashby scores past applicants again, and hides some

Ashby's AI Talent Rediscovery came out on 2026-05-07. It is on Ashby's higher plans, and the employer switches it on. It scores people already in the employer's Ashby database again, past applicants included, against the criteria that Ashby's AI uses for new applications. By default it hides these people:

- anyone below 51 percent of the criteria;
- anyone rejected in the last six months;
- anyone marked Poor Fit or Poor Interview Performance;
- anyone marked Candidate Ghosted. This counts only unanswered personal messages, not automated emails.

"Rejected by Candidate" (the person withdrew or declined) counts as a good sign. Verified 3-0 twice, high confidence. A claim about the order of its groups, including that a sourcing form or a hiring event puts a person first, was rejected 0-3.

Inference:

- Every application to an Ashby employer is also a standing entry in its pool.
- A rejection keeps a person out of that employer's default results for at least six months, so the best-fit job should go first.
- A reply to a recruiter, even a polite no, or a withdrawal instead of silence, keeps a person out of the Ghosted filter.

### 3.5 Greenhouse job IDs: reposts, sibling posts and talent pools

- **One job, several posts.** Each Greenhouse post has an `id` for the post and an `internal_job_id` for the job behind it, plus a free-text `requisition_id`. All three come in the plain jobs list. Verified 2-1, medium confidence.
  - One job can have several posts, with other titles, places and dates.
  - Checked live on five large boards (Stripe, Cloudflare, Okta, Databricks, GitLab): 2,549 posts were 2,341 jobs.
  - Of the 132 jobs with 2 or more posts, 84 had different titles, and 71 had posts more than 14 days apart. Matching by title would miss them, or mistake them for reposts.
- **Prospect posts.** "General Application" and "Join Our Talent Community" posts come back in the same list, with a null `internal_job_id`. That catches them more surely than title words. Verified 3-0, high confidence.
  - Some employers set up evergreen posts as normal jobs, so the title rule in `tools/job-rules.mjs` (`NO_OPENING`) is still needed.
  - A prospect post's `updated_at` is refreshed. `first_published`, which the sweep already prefers, is the date to trust.
- **AI notice.** Greenhouse posts also carry `include_ai_disclaimer`, `ai_disclaimer` and `ai_opt_out_request_url`. Verified 3-0, but a weak signal. On 15 boards, only Greenhouse's own posts had the flag set, and a false or missing flag does not mean that no AI is used. Nothing measured says whether opting out helps.
- The `application_deadline` field was empty on all 2,549 posts checked.

### 3.6 Pay laws: Virginia and Washington

- **Virginia.** Since July 1, 2026, Va. Code § 40.1-28.7:12 B 5 (2026 Acts chapters 996 and 1063) bars an employer from leaving the wage, salary or range out of any public or internal job posting. Verified 3-0 twice, high confidence. The date rests on the constitution's default date and on law-firm alerts.
  - A single figure is enough. There is no minimum size of employer, and a range must be set in good faith.
  - The Attorney General can seek up to $1,000 for a first violation and $5,000 for later ones. An applicant can sue only after written notice and 15 business days for the employer to fix the posting.
  - Whether it reaches remote jobs is not settled.
- **Washington.** The state's labor agency applies its pay-range rule to employers with 15 or more employees that recruit for jobs a worker in Washington could fill, remote jobs included (policy ES.E.2, revised 2026-11-17). That holds even when the posting says "no Washington applicants". Such a posting must show a range or a fixed wage, and a general description of benefits. Verified 3-0 twice, high confidence. It is agency guidance that no court has tested.
- DC and Maryland, which share the commuting market, were not checked.

### 3.7 Pay data for a posting that shows none

**BLS, May 2025, Washington-Arlington-Alexandria metro area** (released 2026-07-10, free through the BLS API). Verified 3-0 twice, high confidence:

| Occupation | 25th percentile | Median | Mean |
|---|---|---|---|
| Buyers and purchasing agents | $77,690 | $104,880 | $109,790 |
| Logisticians | $81,410 | $104,330 | $112,700 |
| Project management specialists | $95,150 | $127,030 | $129,050 |
| Management analysts | $101,400 | $126,830 | $145,310 |
| Business and financial operations, all | $79,750 | $105,260 | $117,440 |

- The figures cover all levels of experience. The area includes DC and parts of Maryland and West Virginia.
- The area pays about 32 percent more than the nation across all jobs, but only 16 to 23 percent more within these groups. So do not raise national figures by 32 percent.
- The target in `career-data/config/profile.yml`, $100,000 to $125,000, starts near the median for buyers and logisticians. For project management specialists and management analysts, it sits between the 25th percentile and the median.
- Technical occupations, such as support specialists, sales engineers and data scientists, were not pulled. The same API call gives them.

**Department of Labor visa filings** (LCA disclosure data, fiscal year 2026). Verified 3-0 twice, high confidence.

- Free Excel files list, for each filing, the employer, job title, occupation code, worksite and offered wage. For employers that file them, they show what the employer said it would pay for a similar title in Northern Virginia.
- These are wages the employer states as a floor, with thin coverage outside software.
- The files refused a download by script (HTTP 403). So they are for a look by hand, once a quarter.

### 3.8 What the research could not settle

- whether talent communities, job alerts, alumni networks or career centers lead to recruiter contact or interviews;
- how the questionnaires of Lever, iCIMS and Workday treat knock-out, years and salary questions;
- how answers about expected salary are used;
- whether public data show that an employer has HiredScore or Eightfold matching on;
- whether Virginia's rule covers remote jobs, and what DC and Maryland require;
- what plays the part of `internal_job_id` on Workday, Lever and Ashby;
- a valid way to test CV versions at this volume, and when to treat an application as dead.

On the last point: a standard power calculation (5 percent significance, 80 percent power) needs about 435 applications per version to tell a 5 percent response rate from 10 percent. It needs 199 to tell 10 from 20 percent, and 141 to tell 5 from 15 percent. The research made this calculation; the numbers were checked again for this note.

### 3.9 Claims that failed the check

Do not rely on these:

- that Greenhouse's matching reads only the CV, so form answers reach only people (0-3);
- the order and thresholds of Ashby's rediscovery groups, and that a sourcing form puts a person first (0-3);
- that SmartRecruiters knock-outs are limited to yes/no and dropdown questions (0-3);
- a version of the Greenhouse AI-notice claim built on the developer docs alone (0-3).

## 4. Changes to the system

The owner said yes to all six on 2026-12-24. Section 7 says what was built and what still waits.

1. **Show the possible gates.**
   - In `tools/read-posting.mjs`, keep each Greenhouse question's type, whether it is required, and its options. Keep `internal_job_id` too.
   - In the evaluation, list the required closed questions under "Possible gates", before a draft is made.
   - Later, do the same for SmartRecruiters and the other systems whose readers see the questions.
   - A small code change with tests. It needs no data from the owner.
2. **One line for each required qualification.**
   - In the CV step, check that every required qualification that the CV truly supports has one plain line in the posting's own terms. Use conventional titles and clear dates, and no lists of synonyms.
   - Once, run career-ops' `ats` mode on each CV template to confirm that the file parses.
   - A house rule in `career-data/modes/_custom.md`. It needs the owner's yes.
3. **One job, one target.**
   - After each scan, run `node detect-reposts.mjs --summary` in `career-ops/`. A repeated job gets the earlier decision instead of a new triage.
   - In the board sweep and in the cap per employer, group Greenhouse posts by `internal_job_id`.
   - List the prospect posts of target employers apart, as talent pools, instead of dropping them.
   - A change to code and to the daily routine. The routine needs the owner's yes.
4. **Ashby and recruiters.** Add to `_custom.md`:
   - At an Ashby employer, apply to the best-fit job first, and skip stretch jobs there.
   - When the owner pastes a personal message from a recruiter, draft a reply the same day, also for a polite no.
   - Withdraw instead of going silent.
   - It needs the owner's yes.
5. **Pay when none is shown.**
   - Save the BLS figures for the target occupations in the Washington metro area as a small data file, and refresh it once a year.
   - Give a posting with no pay its occupation's 25th percentile and median as an unverified estimate. `salary-gap.mjs` has a place for it.
   - Flag a Virginia posting with no figure, and look again for a pay field before using an estimate.
   - A look at the visa filings by hand for large employers is optional.
   - A small to medium change.
6. **Outcomes.**
   - Do not run CV experiments. Keep the CV file name in each draft, as now.
   - From January 6, when the first outcomes can be counted, use career-ops' `calibrate` mode to see whether the scores predict replies. As with `tools/results.mjs`, what it shows stays out of tracked files.
   - Close silent applications with `close-stale.mjs` only if the owner wants it, after a number of days the owner picks. The research gives no evidence for any number.

## 5. Questions for the owner

1. Build changes 1, 3 and 5 (form questions, repeated jobs and pay)? They change code and the daily routine, not the owner's answers.
2. Add the rules of changes 2 and 4 to the house rules?
3. Should silent applications be closed after some number of days, and after how many?

## 7. Done on 2026-12-24

The owner answered questions 1 and 2 with "yes, do all of them". Question 3 is still open.

1. **Form questions.**
   - `tools/read-posting.mjs` keeps each Greenhouse question that is required and answered from a list, with its choices (`gates`). It also keeps the job number (`jobId`) and marks prospect posts.
   - `node tools/form-gates.mjs <link>` prints those questions in the terminal and writes no file. On 2026-12-24 it found 6 such questions on a Twilio form and none on Litify's.
   - One change from the plan above: the list goes into the private draft, not the tracked report. The drafts already keep the form's questions out of git, and a list of questions in a public report next to a skip could show an answer.
   - Other systems: the tool says to read the questions on the form.
2. **One line for each required qualification.** A house rule in `career-data/modes/_custom.md`. career-ops' `verify-ats.mjs` read three recent CVs (205 to 207): each scored 89 of 100 and passed. Its two warnings need no change. One is a fallback font at the end of the list, and the other is a style that hides only an empty block.
3. **One job, one target.**
   - `tools/prescreen.mjs` gives a job the earlier decision when a person or a model turned down the same job under another link in the last 90 days: same employer, same title and the same place. It names the old link and does not copy the old reason. On 2026-12-24 it could match 525 earlier decisions in `pipeline.md` to an employer, a title and a place.
   - Greenhouse posts that share a job number count as one job: in a run, against the tracker and against `pipeline.md`. `tools/job-ids.mjs` keeps the numbers in the cache, which is not in git. A first fill read 78 links: 75 gave a number and 3 were closed.
   - A prospect post is never offered as a job. The board sweep lists those of 117 target boards in `career-data/data/talent-pools.md`: the 83 Greenhouse boards in `portals.yml` and the others in the tracker.
   - The daily routine in `AGENTS.md`, `README.md` and `_custom.md` now runs `node detect-reposts.mjs --summary` after each scan.
4. **Ashby and recruiters.** House rules in `_custom.md`.
5. **Pay when none is shown.**
   - `node tools/pay-benchmarks.mjs --refresh` wrote `career-data/data/pay-benchmarks.tsv` from the BLS API: 16 occupations, May 2025, Washington metro area. The four figures for buyers, logisticians, project management specialists and management analysts in section 3.7 match the file.
   - `tools/prescreen.mjs` adds the 25th percentile and the median to a posting without pay, marked as an estimate, when the title plainly fits one occupation. Titles such as data analyst, customer support, customer success and DevOps get no estimate, because they fit several occupations or none.
   - A Virginia posting without pay gets a note to look again for a pay field.
   - The visa filings were not looked at.
6. **Outcomes.** House rules in `_custom.md`: no CV experiments, and `node calibrate.mjs` weekly from 2027-01-06, with its output kept out of tracked files. `close-stale.mjs` was not run. It waits for the owner's number of days (question 3).

`node tests/job-tools-test.mjs` passed 270 checks, 27 of them new.

## 6. Sources

Verified claims came from these:

- Greenhouse: [Talent Matching FAQ](https://support.greenhouse.io/hc/en-us/articles/41131886674075), [Talent Matching](https://support.greenhouse.io/hc/en-us/articles/41396009937307), [auto-reject rules](https://support.greenhouse.io/hc/en-us/articles/360000653472), [Job Board API](https://docs.greenhouse.io/job-board.html) and [Harvest API](https://docs.greenhouse.io/harvest.html)
- Workday: [HiredScore release notes, 2026-08-05](https://doc.workday.com/hiredscore/en-us/workday-hiredscore/hiredscore-release-notes/2026/august/wednesday--5th-august.html.html)
- Eightfold: [engineering blog on talent matching](https://eightfold.ai/engineering-blog/ai-powered-talent-matching-the-tech-behind-smarter-and-fairer-hiring/), and the [Kistler v. Eightfold complaint](https://www.classaction.org/media/kistler-et-al-v-eightfold-ai-inc-complaint.pdf), which quotes Eightfold's own documents
- Ashby: [AI Talent Rediscovery product update](https://ashbyhq.com/product-updates/ai-talent-rediscovery) and [help article](https://docs.ashbyhq.com/ai-talent-rediscovery)
- SAP Learning: [SmartRecruiters, creating rejection screening questions](https://learning.sap.com/courses/smartrecruiters-for-sap-successfactors-administration/creating-rejection-screening-questions_ed2425b9-fd44-4e3d-ab8b-e96adca1c225)
- Virginia Code: [§ 40.1-28.7:12](https://law.lis.virginia.gov/vacode/title40.1/chapter3/section40.1-28.7:12/) and [§ 40.1-2](https://law.lis.virginia.gov/vacode/title40.1/chapter1/section40.1-2/)
- Washington Department of Labor and Industries: [policy ES.E.2](https://lni.wa.gov/workers-rights/_docs/ES.E.2.pdf) and its [revised copy](https://lni.wa.gov/workers-rights/_docs/ese-2.pdf)
- US Department of Labor: [OFLC performance data](https://www.dol.gov/agencies/eta/foreign-labor/performance), [LCA record layout, FY2026 Q4](https://www.dol.gov/sites/dolgov/files/ETA/oflc/pdfs/FY26Q4/LCA_Record_Layout_FY2026_Q4.pdf) and [OFLC wage search](https://flag.dol.gov/wage-data/wage-search/)
- BLS: [Occupational Employment and Wages in Washington-Arlington-Alexandria, May 2025](https://www.bls.gov/regions/mid-atlantic/news-release/2026/occupationalemploymentandwages_washingtondc_20260710.htm)

These were fetched too, but none of their claims was among the 25 that were checked:

- [Lightcast job posting analytics methodology](https://kb.lightcast.io/en/articles/6957446-job-posting-analytics-jpa-methodology), [BFI working paper on application flows](https://bfi.uchicago.edu/working-paper/application-flows/), [MDPI Information 17(3):233](https://www.mdpi.com/2078-2489/17/3/233), [Federal Register document 2026-23370](https://public-inspection.federalregister.gov/2026-23370.pdf), [Virginia Works WARN notices](https://www.virginiaworks.gov/warn-notices)
- [LinkedIn white paper on its hiring assistant](https://business.linkedin.com/content/dam/lem/business/en/hire/ai-transparency/liha-white-paper.pdf), [Greenhouse help article 51004677097627](https://support.greenhouse.io/hc/en-us/articles/51004677097627), [PubMed 36107999](https://pubmed.ncbi.nlm.nih.gov/36107999/), [Workday HiredScore AI for Recruiting](https://doc.workday.com/admin-guide/en-us/workday-feature-descriptions/workday-hiredscore/hiredscore-ai-for-recruiting.html), [Gem 2026 recruiting benchmarks, key takeaways](https://vercel.gem.com/blog/key-takeaways-from-the-2026-recruiting-benchmarks-report)
- [Kline, Rose and Walters (2021)](https://eml.berkeley.edu/~pkline/papers/Kline,%20Rose,%20Walters%20%282021%29.pdf), [Ashby recruiting operations benchmarks](https://www.ashbyhq.com/talent-trends-report/reports/recruiting-operations-benchmarks-talent-trends?view=full), [Scoutify on how long it takes to hear back](https://scoutify.com/blog/how-long-to-hear-back-after-applying/)

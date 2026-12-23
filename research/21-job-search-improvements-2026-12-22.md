# 21. What to improve in the job search, 2026-12-22

Written on 2026-12-22 to answer the owner's question: "what else can we improve my job search repo setup and strategy". It has two parts:

- **Web research.** The deep-research workflow ran 5 search angles and fetched 23 sources. It pulled 114 claims from them, and three independent reviewers checked the 25 most useful claims. 20 held up and 5 were rejected.
- **The repository's own data,** read on 2026-12-22 with career-ops' read-only tools (`stats.mjs`, `filter-audit.mjs`, `followup-cadence.mjs`) and the tracker.

How to read it:

- "Verified" means the claim held up in that check; the vote is given as checkers for and against.
- "Inference" marks a step from the evidence to this search that the sources do not state.
- Almost every number comes from companies that sell hiring software (Ashby, Gem, Greenhouse, Huntr). These are primary data about their own platforms, but their customers lean toward tech employers. Every gap they show is a correlation, not proof of cause.

Personal details are left out because the repository is public. The owner's limits are in `career-data/modes/_profile.md` and `career-data/config/profile.yml`.

## 1. The short answer

Ranked by strength of evidence and by how much each could change:

1. **Ask for referrals on the best jobs.** Verified, high confidence. Nothing else in the research shows a gap this large: 40% of referred candidates reached an interview, against 3% of cold applicants (Ashby). Today every application goes in cold, and no contacts are on record.
2. **Record what happens after each application.** From the repository. 75 applications are marked Applied. The only outcome on record is Clipboard's invitation to a take-home assessment (2026-12-22), and it sits in a note: the row's status still says Applied, so career-ops' tools count no outcomes at all. The one job known to have reached interviews, AWS Support Engineer II, has no tracker row. Without outcomes, there is no way to tell whether any other change works.
3. **Judge the search against a baseline, and give it time.** Verified, high confidence. A cold application reaches a first interview about 3% of the time. US roles take 62 days to fill on average, and the oldest applications here are 6 days old, so it is too early to judge.
4. **Keep applying widely, but cap applications per employer.** Verified, medium and high confidence. More applications still add interviews, but each one is worth less; this fits the owner's rule since 2026-12-22 of no daily cap. Some applicant tracking systems let an employer block people who apply too often, and Navy Federal already has 4 applications from this search.
5. **Keep the writing specific, and do not add more automated keyword-matching.** Verified, medium confidence. Tailoring done with AI has lost much of its value as a signal. The current drafts are specific, which is the right direction.
6. **When scores tie, prefer hybrid jobs near home over remote-only ones.** Verified, medium confidence, one vendor. Remote-only jobs had the lowest interview rate in Huntr's data.

The setup fixes in section 5 are smaller:
- clean up the title filter;
- add the employers the scans keep running into;
- slow the directory sweep down;
- record each posting's date.

### Done on 2026-12-22, evening

The owner said "go and improve it". These changes are now in place:

- **House rules** (`career-data/modes/_custom.md`, `career-data/modes/_profile.md`, `AGENTS.md`, `README.md`): no daily cap; at most 2 applications to one employer in any 30 days, unless the owner says yes to more; and a daily title review.
- **Title review tool:** `node tools/title-review.mjs` lists the jobs the title filter dropped that day in Northern Virginia or remote US. On the 2026-12-22 scan it listed 66 jobs, including the 3 Apply jobs the manual review found that day.
- **Title keywords** (`career-data/portals.yml`): 12 added: Project Manager, AI (whole word), Systems Engineer, Client Success, DevOps, Product Operations, Quality Engineer, IT Analyst (whole phrase), Technology Analyst, Fraud, Delivery Consultant and Product Analyst. By a rough count, on 2026-12-21 and 2026-12-22 they would have kept about 50 more local or remote-US jobs, about 25 a day to triage. 9 keywords that a shorter keyword already covers were removed. The other keywords that never matched stay: most were added on 2026-12-18 and have had only a few days to match.
- **Tracker:** Clipboard (row 58) is now Assessment, and the AWS application has row 117 with status Interview. `stats.mjs` now counts both.

Still open: a referral step (it needs names from the owner), a weekly outcomes check-in, and a slower Greenhouse sweep.

## 2. What the repository's own data show

Read at about 4:20 PM on 2026-12-22. Another session was submitting applications during the afternoon, so the counts were still rising.

| Measure | Value | Where it comes from |
|---|---|---|
| Applications marked Applied | 75. The notes give the date for 70: 4 on 12-16, 8 on 12-17, 20 on 12-18, 2 on 12-21 and 36 on 12-22 | `career-data/data/applications.md` |
| Replies, interviews or rejections recorded | 0 in the status column. One in the notes: Clipboard invited the owner to a take-home assessment on 2026-12-22 (row 58, status still Applied) | `stats.mjs`, `applications.md` |
| Follow-ups logged | none (there is no follow-ups file) | `stats.mjs`, `followup-cadence.mjs` |
| Contacts on record | none | `career-data/data/` has no contacts file |
| AWS Support Engineer II (Amazon job 10624392) | Reached technical interviews (`AGENTS.md`), but has no tracker row | `applications.md` has no Amazon row |
| Employers with more than one application | Navy Federal 4; Vultr, Loudoun County, Hilton and BJAK 2 each | `applications.md` |
| Remote-only share | About 44 of 75 by a rough read of the notes; 15 hybrid or on site; 16 unclear | `applications.md` notes |
| Days from posting to application | Known for only 25 of 75. Median 11 days; range from the same day to over 60 | `applications.md` notes |
| Companies the scanner reads | 231 enabled. 67 (29%) have ever produced a job that passed the filters, and 19 have been unreachable for 3 or more runs | `stats.mjs`, scan output |
| Title filter | Removes 99.5% of the jobs found. 18 of its 108 keywords have never matched, and 8 match only jobs that another keyword also catches | `stats.mjs`, `filter-audit.mjs --summary` |
| Citizenship or clearance wording | About 71 of 239 Northern Virginia postings read on 12-21 and 12-22 (30%), against 18 of 233 elsewhere, mostly remote (8%). This is a rough text match over the triage results | the triage results behind the two daily reports |
| Wording repeated across drafts | Across 90 drafts, no cover-letter sentence appears in 5 or more; only form notes repeat | `career-data/application-drafts/` |

## 3. What the research found

### 3.1 Referrals beat cold applications by a wide margin

Verified, high confidence (votes 3-0, 2-1 and 3-0).

- **Ashby's referrals report** (over 38 million applications, 2021 to 2024): share of each kind of applicant who reached an interview.
  - Agency 42%, internal 42%, referral 40%.
  - Sourced by a recruiter 25%.
  - Cold (inbound) 3%.
- **Ashby's 2026 benchmarks:**
  - 52% of referred candidates passed the recruiter screen, against 35% of all candidates.
  - At later stages the two groups are almost equal. The referral advantage is mostly at the first screen.
- **Gem's 2026 benchmarks** (165 million applications): referred candidates were hired at 11 times the rate of inbound ones.
- **Caveat:** referred candidates arrive already vetted by an employee. So 11 to 13 times is not what one person gains by asking for a referral; that lift is unknown.
- Sources: [Ashby referrals](https://www.ashbyhq.com/talent-trends-report/reports/referrals?read=full), [Ashby 2026 benchmarks](https://www.ashbyhq.com/talent-trends-report/reports/recruiting-operations-benchmarks-talent-trends?view=full), [Gem 2026](https://www.gem.com/blog/key-takeaways-from-the-2026-recruiting-benchmarks-report).

### 3.2 What a cold application yields

Verified, high confidence (3-0, 3-0).

- **Greenhouse's Fall 2026 Hire Standard** (161.8 million US applications through August 2026, taken from its own records, not a survey):
  - Out of 1,000 applications, 75 were screened, 32 reached a first interview and 5 were hired.
  - An average US role took 62 days to fill.
- **Gem:**
  - About 8% of applicants pass the first screen, and 0.5% get an offer.
  - For cold applications alone, the offer rate works out to about 0.28%. This is derived arithmetic; Gem does not state it.
- **Ashby:** the offer rate for cold applications was 0.2% in late 2024.
- **Technical roles convert below average.** In Gem's data the hire rate is 0.2% for engineering and 0.1% for data science, against 0.8% for operations and 0.7% for customer support.
- **Inference:** at about 215 applications a month, average rates would give about 5 to 7 first interviews and fewer than one offer a month.
- Sources: [Greenhouse release](https://www.greenhouse.com/newsroom/nine-in-ten-employers-believe-theyve-turned-away-real-candidates-as-ai-floods-job-applications), [Greenhouse benchmarks](https://www.greenhouse.com/recruiting-benchmarks), Gem and Ashby as in 3.1.

### 3.3 Cold applications have worsened, but each one leaves a record

Verified, medium confidence (2-1, 3-0).

- **Ashby:** offers per cold application fell from 0.7% in 2021 to 0.2% in 2024.
- **Gem:** 46% of the hires that recruiters sourced themselves were people already in the employer's own database, from an earlier application or contact. In 2021 the figure was 26%.
- **Inference:**
  - Apply under one name and one email everywhere, so the records link up.
  - Keep the LinkedIn profile current, using the job titles being targeted.

### 3.4 More applications: more interviews in total, fewer per application

Verified, medium confidence (3-0, 2-1).

- **Huntr's tracker data** (people log their own applications), by applications sent in a quarter:
  - 11 to 20 applications: interviews on 8.1% of them.
  - 100 or more: interviews on 2.9%.
  - Even so, 72% of the 100-plus group got at least one interview, against 48% of the 11-to-20 group.
- **The same people, comparing their own weeks:**
  - In weeks at three or more times their usual volume, the interview rate fell from 9.5% to 5.6%.
  - Interviews per month rose from 0.7 to 2.9.
- **Limits of the data:**
  - Nothing covers about 50 applications a week. The busiest weeks observed averaged 17.5.
  - In Huntr's small survey of 68 people using auto-apply tools:
    - 9% got more interviews;
    - 49% about the same;
    - 25% fewer;
    - 18% were not sure.
- Sources: [Huntr Q2 2026](https://huntr.co/research/job-search-trends-q2-2026), [Huntr Q3 2026](https://huntr.co/research/job-search-trends-q3-2026).

### 3.5 Tailoring with AI is a weaker signal than it was

Verified, medium confidence (five 3-0 votes).

- **Two studies of Freelancer.com** looked at what happened after the site added a one-click AI cover-letter writer:
  - Cui, Dias and Ye: the link between a tailored cover letter and a callback fell by 52%.
  - Galdin and Silbert: before AI writers, much more tailoring went with 30 to 40% better odds of being hired. Afterwards it went with about 10% better odds.
- **Greenhouse's 2026 survey of employers:**
  - 90% of US employers believe they have turned away real candidates whose applications looked fake or written by AI.
  - Only 34% think it happens often.
- **Caveats:**
  - The two studies cover freelance gig markets, not US salaried hiring.
  - The survey measures what employers believe, not how often it actually happens.
- Sources: [Cui, Dias and Ye](https://arxiv.org/abs/2509.25054), [Galdin and Silbert](https://arxiv.org/abs/2511.08785), the Greenhouse release in 3.2.

### 3.6 Clear writing helps a little; tailoring each resume is unproven

Verified, medium confidence (3-0, 3-0).

- **A randomized experiment** (Wiles, Munyikwa and Horton; Management Science, 2025; 480,948 new jobseekers in 2021):
  - People given grammar and clarity help were 8% more likely to be hired.
  - The gain was concentrated among the weakest writers.
  - The experiment ran before ChatGPT.
- **Huntr:**
  - Resumes tailored with its own tool got interviews on 5.71% of applications, against 3.09%.
  - Huntr says the gap shrinks sharply when the same person's applications are compared, but gives no figure.
- Sources: [NBER w30886](https://www.nber.org/papers/w30886), [Management Science](https://doi.org/10.1287/mnsc.2024.04528), Huntr Q2 2026.

### 3.7 Employers can block people who apply too often

Verified, high confidence (3-0, 3-0).

- Ashby lets employers set three kinds of block:
  - a candidate who applies more than a set number of times within a set number of days;
  - a rejected candidate reapplying to the same role within a set number of days;
  - a rejected candidate reapplying to any role within a set number of days.
- Earlier applications are matched by email address.
- Each employer chooses its own thresholds, and none are published.
- Reviewers saw similar features in Greenhouse, Lever and Recruitee but did not check them.
- Sources: [Ashby announcement](https://www.ashbyhq.com/product-updates/new-feature-application-limits), [Ashby docs](https://docs.ashbyhq.com/application-limits).

### 3.8 Remote-only jobs had the lowest interview rate

Verified, medium confidence (3-0).

- In Huntr's 2026 data, the same people got interviews on 3.4% of remote-only applications, against 5.5% for hybrid or on-site ones.
- Remote-only came last in every quarter of 2026.
- **Caveats:**
  - Only one vendor reports this.
  - Bigger applicant pools for remote jobs may explain it, and that would still apply here.
- Source: Huntr Q3 2026.

### 3.9 Employer sites did slightly better than job boards

Verified, low confidence (2-1).

- For the same people, interview rates were:
  - employer career sites 6.2%, against job boards 4.9%;
  - applicant tracking system pages 5.3%, against job boards 4.6%.
- This fits the rule already used here: confirm each job on the employer's own page and apply there.
- Source: Huntr Q3 2026.

### 3.10 What the research could not settle

No claim held up on any of these:
- whether applying in the first days after a posting goes up helps;
- reply rates for cold messages to recruiters or hiring managers;
- follow-up timing;
- myths about applicant tracking systems, keywords and formatting;
- the terms and rate limits of public job-board feeds from Greenhouse, Lever, Ashby, Workday and iCIMS;
- which Northern Virginia employers hire for these roles without a clearance.

Several reviewers ran out of search budget, so evidence against the claims that did hold up was not fully searched either.

### 3.11 Claims that failed the check

Do not rely on these:
- that AI writers doubled the number of applications per posting (0-3);
- that resumes covering more than about 60% of a posting's keywords get fewer interviews (0-3);
- Resume Genius's survey figures on why resumes are filtered out and on spotting AI writing (two claims, both 0-3);
- that the writing-help experiment found no effect on interviews (0-3).

## 4. Strategy changes

Each item says what to do, why, and what it needs. None of them sends anything: the owner sends every message and submits every application (`AGENTS.md`).

### 4.1 A referral step for the best jobs (3.1)

- For each Apply job scoring 4.0 or more (or the day's top 5), look for a person who could refer the owner: a first-degree LinkedIn connection, a former colleague, or someone from the owner's schools.
- Draft a short note for the owner to send. It says what the job is, why the owner fits and where the posting is. Apply at the same time; do not wait for a reply.
- Where the names go: career-ops reads contacts from `career-data/data/contacts.tsv`. This repository's `.gitignore` keeps that file out of git, because it holds other people's details. `linkedin-import.mjs` can read the owner's own LinkedIn data export.
- Inference: the referral advantage sits at the first screen, so a few referrals a week may be worth more than the last 20 cold applications. How much one referral helps one person is not known.
- Needs the owner: who they know, and whether they want to ask.

### 4.2 Record outcomes every week (3.2, section 2)

- Once a week, the owner names the employers that replied, rejected or invited, or pastes their emails. With the owner's OK (`AGENTS.md` asks first), record them with `set-status.mjs` or `outcome.mjs`. `reply-watch.mjs` can sort pasted replies.
- Add the AWS application to the tracker, and set Clipboard's status to match its take-home invitation, so the tools count both.
- Track recruiter screens and first interviews separately. Greenhouse's baselines per application are about 7.5% and 3.2%.
- **When to change course** (inference from the research's arithmetic):
  - Wait until about 150 cold applications are at least 4 weeks old.
  - At that point, if the true first-interview rate were 3%, getting 0 or 1 first interviews would happen only about 6% of the time. So 0 or 1 would be a real signal to change course: more referrals, fewer role families, a rewritten CV.
  - Technical roles convert below average (3.2), so treat 2 or 3 interviews at that point as roughly normal.
  - Before then, the counts are mostly noise.

### 4.3 Volume, with a cap per employer (3.4, 3.7)

- **Daily count:** since 2026-12-22 the owner's rule is no daily cap: apply wherever there is a chance (section 7.3 of the 2026-12-22 report). The research supports this, because total interviews kept rising with volume (3.4). Each extra application is worth less, so the per-employer cap below matters more.
- **Per employer** (inference; the real thresholds are unknown):
  - At most 2 applications in 30 days, unless the jobs are clearly in different teams.
  - After a rejection, wait before applying to that employer again.
  - Navy Federal has 4 applications now. Coinbase states its own limit of 3 in 6 months (2026-12-21 report).
- **Measure it:** record the interview rate by score band, to see where extra applications stop paying.

### 4.4 Writing (3.5, 3.6)

- Keep one clean base CV for each role family. Tailor by hand only for the top jobs.
- In drafts, name real systems, give numbers and link to work. Avoid generic AI phrasing.
- The 90 drafts so far repeat no cover-letter sentences, so they already avoid boilerplate. Keep it that way.

### 4.5 Location (3.8, section 2)

- When two jobs score the same, apply to the hybrid one near home first.
- The local trade-off: about 30% of the Northern Virginia postings read on 12-21 and 12-22 failed on citizenship or clearance wording, against 8% elsewhere. Local jobs take more screening.
- Optional rubric change: add 0.2 to a hybrid or on-site job within commuting range. That is the owner's call.

### 4.6 Apply on the employer's own site (3.9)

This is already the rule (confirm at the employer, then use the employer's link). No change is needed.

## 5. Setup changes

1. **Title filter** (`career-data/portals.yml`).
   - `filter-audit.mjs --summary` lists 18 keywords that never matched (for example Project Analyst, NOC, Tableau, Operations Research) and 8 that add nothing.
   - The title reviews on 12-21 and 12-22 found 17 Apply jobs that the filter had dropped.
   - Add the missing keywords listed in section 5 of the 2026-12-21 report and section 4 of the 2026-12-22 report, and drop the dead ones. This needs the owner's yes.
2. **Employers.**
   - Only 67 of 231 enabled companies have ever produced a match, and 19 have been unreachable for 3 or more runs.
   - `discover-new-companies.mjs` lists employers the scans keep running into. `discover-ats.mjs` then finds their job boards, shows a preview, and writes `portals.yml` only after a yes.
   - The 28 Built In employers from 12-21 can be added the same way.
3. **Directory sweep.**
   - Greenhouse refused the sweep on 12-21 and 12-22 (HTTP 429, and on 12-22 also HTTP 403). The sweep uses career-ops' fixed 6 requests at a time.
   - iCIMS job sites have had no address since 12-21.
   - The research fetched the public job-board documentation (Greenhouse, Lever, Ashby, the iCIMS XML feed, Workday's site terms), but no claim about their limits or terms held up. There is no safe rate to aim for.
   - Option: a slower Greenhouse sweep that stops at the first refusal. This needs a change to career-ops.
4. **Dates.** Record the posting date and the date the scan first saw the job in every tracker row; today only 25 of 75 have them. That would let the repository measure whether applying early helps, which the research could not settle.
5. **Outcome tools.** career-ops already has `outcome.mjs`, `followup-cadence.mjs`, `funnel-velocity.mjs`, `analyze-patterns.mjs` and `reply-watch.mjs`. They read the status column, so they have nothing to work with until outcomes are recorded there, not only in notes (4.2).
6. **Follow-ups.** `followup-cadence.mjs` marks the 12-16 applications as due for a follow-up on 12-23. But most applications have no named person to write to, and the research found no verified evidence on follow-up timing. Follow up only where there is a person, and only with the owner's yes.

## 6. Questions for the owner

1. Who could refer you at the employers on the current Apply lists? Do you want referral drafts for the jobs scoring 4.0 or more?
2. Will you report replies and rejections once a week (or paste them), so they can be recorded?
3. Should the AWS application get a tracker row?
4. Should there be a cap per employer, for example 2 applications in 30 days?
5. When scores tie, should local hybrid jobs go first, or should the rubric change?

Still open from the daily reports: the title keywords, a slower Greenhouse sweep, M.C. Dean "Staff" titles, the 3.5 bar and the Amazon rule.

## 7. Sources

Verified claims came from these:

- Ashby, [Referrals report](https://www.ashbyhq.com/talent-trends-report/reports/referrals?read=full) and [2026 Recruiting Operations Benchmarks](https://www.ashbyhq.com/talent-trends-report/reports/recruiting-operations-benchmarks-talent-trends?view=full)
- Ashby, [application limits announcement](https://www.ashbyhq.com/product-updates/new-feature-application-limits) and [help docs](https://docs.ashbyhq.com/application-limits)
- Gem, [2026 Recruiting Benchmarks key takeaways](https://www.gem.com/blog/key-takeaways-from-the-2026-recruiting-benchmarks-report)
- Greenhouse, [2026 employer survey release](https://www.greenhouse.com/newsroom/nine-in-ten-employers-believe-theyve-turned-away-real-candidates-as-ai-floods-job-applications) and [recruiting benchmarks](https://www.greenhouse.com/recruiting-benchmarks)
- Cui, Dias and Ye, [arXiv 2509.25054](https://arxiv.org/abs/2509.25054)
- Galdin and Silbert, [arXiv 2511.08785](https://arxiv.org/abs/2511.08785)
- Wiles, Munyikwa and Horton, [NBER w30886](https://www.nber.org/papers/w30886), published in [Management Science](https://doi.org/10.1287/mnsc.2024.04528)
- Huntr, [Job search trends Q2 2026](https://huntr.co/research/job-search-trends-q2-2026) and [Q3 2026](https://huntr.co/research/job-search-trends-q3-2026)

These were fetched, but no claim from them held up:

- [Fortune on Greenhouse's CEO](https://fortune.com/2026/07/27/greenhouse-ceo-daniel-chait-ai-doom-loop-job-seekers-spam-interview-applications-unemployment/)
- [Enhancv on whether ATS rejects resumes](https://enhancv.com/blog/does-ats-reject-resumes/)
- [Resume Genius survey](https://resumegenius.com/blog/job-hunting/hiring-insights-report)
- [Kickresume experiment](https://www.kickresume.com/en/press/job-application-experiment/)
- The public job-board docs: [Greenhouse](https://docs.greenhouse.io/job-board.html), [Lever](https://github.com/lever/postings-api), [Ashby](https://developers.ashbyhq.com/docs/public-job-posting-api), [SmartRecruiters](https://developers.smartrecruiters.com/docs/customer-overview), [Workday site terms](https://www.workday.com/en-us/legal/site-terms.html), [iCIMS XML feed](https://developer-community.icims.com/platform/services/standard-xml-feed-job-boards)
- Three Northern Virginia labor reports: [GO Virginia Region 7 talent pipeline](https://cra.gmu.edu/wp-content/uploads/2026/03/GoVA-Region-7-Talent-Pipeline-Report.pdf), [Virginia Works, Washington-Arlington-Alexandria](https://virginiaworks.gov/wp-content/uploads/2026/04/Washington-Arlington-Alexandria-VA-part.pdf), [George Mason brief on data centers](https://care.gmu.edu/wp-content/uploads/STEP_Brief_05_Data_Centers_2026-09-03.pdf)

# Application draft: Align Communications, Procore Administrator

Draft only. Nothing has been submitted. Review every answer before you apply.

## Header

| Field | Value |
|---|---|
| Company | Align Communications (Align) |
| Role | Procore Administrator |
| Job ID | Greenhouse job 5265951007; requisition (Req ID) 2492 - 2 |
| Posting | https://job-boards.greenhouse.io/align46/jobs/5265951007 |
| Apply button | On the same Greenhouse page: the application form is below the job description (the "Apply" button at the top jumps to it). No sign-in or account is needed to see the form. |
| Closing date | None stated (Greenhouse `application_deadline` is empty). First published 2026-10-14, last updated 2026-11-18. Open on 2026-12-18 per the Greenhouse API. |
| Location | Sterling, VA, hybrid: "approximately 2 days per week in our Sterling, VA office." |
| Commute from Aldie, VA | Sterling is on your OK list (Loudoun County). The office address is not in the posting; check the drive for your start time in a map app. |
| Pay | "$100,000 to $115,000 (commensurate with experience)", full-time salaried, plus "performance-based bonuses". |
| Report | reports/029-align-communications-2026-12-18.md (score 3.1/5, Consider) |
| CV | output/029-align-communications-cv-yong-nan-chang-2026-12-18.pdf (HTML: same name, .html) |

**Before you apply:** the report scores this Consider (3.1). The job requires 4 to 6 years of hands-on Procore administration and construction accounting knowledge, and cv.md has neither. Decide whether a long shot at your target pay near home is worth one application.

## Form questions and answers

Read from the public Greenhouse API (`?questions=true`) on 2026-12-18. All 13 questions are listed; "required" is as the form marks it. The form also asks for your location (a location text box with a map lookup).

| # | Question | Required | Draft answer |
|---|---|---|---|
| 1 | First Name | Yes | Yong Nan |
| 2 | Last Name | Yes | Chang |
| 3 | Email | Yes | eclec.chang@gmail.com |
| 4 | Phone | Yes | (208) 346-2531 |
| 5 | Resume/CV (file upload or paste text) | Yes | Upload output/029-align-communications-cv-yong-nan-chang-2026-12-18.pdf |
| 6 | Cover Letter (file upload or paste text) | No | Paste the draft below after you edit it, or leave blank. |
| 7 | Mailing address: | Yes | **OWNER ANSWERS** the street line (not in your profile files): [street], Aldie, VA 20105 |
| 8 | LinkedIn Profile | Yes | linkedin.com/in/yong-nan-chang |
| 9 | How did you hear about this position? | Yes | Align's careers page (Greenhouse job board). |
| 10 | What are your salary expectations? (one text box) | Yes | $110,000 to $130,000. Note for you: the posted range is $100,000 to $115,000, so only $110,000 to $115,000 overlaps. This is your standard answer and the posted top is above $110,000, so no owner decision is required, but you may prefer to say "within your posted range" or about $100,000 (your target base). |
| 11 | Do you now or in the future require sponsorship for work authorization? (Yes / No) | Yes | No. (I will not require sponsorship now or in the future.) |
| 12 | Are you located within a commutable distance to Sterling, VA? (Yes / No) | Yes | Yes |
| 13 | Are you available to travel as needed? (Yes / No) | Yes | Yes. Your limit is up to about 30%. The posting states no travel amount; if it matters, ask the recruiter before you answer. |
| - | Location (text box, form location question) | Yes | Aldie, VA |

**Legally authorized to work in the US:** this form does not ask. If asked: Yes.

**Start date:** this form does not ask. If asked: available immediately.

**Years of experience:** this form does not ask. If a recruiter asks: **OWNER DECIDES** between the two true answers: your resume says 4+ years; about 3 years were full-time (Stampin' Up!, Volvo Cars, Yatta Ops), plus freelance work since August 2023. For this job, also say plainly that none of it is Procore administration or construction accounting.

**Compliance and demographic questions:** the API lists no demographic questions and a GDPR compliance entry that asks for no consent. The live job page carries Greenhouse's US EEOC (voluntary self-identification) block, so the live form will likely show gender, race or ethnicity, veteran status and disability questions. All of them are **OWNER ANSWERS**; leave blank here.

**Interview recording:** the posting says "some interviews may be recorded" and that candidates "will be informed in advance and asked to provide consent." That consent is yours to give or refuse when asked.

## Cover letter

The form has a Cover Letter field (optional). Draft for you to edit (about 220 words):

> Dear Align hiring team,
>
> I am applying for the Procore Administrator role (req 2492 - 2). I live in Aldie, so the hybrid schedule in your Sterling office is an easy commute.
>
> I will be direct: I have not administered Procore, and construction accounting is new to me. What I bring is the other half of this job: keeping data accurate as it moves between systems, and making it useful to the people who rely on it.
>
> - At Stampin' Up!, I built Spark ETL pipelines that load JSON from OAuth REST APIs into Azure Synapse Analytics, and cut validation time 50% with parallel automation scripts and Great Expectations data quality checks.
> - On a financial modeling platform for commercial real estate, I troubleshot lost rows in an extraction pipeline and raised rows read from a 300-unit rent roll from 40 to all 301. I developed a formula-driven Excel export verified against IronCalc recalculation.
> - I led a 4-engineer team as technical lead and product owner, turning requirements into specs, and I present to executives and stakeholders.
>
> Your posting asks for someone to own the Procore and Sage Intacct integration, streamline workflows, reconcile data, report to leadership, and train non-technical users. The integration, reconciliation, reporting and explaining are work I have done, and I would learn Procore's tools and your accounting workflows quickly.
>
> Thank you for your consideration.
>
> Yong Nan Chang

**Fact check:** `verify-cv-facts.mjs` on the cover letter text alone passes. On this whole file it flags only figures that come from the posting or your profile, not CV claims: the pay figures ($100,000, $115,000, $110,000, $130,000), "2 days" (office days), "30%" (your travel limit), and "3 years" and "6 years" (the experience note and the JD's requirement). None of them appear in the CV or the cover letter.

## Gaps to be ready for

1. **Hands-on Procore administration (required, 4 to 6 years):** cv.md has none; it is the job's title and first requirement.
2. **Construction accounting (job costing, WIP, commitments, retainage):** cv.md has no accounting or construction work.
3. **Managing user permissions and Procore templates:** cv.md shows platform administration (Kubernetes, Crossplane self-service APIs) but no user-permission or access-control work.

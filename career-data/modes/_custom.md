# Custom Instructions -- career-ops

<!-- ============================================================
     THIS FILE IS YOURS. It will NEVER be auto-updated.

     Put your own house rules, custom workflows, and automations
     here -- anything you want the agent to ALWAYS do (or never do).

     This is for PROCEDURAL rules ("HOW I want things done").
     For WHO you are (archetypes, narrative, comp, negotiation),
     use modes/_profile.md instead. Keeping the two separate keeps
     each one readable.

     The agent reads this file alongside the system instructions;
     your rules here take precedence over the defaults, as long as
     they don't break the Data Contract (your files are never
     touched, and we never auto-submit an application for you).

     Because this is a user-layer file, anything you write here
     survives `node update-system.mjs`. Put customizations HERE,
     not in CLAUDE.md / modes/_shared.md / other system files --
     those get overwritten on update.
     ============================================================ -->

## House Rules

<!-- Rules the agent should always follow. Examples:
     - Always write evaluation summaries in British English.
     - Never include a photo in my CV (US / ATS-first market).
     - Cap each batch run at 20 listings unless I say otherwise.
     - If a report scores below 4.0/5, skip the cover letter. -->

From my setup prompt of 2026-12-15:
- Use plain English. No em dashes.
- Never invent a job link, job ID, pay figure, or CV fact. Only list postings you opened yourself. Mark any posting you could not confirm is still open.
- Link to the employer's own posting, not an aggregator.
- Check a fact before you rely on it, and ask me when one looks out of date.
- Before recording the status of an earlier application in the tracker, ask me to confirm it.

## Custom Workflows

<!-- Multi-step routines you run often, given a short name. Examples:
     - "weekly review": scan my saved portals, evaluate the new roles,
       then give me a one-paragraph summary of the top 3.
     - "prep <company>": pull the JD, generate STAR stories from
       article-digest.md, and draft 5 likely interview questions. -->

From the owner on 2026-12-18 ("We need to apply as many as possible, all the relevant and possible job. I'm open to anything that isn't a bad career."):
- **Broad daily search:** run the scanner, then search the wider sources listed in research_notes (LinkedIn and Indeed last 24 to 72 hours, Built In DC, Wellfound, Greenhouse, Lever, Ashby and Workday site: queries, data center operators, equipment vendors, Taiwanese and Chinese hardware firms, data center builders, local employers, and staffing firms with contract-to-hire roles). Confirm every posting on the employer's own page.
- **Sources the scanner cannot read** (added 2026-12-21 at the owner's request; details in `research_notes/job-search-2026-12-18/NEW-SOURCES.md`). Check these by hand during the broad search: NOVEC (secure7.saashr.com/ta/6202394.careers), M.C. Dean (mcdean.dejobs.org), Arlington County (arlingtonva.us/jobs, new jobs on Fridays), Northern Virginia Community College (jobs.vccs.edu), and Dice for Northern Virginia IT contracts. Read each Dice posting in full and check it against every hard limit. Added 2026-12-23 at my request (details in `research_notes/job-search-2026-12-23/NEW-SOURCES.md`, sections 2 and 5): VHC Health (careers-vhchealth.icims.com), NRECA (nreca.wd1.myworkdayjobs.com/External), PBS (vhr-pbs.wd115.myworkdayjobs.com/PBSCareers; it moved from wd5 by 2026-12-23, and the old address shows a Workday outage page) and EMCOR, which owns Dynalectric and Poole & Kent (careers-emcorgroup.icims.com). The scanner cannot read these four: the two Workday boards answer it with Cloudflare's bot check, and the two iCIMS host names had no address when tested on 2026-12-23.
- **Title review** (added 2026-12-22 at my request): after the scan, run `node tools/title-review.mjs` from the repository root. It lists the jobs the title filter dropped that day in Northern Virginia or remote US. Read the promising ones like any other posting. When one kind of title keeps producing good jobs, add it to `title_filter.positive` in `portals.yml`. On 2026-12-21 and 2026-12-22 this review found 17 Apply jobs.
- **Senior titles** (added 2026-12-29 at my request): the title filter still drops "Senior", so after the scan run `node tools/prescreen.mjs --dropped`. It opens the dropped jobs and keeps a Senior one only when the posting asks for 3 years or fewer. When a rule of mine changes, look back at the jobs that the old rule dropped (`--dropped --days 15`).
- **Local sites are part of every daily search** (added 2026-12-29 at my request): the sites under "Sources the scanner cannot read" are checked the same day, before applications start. The day's report names each one, with what it had or why it could not be read.
- **JazzHR reader** (added 2026-12-23 at my request): after the scan and before triage, run `node tools/jazzhr-sitemap.mjs` from the repository root. JazzHR hosts about 7,000 small employers' boards, and the scanner reads only the few named in `portals.yml`. The reader goes through JazzHR's sitemap and opens only the new links whose title passes the title filter. It applies the scanner's place, posting age and blacklist rules. The rest go to `pipeline.md` for triage, and the next run skips every job already checked. If JazzHR refuses its requests, it stops; run it again the next day.
- **Apply bar:** 3.5 and up is Apply; 3.0 to 3.4 is Consider and is listed for me.
- **Volume** (changed 2026-12-22): no daily cap. Apply wherever there is a chance. Prepare tailored CVs and form drafts in batches.
- **Cap per employer** (added 2026-12-22): at most 2 applications to one employer in any 30 days, unless I say yes to more. Some applicant tracking systems let an employer block people who apply too often (`research/21-job-search-improvements-2026-12-22.md`, section 3.7). Check the tracker before putting a job in a batch.
- **Batch approval:** show me each batch (job, score, and every form answer that is not already an approved standard answer) and submit only after I say yes to that batch. Consent, NDA and AI-evaluation checkboxes need my yes in that batch.

From the owner on 2026-12-24 ("yes, do all of them": the six changes in `research/77-job-search-improvements-2026-12-24.md`, section 4):
- **Form questions before a draft:** before drafting for a Greenhouse posting, run `node tools/form-gates.mjs <link>` from the repository root. It prints, in the terminal only, the required questions that are answered by picking from a list, with their choices. An employer's rules can reject on such an answer before a person reads the application. For other systems, read the questions on the form itself. Put the questions in the private draft with the other form questions, and compare them there with `private/career-profile/profile-private.md`. When a truthful answer would fail a requirement that the posting or the form states, do not draft, so the slot for that employer stays free. A tracked file never names a form question or an answer as the reason; what it may say follows the private profile.
- **One plain line for each required qualification:** when tailoring a CV, give each required qualification that the CV's facts truly support one plain line in the posting's own words. Use conventional job titles and clear dates. No lists of synonyms, no hidden text, and never a line that the CV facts do not support. Workday HiredScore grades on the required qualifications first, and Greenhouse matches by meaning, so synonyms add nothing (`research/77`, sections 3.1 and 3.2). The CV template parsed cleanly in career-ops' `verify-ats.mjs` on 2026-12-24.
- **Repeated jobs:** after each scan, run `node detect-reposts.mjs --summary` in `career-ops/`. A job posted again gets the earlier decision instead of a new triage. `tools/prescreen.mjs` does this by itself for a post with the same employer, title and place within 90 days, and for Greenhouse posts that share the number of their job (`tools/job-ids.mjs`). Two posts of one job are one application for the cap per employer. A Greenhouse prospect post ("Join our talent community") has no job behind it: the board sweep lists those of target employers in `career-data/data/talent-pools.md`, and joining one is my choice.
- **Ashby employers:** an application stays in the employer's Ashby pool, and when Ashby searches that pool again for a new job, it hides by default anyone the employer rejected in the last six months (`research/77`, section 3.4). So at an Ashby employer, apply to the best-fit job first, and skip stretch jobs there.
- **Recruiters:** when I paste a personal message from a recruiter, draft a reply the same day, also when the answer is a polite no. When I no longer want a job I applied to, draft a withdrawal instead of going silent. Ashby hides by default anyone who left a recruiter's personal message unanswered, and counts a withdrawal as a good sign. I send every message myself.
- **Pay not shown:** for a posting without pay, `tools/prescreen.mjs` adds two notes. A Virginia posting gets "look again for pay", because Virginia law asks for a wage or a range in every job posting since 2026-07-01. A title that plainly fits a BLS occupation gets that occupation's 25th percentile and median for the Washington metro area, marked as an estimate, from `career-data/data/pay-benchmarks.tsv` (refresh it once a year with `node tools/pay-benchmarks.mjs --refresh`). An estimate is a guide for triage. It is never a stop, and never the pay of the job.
- **Outcomes:** do not test CV versions against each other. At this volume no difference could be seen (`research/77`, section 3.8). Keep the CV file name in each draft, as now. From 2027-01-06, run `node calibrate.mjs` in `career-ops/` once a week to see whether the scores predict replies; what it shows stays in the terminal, out of tracked files. Silent applications stay open until I pick a number of days for `close-stale.mjs`.

## Output Preferences

<!-- How you like results formatted. Examples:
     - Reports: lead with the score and the one-line verdict.
     - Show the per-step token breakdown after a batch run.
     - Save PDFs date-first: YYYY-MM-DD-company.pdf -->

(none yet -- add yours above)

## AI-use disclosure (optional)

<!-- Enable this in config/profile.yml with ai_disclosure.enabled: true.
     Leave ai_disclosure.wording blank for the standard wording, or put your
     own wording there. Use the note only if these statements are true for you:

     I use AI to search for and evaluate postings and to tailor applications.
     I ground the material in my actual experience, review every application
     before submitting it, and stand behind what I send. I apply selectively
     to roles that match my experience and interests.

     If you link career-ops, describe it as the open-source tool you use. -->

## Off-Limits

<!-- Things the agent must never do for you. Examples:
     - Never auto-fill or submit an application without showing me first.
     - Never edit a system file to customize my setup -- put it here. -->

From my setup prompt of 2026-12-15:
- Never submit an application, send an email, or send a message. Draft only. Exception: an application batch I approve in chat may be submitted (see Custom Workflows).
- Never type a password or create an account. Ask me to do it.
- Ask me before you write demographic answers (gender, race, veteran status, disability) or legal disclosures.
- Keep my contact details out of web searches and out of any request to an outside service, except the application forms I approve.

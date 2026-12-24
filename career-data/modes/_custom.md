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
- **Broad daily search:** run the scanner, then search the wider sources listed in research_notes (LinkedIn and Indeed last 24 to 72 hours, Built In DC, Wellfound, Greenhouse, Lever, Ashby and Workday site: queries, data center operators, equipment vendors, Taiwanese and Chinese hardware firms, data center builders, local employers, and staffing firms with commercial contract-to-hire roles). Confirm every posting on the employer's own page.
- **Sources the scanner cannot read** (added 2026-12-21 at the owner's request; details in `research_notes/job-search-2026-12-18/NEW-SOURCES.md`). Check these by hand during the broad search: NOVEC (secure7.saashr.com/ta/6202394.careers), M.C. Dean (mcdean.dejobs.org), Arlington County (arlingtonva.us/jobs, new jobs on Fridays), Northern Virginia Community College (jobs.vccs.edu), and Dice for Northern Virginia IT contracts. Read each Dice posting in full and check it against every hard limit. Added 2026-12-23 at my request (details in `research_notes/job-search-2026-12-23/NEW-SOURCES.md`, sections 2 and 5): VHC Health (careers-vhchealth.icims.com), NRECA (nreca.wd1.myworkdayjobs.com/External), PBS (vhr-pbs.wd115.myworkdayjobs.com/PBSCareers; it moved from wd5 by 2026-12-23, and the old address shows a Workday outage page) and EMCOR, which owns Dynalectric and Poole & Kent (careers-emcorgroup.icims.com). The scanner cannot read these four: the two Workday boards answer it with Cloudflare's bot check, and the two iCIMS host names had no address when tested on 2026-12-23.
- **Title review** (added 2026-12-22 at my request): after the scan, run `node tools/title-review.mjs` from the repository root. It lists the jobs the title filter dropped that day in Northern Virginia or remote US. Read the promising ones like any other posting. When one kind of title keeps producing good jobs, add it to `title_filter.positive` in `portals.yml`. On 2026-12-21 and 2026-12-22 this review found 17 Apply jobs.
- **JazzHR reader** (added 2026-12-23 at my request): after the scan, run `node tools/jazzhr-sitemap.mjs` from the repository root. JazzHR hosts about 7,000 small employers' boards, and the scanner reads only the few named in `portals.yml`. The reader goes through JazzHR's sitemap and opens only the new links whose title passes the title filter. It applies the scanner's place, posting age and blacklist rules, and the word filter in `private/career-profile/posting-filter.json`. That file also lists title words the scanner cannot read, so the run first takes the waiting jobs with those titles out of `pipeline.md`: run it before triage. The rest go to `pipeline.md` for triage, and every job it checked gets a row in `scan-history.tsv`, or in `private/career-profile/word-filter-log.tsv` when the word filter dropped it. The word filter is a word search, so the reader prints each job it dropped with the words it found: open any that look wrong. If JazzHR refuses its requests, it stops; run it again the next day.
- **Apply bar:** 3.5 and up is Apply; 3.0 to 3.4 is Consider and is listed for me.
- **Volume** (changed 2026-12-22): no daily cap. Apply wherever there is a chance. Prepare tailored CVs and form drafts in batches.
- **Cap per employer** (added 2026-12-22): at most 2 applications to one employer in any 30 days, unless I say yes to more. Some applicant tracking systems let an employer block people who apply too often (`research/21-job-search-improvements-2026-12-22.md`, section 3.7). Check the tracker before putting a job in a batch.
- **Batch approval:** show me each batch (job, score, and every form answer that is not already an approved standard answer) and submit only after I say yes to that batch. Consent, NDA and AI-evaluation checkboxes need my yes in that batch.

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

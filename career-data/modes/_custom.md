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

(none yet -- add yours above)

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
- Never submit an application, send an email, or send a message. Draft only.
- Never type a password or create an account. Ask me to do it.
- Ask me before you write demographic answers (gender, race, veteran status, disability) or legal disclosures.
- Keep my contact details out of web searches and out of any request to an outside service, except the application forms I approve.

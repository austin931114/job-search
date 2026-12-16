# Voter 3: ePlus Greenhouse posting 4375334009 (title, req, location)

Checked 2026-12-16.

## Claim

"ePlus Greenhouse posting 4375334009 is for the job title 'Cloud Operations Engineer', Req #1380, located in Herndon, VA."

In employers-C.json the post record reads: "Cloud Operations Engineer (Req #1380, Herndon, Azure managed services with on-call)".

## Verdict: correct (not refuted)

## Evidence (all primary: ePlus's own Greenhouse board)

1. Job page, https://job-boards.greenhouse.io/eplusinc/jobs/4375334009 (HTTP 200, no redirect)
   - Heading (h1): "Cloud Operations Engineer Req #1380"
   - Page title: "Job Application for Cloud Operations Engineer Req #1380 at ePlus Technology, inc."
   - Location line (og:description): "Herndon, VA"
   - The page has an Apply form. Nothing says the job is closed.

2. Greenhouse Job Board API, https://boards-api.greenhouse.io/v1/boards/eplusinc/jobs/4375334009
   - "title": "Cloud Operations Engineer Req #1380"
   - "requisition_id": "1380"
   - "location": {"name": "Herndon, VA"}
   - "company_name": "ePlus Technology, inc."
   - "first_published": 2026-08-20, "updated_at": 2026-11-19, "application_deadline": null

3. Live job list, https://boards-api.greenhouse.io/v1/boards/eplusinc/jobs
   - 46 open jobs. 4375334009 is in the list, so the posting is open on 2026-12-16.
   - It is the only posting with "Cloud Operations" in the title or requisition 1380, so there is no mix-up with a similar post.

4. The board belongs to ePlus: https://www.eplus.com/careers redirects to https://www.eplus.com/who-we-are/careers, which says "View current openings" and links to https://job-boards.greenhouse.io/eplusinc.

## Small points (none change the verdict)

- Greenhouse stores the req number inside the title ("Cloud Operations Engineer Req #1380"). The claim splits it into a title and a req number. The separate requisition_id field ("1380") backs that split.
- The posting company is "ePlus Technology, inc.", the ePlus operating subsidiary.
- The body text never names Herndon and never says remote or hybrid. The location comes only from the location field.
- The rest of the post record is also backed by the body: "managed services practice", "Deployment, automation, management, and maintenance of Azure production environments", and "Participate regularly as a primary resource in an on-call rotation."
- Pay is not in the file's post record. For reference the posting says: "The initial base salary range for this position is expected to be between $125,000 and $150,000 annually."
- The shared web search limit was used up, so no third-party search was run. That does not weaken the result, because the employer's own job board is the authority for these facts.

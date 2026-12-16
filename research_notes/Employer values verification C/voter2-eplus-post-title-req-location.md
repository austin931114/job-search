# Voter 2: ePlus Greenhouse post 4375334009 (title, req, location)

Checked 2026-12-16 (17:41 UTC).

Claim: posting 4375334009 is "Cloud Operations Engineer", Req #1380, Herndon, VA.

Verdict: correct.

Evidence (primary sources):

- Job page https://job-boards.greenhouse.io/eplusinc/jobs/4375334009 returns HTTP 200. Its heading (h1) reads "Cloud Operations Engineer Req #1380" and the location line reads "Herndon, VA". No "Remote" or "Hybrid" text anywhere on the page.
- Greenhouse API https://boards-api.greenhouse.io/v1/boards/eplusinc/jobs/4375334009 gives title "Cloud Operations Engineer Req #1380", requisition_id "1380", location "Herndon, VA", company "ePlus Technology, inc.", first published 2026-08-20, updated 2026-11-19, no application deadline.
- The post is still in the live board list (46 jobs) at https://boards-api.greenhouse.io/v1/boards/eplusinc/jobs. No other post uses Req #1380.
- https://careers.eplus.com/ redirects to https://job-boards.greenhouse.io/eplusinc, so this board is ePlus's own careers site.

Extra details on the same page, consistent with the file's post note:

- "managed services practice", Azure production environments, and "Participate regularly as a primary resource in an on-call rotation."
- Pay: "between $125,000 and $150,000 annually" (base).

Note: the posted title string includes the req number ("Cloud Operations Engineer Req #1380"); splitting it into title plus Req #1380 matches the API's separate requisition_id field.

Web search budget was used up, so no third-party cross-check was run. Third-party listings could not overrule the employer's own board anyway.

# ePlus posting 4375334009: title, req number, location (voter 1)

Checked 2026-12-16 against the employer's own job board.

Claim: Greenhouse posting 4375334009 is "Cloud Operations Engineer", Req #1380, in Herndon, VA.

Verdict: correct. Not refuted.

## Evidence (all primary, read 2026-12-16)

- Job page https://job-boards.greenhouse.io/eplusinc/jobs/4375334009 (HTTP 200, live, Apply button present, no closed-job notice):
  - Main heading: "Cloud Operations Engineer Req #1380"
  - Location line: "Herndon, VA"
  - Page title: "Job Application for Cloud Operations Engineer Req #1380 at ePlus Technology, inc."
- Greenhouse public API for the same job (boards-api.greenhouse.io/v1/boards/eplusinc/jobs/4375334009):
  - title "Cloud Operations Engineer Req #1380"
  - requisition_id "1380"
  - location "Herndon, VA"
  - first published 2026-08-20, last updated 2026-11-19
- The board lists 46 jobs today. Only this one carries Req #1380.
- The board is ePlus's own: https://www.eplus.com/careers (now /who-we-are/careers) links to job-boards.greenhouse.io/eplusinc, and careers.eplus.com redirects there.

## Small notes

- The title field on Greenhouse is the whole string "Cloud Operations Engineer Req #1380". Splitting it into the title "Cloud Operations Engineer" plus Req #1380 is a fair reading, because the separate requisition_id field is "1380".
- The posting text gives no remote or hybrid wording. The "offices" field says "United States", which is Greenhouse's company grouping, not the job's location.
- The repository file's extra words "Azure managed services with on-call" also match the text: "managed services practice", "Azure production environments", "on-call rotation".
- Pay on the page (not part of this claim): "between $125,000 and $150,000 annually" base.
- Web search was not available (the session's search limit was used up), so no secondary sources were checked. The employer's own board is the deciding source for these facts.

# ePlus posting 4375334009: base pay range (voter 3)

Checked 2026-12-16 (about 17:42 UTC) against the employer's own job board.

Claim: the posted base salary range for the Cloud Operations Engineer role is $125,000 to $150,000 a year.

Verdict: correct. Not refuted.

## Evidence (all primary, read 2026-12-16)

- Job page https://job-boards.greenhouse.io/eplusinc/jobs/4375334009 returns HTTP 200, shows an Apply button, and has no closed-job notice. Heading "Cloud Operations Engineer Req #1380", location "Herndon, VA".
- Under "Position Specifics" the page says: "The initial base salary range for this position is expected to be between $125,000 and $150,000 annually." The same sentence was found three ways: the raw page HTML, a separate page reader, and the Greenhouse API.
- Greenhouse API https://boards-api.greenhouse.io/v1/boards/eplusinc/jobs/4375334009 has the same sentence in its job text. Its structured pay field (pay_input_ranges) is empty, so the job text is the only place the range is stated. First published 2026-08-20, last updated 2026-11-19, no application deadline.
- Only one Cloud Operations Engineer post is on the board (46 jobs today), so "the Cloud Operations Engineer role" is not ambiguous. The only other cloud post, Senior Solutions Director, Cloud (Req #1360), gives a different range ($175,000 to $225,000), which does not affect this claim.
- The board is ePlus's own: https://careers.eplus.com/ redirects (HTTP 301) to https://job-boards.greenhouse.io/eplusinc.

## Caveats the claim leaves out (these do not make it wrong)

- The posting calls the range the "initial" range and says it is "expected". It adds that the final base pay depends on "job-related knowledge, depth of experience, skills, certifications, and geographic location".
- It says pay "may include other components such as commissions and discretionary bonuses", so $125,000 to $150,000 is base pay only, not total pay.
- The employers-C.json entry for ePlus does not record pay at all. This figure is a new detail from the posting, not a check on a value already in the file.

## Limits of this check

- Web search was not available (the shared search budget was used up), so no third-party listings or older copies of the posting were checked. Third-party listings could not overrule the employer's own board anyway.

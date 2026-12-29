# What the technician plan still lacked, 2026-12-29

**Result:** most of the job was covered. Three subjects were missing, six were thin, and six good answers stood in no early set. Seven questions are new, and the plan now brings the duties of the posting early. Nobody can promise that everything is covered: no report from Sterling was found, and most reports were read only as search summaries.

## How it was checked

- 32 lines, from Amazon's posting 10632148 (https://atoz.amazon/en-us/jobs/job/10632148) and from the usual work of a technician, compared with the site. 16 were good and in the plan, 6 good but not in the plan, 6 thin, 3 missing. One line needs the reader's own true answer.
- Seven other Amazon technician postings, for what comes up again: root cause (4 of 7), service targets, a ticket system and Linux (3 each).
- A new search for reports, 2024 to 2026. It confirms the plan.

## New questions

| Question | Why |
|---|---|
| `dct-errors`: a link that is up, but slow | Network troubleshooting and Layer 1/2 stand in the posting |
| `dct-arrive`: a complete rack arrives | Rack installation is the first duty in the posting |
| `dct-vendor`: a vendor comes to repair something, and site security | Contact with vendors stands in the posting. One report asks how a data center is kept secure (AWS, 2025) |
| `dct-repeat`: the same fault comes back | Improving processes stands in the posting |
| `dct-nohands`: "You have never worked with hardware" | For everybody who comes from another field. One report asks which equipment you have worked with (2025) |
| `dct-travel`: travel between the sites | The posting asks for it |
| `hire#mypart`: "What exactly was your part?" | Amazon's own pages on the interview loop |

New follow-ups: liquid cooling and a leak (`dct-hot`), test tools (`dct-fiber`), firmware (`dct-board`), all data drives lost at once (`dct-stor`), a start from USB (`dct-pxe`), notes in a video interview and the same story twice (`dct-hire`).

## The list `named`

The order of a plan comes from reports. But few reports exist for this job, and each names only a few questions. So duties that the posting names stood at the end, or in no set. `named` in `site/data/plans.js` places them: two in each set, from set 2 on.

## Corrected

- `hire#again`: Amazon takes up to 10 open applications at once (https://atoz.amazon/en-us/faq/application).

## What the answers rest on

- Links and errors: Cisco. Racks: Amazon, Oracle and IBM. Vendors and security: AWS. Travel time: US Department of Labor.
- Judgment: the person who follows you through the door, "call first" with a leak (Lenovo tells trained staff to switch off the power), the frames for a change of career, and the order of the list `named`.
- These answers were written from the research notes, and nobody checked them a second time.

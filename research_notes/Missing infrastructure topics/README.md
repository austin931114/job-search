# Missing infrastructure topics: working notes (2026-12-23)

These are the working notes behind `research/49-gaps-infra-2026-12-23.md`, which says what was added to the site and why.

- `ranking.md`: how the 15 topics were counted and put in order, how the tags were set, and the counts corrected after the sections were written.
- `<key>-notes.md`: one file per section, written by its author while drafting. Each lists the pages opened (all read on 2026-12-23), what the site already had, what was added, and what could not be confirmed. The keys are the ones in the research note: ci, dbrelease, frontend, django, access, k8s-self, otel, gpu, mcp, windows, proxy, vuln, patch, cloudcost, objstore, distsql and dcdata.

Words in these files that refer to the drafting setup:

- `drafts/<key>.json` was the section's draft, outside the repository. A merge script turned the drafts into `site/data/guide/gaps-infra.js`, `site/data/q/gaps-infra.js`, `site/data/t/gaps-infra.js` and `site/data/scen/gaps-infra.js`, and renamed the `gi-` ids in the drafts to `ginf-`.
- `validate.js` was the draft checker. "Subject id ... exists" in a status line only means the subject had already been merged into the site.
- "The lead" is the session that merged the drafts and set the study sheets.
- Numbers such as #22 are row numbers in `career-data/data/applications.md`.

# Check: job 10624392 title, organisation, locations, posted date (voter 2)

Checked 2026-12-16 by fetching https://atoz.amazon/en-us/jobs/job/10624392 with curl (gzip page, text read from the HTML and embedded JSON).

- Title: correct. h1 and JSON-LD read "Support Engineer II, AWS Support Engineering".
- Organisation: correct. Description opens "AWS Applied AI Solutions (AAIS) is building toward a future...". The team field is "AWS Products and Vertical Support (PVS)", which sits inside AAIS.
- Locations: correct, exactly three. JSON "locations": Seattle WA (SEA81), Herndon VA (IAD28), Dallas TX (DFW11). Pay lines list the same three at 95,600.00 - 160,000.00 USD annually.
- Posted date: correct. Chip text "Posted Dec 9, 2026"; JSON "datePosted":"2026-12-09T14:56:48Z".
- Page returned HTTP 200 with "isPostedExternally":true, so the posting is live.

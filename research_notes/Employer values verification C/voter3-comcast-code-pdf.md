# Voter 3: Comcast Code of Conduct PDF, four values (checked 2026-12-16)

Claim: the Code of Conduct PDF (created Nov 2025, 20 pages) names exactly four values, and they match the four Code values in employers-C.json.

Result: not refuted. The claim holds, with one caveat about which PDF is current.

## The cited PDF

- URL: https://update.comcast.com/wp-content/uploads/dlm_uploads/2026/01/Comcast-CodeofConduct-112025.pdf
- Still online today (HTTP 200, 2,471,135 bytes, server last-modified 2026-01-12).
- pdfinfo: 20 pages, CreationDate 2025-11-10 (InDesign 21.0). So "created Nov 2025, 20 pages" is right.
- The document's own label on page 2 says "UPDATED JANUARY 2026", not November 2025.
- Page 5, "Our Values": "We are guided by:" then four headings: "An entrepreneurial spirit.", "Doing the right thing and acting with integrity.", "Respect for each other.", "Giving back." Checked both by text extraction and by looking at the rendered page. No other value list appears in the 20 pages. Pages 6 and 12 call "Doing the right thing and acting with integrity" and "respect for each other" "core values".

## Caveat: a newer version is now the current one

- Comcast's download page (https://corporate.comcast.com/values/integrity/our-code-of-conduct/download, modified 2026-07-09) links "English (U.S.)" to https://corporate.comcast.com/codeofconduct/en.
- That link now redirects to https://update.comcast.com/wp-content/uploads/dlm_uploads/2026/07/26_673-Code-of-Conduct.pdf (20 pages, created 2026-07-06, label "UPDATED JULY 2026").
- Its "Our Values" section is word for word the same four values. A text diff of the two versions shows changes only elsewhere (intellectual property and confidential information, insider trading layout, the word "bullying" dropped from one sentence).
- So the four values are current as of today. Only the citation should move to the July 2026 PDF (or the stable link corporate.comcast.com/codeofconduct/en).

## Match with employers-C.json

- The four Code entries (comcast-entre, comcast-integ, comcast-respect, comcast-give) have the same names, minus the final period. Their quotes also match the PDF text.
- The file also has three more Comcast "values" marked "(from the postings)": Own the customer experience, Know your stuff, Win as a team. They are not in the Code PDF or on the "Who We Are" page, yet their src points to that page. That is outside this claim but worth fixing.
- Web search was not available for this check (the shared search budget was used up), so I relied on Comcast's own pages only.

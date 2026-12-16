# Voter 3: Comcast "An entrepreneurial spirit" text against the Code of Conduct PDF (checked 2026-12-16)

Claim: the "An entrepreneurial spirit" value text recorded in employers-C.json (record comcast-entre) matches the Code word for word.

Result: not refuted. The claim holds, in the cited edition and in the newer edition Comcast links to today.

- Recorded quote: "We embrace good ideas and bring them to life quickly. We're forward-looking and we always seek new ways to innovate." (20 words, plain apostrophe).
- Cited PDF: https://update.comcast.com/wp-content/uploads/dlm_uploads/2026/01/Comcast-CodeofConduct-112025.pdf. Downloaded with curl (HTTP 200, 2,471,135 bytes, created 2025-11-10, page 2 says "UPDATED JANUARY 2026"). Page 5, "Our Values", has the heading "An entrepreneurial spirit." and then the same 20 words in the same order.
- Newer edition: Comcast's download page (https://corporate.comcast.com/impact/values-integrity/integrity/our-code-of-conduct/download, modified 2026-07-09) links "English (U.S.)" to https://corporate.comcast.com/codeofconduct/en. That redirects to https://update.comcast.com/wp-content/uploads/dlm_uploads/2026/07/26_673-Code-of-Conduct.pdf (created 2026-07-06, page 2 says "UPDATED JULY 2026"). Its page 5 has the same text, word for word.
- Web version of the Code: the "Who We Are" page (modified 2025-12-03) has the same text too.
- The only differences are typographic. The PDFs use a curly apostrophe in "We're" and break the text across lines. The file uses a straight apostrophe. The value name in the Code ends with a period.
- Comparison method: pdftotext output, with line breaks joined and the curly apostrophe turned into a straight one, then compared to the file text in Python. Both editions gave an exact match.
- I could not run a web search for other wording, because the search limit for this turn was reached. Comcast's own current Code settles the question, and secondary sources could not overrule it.

Note for the file, outside this claim: the cited PDF is no longer the current edition. Comcast now serves the July 2026 edition. The value text did not change between the two.

# Voter 3: ePlus value eplus-cust (quote right, citation wrong)

Checked 2026-12-16 (about 17:45 UTC).

## Claim

"The quote 'At ePlus, our sound guidance and deep expertise are grounded in our customer-first mentality.' appears word for word on the ePlus Who We Are page, in the 'Your Why is our Way' section. The quote is correct. Its citation is not: employers-C.json value eplus-cust gives the Greenhouse posting 4375334009 as the source, but the primary source is https://www.eplus.com/who-we-are."

## Verdict: correct (not refuted)

Each part holds up against the employer's own pages.

## Evidence

1. What the file says. In employers-C.json, value eplus-cust is named "Customer First (company page)", quotes the sentence above, and gives src https://job-boards.greenhouse.io/eplusinc/jobs/4375334009, read 2026-12-16.

2. The quote is on the Who We Are page, word for word. https://www.eplus.com/who-we-are returns HTTP 200 with no redirect. The server-sent HTML holds the exact sentence once, with no entity or hyphen differences. The page says it was last changed on 2026-12-04 (Last-Modified header; meta modified-time 2026-12-02), so it is current. Canonical URL: https://eplus.com/who-we-are.

3. Where it sits on the page. Under the h2 "Three Decades of Experience Working for You" there is an accordion with the items Industries, Awards and Recognition, Customer Testimonials, Partnerships, Customer Experience and Locations. In the Customer Experience item, the panel heading is "Your Why is our Way" and the next text is the quote, followed by a "Learn more" link to /how-we-deliver/maximize-return-on-it-investments. A WebFetch read of the rendered page agreed: heading "Your Why is our Way", then the exact sentence.

4. The cited posting does not have it. The Greenhouse job page (HTTP 200) and the Greenhouse API content for job 4375334009 (decoded properly) contain none of "sound guidance", "deep expertise", "customer-first", "customer first", "mentality" or "Why is our Way". The posting's own culture text is different: "At ePlus, we believe technology is a people business", then four "Corporate Values". The posting was last updated 2026-11-19, before the file's read date, so the quote was never on the version the file's author read. The posting's only ePlus link goes to trust.eplus.com, not to the Who We Are page.

5. Other ePlus pages checked do not have it: https://www.eplus.com/who-we-are/careers, https://job-boards.greenhouse.io/eplusinc (board index), and https://www.eplus.com/how-we-deliver/maximize-return-on-it-investments (the panel's Learn more target). So the Who We Are page is the right source.

## Small points (none change the verdict)

- "Section" is loose wording. On the live page, "Your Why is our Way" is the heading inside the Customer Experience accordion panel. The panel may be closed until someone clicks "Customer Experience".
- The file's own label "(company page)" shows its author knew the quote came from the company site. Only the src field is wrong.
- The same mistake appears in the file's ePlus "about" note, which quotes the company page ("Customer First. Services Led. Results Driven.") but cites only the posting. That phrase is on the Who We Are page and not on the posting.

## Limits

- Web search was not available (the shared search budget was used up), so no third-party search was run. Only the employer's own pages can settle where the employer published a sentence, and those were read directly.

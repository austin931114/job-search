# ePlus value eplus-cust: quote and citation (voter 1)

Checked 2026-12-16 against the employer's own pages.

Claim: the quote "At ePlus, our sound guidance and deep expertise are grounded in our customer-first mentality." appears word for word on the ePlus Who We Are page, under "Your Why is our Way". The quote is right, but employers-C.json value eplus-cust cites Greenhouse posting 4375334009, and the real primary source is https://www.eplus.com/who-we-are.

Verdict: correct. Not refuted. The quote is right; the citation in the file is wrong.

## Evidence (all primary, read 2026-12-16)

- employers-C.json, value eplus-cust: name "Customer First (company page)", src "https://job-boards.greenhouse.io/eplusinc/jobs/4375334009".
- Who We Are page, https://www.eplus.com/who-we-are (HTTP 200; page metadata says modified 2026-12-02, published 2026-12-04):
  - The exact sentence is in the page source once, character for character, plain ASCII.
  - It sits in the accordion item labelled "Customer Experience". The line just above it is "Your Why is our Way". The item's link is "Learn more" to /how-we-deliver/maximize-return-on-it-investments.
  - The site's accordion script shows "Your Why is our Way" as a small heading (h4) and the sentence as the text under it, over the item's picture.
  - The same page also has "Customer First. Services Led. Results Driven.", which the file's "about" note credits to "the company page".
- Greenhouse posting 4375334009 ("Cloud Operations Engineer Req #1380", Herndon, VA), read both as the job page and through Greenhouse's public API (last updated 2026-11-19):
  - None of these words appear anywhere in it: "sound guidance", "customer-first", "mentality", "deep expertise", "guidance", "expertise", "grounded", "Your Why".
  - Its "Who We Are" block says only: "At ePlus, we believe technology is a people business." followed by the four Corporate Values.
- The sentence is not on the ePlus home page, the careers page (/careers now goes to /who-we-are/careers), or the linked Customer Experience page. So the Who We Are page is the page to cite.

## Small notes

- "Section" is loose wording. On the page the sentence is in the "Customer Experience" accordion item, under the heading "Your Why is our Way". A clearer citation: Who We Are page, "Customer Experience" item, "Your Why is our Way".
- The page's own canonical address is https://eplus.com/who-we-are (no www). The www address loads the same page.
- A quick automated page reader placed the sentence in the "Locations" card. The raw page source shows that is wrong: "Locations" is the next item.
- Web search was not available (the session's search limit was used up), so no secondary sources were checked. The employer's own pages decide this claim.

Suggested fix for the file: keep the quote, change eplus-cust src to https://www.eplus.com/who-we-are.

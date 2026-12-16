# Voter 2: ePlus "customer-first mentality" quote and its citation

Checked 2026-12-16.

## Claim

The quote "At ePlus, our sound guidance and deep expertise are grounded in our customer-first mentality." appears word for word on the ePlus Who We Are page, under "Your Why is our Way". The quote is correct, but its citation is wrong: employers-C.json value eplus-cust cites Greenhouse posting 4375334009, and the real source is https://www.eplus.com/who-we-are.

## Verdict: correct (not refuted)

## Evidence

1. What the file says. In employers-C.json, value `eplus-cust` has the name "Customer First (company page)", the quote above, and `src` https://job-boards.greenhouse.io/eplusinc/jobs/4375334009 (read 2026-12-16). The name says "company page", but the source link points to the job posting.

2. Who We Are page, https://www.eplus.com/who-we-are (HTTP 200, no redirect; canonical https://eplus.com/who-we-are; page metadata says modified 2026-12-02 and published 2026-12-04, so the text is current).
   - The page HTML contains, word for word: "At ePlus, our sound guidance and deep expertise are grounded in our customer-first mentality."
   - The sentence sits right after the line "Your Why is our Way".
   - Both are in the page's accordion block, in the item labelled "Customer Experience". The site's own script (https://www.eplus.com/blocks/accordion/accordion.js) shows "Your Why is our Way" as the heading (an h4) with the sentence under it when that item is opened. Its "Learn more" link goes to /how-we-deliver/maximize-return-on-it-investments.
   - A second read through WebFetch gave the same sentence under the heading "Your Why is our Way", next to the "Customer Experience" card.

3. Greenhouse posting 4375334009 (Cloud Operations Engineer Req #1380, updated 2026-11-19) does not contain the quote.
   - Read three ways: the job page HTML, the Greenhouse API (https://boards-api.greenhouse.io/v1/boards/eplusinc/jobs/4375334009?content=true), and WebFetch.
   - None of them contain "sound guidance", "guidance", "mentality", "customer-first", "customer first", "deep expertise" or "grounded".
   - The posting's own "Who We Are" text is different: "At ePlus, we believe technology is a people business." It then lists the four "Corporate Values".
   - So the posting cannot back this quote, and the citation is wrong.

4. The quote is not on the other ePlus pages checked: the home page, the "Learn more" page it links to, https://www.eplus.com/who-we-are/careers, and the Greenhouse board front page and its API. On 2026-12-16 the Who We Are page is the only place found.

## Small points (none change the verdict)

- On the page, the clickable label is "Customer Experience". "Your Why is our Way" is the heading shown with the quote once that item is open. A reader looking for it should open "Customer Experience".
- Fix for the file: change the `src` of `eplus-cust` to https://www.eplus.com/who-we-are. Keep the quote as it is.
- Web search was not available because the shared search limit was used up, so no third-party search was run. That does not matter here, because the claim is about what the employer's own pages say.

# Voter 3 check: CoreSite "Commitment to Excellence" value

Checked 2026-12-16.

Claim: the "Commitment to Excellence" value is about the highest standards, constant innovation and exceptional customer experiences, and this matches the paraphrase in employers-C.json.

Verdict: correct. Not refuted.

## What I checked

- Page: https://www.coresite.com/about/careers, fetched with curl. HTTP 200, no redirect. The server's date header said 16 Dec 2026. The `last-modified` and `x-hs-prerendered` headers both said 8 Dec 2026, so the page is current.
- In the raw HTML, the section heading is "CORESITE VALUES". It holds exactly six `pwr-services-item__title` spans. The first one is "COMMITMENT TO EXCELLENCE", and its icon's alt text is "Excellence icon".
- Its description span reads: "We hold ourselves to the highest standards, constantly innovating and delivering exceptional customer experiences." This sentence appears once in the raw HTML. The supporting quote matches it word for word.
- The other three uses of "Operational Excellence" on the page are menu links to /data-center-design/data-center-operations. None of them is a value, so there is no second, competing excellence value.

## Paraphrase in employers-C.json

The file (entry `coresite-commitment-to-excellence`) says: Hold the highest standards, keep innovating, and deliver an exceptional customer experience.

Compared with the page:
- It drops "ourselves to" and uses the command form ("Hold" instead of "We hold"). The meaning is the same.
- "constantly innovating" becomes "keep innovating". The meaning is the same.
- The plural "experiences" becomes the singular "an ... experience". The meaning is the same.

The name, the source URL and the read date (2026-12-16) in the file are all right. The page writes the name in capitals and the file uses title case, but the words are the same.

## Other CoreSite pages (primary), looking for a conflict

- https://www.coresite.com/about (HTTP 200) has no values list. It mentions operational excellence and innovation only as general themes.
- https://jobs.jobvite.com/coresite-careers (HTTP 200) has no values text.
- https://jobs.jobvite.com/coresite-careers/job/oLZEAfwI (HTTP 200, Data Center Capacity Analyst). Its company blurb describes a culture of collaboration, ownership and operational excellence. That fits the values list and does not contradict it.

## Not done

- No general web search: the search budget for this run was used up. I did not try to get around that limit through other search engines or archive services.
- Only CoreSite's own pages could overrule this claim, and the ones I read all agree with it.

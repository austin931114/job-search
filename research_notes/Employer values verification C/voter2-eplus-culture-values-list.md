# Voter 2: ePlus posting 4375334009, the "culture values" list

Checked 2026-12-16 against ePlus's own job board and ePlus's own website.

## Claim

"The posting lists ePlus culture values: respectful communication and cooperation, teamwork and employee participation, work/life balance, embracing communities, and diversity, inclusion and belonging. It also says technology is a people business."

Cited source: https://job-boards.greenhouse.io/eplusinc/jobs/4375334009
Supporting quote: "At ePlus, we believe technology is a people business."

## Verdict: refuted (partly wrong)

The second sentence is correct. The first sentence lists five values, but the posting lists four. "Diversity, Inclusion and Belonging" is not one of them. It has its own separate heading.

## What the posting says (read 2026-12-16)

Read three ways: the job page HTML, the Greenhouse API (boards-api.greenhouse.io/v1/boards/eplusinc/jobs/4375334009, updated 2026-11-19, still live), and a separate page fetch. All three agree.

The closing block of the posting has three headings, each styled the same way (bold, underlined):

1. "Who We Are": "At ePlus, we believe technology is a people business. ... Join us and be part of a culture that values collaboration, innovation, and extraordinary results."
2. "Corporate Values", with exactly four bullets:
   - "Respectful communication and cooperation"
   - "Teamwork and employee participation"
   - "Work/life balance that supports our employees' varying needs"
   - "Embracing communities"
3. "Commitment to Diversity, Inclusion and Belonging", with two bullets: an equal opportunity employer statement, and "ePlus is dedicated to fostering, cultivating, and preserving a culture that represents diversity, enables inclusion, and makes our employees feel comfortable bringing their full, unique selves to work."

## Item by item

| Part of the claim | Verdict |
|---|---|
| "technology is a people business" | Correct, word for word in "Who We Are". |
| Respectful communication and cooperation | Correct, a Corporate Value. |
| Teamwork and employee participation | Correct, a Corporate Value. |
| Work/life balance | Correct but shortened. Full name: "Work/life balance that supports our employees' varying needs". |
| Embracing communities | Correct, a Corporate Value. |
| Diversity, inclusion and belonging as a listed value | Wrong. It is a separate "Commitment" heading, mostly an equal opportunity statement, not one of the Corporate Values. |
| The label "culture values" | Misleading. The heading is "Corporate Values". The only "culture that values" wording in the posting names a different set: "collaboration, innovation, and extraordinary results". |

The supporting quote backs only the "people business" sentence. It says nothing about the list.

## Checks against other primary pages

- All 46 live postings on ePlus's board (boards-api.greenhouse.io/v1/boards/eplusinc/jobs?content=true) use the same template: four Corporate Values, then a separate "Commitment to Diversity, Inclusion and Belonging" heading. None lists it as a value.
- ePlus careers page, https://www.eplus.com/who-we-are/careers, keeps them apart too. Its "Culture" block says "We value respectful communication and open cooperation, teamwork, work-life balance and giving back to our communities" (four items). "Diversity + Inclusion = Belonging" is its own block.
- https://www.eplus.com/what-we-believe/culture-and-diversity says "We believe that embracing diversity, inclusion and belonging creates a culture...". So the company does stand behind diversity, inclusion and belonging as part of its culture. But it never puts it in the posting's list of values, which is what the claim says.

## What this means for employers-C.json

The file is right and the claim is not. The file says "The posting lists four 'Corporate Values'" and records exactly four values from the posting (eplus-comm, eplus-team, eplus-balance, eplus-comm2). Their names and quotes match the posting word for word. If the claim were accepted, it would wrongly suggest the file leaves out a fifth value.

## Separate finding (not part of this claim)

- Entry eplus-cust ("Customer First (company page)") quotes "At ePlus, our sound guidance and deep expertise are grounded in our customer-first mentality." The text is real, but it is not in the posting. It is on https://www.eplus.com/who-we-are. The entry's src points to the posting, so it does not support the quote. The src should be the who-we-are page.
- The about note's "Customer First. Services Led. Results Driven." is also not in the posting. It is on https://www.eplus.com/ and https://www.eplus.com/who-we-are, but the note cites only the posting.

## Limits

Web search was not available (this turn's shared search limit was used up), so no third-party sources were checked. They could not overrule ePlus's own posting and website anyway.

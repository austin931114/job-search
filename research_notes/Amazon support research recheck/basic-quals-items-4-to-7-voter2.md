# Check: basic qualifications 4 to 7 and the AI item (voter 2, 2026-12-16)

Claim: "The basic qualifications also ask for customer-facing technical lead or advisor experience, the ability to drive discussions with senior stakeholders about incidents and risk, and experience leading technical work across teams. Using AI and AI agents is a basic qualification, not a preferred one."

## Sources read (all Amazon's own pages)

1. https://atoz.amazon/en-us/jobs/job/10624392, fetched with curl on 2026-12-16 (HTTP 200). Rendered list under the heading "Basic qualifications", the embedded JSON field "basic", and the JSON-LD "qualifications" field all carry the same 7 items. JSON "postedDate" is 2026-12-09T14:56:48Z, "level" is "5".
2. https://www.amazon.jobs/en/jobs/10624392 (302 to /support-engineer-ii-aws-support-engineering, HTTP 200 today). Same 7 items under "Basic Qualifications".
3. Wayback snapshot of source 1 taken 2026-12-09 15:46 UTC (the posting day): https://web.archive.org/web/20261209154643/https://atoz.amazon/en-us/jobs/job/10624392. Same 7 basic and 12 preferred items, so the list has not changed since posting.
4. WebFetch of source 1 gave the same lists.

Basic items 4 to 7, word for word:
- "Demonstrated experience in a customer-facing environment as a technical lead or advisor"
- "Proven ability to drive discussions with senior technical and business stakeholders regarding incidents, trade-offs, and risk management"
- "Experience leading technical work across teams, such as incident response, migrations, or customer engagements"
- "Experience building with AI and AI agents in daily engineering work"

Preferred list (12 items): none mentions AI agents. Item 7 lists "AI/ML" as one option in "Experience in at least one of these technology areas: DevOps, Serverless, Software Development and Design, CI/CD, AI/ML, Storage, Networking, or Databases". That is a technology-area option, not the AI-agents requirement.

## Contrary evidence searched for

- A web search found an anitab.org copy titled "Support Engineer II, AWS Support Engineering" with no qualifications section. It is a different job (10602405, Dallas, posted 2026-11-12). Amazon's own JSON for 10602405 has the same AI-agents line under basic qualifications. Nothing found disputes the claim.

## Verdict

Correct. The three paraphrases match basic items 4 to 6. The claim leaves out "trade-offs" and "technical and business" from item 5, but that does not change the meaning. The AI-agents item is basic, not preferred. Small wording point: the posting says "building with" AI and AI agents "in daily engineering work". "Using" is a fair short form.

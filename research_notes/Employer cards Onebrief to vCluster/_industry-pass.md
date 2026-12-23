# Industry pass on the cards (2026-12-23, after 14:31)

The interview cards in `career-data/interview-prep/` were written earlier on 2026-12-23. At 14:31 the study site gained an "Industry knowledge" group of subjects, built from `site/data/interview/industry-*.js` (terms in `site/data/t/industry-*.js`; the subject entries are near the end of `site/data/subjects.js`; the evidence is in `research/41-industry-knowledge-2026-12-23.md`). Many of these guides name the employers on the cards. This pass links the right industry subject on each card and corrects "Missing from the site" items that the site now covers.

Repository root: `/Users/zhangyongnan/Desktop/Tools/Job Finding/job-search`

## The industry subjects (id, name)

- `ind-how`: What do you know about our industry?
- `ind-fin`: Fintech: payments, lending, identity and insurance
- `ind-dc`: Cloud, data centers and chips
- `ind-health`: Healthcare: who pays whom, health data and the 2027 deadlines
- `ind-saas`: B2B SaaS: seats, usage and outcome prices
- `ind-gov`: Public sector: budgets, contracts and deadlines
- `ind-sec`: Security and identity
- `ind-ad`: Ad tech: fees, privacy signals and the Google case
- `ind-build`: Construction and engineering

Check these names against `site/data/subjects.js` before you write; other sessions are still editing the site.

## What to do on each card you were given

1. Read your industry guide file or files in full first, then for each card read its header, "The 15-minute version", "Company facts", "Site topics to study for this job" and its "Missing from the site" list. Also search the card for other sentences about what the site has or lacks (for example `grep -n -i "the site" card.md`).
2. Add one bullet for the fitting industry subject to "Site topics to study for this job", placed with the other bullets of the same tag:
   `- More important: [Fintech: payments, lending, identity and insurance](../../site/subject.html?id=ind-fin) \`ind-fin\`: {what it gives for this job, in one clause, for example the guide's facts on the employer for "What do you know about our industry?"} (added to the site 2026-12-23).`
   Tag it More important when the guide names the employer or now covers one of the card's missing topics; otherwise Less important. If no industry subject fits the employer, add nothing and say so in your report.
3. For each "Missing from the site" item, check the industry guide and grep `site/data/` once for the item's key words (other sessions added text all day, for example a Salesforce platform topic in `site/data/interview/se-topics-2.js` and Google Sheets in the `worktools` subject).
   - Fully covered now: remove the item, and name where it is covered in the bullet from step 2 or in the bullet for that subject.
   - Partly covered: rewrite the item to say what the site now has (name the guide topic by its title, such as "Lending, identity and insurance: how they make money") and what is still missing.
   - Not covered: leave it.
   Fix any other sentence in the card that says the site lacks something it now has.
4. Change nothing else. Keep each card close to its current length (the new bullet adds about 40 words; trim a word or two elsewhere only if a card runs past about 3,300 words before its Sources section).
5. If the industry guide states a fact about the employer that differs from the card (a figure, a date, a leader, a product), do not change the card on the guide's word alone. List the difference in your report with both sources.

## Rules

- Plain, literal English. No em dashes and no en dashes.
- The repository is public: no recruiter, interviewer or staff names below the CEO and founders, no emails, no personal links, and none of the owner's own answers from application forms.
- Edit only the cards you were given. Do not edit anything under `site/`, `career-data/data/`, `career-data/reports/`, `career-data/application-drafts/`, or any other card.
- Do not commit, do not run `git add`, never run `git add -A`. The repository's auto-sync hook commits the files.
- No web searches are needed: this pass checks the site, not the employers.
- When done, run `python3 /private/tmp/claude-501/s/277804118444/scratchpad/check_cards.py` and fix every problem it reports for your cards. Lines for other files are not yours.

## Report (short)

Per card: the industry bullet added (subject and tag, or "none fits"); each Missing item removed or narrowed (old to new, a few words each); each difference between the industry guide and the card; anything you could not check.

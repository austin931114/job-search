# Question formats and the weight of the answer pages (2026-12-29)

**In short.** Technician interviews at Amazon mix short facts, explanations, faults to solve and stories. The site had the right topics, but two gaps in form: no server fault to solve step by step, and key points so long that they worked as a second full answer. Both are repaired. One larger change waits for the owner (part 4).

## 1. What was looked at

- **162 questions** that candidates report for data center technician jobs, 72 groups for Amazon. Most were read as search excerpts, and none names Sterling.
- **Studies on learning**: practice from memory, spaced repeats, speaking out loud, cues, cases. Parts of five reviews were read, the rest as abstracts or excerpts.
- **The site itself**, on a phone, an iPad and a computer, with the technical plan (65 questions in 13 sets) and the final plan (35 in 7 sets).

## 2. What came out

| Finding | Number | Sure? |
|---|---|---|
| Quick facts are the most frequent format, then explanations, faults and stories | 36%, 16%, 14%, 12% of 162 questions (Amazon alone: 28%, 19%, 12%, 28%) | Fair, from excerpts |
| Interviewers ask planned follow-up questions | Amazon, Google and the US personnel office (OPM) describe them | Good |
| No step-by-step fault was about a server | 0 of 54. The only fault in the plan was a DNS case in the cloud | Counted |
| The key points are a second answer | about 70 words, next to a short answer of 72 words | Counted |
| The right option in "Read and decide" is the longest one | 11 of 13 tasks. By chance it would be 1 of 4 | Counted |
| Follow-up answers stand open on the reading page | 66% of the words of answers, key points and follow-ups | Counted |
| Speaking out loud helps memory a little | effect 0.17, more for definitions | Good, but not tested on interviews |
| Solving cases step by step helps | 0.85 for simulations, 0.31 for cases on paper | Fair |

No study was found on spoken interview answers in a second language over one or two weeks. The step from the studies to this site is a judgment.

## 3. What changed

1. **Six server faults that open step by step** (`linux#hw-dead`, `hw-post`, `hw-dimm`, `hw-drives`, `hw-link`, `hw-hundred` in `site/data/interview/linux-scenarios.js`). They are made up from facts that the site already had with sources. In each one, one step doesn't help, as in real work. They come first when a technical set has "Find the cause".
2. **A cue in front of each key point** (`site/data/cues.js`, 51 questions). The other questions of the technician plans already had one.
3. **"Show key words" in the mock interview.** The cues alone, for a first try. An answer with them counts as Not yet, so the question comes once more without them.
4. **Up to three follow-up questions in a row** in the mock interview, each with its answer behind a button.
5. **Technical sets in the final loop of dc-tech** (`techSets`: every third set). The dead server moved from set 7 to set 3, so a plan for one day has it too. Evidence: two search summaries of Amazon loops, so it is thin.
6. **Even answer lengths** in ten "Read and decide" tasks. `check-data.js` now stops a technician task whose right option is much longer than the others.
7. **A log that fits on a phone** (`dct-m01`), and a mock interview of a set never starts with the question that was read last.

## 4. Open

- **Follow-up answers behind a button on the reading page.** The largest saving, but it changes every question page. It was already left to the owner in `research/87`, part 3.
- **Quick quiz:** on the topics of the technical plan, the right option is the longest in 198 of 525 questions. Not repaired yet.
- **Example stories:** 13 of 28 frames have no finished, made-up example.

## 5. Not done, on purpose

- No tasks and no quiz in a final loop (owner's rule).
- No hands-on test and no reading of long outputs: no Amazon report names either.
- No spoken round of quick facts as a page of its own: the follow-ups and the key words cover it, and the owner doesn't want new pages.

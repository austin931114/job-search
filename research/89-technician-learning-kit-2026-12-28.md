# More for the technician interview: new questions, tasks and videos, 2026-12-28

**Result:** the study site has 6 new questions, 5 new tasks, 9 new quiz questions, 11 new or better follow-up questions and 45 videos for the job Data center technician. Start at `site/plan.html?job=dc-tech&kind=tech`.

## New questions

| Question | Id | Why |
|---|---|---|
| A server runs too hot | `dct-hot` | One report (CoreWeave, no date) |
| Add memory to 1,600 servers by a deadline | `dct-many` | One report (Google, no date) |
| Replace a system board | `dct-board` | One older report asks for it (Oracle, 2021), and it was only a follow-up |
| Two optics that don't link | `dct-optic` | No report names optics by type. Guides do |
| After a wrong cable, drive or server | `dct-mistake` | No report. The site had only the case of a cable |
| Hands-on practice without server hardware | `dct-practice` | No report. It holds four exercises for home |

Follow-ups were added on BIOS, minimum parts, memory that was already replaced, RAID 5 with 12 drives, a dark rack, volts and amps, a link that drops, a crash last night, a failed drive that stays in the building, 12-hour shifts, and what comes first.

The tasks `dct-m10` to `dct-m13` show the output of a command and ask what is wrong. Google's own guide for this job names this skill: https://www.google.com/about/careers/applications/candidate-prep/dcto. `dct-r07` puts five tickets in order.

## Videos

They stand in `site/data/media.js` by the id of the question, and on the page under "Videos and sources". A list there shows by itself (`drawSection` in `site/ask.js`).

The list was changed on the same day, after transcripts were read: `research/90-technician-fact-check-2026-12-28.md`.

- For all 45, title and channel were checked with YouTube on 2026-12-28, and length and year on the page of the video.
- Transcripts were read for the video on No POST and for the three under `dct-practice`. The line under the other videos follows their title and description.
- Some channels sell courses or tools. The line says so where it matters.

## What the evidence is worth

- All Glassdoor and Indeed reports were read only as search summaries. Ten rows were added to `research_notes/Asked questions by job/data-center.json` (DC-122 to DC-131).
- Second-hand lists, such as a video that reads out reported questions, were not counted as reports.
- No official guide by Amazon for this job was found, and no advice by an interviewer there.
- "20 to 30% of the interview is technical" goes back to one candidate in Berlin.

## Judgment, not sources

- The order of steps in the answers on a mistake, on many servers and on what comes first.
- The four exercises were not tried out. A fifth one, a failed drive in a virtual machine, was left out of the site for that reason.
- That many sites are stricter than the rules on who may switch a breaker on again. An OSHA letter of 2001 allows one reset after a confirmed overload: https://www.osha.gov/laws-regs/standardinterpretations/2001-11-19-0. The text on safety used to say that this always needs a qualified electrical worker, and the text on racks said something else. Now both say: the person whom the site allows to do it, once the circuit is known to be safe.

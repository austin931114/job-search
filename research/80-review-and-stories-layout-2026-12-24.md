# Layout of Review and My stories (2026-12-24)

The owner asked for the same pass as on My plan and Practice (note 79). The rules for the whole site are in note 69. This note has only what is new for these two pages.

## What was wrong

Measured with made-up stories and answers, before and after, in pixels from the top. A phone is 844 high, an iPad 1,180, a computer 900.

| Page and screen | Before | After |
|---|---|---|
| Review, phone: Start | 461 | 371 |
| Review, phone: first line of the list | 675 | 526 |
| Review, iPad: first line of the list | 528 | 406 |
| Review, one session, computer: Again | 245 | 152 |
| For one employer, phone: length of the page | 5.1 screens | 2.4 screens |
| My stories, phone: Tell it out loud | 449 | 415 |

- Every story was in bold. Edit topics has a class with the same name as the text of a story, and its style reached My stories.
- The tab Missed counted the questions of a quick quiz, but the list left them out, or said "Nothing missed" beside "Missed (4)".
- On a phone "For one employer" showed its values, seven answers and more in one long page.
- A session opened with its first question, also when that one was right.
- The lists of "Pick the best answer" and the field with the employer ran over the whole width of a computer.

## What the sources say

- **A list and its detail stand side by side only where there is room.** Android: a wide screen shows both at the same time, others "show either the list or the detail". [1]
- **An empty list must be true.** Nielsen Norman Group: "Inaccurate system-status messages for empty states are particularly harmful." An empty list should also link to what fills it. [2]
- **Things that stay in reach must not cover the text.** Note 79, source 4.

## What was built

- **Review:** the plan stands beside the title, and the number beside Start. On a computer the card stays while the list scrolls. The four lists stay in reach at every size, and another list begins at its top. The missed questions of a quick quiz are the first row of Missed, so the list is as long as its tab says, and the card has one button.
- **One session:** Again stands beside the result, and the first question that was missed is open.
- **My stories:** the text of a story has normal weight. On a phone the story begins higher.
- **Story bank:** two columns on an iPad too, with its two buttons beside the title.
- **For one employer:** three tabs on a phone and an iPad: Values, What would you do?, About their interviews. On a computer the values stay open on the left.
- **My plan, iPad upright:** more room between a title of two lines and the card under it.

`tests/review-stories-layout-test.js` checks this in five sizes.

## What could not be checked

- No person has tried it, and it was not opened on the owner's own devices.
- The numbers are distances, not results of learning.

## Sources (read 2026-12-24)

1. Android Developers, Canonical layouts: https://developer.android.com/develop/ui/compose/layouts/adaptive/canonical-layouts
2. Nielsen Norman Group, empty states: https://www.nngroup.com/articles/empty-state-interface-design/

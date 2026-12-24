# Design rules for the study site, from primary sources (2026-12-24)

**Short answer.** Most of the site's rules agree with the sources. Four points would change a design:

1. **Text lines are too long.** The limit of 46rem gives about 99 characters with the site's font. WCAG 1.4.8 says at most 80, which is about 37rem.
2. **The bar at the bottom fits a phone, not a computer.** Apple puts controls low on a phone, and advises against the bottom of a window on a Mac.
3. **The border of an empty text field is too faint.** It has 1.5 to 1. WCAG 1.4.11 asks for 3 to 1 when the border is the only sign of the field.
4. **Errors made with "Sure" need a later test.** They are corrected more often than other errors, but they also come back more often after a week.

How to read this note:

- "HIG" is Apple's Human Interface Guidelines, read on 2026-12-24 from the JSON behind each page.
- **Site** marks my conclusion for this site. It is not a statement of the source.
- Notes on the site come from its style files, which were being edited at the time. Nothing was measured in a browser.
- The owner's rules (one question per screen, one main button, no arrows, wide screens used) are taken as given.

## 1. Wide screens and line length

**What the HIG says**

- Most important items go "near the top and leading side". "People assume that aligned items are related to each other", and they read indented items as subordinate. [1]
- Layout guides give standard margins and "restrict the width of text for optimal readability". No number is given. [1]
- Layout depends on the space available, "not device type or orientation". The function stays the same when the size changes; how much is visible may change. [1]
- Mac: "present more content in fewer nested levels and with less need for modality". [2] iPad: use the large display for content, "minimizing modal interfaces". [3]
- Split view: "persistently highlight the current selection in each pane that leads to the detail view". On a narrow screen, avoid several panes. [4]
- Sidebar: at most two levels, and not hidden by default. On iPad, "consider using a tab bar first". [5]

**What is known about line length**

- WCAG 1.4.8 (level AAA): no more than 80 characters, not justified, line spacing at least 1.5 within a paragraph. A way for the reader to get there is enough. [6]
- Two equal columns meet the rule on horizontal scrolling, because each column can be read by itself. So the limit counts for each column, not for the page. [6]
- Dyson's review (2004) of screen studies [7]:
  - Comprehension was better at 55 than at 100 characters. The 25-character line fell in between.
  - Long lines were often read faster: 100 beat 25. Readers still preferred a moderate length.
  - One column of about 80 characters was read faster than three columns of about 25, but only by those aged 18 to 24. Readers preferred the three columns.
  - Few studies compare columns on a screen, and their tasks differ, "making it difficult to draw conclusions".
- **Limits:** small groups, old screens, 10 point Arial. No study gives one best number. 55 to 80 is a sensible range, not a law.
- For wide columns and long passages, the HIG advises looser line spacing. [8]

**Site**

- `p, li { max-width: 46rem }` is 736 px. At the body size of 17 px, the system font averages 7.4 px a character (measured on one sample sentence). That is about 99 characters.
- About **37rem** is 80 characters. 34 to 37rem is a good limit for answers. Lists and tables can be wider.
- At 1440 px, the two halves of an answer are about 84 characters or less each. They are close to the limit, so the fix matters most for a single column.
- Keep one left edge for the site name, title and text on all pages.
- Extra width shows the next level (list and detail, answer and picture), never longer lines.

## 2. Main action, way out, sheets, focus

**Main action**

- "Keep the number of prominent buttons to one or two per view." Use "style, not size" to mark the preferred one. [9]
- The primary role goes to the likeliest button and never to one that destroys data. Return should trigger it. [9]
- In a toolbar: one primary action, on the trailing side. [10]
- **Phone:** a control is easier to reach "in the middle or bottom area of the display". [11]
- **Mac:** "Avoid placing controls or critical information at the bottom of a window." The reason is that people move windows below the edge of the screen. [1]

**Way out**

- Back and Close use the standard symbols, on the leading side of a toolbar. [10]
- Always give "an obvious way to dismiss a modal view". On iPhone and iPad people expect a button at the top or a swipe down, on a Mac a button in the content. [12]

**Sheets** [13]

- For a small task close to the current one. A long flow needs another form, such as a full screen.
- Only one sheet at a time.
- Cancel or Close on the leading edge, Done on the trailing edge. Done never stands alone.
- "Medium" is about half the full height, "large" is full height. A grabber belongs on a sheet that can be resized. Tapping it steps through the heights.
- "People expect to swipe vertically to dismiss a sheet." With unsaved text, ask first.
- A swipe always needs a button that does the same. [14]

**When to hide navigation**

- A tab bar stays visible while people move between sections. The exception is a modal view, "because a modal is temporary and self-contained". [15]
- Toolbars and navigation may be hidden when content is the focus, if people can bring them back in a familiar way. Keep controls that are "essential for navigation or performing tasks". [16]
- After an interruption, "help them resume where they left off". [16]

**Site**

- On a phone, keep the bar at the bottom.
- On a computer, put the main button at the end of the question or answer column, on the right, and let Return trigger it. If a bar stays, align it with that column. The Mac rule is about windows, so for a page in a browser it is a strong hint, not a must.
- "Got it" and "Not yet" are two answers of equal rank: same size, no colour that favours one.
- In a session the site menu can go away, but one clear way out, the place ("Question 2 of 5") and the way back stay.
- A sheet with only one height needs no grabber. On a computer, prefer the pane beside the list to a sheet.

## 3. Text

| Point | Rule | Source |
|---|---|---|
| Size, iPhone and iPad | default 17 pt, minimum 11 pt | [8] |
| Size, Mac | default 13 pt, minimum 10 pt | [8] |
| Body, line height | 17/22 on iPhone; 13/16 on Mac | [8] |
| Small styles, iPhone | Subhead 15/20, Footnote 13/18, Caption 12/16 and 11/13 | [8] |
| Growing text | at least 200 percent; side by side parts may need to stack; keep truncation low | [8], [14] |
| Tight line spacing | not for three or more lines | [8] |
| Text contrast | 4.5 to 1. Large text 3 to 1 (24 px, or 18.5 px bold). No rounding: 4.499 fails | [17] |
| Placeholder text | same limits as other text | [17] |
| Controls, states, needed graphics | 3 to 1 against the colour beside them | [18] |
| Custom colours, small text | "strive for a contrast ratio of 7:1" | [19] |
| Reader's own spacing | nothing may be lost at line height 1.5, paragraph gap 2, letters 0.12, words 0.16 times the size | [20] |

- Accessibility Inspector accepts 3 to 1 for all bold text. [14] WCAG does not: bold counts from 18.5 px. Use WCAG.
- Apple's system font sets its letter spacing by itself at every size. [8] Leave the spacing of body text alone.
- "Convey information with more than color alone." [14]

**Site** (calculated from the colours in `site/style.css`)

- Grey text `#616166` passes on every light tint: 5.4 on blue, 5.5 on green, 5.6 on yellow, 5.4 on red. None reaches 7. Use it for short notes, not for sentences the reader has to learn from.
- In dark mode, grey on the highlight colour has only 3.35. Check that no grey text can be highlighted.
- Green on green tint is 4.51, a pass with no room. Don't make either lighter.
- Field borders are 1.5 to 1 in both modes. An empty field has no other sign than its border (a visible placeholder helps). `#8e8e93` on white gives 3.3.
- A chosen option marked only by the pale blue fill has 1.1 to 1 against the card. The border, the text or a tick has to carry the state.

## 4. Target sizes

| Source | Size | Exceptions |
|---|---|---|
| HIG, buttons [9] | hit area at least 44 x 44 pt "as a general rule" | |
| HIG, accessibility [14] | iPhone, iPad: default 44, minimum 28. Mac: default 28, minimum 20 | |
| WCAG 2.5.8, AA [21] | 24 x 24 px | enough spacing, equivalent control, inline, browser default, essential |
| WCAG 2.5.5, AAA [22] | 44 x 44 px | equivalent control, inline, browser default, essential |

- Spacing exception: 24 px circles on the centres of small targets may not touch another target or circle. [21]
- A link that is a whole sentence by itself does not count as inline for 2.5.5. [22]
- Larger is advised for controls that are used often, can't easily be undone, sit near the edge, or are part of a sequence. [22]
- Space matters as much as size: about 12 pt around controls with a visible shape, 24 pt around those without. [14]

**Site**

- The row of question numbers is 34 px. That passes AA and Apple's minimum, not 44. "Question 2 of 5" opens the same list at 44 px, so it is the equivalent control. Keep both.
- The dock buttons (52 px) are right for the most used action.

## 5. Feedback, scores, empty screens, undo, progress

- Put status "near the items it describes". Match the interruption to the importance. Confirm success only for important actions. [23]
- Errors: next to the problem, no blame, say what to do. No "oops". [24]
- Empty screen: "Provide clear next steps", with a button or link, and no important information that later disappears. [24]
- For an empty list, a failed load or a search without results, Apple has one form: a label, a description and an action. [25] An empty section stays in the menu. [15]
- **Undo or ask first:** no alert for "common, undoable actions, even when they're destructive". Do ask before an uncommon one that can't be undone. [26] Say what will be undone, and show the result. [27]
- Avoid messages that vanish on a timer; prefer an explicit action. [14]
- Progress: a bar with a known end beats a spinner, and it must be accurate. [28]
- A message without a change of focus needs a role such as `status`. [29]

I found no HIG text on low scores. The rule on blame is the closest.

**Site**

- A low score: state it plainly ("2 of 5 were right"), name what was missed, and offer one next step. No red page, no praise that isn't true.
- Reset of a set or plan: the answers are kept, so do it at once and offer Undo. Deleting a story or a highlight: Undo. A question before the action only where nothing can be brought back.
- Empty Review: say what will appear here, plus "Start a practice".

## 6. Motion

- "Generally avoid adding motion to UI interactions that occur frequently." Let people cancel motion, and never use it as the only message. [30]
- With Reduce Motion on: less bounce, no zoom, fades in place of slides. [14]
- WCAG 2.3.3 (AAA): motion caused by an interaction can be turned off unless it is essential. [31]
- *Designing Fluid Interfaces* (WWDC 2018) [32]:
  - Motion can be redirected at any time.
  - What leaves one way comes back the same way.
  - Start with 100 percent damping, so no overshoot. 80 percent suits a swipe, because the finger brought momentum.
  - When the finger lets go, aim for where the movement is heading, not for the nearest point.

**Site**

- Next question, show answer, tabs and number buttons: no movement, or a very short fade. They happen dozens of times a session.
- A sheet comes from the bottom and leaves to the bottom, without bounce when it was tapped open.
- Swipe to dismiss only if it follows the finger and can be stopped halfway. If not, a good Close button is better than a poor swipe.

## 7. Learning

| Finding | Result | Limits |
|---|---|---|
| Recall beats reading again [33] | After 1 week 56 against 42 percent (d = 0.83). Three tests against four readings: 61 against 40 percent (d = 1.26) | After 5 minutes reading was better (81 against 75). Students, short texts, no feedback |
| Reading again feels better than it works [33] | The group that only read expected to remember most and remembered least | Same study |
| Recalling beats recognizing [34] | First tests with recall gave larger gains than tests with choices | Abstract only |
| The right answer after an error [35] | Final recall after 1 week rose by 494 percent | Word pairs. After correct answers it made little difference |
| Feedback after unsure right answers [36] | Doubled how many were kept | General facts, multiple choice. Conflicts in part with [35] |
| Feedback after multiple choice [37] | More right answers, fewer wrong options remembered, at once or later | Texts, students |
| Spacing [38] | 47.3 against 36.7 percent recalled, over 271 comparisons | Mostly word learning and tests within minutes. Only 31 of the 271 comparisons had a delay of a day or more; they point the same way |
| Best gap [39] | About 20 to 40 percent of the time to a test 1 week away, 5 to 10 percent for 1 year | Over 1,350 people, facts, one review only |
| Mixing topics [40] | g = 0.42 overall. Not significant for explanatory texts; for words, blocks were better (g = -0.39) | Best for pictures and items that look alike |
| Errors with high confidence [41] | Most likely to be corrected after feedback | See next row |
| The same after a week [42] | Still more often corrected, but when forgotten, the old error comes back more often than a low-confidence one | General knowledge |
| Highlighting [43] | "Low utility", as is rereading. Practice testing and spacing were rated highest | Abstract and the authors' university only |
| Second look at the ten techniques [44] | Spacing d = 0.85, practice testing 0.74, interleaving 0.47, underlining 0.44 | Mostly factual tests. The authors warn about the cut between low and moderate |
| Picture and text together | g = 0.63 over 58 comparisons | **Not verified:** seen only in a search extract of a library record of Schroeder and Cenkci 2018 |
| Interesting but irrelevant details | Learners with them scored lower, 58 studies | **Not verified:** search extracts only, Sundararajan and Adesope 2020. Size of the effect not found |

None of these studies tested spoken interview answers. Every step to this site is a conclusion.

**What the screens should do**

- **Question screen**
  - Only the question, room to answer, and one button. No picture, key points or related question that gives the answer away.
  - Ask for an answer in the reader's own words first. Choices come second.
  - Help is a choice, and an answer with help counts as less than sure (the quiz does this).
- **Answer screen**
  - The right answer comes first, at once, and also after "Got it".
  - Key points beside what the reader wrote, so that the two can be compared without scrolling.
  - Picture and the text that explains it in view together. A tab that hides the text while the picture shows is the split that the studies warn about. On a computer the pane beside the answer solves this. On a phone, put labels in the picture or a sentence under it.
- **Last screen**
  - What was missed, then when it comes back. Another day helps more than another round now, so "again now" is the second choice.
  - A result right after practice says little about next week. Don't show it as readiness.
- **Review**
  - First: errors marked "Sure". Show the wrong answer next to the right one, and ask again after some days, even if the next try went well.
  - Then other errors, then right answers marked "Not sure" or "Guess".
  - Highlights are a way back to a question, not proof of learning. Next to each one: "Answer this question".

## 8. Accessibility points that are easy to miss

- **Main heading.** The WAI tutorial gives the most important heading rank 1 and advises against skipping ranks. [45] "Exactly one h1" is good practice, not a WCAG rule. **Site:** one h1 per view: the question itself in a session.
- **Title of the page.** In a page whose views change without a reload, the title should change with the view. [46]
- **Focus after a change.** The order must keep its meaning (2.4.3). [47] WCAG names no target for a new view. The dialog pattern shows the principle: move focus to a heading or first text with `tabindex="-1"` when the content is long, and back to the button on closing. [48] **Site:** new question, focus on its h1. Answer opened, focus on the answer.
- **Dialogs.** Focus goes in and stays in, Escape closes, a visible Close button, a name from the title. [48]
- **Text areas.** Labels must be "persistently available". [49] A placeholder disappears when typing starts, so the HIG also suggests a separate label. [50] **Site:** the fields of tasks have a hidden `aria-label` only. A visible "Your answer" is better.
- **Tabs or toggle buttons.** [51], [52]
  - Tabs: `tablist`, `tab`, `tabpanel`, `aria-selected`, one stop for Tab, arrow keys inside.
  - Toggle: `aria-pressed`, and the label does not change with the state.
  - **Site:** Picture, They ask next, More detail and Sources show one panel at a time, so the tabs pattern fits better than today's `aria-pressed` buttons. Do it in full or not at all: `role="tab"` without arrow keys is worse than a plain button. Use toggles for Important and Highlight.
- **Bars that cover the focus (2.4.11, AA).** The focused element may not be entirely hidden. Sticky headers and footers are the usual cause, and `scroll-padding` is a listed technique. [53], [54] **Site:** set for the header and the dock. Check it again whenever a bar grows, for example with larger text.
- **Reflow (1.4.10, AA).** No scrolling in two directions at 320 px, which equals 1280 px at 400 percent zoom. Tables and diagrams are excepted, the text in a cell is not. W3C strongly suggests that sticky parts become static on small views. [55] **Site:** at 400 percent the header and dock together must leave room to read.

## Ranked checks

Confidence: high = normative rule or direct guidance that fits; medium = a conclusion from a good source; low = weak or mixed evidence.

| # | Rule | Source | What to check on the site | Confidence |
|---|---|---|---|---|
| 1 | Ask first, show the answer after | [33], [34] | Nothing on a question screen gives the answer away | High |
| 2 | Always show the right answer | [35], [36], [37] | Also after "Got it" and after a right quiz answer | High |
| 3 | Lines of at most 80 characters, per column | [6], [7] | Change 46rem to about 37rem for running text | High for the limit, medium for the gain |
| 4 | Controls and states have 3 to 1 | [18] | Border of empty fields; how a chosen option is marked | High |
| 5 | Nothing hidden under a bar | [53], [55] | Tab through every page at 320 px and 400 percent | High |
| 6 | One main action, low on a phone | [9], [11] | One filled button per view, 44 px or more | High |
| 7 | On a computer, not at the bottom edge | [1] | Main button at the end of its column, Return works | Medium |
| 8 | An obvious way out | [12], [13] | Close button in every sheet, Escape, focus goes back | High |
| 9 | "Sure" and wrong comes back days later | [41], [42] | Order in Review and in the schedule | Medium |
| 10 | Space over days, not again now | [38], [39] | Last screen: when it returns, before "again now" | High |
| 11 | Picture and its text together | not verified | Phone: a sentence or labels with the picture | Medium |
| 12 | Frequent actions don't move | [30] | Next, answer, tabs; Reduce Motion on | High |
| 13 | Undo instead of a question | [26], [27] | Reset, delete, remove a highlight | High |
| 14 | An empty page has a next step | [24], [25] | Review, History, My stories, highlights when new | High |
| 15 | Focus and title follow the view | [46], [47], [48] | After Next and Show answer, on every kind of practice | Medium |
| 16 | Visible labels | [49], [50] | Fields of tasks and stories | High |
| 17 | Real tabs where one panel shows | [51] | The panel of an answer and of a task | Medium |
| 18 | Selection stays visible beside the detail | [4] | Lists of sets, topics and tasks | High |
| 19 | Highlighting alone does little | [43], [44] | Each highlight leads back to its question | Medium |
| 20 | Text grows to 200 percent | [8], [14] | Dock, number row and tabs at 200 percent | High |

## What could not be checked

- **Not opened:** the full texts of Butterfield and Metcalfe 2001, Cepeda 2008 and Dunlosky 2013 (blocked). Abstracts were read. Dyson and Haselgrove 2001 is reported through Dyson's own review.
- **Not verified at the source:** Schroeder and Cenkci 2018, and Sundararajan and Adesope 2020 (publisher unavailable).
- **Found no primary source:** that Safari zooms in on fields below 16 px. The site relies on it, and it should be tested on the phone.

## Sources

HIG pages are at `https://developer.apple.com/design/human-interface-guidelines/` plus the name given. WCAG pages are at `https://www.w3.org/WAI/WCAG22/Understanding/` plus the name given. ARIA patterns are at `https://www.w3.org/WAI/ARIA/apg/patterns/`.

- HIG: [1] `layout` · [2] `designing-for-macos` · [3] `designing-for-ipados` · [4] `split-views` · [5] `sidebars` · [8] `typography` · [9] `buttons` · [10] `toolbars` · [11] `designing-for-ios` · [12] `modality` · [13] `sheets` · [14] `accessibility` · [15] `tab-bars` · [16] `going-full-screen` · [19] `dark-mode` · [23] `feedback` · [24] `writing` · [26] `alerts` · [27] `undo-and-redo` · [28] `progress-indicators` · [30] `motion` · [50] `text-fields`
- Apple, other: [25] [ContentUnavailableView](https://developer.apple.com/documentation/swiftui/contentunavailableview) · [32] [Designing Fluid Interfaces, transcript](https://developer.apple.com/videos/play/wwdc2018/803/)
- WCAG 2.2: [6] `visual-presentation` · [17] `contrast-minimum` · [18] `non-text-contrast` · [20] `text-spacing` · [21] `target-size-minimum` · [22] `target-size-enhanced` · [29] `status-messages` · [31] `animation-from-interactions` · [46] `page-titled` · [47] `focus-order` · [49] `labels-or-instructions` · [53] `focus-not-obscured-minimum` · [55] `reflow`
- W3C, other: [45] [Headings tutorial](https://www.w3.org/WAI/tutorials/page-structure/headings/) · [48] `dialog-modal` · [51] `tabs` · [52] `button` · [54] [Technique C43](https://www.w3.org/WAI/WCAG22/Techniques/css/C43)
- Studies read in full or in the parts used: [7] [Dyson 2004](https://gwern.net/doc/design/typography/2004-dyson.pdf) · [33] [Roediger and Karpicke 2006](https://doi.org/10.1111/j.1467-9280.2006.01693.x) · [38] [Cepeda and others 2006](https://doi.org/10.1037/0033-2909.132.3.354) · [44] [Donoghue and Hattie 2021](https://www.frontiersin.org/articles/10.3389/feduc.2021.581216/full)
- Studies read as abstracts: [34] [Rowland 2014](https://doi.org/10.1037/a0037559) · [35] [Pashler and others 2005](https://doi.org/10.1037/0278-7393.31.1.3) · [36] [Butler, Karpicke and Roediger 2008](https://doi.org/10.1037/0278-7393.34.4.918) · [37] [Butler and Roediger 2008](https://doi.org/10.3758/mc.36.3.604) · [39] [Cepeda and others 2008](https://doi.org/10.1111/j.1467-9280.2008.02209.x) · [40] [Brunmair and Richter 2019](https://doi.org/10.1037/bul0000209) · [41] [Butterfield and Metcalfe 2001](https://doi.org/10.1037/0278-7393.27.6.1491) · [42] [Butler, Fazio and Marsh 2011](https://doi.org/10.3758/s13423-011-0173-y) · [43] [Dunlosky and others 2013](https://doi.org/10.1177/1529100612453266)

# Layout of the cheat sheet, from primary sources (2026-12-24)

**Short answer.** Keep one area at a time and the list of areas beside it. Change four things:

1. Show the first concept much higher. It starts about half way down a computer screen and 63 percent down a phone.
2. Let the width of a column decide how many columns there are, and let the reader go row by row.
3. In Full, put each chart beside its own text and limit the text to 37rem.
4. Leave more space between entries than inside them.

How to read this note:

- It builds on note 69 and doesn't repeat its rules on contrast, target size and motion.
- **Site** marks my conclusion. Sizes come from the pictures and CSS of the version of 2026-12-24, at 7.4 px a character (note 69). I did not test a new layout in a browser.
- No study found here tested a cheat sheet or a list of technical terms.

## 1. Several columns or one

**Studies**

- Dyson and Kipping 1997, in [Dyson's review of 2004](https://gwern.net/doc/design/typography/2004-dyson.pdf): 18 people, texts of just under 2,000 words. One paged column of 80 characters was read faster than three of 25, but only by those aged 18 to 24. Comprehension was the same overall. Three columns felt easiest to read.
- The same review says of columns that they "can only practically be read to the bottom of the screen". So the study showed its three columns in pages, never scrolled.
- [Baker 2005](https://soar.wichita.edu/items/4fc4061f-6101-40eb-aca8-ff98d27d769f) (abstract): 66 people, one story. Two justified columns and one left-aligned column were fastest. Fast readers did best with the first, slow readers with the second. No difference in comprehension or satisfaction.
- [A study of eye movements, 2016](https://doi.org/10.1080/0144929X.2016.1196502) (abstract): 23 people. One column was best for a first reading, three for repeated reading.

**Columns taller than the screen**

- [MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_multicol_layout/Handling_overflow_in_multicol_layout) says the reader then has to scroll up and down, "which is not a good user experience". It advises columns only where the height is known to be enough.
- I found no study that measures this cost. [Braganza and others 2009](https://doi.org/10.1145/1526709.1526821) compared one scrolling column with columns as high as the window, but only the abstract was open, and it gives no result.

**Site**

- The evidence on speed is mixed and comes from running text. It neither forbids nor demands columns.
- CSS columns run down first, so an order such as "Important first" continues at the top of the next column, off the screen. A grid read row by row keeps neighbours on the screen and needs scrolling in one direction only.
- The cost of a grid is empty space under short entries. That is small in 15 min (one or two lines each) and larger in 60 min.

## 2. Scanning terms and definitions

- **Headings help, their place matters less.** [Hartley and Trueman 1983](https://doi.org/10.1111/j.2044-8279.1983.tb02551.x) (abstract, nine experiments): headings helped recall, search and retrieval. In the margin or in the text made no difference.
- **Labelled groups are found faster.** [Hornof 2001](https://doi.org/10.1145/502907.502908) (abstract): groups with a label were searched "much more efficiently" than groups without one.
- **Signals help memory for structure.** [Lorch and others 1993](https://doi.org/10.1037/0022-0663.85.2.281) (abstract): with headings, overviews and summaries, readers remembered more topics, but less about each one.
- **Space guides the eye.** [Halverson and Hornof 2004](https://www.cs.uoregon.edu/Activities/Poster_Contest/2004/Halverson04visual.pdf) (poster, 24 people, lists of words): sparse groups were searched first and faster for each word.
- **Spacing rule.** [WCAG 1.4.8](https://www.w3.org/WAI/WCAG22/Understanding/visual-presentation) (AAA): line spacing at least 1.5 within paragraphs, and paragraph spacing at least 1.5 times the line spacing.
- **Lists and tables.** [Apple](https://developer.apple.com/design/human-interface-guidelines/lists-and-tables): rows suit text that is scanned, item text should be short, and a table with several columns needs column headings.

**Site**

- Bold name above its definition is right for narrow columns. Name beside definition is an equal choice where there is room, not a better one.
- The run-in labels ("How it works:") are sound as signals. I found no study of run-in labels against labels on their own line.
- "Must know" on nearly every entry signals nothing. Mark the exception instead.
- I checked no study on tables against prose. A table for "X or Y" is my judgement.

## 3. Finding the way in a long page

**Apple**

- [Split views](https://developer.apple.com/design/human-interface-guidelines/split-views): keep the selected row highlighted. Avoid several panes in a compact width, and plan for the widths in between on an iPad.
- [Sidebars](https://developer.apple.com/design/human-interface-guidelines/sidebars): they need much space. When space is short, use something more compact. On a Mac, consider hiding the sidebar in a small window.
- [Search fields](https://developer.apple.com/design/human-interface-guidelines/search-fields): a field that filters one view belongs directly above its list, and may be pinned when scrolling.
- [Toolbars](https://developer.apple.com/design/human-interface-guidelines/toolbars): only the most important items, at most three groups. A large title shrinks to a standard title when scrolling, so people know where they are.

**Others**

- [WCAG 1.4.10](https://www.w3.org/WAI/WCAG22/Understanding/reflow): it is "strongly suggested" that sticky parts become static on small views, or can be switched off.
- [Wikimedia's test of 2018](https://www.mediawiki.org/wiki/Reading/Web/Projects/In-page_Navigation/Research): 4 of 6 people found sticky section headings, 2 of 6 found sticky headings with a table of contents. All who found them went on using them.
- [Nielsen Norman Group](https://www.nngroup.com/articles/table-of-contents/) (practice, not a controlled study): a list on the left is common, one on the right is easily overlooked. Highlight the current section. On a phone, many people missed a sticky, collapsible list.

**Site**

- No source gives a share of the screen for fixed bars. The site's header takes about 93 of 844 px on a phone (11 percent). My limit is 100 px in all, so a second sticky bar fits only if the header scrolls away.

## 4. Text beside its chart

- [Schroeder and Cenkci 2018](https://doi.org/10.1007/s10648-018-9435-9): 58 comparisons, 2,426 learners, g = 0.63 for text and picture together. I read the numbers in a [review by the Technical University of Munich](https://www.clearinghouse.edu.tum.de/wp-content/uploads/2019/06/CHU_KR-23_Schroeder-2018_Lernmaterial.pdf), not in the paper. On computers g = 0.50. Where the text can be understood alone, 0.60.
- [Johnson and Mayer 2012](https://doi.org/10.1037/a0026923) (abstract): with words next to the matching part of a diagram, transfer was better in two experiments (d = 0.80 and 0.73). In the third, against a legend below the diagram, the difference was not significant (d = 0.35).
- [Holsanova and others 2008](https://doi.org/10.1002/acp.1525) (abstract, newspaper graphics): text near its picture helped readers connect the two. A clear reading path helped too.
- **Against:** [Beege and others 2019](https://doi.org/10.3389/feduc.2019.00086), two experiments (98 and 85 people): a medium distance gave the best transfer, not the closest.

**Site**

- Most of these studies put words **inside** the picture. A chart beside a block of text is weaker than that. The benefit for this page is likely, but smaller than 0.63 suggests.
- The page in Full is 50rem wide, with about 760 px of text, or 100 characters a line. That breaks the site's own limit of 37rem.
- One pane with all charts would separate each chart from its text again. Pair them block by block.

## 5. CSS in Safari

Versions are from [MDN's browser data](https://github.com/mdn/browser-compat-data), the source of MDN's tables.

| Feature | Safari | Use here |
|---|---|---|
| Grid with `auto-fill` and `minmax` | 10.1 | Sets the number of columns by width, without breakpoints |
| [Container queries](https://webkit.org/blog/13152/webkit-features-in-safari-16-0/) | 16 | Only where the form of an entry changes, not just the number of columns |
| `columns`, `break-inside: avoid` | 9, 10 | Keep for print |
| `position: sticky` | 13 | Sticks to the nearest ancestor with `overflow` other than visible ([MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/position)). In a grid use `align-self: start`, or the stretched item has no room to move |
| [`text-wrap: balance`](https://webkit.org/blog/15383/webkit-features-in-safari-17-5/) | 17.5 | Headings only, not long text |
| [`text-wrap: pretty`](https://webkit.org/blog/16547/better-typography-with-text-wrap-pretty/) | 26 | Definitions and paragraphs. Older versions ignore it |
| [`display: grid-lanes`](https://webkit.org/blog/17862/webkit-features-for-safari-26-4/) | 26.4 | Not now: too new, and the order can jump between columns |

## What this means for the page

In order of value. "Strong" means a rule or several studies that fit, "medium" one good source or a short step from it, "weak" mostly judgement.

| # | Screen | Change | Evidence |
|---|---|---|---|
| 1 | All | **First concept higher.** Today it starts at about 530 of 844 px (phone), 440 of 1180 (iPad) and 440 of 900 (1440). Aim for 340, 300 and 300. From 66rem: length, words, Show, Kind and Order in one row, and the count in the heading of the area. Below that: length and "Filters" in one row, with the words and the three fields behind the button. | Medium: Apple on few, important controls. The numbers are judgement |
| 2 | 820 and up | **15 min: a grid by width, read row by row.** `grid-template-columns: repeat(auto-fill, minmax(min(100%, 19rem), 1fr)); gap: 0 2rem`. Gives 1 column at 820, 2 at 1180, 3 at 1440 and 1920. Today 820 has two columns of about 25 characters. | Medium for width (25 characters did not win on speed or comprehension). Medium for row order (MDN, no study) |
| 3 | 1180 and up | **60 min: one grid for the whole area.** Today each topic has its own two columns, and with 116 concepts in 93 topics most topics have one concept, so the right half stays empty. Make each topic one cell with its concepts stacked: `repeat(auto-fill, minmax(min(100%, 23rem), 1fr))`, gap 2.5rem, `align-items: start`. Two columns of 51 to 70 characters. | Weak to medium. The empty half follows from the CSS |
| 4 | All | **Full: running text at most 37rem,** also in cards. Today `.full p` has no limit. | Strong: WCAG 1.4.8 and note 69 |
| 5 | 1180 and up | **Full: each chart beside its own text.** Each block with a chart is a grid: `minmax(0, 37rem) minmax(0, 1fr)`, gap 2rem. The chart is sticky at 4.75rem with `max-height: calc(100dvh - 6rem)`. Blocks without a chart keep the text on the left, and may have a table or commands on the right. Below 66rem: chart directly under its first paragraph. | Medium: many studies, but mostly of words inside the picture, and one against |
| 6 | All | **Clear steps of space.** Name to definition 2 px, between labelled paragraphs 6 px, entry to entry 24 px in 60 min (12 px above and below the line) and 18 px in 15 min. Line height 1.45 in 15 min, 1.5 in the rest. | Medium for the principle. The values are judgement, and tighter than WCAG 1.4.8 (AAA) asks for |
| 7 | 1440 and up | **Full: a list "On this page" on the left,** 14.5rem, sticky, with the current concept highlighted. With text of 37rem, chart and two gaps of 2rem, it leaves the chart about 490 px at 1440. At 1180 leave the list out and put links to the concepts under the title. | Medium: Apple on selection, small tests |
| 8 | 390 | **One fixed bar at most.** On this page let the site's header scroll away, and pin a 48 px bar with the area field, so the reader sees and changes the area anywhere. If the header stays, pin nothing else. | Medium: WCAG on static bars. The 48 px bar is judgement |
| 9 | All | **Tag only the exception.** No "Must know" in 60 min, only "Good to know" and "Extra". Put the full form of a short name on its own line where the column is under 20rem, so that names stay easy to scan. | Weak: judgement from signaling |
| 10 | All | **Comparisons as a table** with column headings (Property, A, B). On a phone at most three columns. Keep "Not the same as" in the entry for a single sentence. | Medium for headings (Apple), weak for the gain |
| 11 | 820 | **Use the full width.** `main.one` stops at 46rem and leaves about 60 px empty on each side. Use the screen less 20 px on each side. One column then has about 66 characters. | Weak: arithmetic and the owner's rule |
| 12 | All | `text-wrap: pretty` on definitions, `balance` on headings. | Weak: looks only |

**Keep:** one area at a time, the highlighted list on the left, the field instead of the list on a phone, bold names, the button "Next", and `columns` for print, where a page has a fixed height.

**Check after building:** Tab order against the visible order, every size at 200 percent text, 320 px width, and a heading under the sticky bar after a jump.

## What could not be checked

- **Not opened:** full texts of Baker, Braganza, Hornof 2001, Hartley and Trueman, Lorch, Johnson and Mayer, Holsanova, and Schroeder and Cenkci. A [meta-analysis of signaling](https://doi.org/10.1016/j.edurev.2017.11.001) (Schneider and others 2018) was not readable even as an abstract, so nothing here rests on it. A dictionary study in Lexikos on where to place signposts did not load.
- **Not found:** a study of columns taller than the screen, of run-in labels, of a sticky list against none for learning, or a limit for fixed bars on a phone.
- WWDC sessions were not searched again. The Apple points come from the HIG pages, and those of Nielsen Norman Group and MDN were read through a summarizing tool.

## What was built from it (2026-12-24)

- Built: 1 to 8, 11 and the `text-wrap: pretty` part of 12. In 1, an iPad keeps the box for words in view, and only the three filters wait behind the button.
- Changed: 9. The owner asked for the tags, so "Must know" stays, but as plain small text instead of a coloured pill. The label "What it is" is gone, because that line stands right under the name.
- Not built: 10, because the comparisons are single sentences in the data, and the links under the title at 1180.
- Measured in WebKit, first concept in 15 min: 331 of 844 px on a phone, 292 of 1180 on an iPad, 292 of 900 on a computer. In 60 min it is 44 px lower, because a topic has a title.

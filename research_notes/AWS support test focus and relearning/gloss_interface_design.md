# Tap-or-hover explanations ("glosses") of technical terms in a static study guide and quiz: iPad Safari 17+ and desktop browsers (research as of 15 December 2026)

Conventions: source content is paraphrased rather than quoted. "Fetched" sources were read in full during this session. Items marked *(search summary only)* come from search-result summaries that were not opened, so treat them as weaker evidence. Browser-support facts carry the source's date. Sources that show no date are marked "undated", and all were fetched on 15 Dec 2026.

## 1. Which pattern fits best: tooltip, toggletip, popover, inline expansion (details/summary), or side panel / bottom sheet? What do the APG, Inclusive Components, GOV.UK, NN/g and Apple HIG recommend?

### Takeaway
The best fit is a click/tap-to-open **toggletip**: a real `<button>` that shows a short, text-only explanation next to the term. In effect this is the APG Disclosure pattern drawn as a small bubble. Hover-only tooltips and the `title` attribute do not work on touch, so hover can only ever be an optional extra for mouse users. On narrow (compact) widths the same content should appear as a bottom sheet or panel. Anything long, structured or essential belongs in the body text or on a glossary page.

### Cited Findings
**Tooltips (triggered by hover or focus)**
- The APG defines a tooltip as a popup that shows information about an element when that element gets keyboard focus or mouse hover. The APG labels the pattern as work in progress without task-force consensus. It has no finished example and says nothing about touch input. — [W3C WAI-ARIA APG: Tooltip Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/tooltip/)
- APG: tooltip widgets never take focus. Hover content that needs focusable elements should be built as a non-modal dialog. — [APG: Tooltip Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/tooltip/)
- Sarah Higley (17 Aug 2019) defines a tooltip as a non-modal overlay holding text-only content that adds supplemental information about an existing control. Rich or interactive popups are not tooltips and are better served by a disclosure button pattern. — [Higley, "Tooltips in the time of WCAG 2.1"](https://sarahmhigley.com/writing/tooltips-in-wcag-21/)
- Higley says tooltips on buttons or links cannot be reached on touch devices: there is no hover, and such controls cannot be focused without activating them. She says there is no workaround. Form inputs are the exception, because tapping them focuses them. — [Higley 2019](https://sarahmhigley.com/writing/tooltips-in-wcag-21/)
- NN/g (Alita Kendrick, 27 Jan 2019) says tooltips are triggered by hover, so they are generally unavailable on touchscreens. The touch equivalent is a "popup tip" opened by tap or click, usually marked with a "?" or "i" icon. — [NN/g, Tooltip Guidelines](https://www.nngroup.com/articles/tooltip-guidelines/)
- NN/g: never put information that is needed to complete a task in a tooltip. Important information should stay on the page, because tooltips disappear. — [NN/g 2019](https://www.nngroup.com/articles/tooltip-guidelines/)

**Toggletips (triggered by click or tap)**
- Heydon Pickering's checklist: if there is room, use neither tooltips nor toggletips, and write clear labels and enough body text instead. Tooltips are a last resort for scarce space, such as dense toolbars, and should only label or describe their own trigger. Toggletips are for supplementary information, where the button exists only to reveal a message. — [Inclusive Components, "Tooltips & Toggletips"](https://inclusive-components.design/tooltips-toggletips/) (the article is undated in the fetched copy)
- Pickering: on touch screens, hover/focus tooltips show only while the finger is pressing the button, because focus and the active state happen at the same time. He prefers showing the content inline as the baseline and enhancing it into a toggletip. — [Inclusive Components](https://inclusive-components.design/tooltips-toggletips/)
- Chrome's "modern web guidance" separates two cases. A tooltip describes a control that does something else; it is linked with `aria-describedby` and never `aria-expanded`. A toggletip trigger's only job is to reveal content, and it uses `aria-expanded`. — [Chrome for Developers, interest-triggered tooltips guide](https://developer.chrome.com/docs/modern-web-guidance/guides/ui-behaviors/interest-triggered-tooltips) (undated)

**Inline expansion (details/summary)**
- GOV.UK Design System, Details component: use it to make a page easier to scan when only some users need the extra information. Do not use it to hide information that most users need. Prefer it over tabs or an accordion when there is only one section. Keep the summary text short and descriptive. — [GOV.UK Design System: Details](https://design-system.service.gov.uk/components/details/)
- GOV.UK's notes on Details report three issues. Some users avoid clicking the summary because they think it will take them to another page. Some voice-control users may not be able to operate it. GOV.UK Frontend v5.7.0 (Oct 2024) fixed a bug where the expanded state was not announced on iOS. — [GOV.UK Design System: Details](https://design-system.service.gov.uk/components/details/)
- I found no GOV.UK Design System tooltip or toggletip component. Searching the GOV.UK backlog repository for "tooltip" returned zero issues, and a wider web search found only other governments' design systems. — [GitHub alphagov/govuk-design-system-backlog, search "tooltip"](https://github.com/alphagov/govuk-design-system-backlog/issues?q=tooltip)

**Popovers and sheets (Apple HIG)**
- Apple HIG: a popover is a temporary view shown above other content when someone clicks or taps a control. Use it for a small amount of information or functionality. Don't use it for warnings, because people can miss it or close it by accident; use an alert instead. — [Apple HIG: Popovers](https://developer.apple.com/design/human-interface-guidelines/popovers) (undated; read through Apple's JSON data endpoint)
- Apple HIG for iOS/iPadOS: avoid popovers in compact views. Reserve them for wide views, and in compact views present the information in a sheet, a full-screen modal view. — [Apple HIG: Popovers](https://developer.apple.com/design/human-interface-guidelines/popovers)

**A comparable public-sector design system**
- U.S. Web Design System (page last updated 23 May 2025, USWDS 3.13.0): tooltips are for helpful information that is not critical, and they work best with short helper text. Don't hide information needed to complete a task behind them. Skip them if the content fits on the page. A tooltip nobody finds is useless, so attach tooltips only to elements that look interactive. — [USWDS: Tooltip](https://designsystem.digital.gov/components/tooltip/)

### Inferences
- **Recommended main pattern:** a toggletip built as an APG-style disclosure. It is a `<button type="button">` whose visible text is the term, with `aria-expanded`, and the explanation element sits directly after it in the DOM. Click, tap, Enter or Space opens it. Of the patterns considered, it is the only one the sources treat as workable for touch, keyboard, mouse and screen-reader users alike.
- **Hover is optional and for mouse users only.** A hover preview can be added for mouse pointers (Q3 explains how to detect them), but the click/tap toggletip must stay the main interaction. A design that opens only on click or tap avoids the extra WCAG 1.4.13 obligations (see Q2).
- **Order of preference for this project:**
  1. An inline definition in the prose, for terms most learners need (the GOV.UK and Pickering rule).
  2. A toggletip bubble on wide screens, for supplementary definitions.
  3. The same content as a bottom sheet on compact widths (Apple HIG).
  4. A glossary page or section, for long entries.
  5. `<details>`, only for block-level "Key terms in this question" panels, never inside a sentence.
- `<details>`/`<summary>` is a poor fit **inside a sentence**. It is a block-level disclosure (GOV.UK treats it as a "show more" section), so opening it pushes the content below it down. In a quiz, that can move answer buttons under the learner's finger. I did not re-check this session that the HTML spec classes `<details>` as flow content rather than phrasing content.
- A fixed **side panel** on desktop is reasonable for long explanations. It doesn't cover the text, which fits the NN/g and Apple advice not to cover related content, but it puts the explanation away from the term. For short content, a bubble beside the term is closer to Apple's guidance.

### Gaps
- The APG has no toggletip pattern, and its tooltip pattern is unfinished. Guidance on toggletips comes from Pickering, Chrome's guidance and design systems rather than from a W3C pattern.
- I found no published GOV.UK position on tooltips or toggletips: there is no component and no backlog issue.
- I could not find a dedicated Adrian Roselli article on tooltips or toggletips; a guessed "defining toggletip" URL returned 404. Only his note on popovers and dialogs was found (used in Q6).
- No source offered user research on toggletips in learning or quiz settings.

## 2. What does WCAG 2.2 require, and which ARIA roles and attributes are correct for a term button that opens an explanation?

### Takeaway
A native `<button type="button">` meets 2.1.1, 2.5.3 and 4.1.2 under these conditions:
- its accessible name is the visible term text;
- `aria-expanded` is kept in sync, and `aria-controls` is optional;
- the explanation sits right after the button in the DOM.

A text-only bubble needs no role. Use a non-modal `role="dialog"` only if the bubble contains something focusable, such as a close button or links. Keep `role="tooltip"` with `aria-describedby` for true hover/focus tooltips that describe a control. SC 1.4.13 applies only if hover or focus also opens the explanation.

### Cited Findings
**WCAG 2.2 normative requirements** (W3C Recommendation; the version fetched is dated 12 Dec 2024)
- 1.4.13 Content on Hover or Focus (AA) applies when hover or focus makes extra content appear. That content must be:
  - dismissible without moving the pointer or focus, unless it reports an input error or covers nothing;
  - hoverable, so the pointer can move onto it without it disappearing;
  - persistent, staying until the trigger is removed, the user dismisses it, or it stops being valid.
  
  Content whose presentation the browser controls, and the author has not changed, is exempt. — [Understanding 1.4.13](https://www.w3.org/WAI/WCAG22/Understanding/content-on-hover-or-focus.html)
- The 1.4.13 Understanding document:
  - covers only content triggered by hover or focus, and does not mention click, tap, touch or mobile;
  - gives Escape as one example of a dismissal mechanism, not as a required key;
  - uses the browser's `title` tooltip as its example of exempt, browser-controlled content;
  - lists SCR39 as a sufficient technique, and F95 (not hoverable) and F114 (cannot be dismissed without moving pointer or focus) as failures. — [Understanding 1.4.13](https://www.w3.org/WAI/WCAG22/Understanding/content-on-hover-or-focus.html)
- 2.1.1 Keyboard (A): everything can be operated from a keyboard without needing specific keystroke timing. 2.1.2 No Keyboard Trap (A): focus can always be moved away with the keyboard. 2.4.3 Focus Order (A): the focus order keeps meaning and operability. — [WCAG 2.2](https://www.w3.org/TR/WCAG22/)
- 2.4.11 Focus Not Obscured (Minimum) (AA, new in 2.2): when a component has keyboard focus, content the author added must not hide it completely. — [WCAG 2.2](https://www.w3.org/TR/WCAG22/)
- Pointer criteria:
  - 2.5.1 Pointer Gestures (A): every function works with a single pointer, without path-based gestures.
  - 2.5.2 Pointer Cancellation (A): the main option is that the down-event does not run the function. The alternatives are abort/undo or reversal on the up-event.
  - 2.5.3 Label in Name (A): a component's accessible name contains its visible text label.
  - 2.5.7 Dragging Movements (AA): anything done by dragging can also be done with a single pointer without dragging.
  
  — [WCAG 2.2](https://www.w3.org/TR/WCAG22/)
- 2.5.8 Target Size (Minimum) (AA): targets must be at least 24×24 CSS px, or spaced so that 24 px circles centred on them don't overlap. An **Inline** exception covers targets in a sentence, or targets whose size is limited by the line-height of the surrounding text. The Understanding document says links inside paragraphs need not meet 24×24, and that readable line-height comes first. For important controls it suggests aiming for 2.5.5 Target Size (Enhanced), which uses 44×44. — [Understanding 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html)
- 3.1.3 Unusual Words (AAA): a mechanism must exist to find definitions of words used in an unusual or restricted way, including jargon. 3.1.4 Abbreviations (AAA): a mechanism must exist to find the expanded form or meaning of abbreviations. — [WCAG 2.2](https://www.w3.org/TR/WCAG22/)
- 3.2.1 On Focus (A): receiving focus must not cause a change of context. 4.1.2 Name, Role, Value (A): name and role can be determined by software, states the user can set can be set by software, and changes are reported to assistive technology. 4.1.3 Status Messages (AA): assistive technology can present status messages without moving focus. — [WCAG 2.2](https://www.w3.org/TR/WCAG22/)

**ARIA patterns**
- APG Disclosure (Show/Hide): the control has role button. `aria-expanded` is true when the content is shown and false when it is hidden. `aria-controls`, pointing at the content, is optional. Enter and Space toggle the content. The APG page does not say where the content must sit in the DOM. — [APG: Disclosure Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/)
- APG Tooltip: the popup has role `tooltip`, and the trigger points to it with `aria-describedby`. Escape closes it, and focus stays on the trigger. A tooltip opened by focus closes when focus leaves. — [APG: Tooltip Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/tooltip/)
- Pickering on ARIA:
  - Never use `aria-describedby` for a toggletip. Screen-reader users would hear the content before pressing, and the button would seem pointless.
  - His toggletip is an icon button (accessible name "more info") next to an empty `role="status"` live region. Each click clears and refills the region, after a timeout of about 100 ms so that it is announced again.
  - For tooltips that *name* a control he uses `aria-labelledby` with `role="tooltip"`; for supplementary descriptions he uses `aria-describedby`.
  
  — [Inclusive Components](https://inclusive-components.design/tooltips-toggletips/)
- Higley (2019):
  - `role="tooltip"` does not meaningfully change screen-reader output, so it is optional; use it only with `aria-describedby` descriptions.
  - Avoid `aria-live` for tooltips: live regions cannot be reliably re-read, may interrupt, and cannot be turned off by the user.
  - Don't put `aria-haspopup` on tooltip triggers, because it applies only to interactive popup types.
  
  — [Higley 2019](https://sarahmhigley.com/writing/tooltips-in-wcag-21/)
- MDN, Using the Popover API:
  - The `popover` attribute adds no widget role; a popover `div` or `span` is exposed as `group`. Authors must choose a semantic element or add a role.
  - When a button is linked with `popovertarget`, browsers do four things: expose an expanded/collapsed state on the button (equivalent to `aria-expanded`); make the popover next in keyboard focus order; return focus to the button when the popover is closed from the keyboard; and expose an `aria-details`-like relationship, unless the popover already directly follows the button.
  - `popovertarget` does not imply `aria-controls` or `aria-haspopup`.
  - MDN still recommends placing the popover immediately after its button, so reading order matches focus order.
  
  — [MDN: Using the Popover API](https://developer.mozilla.org/en-US/docs/Web/API/Popover_API/Using)
- Chrome guidance: toggletip triggers use `aria-expanded`. Don't move focus into the popup when hover or focus ("interest") opens it, because that would fail 3.2.1. It restates the three 1.4.13 conditions and gives example show/hide delays of 0.2 s and 0.1 s. — [Chrome interest-triggered tooltips guide](https://developer.chrome.com/docs/modern-web-guidance/guides/ui-behaviors/interest-triggered-tooltips)
- MDN: Safari deliberately does not focus a `<button>` when it is clicked, unlike most browsers. — [MDN: button element](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button)

### Inferences
- **Recommended semantics for a text-only gloss:**
  - Trigger: `<button type="button" class="term" aria-expanded="false" aria-controls="g-tcp-1">TCP</button>`. A native button provides the role, Enter/Space and focus (2.1.1, 4.1.2), and its visible text is the accessible name (2.5.3). Don't override the name with an `aria-label` such as "more info"; that pattern is for icon-only buttons. Visually hidden text such as ", definition" may be added, because the name still contains the visible text.
  - Explanation: a `<span id="g-tcp-1" class="gloss" hidden>` placed immediately after the button, with no role. A span is phrasing content, so it is valid inside `<p>`. If the popover attribute is used, the span is exposed as `group`, which is harmless.
  - Don't link the term button to its own gloss with `aria-describedby` (Pickering; Chrome guidance), and don't add `aria-haspopup` (Higley; MDN).
  - Update `aria-expanded` on every open and close (4.1.2 requires changes to be reported). `popovertarget` does this automatically where supported, but setting it in JS works just as well and doesn't need the popover attribute.
- **Live regions are optional, and the sources disagree.** Pickering's `role="status"` approach announces the text on click, while Higley warns against live regions for this kind of content. With `aria-expanded` and the gloss placed right after the button, a screen-reader user hears "expanded" and reads the gloss next, so no live region is needed. If one is used, keep a single polite region with short text.
- **Dialog version:** if the popup holds a close button or a "More in glossary" link, treat it as a non-modal dialog: `role="dialog"`, labelled by the term, with focus moved in on open and back to the term on close. This follows the APG (focusable hover content becomes a non-modal dialog) and Pickering (interactive content belongs in dialogs). The bottom sheet on small screens is the natural place for this version.
- **Applying the pointer criteria:**
  - Open and close on `click`, the up-event, never on `pointerdown` or `touchstart` (2.5.2).
  - Every way of closing needs a tap option, so no sheet that closes only by swipe or drag (2.5.1, 2.5.7).
  - Term buttons inline in a sentence fall under the 2.5.8 Inline exception. Standalone "?" or "i" buttons, for example beside quiz options, need at least 24×24 CSS px or enough spacing, and 44×44 is better for touch (2.5.5).
- **Placement limits from WCAG:** the bubble or sheet must not fully cover the focused term (2.4.11). It must stay usable at narrow widths (1.4.10 Reflow), which is another reason to switch to a full-width sheet on small screens.
- **If a hover preview is added** for mouse users, it must meet 1.4.13 (technique SCR39):
  - no gap between term and bubble, or an invisible "bridge" across it;
  - Escape closes it without the pointer moving;
  - it stays open while the pointer is over either the term or the bubble.
  
  Don't open on keyboard focus alone: tabbing through a paragraph would set off a stream of popups, and opening on Enter/Space is enough.
- **Safari focus quirk:** Safari doesn't focus clicked buttons. So closing the gloss on `blur`/`focusout` (Pickering's "blur dismisses"), or assuming `document.activeElement` is the term, will misbehave in Safari. Handle outside taps and Escape explicitly instead.
- Glosses plus a glossary page line up with the AAA criteria 3.1.3 and 3.1.4 (techniques in Q4).

### Gaps
- No fetched source says how VoiceOver on iPadOS, or other screen readers, announce an inline `<button aria-expanded>` in the middle of a sentence. This needs testing on the device.
- WCAG has no success criterion specifically about popups opened by click. Their obligations come from 2.1.1, 2.4.3, 2.4.11, the 2.5.x criteria and 4.1.2, not from 1.4.13.
- I did not research screen-reader support for `aria-controls` and `aria-details`.

## 3. iPad and iPhone Safari specifics: hover emulation on tap, sticky hover, the title attribute, popover and anchor-positioning support, hover/pointer media queries, scroll jumps, keeping the popup in the viewport

### Takeaway
On iPadOS, treat every interaction as "tap, then click". Don't depend on hover, CSS `:hover` reveals, `title`, or blur/focus. On Safari 17.0–18.2, don't depend on the popover attribute's built-in light dismiss either. The `popover` attribute itself is safe from Safari 17.0 and is useful for drawing the gloss above everything else (the top layer), but closing should be scripted. CSS anchor positioning arrived in Safari 26.0, which caniuse rates as partial support; full support starts at Safari 27. Safari 17–25 therefore needs JavaScript positioning.

### Cited Findings
**Hover emulation and sticky hover**
- Apple's Safari Web Content Guide (archived; last updated 12 Dec 2016):
  - Tapping a clickable element sends mouseover, mousemove, mousedown, mouseup, then click.
  - If the page content changes during the mousemove step, the remaining events, including click, are not sent. This lets the user tap the new content.
  - Tapping an element that isn't clickable produces no mouse events.
  - mouseout fires only when the user taps another clickable item.
  
  — [Apple, Safari Web Content Guide: Handling Events](https://developer.apple.com/library/archive/documentation/AppleApplications/Reference/SafariWebContent/HandlingEvents/HandlingEvents.html)
- *(search summary only)* On touch, `:hover` styles "stick": a tap applies the hover state, and it stays until the user taps somewhere else. A common fix is to wrap hover styles in `@media (hover: hover) and (pointer: fine)`. — [CSS-Tricks, on sticky hover states](https://css-tricks.com/?p=320427)
- *(search summary only)* WebKit bug 209292 (2020, when iPadOS 13.4 added mouse support): with a mouse or trackpad attached to an iPad, `pointer: fine`, `any-pointer: fine`, `hover: hover` and `any-hover: hover` all evaluated as false. The reporter argued the `any-*` queries should match. I could not confirm current behaviour. — [WebKit bug 209292](https://bugs.webkit.org/show_bug.cgi?id=209292)
- MDN: `PointerEvent.pointerType` is "mouse", "pen" or "touch", or an empty string if the type is unknown. Pointer Events have been Baseline widely available since July 2020. — [MDN: pointerType](https://developer.mozilla.org/en-US/docs/Web/API/PointerEvent/pointerType)

**The title attribute**
- MDN: relying on `title` causes serious problems for many groups because browser support is inconsistent:
  - touch-only users;
  - keyboard users;
  - screen-reader and magnifier users;
  - people with motor impairments;
  - people with cognitive disabilities.
  
  MDN points to Inclusive Components' tooltip and toggletip patterns instead. For `<abbr>`, MDN prefers writing the expansion in plain text at first use over relying on `title`. — [MDN: title attribute](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/title)
- Pickering: touch and keyboard users never see `title` tooltips, and many screen-reader setups ignore them. — [Inclusive Components](https://inclusive-components.design/tooltips-toggletips/)

**Popover attribute support in Safari**
- WebKit (15 Sep 2025): the `popover` attribute shipped in Safari 17.0. — [WebKit, Features in Safari 26.0](https://webkit.org/blog/17333/webkit-features-in-safari-26-0/)
- web.dev (7 Feb 2025): on iOS and iPadOS Safari, tapping outside an open popover did not close it, so there was no light dismiss. The fix arrived in Safari 18.3. web.dev says Popover should not have been declared Baseline before that fix. Popover became Baseline Newly available on 27 Jan 2025. — [web.dev: Popover API is now Baseline Newly available](https://web.dev/blog/popover-baseline)
- *(search summary only)* WebKit bug 267688 reported the missing light dismiss in Safari 17.2 on iPadOS and 17.2.1 on iOS. It also reported that Escape did not close popovers on an iPad with a hardware keyboard. — [WebKit bug 267688](https://bugs.webkit.org/show_bug.cgi?id=267688); [webkit-unassigned list, Mar 2024](https://lists.webkit.org/pipermail/webkit-unassigned/2024-March/1155215.html)
- *(search summary only)* WebKit bug 308293 (opened Feb 2026): light dismiss on iOS ignores `<input type="button" popovertarget>` triggers but works with `<button>` triggers. Its current status is unknown. — [WebKit bug 308293](https://bugs.webkit.org/show_bug.cgi?id=308293)
- MDN on popover types:
  - `popover="auto"` (the default) closes on a tap or click outside (light dismiss) and on Escape. Usually only one can be open at a time; nested popovers are the exception.
  - `popover="manual"` has no light dismiss and allows several to be open at once.
  - `popover="hint"` falls back to `manual` in browsers that don't support it.
  
  To detect support, check that `HTMLElement.prototype` has its own `popover` property. An open popover goes into the top layer, above all page content. — [MDN: Using the Popover API](https://developer.mozilla.org/en-US/docs/Web/API/Popover_API/Using)
- Chrome guidance: interest invokers (the `interestfor` attribute) open popovers on hover, focus and long-press. The guide recommends `popover="hint"` for tooltips and offers a polyfill. Its browser-support data appears only as embedded widgets, not in the text. — [Chrome interest-triggered tooltips guide](https://developer.chrome.com/docs/modern-web-guidance/guides/ui-behaviors/interest-triggered-tooltips)

**CSS anchor positioning**
- WebKit (15 Sep 2025): anchor positioning shipped in Safari 26.0, including `position-area`, `anchor()`, and `position-try` for fallback positions when space runs out. — [WebKit, Features in Safari 26.0](https://webkit.org/blog/17333/webkit-features-in-safari-26-0/)
- caniuse (fetched 15 Dec 2026; usage data from Nov 2026):

  | Browser | Partial support | Full support |
  |---|---|---|
  | Safari (macOS) | 26.0–26.6 | 27 and later |
  | Safari (iOS) | 26.0–26.7 | 27.0–27.3 |
  | Chrome and Edge | from 125 (behind a flag in 117–124) | not listed |
  | Firefox | from 147 | not listed |

  The page doesn't explain what Safari's "partial" support covers. — [caniuse: CSS Anchor Positioning](https://caniuse.com/css-anchor-positioning)
- MDN on anchoring popovers:
  - A popover linked to its button gets an implicit anchor. `position-area` uses it automatically, while `anchor()` and `anchor-center` need `position-anchor: auto`.
  - Set the popover's margin to 0 when using `anchor()`, because the default style centres popovers with fixed positioning and auto margins.
  - MDN's demo nests hint popovers inside their buttons, so that browsers without anchor positioning still show them near the control.
  
  — [MDN: Using the Popover API](https://developer.mozilla.org/en-US/docs/Web/API/Popover_API/Using)

**Detecting taps outside the popup**
- *(search summary only; sources from 2010–2014)* iOS Safari sends click events to delegated listeners (on an ancestor or the document) only when the tapped element is a link or form control, or has `cursor: pointer` on itself or an ancestor. Workarounds are `cursor: pointer`, a click handler on the element itself, or touch events, which fire either way. — [QuirksMode: click event delegation on the iPhone](https://quirksmode.org/blog/archives/2010/10/click_event_del_1.html); [QuirksMode: mouse event bubbling in iOS](https://quirksmode.org/blog/archives/2014/02/mouse_event_bub.html); [React issue #2055](https://github.com/facebook/react/issues/2055)

**Placement**
- Apple HIG: the popover's arrow should point as directly as possible at the element that opened it. Ideally the popover doesn't cover that element or other essential content, and it is only as big as its contents. — [Apple HIG: Popovers](https://developer.apple.com/design/human-interface-guidelines/popovers)
- NN/g: tooltips that block related content make users repeat steps. Test the placement, and use arrows when several elements are close together. — [NN/g 2019](https://www.nngroup.com/articles/tooltip-guidelines/)

### Inferences
- **Event model:** open and close on the term button's `click` only. In all target browsers, `click` fires for touch taps, mouse clicks and keyboard Enter/Space on a native button.
  - If you want a hover preview for mouse users, use `pointerenter`/`pointerleave` and act only when `event.pointerType === 'mouse'`.
  - Never open on `mouseover`/`mouseenter`. On iOS the emulated mouseover would show the bubble, that change would swallow the click, and the next tap would toggle it shut: the classic "needs two taps" bug.
- **Don't use media queries to decide behaviour.** An iPad can have touch and a trackpad at the same time, and WebKit's handling of `(hover)`/`(pointer)` with a trackpad has been unreliable. Use `@media (hover: hover) and (pointer: fine)` only for the term's cosmetic hover styling, and decide behaviour per event from `pointerType`.
- **No CSS-only `:hover`/`:focus` reveals**, such as `.term:hover + .gloss {display:block}`. They stick on iOS, behave inconsistently with the keyboard, and cannot expose `aria-expanded`.
- **Using popover on Safari 17+:** if you want the top layer, which escapes the `overflow: hidden` and z-index of quiz cards, use `popover="manual"`. Then script the outside tap, Escape and one-at-a-time rule, so behaviour is the same on Safari 17.0–18.2, where native light dismiss is broken, and on later versions.
  - Detect support in ES5 with `Object.prototype.hasOwnProperty.call(HTMLElement.prototype, 'popover')`. Where it is missing, fall back to the `hidden` attribute plus absolute positioning.
  - Use `<button>` triggers, not `<input type="button">`.
- **Outside-tap listener:** listen on the document for `pointerup`, with `touchend` as a backup, rather than relying on delegated `click`, because iOS may not send clicks from text that isn't clickable. Under the Pointer Events model, a touch that becomes a scroll should end in `pointercancel`, not `pointerup`, so scrolling should not count as an outside tap. Check this on a device.
- **Positioning without anchor positioning (JS):**
  - Measure the term with `getBoundingClientRect()` and place the bubble below it by default, flipping it above when there isn't room.
  - Keep it inside the viewport horizontally with a margin of about 8 px, and cap its width at about 20–24 em, never wider than the viewport minus margins.
  - Use `position: absolute` in page coordinates so the bubble scrolls with the text, or re-place it on scroll and resize.
  - Add anchor positioning (`position-area` with `position-try` fallbacks) on top through `@supports` only after testing, because caniuse still rates Safari 26.x and Chromium as partial.
- **Compact widths:** below a breakpoint of about 600 CSS px, which also covers iPad Split View and Slide Over, show the same content as a full-width bottom sheet with a visible close button. Scroll the term into view above the sheet if needed (2.4.11), and keep the sheet within the visible viewport.
- **Avoiding scroll jumps:**
  - Keep the bubble out of the normal flow so opening it doesn't reflow the paragraph.
  - In the text-only version, leave focus on the term button; no programmatic focus means no scroll.
  - In the dialog version, position the popup before focusing it, and use `focus({preventScroll: true})`; I did not check Safari support for this.
  - Avoid inline expansion inside quiz questions, because it shifts the answer buttons.
- **Delivery over file://** *(not checked this session)*: put the glossary data in a `<script src="glossary.js">` that defines a global object, instead of loading JSON with XHR or fetch, because browsers commonly block file:// requests. Test in each target browser.

### Gaps
- I found no current (Safari 26/27) primary source on how `(hover)`, `(any-hover)`, `(pointer)` and `(any-pointer)` evaluate on an iPad with a trackpad or with Apple Pencil hover. The WebKit bug dates from 2020.
- I found no confirmed Safari support status for `popover="hint"` or `interestfor` as of December 2026; Chrome's guide gives no version numbers in its text. Neither can be used under the Safari 17+ requirement anyway, and `hint` falls back to `manual`.
- The click-delegation rule comes from QuirksMode posts from 2010–2014 and a React issue. One search summary also said Safari 18.2 began sending click as a pointer event. I did not verify either claim, or whether the delegation rule still applies.
- caniuse doesn't explain what "partial" anchor positioning means for Safari 26.x.
- I found no primary source on avoiding scroll jumps with popups in iOS Safari, and did not check `preventScroll` support.

## 4. Visual marking, how often to mark terms, and maximum text length

### Takeaway
- **Marking:** mark glossed terms with a dotted underline (the browser default for `<abbr title>`), clearly different from the solid underline of navigation links, and make them look and behave like controls.
- **Frequency:** gloss the first occurrence in each section and in each quiz question stem, backed by a glossary for the whole page.
- **Length:** keep popup text to the expansion plus one or two sentences of plain text. Anything longer, structured (lists, code, diagrams), linked or essential belongs in the prose or on a glossary page or panel.

### Cited Findings
- The WHATWG HTML rendering section (15.3.4, phrasing content) gives `abbr[title]` and `acronym[title]` a dotted underline in the default browser stylesheet, and shows `dfn` in italics. — [WHATWG HTML: Rendering](https://html.spec.whatwg.org/multipage/rendering.html)
- NN/g: tooltips are hard to discover because they usually have no visual cue. Provide them consistently for every relevant element, not just some. — [NN/g 2019](https://www.nngroup.com/articles/tooltip-guidelines/)
- USWDS: tooltips must be discoverable, so put them only on elements that look interactive. Use them the same way in all similar contexts, avoid clashing hover and focus events, and keep the text short. — [USWDS: Tooltip](https://designsystem.digital.gov/components/tooltip/)
- GOV.UK research on Details: some users avoid clicking disclosure links because they expect to be taken to another page. — [GOV.UK Design System: Details](https://design-system.service.gov.uk/components/details/)
- GOV.UK writing guidance: technical terms are acceptable and are not always jargon, but explain them in plain English the first time they are used. — [GOV.UK: Clear language](https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/writing-guidelines/clear-language/)
- WCAG Understanding 3.1.4 (AAA) — [Understanding 3.1.4](https://www.w3.org/WAI/WCAG22/Understanding/abbreviations.html):
  - When an abbreviation has one meaning on a page, either of these is sufficient:
    - give the expansion at its **first occurrence**: G102 using G97 (expansion immediately before or after the first use) or G55 (link to a definition);
    - cover **every occurrence** with G55, G62 (glossary) or G70 (dictionary search).
  - If it has different meanings on the same page, every occurrence must be explained (G55).
  - Abbreviations that have become ordinary words, such as "laser", are exempt. Common or familiar abbreviations are not.
  - The `<abbr>` element technique (H28) is advisory only.
- MDN: if `title` is used on `<abbr>`, it must contain the full expansion. It is better to write the expansion in plain text at first use and mark the abbreviation with `<abbr>`. — [MDN: title attribute](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/title)
- On length, no source gives a numeric limit:
  - NN/g: tooltips are microcontent, and long content stops being a "tip"; one to several lines is fine if it doesn't block related content. — [NN/g 2019](https://www.nngroup.com/articles/tooltip-guidelines/)
  - USWDS: tooltips are microcopy and should be brief; if the content fits on the page, show it there. — [USWDS: Tooltip](https://designsystem.digital.gov/components/tooltip/)
  - Apple: a popover is for a small amount of information and should be only as big as its content. — [Apple HIG: Popovers](https://developer.apple.com/design/human-interface-guidelines/popovers)
  - Pickering: no word limits, but much toggletip content could simply be part of the prose. — [Inclusive Components](https://inclusive-components.design/tooltips-toggletips/)
  - GOV.UK: don't hide what most users need. — [GOV.UK Design System: Details](https://design-system.service.gov.uk/components/details/)
- USWDS 3.13.0 (23 May 2025) turned off the tooltip's non-essential transition when the user asks for reduced motion. — [USWDS: Tooltip](https://designsystem.digital.gov/components/tooltip/)

### Inferences
- **Visual rules:**
  - Use a dotted (not solid) underline with a small offset, in the body-text colour or a subtle accent. Keep the solid underline for navigation links, so learners can tell "opens an explanation here" from "goes somewhere else". This addresses the GOV.UK finding.
  - Reset the button's own styling (`font: inherit; color: inherit; background: none; border: 0; padding: 0`) so the term reads as part of the sentence.
  - Show a clear focus ring, and an "open" state such as a light background tint while `aria-expanded="true"`.
  - Set `cursor: help` or `pointer` only inside `@media (hover: hover)`.
  - Never rely on colour alone, and respect `prefers-reduced-motion` for any open/close animation.
- **Frequency:**
  - Gloss the first occurrence of a term in each major section, for example each `<h2>`, not every occurrence.
  - Also gloss terms in every quiz question stem, because learners reach questions out of order.
  - Don't gloss inside headings, links or answer options (see Q5).
  - Gloss a term again within a section only if its meaning changes (3.1.4 Situation B).
  - Provide a glossary page or section with every term, to cover all other occurrences (G62).
- **Expansion first:** for acronyms like TCP, TLS and DNS, write the expansion into the text at first use where practical, for example "Transmission Control Protocol (TCP)". That alone satisfies G97. Use the gloss for meaning beyond the expansion.
- **Length budget:** the expansion plus one plain sentence, two at most, about 15–35 words or up to about 200 characters. Text only: bold and code are fine, but no lists, tables, images or links. Beyond that, link to the glossary entry, from the page or from the dialog/sheet version, rather than growing the bubble. If most learners need the definition to follow the material, put it in the prose instead.
- **Width:** the bubble's maximum width should be about 20–24 em, and never wider than the viewport minus margins (1.4.10).

### Gaps
- No standard, design system or study I found gives a numeric word or character limit for tooltip or toggletip text. The budget above is a synthesis, not a sourced rule.
- No source compared dotted, dashed and solid underlines, or icons, for how easily learners find glossed terms. This pass found no learning-science evidence on how often to gloss.

## 5. Nested interactive content: a defined term inside a clickable quiz answer (button or label)

### Takeaway
A term `<button>` cannot go inside an answer `<button>`, because buttons may not contain interactive content. Nor can it go inside a `<label>` wrapping the answer's radio button or checkbox, because labels may not contain other labelable elements, and tapping anywhere on a label selects its input. Keep terms in answer options as plain text and put any explanation control outside the option. Three ways to do that: a "?" button beside the option, a "Key terms in this question" disclosure below the stem, or glosses shown only in the feedback after answering.

### Cited Findings
- MDN (button): permitted content is phrasing content with no interactive content inside. Buttons associated with a form default to `type="submit"`, so buttons that don't submit need `type="button"`. — [MDN: button element](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button)
- MDN (label): permitted content is phrasing content with no nested labels and no labelable elements other than the labelled control, and `<button>` is a labelable element. MDN advises against putting links or buttons inside a label, because that makes the associated input harder to activate. Clicking or tapping a label passes focus and the activation event to its input. — [MDN: label element](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/label)
- Pickering: tooltips and toggletips must not contain interactive content such as buttons or links; that is a job for dialogs. — [Inclusive Components](https://inclusive-components.design/tooltips-toggletips/)
- 2.5.8 requires 24×24 CSS px, or enough spacing, for targets that are not inline in a sentence. — [Understanding 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html)

### Inferences
- **Why nesting fails in practice:**
  - It is invalid HTML, so event handling is unpredictable and the accessibility tree can be flattened.
  - With radios wrapped in `<label>`, a tap meant to read a definition also selects that answer, a real risk of accidental answers on iPad.
  - A gloss inside an option can't be reached as a separate control by keyboard or screen reader.
- **Pattern A, a sibling info button for each option:** `<li class="opt"><button type="button" class="answer">Use TCP for ordered delivery</button> <button type="button" class="term-info" aria-expanded="false" aria-controls="q3-g-tcp" aria-label="Explain TCP">?</button> <span id="q3-g-tcp" class="gloss" hidden>…</span></li>`. The same works with a radio and label, with the info button outside the `<label>`. The info button needs at least 24×24 CSS px (44×44 is better for touch) and space between it and the answer target.
- **Pattern B, one "Key terms in this question" disclosure:** an APG disclosure or `<details>` placed between the stem and the options, or after the options, listing every glossed term in the stem and options. It means one control per question, no clutter and no nesting. This is probably the best default for a quiz.
- **Pattern C, defer:** show definitions of terms used in options only in the feedback after the learner answers. Glossing the options before an answer can give the answer away. For example, a DNS gloss saying it "resolves names to IP addresses" answers "Which service resolves names?".
- **Styling:** don't give plain option text the same dotted-underline style as interactive terms. A cue that looks tappable but isn't breaks the "looks interactive means is interactive" rule (USWDS, NN/g).
- **Don't** attach definitions to answer buttons with `aria-describedby`. Screen readers would read every definition with every option, which is verbose and can give the answer away.
- **Shared handlers:** if one click handler on the document serves both answer buttons and info buttons, branch on the nearest matching ancestor, for example `closest('.term-info')` versus `closest('.answer')`, so that opening a gloss never records an answer.
- The same nesting rule applies to terms inside links: keep the link text plain and put the gloss trigger outside the link. I did not re-fetch the link content-model text this session.

### Gaps
- No authoritative source deals specifically with glossary terms inside quiz answer options. These recommendations are inferred from HTML content-model rules, MDN's label guidance and toggletip guidance.
- I did not research the assessment-design question of whether glossing options before an answer undermines the quiz.

## 6. How should the popup close, and should only one be open at a time?

### Takeaway
Keep only one gloss open at a time. Close it:
- when the same term is activated again (toggle);
- on Escape, using your own key handler;
- on a tap or click outside, using your own handler, because native light dismiss doesn't work on Safari 17.0–18.2;
- when another term is tapped, which should close the first and open the second in a single tap.

Add a visible close button only to the bottom-sheet/dialog version. Don't close on blur, which is unreliable in Safari, or just because the page scrolls. Do close it before any modal opens and when moving between quiz questions.

### Cited Findings
- Apple HIG — [Apple HIG: Popovers](https://developer.apple.com/design/human-interface-guidelines/popovers):
  - Popovers usually close when people tap or click outside them, or choose an item inside them.
  - A Close or Done button is worth adding when it makes things clearer.
  - Show only one popover at a time, and never open one popover from another.
  - Where possible, let a single tap both close the open popover and open another.
  - Nothing except an alert should appear on top of a popover.
- MDN: auto popovers close on a click outside (light dismiss) and on Escape, and opening one closes any other auto popover that isn't nested. Manual popovers do neither. — [MDN: Using the Popover API](https://developer.mozilla.org/en-US/docs/Web/API/Popover_API/Using)
- APG Tooltip: Escape closes it, and a tooltip opened by focus closes on blur. APG Disclosure: Enter and Space toggle the content. — [APG: Tooltip Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/tooltip/); [APG: Disclosure Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/)
- Pickering's toggletip closes on Escape, on a click outside and on blur. Clicking the button again announces the message again rather than closing it, which he finds simpler. — [Inclusive Components](https://inclusive-components.design/tooltips-toggletips/)
- Higley: Escape alone isn't enough. Pointer users may not know about it, and Escape can't be caught for a control that is hovered but not focused. Pointer users need their own way to close the tooltip, ideally a close button, and a dismissed tooltip shouldn't keep reappearing on later hovers. — [Higley 2019](https://sarahmhigley.com/writing/tooltips-in-wcag-21/)
- 1.4.13: content shown on hover or focus must be dismissible without moving the pointer or focus. — [Understanding 1.4.13](https://www.w3.org/WAI/WCAG22/Understanding/content-on-hover-or-focus.html)
- Adrian Roselli (26 May 2023, updated 5 Dec 2025) — [Roselli, Brief Note on Popovers with Dialogs](https://adrianroselli.com/2023/05/brief-note-on-popovers-with-dialogs.html):
  - His demo: a toggletip opened from a form field covered the button on a session-timeout dialog. Pressing Escape to close the toggletip also closed the dialog, and the user's work was lost.
  - With an ARIA `div role="dialog"` modal, the popover appeared in front of the modal whatever the popover type.
  - With a native `<dialog>`, a manual popover sat behind the modal, and an auto popover closed itself.
  - He advises converting modals to native `<dialog>`, or testing overlaps thoroughly, before adopting popover.
  - His 2025 update says layering top-layer and inert content is still messy (WHATWG issues #9936 and #10811).
- web.dev: native popover light dismiss did not work on iOS or iPadOS until Safari 18.3. — [web.dev, 7 Feb 2025](https://web.dev/blog/popover-baseline)
- MDN: Safari does not focus buttons when they are clicked. — [MDN: button element](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button)

### Inferences
- **Closing rules for every version:**
  1. Activating the same term toggles it closed and sets `aria-expanded="false"`. Prefer the APG toggle to Pickering's "announce again", because `aria-expanded` implies a toggle.
  2. Escape closes the open gloss. Return focus to the term only if focus was inside the gloss.
  3. A tap or click outside both the gloss and its term closes it.
  4. Activating a different term closes the current gloss and opens the new one in the same tap. The outside-tap handler must not cancel or swallow that tap.
  5. Any navigation within the quiz (next question, submit, opening a results dialog) closes all glosses first.
- **One at a time:** keep a single "currently open" reference in the script. This matches Apple's guidance and the `popover="auto"` behaviour, and keeps the screen-reader context simple.
- **Limiting Escape to the top layer:** if the quiz uses modals, Escape should close only the topmost layer. When a gloss is open, handle Escape for the gloss and stop the event spreading (`preventDefault` and `stopPropagation`, to be tested), so the same key press doesn't also close the modal, which is Roselli's failure case. Close any open gloss before a modal opens.
- **Close button:** not needed in the small text-only bubble, which keeps it free of interactive content. The bottom sheet on compact widths should have a visible close button of at least 44×44 CSS px, plus closing by tapping the background or outside, and by Escape. That version then follows dialog behaviour: focus moves in on open and back to the term on close. Never make swiping down the only way to close it (2.5.1, 2.5.7).
- **Scrolling:** don't close on scroll, because iPad readers scroll while reading the gloss. Keep the bubble attached to its term with absolute positioning in page coordinates, or re-place it on scroll. Optionally close it if the term scrolls fully out of view.
- **Blur:** don't use blur/focusout as the main way to close, because Safari doesn't focus clicked buttons. Closing when a keyboard user Tabs away is fine as a secondary behaviour.
- **Orientation and resize:** on `resize` or `orientationchange`, close the gloss or re-place it, and choose again between bubble and sheet.
- **Minimal ES5 sketch** (illustrative and untested; replace the `hidden` toggling with `showPopover()`/`hidePopover()` if you use `popover="manual"` for the top layer):

```js
(function () {
  var current = null; // { btn: <button>, tip: <span> }
  var TRIGGERS = 'button.term, button.term-info';

  function hide(restoreFocus) {
    if (!current) { return; }
    var c = current;
    current = null;
    c.btn.setAttribute('aria-expanded', 'false');
    c.tip.hidden = true;
    if (restoreFocus) { c.btn.focus(); }
  }

  function show(btn) {
    hide(false);
    var tip = document.getElementById(btn.getAttribute('aria-controls'));
    if (!tip) { return; }
    tip.hidden = false;
    btn.setAttribute('aria-expanded', 'true');
    // place(btn, tip): bubble beside the term, or bottom sheet on narrow viewports
    current = { btn: btn, tip: tip };
  }

  // Opening/toggling: click covers touch taps, mouse clicks and Enter/Space on <button>.
  document.addEventListener('click', function (e) {
    var btn = e.target.closest ? e.target.closest(TRIGGERS) : null;
    if (!btn) { return; }
    if (current && current.btn === btn) { hide(false); } else { show(btn); }
  });

  // Outside tap: pointerup (iOS may not deliver delegated clicks from plain text).
  document.addEventListener('pointerup', function (e) {
    if (!current) { return; }
    if (current.tip.contains(e.target) || current.btn.contains(e.target)) { return; }
    hide(false); // if the tap was on another term, its click event then opens that one
  });

  // Escape: capture phase so the gloss closes before any dialog handler sees the key.
  document.addEventListener('keydown', function (e) {
    if (!current) { return; }
    if (e.key === 'Escape' || e.key === 'Esc' || e.keyCode === 27) {
      hide(current.tip.contains(document.activeElement));
      e.preventDefault();
      e.stopPropagation();
    }
  }, true);
}());
```

### Gaps
- No standard addresses whether to close on scroll; the recommendation above is a judgement call.
- I did not verify how `preventDefault`/`stopPropagation` on an Escape keydown interacts with the close requests of a native `<dialog>` or popover. Roselli's 2025 update says the WHATWG is still working out the layering behaviour.

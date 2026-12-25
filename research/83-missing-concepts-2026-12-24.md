# 26 concepts that the site lacked: facts and sources (2026-12-24)

The cheat sheet (`site/read.html`) showed which basic concepts no word of the site explained. The owner asked to research the 26 of them in official sources and to add them. This note is the evidence: each line has a claim, the address of its page and a quote. The words themselves are in `site/data/t/` with `missing-concepts-2026-12-24` in the field `from`, and their places on the sheet are in `site/data/concepts/`. Where a line says "the card", it means the text of the word on the site.

## How it was done

- Four researchers read official pages: standards, laws, government agencies, the vendor's own documentation, and the bodies that keep a method. Where a standard is sold, the makers of the parts and the agencies that use it took its place. All pages were opened on 2026-12-24.
- Every command, code and SQL example ran on a computer before it went onto the site, and every number was calculated again.
- Four second readers, who had not written the texts, then compared every sentence, every short line and every table cell with its page.

## What was already there

- **Agent memory** was explained as "Memory and state of an agent" (`aieng#a-state`), but it had no word of its own.
- **Sorting algorithms** were compared in the text on sort keys (`coding#sortkey`), also without a word.
- **Category strategy** got a word on the same day from other work (`research/82-buyer-and-technician-questions-2026-12-24.md`). The two are one word now: what it is, its example and its table row come from there, and how a strategy starts, how often to review it and what category management means in retail come from here.

## Older sentences that were wrong or too narrow

- `git branch -d NAME` (`interview/devops-deep.js`): it said that Git refuses to delete a branch that isn't merged. With an upstream branch, Git only checks that the commits are in this upstream. So a branch that was pushed is deleted, with a warning. Tested with Git 2.54.0, and it is in Git's manual.
- Materialized view (`interview/bi-topics-2.js`): it said that the database keeps the result up to date. That is true for Snowflake, and for BigQuery by default. In PostgreSQL the result is as old as its last refresh.
- Memory and state of an agent (`interview/aieng-topics-1.js`): short-term memory belongs to a conversation, which can hold several runs, and not to one run only.

## What the second readers changed

They compared 381 sentences, short lines and table cells with their pages. 320 were fine and 61 were corrected. I opened the page behind the main points again before I changed anything. Five were wrong or out of date, not only too strong:

- **HEDIS, example:** 10 more members bring the fourth star, not 20. Medicare rounds the rate to a whole percent before it compares it with the limits, so 83.5% counts as 84%.
- **Structured cabling, example:** 95 m is the length of the channel (the whole path with its cords), not of the link.
- **Database view:** MySQL has materialized views since version 9.5, in its cloud service HeatWave. The FAQ page of the same manual still says "No".
- **Sales cycle:** its steps begin before the qualified lead, with customer research. At Salesforce only the clock for its length starts with the lead.
- **Number series:** the study means something else by "two steps". You first work out the steps between the numbers, and then find the rule in these steps.

The others, with the page that decided each one:

### The web, code and AI agents

- Agent memory: the documents behind RAG can hold planted text too, so they aren't "trusted" | https://genai.owasp.org/llmrisk/llm01-prompt-injection/ | "An attacker modifies a document in a repository used by a Retrieval-Augmented Generation (RAG) application."
- Agent memory: old messages are cut or summarized only when the conversation gets long | https://docs.langchain.com/oss/python/langgraph/add-memory | "Passing a long message history to the model can exceed its context window."
- Git branch: only the branch you are on moves with a commit, and a tag usually stays | https://git-scm.com/docs/gitdatamodel | "when you make a commit, Git will update your current branch to point to the new commit. Tags are usually not changed after they're created."
- Git branch: deleting a branch also deletes its own log, so "deletes only the name" was too strong | https://git-scm.com/docs/git-branch | "If the branch currently has a reflog then the reflog will also be deleted."
- JSON: a single quote inside a text is allowed, and only text that stands in single quotes is an error | https://www.rfc-editor.org/rfc/rfc8259.txt | "All Unicode characters may be placed within the quotation marks, except for the characters that MUST be escaped"
- JSON: Node also says `Unexpected token '<'` for a `<` in the middle of a text (run with `[1, <p>]`) | https://raw.githubusercontent.com/nodejs/node/v22.x/deps/v8/src/common/message-template.h | "Unexpected token '%', ...\"%\"... is not valid JSON"
- DOM: only changes in the tree of the Elements panel are always gone after a reload, because changes of the CSS can be kept | https://developer.chrome.com/docs/devtools/overrides | "DevTools doesn't save changes made in the DOM tree of the Elements panel."
- CSS: a line in the Styles pane is also crossed out when somebody turned it off | https://developer.chrome.com/docs/devtools/css/reference | "When you clear a declaration, DevTools crosses it out to indicate that it's no longer active."
- CSS: two rules compete only for the same property of the same element | https://www.w3.org/TR/css-cascade-5/ | "The cascade takes an unordered list of declared values for a given property on a given element"
- HTML: HTML5 was the exact name of a W3C standard until 2019 | https://developer.mozilla.org/en-US/docs/Glossary/HTML5 | "Until 2019, the W3C published a competing HTML5 standard with version numbers."
- Sorting algorithms: how many comparisons merge sort needs depends on the version (4,932, 5,044 or 5,052 on 1,000 sorted items), so the card says about 5,000 | https://algs4.cs.princeton.edu/22mergesort/ | "Top-down mergesort uses between 1/2 N lg N and N lg N compares"

### Databases, software projects and money

- Database view: MySQL has materialized views since 9.5, but only in its cloud service HeatWave | https://docs.oracle.com/cd/E17952_01/heatwave-en/mys-hw-materialized-views.html | "which is supported as of MySQL 9.5.0."
- Database view: BigQuery shows current rows only by default | https://docs.cloud.google.com/bigquery/docs/materialized-views-intro | "Always current by default (merges precomputed results with base table deltas), or bounded by max_staleness."
- Database view: in PostgreSQL the rows can also be from the moment when the view was created | https://www.postgresql.org/docs/current/sql-creatematerializedview.html | "The query is executed and used to populate the view at the time the command is issued (unless WITH NO DATA is used) and may be refreshed later using REFRESH MATERIALIZED VIEW."
- Subquery: PostgreSQL runs a plain subquery only once under conditions, so the short line no longer says "runs once" | https://www.postgresql.org/docs/current/using-explain.html | "This requires that the sub-SELECT not reference any variables of the outer query, and that the ANY's comparison operator be amenable to hashing."
- Sales cycle: its steps begin before the qualified lead, and it means the steps and the time | https://www.salesforce.com/sales/what-is-a-sales-cycle/ | "The sales cycle has seven stages, from customer research to close."
- ACH: the return has to reach the bank of the company by the deadline, not only leave the other bank | https://www.nacha.org/system/files/2023-05/ACH%20Risk%20Management%202023%20-%20Proposed%20Modifications%20to%20the%20Rules%20-%20May%202%202023.pdf (p. 14) | "to be made available to the ODFI no later than the opening of business on the second Banking Day"
- Contribution margin: only the formula of the US Small Business Administration gives the ratio, and its break-even in units differs from the one in dollars | https://www.sba.gov/counseling/plan-your-business/ | "Contribution margin = (sale price per unit – variable cost per unit) ÷ sale price per unit."
- Technical debt: listing it in the backlog is advice, not what every team does | https://www.sei.cmu.edu/documents/5806/Congressional_Report_Sect835_Tech_Debt_CMU-SEI-2023-TR-003.pdf (p. 15) | "Programs should track technical debt items on the backlog separate from other types of items, such as vulnerabilities and defects."
- Technical debt: debt on purpose is right only when somebody manages it, and keeping track isn't enough | the same report (p. 6) | "intentionally incurring and actively managing some technical debt can enable beneficial tradeoffs"

### Buying, supply and routes

- Bullwhip effect: a later and larger study took the place of the one about wholesalers | https://www.gsb.stanford.edu/faculty-research/publications/information-transmission-bullwhip-effect-empirical-investigation | "We investigate the bullwhip effect in a sample of 4,689 public U.S. companies over 1974–2008. Overall, about two-thirds of firms bullwhip."
- 8D: containment is step D3 and not the first step | https://vda-qmc.de/wp-content/uploads/2023/01/VDA_Volume_8D__V1.0__EN__English.pdf | "D1: Team D2: Problem description D3: Immediate measure(s)"
- 8D: D0 is the preparation, with an emergency response only if needed | https://www.huf-group.com/sites/default/files/supplier/corporate-supplier-manual-8d.pdf | "If needed emergency actions must be implemented"
- 8D: the supplier also sorts its own stock and the parts at the customer | https://www.siemens.com/en-us/technology/8d-report/ | "including purging or sorting at the customer, in transit, or in-house"
- 8D: the proof that the fix works belongs to D5 | https://media3.bsh-group.com/Documents/Overview_ProblemSolving_with_8D_Method_EN.pdf | "D5: Defining corrective actions and proving effectiveness"
- 8D: the containment ends because the fix makes it unnecessary, not because of its cost | https://vestas.com/content/dam/vestas-com/global/en/about/partnering/documents/8D%20supplier%20guideline.pdf.coredownload.inline.pdf (p. 11) | "The PCA removes the root cause of the problem, so the ICA is no longer required to be in place."
- Inventory turns: 365 divided by the turns is an average over the year, while planners often mean how long the stock covers the coming demand | https://help.sap.com/saphelp_snc70/helpdata/en/c8/96cb530898214be10000000a174cb4/content.htm | "displays how long the projected stock of a period would be sufficient to cover the demands of the subsequent periods"
- Should-cost: a profit of 10% needs its base, because a part of the cost (mark-up) and a part of the price (margin) differ | https://www.cips.org/intelligence-hub/glossary-of-terms | "Profit as a percentage of costs", "Profit as a percentage of sales value"
- Route planning: a vehicle can go back, load again and drive a second time | https://docs.here.com/tour-planning/docs/multi-reloads | "Therefore, the vehicle may require making multiple trips to be able to deliver more items if shift time permits."
- Route planning: a computer can still test every sequence of about a dozen stops | https://www.math.uwaterloo.ca/tsp/us/index.html | "For a dozen or so stops, a simple computer algorithm can, in a snap, check every possible tour for you, one by one."
- Route planning: the least distance or cost is the usual goal, not the only one | https://developers.google.com/optimization/routing | "Usually, "best" means routes with the least total distance or cost."
- Routing guide: at some retailers the word means their packing and shipping rules for suppliers | https://marketplacelearn.walmart.com/guides/Shipping%20&%20fulfillment/Walmart%20Fulfillment%20Services%20(WFS)/WFS-routing-guide-overview | "download the WFS Routing and Packaging Guide. It should be your go-to source for guidelines"
- Category strategy: the yearly review is advice | https://www.cips.org/intelligence-hub/category-management/strategy | "Each category will have its own timetable, but at least annually, the entire process should be reviewed."

### Health plans, school records, reasoning tests and cabling

- HEDIS: the rounding | https://www.cms.gov/files/document/2027-star-ratings-technical-notes.pdf (p. 33) | "a value of 83.499999 rounds down to 83, while a value of 83.500000 rounds up to 84"
- HEDIS: a missing record usually lowers the rate, but in some measures it raises it | https://www.cms.gov/files/document/2026-quality-rating-system-measure-technical-specifications.pdf (p. 113) | "The member is numerator compliant if the most recent glycemic status assessment has a result of >9.0% or is missing a result"
- Star Ratings: drug plans alone get stars, but no bonus | https://www.medpac.gov/wp-content/uploads/import_data/scrape_files/docs/default-source/reports/jun19_ch8_medpac_reporttocongress_sec.pdf (p. 27) | "Stand-alone Part D prescription drug plans (PDPs) also have star ratings, but do not receive bonuses based on their performance."
- Star Ratings: the amounts in the example are for one member | https://www.medpac.gov/wp-content/uploads/2026/03/Mar26_Ch12_MedPAC_Report_To_Congress_SEC.pdf (p. 15) | "Medicare pays MA plans a fixed rate for each enrolled beneficiary"
- Star Ratings: the switch to a 5-star plan needs such a plan in the area, and November 30 is in the next year | https://www.medicare.gov/basics/get-started-with-medicare/get-more-coverage/joining-a-plan/special-enrollment-periods | "You can use this Special Enrollment Period only once between December 8 and November 30 the following year."
- FERPA: the company must also fit the school's own criteria in its yearly notice | https://studentprivacy.ed.gov/sites/default/files/resource_document/file/Student%20Privacy%20and%20Online%20Educational%20Services%20%28February%202014%29_0.pdf (p. 4) | "as set forth in the school's or district's annual FERPA notification"
- FERPA: names alone can be shared as directory information, and then FERPA doesn't limit their use | the same document (p. 5) | "is not protected by FERPA, and thus is not subject to FERPA's use and re-disclosure limitations"
- FERPA: a contract can forbid what FERPA allows with data that identify nobody | the same document (p. 3) | "unless the district's agreement with the provider precludes this use"
- FERPA: private memory notes aren't education records, so the example speaks of health records | https://www.govinfo.gov/bulkdata/ECFR/title-34/ECFR-title34.xml (34 CFR 99.3) | "Records that are kept in the sole possession of the maker, are used only as a personal memory aid"
- HIPAA: it asks for a contract only with a vendor that handles health data | https://www.govinfo.gov/bulkdata/ECFR/title-45/ECFR-title45.xml (45 CFR 164.502(e)(2)) | "must be documented through a written contract or other written agreement or arrangement with the business associate"
- Number series: what the study means by two steps | https://pmc.ncbi.nlm.nih.gov/articles/PMC6491774/ | "test takers needed to first calculate the increments or ratios between consecutive numbers; doing so would form another number series"
- Number series: you find the rule, but the test asks for the number | https://wonderlic.com/test-takers/ | "What is the next number in the series?"
- Structured cabling: a link has no cords | https://standards.tiaonline.org/standards_/committees/documents/2017-02_TIA_Working_Dictionary.pdf (p. 31) | "link: A transmission path between two points, not including equipment and cords."
- Structured cabling: a data center with a switch in every rack has no horizontal distribution area | https://www.flukenetworks.com/expertise/learn-about/data-centers | "a top-of-rack (ToR) architecture where access switches connect directly to servers in the same cabinet eliminates the HDA."
- Structured cabling: backbone cabling connects the areas with each other | https://www.cisco.com/web/CN/products/products_netsol/datacenter/pdf/white_paper_facility_consideration_for_datacenter_wp.pdf (p. 10) | "Backbone cabling connects the Main Distribution Area (MDA), the Horizontal Distribution Area (HDAs), the telecom room, and the Entrance Room (ER)."

## The web, code and AI agents

### JSON

#### Facts
- JSON is a text format for structured data; the long form is JavaScript Object Notation | https://www.rfc-editor.org/rfc/rfc8259.txt | "JavaScript Object Notation (JSON) is a text format for the serialization of structured data."
- There are six kinds of value: four simple ones and two that hold others | https://www.rfc-editor.org/rfc/rfc8259.txt | "JSON can represent four primitive types (strings, numbers, booleans, and null) and two structured types (objects and arrays)."
- An object is written in curly brackets and holds name and value pairs | https://www.rfc-editor.org/rfc/rfc8259.txt | "An object structure is represented as a pair of curly brackets surrounding zero or more name/value pairs (or members)."
- An array is written in square brackets | https://www.rfc-editor.org/rfc/rfc8259.txt | "An array structure is represented as square brackets surrounding zero or more values (or elements)."
- An array has an order | https://www.rfc-editor.org/rfc/rfc8259.txt | "An array is an ordered sequence of zero or more values."
- `true`, `false` and `null` must be lowercase | https://www.rfc-editor.org/rfc/rfc8259.txt | "The literal names MUST be lowercase. No other literal names are allowed."
- Names need double quotes, and a comma after the last item is an error | https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON | "Property names must be double-quoted strings; trailing commas are forbidden."
- Strings need double quotes, and there are no comments | https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON | "Other differences include allowing only double-quoted strings and no support for undefined or comments."
- One wrong comma is enough to make a file invalid | https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/JSON | "Even a single misplaced comma or colon can make a JSON file invalid and cause it to fail."
- `NaN` and `Infinity` aren't JSON numbers | https://www.rfc-editor.org/rfc/rfc8259.txt | "Numeric values that cannot be represented in the grammar below (such as Infinity and NaN) are not permitted."
- Python's `json` module accepts `NaN` all the same | https://docs.python.org/3/library/json.html | "It also understands NaN, Infinity, and -Infinity as their corresponding float values, which is outside the JSON spec."
- A number such as 02134 is an error, but 0.5 is fine (correction 7600 to RFC 8259, verified) | https://errata.rfc-editor.org/search/?rfc_number=8259&presentation=records | "Leading zeros in the integer component beyond the units digit are not allowed."
- RFC 8259 requires UTF-8 between systems, except inside a closed system | https://www.rfc-editor.org/rfc/rfc8259.txt | "JSON text exchanged between systems that are not part of a closed ecosystem MUST be encoded using UTF-8"
- Files end in `.json`; the media type is `application/json` | https://www.rfc-editor.org/rfc/rfc8259.txt | "The media type for JSON text is application/json."
- JSON is text (a string), also when it looks like a JavaScript object | https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/JSON | "It represents structured data as a string, which is useful when you want to transmit data across a network."
- A program turns the text into an object of its own and back | https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/JSON | "Converting a string to a native object is called deserialization, while converting a native object to a string so it can be transmitted across the network is called serialization."
- There is no type for functions or dates | https://developer.mozilla.org/en-US/docs/Glossary/JSON | "JSON does not natively represent more complex data types like functions, regular expressions, dates, and so on."
- RFC 7493 (I-JSON, a stricter form of JSON) recommends ISO 8601 strings for points in time | https://www.rfc-editor.org/rfc/rfc7493.txt | "It is RECOMMENDED that all such data items be expressed as string values in ISO 8601 format"
- Names in one object should be unique (RFC 8259: a recommendation) | https://www.rfc-editor.org/rfc/rfc8259.txt | "The names within an object SHOULD be unique."
- Python can check a file from the command line (`python -m json` since 3.14; `python3 -m json.tool` works in older versions too) | https://docs.python.org/3/library/json.html | "The json module can be invoked as a script via python -m json to validate and pretty-print JSON objects."

#### Ran
- `python3 -m json.tool` on the valid example printed it with line breaks, exit code 0; `JSON.parse` in Node accepted it too.
- `{"id": 7,}`: Python 3.13 and 3.14 say `Illegal trailing comma before end of object: line 1 column 9 (char 8)`; Python 3.12 says `Expecting property name enclosed in double quotes: line 1 column 10 (char 9)`; exit code 1. Node says `Expected double-quoted property name in JSON at position 9 (line 1 column 10)`.
- `{'id': 7}`, `{id: 7}`, `{"id": 7} // paid`, `02134`, `True` and a cut-off text fail in Python and in Node. `NaN` passes in Python and fails in Node.
- An HTML page given to `JSON.parse` in Node 22: `Unexpected token '<', "<!DOCTYPE "... is not valid JSON`. Python says `Expecting value: line 1 column 1 (char 0)`, and says the same for an empty text.
- `{"id": 7, "id": 8}`: Python and Node both keep 8 and report nothing.

### HTML

#### Facts
- HTML is HyperText Markup Language and gives a page its meaning and structure | https://developer.mozilla.org/en-US/docs/Web/HTML | "HTML (HyperText Markup Language) is the most basic building block of the Web. It defines the meaning and structure of web content."
- HTML defines content and structure | https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content | "HTML is the technology that defines the content and structure of any website."
- Headings and paragraphs are part of that structure | https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content | "This article explains how HTML can be used to provide fundamental page structure by defining headings and paragraphs."
- The markup covers text, images and other content | https://developer.mozilla.org/en-US/docs/Web/HTML | "HTML uses "markup" to annotate text, images, and other content for display in a Web browser."
- A page is a tree of elements and text | https://html.spec.whatwg.org/multipage/introduction.html | "HTML documents consist of a tree of elements and text."
- An element has a start tag and an end tag | https://html.spec.whatwg.org/multipage/introduction.html | "Each element is denoted in the source by a start tag, such as "<body>", and an end tag, such as "</body>"."
- Some tags may be left out | https://html.spec.whatwg.org/multipage/introduction.html | "Certain start tags and end tags can in certain cases be omitted and are implied by other tags."
- Void elements have no end tag | https://html.spec.whatwg.org/multipage/syntax.html | "Void elements only have a start tag; end tags must not be specified for void elements."
- Void elements hold no content | https://html.spec.whatwg.org/multipage/syntax.html | "Void elements can't have any contents (since there's no end tag, no content can be put between the start tag and the end tag)."
- `img` is one of them | https://developer.mozilla.org/en-US/docs/Glossary/HTML | "There are a few empty or void elements that cannot enclose any text, for instance <img>."
- Attributes control how an element works | https://html.spec.whatwg.org/multipage/introduction.html | "Elements can have attributes, which control how the elements work."
- Attributes stand in the start tag | https://html.spec.whatwg.org/multipage/introduction.html | "Attributes are placed inside the start tag, and consist of a name and a value, separated by an "=" character."
- `a` with `href` makes a link | https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/a | "The <a> HTML element (or anchor element), with its href attribute, creates a hyperlink to web pages, files, email addresses, locations in the same page"
- The browser turns HTML into the DOM | https://html.spec.whatwg.org/multipage/introduction.html | "HTML user agents (e.g., web browsers) then parse this markup, turning it into a DOM (Document Object Model) tree."
- The DOM tree is in memory | https://html.spec.whatwg.org/multipage/introduction.html | "A DOM tree is an in-memory representation of a document."
- Scripts can change the DOM | https://html.spec.whatwg.org/multipage/introduction.html | "This DOM tree can be manipulated from scripts in the page."
- Looks come from CSS, behavior from JavaScript | https://developer.mozilla.org/en-US/docs/Web/HTML | "Other technologies besides HTML are generally used to describe a web page's appearance/presentation (CSS) or functionality/behavior (JavaScript)."
- Small errors don't stop an HTML page, but they do stop XML | https://html.spec.whatwg.org/multipage/introduction.html | "even minor syntax errors will prevent a document labeled as XML from being rendered fully, whereas they would be ignored in the HTML syntax"
- "HTML5" isn't an exact name for the standard | https://developer.mozilla.org/en-US/docs/Glossary/HTML | "The term "HTML5" is just a buzzword referring to modern web technologies which are part of the HTML Living Standard."

#### Ran
- A small page with the link above, a `<p>` without an end tag and a table without `<tbody>`, opened in Chrome for Testing 159: the page loaded without an error, and the browser's DOM had the missing `</p>` and `<tbody>`.

### CSS

#### Facts
- CSS is Cascading Style Sheets and describes how a document is presented | https://developer.mozilla.org/en-US/docs/Web/CSS | "Cascading Style Sheets (CSS) is a stylesheet language used to describe the presentation of a document written in HTML or XML"
- Style means, for example, fonts, colors and spacing | https://www.w3.org/Style/CSS/Overview.en.html | "is used for adding style (e.g., fonts, colors, spacing) to Web documents"
- A rule is a selector plus properties | https://developer.mozilla.org/en-US/docs/Glossary/CSS | "A CSS rule is a set of properties associated with a selector."
- The cascade picks the value when several apply | https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascade/Introduction | "The cascade is an algorithm that defines how user agents combine property values originating from different sources."
- The cascade has a fixed order of steps (CSS Cascade Level 5: origin and importance, context, element-attached styles, layers, specificity, order of appearance) | https://www.w3.org/TR/css-cascade-5/ | "The cascade sorts declarations according to the following criteria, in descending order of priority:"
- Step `!important` | https://www.w3.org/TR/css-cascade-5/ | "An important declaration takes precedence over a normal declaration."
- Step inline styles (the `style` attribute) | https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascade/Introduction | "Normal inline styles take precedence over any other normal author styles, no matter the specificity of the selector."
- Step layers (`@layer`), for normal rules | https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascade/Introduction | "with normal styles declared outside of any layer taking precedence over normal layered styles regardless of specificity"
- Step specificity | https://www.w3.org/TR/css-cascade-5/ | "The declaration with the highest specificity wins."
- Last step, the order | https://www.w3.org/TR/css-cascade-5/ | "The last declaration in document order wins."
- The order counts only at a full tie | https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascade/Introduction | "Order of appearance only matters when both origin, importance, and specificity are equal."
- Specificity, first count: IDs | https://www.w3.org/TR/selectors-4/ | "count the number of ID selectors in the selector (= A)"
- Specificity, second count: classes, attributes, pseudo-classes | https://www.w3.org/TR/selectors-4/ | "count the number of class selectors, attributes selectors, and pseudo-classes in the selector (= B)"
- Specificity, third count: element names and pseudo-elements | https://www.w3.org/TR/selectors-4/ | "count the number of type selectors and pseudo-elements in the selector (= C)"
- The counts are compared from left to right | https://www.w3.org/TR/selectors-4/ | "compared by comparing the three components in order: the specificity with a larger A value is more specific"
- One ID beats any number of classes | https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascade/Specificity | "The selector with the greater value in the ID column wins no matter what the values are in the other columns."
- `!important` isn't a good way to win over specificity | https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascade/Specificity | "Using !important to override specificity is considered a bad practice and should be avoided for this purpose."
- Chrome crosses out the losing line | https://developer.chrome.com/docs/devtools/css/issues | "The Styles pane crosses out properties that are overridden by other properties according to the Cascading order."
- Chrome's Computed tab shows what is in use | https://developer.chrome.com/docs/devtools/css/reference | "use the Computed tab to view only the CSS that's actually being applied to an element"
- HTML gives meaning and structure, CSS the looks | https://developer.mozilla.org/en-US/docs/Web/HTML | "Other technologies besides HTML are generally used to describe a web page's appearance/presentation (CSS) or functionality/behavior (JavaScript)."

#### Ran
- One page in Chrome for Testing 159, colors read with `getComputedStyle`: `#buy` (green) won over a later `.btn.big` (red) and over a later selector with 11 classes; of two `.note` rules the later one won; `style="color: teal"` won over `.note`; a rule with `!important` won over a `style` attribute.

### DOM

#### Facts
- DOM is Document Object Model, a way for programs to read and change a page | https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model | "It represents the page so that programs can change the document structure, style, and content."
- Each document is a tree of nodes | https://dom.spec.whatwg.org/ | "Each such document is represented as a node tree."
- The tree is in memory | https://html.spec.whatwg.org/multipage/introduction.html | "A DOM tree is an in-memory representation of a document."
- The browser builds it from the HTML and shows the page from it | https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model | "When a web browser parses an HTML document, it builds a DOM tree and then uses it to display the document."
- The CSS is added before the page is drawn | https://developer.mozilla.org/en-US/docs/Web/Performance/Guides/How_browsers_work | "The CSSOM and DOM trees created in the parsing step are combined into a render tree"
- JavaScript makes the DOM differ from the HTML | https://developer.chrome.com/docs/devtools/dom | "When JavaScript adds, removes, or edits nodes, the DOM becomes different than the HTML."
- HTML is the start, the DOM is now | https://developer.chrome.com/docs/devtools/dom | "HTML represents initial page content and the DOM represents active, current page content."
- Chrome's Elements panel shows the DOM | https://developer.chrome.com/docs/devtools/workspaces | "The tree of nodes that you see on the Elements panel represents the page's DOM."
- View Source shows the HTML from the server | https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Debugging_CSS | "View Source, in comparison, is the HTML source code as stored on the server."
- The source isn't changed by scripts (Apple, archived guide for Safari) | https://developer.apple.com/library/archive/documentation/AppleApplications/Conceptual/Safari_Developer_Guide/ResourcesandtheDOM/ResourcesandtheDOM.html | "The source is the raw HTML that is unadulterated by any client-side scripts."
- The browser also repairs HTML on the way to the DOM | https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Debugging_CSS | "In the rendered DOM the browser may have normalized the HTML, for example by correcting some badly-written HTML for you."
- Some sites send almost no content in the HTML and add it with JavaScript | https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics | "Some JavaScript sites may use the app shell model where the initial HTML does not contain the actual content"
- The DOM isn't part of JavaScript | https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model | "The DOM is not part of the JavaScript language, but is instead a Web API used to build websites."
- Chrome doesn't save edits in the Elements panel | https://developer.chrome.com/docs/devtools/workspaces | "However, DevTools doesn't save changes to DOM that you make in the Elements panel."
- Edits are gone after a reload (Apple, archived guide for Safari) | https://developer.apple.com/library/archive/documentation/AppleApplications/Conceptual/Safari_Developer_Guide/ResourcesandtheDOM/ResourcesandtheDOM.html | "your edits are temporary, so any changes you make are lost in a browser refresh"

#### Ran
- The page of the example, sent by a small local server. The text that came over the network had `<div id="app"></div>`; the DOM of Chrome for Testing 159 (`--dump-dom`) had `<div id="app">3 items</div>`.
- In the same page, `<table><tr><td>cell</table>` became `<table><tbody><tr><td>cell</td></tr></tbody></table>` in the DOM.

### Git branch

#### Facts
- A branch refers to one commit, the latest on the branch | https://git-scm.com/docs/gitdatamodel | "A branch refers to a commit ID. That commit is the latest commit on the branch."
- A new commit moves the current branch | https://git-scm.com/docs/gitdatamodel | "Branches are expected to change over time: when you make a commit, Git will update your current branch to point to the new commit."
- A branch is a movable pointer | https://git-scm.com/book/en/v2/Git-Branching-Branches-in-a-Nutshell | "A branch in Git is simply a lightweight movable pointer to one of these commits."
- Making one is cheap (41 bytes is for the default storage of branch names and 40-character commit IDs) | https://git-scm.com/book/en/v2/Git-Branching-Branches-in-a-Nutshell | "Creating a new branch is as quick and simple as writing 41 bytes to a file (40 characters and a newline)."
- Older tools copied all files, Git doesn't | https://git-scm.com/book/en/v2/Git-Branching-Branches-in-a-Nutshell | "This is in sharp contrast to the way most older VCS tools branch, which involves copying all of the project's files into a second directory."
- `HEAD` holds the current branch | https://git-scm.com/docs/gitdatamodel | "HEAD is where Git stores your current branch, if there is a current branch."
- `HEAD` can also hold a commit directly (detached HEAD) | https://git-scm.com/docs/gitdatamodel | "A direct reference to a commit ID. In this case there is no current branch."
- `git switch` changes the branch and the files | https://git-scm.com/docs/git-switch | "Switch to a specified branch. The working tree and the index are updated to match the branch."
- `git merge` brings commits into the current branch | https://git-scm.com/docs/git-merge | "Incorporates changes from the named commits (since the time their histories diverged from the current branch) into the current branch."
- `-d` has a check | https://git-scm.com/docs/git-branch | "The branch must be fully merged in its upstream branch, or in HEAD if no upstream was set with --track or --set-upstream-to."
- `-D` has no check | https://git-scm.com/docs/git-branch | "Shortcut for --delete --force."
- Deleting a branch deletes the branch's own log too | https://git-scm.com/docs/git-branch | "If the branch currently has a reflog then the reflog will also be deleted."
- Commits that something still points to are safe | https://git-scm.com/docs/gitdatamodel | "Reachable objects will never be deleted."
- Other commits can be removed later | https://git-scm.com/docs/gitdatamodel | "Git may delete objects that aren't "reachable" from any reference or reflog."
- The log helps to find a lost commit | https://git-scm.com/docs/gitdatamodel | "This means that if you make a mistake and "lose" a commit, you can generally recover the commit ID by running git reflog <reference>."
- Log entries of such commits last 30 days by default, counted from the entry | https://git-scm.com/docs/git-gc | "git reflog expire removes reflog entries older than this time and are not reachable from the current tip; defaults to 30 days."
- The log is only in your own copy | https://git-scm.com/docs/gitdatamodel | "Reflogs only log changes made in your local repository. They are not shared with remotes."
- Deleting on the server is a push of its own (`git push origin --delete NAME`) | https://git-scm.com/docs/git-push | "All listed refs are deleted from the remote repository."
- A tag normally stays where it is | https://git-scm.com/docs/gitdatamodel | "Tags are usually not changed after they're created."

#### Ran (Git 2.54.0, new empty folders, no user settings)
- `git switch -c fix-login`: `Switched to a new branch 'fix-login'`. The file `.git/HEAD` then held `ref: refs/heads/fix-login`; the files of both branches had 41 bytes. After a commit only the file of `fix-login` had changed.
- `git branch -d fix-login` before the merge: `error: the branch 'fix-login' is not fully merged`, exit code 1. `git branch -D fix-login`: `Deleted branch fix-login (was fcffd94).` `git branch fix-login fcffd94` brought it back; `git merge fix-login` and `git branch -d fix-login` then worked, and the commit stayed in `main`.
- A branch that was pushed but not merged into `main`: `git branch -d` deleted it, with only a warning (`merged to 'refs/remotes/origin/fix-login', but not yet merged to HEAD`). The work was still on the server.
- After `git merge --squash` and a commit, `git branch -d` still refused, although the content was in `main`.
- Unmerged commit, branch deleted with `-D`, then `git gc`: a commit from 20 days ago was still there, one from 60 days ago was gone at once. The 30 days don't start on the day of the deletion.
- With a tag `v1` and `main` on the same commit, a new commit moved `main`; `v1` stayed.

### Sorting algorithms

#### Facts
- Sorting puts items in a set order | https://xlinux.nist.gov/dads/HTML/sort.html | "Arrange items in a predetermined order."
- Merge sort is O(n log n) for every input | https://algs4.cs.princeton.edu/22mergesort/ | "Mergesort guarantees to sort an array of N items in time proportional to N log N, no matter what the input."
- Merge sort needs extra memory that grows with n | https://algs4.cs.princeton.edu/22mergesort/ | "Its prime disadvantage is that it uses extra space proportional to N."
- How merge sort works | https://xlinux.nist.gov/dads/HTML/mergesort.html | "A sort algorithm that splits the items to be sorted into two groups, recursively sorts each group, and merges them into a final, sorted sequence."
- Heapsort is O(n log n) in the worst case (spelling as on the page) | https://algs4.cs.princeton.edu/24pq/ | "Heapsort users fewer than 2 n lg n compare and exchanges to sort n items."
- Heapsort needs no second array | https://algs4.cs.princeton.edu/24pq/ | "Doing so allows us to sort an array without needing any extra space, by maintaining the heap within the array to be sorted."
- Quicksort is O(n log n) as a rule and O(n²) in the worst case | https://xlinux.nist.gov/dads/HTML/quicksort.html | "Quicksort has running time Θ(n²) in the worst case, but it is typically O(n log n)."
- The worst case of quicksort is about n²/2 comparisons | https://algs4.cs.princeton.edu/23quicksort/ | "Quicksort uses ~N²/2 compares in the worst case, but random shuffling protects against this case."
- What the pivot is | https://xlinux.nist.gov/dads/HTML/quicksort.html | "Pick an element from the array (the pivot), partition the remaining elements into those greater than and less than this pivot, and recursively sort the partitions."
- No sort that only compares items can promise fewer than about n log n comparisons | https://algs4.cs.princeton.edu/22mergesort/ | "No compare-based sorting algorithm can guarantee to sort N items with fewer than lg(N!) ~ N lg N compares."
- What stable means | https://xlinux.nist.gov/dads/HTML/stable.html | "An algorithm where the relative order upon input of items with equal keys is always preserved in the output."
- Which ones are stable | https://algs4.cs.princeton.edu/25applications/ | "Some of the sorting methods that we have considered in this chapter are stable (insertion sort and mergesort); many are not (selection sort, shellsort, quicksort, and heapsort)."
- What in place means | https://xlinux.nist.gov/dads/HTML/inplacesort.html | "A sort algorithm in which the sorted items occupy the same storage as the original ones."
- Python: `sorted()` and `list.sort()` are stable | https://docs.python.org/3/howto/sorting.html | "Sorts are guaranteed to be stable."
- Python's algorithm is Timsort | https://docs.python.org/3/howto/sorting.html | "The Timsort algorithm used in Python does multiple sorts efficiently because it can take advantage of any ordering already present in a dataset."
- Timsort is a merge sort | https://raw.githubusercontent.com/python/cpython/main/Objects/listsort.txt | "This describes an adaptive, stable, natural mergesort, modestly called timsort"
- Timsort needs as few as n-1 comparisons on sorted data | https://raw.githubusercontent.com/python/cpython/main/Objects/listsort.txt | "less than lg(N!) comparisons needed, and as few as N-1"
- Since Python 3.11 the order of the merges comes from powersort | https://docs.python.org/3/whatsnew/changelog.html | "List sorting now uses the merge-ordering strategy from Munro and Wild's powersort()."
- Java: `List.sort` is stable | https://docs.oracle.com/en/java/javase/25/docs/api/java.base/java/util/List.html | "The sort is stable: this method must not reorder equal elements."
- Java: arrays of `int` and other simple types use another algorithm, a quicksort with two pivots | https://docs.oracle.com/en/java/javase/25/docs/api/java.base/java/util/Arrays.html | "This algorithm offers O(n log(n)) performance on all data sets, and is typically faster than traditional (one-pivot) Quicksort implementations."
- JavaScript: stable since ECMAScript 2019 | https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort | "Since version 10 (or ECMAScript 2019), the specification dictates that Array.prototype.sort is stable."
- Go: `slices.SortFunc` doesn't promise it, `SortStableFunc` does | https://pkg.go.dev/slices | "This sort is not guaranteed to be stable."
- C++: the official guidelines prefer the library to code of your own | https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines | "Prefer the standard library to other libraries and to "handcrafted code""
- C++: the reason for that | https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines | "the library code is presumably already tested"
- Binary search needs a sorted list | https://xlinux.nist.gov/dads/HTML/binarySearch.html | "Search a sorted array by repeatedly dividing the search interval in half."

#### Ran
- Own versions of merge sort, quicksort and heapsort in Python 3.12, each comparison counted, 1,000 different numbers. Random order: merge sort 8,697, quicksort (first item as pivot) 10,562, heapsort 16,846, `sorted()` 8,618. Already sorted: 4,932, 499,500, 17,583 and 999. Python 3.14 gave the same numbers, except 8,640 for `sorted()` in random order.
- Arithmetic: 1,000 x log2(1,000) = 9,966, and 1,000 x 999 / 2 = 499,500.
- Four orders sorted by city only: merge sort and `sorted()` kept orders 1 and 3 from Boston in this order, heapsort turned them around.
- `[10, 9, 1].sort()` in Node gives `[1, 10, 9]`, because JavaScript compares as text by default; `sort((a, b) => a - b)` gives `[1, 9, 10]`.

### Agent memory

#### Facts
- Short-term memory belongs to one conversation (LangGraph calls it a thread) | https://docs.langchain.com/oss/python/concepts/memory | "Short-term memory, or thread-scoped memory, tracks the ongoing conversation by maintaining message history within a session."
- Most of it is the list of messages | https://docs.langchain.com/oss/python/concepts/memory | "Conversation history is the most common form of short-term memory"
- Long-term memory is shared across conversations | https://docs.langchain.com/oss/python/concepts/memory | "Long-term memory stores user-specific or application-level data across sessions and is shared across conversational threads."
- Long-term memory can be read in any conversation | https://docs.langchain.com/oss/python/concepts/memory | "It can be recalled at any time and in any thread."
- LangGraph has one part for each kind | https://docs.langchain.com/oss/python/langgraph/persistence | "LangGraph's persistence layer gives agents short-term memory through checkpointers and long-term memory through stores."
- A checkpointer saves the state of a thread | https://docs.langchain.com/oss/python/langgraph/persistence | "Checkpointers persist a thread's graph state as checkpoints."
- A store is outside that state | https://docs.langchain.com/oss/python/langgraph/persistence | "Stores persist application-defined data outside the graph state."
- One thread can hold several runs | https://docs.langchain.com/oss/python/langgraph/checkpointers | "It contains the accumulated state of a sequence of runs."
- The in-memory saver of LangGraph loses everything at a restart | https://docs.langchain.com/oss/python/langgraph/persistence | "MemorySaver and InMemorySaver store checkpoints in RAM. When the process restarts, all checkpoints are lost."
- A long history can be too long for the model | https://docs.langchain.com/oss/python/langgraph/add-memory | "Passing a long message history to the model can exceed its context window."
- Old messages are cut or summarized | https://docs.langchain.com/oss/python/langgraph/add-memory | "Summarize earlier messages in the history and replace them with a summary"
- Amazon Bedrock AgentCore, short-term | https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/memory.html | "Short-term memory captures turn-by-turn interactions within a single session."
- Amazon Bedrock AgentCore, long-term | https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/memory.html | "Long-term memory automatically extracts and stores key insights from conversations across multiple sessions, including user preferences, important facts, and session summaries"
- AgentCore writes long-term memory in the background, a little later | https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/memory-types.html | "Long-term memory generation is an asynchronous process that runs in the background"
- Memory and RAG answer different questions | https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/memory-ltm-rag.html | "Long-term memory answers "who is the user and what happened before," while RAG answers "what do trusted sources say currently.""
- False facts can be planted in memory | https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/best-practices.html | "Memory poisoning represents a threat where attackers embed false information in conversations to corrupt long-term memory stores."
- A planted text is read as trusted later (Claude Managed Agents) | https://platform.claude.com/docs/en/managed-agents/memory | "Later sessions then read that content as trusted memory."
- Old entries should be deleted (Claude memory tool) | https://platform.claude.com/docs/en/agents-and-tools/tool-use/memory-tool | "Periodically delete memory files that haven't been accessed in a long time."
- The Claude memory tool keeps files between conversations | https://platform.claude.com/docs/en/agents-and-tools/tool-use/memory-tool | "The memory tool lets Claude store and retrieve information across conversations in a directory of memory files."
- With the Claude memory tool, your own program stores the files | https://platform.claude.com/docs/en/agents-and-tools/tool-use/memory-tool | "The memory tool operates client-side: Claude requests file operations, and your application runs them."
- What must last goes to memory, the rest may be summarized | https://platform.claude.com/docs/en/agents-and-tools/tool-use/memory-tool | "compaction keeps the active context small without client-side bookkeeping, and memory preserves the information that must survive summarization"
- Compaction (Claude API) replaces old turns by a summary | https://platform.claude.com/docs/en/build-with-claude/compaction | "Compaction replaces the older turns of a conversation with a summary that Claude writes on the server"
- Context editing (Claude API, beta) clears parts of the history | https://platform.claude.com/docs/en/build-with-claude/context-editing | "Context editing allows you to selectively clear specific content from conversation history as it grows."
- What the context window is | https://platform.claude.com/docs/en/build-with-claude/context-windows | "refers to all the text a language model can reference when generating a response, including the response itself"

#### Ran
- Nothing: the example is made up and has no code. All statements about products come from their documentation.

### What stays open in this group
Official sources that disagree:
- JSON: RFC 8259 says names in an object "SHOULD be unique" and lets a parser accept more than JSON ("A JSON parser MAY accept non-JSON forms or extensions"). ECMA-404 (3rd edition, December 2026) doesn't require unique names and says "A conforming processor of JSON texts should not accept any inputs that are not conforming JSON texts." I found the rule on UTF-8 only in the RFC, so the card names the RFC.
- CSS: the W3C text (Cascade Level 5) has inline styles and layers as steps of their own. MDN counts them under "origin and importance" and adds one more step, scoping proximity, for `@scope`. The card has the W3C steps for the rules of one site; it leaves out the browser's default styles, shadow trees, `@scope`, animations and transitions.
- View Source: MDN says "as stored on the server", Apple's archived guide says "the direct response of the HTTP request". I wrote "as the server sends it". I found no page of Chrome that defines View Page Source in one sentence.
- Agent memory, AgentCore: the developer guide lets raw events live 3 to 365 days (30 by default), the API reference of `CreateMemory` says 7 to 3650 days. I left the number out.
- Agent memory, Claude docs: the page on the memory tool says that context editing works "on the client", the page on context editing says "Context editing occurs server-side". The second is the page about the feature. The card doesn't say where it runs.
- Sorting: the Python guide says Timsort. CPython's notes and the changelog of 3.11 say that the order of the merges now comes from powersort. "Timsort" is still the name in the current guide (3.15).

Not confirmed, or weaker:
- "In normal code the built-in sort is the usual choice" is the sentence I'm least sure of as a general statement. The only official advice I found is for C++. For Python and Java the pages show what the built-in sort gives, not that you should use it.
- "Merge sort is stable" holds for the usual version, in which the left item wins a tie. Princeton's page also shows a faster merge that isn't stable. "Usually not stable" for quicksort: my own version with extra lists did keep ties in order, the usual version in place doesn't.
- `Unexpected token '<'` is the wording of Node 22; other parsers use other words.
- Specificity comes from Selectors Level 4, which is still a Working Draft (22 January 2026).
- NIST has no page on Timsort, and three AgentCore addresses that I tried only led to the front page of the guide; other pages of the same guide had the facts.

## Databases, software projects and money

### Database view

#### Facts
- In PostgreSQL a view gives a query a name, and you read it like a table | https://www.postgresql.org/docs/current/tutorial-views.html | "You can create a view over the query, which gives a name to the query that you can refer to like an ordinary table"
- In PostgreSQL a normal view stores no rows; the query runs each time | https://www.postgresql.org/docs/current/sql-createview.html | "The view is not physically materialized. Instead, the query is run every time the view is referenced in a query."
- SQL Server says the same, except for a view with an index | https://learn.microsoft.com/en-us/sql/relational-databases/views/views?view=sql-server-ver17 | "Unless indexed, a view does not exist as a stored set of data values in a database."
- In SQLite too, a view is a name for a `SELECT` | https://www.sqlite.org/lang_createview.html | "The CREATE VIEW command assigns a name to a pre-packaged SELECT statement."
- A materialized view in PostgreSQL keeps the result | https://www.postgresql.org/docs/current/rules-materializedviews.html | "Materialized views in PostgreSQL use the rule system like views do, but persist the results in a table-like form."
- Reading that result is often much faster, but the rows can be old (PostgreSQL) | https://www.postgresql.org/docs/current/rules-materializedviews.html | "While access to the data stored in a materialized view is often much faster than accessing the underlying tables directly or through a view, the data is not always current"
- Old rows are sometimes fine (PostgreSQL) | https://www.postgresql.org/docs/current/rules-materializedviews.html | "yet sometimes current data is not needed"
- PostgreSQL's own example refreshes a sales summary each night | https://www.postgresql.org/docs/current/rules-materializedviews.html | "A job could be scheduled to update the statistics each night using this SQL statement"
- A refresh in PostgreSQL replaces the whole content | https://www.postgresql.org/docs/current/sql-refreshmaterializedview.html | "REFRESH MATERIALIZED VIEW completely replaces the contents of a materialized view."
- With `CONCURRENTLY`, people can read during the refresh (PostgreSQL) | https://www.postgresql.org/docs/current/sql-refreshmaterializedview.html | "Refresh the materialized view without locking out concurrent selects on the materialized view."
- `CONCURRENTLY` needs a unique index (PostgreSQL) | https://www.postgresql.org/docs/current/sql-refreshmaterializedview.html | "This option is only allowed if there is at least one UNIQUE index on the materialized view"
- The refresh command belongs to PostgreSQL, not to the SQL standard | https://www.postgresql.org/docs/current/sql-refreshmaterializedview.html | "REFRESH MATERIALIZED VIEW is a PostgreSQL extension."
- Snowflake keeps its materialized views current by itself | https://docs.snowflake.com/en/user-guide/views-materialized | "Data accessed through materialized views is always current, regardless of the amount of DML that has been performed on the base table."
- BigQuery's are current by default too; the option `max_staleness` allows older rows | https://docs.cloud.google.com/bigquery/docs/materialized-views-intro | "Always current by default (merges precomputed results with base table deltas), or bounded by max_staleness."
- When to choose a materialized view, 1 of 3 (Snowflake): the result rarely changes | https://docs.snowflake.com/en/user-guide/views-materialized | "The query results from the view don't change often."
- When to choose it, 2 of 3 (Snowflake): the result is read often | https://docs.snowflake.com/en/user-guide/views-materialized | "The results of the view are used often (typically significantly more often than the query results change)."
- When to choose it, 3 of 3 (Snowflake): the query is heavy | https://docs.snowflake.com/en/user-guide/views-materialized | "The query consumes a lot of resources."
- SQL Server's materialized view is called an indexed view | https://learn.microsoft.com/en-us/sql/relational-databases/views/views?view=sql-server-ver17 | "An indexed view is a materialized view."
- SQL Server updates an indexed view with each change of the data, which can slow down writing | https://learn.microsoft.com/en-us/sql/relational-databases/views/create-indexed-views?view=sql-server-ver17 | "those indexed views have to be updated as well during DML execution. As a result, DML query performance can degrade significantly"
- MySQL 8.4 has no materialized views | https://dev.mysql.com/doc/refman/8.4/en/faqs-views.html | "Does MySQL have materialized views? No."
- MySQL 9.7 has them only in its cloud service HeatWave, since 9.5 (the FAQ of the same manual still says "No") | https://docs.oracle.com/cd/E17952_01/mysql-9.7-en/create-view.html | "Materialized views is only supported on MySQL HeatWave."
- HeatWave has them since MySQL 9.5.0 | https://docs.oracle.com/cd/E17952_01/heatwave-en/mys-hw-materialized-views.html | "This topic describes how to create materialized views on MySQL HeatWave, which is supported as of MySQL 9.5.0."
- A view can give people access to a part of the data without access to the tables (SQL Server) | https://learn.microsoft.com/en-us/sql/relational-databases/views/views?view=sql-server-ver17 | "Views can be used as security mechanisms by letting users access data through the view, without granting users permissions to directly access the underlying tables of the query."
- The same in PostgreSQL, which warns that not all views are safe | https://www.postgresql.org/docs/current/sql-createview.html | "In some cases, this can be used to provide secure but restricted access to the underlying tables. However, not all views are secure against tampering"
- You can write through a simple view in PostgreSQL | https://www.postgresql.org/docs/current/sql-createview.html | "Simple views are automatically updatable: the system will allow INSERT, UPDATE, DELETE, and MERGE statements to be used on the view in the same way as on a regular table."
- Not simple, for PostgreSQL, is among others a view with `GROUP BY` or `DISTINCT` | https://www.postgresql.org/docs/current/sql-createview.html | "The view definition must not contain WITH, DISTINCT, GROUP BY, HAVING, LIMIT, or OFFSET clauses at the top level."
- PostgreSQL lets you only read such a view, unless somebody adds a trigger or rule | https://www.postgresql.org/docs/current/sql-createview.html | "A more complex view that does not satisfy all these conditions is read-only by default"
- In SQLite every view is read-only (a trigger can take over the writing) | https://www.sqlite.org/lang_createview.html | "You cannot DELETE, INSERT, or UPDATE a view. Views are read-only in SQLite."
- In MySQL a view can be written through only if its rows match the rows of the table one to one | https://dev.mysql.com/doc/refman/8.4/en/view-updatability.html | "there must be a one-to-one relationship between the rows in the view and the rows in the underlying table"
- A CTE lives only inside one query (PostgreSQL) | https://www.postgresql.org/docs/current/queries-with.html | "These statements, which are often referred to as Common Table Expressions or CTEs, can be thought of as defining temporary tables that exist just for one query."

#### Ran
- sqlite3 in new empty folders. Table `orders(id, customer, amount, status)` with (1, Ana, 120, open), (2, Ben, 80, closed), (3, Ana, 50, open), then the two statements of the card. The view printed `1|120` and `3|50`. After `INSERT INTO orders VALUES (4,'Cem',200,'open');` it printed `1|120`, `3|50` and `4|200`, with no refresh.
- `EXPLAIN QUERY PLAN SELECT * FROM open_orders;` printed `SCAN orders`, and with an index on `orders(status)` it printed `SEARCH orders USING INDEX orders_status (status=?)`. So the database works on the table, and an index of the table helps. In the list `sqlite_schema` the view has only its text and no storage (rootpage 0).
- SQLite refused: `UPDATE` on the view (`cannot modify open_orders because it is a view`), `CREATE MATERIALIZED VIEW` (`near "MATERIALIZED": syntax error`) and an index on the view (`views may not be indexed`).
- PostgreSQL 16.15 printed the same rows. Where it behaves differently from SQLite:
  - `UPDATE open_orders SET amount = 130 WHERE id = 1;` works and changes the table. A view with `GROUP BY` can't be updated: `Views containing GROUP BY are not automatically updatable.`
  - A materialized view exists. After a new row the normal view had 3 rows and the materialized view 2; after `REFRESH MATERIALIZED VIEW` both had 3. On disk the view took 0 bytes and the materialized view 8192.
  - `REFRESH MATERIALIZED VIEW CONCURRENTLY` failed without a unique index and worked with one. An index works on a materialized view, but not on a normal one: `This operation is not supported for views.`
  - `DROP TABLE orders;` is refused while the view needs the table. SQLite drops the table, and reading the view then fails: `no such table: main.orders`.
  - A view made with `SELECT *` doesn't show a column that was added to the table later. In SQLite it does.

### Subquery

#### Facts
- What it is (SQL Server's manual) | https://learn.microsoft.com/en-us/sql/relational-databases/performance/subqueries?view=sql-server-ver17 | "A subquery is a query that is nested inside a SELECT, INSERT, UPDATE, or DELETE statement, or inside another subquery."
- Other names: inner query, inner select | https://learn.microsoft.com/en-us/sql/relational-databases/performance/subqueries?view=sql-server-ver17 | "A subquery is also called an inner query or inner select, while the statement containing a subquery is also called an outer query or outer select."
- A subquery stands in parentheses | https://www.sqlite.org/lang_expr.html | "A SELECT statement enclosed in parentheses is a subquery."
- Used as one value, it must give one row with one column (PostgreSQL) | https://www.postgresql.org/docs/current/sql-expressions.html | "A scalar subquery is an ordinary SELECT query in parentheses that returns exactly one row with one column."
- In `FROM`, it works as a table | https://www.postgresql.org/docs/current/queries-table-expressions.html | "A table reference can be a table name (possibly schema-qualified), or a derived table such as a subquery, a JOIN construct, or complex combinations of these."
- A plain (uncorrelated) subquery runs once (SQLite) | https://www.sqlite.org/lang_expr.html | "An uncorrelated subquery is evaluated only once and the result reused as necessary."
- The same in PostgreSQL, where the plan calls it an InitPlan | https://www.postgresql.org/docs/current/using-explain.html | "An initplan is run only once per execution of the outer plan, and its results are saved for re-use in later rows of the outer plan."
- For a list that doesn't depend on the outer row, PostgreSQL can run the subquery once and keep the list in memory | https://www.postgresql.org/docs/current/using-explain.html | "the subplan is run a single time and its output is loaded into an in-memory hash table"
- What correlated means | https://dev.mysql.com/doc/refman/8.4/en/correlated-subqueries.html | "A correlated subquery is a subquery that contains a reference to a table that also appears in the outer query."
- A correlated subquery runs once for each outer row (SQL Server) | https://learn.microsoft.com/en-us/sql/relational-databases/performance/subqueries?view=sql-server-ver17 | "This means that the subquery is executed repeatedly, once for each row that might be selected by the outer query."
- The same in SQLite | https://www.sqlite.org/lang_expr.html | "A correlated subquery is reevaluated each time its result is required."
- PostgreSQL can sometimes turn a query with a subquery into a join | https://www.postgresql.org/docs/current/using-explain.html | "Such queries can sometimes be transformed into ordinary join plans"
- In SQL Server a subquery usually costs the same as the equal query without one | https://learn.microsoft.com/en-us/sql/relational-databases/performance/subqueries?view=sql-server-ver17 | "In Transact-SQL, there's usually no performance difference between a statement that includes a subquery and a semantically equivalent version that doesn't."
- Use a join to show columns of both tables | https://learn.microsoft.com/en-us/sql/relational-databases/performance/subqueries?view=sql-server-ver17 | "the join lets you show columns from more than one table in the result"
- `EXISTS` can stop at the first match (PostgreSQL) | https://www.postgresql.org/docs/current/functions-subquery.html | "The subquery will generally only be executed long enough to determine whether at least one row is returned, not all the way to completion."
- `EXISTS` never repeats an outer row (PostgreSQL) | https://www.postgresql.org/docs/current/functions-subquery.html | "it produces at most one output row for each tab1 row, even if there are several matching tab2 rows"
- A CTE splits a long query into parts | https://www.postgresql.org/docs/current/queries-with.html | "The basic value of SELECT in WITH is to break down complicated queries into simpler parts."
- A CTE that is used twice normally runs once (PostgreSQL) | https://www.postgresql.org/docs/current/queries-with.html | "they are normally evaluated only once per execution of the parent query, even if they are referred to more than once"
- `NOT IN` with a `NULL` in the list is never true (PostgreSQL) | https://www.postgresql.org/docs/current/functions-subquery.html | "if there are no equal right-hand values and at least one right-hand row yields null, the result of the NOT IN construct will be null, not true."
- The same in SQL Server | https://learn.microsoft.com/en-us/sql/t-sql/language-elements/in-transact-sql?view=sql-server-ver17 | "Any null values returned by subquery or expression that are compared to test_expression using IN or NOT IN return UNKNOWN."
- One value is needed and the subquery finds two rows: an error in PostgreSQL | https://www.postgresql.org/docs/current/sql-expressions.html | "It is an error to use a query that returns more than one row or more than one column as a scalar subquery."
- The same case in SQLite: the first row counts | https://www.sqlite.org/lang_expr.html | "The value of a subquery expression is the first row of the result from the enclosed SELECT statement."
- No row gives `NULL` (PostgreSQL) | https://www.postgresql.org/docs/current/sql-expressions.html | "there is no error; the scalar result is taken to be null"
- A subquery in `FROM` needs an alias in MySQL | https://dev.mysql.com/doc/refman/8.4/en/derived-tables.html | "The [AS] tbl_name clause is mandatory because every table in a FROM clause must have a name."
- PostgreSQL has done without that alias since version 16 | https://www.postgresql.org/docs/release/16.0/ | "Allow subqueries in the FROM clause to omit aliases"
- A column name that exists only outside is silently taken from the outer table (SQL Server) | https://learn.microsoft.com/en-us/sql/relational-databases/performance/subqueries?view=sql-server-ver17 | "exists in a table referenced by the outer query's FROM clause, the query executes without error"

#### Ran
- sqlite3 in new empty folders. Table `staff(id, name, dept, salary)`: Ana Sales 50, Ben Sales 70, Cem IT 90, Dee IT 110. The query of the card printed `Cem` and `Dee` (average 80).
- The correlated form, `SELECT name FROM staff s WHERE salary > (SELECT AVG(salary) FROM staff WHERE dept = s.dept);`, printed `Ben` and `Dee` (averages: Sales 60, IT 100). A join on one grouped subquery and a CTE printed the same two names.
- `EXPLAIN QUERY PLAN` calls the first one `SCALAR SUBQUERY 1` and the second one `CORRELATED SCALAR SUBQUERY 1`.
- Customers Ana, Ben and Cem, with two orders of Ana and one of Ben. Customers without an order: `NOT IN` printed `Cem`. After one more order with an empty (`NULL`) customer it printed nothing, and `NOT EXISTS` still printed `Cem`.
- A join of customers and orders printed `Ana`, `Ana`, `Ben`; `IN` printed `Ana`, `Ben`.
- A subquery used as one value that finds the two amounts 100 and 40 gave 100. One that finds no row gave `NULL`.
- `SELECT name FROM customers WHERE name IN (SELECT name FROM orders);` printed all three customers with no error, although `orders` has no column `name`. The subquery silently took the column of the outer table.
- PostgreSQL 16.15 gave the same rows for the two queries of the card, for `NOT IN` and `NOT EXISTS` with the `NULL`, and for the wrong column name. Where it behaves differently from SQLite: two rows for one value are an error, `more than one row returned by a subquery used as an expression`.
- `EXPLAIN ANALYZE` in PostgreSQL showed `InitPlan 1` with `loops=1` for the first query, and `SubPlan 1` with `loops=4` for the correlated one (four people). It turned the `EXISTS` query into a `Hash Join`.

### Technical debt

#### Facts
- Ward Cunningham compared new code with a debt in a report of March 1992 | http://c2.com/doc/oopsla92.html | "Shipping first time code is like going into debt. A little debt speeds development so long as it is paid back promptly with a rewrite."
- What the interest is (Cunningham, 1992) | http://c2.com/doc/oopsla92.html | "Every minute spent on not-quite-right code counts as interest on that debt."
- He later said that he never meant badly written code | http://wiki.c2.com/?WardExplainsDebtMetaphor | "I'm never in favor of writing code poorly, but I am in favor of writing code to reflect your current understanding of a problem even if that understanding is partial."
- Debt lets you do something sooner, at a price (Cunningham) | http://wiki.c2.com/?WardExplainsDebtMetaphor | "With borrowed money you can do something sooner than you might otherwise, but then until you pay back that money you'll be paying interest."
- Definition of the Dagstuhl seminar of 2016, printed page 112 | https://drops.dagstuhl.de/storage/04dagstuhl-reports/volume06/issue04/16162/DagRep.6.4.110/DagRep.6.4.110.pdf | "a collection of design or implementation constructs that are expedient in the short term, but set up a technical context that can make future changes more costly or impossible"
- The Software Engineering Institute (SEI) of Carnegie Mellon used nearly the same words in 2023, page 2 | https://www.sei.cmu.edu/documents/5806/Congressional_Report_Sect835_Tech_Debt_CMU-SEI-2023-TR-003.pdf | "an element of design or implementation that is expedient in the short term, but that would result in a technical context that can make a future change costlier or impossible"
- Principal, printed page 113 | https://drops.dagstuhl.de/storage/04dagstuhl-reports/volume06/issue04/16162/DagRep.6.4.110/DagRep.6.4.110.pdf | "the cost that it would now take to develop a different or better solution (the current principal)"
- Interest, printed page 113 | https://drops.dagstuhl.de/storage/04dagstuhl-reports/volume06/issue04/16162/DagRep.6.4.110/DagRep.6.4.110.pdf | "additional cost incurred by the project in the presence of technical debt, due to reduced velocity (or productivity), induced defects, and loss of quality"
- Interest is extra work on later changes, printed page 133 | https://drops.dagstuhl.de/storage/04dagstuhl-reports/volume06/issue04/16162/DagRep.6.4.110/DagRep.6.4.110.pdf | "Technical debt leads to interest payments in the form of additional effort that software practitioners need to do in future development of a software system"
- The decision that a team has to make, printed page 133 | https://drops.dagstuhl.de/storage/04dagstuhl-reports/volume06/issue04/16162/DagRep.6.4.110/DagRep.6.4.110.pdf | "Deciding whether continuing paying interest or paying down the principal by refactoring the software is one of the most important challenges in managing technical debt."
- Where to keep the items (SEI, for programs of the US Department of Defense), page 15 | https://www.sei.cmu.edu/documents/5806/Congressional_Report_Sect835_Tech_Debt_CMU-SEI-2023-TR-003.pdf | "Programs should track technical debt items on the backlog separate from other types of items, such as vulnerabilities and defects."
- What helps to decide (SEI), page 25: the cost of fixing and the cost of leaving | https://www.sei.cmu.edu/documents/5806/Congressional_Report_Sect835_Tech_Debt_CMU-SEI-2023-TR-003.pdf | "cost of addressing technical debt − cost of retaining technical debt"
- And (SEI), page 25: the effect on new features | https://www.sei.cmu.edu/documents/5806/Congressional_Report_Sect835_Tech_Debt_CMU-SEI-2023-TR-003.pdf | "how taking on or reducing technical debt hinders or accelerates new capability"
- Sort by the extra work that an item causes (SEI), page 24 | https://www.sei.cmu.edu/documents/5806/Congressional_Report_Sect835_Tech_Debt_CMU-SEI-2023-TR-003.pdf | "Map technical debt to rework costs, and use this data for prioritization."
- Nobody can repay everything (SEI), page 24 | https://www.sei.cmu.edu/documents/5806/Congressional_Report_Sect835_Tech_Debt_CMU-SEI-2023-TR-003.pdf | "Recognize that it will never be possible to address 100 percent of technical debt; therefore, establish a prioritization schema."
- Debt isn't repaid for its own sake, but so that the system can still change (SEI), page 21 | https://www.sei.cmu.edu/documents/5806/Congressional_Report_Sect835_Tech_Debt_CMU-SEI-2023-TR-003.pdf | "Programs do not pay down technical debt for its own sake; they do so to ensure that systems stay adaptable and able to effectively field new capabilities as needed."
- Some debt is carried forward on purpose (SEI, 2024) | https://www.sei.cmu.edu/blog/5-recommendations-to-help-your-organization-manage-technical-debt/ | "prioritizing which debt to resolve and which to carry forward"
- One US defense program gives it a fixed share (SEI), page 8 | https://www.sei.cmu.edu/documents/5806/Congressional_Report_Sect835_Tech_Debt_CMU-SEI-2023-TR-003.pdf | "allocated 20 percent of each release cycle to technical debt reduction before delivery"
- Debt on purpose can be right (SEI), page 6 | https://www.sei.cmu.edu/documents/5806/Congressional_Report_Sect835_Tech_Debt_CMU-SEI-2023-TR-003.pdf | "intentionally incurring and actively managing some technical debt can enable beneficial tradeoffs, such as being able to field a critical capability more quickly"
- Users see bugs (SEI, Bellomo, June 27, 2016) | https://www.sei.cmu.edu/blog/got-technical-debt-track-technical-debt-to-improve-your-development-practices/ | "Defects and bugs are incorrect functionalities visible to end users"
- Users don't see technical debt (same page) | https://www.sei.cmu.edu/blog/got-technical-debt-track-technical-debt-to-improve-your-development-practices/ | "technical debt tends to result from design and system issues not visible to the user"
- What isn't technical debt (SEI, Nord, August 29, 2016) | https://www.sei.cmu.edu/blog/the-future-of-managing-technical-debt/ | "Defects, new features not yet implemented, and lack of process lie outside the boundary and are not technical debt."

#### Ran
- Python: 3 - 1 = 2 days of interest per change, and 8 / 2 = 4 changes. The example is made up.

### Contribution margin

#### Facts
- What it is (Pennsylvania State University, open course ACCTG 211) | https://oer.hax.psu.edu/lnm105/sites/acctg211/12_lesson/07_page | "The contribution margin (CM) is the excess of sales revenue over variable costs."
- Per unit (Iowa State University Extension) | https://www.extension.iastate.edu/agdm/wholefarm/html/c5-201.html | "Contributions Margin is the “selling price less the variable costs per unit”"
- It covers fixed costs, then gives income | https://oer.hax.psu.edu/lnm105/sites/acctg211/12_lesson/07_page | "The unit contribution margin indicates the dollar amount of each unit sale that covers fixed costs and provides income."
- Variable cost | https://oer.hax.psu.edu/lnm105/sites/acctg211/12_lesson/03_page | "A variable cost changes in proportion to activity but remains constant per unit."
- Sales commissions are a variable cost | https://oer.hax.psu.edu/lnm105/sites/acctg211/12_lesson/03_page | "Examples of variable costs include: direct materials, direct labor, and sales commissions."
- Fixed cost | https://oer.hax.psu.edu/lnm105/sites/acctg211/12_lesson/04_page | "a fixed cost remains constant regardless of activity, provided that it is incurred within the relevant range of activity"
- Rent and salaries are fixed costs (US Small Business Administration, SBA) | https://www.sba.gov/counseling/plan-your-business/#breakeven-point | "Examples of fixed costs include rental lease payments, salaries, property taxes, insurance, interest, and depreciation."
- The ratio | https://oer.hax.psu.edu/lnm105/sites/acctg211/12_lesson/07_page | "The contribution margin ratio is the percentage of each dollar of sales that will be available to pay fixed costs."
- The formula of the ratio | https://oer.hax.psu.edu/lnm105/sites/acctg211/12_lesson/07_page | "CM ratio = (sales – variable costs) / sales"
- Break-even in units | https://www.sba.gov/counseling/plan-your-business/#breakeven-point | "Break-even point (units) = fixed costs ÷ (sales price per unit – variable cost per unit)."
- Break-even in dollars; "contribution margin" means the ratio here | https://www.sba.gov/counseling/plan-your-business/#breakeven-point | "Break-even point (sales dollars) = fixed costs ÷ contribution margin."
- The SBA's formula gives the ratio, not the dollar amount | https://www.sba.gov/counseling/plan-your-business/#breakeven-point | "Contribution margin = (sale price per unit – variable cost per unit) ÷ sale price per unit."
- But the SBA's sentence before that formula describes the difference in dollars | https://www.sba.gov/counseling/plan-your-business/#breakeven-point | "Contribution Margin is the difference between the price of a product and what it costs to make that product."
- At break-even the profit is zero | https://oer.hax.psu.edu/lnm105/sites/acctg211/12_lesson/07_page | "The breakeven point occurs when the company earns a profit (net income) of $0."
- Gross margin (Pennsylvania State University, ACCTG 340) | https://courses.worldcampus.psu.edu/welcome/acctg340/001/content/02_lesson/07_topic/03_page.html | "you take revenues minus cost of goods sold to get a subtotal called gross margin or gross profit"
- Contribution margin in the same income statement, with the variable operating expenses taken off first | https://courses.worldcampus.psu.edu/welcome/acctg340/001/content/02_lesson/07_topic/03_page.html | "So you take revenues minus the variable operating expenses to get a subtotal called contribution margin. Then you subtract the fixed operating expenses to get operating income."
- Commissions belong to the variable selling expenses | https://courses.worldcampus.psu.edu/welcome/acctg340/001/content/02_lesson/07_topic/03_page.html | "the variable selling and administrative expenses, such as sales commissions"
- The cost of goods sold of a factory also has a fixed part | https://courses.worldcampus.psu.edu/welcome/acctg340/001/content/02_lesson/07_topic/03_page.html | "Fixed operating expenses are the fixed portion of cost of goods sold. That is, the fixed manufacturing overhead"
- Goods that a shop buys to sell belong to the cost of goods sold (US tax guide, Publication 334) | https://www.irs.gov/publications/p334 | "If you make or buy goods to sell, you can deduct the cost of goods sold from your gross receipts"

#### Ran
- Python: 500 - 300 - 50 = 150; 150 / 500 = 30%; 12,000 / 150 = 80; 80 x 500 = 40,000 and 12,000 / 0.30 = 40,000; 500 - 300 = 200; 200 / 500 = 40%. The example is made up.

### Sales cycle

#### Facts
- Salesforce's training site starts the clock when a seller qualifies the lead | https://trailhead.salesforce.com/content/learn/modules/sales-pipeline-basics/build-a-healthy-sales-pipeline | "How much time passes between a rep qualifying a lead and then closing that deal?"
- What the length is good for | https://trailhead.salesforce.com/content/learn/modules/sales-pipeline-basics/build-a-healthy-sales-pipeline | "This allows you to estimate how many opportunities might close in a given time period."
- The cycle also means the stages of a deal (Salesforce) | https://trailhead.salesforce.com/content/learn/modules/sales-for-small-business/manage-leads-and-sales-pipelines | "Break down your sales cycle into key stages, like prospecting, qualification, proposal, and negotiation."
- Salesforce's own definition of the length | https://www.salesforce.com/blog/sales/sales-velocity/ | "the average length of time that it takes for a qualified lead to become a paying customer"
- How to work out the average (Salesforce) | https://www.salesforce.com/blog/sales/sales-velocity/ | "add up the total number of days that it took to close each sale in the time period you’re considering. Then, divide that sum by the total number of deals."
- Its place in sales velocity: the divisor (Salesforce) | https://www.salesforce.com/blog/sales/sales-velocity/ | "(Opportunities x Deal Value x Win Rate) / Length of Sales Cycle = Sales Velocity"
- HubSpot starts the clock when the deal is created | https://knowledge.hubspot.com/properties/hubspots-default-deal-properties | "Days to close: the time between Create date and Close date."
- HubSpot's report of the average | https://knowledge.hubspot.com/reports/create-sales-reports-in-the-sales-analytics-suite | "Deal velocity: this report shows the average number of days deals take to close by user or team."
- That report counts the deals with a close date in the chosen period | https://knowledge.hubspot.com/reports/create-sales-reports-in-the-sales-analytics-suite | "The deals taken into consideration are those with close dates within the date range you've selected."
- On its deal views HubSpot also counts open deals | https://knowledge.hubspot.com/records/review-data-insights-on-deal-views | "For open deals, this includes the number of days from deal creation to today."
- Pipedrive adds up the time in all stages | https://support.pipedrive.com/en/article/insights-reports-deal-duration | "This number is calculated by dividing the total amount of time your deals have spent in all stages by the total number of deals generated by your filter."
- Pipedrive counts won and lost deals, unless you change the filter | https://support.pipedrive.com/en/article/insights-reports-deal-duration | "Status > is any of > lost or won"
- Pipedrive measures in days | https://support.pipedrive.com/en/article/insights-reports-deal-duration | "The deal duration report is always measured in days."
- Zoho's report "Sales Cycle Duration across Owners" counts won deals | https://help.zoho.com/portal/en/kb/crm/analytics-and-dashboards/reports/create-edit-reports/articles/working-with-reports | "Average number of days taken by the owner to win their Deal"
- Zoho has another report, "Overall Sales Duration", that starts at the lead | https://help.zoho.com/portal/en/kb/crm/analytics-and-dashboards/reports/create-edit-reports/articles/working-with-reports | "Average number of days taken for the Lead to win as Deal from various Lead sources"
- What the sales pipeline is (Salesforce) | https://trailhead.salesforce.com/content/learn/modules/sales-pipeline-basics/grow-your-sales-pipeline | "A sales pipeline is a visual representation of where all of your prospects are in the sales process."

#### Ran
- Python: (20 + 30 + 70) / 3 = 40; 60 x 5,000 x 0.20 = 60,000; 60,000 / 40 = 1,500; 60,000 / 30 = 2,000. The example is made up.

### ACH

#### Facts
- What it is | https://www.federalreserve.gov/paymentsystems/fedach_about.htm | "The automated clearinghouse (ACH) system is a nationwide network through which depository institutions send each other batches of electronic credit and debit transfers."
- The long form (US Consumer Financial Protection Bureau) | https://www.consumerfinance.gov/ask-cfpb/what-is-an-ach-transaction-en-1065/ | "An ACH transaction is an electronic money transfer made between banks and credit unions across a network called the Automated Clearing House (ACH)."
- Credits: pay, benefits, tax refunds | https://www.federalreserve.gov/paymentsystems/fedach_about.htm | "The direct deposit of payroll, social security benefits, and tax refunds are typical examples of ACH credit transfers."
- Debits: mortgages, utility bills | https://www.federalreserve.gov/paymentsystems/fedach_about.htm | "The direct debiting of mortgages and utility bills are typical examples of ACH debit transfers."
- A credit puts money into the receiver's account (US bank regulator OCC, booklet of October 2021, page 8) | https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/payment-sys-funds-transfer-activities/pub-ch-payment-systems.pdf | "If funds are deposited to the receiver’s account, the transaction is identified as an ACH credit entry."
- A debit takes money out of the receiver's account (OCC, page 8) | https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/payment-sys-funds-transfer-activities/pub-ch-payment-systems.pdf | "If funds are withdrawn from the receiver’s account, the transaction is identified as an ACH debit entry."
- ODFI: the bank of the company that starts the payment | https://www.nacha.org/content/how-ach-payments-work | "Your employer is the “Originator” and its bank is the “ODFI” (Originating Depository Financial Institution)."
- RDFI: the bank of the person who gets the payment or is debited | https://www.nacha.org/content/how-ach-payments-work | "Your bank or credit union is the “RDFI” (Receiving Depository Financial Institution)."
- Nacha makes the rules | https://www.nacha.org/content/how-ach-payments-work | "Nacha governs the ACH Network, which is the way ACH payments move and settle."
- Two operators pass the payments on (Nacha's words) | https://www.nacha.org/content/how-ach-payments-work | "There are two ACH Operators: the Federal Reserve and The Clearing House."
- The Federal Reserve gives the second operator another name | https://www.federalreserve.gov/paymentsystems/fedach_about.htm | "The Reserve Banks and Electronic Payments Network (EPN) are the two national ACH operators."
- Both names mean the same organization (OCC, footnote 17; TCH is The Clearing House) | https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/payment-sys-funds-transfer-activities/pub-ch-payment-systems.pdf | "EPN is TCH’s ACH operations service."
- When credits settle | https://www.nacha.org/content/how-ach-payments-work | "can settle the same day, the next banking day, or in two banking days"
- One exception for credits: the US Treasury can plan further ahead | https://www.nacha.org/content/how-ach-payments-work | "the U.S. Treasury is the only entity that has the ability to initiate ACH credits with a settlement date of more than two banking days in the future"
- When debits settle: the same or the next banking day | https://www.nacha.org/content/how-ach-payments-work | "ACH debits cannot have a settlement date that is more than one banking day into the future."
- Most payments are quick | https://www.nacha.org/content/how-ach-payments-work | "Nacha estimates 80% of all ACH payments, both credits and debits, settle in one banking day"
- Same Day ACH at the Federal Reserve: files until 10:30 a.m. Eastern Time settle at 1 p.m.; until 2:45 p.m. at 5 p.m.; until 4:45 p.m. at 6 p.m. | https://www.frbservices.org/resources/resource-centers/same-day-ach-resource-center/fedach-processing-schedule/ | "4:45 p.m. ET (1645 ET) 5:30 p.m. ET (1730 ET) 6:00 p.m. ET (1800 ET) – current day"
- Same Day ACH limit today: $1 million per payment | https://www.frbservices.org/resources/financial-services/fedach-services-resources/ach-faq/same-day-faq/ | "The $1,000,000 value limit applies to a single item. No single item over $1,000,000 will be eligible for same day settlement."
- The new limit: $10 million | https://www.nacha.org/rules/increasing-same-day-ach-dollar-limit-10-million-0 | "This rule amendment will raise the per-entry dollar limit for Same Day ACH from $1 million per payment to $10 million per payment."
- Its date | https://www.nacha.org/rules/increasing-same-day-ach-dollar-limit-10-million-0 | "The effective date is September 17, 2027."
- A normal return, such as "insufficient funds" (code R01), has a limit of two banking days (table of return codes in a Nacha draft of May 2023, page 14) | https://www.nacha.org/system/files/2023-05/ACH%20Risk%20Management%202023%20-%20Proposed%20Modifications%20to%20the%20Rules%20-%20May%202%202023.pdf | "made available to the ODFI no later than the opening of business on the second Banking Day following the Settlement Date of the original Entry"
- Nacha calls two days the standard (rule page, 2024; R17 is the code for a questionable payment) | https://www.nacha.org/rules/risk-management-topics-october-1-2024 | "The standard 2-day return period applies when using R17."
- The same in a sheet of a Nacha group for companies that send payments (2024): two days for payments with a corporate code, 60 days with a consumer code | https://www.nacha.org/sites/default/files/2024-10/RMAG_Originator_Essentials.pdf | "Corporate SEC codes allow for standard right of return (two days)."
- An unauthorized debit from a consumer account: 60 calendar days | https://www.nacha.org/rules/limitation-warranty-claims | "made available to the ODFI no later than the opening of business on the banking day following the 60th calendar day following the settlement date of the original entry"
- That needs a written statement of the consumer | https://www.nacha.org/rules/limitation-warranty-claims | "A Written Statement of Unauthorized Debit is required for these returns."
- An unauthorized debit from a business account: two banking days | https://www.nacha.org/rules/limitation-warranty-claims | "no later than the opening of business on the second banking day following the settlement date of the entry"
- After the return limit, the receiving bank can still claim an unauthorized debit from the sending bank; business account: one year | https://www.nacha.org/rules/limitation-warranty-claims | "For an entry to a non-consumer account, the time limit is one year from the settlement date of the entry"
- Consumer account: the first 95 days always, else two years | https://www.nacha.org/rules/limitation-warranty-claims | "If outside the first 95 days, then two years from the settlement date of the entry"
- Reasons for a return (OCC, page 23) | https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/payment-sys-funds-transfer-activities/pub-ch-payment-systems.pdf | "The payor’s institution can return checks and ACH transfers for many reasons (e.g., insufficient funds, closed account, stop payment order, forgery, or fraud)."
- What a return does: the Federal Reserve moves the amount back between the two banks (Operating Circular 4 of December 11, 2026, section 14.2) | https://www.frbservices.org/wp-content/uploads/12112026-operating-circular-4.pdf | "debits or credits that account in the amount of a returned debit or credit item"
- After the deadline the receiving bank has to pay for a debit (section 14.1) | https://www.frbservices.org/wp-content/uploads/12112026-operating-circular-4.pdf | "The receiving bank is accountable for the amount of a debit item if the returned item is not received by that deadline."
- A credit is final between the banks at settlement (section 11.2); for debits the circular doesn't say that | https://www.frbservices.org/wp-content/uploads/12112026-operating-circular-4.pdf | "for a credit item (including a credit item subject to Article 4A) is final and available for use"
- The sender can also take back a wrong payment, such as a duplicate | https://www.nacha.org/rules/reversals-and-enforcement | "made available to the RDFI within 5 banking days following the Settlement Date of the Erroneous Entry"
- A wire over Fedwire is final | https://www.federalreserve.gov/paymentsystems/fedfunds_about.htm | "a real-time gross settlement system that enables participants to initiate funds transfer that are immediate, final, and irrevocable once processed"
- A card payment is approved or declined by the bank that issued the card (OCC, page 16) | https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/payment-sys-funds-transfer-activities/pub-ch-payment-systems.pdf | "The issuer approves or declines the transaction, sending the information back through the payment chain the way it came."
- A card answers at once, an ACH debit later (Stripe's manual) | https://docs.stripe.com/payments/payment-methods | "Some payment methods, such as cards, immediately report whether a payment succeeded or failed. Others, such as ACH debits, report the result after a delay."
- How long the answer takes at Stripe | https://docs.stripe.com/payments/ach-direct-debit | "delayed notification payment method that can take up to 4 business days to receive acknowledgement of success or failure"

#### Ran
- Python's calendar: a debit that settles on Monday, March 1, 2027 has its second banking day on Wednesday, March 3 (a week without a bank holiday). The example is made up.

### What stays open in this group
Official sources that disagree:
- Contribution margin: the formula of the US Small Business Administration gives the ratio, although the sentence before it describes the difference in dollars. Pennsylvania State University and Iowa State University use the name for the dollar amount, and Pennsylvania State calls the other one the contribution margin ratio. The card follows the universities and names the difference.
- ACH, time for credits: the OCC booklet of 2021 (page 49) says that credits "generally settle within three days", Nacha says the same day to two banking days. The card follows Nacha, which owns the rules.
- ACH, the second operator: "Electronic Payments Network" at the Federal Reserve, "The Clearing House" at Nacha. The OCC explains that the first is a service of the second.
- Sales cycle: there is no common definition. The start (qualified lead or new deal) and the deals counted (won, or won and lost) differ by product, so the card names the products.
- Technical debt: Cunningham meant code that shows a partial understanding, not careless code. The definition of the SEI and the Dagstuhl seminar is wider: any design or code that is quick now and costly later. The card uses the wider one and names Cunningham's in `vs`.

Not confirmed, or weaker:
- ACH, two banking days for "insufficient funds": I didn't read Nacha's full rulebook, which Nacha offers by subscription. The table comes from Nacha's own draft of changes of May 2023, which prints the rules with the proposed changes. Two later Nacha papers (the rule page for October 2024 and the sheet "Originator Essentials" of 2024) call two days the standard.
- ACH, 60 days isn't a hard end: after it the receiving bank can no longer return the debit, but it can still claim the money from the sending bank (see the facts). The card says "about 60 days" and speaks only of the return.
- ACH, rights of consumers under Regulation E (the US rule on electronic transfers): not covered. The pages of the rule at the eCFR and the CFPB gave no text.
- "A plain subquery runs once" is what the manuals of SQLite and PostgreSQL say and what PostgreSQL did in my test. I didn't run MySQL or SQL Server; what I say about them comes from their manuals.
- PostgreSQL: I tested version 16.15; the pages are for version 19.
- The sentence I'm least sure of: "Repay first what causes the most extra work or blocks planned features, and carry the rest forward." It is my summary. The SEI lists what to look at when deciding, but gives no fixed order.
- Sources that are blogs by form: the Salesforce page on sales velocity (Salesforce's own definition, already the source of `sales-velocity` on this site) and three SEI posts by its researchers. The SEI report of 2023 also says that debt is distinct from defects, but only the post says what users can see.

Sources that I didn't use or couldn't read:
- No text or refused: Salesforce Help and Salesforce's developer pages, the FFIEC manuals, the Treasury's Green Book chapter on ACH, the textbook of the University System of Georgia.
- wiki.c2.com shows its text only with JavaScript; I read the site's own public data file of the same page.

## Buying, supply and routes

### Bullwhip effect

#### Facts
- Orders swing more the further up the supply chain you look | https://sloanreview.mit.edu/article/the-bullwhip-effect-in-supply-chains/ | "the demand order variabilities in the supply chain were amplified as they moved up the supply chain"
- The swing in orders can be large although sales hardly change | https://sloanreview.mit.edu/article/the-bullwhip-effect-in-supply-chains/ | "even when consumer sales do not seem to vary much, there is pronounced variability in the retailers’ orders to the wholesalers"
- The effect is a tendency, so write "tends to" and not "always" | https://www.gsb.stanford.edu/faculty-research/publications/information-distortion-supply-chain-bullwhip-effect | "the variance of orders may be larger than that of sales, and distortion tends to increase as one moves upstream"
- Other names are whiplash effect and whipsaw effect | https://sloanreview.mit.edu/article/the-bullwhip-effect-in-supply-chains/ | "(In some industries, it is known as the “whiplash” or the “whipsaw” effect.)"
- One more name is Forrester effect | https://www.cips.org/intelligence-hub/glossary-of-terms | "Distorted demand increasing up the supplier chain - also known as the Forrester effect"
- A company reads an order from its customer as a sign of future demand | https://sloanreview.mit.edu/article/the-bullwhip-effect-in-supply-chains/ | "When a downstream operation places an order, the upstream manager processes that piece of information as a signal about future product demand."
- An order covers future demand and also the stock and safety stock | https://sloanreview.mit.edu/article/the-bullwhip-effect-in-supply-chains/ | "The order you send to the supplier reflects the amount you need to replenish the stocks to meet the requirements of future demands, as well as the necessary safety stocks."
- The four causes in the 1997 article | https://sloanreview.mit.edu/article/the-bullwhip-effect-in-supply-chains/ | "Demand forecast updating Order batching Price fluctuation Rationing and shortage gaming"
- In a shortage, customers order more than they need | https://sloanreview.mit.edu/article/the-bullwhip-effect-in-supply-chains/ | "Knowing that the manufacturer will ration when the product is in short supply, customers exaggerate their real needs when they order."
- Remedy for the forecast cause: share sales data | https://sloanreview.mit.edu/article/the-bullwhip-effect-in-supply-chains/ | "make demand data at a downstream site available to the upstream site"
- Remedy for batching: smaller and more frequent orders | https://sloanreview.mit.edu/article/the-bullwhip-effect-in-supply-chains/ | "companies need to devise strategies that lead to smaller batches or more frequent resupply"
- Remedy for changing prices: fewer and smaller discounts | https://sloanreview.mit.edu/article/the-bullwhip-effect-in-supply-chains/ | "reduce both the frequency and the level of wholesale price discounting"
- Remedy for shortage gaming: share out goods by past sales | https://sloanreview.mit.edu/article/the-bullwhip-effect-in-supply-chains/ | "instead of allocating products based on orders, it can allocate in proportion to past sales records"
- Long lead times make the effect worse | https://sloanreview.mit.edu/article/the-bullwhip-effect-in-supply-chains/ | "long resupply lead times can aggravate the bullwhip effect"
- A soup brand with seasonal sales: the shipments swung more than the sales | https://sloanreview.mit.edu/article/the-bullwhip-effect-in-supply-chains/ | "the shipment quantities from the manufacturer to the distributors, reflecting orders from the distributors to the manufacturer, varied more widely"
- US industry data show the effect mainly among wholesalers (paper of Cachon, Randall and Schmidt, version of April 29, 2005) | https://repository.upenn.edu/server/api/core/bitstreams/4c84096b-1bd5-414d-af8d-f1d8f3eac9df/content | "We find the bullwhip effect among wholesalers, but little evidence of the bullwhip effect among retailers and only some with manufacturers."
- That study covers the years 1993 to 2004 | https://repository.upenn.edu/server/api/core/bitstreams/4c84096b-1bd5-414d-af8d-f1d8f3eac9df/content | "yearly variances of demand for each year from 1993 to 2004"
- With seasonal swings taken out of the same data, the effect appears much more often | https://repository.upenn.edu/server/api/core/bitstreams/4c84096b-1bd5-414d-af8d-f1d8f3eac9df/content | "all retail industries, 95% of wholesale industries and 70% of manufacturing industries amplify in these data"
- In the beer game, a teaching game from MIT, factory orders swing far more than shop orders | https://web.mit.edu/jsterman/www/SDG/beergame.html | "The peak order rate at the factory is on average more than double the peak order rate at retail."

### 8D

#### Facts
- 8D stands for eight disciplines, the steps for handling a complaint (VDA QMC, the quality center of the German car industry association, 2017) | https://vda-qmc.de/wp-content/uploads/2023/01/VDA_Volume_8D__V1.0__EN__English.pdf | "8D stands for the eight disciplines (process steps) that must be carried out when processing a complaint in order to identify the underlying problem and to avoid a recurrence."
- Steps D1 to D4 in the VDA version | https://vda-qmc.de/wp-content/uploads/2023/01/VDA_Volume_8D__V1.0__EN__English.pdf | "D1: Team D2: Problem description D3: Immediate measure(s) D4: Failure cause(s)"
- Steps D5 to D8 in the VDA version | https://vda-qmc.de/wp-content/uploads/2023/01/VDA_Volume_8D__V1.0__EN__English.pdf | "D5: Planned corrective measure(s) D6: Implemented corrective measure(s) D7: Prevent a repeat of the failure D8: Acknowledge the team's success"
- 8D is common in the car industry (supplier booklet of the company Keenfinity, release 2025-09) | https://www.keenfinity-group.com/media/pb/media/support_1/information_for_business_partners/booklet-16-problem-solving.pdf | "The 8D method is the most established problem-solving procedure in the area of the automotive industry."
- Ford asks its suppliers for an 8D, and Ford's version starts with D0 (requirements effective November 9, 2026) | https://www.iatfglobaloversight.org/wp/wp-content/uploads/2026/11/Ford-IATF-CSR_Nov-2026-SCCAF.pdf | "Delivering an 8D, beginning with Symptom and Emergency Response Actions (D0) through Interim Containment Actions (D3)"
- The aerospace version also has a D0 (course of the UK trade body SMMT, based on AESQ RM13000) | https://www.smmtqm.co.uk/courses/15-aerospace-8d-problem-solving-methods-based-on-aesq-rm13000-and-rm13010/ | "D0 - Implement Immediate Containment and Prepare for 8D"
- Step names differ: D7 and D8 in the aerospace version | https://www.smmtqm.co.uk/courses/15-aerospace-8d-problem-solving-methods-based-on-aesq-rm13000-and-rm13010/ | "D7 - Define and Plan Preventive Action D8 - Recognise the Team"
- Containment is temporary and protects the customer | https://www.keenfinity-group.com/media/pb/media/support_1/information_for_business_partners/booklet-16-problem-solving.pdf | "Temporary measures, which keep the problem away from the customer / protect the customer from further incorrect products"
- Examples of containment: block the stock, sort the parts | https://www.keenfinity-group.com/media/pb/media/support_1/information_for_business_partners/booklet-16-problem-solving.pdf | "Examples for containment actions are putting lots on hold and sorting manufactured products"
- Containment also covers goods that are on the way | https://www.keenfinity-group.com/media/pb/media/support_1/information_for_business_partners/booklet-16-problem-solving.pdf | "products which are already on the transport to the customer, in intermediate stores or already at the customer side are to be taken into consideration"
- D4 looks for the cause of the problem | https://www.keenfinity-group.com/media/pb/media/support_1/information_for_business_partners/booklet-16-problem-solving.pdf | "The cause and effect analysis determines why the problem could occur"
- D4 also asks why nobody noticed the problem | https://www.keenfinity-group.com/media/pb/media/support_1/information_for_business_partners/booklet-16-problem-solving.pdf | "why it has not been detected"
- The permanent fix removes the root cause (supplier guideline of Vestas, 2024) | https://vestas.com/content/dam/vestas-com/global/en/about/partnering/documents/8D%20supplier%20guideline.pdf.coredownload.inline.pdf | "A Permanent Corrective Action (PCA) is the best action or actions (there may be more than one) that eliminate the root cause of a problem."
- The fix is tested before it's put in place | https://vestas.com/content/dam/vestas-com/global/en/about/partnering/documents/8D%20supplier%20guideline.pdf.coredownload.inline.pdf | "Before implementing the PCA, it still needs to be verified that it will work."
- The containment ends when the permanent fix is in place and proved | https://vestas.com/content/dam/vestas-com/global/en/about/partnering/documents/8D%20supplier%20guideline.pdf.coredownload.inline.pdf | "Once Permanent Corrective Action is completed and validated then the ICA must be removed because it adds cost to the operation."
- 5 Whys is one technique for the root cause analysis in D4 | https://www.keenfinity-group.com/media/pb/media/support_1/information_for_business_partners/booklet-16-problem-solving.pdf | "Examples of techniques, which can support the root cause analysis: Cause and Effect Diagram (Ishikawa), 5xwhy question technique"
- DMAIC improves existing processes | https://www.keenfinity-group.com/media/pb/media/support_1/information_for_business_partners/booklet-16-problem-solving.pdf | "for improving existing processes with the acronym DMAIC: Define, Measure, Analyze, Improve and Control"
- Ford used 8D in the 1980s (course page of a US college, no Ford page found) | https://cpe.tri-c.edu/search/publicCourseSearchDetails.do?method=load&courseId=460971 | "The 8 Disciplines (8D) problem-solving model was implemented by Ford in the 1980s as part of its Team Oriented Problem Solving (TOPS) program."

### Inventory turns

#### Facts
- What the number says | https://oer.hax.psu.edu/lnm105/sites/acctg211/09_lesson/10_page | "This ratio measures the number of times a company sells its average inventory over a given time period (usually a year)."
- Turns count how often the stock is sold and replaced | https://saylordotorg.github.io/text_exploring-business-v2.0/s16-04-financial-statement-analysis.html | "on average, your entire inventory was sold and replaced 6.25 times during the year"
- The formula uses the cost of goods sold | https://oer.hax.psu.edu/lnm105/sites/acctg211/09_lesson/10_page | "inventory turnover (2016) = cost of goods sold (2016) / average inventory"
- Why cost and not sales: both numbers must be in the same money | https://biz.libretexts.org/Courses/Lumen_Learning/Introduction_to_Business_(Lumen)/32%3A_Module_16-_Accounting_and_Finance/32.11%3A_Financial_Ratio_Analysis | "Notice that we measure the numerator and denominator in cost rather than sales dollars."
- Stock is valued at cost, or at a lower value if it can only be sold for less (international standard IAS 2) | https://www.ifrs.org/issued-standards/list-of-standards/ias-2-inventories/ | "Inventories are measured at the lower of cost and net realisable value."
- Sales include the margin, stock doesn't | https://repository.upenn.edu/server/api/core/bitstreams/4c84096b-1bd5-414d-af8d-f1d8f3eac9df/content | "Sales series are adjusted for margin (i.e., multiplied by one minus the margin) to convert them into cost dollar units used in valuing inventories."
- 365 divided by the turns gives days | https://biz.libretexts.org/Courses/Lumen_Learning/Introduction_to_Business_(Lumen)/32%3A_Module_16-_Accounting_and_Finance/32.11%3A_Financial_Ratio_Analysis | "To convert these turnover ratios to the number of days it takes the company to sell its entire stock of inventory, divide 365 by the inventory turnover."
- The trade-off: money in stock against lost sales | https://biz.libretexts.org/Courses/Lumen_Learning/Introduction_to_Business_(Lumen)/32%3A_Module_16-_Accounting_and_Finance/32.11%3A_Financial_Ratio_Analysis | "the cost of tying up funds in inventory against possible losses of sales and other costs associated with keeping too little inventory on hand"
- A very high number can come from too little stock | https://biz.libretexts.org/Courses/Lumen_Learning/Introduction_to_Business_(Lumen)/32%3A_Module_16-_Accounting_and_Finance/32.11%3A_Financial_Ratio_Analysis | "keeping extremely small inventories on hand may incur larger ordering costs, lose quantity discounts, and lose sales due to lack of adequate inventory"
- A stockout means there isn't enough stock for an order | https://www.cips.org/intelligence-hub/glossary-of-terms | "Having no or insufficient materials to continue production or the finished goods to meet an order"
- A falling number can mean too much stock | https://saylordotorg.github.io/text_exploring-business-v2.0/s16-04-financial-statement-analysis.html | "Perhaps inventory levels were too high because you overstocked."
- A falling number can also mean goods that sell slowly | https://saylordotorg.github.io/text_exploring-business-v2.0/s16-04-financial-statement-analysis.html | "Maybe some of your inventory takes a long time to sell"
- The normal level depends on the business: supermarket | https://saylordotorg.github.io/text_exploring-business-v2.0/s16-04-financial-statement-analysis.html | "A supermarket, for example, will have a high inventory turnover because many of its products are perishable"
- The normal level depends on the business: boat builder | https://saylordotorg.github.io/text_exploring-business-v2.0/s16-04-financial-statement-analysis.html | "A company that builds expensive sailboats, by contrast, will have a low inventory turnover"
- Some industry data use sales in the formula | https://saylordotorg.github.io/text_exploring-business-v2.0/s16-04-financial-statement-analysis.html | "the available industry data used for comparative purposes reflect Sales rather than Cost of goods sold"
- Compare only numbers with the same formula | https://biz.libretexts.org/Courses/Lumen_Learning/Introduction_to_Business_(Lumen)/32%3A_Module_16-_Accounting_and_Finance/32.11%3A_Financial_Ratio_Analysis | "the analyst should calculate the company’s ratios in the same manner as the reporting service"
- Other names are stock turn and stock turnover | https://www.cips.org/intelligence-hub/glossary-of-terms | "Stock turn/stock turnover (high or low)"

### Route planning

#### Facts
- The goal | https://developers.google.com/optimization/routing | "the goal is to find the best routes for a fleet of vehicles visiting a set of locations"
- What "best" means | https://developers.google.com/optimization/routing | "Usually, "best" means routes with the least total distance or cost."
- The name of the task is vehicle routing problem (VRP) | https://www.cips.org/intelligence-hub/glossary-of-terms | "Vehicle routing problem The problem of designing routes for delivery vehicles."
- Why the number of orders grows so fast: each choice multiplies the next one | https://www.math.uwaterloo.ca/tsp/problem/pcb3cnt.html | "given a starting city, we have n-1 choices for the second city, n-2 choices for the third city, etc."
- 20 stops have 2,432,902,008,176,640,000 orders | https://developers.google.com/optimization/routing | "For 20 locations, the number jumps to 2432902008176640000."
- Testing every order works only for few stops | https://developers.google.com/optimization/routing | "this is computationally intractable for all but small sets of locations"
- About a dozen stops can still be tested one by one | https://www.math.uwaterloo.ca/tsp/us/index.html | "For a dozen or so stops, a simple computer algorithm can, in a snap, check every possible tour for you, one by one."
- Software may give a good plan that isn't the best one (Google OR-Tools) | https://developers.google.com/optimization/routing | "OR-Tools sometimes returns solutions that are good, but not optimal"
- Limits of a real plan: load and time windows | https://developers.google.com/optimization/routing | "vehicles might have capacities for the maximum weight or volume of items they can carry, or drivers might be required to visit locations during specified time windows"
- Limits of a real plan: working hours and breaks of the drivers (Google Route Optimization API) | https://developers.google.com/maps/documentation/route-optimization/overview | "Assign routes to drivers based on their work hours and breaks."
- With too much load for all vehicles there is no full plan | https://developers.google.com/optimization/routing/penalties | "in which the total demand at all locations exceeds the total capacity of the vehicles, no solution is possible"
- Then some stops are left out | https://developers.google.com/optimization/routing/penalties | "In such cases, the vehicles must drop visits to some locations."
- The traveling salesman problem has one vehicle | https://developers.google.com/optimization/routing | "Traveling Salesperson Problem, the classic routing problem in which there is just one vehicle."
- The vehicle routing problem has several vehicles | https://developers.google.com/optimization/routing | "A more general version of the TSP is the vehicle routing problem (VRP), in which there are multiple vehicles."
- Most vehicle routing problems have limits | https://developers.google.com/optimization/routing | "In most cases, VRPs have constraints"
- Capacity: a vehicle never carries more than its maximum | https://developers.google.com/optimization/routing/cvrp | "the items for the least cost, while never exceeding the capacity of the vehicles"
- Time windows: each stop has an allowed time | https://developers.google.com/optimization/routing | "VRP with time windows, where the vehicles must visit the locations in specified time intervals."
- A cloud product for the order of stops on one route | https://docs.aws.amazon.com/location/latest/developerguide/optimize-waypoints.html | "The OptimizeWaypoints API calculates the most efficient route between a series of waypoints, minimizing either travel time or total distance."
- That product solves the case with one vehicle | https://docs.aws.amazon.com/location/latest/developerguide/optimize-waypoints.html | "This API solves the Traveling Salesman Problem by considering road networks and traffic conditions to determine the optimal path."

### Should-cost

#### Facts
- The buyer calculates the cost without the supplier's price | https://www.ismworld.org/supply-management-news-and-reports/news-publications/inside-supply-management-magazine/blog/2019-02/the-should-cost-calculation/ | "The should-cost calculation is a self-calculation of what a good or service “should cost.”"
- The CIPS glossary defines should cost analysis by cost elements | https://www.cips.org/intelligence-hub/glossary-of-terms | "what a purchased product or service should cost based on the materials, components, processes and overheads of the supplier"
- For goods: material first, then labor, overhead and a fair profit | https://www.ismworld.org/supply-management-news-and-reports/news-publications/inside-supply-management-magazine/blog/2019-02/the-should-cost-calculation/ | "Combining that detail with an estimation of overhead, labor and a reasonable profit margin from auditing the production floors of both the supplier’s plant and your manufacturing operation"
- The same four groups in a US defense guide (DoD Cost Estimating Guide, version 1.0, December 2020) | https://www.govinfo.gov/content/pkg/GOVPUB-D-PURL-gpo156710/pdf/GOVPUB-D-PURL-gpo156710.pdf | "subcategories such as labor, material, overhead, and fee"
- Profit is the difference between cost and price | https://www.govinfo.gov/content/pkg/GOVPUB-D-PURL-gpo156710/pdf/GOVPUB-D-PURL-gpo156710.pdf | "The difference between cost and price is fee (commonly referred to as profit)."
- Overhead means indirect costs, such as buildings and utilities | https://www.govinfo.gov/content/pkg/GOVPUB-D-PURL-gpo156710/pdf/GOVPUB-D-PURL-gpo156710.pdf | "Indirect costs are service or expense costs that benefit multiple products such as utilities and facilities"
- Suppliers spread indirect costs over their work | https://www.govinfo.gov/content/pkg/GOVPUB-D-PURL-gpo156710/pdf/GOVPUB-D-PURL-gpo156710.pdf | "Companies typically prorate these costs across multiple contracts."
- Honda compares cost breakdowns with suppliers line by line (its name for this is target pricing) | https://sloanreview.mit.edu/article/avoid-the-pitfalls-in-supplier-development/ | "uses them to find differences (line item by line item) across all cost elements"
- The estimate gives the buyer a point to press on | https://www.ismworld.org/supply-management-news-and-reports/news-publications/inside-supply-management-magazine/blog/2019-02/the-should-cost-calculation/ | "it becomes an additional pressure point for the negotiation"
- The estimate doesn't force the supplier to lower the price | https://www.ismworld.org/supply-management-news-and-reports/news-publications/inside-supply-management-magazine/blog/2019-02/the-should-cost-calculation/ | "This does not mean the supplier will automatically drop its price"
- Price analysis looks only at the whole price (US federal rule) | https://www.acquisition.gov/far/15.404-1 | "Price analysis is the process of examining and evaluating a proposed price without evaluating its separate cost elements and proposed profit."
- Comparing bids is one way to do price analysis (US federal rule) | https://www.acquisition.gov/far/15.404-1 | "Comparison of proposed prices received in response to the solicitation."
- Total cost of ownership also counts use and disposal | https://www.cips.org/intelligence-hub/glossary-of-terms | "Purchase price + acquisition cost + usage cost + end-of-life cost"
- US federal buying: a should-cost review is a kind of cost analysis | https://www.acquisition.gov/far/15.407-4 | "Should-cost reviews are a specialized form of cost analysis."
- US federal buying: the review checks how efficiently the contractor works | https://www.acquisition.gov/far/15.407-4 | "evaluate the economy and efficiency of the contractor’s existing work force, methods, materials, equipment, real property, operating systems, and management"
- US federal buying: a team does the review | https://www.acquisition.gov/far/15.407-4 | "accomplished by a multi-functional team of Government contracting, contract administration, pricing, audit, and engineering representatives"
- US federal buying: one reason to consider a review is a contract without competition | https://www.acquisition.gov/far/15.407-4 | "The contract will be awarded on a sole source basis"
- US federal buying: the result is used to set negotiation goals | https://www.acquisition.gov/far/15.407-4 | "the Government will be better able to develop realistic objectives for negotiation"
- UK government: a Should Cost Model covers the whole life (guidance of the Government Commercial Function, 2026) | https://www.gov.uk/government/publications/estimating-and-should-cost-modelling-tools-and-templates/estimating-and-scm-guidance-note-html | "A Should Cost Model calculates what a service, project or programme ‘should’ cost over its whole life"
- UK central government: the model is required for complex outsourcing (Sourcing Playbook, updated November 5, 2026) | https://www.gov.uk/government/publications/the-sourcing-and-consultancy-playbooks/the-sourcing-playbook-html | "In central government, all complex outsourcing projects shall produce a Should Cost Model Estimate as part of the delivery model assessment."
- US defense programs since 2010: should-cost means savings against the expected cost | https://www.army.mil/article/163731/should_does | "Carter directed program managers to look for innovative methods and approaches that could save money or avoid expenditure compared with the originally expected contract cost."
- US defense programs: managers set targets for the savings | https://www.army.mil/article/163731/should_does | "requires our managers to actively seek ways to save money and to set targets for doing so"

### Spend analysis

#### Facts
- What it is, with the four steps (Public Procurement Practice of NIGP, 2012) | https://www.nigp.org/resource/global-best-practices/Spend%20Analysis%20Best%20Practices.pdf?dl=true | "Spend Analysis is the process of collecting, cleansing, classifying and analyzing expenditure data from all sources within the organization"
- What it shows | https://www.nigp.org/resource/global-best-practices/Spend%20Analysis%20Best%20Practices.pdf?dl=true | "to allow visibility of data by supplier, by commodity or service, and by department within the organization"
- The questions it answers | https://www.govinfo.gov/content/pkg/GAOREPORTS-GAO-04-870/html/GAOREPORTS-GAO-04-870.htm | "how much their company has spent each year, what was bought, from whom it was bought, and who was purchasing it"
- The data come first from accounts payable (US companies studied by GAO, 2004) | https://www.govinfo.gov/content/pkg/GAOREPORTS-GAO-04-870/html/GAOREPORTS-GAO-04-870.htm | "The data are primarily extracted from vendor accounts payable financial systems and reviewed for completeness."
- Other data are added, for example from purchase cards | https://www.govinfo.gov/content/pkg/GAOREPORTS-GAO-04-870/html/GAOREPORTS-GAO-04-870.htm | "supplemented with other sources, such as purchase card data"
- Accounts payable means money the company owes | https://www.cips.org/intelligence-hub/glossary-of-terms | "Money that a company owes"
- Cleaning removes duplicates and errors | https://www.nigp.org/resource/global-best-practices/Spend%20Analysis%20Best%20Practices.pdf?dl=true | "Once data is collected, it should be cleansed to remove any duplicates or errors, grouped, and categorized."
- One supplier often has several names in the data | https://www.govinfo.gov/content/pkg/GAOREPORTS-GAO-04-870/html/GAOREPORTS-GAO-04-870.htm | "listings of items and suppliers that in reality are identical to each other but which are all stored under different names"
- The result shows many suppliers for the same thing at different prices | https://www.govinfo.gov/content/pkg/GAOREPORTS-GAO-04-870/html/GAOREPORTS-GAO-04-870.htm | "The analysis identifies where numerous suppliers are providing similar goods and services-often at varying prices"
- The company can then buy more from fewer suppliers | https://www.govinfo.gov/content/pkg/GAOREPORTS-GAO-04-870/html/GAOREPORTS-GAO-04-870.htm | "leveraging buying power and reducing the number of suppliers to meet the company's needs"
- The analysis is the first step toward a buying strategy | https://www.nigp.org/resource/global-best-practices/Spend%20Analysis%20Best%20Practices.pdf?dl=true | "Spend analysis is the first step in developing and achieving an overall strategic procurement strategy for the organization."
- The analysis is repeated with new data | https://www.nigp.org/resource/global-best-practices/Spend%20Analysis%20Best%20Practices.pdf?dl=true | "the data should be updated regularly and the spend analysis process should be performed on a continual basis"
- The data come from the systems that buy and pay | https://www.nigp.org/resource/global-best-practices/Spend%20Analysis%20Best%20Practices.pdf?dl=true | "internal systems (e.g. ERP, e-Procurement, Accounts Payable)"
- A spend cube shows three views of the same spend | https://www.cips.org/intelligence-hub/glossary-of-terms | "A review of spend data presented as a three-dimensional cube"
- Maverick spend | https://www.cips.org/intelligence-hub/glossary-of-terms | "Unauthorised spend often with non-approved suppliers"

### Category strategy

#### Facts
- What a category is | https://www.cips.org/intelligence-hub/glossary-of-terms | "A group of goods or services that have shared characteristics"
- Examples of categories | https://www.cips.org/intelligence-hub/glossary-of-terms | "groups (categories) of related products and services, e.g., construction, IT, and facilities management"
- What a category strategy is (UK government standard GovS 008, version 2.2, April 1, 2026) | https://assets.publishing.service.gov.uk/media/69c67905cdfd19de13d0f79c/2026-03-26_Govs008_Functional_standard_2026_-_RESET_Revisions_v5.1__FINAL_.pdf | "A category strategy defines the overall approach to managing the category, including the strategic objectives and how the category should support the wider business objectives."
- What a category plan is (same UK standard) | https://assets.publishing.service.gov.uk/media/69c67905cdfd19de13d0f79c/2026-03-26_Govs008_Functional_standard_2026_-_RESET_Revisions_v5.1__FINAL_.pdf | "A category plan defines how the category strategy should be delivered. Category plans include performance reporting for the category, project management approach and risk management."
- The strategy looks years ahead | https://www.cips.org/intelligence-hub/category-management/strategy | "It’s important to consider what the situation may look like in five years’ time, which will provide the focus for decisions on the type, style and number of suppliers"
- The work starts with the needs of the business | https://www.cips.org/intelligence-hub/category-management/cycle | "Do we understand our business needs and issues (now and into the future as far as possible)?"
- The work also starts with spend and the supply market | https://www.cips.org/intelligence-hub/category-management | "Analyse spend patterns and market dynamics using internal data and external intelligence"
- What the strategy contains: how to buy | https://www.cips.org/intelligence-hub/category-management/cycle | "Develop sourcing strategy/route to market and other recommended changes"
- What the strategy contains: benefits, resources, risks, steps | https://www.cips.org/intelligence-hub/category-management/cycle | "Quantify expected benefits Define resource and costs implications Quantify risk and develop mitigation plans Prepare detailed implementation plan"
- What the strategy contains: goals | https://www.cips.org/intelligence-hub/category-management/cycle | "Decide and document what objectives need to be met to achieve each category's vision."
- Suppliers are selected in a later step, when the strategy is carried out | https://www.cips.org/intelligence-hub/category-management/cycle | "Select preferred suppliers"
- Results are tracked with key performance indicators | https://www.cips.org/intelligence-hub/category-management/strategy | "the category manager can set Key Performance Indicators (KPI) or Service Level Agreements (SLA) which can then be monitored to evaluate performance"
- The review happens at least once a year | https://www.cips.org/intelligence-hub/category-management/strategy | "at least annually, the entire process should be reviewed"
- Category management splits all spend into groups | https://www.cips.org/intelligence-hub/glossary-of-terms | "The spend in an organisation is broken down into groups (categories) of related products and services"
- Strategic sourcing chooses suppliers for a need | https://www.cips.org/intelligence-hub/category-management/differences-with-strategic-sourcing | "Strategic sourcing involves the process of finding, evaluating, and choosing suppliers which meet the agreed organisation’s need."
- Category work looks at all spend and the market | https://www.cips.org/intelligence-hub/category-management/differences-with-strategic-sourcing | "examining the entire category spend, the marketplace and individual suppliers"
- In retail, the same term has another meaning (EU merger decision M.3732, 2005) | https://ec.europa.eu/competition/mergers/cases/decisions/m3732_20050715_20212_en.pdf | "Category management is a management method used in modern retail business in order to optimise the retailers' product portfolio"
- In retail it's about which products to stock and how to place them | https://ec.europa.eu/competition/mergers/cases/decisions/m3732_20050715_20212_en.pdf | "efficient assortment (e.g. what products or type of products should be stocked), efficient shelving"
- US federal buying: category management | https://www.gsa.gov/buy-through-us/category-management | "Category management is the practice of buying common goods and services as an organized enterprise"
- US federal buying uses 10 categories of common spend (OMB memo M-25-31, July 18, 2025) | https://www.whitehouse.gov/wp-content/uploads/2025/07/M-25-31-Consolidating-Federal-Procurement-Activities.pdf | "leading seven of the 10 categories of common spend"
- US federal policy is under review | https://www.whitehouse.gov/wp-content/uploads/2025/07/M-25-31-Consolidating-Federal-Procurement-Activities.pdf | "OMB will review and update, as appropriate, its category management policies in Memorandum M-19-13"

### What stays open in this group

**Where official sources disagree**
- Bullwhip, how common it is: the 1997 article describes the effect as a general pattern. Cachon, Randall and Schmidt conclude from US industry data that "the bullwhip effect is not widespread in the U.S. economy". Their result depends on the data: without seasonal swings, all retail industries showed it. The card therefore says "tendency". I read the version of April 29, 2005; the page of the published version (INFORMS) is blocked, so I don't give a publication year.
- Bullwhip, why it happens: the 1997 article says that the effect comes from rational decisions ("a consequence of the players’ rational behavior"), and in the same text it reports that Sterman's experiments point to human misjudgment. The card names only the four causes.
- 8D, names of the steps: every organization uses its own names, and the VDA version has no D0. The card uses plain words and not one official list. ASQ's own step names could not be read.
- Inventory turns, formula: Penn State and LibreTexts use cost; the Saylor textbook uses sales on purpose, because its industry data use sales. Some books count 360 days and not 365 (Penn State says so).
- Route planning, number of orders: Google's page says 362,880 for ten locations "not counting the starting point". That is 9!, but ten stops after a fixed start have 10! = 3,628,800 orders, and Google's own number for 20 locations is 20!. The MIT book on urban operations research gives (n - 1)!/2, because a tour can run in two directions, but its number for 10 points (1,814,400) is 10!/2. The card uses n! for n stops from a fixed start, both directions counted; I calculated the numbers.
- Should-cost has at least four meanings: the buyer's estimate (general practice), the review of a contractor (US federal rule), the whole-life model (UK government) and the savings target (US defense programs). The card defines the first one; the rows name the others. "Should-cost review" is left out of `match` for this reason. "Should-cost model" is in `match`, although UK government texts mean the whole-life model by it.

**Rules that are changing**
- US federal should-cost: the codified section is FAR 15.407-4 (page version of March 13, 2026). The text that agencies use under the FAR overhaul, and a proposed rule of September 18, 2026 (91 FR 59406, comments until October 19, 2026), number it 15.405-4. I saw no final rule. The card gives no section number.
- US federal category management: OMB says it will review memo M-19-13. I could not find out if its 2021 change (M-22-03) still applies. The card gives no memo number.

**Weaker sources**
- 8D: the definitions of containment and of the permanent fix come from supplier guides of two companies (Keenfinity and Vestas), because the free VDA volume gives only the step names, and Ford's full guide needs a supplier login. "Common in car manufacturing" rests on the Keenfinity booklet and on the use by Ford and VDA.
- 8D: the origin at Ford in the 1980s rests on the course page of one US college. The card doesn't mention it.
- Should-cost: "a reasonable profit" on top of material, labor and overhead comes from an article in the magazine of ISM (Institute for Supply Management), written by a practitioner. The CIPS definition lists materials, components, processes and overheads, but no profit.
- Spend analysis: the NIGP practice is from 2012 and takes part of its steps from a market research report of 2004; the GAO report is from 2004. The CIPS glossary names only three steps (collect, classify, analyze).
- Category strategy: the parts of the strategy come from the CIPS cycle, which CIPS itself calls "not set in stone".

**Sentences I am least sure of**
- Route planning, `ex`: "about 77 years" is right only for the assumed speed of one billion orders per second. The speed is my assumption, not a measured value.
- Bullwhip, `ex`: the rule "two weeks of the latest sales" is a simple model of one cause (forecasts updated from orders). Real shops use other rules.
- Category strategy, `vs`: CIPS itself calls strategic sourcing "a continuous process", so the border between the two terms isn't sharp.

**Could not be read (blocked or login; left alone)**
- asq.org, quality.org (Chartered Quality Institute), the ANSI preview of AS13000, waru.edu (formerly Defense Acquisition University), cape.osd.mil (newer DoD cost guide), esd.whs.mil, gao.gov (read through the official GPO copy), ftc.gov, pubsonline.informs.org, the main pages of ascm.org, the AESQ page of RM13000, Ford's supplier portal.

## Health plans, school records, reasoning tests and cabling

### HEDIS

#### Facts

- HEDIS is the short name of the Healthcare Effectiveness Data and Information Set, a widely used tool to measure and improve health care (US) | https://www.ncqa.org/hedis/ | "The Healthcare Effectiveness Data and Information Set (HEDIS) is one of health care’s most widely used performance improvement tools."
- Purpose: to let buyers and members compare health plans | https://wpcdn.ncqa.org/www-prod/wp-content/uploads/All-Public-Comment-Materials_MY2027.pdf (p. 1) | "HEDIS is a set of standardized performance measures designed to help ensure that purchasers and consumers can reliably compare health plan performance."
- NCQA, a nonprofit, keeps the measures | https://wpcdn.ncqa.org/www-prod/wp-content/uploads/All-Public-Comment-Materials_MY2027.pdf (p. 1) | "HEDIS is maintained by NCQA, a not-for-profit organization committed to evaluating and publicly reporting on the quality of physicians, health plans, accountable care organizations and other organizations."
- NCQA stands for National Committee for Quality Assurance; federal rules use the same definition of HEDIS | https://www.ecfr.gov/current/title-42/chapter-IV/subchapter-B/part-422/subpart-D (42 CFR 422.162(a)) | "a widely used set of performance measures in the managed care industry, developed and maintained by the National Committee for Quality Assurance (NCQA)"
- Size for measurement year (MY) 2026: 93 measures in 6 domains | https://wpcdn.ncqa.org/www-prod/wp-content/uploads/All-Public-Comment-Materials_MY2027.pdf (p. 1) | "As of Measurement Year 2026, the HEDIS measurement set contains 93 measures across 6 domains of care."
- Changes for MY 2027 | https://www.ncqa.org/blog/hedis-my-2027-whats-new-whats-changed-whats-retired/ | "Added 6 new measures. Updated 3 existing measures. Retired 10 measures."
- For MY 2027, NCQA dropped the separate domain for electronic clinical data, so "6 domains" holds for MY 2026 | https://www.ncqa.org/blog/hedis-my-2027-whats-new-whats-changed-whats-retired/ | "Removed the Measures Reported Using Electronic Clinical Data Systems domain."
- Most measures are a percentage. Own count in the MY 2025 list: 71 of the 85 descriptions that my script could read start with a percentage. An example (high blood pressure) | https://wpcdn.ncqa.org/www-prod/wp-content/uploads/HEDIS-MY-2025-Measure-Description.pdf (p. 2) | "The percentage of members 18–85 years of age who had a diagnosis of hypertension (HTN) and whose blood pressure (BP) was adequately controlled (<140/90 mm Hg) during the measurement year."
- Administrative method: claims and similar data show who belongs in the group and who got the care (NCQA text for marketplace plans, MY 2025) | https://www.cms.gov/files/document/2026-quality-rating-system-measure-technical-specifications.pdf (p. 32) | "Transaction data or other administrative data are used to identify the eligible population and numerator."
- Hybrid method: administrative data plus medical records, for a sample of members (same text) | https://www.cms.gov/files/document/2026-quality-rating-system-measure-technical-specifications.pdf (p. 32) | "Organizations look for numerator compliance in both administrative and medical record data. The denominator consists of a systematic sample of members drawn from the measure’s eligible population."
- In the administrative method only care that is found in the data counts, so missing data make the rate too low | https://www.cms.gov/files/document/2026-quality-rating-system-measure-technical-specifications.pdf (p. 32) | "found through administrative data to have received the service required for the numerator" | Note: The second half of the claim is my conclusion from the quote.
- The other two methods are surveys and electronic clinical data systems (ECDS) | https://www.ncqa.org/resources/hedis-electronic-clinical-data-systems-ecds-reporting/ | "The ECDS reporting standard gives health plans a method for collecting and reporting standard electronic clinical data for HEDIS quality measurement and improvement."
- NCQA plans to end the hybrid method by MY 2029 | https://www.ncqa.org/resources/hedis-electronic-clinical-data-systems-ecds-reporting/ | "As of MY2027, seven HEDIS measures still allowed Hybrid reporting. In 2024, NCQA originally announced a planned transition to remove the Hybrid method by MY 2029."
- NCQA refined the way there in December 2026, but the end date stands | https://www.ncqa.org/resources/hedis-electronic-clinical-data-systems-ecds-reporting/ | "While the MY 2029 endpoint remains unchanged"
- Who gets the data: Medicare (CMS, the federal agency for Medicare and Medicaid), marketplaces and state Medicaid agencies | https://www.ncqa.org/hedis/data-submission/ | "NCQA collects Medicare and Exchange data on behalf of the Centers for Medicare & Medicaid Services (CMS), collects Medicaid HEDIS data on behalf of state agencies"
- Commercial, marketplace (Exchange), Medicaid and Medicare plans all send HEDIS results; for MY 2026 the final date is June 15, 2027 | https://www.ncqa.org/hedis/data-submission/hedis-data-submission-timeline/ | "Health Plans submit Finalized commercial, Exchange, Medicaid, and Medicare HEDIS (non-survey data) results and signed Attestation via the IDSS on Tuesday, June 15 by 9:00 pm ET."
- Medicare Advantage plans must report HEDIS (manual text of 2014) | https://www.cms.gov/regulations-and-guidance/guidance/manuals/downloads/mc86c05.pdf (p. 39) | "All Medicare Advantage plans must submit audited summary-level HEDIS® data to NCQA"
- The current rule: a plan must measure with the tools that Medicare requires and report the result (paragraph for coordinated care plans, such as HMOs; state of December 22, 2026) | https://www.ecfr.gov/current/title-42/chapter-IV/subchapter-B/part-422/subpart-D (42 CFR 422.152(b)(3)(i)) | "Measure performance under the plan, using the measurement tools required by CMS, and report its performance to CMS."
- The same rule names HEDIS data as required, with an exception for 2021 only | https://www.ecfr.gov/current/title-42/chapter-IV/subchapter-B/part-422/subpart-D (42 CFR 422.152(b)(6)) | "MA organizations are not required to submit HEDIS and CAHPS data that would otherwise be required for the calculation of the 2021 Star Ratings."
- HEDIS feeds the Star Ratings. Own count in the technical notes for 2027: 16 of the up to 43 measures name HEDIS as primary source (13 plain HEDIS: C01, C02, C08 to C14, C17 to C20; 3 HEDIS questions in a health survey: C06, C15, C16) | https://www.cms.gov/files/document/2027-star-ratings-technical-notes.pdf (p. 40 to 74) | "Primary Data Source: HEDIS"
- Blood pressure measure (C14) in the 2027 Star Ratings: 3 stars from 79% to below 84% | https://www.cms.gov/files/document/2027-star-ratings-technical-notes.pdf (p. 64) | "Greater than or equal to 79% to less than 84%"
- Same measure: 4 stars from 84% to below 90% | https://www.cms.gov/files/document/2027-star-ratings-technical-notes.pdf (p. 64) | "Greater than or equal to 84% to less than 90%"
- A HEDIS result that the auditor marks as biased gets 1 star in the Star Ratings | https://www.ecfr.gov/current/title-42/chapter-IV/subchapter-B/part-422/subpart-D (42 CFR 422.164(g)(1)(i)) | "CMS will reduce HEDIS measures to 1 star when audited data are submitted to NCQA with a designation of “biased rate” or BR"
- Old long form, seen in older texts: Health Plan Employer Data and Information Set | https://www.ncqa.org/blog/hedis-is-constantly-evolving-are-you-keeping-up/ | "Their solution was the Health Plan Employer Data and Information Set, later renamed “Healthcare Effectiveness Data and Information Set.”"

### Star Ratings (Medicare Advantage and Part D)

#### Facts

- Medicare (through CMS, its federal agency) rates private health plans and drug plans every year | https://www.cms.gov/files/document/2027-star-ratings-fact-sheet.pdf (p. 1) | "CMS publishes the MA (Medicare Part C) and Part D Star Ratings each year to measure the quality of health and prescription drug services"
- Medicare Advantage (MA) means private plans in place of traditional Medicare | https://www.medpac.gov/wp-content/uploads/2026/03/Mar26_Ch12_MedPAC_Report_To_Congress_SEC.pdf (p. 3) | "gives Medicare beneficiaries the option of receiving benefits from private plans rather than from traditional fee-for-service (FFS) Medicare"
- The grade belongs to a contract, and all plans under one contract share it | https://www.ecfr.gov/current/title-42/chapter-IV/subchapter-B/part-422/subpart-D (42 CFR 422.162(b)(2)) | "All plan benefit packages (PBPs) offered under an MA contract have the same overall and/or summary Star Ratings as the contract under which the PBP is offered"
- Not the only star ratings: marketplace plans have their own, from the same agency | https://www.healthcare.gov/quality-ratings/ | "To help you compare Marketplace plans, we offer quality ratings (or “star ratings”)."
- Scale: 1 to 5 stars in half steps for the overall rating | https://www.ecfr.gov/current/title-42/chapter-IV/subchapter-B/part-422/subpart-D (42 CFR 422.166(d)(2)(iv)) | "The overall rating is on a 1- to 5-star scale ranging from 1 (worst rating) to 5 (best rating) in half-increments using traditional rounding rules."
- 2027 ratings: up to 43 measures for a contract with health and drug cover | https://www.cms.gov/files/document/2027-star-ratings-fact-sheet.pdf (p. 1) | "MA Prescription Drug (MA-PD) contracts are rated on up to 43 unique quality and performance measures"
- 2027 ratings: up to 32 measures without drug cover, up to 13 for a drug plan alone | https://www.cms.gov/files/document/2027-star-ratings-fact-sheet.pdf (p. 1) | "MA-only contracts (without Part D coverage) are rated on up to 32 measures; and standalone PDP contracts are rated on up to 13 measures."
- Limits called cut points turn each result into 1 to 5 stars | https://www.cms.gov/files/document/2027-star-ratings-fact-sheet.pdf (p. 2) | "thresholds called “cut points” that are used to determine whether each contract’s performance for that measure receives a one, two, three, four, or five-star rating"
- The overall rating is a weighted average | https://www.cms.gov/files/document/2027-star-ratings-technical-notes.pdf (p. 12) | "The overall rating is calculated from the weighted average Star Ratings of the included measures."
- Weights: improvement 5, outcomes 3 (process measures 1; patient experience, complaints and access 2 since the 2026 ratings) | https://www.ecfr.gov/current/title-42/chapter-IV/subchapter-B/part-422/subpart-D (42 CFR 422.166(e)(1)) | "Improvement measures receive the highest weight of 5. (ii) Outcome and Intermediate outcome measures receive a weight of 3."
- Rounding: 3.75 becomes 4 stars, and anything just below stays at 3.5 | https://www.cms.gov/files/document/2027-star-ratings-technical-notes.pdf (p. 34) | "a summary or overall rating of 3.749999 rounds down to a rating of 3.5, and a rating of 3.750000 rounds up to rating of 4."
- The 2027 ratings were published on October 8, 2026 | https://www.cms.gov/files/document/2027-star-ratings-fact-sheet.pdf (p. 1) | "Star Ratings published on the Medicare Plan Finder on Oct. 8, 2026."
- Members see them in Medicare Plan Finder during open enrollment, and they count for the 2028 bonus | https://www.cms.gov/files/document/2027-star-ratings-fact-sheet.pdf (p. 1) | "appear on Medicare Plan Finder for 2027 Open Enrollment, which begins on October 15, 2026 and runs through December 7, 2026, and will impact 2028 MA quality bonus payments."
- The data are older than the ratings: mostly 2025 for the 2027 ratings | https://www.cms.gov/files/document/2027-star-ratings-technical-notes.pdf (p. 23) | "the 2027 Star Ratings are calculated for the 2027 contract year using data primarily from measurement year 2025"
- The bonus starts at 4 stars | https://www.ecfr.gov/current/title-42/chapter-IV/subchapter-B/part-422/subpart-F (42 CFR 422.258(d)(7)(i)) | "a qualifying plan means a plan that had a quality rating of 4 stars or higher based on the most recent data available for such year"
- Size of the bonus: 5 percentage points (twice as much in some counties; new plans and small contracts have own rules) | https://www.ecfr.gov/current/title-42/chapter-IV/subchapter-B/part-422/subpart-F (42 CFR 422.258(d)(7)(i)(C)) | "For 2014 and subsequent years, by 5.0 percentage points."
- The bonus raises the benchmark, and the benchmark is the most that Medicare pays for the basic benefits | https://www.medpac.gov/wp-content/uploads/2026/03/Mar26_Ch12_MedPAC_Report_To_Congress_SEC.pdf (p. 15) | "The benchmark is the maximum amount of Medicare payment set by law for an MA plan to provide Part A and Part B benefits."
- The same in the words of MedPAC, the body that advises Congress on Medicare | https://www.medpac.gov/wp-content/uploads/2026/03/Mar26_Ch12_MedPAC_Report_To_Congress_SEC.pdf (p. 16) | "plans that are awarded quality bonuses have benchmarks that are 5 percentage points higher than the standard county benchmarks (subject to benchmark growth caps)"
- A plan that bids below the benchmark gets part of the difference back as a rebate: 70% from 4.5 stars | https://www.ecfr.gov/current/title-42/chapter-IV/subchapter-B/part-422/subpart-F (42 CFR 422.266(a)(2)(ii)(A)) | "at least 4.5 stars, 70 percent of the average per capita savings"
- Rebate share from 3.5 stars to below 4.5 stars: 65% | https://www.ecfr.gov/current/title-42/chapter-IV/subchapter-B/part-422/subpart-F (42 CFR 422.266(a)(2)(ii)(B)) | "at least 3.5 stars and less than 4.5 stars, 65 percent of the average per capita savings"
- Rebate share below 3.5 stars: 50% | https://www.ecfr.gov/current/title-42/chapter-IV/subchapter-B/part-422/subpart-F (42 CFR 422.266(a)(2)(ii)(C)) | "less than 3.5 stars, 50 percent of the average per capita savings"
- A plan may use the rebate for extra benefits | https://www.ecfr.gov/current/title-42/chapter-IV/subchapter-B/part-422/subpart-F (42 CFR 422.266(b)(1)) | "MA organizations may apply all or some portion of the rebate for a plan toward payment for non-drug supplemental health care benefits for enrollees"
- A plan may also use it to lower a premium | https://www.ecfr.gov/current/title-42/chapter-IV/subchapter-B/part-422/subpart-F (42 CFR 422.266(b)(3)) | "MA organizations may credit some or all of the rebate toward reduction of the Medicare Part B premium"
- Size of the whole bonus program in 2026 | https://www.medpac.gov/wp-content/uploads/2026/03/Mar26_Ch12_MedPAC_Report_To_Congress_SEC.pdf (p. 8) | "In 2026, about $16 billion in payments to MA plans will result from the program."
- Results 2027: 37% of the contracts with health and drug cover reached 4 stars | https://www.cms.gov/files/document/2027-star-ratings-fact-sheet.pdf (p. 2) | "Approximately 37% of MA-PDs (188 contracts) that will be offered in 2027 earned four stars or higher for their 2027 overall rating."
- People may move to a 5-star plan once per contract year, outside the usual enrollment time | https://www.ecfr.gov/current/title-42/chapter-IV/subchapter-B/part-422/subpart-B (42 CFR 422.62(b)(15)) | "An individual may use this SEP only once for the contract year in which the MA plan was assigned a 5-star overall performance rating"
- That period runs from December 8 to November 30 | https://www.ecfr.gov/current/title-42/chapter-IV/subchapter-B/part-422/subpart-B (42 CFR 422.62(b)(15)) | "beginning the December 8th before that contract year through November 30th of that contract year."
- Three years in a row below 3 stars are a ground for CMS to end the contract | https://www.ecfr.gov/current/title-42/chapter-IV/subchapter-B/part-422/subpart-K (42 CFR 422.510(a)(4)(xi)) | "Achieves a Part C summary plan rating of less than 3 stars for 3 consecutive contract years."
- Newest final rule (April 2026), effect on the 2027 ratings: the planned health equity reward does not come | https://www.cms.gov/newsroom/fact-sheets/contract-year-2027-medicare-advantage-part-d-final-rule | "for the 2027 Star Ratings, CMS is not implementing the Excellent Health Outcomes for All reward (previously called the Health Equity Index reward)"
- Same rule: 11 measures go | https://www.cms.gov/newsroom/fact-sheets/contract-year-2027-medicare-advantage-part-d-final-rule | "CMS is streamlining and refocusing the measure set by removing 11 measures"
- Next ratings year, 2028: the call center measures are gone | https://www.govinfo.gov/content/pkg/FR-2026-04-06/html/2026-06600.htm | "we are finalizing the removal of the call center measures beginning with the 2028 Star Ratings."
- Next ratings year, 2028: the measure on statin therapy for heart patients is gone too; the other removals start with the 2029 ratings | https://www.govinfo.gov/content/pkg/FR-2026-04-06/html/2026-06600.htm | "the Statin Therapy for Patients with Cardiovascular Disease (Part C) measure, which will apply beginning with the 2028 Star Ratings."
- New measure on depression screening | https://www.cms.gov/newsroom/fact-sheets/contract-year-2027-medicare-advantage-part-d-final-rule | "starting with the 2027 measurement year and 2029 Star Ratings"
- ONLY PROPOSED (November 2026): 15 measures in total | https://www.cms.gov/newsroom/fact-sheets/contract-year-2028-policy-technical-changes-medicare-advantage-program-medicare-prescription-drug | "The proposed measure set of 15 measures reflects our ongoing effort to sharpen the Star Ratings program's focus on clinical outcomes"
- ONLY PROPOSED: when it would start | https://www.cms.gov/newsroom/fact-sheets/contract-year-2028-policy-technical-changes-medicare-advantage-program-medicare-prescription-drug | "for the 2028 measurement period and the 2030 Star Ratings"
- Arithmetic of the example, run in Python: benchmark $1,000, bid $900. At 3.5 stars 0.65 x 100 = 65.00; at 4 stars 0.65 x 150 = 97.50; at 3 stars 0.50 x 100 = 50.00; at 4.5 stars 0.70 x 150 = 105.00 | own calculation from the shares above

### FERPA

#### Facts

- FERPA is a US federal law that gives parents rights over education records | https://studentprivacy.ed.gov/faq/what-ferpa | "The Family Educational Rights and Privacy Act (FERPA) is a federal law that affords parents the right to have access to their children’s education records"
- Two more rights: to ask for a correction, and some control over who gets the data | https://studentprivacy.ed.gov/faq/what-ferpa | "the right to have some control over the disclosure of personally identifiable information from the education records"
- At 18, or on entering college at any age, the rights move to the student | https://studentprivacy.ed.gov/faq/what-ferpa | "When a student turns 18 years old, or enters a postsecondary institution at any age, the rights under FERPA transfer from the parents to the student"
- Who must follow it: schools and agencies that get money from Department of Education programs | https://www.ecfr.gov/current/title-34/subtitle-A/part-99 (34 CFR 99.1(a)) | "this part applies to an educational agency or institution to which funds have been made available under any program administered by the Secretary"
- Private elementary and secondary schools are generally outside FERPA | https://studentprivacy.ed.gov/sites/default/files/resource_document/file/2019%20HIPAA%20FERPA%20Joint%20Guidance%20508.pdf (p. 4 of the file) | "Private and religious schools at the elementary and secondary levels generally do not receive funds from the U.S. Department of Education and are, therefore, not subject to FERPA."
- Education records: about a student, and kept by the school or by somebody who acts for the school | https://www.ecfr.gov/current/title-34/subtitle-A/part-99 (34 CFR 99.3) | "Maintained by an educational agency or institution or by a party acting for the agency or institution."
- So the copy that a vendor holds is an education record too | https://studentprivacy.ed.gov/sites/default/files/resource_document/file/Vendor%20FAQ.pdf (p. 1) | "any of these records maintained by a third party acting on behalf of a school or district are also considered education records"
- General rule: written consent before a school shares personal data | https://www.ecfr.gov/current/title-34/subtitle-A/part-99 (34 CFR 99.30(a)) | "shall provide a signed and dated written consent before an educational agency or institution discloses personally identifiable information from the student's education records, except as provided in § 99.31."
- Exception for vendors: an outside company can count as a school official | https://www.ecfr.gov/current/title-34/subtitle-A/part-99 (34 CFR 99.31(a)(1)(i)(B)) | "A contractor, consultant, volunteer, or other party to whom an agency or institution has outsourced institutional services or functions may be considered a school official"
- Condition 1: the company does a job that school employees would otherwise do | https://www.ecfr.gov/current/title-34/subtitle-A/part-99 (34 CFR 99.31(a)(1)(i)(B)(1)) | "Performs an institutional service or function for which the agency or institution would otherwise use employees"
- Condition 2: the school directly controls the use of the records | https://www.ecfr.gov/current/title-34/subtitle-A/part-99 (34 CFR 99.31(a)(1)(i)(B)(2)) | "Is under the direct control of the agency or institution with respect to the use and maintenance of education records"
- Condition 3: the company uses the data only for the purpose for which it got them | https://www.ecfr.gov/current/title-34/subtitle-A/part-99 (34 CFR 99.33(a)(2)) | "may use the information, but only for the purposes for which the disclosure was made"
- What a vendor may not do (guidance of the Department, 2014) | https://studentprivacy.ed.gov/sites/default/files/resource_document/file/Student%20Privacy%20and%20Online%20Educational%20Services%20%28February%202014%29_0.pdf (p. 5) | "the provider may not share (or sell) FERPA-protected information, or re-use it for any other purposes, except as directed by the school or district and as permitted by FERPA"
- The Department's own example: a cafeteria software company | https://studentprivacy.ed.gov/sites/default/files/resource_document/file/Student%20Privacy%20and%20Online%20Educational%20Services%20%28February%202014%29_0.pdf (p. 5) | "The provider cannot sell the student roster to a third party, nor can it use PII from education records to target students for advertisements for foods"
- A written contract is not required by the rules, but it is the usual way to show direct control | https://studentprivacy.ed.gov/sites/default/files/resource_document/file/Student%20Privacy%20and%20Online%20Educational%20Services%20%28February%202014%29_0.pdf (p. 4) | "While FERPA regulations do not require a written agreement for use in disclosures under the school official exception, in practice, schools and districts wishing to outsource services will usually"
- Data that can no longer identify a student are free of FERPA | https://studentprivacy.ed.gov/sites/default/files/resource_document/file/Vendor%20FAQ.pdf (p. 3) | "FERPA allows properly de-identified data to be used for other purposes"
- A school has at most 45 days to show the records when a parent or student asks | https://www.ecfr.gov/current/title-34/subtitle-A/part-99 (34 CFR 99.10(b)) | "within a reasonable period of time, but not more than 45 days after it has received the request"
- What a school risks | https://studentprivacy.ed.gov/sites/default/files/resource_document/file/SPPO%20Back%20to%20School%20DCL_August2026_Final508.pdf (p. 1) | "Failure to comply with FERPA or PPRA can result in loss of Federal financial assistance."
- What a vendor risks when the Department finds that it passed on data against the rules: no access to records of that school | https://www.ecfr.gov/current/title-34/subtitle-A/part-99 (34 CFR 99.67(e)) | "may not allow the third party found to be responsible for the violation access to personally identifiable information from education records for at least five years."
- HIPAA covers other bodies: health plans, clearinghouses and providers that bill electronically | https://studentprivacy.ed.gov/sites/default/files/resource_document/file/2019%20HIPAA%20FERPA%20Joint%20Guidance%20508.pdf (p. 6 of the file) | "are health plans, health care clearinghouses, and health care providers that transmit health information in electronic form in connection with covered transactions"
- HIPAA wants a written contract with a vendor that handles health data, a business associate (state of December 22, 2026) | https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-C/part-164/subpart-E/section-164.502 (45 CFR 164.502(e)(2)) | "must be documented through a written contract or other written agreement or arrangement with the business associate"
- A record is under one law, not both: the HIPAA Privacy Rule leaves out FERPA records | https://studentprivacy.ed.gov/sites/default/files/resource_document/file/2019%20HIPAA%20FERPA%20Joint%20Guidance%20508.pdf (p. 8 of the file) | "The HIPAA Privacy Rule specifically excludes from its coverage those records that are protected by FERPA"
- Health records that a school nurse keeps are usually FERPA records | https://studentprivacy.ed.gov/sites/default/files/resource_document/file/2019%20HIPAA%20FERPA%20Joint%20Guidance%20508.pdf (p. 5 of the file) | "(such as by an elementary or secondary school nurse) would generally constitute education records subject to FERPA"
- Other laws can set more limits, for example state laws | https://studentprivacy.ed.gov/sites/default/files/resource_document/file/Student%20Privacy%20and%20Online%20Educational%20Services%20%28February%202014%29_0.pdf (p. 7) | "FERPA and PPRA are not the only laws that protect student information."
- A change of the rules is planned, also for vendors, but no text is out yet | https://www.reginfo.gov/public/do/eAgendaViewRule?pubId=202510&RIN=1875-AA15 | "the provisions governing non-consensual disclosure of personally identifiable information in education records to third parties (including commercial vendors)"

### Number series

#### Facts

- Number series are one of the question types in the Wonderlic, a hiring test | https://wonderlic.com/test-takers/ | "Expect word problems, number series, logic puzzles, vocabulary, and analogies."
- The task as a test puts it (also question 4 of its sample test, a PDF made of pictures: https://wonderlic.com/images/blog/2024/07/07.11.24-Select-Sample-Assessment-Downloadable.pdf) | https://wonderlic.com/test-takers/ | "What is the next number in the series?"
- A public exam body asks the same: Canada's Public Service Commission, General Competency Test Level 2 | https://www.canada.ca/en/public-service-commission/services/staffing-assessment-tools-resources/human-resources-specialists-hiring-managers/human-resources-toolbox/personnel-psychology-centre/consultation-test-services/public-service-commission-tests/general-competency-test-level-2-abridged-gct-2a-324.html | "Find the rule used to produce each series, then select the answer (number or letter) that would logically complete the series" | Note: Read with the web reading tool, because the site breaks off script downloads; so this quote is not checked by script.
- What the task measures | https://pmc.ncbi.nlm.nih.gov/articles/PMC6491774/ | "aims at assessing test takers’ ability to detect patterns within number series"
- Constant step, called an arithmetic sequence | https://pmc.ncbi.nlm.nih.gov/articles/PMC6491774/ | "arithmetic sequences (with a constant increment between consecutive numbers; e.g., 2, 4, 6, 8, 10)"
- Multiplied, called a geometric sequence | https://pmc.ncbi.nlm.nih.gov/articles/PMC6491774/ | "geometric sequences (with a constant ratio between consecutive numbers; e.g., 2, 4, 8, 16, 32)"
- Growing step: the steps form a series of their own | https://pmc.ncbi.nlm.nih.gov/articles/PMC6491774/ | "test takers needed to first calculate the increments or ratios between consecutive numbers; doing so would form another number series"
- Alternating: two or more series can be mixed | https://pmc.ncbi.nlm.nih.gov/articles/PMC6491774/ | "After they discover the periodicity, they identify either a single number series or several intertwined series."
- Last step of the method: confirm the rule, then continue it | https://pmc.ncbi.nlm.nih.gov/articles/PMC6491774/ | "the missing number is derived by extrapolation based on the hypothesis that was previously confirmed"
- Series with two operations are harder than series with one (study with 466 students) | https://pmc.ncbi.nlm.nih.gov/articles/PMC6491774/ | "Items requiring two steps of arithmetic operation (average difficulty 1.28) were more difficult than those requiring one step (average difficulty −0.70)."
- The sister task with shapes: complete a row of boxes (SHL, inductive reasoning) | https://www.shl.com/shldirect/en/example-questions/inductive-reasoning/ | "In each example given below, you will find a logical sequence of five boxes." | Note: Read with the web reading tool; not checked by script.
- Public pages of the CCAT (Criteria) name three kinds of questions and don't mention number series | https://www.criteriacorp.com/candidates/ccat-prep | "There are 3 different kinds of questions: verbal, math and logic, and spatial reasoning"
- CHECK by hand and in Python 3 (own script that looks for a constant step, a growing step, a constant factor and two series in turn). Each of my four series fits exactly one of these rules. Printed: constant step [4, 11, 18, 25] steps [7, 7, 7] -> 32; growing step [30, 32, 36, 42, 50] steps [2, 4, 6, 8] -> 60; alternating [10, 3, 12, 6, 14, 9] = [10, 12, 14] and [3, 6, 9] -> 16; multiplied [5, 15, 45, 135] by 3 -> 405 | own check | Note: The four series are my own. Two web searches (one for three of them, one for the growing step) found no page with the same numbers.

### Syllogisms

#### Facts

- A syllogism has two premises (given statements) and a conclusion (University of Hong Kong, critical thinking course) | https://philosophy.hku.hk/think/venn/syllogism.php | "The argument has two premises and a conclusion."
- It is about at most three groups | https://philosophy.hku.hk/think/venn/syllogism.php | "The argument mentions at most three classes of objects."
- The name, and the question that is asked | https://philosophy.hku.hk/think/venn/syllogism.php | "These arguments are sometimes known as syllogisms. What we want to determine is whether they are valid."
- There are valid and invalid syllogisms (Stanford Encyclopedia of Philosophy) | https://plato.stanford.edu/entries/aristotle-logic/ | "modern usage distinguishes between valid syllogisms (the conclusions of which follow from their premises) and invalid syllogisms (the conclusions of which do not follow from their premises)"
- What valid means (Internet Encyclopedia of Philosophy, University of Tennessee at Martin) | https://iep.utm.edu/val-snd/ | "valid if and only if it takes a form that makes it impossible for the premises to be true and the conclusion nevertheless to be false"
- The premises don't have to be true in real life | https://iep.utm.edu/val-snd/ | "the premises of an argument do not have actually to be true in order for the argument to be valid"
- A true conclusion doesn't prove that the argument is valid | https://iep.utm.edu/val-snd/ | "both invalid, as well as valid but unsound, arguments can nevertheless have true conclusions"
- Valid plus true premises is called sound | https://iep.utm.edu/val-snd/ | "A sound argument is one that is not only valid, but begins with premises that are actually true."
- The form of the valid example (A = managers, B = people with a badge, C = visitors) | https://iep.utm.edu/val-snd/ | "All A are B; No B are C; Therefore, No A are C. All arguments with this form are valid."
- The form of the invalid example (two groups that share a feature): the shared group is never named as a whole | https://philosophy.lander.edu/logic/middle_fall.html | "Since the middle term is undistributed in both premises, the argument commits the undistributed middle fallacy." | Note: Lander University, Introduction to Logic.
- Rule behind it | https://philosophy.lander.edu/logic/middle_fall.html | "In a valid standard form categorical syllogism, the middle term must be distributed in at least one premise."
- The trap with "some": all A are B and some B are C does not give some A are C | https://philosophy.hku.hk/think/venn/syllogism.php | "So this tells us that the argument is not valid." | Note: Said about "Every A is B. Some B is C. Therefore, some A is C." on the same page.
- "All A are B" says nothing about all B (US Customs and Border Protection, CBP, officer exam guide, 2026) | https://www.cbp.gov/sites/default/files/2026-07/26_0630_CBP-Officer-Entrance-Examination-Preparation-Guide-508.pdf (p. 10) | "“all” statement does not provide sufficient information to determine whether or not all members of the second group are included in the first group"
- "No A is B" works in both directions | https://www.cbp.gov/sites/default/files/2026-07/26_0630_CBP-Officer-Entrance-Examination-Preparation-Guide-508.pdf (p. 11) | "the first statement means that there is no overlap between the two groups"
- "Some" means at least some, and tells nothing about the rest | https://www.cbp.gov/sites/default/files/2026-07/26_0630_CBP-Officer-Entrance-Examination-Preparation-Guide-508.pdf (p. 11) | "refers to an unknown number and implies nothing about the entire group"
- In the test you take the text as true | https://www.cbp.gov/sites/default/files/2026-07/26_0630_CBP-Officer-Entrance-Examination-Preparation-Guide-508.pdf (p. 8) | "you must accept every fact in the text as true"
- In the test you use no outside knowledge | https://www.cbp.gov/sites/default/files/2026-07/26_0630_CBP-Officer-Entrance-Examination-Preparation-Guide-508.pdf (p. 16) | "You must use only the information provided in the paragraph, without using any outside information whatsoever."
- A hiring test with this kind of task: SHL Verify Deductive Reasoning | https://www.shl.com/assets/documents/rebranded-assets/product-factsheet-verify-deductive-reasoning.pdf (p. 1) | "asking them to evaluate arguments, analyze scenarios, and draw logical conclusions"
- How SHL words the question | https://www.shl.com/assets/documents/rebranded-assets/product-factsheet-verify-deductive-reasoning.pdf (p. 2) | "Based on the information above, which of the following MUST be true?"
- Another hiring test: the deduction part of the Watson-Glaser (Pearson) | https://www.pearson.com/en-us/products-services/critical-thinking | "Deduction: Determining whether conclusions follow logically from given information"
- A public admission test that uses the word itself: UCAT, for medical and dental studies in the UK, lists syllogisms as an item type | https://www.ucat.ac.uk/media/1546/ucat-2022-technical-report.pdf (p. 50) | "interpreting information items are more difficult and distinguish slightly better than syllogism items"
- CHECK by hand and in Python 3: a person is in or out of A, B and C, which gives 8 types and 2^8 = 256 possible worlds; the script tries all of them. Valid example: both statements hold in 16 worlds, the conclusion fails in 0. Invalid example: both hold in 32 worlds, the conclusion fails in 16; smallest counterexample: one person who has a badge and drives and is not a manager. "Some" trap: both hold in 48 worlds, the conclusion fails in 16. Test of the script itself: it finds 15 valid forms among the 256 classic ones, and 24 when every group has a member | own check | Note: The numbers 15 and 24 are what the script printed; I did not look for a source, so don't use them in a card.

### Structured cabling

#### Facts

- Definition in the US installation standard NECA/BICSI 568-2006 | https://aux.bicsi.org/om/NECA-BICSI-568-2006.pdf (p. 10 of the file) | "A structured cabling system is a complete collective configuration of cabling and associated hardware on a premises which, when installed, provides a comprehensive telecommunications infrastructure."
- It is planned as a whole (Panduit, a maker) | https://www.panduit.com/content/dam/panduit/en/website/solutions/documents/solution-pdf/NI-IN-CPAT53-ENG.pdf (p. 2) | "Structured cabling is a planned cabling system that systematically lays out the cable management necessary for communications"
- It is generic: the same cables carry many kinds of traffic (standard ANSI/BICSI 007-2017) | https://aux.bicsi.org/om/BICSI-007-2017.pdf (p. 58 of the file) | "A standards-compliant structured cabling system provides a generic cabling system that can transport a wide range of protocols"
- US family of standards: ANSI/TIA-568, with horizontal cabling and two levels of backbone cabling | https://leviton.com/content/dam/leviton/network-solutions/product_documents/application_note/Leviton-App-Note-Three-Cabling-Subsystems.pdf (p. 1) | "The ANSI/TIA-568 family of standards defines three cabling subsystems as basic elements which are used together to create a structured system."
- International counterpart: ISO/IEC 11801, "Generic cabling for customer premises" | https://www.sis.se/en/produkter/information-technology-office-machines/interface-and-interconnection-equipment/isoiec-11801-12017/ | "This document specifies a multi-vendor cabling system which may be implemented with material from single or multiple sources." | Note: From the Swedish standards body, because iso.org refuses scripts.
- The fixed part is called the permanent link | https://standards.tiaonline.org/standards_/committees/documents/2017-02_TIA_Working_Dictionary.pdf (p. 36 of the file) | "permanent link: The fixed portion of cabling installed between an equipment outlet and its immediate distributor or between two distributors."
- The whole path with its cords is called the channel | https://standards.tiaonline.org/standards_/committees/documents/2017-02_TIA_Working_Dictionary.pdf (p. 15 of the file) | "channel: The end-to-end transmission path between two points at which application-specific equipment is connected."
- Patch panel: the place where fixed cables end and patch cords begin | https://standards.tiaonline.org/standards_/committees/documents/2017-02_TIA_Working_Dictionary.pdf (p. 36 of the file) | "A connecting hardware system that facilitates cable termination and cabling administration using patch cords."
- Copper, permanent link: at most 90 m | https://www.flukenetworks.com/blog/cabling-chronicles/channel-permanent-link-patch-cords-mptl-e2e-oh-my | "The maximum permitted length of the permanent link is 90 meters."
- Copper, channel: at most 100 m, with up to 10 m of cords | https://leviton.com/content/dam/leviton/network-solutions/product_documents/application_note/Leviton-App-Note-Three-Cabling-Subsystems.pdf (p. 3) | "This includes up to 90 meters (295 feet) of installed cable and up to 10 meters (33 feet) of patch cords."
- Channel limit in the words of Fluke Networks, a maker of cable testers | https://www.flukenetworks.com/blog/cabling-chronicles/channel-permanent-link-patch-cords-mptl-e2e-oh-my | "The overall length of the channel, including the cabling and any cords should not exceed 100 meters per industry standard guidelines."
- Exception: Category 8 copper has a channel of only 30 m, so 90 m and 100 m hold for cable such as Category 6A | https://www.flukenetworks.com/expertise/learn-about/category-8-cable-testing | "Characterized to 2 GHz and specified for 30-meter, 2-connector channels, Category 8 is intended as a data center application."
- The US Defense Department takes the 90 m from TIA-568, for Category 6A cable (criteria of 2024) | https://legacy.wbdg.org/FFC/DOD/UFC/ufc_3_580_01_2024.pdf (p. 40 of the file) | "In accordance with TIA 568, limit copper data cable length to 295 feet (90 meters) from patch panel termination in the TR to the data outlet termination."
- Why two parts: the cords are what people move | https://www.flukenetworks.com/blog/cabling-chronicles/channel-permanent-link-patch-cords-mptl-e2e-oh-my | "patch cords and equipment cords are handled and moved around a lot"
- Why two parts: changes are made in the patch field and the fixed cables stay | https://www.panduit.com/content/dam/panduit/en/website/solutions/documents/solution-pdf/NI-IN-CPAT53-ENG.pdf (p. 5) | "Any future moves, adds, and changes would be made through alternative end point connections in a patching field using patch cords."
- Why two parts: cabling outlives the equipment | https://www.panduit.com/content/dam/panduit/en/website/solutions/documents/solution-pdf/NI-IN-CPAT53-ENG.pdf (p. 4) | "Active equipment such as Ethernet switches often refresh every five to ten years, however the cabling subsystems may have a lifetime of twenty years or more."
- Why the fixed part is tested on its own | https://www.flukenetworks.com/blog/cabling-chronicles/channel-permanent-link-patch-cords-mptl-e2e-oh-my | "when channel testing with quality patch cords, the channel can pass even if the permanent link has failed"
- Horizontal cabling in an office: from the patching point to the outlets | https://leviton.com/content/dam/leviton/network-solutions/product_documents/application_note/Leviton-App-Note-Three-Cabling-Subsystems.pdf (p. 2) | "Horizontal cabling is installed between the horizontal cross-connect (HC) and the work area outlets (WAOs)."
- Horizontal cabling in a data center: from the patching point to the server racks | https://aux.bicsi.org/om/BICSI-007-2017.pdf (p. 23 of the file) | "Within a data center, horizontal cabling is the cabling from the horizontal cross-connect (in the main distribution area or horizontal distribution area) to the outlet in the equipment distribution area"
- Backbone cabling connects the distribution areas and rooms (Cisco paper of 2005 on TIA-942) | https://www.cisco.com/web/CN/products/products_netsol/datacenter/pdf/white_paper_facility_consideration_for_datacenter_wp.pdf (p. 10) | "Backbone cabling connects the Main Distribution Area (MDA), the Horizontal Distribution Area (HDAs), the telecom room, and the Entrance Room (ER)."
- Main distribution area (MDA): core switches and routers | https://www.flukenetworks.com/expertise/learn-about/data-centers | "As the central point of distribution, the MDA houses core switches and routers"
- Horizontal distribution area (HDA): between the core and the servers | https://www.flukenetworks.com/expertise/learn-about/data-centers | "The HDA is the distribution point for connecting servers in the equipment distribution area (EDA) to core switches in the MDA."
- The HDA can fall away when each rack has its own switch | https://www.flukenetworks.com/expertise/learn-about/data-centers | "a top-of-rack (ToR) architecture where access switches connect directly to servers in the same cabinet eliminates the HDA"
- The opposite: a cable directly from device to device | https://standards.tiaonline.org/standards_/committees/documents/2017-02_TIA_Working_Dictionary.pdf (p. 19 of the file) | "direct attach cabling: Cabling that provides a connection between equipment without any intervening connections."
- Common name for it: point-to-point cabling (CommScope paper on the European data center standard EN 50600-2-4) | https://webresources.commscope.com/download/assets/White+Paper:+Data+center+cabling+infrastructure+design+fundamentals+according+EN+50600-2-4/1d33504a3bd811f095821adcaa92e24e (p. 8) | "Direct connection of two pieces of IT equipment using a dedicated cable rather than a generic cabling system."
- Where point-to-point fits | https://webresources.commscope.com/download/assets/White+Paper:+Data+center+cabling+infrastructure+design+fundamentals+according+EN+50600-2-4/1d33504a3bd811f095821adcaa92e24e (p. 8) | "for several reasons this cabling type should only be used for connections within the same or two adjacent cabinets, frames or racks"
- Its weak point | https://webresources.commscope.com/download/assets/White+Paper:+Data+center+cabling+infrastructure+design+fundamentals+according+EN+50600-2-4/1d33504a3bd811f095821adcaa92e24e (p. 8) | "Point-to-point cabling is often not reusable as the data center evolves and equipment types and locations change"
- Its strong point | https://webresources.commscope.com/download/assets/White+Paper:+Data+center+cabling+infrastructure+design+fundamentals+according+EN+50600-2-4/1d33504a3bd811f095821adcaa92e24e (p. 8) | "point-to-point cabling seems to be the simplest and most cost effective method of providing connections"
- A change with patch cords is easy to undo | https://webresources.commscope.com/download/assets/White+Paper:+Data+center+cabling+infrastructure+design+fundamentals+according+EN+50600-2-4/1d33504a3bd811f095821adcaa92e24e (p. 9) | "If a change causes a problem, it is only necessary to reconnect the cords into their pre-change configuration."
- Arithmetic of the example: 85 + 5 + 5 = 95 m; the fixed 85 m are within 90 m, the whole 95 m within 100 m | own calculation

### What stays open in this group

- **HEDIS, number of people.** NCQA disagrees with itself: "More than 235 million people are enrolled in plans that report HEDIS results." (https://www.ncqa.org/hedis/) and "More than 228 million people are enrolled in plans that report HEDIS results." (https://www.ncqa.org/hedis/measures/). The card uses neither.
- **HEDIS, number of measures.** 93 measures in 6 domains holds for measurement year 2026. For 2027, NCQA adds 6, retires 10 and drops one domain, but I found no official new total. NCQA's main page still says "more than 90 measures across 6 domains". The card gives no total.
- **HEDIS, duty to report.** The plain sentence "must submit audited HEDIS data" is in a Medicare manual chapter from 2014. The current rule (42 CFR 422.152) says that plans must measure with the tools Medicare requires and report, and it names HEDIS only in the exception for 2021. The definitions of the administrative and hybrid methods come from NCQA's text for marketplace plans (measurement year 2025), because the full HEDIS volume is sold.
- **HEDIS in the Star Ratings.** "16 of 43" is my own count of the line "Primary Data Source" in the 2027 technical notes (version of November 4, 2026). CMS doesn't print this number. Two measures from the same health survey (C04, C05) name only the survey, so I left them out.
- **Star Ratings, what is final and what is not.** The 2028 ratings lose the call center measures and one statin measure (final rule, April 2026). The cut to 15 measures, the end of the reward factor and the start with the 2030 ratings are only proposed (November 20, 2026). The card mentions none of the proposals. Check this again when that rule is final.
- **Star Ratings, the bonus in the card is simplified.** The 5 points are doubled in some counties, limited by a cap, and new or very small contracts have their own rules. The drug-only plans (Part D) get stars but no such bonus: the payment rules quoted here are for Medicare Advantage.
- **FERPA.** The Department of Education plans to change 34 CFR Part 99, also for commercial vendors (RIN 1875-AA15, proposal planned for September 2026). I found no proposal in the Federal Register up to today. The vendor guidance is from 2014 and 2015; a notice of December 4, 2026 that withdraws old guidance doesn't list them.
- **Star Ratings, the bare words.** HealthCare.gov also calls its grades for marketplace plans "star ratings". So `match` holds only the longer forms. If the bare words should link to the card, check the other texts first; the site had no hit for "star rating" today.
- **Number series and syllogisms in named tests.** Criteria's public CCAT pages show neither task, so the cards don't name the CCAT. Wonderlic names number series. No page of a hiring test that I read uses the word "syllogism": SHL, Watson-Glaser and the CBP exam describe the task in other words, and UCAT, which uses the word, is an admission test for medical and dental studies.
- **Number series have no single right answer in theory.** Other, more complicated rules can fit the same numbers. The cards give the simplest rule, and my script found only one simple rule for each series.
- **Structured cabling, age of the sources.** The standards themselves (TIA-568, TIA-942, ISO/IEC 11801) are sold, so the facts come from the standards body's dictionary (a working draft of 2017), two BICSI standards (2006 and 2017), the US Defense Department's criteria (2024) and makers (Fluke Networks 2019, Panduit 2018, Leviton 2025, CommScope 2015, Cisco 2005). They agree on 90 m and 100 m, but most of them say it for copper in general. Category 8 is limited to 30 m, so the card names Cat6A. The advice to use point-to-point cabling only inside one rack or between two neighboring racks is CommScope's reading of the European standard EN 50600-2-4; I did not find the same sentence for TIA-942.
- **Structured cabling, a word with two meanings.** The standards use "cross-connect" for a patching point in the building. The existing `cross-connect` card means the paid link in a colocation site. The new card avoids the word, and `cross-connect` is not in its `see` list. "Generic cabling" is the name in the ISO and European standards; leave it out of `match` if it hits other texts.
- **Pages that could not be read.** iso.org, tiaonline.org and webstore.ansi.org refuse scripts (403), so the ISO scope comes from the Swedish standards body. TIA's list of projects needs a login. hhs.gov and medicaid.gov refused too (403); the HIPAA and FERPA guidance comes from the Department of Education's copy. www2.shl.com was down (503). Two Corning papers answered "Not found". The Canadian exam page breaks off script downloads, and I read it and one SHL page with the web reading tool. Wonderlic's sample PDF is made of pictures; I looked at the pages.
- **eCFR, how I read the rules.** My first copies of the regulation pages (42 CFR 422, 34 CFR 99) were loaded by a script that sent a browser-like client name. When I changed it to its plain name, eCFR answered "Request Access" and sent programs to its API. So I read all these sections again through that API (state of December 22, 2026) and compared every quote with that text. The addresses in the facts are the normal pages for a browser. The other 26 pages from before the change came back under the plain name too, with the same quotes.
- **Least sure sentence.** "Most measures are a percentage" in the HEDIS card, because it rests on my own count in the 2025 list (71 of the 85 descriptions that my script could read). Second: "16 of the 43 measures use HEDIS data", also my own count.

# Two questions for buyers and one for technicians (2026-12-24)

`research/66-check-datacenter-supply.md` named three gaps that were still open: category strategy (G8), how savings are measured (G9), and the technician half of R3: cross-connects, remote hands and returned parts. This note says what was added, what it is based on, and what is still open.

## What is new on the site

- **"How would you build a category strategy?"** (`dcc-category`) and **"How do you measure savings?"** (`dcc-savings`), both in `site/data/guide/dc-capacity.js`.
- **"A customer orders a cross-connect. How do you do the work?"** (`dct-request`) in `site/data/guide/dc-tech.js`. Remote hands and returned parts are its first two follow-up questions.
- **Two new topics.** "Costs: spend, categories and savings" (`spend`) and "Daily work: requests, spare parts and shifts" (`dc-work`). The topics where the questions would have fitted, Vendors and buying and Safety, racks and cabling, already have the 12 concepts that a topic may have on the cheat sheet. Both new topics have room for more questions: another session prepares spend analysis, should-cost, spare parts and shifts for them (`research/72-plan-review-datacenter-program.md`).
- **8 quiz questions** (`pr-25` to `pr-29`, `rk-18` to `rk-20`), **2 words** (category strategy, cost avoidance) and the lines of the cheat sheet. Three older quiz questions on cross-connects and returns (`cp-07`, `dc-13`, `gi-sh-04`) are now in the technician's topic too.

## Where they stand in the plans

| Plan, of 220 questions | Savings | Category strategy | Customer requests |
|---|---|---|---|
| Buyer, technical round | 8 | 15 | |
| Buyer, final round | 39 | 45 | |
| Logistics, technical round | 52 | 53 | |
| Data center capacity, technical round | 48 | 49 | |
| Technician, technical round | | | 72 |

The order comes only from interview reports. No other plan changed before place 140.

**The tasks of a buyer:** a buyer's plan opens with a negotiation, and then a case about costs (`tasks` in `site/data/plans.js`, change 4 of `research/72-plan-review-datacenter-program.md`). The new questions move the sets, and without a correction both tasks would have left the sets that count. So the case "Find $1.2 million in a year of spend" now belongs to the topic `spend` too, and both kinds name their topic there (`role:vendors case:spend`). With one day and with two, set 2 has the negotiation and set 5 the case.

## What candidates report

| Question | Report |
|---|---|
| Present a new category strategy for building services | Marshall (aerospace), category manager, 2024 |
| A sourcing strategy of yours, with its results | Schneider Electric, strategic sourcing manager, 2025 |
| Where do your cost-saving figures come from, only from negotiation? | Honeywell, strategic sourcing specialist, 2025 |
| What was the biggest save you made for the company? | Amazon, procurement manager, 2026 |
| Name the key cost-saving metrics | GEP, data analyst for procurement, 2026 |
| Here is a sourcing case. How do you save money and keep the quality? | Procurement analyst, no date |

These six rows were in the question bank already. They pointed to the answers on sourcing and negotiation, or to no answer, and now they point to the new ones. The links are in `research_notes/Asked questions by job/dc-buying-program.json` and `program-supply.json`. Glassdoor refuses scripts, so its reports were read only as summaries of a web search.

**How often to expect them:** report 72 keeps 15 other buyer reports out of the bank, to test the plan with interviews it has not seen. None of them asks about savings or a category strategy. Six ask about a negotiation. So the two new questions come up, but less often than sourcing and negotiation, which stay first in the plan.

**No report names the technician's question.** Fifteen web searches found none. Postings name the work: cross-connects in 4 of 22 technician postings (4 of 8 employers), and inventory, shipping and receiving in 8 of 22 (6 of 8 employers). Digital Realty has a job with the name [Remote Hands Data Center Technician](https://hdep.fa.us2.oraclecloud.com/hcmUI/CandidateExperience/en/sites/CX_2003/job/9192) (posted December 2, 2026). That is why this question stands late in the plan. A pasted posting that names cross-connects or remote hands brings the topic forward (`site/data/skills.js`).

For the buyers, the postings agree with the reports: of 42 purchasing postings, 31 name category managers or category management, 13 ask for a category strategy, and 23 name savings. A pasted posting that names category strategies, spend analysis or cost avoidance brings that topic forward too.

## What the answers are based on

| Statement | Source |
|---|---|
| Two questions decide how to buy, and the four kinds | [CIPS on the Kraljic matrix](https://www.cips.org/intelligence-hub/supplier-relationship-management/kraljic-matrix), and for long agreements and stock [Amazon Business](https://business.amazon.com/en/blog/category-strategy) |
| The steps of category management | [CIPS on category management](https://www.cips.org/intelligence-hub/category-management) |
| One to three years, a yearly look at the important categories, no strategy without an owner and dates | [Amazon Business](https://business.amazon.com/en/blog/category-strategy) |
| Buyers reserve production of transformers early | [pv magazine, May 2026](https://www.pv-magazine.com/2026/05/12/u-s-transformer-market-faces-severe-supply-constraints/) |
| Saving and cost avoidance, the baseline, never one total | [GEP, 2026](https://www.gep.com/blog/strategy/procurement-cost-savings-vs-cost-avoidance) |
| Which price to compare with | [Arizona State University, 2021](https://www.asu.edu/purchasing/forms/Cost-Savings-Cost-Avoidance.pdf) |
| The lower price times the units bought, and three ways to count it | [NLPA](https://www.certitrek.com/nlpa/?p=10711) |
| About 22 percent of the reported savings did not hold | [US Department of Energy, Inspector General, 2014](https://www.energy.gov/sites/default/files/2014/12/f19/OAS-L-15-05.pdf) |
| What a cross-connect is, the two sides, the test | [Equinix](https://docs.equinix.com/cross-connect/) |
| What a letter of authorization covers, and when it runs out | [Equinix](https://docs.equinix.com/digital-loa/xc-loa-create/), [AWS](https://docs.aws.amazon.com/directconnect/latest/UserGuide/Colocation.html) |
| An order can come without the letter | [Equinix](https://docs.equinix.com/cross-connect/ordering/xc-order-cc-without-loa/) |
| Behind the demarcation point the customer does the cabling | [Equinix](https://docs.equinix.com/cross-connect/installation/xc-demarcations/) |
| Swapped fibers are one of the most common faults in a new link | [The Fiber Optic Association](https://www.thefoa.org/tech/ref/install/polarity.html) |
| Taking a cross-connect out while there is traffic | [Equinix](https://docs.equinix.com/cross-connect/managing/xc-remove-cc/) |
| Remote hands: kinds of work, orders on hold, a new time | [Equinix](https://docs.equinix.com/smart-hands/ordering/order-types/), [Equinix](https://docs.equinix.com/smart-hands/ordering/sh-order-process-standard/) |
| Returned parts | [Equinix](https://docs.equinix.com/smart-hands/shipping-receiving/sh-rma-shipments/), [Dell](https://www.dell.com/en-us/legal/lp/art-limited-hardware-warranties) |
| Some support contracts let the customer keep a failed drive | [Oracle, 2026](https://www.oracle.com/a/ocom/docs/data-retention-ds-405152.pdf) |
| Every installed cable is tested from end to end, and nobody looks into a connector before a check for light | [The Fiber Optic Association](https://www.thefoa.org/tech/ref/basic/test.html) |

All pages were opened on December 24, 2026. The examples (transformers, a control board, 1,000 units at $100) are ours.

## What the second reading changed

A second reader compared about 285 statements and quiz options with the sources, before anything was published. 21 points were corrected. The most important ones:

- **What a technician may touch:** the first version looked for a fault behind the panels too. That part belongs to the customer, so the technician reports what was measured, and touches the rest only with an order.
- **Eye safety:** before anybody looks into a fiber connector, a check shows that no light comes out.
- **The letter of authorization:** not every order has one, and it can cover a port, a panel or a whole cage.
- **Savings:** a price that stays fixed is cost avoidance and not a saving. "5% less" was unclear, so the examples are now in dollars.
- **Quiz:** three questions had a second option that somebody could defend. Now they have one right answer.

## What differs from the drafts in report 66

- **Category strategy:** the draft asked "how much does it matter to our result?" The answer now asks how much money is in the category, because a cheap spare part can matter a lot too. The answer also gives the usual names of the two questions: financial impact and supply risk.
- **Savings:** the draft called the first number a cost reduction. The sources call it a saving, and so do the reports. The report of the GAO behind the draft could not be opened, so it is not a source here.
- **The rules differ between companies.** Arizona State University calls the gap to the average of the other bids cost avoidance. GEP counts the gap to the budget as a saving. The answer says that the rules differ, and tells the reader to ask for the company's own rule.

## Still open

- From report 66: the points under "Not confirmed". The rest that stood here is done since the same day: a government contract, the exchange rate, the master schedule, a delivery that fails the check, and late bills for demurrage are follow-up questions (`dcc-proc`, `dcc-negotiate`, `dcc-mrp`, `dcc-supply`).
- "How much spend did you manage?" was asked at Honeywell. The answer is a number of the reader's own. `dcc-spend` says how to give it.

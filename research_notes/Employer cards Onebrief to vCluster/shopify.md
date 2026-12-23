# Shopify, Partner Solutions Architect: research notes for the interview card

- **Tracker:** #24, score 3.3/5, status Applied (applied 2026-12-17 through Shopify's careers form, per `career-data/data/applications.md` row 24).
- **Report:** `career-data/reports/024-shopify-2026-12-17.md`. **Legitimacy:** Proceed with Caution (report 024, section G: the January 2026 partnerships cuts in the same division; the description itself is specific).
- **Posting:** https://www.shopify.com/careers/partner-solutions-architect_f02c8627-ec22-4151-bc8c-6edb6b886539, "Remote - Americas", no pay posted, no posting date shown. Still live with an active "Apply now" button on 2026-12-23 (WebFetch of the posting).
- **Card file:** `career-data/interview-prep/shopify-partner-solutions-architect.md`. **Researched:** 2026-12-23.
- **NDA:** the application form has a required checkbox, "Please confirm you've read and agree with our candidate NDA", which links to Shopify's Candidates Non-Disclosure Agreement ([NDA](https://www.shopify.com/careers/nda), read 2026-12-23; application draft 024, question 11). It covers what Shopify shares during hiring and the existence of the talks themselves; see the review pass at the end. Treat anything learned inside Shopify's interviews as covered: keep it out of this public repository. Everything below comes from public pages.
- **Research limits:** no candidate report exists for this title. Glassdoor pages return HTTP 403, so the engineering reports below come from search-result summaries. The session's shared web search budget ran out before 1point3acres could be searched. See Coverage.

Suggested card lines:
- **Process in one line:** a Life Story conversation about your career themes, an online assessment, a craft assessment, then craft interviews that may include project deep dives, a design critique, exploring a dataset with SQL, or solving a problem with an interviewer; about 4 to 6 steps over 2 weeks to a few months.
- **Study first:** `rounds-similar`, `project`, `design-connect`, then `sql` and `tests`.
- **Biggest risk:** the role is about cross-border commerce and tax partners, and the candidate has no ecommerce, Shopify or cross-border tax background; the form's required cross-border or tax question already exposed that.
- **Audiences covered:** recruiter-screen, hiring-manager, peer-tech.
- **Sources:** 4 Glassdoor reviews (engineering or unnamed roles, search summaries), 0 Blind posts, 0 Reddit threads, 0 LeetCode Discuss posts, 0 1point3acres or other Mandarin posts, 0 other candidate reports, 8 employer pages, 4 news and 4 prep or secondary sites (4 candidate reports in all, at least 1 of them from 2025 or 2026). Not searched on their own: Blind, Reddit, LeetCode Discuss, Indeed and 1point3acres.
- **Evidence strength:** Weak for this title: Shopify's posting and candidate pages name the steps, but no candidate report covers a Partner Solutions Architect loop.

## 1. Interview steps in order, number of rounds, time to offer

### Takeaway
The posting prints three stages: the Life Story, then "an online assessment, followed by a craft assessment", then craft interviews. Shopify's candidate guide asks you to read its culture documents before booking the Life Story. No report exists for this title; engineering reports say 2 to 4 weeks, and one prep site says 3 to 4 months.

### Cited Findings
- The posting's steps: (1) the Life Story, "how we understand the themes of your career journey so far": problems solved, challenges, decisions and lessons; (2) "You'll start with an online assessment, followed by a craft assessment." (neither format is described); (3) craft interviews: "Depending on the role, this may include technical deep dives", listing deep dives on past projects, a design critique, exploring a dataset using SQL, or solving a problem with an interviewer (read 2026-12-23; [Shopify posting](https://www.shopify.com/careers/partner-solutions-architect_f02c8627-ec22-4151-bc8c-6edb6b886539)). The saved JD file adds an "/alt path" that lets applicants show built work instead of a resume (as of 2026-12-17; `career-data/jds/024-2026-12-17_shopify_partner-solutions-architect.md`).
- Shopify's "Are you ready?" guide: read these documents before advancing to the next stage; candidates who feel the culture does not suit them may opt out and should say so; candidates who feel ready book a Life Story interview (read 2026-12-23; [Shopify, Are you ready?](https://www.shopify.com/careers/candidate-guide/are-you-ready)).
- Life Story length: about one hour with a recruiter in Shopify's 2022 engineering article (older source, 2022; the Life Story still exists in the 2026 posting) ([Shopify Engineering, July 2022](https://shopify.engineering/nail-your-technical-shopify-interview)). A search excerpt of Shopify's careers FAQ gives 60 to 75 minutes; the page itself showed no process when fetched (search summary read 2026-12-23; `research_notes/Solutions and GTM prep verification/coverage_se_presales.md`, line 142).
- Engineering reports, mostly 2025 to 2026: a Life Story, then one or two pair programming rounds, then a technical deep dive; some add a recruiter call or an online assessment at the start. One 2025 London review described an initial assessment that resembled an IQ test, followed by the Life Story [candidate reports only] (search summary read 2026-12-23; Glassdoor reviews listed in Coverage).
- Time to offer: individual reviews report about 2 to 4 weeks; one prep site says 3 to 4 months from application to decision (search summary read 2026-12-23; review 2026-12-23: the page, which now redirects to aced.io, says it usually takes several weeks and that some report 3 to 4 months; [Exponent, Shopify interview process](https://tryexponent.com/blog/shopify-interview-process)).

### Inferences
- Order for this seat: probably Life Story, then the online assessment, then the craft assessment, then 1 to 3 craft interviews. The 2025 report puts an assessment before the Life Story, so the order may differ by role; ask the recruiter.
- The "craft assessment" for a partner architect is most likely a case or exercise on an integration, but nothing confirms that.

### Gaps
- The online assessment's platform, length and topics: not found for this role.
- The number of craft interviews for this role: not found.

## 2. What each round tests

### Takeaway
The Life Story tests the arc of your career and how you think about your decisions. The craft rounds test integration and architecture judgment, design critique and data work in SQL. The online assessment is unknown for this role.

### Cited Findings
- Life Story: problems solved, challenges, decisions and lessons (read 2026-12-23; [posting](https://www.shopify.com/careers/partner-solutions-architect_f02c8627-ec22-4151-bc8c-6edb6b886539)). The 2022 engineering article says it tests five traits: impact, readiness, trust, engagement and self-awareness, and that Shopify hires "people, not resumes" (older source, 2022; [Shopify Engineering](https://shopify.engineering/nail-your-technical-shopify-interview)). One reviewer said the Life Story is "quite reliant on if you vibe with the recruiter or not" [candidate reports only] (search summary read 2026-12-23).
- Craft interviews: deep dives on past projects, a design critique, exploring a dataset with SQL, solving a problem with an interviewer (read 2026-12-23; posting). The 2022 article's deep dive covered business impact, architecture decisions, trade-offs, challenges, lessons and teamwork (older source, engineering roles).
- What the job asks for: "High learning aptitude"; "You build with AI"; ecommerce and platform fundamentals; deep expertise in web technologies, APIs, integrations and data flows, with "strong command of Shopify architecture, scalability, and security"; designs and validates complex architectures and prototypes to unblock decisions; troubleshooting and analysis; an agile project management mindset ("not a true project management role") (as of 2026-12-17; JD file).

### Inferences
- The SQL option in the craft rounds is the candidate's strongest ground. The design critique likely means reviewing a partner's integration design and saying what you would change.

### Gaps
- No rubric for the partner architect craft rounds.

## 3. Reported questions and follow-up depth

### Takeaway
No candidate has published questions for this title. The only reported questions are from engineering loops, and the NDA means future reports from this loop should not be written here.

### Cited Findings
- Engineering pair programming problems were described as practical, "very down to earth", not algorithm drills; another review said one round was a standard coding interview without pair programming [candidate reports only] (search summaries read 2026-12-23; Glassdoor reviews listed in Coverage). Follow-ups: not reported.
- The application form's required question asked for "the most complex Cross Border or Tax project you've supported" (as of 2026-12-17; report 024, section G). Expect the same topic in the Life Story or a craft round.
- Likely questions from the posting and report 024 [inferred from JD]:
  - Walk me through what happens between a shopper clicking Buy on an international order and the tax being remitted.
  - A Merchant of Record partner wants to take over pricing and duties for international orders. Which parts of Shopify would they touch, and what would you check first?
  - Tell me about advising another company's engineers on an integration you did not own.
  - How do you keep a partner on a timeline to activation when their team slips?
  - Show how you have built with AI tools in your own work.
  - Explore this dataset with SQL and tell us what you would do next.
- Likely follow-up chain for the cross-border question [inferred from JD, not reported]: where duties are calculated and shown; what happens on a refund or an edited order; which side holds the tax liability; how you would test it before launch.

### Inferences
- Prepare an honest answer to "you have no cross-border or tax project": the closest real integration work, then what you have learned about the domain since applying.

### Gaps
- No live-round question or follow-up depth on record for this role.

## 4. What a Partner Solutions Architect does here (agencies, system integrators, and the actual partners)

### Takeaway
This requisition does not serve agencies or system integrators. It onboards technology partners in two groups: cross-border commerce (Managed Markets and Merchant of Record providers, duties and landed-cost providers) and tax (calculation, filing and remittance, compliance and fiscalization). You advise their engineers during the build without necessarily building, and keep them on a timeline to adoption.

### Cited Findings
- The role: lead the onboarding of "high-value cross-border commerce partners" (Managed Markets and Merchant of Record providers, and duties and landed-cost providers) and tax partners (tax calculation, filing and remittance, and compliance or fiscalization) onto Shopify's platform; the posting says it "combines technical consulting and partner and project management responsibilities". (as of 2026-12-17; JD file).
- Duties: a complex portfolio of partners "in a dedicated model"; work with partners' development, partnerships and operations or project management teams; you may not build or implement the solution yourself, but act "as a trusted advisor during their build"; work "along an established timeline to achieve successful adoption and activation of Shopify products"; work with Product, Engineering, Solution Engineering, Partnerships, Risk & Legal; share learnings with product and engineering; mentor; up to 20% travel, possibly international (as of 2026-12-17; JD file).
- Agencies appear only as one possible background: ecommerce and platform fundamentals could come from the Shopify ecosystem, "a top-tier implementation agency", another commerce or SaaS platform's partner ecosystem, or enterprise merchant-side integration work. Nice to have: cross-border, tax and duties integrations; shipping, logistics, payments and compliance strategy; complex or emerging markets; an ISV or platform ecosystem role; building on Shopify; git; HTML, CSS, Liquid, Ruby or JavaScript (as of 2026-12-17; JD file).
- The team: Shopify's Partnerships team "builds the ecosystem our merchants count on", from a merchant's first international sale to selling in dozens of markets. (as of 2026-12-17; JD file).
- The wider partner program: Shopify paid partners over $1 billion in 2025 (as of 2026-01-22; [BetaKit](https://betakit.com/shopify-makes-more-job-cuts-this-time-targeting-partnerships-division/)). From Fall '26, partners earn on subscription revenue and online GMV for businesses they bring to Shopify, for four years (Fall '26 Edition; [Shopify Editions Fall '26](https://www.shopify.com/editions/fall2026)).

### Inferences
- In interviews, describe the work as a technical account role for a handful of platform partners: their architecture on Shopify's APIs, a launch plan, and the issues between their engineers and Shopify's product teams.

### Gaps
- Portfolio size and the names of current partners: not found.

## 5. Cross-border and tax on Shopify in 2026 (the domain the role works in)

### Takeaway
Shopify is pulling more of cross-border and tax into its own products: Managed Markets with Global-e handles international orders and duty-inclusive prices, and Shopify Tax now calculates, collects and remits US sales tax for new merchants. Third-party partners plug in around these.

### Cited Findings
- Winter '26 Edition ("The Renaissance Edition", no date on the page): Enhanced Managed Markets (US only) with instant compliance checks, faster payouts and full Harmonized System code control; Shop Pay in every market, with Shopify Payments for domestic orders and Global-e for international orders; international profit margins by market including duties, taxes and shipping; duties, taxes and totals recalculate when unfulfilled orders are edited; DDP and DDU shipping labels in some countries (read 2026-12-23; [Shopify Editions Winter '26](https://www.shopify.com/editions/winter2026)).
- Fall '26 Edition ("Exponential", no date on the page; Shopify's newsroom dates its feature 2026-10-28): Managed Markets offers international prices that include duties and taxes, with flat-rate shipping at checkout; Shopify Tax handles US sales tax for new merchants, calculating, collecting and remitting it state by state; US rates follow the ship-from location; fees per product or collection per market (early access); multi-currency payouts expand; script tags can no longer be created or updated and must move to theme app extensions or web pixels (read 2026-12-23; [Fall '26](https://www.shopify.com/editions/fall2026), [Shopify news](https://www.shopify.com/news)).
- The site has glossary entries for HTS codes and Incoterms in its supply topics, written for freight rather than ecommerce (`site/data/t/supply.js`, read 2026-12-23).

### Inferences
- A good question for the hiring manager: where third-party Merchant of Record and tax partners fit now that Shopify does more of this itself.

### Gaps
- Shopify's own developer docs on Markets, duties and tax apps were not read.

## 6. Values, the 2025 CEO memo, and the behavioral round

### Takeaway
Shopify publishes no single named values list. Its candidate guide sets out a worldview and expectations, including the March 2025 memo by CEO Tobi Lütke that made reflexive AI use a baseline expectation. The Life Story is the behavioral round.

### Cited Findings
- "Are you ready?" headings, as named: "Holding the tension"; "Ordinary people change the world."; "To grow entrepreneurship, you have to decrease friction."; "Entrepreneurship drives communities forward."; "Entrepreneurship is universal."; "Great products come from great craftsmanship."; "Reflexive AI usage is now a baseline expectation at Shopify."; "A constraint that became a feature"; "The company moves at the speed of its slowest secret". Its leadership section says employees must "re-qualify for our jobs every year". Dates shown on the page: an August 2020 leadership email, the March 2025 AI email and a May 2026 post (read 2026-12-23; [Are you ready?](https://www.shopify.com/careers/candidate-guide/are-you-ready)).
- A search excerpt shows other candidate-guide headings, "Accept our mission", "Thrive on change" and "Chase excellence", on a page about why Shopify might be hard; that page was not opened (search result read 2026-12-23).
- The memo, dated March 2025, as reproduced on Shopify's AI usage page: "Reflexive AI usage is now a baseline expectation at Shopify."; "Using AI effectively is now a fundamental expectation of everyone at Shopify."; "AI must be part of your GSD Prototype phase."; "We will add AI usage questions to our performance and peer review questionnaire."; "Learning is self directed, but share what you learned."; teams must show why AI cannot do the work before asking for more headcount and resources (read 2026-12-23; [Shopify, AI usage](https://www.shopify.com/careers/candidate-guide/ai-usage)). The memo was made public in April 2025 (as of 2025-04-08; [Fortune](https://fortune.com/2025/04/08/shopify-ceo-ai-automation-no-new-hires-tech-jobs/), [Tom's Hardware](https://www.tomshardware.com/tech-industry/artificial-intelligence/shopify-ceo-teams-must-prove-ai-cant-do-a-task-before-asking-for-new-hires-resources)).
- The posting: "You build with AI", with hands-on experience "using, building, and shipping with AI tools"; "Use AI by default in your everyday work." (read 2026-12-23; posting).

### Inferences
- In the Life Story, tie each career move to a problem you chose to solve and what it taught you. Have one concrete AI-at-work example ready (Shopify will ask, since it reviews its own staff on it).

### Gaps
- No rubric for the Life Story beyond the 2022 five traits.

## 7. Rules on AI tool use during interviews

### Takeaway
Shopify's AI page gives no rules for candidates at any stage. For engineering coding rounds, secondary sources say candidates use their own editor and AI tools. Nothing confirms that for this role, so ask.

### Cited Findings
- The AI usage page says nothing about AI in applications, the Life Story, assessments, craft interviews or pair programming; the memo on it is addressed to employees (read 2026-12-23; [AI usage](https://www.shopify.com/careers/candidate-guide/ai-usage)). The posting says nothing on AI in interviews (read 2026-12-23; posting).
- Engineering interviews: Shopify does not ban AI tools in its remote interviews (summary of a Pragmatic Engineer podcast with Shopify's head of engineering); pair programming uses your own editor and AI tools (algo.monster); Shopify has two AI coding interviews (Hello Interview, 2026); the head of engineering is quoted as saying candidates without an AI coding assistant usually lose to those with one (search summaries read 2026-12-23; [Pragmatic Engineer](https://newsletter.pragmaticengineer.com/p/how-ai-is-changing-software-engineering), [algo.monster](https://algo.monster/ai-coding-interview/shopify), [Hello Interview](https://www.hellointerview.com/blog/shopify-ai-enabled-coding)).
- The 2022 engineering article allowed online references during pair programming (older source, 2022; [Shopify Engineering](https://shopify.engineering/nail-your-technical-shopify-interview)).

### Inferences
- Ask the recruiter before the craft assessment: "May I use AI tools, and which ones?" If allowed, show how you check the AI's output, which is what the engineering reports say Shopify looks for.

### Gaps
- No rule for non-engineering craft rounds.

## 8. Company facts, news 2025 to 2026, and the team

### Takeaway
Shopify is growing about 30% a year, is betting on agentic commerce, and restructured its partnerships division in January 2026, the division this role sits in.

### Cited Findings
- Q3 2026 (quarter ended 2026-09-30): revenue $3,742 million, up 32%; GMV $119,145 million, up 29%; merchant solutions $2,906 million, up 35%; subscription solutions $836 million, up 20%; free cash flow $816 million, a 22% margin; Q4 2026 revenue growth guided at a low-thirties percentage rate; Shopify is used in "175+ countries" (as of 2026-11-03; [Shopify Q3 2026 release, SEC exhibit](https://www.sec.gov/Archives/edgar/data/0001594805/000159480526000067/exhibit991pressreleaseq320.htm)).
- Black Friday Cyber Monday 2026: merchants sold $18.1 billion, up 24% (as of 2026-12-01); Shopify Labs released Shell, an app for building custom software for each business (as of 2026-12-21) ([Shopify news](https://www.shopify.com/news)).
- Agentic commerce: Agentic Storefronts selling in ChatGPT, Copilot and Perplexity, the Catalog API, Checkout MCP and the Dev Dash (Winter '26); the Universal Commerce Protocol adds /buy and /ask, selling in Google AI Mode and the Gemini app, a Shop skill for ChatGPT and Claude, and WebMCP (Fall '26) ([Winter '26](https://www.shopify.com/editions/winter2026), [Fall '26](https://www.shopify.com/editions/fall2026)).
- Partnerships restructuring: Shopify cut jobs in its partnerships division and did not give BetaKit a number; the restructuring supports a stronger focus on agentic commerce; Shopify cited deals with OpenAI and Microsoft and an agentic commerce protocol co-developed with Google (as of 2026-01-22; [BetaKit](https://betakit.com/shopify-makes-more-job-cuts-this-time-targeting-partnerships-division/)). Report 024 cites The Logic for at least 53 cuts, an estimated close to 100 of a little over 300 (via report 024; [The Logic](https://thelogic.co/news/shopify-partnerships-division-layoffs-future/), not re-read).
- Pay model: "Mastery-matched compensation", with promotion through a Mastery review raising total rewards, and Flex Comp to set the mix of cash and equity (read 2026-12-23; posting).

### Inferences
- A team that was cut and then reopened a seat has a specific gap to fill. Ask what changed.

### Gaps
- Team size after the restructuring: not found.

## 9. Five questions to ask

### Takeaway
Ask about the partner portfolio, how activation is measured, overlap with Shopify's own cross-border and tax products, the restructuring, and the level.

### Cited Findings
- Facts behind them: sections 4, 5 and 8.

### Inferences
1. "Which partners would I own first: Merchant of Record providers, duties and landed-cost providers, or tax calculation and filing providers? How many in a dedicated portfolio?"
2. "What does the established timeline to adoption and activation look like, and what number tells you a partner launch went well?"
3. "Now that Managed Markets shows duty-inclusive prices and Shopify Tax remits US sales tax for new merchants, where do third-party cross-border and tax partners add the most?"
4. "How did the January 2026 changes in Partnerships reshape this team's scope?"
5. "What Mastery level is this seat, and what does the craft assessment look like for a partner architect?"

### Gaps
- None.

## 10. Site topics to study, and topics the site lacks

### Takeaway
Study the partner-role guide, project deep dives and integration design first, then SQL and online tests. The ecommerce and cross-border tax domain is not on the site.

### Cited Findings
- `rounds-similar` holds the site's partner architect text, including Shopify's printed steps (`site/data/interview/se-topics-2.js`, lines 868 to 904). The site's webhook text cites Shopify's own retry rules (`site/data/interview/design-topics-2.js`, line 165).
- A search of `site/data/` on 2026-12-23 found no mention of Global-e, fiscalization or sales tax nexus; "merchant of record" appears once, in an Affirm product note.

### Inferences
More important, in this order:
1. `rounds-similar` (Architect, partner, account manager, implementation, integration, delivery and enablement interviews): the loop.
2. `project` (Walk me through your project): craft deep dives on past projects, and the Life Story's spine.
3. `design-connect` (Connect two systems): partner integrations on Shopify's APIs.
4. `api` (APIs: pages, limits, retries and webhooks): Shopify webhooks and rate limits.
5. `sql` (SQL): "exploring a dataset using SQL".
6. `tests` (Online tests): the online assessment; one 2025 report likened an initial assessment to an IQ test.
7. `design-defend` (Pushback, changes and proof): the design critique.
8. `why` (Why this job, and why them?): the Life Story and the "Are you ready?" opt-out.
9. `stories` (Stories: mistakes, conflict, bad news): decisions and lessons.
10. `ai-tools` (AI tools, in the interview and at work): "You build with AI".
11. `vague` (Break down a vague problem): "solving a problem with an interviewer".

Less important:
- `pm-people` and `plan` (a partner timeline and status), `explain`, `payments` (payment flows behind checkout), `agents` (agentic commerce), `signin` (app OAuth), `design-access` (security reviews), `design-how`, `onboarding`, `code-read` (Liquid or JavaScript is a nice-to-have), `recruiter`, `questions`, `offer` (Mastery level and Flex Comp), `freight` (HS codes and Incoterms, written for freight).

Not on the study list: networking, Linux and data center topics, outside the posting, no reports either way. `code-puzzle`: no reports either way for this role, and the posting does not ask for algorithm skills; engineering reports describe practical problems, not drills.

Not on the site yet: ecommerce and Shopify platform basics (Admin GraphQL API, apps and app extensions, checkout extensibility, Shopify Functions, webhooks, Markets); cross-border commerce (Merchant of Record, duties and landed cost, DDP versus DDU, Managed Markets with Global-e); sales tax and VAT basics (nexus, calculation, filing and remittance, fiscalization); agentic commerce (Universal Commerce Protocol, Catalog API, Checkout MCP, Agentic Storefronts); the Shopify partner program.

### Gaps
- None beyond the missing topics.

## 11. Risks for this candidate

### Takeaway
The domain gap is the main risk, and the form already asked about it. Level, travel, the unknown online assessment and the NDA are the rest. No clearance or citizenship wording appears.

### Cited Findings
- Missing: ecommerce and platform fundamentals, Shopify, cross-border and tax (report 024, section B).
- The required form question on "the most complex Cross Border or Tax project you've supported" is "the most likely point of rejection" (report 024, section G).
- Level: no years or level stated; the scope reads mid to senior (report 024, section C).
- Travel up to 20%, possibly international (JD file).
- Online assessment format unknown; one 2025 report likened an initial assessment to an IQ test [candidate reports only] (section 1).
- The candidate NDA (tracker row 24).
- Restructuring in the same division (section 8).
- Pay not posted (posting).
- Clearance or citizenship: none in the posting (JD file).

### Inferences
- Spend study time on the domain first: one page on how an international order flows through Shopify with a Merchant of Record, and one on US sales tax and VAT basics.

### Gaps
- None.

## Coverage

- **Candidate reports counted (4):** Glassdoor 4 engineering or unnamed-role accounts seen through search summaries (a 2025 London review with an IQ-like initial assessment; a Life Story "vibe" review; a practical pair programming review; a standard coding interview review); the summary calls the general pattern 2025 to 2026, but only the London review's year is visible. Review pages seen in results include [RVW86601410](https://www.glassdoor.co.in/Interview/Shopify-Interview-E675933-RVW86601410.htm) and [RVW74282812](https://www.glassdoor.com.au/Interview/Shopify-Interview-E675933-RVW74282812.htm); which detail belongs to which review is not known. **None for the Partner Solutions Architect title.** Blind 0, Reddit 0, LeetCode Discuss 0, Indeed 0: not searched on their own, and the general searches returned none of them. 1point3acres 0: not searched, because this session's web search budget ran out. **From 2025 or 2026: at least 1.**
- **Employer pages (8):** the posting, Are you ready?, AI usage, the 2022 engineering article (older), Winter '26 Edition, Fall '26 Edition, Shopify news, the Q3 2026 SEC exhibit. **News (4):** BetaKit, Fortune, Tom's Hardware, The Logic (via report 024). **Prep and secondary sites (4):** Exponent, Pragmatic Engineer, algo.monster, Hello Interview.
- **Where intel is sparse:** everything about this title's loop; the online and craft assessments; follow-up depth. Next searches when budget allows: "Shopify 面经 solutions architect", "Shopify partner solutions architect interview", "Shopify craft assessment", Blind "Shopify Life Story". Because of the NDA, do not add the owner's own interview content to this repository.
- **Disagreement with the study site:** (1) The site's AI-rounds table says Shopify runs "coding rounds in your own editor with your own AI tools" (`site/data/guide/ai-rounds.js`). That rests on secondary sources and covers engineering roles only; Shopify's own AI page sets no candidate rules, and nothing confirms it for this role. (2) `site/data/interview/se-topics-2.js`, line 1170, says the online assessment is not described; that is right, and a 2025 report adds that an initial assessment resembled an IQ test (engineering context). (3) Report 024 says "The Logic and BetaKit reported" at least 53 cuts; BetaKit itself says Shopify gave no number, so the figure is The Logic's alone.
- **Missing site topics:** ecommerce and Shopify platform basics, cross-border commerce, sales tax and VAT, agentic commerce, the partner program.
- **Skip check (owner rule of 2026-12-23):** no topic is tagged Can skip; there is no evidence about which topics this loop leaves out.

## Review pass (2026-12-23)

Fetch rule (coordinator, 2026-12-23): Glassdoor, Blind, Indeed, LinkedIn and Reddit may not be read directly. The 2021 Blind Life Story post counts as not re-read: blocked. The Glassdoor findings come from search summaries; the shared web search budget ran out before they could be searched again, so the review could not re-check them. 1point3acres showed a human check in the first round, so it was not tried again.

- The posting is still open (read 2026-12-23): "Remote - Americas", an "Apply now" button, no pay and no dates; travel up to 20%, possibly international; three stages (Life Story; an online assessment, then a craft assessment; craft interviews). The embedded form includes a required applicant privacy notice checkbox and the required NDA checkbox ([posting](https://www.shopify.com/careers/partner-solutions-architect_f02c8627-ec22-4151-bc8c-6edb6b886539)).
- The NDA, read 2026-12-23 ([Shopify Candidates Non-Disclosure Agreement](https://www.shopify.com/careers/nda)): it covers information Shopify shares in connection with the application (research, products, customers, unreleased software, plans, finances) and the existence of the ongoing discussions. Information already public, already held, received from a third party without a duty of confidence, or developed independently is excluded. The candidate may use it only for the application, may share it only with people who need to know under equal terms, may not record or copy it except as needed for the application, must return or destroy it on request, and must report a breach; Shopify may seek an injunction. It notes that securities laws bar trading on material non-public information. Ontario law governs. It is accepted through the form's checkbox at application time; no separate signing step is described.
- Other Shopify pages re-read on 2026-12-23: the candidate guide (read the culture pages before booking the Life Story; it is fine to opt out; the March 2025 memo with "Reflexive AI usage is now a baseline expectation at Shopify."), the Q3 2026 results exhibit (revenue $3,742 million, up 32%; GMV $119,145 million, up 29%; free cash flow $816 million, a 22% margin), the Winter '26 Edition (duties and taxes recalculate on edited unfulfilled orders; DDP and DDU labels in the US and Canada), the Fall '26 Edition (prices with guaranteed duties and taxes in Managed Markets; Shopify Tax remits US sales tax for new merchants; apps can no longer create script tags; partners earn for four years), the news page ($18.1 billion over Black Friday Cyber Monday 2026, up 24%), and the 2022 engineering article (a one-hour Life Story with a recruiter). The careers FAQ address now redirects to the careers home page.
- BetaKit, 2026-01-22, read directly: it was unclear how many people lost their jobs, and Shopify did not answer requests for a number; the division was restructured toward agentic commerce; Shopify paid partners more than $1 billion in 2025.


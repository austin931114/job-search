// First calls and final steps, part 3c: pay (the expectations question, Virginia's pay rules, market pay) and
// Mandarin (Taiwanese and Chinese firms in the US, the language check, technical terms). Practice phrases in Mandarin
// were composed for practice, not taken from a source. Every company and number in a sample answer is made up.
(function () {
  var G = window.INTERVIEW.hire;
  G.topics = G.topics.concat([
    // ------------------------------------------------------------ pay
    {
      id: "expect",
      group: "pay",
      imp: "more",
      title: "\"What are you expecting?\"",
      why: "Almost every recruiter screen asks it, often in the first ten minutes. A number far above the budget can end the process: in Resume Genius's 2026 poll, 82% of hiring managers had stopped replying to a candidate whose pay expectations were above it. [[rgtrends]]",
      terms: ["pay-transparency", "on-target-earnings", "sales-quota"],
      what: "The recruiter is asking what pay you want. Indeed's 2026 guide gives the usual advice: research the market first, ask for the employer's range, and if you must give a number, give a narrow range with your target near its lower end. [[indeed_salary]] In Virginia, the range printed in the posting now gives you the anchor. [[va_payrange]]",
      table: {
        head: ["Situation", "What to say"],
        rows: [
          ["The posting shows a range", "\"I saw the range of A to B. From what I know so far, I'd expect to land in the middle to upper part of it.\""],
          ["No range is posted", "\"Could you share the range budgeted for this role?\""],
          ["They insist on your number", "\"Based on the market for this kind of role in Northern Virginia, I'm looking at X to Y in base, depending on the level and the rest of the package.\""],
          ["\"What are you making now?\" for a Virginia job", "\"I'd rather keep the focus on this role. Let's work from the range for this position.\""],
          ["A contract role", "Answer with an hourly rate, and say whether it is W2 or corp-to-corp"]
        ]
      },
      more: [
        "**The bottom of your range is what they hear.** Give a range only if you would accept its bottom.",
        "**Never naming a number first is the classic advice.** It comes from a well-known 2012 essay. [[kalzumeus]] In 2026, with a range in most postings, the practical move is to anchor on the employer's own range instead.",
        "**You can decline, but most people answer when asked.** In a 2020 pilot survey of US workers, 25% said they would volunteer their past pay even if not asked, 58% would give it only if asked, and 17% would never give it. The authors warn that staying silent can be read as hiding a low number, so if you decline, offer your target range instead. [[agan]] In Virginia the question itself is barred: \"Virginia's pay rules: posted ranges and no salary history\" has the law.",
        "**Pin down the level.** A wide range covers several levels, so ask which level the role is and where people at that level usually start. \"Market pay for your job families\" shows how wide the ranges run.",
        "**County jobs start low in the range.** At Fairfax County, new hires normally start at the minimum. Somebody well above the required and preferred qualifications, or in a job that is hard to fill, can be offered up to the midpoint. More than that needs extra approvals. [[fairfax_faq]]",
        "**Contract roles are priced by the hour.** \"The hourly rate, and turning it into a salary\" shows how to compare a rate with a salary.",
        "**Base plus variable pay.** Many solutions engineer jobs pay a base and a variable part. Together they are called on-target earnings (OTE), and you get the full amount only if the target is met. The usual splits are 70/30, 75/25 and 80/20. [[psc_pay]] Fivetran prints 80/20. [[fivetran]] So ask: \"What range have you set, and how is it split between base and variable?\" Forward deployed jobs are often paid like engineering jobs, with a base and company stock.",
        "**With a variable part, ask four things.** The split, what the variable part is tied to, how many people reached the target last year, and what happens in the first months. Ask also if the target is your own or shared by the team. [[kore1]] If most people reached it, the total is real. If only a few did, count only the base. If they need a number first, name a base range, not a total.",
        "**Numbers for sales and solutions engineers in the US.** The official count for May 2025: half earn more than $124,900. [[kore1]] A pay site in June 2026: half earn more than $145,000 base, and $203,000 if the target is met. About 60% meet it. [[quota]] Backblaze printed $99,000 to $108,000 base, plus variable pay and stock. [[backblaze]] A senior forward deployed job at Cresta printed $185,000 to $235,000 base. [[cresta_job]]"
      ],
      breaks: [
        "A number with no research behind it.",
        "Your old salary, offered without being asked.",
        "\"Whatever is fair\", which leaves the anchor to them.",
        "A range whose bottom you would not accept.",
        "\"I'm flexible on pay\" with no range, and then a no weeks later because the numbers were far apart.",
        "Comparing one job's base with another job's total.",
        "Naming a number before you know how much of the pay is variable."
      ],
      checks: [
        "Before every screen, write down the posted range and the number you will say.",
        "Look up the market band for the job family.",
        "Decide your lowest acceptable base before the call.",
        "Write down your lowest base, and keep it apart from the total."
      ],
      next: [
        { q: "\"That's above our range.\"", a: "\"Thanks for telling me. What is the range? If the base is fixed, I'd like to understand the bonus and the rest of the package before we rule it out.\"" },
        { q: "\"Can you give me a single number?\"", a: "One number from inside the range, near the middle or the upper part, with a reason: the level, or a skill the posting names." },
        { q: "\"Would you take less for a great team?\"", a: "\"The range we talked about works for me. Let's first see if it's the right job for both of us.\"" }
      ],
      q: "\"Before we go further, what are your salary expectations?\"",
      a: "Thanks for asking early, it saves us both time. I saw the posted range of [the posted range], and from what I know about the role so far, I'd expect to land in the [middle or upper part] of it, given my experience with [the skill the posting names first]. Could you tell me how the level is set for this role, and where people at that level usually start? Base pay matters most to me, but I'm also interested in the bonus, the 401(k) match and the benefits, so I'm open to talking about the full package once we both know the fit is right. Is that range still current for this opening?",
      short: "Thanks for asking early: it saves us both time. I saw the posted range of [the posted range], and given my experience with [the skill the posting names first], I'd expect to land in the [middle or upper part] of it. How is the level set for this role, and where do people at that level usually start? I'm also interested in the bonus, the 401(k) match and the benefits.",
      points: ["**Anchor on their range.** The posted range, and where in it you expect to land.", "**A reason.** Tie your place in the range to a skill the posting names.", "**Pin down the level.** How the level is set, and where people at that level start.", "**The whole package.** Base first, then the bonus, the 401(k) match and the benefits.", "**Still current?** Ask whether the posted range still holds for this opening."],
      basis: "frame",
      own: "If no range is posted, ask for it first. Your own numbers are kept outside this public site.",
      s: "rgtrends indeed_salary va_payrange kalzumeus agan fairfax_faq"
    },
    {
      id: "paylaw",
      group: "pay",
      imp: "more",
      title: "Virginia's pay rules: posted ranges and no salary history",
      why: "The pay talk for a Virginia job can now start from the posted range, not from your old salary. If a posting shows no range, you may ask for it, and asking is protected.",
      terms: ["pay-transparency", "salary-history-ban"],
      what: "Since July 1, 2026, Virginia Code section 40.1-28.7:12 requires employers to put the pay, or a good-faith pay range, in every public and internal posting, including promotions and transfers. It bars them from asking about or relying on your pay history, and from retaliating if you decline to share it or ask for the range. [[va_payrange]] The law came from SB 215 and HB 636, signed by Governor Spanberger on April 22, 2026. [[va_law ebg]]",
      table: {
        head: ["The rule", "What it means for you"],
        rows: [
          ["A pay range in every posting", "A Virginia posting should show a range. If it doesn't, you may ask, and asking is protected"],
          ["No pay history questions", "\"What are you making now?\" is a question a private Virginia employer may not ask"],
          ["Pay history you volunteer", "They may use it only to offer more than their first offer"],
          ["Penalties", "The Attorney General can seek up to $1,000 for a first violation and up to $5,000 for each later one, and you can sue within one year"],
          ["A posting without a range", "The employer gets 15 business days after written notice to fix it before an applicant can sue. The law does not clearly say whether this also stops the Attorney General"]
        ]
      },
      more: [
        "**Who it covers.** The law sets no size limit. [[va_payrange]] The state labor department says it covers postings for jobs whose workers customarily and regularly work in Virginia, which can include remote jobs, but not jobs with only occasional work here, and that a recruiter's or job site's posting for an employer must show the range too. [[doli_pay]] The labor laws do not apply to state or local government employers unless a rule extends them, and this section has no such rule, so public employers such as Fairfax County or a state university are most likely not covered. [[va_public]] The law does not name staffing agencies, but an agency that would hire you onto its own W2 payroll is your employer. This is general information, not legal advice.",
        "**Remote jobs from other states.** Many remote US postings show a range because of laws in Colorado, California, Washington, New York, Illinois, Maryland, DC and other places. The reach differs: some laws cover any job that could be filled in the state, and New York also covers jobs outside the state that report to a New York office. [[ny_194b ny_dol cooley]]",
        "**Nearby rules.** Maryland covers jobs done at least partly in Maryland, including remote workers there. DC's rule, in force since June 30, 2024, covers DC jobs wherever the employer is based, and bans wage history questions. [[md_faq dc_oag]]",
        "**No county rule.** No Fairfax or Loudoun County rule on pay ranges or salary history for private employers was found; the state law now does that job.",
        "**The posting is a fixable mistake, not bad faith.** Because the employer gets 15 business days to fix a posting, the useful move when a range is missing is simply to ask for it."
      ],
      breaks: [
        "Arguing the law on a first call. A calm turn to the range works better.",
        "Volunteering a past salary that sits below the range."
      ],
      checks: [
        "Note whether each Virginia posting shows a range, and ask for it if not.",
        "Practice the one-line answer to \"What are you making now?\"."
      ],
      next: [
        { q: "A recruiter for a Virginia job asks your current salary.", a: "\"I'd rather keep the focus on this role. The posted range works for me.\" If they press, and the employer is a private company: \"Virginia's law doesn't let employers ask that now, so let's work from the range.\" A county or state employer is most likely outside that law, so there, just turn to the range." },
        { q: "A remote job from an employer in a state with no ban asks your pay history.", a: "The question may be legal there. You may still decline politely: \"I'd rather focus on the range for this role.\"" }
      ],
      q: "\"What are you making in your current or last role?\" (a Virginia job)",
      a: "I'd rather keep the focus on this role and what it's worth. I saw the posted range of [the posted range], and it works for me. Based on my experience with [the skills the posting lists first], I'd expect to land in the [middle or upper half] of it. If it helps, I can tell you what matters most to me in the package: the base first, then the bonus and the 401(k) match. Could you tell me how the level is set for this role, and where in the range a person with [your years] years of experience usually starts?",
      short: "I'd rather keep the focus on this role and what it's worth. I saw the posted range of [the posted range], and it works for me. With my experience in [the skills the posting lists first], I'd expect to land in the [middle or upper half] of it. Could you tell me how the level is set, and where someone with [your years] years of experience usually starts?",
      points: ["**Turn to this role.** You'd rather focus on this role and what it's worth.", "**No old number.** Don't volunteer a past salary, least of all one below the range.", "**Use the range.** The posted range works, and where in it you'd land.", "**Ask about the level.** How it is set, and where someone with your years starts."],
      basis: "frame",
      s: "va_payrange doli_pay va_public va_law ebg williamsmullen ny_dol cooley md_faq dc_oag"
    },
    {
      id: "market",
      group: "pay",
      imp: "less",
      title: "Market pay for your job families",
      why: "It matters mainly when no range is posted, or when a recruiter asks how you got your number. A national figure undersells a Northern Virginia job.",
      what: "The newest federal pay data are BLS figures for May 2025, released May 15, 2026. In the Washington metro area, median pay for these computer and business jobs runs about 10% to 43% above the US median. [[bls_dc bls_oews]] For a mid-level candidate the realistic zone is the metro 25th percentile to the median; the 75th percentile is a stretch. Many newer titles have no BLS code, so use the closest code as the floor and a printed range from a similar posting as the ceiling.",
      table: {
        head: ["Job family", "Closest BLS occupation", "DC metro, 25th percentile to median", "A printed range, December 2026"],
        rows: [
          ["Cloud and technical support", "User support; systems administrators", "$61,470 to $77,860; $98,650 to $125,430", "AWS Support Engineer II, Herndon: $95,600 to $160,000 [[amz_se2]]"],
          ["Data center technician", "No good code (office machine repairers: $43,680 to $53,420)", "Use postings instead", "Amazon data center technician, Louisa: $30.91 to $54.18 an hour [[amz_dct]]"],
          ["DevOps, IT and governance", "Systems administrators; systems analysts", "$98,650 to $125,430; $99,690 to $127,040", "None read"],
          ["Solutions, implementation, forward deployed", "Sales engineers", "$132,240 to $153,410", "Snowflake implementation engineer, remote: $119,000 to $156,400 [[snow]]"],
          ["Data analyst, data scientist, BI, analytics engineer", "Data scientists; management analysts", "$105,700 to $132,200; $101,400 to $126,830", "Capital One senior data analyst, McLean: $111,200 to $126,900 [[c1_sda]]"],
          ["Data engineer, AI engineer, software engineer", "Software developers", "$123,720 to $154,930", "Capital One Data Engineer 4, McLean: $197,300 to $225,100 [[c1_de4]]"],
          ["Business operations, controls, program manager", "Management analysts; project management specialists", "$101,400 to $126,830; $95,150 to $127,030", "Amazon Tech Infra Program Manager II: $127,100 to $171,900 [[amz_tpm]]"],
          ["Procurement and logistics", "Buyers and purchasing agents; logisticians", "$77,690 to $104,880; $81,410 to $104,330", "None read"],
          ["Industrial engineer, capacity planner", "Industrial engineers; operations research analysts", "$98,410 to $117,600; $85,450 to $127,600", "None read"]
        ]
      },
      more: [
        "**What the data leave out.** The data count base pay and commissions, but not stock bonuses or year-end bonuses, so total pay at big tech firms runs higher. [[bls_faq]]",
        "**The level drives pay more than the title word.** Capital One's associate project manager in McLean posts $81,700 to $93,300, below the metro 25th percentile for project managers, while Amazon's program manager II posts $127,100 to $171,900. [[c1_apm amz_tpm]]",
        "**One range for several cities, or one range per city.** Amazon lists Dallas, Herndon and Seattle at the same range for support engineers, while Capital One prices McLean about 10% above Richmond, Plano and Chicago for the same data engineer level. [[amz_se2 c1_de4]]",
        "**County government jobs.** Fairfax County's FY 2027 pay plan puts IT Technician II at $66,784 to $116,873 and Business Analyst II at $76,984 to $134,722. New hires normally start at the minimum. Somebody well above the qualifications, or in a job that is hard to fill, can be offered up to the midpoint ($91,828 and $105,853). More than that needs extra approvals. [[fairfax_plan fairfax_faq]]",
        "**Hourly to yearly.** An hourly rate times 2,080 hours is a full year with no unpaid time: $30.91 to $54.18 an hour is about $64,300 to $112,700 a year, before overtime or shift pay."
      ],
      breaks: [
        "Quoting a national median for a Northern Virginia job.",
        "Comparing a senior posting's range with a mid-level offer."
      ],
      checks: [
        "For each job family you apply to, note the metro band from the table.",
        "Save the printed ranges of two similar postings."
      ],
      next: [
        { q: "\"Where did you get that number?\"", a: "\"From the BLS figures for the Washington metro area, and the ranges posted for similar roles here.\" Name one posting." }
      ],
      q: "\"How did you arrive at your range?\"",
      a: "I looked at two things. First, the federal wage data for the Washington metro area: for [the closest occupation], the middle of the market runs from about [the 25th percentile] to [the median]. Second, the ranges that similar employers post here, such as [one employer and its range]. With about [years] years of experience in [the skills this role needs], I'd place myself around [your point in the band]. That's why I said [your range]. I also know the level matters more than the title, so if this role is set at a different level than I assumed, I'm glad to hear how you see it, and to adjust.",
      short: "I looked at two things. First, the federal wage data for the Washington metro area: the middle of the market for [the closest occupation] runs from about [the 25th percentile] to [the median]. Second, the ranges similar employers post here, such as [one employer and its range]. With [years] years in [the skills this role needs], I'd place myself around [your point in the band], and I'm glad to adjust if the level differs.",
      points: ["**Federal data.** BLS figures for the Washington metro area, for the closest occupation.", "**Local postings.** The printed ranges of similar roles here, naming one.", "**Your place.** Your years and skills; for mid-level, the metro 25th percentile to the median.", "**Level over title.** You'll adjust if the role's level differs from what you assumed."],
      basis: "frame",
      s: "bls_dc bls_faq amz_se2 c1_sda fairfax_plan"
    },
    // ------------------------------------------------------------ Mandarin and bilingual interviews
    {
      id: "firms",
      group: "mandarin",
      imp: "less",
      title: "Interviews at Taiwanese and Chinese firms in the US",
      why: "It matters only for Taiwanese and Chinese employers, where an interviewer may switch to Mandarin without warning and the job may bring late-evening calls with headquarters. Your own questions have to fill the gaps in what they publish.",
      what: "In the postings checked, large Taiwanese tech employers list Mandarin as \"a plus\" or \"preferred\", not as a requirement. [[tsmc_post foxconn_post]] Near Northern Virginia, the clearest \"Mandarin required\" listings seen were technician and project roles at small data center service firms in Ashburn that serve Chinese clients. Taiwanese server makers (Foxconn, Quanta, Wistron, Wiwynn) recruited at a fair in Los Angeles in October 2025, and the organizers planned more fairs in Texas, the Washington, DC area and New York. [[cna_fair]]",
      table: {
        head: ["What differs", "What to expect", "What to ask"],
        rows: [
          ["Language", "The interviewer may switch to Mandarin without warning", "\"Do team meetings run in Chinese or in English?\""],
          ["Headquarters", "Daily contact with Taiwan or China, and calls in the late evening, US time", "\"What time are meetings with headquarters, Eastern time?\""],
          ["Training", "TSMC may offer 6 to 12 months of training in Taiwan [[tsmc_post]]", "\"Is there a training period abroad, and how long is it?\""],
          ["Hours and hierarchy", "Candidates report long days and strict rules at some sites (seen only in search summaries)", "\"What are the usual hours, and is there on-call?\""],
          ["Personal questions", "No source shows these firms asking about age or marriage in US interviews, but be ready if someone does", "Steer back to the work, politely [[eeoc_marital]]"]
        ]
      },
      more: [
        "**How long it takes.** No company publishes its full US process. In candidates' own reports, seen only in search summaries, there is a recruiter screen, a hiring manager round, then technical or panel rounds, taking about two weeks at TSMC and Lenovo (sometimes two or three months) and 4 to 12 weeks at TikTok.",
        "**Prepare your introduction and one project story in Mandarin.** Anonymous candidate reviews, seen only in search summaries, describe TikTok and Foxconn interviews, and TSMC interviews in Taiwan, that switched to Mandarin without warning.",
        "**US law still applies.** At a December 2025 tax and insurance seminar in Southern California, a speaker warned that US staff often accuse Taiwanese firms of race discrimination over Chinese in meetings, documents in Chinese and a preference for Chinese-speaking contractors, and that strict, military-style rules draw claims of mental abuse. [[wj_suits]] A 2024 class action against TSMC alleges a preference for East Asian, mainly Taiwanese and Chinese, workers and for Taiwanese and Chinese citizens; these are allegations. TSMC answered the complaint in January 2025, a hearing on class certification was set for April 2027, and no ruling on the merits was found by December 2026. [[howington]] About a separate gender discrimination class action filed in April 2026 in federal court in Washington State, a TSMC Arizona spokesperson said in December 2026 that the company hires and promotes without regard to gender, religion, race, nationality or political affiliation. [[focus_tsmc]]",
        "**Export and data rules.** Under the Justice Department's Data Security Program, anyone in the United States counts as a US person, and so does a Chinese firm's US unit, so taking a job there does not by itself make you a \"covered person\"; only a designation by the Attorney General could. [[cfr202 doj_dsp]] Export rules are different: a foreign national other than a green card holder or a protected individual (such as a refugee or asylee) may need an export license before seeing some technology, which is why chip and AI employers ask about status. [[bis_deemed]] This is general information, not legal advice. At TikTok, ask which entity a role sits in: the majority-American USDS joint venture (US data, the recommendation algorithm, trust and safety) or a TikTok global US entity (ads, e-commerce, marketing). [[tiktok_jv]]",
        "**Ask about stability in a final round.** New US limits on Chinese drones, connected cars and AI chips shape these firms' business, so it is fair to ask how the team's work depends on them."
      ],
      breaks: [
        "Freezing when the call switches to Mandarin.",
        "Only mainland words with a Taiwan team, or the reverse.",
        "Not asking about hours and calls with headquarters until after the offer."
      ],
      checks: [
        "Practice your introduction and one project story in Mandarin, out loud.",
        "Prepare the three questions on meeting language, time zones and training trips."
      ],
      next: [
        { q: "The interviewer asks your age and whether you're married.", a: "Kindly, in Mandarin: 不好意思，這個問題我想先保留。我們可以先聊跟工作有關的部分嗎？ (Bù hǎoyìsi, zhège wèntí wǒ xiǎng xiān bǎoliú. Wǒmen kěyǐ xiān liáo gēn gōngzuò yǒuguān de bùfèn ma?: Sorry, I'd rather not answer that one. Could we talk about the work first?) Then offer a project story." }
      ],
      q: "The hiring manager at a Taiwanese firm asks: \"Do you have any questions for us?\"",
      a: "Yes, a few. First, what language do team meetings usually run in, and how much of the work is with the team in Taiwan? Second, what time do meetings with headquarters usually happen, Eastern time, and is there an on-call rotation? Third, is there a training period in Taiwan, and if so, how long is it, and is it for everyone in this role? And last, what would make someone in this role successful in the first six months, from your point of view? I'm asking because I'd like to work closely with headquarters, and I want to be sure I can plan for the hours and the travel.",
      short: "Yes, a few: what language do team meetings usually run in, and how much of the work is with the team in Taiwan? What time are meetings with headquarters, Eastern time, and is there on-call? Is there a training period in Taiwan, and how long is it? And what would make someone successful in this role in the first six months?",
      points: ["**Meeting language.** Chinese or English, and how much of the work is with Taiwan.", "**Headquarters hours.** When calls with headquarters happen, Eastern time, and any on-call.", "**Training abroad.** Whether there is a training period in Taiwan, and how long.", "**Success.** What makes someone successful in the first six months."],
      basis: "sample",
      s: "tsmc_post foxconn_post cna_fair wj_suits howington bis_deemed doj_dsp tiktok_jv"
    },
    {
      id: "langcheck",
      group: "mandarin",
      imp: "less",
      title: "The Mandarin check, and bilingual roles",
      why: "It matters only for bilingual roles, or teams that work with headquarters in Taiwan or China. The risk is claiming a level that you can't show in a few minutes of talk.",
      what: "Most language checks are informal: the recruiter or the hiring manager switches to Mandarin, or asks you to talk in Chinese for a few minutes. Some employers buy short tests: test vendors sell AI-scored speaking tests (described here only from the vendors' own material), and official ACTFL ratings come only from ACTFL's own tests, given by Language Testing International. [[actfl]] EEOC guidance allows a requirement to speak another language only when the job needs it. [[eeoc_no]]",
      table: {
        head: ["The posting says", "Roughly means", "What they will check"],
        rows: [
          ["Mandarin a plus, or preferred", "Useful with headquarters or clients", "A few minutes of conversation, if anything"],
          ["Professional working proficiency", "About ILR 3: most work topics, formal and informal", "Talking about your work in Mandarin"],
          ["Fluent, or native", "Works with headquarters without friction", "Your work, in Mandarin, at a natural pace; sometimes reading or writing"],
          ["A bilingual support or client role", "You serve customers who speak Mandarin", "A short role play with a customer"]
        ]
      },
      more: [
        "**LinkedIn's level words** echo the US government's ILR scale. Limited working matches ILR 2. Professional working, full professional, and native or bilingual are usually read as ILR 3, 4 and 5, which the ILR itself calls General Professional, Advanced Professional and Functionally Native. [[ilr li_levels]]",
        "**The weak spots depend on the team.** Spoken Mandarin is rarely the problem. A role that faces mainland teams needs Simplified characters, mainland technical words, and formal written business Chinese. A role that faces Taiwan mainly needs Traditional characters and Taiwan terms.",
        "**Bilingual work and pay.** Employers may assign bilingual staff to customers who speak that language, and federal law does not require extra pay for it, as long as the extra work is not unpaid hours. [[eeoc_no]] Ask in the screen whether the role pays a bilingual differential.",
        "**Use the labels recruiters use.** LinkedIn's five levels are Elementary, Limited working, Professional working, Full professional, and Native or bilingual. [[li_levels]] Put Mandarin at your true level, with a line on where you used it at work.",
        "**Mixing in English is normal.** If you don't know a technical word in Mandarin, say the English term inside the Mandarin sentence, such as API, pipeline or RAG. \"Mandarin terms for your field\" lists the words that change between Taiwan and the mainland."
      ],
      breaks: [
        "Claiming a written level you can't show in a short test.",
        "Struggling through a hard technical point in Mandarin when you could ask to give that part in English."
      ],
      checks: [
        "Say your introduction in Mandarin twice: with Taiwan words, then with mainland words.",
        "Read a short technical text in Simplified characters aloud, such as a product page."
      ],
      next: [
        { q: "\"Can we switch to Mandarin for a few minutes?\"", a: "\"當然可以。\" (Dāngrán kěyǐ: of course.) Then give your introduction and one project, at a natural pace." },
        { q: "You'd rather answer the technical part in English.", a: "技術的部分我可以用英文回答嗎？有些專有名詞我比較習慣用英文。 (Jìshù de bùfèn wǒ kěyǐ yòng Yīngwén huídá ma? Yǒuxiē zhuānyǒu míngcí wǒ bǐjiào xíguàn yòng Yīngwén. May I answer the technical part in English? I'm more used to some terms in English.)" }
      ],
      q: "\"Our team works with headquarters in Taiwan. How would you rate your Mandarin, and how have you used it at work?\"",
      a: "[Your true level, for example: Mandarin is my native language / I speak Mandarin at a professional working level], so speaking and listening are [at that level]. I read and write [Traditional characters fluently], and I read [Simplified characters well, though I write them more slowly]. At work, I've used it [where you really used it: with a client, a vendor, a team in Asia], for example when I [one true example]. I'm used to switching between the two languages, so in a meeting I can explain a technical point in Mandarin and then write the follow-up in English for the US team. If it helps, we can switch to Mandarin now for a few minutes, and you can judge for yourself.",
      short: "I speak Mandarin at [your true level, such as a native or professional working level]. I read and write [Traditional characters fluently], and I read [Simplified well, though I write it more slowly]. At work I've used it [with a client, a vendor or a team in Asia], for example when I [one true example]. If it helps, we can switch to Mandarin now for a few minutes.",
      points: ["**True level.** Your real level, in the words recruiters use.", "**Reading and writing.** Which script you read and write well: Traditional, Simplified or both.", "**Used at work.** One true example with a client, a vendor or a team.", "**Both languages.** You can explain in Mandarin and write the follow-up in English.", "**Offer a check.** Invite them to switch to Mandarin for a few minutes."],
      basis: "frame",
      s: "actfl ilr eeoc_no"
    },
    {
      id: "mterms",
      group: "mandarin",
      imp: "less",
      title: "Mandarin terms for your field",
      why: "It matters only for interviews in Mandarin. A few words, such as the word for a document, can make a mainland team hear the wrong thing.",
      what: "Most core software, data and AI words differ between Taiwan and the mainland, and so do some everyday work words that matter in an interview, such as project, support, quality and user. [[cg_it]] Many supply chain and data center words are the same word in both places, in a different script. The Note column marks the mainland words that Taiwan does not use. With a mainland team, Taiwan words are understood, but switching the top pairs sounds natural and avoids small confusions.",
      table: {
        head: ["English", "Taiwan (Traditional)", "Mainland (Simplified)", "Note"],
        rows: [
          ["data; database", "資料 zīliào; 資料庫 zīliàokù", "数据 shùjù; 数据库 shùjùkù", "Comes up in almost every answer. 數據 is said in Taiwan too, as in 大數據 (big data); 数据库 is mainland only"],
          ["program; code", "程式 chéngshì; 程式碼 chéngshìmǎ", "程序 chéngxù; 代码 dàimǎ", "Mainland only. In Taiwan 程序 means a procedure, and 代碼 a code number"],
          ["software; hardware", "軟體 ruǎntǐ; 硬體 yìngtǐ", "软件 ruǎnjiàn; 硬件 yìngjiàn", "Mainland only"],
          ["algorithm", "演算法 yǎnsuànfǎ", "算法 suànfǎ", "Mostly mainland"],
          ["server", "伺服器 sìfúqì", "服务器 fúwùqì", "Mainland only"],
          ["network", "網路 wǎnglù", "网络 wǎngluò", "Mainland only, in the computer sense"],
          ["cloud computing", "雲端運算 yúnduān yùnsuàn", "云计算 yún jìsuàn", "Mainland only"],
          ["data warehouse", "資料倉儲 zīliào cāngchǔ", "数据仓库 shùjù cāngkù", "Mainland only"],
          ["API", "應用程式介面 yìngyòng chéngshì jièmiàn", "应用程序接口 yìngyòng chéngxù jiēkǒu", "Usually just said as API. Taiwan's formal term is 應用程式設計介面"],
          ["debugging; log file", "除錯 chúcuò; 記錄檔 jìlùdǎng or 日誌檔 rìzhìdǎng", "调试 tiáoshì; 日志文件 rìzhì wénjiàn", "Support and DevOps answers. A log is 日誌 or 日志 in both places"],
          ["artificial intelligence", "人工智慧 réngōng zhìhuì", "人工智能 réngōng zhìnéng", "Mainland only (Hong Kong says it too)"],
          ["large language model", "大型語言模型 dàxíng yǔyán móxíng", "大语言模型 dà yǔyán móxíng, or 大模型 dà móxíng", "Common usage, not yet in the mainland's term database"],
          ["AI agent", "AI 代理 AI dàilǐ, AI 代理人 or 代理程式 dàilǐ chéngshì (formal: 智慧型代理)", "智能体 zhìnéngtǐ", "Mainland only. Still settling in Taiwan"],
          ["chip", "晶片 jīngpiàn", "芯片 xīnpiàn", "Mainland only. Chip and server makers"],
          ["technical support", "技術支援 jìshù zhīyuán", "技术支持 jìshù zhīchí", "Mainland only. In Taiwan 支持 means backing someone"],
          ["project", "專案 zhuān'àn", "项目 xiàngmù", "Mainland only in this sense: 項目 means an item in Taiwan"],
          ["quality; quality control", "品質 pǐnzhí; 品管 pǐnguǎn", "质量 zhìliàng; 质量控制 zhìliàng kòngzhì", "Mainland only: 質量 means mass in Taiwan"],
          ["information; user", "資訊 zīxùn; 使用者 shǐyòngzhě or 用戶 yònghù", "信息 xìnxī; 用户 yònghù", "信息 is mainland only; 用戶 is said in both places"],
          ["document; file", "文件 wénjiàn; 檔案 dǎng'àn", "文档 wéndàng; 文件 wénjiàn", "文件 means a document in Taiwan; on the mainland it usually means a computer file, though official papers are also 文件"],
          ["optimize; access permissions", "最佳化 zuìjiāhuà or 優化 yōuhuà; 存取權限 cúnqǔ quánxiàn", "优化 yōuhuà; 访问权限 fǎngwèn quánxiàn", "優化 is common in Taiwan too. 访问权限 is mainland only: in Taiwan 訪問 means a visit"],
          ["stakeholder", "利害關係人 lìhài guānxìrén", "利益相关者 lìyì xiāngguānzhě", "Program and supply chain roles"],
          ["data center; rack", "資料中心 zīliào zhōngxīn; 機櫃 jīguì", "数据中心 shùjù zhōngxīn; 机柜 jīguì", "Data center roles. 数据中心 is mainland only; 機櫃 is the same word in both (formally a cabinet; Taiwan's term database gives 架 for a rack)"],
          ["UPS; cooling", "不斷電系統 bùduàndiàn xìtǒng; 冷卻 lěngquè or 散熱 sànrè", "不间断电源 bùjiànduàn diànyuán; 冷却 lěngquè or 散热 sànrè", "Data center roles. 散熱 means heat removal in both places. Mainland data center vendors often say 制冷 zhìlěng, which strictly means refrigeration, for cooling systems"],
          ["Same word in both: machine learning, RAG, fine-tuning, root cause analysis, lead time, procurement, milestone", "機器學習, 檢索增強生成, 微調, 根本原因分析, 前置時間, 採購, 里程碑", "机器学习, 检索增强生成, 微调, 根本原因分析, 前置时间, 采购, 里程碑", "Only the script changes, and one tone: 微 is wéi in Taiwan, wēi on the mainland"]
        ]
      },
      more: [
        "**AI words are still settling.** In March 2026 the mainland's terminology committee released 词元 (cíyuán) for trial use as the name for an LLM token [[gmw]], and its published term for an agent is 智能体 (zhìnéngtǐ). [[termonline]] In Taiwan a token is often just \"token\"; Taiwan's term database lists 符記 (fújì) among several forms. [[naer]]",
        "**English inside a Mandarin sentence is safe.** API, pipeline, deploy, RAG and SLA are commonly said in English in both places.",
        "**Default to Taiwan words with a Taiwanese firm.** With TSMC, Foxconn, Quanta, Wistron or Delta, Taiwan wording is the natural default. With a team run from the mainland, switching the words in this table is enough; you don't need a mainland accent.",
        "**Some pairs are tendencies, not rules.** A comment in Chinese Wikipedia's IT conversion list warns that 文件 and 檔案 are easy to over-convert, because in practice each is sometimes used for the other. [[cg_it]]",
        "**Where the pairs come from.** Chinese Wikipedia's shared list of IT terms, checked in December 2026 against Taiwan's NAER term database and the Ministry of Education dictionary, and in part against the mainland's termonline. [[cg_it naer termonline]] Look a word up there before you rely on it in writing.",
        "**Many term cards on this site have Mandarin too.** The terms page shows the Taiwan and mainland forms on those cards, and has a Mandarin recall mode."
      ],
      breaks: [
        "Saying 文件 to a mainland team when you mean a document: they may hear a file. Say 文档 there.",
        "Translating every English term, which sounds stiff in tech talk."
      ],
      checks: [
        "Say each pair in the table out loud, both ways.",
        "Tell one project story twice: once with Taiwan words, once with mainland words."
      ],
      next: [
        { q: "You hear 智能体 in a question from a mainland team.", a: "It means an AI agent. In Taiwan you would more often say AI 代理 or 代理程式." }
      ],
      q: "Describe one of your projects in Mandarin, with Taiwan words.",
      a: "Taiwan words: 我之前帶過一個專案，目標是把每天的報表從手動改成自動化。我負責設計資料流程和寫程式，最後我們把處理時間縮短了一半。 Pinyin: Wǒ zhīqián dàiguò yí ge zhuān'àn, mùbiāo shì bǎ měitiān de bàobiǎo cóng shǒudòng gǎichéng zìdònghuà. Wǒ fùzé shèjì zīliào liúchéng hé xiě chéngshì, zuìhòu wǒmen bǎ chǔlǐ shíjiān suōduǎn le yíbàn. In English: I led a project to turn the daily reports from manual work into an automated process. I designed the data flow and wrote the code, and in the end we cut the processing time in half. With a mainland team, say 项目, 数据 and 代码 instead of 專案, 資料 and 程式.",
      short: "我之前帶過一個專案，目標是把每天的報表從手動改成自動化。我負責設計資料流程和寫程式，最後我們把處理時間縮短了一半。 (I led a project to turn the daily reports from manual work into an automated process. I designed the data flow and wrote the code, and in the end we cut the processing time in half.) With a mainland team, say 项目, 数据 and 代码 instead of 專案, 資料 and 程式.",
      points: ["**Taiwan words.** 專案, 資料 and 程式 for project, data and code.", "**One clear story.** What the project aimed at, and your part in it.", "**A result.** End on the result, such as processing time cut in half.", "**Mainland swap.** With a mainland team, say 项目, 数据 and 代码 instead."],
      basis: "sample",
      s: "cg_it gmw naer termonline"
    }
  ]);
})();

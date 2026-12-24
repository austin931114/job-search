// First calls and final steps, part 3d: staffing agencies (the first call, W2, 1099 and corp-to-corp, the rate,
// contract-to-hire, the right to represent and duplicate submissions, personal data and scams). Every agency rate and
// number in a sample answer is made up for practice, except the public figures that carry a source.
(function () {
  var G = window.INTERVIEW.hire;
  G.topics = G.topics.concat([
    {
      id: "agencycall",
      group: "agency",
      imp: "more",
      title: "The first call with a staffing agency",
      why: "Staffing agencies are the usual route into contract work in Northern Virginia. Their first call moves fast, and the rate and answers you give go straight into the submission to the client.",
      terms: ["vendor-management-system", "right-to-represent"],
      what: "A staffing recruiter's first call collects what the client's system needs to submit you: your rate and whether it is W2 or corp-to-corp, your start date, interview times, location and onsite days, the two work authorization answers, whether you have worked for or applied to that client, and your consent, the right to represent. Many large clients run contractors through a vendor management system (VMS), which records the pay rate, the markup and the bill rate, and flags duplicate candidates. [[vita_sa beeline_dup]]",
      table: {
        head: ["They ask", "Why", "Your answer"],
        rows: [
          ["Your rate, W2 or C2C", "The VMS needs the pay rate, markup and bill rate", "A W2 hourly range worked out in advance, then: what range does the client have?"],
          ["Start date, notice period", "Clients want start dates fast", "The true date"],
          ["Interview slots this week", "The manager blocks time", "Two or three real slots"],
          ["Onsite days, commute", "Location fields in the VMS", "A clear yes or no"],
          ["Authorized to work? Sponsorship?", "The two questions IER calls appropriate [[ier_letter]]", "The true answer to each. A citizen or a green card holder: yes, then no. Someone on a temporary or employer-tied status: usually yes, then yes"],
          ["Applied there before?", "Duplicates can sink you", "The truth, with dates"]
        ]
      },
      more: [
        "**Ask back before you agree to anything.** Who is the client, and what is the requisition number? W2 or C2C, and which benefits come with W2? How long is the contract, and is it contract-to-hire? Are you a direct vendor to the client, or a sub-vendor? How are hours over 40 paid? What are the interview steps and dates?",
        "**The big IT staffing firms mostly employ their contractors on W2.** Insight Global, Robert Half, Everforth (the parent of Apex Systems) and Kforce say so on their own pages or in their annual reports. [[insight_consult rh_10k efor_10k kforce_10k]] Few publish pay days or benefit waiting periods. Insight Global pays on the Friday after the week you report your hours, starts benefits on day 31 of an assignment and the 401(k) on day 89. [[insight_consult]] So ask each recruiter when you are paid, when medical starts and what it costs. Everforth said on December 22, 2026 that it will stop using its old brand names, so Apex recruiters may soon call themselves Everforth. [[efor_brand]]",
        "**Federal-focused firms often need citizens, and often a clearance.** For anyone without a clearance, commercial contract roles in Reston, Herndon and Tysons are the main route. \"Are you a US citizen? Clearances and Northern Virginia\" covers the rest.",
        "**Check that the recruiter is real.** Compare the email domain with the agency's official site, and be wary of a move to WhatsApp or Telegram. \"What personal data to share, and when\" lists the warning signs."
      ],
      breaks: [
        "Giving a rate before you know whether it is W2 or C2C.",
        "Saying yes to a submission before you know the client's name.",
        "Forgetting which agencies sent you to which jobs."
      ],
      checks: [
        "Work out your W2 and C2C rates before the call.",
        "Keep a submission log: the date, agency, recruiter, client, requisition, rate, tax type and RTR end date.",
        "Write down the client name and requisition number on every call."
      ],
      next: [
        { q: "\"I can't tell you the client yet.\"", a: "\"I understand. I'll need the client name and the requisition number before I agree to be submitted, so I don't end up submitted twice.\"" },
        { q: "\"Can you send references now?\"", a: "\"Glad to, after the client interview.\" One recruiting firm lists a request for references before any interview as a warning sign: an agency may be collecting names to recruit, and your references get calls they didn't expect." }
      ],
      q: "A recruiter calls about a contract AI engineer role in Reston: \"Is this a good time? Tell me a bit about yourself, and what you're looking for.\"",
      a: "Yes, this is a good time. I'm a [your title] with [years] years of experience in [the three skills this role names first]. Most recently I [one result, with its number]. I'm open to contract work, including contract-to-hire, for roles like [the kind of role], and I can start [your start date]. [Your two work authorization answers, in one sentence.] Before we talk about rate, could you tell me who the client is, the requisition number, whether it's W2 or corp-to-corp, how long the contract runs, and how many days a week are onsite in Reston? Then I can tell you whether it fits, and give you my rate for that setup.",
      short: "Yes, this is a good time. I'm a [your title] with [years] years in [the three skills this role names first], and most recently I [one result, with its number]. I'm open to contract and contract-to-hire work, and I can start [your start date]. Before we talk rate, could you tell me the client, the requisition number, whether it's W2 or corp-to-corp, how long it runs, and the onsite days in Reston?",
      points: ["**Short intro.** Title, years, the three skills the role names first, and one result.", "**What you want.** Open to contract and contract-to-hire, with your true start date.", "**Authorization.** Both work authorization answers, in one true sentence.", "**Ask before the rate.** Client, requisition number, W2 or corp-to-corp, length and onsite days.", "**Then the rate.** Give it only once you know the setup."],
      basis: "frame",
      own: "Your own rate for the Reston contract is worked out outside this public site.",
      s: "vita_sa beeline_dup ier_letter insight_consult rh_10k efor_10k kforce_10k efor_brand"
    },
    {
      id: "contracts",
      group: "agency",
      imp: "more",
      title: "W2, 1099 and corp-to-corp contracts",
      why: "Every agency call asks whether you would work W2, 1099 or corp-to-corp. The answer decides who pays the employer taxes and benefits, so a 1099 or C2C rate must be clearly higher than a W2 rate to come out even.",
      terms: ["w2-contract", "contract-1099", "corp-to-corp"],
      what: "On a W2 contract through an agency, the agency is your legal employer. It pays the employer half of Social Security and Medicare (7.65%), unemployment taxes and workers' compensation, completes Form I-9, and may offer benefits. [[irs_ic irs_940]] On 1099 you pay both halves yourself, as self-employment tax of 15.3% on 92.35% of net earnings, make estimated tax payments, and get no unemployment coverage. [[irs_554 irs_est]] On corp-to-corp (C2C) your own company is paid and carries those costs; a single-member LLC is taxed like 1099 by default. [[irs_smllc]]",
      table: {
        head: ["What", "W2 through the agency", "1099", "Corp-to-corp (C2C)"],
        rows: [
          ["Who employs you", "The agency", "Nobody: you are self-employed", "Your own company, which contracts with the agency"],
          ["Social Security and Medicare", "You pay 7.65%, the agency pays 7.65%", "You pay 15.3% on 92.35% of net earnings", "Your company pays; for a single-member LLC, the same as 1099"],
          ["Unemployment insurance", "Covered", "Not covered", "Not covered"],
          ["Benefits and paid time off", "Often, after a waiting period", "None", "None"],
          ["Paperwork", "Form I-9 and a W-4", "A W-9, and estimated taxes", "An LLC or corporation, an EIN (free from the IRS; sites that charge for one are not the IRS) [[irs_ein]], often insurance"]
        ]
      },
      more: [
        "**Who may use which.** A US citizen or a green card holder may work in any of the three ways. Someone on a visa should check what their status allows before agreeing to 1099 or C2C work. Whether an agency or a client accepts 1099 or C2C is a business choice.",
        "**W2 is the simple default.** The agency handles payroll taxes, unemployment coverage and workers' compensation, and you compare offers on one number. 1099 or C2C pays off only if the rate is clearly higher. \"The hourly rate, and turning it into a salary\" shows by how much.",
        "**A single-member LLC is still 1099 for tax.** If your LLC is a disregarded single-member LLC, the tax result is the same as 1099, with Schedule C and self-employment tax. The agency will usually still issue a 1099-NEC, because the corporate exemption covers only LLCs taxed as C or S corporations. [[irs_smllc irs_1099]]",
        "**Hours over 40.** Many W2 IT contractors are paid above $27.63 an hour for work that fits the computer employee exemption, so federal law may not require time and a half. [[dol_17e]] Ask how overtime is paid, and whether the client allows it at all.",
        "**Misclassification.** Virginia presumes that a person paid for work is an employee unless the business shows otherwise under the IRS test. [[va_misclass]] Since July 1, 2026 (HB 238), a worker whose employer knew it was wrongly treating them as a contractor can sue for the lost pay as wages, plus an equal amount in damages, interest and attorney fees, or three times the wages if the employer knowingly underpaid. An employer that acted in good faith and pays everything within 14 days of notice avoids the extra damages. [[va_misclass va_payday hlc]] A 1099 arrangement in which the client controls your hours, tools and methods looks like employment. This is general information, not legal advice.",
        "**The federal test changes in January 2027.** A Labor Department rule, announced November 19, 2026 and in force January 22, 2027, replaces the 2024 test for the federal minimum wage and overtime law with one close to the 2021 rule. It rests on two core factors: control over the work, and the chance to make or lose money. [[dol_ic]] It does not change Virginia's own presumption above.",
        "**Pay timing.** In Virginia, hourly employees must be paid at least every two weeks or twice a month, and salaried employees at least monthly. Hourly workers earning more than 150% of the state average weekly wage (about $2,260 a week) may agree to monthly pay. [[va_payday]]"
      ],
      breaks: [
        "Comparing a C2C rate with a W2 rate as if they were the same.",
        "Forming an LLC for one contract without checking the cost.",
        "Taking a 1099 contract and forgetting the quarterly estimated taxes."
      ],
      checks: [
        "Ask on every call: W2 or C2C, and which benefits come with W2.",
        "If you take 1099 or C2C work, set aside tax money from every payment."
      ],
      next: [
        { q: "\"We only do C2C for this role.\"", a: "Ask the C2C rate, divide it by 1.0765 to get the W2 rate it equals before benefits, then subtract what benefits, insurance and bookkeeping would cost you." },
        { q: "\"Do you have your own corporation?\"", a: "The truth. If you don't, say you work on W2, and ask whether W2 is possible for this role." }
      ],
      q: "\"Would you work W2 or corp-to-corp on this contract?\"",
      a: "I'd prefer W2 through your company. On W2 you handle the payroll taxes and unemployment insurance, and I can compare the offer on one number. On corp-to-corp I'd pay both halves of Social Security and Medicare myself, plus my own health insurance, bookkeeping and the time between contracts, so a C2C rate would need to be noticeably higher to come out even. If C2C is the only option for this client, I'm open to it, but let's talk about the rate on that basis. Could you also tell me which benefits come with your W2 contracts, when medical starts, what it costs per paycheck, and whether holidays are paid?",
      short: "I'd prefer W2 through your company: you handle the payroll taxes and unemployment insurance, and I can compare offers on one number. On corp-to-corp I'd pay both halves of Social Security and Medicare, plus my own insurance and bookkeeping, so the rate would need to be noticeably higher. If corp-to-corp is the only option, I'm open to it on that basis. Which benefits come with your W2 contracts, and when does medical start?",
      points: ["**Prefer W2.** The agency handles payroll taxes and unemployment insurance, so you compare on one number.", "**What C2C costs.** Both halves of Social Security and Medicare, plus insurance and bookkeeping.", "**A rate to match.** C2C only at a noticeably higher rate, so it comes out even.", "**Ask about benefits.** Which come with W2, when medical starts, and what it costs."],
      basis: "sample",
      s: "irs_ic irs_554 irs_smllc irs_ein dol_17e va_misclass va_payday dol_ic hlc"
    },
    {
      id: "rate",
      group: "agency",
      imp: "more",
      title: "The hourly rate, and turning it into a salary",
      why: "Every agency call asks for your rate, and the rate you submit is hard to raise later. Turning your salary target into W2 and C2C rates before the call keeps you from treating benefits as free.",
      terms: ["bill-rate"],
      what: "Divide a salary by 2,080 hours (52 weeks of 40 hours) for a base hourly figure. To match a salaried job with typical benefits, a W2 contract with no benefits needs about 1.33 to 1.38 times that figure, and 1099 or C2C about 1.43 to 1.47 times, based on the federal data on employer benefit costs for September 2026. [[ecec ecec_t4]] The agency's bill rate to the client is your pay rate plus its markup.",
      table: {
        head: ["Step", "Example (made up)"],
        rows: [
          ["Salary target, divided by 2,080", "$140,000 is $67.31 an hour"],
          ["W2 with no benefits: times 1.33 to 1.38", "About $89.50 to $92.90 an hour"],
          ["1099 or C2C: times 1.43 to 1.47", "About $96.25 to $98.95 an hour"],
          ["The other way: W2 hourly times 2,080, divided by 1.33 to 1.38", "$75 on W2 is like a salary of about $113,000 to $117,300"],
          ["C2C to W2: divide by 1.0765", "$86.12 on C2C equals about $80 on W2, before benefits"]
        ]
      },
      more: [
        "**The tax half.** Comparing 1099 with W2 alone, a 1099 rate must be about 7.65% higher just to cover the employer half of Social Security and Medicare. That holds up to the Social Security wage base, $184,500 of earnings in 2026 and $192,300 in 2027. Above it, the gap falls to about 1.5%. [[irs_554 ssa_base]]",
        "**Don't count vacation twice.** The factors already include paid leave, because BLS counts paid time off as a benefit. Use either the factor or a reduced count of about 1,920 paid hours, not both.",
        "**What the agency keeps.** Kforce, a large IT staffing firm, reported that its technology contractors billed about $91 an hour in the third quarter of 2026, and that it kept 26.7% of that revenue after pay, payroll taxes and some benefits. [[kforce_10q]] If those costs are 10% to 15% of pay, the markup on the worker's pay is roughly 50% to 57%. That is an estimate from one firm's figures, not a number Kforce gives.",
        "**Public rate caps.** Virginia's state IT contract publishes maximum bill rates by role and region. In Northern Virginia the cap for a level 2 AI engineer is $123.16 an hour, and for a level 2 data scientist $114.18. [[vita_rate]] If the agency's markup is 40% to 60% (an assumption for illustration; no public figure exists for this contract), that leaves roughly $71 to $88 an hour of W2 pay, and actual bill rates can be below the caps.",
        "**Say the rate as a range tied to the tax type.** \"For this role I'm looking at $88 to $95 an hour on W2, depending on benefits and paid time off. What range does the client have?\" Then confirm the rate in writing before you confirm the right to represent, because the submitted rate is hard to raise later.",
        "**Don't give your current salary.** Your target rate is what matters. Virginia bars private employers from seeking pay history. The law does not name staffing agencies, but an agency that would hire you onto its own W2 payroll fits its definition of an employer, and the state labor department says a recruiter's posting for an employer must show the range. [[doli_pay]] \"Virginia's pay rules: posted ranges and no salary history\" has the law."
      ],
      breaks: [
        "Comparing a contract's hourly rate times 2,080 with a salary, as if benefits were free.",
        "Agreeing to a rate before you know whether it is W2 or C2C.",
        "A rate that leaves no room once the agency adds its markup under the client's cap."
      ],
      checks: [
        "Work out your W2 and C2C rates from your salary target before the call.",
        "Ask whether holidays and time off are paid, and how many hours a year you will really bill."
      ],
      next: [
        { q: "\"The client's budget is $70 an hour on W2.\"", a: "Turn it into a salary: $70 times 2,080, divided by 1.33 to 1.38, is about $105,500 to $109,500 with benefits. Decide on that number, not on $145,600." },
        { q: "\"What's the lowest rate you'd take?\"", a: "Give your range, not your floor: \"My range for this role is X to Y on W2. Where does the client's budget sit?\"" }
      ],
      q: "\"What rate are you looking for on this contract?\"",
      a: "It depends on the setup, so let me check two things first: is this W2 or corp-to-corp, and which benefits come with it? On W2 with medical and paid holidays, I'm looking at [your W2 range] an hour. That's based on what similar full-time roles pay here, adjusted for the benefits a contract doesn't include. If it's corp-to-corp, the rate would need to be about [your C2C range], because I'd carry the employer taxes and my own insurance. What range does the client have for this requisition? If we're close, I'm glad to talk it through. And could you confirm the rate in writing before I sign the right to represent?",
      short: "First, is this W2 or corp-to-corp, and which benefits come with it? On W2 with medical and paid holidays, I'm looking at [your W2 range] an hour, based on similar full-time pay adjusted for missing benefits. On corp-to-corp it would be about [your C2C range], because I'd carry the employer taxes. What range does the client have, and could you confirm the rate in writing before I sign the right to represent?",
      points: ["**Setup first.** W2 or corp-to-corp, and which benefits come with it.", "**W2 range.** An hourly range worked out from similar full-time pay and the missing benefits.", "**C2C range.** Higher, since you'd carry the employer taxes and your own insurance.", "**Their budget.** The range the client has for this requisition.", "**In writing.** The rate confirmed in writing before you sign the right to represent."],
      basis: "frame",
      s: "ecec ecec_t4 irs_554 kforce_10q vita_rate doli_pay"
    },
    {
      id: "c2h",
      group: "agency",
      imp: "less",
      title: "Contract-to-hire: the conversion",
      why: "It matters only for contract-to-hire jobs. A falling conversion fee gives the client a reason to wait, so the terms need to be in writing.",
      terms: ["contract-to-hire"],
      what: "In contract-to-hire, you start as the agency's contractor, and the client may later hire you as its own employee. The client then owes the agency a conversion fee that usually shrinks to zero after a set period. Virginia's state IT contract sets the fee at 20% of first-year salary in the first 30 days, falling in steps to 0% after 180 days. [[vita_conv]]",
      table: {
        head: ["Ask", "Why"],
        rows: [
          ["How long before the client decides, and is that in writing?", "A falling fee gives the client a reason to wait until it reaches zero"],
          ["Is there a conversion fee, and when does it end?", "180 calendar days at 40 hours a week is about 1,029 hours, near the common 1,040"],
          ["What salary band and benefits does the full-time job have?", "A conversion salary is usually below the hourly rate times 2,080, because benefits now come with it (one recruiting firm's observation, and the arithmetic below)"],
          ["What happens if they don't convert me?", "An extension, the end, or a move to another client"],
          ["When do benefits start on the contract?", "Insight Global, for example, starts them on day 31 [[insight_consult]]"]
        ]
      },
      more: [
        "**What agencies charge.** Published agency terms are similar: Insight Global's pricing for an Iowa state contract starts at 23% and reaches zero at 960 billed hours. At KORE1 the fee falls as the hours build, and it ends after 1,040 hours (October 2026). [[ig_iowa kore1_terms]] Arizona's state program ends the fee after 640 hours, and some agencies charge none. [[az_conv]]",
        "**How often it converts.** At KORE1, by its own records, 207 of 552 contract-to-hire placements converted, or 37.5%. The others ended or went on as contracts. [[kore1_terms]] We found no figure for all agencies. Another recruiting firm calls six-month contracts a common pattern; no second source confirms that. [[leon_c2h]]",
        "**Compare both sides the same way.** Take the contract's hourly rate times 2,080, divided by the benefit factor, and set it against the full-time salary. A $75 W2 rate equals a salary of about $113,000 to $117,300 with benefits, so a $115,000 offer at conversion is roughly even, not a pay cut.",
        "**Ask what limits a direct hire.** Ask the agency whether the client may hire you directly outside the conversion terms, and for how long that is barred.",
        "**Treat conversion as a maybe.** Plan as if the contract ends on its end date, and keep your search warm until you have a written full-time offer."
      ],
      breaks: [
        "Taking a lower rate because \"you'll convert soon\".",
        "Assuming conversion will happen without asking when the decision is made."
      ],
      checks: [
        "Get the conversion terms in writing: the timing, the salary band and the benefits."
      ],
      next: [
        { q: "\"They usually convert after six months.\"", a: "\"Thanks. Is that written in the contract, and what salary band would the full-time role have?\"" }
      ],
      q: "\"This one is contract-to-hire. Any questions about that?\"",
      a: "Yes, a few, because it changes how I think about the rate. How long is the contract period before the client decides, and is that written into the agreement? Is there a conversion fee, and when does it end? If they convert me, what salary band and benefits does the full-time job have, and is the level set now or at conversion? What happens if they decide not to convert: an extension, the end, or a move to another client? And while I'm on the contract, when do medical and the 401(k) start? With those answers I can compare the hourly rate with the full-time offer on the same basis.",
      short: "Yes, a few, because it changes how I think about the rate. How long is the contract before the client decides, and is that in the agreement? Is there a conversion fee, and when does it end? What salary band and benefits would the full-time job have, and what happens if they don't convert me?",
      points: ["**Decision date.** How long before the client decides, and whether it's in writing.", "**Conversion fee.** Whether there is one, and when it ends.", "**Full-time terms.** The salary band, the benefits, and whether the level is set now.", "**If not converted.** An extension, the end, or a move to another client.", "**Benefits now.** When medical and the 401(k) start on the contract."],
      basis: "sample",
      s: "vita_conv ig_iowa kore1_terms az_conv leon_c2h insight_consult"
    },
    {
      id: "rtr",
      group: "agency",
      imp: "more",
      title: "The right to represent, and duplicate submissions",
      why: "Every agency submission needs one, and a duplicate can sink you: by one recruiting firm's account, many clients reject a candidate sent by two agencies rather than settle the fee dispute between them. [[leon_dup]]",
      terms: ["right-to-represent", "duplicate-submission"],
      what: "A right to represent (RTR) is your written permission for one agency to submit you to one named client for one named job. A good one names the end client, the job title or requisition number, the rate and tax type, and an end date. If two agencies submit you to the same job, client systems often catch it by matching your name with your email, phone or other details. [[workday_dup beeline_dup]]",
      table: {
        head: ["Before you reply \"I confirm\"", "Why"],
        rows: [
          ["The client name and the requisition number are filled in", "You can't avoid a duplicate you can't see"],
          ["The rate and tax type match what you agreed", "The rate in the RTR is usually the rate submitted"],
          ["There is an end date", "Recruiting firms describe 30 to 90 days, or until the job closes"],
          ["It covers one job, not all roles at the client", "A broad RTR blocks you for months"],
          ["Nothing sensitive is requested with it", "An RTR needs no SSN, ID or bank details"]
        ]
      },
      more: [
        "**In public programs.** Virginia's state IT program asks suppliers to upload one with each candidate. [[vita_sa]] Public program forms, such as Michigan's, ask only for the job's posting number and your yes, and an email reply is enough [[mi_rtr]], so the client, the rate and the end date are there only if you ask for them.",
        "**How long it lasts.** One recruiting firm says that an RTR for one position usually lasts 30 to 90 days, and calls a broad RTR that covers many roles for 6 to 12 months the risky kind. [[leon_rtr]]",
        "**What an RTR email might say** (an illustration, not a quote). \"I give the agency the exclusive right to submit my resume to the client named here, for this position and requisition, at this rate on W2. This covers only this position for 30 days, or until it is filled or closed. I have not applied to this position directly or through another agency.\" You reply that you confirm, or you sign a form.",
        "**Exclusivity limits one job only.** You can still work with other agencies on other jobs and other clients.",
        "**Who owns you when two agencies submit.** By one recruiting firm's account, usually the first complete, timestamped submission backed by an RTR, but each client's contract and system decide. [[leon_dup]] If you applied to the employer directly, tell every agency before they submit you.",
        "**If a duplicate happens anyway.** Tell the agency that submitted you second, in writing, that you are already submitted through the first one, and ask it to withdraw its submission. The same recruiting firm gives that advice; no client's rules were found that spell it out. [[leon_dup]]",
        "**Two more warning signs.** An agency you can't verify (no real website, address or believable recruiter profiles), and \"resume parking\": an agency collects RTRs to block other agencies but never submits you. One recruiting firm lists both. [[leon_rtr]] Ask when the submission went in, and whether the client has seen your resume."
      ],
      breaks: [
        "Confirming an RTR with the client left blank.",
        "Letting a second agency submit you to a job you are already in for.",
        "Signing a 12-month RTR for every role at a client."
      ],
      checks: [
        "Keep a submission log, and check it before every new submission.",
        "Agree on the rate before you confirm the RTR."
      ],
      next: [
        { q: "A second agency calls about the same Reston job.", a: "\"Thanks, but another agency already submitted me to that requisition, so I can't be submitted again. I'd be glad to hear about other roles.\"" },
        { q: "\"Just reply 'I confirm' to the email, and we'll fill in the client later.\"", a: "\"I'll confirm as soon as the client name, the requisition number and the rate are in the email.\"" }
      ],
      q: "A recruiter sends an RTR email for a role at \"a leading company in Reston\", with no requisition number. What do you reply?",
      a: "Thanks for sending this, and I'm interested in the role. Before I confirm, could you add three things to the email? First, the client's name and the requisition number, so I can make sure no one else has submitted me to the same job. Second, the rate we discussed, $90 an hour on W2, so the submission matches what we agreed. Third, an end date: 30 days for this one position works for me. Once those are in, I'll reply with my confirmation right away. And once I know the client, I'll also tell you if I've ever applied there directly, so we avoid a duplicate.",
      short: "Thanks, I'm interested. Before I confirm, could you add three things: the client's name and requisition number, so I can make sure no one else has submitted me; the rate we discussed, $90 an hour on W2; and an end date, such as 30 days for this one position? Once those are in, I'll confirm right away, and I'll tell you if I've ever applied there directly.",
      points: ["**Client and requisition.** Both in writing, so you can rule out a duplicate.", "**The agreed rate.** The rate and tax type you agreed, written in.", "**An end date.** One position, for a set time such as 30 days.", "**Then confirm.** Reply with your confirmation as soon as those are added.", "**Direct applications.** Tell the agency if you ever applied to that client directly."],
      basis: "sample",
      s: "vita_sa mi_rtr leon_rtr workday_dup beeline_dup leon_dup"
    },
    {
      id: "pii",
      group: "agency",
      imp: "more",
      title: "What personal data to share, and when",
      why: "Every agency call touches personal data, and job scams are large and growing: the FBI logged 24,688 employment scam complaints with $362.9 million in losses in 2025, up from 20,044 and $264.2 million in 2024. [[ic3_2025]] Knowing what a real agency needs at each step is how you spot a fake one.",
      see: "hire#t-idcheck",
      what: "Before an offer, a real agency needs your resume, contact details, a yes or no on work authorization and sponsorship, your rate, your availability and interview times. Your full Social Security number, ID copies and bank details belong to onboarding, after you accept an offer, through the agency's secure portal. The usual exception is a background check before an offer: it comes with a consent form and runs through a secure portal, as Kforce, for one, explains. [[kforce_fraud]]",
      table: {
        head: ["Step", "Share", "Don't share yet"],
        rows: [
          ["First contact", "Resume with city and state only, the two work authorization answers, availability, a rate range", "SSN, date of birth, ID copies, bank details"],
          ["The RTR", "Nothing sensitive: just your confirmation", "Anything beyond the client, job, rate and end date"],
          ["Submission", "Only the identifier the named client's system needs, entered in the agency's portal", "Your full SSN, and anything by email, text or chat"],
          ["Interview", "Your face on camera, and a photo ID held up to it if the employer's own page or address asks for that; it is normal to ask them to verify who they are", "Pictures or copies of documents, and your Social Security number"],
          ["After you accept", "Full name, date of birth, SSN, Form I-9 documents of your choice and direct deposit, through the secure portal", "Anything by plain email or text"]
        ]
      },
      more: [
        "**Some client systems want more.** Beeline's duplicate check, for example, also compares the date of birth and a national ID number. [[beeline_dup]] Its ID fields can want another format at each client. [[beeline_sub]] So ask which part the client's system needs, and enter only that.",
        "**An example.** JPMorgan Chase's onboarding form for contractors, for example, asks for the full date of birth and Social Security number, and the agency files it after the offer is accepted. [[jpmc]]",
        "**Red flags of a fake recruiter.** An email domain that isn't the agency's, or a lookalike; a move to WhatsApp, Telegram or text; an offer without a real interview; any fee, equipment purchase or check to deposit; a request for your SSN, bank data or ID copies by email, text or chat, or before an offer anywhere but the agency's own secure portal; a recruiter who can't describe the role; pressure to act today. The FTC adds high pay for little work, an offer you never applied for, and any job reshipping packages. [[ftc_scam ftc_text ftc_jobs kforce_fraud]]",
        "**Why clients check faces now.** The FBI has warned that North Korean IT workers use stolen identities, face-swapping in video interviews and paid stand-ins to get remote jobs, so camera-on interviews and identity checks are increasingly normal. [[ic3_nk ic3_nk26]]",
        "**A copy of your passport or other ID before an offer.** An agency should not ask for one. Say: \"I'll complete Form I-9 with my choice of documents after I accept an offer. Until then I can answer the two work authorization questions.\" Federal law bars running Form I-9 or E-Verify before an offer is accepted, and you choose the documents. [[eeoc_cit]] A request to email or text an image of your ID before an offer is a warning sign twice over: it is not how Form I-9 works, and it is what scammers ask for. Showing an ID is something else. Some employers check it on camera when a video interview starts, or through a checking service such as CLEAR. That is normal when the request comes from the employer's own page or address, and Equinix lets you cover everything except your name and photo. [[eq_ai clear_gh]]"
      ],
      breaks: [
        "Sending a photo of your passport or driver's license by email.",
        "Giving your full date of birth on a first call.",
        "Following a link to an \"application portal\" on an unknown domain."
      ],
      checks: [
        "Check every recruiter's email domain against the agency's official site.",
        "Keep your resume free of your street address and date of birth."
      ],
      next: [
        { q: "\"The client's system needs your date of birth for the submission.\"", a: "\"Which system is it, and which part does it need? I'll enter that part in your secure portal, not by email or text.\"" },
        { q: "\"Send your SSN so we can run the background check today.\"", a: "\"I don't send my SSN by email or text. Please send the background check disclosure and consent form, and I'll enter my details in the screening company's secure portal.\"" }
      ],
      q: "A recruiter on WhatsApp says you got the job without an interview, and asks for your bank details to buy equipment. What do you do?",
      a: "I'd stop there and not send anything. A real agency interviews you before an offer, never asks you to buy equipment or send money, and collects bank details only after you accept a written offer, through its own secure portal. Moving the conversation to WhatsApp is another warning sign. I'd look up the agency's official website myself, not through the link in the message, and contact its fraud or security address to ask whether the recruiter is real. If it's a scam, I'd report it to the FBI's internet crime center and to the FTC, and block the number. If I had already shared anything, I'd freeze my credit.",
      short: "I'd stop and send nothing. A real agency interviews you before an offer, never asks you to buy equipment or send money, and collects bank details only after you accept a written offer, through its secure portal. I'd find the agency's official site myself and ask its fraud address whether the recruiter is real. If it's a scam, I'd report it to the FBI's internet crime center and the FTC, and block the number.",
      points: ["**Send nothing.** Stop there, and share no bank details or ID.", "**The warning signs.** No interview, an equipment purchase and a move to WhatsApp all point to a scam.", "**Check it yourself.** Find the agency's official site yourself, not through the message, and ask its fraud address.", "**Report and block.** The FBI's internet crime center and the FTC, then block the number.", "**If you shared anything.** Freeze your credit."],
      basis: "sample",
      s: "jpmc ic3_2025 beeline_dup beeline_sub kforce_fraud ftc_scam ftc_text ftc_jobs ic3_nk ic3_nk26 eeoc_cit"
    }
  ]);
})();

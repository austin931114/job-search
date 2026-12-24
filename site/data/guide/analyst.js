// Study guide sections first written for analyst-prep. html sections keep their markup; blocks sections are data.
// Links between pages carry no role; the guide page adds the reader's role.
window.GUIDE = (window.GUIDE || []).concat([
  {
    "id": "ana-excel",
    "title": "Excel",
    "roles": [
      "analyst",
      "bi-ae"
    ],
    "topics": [
      "excel",
      "analysis"
    ],
    "order": 3,
    "from": "analyst-prep/guide.html#excel",
    "sub": "Required in Hilton's workforce analyst posting (pivot tables and VLOOKUP), and named in the Freddie Mac credit risk and Fairfax County postings.",
    "when": "About 30 minutes with the quiz",
    "tag": "<span class=\"tag src-advice\">Documented</span>",
    "sources": 0,
    "check": [
      {
        "q": "VLOOKUP returns prices for IDs that are not in the list. Why?",
        "a": "The fourth argument is missing, so it runs approximate match and returns the nearest smaller ID."
      },
      {
        "q": "`=SUMIFS(C:C, A:A, \">=F1\")` returns 0. Why?",
        "a": "Inside the quotation marks F1 is text, not the cell. Write `\">=\"&F1`."
      },
      {
        "q": "The SUM of an imported column is too low, and some numbers are left-aligned. What happened, and how do you confirm it?",
        "a": "Some numbers are stored as text, and SUM skips them. Compare `COUNT`, which counts only numbers, with `COUNTA`. Then use Convert to Number or VALUE."
      }
    ],
    "blocks": [
      {
        "part": "short",
        "h": "Short answer",
        "tier": "more",
        "ask": "VLOOKUP or XLOOKUP: what is the difference, and why can a VLOOKUP return a wrong price?",
        "p": "Both find a key in one column and return a value from another. XLOOKUP matches exactly by default, can look to the left, and can show a text such as \"not found\". VLOOKUP needs `FALSE` as its last argument. Without it, VLOOKUP takes the nearest smaller ID, so a product that isn't in the list gets another product's price, and no error. I'd use XLOOKUP, check for IDs stored as text and for stray spaces, and count the rows with no match."
      },
      {
        "part": "points",
        "h": "Key points",
        "tier": "more",
        "ul": [
          "XLOOKUP: exact by default, looks in any direction, can say \"not found\".",
          "VLOOKUP only looks right. Insert a column, and it can return the wrong one.",
          "Without `FALSE`, VLOOKUP takes the nearest smaller ID and shows no error.",
          "IDs that only look the same: one stored as text, or with a space at the end.",
          "After a lookup, count the rows with no match, and tell whoever uses the sheet."
        ]
      },
      {
        "part": "followups",
        "h": "Follow-up questions",
        "tier": "more",
        "ul": [
          "**A lookup finds nothing although the ID is there. How do you find hidden spaces?** I compare the `LEN` of both cells: a hidden space makes one longer. `TRIM` removes normal spaces. It doesn't remove the non-breaking space that web pages use, so I replace that one first, with `SUBSTITUTE(A2, UNICHAR(160), \" \")`. If the lengths are the same, I check with `ISNUMBER` if one of them is a number stored as text.",
          "**XLOOKUP or INDEX with MATCH: which do you use, and why?** XLOOKUP, if everybody who opens the file has Microsoft 365, or Excel 2021 or later. Otherwise `INDEX` with `MATCH`, which works in any Excel version. The 0 at the end of `MATCH` means exact match.",
          "**When is approximate match the right choice?** For a sorted list of ranges, such as tax brackets. In XLOOKUP, match mode -1 takes an exact match or the next smaller item.",
          "**What do you check after a lookup?** How many rows found nothing, and whether an ID repeats in the table that I search. `XLOOKUP` returns the first match, so a repeated ID gives one answer without a warning.",
          "**You add new rows and refresh the PivotTable, but the totals do not change. Why?** Its source is probably a fixed range that misses the new rows. Turn the data into an Excel table, point the PivotTable at it, and refresh.",
          "**What does the dollar sign do in `$E$1`, `$A2` and `A$2`?** It fixes part of a reference when you fill a formula. `$E$1` never moves, `$A2` keeps the column, and `A$2` keeps the row.",
          "**You do the same cleaning every month. How do you save time?** Use Power Query. It records each cleaning step and repeats the steps on refresh. Its Append step stacks files that share columns."
        ]
      },
      {
        "h": "Trap",
        "trap": "Trusting a lookup because it shows no error. An approximate match can return a value from the wrong row instead of an error, so check the match type and count the rows with no match.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Saying a PivotTable updates itself when the data changes. In most Excel versions you must refresh it. Auto Refresh was only in Insider builds of Microsoft 365 as of December 2026, so check whether it is on.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Saying you use the `COPILOT()` function in your sheets. It was only ever a preview, and Microsoft removed it on September 14, 2026. Microsoft now points to the Copilot pane instead.",
        "tier": "more",
        "part": "trap"
      }
    ],
    "html": "      <div class=\"card\">\n        <div class=\"callout\">\n          <span class=\"label\">In one minute</span>\n          <ul>\n            <li>VLOOKUP defaults to approximate match. For IDs, pass FALSE, or use XLOOKUP, which defaults to exact.</li>\n            <li>SUMIFS puts the sum range first, then pairs of range and condition. Join a sign to a cell with &amp;: <code>\"&gt;=\"&amp;F1</code>.</li>\n            <li><code>$E$1</code> stays fixed when you fill a formula. <code>$A2</code> keeps the column, <code>A$2</code> the row.</li>\n            <li>Keep data in an Excel table, so a PivotTable picks up new rows when you refresh.</li>\n            <li>Left-aligned numbers with a small green triangle are text, and SUM skips them.</li>\n          </ul>\n        </div>\n        <h3>Lookups and conditional sums <span class=\"tier tier-more\">More important</span></h3>\n        <p class=\"small muted\">Evidence: Hilton's workforce analyst posting requires pivot tables and VLOOKUP, and the Fairfax County and Freddie Mac credit risk postings name Excel. Two Capital One candidates say they answered the timed test's non-SQL questions in Excel (Low).</p>\n        <div class=\"tw\"><table class=\"kv\">\n          <tr><td><code>=XLOOKUP(id, ids, names, \"Not found\")</code></td><td>Exact match, any direction, with a message when nothing matches</td></tr>\n          <tr><td><code>=XLOOKUP(sales, tier_starts, rates, , -1)</code></td><td>Exact match or the next smaller item: for tiers listed by their starting amount. Match mode 1 takes the next larger item instead</td></tr>\n          <tr><td><code>=INDEX(names, MATCH(id, ids, 0))</code></td><td>The same lookup in any Excel version, but it shows <code>#N/A</code> when nothing matches. The 0 means exact</td></tr>\n          <tr><td><code>=SUMIFS(amount, region, \"East\", date, \"&gt;=\"&amp;F1)</code></td><td>Sum with several conditions. Inside quotation marks F1 would be text, so join the sign to the cell with &amp;</td></tr>\n          <tr><td><code>=UNIQUE(range)</code></td><td>Distinct values, spilled into cells below</td></tr>\n        </table></div>\n        <p class=\"small\">Microsoft's help pages: <a href=\"https://support.microsoft.com/en-us/excel/functions/xlookup-function\">XLOOKUP</a>, <a href=\"https://support.microsoft.com/en-us/excel/functions/vlookup-function\">VLOOKUP</a>, <a href=\"https://support.microsoft.com/en-us/excel/functions/trim-function\">TRIM</a>, <a href=\"https://support.microsoft.com/en-us/excel/functions/sumifs-function\">SUMIFS</a>.</p>\n        <div class=\"callout\">\n          <span class=\"label\">Say it in 60 seconds</span>\n          <p><b>A VLOOKUP returns prices for product IDs that are not in the list. What is wrong, and how do you fix it?</b></p>\n          <p>Leaving out VLOOKUP's last argument means approximate match. Approximate match returns the row of the nearest smaller ID, or a wrong row if the list is not sorted, instead of an error, so wrong prices appear with no warning. I would set the last argument to FALSE for an exact match, or switch to XLOOKUP, which matches exactly by default and can show a message such as Not found. Then I check the keys themselves: an ID stored as text on one side and as a number on the other, or a trailing space, also breaks a lookup, and VALUE or TRIM fixes it. Last, I count how many rows found no match and say so, so whoever uses the sheet knows how complete it is.</p>\n        </div>\n        <p class=\"small\"><b>Key terms:</b> <b>Exact match</b>: a lookup that returns a value only when the key is identical. <b>Approximate match</b>: returns the nearest smaller key, which only makes sense on a sorted list of ranges, such as tax brackets. <b>XLOOKUP</b>: the newer lookup that defaults to exact match and can look in any direction. <b>SUMIFS</b>: a sum with one or more conditions.</p>\n        <h3>References, tables and PivotTables <span class=\"tier tier-more\">More important</span></h3>\n        <p class=\"small muted\">Evidence: Hilton's posting requires pivot tables, and the Fairfax County posting names Excel. Microsoft's help says rows added to a table are included in the PivotTable when you refresh (read 2026-12-23).</p>\n        <div class=\"tw\"><table class=\"kv\">\n          <tr><td><code>$E$1</code></td><td>Absolute: stays fixed when you fill in any direction</td></tr>\n          <tr><td><code>$A2</code>, <code>A$2</code></td><td>Mixed: <code>$A2</code> keeps column A, <code>A$2</code> keeps row 2. <code>=$A2*B$1</code> fills a whole grid of amount times rate</td></tr>\n          <tr><td>Excel table (Insert, then Table)</td><td>Grows when you add rows. PivotTables and formulas built on it include the new rows</td></tr>\n          <tr><td>PivotTable, Show Values As</td><td>% of Grand Total, running total, difference from, without changing the data</td></tr>\n        </table></div>\n        <div class=\"callout\">\n          <span class=\"label\">Say it in 60 seconds</span>\n          <p><b>You add this week's rows to the data, refresh the PivotTable, and the totals do not change. Why?</b></p>\n          <p>Most likely the PivotTable's source is a fixed range, such as A1 to F500, and the new rows sit below it, so Refresh reads the same 500 rows as before. The fix is to turn the data into an Excel table and point the PivotTable at the table. A table grows when you add rows, and Microsoft's help says those rows are included the next time you refresh. I would also check two smaller things: that the new rows have the same headers and data types, and that no filter in the PivotTable hides the new dates. In most versions of Excel you still have to refresh after a change. Microsoft is testing an Auto Refresh in Insider builds of Microsoft 365, so I check whether it is on before I trust a number.</p>\n        </div>\n        <p class=\"small\"><b>Key terms:</b> <b>Absolute reference</b>: <code>$E$1</code>, fixed in both directions. <b>Mixed reference</b>: one part fixed, such as <code>$A2</code> or <code>A$2</code>. <b>Excel table</b>: a range that grows with new rows and keeps one header row. <b>Refresh</b>: rereads the source data into the PivotTable.</p>\n        <div class=\"callout trap\">\n          <span class=\"label\">Common trap</span>\n          <p>In most Excel versions a PivotTable does not change until you refresh it. Newer Microsoft 365 builds (only in the Insider program as of December 2026, checked 2026-12-23) add <a href=\"https://support.microsoft.com/en-us/excel/refresh-pivottable-data\">Auto Refresh</a> for PivotTables built on data in the same workbook, so check whether it is on before you trust the numbers.</p>\n        </div>\n        <h3>Cleaning imported data <span class=\"tier tier-less\">Less important</span></h3>\n        <p class=\"small muted\">Evidence: Hilton's posting asks for data audits and report automation, and prefers Power Query. No interview account found names it.</p>\n        <div class=\"tw\"><table class=\"kv\">\n          <tr><td>Numbers stored as text</td><td>Left-aligned, with a small green triangle. SUM skips them in a range. Use Convert to Number, or VALUE. Compare <code>COUNT</code>, which counts only numbers, with <code>COUNTA</code></td></tr>\n          <tr><td>Stray spaces</td><td>TRIM both sides of a lookup key</td></tr>\n          <tr><td>The same cleaning every month</td><td>Power Query records each step and repeats it on refresh. Append stacks files that share columns</td></tr>\n          <tr><td>Too many rows</td><td>A worksheet holds 1,048,576 rows. Load more into the Data Model, or use a database</td></tr>\n        </table></div>\n        <h3>Newer features in Microsoft 365 <span class=\"tier tier-less\">Less important</span></h3>\n        <p class=\"small muted\">Evidence: no posting or interview account that we read names these. They are new, so an interviewer may ask about them. From Microsoft's help pages, read 2026-12-23.</p>\n        <div class=\"tw\"><table class=\"kv\">\n          <tr><td><code>GROUPBY</code>, <code>PIVOTBY</code></td><td>A formula version of a PivotTable. Only in Microsoft 365: Excel 2021 and Excel 2024, the one-time purchase versions, don't have them, so check which version the team uses</td></tr>\n          <tr><td>Python in Excel</td><td>Generally available for business and enterprise plans on Windows, the web and Mac. Family, Personal and Education plans have it only as a preview. Not on iPad, iPhone or Android</td></tr>\n          <tr><td>The <code>COPILOT()</code> function</td><td>Was only ever a preview, and Microsoft removed it on September 14, 2026, so don't say you use it. Microsoft now points to the Copilot pane instead</td></tr>\n        </table></div>\n        <p class=\"small\">Microsoft's help pages: <a href=\"https://support.microsoft.com/en-us/excel/what-s-new-in-excel-2024-for-windows-and-mac\">What's new in Excel 2024</a>, <a href=\"https://support.microsoft.com/en-US/excel/functions/pivotby-function\">PIVOTBY</a>, <a href=\"https://support.microsoft.com/en-us/excel/excel-functions-alphabetical\">Excel functions (alphabetical)</a>, whose version markers show which functions are Microsoft 365 only,<a href=\"https://support.microsoft.com/en-us/excel/python/python-in-excel-availability\">Python in Excel availability</a>, <a href=\"https://support.microsoft.com/en-us/excel/functions/copilot-function\">COPILOT function</a>.</p>\n      </div>\n      <div class=\"card recall\">\n        <h3>Check yourself</h3>\n        <details><summary>VLOOKUP returns prices for IDs that are not in the list. Why?</summary><p class=\"ans\">The fourth argument is missing, so it runs approximate match and returns the nearest smaller ID.</p></details>\n        <details><summary><code>=SUMIFS(C:C, A:A, \"&gt;=F1\")</code> returns 0. Why?</summary><p class=\"ans\">Inside the quotation marks F1 is text, not the cell. Write <code>\"&gt;=\"&amp;F1</code>.</p></details>\n        <div class=\"row\" style=\"margin-top:0.9rem\"><a class=\"btn primary\" href=\"quiz.html?topics=excel&amp;count=all&amp;start=1\">Quiz me on Excel (33 questions) <span class=\"arrow\" aria-hidden=\"true\">→</span></a></div>\n      </div>\n      <div class=\"card learn\" data-media=\"ana-excel\"></div>\n"
  },
  {
    "id": "ana-pay",
    "title": "Payment networks",
    "roles": [
      "analyst"
    ],
    "topics": [
      "payments"
    ],
    "order": 6,
    "from": "analyst-prep/guide.html#pay",
    "sub": "Can skip unless the job is at a card network, such as Capital One's Global Payment Network team.",
    "when": "About 25 minutes with the quiz",
    "tag": "<span class=\"tag src-advice\">Documented</span>",
    "sources": 0,
    "check": [
      {
        "q": "A merchant asks to cut the network fee from 0.13% to 0.10%. How much must its volume grow to keep fee revenue flat?",
        "a": "0.13 / 0.10 = 1.3, so 30%."
      },
      {
        "q": "Which party sets interchange, and which party receives it?",
        "a": "The network sets it. The issuer, which is the cardholder's bank, receives it."
      },
      {
        "q": "What does Capital One's Global Payment Network include, and which segment is it in?",
        "a": "It includes Discover Network, PULSE, Diners Club International, and Network Partners. It sits in the Consumer Banking segment, per the 2025 10-K."
      }
    ],
    "blocks": [
      {
        "h": "Short answer",
        "ask": "What happens when a customer pays a store by card, and who earns money from it?",
        "p": "The customer's bank, called the issuer, approves the purchase, and the card network routes the authorization and the settlement. The store's bank, called the acquirer, pays the store and charges it a fee called the merchant discount. The acquirer pays a fee called interchange to the issuer. The network earns its own network fees.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "The issuer is the cardholder's bank, and it approves the purchase and earns interchange.",
          "The network routes the authorization and settlement, sets interchange, and earns network fees.",
          "The acquirer is the merchant's bank, and it pays the merchant and charges the merchant discount.",
          "In a four-party network, the acquirer pays interchange to the issuer.",
          "Interchange and network fees are different money that goes to different parties."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**How is Discover's model different?** It is a three-party model, where the network is also the issuer and the acquirer. Capital One's 10-K calls the counterpart of interchange an issuer rate.",
          "**When did Capital One buy Discover, and how did it pay?** It completed the acquisition on May 18, 2025. The deal was all stock.",
          "**Does Regulation II limit credit card interchange?** No. Regulation II covers debit only. Its rule text caps debit interchange for issuers with $10 billion or more in assets.",
          "**What does the Regulation II text set as the debit cap?** 21 cents plus 5 basis points (hundredths of a percent) of the transaction, plus up to 1 cent for fraud prevention, for issuers with $10 billion or more in assets."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "Treating network fees and interchange as the same money. Interchange goes to the issuer, and network fees go to the network.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Saying the 21-cent debit cap is already gone, or that nothing has changed. The October 2026 ruling against it takes effect only with the court's mandate. On December 10, 2026, the Federal Reserve asked the full court to hear the case again, so the cap still applies for now. Check the docket before you quote it.",
        "tier": "more",
        "part": "trap"
      }
    ],
    "html": "      <div class=\"card\">\n        <div class=\"callout\">\n          <span class=\"label\">In one minute</span>\n          <ul>\n            <li>For most analyst jobs, know only who does what in a card purchase, for a Capital One case: one 2025 Power Day case asked about card authorization. The rest is for a job at a card network, such as Capital One's Global Payment Network team.</li>\n            <li>Capital One completed its all-stock acquisition of Discover on May 18, 2025.</li>\n            <li>Its 2025 10-K says the Global Payment Network includes Discover Network, PULSE, Diners Club International, and Network Partners, and sits in the Consumer Banking segment.</li>\n            <li>In a four-party network the merchant's bank pays interchange to the issuer. In Discover's three-party model the network is also issuer and acquirer, and the 10-K calls the counterpart an issuer rate.</li>\n          </ul>\n        </div>\n        <h3>Who does what in a card purchase <span class=\"tier tier-less\">Less important</span></h3>\n        <p class=\"small muted\">Evidence: one candidate report (a search extract, 2025) describes a Capital One business analyst Power Day case on card authorization, which the candidate found hard without payments experience. No current target job asks about network economics, and the Capital One payments job in the tracker was skipped.</p>\n        <div class=\"tw\"><table>\n          <tr><th>Party</th><th>Role in a card purchase</th></tr>\n          <tr><td>Cardholder</td><td>Pays with the card</td></tr>\n          <tr><td>Issuer</td><td>The cardholder's bank; approves the purchase and earns interchange</td></tr>\n          <tr><td>Network</td><td>Routes the authorization and settlement; sets interchange; earns network fees</td></tr>\n          <tr><td>Acquirer</td><td>The merchant's bank; pays the merchant and charges a merchant discount</td></tr>\n          <tr><td>Merchant</td><td>Accepts the card and pays the merchant discount</td></tr>\n        </table></div>\n        <h3>Regulation II (debit) <span class=\"tier tier-skip\">Can skip</span></h3>\n        <p class=\"small muted\">Evidence: time sensitive, checked 2026-12-23. Only for a payments or card network interview.</p>\n        <p>The rule text, as of December 2026, caps debit interchange for issuers with $10 billion or more in assets at 21 cents plus 5 basis points of the transaction (a basis point is one hundredth of a percent), plus up to 1 cent for fraud prevention. On October 26, 2026 the Eighth Circuit (Corner Post v. Board of Governors, No. 25-3000) affirmed the judgment vacating the 21-cent cap and sent the rule back to the Fed. The <a href=\"https://ecf.ca8.uscourts.gov/opndir/26/10/253000P.pdf\">opinion</a> says it takes effect only when the court issues its mandate, 7 days after the 45-day rehearing deadline or an order denying rehearing. On December 10, 2026, the Fed asked the full court to hear the case again (<a href=\"https://www.consumerfinancemonitor.com/2026/12/24/federal-reserve-seeks-en-banc-rehearing-of-eighth-circuit-decision-invalidating-debit-card-interchange-fee-cap/\">law firm report</a>, December 24, 2026). The mandate waits until the court has decided on that, so the 21-cent cap still applies for now (checked 2026-12-24). The Fed's <a href=\"https://www.federalreserve.gov/apps/proposals/FR-0000-0095-01/details\">2023 proposal</a> to lower the cap to 14.4 cents plus 4.0 basis points plus 1.3 cents is still not final. Say \"the rule text sets\", and check the docket before you quote it. Regulation II covers debit only.</p>\n        <div class=\"callout trap\">\n          <span class=\"label\">Common trap</span>\n          <p>Treating network fees and interchange as the same money. Interchange goes to the issuer; network fees go to the network.</p>\n        </div>\n      </div>\n      <div class=\"card recall\">\n        <h3>Check yourself</h3>\n        <details><summary>A merchant asks to cut the network fee from 0.13% to 0.10%. How much must its volume grow to keep fee revenue flat?</summary><p class=\"ans\">0.13 / 0.10 = 1.3, so 30%.</p></details>\n        <div class=\"row\" style=\"margin-top:0.9rem\"><a class=\"btn primary\" href=\"quiz.html?topics=payments&amp;count=all&amp;start=1\">Quiz me on payments (8 questions) <span class=\"arrow\" aria-hidden=\"true\">→</span></a></div>\n      </div>\n      <div class=\"card learn\" data-media=\"ana-pay\"></div>\n"
  },
  {
    "id": "ana-credit",
    "title": "Credit and fraud risk",
    "roles": [
      "analyst"
    ],
    "topics": [
      "credit"
    ],
    "order": 7,
    "from": "analyst-prep/guide.html#credit",
    "sub": "Freddie Mac's credit risk posting asks for \"credit risk, financial risk, and the mortgage life cycle\", its quantitative posting for EAD, PD, and LGD models, and Affirm's risk posting for tiered cutoffs on fraud models.",
    "when": "About 60 minutes with the quiz",
    "tag": "<span class=\"tag src-advice\">Documented</span>",
    "sources": 0,
    "check": [
      {
        "q": "$300 million pool, PD 1.5%, severity 25%. Expected loss?",
        "a": "$1.125 million."
      },
      {
        "q": "A loan was current in January and paid off in February. Is it in the January-to-February roll rate?",
        "a": "It depends on your definition; say which. With an inner join on February rows it drops out of the base."
      },
      {
        "q": "You raise the fraud score needed to block a payment, so fewer good customers are blocked. What usually happens to recall?",
        "a": "It falls: you block a smaller share of all the fraud."
      }
    ],
    "blocks": [
      {
        "h": "Short answer",
        "ask": "How would you measure the credit risk in a portfolio of loans?",
        "p": "I would start with expected loss, which is the chance of default, times the share lost in a default, times the amount owed at default. Then I would compare vintages, which are loans made in the same period, at the same age. I would also track roll rates, the share of loans that move to a worse late-payment status each month. For new loans, I would look at credit score, loan-to-value and debt-to-income.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "Expected loss is PD x LGD x EAD: the chance of default, the share lost if it defaults, and the amount owed at default.",
          "Compare loan vintages at the same age, such as 12 months after the loans were made, not in the same calendar month.",
          "The roll rate is the share of loans in one delinquency status this month that move to a worse status next month.",
          "LTV (loan-to-value) is the loan divided by the property value, and DTI (debt-to-income) is monthly debt payments divided by gross monthly income.",
          "Under CECL, lenders reserve from day one for the credit losses they expect over the contractual term."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**How would you choose a score cutoff for approving applications?** Compare profit at each cutoff, not only the approval rate. A stricter cutoff approves fewer people and loses less to fraud and defaults.",
          "**What are tiered cutoffs?** More than one threshold, with a middle band sent to review or an extra check. Stripe Radar blocks scores from 75 by default and lets you review 65 to 74.",
          "**How does CLTV differ from LTV?** CLTV is combined loan-to-value. It adds any other loans on the same home.",
          "**What is in Freddie Mac's public loan-level dataset?** Single-family loans from 1999 onward. One file has origination facts such as credit score, LTV and DTI. The other has monthly performance, such as unpaid balance and delinquency status.",
          "**What is precision in fraud blocking?** The share of the payments you blocked that were fraud. Raising the score needed to block a payment usually raises precision."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "Saying risk is improving because the calendar delinquency rate fell. The rate also falls when many new loans enter the book, because new loans have not had time to go late. Compare by vintage.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Picking the cutoff with the highest approval rate. Moving a cutoff trades approvals against losses, so more approvals can mean more fraud and defaults. Compare profit at each cutoff.",
        "tier": "more",
        "part": "trap"
      }
    ],
    "html": "      <div class=\"card\">\n        <div class=\"callout\">\n          <span class=\"label\">In one minute</span>\n          <ul>\n            <li>LTV is loan / value; DTI is monthly debt payments / gross monthly income; credit scores run 300 to 850.</li>\n            <li>Expected loss = PD x LGD x EAD.</li>\n            <li>Compare loan vintages at the same age, not the same calendar month.</li>\n            <li>Under CECL, lenders reserve for expected credit losses over the contractual term from day one.</li>\n            <li>Moving a score cutoff trades approvals against losses. Compare profit at each cutoff, not only the approval rate.</li>\n          </ul>\n        </div>\n        <h3>Core credit measures <span class=\"tier tier-less\">Less important</span></h3>\n        <p class=\"small muted\">Evidence: the Freddie Mac credit risk posting asks for credit risk and the mortgage life cycle, and the quantitative posting for EAD, PD and LGD models. More important if your interview is with a credit risk team.</p>\n        <div class=\"tw\"><table class=\"kv\">\n          <tr><td>LTV and CLTV</td><td>Loan / property value. CLTV (combined LTV) adds any other loans on the same home</td></tr>\n          <tr><td>DTI</td><td>Monthly debt payments / gross monthly income</td></tr>\n          <tr><td>Expected loss</td><td>PD x LGD x EAD: the chance of default x the share lost if it defaults x the amount owed at default</td></tr>\n          <tr><td>Vintage</td><td>Loans made in the same period. Compare vintages at the same age, such as 12 months after the loans were made</td></tr>\n          <tr><td>Roll rate</td><td>The share of loans in one delinquency status this month that move to a worse status next month</td></tr>\n        </table></div>\n        <h3>Fintech fraud and credit cutoffs <span class=\"tier tier-less\">Less important</span></h3>\n        <p class=\"small muted\">Evidence: Affirm's Analyst (Risk and Analytics) <a href=\"https://job-boards.greenhouse.io/affirm/jobs/7808667003\">posting</a> asks for frameworks for tiered cutoffs on fraud models, experiments and dashboards (High). More important if the job is on a fraud or lending risk team; Can skip for Fairfax County, Hilton and ELLKAY.</p>\n        <ul>\n          <li><b>Score cutoff:</b> a model scores each application, and the cutoff decides who is approved. When a high score means low risk, as with a credit score, a higher cutoff approves fewer people and loses less to fraud and defaults. When a high score means high risk, as with Stripe Radar below, it is the other way round. Compare profit, not approvals, at each cutoff.</li>\n          <li><b>Tiered cutoffs:</b> more than one threshold, with a middle band sent to review or to an extra check. Stripe Radar, for example, scores each payment from 0 to 99, blocks 75 and above by default, and lets you send 65 to 74 to a review queue (<a href=\"https://docs.stripe.com/radar/transaction-risk-prevention\">Stripe</a>).</li>\n          <li><b>Precision and recall:</b> of the payments you blocked, the share that were fraud (precision); of all the fraud, the share you blocked (recall). Raising the score needed to block a payment usually raises precision and lowers recall.</li>\n          <li><b>Short loans:</b> pay-over-time loans run for weeks or months, so compare late payments by vintage at the same age. The OCC's <a href=\"https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/credit-card-lending/pub-ch-credit-card.pdf\">credit card handbook</a> calls vintage tables and charts basic tools of portfolio management.</li>\n        </ul>\n        <h3>Freddie Mac's single-family loan-level dataset <span class=\"tier tier-less\">Less important</span></h3>\n        <p class=\"small muted\">Evidence: only for the Freddie Mac credit risk jobs. The facts come from Freddie Mac's own pages.</p>\n        <ul>\n          <li>Public, free with registration, loans from 1999 onward; about 56 million loans through June 30, 2026, per the <a href=\"https://www.freddiemac.com/research/datasets/sf-loanlevel-dataset\">dataset page</a>, which is updated each quarter.</li>\n          <li>Origination file: credit score, LTV, CLTV, DTI, loan purpose, property type. DTI values above 65% are not reported.</li>\n          <li>Monthly performance file: unpaid balance, delinquency status in months, zero balance codes for payoff, short sale, REO (real estate owned: the lender took the home back).</li>\n        </ul>\n        <h3>Credit risk transfer <span class=\"tier tier-skip\">Can skip</span></h3>\n        <p class=\"small muted\">Evidence: no analyst posting or interview account asks about it. Read it only for a capital markets team.</p>\n        <p>Freddie Mac began CRT in 2013. STACR notes and ACIS insurance pass part of the credit risk on reference pools to private investors. The CRT handbook reports more than $115 billion of risk transferred on more than $3.5 trillion of loans as of July 2025.</p>\n        <h3>Regulation and limits <span class=\"tier tier-skip\">Can skip</span></h3>\n        <p class=\"small muted\">Evidence: background only; no account asks for these numbers. They change each year, so check them before you quote them.</p>\n        <div class=\"tw\"><table class=\"kv\">\n          <tr><td>Conforming loan limit</td><td>2027 baseline for one-unit homes: $855,400, up from $832,750 (FHFA, announced 2026-11-24; checked 2026-12-23). FHFA sets a new limit each November</td></tr>\n          <tr><td>Capital</td><td>FHFA's Enterprise Regulatory Capital Framework, final rule December 17, 2020</td></tr>\n          <tr><td>Model risk</td><td>FHFA Advisory Bulletin 2013-07 sets model risk management expectations</td></tr>\n        </table></div>\n        <div class=\"callout trap\">\n          <span class=\"label\">Common trap</span>\n          <p>Reporting a calendar delinquency rate that falls because many new loans entered the book. New loans have not had time to go late; compare by vintage.</p>\n        </div>\n      </div>\n      <div class=\"card recall\">\n        <h3>Check yourself</h3>\n        <details><summary>$300 million pool, PD 1.5%, severity 25%. Expected loss?</summary><p class=\"ans\">$1.125 million.</p></details>\n        <details><summary>A loan was current in January and paid off in February. Is it in the January-to-February roll rate?</summary><p class=\"ans\">It depends on your definition; say which. With an inner join on February rows it drops out of the base.</p></details>\n        <details><summary>You raise the fraud score needed to block a payment, so fewer good customers are blocked. What usually happens to recall?</summary><p class=\"ans\">It falls: you block a smaller share of all the fraud.</p></details>\n        <div class=\"row\" style=\"margin-top:0.9rem\"><a class=\"btn primary\" href=\"quiz.html?topics=credit&amp;count=all&amp;start=1\">Quiz me on credit (19 questions) <span class=\"arrow\" aria-hidden=\"true\">→</span></a></div>\n      </div>\n      <div class=\"card learn\" data-media=\"ana-credit\"></div>\n"
  },
  {
    "id": "ana-gov",
    "title": "Public sector data",
    "roles": [
      "analyst"
    ],
    "topics": [
      "govdata"
    ],
    "order": 10,
    "from": "analyst-prep/guide.html#gov",
    "sub": "Fairfax County's Statistical and Data Specialist II supports Domestic and Sexual Violence Services: Power BI dashboards, grant reporting, data quality, and governance.",
    "when": "About 30 minutes with the quiz",
    "tag": "<span class=\"tag src-emp\">Employer page</span>",
    "sources": 0,
    "check": [
      {
        "q": "ACS margin of error is 900. What is the standard error?",
        "a": "900 / 1.645, about 547."
      },
      {
        "q": "A table hides one ZIP code's count of 3 but shows the row total. What is still wrong?",
        "a": "The 3 is the total minus the other cells. Hide at least one more cell in that row and column, or combine small areas."
      },
      {
        "q": "One district has 120 calls and 40,000 residents. Another has 90 calls and 15,000 residents. Which has the higher rate?",
        "a": "The smaller district. Its rate is 6.0 per 1,000 residents, and the larger district's rate is 3.0 per 1,000."
      }
    ],
    "blocks": [
      {
        "h": "Short answer",
        "ask": "How do you make sure the numbers in a grant report are right before it goes out?",
        "p": "I write down exactly how the funder defines each measure and its dates, and I build the report from the same query or file each time. Then I check that the totals match the source system, that I can explain any big change, and that no small count could identify a person. Last, someone who knows the program reads it before it goes out.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "Each grant defines its own measures, such as what counts as a client served, so I write those definitions and dates down first.",
          "I build the report from the same query or file each time, so anyone can repeat it.",
          "I check that the counts match the source system for the same dates.",
          "I compare each number with last year or last quarter and explain any big jump.",
          "I suppress counts small enough to identify a person, and enough other cells that a total cannot give them away."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**How would you write a one-page memo for a board from a table of numbers?** Read the board's question first. Open with the answer, give two or three numbers behind it, state the limits, and end with a recommendation.",
          "**Calls rose from last month. Is that a trend?** Not yet. Compare with the same month last year first, because the change may be seasonal.",
          "**How does HIPAA let you de-identify data?** In two ways. Safe Harbor removes 18 listed identifiers. The other way is Expert Determination.",
          "**Your own survey shows a change from last year. What do you check first?** Check the response rate, and whether the way the survey was given changed."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "Ranking areas by raw counts. A bigger area can have more calls only because more people live there. Divide by the population and multiply by 1,000, then compare the rates.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Deciding that two American Community Survey (ACS) estimates differ because their intervals do not overlap, or are the same because they do. Overlap is not the test. Test the difference with its own margin of error.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Giving a panel a short answer because an earlier answer touched on it. In a structured panel, each answer is rated on the same scale. Answer every question fully, with its own example.",
        "tier": "more",
        "part": "trap"
      }
    ],
    "html": "      <div class=\"card\">\n        <div class=\"callout\">\n          <span class=\"label\">In one minute</span>\n          <ul>\n            <li>Fairfax County interviews with a panel, usually of three or more, and some selections add an exercise or a written test.</li>\n            <li>Compare rates, not counts: count / population x 1,000.</li>\n            <li>Client data in human services is sensitive. Suppress small counts, and hide enough other cells that a total cannot give them away.</li>\n            <li>Census ACS estimates carry a 90% margin of error. Divide by 1.645 to get the standard error.</li>\n          </ul>\n        </div>\n        <h3>The task after the panel: a one-page memo <span class=\"tier tier-more\">More important</span></h3>\n        <p class=\"small muted\">Evidence: Fairfax County's <a href=\"https://www.fairfaxcounty.gov/hr/hiring-process-overview\">hiring process overview</a> (read 2026-12-23; High), and posting 26-01265, which says \"Panel Interview and may include exercise\" (High). Candidate accounts across all Fairfax jobs describe a timed writing exercise after the panel (1), a written part and a data entry test (1), and questions handed out before the interview (2) (Low to Medium).</p>\n        <p class=\"small\">How the county screens, interviews and hires is in <a href=\"interview.html?guide=oa#county\">County and city jobs: the form is the first test</a>.</p>\n        <div class=\"callout\">\n          <span class=\"label\">Say it in 60 seconds</span>\n          <p><b>You get a table of program numbers and a short time to write a memo for a board. How do you approach it?</b></p>\n          <p>I read the board's question before I read the table, because the memo has to answer it. Then I find the one or two numbers that answer it and turn counts into rates, so areas of different sizes can be compared, such as calls per 1,000 residents. The memo opens with the answer in one sentence, then gives the two or three numbers behind it, each with its unit and dates. Next come the limits: counts too small to show, which I suppress or combine, and survey numbers with their margins of error. It ends with a recommendation or a next step. I keep it to one page of plain words, so a board member gets the point from the first paragraph, and I save a few minutes at the end to check every number against the table.</p>\n        </div>\n        \n        <h3>Rates, small counts and privacy <span class=\"tier tier-more\">More important</span></h3>\n        <p class=\"small muted\">Evidence: posting 26-01265 asks for grant reporting, data quality and governance, and the division serves victims of domestic and sexual violence, so its client data is sensitive. The rules below come from the CDC, the federal statistics committee and HIPAA.</p>\n        <div class=\"tw\"><table class=\"kv\">\n          <tr><td>Rate per 1,000</td><td>Count / population x 1,000. 120 calls in 40,000 residents is 3.0 per 1,000; 90 in 15,000 is 6.0, so the smaller district has the higher rate (<a href=\"https://archive.cdc.gov/www_cdc_gov/csels/dsepd/ss1978/lesson3/section1.html\">CDC</a>)</td></tr>\n          <tr><td>Small cells</td><td>Suppress or combine counts small enough to identify a person</td></tr>\n          <tr><td>Complementary suppression</td><td>When a row or column shows its total, hide at least one more cell in it, or the hidden count is the total minus the rest (<a href=\"https://apps.bea.gov/icsp/fcsm/assets/docs/SPWP22_rev.pdf\">FCSM</a>)</td></tr>\n          <tr><td>De-identification</td><td>HIPAA allows Safe Harbor, which removes 18 listed identifiers (ages over 89, and any year that would reveal them, are removed or grouped as 90 or older), or Expert Determination (<a href=\"https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-C/part-164/subpart-E/section-164.514\">45 CFR 164.514</a>)</td></tr>\n          <tr><td>Seasonality</td><td>Compare with the same month last year before calling a change a trend</td></tr>\n        </table></div>\n        <div class=\"callout\">\n          <span class=\"label\">Say it in 60 seconds</span>\n          <p><b>How do you make sure the numbers in a grant report are right before it goes out?</b></p>\n          <p>First I find out exactly what the funder asks for, because each grant defines its measures, such as what counts as a client served, and over which dates. I write those definitions down and build the report from the same query or file each time, so anyone can repeat it. Then I check it three ways. Totals: do the counts match the source system for the same dates? Change: does each number make sense next to last year or last quarter, and can I explain any big jump? Privacy: are any counts small enough to identify a person, and are they suppressed, along with enough other cells that the totals cannot give them away? Last, someone who knows the program reads it before it goes out, and I keep a note of each check I ran.</p>\n        </div>\n        <p class=\"small\"><b>Key terms:</b> <b>Rate per 1,000</b>: a count divided by the population, times 1,000, so places of different sizes can be compared. <b>Small cell suppression</b>: hiding counts small enough to identify a person. <b>Complementary suppression</b>: hiding extra cells so a hidden count cannot be worked out from a total.</p>\n        <h3>Survey estimates <span class=\"tier tier-less\">Less important</span></h3>\n        <p class=\"small muted\">Evidence: the posting names survey software and the division reports on the county's residents. No account asks for these formulas.</p>\n        <ul>\n          <li>ACS (American Community Survey) estimates are published with a 90% margin of error. The standard error is the margin / 1.645.</li>\n          <li>To compare two estimates, divide the difference by the square root of the sum of the two squared standard errors. If the result, ignoring its sign, is above 1.645, the difference is statistically significant at the 90% confidence level (<a href=\"https://www2.census.gov/programs-surveys/acs/tech_docs/statistical_testing/2025_Instructions_for_Stat_Testing_ACS.pdf\">Census Bureau, 2025 edition</a>).</li>\n          <li>Before reading a change in your own survey, check the response rate and whether the way it was given changed.</li>\n        </ul>\n        <div class=\"callout trap\">\n          <span class=\"label\">Common trap</span>\n          <p>Deciding two ACS estimates differ because their intervals do not overlap, or that they are the same because they do. Test the difference with its own margin of error.</p>\n        </div>\n      </div>\n      <div class=\"card recall\">\n        <h3>Check yourself</h3>\n        <details><summary>ACS margin of error is 900. What is the standard error?</summary><p class=\"ans\">900 / 1.645, about 547.</p></details>\n        <details><summary>A table hides one ZIP code's count of 3 but shows the row total. What is still wrong?</summary><p class=\"ans\">The 3 is the total minus the other cells. Hide at least one more cell in that row and column, or combine small areas.</p></details>\n        <div class=\"row\" style=\"margin-top:0.9rem\"><a class=\"btn primary\" href=\"quiz.html?topics=govdata&amp;count=all&amp;start=1\">Quiz me on public sector data (10 questions) <span class=\"arrow\" aria-hidden=\"true\">→</span></a></div>\n      </div>\n      <div class=\"card learn\" data-media=\"ana-gov\"></div>\n"
  },
  {
    "id": "ana-hiring",
    "title": "Hiring stages by employer",
    "roles": [
      "analyst"
    ],
    "topics": [
      "hiring"
    ],
    "order": 11,
    "from": "analyst-prep/guide.html#hiring",
    "sub": "What each employer says about its own process, and what candidates report. No employer here publishes a scoring rubric or pass mark.",
    "when": "About 15 minutes",
    "sources": 0,
    "check": [
      {
        "q": "Which parts come up in these analyst hiring processes?",
        "a": "Usually a recruiter or HR screen and questions about you. Most employers here also test or ask for SQL, and some add a case or a take-home."
      },
      {
        "q": "What is a one-way video interview, and how long should your answers be for Hilton?",
        "a": "You record answers to questions shown on screen, with no interviewer present. Practice answers that fit into 2 minutes."
      },
      {
        "q": "Which SQL tasks come up most in these interviews?",
        "a": "Totals by group, and ratios. The SQL may be live, in a timed test, or in a take-home."
      }
    ],
    "blocks": [
      {
        "h": "Short answer",
        "ask": "What would you like to know about our interview process?",
        "p": "Yes. What does the technical part look like: a live SQL task, a timed online test, a case or a take-home? How long is it, and who will I talk to? And what is your rule on AI tools?",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "Which kind of technical part: live SQL, a timed online test, a case or a take-home.",
          "How long it is, and who is there.",
          "The rule on AI tools, for each round.",
          "What happens after it, and when they decide."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**Tell me about a time you solved a problem at work.** Answer with one STAR story of your own: situation, task, action, result. Freddie Mac says it does not formally use STAR, but that it can help."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "Assuming every employer has the same rule on AI tools. Navy Federal asks candidates not to use them in interviews. Onebrief's posting expects them for SQL, with checking. When nobody says, ask.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Talking about your resume during a Capital One case. Capital One tells candidates not to. Work on the business problem and its numbers, and end with a recommendation.",
        "tier": "more",
        "part": "trap"
      }
    ],
    "html": "      <div class=\"card\">\n        <div class=\"callout\">\n          <span class=\"label\">In one minute</span>\n          <ul>\n            <li>Almost every analyst process here asks about your past work. Most also test SQL or ask for it, and some add a business case or a take-home. Fairfax County, Navy Federal and Hilton name neither a SQL test nor a case.</li>\n            <li>The first test differs: a timed online test (Capital One), live SQL and pandas coding after a 30-minute intro call (Recidiviz's impact analytics job; other Recidiviz roles may get a take-home instead), a case study or an exercise, sometimes with Python or SQL (Affirm, by 9 candidate accounts that give no order), a panel, usually of three or more, that may add an exercise (Fairfax County), a recorded one-way video (some Hilton jobs), or panel interviews (Navy Federal).</li>\n            <li>The rules differ too. Navy Federal asks candidates not to use AI tools in interviews.</li>\n            <li>Candidate accounts are few, 1 to 9 per employer, so ask the recruiter what the technical part looks like.</li>\n            <li>No employer here publishes a scoring rubric or pass mark.</li>\n          </ul>\n        </div>\n        <h3>The common core <span class=\"tier tier-more\">More important</span></h3>\n        <p class=\"small muted\">Evidence: the official pages of Capital One, Recidiviz, Freddie Mac, Fairfax County and Navy Federal, the Affirm and RVO Health postings, and candidate accounts (1 to 9 per employer, read through search results). The table under Employer by employer gives each source.</p>\n        <ol>\n          <li><b>Screen:</b> a recruiter or HR call about your background, pay and dates. Have a short pitch ready; Navy Federal's guidance suggests an elevator pitch.</li>\n          <li><b>SQL, at most employers here:</b> live, in a timed test, or in a take-home. Totals by group and ratios come up most.</li>\n          <li><b>A case or a take-home, at some:</b> a business problem with numbers that ends in a recommendation. Take-homes are often presented and questioned afterward.</li>\n          <li><b>Questions about you:</b> behavioral questions answered with STAR stories, and why you want this job.</li>\n        </ol>\n        \n        <p class=\"small\"><b>Key terms:</b> <b>Elevator pitch</b>: a summary of who you are that fits into about a minute. <b>Take-home</b>: an exercise you do on your own time and then present. <b>One-way video</b>: you record answers to questions shown on screen, with no interviewer present. <b>Power Day</b>: Capital One's name for its final round of back-to-back interviews.</p>\n        <h3>Employer by employer <span class=\"tier tier-less\">Less important</span></h3>\n        <p class=\"small muted\">Evidence: as listed in each row. Read only the row for your next interview. How sure: High means the employer's own page or posting; Low means one or a few candidate accounts.</p>\n        <div class=\"tw\"><table class=\"stage-table\">\n          <tr><th>Employer</th><th>What it says</th><th>Source and how sure</th></tr>\n          <tr><td>Capital One</td><td>A Virtual Job Tryout by email, 20 to 45 minutes on average, with modules such as Work Your Business Case. Interviews are virtual, on Zoom. Business analysts: a mini case of about 30 minutes, then a virtual Power Day with two or three more cases, a product strategy conversation, one or two job fit interviews, and for most jobs behavioral interviews; some positions add an hour-long knowledge exam. Data analyst candidates describe a timed online test with 1 SQL task and 14 other questions (3 of the 5 accounts that describe a test), a take-home data challenge discussed or presented on Power Day (5 or more; 2 say it is in Python), and a Power Day of two cases, one behavioral round and one data challenge round (4).</td><td><a href=\"https://www.capitalonecareers.com/faq\">FAQ</a> (read 2026-12-23) and <a href=\"https://www.capitalonecareers.com/what-to-expect-during-your-capital-one-interview-students-101\">what to expect</a> (read 2026-12-16): High, though written for students and early-career hiring. Candidate accounts: Medium.</td></tr>\n          <tr><td>Affirm</td><td>The Analyst (Risk and Analytics) posting, on the Trust and Safety team (no longer on Affirm's board on 2026-12-24), covers fraud and identity conversion, tiered cutoffs on fraud models, experiments and dashboards, and asks for fluent SQL and Python. Of 9 candidate accounts (only 3 from 2024 or 2025): a case study (4), a take-home or timed exercise (4), Python (4), SQL (3), slides (2).</td><td><a href=\"https://job-boards.greenhouse.io/affirm/jobs/7808667003\">Posting</a>: High. Accounts: Low to Medium.</td></tr>\n          <tr><td>Recidiviz</td><td>A 30 minute intro call, then a 45 minute technical interview or a take-home with a follow-up interview, then 3 to 4 video interviews about your experience, with structured questions; it varies by role. The data analyst application says the role has live coding interviews in SQL and in Python with pandas.</td><td><a href=\"https://www.recidiviz.org/careers\">Careers page</a> (read 2026-12-23) and the application form: High.</td></tr>\n          <tr><td>RVO Health</td><td>The data analyst posting asks for advanced SQL, BigQuery, dbt or semantic layers, experiments, and LTV, retention and churn, and the application asks whether you can interview in person in Charlotte, NC. One account from April 2026: recruiter, hiring manager, team, a technical interview of average difficulty, and an executive.</td><td><a href=\"https://job-boards.greenhouse.io/rvohealth/jobs/4765429005\">Posting</a>: High. Rounds: Low (1 account).</td></tr>\n          <tr><td>Freddie Mac</td><td>Apply; a Talent Advisor screen; interviews with the hiring leader and team, with technical questions, specific examples, and behavioral questions tied to its values and competencies; a reference check of the finalist, then the offer. It says STAR is not formally used there but can help. 2025 accounts for nearby roles mention live SQL and Python on basic data work, and logistic regression (3).</td><td><a href=\"https://careers.freddiemac.com/us/en/blogarticle/understanding-freddie-macs-recruitment-process\">Recruitment process</a> (read 2026-12-16): High. Accounts: Low.</td></tr>\n          <tr><td>Fairfax County</td><td>Screening in about 10 business days; a Referred List of usually 10 to 15; at least half of the list plus one interviewed, usually by a panel of three or more; some selections add an exercise, written test or performance test; references before an offer and a background check after; 6 to 8 weeks in all. Posting 26-01265 says the panel interview may include an exercise.</td><td><a href=\"https://www.fairfaxcounty.gov/hr/hiring-process-overview\">Hiring process overview</a> (read 2026-12-23): High.</td></tr>\n          <tr><td>Navy Federal</td><td>An assessment, if the job has one, is named in the posting and must be done before the application counts. Recruiting checks the minimum qualifications, and the hiring team picks the interview panel. Some roles have several rounds, by phone, Microsoft Teams or in person. Expect opinion, hypothetical and behavioral questions. It suggests STAR answers and an elevator pitch, asks you to know its mission and values, and asks you not to use AI tools or other outside help.</td><td><a href=\"https://jobs.navyfederal.org/hcmUI/CandidateExperience/en/sites/nfcu/pages/faqs\">FAQ</a> and <a href=\"https://jobs.navyfederal.org/hcmUI/CandidateExperience/en/sites/nfcu/pages/interview-guidance\">interview guidance</a> (both read 2026-12-23): High.</td></tr>\n          <tr><td>Hilton</td><td>The workforce analytics posting requires Excel with pivot tables and VLOOKUP, and prefers Power BI or Tableau, SQL, Power Query and Alteryx. It mentions no coding test. About 7 older accounts for other Hilton analyst jobs describe a recorded one-way video (3, with 5 or 6 questions and about 2 minutes per answer), a recruiter screen (2), and a behavioral talk with the manager (1). Reports on the same video step for other Hilton jobs, mostly from 2016, give 3 to 8 questions, and several give about 3 days to finish it (one gives 7).</td><td><a href=\"https://efet.fa.us2.oraclecloud.com/hcmUI/CandidateExperience/en/sites/CX_1/job/232177\">Posting</a>: High. Accounts: Low.</td></tr>\n        </table></div>\n        <p class=\"small muted\">Cisco's <a href=\"https://careers.cisco.com/global/en/how-we-hire\">how we hire</a> page (read 2026-12-16) lists six general steps that vary by role. The sales operations job it was saved for has closed.</p>\n        <h3>Rules that differ by employer <span class=\"tier tier-more\">More important</span></h3>\n        <p class=\"small muted\">Evidence: Navy Federal's interview guidance (read 2026-12-23; High), Onebrief's BI analyst <a href=\"https://jobs.ashbyhq.com/onebrief/250263de-521e-440a-bc42-7722f75dd75f\">posting</a>, which asks for AI assistants for SQL with verification (High), and Capital One's <a href=\"https://www.capitalonecareers.com/4-tips-to-ace-your-capital-one-case-interview-101-students\">case tips</a>.</p>\n        <ul>\n          <li><b>AI tools:</b> Navy Federal asks candidates not to use them in interviews. Onebrief's posting expects you to use them for SQL and to check the output. When nobody says, ask.</li>\n          <li><b>Cases:</b> Capital One says not to talk about your resume during a case.</li>\n          <li><b>Panels:</b> Recidiviz says it uses structured questions, and Fairfax County interviews with a panel, so answer each question fully with its own example.</li>\n          <li><b>Recorded video:</b> some Hilton jobs start with one, so practice answers that fit into 2 minutes.</li>\n        </ul>\n        \n        <p class=\"small\"><b>Key terms:</b> <b>AI assistant</b>: a tool that drafts text or code from a written request. <b>Verification</b>: checking a result against a trusted number or a count by hand.</p>\n      </div>\n      <div class=\"card learn\" data-media=\"ana-hiring\"></div>\n"
  }
]);

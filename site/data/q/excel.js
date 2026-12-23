// Quiz questions, primary topic Excel. Original practice questions written from the source in s.
// Fields: id, t (primary topic), topics, roles, q, x (exhibit), o (options), a (right option indexes), e (explanation),
// w (why each option is wrong, empty for right ones), s (source), from (old track:id of every source question).
window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
    "id": "ex-01",
    "t": "excel",
    "topics": [
      "excel",
      "analysis"
    ],
    "roles": [
      "analyst",
      "dc-capacity",
      "bi-ae"
    ],
    "imp": {
      "analyst": "more",
      "bi-ae": "less",
      "dc-capacity": "more"
    },
    "q": "A formula `=VLOOKUP(A2, Products!A:C, 3)` returns a price for product IDs that do not exist in the list. Why?",
    "o": [
      "The column number points to the wrong field of the list",
      "The IDs are numbers, and VLOOKUP needs text to look up",
      "VLOOKUP needs the list on the same sheet as the formula",
      "Without a fourth argument, VLOOKUP looks for an approximate match"
    ],
    "a": [
      3
    ],
    "e": "VLOOKUP's range_lookup argument defaults to TRUE, approximate match, which expects a sorted first column and returns the closest value below the lookup value. For IDs, always pass FALSE (or 0) for an exact match, or use XLOOKUP, whose default is exact match.",
    "w": [
      "A wrong column would return the wrong field for real IDs too, not values for missing ones.",
      "Numbers are fine as lookup values.",
      "VLOOKUP can read a range on another sheet.",
      ""
    ],
    "s": "https://support.microsoft.com/en-us/excel/functions/vlookup-function",
    "from": [
      "analyst-prep:ex-01",
      "datacenter-ops-prep:an-03"
    ]
  },
  {
    "id": "ex-02",
    "t": "excel",
    "topics": [
      "excel"
    ],
    "roles": [
      "analyst",
      "bi-ae"
    ],
    "q": "The ID you search by is in column D, and the name you need is in column B, to its left. Which function handles this directly?",
    "o": [
      "XLOOKUP",
      "VLOOKUP",
      "HLOOKUP",
      "SUMIFS"
    ],
    "a": [
      0
    ],
    "e": "XLOOKUP takes a separate lookup array and return array, so the return column can be on either side. Its default is an exact match, and its if_not_found argument sets what to show when nothing matches. INDEX with MATCH also works in any direction.",
    "w": [
      "",
      "VLOOKUP returns only columns to the right of the lookup column.",
      "HLOOKUP searches across a row, not down a column.",
      "SUMIFS adds numbers. It does not return a name."
    ],
    "s": "https://support.microsoft.com/en-us/excel/functions/xlookup-function",
    "from": [
      "analyst-prep:ex-02"
    ],
    "imp": {
      "analyst": "more",
      "bi-ae": "less"
    }
  },
  {
    "id": "ex-04",
    "t": "excel",
    "topics": [
      "excel"
    ],
    "roles": [
      "analyst",
      "bi-ae"
    ],
    "q": "Cell E1 holds a tax rate. You write `=B2*E1` in C2 and fill it down to C100. Rows below 2 show 0. What is the fix?",
    "o": [
      "`=B2*E$1$`",
      "`=$B$2*E1`",
      "`=B2*$E$1`",
      "`=SUM(B2*E1)`"
    ],
    "a": [
      2
    ],
    "e": "A relative reference shifts as you fill, so C3 reads E2, C4 reads E3, and so on, which are empty. Dollar signs make a reference absolute: `$E$1` stays on E1 in every row while B2 still moves. F4 cycles through the reference types.",
    "w": [
      "The dollar sign goes before the column letter and before the row number, not after.",
      "This fixes B2, the part that should move, and leaves E1 free to move.",
      "",
      "SUM does not change how references move."
    ],
    "s": "https://support.microsoft.com/en-us/excel/switch-between-relative-absolute-and-mixed-references",
    "from": [
      "analyst-prep:ex-04"
    ],
    "imp": {
      "analyst": "more",
      "bi-ae": "less"
    }
  },
  {
    "id": "ex-05",
    "t": "excel",
    "topics": [
      "excel"
    ],
    "roles": [
      "analyst",
      "bi-ae"
    ],
    "q": "In `=INDEX(B2:B200, MATCH(G1, D2:D200, 0))`, what does the 0 do?",
    "o": [
      "Returns 0 when nothing is found",
      "Sorts the range first",
      "Starts counting at row 0",
      "Makes MATCH find an exact match"
    ],
    "a": [
      3
    ],
    "e": "MATCH's match_type of 0 finds the first value exactly equal to the lookup value. 1, the default, finds the largest value less than or equal to it and needs a sorted range. -1 finds the smallest value greater than or equal to it.",
    "w": [
      "When nothing matches, MATCH returns #N/A.",
      "MATCH never sorts. The 1 and -1 types assume the data is already sorted.",
      "MATCH returns a position counted from 1.",
      ""
    ],
    "s": "https://support.microsoft.com/en-us/excel/functions/match-function",
    "from": [
      "analyst-prep:ex-05"
    ],
    "imp": {
      "analyst": "less",
      "bi-ae": "less"
    }
  },
  {
    "id": "ex-06",
    "t": "excel",
    "topics": [
      "excel"
    ],
    "roles": [
      "analyst",
      "bi-ae"
    ],
    "q": "A lookup of customer names returns #N/A for rows that look identical on screen. A check with `=LEN(A2)` shows 9 for \"Acme Corp\", which has 9 characters, and 10 in the other table. What is the likely cause and fix?",
    "o": [
      "A space at the end of one name; clean both columns with TRIM",
      "A different font or cell format; give both columns the same one",
      "The lookup range is too small; extend it to the last row",
      "One name comes from a formula; paste both columns as values"
    ],
    "a": [
      0
    ],
    "e": "An extra space is invisible but makes the two texts unequal. TRIM removes spaces from the start and end and reduces runs of spaces inside the text to one. Clean both key columns the same way before you match.",
    "w": [
      "",
      "Fonts and formats do not change the stored value.",
      "A range too small gives #N/A for all keys beyond it, not for keys that look the same.",
      "A lookup compares the results, so it does not matter that a formula made one of them. The extra character would still be there."
    ],
    "s": "https://support.microsoft.com/en-us/excel/functions/trim-function",
    "from": [
      "analyst-prep:ex-06"
    ],
    "imp": {
      "analyst": "less",
      "bi-ae": "less"
    }
  },
  {
    "id": "ex-07",
    "t": "excel",
    "topics": [
      "excel"
    ],
    "roles": [
      "analyst",
      "bi-ae"
    ],
    "q": "A PivotTable shows sales by region. You want each region as a share of all sales. What is the quickest way?",
    "o": [
      "Add a column with each row's share to the source data",
      "Set the value field's Show Values As to % of Grand Total",
      "Divide each cell by the total in the cells next to it",
      "Set the value field's Summarize Values By to Average"
    ],
    "a": [
      1
    ],
    "e": "The Show Values As options in a PivotTable value field compute shares, running totals, and differences without changing the source data. % of Grand Total divides each value by the table total.",
    "w": [
      "This takes longer, and the shares no longer add up to 100% when someone filters the table.",
      "",
      "Manual division breaks when the data refreshes.",
      "That shows the average sale in each region, not its share of the total."
    ],
    "s": "https://support.microsoft.com/en-us/excel/show-different-calculations-in-pivottable-value-fields",
    "from": [
      "analyst-prep:ex-07"
    ],
    "imp": {
      "analyst": "more",
      "bi-ae": "less"
    }
  },
  {
    "id": "ex-08",
    "t": "excel",
    "topics": [
      "excel"
    ],
    "roles": [
      "analyst",
      "bi-ae"
    ],
    "q": "Which formula returns the list of distinct customer IDs in A2:A1000 as a spilled range in current Excel?",
    "o": [
      "`=DISTINCT(A2:A1000)`",
      "`=COUNTIF(A2:A1000, A2)`",
      "`=UNIQUE(A2:A1000)`",
      "`=SORT(A2:A1000)`"
    ],
    "a": [
      2
    ],
    "e": "UNIQUE returns the unique values in a range, and the result spills into as many cells as needed. Data > Remove Duplicates does the same once, but changes the data in place.",
    "w": [
      "Excel has no DISTINCT worksheet function.",
      "COUNTIF counts how often one value appears.",
      "",
      "SORT orders the values but keeps duplicates."
    ],
    "s": "https://support.microsoft.com/en-us/excel/functions/unique-function",
    "from": [
      "analyst-prep:ex-08"
    ],
    "imp": {
      "analyst": "less",
      "bi-ae": "less"
    }
  },
  {
    "id": "ae-ex-01",
    "t": "excel",
    "topics": [
      "excel"
    ],
    "roles": [
      "bi-ae",
      "analyst"
    ],
    "q": "`XLOOKUP` finds a station's city by ID. The station list holds ID S2 twice, with two different cities. What happens?",
    "o": [
      "It returns the first match, with no warning",
      "It returns an error",
      "It returns both cities",
      "It returns the newest of the two cities, by date"
    ],
    "a": [
      0
    ],
    "e": "A repeated ID gives you one answer, and it may be the wrong one. Check first with `COUNTIF`, or remove the repeats. In SQL the same mistake shows up as extra rows. In Excel it stays hidden.",
    "w": [
      "",
      "It returns an error only when nothing matches.",
      "It returns one match.",
      "It does not know which one is newer."
    ],
    "s": "https://support.microsoft.com/en-us/excel/functions/xlookup-function",
    "from": [
      "bi-ae:ae-ex-01"
    ],
    "imp": {
      "analyst": "less",
      "bi-ae": "less"
    }
  },
  {
    "id": "ae-ex-02",
    "t": "excel",
    "topics": [
      "excel"
    ],
    "roles": [
      "bi-ae",
      "analyst"
    ],
    "q": "Every month you clean the same export: delete two columns, fix the dates, remove test rows. What saves the most time and mistakes?",
    "o": [
      "A written checklist for doing it by hand",
      "A second person who repeats the work",
      "Copying last month's formulas into the new file and checking the totals",
      "Power Query steps that you refresh with the new file"
    ],
    "a": [
      3
    ],
    "e": "Power Query records the steps once and runs them again on each new file, in the same order. You can also read the list of steps, so someone else can check them.",
    "w": [
      "Better than nothing, but a step still gets skipped sooner or later.",
      "That doubles the time.",
      "Ranges move, and nobody notices when a formula covers too few rows.",
      ""
    ],
    "s": "https://support.microsoft.com/en-us/excel/about-power-query-in-excel",
    "from": [
      "bi-ae:ae-ex-02"
    ],
    "imp": {
      "bi-ae": "less",
      "analyst": "less"
    }
  },
  {
    "id": "ana-ex-01",
    "t": "excel",
    "topics": [
      "excel"
    ],
    "roles": [
      "analyst"
    ],
    "q": "Commission tiers start at 0, 10,000 and 50,000 in A2:A4, with rates of 2%, 3% and 4% in B2:B4. Sales of 23,500 are in D2. Which formula returns the right rate, 3%?",
    "o": [
      "`=XLOOKUP(D2, A2:A4, B2:B4)`",
      "`=XLOOKUP(D2, A2:A4, B2:B4, , -1)`",
      "`=XLOOKUP(D2, A2:A4, B2:B4, , 1)`",
      "`=XLOOKUP(D2, B2:B4, A2:A4, , -1)`"
    ],
    "a": [
      1
    ],
    "e": "XLOOKUP's fifth argument, match_mode, decides what happens when there is no exact match. The default, 0, is exact match only, so 23,500 returns #N/A. Match mode -1 returns the exact match or, if there is none, the next smaller item: 10,000, so 3%. Match mode 1 takes the next larger item instead. Microsoft's own tax rate example uses 1 because its table lists each bracket by its top income. This table lists each tier by its starting amount, so -1 fits.",
    "w": [
      "The default match mode is exact match, so 23,500 finds nothing and returns #N/A.",
      "",
      "Match mode 1 takes the next larger item, 50,000, which gives 4%.",
      "The arrays are swapped: this looks for 23,500 among the rates."
    ],
    "s": "https://support.microsoft.com/en-us/excel/functions/xlookup-function",
    "from": [
      "analyst-interview:ana-ex-01"
    ],
    "imp": {
      "analyst": "less"
    }
  },
  {
    "id": "ana-ex-02",
    "t": "excel",
    "topics": [
      "excel"
    ],
    "roles": [
      "analyst"
    ],
    "q": "Sales amounts are in C2:C500, regions in B2:B500 and dates in A2:A500. Which formula totals East sales on or after the date in F1?",
    "o": [
      "`=SUMIFS(C2:C500, B2:B500, \"East\", A2:A500, \">=F1\")`",
      "`=SUMIFS(C2:C500, B2:B500, \"East\", A2:A500, \">=\"&F1)`",
      "`=SUMIF(B2:B500, \"East\", C2:C500, A2:A500, \">=\"&F1)`",
      "`=SUMIFS(A2:A500, B2:B500, \"East\", C2:C500, \">=\"&F1)`"
    ],
    "a": [
      1
    ],
    "e": "SUMIFS takes the range to add first, then pairs of a range to test and its condition. A condition with a comparison sign goes in double quotation marks. To compare with the value in a cell, join the sign and the cell with &, as Microsoft's SUMIF example does with `\">\" & C2`. Inside the quotation marks, F1 is only text.",
    "w": [
      "Inside the quotation marks, F1 is the text \"F1\", not the date in cell F1. Join the sign to the cell with &.",
      "",
      "SUMIF takes one condition, and its range to add comes last. Use SUMIFS for two conditions.",
      "The first range must be the one to add (C), and the date condition must test the dates (A)."
    ],
    "s": "https://support.microsoft.com/en-us/excel/functions/sumif-function",
    "from": [
      "analyst-interview:ana-ex-02"
    ],
    "imp": {
      "analyst": "more"
    }
  },
  {
    "id": "ana-ex-03",
    "t": "excel",
    "topics": [
      "excel"
    ],
    "roles": [
      "analyst"
    ],
    "q": "Rates run across row 1 (B1:F1), and amounts run down column A (A2:A20). You write one formula in B2, amount times rate, and fill it right and down. Which formula works in every cell?",
    "o": [
      "`=A2*B1`",
      "`=$A$2*$B$1`",
      "`=$A2*B$1`",
      "`=A$2*$B1`"
    ],
    "a": [
      2
    ],
    "e": "A dollar sign fixes the part it stands in front of. $A2 keeps column A as you fill right, and lets the row change as you fill down. B$1 keeps row 1 as you fill down, and lets the column change as you fill right. Microsoft's table shows the same: copied two rows down and two columns right, A$1 becomes C$1 and $A1 becomes $A3. In Excel for Windows, pressing F4 while the reference is selected cycles through the four forms.",
    "w": [
      "Both references move: filled right, A2 becomes B2, and filled down, B1 becomes B2.",
      "Fully fixed, so every cell shows the same product, A2 times B1.",
      "",
      "This locks the wrong parts: the row of the amount and the column of the rate."
    ],
    "s": "https://support.microsoft.com/en-us/excel/switch-between-relative-absolute-and-mixed-references",
    "from": [
      "analyst-interview:ana-ex-03"
    ],
    "imp": {
      "analyst": "less"
    }
  },
  {
    "id": "ana-ex-04",
    "t": "excel",
    "topics": [
      "excel"
    ],
    "roles": [
      "analyst"
    ],
    "q": "Your PivotTable's source is the range A1:F500. This week you pasted 60 new rows below it, in rows 501 to 560, and clicked Refresh. The totals did not change. Why?",
    "o": [
      "Refresh does not read pasted data",
      "PivotTables update only when you reopen the file",
      "The source range still ends at row 500. Turn the data into an Excel table, or change the source, so new rows are included when you refresh",
      "The new rows must be sorted first"
    ],
    "a": [
      2
    ],
    "e": "A PivotTable reads the source range it was built on, so rows pasted below that range are left out, even after Refresh. Microsoft advises formatting the data as a table: rows added to a table are included automatically when you refresh. In most Excel versions you still have to refresh after any change. Newer Microsoft 365 builds, only in the Insider program as of December 2026, add Auto Refresh for data in the same workbook.",
    "w": [
      "Refresh reads whatever is in the source range, pasted or typed. The new rows are outside it.",
      "Refresh updates the PivotTable at once. Refresh on open is an option, not the only way.",
      "",
      "Order does not matter to a PivotTable."
    ],
    "s": "https://support.microsoft.com/en-us/excel/get-started/create-a-pivottable-to-analyze-worksheet-data",
    "from": [
      "analyst-interview:ana-ex-04"
    ],
    "imp": {
      "analyst": "more"
    }
  },
  {
    "id": "ana-ex-05",
    "t": "excel",
    "topics": [
      "excel"
    ],
    "roles": [
      "analyst"
    ],
    "q": "A SUM of an imported amount column gives a total far below what you expected. Many of the cells are left-aligned and show a small green triangle. What is the likely cause, and the fix?",
    "o": [
      "The column is formatted as Currency; change it to General",
      "The amounts are numbers stored as text, which SUM skips; convert them with Convert to Number or VALUE",
      "Some rows are hidden, and SUM skips hidden rows",
      "SUM cannot add more than 255 numbers"
    ],
    "a": [
      1
    ],
    "e": "Left alignment and the green triangle are Excel's signs of numbers stored as text. SUM ignores text inside a range, so those rows drop out of the total without any error. Select the cells and choose Convert to Number from the error indicator, or use VALUE in a helper column and paste the results back as values. To check, compare `=COUNT(C2:C500)`, which counts only real numbers, with `=COUNTA(C2:C500)`, which counts every filled cell.",
    "w": [
      "A format changes how a number looks, not whether SUM adds it.",
      "",
      "SUM adds hidden rows too. SUBTOTAL and AGGREGATE are the functions that can skip them.",
      "SUM takes up to 255 arguments, but one range argument can hold many more cells."
    ],
    "s": "https://support.microsoft.com/en-us/excel/convert-numbers-stored-as-text-to-numbers-in-excel",
    "from": [
      "analyst-interview:ana-ex-05"
    ],
    "imp": {
      "analyst": "more"
    }
  },
  {
    "id": "ana-ex-06",
    "t": "excel",
    "topics": [
      "excel"
    ],
    "roles": [
      "analyst"
    ],
    "q": "You must combine 24 monthly CSV exports of 150,000 rows each, then refresh the result every month. What is the best approach in Excel?",
    "o": [
      "Paste all of them into one worksheet",
      "Split them across four worksheets and add formulas that total across the sheets",
      "Append them with Power Query and load the result into the Data Model, or use a database, because 3.6 million rows do not fit on one worksheet",
      "Ask for the data as one PDF report instead"
    ],
    "a": [
      2
    ],
    "e": "A worksheet holds at most 1,048,576 rows by 16,384 columns, and 24 x 150,000 = 3.6 million rows. Power Query can append tables that share the same columns, and it records each step, so the next refresh repeats them. In 64-bit Excel the Data Model has no fixed size limit beyond your computer's memory, and you can build a PivotTable on it. When the data keeps growing, or several people need it, a database queried with SQL is the better home.",
    "w": [
      "A worksheet holds at most 1,048,576 rows. 24 x 150,000 = 3.6 million.",
      "It would fit, but every monthly refresh means pasting and checking by hand, and totals across sheets are easy to break.",
      "",
      "A PDF cannot be analyzed or refreshed."
    ],
    "s": "https://support.microsoft.com/en-us/excel/excel-specifications-and-limits",
    "from": [
      "analyst-interview:ana-ex-06"
    ],
    "imp": {
      "analyst": "less"
    }
  },
  {
    "id": "ops-ex-01",
    "t": "excel",
    "topics": [
      "excel"
    ],
    "roles": [
      "analyst",
      "solutions"
    ],
    "q": "Column A holds owner names written last name first, such as \"Lee, Dana\". In Excel for Microsoft 365, which formula puts the last name and the first name in two cells side by side?",
    "o": [
      "`=TEXTSPLIT(A2, \", \")`",
      "`=TEXTSPLIT(A2, , \", \")`",
      "`=TEXTSPLIT(A2, \",\")`",
      "`=TEXTSPLIT(\", \", A2)`"
    ],
    "a": [
      0
    ],
    "e": "TEXTSPLIT(text, col_delimiter, [row_delimiter], ...) splits the text wherever the column delimiter appears and spills the parts across columns. Here the delimiter is the comma and the space together, so neither part keeps a stray space. Microsoft lists TEXTSPLIT for Excel for Microsoft 365, Excel for the web and Excel 2024, but not for Excel 2021, so ask which version the test uses.",
    "w": [
      "",
      "The empty second argument puts \", \" in the row delimiter's place, so the parts spill down into rows, not across columns.",
      "This splits at the comma alone, so the first name keeps a space at its start: \" Dana\".",
      "The text to split comes first, then the delimiter."
    ],
    "s": "https://support.microsoft.com/en-us/excel/functions/textsplit-function",
    "from": [
      "qbank-2026-12-23:ops-ex-01"
    ],
    "imp": {
      "analyst": "more",
      "solutions": "less"
    }
  },
  {
    "id": "ops-ex-02",
    "t": "excel",
    "topics": [
      "excel"
    ],
    "roles": [
      "analyst",
      "solutions"
    ],
    "q": "A2 holds the date 3 March 2026. A report needs it written as 2026-03-03. Which formula does that?",
    "o": [
      "`=TEXT(A2, \"yyyy-mm-dd\")`",
      "`=TEXT(A2, \"dd-mm-yyyy\")`",
      "`=TEXT(A2, \"mmm d, yyyy\")`",
      "`=TEXT(\"yyyy-mm-dd\", A2)`"
    ],
    "a": [
      0
    ],
    "e": "TEXT(value, format_text) shows a value in the format you give. In a date format, yyyy is the year in four digits, mm the month in two digits and dd the day in two digits. The result is text, which can make it hard to use in later calculations, so keep the real date in its own column for sorting and math.",
    "w": [
      "",
      "This puts the day first: 03-03-2026.",
      "mmm gives the short month name: Mar 3, 2026.",
      "The value comes first, then the format code in quotes."
    ],
    "s": "https://support.microsoft.com/en-us/excel/functions/text-function",
    "from": [
      "qbank-2026-12-23:ops-ex-02"
    ],
    "imp": {
      "analyst": "more",
      "solutions": "less"
    }
  },
  {
    "id": "ops-ex-03",
    "t": "excel",
    "topics": [
      "excel"
    ],
    "roles": [
      "analyst",
      "solutions"
    ],
    "q": "You select A2:F200, one open deal per row, and add a conditional formatting rule that should color the whole row when the close date in column C has passed. Which formula does that?",
    "o": [
      "`=$C2<TODAY()`",
      "`=C2<TODAY()`",
      "`=$C$2<TODAY()`",
      "`=$C2>TODAY()`"
    ],
    "a": [
      0
    ],
    "e": "A formula rule starts with = and must return TRUE or FALSE. The $ before C keeps every cell in the row looking at column C, and the row number without a $ changes from row to row. TODAY() gives today's date, so the rule is TRUE for close dates in the past.",
    "w": [
      "",
      "Without the $, the column moves as the rule goes across the row: for B2 it checks D2, so only the cells in column A check the close date.",
      "With a $ on the row too, every row checks C2, so all rows get colored or none do.",
      "This colors the deals whose close date is still ahead."
    ],
    "s": "https://support.microsoft.com/en-us/office/use-formulas-to-apply-conditional-formatting-fed60dfa-1d3f-4e13-9ecb-f1951ff89d7f",
    "from": [
      "qbank-2026-12-23:ops-ex-03"
    ],
    "imp": {
      "analyst": "more",
      "solutions": "less"
    }
  },
  {
    "id": "ops-ex-04",
    "t": "excel",
    "topics": [
      "excel"
    ],
    "roles": [
      "analyst",
      "solutions"
    ],
    "q": "Column B holds each deal's region, and column C its amount. Which formula returns the largest amount in the West region?",
    "o": [
      "`=MAXIFS(C:C, B:B, \"West\")`",
      "`=MAXIFS(B:B, C:C, \"West\")`",
      "`=MAX(C:C)`",
      "`=MINIFS(C:C, B:B, \"West\")`"
    ],
    "a": [
      0
    ],
    "e": "MAXIFS(max_range, criteria_range1, criteria1, ...) returns the largest value in max_range among the rows that meet every condition, and MINIFS returns the smallest. The ranges must have the same size and shape, or the result is #VALUE!. If no row matches, both return 0, so a 0 can mean there are no West deals, not a deal worth nothing.",
    "w": [
      "",
      "The range to take the largest value from comes first. Swapped, the formula looks for West among the amounts, finds none, and returns 0.",
      "MAX takes no condition, so it returns the largest amount in all regions.",
      "MINIFS returns the smallest amount in the West, not the largest."
    ],
    "s": "https://support.microsoft.com/en-us/excel/functions/maxifs-function",
    "from": [
      "qbank-2026-12-23:ops-ex-04"
    ],
    "imp": {
      "analyst": "more",
      "solutions": "less"
    }
  },
  {
    "id": "ops-ex-05",
    "t": "excel",
    "topics": [
      "excel"
    ],
    "roles": [
      "analyst",
      "solutions"
    ],
    "q": "You record a macro that formats rows 2 to 201 of this week's export. Next week's export has 260 rows. What happens when you run the macro on it?",
    "o": [
      "It formats rows 2 to 201 only, because a recorded macro runs on the range it was recorded on",
      "It finds the new rows and formats all 260",
      "It stops with an error, because a recorded macro runs only once",
      "It deletes rows 202 to 260"
    ],
    "a": [
      0
    ],
    "e": "The macro recorder writes each step you take as VBA code (Visual Basic for Applications, Excel's programming language). A macro recorded on a range runs only on the cells in that range, so rows added later are left out. To keep the code with the file, save it as a macro-enabled workbook (.xlsm), because a .xlsx workbook can't store VBA code.",
    "w": [
      "",
      "The recorder repeats the exact range it saw. It doesn't look for new rows.",
      "A recorded macro can run as often as you like.",
      "A formatting macro changes only the cells it recorded. It doesn't delete anything."
    ],
    "s": "https://support.microsoft.com/en-us/office/automate-tasks-with-the-macro-recorder-974ef220-f716-4e01-b015-3ea70e64937b",
    "from": [
      "qbank-2026-12-23:ops-ex-05"
    ],
    "imp": {
      "analyst": "less",
      "solutions": "less"
    }
  },
  {
    "id": "ops-ex-06",
    "t": "excel",
    "topics": [
      "excel"
    ],
    "roles": [
      "analyst",
      "solutions"
    ],
    "q": "Your version of Excel has no TEXTSPLIT. Column A holds names such as \"Dana Lee\": first name, a space, then last name, with no middle names. How do you split them into two columns?",
    "o": [
      "Select the column, then Data, Text to Columns, Delimited, tick Space, choose a Destination, and Finish",
      "Select the column, then Data, Text to Columns, Delimited, tick Comma, and Finish",
      "Select the column, then Data, Text to Columns, Fixed width, with one break after the fifth character",
      "Select the column, then Home, Wrap Text"
    ],
    "a": [
      0
    ],
    "e": "The Convert Text to Columns Wizard splits each cell wherever a delimiter you choose appears, and here the delimiter is the space. The Destination is where the split data appears: pick empty columns, so the original names stay as they are.",
    "w": [
      "",
      "These names have no comma, so nothing would split. The delimiter here is the space.",
      "Fixed width cuts every name at the same place, but first names have different lengths.",
      "Wrap Text shows long text on several lines inside one cell. It doesn't split it."
    ],
    "s": "https://support.microsoft.com/en-us/office/split-text-into-different-columns-30b14928-5550-41f5-97ca-7a3e9c363ed7",
    "from": [
      "qbank-2026-12-23:ops-ex-06"
    ],
    "imp": {
      "analyst": "less",
      "solutions": "less"
    }
  }
]);

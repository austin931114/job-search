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
    ],
    "imp": {
      "analyst": "more",
      "bi-ae": "less"
    }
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
      "bi-ae": "less"
    }
  }
]);

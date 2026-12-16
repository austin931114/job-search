// Quiz questions, primary topic Power BI and Tableau. Original practice questions written from the source in s.
// Fields: id, t (primary topic), topics, roles, q, x (exhibit), o (options), a (right option indexes), e (explanation),
// w (why each option is wrong, empty for right ones), s (source), from (old track:id of every source question).
window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
    "id": "bi-01",
    "t": "bi",
    "topics": [
      "bi"
    ],
    "roles": [
      "analyst"
    ],
    "q": "In a star schema for card transactions, which table is the fact table?",
    "o": [
      "Customer, with one row per customer and their attributes",
      "Merchant category, with one row per category",
      "Date, with one row per calendar day",
      "Transactions, with one row per purchase holding date, customer, and merchant keys and the amount"
    ],
    "a": [
      3
    ],
    "e": "Microsoft's star schema guidance classifies each table as a dimension or a fact. Facts store events or observations, with keys to the dimensions and numeric columns to summarize. Dimensions describe the business entities and supply the columns you filter and group by.",
    "w": [
      "Customer describes an entity. It is a dimension.",
      "A category list describes merchants. It is a dimension.",
      "Date is the most common dimension.",
      ""
    ],
    "s": "https://learn.microsoft.com/en-us/power-bi/guidance/star-schema",
    "from": [
      "analyst-prep:bi-01"
    ]
  },
  {
    "id": "bi-02",
    "t": "bi",
    "topics": [
      "bi"
    ],
    "roles": [
      "analyst"
    ],
    "q": "In a Power BI model, a one-to-many relationship links Product to Sales. Which side is the dimension?",
    "o": [
      "The one side, Product",
      "The many side, Sales",
      "Neither; Power BI has no dimensions",
      "Whichever table is larger"
    ],
    "a": [
      0
    ],
    "e": "Microsoft notes that table type is not a setting in Power BI. In a one-to-many relationship, the one side is always the dimension and the many side is always the fact.",
    "w": [
      "",
      "Sales, the many side, is the fact table.",
      "Power BI guidance is built on dimensions and facts.",
      "Size often matches, but the relationship decides it."
    ],
    "s": "https://learn.microsoft.com/en-us/power-bi/guidance/star-schema",
    "from": [
      "analyst-prep:bi-02"
    ]
  },
  {
    "id": "bi-03",
    "t": "bi",
    "topics": [
      "bi"
    ],
    "roles": [
      "analyst"
    ],
    "q": "What is the main difference between a calculated column and a measure in Power BI?",
    "o": [
      "They are the same thing with different names",
      "A calculated column is computed for each row at refresh and stored; a measure is computed at query time in the filter context of the visual",
      "A measure is stored; a calculated column is computed when you click",
      "Only measures use DAX"
    ],
    "a": [
      1
    ],
    "e": "A calculated column takes storage and holds one value per row, so it suits values you filter or group by. A measure is evaluated when a visual asks for it, in that visual's filter context, and its values are never stored. Totals and ratios belong in measures.",
    "w": [
      "They differ in when they compute and what they return.",
      "",
      "This reverses the two.",
      "Both are written in DAX."
    ],
    "s": "https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-calculations-options",
    "from": [
      "analyst-prep:bi-03"
    ]
  },
  {
    "id": "bi-04",
    "t": "bi",
    "topics": [
      "bi"
    ],
    "roles": [
      "analyst"
    ],
    "q": "Which DAX measure shows each region's sales as a share of all regions, even when the visual is split by region?",
    "o": [
      "`DIVIDE([Sales], [Sales])`",
      "`[Sales] / COUNTROWS(Region)`",
      "`DIVIDE([Sales], CALCULATE([Sales], ALL(Region)))`",
      "`SUM(Sales[Amount]) * 100`"
    ],
    "a": [
      2
    ],
    "e": "CALCULATE evaluates an expression in a changed filter context. `ALL(Region)` removes the region filter, so the denominator is total sales while the numerator keeps the current region. DIVIDE handles a zero denominator.",
    "w": [
      "Both parts see the same filter, so this is always 1.",
      "Dividing by the number of regions gives an average, not a share.",
      "",
      "This scales the total. It does not divide by anything."
    ],
    "s": "https://learn.microsoft.com/en-us/dax/calculate-function-dax",
    "from": [
      "analyst-prep:bi-04"
    ]
  },
  {
    "id": "bi-05",
    "t": "bi",
    "topics": [
      "bi"
    ],
    "roles": [
      "analyst"
    ],
    "q": "A date table relates to Orders on both order date and ship date. Only one of the two relationships can be active. How do you compute shipped sales by ship date?",
    "o": [
      "Delete the order date relationship",
      "Merge the date columns",
      "Make both relationships active",
      "Write a measure that uses CALCULATE with USERELATIONSHIP on the ship date relationship, or add a second date table"
    ],
    "a": [
      3
    ],
    "e": "Power BI allows one active relationship between two tables. An inactive one can be used in a single measure with USERELATIONSHIP. Microsoft's guidance also suggests a separate date table for each role.",
    "w": [
      "That breaks every report that uses order date.",
      "Order date and ship date are different facts. Merging them loses one.",
      "Only one relationship between two tables can be active.",
      ""
    ],
    "s": "https://learn.microsoft.com/en-us/power-bi/guidance/star-schema",
    "from": [
      "analyst-prep:bi-05"
    ]
  },
  {
    "id": "bi-06",
    "t": "bi",
    "topics": [
      "bi"
    ],
    "roles": [
      "analyst"
    ],
    "q": "A customer dimension must keep each customer's old address on past transactions after they move. Which design keeps that history?",
    "o": [
      "Type 2 slowly changing dimension: add a new row with a surrogate key and validity dates",
      "Type 1 slowly changing dimension: overwrite the address",
      "Delete the old row",
      "Store the address in the fact table only"
    ],
    "a": [
      0
    ],
    "e": "A Type 2 dimension keeps a version of the member for each change, with a surrogate key and start and end dates, so old facts point to the old version. A Type 1 dimension overwrites the row and keeps only the latest values.",
    "w": [
      "",
      "Type 1 loses the old address.",
      "Deleting breaks the old transactions' link.",
      "Copying attributes into every fact row bloats the fact table and is not a dimension design."
    ],
    "s": "https://learn.microsoft.com/en-us/power-bi/guidance/star-schema",
    "from": [
      "analyst-prep:bi-06"
    ]
  },
  {
    "id": "bi-07",
    "t": "bi",
    "topics": [
      "bi"
    ],
    "roles": [
      "analyst"
    ],
    "q": "In Tableau, what does `{FIXED [Customer ID] : MIN([Order Date])}` return?",
    "o": [
      "The earliest order date in the whole data set",
      "Each customer's first order date, whatever dimensions are in the view",
      "The order date of the current row",
      "The number of orders per customer"
    ],
    "a": [
      1
    ],
    "e": "A FIXED level of detail expression computes at the dimensions you name, here Customer ID, regardless of the view. It is the usual way to find a cohort date. FIXED is computed before dimension filters, so to filter it, make the filter a context filter.",
    "w": [
      "Without a dimension inside FIXED it would be the whole data set. Here it is per customer.",
      "",
      "MIN at the customer level is the first date, not the current row's date.",
      "That would need COUNTD of order ID."
    ],
    "s": "https://help.tableau.com/current/pro/desktop/en-us/calculations_calculatedfields_lod_overview.htm",
    "from": [
      "analyst-prep:bi-07"
    ]
  },
  {
    "id": "bi-08",
    "t": "bi",
    "topics": [
      "bi"
    ],
    "roles": [
      "analyst"
    ],
    "q": "A measure `Sales per Customer = [Sales] / [Customers]` shows an error in months with no customers. Which DAX function is built for this?",
    "o": [
      "IFERROR",
      "SUMX",
      "DIVIDE, which returns blank or an alternate result when the denominator is zero",
      "RELATED"
    ],
    "a": [
      2
    ],
    "e": "DIVIDE(numerator, denominator, alternate) returns the alternate result, or blank by default, when the denominator is 0. Microsoft recommends it over the / operator for that reason.",
    "w": [
      "IFERROR exists in DAX, but DIVIDE handles this case directly and runs faster.",
      "SUMX iterates a table. It does not guard a division.",
      "",
      "RELATED fetches a value from a related table."
    ],
    "s": "https://learn.microsoft.com/en-us/dax/divide-function-dax",
    "from": [
      "analyst-prep:bi-08"
    ]
  }
]);

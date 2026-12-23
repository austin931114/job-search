// Scenario items of type script: exercises in pandas and plain Python for data and analytics roles.
// The plain Python model answers (area Python) were run with Python 3, and result is what they printed.
// The pandas answers (area pandas) were checked against the pandas 3.x documentation at pandas.pydata.org
// but not run, because pandas is not installed on the computer that wrote them. Their result is the output
// that the documented behavior gives, and e says so.
// checks: {label, re} must match, {label, not} must not match; cs makes a pattern case-sensitive.
// setup: commands that create the files of the exhibit. An exercise with several files gets a folder of its own.
window.SCEN = (window.SCEN || []).concat([
  {
    "id": "pd-01",
    "type": "script",
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "imp": {
      "data-ai": "more",
      "bi-ae": "more"
    },
    "topics": [
      "python"
    ],
    "area": "pandas",
    "level": "Easy",
    "title": "The regions add up to less than the total",
    "scenario": "A dashboard shows revenue by region from `df.groupby(\"region\")[\"amount\"].sum()`. The regions add up to 9,400, but `df[\"amount\"].sum()`, the total of the whole column, is 10,000. Find where the 600 went. Then change `by_region.py` so that the regions add up to the total, the missing part shows as a line of its own, and the script prints both totals so that you can compare them.",
    "exhibit": "$ cat orders.csv\norder_id,region,amount\n1,East,2500\n2,West,1800\n3,,400\n4,East,1200\n5,North,2100\n6,West,1800\n7,,200\n\n$ cat by_region.py\nimport pandas as pd\n\ndf = pd.read_csv(\"orders.csv\")\nby_region = df.groupby(\"region\")[\"amount\"].sum()\nprint(by_region.sum(), df[\"amount\"].sum())\n\n$ python3 by_region.py\n9400 10000",
    "setup": "mkdir -p ~/practice && cd ~/practice\ncat > orders.csv <<'EOF'\norder_id,region,amount\n1,East,2500\n2,West,1800\n3,,400\n4,East,1200\n5,North,2100\n6,West,1800\n7,,200\nEOF\ncat > by_region.py <<'EOF'\nimport pandas as pd\n\ndf = pd.read_csv(\"orders.csv\")\nby_region = df.groupby(\"region\")[\"amount\"].sum()\nprint(by_region.sum(), df[\"amount\"].sum())\nEOF",
    "hint": "Look at the rows that have no region. What does `groupby` do with a row whose key is missing, if you pass no option?",
    "checks": [
      {
        "label": "Keeps the rows with no region",
        "re": "dropna\\s*=\\s*False|fillna"
      },
      {
        "label": "Compares with the total of the whole column",
        "re": "\\[[\"']amount[\"']\\]\\.sum\\(\\)|\\.amount\\.sum\\(\\)"
      },
      {
        "label": "Doesn't delete the rows with no region",
        "not": "\\.dropna\\("
      }
    ],
    "model": "import pandas as pd\n\ndf = pd.read_csv(\"orders.csv\")\nby_region = df.groupby(\"region\", dropna=False)[\"amount\"].sum()\nfor region, total in by_region.items():\n    print(\"(no region)\" if pd.isna(region) else region, total)\nprint(\"regions:\", by_region.sum(), \"column:\", df[\"amount\"].sum())",
    "result": "East 3700\nNorth 2100\nWest 3600\n(no region) 600\nregions: 10000 column: 10000",
    "e": "`groupby` leaves out every row whose key is missing, unless you pass `dropna=False`. There is no error and no warning: orders 3 and 7, 400 + 200 = 600, are simply in no group. With `dropna=False` they form a group of their own, which the pandas docs print last, as NaN (missing). Filling the region first, for example with `fillna(\"(no region)\")`, works too. Either way, show the line: a dashboard that hides 6% of the revenue will never match finance. The outputs in this exercise follow the documented behavior of pandas 3; they were not run.",
    "rubric": [
      "Did you compare the two totals before and after your change?",
      "Would you ask the team that sends the data why 2 of 7 orders have no region?"
    ],
    "src": "https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.groupby.html",
    "from": [
      "data-ai-verify:pd-01"
    ]
  },
  {
    "id": "pd-02",
    "type": "script",
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "imp": {
      "data-ai": "less",
      "bi-ae": "less"
    },
    "topics": [
      "python"
    ],
    "area": "pandas",
    "level": "Easy",
    "title": "A store with no data shows 0 sales",
    "scenario": "Every store sends a daily sales file, and a job builds `weekly.csv` from them: one row per day and one column per store. This week the files of store south never arrived, so its cells are empty. The weekly report adds up each column with `week.sum()` and shows 0.00 for south, so nobody notices that the files are missing. Change `report.py` so that a store with no numbers at all shows NO DATA, while a real 0.00, such as east's on 16 December, still counts as a value.",
    "exhibit": "$ cat weekly.csv\nday,north,south,east\n2026-12-14,1200.50,,830.00\n2026-12-15,980.25,,910.75\n2026-12-16,1105.00,,0.00\n\n$ cat report.py\nimport pandas as pd\n\nweek = pd.read_csv(\"weekly.csv\", index_col=\"day\")\nfor store, total in week.sum().items():\n    print(store, f\"{total:.2f}\")\n\n$ python3 report.py\nnorth 3285.75\nsouth 0.00\neast 1740.75",
    "setup": "mkdir -p ~/practice && cd ~/practice\ncat > weekly.csv <<'EOF'\nday,north,south,east\n2026-12-14,1200.50,,830.00\n2026-12-15,980.25,,910.75\n2026-12-16,1105.00,,0.00\nEOF\ncat > report.py <<'EOF'\nimport pandas as pd\n\nweek = pd.read_csv(\"weekly.csv\", index_col=\"day\")\nfor store, total in week.sum().items():\n    print(store, f\"{total:.2f}\")\nEOF",
    "hint": "How many real numbers does a column need before its sum means anything? `sum` has an option for that.",
    "checks": [
      {
        "label": "Asks for at least one real value",
        "re": "min_count\\s*=\\s*[1-9]|\\.count\\(\\)|notna\\(\\)\\.(any|sum)|isna\\(\\)\\.all"
      },
      {
        "label": "Prints the missing store as missing, not as a number",
        "re": "isna|isnull|notna|notnull|NO DATA"
      },
      {
        "label": "Doesn't turn the empty cells into zeros",
        "not": "fillna\\(\\s*0"
      }
    ],
    "model": "import pandas as pd\n\nweek = pd.read_csv(\"weekly.csv\", index_col=\"day\")\nfor store, total in week.sum(min_count=1).items():\n    print(store, \"NO DATA\" if pd.isna(total) else f\"{total:.2f}\")",
    "result": "north 3285.75\nsouth NO DATA\neast 1740.75",
    "e": "By default the sum of a column with no real values is 0, the same as the sum of nothing. `min_count=1` says that at least one real value is needed, so the sum for south becomes NaN (missing), and the report can say so. `skipna=False` is not the fix: it would turn north into NaN as soon as north missed a single day. East's 0.00 is a real value, so it still counts. The outputs in this exercise follow the documented behavior of pandas 3; they were not run.",
    "rubric": [
      "Did you say what the report should show when a store misses only one day?",
      "Who would you tell about the missing files, and how soon?"
    ],
    "src": "https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.sum.html",
    "from": [
      "data-ai-verify:pd-02"
    ]
  },
  {
    "id": "pd-03",
    "type": "script",
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "imp": {
      "data-ai": "more",
      "bi-ae": "more"
    },
    "topics": [
      "python"
    ],
    "area": "pandas",
    "level": "Medium",
    "title": "Orders with no customer get the test account's name",
    "scenario": "Finance asks how many orders have no known customer, and how much money they bring in. `orphans.py` says 1 order and 50. But the test account, a fake customer that the shop uses for checks, now has three orders, and nobody buys with that account. Find why, fix `orphans.py`, and print the right count and amount. Prove the fix with `indicator=True`: this merge option adds a column `_merge` that says where each row was found, `left_only`, `right_only` or `both`. A left merge, `how=\"left\"`, keeps every row of the left table, here `orders`.",
    "exhibit": "$ cat orders.csv\norder_id,customer_id,amount\n1,101,40\n2,,25\n3,102,60\n4,,15\n5,103,30\n6,,20\n7,104,50\n\n$ cat customers.csv\ncustomer_id,name\n101,Ana Lopez\n102,Ben Okafor\n,TEST ACCOUNT\n103,Chen Wei\n\n$ cat orphans.py\nimport pandas as pd\n\norders = pd.read_csv(\"orders.csv\")\ncustomers = pd.read_csv(\"customers.csv\")\nmerged = orders.merge(customers, on=\"customer_id\", how=\"left\")\nno_customer = merged[merged[\"name\"].isna()]\nprint(\"orders without a customer:\", len(no_customer))\nprint(\"their amount:\", no_customer[\"amount\"].sum())\n\n$ python3 orphans.py\norders without a customer: 1\ntheir amount: 50",
    "setup": "mkdir -p ~/practice && cd ~/practice\ncat > orders.csv <<'EOF'\norder_id,customer_id,amount\n1,101,40\n2,,25\n3,102,60\n4,,15\n5,103,30\n6,,20\n7,104,50\nEOF\ncat > customers.csv <<'EOF'\ncustomer_id,name\n101,Ana Lopez\n102,Ben Okafor\n,TEST ACCOUNT\n103,Chen Wei\nEOF\ncat > orphans.py <<'EOF'\nimport pandas as pd\n\norders = pd.read_csv(\"orders.csv\")\ncustomers = pd.read_csv(\"customers.csv\")\nmerged = orders.merge(customers, on=\"customer_id\", how=\"left\")\nno_customer = merged[merged[\"name\"].isna()]\nprint(\"orders without a customer:\", len(no_customer))\nprint(\"their amount:\", no_customer[\"amount\"].sum())\nEOF",
    "hint": "Look at the rows with an empty `customer_id`, in both files. Does pandas treat two empty keys the way SQL treats two NULLs, its missing values?",
    "checks": [
      {
        "label": "Removes the customer row with no id, or stops empty keys from matching",
        "re": "dropna|notna\\(\\)|notnull\\(\\)|customer_id[\"']\\]\\.(isna|isnull)\\(\\)|fillna"
      },
      {
        "label": "Keeps every order with a left merge",
        "re": "how\\s*=\\s*[\"']left[\"']"
      },
      {
        "label": "Adds the `_merge` column with `indicator=True`",
        "re": "indicator\\s*=\\s*True"
      },
      {
        "label": "Counts the orders marked `left_only`",
        "re": "left_only"
      }
    ],
    "model": "import pandas as pd\n\norders = pd.read_csv(\"orders.csv\")\ncustomers = pd.read_csv(\"customers.csv\")\n\n# A customer row without an id can't be anybody's customer.\ncustomers = customers.dropna(subset=[\"customer_id\"])\n\nmerged = orders.merge(customers, on=\"customer_id\", how=\"left\",\n                      validate=\"many_to_one\", indicator=True)\nno_customer = merged[merged[\"_merge\"] == \"left_only\"]\nprint(\"orders without a customer:\", len(no_customer))\nprint(\"their amount:\", no_customer[\"amount\"].sum())\nprint(\"orders on the test account:\", (merged[\"name\"] == \"TEST ACCOUNT\").sum())",
    "result": "orders without a customer: 4\ntheir amount: 110\norders on the test account: 0",
    "e": "pandas matches rows whose key is empty on both sides. The merge docs warn about it, because SQL never does: in SQL, NULL = NULL is not true, so a join leaves such rows unmatched. Here orders 2, 4 and 6 found the test row and took its name, and only order 7 (customer 104, who is not in the file) looked unmatched. Dropping the customer row without an id fixes it. Then `indicator=True` marks 4 orders as `left_only`: 25 + 15 + 20 + 50 = 110. The empty cells also turn `customer_id` into decimals, such as 101.0, because a plain integer column can't hold a missing value. The outputs in this exercise follow the documented behavior of pandas 3; they were not run.",
    "rubric": [
      "Did you look at the rows with an empty `customer_id` before you changed any code?",
      "Can you say why the same join in SQL would give 4 orders?",
      "Would you also ask why three orders have no customer id at all?"
    ],
    "src": "https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.merge.html",
    "from": [
      "data-ai-verify:pd-03"
    ]
  },
  {
    "id": "pd-04",
    "type": "script",
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "imp": {
      "data-ai": "more",
      "bi-ae": "more"
    },
    "topics": [
      "python"
    ],
    "area": "pandas",
    "level": "Medium",
    "title": "Check two files before you load them",
    "scenario": "Before the nightly load, a script should compare `orders.csv` with `customers.csv`. Write `check_load.py`. It prints how many orders have a customer id that `customers.csv` doesn't have, and how many customers have no order. If a customer id appears twice in `customers.csv`, it stops at once with a clear message and exit code 1, because a repeated customer would count each of that customer's orders twice in the load. Use one merge. An outer merge, `how=\"outer\"`, keeps the rows of both tables. `indicator=True` adds a column `_merge` that says where each row was found: `left_only`, `right_only` or `both`. `validate` checks the keys and raises `MergeError`, an error that stops the script, when the check fails.",
    "exhibit": "$ cat orders.csv\norder_id,customer_id,amount\n1,101,40\n2,102,25\n3,101,60\n4,105,15\n5,103,30\n6,106,20\n\n$ cat customers.csv\ncustomer_id,name\n101,Ana Lopez\n102,Ben Okafor\n103,Chen Wei\n104,Dana Fox",
    "setup": "mkdir -p ~/practice && cd ~/practice\ncat > orders.csv <<'EOF'\norder_id,customer_id,amount\n1,101,40\n2,102,25\n3,101,60\n4,105,15\n5,103,30\n6,106,20\nEOF\ncat > customers.csv <<'EOF'\ncustomer_id,name\n101,Ana Lopez\n102,Ben Okafor\n103,Chen Wei\n104,Dana Fox\nEOF",
    "hint": "Which file must have unique ids, orders or customers? That decides the value of `validate`. To test the stop, add a second line for customer 102 and run the script again.",
    "checks": [
      {
        "label": "Marks where each row was found",
        "re": "indicator\\s*=\\s*(True|[\"'])"
      },
      {
        "label": "Counts both kinds of rows without a match",
        "re": "(left_only|isin)[\\s\\S]*(right_only|isin)"
      },
      {
        "label": "Checks that each customer id appears once",
        "re": "validate\\s*=\\s*[\"'](many_to_one|m:1|one_to_one|1:1)[\"']|duplicated\\(|is_unique|value_counts\\("
      },
      {
        "label": "Stops with a message and a failing exit code",
        "re": "sys\\.exit|raise\\s|exit\\("
      },
      {
        "label": "Keeps the rows without a match from both files",
        "re": "how\\s*=\\s*[\"']outer[\"']|isin\\("
      }
    ],
    "model": "import sys\n\nimport pandas as pd\n\norders = pd.read_csv(\"orders.csv\")\ncustomers = pd.read_csv(\"customers.csv\")\n\ntry:\n    both = orders.merge(customers, on=\"customer_id\", how=\"outer\",\n                        validate=\"many_to_one\", indicator=True)\nexcept pd.errors.MergeError:\n    repeated = customers.loc[customers[\"customer_id\"].duplicated(), \"customer_id\"]\n    sys.exit(\"stopped: customer_id \" + \", \".join(map(str, repeated)) + \" repeats in customers.csv\")\n\nprint(\"orders with no customer:\", (both[\"_merge\"] == \"left_only\").sum())\nprint(\"customers with no orders:\", (both[\"_merge\"] == \"right_only\").sum())",
    "result": "$ python3 check_load.py\norders with no customer: 2\ncustomers with no orders: 1\n$ echo \"102,Ben Okafor\" >> customers.csv\n$ python3 check_load.py\nstopped: customer_id 102 repeats in customers.csv",
    "e": "`validate=\"many_to_one\"` checks that the keys on the right side, `customers`, are unique. `orders` may repeat a customer, so `one_to_one` would stop on good data. A failed check raises `MergeError`, so no row is joined and nothing is counted twice. In the outer merge, the `left_only` rows are orders 4 and 6 (customers 105 and 106), and the one `right_only` row is customer 104. `sys.exit` with a text prints the text as an error and ends with exit code 1, so the scheduler, the tool that starts the nightly job, sees the failure. The outputs in this exercise follow the documented behavior of pandas 3; they were not run.",
    "rubric": [
      "Did you test the stop with a repeated id, and look at the exit code with `echo $?`?",
      "Would you stop the load for orders without a customer too, or only report them? Say why."
    ],
    "src": "https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.merge.html",
    "from": [
      "data-ai-verify:pd-04"
    ]
  },
  {
    "id": "pd-05",
    "type": "script",
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "imp": {
      "data-ai": "more",
      "bi-ae": "more"
    },
    "topics": [
      "python"
    ],
    "area": "pandas",
    "level": "Medium",
    "title": "The pivot shows averages",
    "scenario": "A teammate built a table of revenue, one row per month and one column per region, with `pivot_table`. Next to finance's report it looks too small: October East shows 1000, and finance says 2000. A second teammate tried `pivot` on the same file and got an error. Explain both. Then fix `table.py` so that each cell is the revenue of that month and region, and print a check that the table adds up to the file.",
    "exhibit": "$ cat sales.csv\nmonth,region,revenue\n2026-10,East,1200\n2026-10,East,800\n2026-10,West,500\n2026-11,East,900\n2026-11,West,700\n2026-11,West,1300\n\n$ cat table.py\nimport pandas as pd\n\nsales = pd.read_csv(\"sales.csv\")\ntable = sales.pivot_table(index=\"month\", columns=\"region\", values=\"revenue\")\nfor month, row in table.iterrows():\n    print(month, \"East\", int(row[\"East\"]), \"West\", int(row[\"West\"]))\n\n$ python3 table.py\n2026-10 East 1000 West 500\n2026-11 East 900 West 1000\n\n>>> sales.pivot(index=\"month\", columns=\"region\", values=\"revenue\")\nTraceback (most recent call last):\n   ...\nValueError: Index contains duplicate entries, cannot reshape",
    "setup": "mkdir -p ~/practice && cd ~/practice\ncat > sales.csv <<'EOF'\nmonth,region,revenue\n2026-10,East,1200\n2026-10,East,800\n2026-10,West,500\n2026-11,East,900\n2026-11,West,700\n2026-11,West,1300\nEOF\ncat > table.py <<'EOF'\nimport pandas as pd\n\nsales = pd.read_csv(\"sales.csv\")\ntable = sales.pivot_table(index=\"month\", columns=\"region\", values=\"revenue\")\nfor month, row in table.iterrows():\n    print(month, \"East\", int(row[\"East\"]), \"West\", int(row[\"West\"]))\nEOF",
    "hint": "Count the rows for October East. What does `pivot_table` do with two values for one cell when you name no function, and what can `pivot` do with them?",
    "checks": [
      {
        "label": "Adds the values up instead of averaging them",
        "re": "aggfunc\\s*=\\s*[\"']?(sum|np\\.sum)|groupby\\([\\s\\S]*\\.sum\\("
      },
      {
        "label": "Compares the table with the total of the file",
        "re": "\\[[\"']revenue[\"']\\]\\.sum\\(\\)|\\.revenue\\.sum\\(\\)|margins\\s*=\\s*True"
      },
      {
        "label": "Doesn't keep the average",
        "not": "aggfunc\\s*=\\s*[\"']mean"
      }
    ],
    "model": "import pandas as pd\n\nsales = pd.read_csv(\"sales.csv\")\ntable = sales.pivot_table(index=\"month\", columns=\"region\", values=\"revenue\", aggfunc=\"sum\")\nfor month, row in table.iterrows():\n    print(month, \"East\", int(row[\"East\"]), \"West\", int(row[\"West\"]))\nprint(\"table:\", int(table.sum().sum()), \"file:\", int(sales[\"revenue\"].sum()))",
    "result": "2026-10 East 2000 West 500\n2026-11 East 900 West 2000\ntable: 5400 file: 5400",
    "e": "`pivot_table` takes the mean of each cell unless `aggfunc` names another function, so the two October East orders, 1200 and 800, became their average, 1000. `pivot` only reshapes: it puts each value in its cell and adds up nothing, so when two rows share a month and a region it raises `ValueError` instead of choosing one. Its docs point you to `pivot_table` when you need to aggregate, that is, to combine several rows into one value. A table of sales almost always needs `aggfunc=\"sum\"`, and its total should equal the total of the file. The outputs in this exercise follow the documented behavior of pandas 3; they were not run.",
    "rubric": [
      "Did you count the rows behind one cell before you changed the code?",
      "Can you name a pivot where the average is right, such as the average order value?"
    ],
    "src": "https://pandas.pydata.org/docs/reference/api/pandas.pivot_table.html",
    "from": [
      "data-ai-verify:pd-05"
    ]
  },
  {
    "id": "pd-06",
    "type": "script",
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "imp": {
      "data-ai": "more",
      "bi-ae": "more"
    },
    "topics": [
      "python"
    ],
    "area": "pandas",
    "level": "Medium",
    "title": "Empty orders count as items after explode",
    "scenario": "`orders.jsonl` holds one order per line, and each order has a list of `items`. Two orders have an empty list: they were cancelled before anything was packed. The report gives each item a row of its own with `explode` and counts the rows, so it says that 8 items were sold. Counted by hand, it is 6. Fix `items.py` so that it prints the number of orders, the number of orders with at least one item, and the number of items sold.",
    "exhibit": "$ cat orders.jsonl\n{\"order_id\": 1, \"items\": [\"tea\", \"mug\"]}\n{\"order_id\": 2, \"items\": []}\n{\"order_id\": 3, \"items\": [\"tea\"]}\n{\"order_id\": 4, \"items\": [\"kettle\", \"tea\", \"filter\"]}\n{\"order_id\": 5, \"items\": []}\n\n$ cat items.py\nimport pandas as pd\n\norders = pd.read_json(\"orders.jsonl\", lines=True)\nlines = orders.explode(\"items\")\nprint(\"orders:\", lines[\"order_id\"].nunique())\nprint(\"items sold:\", len(lines))\n\n$ python3 items.py\norders: 5\nitems sold: 8",
    "setup": "mkdir -p ~/practice && cd ~/practice\ncat > orders.jsonl <<'EOF'\n{\"order_id\": 1, \"items\": [\"tea\", \"mug\"]}\n{\"order_id\": 2, \"items\": []}\n{\"order_id\": 3, \"items\": [\"tea\"]}\n{\"order_id\": 4, \"items\": [\"kettle\", \"tea\", \"filter\"]}\n{\"order_id\": 5, \"items\": []}\nEOF\ncat > items.py <<'EOF'\nimport pandas as pd\n\norders = pd.read_json(\"orders.jsonl\", lines=True)\nlines = orders.explode(\"items\")\nprint(\"orders:\", lines[\"order_id\"].nunique())\nprint(\"items sold:\", len(lines))\nEOF",
    "hint": "Print `lines` and look at orders 2 and 5. What does `explode` make of an empty list?",
    "checks": [
      {
        "label": "Leaves out the rows that the empty lists became",
        "re": "dropna|notna|notnull|\\.count\\(\\)|str\\.len\\(\\)|isna|isnull"
      },
      {
        "label": "Counts orders by their id, not by rows",
        "re": "nunique|drop_duplicates|unique\\(\\)|len\\(\\s*orders\\s*\\)"
      }
    ],
    "model": "import pandas as pd\n\norders = pd.read_json(\"orders.jsonl\", lines=True)\nlines = orders.explode(\"items\", ignore_index=True)\nsold = lines.dropna(subset=[\"items\"])\nprint(\"orders:\", orders[\"order_id\"].nunique())\nprint(\"orders with items:\", sold[\"order_id\"].nunique())\nprint(\"items sold:\", len(sold))",
    "result": "orders: 5\norders with items: 3\nitems sold: 6",
    "e": "`explode` gives each element of a list a row of its own and repeats the other columns. An empty list doesn't disappear: it becomes one row whose item is NaN (missing), so orders 2 and 5 added two rows that are not items. The new rows also repeat the index, the row labels of the table, unless you pass `ignore_index=True`; a later join on the index would then match one order several times. Count the items on the rows where the item is not missing, and count orders by their id. The outputs in this exercise follow the documented behavior of pandas 3; they were not run.",
    "rubric": [
      "Did you print the exploded rows before you counted them?",
      "What should the report say about the cancelled orders?"
    ],
    "src": "https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.explode.html",
    "from": [
      "data-ai-verify:pd-06"
    ]
  },
  {
    "id": "pd-07",
    "type": "script",
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "imp": {
      "data-ai": "more",
      "bi-ae": "more"
    },
    "topics": [
      "python"
    ],
    "area": "pandas",
    "level": "Medium",
    "title": "\"N/A\" was an answer",
    "scenario": "A survey asked customers how their plan changed this year. In the export, `N/A` is an answer: it means \"no change\". An empty cell means that the person skipped the question. `shares.py` reads the file with `read_csv` and says that 60% upgraded and nobody kept their plan. Fix the read so that only empty cells are missing. Then print the share of each answer among the people who answered, in percent with one decimal, and the number of people who skipped.",
    "exhibit": "$ cat survey.csv\nresponse_id,plan_change\n1,upgrade\n2,N/A\n3,downgrade\n4,N/A\n5,upgrade\n6,\n7,N/A\n8,upgrade\n9,downgrade\n10,N/A\n\n$ cat shares.py\nimport pandas as pd\n\nsurvey = pd.read_csv(\"survey.csv\")\nshares = survey[\"plan_change\"].value_counts(normalize=True) * 100\nfor answer, pct in shares.items():\n    print(answer, round(pct, 1))\n\n$ python3 shares.py\nupgrade 60.0\ndowngrade 40.0",
    "setup": "mkdir -p ~/practice && cd ~/practice\ncat > survey.csv <<'EOF'\nresponse_id,plan_change\n1,upgrade\n2,N/A\n3,downgrade\n4,N/A\n5,upgrade\n6,\n7,N/A\n8,upgrade\n9,downgrade\n10,N/A\nEOF\ncat > shares.py <<'EOF'\nimport pandas as pd\n\nsurvey = pd.read_csv(\"survey.csv\")\nshares = survey[\"plan_change\"].value_counts(normalize=True) * 100\nfor answer, pct in shares.items():\n    print(answer, round(pct, 1))\nEOF",
    "hint": "Which strings does `read_csv` turn into missing values before your code sees them? It has an option that switches that list off.",
    "checks": [
      {
        "label": "Switches off the default list of missing-value strings",
        "re": "keep_default_na\\s*=\\s*False|na_filter\\s*=\\s*False"
      },
      {
        "label": "Still reads an empty cell as missing",
        "re": "na_values|replace\\(\\s*[\"']{2}|==\\s*[\"']{2}|isna|isnull"
      }
    ],
    "model": "import pandas as pd\n\nsurvey = pd.read_csv(\"survey.csv\", keep_default_na=False, na_values=[\"\"])\nanswers = survey[\"plan_change\"].replace({\"N/A\": \"no change\"})\nshares = answers.value_counts(normalize=True) * 100\nfor answer, pct in shares.items():\n    print(answer, round(pct, 1))\nprint(\"skipped:\", answers.isna().sum())",
    "result": "no change 44.4\nupgrade 33.3\ndowngrade 22.2\nskipped: 1",
    "e": "By default `read_csv` reads the empty string and a list of strings such as \"NaN\", \"N/A\", \"NA\" and \"NULL\" as missing. So four real answers became missing values, and `value_counts`, which leaves missing values out by default, divided by 5 people instead of 9. `keep_default_na=False` switches the list off, and `na_values=[\"\"]` makes the empty cell missing again. `dtype=str` would not help: the docs say that a dtype doesn't change which values are read as missing. The outputs in this exercise follow the documented behavior of pandas 3; they were not run.",
    "rubric": [
      "Did you count the lines of the file by hand before you trusted a share?",
      "Should the share be of the 9 people who answered or of all 10? Say which, and why."
    ],
    "src": "https://pandas.pydata.org/docs/reference/api/pandas.read_csv.html",
    "from": [
      "data-ai-verify:pd-07"
    ]
  },
  {
    "id": "pd-08",
    "type": "script",
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "imp": {
      "data-ai": "less",
      "bi-ae": "less"
    },
    "topics": [
      "python"
    ],
    "area": "pandas",
    "level": "Medium",
    "title": "Debug: event keys 1,000 times smaller after the pandas 3 upgrade",
    "scenario": "A job turns the time of each event into a whole number and uses it as a key to find the event in an older table. Since the move from pandas 2.2 to pandas 3, no key matches, and every new key is exactly 1,000 times smaller than the old one. There was no error and no warning. Find the cause, and fix `keys.py` so that it writes the same keys as before, with the unit written in the code.",
    "exhibit": "$ cat events.csv\nevent_id,created_at\ne1,2026-12-01 08:00:00\ne2,2026-12-01 08:00:05\n\n$ cat keys.py\nimport pandas as pd\n\nevents = pd.read_csv(\"events.csv\")\ncreated = pd.to_datetime(events[\"created_at\"])\nevents[\"event_key\"] = created.astype(\"int64\")\nprint(created.dtype)\nprint(events[\"event_key\"].tolist())\n\nwith pandas 2.2 it printed:\ndatetime64[ns]\n[1796112000000000000, 1796112005000000000]\n\nwith pandas 3 it prints:\ndatetime64[us]\n[1796112000000000, 1796112005000000]",
    "setup": "mkdir -p ~/practice && cd ~/practice\ncat > events.csv <<'EOF'\nevent_id,created_at\ne1,2026-12-01 08:00:00\ne2,2026-12-01 08:00:05\nEOF\ncat > keys.py <<'EOF'\nimport pandas as pd\n\nevents = pd.read_csv(\"events.csv\")\ncreated = pd.to_datetime(events[\"created_at\"])\nevents[\"event_key\"] = created.astype(\"int64\")\nprint(created.dtype)\nprint(events[\"event_key\"].tolist())\nEOF",
    "hint": "Compare the first lines of the two outputs: `ns` means nanoseconds and `us` microseconds. How many nanoseconds are in a microsecond?",
    "checks": [
      {
        "label": "Sets the unit before it turns the time into a number",
        "re": "as_unit\\(\\s*[\"']ns[\"']\\s*\\)|astype\\(\\s*[\"']datetime64\\[ns\\][\"']\\s*\\)|Timedelta\\("
      },
      {
        "label": "Still writes whole numbers",
        "re": "int64|//"
      }
    ],
    "model": "import pandas as pd\n\nevents = pd.read_csv(\"events.csv\")\ncreated = pd.to_datetime(events[\"created_at\"]).dt.as_unit(\"ns\")\nevents[\"event_key\"] = created.astype(\"int64\")\nprint(created.dtype)\nprint(events[\"event_key\"].tolist())",
    "result": "datetime64[ns]\n[1796112000000000000, 1796112005000000000]",
    "e": "Since pandas 3.0, reading times from text gives microsecond resolution, `datetime64[us]`, where pandas 2 gave nanoseconds. Resolution is the smallest step of time that the column stores. The times are the same, but `astype(\"int64\")` counts in the unit of the column, so each number is 1,000 times smaller. The pandas 3.0 release notes name this exact case and advise setting the unit with `as_unit()` before you turn times into integers. For a new key, choose the unit on purpose, for example seconds, and put it in the column name. The outputs in this exercise follow the pandas 3.0 release notes; they were not run.",
    "rubric": [
      "Did you compare the dtypes, not only the numbers?",
      "Where else could the same change hide, for example in files written with these keys?"
    ],
    "src": "https://pandas.pydata.org/docs/whatsnew/v3.0.0.html",
    "from": [
      "data-ai-verify:pd-08"
    ]
  },
  {
    "id": "pd-09",
    "type": "script",
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "imp": {
      "data-ai": "more",
      "bi-ae": "more"
    },
    "topics": [
      "python"
    ],
    "area": "pandas",
    "level": "Medium",
    "title": "Debug a failing test: the oldest change wins",
    "scenario": "A small project keeps the newest email address of each customer. `load.py` reads `changes.csv`, `transform.py` holds `latest_per_customer`, and `test_transform.py` holds a test that fails. The setup puts the four files in a folder of their own, `~/practice/latest`. Read the test first, run it with `python3 -m unittest`, and fix `transform.py`. Then add a test for two changes of one customer at the same minute, where the later line in the file wins, and make it pass. At the end this prints the three newest addresses:\npython3 -c \"from load import load_changes; from transform import latest_per_customer; print(sorted(latest_per_customer(load_changes('changes.csv'))['email']))\"",
    "exhibit": "$ cat changes.csv\ncustomer_id,email,updated_at\n1,ana@old.test,2026-12-01 09:00\n2,ben@shop.test,2026-12-03 10:00\n1,ana@new.test,2026-12-05 08:30\n3,cy@first.test,2026-12-07 12:00\n3,cy@second.test,2026-12-07 12:00\n\n$ cat load.py\nimport pandas as pd\n\n\ndef load_changes(path):\n    changes = pd.read_csv(path)\n    changes[\"updated_at\"] = pd.to_datetime(changes[\"updated_at\"])\n    return changes\n\n$ cat transform.py\ndef latest_per_customer(changes):\n    \"\"\"Keep the newest change for each customer.\"\"\"\n    ordered = changes.sort_values(\"updated_at\")\n    return ordered.drop_duplicates(\"customer_id\")\n\n$ cat test_transform.py\nimport unittest\n\nimport pandas as pd\n\nfrom transform import latest_per_customer\n\n\ndef changes(rows):\n    df = pd.DataFrame(rows, columns=[\"customer_id\", \"email\", \"updated_at\"])\n    df[\"updated_at\"] = pd.to_datetime(df[\"updated_at\"])\n    return df\n\n\nclass LatestPerCustomerTest(unittest.TestCase):\n    def test_keeps_the_newest_change(self):\n        got = latest_per_customer(changes([\n            (1, \"ana@old.test\", \"2026-12-01 09:00\"),\n            (2, \"ben@shop.test\", \"2026-12-03 10:00\"),\n            (1, \"ana@new.test\", \"2026-12-05 08:30\"),\n        ]))\n        self.assertEqual(sorted(zip(got[\"customer_id\"].tolist(), got[\"email\"].tolist())),\n                         [(1, \"ana@new.test\"), (2, \"ben@shop.test\")])\n\n$ python3 -m unittest\nF\n======================================================================\nFAIL: test_keeps_the_newest_change (test_transform.LatestPerCustomerTest.test_keeps_the_newest_change)\n...\nAssertionError: Lists differ: [(1, 'ana@old.test'), (2, 'ben@shop.test')] != [(1, 'ana@new.test'), (2, 'ben@shop.test')]\n...\nFAILED (failures=1)",
    "setup": "mkdir -p ~/practice/latest && cd ~/practice/latest\ncat > changes.csv <<'EOF'\ncustomer_id,email,updated_at\n1,ana@old.test,2026-12-01 09:00\n2,ben@shop.test,2026-12-03 10:00\n1,ana@new.test,2026-12-05 08:30\n3,cy@first.test,2026-12-07 12:00\n3,cy@second.test,2026-12-07 12:00\nEOF\ncat > load.py <<'EOF'\nimport pandas as pd\n\n\ndef load_changes(path):\n    changes = pd.read_csv(path)\n    changes[\"updated_at\"] = pd.to_datetime(changes[\"updated_at\"])\n    return changes\nEOF\ncat > transform.py <<'EOF'\ndef latest_per_customer(changes):\n    \"\"\"Keep the newest change for each customer.\"\"\"\n    ordered = changes.sort_values(\"updated_at\")\n    return ordered.drop_duplicates(\"customer_id\")\nEOF\ncat > test_transform.py <<'EOF'\nimport unittest\n\nimport pandas as pd\n\nfrom transform import latest_per_customer\n\n\ndef changes(rows):\n    df = pd.DataFrame(rows, columns=[\"customer_id\", \"email\", \"updated_at\"])\n    df[\"updated_at\"] = pd.to_datetime(df[\"updated_at\"])\n    return df\n\n\nclass LatestPerCustomerTest(unittest.TestCase):\n    def test_keeps_the_newest_change(self):\n        got = latest_per_customer(changes([\n            (1, \"ana@old.test\", \"2026-12-01 09:00\"),\n            (2, \"ben@shop.test\", \"2026-12-03 10:00\"),\n            (1, \"ana@new.test\", \"2026-12-05 08:30\"),\n        ]))\n        self.assertEqual(sorted(zip(got[\"customer_id\"].tolist(), got[\"email\"].tolist())),\n                         [(1, \"ana@new.test\"), (2, \"ben@shop.test\")])\nEOF",
    "hint": "The test wants the newest row. After a sort that puts the oldest first, which row of each customer does `drop_duplicates` keep if you pass no option? And when two rows have the same time, what decides their order after a sort?",
    "checks": [
      {
        "label": "Keeps the newest row of each customer",
        "re": "keep\\s*=\\s*[\"']last[\"']|ascending\\s*=\\s*False|idxmax|tail\\(\\s*1\\s*\\)|\\.last\\(\\)|nlargest"
      },
      {
        "label": "Makes the order of equal times explicit",
        "re": "kind\\s*=\\s*[\"'](stable|mergesort)[\"']|sort_values\\(\\s*\\[|by\\s*=\\s*\\["
      },
      {
        "label": "Adds a test",
        "re": "def test_"
      }
    ],
    "model": "# transform.py\ndef latest_per_customer(changes):\n    \"\"\"Keep the newest change for each customer. On a tie, the later line in the file wins.\"\"\"\n    ordered = changes.sort_values(\"updated_at\", kind=\"stable\")\n    return ordered.drop_duplicates(\"customer_id\", keep=\"last\")\n\n# test_transform.py: add this test to LatestPerCustomerTest\n    def test_same_time_keeps_the_later_line(self):\n        got = latest_per_customer(changes([\n            (3, \"cy@first.test\", \"2026-12-07 12:00\"),\n            (3, \"cy@second.test\", \"2026-12-07 12:00\"),\n        ]))\n        self.assertEqual(got[\"email\"].tolist(), [\"cy@second.test\"])",
    "result": "after the fix, with the new test, python3 -m unittest ends with:\nOK\n\n$ python3 -c \"from load import load_changes; from transform import latest_per_customer; print(sorted(latest_per_customer(load_changes('changes.csv'))['email']))\"\n['ana@new.test', 'ben@shop.test', 'cy@second.test']",
    "e": "`drop_duplicates` keeps the first row of each key unless you pass `keep=\"last\"`. After a sort with the oldest first, the first row is the oldest, so the test caught a real mistake. For a tie, the default sort, quicksort, promises nothing about which of two equal rows comes first. `kind=\"stable\"` keeps equal rows in the order of the file, so `keep=\"last\"` then takes the later line. If the source has a sequence number, sort by it as a second column instead of trusting the file order. Read the test before the code: it says what the function is meant to do. The outputs in this exercise follow the documented behavior of pandas 3; they were not run.",
    "rubric": [
      "Did you run the test once before the fix, and see it fail for the reason you expected?",
      "Would you ask the team that sends the file whether a later line really means a newer change?"
    ],
    "src": "https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.drop_duplicates.html",
    "from": [
      "data-ai-verify:pd-09"
    ]
  },
  {
    "id": "pd-10",
    "type": "script",
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "imp": {
      "data-ai": "more",
      "bi-ae": "more"
    },
    "topics": [
      "python"
    ],
    "area": "pandas",
    "level": "Harder",
    "title": "The plan in force at each charge",
    "scenario": "Drivers change their charging plan now and then. For each charge in `charges.csv`, find the plan that the driver had at that moment, from `plan_changes.csv`. A change takes effect at its own minute, so a charge at exactly that minute already gets the new plan. Print one line per charge with its plan, then the kWh (the energy charged) per plan. Then say how you would write the same lookup in SQL, with a `valid_from` and a `valid_to` for each plan.",
    "exhibit": "$ cat plan_changes.csv\ndriver_id,changed_at,plan\nD1,2026-12-01 00:00,basic\nD1,2026-12-10 09:00,plus\nD2,2026-12-01 00:00,basic\nD2,2026-12-15 18:30,pro\n\n$ cat charges.csv\ncharge_id,driver_id,charged_at,kwh\nc1,D1,2026-12-05 10:00,20\nc2,D1,2026-12-10 09:00,15\nc3,D2,2026-12-14 08:00,30\nc4,D1,2026-12-20 12:00,25\nc5,D2,2026-12-16 07:45,10",
    "setup": "mkdir -p ~/practice && cd ~/practice\ncat > plan_changes.csv <<'EOF'\ndriver_id,changed_at,plan\nD1,2026-12-01 00:00,basic\nD1,2026-12-10 09:00,plus\nD2,2026-12-01 00:00,basic\nD2,2026-12-15 18:30,pro\nEOF\ncat > charges.csv <<'EOF'\ncharge_id,driver_id,charged_at,kwh\nc1,D1,2026-12-05 10:00,20\nc2,D1,2026-12-10 09:00,15\nc3,D2,2026-12-14 08:00,30\nc4,D1,2026-12-20 12:00,25\nc5,D2,2026-12-16 07:45,10\nEOF",
    "hint": "`merge_asof` is like a left merge that matches the nearest earlier key instead of an equal key. What must be true of both tables before you call it?",
    "checks": [
      {
        "label": "Takes the last change at or before each charge",
        "re": "merge_asof|<=|idxmax|\\.last\\(\\)|tail\\(\\s*1\\s*\\)"
      },
      {
        "label": "Sorts both tables by time first",
        "re": "sort_values\\([\\s\\S]*sort_values\\("
      },
      {
        "label": "Matches each driver only with their own plans",
        "re": "by\\s*=\\s*[\"']driver_id[\"']|on\\s*=\\s*[\"']driver_id[\"']|groupby\\(\\s*[\"']driver_id"
      },
      {
        "label": "Keeps a charge at the exact minute of a change",
        "not": "allow_exact_matches\\s*=\\s*False"
      }
    ],
    "model": "import pandas as pd\n\ncharges = pd.read_csv(\"charges.csv\", parse_dates=[\"charged_at\"])\nplans = pd.read_csv(\"plan_changes.csv\", parse_dates=[\"changed_at\"])\n\nboth = pd.merge_asof(\n    charges.sort_values(\"charged_at\"),\n    plans.sort_values(\"changed_at\"),\n    left_on=\"charged_at\",\n    right_on=\"changed_at\",\n    by=\"driver_id\",\n)\nfor row in both.sort_values(\"charge_id\").itertuples():\n    print(row.charge_id, row.plan)\nfor plan, kwh in both.groupby(\"plan\")[\"kwh\"].sum().items():\n    print(plan, kwh)",
    "result": "c1 basic\nc2 plus\nc3 basic\nc4 plus\nc5 pro\nbasic 50\nplus 40\npro 10",
    "e": "For each left row, `merge_asof` takes the last right row whose key is less than or equal to it. That direction, \"backward\", is the default, and so is `allow_exact_matches=True`, which lets c2 at 09:00 get the plan that starts at 09:00. Both tables must be sorted by the key first, and `by` matches the exact driver id before it looks at the time. In SQL, give each plan a `valid_from` (its change time) and a `valid_to` (the next change, or NULL, no value, for the current plan), and join on the driver with `valid_from <= charged_at AND (charged_at < valid_to OR valid_to IS NULL)`. The `<=` at one end and the `<` at the other put c2 in exactly one plan. This output follows the documented behavior of pandas 3; it was not run.",
    "rubric": [
      "What does your answer print for a charge before the first plan of its driver?",
      "Did c2, at the exact minute of the change, get plus in both your pandas and your SQL version?"
    ],
    "src": "https://pandas.pydata.org/docs/reference/api/pandas.merge_asof.html",
    "from": [
      "data-ai-verify:pd-10"
    ]
  },
  {
    "id": "pd-11",
    "type": "script",
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "imp": {
      "data-ai": "more",
      "bi-ae": "more"
    },
    "topics": [
      "python"
    ],
    "area": "Python",
    "level": "Easy",
    "title": "Debug: a 0% discount counts as missing",
    "scenario": "`average_discount` in `discounts.py` should give the average discount, in percent, over the orders where the cashier filled in the discount box. An empty box means unknown and stays out of the average, but 0 is a real discount of nothing. For `orders.csv` the report says 15.0, and finance thinks that is far too high. One test fails. The setup puts the three files in a folder of their own, `~/practice/discounts`. Fix the function. Then add a test for a file where every box is empty, and decide what the function returns then instead of crashing. At the end `python3 -m unittest` passes and `python3 discounts.py` prints the right average.",
    "exhibit": "$ cat orders.csv\norder_id,discount_pct\n1001,10\n1002,0\n1003,\n1004,20\n1005,0\n1006,15\n1007,0\n\n$ cat discounts.py\nimport csv\n\n\ndef parse_pct(text):\n    \"\"\"'15' gives 15.0. An empty cell gives None: the cashier left it blank.\"\"\"\n    text = text.strip()\n    return float(text) if text else None\n\n\ndef average_discount(rows):\n    \"\"\"Average discount in percent, over the orders where it is known.\"\"\"\n    values = [parse_pct(r[\"discount_pct\"]) for r in rows]\n    known = [v for v in values if v]\n    return round(sum(known) / len(known), 1)\n\n\nif __name__ == \"__main__\":\n    with open(\"orders.csv\", newline=\"\") as f:\n        print(\"average discount:\", average_discount(list(csv.DictReader(f))))\n\n$ cat test_discounts.py\nimport unittest\n\nfrom discounts import average_discount\n\n\ndef rows(*cells):\n    return [{\"discount_pct\": c} for c in cells]\n\n\nclass AverageDiscountTest(unittest.TestCase):\n    def test_blank_cells_are_left_out(self):\n        self.assertEqual(average_discount(rows(\"10\", \"\", \"20\")), 15.0)\n\n    def test_zero_is_a_real_discount(self):\n        self.assertEqual(average_discount(rows(\"10\", \"0\", \"20\")), 10.0)\n\n$ python3 -m unittest\n.F\n======================================================================\nFAIL: test_zero_is_a_real_discount (test_discounts.AverageDiscountTest.test_zero_is_a_real_discount)\n...\nAssertionError: 15.0 != 10.0\n...\nFAILED (failures=1)\n$ python3 discounts.py\naverage discount: 15.0",
    "setup": "mkdir -p ~/practice/discounts && cd ~/practice/discounts\ncat > orders.csv <<'EOF'\norder_id,discount_pct\n1001,10\n1002,0\n1003,\n1004,20\n1005,0\n1006,15\n1007,0\nEOF\ncat > discounts.py <<'EOF'\nimport csv\n\n\ndef parse_pct(text):\n    \"\"\"'15' gives 15.0. An empty cell gives None: the cashier left it blank.\"\"\"\n    text = text.strip()\n    return float(text) if text else None\n\n\ndef average_discount(rows):\n    \"\"\"Average discount in percent, over the orders where it is known.\"\"\"\n    values = [parse_pct(r[\"discount_pct\"]) for r in rows]\n    known = [v for v in values if v]\n    return round(sum(known) / len(known), 1)\n\n\nif __name__ == \"__main__\":\n    with open(\"orders.csv\", newline=\"\") as f:\n        print(\"average discount:\", average_discount(list(csv.DictReader(f))))\nEOF\ncat > test_discounts.py <<'EOF'\nimport unittest\n\nfrom discounts import average_discount\n\n\ndef rows(*cells):\n    return [{\"discount_pct\": c} for c in cells]\n\n\nclass AverageDiscountTest(unittest.TestCase):\n    def test_blank_cells_are_left_out(self):\n        self.assertEqual(average_discount(rows(\"10\", \"\", \"20\")), 15.0)\n\n    def test_zero_is_a_real_discount(self):\n        self.assertEqual(average_discount(rows(\"10\", \"0\", \"20\")), 10.0)\nEOF",
    "hint": "Which values does `if v` let through? Try `bool(0.0)` in Python.",
    "checks": [
      {
        "label": "Tests for None, not for a true or false value",
        "re": "is not None|is None|[!=]=\\s*None|!=\\s*[\"']{2}|==\\s*[\"']{2}"
      },
      {
        "label": "Doesn't drop a value only because it is 0",
        "not": "\\bif\\s+\\w+\\s*[\\])]"
      },
      {
        "label": "Handles a file where every box is empty",
        "re": "if not \\w+\\s*:|len\\(\\w+\\)\\s*==\\s*0|ZeroDivisionError|return None"
      },
      {
        "label": "Adds a test",
        "re": "def test_"
      }
    ],
    "model": "# discounts.py: the changed function\ndef average_discount(rows):\n    \"\"\"Average discount in percent, over the orders where it is known.\"\"\"\n    values = [parse_pct(r[\"discount_pct\"]) for r in rows]\n    known = [v for v in values if v is not None]\n    if not known:\n        return None\n    return round(sum(known) / len(known), 1)\n\n# test_discounts.py: add this test to AverageDiscountTest\n    def test_all_blank_gives_none(self):\n        self.assertIsNone(average_discount(rows(\"\", \" \")))",
    "result": "$ python3 -m unittest\n...\n----------------------------------------------------------------------\nRan 3 tests in 0.000s\n\nOK\n$ python3 discounts.py\naverage discount: 7.5",
    "e": "In Python, 0 and 0.0 count as false, like None and an empty list. So `if v` dropped every 0% discount together with the empty boxes, and the function averaged 10, 20 and 15 instead of 10, 0, 20, 0, 15 and 0. `v is not None` keeps the zeros and drops only the unknown values: 45 / 6 = 7.5. When every box is empty, the old code divided by zero; returning None tells the caller that there is no data, and the caller has to handle it. `if not known` is fine, because `known` is a list, and a list is false only when it is empty.",
    "rubric": [
      "Did you read the failing test before you changed the function?",
      "Should an empty box count as 0? Who decides that?"
    ],
    "src": "https://docs.python.org/3/builtins/stdtypes.html#truth-value-testing",
    "from": [
      "data-ai-verify:pd-11"
    ]
  },
  {
    "id": "pd-12",
    "type": "script",
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "imp": {
      "data-ai": "more",
      "bi-ae": "more"
    },
    "topics": [
      "python"
    ],
    "area": "Python",
    "level": "Medium",
    "title": "Debug a failing test: refunds counted as sales",
    "scenario": "Finance says that the net revenue for 21 December is too high. A small project computes it: `load.py` reads `payments.csv`, `transform.py` adds up sales minus refunds for each day, in cents, and `test_transform.py` holds the tests. A teammate added a test for the case that finance found, and it fails. The setup puts the files in a folder of their own, `~/practice/refunds`. Read the failing test first, run `python3 -m unittest`, then fix `transform.py`. Add one test of your own: a kind of payment that the code has never seen, such as a chargeback (money that the bank takes back from the shop), must stop the job instead of counting as a sale. At the end all tests pass, and this prints the right totals:\npython3 -c \"from load import load_payments; from transform import net_by_day; print(net_by_day(load_payments('payments.csv')))\"",
    "exhibit": "$ cat payments.csv\npayment_id,paid_at,kind,amount_cents\np1,2026-12-21T09:15:00,sale,4500\np2,2026-12-21T10:02:00,sale,2500\np3,2026-12-21T11:40:00,Refund,1500\np4,2026-12-21T13:05:00,sale,3000\np5,2026-12-22T08:30:00,sale,2000\np6,2026-12-22T09:10:00,refund,500\np7,2026-12-22T12:45:00,REFUND ,1000\n\n$ cat load.py\nimport csv\n\n\ndef load_payments(path):\n    with open(path, newline=\"\") as f:\n        return [\n            {\"day\": row[\"paid_at\"][:10], \"kind\": row[\"kind\"], \"amount_cents\": int(row[\"amount_cents\"])}\n            for row in csv.DictReader(f)\n        ]\n\n$ cat transform.py\ndef net_by_day(payments):\n    \"\"\"Sales minus refunds, in cents, for each day.\"\"\"\n    totals = {}\n    for p in payments:\n        if p[\"kind\"] == \"refund\":\n            totals[p[\"day\"]] = totals.get(p[\"day\"], 0) - p[\"amount_cents\"]\n        else:\n            totals[p[\"day\"]] = totals.get(p[\"day\"], 0) + p[\"amount_cents\"]\n    return totals\n\n$ cat test_transform.py\nimport unittest\n\nfrom transform import net_by_day\n\n\ndef pay(day, kind, cents):\n    return {\"day\": day, \"kind\": kind, \"amount_cents\": cents}\n\n\nclass NetByDayTest(unittest.TestCase):\n    def test_sales_minus_refunds(self):\n        payments = [pay(\"2026-12-21\", \"sale\", 4500), pay(\"2026-12-21\", \"refund\", 1500)]\n        self.assertEqual(net_by_day(payments), {\"2026-12-21\": 3000})\n\n    def test_refund_written_another_way(self):\n        payments = [pay(\"2026-12-21\", \"sale\", 4500), pay(\"2026-12-21\", \"Refund\", 1500)]\n        self.assertEqual(net_by_day(payments), {\"2026-12-21\": 3000})\n\n$ python3 -m unittest\nF.\n======================================================================\nFAIL: test_refund_written_another_way (test_transform.NetByDayTest.test_refund_written_another_way)\n...\nAssertionError: {'2026-12-21': 6000} != {'2026-12-21': 3000}\n...\nFAILED (failures=1)",
    "setup": "mkdir -p ~/practice/refunds && cd ~/practice/refunds\ncat > payments.csv <<'EOF'\npayment_id,paid_at,kind,amount_cents\np1,2026-12-21T09:15:00,sale,4500\np2,2026-12-21T10:02:00,sale,2500\np3,2026-12-21T11:40:00,Refund,1500\np4,2026-12-21T13:05:00,sale,3000\np5,2026-12-22T08:30:00,sale,2000\np6,2026-12-22T09:10:00,refund,500\np7,2026-12-22T12:45:00,REFUND ,1000\nEOF\ncat > load.py <<'EOF'\nimport csv\n\n\ndef load_payments(path):\n    with open(path, newline=\"\") as f:\n        return [\n            {\"day\": row[\"paid_at\"][:10], \"kind\": row[\"kind\"], \"amount_cents\": int(row[\"amount_cents\"])}\n            for row in csv.DictReader(f)\n        ]\nEOF\ncat > transform.py <<'EOF'\ndef net_by_day(payments):\n    \"\"\"Sales minus refunds, in cents, for each day.\"\"\"\n    totals = {}\n    for p in payments:\n        if p[\"kind\"] == \"refund\":\n            totals[p[\"day\"]] = totals.get(p[\"day\"], 0) - p[\"amount_cents\"]\n        else:\n            totals[p[\"day\"]] = totals.get(p[\"day\"], 0) + p[\"amount_cents\"]\n    return totals\nEOF\ncat > test_transform.py <<'EOF'\nimport unittest\n\nfrom transform import net_by_day\n\n\ndef pay(day, kind, cents):\n    return {\"day\": day, \"kind\": kind, \"amount_cents\": cents}\n\n\nclass NetByDayTest(unittest.TestCase):\n    def test_sales_minus_refunds(self):\n        payments = [pay(\"2026-12-21\", \"sale\", 4500), pay(\"2026-12-21\", \"refund\", 1500)]\n        self.assertEqual(net_by_day(payments), {\"2026-12-21\": 3000})\n\n    def test_refund_written_another_way(self):\n        payments = [pay(\"2026-12-21\", \"sale\", 4500), pay(\"2026-12-21\", \"Refund\", 1500)]\n        self.assertEqual(net_by_day(payments), {\"2026-12-21\": 3000})\nEOF",
    "hint": "Which rows go into the `else` branch? Look at every way that `payments.csv` writes a refund, spaces included.",
    "checks": [
      {
        "label": "Compares the kind without caring about capital letters",
        "re": "\\.lower\\(\\)|\\.casefold\\(\\)|\\.upper\\(\\)"
      },
      {
        "label": "Removes spaces around the kind",
        "re": "\\.strip\\(\\)"
      },
      {
        "label": "Stops on a kind that it doesn't know instead of counting it as a sale",
        "re": "raise\\s+\\w+"
      },
      {
        "label": "Adds a test for an unknown kind",
        "re": "assertRaises|pytest\\.raises"
      }
    ],
    "model": "# transform.py\nSIGNS = {\"sale\": 1, \"refund\": -1}\n\n\ndef net_by_day(payments):\n    \"\"\"Sales minus refunds, in cents, for each day.\"\"\"\n    totals = {}\n    for p in payments:\n        kind = p[\"kind\"].strip().lower()\n        if kind not in SIGNS:\n            raise ValueError(f\"unknown payment kind: {p['kind']!r}\")\n        totals[p[\"day\"]] = totals.get(p[\"day\"], 0) + SIGNS[kind] * p[\"amount_cents\"]\n    return totals\n\n# test_transform.py: add this test to NetByDayTest\n    def test_unknown_kind_stops_the_job(self):\n        with self.assertRaises(ValueError):\n            net_by_day([pay(\"2026-12-21\", \"chargeback\", 900)])",
    "result": "$ python3 -m unittest\n...\n----------------------------------------------------------------------\nRan 3 tests in 0.000s\n\nOK\n$ python3 -c \"from load import load_payments; from transform import net_by_day; print(net_by_day(load_payments('payments.csv')))\"\n{'2026-12-21': 8500, '2026-12-22': 500}",
    "e": "The `else` branch counted every row whose kind is not exactly \"refund\" as a sale. So the \"Refund\" of the new payment provider added 1500 cents instead of taking them away: 4500 + 2500 + 1500 + 3000 = 11500 instead of 8500. The test passes as soon as you compare `kind.lower()`, but `payments.csv` also holds \"REFUND \" with a space at the end, which only `strip()` catches. That is why the last command matters: it runs on the real file. A list of known kinds that raises an error for anything else turns the next surprise into a failed job instead of a wrong number.",
    "rubric": [
      "Did you read the failing test before you opened `transform.py`?",
      "Did you run the last command on the real file, not only the tests?",
      "Who should hear that the new provider writes refunds in another way?"
    ],
    "src": "https://docs.python.org/3/builtins/stdtypes.html#str.lower",
    "from": [
      "data-ai-verify:pd-12"
    ]
  },
  {
    "id": "pd-13",
    "type": "script",
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "imp": {
      "data-ai": "more",
      "bi-ae": "more"
    },
    "topics": [
      "python"
    ],
    "area": "Python",
    "level": "Medium",
    "title": "Debug: evening sales land on the next day",
    "scenario": "The stores are in New York, and the till writes the time of each sale in UTC, the world reference time, with the offset `+00:00`. `daily_totals` in `sales.py` adds up the cents for each store day. A test for an evening sale fails, and the report gives 21 December 2000 cents, while the store manager counted 5100. The setup puts `sales.py`, `test_sales.py` and `sales.csv` in a folder of their own, `~/practice/storeday`. Fix `daily_totals` so that it counts each sale on its day in New York, in summer too, when New York is 4 hours behind UTC instead of 5. Add a test that a fix of \"subtract 5 hours\" would fail. At the end `python3 -m unittest` passes and `python3 sales.py` prints the right totals.",
    "exhibit": "$ cat sales.csv\nsale_id,sold_at,cents\ns1,2026-12-21T14:05:00+00:00,1200\ns2,2026-12-21T22:40:00+00:00,800\ns3,2026-12-22T01:15:00+00:00,2500\ns4,2026-12-22T04:59:00+00:00,600\ns5,2026-12-22T05:00:00+00:00,900\ns6,2026-12-22T16:30:00+00:00,1500\n\n$ cat sales.py\nimport csv\n\n\ndef daily_totals(sales):\n    \"\"\"Sales in cents for each store day. The stores are in New York.\"\"\"\n    totals = {}\n    for s in sales:\n        day = s[\"sold_at\"][:10]\n        totals[day] = totals.get(day, 0) + s[\"cents\"]\n    return totals\n\n\nif __name__ == \"__main__\":\n    with open(\"sales.csv\", newline=\"\") as f:\n        rows = [{\"sold_at\": r[\"sold_at\"], \"cents\": int(r[\"cents\"])} for r in csv.DictReader(f)]\n    print(daily_totals(rows))\n\n$ cat test_sales.py\nimport unittest\n\nfrom sales import daily_totals\n\n\nclass DailyTotalsTest(unittest.TestCase):\n    def test_evening_sale_stays_on_its_day(self):\n        sales = [\n            {\"sold_at\": \"2026-12-21T15:00:00+00:00\", \"cents\": 1000},\n            {\"sold_at\": \"2026-12-22T01:15:00+00:00\", \"cents\": 2500},\n        ]\n        self.assertEqual(daily_totals(sales), {\"2026-12-21\": 3500})\n\n$ python3 -m unittest\nF\n======================================================================\nFAIL: test_evening_sale_stays_on_its_day (test_sales.DailyTotalsTest.test_evening_sale_stays_on_its_day)\n...\nAssertionError: {'2026-12-21': 1000, '2026-12-22': 2500} != {'2026-12-21': 3500}\n...\nFAILED (failures=1)\n$ python3 sales.py\n{'2026-12-21': 2000, '2026-12-22': 5500}",
    "setup": "mkdir -p ~/practice/storeday && cd ~/practice/storeday\ncat > sales.csv <<'EOF'\nsale_id,sold_at,cents\ns1,2026-12-21T14:05:00+00:00,1200\ns2,2026-12-21T22:40:00+00:00,800\ns3,2026-12-22T01:15:00+00:00,2500\ns4,2026-12-22T04:59:00+00:00,600\ns5,2026-12-22T05:00:00+00:00,900\ns6,2026-12-22T16:30:00+00:00,1500\nEOF\ncat > sales.py <<'EOF'\nimport csv\n\n\ndef daily_totals(sales):\n    \"\"\"Sales in cents for each store day. The stores are in New York.\"\"\"\n    totals = {}\n    for s in sales:\n        day = s[\"sold_at\"][:10]\n        totals[day] = totals.get(day, 0) + s[\"cents\"]\n    return totals\n\n\nif __name__ == \"__main__\":\n    with open(\"sales.csv\", newline=\"\") as f:\n        rows = [{\"sold_at\": r[\"sold_at\"], \"cents\": int(r[\"cents\"])} for r in csv.DictReader(f)]\n    print(daily_totals(rows))\nEOF\ncat > test_sales.py <<'EOF'\nimport unittest\n\nfrom sales import daily_totals\n\n\nclass DailyTotalsTest(unittest.TestCase):\n    def test_evening_sale_stays_on_its_day(self):\n        sales = [\n            {\"sold_at\": \"2026-12-21T15:00:00+00:00\", \"cents\": 1000},\n            {\"sold_at\": \"2026-12-22T01:15:00+00:00\", \"cents\": 2500},\n        ]\n        self.assertEqual(daily_totals(sales), {\"2026-12-21\": 3500})\nEOF",
    "hint": "`s[\"sold_at\"][:10]` is the date in UTC. What is the time in New York of sale s3, at 01:15 UTC on 22 December? Python can convert with a named time zone, so you don't have to know the offset.",
    "checks": [
      {
        "label": "Reads the time as a datetime, not as text",
        "re": "fromisoformat|strptime|parse"
      },
      {
        "label": "Converts with the named zone of New York",
        "re": "America/New_York"
      },
      {
        "label": "Doesn't subtract a fixed number of hours",
        "not": "hours\\s*=\\s*-?[45]\\b|-\\s*5\\s*\\*\\s*3600"
      },
      {
        "label": "Adds a test with a summer date",
        "re": "20\\d\\d-(0[4-9]|10)-\\d\\d"
      }
    ],
    "model": "# sales.py\nimport csv\nfrom datetime import datetime\nfrom zoneinfo import ZoneInfo\n\nSTORE_TIME = ZoneInfo(\"America/New_York\")\n\n\ndef daily_totals(sales):\n    \"\"\"Sales in cents for each store day. The stores are in New York.\"\"\"\n    totals = {}\n    for s in sales:\n        local = datetime.fromisoformat(s[\"sold_at\"]).astimezone(STORE_TIME)\n        day = local.date().isoformat()\n        totals[day] = totals.get(day, 0) + s[\"cents\"]\n    return totals\n\n\nif __name__ == \"__main__\":\n    with open(\"sales.csv\", newline=\"\") as f:\n        rows = [{\"sold_at\": r[\"sold_at\"], \"cents\": int(r[\"cents\"])} for r in csv.DictReader(f)]\n    print(daily_totals(rows))\n\n# test_sales.py: add this test to DailyTotalsTest\n    def test_summer_time_is_four_hours_behind(self):\n        sales = [{\"sold_at\": \"2026-07-01T04:30:00+00:00\", \"cents\": 700}]\n        self.assertEqual(daily_totals(sales), {\"2026-07-01\": 700})",
    "result": "$ python3 -m unittest\n..\n----------------------------------------------------------------------\nRan 2 tests in 0.000s\n\nOK\n$ python3 sales.py\n{'2026-12-21': 5100, '2026-12-22': 2400}",
    "e": "`s[\"sold_at\"][:10]` takes the date in UTC. Sale s3, at 01:15 UTC on 22 December, was made at 20:15 on 21 December in New York, so it landed on the wrong day, and so did s4: 2500 + 600 cents moved from the 21st to the 22nd. `astimezone(ZoneInfo(\"America/New_York\"))` converts with the right offset for each date: 5 hours in winter and 4 in summer, during daylight saving time. That is why \"subtract 5 hours\" passes the December test and fails the July one. Sale s5, at 05:00 UTC, is exactly midnight in New York, so it belongs to the 22nd.",
    "rubric": [
      "Did you ask which time zone defines the store day before you wrote code?",
      "What should happen to a time without an offset, such as 2026-12-21T14:05:00?"
    ],
    "src": "https://docs.python.org/3/library/zoneinfo.html",
    "from": [
      "data-ai-verify:pd-13"
    ]
  },
  {
    "id": "pd-14",
    "type": "script",
    "roles": [
      "data-ai",
      "bi-ae",
      "analyst"
    ],
    "imp": {
      "data-ai": "less",
      "bi-ae": "more",
      "analyst": "more"
    },
    "topics": [
      "python"
    ],
    "area": "pandas",
    "level": "Easy",
    "title": "Revenue by month, without refunded orders",
    "scenario": "The head of sales asks: how much revenue did we make in each month from October to December 2026, leaving out refunded orders? A refunded order was paid back in full. Use `orders.csv` and pandas. Print one line per month with the revenue, to the cent.",
    "exhibit": "$ cat orders.csv\norder_id,order_date,status,amount\nA101,2026-10-03,paid,120.00\nA102,2026-10-17,refunded,80.00\nA103,2026-10-28,paid,45.50\nA104,2026-11-02,paid,200.00\nA105,2026-11-15,paid,35.25\nA106,2026-11-20,refunded,60.00\nA107,2026-11-30,paid,99.75\nA108,2026-12-01,paid,150.00\nA109,2026-12-09,refunded,150.00\nA110,2026-12-12,paid,64.50",
    "setup": "mkdir -p ~/practice && cd ~/practice\ncat > orders.csv <<'EOF'\norder_id,order_date,status,amount\nA101,2026-10-03,paid,120.00\nA102,2026-10-17,refunded,80.00\nA103,2026-10-28,paid,45.50\nA104,2026-11-02,paid,200.00\nA105,2026-11-15,paid,35.25\nA106,2026-11-20,refunded,60.00\nA107,2026-11-30,paid,99.75\nA108,2026-12-01,paid,150.00\nA109,2026-12-09,refunded,150.00\nA110,2026-12-12,paid,64.50\nEOF",
    "hint": "First keep the paid orders, then put each date in its month, then add up.",
    "checks": [
      {
        "label": "Leaves out the refunded orders",
        "re": "[\"']paid[\"']|[\"']refunded[\"']"
      },
      {
        "label": "Groups by calendar month",
        "re": "to_period\\(\\s*[\"']M[\"']|strftime\\(|\\.dt\\.month|str\\[\\s*:\\s*7\\s*\\]|str\\.slice|Grouper|resample"
      },
      {
        "label": "Adds up the amounts",
        "re": "\\.sum\\(|aggfunc"
      }
    ],
    "model": "import pandas as pd\n\norders = pd.read_csv(\"orders.csv\", parse_dates=[\"order_date\"])\npaid = orders[orders[\"status\"] == \"paid\"]\nby_month = paid.groupby(paid[\"order_date\"].dt.to_period(\"M\"))[\"amount\"].sum()\nfor month, revenue in by_month.items():\n    print(month, f\"{revenue:.2f}\")",
    "result": "2026-10 165.50\n2026-11 335.00\n2026-12 214.50",
    "e": "The trap is the refunded orders: with them, the months come to 245.50, 395.00 and 364.50. Say out loud what you leave out before you write any code. `dt.to_period(\"M\")` turns each date into its month; `str[:7]` on the date as text works too, because the dates are written year first. Check the edges: 30 November belongs to November, and 1 December to December. This output follows the documented behavior of pandas 3; it was not run.",
    "rubric": [
      "Did you say what revenue means here before you wrote code?",
      "Did you check one month by hand?"
    ],
    "src": "https://pandas.pydata.org/docs/reference/api/pandas.Series.dt.to_period.html",
    "from": [
      "data-ai-verify:pd-14"
    ]
  },
  {
    "id": "pd-15",
    "type": "script",
    "roles": [
      "data-ai",
      "bi-ae",
      "analyst"
    ],
    "imp": {
      "data-ai": "less",
      "bi-ae": "more",
      "analyst": "more"
    },
    "topics": [
      "python"
    ],
    "area": "pandas",
    "level": "Medium",
    "title": "The top 2 products in each region",
    "scenario": "The category manager asks: which two products sold the most units in each region? A product can appear on more than one line of `sales.csv`. If two products sold the same number of units, list them in alphabetical order. Print region, product and units, one line each, with the regions in alphabetical order and the biggest seller first.",
    "exhibit": "$ cat sales.csv\nregion,product,units\nEast,Kettle,30\nEast,Mug,45\nEast,Tea,45\nEast,Filter,12\nEast,Mug,10\nWest,Kettle,22\nWest,Tea,18\nWest,Mug,25\nWest,Kettle,9\nWest,Filter,31",
    "setup": "mkdir -p ~/practice && cd ~/practice\ncat > sales.csv <<'EOF'\nregion,product,units\nEast,Kettle,30\nEast,Mug,45\nEast,Tea,45\nEast,Filter,12\nEast,Mug,10\nWest,Kettle,22\nWest,Tea,18\nWest,Mug,25\nWest,Kettle,9\nWest,Filter,31\nEOF",
    "hint": "Add up first, rank second. Which product of West appears on two lines?",
    "checks": [
      {
        "label": "Adds up the lines of each product first",
        "re": "groupby\\(\\s*\\[\\s*[\"'](region|product)[\"']\\s*,\\s*[\"'](product|region)[\"']\\s*\\]|pivot_table"
      },
      {
        "label": "Puts the biggest seller first",
        "re": "ascending\\s*=\\s*(\\[[^\\]]*False|False)|nlargest|rank\\("
      },
      {
        "label": "Takes two per region",
        "re": "head\\(\\s*2\\s*\\)|nlargest\\(\\s*2|<=\\s*2|\\[\\s*:\\s*2\\s*\\]"
      },
      {
        "label": "Breaks a tie by the product name",
        "re": "sort_values\\([^)]*[\"']product[\"']|rank\\("
      }
    ],
    "model": "import pandas as pd\n\nsales = pd.read_csv(\"sales.csv\")\nunits = sales.groupby([\"region\", \"product\"], as_index=False)[\"units\"].sum()\nranked = units.sort_values([\"region\", \"units\", \"product\"], ascending=[True, False, True])\nfor row in ranked.groupby(\"region\").head(2).itertuples():\n    print(row.region, row.product, row.units)",
    "result": "East Mug 55\nEast Tea 45\nWest Filter 31\nWest Kettle 31",
    "e": "Add up first, rank second. West sells Kettle on two lines, 22 and 9. Ranked line by line, Kettle would lose to Mug's 25, and the answer would be Filter and Mug. After `groupby(...).sum()`, a sort by region, then by units from the largest, then by product name settles the tie between Filter and Kettle, and `groupby(\"region\").head(2)` keeps the first two rows of each region in that order. Say what you do with a tie before you write code; here the question told you. This output follows the documented behavior of pandas 3; it was not run.",
    "rubric": [
      "What would you print if a third product of West also had 31 units?",
      "Did you check West by hand?"
    ],
    "src": "https://pandas.pydata.org/docs/reference/api/pandas.api.typing.DataFrameGroupBy.head.html",
    "from": [
      "data-ai-verify:pd-15"
    ]
  },
  {
    "id": "pd-16",
    "type": "script",
    "roles": [
      "data-ai",
      "bi-ae",
      "analyst"
    ],
    "imp": {
      "data-ai": "less",
      "bi-ae": "more",
      "analyst": "more"
    },
    "topics": [
      "python"
    ],
    "area": "pandas",
    "level": "Medium",
    "title": "Orders week over week",
    "scenario": "The operations lead asks: how many orders did we get in each of the last three weeks, and by how much did each week change from the week before, in percent? Weeks start on Monday. `daily_orders.csv` has one line per day with its orders; days without orders are left out. Print the Monday of each week, its orders, and the change with one decimal and a sign.",
    "exhibit": "$ cat daily_orders.csv\nday,orders\n2026-11-30,40\n2026-12-01,35\n2026-12-03,50\n2026-12-06,35\n2026-12-07,30\n2026-12-08,25\n2026-12-10,45\n2026-12-13,20\n2026-12-14,50\n2026-12-16,38\n2026-12-19,37\n2026-12-20,25",
    "setup": "mkdir -p ~/practice && cd ~/practice\ncat > daily_orders.csv <<'EOF'\nday,orders\n2026-11-30,40\n2026-12-01,35\n2026-12-03,50\n2026-12-06,35\n2026-12-07,30\n2026-12-08,25\n2026-12-10,45\n2026-12-13,20\n2026-12-14,50\n2026-12-16,38\n2026-12-19,37\n2026-12-20,25\nEOF",
    "hint": "Give each day the date of its Monday, add up by that date, then compare each week with the one before.",
    "checks": [
      {
        "label": "Puts each day in a week that starts on Monday",
        "re": "day_of_week|dayofweek|weekday|isocalendar|to_period\\(\\s*[\"']W|W-SUN|W-MON|Grouper|resample"
      },
      {
        "label": "Adds up the orders per week",
        "re": "groupby|resample|pivot_table"
      },
      {
        "label": "Compares each week with the one before",
        "re": "pct_change|shift\\(|diff\\("
      },
      {
        "label": "Shows the change in percent",
        "re": "\\*\\s*100|100\\s*\\*|:\\+?\\.\\d%"
      }
    ],
    "model": "import pandas as pd\n\ndaily = pd.read_csv(\"daily_orders.csv\", parse_dates=[\"day\"])\ndaily[\"week\"] = daily[\"day\"] - pd.to_timedelta(daily[\"day\"].dt.day_of_week, unit=\"D\")\nweekly = daily.groupby(\"week\")[\"orders\"].sum()\nchange = weekly.pct_change() * 100\nfor week, total in weekly.items():\n    line = f\"{week.date()} {total}\"\n    if pd.notna(change[week]):\n        line += f\" {change[week]:+.1f}%\"\n    print(line)",
    "result": "2026-11-30 160\n2026-12-07 120 -25.0%\n2026-12-14 150 +25.0%",
    "e": "Weeks that start on Sunday, as in many US calendars, give four weeks with 125, 135, 145 and 25 orders, so say which week you use before you count. `dt.day_of_week` is 0 on Monday, so subtracting that many days gives the Monday of each date. `pct_change` gives the change as a fraction of the week before; the first week has nothing to compare with. And -25% followed by +25% is not back where you started: 160 fell to 120, and 120 rose to 150. This output follows the documented behavior of pandas 3; it was not run.",
    "rubric": [
      "Did you ask which day a week starts on, or say which one you chose?",
      "Is the last week complete? Check before you compare it."
    ],
    "src": "https://pandas.pydata.org/docs/reference/api/pandas.Series.pct_change.html",
    "from": [
      "data-ai-verify:pd-16"
    ]
  }
]);

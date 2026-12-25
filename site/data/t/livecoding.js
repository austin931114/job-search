// Term cards, primary topic Practical code under time. Fields: see demo.js.
window.GLOSSARY = (window.GLOSSARY || []).concat([
  {
    "id": "live-coding",
    "term": "Live coding",
    "full": "",
    "topic": "livecoding",
    "match": [
      "live coding",
      "live-coding",
      "coding round",
      "coding rounds"
    ],
    "short": "You write or fix code while an interviewer watches, mostly for 45 to 60 minutes.",
    "more": "For forward deployed jobs it is often practical: clean a file, call a service, find a bug, change code that somebody else wrote. They listen as much as they read, so say what you are thinking.",
    "ex": "\"Here are two files from a customer. Tell us which orders are missing in the second one.\"",
    "vs": "In a take-home, nobody sees your way. In live coding, the way is half of the grade.",
    "test": "Practice out loud: ask, plan in two sentences, write the simple version, test it, talk about limits.",
    "see": [
      "take-home",
      "edge-case",
      "clarifying-question"
    ],
    "topics": [
      "livecoding",
      "birounds"
    ],
    "roles": [
      "solutions",
      "devops",
      "bi-ae"
    ],
    "imp": {
      "devops": "less",
      "bi-ae": "more"
    },
    "from": [
      "se-fde:live-coding"
    ]
  },
  {
    "id": "clarifying-question",
    "term": "Clarifying question",
    "full": "",
    "topic": "livecoding",
    "match": [
      "clarifying question",
      "clarifying questions"
    ],
    "short": "A question whose answer changes what you build.",
    "more": "Two or three are enough. Ask about the input, the odd cases, and what the result is used for. Say what you will do with the answer.",
    "ex": "\"If the same order comes twice, should I keep the newer one?\"",
    "vs": "\"How many employees do you have?\" may be interesting, but it changes nothing here.",
    "test": "Before you type, ask one question about the data and one about the result.",
    "see": [
      "live-coding",
      "problem-statement"
    ],
    "topics": [
      "livecoding",
      "birounds"
    ],
    "roles": [
      "solutions",
      "devops",
      "bi-ae"
    ],
    "imp": {
      "devops": "less",
      "bi-ae": "more"
    },
    "from": [
      "se-fde:clarifying-question"
    ]
  },
  {
    "id": "happy-path",
    "term": "Happy path",
    "full": "",
    "topic": "livecoding",
    "local": true,
    "match": [
      "happy path"
    ],
    "short": "The normal case, where the input is clean and nothing goes wrong.",
    "more": "Make it work first, so that you have something to show. Then add the cases that hurt, one after the other.",
    "ex": "Ten clean rows go in, and three customers with the right totals come out.",
    "vs": "Edge cases start where the happy path ends.",
    "test": "Say it: \"This is the happy path. Next I'll take an empty file and a missing amount.\"",
    "see": [
      "edge-case"
    ],
    "topics": [
      "livecoding"
    ],
    "roles": [
      "solutions",
      "devops"
    ],
    "imp": {
      "devops": "less"
    },
    "from": [
      "se-fde:happy-path"
    ]
  },
  {
    "id": "unit-test",
    "term": "Unit test",
    "full": "",
    "topic": "livecoding",
    "local": true,
    "match": [
      "unit test",
      "unit tests"
    ],
    "short": "A small check in code: for this input, this function must give that result.",
    "more": "In an interview, two or three short ones are enough. Take one normal case and one that could break it. You can use plain `assert` lines.",
    "ex": "`assert to_cents({\"amount\": \"1,200.50\"}) == 120050`",
    "vs": "An example shows how it works. A test tells you when it stops working.",
    "test": "Write the first test before you improve anything. Then you can change the code without fear.",
    "see": [
      "edge-case",
      "regression-set"
    ],
    "topics": [
      "livecoding"
    ],
    "roles": [
      "solutions",
      "devops"
    ],
    "imp": {
      "devops": "more"
    },
    "from": [
      "se-fde:unit-test"
    ]
  },
  {
    "id": "reproduce-a-bug",
    "term": "Reproduce a bug",
    "full": "",
    "topic": "livecoding",
    "local": true,
    "match": [
      "reproduce the bug",
      "reproduce a bug",
      "reproduce it"
    ],
    "short": "Make the mistake happen again, on purpose, with the smallest input that still shows it.",
    "more": "If you can't make it happen, you can't know that you fixed it. Cut the input in half, again and again, until only the bad row is left.",
    "ex": "The import fails with 4,000 rows. It also fails with row 2,817 alone.",
    "vs": "Guessing changes the code until it looks right. Reproducing shows you what is wrong.",
    "test": "Say: \"First I want to see it fail with one row.\"",
    "see": [
      "stack-trace",
      "unit-test"
    ],
    "topics": [
      "livecoding"
    ],
    "roles": [
      "solutions",
      "devops"
    ],
    "imp": {
      "devops": "less"
    },
    "from": [
      "se-fde:reproduce-a-bug"
    ]
  },
  {
    "id": "off-by-one",
    "term": "Off-by-one error",
    "full": "",
    "topic": "livecoding",
    "local": true,
    "match": [
      "off-by-one",
      "off by one"
    ],
    "short": "A loop or a range that ends one step too early or too late.",
    "more": "Typical places are the last page of an API, the last day of a month, and the end of a list. Try the smallest numbers: none, one, exactly one full page.",
    "ex": "250 records at 100 per page need three calls. The code stops after two.",
    "vs": "A wrong rule gives wrong results everywhere. An off-by-one error shows only at the edges.",
    "test": "For every loop, say out loud what happens in the last round.",
    "see": [
      "edge-case",
      "pagination"
    ],
    "topics": [
      "livecoding"
    ],
    "roles": [
      "solutions",
      "devops"
    ],
    "imp": {
      "devops": "less"
    },
    "from": [
      "se-fde:off-by-one"
    ]
  },
  {
    "id": "trace-by-hand",
    "term": "Trace by hand",
    "full": "",
    "topic": "livecoding",
    "local": true,
    "match": [
      "trace by hand",
      "trace it by hand"
    ],
    "short": "Go through the code line by line with a tiny input, and write down the values.",
    "more": "It finds most small mistakes, and it shows the interviewer how you think. It also helps when you read code that you have never seen.",
    "ex": "\"The list is 5, 0, 0, 7. Now s is 0, so it goes. The loop moves on, and s is 7.\"",
    "vs": "A debugger shows you the values. Here you say them yourself, before you run it.",
    "test": "Do it once before you say \"I'm done\".",
    "see": [
      "off-by-one",
      "live-coding"
    ],
    "topics": [
      "livecoding",
      "birounds"
    ],
    "roles": [
      "solutions",
      "devops",
      "bi-ae"
    ],
    "imp": {
      "devops": "more",
      "bi-ae": "more"
    },
    "from": [
      "se-fde:trace-by-hand"
    ]
  },
  {
    "id": "sliding-window",
    "term": "Sliding window",
    "full": "",
    "topic": "livecoding",
    "local": true,
    "match": [
      "sliding window",
      "sliding windows"
    ],
    "short": "A stretch of a list that moves forward: new items come in on the right, old ones fall out on the left. For times, sort the list first.",
    "more": "Use it for \"the busiest hour\", \"the longest run\" or \"more than 3 calls in any 10 seconds\". Each item goes in once and out once, so the work grows with the list, not with its square.",
    "ex": "The busiest 60 minutes of a day: for each sale, drop the sales on the left that are 60 minutes old or older, and count what is left.",
    "vs": "Whole clock hours are fixed boxes. A rush from 9:40 to 10:20 is cut into two boxes, and neither looks busy.",
    "test": "Say which border moves, and when. Both only move forward.",
    "see": [
      "live-coding",
      "big-o"
    ],
    "topics": [
      "livecoding"
    ],
    "roles": [
      "solutions",
      "devops"
    ],
    "imp": {
      "devops": "more"
    },
    "from": [
      "se-fde:sliding-window"
    ]
  },
  {
    "id": "binary-search",
    "term": "Binary search",
    "full": "",
    "topic": "livecoding",
    "local": true,
    "match": [
      "binary search"
    ],
    "short": "Finding a place in a sorted list by looking at the middle and dropping one half, again and again.",
    "more": "It needs very few looks: 10 for 1,000 items, 20 for a million. It also finds the first day, version or row where something is wrong, if everything after it is wrong too.",
    "ex": "A report has been wrong since some day this year. Check the middle day, keep the half with the change, and you know the day after 9 checks.",
    "vs": "Going through one by one works in any order. Halving works only if the list is sorted, or if good and bad are not mixed.",
    "test": "Say the condition before you use it: \"This works, because the list is sorted.\"",
    "see": [
      "big-o",
      "set-lookup"
    ],
    "topics": [
      "livecoding"
    ],
    "roles": [
      "solutions",
      "devops"
    ],
    "imp": {
      "devops": "less"
    },
    "from": [
      "se-fde:binary-search"
    ]
  },
  {
    "id": "breadth-first-search",
    "term": "Breadth-first search",
    "full": "BFS",
    "topic": "livecoding",
    "local": true,
    "match": [
      "breadth-first search",
      "breadth first search",
      "BFS"
    ],
    "short": "Walking through a network level by level: first all direct neighbors, then their neighbors, and so on.",
    "more": "It needs a queue of places to visit and a set of places already seen. The first time you reach a place, you have used the fewest steps.",
    "ex": "Which systems stop when the database stops? First the ones that use it directly, then the ones that use those.",
    "vs": "Depth-first search follows one path to its end before it tries the next. It finds everything too, but not the nearest first.",
    "test": "Always keep the set of seen places. Without it, two systems that need each other make an endless loop.",
    "see": [
      "stack-and-queue",
      "big-o"
    ],
    "topics": [
      "livecoding"
    ],
    "roles": [
      "solutions",
      "devops"
    ],
    "imp": {
      "devops": "less"
    },
    "from": [
      "se-fde:breadth-first-search"
    ]
  },
  {
    "id": "stack-and-queue",
    "term": "Stack and queue",
    "full": "",
    "topic": "livecoding",
    "local": true,
    "match": [
      "last in, first out",
      "first in, first out",
      "LIFO",
      "FIFO queue"
    ],
    "short": "Two ways to line things up. In a stack, the last one in comes out first. In a queue, the first one in comes out first.",
    "more": "A stack is a pile of plates: undo, brackets that open and close, steps inside steps. A queue is a line at a counter: jobs in order, neighbors to visit next.",
    "ex": "Python: a list with `append()` and `pop()` is a stack. A `deque` with `append()` and `popleft()` is a queue.",
    "vs": "`pop(0)` on a long list gives the same result as a queue, but it is slow, because everything behind it has to move up.",
    "test": "Ask which one you need: the newest or the oldest first?",
    "see": [
      "breadth-first-search",
      "live-coding"
    ],
    "topics": [
      "livecoding"
    ],
    "roles": [
      "solutions",
      "devops"
    ],
    "imp": {
      "devops": "less"
    },
    "from": [
      "se-fde:stack-and-queue"
    ]
  },
  {
    "id": "heap",
    "term": "Heap",
    "full": "a priority queue; heapq in Python",
    "topic": "livecoding",
    "local": true,
    "match": [
      "heapq",
      "min-heap",
      "priority queue"
    ],
    "short": "A list kept in an order where the smallest item is always first, at index 0. Adding an item, or taking the smallest one out, takes about log n steps.",
    "more": "Python's heapq module works on a plain list. To keep the k largest items of a long stream, keep a heap of k items, and replace its smallest item whenever a larger one comes in. That costs about n log k steps and memory for k items.",
    "ex": "`heapq.heappush(h, 5)`, then `heapq.heappush(h, 2)`: now `h[0]` is 2.",
    "vs": "Sorting puts everything in order once. A heap keeps only the smallest item at hand, which is cheaper when you need a few items, or when new items keep coming.",
    "test": "Write the loop for the k largest items from memory, and say what it costs.",
    "see": [
      "stack-and-queue",
      "breadth-first-search",
      "big-o"
    ],
    "topics": [
      "livecoding",
      "python"
    ],
    "roles": [
      "data-ai",
      "solutions"
    ],
    "from": [
      "ai-eng-2026-12-23:heap"
    ],
    "imp": {
      "data-ai": "less",
      "solutions": "less"
    }
  },
  {
    "id": "sorting-algorithms",
    "term": "Sorting algorithms",
    "topic": "livecoding",
    "match": [
      "sorting algorithm",
      "sorting algorithms",
      "merge sort",
      "quicksort",
      "heapsort"
    ],
    "short": "Methods that put items in order, such as merge sort, quicksort and heapsort; they differ in speed, memory and stability.",
    "more": "For n items, merge sort and heapsort need O(n log n) steps even in the worst case; quicksort can need O(n²) with bad pivots. The pivot is the item that quicksort uses to split the list into smaller and larger items. A stable sort keeps items with equal keys in their old order: merge sort does, quicksort and heapsort usually don't. Python's `sorted()` is Timsort, a stable merge sort that gains from order already in the data.",
    "ex": "On 1,000 items that were sorted already, quicksort with the first item as pivot made 499,500 comparisons, merge sort about 5,000 and Python's `sorted()` 999 (counted in Python 3.12).",
    "vs": "Binary search finds an item in a list that is already sorted, and a sorting algorithm makes that order. Stable is about ties; in place means that the items stay in the same memory.",
    "test": "For quicksort with the first item as pivot, a list that is already sorted is the worst case. A random pivot protects against it.",
    "see": [
      "big-o",
      "py-sort-stability",
      "heap",
      "binary-search"
    ],
    "topics": [
      "livecoding",
      "python"
    ],
    "roles": [
      "data-ai",
      "solutions"
    ],
    "from": [
      "missing-concepts-2026-12-24:sorting-algorithms"
    ],
    "imp": {
      "data-ai": "less",
      "solutions": "less"
    }
  }
]);

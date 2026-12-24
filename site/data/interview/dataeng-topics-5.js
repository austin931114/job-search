// Data engineering interview guide, part 7: star schema or snowflake schema. Written 2026-12-24.
// Two candidate reports ask it, one of them together with OLTP and OLAP and slowly changing dimensions.
// Each fact was read on the linked page that day. The two queries ran on PostgreSQL 16 with the same small data set.
(function () {
  var G = window.INTERVIEW.dataeng, DOC = "Other official documentation";
  G.sources = G.sources || {};
  Object.assign(G.sources, {
    "g5-star": { g: DOC, t: "Power BI: understand star schema", u: "https://learn.microsoft.com/en-us/power-bi/guidance/star-schema" },
    "g5-dim": { g: DOC, t: "Microsoft Fabric: dimension tables in a warehouse", u: "https://learn.microsoft.com/en-us/fabric/data-warehouse/dimensional-modeling-dimension-tables" },
    "g5-olap": { g: DOC, t: "AWS: the difference between OLAP and OLTP", u: "https://aws.amazon.com/compare/the-difference-between-olap-and-oltp/" }
  });
  G.topics = (G.topics || []).concat([
    { id: "starsnow", group: "model", imp: "more", title: "Star schema or snowflake schema",
      why: "A data engineer candidate reported it in 2026, and a BI report developer reported it together with OLTP, OLAP and slowly changing dimensions. So expect these four in one talk.",
      what: "Both have a fact table in the middle, with one row per event, such as an order line. In a **star**, each thing around it is one table: product, customer, date. In a **snowflake**, a thing is split again: product, then subcategory, then category. [[g5-star]]",
      table: { head: ["", "Star", "Snowflake"],
        rows: [
          ["Product data", "One table, with the category name in each row", "Three tables: product, subcategory, category"],
          ["Joins for sales by category", "1", "3"],
          ["Repeated text", "Yes, \"Bikes\" stands in every bike row", "No, it stands there once"],
          ["Rename a category", "Update many rows", "Update one row"],
          ["For the person who writes a report", "One table to look in", "Several tables to find and join"]
        ] },
      more: [
        { title: "The same question in both (tested, same result)",
          code: "-- star\nselect p.category, sum(f.amount) as sales\nfrom fact_sales f\njoin dim_product p on p.product_id = f.product_id\ngroup by p.category;\n\n-- snowflake\nselect c.category, sum(f.amount) as sales\nfrom fact_sales f\njoin sf_product p on p.product_id = f.product_id\njoin sf_subcategory s on s.subcategory_id = p.subcategory_id\njoin sf_category c on c.category_id = s.category_id\ngroup by c.category;",
          note: "Both gave Bikes 1,300 and Parts 110." },
        { title: "When a snowflake is worth it", items: [
          "The dimension is extremely large, and the saved storage matters more than the speed of a query. [[g5-dim]]",
          "Facts come at two levels. Sales are per product, but targets are per subcategory, so the subcategory needs its own key. [[g5-dim]]",
          "You must keep the history of the higher level by itself, for example which manager led a category and when. [[g5-dim]]"
        ] },
        "**The middle way.** Keep the split tables in the warehouse, and give the report one view that joins them. Microsoft suggests this for a snowflake in Fabric. [[g5-dim]] So the reader sees a star.",
        { title: "The three words that come with it", head: ["Word", "In one sentence"],
          rows: [
            ["OLTP", "The database behind an app: many small reads and writes, such as one new order [[g5-olap]]"],
            ["OLAP", "The database for analysis: few, large reads over many rows [[g5-olap]]"],
            ["Slowly changing dimension", "A rule for what happens when a value changes: type 1 overwrites it, and type 2 adds a new row with dates [[g5-dim]]"]
          ] }
      ],
      breaks: [
        "**\"Snowflake schema\" and the company Snowflake.** They're two different things. You can build a star in Snowflake.",
        "**\"A snowflake is better, because it has no repeats.\"** That's a rule for app databases. In a warehouse, the repeated text is cheap, and the extra joins cost time.",
        "**No reason in the answer.** The question ends with \"why\". Name the joins, the reader and the size.",
        "**Skipping the grain.** Say what one row of the fact table means before you talk about shapes."
      ],
      checks: [
        "**Fact table:** Events with numbers, such as order lines.",
        "**Dimension:** The who, what, where and when that describe the event.",
        "**Normalized:** Each piece of information is stored once.",
        "**Grain:** What one row means."
      ],
      next: [
        { q: "How do you design for OLTP, and how for OLAP?", a: "For an app, I split the tables, so each fact is stored once and an update touches one row. For analysis, I join the descriptions back into a few wide tables, because people read a lot and rarely change a row. A pipeline copies from the first to the second." },
        { q: "Explain slowly changing dimensions.", a: "A customer moves from Texas to Ohio. With type 1, I overwrite the state, and old sales now count for Ohio. With type 2, I close the old row with an end date and add a new one, so old sales stay in Texas. Type 3 keeps the old value in an extra column. I ask the business which report they need." },
        { q: "One product category table is used by two facts. Star or snowflake?", a: "Sales are per product and targets are per category. I'd give the category its own table with a key, link the targets to it, and still keep the category name in the product table for simple reports." },
        { q: "Does the extra join really matter?", a: "It depends on the engine and the size. A join to a table with 20 categories is quick. The bigger cost is often for people: more tables to understand, and more places to make a wrong join. I'd measure before I say that speed is the reason." }
      ],
      q: "Star schema or snowflake schema: which do you choose, and why?",
      a: "I start with a star. In the middle there's the fact table, with one row per order line. Around it there's one table for product, one for customer and one for date. The category name stands right in the product table. I choose that for two reasons. A question like sales by category needs one join and not three. And people who build reports find everything about a product in one place. A snowflake splits the product table again, into product, subcategory and category. It saves some space, and a new category name is one update. In a warehouse that's rarely worth the extra joins. But I'd split in a few cases. One is a very large dimension. Another is when targets are set per category and sales are per product, because then the category needs its own key. Even then, I can give the report a view that joins the parts, so people still see a star. Before all that, I agree on what one row of the fact table means.",
      short: "I start with a star: one fact table with a row per order line, and one table each for product, customer and date. Sales by category needs one join, and people find everything about a product in one place. A snowflake splits product into product, subcategory and category. That saves space but adds joins. I'd use it for a very large dimension, or when targets are set per category. Reports still get one joined view.",
      points: ["**Star first.** One fact table, and one table for each thing around it.", "**Why.** Fewer joins, and one place to look for the reader.", "**Snowflake.** Splits a dimension again. Less repeated text, more joins.", "**When to split.** A very large dimension, or facts at two levels, such as targets per category.", "**Middle way.** Keep the split tables, and give reports one joined view."],
      basis: "know", s: "g5-star g5-dim g5-olap" }
  ]);
})();

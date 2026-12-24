// Databases interview guide, part 8: what SQL is, in simple words. Written 2026-12-24.
// A technical support engineer candidate reported it in 2026. The query ran on PostgreSQL 16 with three rows.
(function () {
  var G = window.INTERVIEW.db;
  G.sources = G.sources || {};
  Object.assign(G.sources, {
    "g6-what": { g: "PostgreSQL", t: "PostgreSQL tutorial: the SQL language", u: "https://www.postgresql.org/docs/current/tutorial-sql.html" },
    "g6-tables": { g: "PostgreSQL", t: "PostgreSQL tutorial: tables, rows and columns", u: "https://www.postgresql.org/docs/current/tutorial-concepts.html" },
    "g6-cmds": { g: "PostgreSQL", t: "PostgreSQL: all SQL commands", u: "https://www.postgresql.org/docs/current/sql-commands.html" }
  });
  G.topics = (G.topics || []).concat([
    { id: "whatsql", group: "basics", imp: "more", title: "What SQL is, and what you use it for",
      why: "A technical support engineer candidate reported it in 2026. A question this simple checks if you can explain it to a customer. Be ready to write a small query right after it.",
      what: "**SQL** is the language to ask questions to a relational database. The data is in tables, with rows and columns. [[g6-tables]] You say **what** you want, and the database works out **how** to get it.",
      more: [
        { title: "One query, read aloud (tested)", code: "select city, count(*) as customers\nfrom customers\ngroup by city\norder by customers desc;",
          note: "\"Give me each city and the number of its customers, the largest first.\" With three customers it gives Reston 2, Austin 1." },
        { title: "What you can do with it", head: ["Job", "Commands"],
          rows: [["Read", "`SELECT`"], ["Change data", "`INSERT`, `UPDATE`, `DELETE`"], ["Build the tables", "`CREATE TABLE`, `ALTER TABLE`, `DROP TABLE`"], ["Give rights", "`GRANT`, `REVOKE`"], ["Keep changes together", "`BEGIN`, `COMMIT`, `ROLLBACK`"]] },
        { title: "Who uses it for what", items: [
          "**Support:** see why one customer's order is missing, without changing anything.",
          "**Analyst:** sales per month and region.",
          "**App:** save an order when somebody clicks on Buy."
        ] },
        "**SQL isn't one product.** PostgreSQL, MySQL, SQL Server and Oracle are databases that all speak SQL. The basics are the same, but each has its own extras, for example for dates."
      ],
      breaks: [
        "**\"SQL is a database.\"** It's the language. MySQL is a database.",
        "**A long history lesson.** Two sentences and an example are enough.",
        "**`UPDATE` without `WHERE`.** It changes every row. Run a `SELECT` with the same `WHERE` first."
      ],
      checks: [
        "**Table:** Rows and columns, such as all customers.",
        "**Query:** A question to the database.",
        "**Primary key:** The column that makes each row unique, such as the customer ID.",
        "**Join:** Puts rows from two tables together that belong to each other."
      ],
      next: [
        { q: "What is the difference between WHERE and HAVING?", a: "WHERE filters rows before they're grouped. HAVING filters the groups afterwards. So \"only orders from 2026\" goes in WHERE, and \"only cities with more than ten orders\" goes in HAVING." },
        { q: "When would you not use an SQL database?", a: "When the data doesn't fit in tables, or when I only look things up by one key, very often and very fast. Then a document or key-value store can fit better. For orders, customers and money, I'd stay with SQL." },
        { q: "A customer says that an order is missing. How does SQL help you?", a: "I read the orders of that customer ID for that day, with the status. Maybe it's there, but canceled, or it belongs to a second account with another email. I only read. If something has to change, I follow the team's rule for that." }
      ],
      q: "What is SQL, and what do you use it for?",
      a: "SQL is the language that you use to talk to a database. The data is in tables, a bit like sheets in Excel. One table has the customers, and another one has the orders. With SQL, I ask a question, and the database gives me the rows. For example: give me each city and the number of its customers, the largest first. I say what I want, and the database finds the way. I can also add, change and delete rows, and create new tables. In a support job, I'd mostly use it to read. If a customer says that an order is missing, I look for the customer's ID and see the orders and their status. That's faster than clicking through screens, and I can see things that the app doesn't show. I'm careful with commands that change data. I run a select with the same condition first, to see which rows it would touch. Many databases speak SQL, such as PostgreSQL, MySQL and SQL Server, and the basics are the same.",
      short: "SQL is the language to talk to a database. The data is in tables, with rows and columns, and I ask a question, such as: how many customers are in each city? I say what I want, and the database finds the way. I can also add, change and delete rows. In support, I mostly read, for example to find a missing order. Before a change, I check with a select which rows it touches.",
      points: ["**A language.** You use it to talk to a relational database.", "**Tables.** Rows and columns, such as customers and orders.", "**You say what, not how.** The database finds the way to the rows.", "**Read and change.** Select, insert, update and delete.", "**Be careful.** Run a select first to see which rows a change would touch."],
      basis: "know", s: "g6-what g6-tables g6-cmds" }
  ]);
})();

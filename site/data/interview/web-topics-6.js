// Web and mobile interview guide, part 8: the four types of S3 buckets. Written 2026-12-24.
// A DevOps candidate reported it in 2026. Every fact was read in the Amazon S3 user guide that day.
(function () {
  var G = window.INTERVIEW.web;
  G.sources = G.sources || {};
  Object.assign(G.sources, {
    "g6-s3": { t: "Amazon S3: what it is, and the types of buckets", u: "https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html" },
    "g6-s3dir": { t: "Amazon S3: directory buckets", u: "https://docs.aws.amazon.com/AmazonS3/latest/userguide/directory-buckets-overview.html" },
    "g6-s3tab": { t: "Amazon S3: table buckets", u: "https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-tables.html" },
    "g6-s3vec": { t: "Amazon S3: vector buckets", u: "https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-vectors.html" }
  });
  G.topics = (G.topics || []).concat([
    { id: "s3-types", group: "hosting", imp: "less", title: "The four types of S3 buckets",
      why: "A DevOps candidate reported it in 2026. The three other types are new, so many people know only the normal bucket.",
      what: "As of December 2026, S3 has four types of buckets: **general purpose**, **directory**, **table** and **vector**. [[g6-s3]] You choose the type when you create the bucket. For almost everything, it's general purpose.",
      table: { head: ["Type", "Made for", "Example"],
        rows: [
          ["General purpose", "Most files, with all the usual storage classes [[g6-s3]]", "Photos, backups, a static website"],
          ["Directory", "Very fast access in one Availability Zone, or data that must stay in a Local Zone [[g6-s3dir]]", "A job that reads millions of small files again and again"],
          ["Table", "Tables in the Apache Iceberg format, for analysis with SQL [[g6-s3tab]]", "Sales of every day, read with Athena"],
          ["Vector", "Lists of numbers that stand for the meaning of a text or a picture [[g6-s3vec]]", "\"Find documents like this one\" for an AI app"]
        ] },
      more: [
        { title: "What's different in a directory bucket", items: [
          "It has real folders. In a general purpose bucket, a folder is only a part of the object's name.",
          "The storage class S3 Express One Zone answers in single-digit milliseconds. [[g6-s3dir]]",
          "The data is in one zone. If that zone is lost, the data can be lost, so keep a second copy of anything you can't make again.",
          "Public access is always off. [[g6-s3dir]]"
        ] },
        "**What a table bucket does for you.** It keeps the table in order in the background, for example by joining many small files into larger ones. In a normal bucket, you do that by yourself. [[g6-s3tab]]",
        "**Bucket type or storage class?** Two different things. The type says what kind of bucket it is. The class, such as Standard or Glacier, says how one object is stored and what it costs."
      ],
      breaks: [
        "**Answering with storage classes.** Standard, Infrequent Access and Glacier aren't bucket types.",
        "**A directory bucket for the only copy of backups.** It's in one zone.",
        "**\"Public and private buckets.\"** That's a setting, not a type."
      ],
      checks: [
        "**Object:** A file in S3, with its name (the key) and its data.",
        "**Availability Zone:** One or more data centers of a Region, separate from the others.",
        "**Apache Iceberg:** An open format that makes files work like a database table.",
        "**Vector:** A list of numbers. Two texts with a similar meaning have similar lists."
      ],
      next: [
        { q: "Which one do you take for a static website?", a: "A general purpose bucket, kept private, with CloudFront in front of it. The other three can't do this job." },
        { q: "Why not put the Iceberg tables in a normal bucket?", a: "You can, and many teams do. Then you have to care for the small files and old versions by yourself. A table bucket does that work for you. I'd compare the price and which tools can read it." },
        { q: "When is S3 the wrong place for vectors?", a: "When each search must be as fast as possible, many times a second. AWS itself says that it suits less frequent queries. [[g6-s3vec]] Then a vector database fits better." }
      ],
      q: "Which types of S3 buckets are there, and when do you use each one?",
      a: "There are four at the moment. The normal one is called general purpose. I use it for nearly everything: uploads, backups, logs and static websites. The second is a directory bucket. It keeps the data in one zone, close to the servers, and answers in a few milliseconds. That helps a job that reads a lot of small files. But I wouldn't put the only copy of something there, because it's one zone. The third is a table bucket. It holds tables in the Iceberg format, and you query them with SQL, for example in Athena. S3 cleans up the small files by itself. The fourth is a vector bucket, for AI search. It stores lists of numbers and finds the ones that are close to a question. So my rule is simple. I start with general purpose. I only take another one if I have its special case: speed in one zone, tables, or vectors. And I don't mix that up with storage classes, such as Glacier.",
      short: "There are four. General purpose is the normal one, for uploads, backups and static websites. A directory bucket is very fast, but it keeps the data in one zone, so I wouldn't put the only copy there. A table bucket holds Iceberg tables for SQL. A vector bucket is for AI search, to find similar texts. I start with general purpose. Storage classes, such as Glacier, are something else.",
      points: ["**General purpose.** The normal bucket, for almost everything.", "**Directory.** Very fast, but only in one zone.", "**Table.** Iceberg tables that you query with SQL.", "**Vector.** Search by meaning, for AI apps.", "**Not a storage class.** Standard and Glacier say how one object is stored."],
      basis: "know", s: "g6-s3 g6-s3dir g6-s3tab g6-s3vec" }
  ]);
})();

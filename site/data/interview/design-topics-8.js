// Solution design interview guide: systems with many readers (written 2026-12-24): a feed, files, search, a leaderboard, a crawler, a news site, live video.
// Each part: what to ask, a drawing in words, the numbers, two decisions, the code of the hard part, what breaks.
// The Python ran in 3.14, the SQL in SQLite 3.51, the video commands in ffmpeg 8.0. Redis, S3 and Elasticsearch were checked in their docs, not run.
(function () {
  var G = window.INTERVIEW.design;
  G.topicGroups = G.topicGroups || [];
  if (!G.topicGroups.some(function (x) { return x.id === "backend"; })) G.topicGroups.push({ id: "backend", title: "Systems that developers are asked to design" });
  G.sources = G.sources || {};
  Object.assign(G.sources, {
 v8_feed_oct: {
  g: "Candidates, interviewers and prep sites",
  t: "Interview Experiences: a senior software engineer report, October 2026",
  u: "https://interviewexperiences.in/experience/okta/okta-interview-experience-senior-software-engineer"
 },
 v8_photo: {
  g: "Candidates, interviewers and prep sites",
  t: "GeeksforGeeks: a product engineer report with a photo app, 2025",
  u: "https://www.geeksforgeeks.org/interview-experiences/squadstack-interview-experience-for-product-engineer-2/"
 },
 v8_feed_nov: {
  g: "Candidates, interviewers and prep sites",
  t: "PracHub: a backend engineer report, April 2026",
  u: "https://prachub.com/interview-experiences/helpshift-backend-engineer-interview-min-stack-news-feed-design-and-a-borderline-hr-call"
 },
 v8_vault: {
  g: "Candidates, interviewers and prep sites",
  t: "PracHub: a software engineer report on file storage, November 2026",
  u: "https://prachub.com/interview-experiences/abnormal-ai-software-engineer-interview-on-file-storage-and-deduplication-39492"
 },
 v8_tcp: {
  g: "Candidates, interviewers and prep sites",
  t: "Juejin (Chinese): a Go backend report, 2025",
  u: "https://juejin.cn/post/7485647396866293779"
 },
 v8_search_ml: {
  g: "Candidates, interviewers and prep sites",
  t: "Aced: a machine learning engineer report with a search design, 2026",
  u: "https://www.aced.io/experiences/shopify-senior-machine-learning-engineer-interview-cc32e8"
 },
 v8_board: {
  g: "Candidates, interviewers and prep sites",
  t: "PracHub: a software engineer report with five rounds, 2026",
  u: "https://prachub.com/interview-experiences/meta-software-engineer-interview-experience-five-rounds-including-ai-coding-and-a-new-agentic-system-design-round"
 },
 v8_news: {
  g: "Candidates, interviewers and prep sites",
  t: "PracHub: a software engineer report with a news aggregator, August 2026",
  u: "https://prachub.com/interview-experiences/rippling-software-engineer-interview-experience-a-news-aggregator-design-followed-by-a-fast-rejection"
 },
 s3_limits8: {
  g: "Cloud, data and operations",
  t: "Amazon S3: limits of a multipart upload",
  u: "https://docs.aws.amazon.com/AmazonS3/latest/userguide/qfacts.html"
 },
 s3_cond8: {
  g: "Cloud, data and operations",
  t: "Amazon S3: write only if the key is new (If-None-Match)",
  u: "https://docs.aws.amazon.com/AmazonS3/latest/userguide/conditional-writes.html"
 },
 s3_abort8: {
  g: "Cloud, data and operations",
  t: "Amazon S3: a rule that deletes unfinished uploads",
  u: "https://docs.aws.amazon.com/AmazonS3/latest/userguide/mpu-abort-incomplete-mpu-lifecycle-config.html"
 },
 dbx_hash8: {
  g: "Cloud, data and operations",
  t: "Dropbox: how the content hash of a file is made",
  u: "https://docs.dropboxapi.com/dropbox-api/docs/technical-reference/content-hash"
 },
 tus8: {
  g: "Integrations, APIs and queues",
  t: "tus: an open protocol for uploads that can go on after a break",
  u: "https://tus.io/protocols/resumable-upload"
 },
 rfc9309: {
  g: "Integrations, APIs and queues",
  t: "RFC 9309: robots.txt, the rules for crawlers",
  u: "https://www.rfc-editor.org/rfc/rfc9309.html"
 },
 redis_bloom8: {
  g: "Cloud, data and operations",
  t: "Redis: Bloom filter, with bits for each item and error rates",
  u: "https://redis.io/docs/latest/develop/data-types/probabilistic/bloom-filter/"
 },
 rfc9110_304: {
  g: "Integrations, APIs and queues",
  t: "RFC 9110: If-None-Match and 304 Not Modified",
  u: "https://www.rfc-editor.org/rfc/rfc9110.html"
 },
 rss8: {
  g: "Integrations, APIs and queues",
  t: "RSS 2.0: guid, ttl and the other fields of a feed",
  u: "https://www.rssboard.org/rss-specification"
 },
 pg_trgm8: {
  g: "Cloud, data and operations",
  t: "PostgreSQL: pg_trgm, how similar two texts are",
  u: "https://www.postgresql.org/docs/current/pgtrgm.html"
 },
 es_nrt8: {
  g: "Cloud, data and operations",
  t: "Elasticsearch: near real-time search, and the refresh each second",
  u: "https://www.elastic.co/docs/manage-data/data-store/near-real-time-search"
 },
 es_bm25: {
  g: "Cloud, data and operations",
  t: "Elasticsearch: similarity, with BM25 as the default",
  u: "https://www.elastic.co/docs/reference/elasticsearch/index-settings/similarity"
 },
 es_type8: {
  g: "Cloud, data and operations",
  t: "Elasticsearch: a field for search as you type",
  u: "https://www.elastic.co/docs/reference/elasticsearch/mapping-reference/search-as-you-type"
 },
 redis_zset8: {
  g: "Cloud, data and operations",
  t: "Redis: sorted sets, and how ties are ordered",
  u: "https://redis.io/docs/latest/develop/data-types/sorted-sets/"
 },
 redis_zrevrank8: {
  g: "Cloud, data and operations",
  t: "Redis: ZREVRANK, the place of one member",
  u: "https://redis.io/docs/latest/commands/zrevrank/"
 },
 rfc8216: {
  g: "Integrations, APIs and queues",
  t: "RFC 8216: HTTP Live Streaming (HLS)",
  u: "https://www.rfc-editor.org/rfc/rfc8216.html"
 },
 apple_ll8: {
  g: "Integrations, APIs and queues",
  t: "Apple: low-latency HLS and partial segments",
  u: "https://developer.apple.com/documentation/http-live-streaming/enabling-low-latency-http-live-streaming-hls"
 },
 ivs8: {
  g: "Cloud, data and operations",
  t: "Amazon IVS: ingest protocols and latency",
  u: "https://docs.aws.amazon.com/ivs/latest/LowLatencyUserGuide/what-is.html"
 },
 yt_enc8: {
  g: "Cloud, data and operations",
  t: "YouTube: encoder settings for a live stream",
  u: "https://support.google.com/youtube/answer/2853702"
 },
 wiki_rtmp8: {
  g: "Integrations, APIs and queues",
  t: "Wikipedia: RTMP, with its port and history",
  u: "https://en.wikipedia.org/wiki/Real-Time_Messaging_Protocol"
 },
 rfc8825: {
  g: "Integrations, APIs and queues",
  t: "RFC 8825: WebRTC overview",
  u: "https://www.rfc-editor.org/rfc/rfc8825.html"
 },
 ffmpeg8: {
  g: "Cloud, data and operations",
  t: "ffmpeg: all options, such as itsoffset",
  u: "https://ffmpeg.org/ffmpeg-all.html"
 }
});
  G.topics = (G.topics || []).concat([
{
 id: "feed",
 group: "backend",
 imp: "more",
 title: "A news feed: posts, follows, and the newest ten",
 why: "Five developer reports ask for a feed like the ones of Twitter, Instagram or TikTok. One starts with four methods in memory, then wants the tables and the indexes for each [[v8_feed_oct]]. One asks for the tables of a photo app, with keys and types [[v8_photo]], another for the parts and more users [[v8_feed_nov]].",
 what: "People post and follow each other. When somebody opens the app, they see the newest posts of everybody they follow, and their own. You can collect those posts when they open the app, or write each post into the lists of all followers before. The whole question is about when you do the work.",
 table: {
  head: [
   "Ask first",
   "They say",
   "So you build"
  ],
  rows: [
   [
    "In time order, or ranked?",
    "\"The newest first\"",
    "A sort by post ID. Ranking comes later as its own step"
   ],
   [
    "How many do people follow?",
    "\"About 200\"",
    "Collecting while reading is possible at the start"
   ],
   [
    "How many followers has the largest account?",
    "\"Five million\"",
    "No copies for that account"
   ],
   [
    "How fresh must it be?",
    "\"A minute is fine\"",
    "Workers behind a queue may do the copying"
   ]
  ]
 },
 more: [
  {
   title: "The drawing, and the numbers",
   code: "WRITE  App --> API --> table post --> queue --> workers: add the post's ID to\n                                                the stored list of each follower\nREAD   App --> API --> my stored list (500 IDs) + newest posts of famous accounts\n                   --> load 10 posts by ID --> check: deleted? blocked? private?\nPHOTO  App --signed link--> object storage --> CDN --> other phones\n\n1 million people open the app 5 times a day:  5 million reads, about 58 a second\n100,000 posts a day x 200 followers:          20 million list writes, about 230 a second\n1 post of an account with 5 million fans:     5 million writes for one post",
   note: "The evening can be ten times the average, so plan for 600 reads a second."
  },
  {
   title: "Start here: two tables, two indexes, one query",
   code: "CREATE TABLE post (id INTEGER PRIMARY KEY, author INT, text TEXT, photo_key TEXT, at INT);\nCREATE INDEX post_by_author ON post (author, id DESC);\nCREATE TABLE follow (reader INT, author INT, PRIMARY KEY (reader, author));\nCREATE INDEX fans ON follow (author, reader);\n\n-- The newest ten posts. Everybody follows themselves, so my own posts are in\nSELECT p.id, p.author, p.text\nFROM follow f JOIN post p ON p.author = f.author\nWHERE f.reader = :me AND p.id < :before\nORDER BY p.id DESC LIMIT 10;",
   note: "Tested in SQLite 3.51 with a million posts and 200 followed accounts: 0.2 milliseconds, and the same ten posts as a slow check. The primary key of `follow` makes a second follow harmless. Each new person gets a row that follows themselves, because they want to see their own posts too. For the next page, send the ID of the last post as `:before`."
  },
  {
   title: "The two decisions",
   head: [
    "Decision",
    "One way",
    "The other way",
    "My choice"
   ],
   rows: [
    [
     "When to do the work",
     "Pull: collect when somebody reads. Writing is cheap",
     "Push: copy each post into the followers' lists. Reading is cheap",
     "Pull first. Push when reading gets slow, but never for famous accounts"
    ],
    [
     "What the list stores",
     "The whole post",
     "Only its ID",
     "The ID. An edit or a delete then changes one row, not a million copies"
    ]
   ]
  },
  {
   title: "Both together: push for most, pull for the famous",
   code: "class Feed:\n    def __init__(self, big=10_000, keep=500):\n        self.big, self.keep, self.famous = big, keep, set()\n        self.posts = defaultdict(list)            # author -> [(time, post, author)]\n        self.follows, self.fans = defaultdict(set), defaultdict(set)\n        self.stored = defaultdict(list)           # reader -> the newest entries, sorted\n    def _put(self, reader, entry):\n        bisect.insort(self.stored[reader], entry)\n        del self.stored[reader][:-self.keep]\n    def follow(self, me, who):\n        self.follows[me].add(who); self.fans[who].add(me)\n        if len(self.fans[who]) >= self.big:\n            self.famous.add(who)\n        for entry in self.posts[who][-self.keep:]:\n            self._put(me, entry)\n    def unfollow(self, me, who):                  # the old entries stay; reading skips them\n        self.follows[me].discard(who); self.fans[who].discard(me)\n    def post(self, who, post, now):\n        self.posts[who].append((now, post, who))\n        if who not in self.famous:                # push: write it into each fan's list\n            for fan in self.fans[who]:            # in real life: workers behind a queue\n                self._put(fan, (now, post, who))\n    def latest(self, me, n=10):\n        found = {e for e in self.stored[me] if e[2] in self.follows[me]}\n        for who in self.follows[me] & self.famous | {me}:   # pull: famous ones, and me\n            found.update(self.posts[who][-n:])\n        return [post for _, post, _ in heapq.nlargest(n, found)]",
   note: "Tested in Python 3.14: 300 random runs with follows, unfollows and posts gave the same ten posts as a plain check. This is also the answer when they want four methods in memory."
  }
 ],
 deep: [
  "A paper on this question chooses push or pull for each pair of writer and reader, by how often one posts and the other reads [[qb3_feed]].",
  "**Tables for a photo app.** person, post (author, text, time), photo (post, storage key, order), follow, reaction (person and post as the key), comment. The photo itself goes to object storage, and the table has only its key."
 ],
 breaks: [
  "**A famous account posts.** Five million copies fill the queue, and everybody's posts come late. So don't copy those posts. Readers fetch them.",
  "**A private or deleted post still shows.** The lists have old IDs. Check each post when you load it.",
  "**The stored lists are lost.** They're only copies. Build a list again from the two tables when its owner comes back.",
  "**Somebody comes back after a year.** Don't write into the lists of people who never open the app. Build theirs on the first visit."
 ],
 checks: [
  "You start with a queue, workers and a cache for an app with 10,000 users. One query does it.",
  "You ask for page 2 with OFFSET. New posts move everything, and people see posts twice.",
  "You forget your own new post. The writer wants to see it at once."
 ],
 q: "Design a news feed. People post, follow each other, and see the newest posts of the people they follow.",
 a: "First I ask whether it's in time order, how many accounts people follow, and how large the largest account is. Then I look at the numbers. People read a feed far more often than they post.\n\nI start with two tables, posts and follows, and an index on author and post ID. One query collects the newest ten, with my own posts in it. That works for a long time.\n\nWhen reading gets slow, I do the work earlier. A new post goes on a queue, and workers write its ID into a stored list for each follower. Opening the app is then one lookup. The list has only IDs, so an edit or a delete changes one row.\n\nThat breaks for famous accounts. One post would mean five million writes. So I don't copy their posts. When somebody opens the feed, I take the stored list and add the newest posts of the few famous accounts they follow.\n\nBefore I show a post, I check that it still exists and that this reader may see it. Photos go to object storage and a CDN. If the lists are lost, I build them again from the tables.",
 short: "People read far more often than they post, so reading must be cheap. I start with posts, follows, and one query with an index. When that gets slow, workers copy each new post's ID into a stored list for every follower. For famous accounts I don't copy. Their posts are added when somebody reads. The list has only IDs, and deleted or private posts are checked at the end.",
 points: [
  "**Start simple.** Two tables, an index on author and post ID, one query.",
  "**Push.** Workers write the ID into each follower's list, so reading is one lookup.",
  "**Pull for the famous.** Five million copies for one post are too many.",
  "**Only IDs in the list.** An edit or a delete changes one row.",
  "**Check at the end.** Deleted, blocked or private posts must not show."
 ],
 basis: "know",
 next: [
  {
   q: "How do you show the next page while new posts come in?",
   a: "I don't use page numbers. The app sends the ID of the last post it has, and I return ten posts with a lower ID. New posts at the top don't move anything. When the app wants to know what's new, it asks for posts with a higher ID than its first one."
  },
  {
   q: "Now the feed is ranked. What changes?",
   a: "Only the last step. I take a few hundred posts from the stored list, give each one points and sort. I'd start with simple signals: how new it is, how often this reader reacts to that author, and how many people liked it. If the ranking service is slow or down, I show the newest first. I test a new ranking with a small group before everybody gets it."
  },
  {
   q: "Design a video app where people see videos of strangers. What's different?",
   a: "Follows matter less. One service collects a few hundred candidates, such as popular videos and videos that similar people finished. Another one sorts them. The upload is different too: the phone sends the file to storage, workers make several sizes, and only then it's published. A CDN delivers the videos, and the app loads the next one or two before you swipe."
  },
  {
   q: "Where do you store the likes?",
   a: "One row for each person and post, with both as the key. So a double tap counts once. The number on the post is a counter that I add up in the background, because one popular post would otherwise be a single row that thousands of people change. A number that's a few seconds old is fine here."
  }
 ],
 terms: [
  "db-index",
  "cdn",
  "pagination"
 ],
 s: "v8_feed_oct v8_photo v8_feed_nov qb3_feed"
},
{
 id: "filestore",
 group: "backend",
 imp: "more",
 title: "Store files like Dropbox: large uploads, breaks, and duplicates",
 why: "Four reports. One asks for a service that notices the same file by its content, shows how much space that saves, and stays right when two people upload it at once [[v8_vault]]. Others ask for Dropbox itself, for a very busy upload API, or for an upload over TCP that shows its progress [[v8_tcp]].",
 what: "The files go to object storage. A database has the list: who has which file, and which content belongs to it. A large file travels in parts, so a break costs one part. A hash of the content is its name, so the same content is stored once.",
 table: {
  head: [
   "Ask first",
   "They say",
   "So you build"
  ],
  rows: [
   [
    "How large are the files?",
    "\"Up to 50 GB\"",
    "Parts, sent straight to storage"
   ],
   [
    "What is a duplicate?",
    "\"The same bytes, not the same name\"",
    "A SHA-256 hash of the content"
   ],
   [
    "Across all customers?",
    "\"Only inside one company\"",
    "The company is part of the key"
   ],
   [
    "Do several devices stay in step?",
    "\"Yes, like a shared folder\"",
    "Blocks, versions and a list of changes"
   ]
  ]
 },
 more: [
  {
   title: "The drawing, and the numbers",
   code: "1  App --> API: name, size, hash of each part     API: which parts are missing?\n2  App ==signed links==> object storage           only the missing parts, 4 at a time\n3  App --> API: finished                          API: check, then save the rows\n4  Queue --> workers: virus check, small preview\n\ncontent   hash (key), size, refs                  one row for each different content\nfile      id, owner, folder, name, hash, version  one row for each file that people see\n\n100,000 people x 10 GB = 1 PB. If a third is duplicates, about 330 TB are saved.\n1 million files a day x 5 MB = 5 TB a day, about 58 MB a second.",
   note: "The app servers never touch the 58 MB a second. They only see names and hashes."
  },
  {
   title: "The two decisions",
   head: [
    "Decision",
    "One way",
    "The other way",
    "My choice"
   ],
   rows: [
    [
     "What gets a hash",
     "The whole file. Simple",
     "Each block of 4 MB. A small change sends one block",
     "Whole files for an archive. Blocks when people edit large files"
    ],
    [
     "Who may share content",
     "Everybody. Saves the most",
     "Only people of one company",
     "One company. Otherwise \"I have that already\" tells you what strangers have"
    ]
   ]
  },
  {
   title: "The hard part: the same file twice at the same moment",
   code: "def upload(db, store, owner, name, stream):\n    digest, size, tmp = hashlib.sha256(), 0, store / f\"tmp-{uuid.uuid4()}\"\n    with open(tmp, \"wb\") as out:\n        while part := stream.read(1 << 20):       # 1 MB at a time, never the whole file\n            digest.update(part)\n            out.write(part)\n            size += len(part)\n    key = digest.hexdigest()\n    os.replace(tmp, store / key)                  # same key, same bytes: twice does no harm\n    with db:                                      # one transaction for both rows\n        db.execute(\"\"\"INSERT INTO content (hash, size, refs) VALUES (?, ?, 1)\n                      ON CONFLICT (hash) DO UPDATE SET refs = refs + 1\"\"\", (key, size))\n        db.execute(\"INSERT INTO file (owner, name, hash) VALUES (?, ?, ?)\", (owner, name, key))\n    return key\n\ndef saved(db):                                    # bytes that duplicates did not cost\n    return db.execute(\"SELECT coalesce(sum(size * (refs - 1)), 0) FROM content\").fetchone()[0]",
   note: "Tested in Python 3.14 with SQLite: 20 people upload the same 3.5 MB at once. One file is stored, the counter says 20, and `saved` says 66.5 MB. The bytes come first and the rows second, so no row points to a missing file."
  }
 ],
 deep: [
  "**Limits of S3.** Up to 10,000 parts, each 5 MiB to 5 GiB, and only the last one may be smaller [[s3_limits8]]. With parts of 8 MiB, a file can have 78 GiB. For larger files, take larger parts.",
  "**Dropbox** cuts a file into blocks of 4 MB, takes a SHA-256 of each, and then a SHA-256 of all these hashes together [[dbx_hash8]].",
  "**Blocks have a weak spot.** I changed one byte in the middle of 160 MB: 1 of 40 blocks was new. I put one byte at the front: all 40 were new. Tools for backups therefore cut where the content says so, not every 4 MB.",
  "**Links and breaks.** A signed link lets an app write one object for a limited time [[s3_presign]]. S3 can refuse a write if the key is already there [[s3_cond8]]. The open protocol tus asks the server how many bytes it has and goes on from there [[tus8]]."
 ],
 breaks: [
  "**The connection breaks at 90%.** The app asks which parts are there and sends the rest.",
  "**Uploads that nobody finishes.** Their parts cost money. S3 can delete them after some days with a rule [[s3_abort8]].",
  "**Deleting shared content.** Take one off the counter. At zero, wait a day before you delete the bytes, because somebody may be uploading the same file right now.",
  "**The app lies about the hash.** Compute it again on your side before others share that content."
 ],
 checks: [
  "The files go into the database, or through the app server.",
  "You look for the hash first and then insert. Two uploads both find nothing. The key must decide.",
  "You compare names and sizes. Two different files can have both the same."
 ],
 q: "Design a service like Dropbox. People upload large files, and the same content should be stored only once.",
 a: "I ask how large the files are, what counts as a duplicate, and whether several devices stay in step.\n\nThe files go to object storage, and a database has the list. One table has the content: a hash, the size, and how many files use it. Another one has the files that people see: owner, name and the hash.\n\nFor an upload, the app cuts the file into parts and makes a hash of each. It asks the API which ones are missing. For those it gets signed links and sends them straight to storage, so my servers never touch the bytes. If the connection breaks, it asks again and sends only the rest.\n\nWhen all parts are there, one transaction saves both rows. The hash of the whole file is the key. If two people upload the same file at the same moment, the second insert only adds one to the counter.\n\nA delete takes one off the counter. At zero I wait a day and then delete the content, because somebody may be uploading it right now.\n\nI share content only inside one company. Otherwise the answer \"I have that already\" tells you something about strangers.",
 short: "The files go to object storage, and a database has the list. The app cuts a file into parts, hashes each, and asks which are missing. Only those go straight to storage, so a break costs one part. The hash of the whole file is the key of the content table. If two people upload the same file, the second one only adds one to a counter. A day after it is zero, I delete.",
 points: [
  "**Two tables.** Content by hash with a counter, and files with owner and name.",
  "**Parts.** Only the missing ones travel, straight to storage.",
  "**The key decides.** Two equal uploads at once give one row with a counter of two.",
  "**Bytes first, rows second.** So no row points to a missing file.",
  "**Delete late.** At zero, wait a day, then remove the bytes."
 ],
 basis: "know",
 next: [
  {
   q: "You have only a TCP connection. How do you show live progress?",
   a: "First I send a small header: name, total size, hash and size of a part. Then each part goes with its number, its length and its bytes, because TCP is a stream and has no borders between messages. The receiver writes a part to disk and answers with the total number of saved bytes. The bar uses that answer. What I've sent may still be in a buffer. After a break the receiver says where to go on."
  },
  {
   q: "The API runs on Node and Postgres and gets thousands of uploads a minute. What do you watch?",
   a: "The bytes must not go through Node, because one slow phone would keep a request open for minutes. So the API only gives out signed links. Postgres gets one short transaction for each finished file, with a pool of connections. If a list of files comes in, I insert them in one statement. Previews and virus checks wait in a queue, so a rush makes them late but doesn't stop uploads."
  },
  {
   q: "Two devices change the same file while one is offline. What happens?",
   a: "Each change says which version it's based on. The first one makes version 8 from version 7. The second one also says 7, so the server sees that it's too old. I keep both: the second one becomes a copy with the name of the device. I don't merge, because I don't know the format, and nobody should lose work."
  },
  {
   q: "How does the other laptop learn about a change?",
   a: "Each account has a list of changes with a number that goes up. A laptop remembers the last number it has seen and asks for everything after it. A small message over an open connection says \"look again\", so it doesn't have to ask every second. If that message is lost, the next question still finds the change."
  }
 ],
 terms: [
  "s3",
  "cdn",
  "transaction"
 ],
 s: "v8_vault v8_tcp s3_limits8 s3_presign s3_abort8 dbx_hash8 s3_cond8 tus8"
},
{
 id: "searchbox",
 group: "backend",
 imp: "less",
 title: "A search box: find products, and suggest while people type",
 why: "Two reports of machine learning engineers. One asks for a search that handles several queries [[v8_search_ml]], the other for the suggestions while somebody types.",
 what: "Two systems sit behind one box. The suggestions must come in the time between two key presses, so you prepare them. The search turns the text around: for each word, a list of the products that have it. Then it combines the lists and sorts what is left.",
 table: {
  head: [
   "Ask first",
   "They say",
   "So you build"
  ],
  rows: [
   [
    "What do people search?",
    "\"5 million products\"",
    "An index of words, not a scan"
   ],
   [
    "Which kinds of queries?",
    "\"Words, filters, article numbers\"",
    "One path for each kind"
   ],
   [
    "How new must results be?",
    "\"Prices at once, texts in a minute\"",
    "Price and stock are read from the shop's database"
   ],
   [
    "What is a good result?",
    "\"People buy it\"",
    "Log each search, and what they clicked"
   ]
  ]
 },
 more: [
  {
   title: "The drawing, and the numbers",
   code: "TYPE    \"red s\" --> prepared list for these letters --> 5 suggestions\nSEARCH  text --> clean up: lower case, word forms, typing mistakes\n             --> index: products with all words, and the filters\n             --> best 200 --> sort again: clicks, stock, margin --> first 20\nFILL    products --> change events --> queue --> index\nLEARN   searches and clicks --> each night: new top 5 for each start\n\n2 million searches a day are about 23 a second, and 230 at a busy time.\nWith 4 suggestion calls for each search: about 920 small lookups a second at that time."
  },
  {
   title: "The two decisions",
   head: [
    "Decision",
    "One way",
    "The other way",
    "My choice"
   ],
   rows: [
    [
     "Where the index is",
     "In the database: PostgreSQL has an index for words [[pg_gin]]",
     "In a search engine such as Elasticsearch",
     "The database first. An engine for ranking, typing mistakes and filters with counts"
    ],
    [
     "By words or by meaning",
     "Words: exact, and you can explain it",
     "Vectors: finds \"sneakers\" for \"running shoes\"",
     "Words first, and vectors as a second list for queries with few results"
    ]
   ]
  },
  {
   title: "Both parts in small",
   code: "class Search:\n    def __init__(self):\n        self.index, self.docs = defaultdict(dict), {}     # word -> {product: how often}\n    def add(self, id, text, **facts):\n        self.docs[id] = facts\n        for word in re.findall(r\"\\w+\", text.lower()):\n            self.index[word][id] = self.index[word].get(id, 0) + 1\n    def find(self, query, n=10, **filters):\n        lists = [self.index.get(w, {}) for w in re.findall(r\"\\w+\", query.lower())]\n        if not lists or not all(lists):\n            return []                                     # a word that nobody has\n        lists.sort(key=len)                               # the rarest word first\n        ids = [i for i in lists[0] if all(i in other for other in lists[1:])\n               and all(self.docs[i].get(k) == v for k, v in filters.items())]\n        def score(i):                                     # rare words count more\n            return sum(math.log(1 + len(self.docs) / len(l)) * l[i] / (l[i] + 1) for l in lists)\n        return sorted(ids, key=lambda i: (-score(i), i))[:n]\n\ndef prepare(counts, n=5):                                 # {\"red shoes\": 900, ...}\n    top = defaultdict(list)                               # typed letters -> the best n\n    for text, _ in sorted(counts.items(), key=lambda x: (-x[1], x[0])):\n        for end in range(1, len(text) + 1):\n            if len(top[text[:end]]) < n:\n                top[text[:end]].append(text)\n    return top                                            # one lookup for each key press",
   note: "Tested in Python 3.14: 300 random queries on 5,000 products gave the same products as a plain scan. The score is a simple one: rare words count more. Elasticsearch uses BM25 by default [[es_bm25]]."
  }
 ],
 deep: [
  "**A new document isn't there at once.** Elasticsearch makes changes visible about once a second [[es_nrt8]]. It also has a field type for search while people type [[es_type8]].",
  "**Several queries in one request.** Run them side by side, each with its own time limit, and mark which answer belongs to which. If one is slow, return the others."
 ],
 breaks: [
  "**No result.** An empty page loses the customer. Leave out the rarest word, or allow one wrong letter, and say what you did.",
  "**An old answer arrives late.** The list for \"re\" comes after the one for \"red\". Drop answers that don't fit the text in the box.",
  "**The index is behind.** Then a product is found that's sold out. Read price and stock fresh for the 20 products on the page.",
  "**Bad words in the suggestions.** People can push a text into the list by searching for it often. Use a block list, and count people, not searches."
 ],
 checks: [
  "`LIKE '%shoes%'` on 5 million rows. A normal index can't help there.",
  "A call for each letter. Wait about 200 milliseconds after the last key.",
  "You talk about ranking and never say how you'd measure it."
 ],
 q: "Design the search box of an online shop, with suggestions while people type.",
 a: "I'd split it in two, because the two parts have different needs.\n\nThe suggestions must be there between two key presses. So I prepare them. Every night I count the searches of the last weeks and store the best five for each start, such as \"re\" or \"red\". A key press is then one lookup in memory. The app waits a moment after the last letter, so it doesn't ask for each one.\n\nThe search uses an index of words. For each word there's a list of the products that have it. I start with the rarest word, keep products that have all the words, and apply the filters. Then I sort: rare words count more, and a word in the title counts more than one in the text. The best two hundred can be sorted again by clicks and stock.\n\nChanges come through a queue, so the index is a little behind. That's fine for texts. Price and stock I read fresh for the twenty products on the page.\n\nI log what people searched and what they clicked. The first numbers I look at are searches with no result and searches without a click.",
 short: "I split it in two. Suggestions must be quick, so I prepare the best five for each start every night, and a key press is one lookup. The search uses an index: for each word, a list of products. I begin with the rarest word, combine the lists, filter and sort. The index may be a minute behind, but price and stock are read fresh. I watch searches with no result.",
 points: [
  "**Two systems.** Prepared suggestions, and an index of words.",
  "**Rarest word first.** Then combine the lists and filter.",
  "**Sort in two steps.** Cheap points for all, better ones for the best 200.",
  "**Fresh where it matters.** Price and stock come from the shop's database.",
  "**Measure.** No result, no click, and what people bought."
 ],
 basis: "know",
 next: [
  {
   q: "Somebody types \"runing shos\". How do you help?",
   a: "I look for words in the index that differ by one or two letters, and I take the one that people use most. For short words I allow one letter, because with two almost everything fits. PostgreSQL can compare words by groups of three letters [[pg_trgm8]], and search engines have it built in. I show \"results for running shoes\" and a link to search for the original text."
  },
  {
   q: "How do you support several kinds of queries: words, an article number, a question?",
   a: "I look at the text first. If it fits the pattern of an article number, I go straight to that product. Normal words go to the index of words. A long question goes to a search by meaning too, and I merge the two lists by place, not by points, because the points can't be compared. Each path has its own time limit and its own numbers, so I can see which one helps."
  },
  {
   q: "The product list grows to 500 million. What changes?",
   a: "The index no longer fits on one machine, so I split the products over several. Each machine searches its part and returns its best 20, and one server merges them. The slowest machine decides the time, so each part has copies, and after a time limit I answer without the missing part. If most searches stay in one country, I split by country, and then a search asks only one group."
  },
  {
   q: "How do you know that a new ranking is better?",
   a: "First offline: a few hundred real queries where people marked good results. That finds bad ideas quickly. Then a test with real customers: half of them get the new one. I decide before the start which number counts, for example searches that end in a purchase. And I watch the speed, because a better but slower search can lose."
  }
 ],
 terms: [
  "db-index",
  "embedding",
  "semantic-search"
 ],
 s: "v8_search_ml es_nrt8 es_bm25 es_type8 pg_gin pg_trgm8"
},
{
 id: "leaderboard",
 group: "backend",
 imp: "less",
 title: "A leaderboard: the first ten, and my own place",
 why: "One developer report asks for the leaderboard of an online game [[v8_board]], and an auction round also wanted a list that is almost live. The first ten are easy. The hard question is \"which place am I?\"",
 what: "Every player has a best score. Everybody wants to see the first ten and their own place. The first ten come straight from an index. For your own place, somebody has to count all the players who are better, and with millions of players that's slow.",
 table: {
  head: [
   "Ask first",
   "They say",
   "So you build"
  ],
  rows: [
   [
    "Best score, or the sum?",
    "\"The best one\"",
    "One row for each player, changed only when it's better"
   ],
   [
    "Who wins a tie?",
    "\"Who had it first\"",
    "The time is part of the order"
   ],
   [
    "Must my place be exact?",
    "\"For the first 1,000\"",
    "After that, \"top 12%\" is enough"
   ],
   [
    "For all time?",
    "\"And for each week\"",
    "A new list for each week"
   ]
  ]
 },
 more: [
  {
   title: "The drawing, and the numbers",
   code: "Game server --result--> API --> table result (history, never changed)\n                         |  --> table player: best score, and since when\n                         +----> Redis sorted set for this week\nApp --> API: first 10, my place, 5 before and after me\n\n1 million players x 10 games a day = 10 million results, about 116 a second.\nMost of them aren't a new best score, so they don't change the list.",
   note: "The game server sends the result, not the phone. A phone can send any number it wants."
  },
  {
   title: "In the database: good enough for a long time",
   code: "CREATE TABLE player (id INTEGER PRIMARY KEY, name TEXT, best INT, at INT);\nCREATE INDEX by_best ON player (best DESC, at, id);\n\n-- Save a result only if it is better. A second copy of the same message changes nothing.\nUPDATE player SET best = :points, at = :now WHERE id = :me AND best < :points;\n\n-- The first ten: the index has them in order.\nSELECT name, best FROM player ORDER BY best DESC, at, id LIMIT 10;\n\n-- My place: count who is better. The earlier one wins a tie.\nSELECT 1 + count(*) FROM player\nWHERE best > :mine OR (best = :mine AND (at, id) < (:my_time, :me));",
   note: "Tested in SQLite 3.51 with a million players. The first ten: 0.006 ms. The place of player 101,738: 3.5 ms. The last player: 33 ms, because the database counts everybody before them."
  },
  {
   title: "The same in Redis",
   code: "ZADD week:52 GT CH 8450 player:7      # GT: only if the new score is higher\nZRANGE week:52 0 9 REV WITHSCORES     # the first ten\nZREVRANK week:52 player:7             # my place, counted from 0",
   note: "The time for a new score or a place grows only with the logarithm of the number of players [[redis_zset8 redis_zrevrank8]]. Checked in the docs, not run."
  },
  {
   title: "The two decisions",
   head: [
    "Decision",
    "One way",
    "The other way",
    "My choice"
   ],
   rows: [
    [
     "Where the list is",
     "An index in the database",
     "A sorted set in memory",
     "The database up to about a million players, then memory, with the table as the truth"
    ],
    [
     "My exact place",
     "Count everybody who is better",
     "Count players for each score, and add up",
     "Exact for the top, added up for the rest"
    ]
   ]
  }
 ],
 deep: [
  "**Add up counts.** Keep a small table: how many players have each score. My test had 10,493 different scores for a million players. Adding up the ones over mine took 0.6 ms, for any place.",
  "**Ties in Redis.** Members with the same score are sorted by their name, not by time [[redis_zset8]]. So ties need the time inside the score, or a second look at the table."
 ],
 breaks: [
  "**The same result arrives twice.** With \"only if it's better\", the second one changes nothing. For a sum you need a key for each result.",
  "**Redis loses its data.** Build the list again from the table. For a million players that's one query and some seconds.",
  "**Someone cheats.** Only the game server may send results. Hold impossible scores back until a person has looked.",
  "**Midnight on Sunday.** Everybody looks at the end. The new week is a new key, and the old list stays as it is."
 ],
 checks: [
  "You sort all players for each request.",
  "You count your place with OFFSET, page by page.",
  "You forget ties, and two people see themselves at place 4."
 ],
 q: "Design the leaderboard of an online game: the first ten players, and my own place.",
 a: "I ask whether the best score counts or the sum, who wins a tie, and whether my place must be exact.\n\nThe game server sends each result. The phone doesn't, because a phone can send any number. I keep all results as history, and one row for each player with the best score and its time. An update changes that row only if the new score is higher, so the same message twice does no harm.\n\nThe first ten come straight from an index on score and time. My own place is the harder part. The database has to count all players who are better. For a million players that took up to thirty milliseconds in my test, so I'd start with it.\n\nWhen it's too slow, I put the list into a Redis sorted set. It gives the first ten and my place quickly, even with many millions. The table stays the truth, and I can build the set again from it.\n\nEach week gets its own list. And for place four hundred thousand I'd show \"top forty percent\", because nobody needs that number exactly.",
 short: "One row for each player has the best score and its time. An update changes it only if the new score is higher. The first ten come straight from an index. My own place is harder, because the database counts everybody who is better. That's fine at first. Later I use a sorted set in Redis, with the table as the truth. Only the game server may send scores, not the phone.",
 points: [
  "**One row for each player.** It changes only when the score is better.",
  "**The first ten.** An index on score and time.",
  "**My place.** Counting is slow for the last players, so use a sorted set or counts.",
  "**Ties.** Decide the rule, and make it part of the order.",
  "**No scores from the phone.** The game server sends them."
 ],
 basis: "know",
 next: [
  {
   q: "Show my place among my friends.",
   a: "I don't need the big list for that. I have at most a few hundred friends, so I read their best scores by ID and sort them in the program. That's one query. I wouldn't keep a stored list for each person, because every new score would change hundreds of them."
  },
  {
   q: "There are 100 million players. Does one Redis server still work?",
   a: "I'd first ask who needs an exact place. For the first 10,000 I keep one exact list, and only scores that are high enough go into it. For everybody else I keep a count of players for each range of scores and add them up. That fits in a small table. If they want exact places for all, I split by score range: my place is the size of the ranges over mine plus my place in my range."
  },
  {
   q: "How do you make it live on the screen?",
   a: "For the first ten, the server sends the new list over an open connection, at most once a second. If a hundred scores change in that second, people still get one update. My own place I refresh after each game and when I open the page. Nobody notices if place 40,211 is ten seconds old."
  },
  {
   q: "How do you store a weekly and a monthly list?",
   a: "A key for each period, such as week 52 and December. Each new score goes to all the lists that are open. When a period ends, I save the final list in the database, because prizes depend on it, and I let the copy in memory end after some days. I say clearly which time zone decides when the week is over."
  }
 ],
 terms: [
  "db-index",
  "redis-rdb",
  "idempotent"
 ],
 s: "v8_board redis_zset8 redis_zrevrank8"
},
{
 id: "crawler",
 group: "backend",
 imp: "less",
 title: "A web crawler: millions of pages, politely, and none twice",
 why: "Three reports ask for a crawler or a scraper. One of them gives you 1 MB of memory and asks how you skip the addresses that you've seen.",
 what: "Start with a few addresses. Load a page, save it, take out its links, and put the new ones on the list. That's ten lines of code. The design is about the rest: not to hurt any site, not to load a page twice, and not to get lost in endless pages.",
 table: {
  head: [
   "Ask first",
   "They say",
   "So you build"
  ],
  rows: [
   [
    "What for?",
    "\"A search index of shops\"",
    "Only the text, and only certain sites"
   ],
   [
    "How many pages?",
    "\"100 million a month\"",
    "About 40 a second, many sites at once"
   ],
   [
    "How often again?",
    "\"When a page changes\"",
    "A time for the next visit on each page"
   ],
   [
    "Pages that need JavaScript?",
    "\"Some\"",
    "A slow second path with a real browser"
   ]
  ]
 },
 more: [
  {
   title: "The drawing, and the numbers",
   code: "Start list --> TO VISIT: one line for each site, with the time of its next turn\n                 |\n                 v\n              Loaders --> robots.txt rules, 10 s limit, 5 MB limit\n                 |\n                 +--> page --> object storage\n                 +--> hash of the text: seen before? then stop here\n                 +--> links --> clean up --> seen? --> no --> TO VISIT\n\n100 million pages a month are about 39 a second.\nOne page every 2 seconds for each site: at least 78 sites at the same time.\nAt 100 KB for a page: 10 TB a month."
  },
  {
   title: "The hard part: each site waits for its own turn",
   code: "class ToVisit:                                    # each site waits for its own turn\n    def __init__(self, pause=2.0):\n        self.pause, self.urls, self.turns = pause, {}, []   # turns: heap of (when, site)\n    def add(self, url, now):\n        site = urlsplit(url).hostname\n        if site not in self.urls:\n            self.urls[site] = deque()\n            heapq.heappush(self.turns, (now, site))\n        self.urls[site].append(url)\n    def take(self, now):                          # a page that may be loaded now, or None\n        while self.turns and self.turns[0][0] <= now:\n            _, site = heapq.heappop(self.turns)\n            if self.urls[site]:\n                heapq.heappush(self.turns, (now + self.pause, site))\n                return self.urls[site].popleft()\n            del self.urls[site]                   # empty, and its pause is over\n        return None",
   note: "Tested in Python 3.14: 50 pages on 5 sites. No site got two calls within 2 seconds, and all 50 were loaded after 18 seconds."
  },
  {
   title: "The two decisions",
   head: [
    "Decision",
    "One way",
    "The other way",
    "My choice"
   ],
   rows: [
    [
     "What have I seen?",
     "A table with every address. Always right",
     "A Bloom filter in memory. Small, but it skips a few new pages",
     "The filter first, and the table for the pages that matter"
    ],
    [
     "Which page next?",
     "In the order I found them",
     "By value: many links to it, changes often",
     "By value, with a limit for each site"
    ]
   ]
  },
  {
   title: "With 1 MB of memory: have I seen this address?",
   code: "class Seen:                                       # a Bloom filter in 1 MB\n    def __init__(self, size=1_000_000, hashes=7):\n        self.bits, self.n, self.k = bytearray(size), size * 8, hashes\n    def add(self, url):                           # True: surely new. False: probably seen\n        d = hashlib.sha256(url.encode()).digest()\n        a, b = int.from_bytes(d[:8]), int.from_bytes(d[8:16]) | 1\n        new = False\n        for i in range(self.k):\n            place, bit = divmod((a + i * b) % self.n, 8)\n            if not self.bits[place] >> bit & 1:\n                self.bits[place] |= 1 << bit\n                new = True\n        return new",
   note: "Tested with 800,000 addresses in 1 MB. It never forgot one that it had seen. At the end, 0.8% of new addresses looked like seen ones. A normal Python set with the same addresses took about 90 MB."
  }
 ],
 deep: [
  "**robots.txt.** Each site says there which paths a crawler may load. Don't use a copy for more than 24 hours. If the file answers with a server error, treat everything as forbidden. The rules are a request, not a lock [[rfc9309]].",
  "**The filter in numbers.** For 1% wrong answers you need 9.6 bits for each address and 7 hashes [[redis_bloom8]]. So 1 MB is enough for about 835,000."
 ],
 breaks: [
  "**A calendar with a \"next day\" link.** It never ends. Limit the pages for each site and the depth of the links.",
  "**One page, many addresses.** Lower case for the host, no `#part`, no tracking fields. And compare the hash of the text.",
  "**A loader dies with 100 addresses.** An address leaves the list only when its page is saved. If nothing is saved after some minutes, another loader gets it.",
  "**A site answers 429 or 503.** Wait longer for this site only. The others go on."
 ],
 checks: [
  "One long queue for all sites. Then 200 loaders hit the same small shop.",
  "You don't mention robots.txt or a pause.",
  "A list of seen addresses in memory, without a number for its size."
 ],
 q: "Design a web crawler that loads 100 million pages a month.",
 a: "I ask what it's for, how many pages, and how fresh they must be. A hundred million a month are about forty a second. That isn't much for my machines, but it can be a lot for one small site.\n\nSo the main part is the list of pages to visit. It has one line for each site, and each site has a time for its next turn. After a page, that site waits two seconds. Many loaders take the next site whose time has come. Before the first page I read the robots file of the site and follow it.\n\nA loader saves the page in object storage and takes out the links. I clean each address, so the same page doesn't have five names. Then I check if I've seen it. A Bloom filter does that with very little memory. It never forgets a seen address, but it may skip a new one now and then.\n\nI also hash the text, because the same text can be at two addresses. I limit pages and depth for each site, because some sites never end. An address leaves the list only when its page is saved, so a crash loses nothing.",
 short: "The main part is the list of pages to visit. It has a line for each site, and a time for its next turn, so no site gets more than one call every two seconds. Loaders follow its robots file, save the page and collect the links. I clean each address and check in a Bloom filter if I've seen it. I limit pages and depth, because some sites never end.",
 points: [
  "**Polite.** One line and one pause for each site, and follow robots.txt.",
  "**Not twice.** Clean the address, check the filter, compare the text's hash.",
  "**Bloom filter.** Never forgets a seen address, and skips a few new ones.",
  "**Traps.** Limits for pages, depth, size and time.",
  "**Crash.** An address leaves the list only when its page is saved."
 ],
 basis: "know",
 next: [
  {
   q: "How does the filter work, and what can go wrong?",
   a: "It's a long row of bits. For each address I compute seven places and set those bits. If one of them is still zero, the address is surely new. If all are set, I've probably seen it, but other addresses may have set them. So it can say \"seen\" for a new page, never the other way. It can't delete, so I start a fresh one for each round."
  },
  {
   q: "How do you decide when to visit a page again?",
   a: "I store when I loaded it and whether it had changed. If it changed, I halve the wait, and if not, I make it longer, between an hour and a month. On the next visit I send the tag I got last time. If nothing changed, the server answers 304 without the page, and that saves both of us the traffic."
  },
  {
   q: "Now several machines crawl. How do they share the work?",
   a: "By site: a hash of the host name decides which machine is responsible. So the pause for a site is kept in one place, and nobody has to ask the others. Links to another machine's site are sent there in groups. If a machine dies, its sites move to the others, and they read the saved list."
  },
  {
   q: "I only need prices from 50 shops. Do you build all of this?",
   a: "No. For 50 known sites I first ask if they have an API or a file with their products. That's allowed, and it doesn't break with each new design. If not, I read their terms, write one small reader for each shop, and run it once a day with pauses. I check each result: if a shop suddenly gives no prices, the reader is broken, and a person should hear about it."
  }
 ],
 terms: [
  "dns",
  "http-429",
  "ttl"
 ],
 s: "rfc9309 redis_bloom8 rfc9110_304"
},
{
 id: "aggregator",
 group: "backend",
 imp: "less",
 title: "A news site from many sources: fetch, group the same story, and show it",
 why: "Two developer reports from 2026 ask for a news aggregator [[v8_news]]. It looks like a feed, but the articles come from other sites, and ten of them write about the same event.",
 what: "You ask thousands of sites for new articles, again and again. You save each article once, put articles about the same event together, and show people a page with their subjects. The reading side is easy, because everybody may see the same pages.",
 table: {
  head: [
   "Ask first",
   "They say",
   "So you build"
  ],
  rows: [
   [
    "How do the articles come?",
    "\"5,000 sites, most have a feed\"",
    "Workers that ask, each site at its own speed"
   ],
   [
    "How new must they be?",
    "\"Large sites within 5 minutes\"",
    "Ask busy sites more often than quiet ones"
   ],
   [
    "The same story ten times?",
    "\"Show it once\"",
    "Groups of articles"
   ],
   [
    "Personal?",
    "\"People choose subjects\"",
    "One list for each subject, not for each person"
   ]
  ]
 },
 more: [
  {
   title: "The drawing, and the numbers",
   code: "source   id, address, next_time, wait, etag      who is next?\n   |\n   v\nWorkers --> new article? --> clean text --> find its story --> list for each subject\n                |\n                no: 304, or a known ID. Stop here.\n\narticle  id, source_id + guid (unique), title, link, at, story_id\nstory    id, title, subject, first_at, last_at, sources\n\n5,000 sites, asked every 10 minutes: about 8 calls a second.\n100,000 articles a day x 2 KB = 200 MB a day. This is a small system.",
   note: "Say that last sentence. The interviewer hears that you've done the sum."
  },
  {
   title: "The hard part: same story? And when do I ask again?",
   code: "SMALL = {'a', 'an', 'the', 'in', 'on', 'of', 'to', 'for', 'and', 'is', 'after', 'at', 'as'}\n\ndef words(title):\n    return {w for w in re.findall(r\"[a-z0-9]+\", title.lower()) if w not in SMALL}\n\ndef same_story(a, b):                       # share of the shorter title that both have\n    a, b = words(a), words(b)\n    return len(a & b) >= 3 and len(a & b) / min(len(a), len(b)) >= 0.6\n\ndef group(articles, hours=48):              # articles: (time in hours, source, title)\n    stories = []\n    for at, source, title in sorted(articles):\n        for story in stories:\n            if at - story[0][0] <= hours and same_story(title, story[0][2]):\n                story.append((at, source, title))\n                break\n        else:\n            stories.append([(at, source, title)])\n    return stories\n\ndef next_wait(wait, found_new, ttl=0):      # minutes until I ask this site again\n    wait = wait / 2 if found_new else wait * 1.5\n    return max(5, ttl, min(wait, 360))      # never faster than the site asks for",
   note: "Tested in Python 3.14: three titles about a storm in Lisbon came into one group, a bridge in Porto got its own, and the same title four days later started a new one. For real news you'd compare embeddings, because two titles can say the same with other words."
  },
  {
   title: "The two decisions",
   head: [
    "Decision",
    "One way",
    "The other way",
    "My choice"
   ],
   rows: [
    [
     "How to get articles",
     "Ask each site again and again",
     "The site calls you",
     "Ask. Take calls where a site offers them"
    ],
    [
     "When to build the page",
     "For each reader when they come",
     "One list for each subject, prepared",
     "Prepared. A reader's page mixes 5 lists"
    ]
   ]
  }
 ],
 deep: [
  "**Feeds help you.** In RSS, `guid` is a text that identifies an article, and `ttl` says for how many minutes you may keep the feed [[rss8]].",
  "**Ask without loading.** Send the tag from last time in `If-None-Match`. If nothing is new, the answer is 304, without the content [[rfc9110_304]]."
 ],
 breaks: [
  "**A site changes its feed.** Suddenly there's nothing new for a day. Compare with the normal number of this site, and tell a person.",
  "**An article is edited.** Same ID, new title. Update the row and keep the old version, but don't show it as new.",
  "**Two different events in one group.** That's worse than one event in two groups. So be strict, and let editors split a group.",
  "**Big news.** Everybody opens the page at once. It's the same page for all, so a CDN with 30 seconds is enough."
 ],
 checks: [
  "You copy whole articles. Show the title, a line and the link, and ask about the rights.",
  "You ask all 5,000 sites every minute.",
  "You design for millions of writes. It's one article a second."
 ],
 q: "Design a news site that collects articles from thousands of sources and shows each story once.",
 a: "I ask how the articles come in, how new they must be, and whether the page is personal.\n\nI have a table of sources with the time of the next call. Workers take the sources whose time has come. They ask only for changes, so a site without news answers in a few bytes. If there was something new, I ask sooner next time. If not, I wait longer, and I never ask faster than the site wants.\n\nEach article has an ID from its source, and source and ID together are unique. So a second load saves nothing twice.\n\nThen I group. I compare a new article with the stories of the last two days, by its words or by embeddings. If one is close enough, the article joins it. If not, it starts a new story. I'm strict here, because two events in one group look bad.\n\nFor reading, I prepare a list for each subject. A reader's page mixes the lists they chose. It's sorted by time and by how many sources write about a story. A hundred thousand articles a day are about one a second, so one database is enough. The pages come from a cache.",
 short: "A table has all sources with the time of the next call. Workers ask only for changes, and more often at busy sites. Source and article ID together are unique, so nothing is saved twice. I compare a new article with the stories of the last two days and add it to one, or start a new one. For each subject I prepare a list, and a reader's page mixes their lists.",
 points: [
  "**A plan for each source.** Busy sites often, quiet ones rarely.",
  "**Ask for changes.** A tag from last time, and 304 when nothing is new.",
  "**Once.** Source and article ID together are unique.",
  "**One story.** Compare with the last two days, and be strict.",
  "**Prepared lists.** One for each subject, and a cache in front."
 ],
 basis: "know",
 next: [
  {
   q: "How do you decide what stands at the top?",
   a: "I start with a formula that I can explain: how many different sources write about it, how new it is, and how good the sources are. The points go down with every hour, so old stories leave by themselves. Different sources matter more than the number of articles, because one site can write twenty times about the same thing. Later, clicks can help, but then I limit them, or loud titles win."
  },
  {
   q: "How would you make it personal?",
   a: "Step by step. First, people choose subjects and block sources. That covers a lot. Then I look at what they read and move those subjects up. The candidates still come from the prepared lists, and only the last sort is personal. I keep two or three places for important news that everybody gets, so nobody sees only one subject."
  },
  {
   q: "One source is very slow. What happens to the others?",
   a: "Nothing, if I plan for it. Each call has a time limit of ten seconds, and only a few workers may wait for the same site. After several failures, that source gets a longer wait and shows up on a list. The source table says when it last worked, so I can see the difference between a quiet site and a broken one."
  },
  {
   q: "Somebody wants an alert for a word, such as a company name.",
   a: "I turn the search around. The alerts are stored, and each new article is checked against them. An index from word to alerts finds the few that fit, so I don't test all. I send one alert for each story, not for each article, because ten sources would mean ten messages. Then a normal notification service takes over, with limits for each person."
  }
 ],
 terms: [
  "ttl",
  "embedding",
  "cdn"
 ],
 s: "v8_news rss8 rfc9110_304"
},
{
 id: "livevideo",
 group: "backend",
 imp: "less",
 title: "Live video: RTMP in, HLS out, and picture and sound in step",
 why: "Two reports. One asks for the difference between RTMP and HLS, and what you do when picture and sound don't match. The other asks for a video or data stream, with a part of it in code.",
 what: "One person sends live video, and thousands watch. The sender keeps one connection open and pushes. The viewers load small files, one after the other, like normal web files. In between, a server makes several sizes and cuts them into pieces of a few seconds.",
 table: {
  head: [
   "Ask first",
   "They say",
   "So you build"
  ],
  rows: [
   [
    "How far behind may viewers be?",
    "\"20 seconds is fine\"",
    "Normal HLS, cheap and strong"
   ],
   [
    "How far behind may viewers be?",
    "\"They talk to the host\"",
    "WebRTC, for a small group"
   ],
   [
    "How many viewers?",
    "\"5,000 at the same time\"",
    "A CDN between you and them"
   ],
   [
    "Watch it later?",
    "\"Yes\"",
    "Keep the pieces, and close the list at the end"
   ]
  ]
 },
 more: [
  {
   title: "The drawing, and the numbers",
   code: "Camera app --RTMPS--> ingest --> encoder: 1080p, 720p, 480p\n                                   |  cuts at a full picture, every 6 seconds\n                                   v\n                          pieces + playlist --> storage --> CDN --> players\n\nPlayer: load the playlist, load the newest pieces, again after about 6 seconds.\n\n5,000 viewers x 3 Mbit/s = 15 Gbit/s. The CDN carries that, not your server.\nStarting 3 pieces of 6 seconds before the end = about 18 seconds behind."
  },
  {
   title: "RTMP and HLS side by side",
   head: [
    "",
    "RTMP",
    "HLS"
   ],
   rows: [
    [
     "Used for",
     "Sending the stream in",
     "Bringing it to the viewers"
    ],
    [
     "How",
     "One open TCP connection, port 1935 by default [[wiki_rtmp8]]",
     "Many small files over HTTP, and a text file that lists them [[rfc8216]]"
    ],
    [
     "Delay",
     "Small",
     "Several pieces. A classic stream can be up to 30 seconds behind [[ivs8]]"
    ],
    [
     "Many viewers",
     "Hard: one connection each",
     "Easy: any CDN can store the files"
    ],
    [
     "In a browser",
     "No, it came from the time of Flash",
     "Yes, directly or with a small player"
    ]
   ]
  },
  {
   title: "A part in code: the list that every player reads",
   code: "class LivePlaylist:                               # the text file that every player reads\n    def __init__(self, seconds=6, keep=6):\n        self.seconds, self.keep, self.first, self.parts = seconds, keep, 0, []\n    def add(self, name, length):\n        self.parts.append((name, length))\n        if len(self.parts) > self.keep:           # the oldest one leaves the list\n            self.parts.pop(0)\n            self.first += 1                       # so players know where they are\n    def text(self, over=False):\n        lines = [\"#EXTM3U\", \"#EXT-X-VERSION:3\", f\"#EXT-X-TARGETDURATION:{self.seconds}\",\n                 f\"#EXT-X-MEDIA-SEQUENCE:{self.first}\"]\n        for name, length in self.parts:\n            lines += [f\"#EXTINF:{length:.3f},\", name]\n        return \"\\n\".join(lines + [\"#EXT-X-ENDLIST\"] * over) + \"\\n\"",
   note: "Tested in Python 3.14, and ffmpeg 8.0 read a list made by it. After eight pieces with room for six, the list starts with piece 2, and the counter says 2. Without that counter a player doesn't know what it has missed."
  },
  {
   title: "Picture and sound don't match: measure first",
   code: "# When does each track start? Here the sound is about half a second late.\nffprobe -v error -show_entries stream=codec_type,start_time -of csv=p=0 late.mp4\n# video,0.000000\n# audio,0.476009\n\n# Move the sound half a second forward, without encoding again\nffmpeg -i late.mp4 -itsoffset -0.5 -i late.mp4 -map 0:v -map 1:a -c copy fixed.mp4",
   note: "Run with ffmpeg 8.0 on a test video. Afterwards both tracks start at 0. `-itsoffset` moves the times of one input [[ffmpeg8]]."
  }
 ],
 deep: [
  "**In time means: the timestamps.** Each picture and each piece of sound has a time from the same clock. The player shows the picture when its time has come, usually with the sound as the clock.",
  "**Less delay with HLS.** Low-latency HLS puts parts of a piece into the list before the piece is finished. Apple's example has parts of 200 milliseconds [[apple_ll8]].",
  "**A full picture at each cut.** A piece must start with one, or players can't begin there. YouTube recommends one every 2 seconds, and at most 4 [[yt_enc8]]."
 ],
 breaks: [
  "**The sender's network gets slow.** The app must lower its quality. The server can't bring back what never arrived.",
  "**The encoder stops.** Players reload an old list and wait. Start a second encoder, and mark the break in the list.",
  "**The CDN keeps the playlist too long.** Pieces never change, so keep them long. The list changes every 6 seconds, so keep it for a second or two.",
  "**The sound moves away slowly.** Then the clocks of camera and microphone run at different speeds. A fixed shift doesn't help. The encoder must stretch the sound a little."
 ],
 checks: [
  "\"HLS is always 30 seconds late.\" It depends on the length of the pieces.",
  "You send WebRTC to 100,000 viewers, and nobody asked for less than a second.",
  "You shift the sound before you know whether the gap is fixed or grows."
 ],
 q: "Design a live video stream. How do RTMP and HLS differ, and what do you do when picture and sound don't match?",
 a: "I ask how far behind the viewers may be, because that decides the protocol.\n\nThe sender uses RTMP. It keeps one connection open and pushes the stream, so it's quick. A server makes several sizes and cuts them into pieces of a few seconds. The viewers use HLS. It's a text file with a list of pieces, and the player loads them over normal HTTP. So a CDN can serve thousands of people. The price is delay. A player starts about three pieces before the end, so with six seconds each it's about eighteen seconds behind. If people must talk to each other, I'd use WebRTC for that small group.\n\nWhen picture and sound don't match, I measure first. Every picture and every bit of sound has a timestamp. If the gap is always the same, one track started late, and I shift it. If the gap grows, two clocks run at different speeds, and the encoder has to correct the sound all the time. Then I check where it starts: at the sender, after the encoder, or only in one player. I compare the timestamps at each step, and the first step with a gap is the one to repair.",
 short: "RTMP brings the stream in: one open connection, quick, but not for thousands of viewers. HLS brings it out: small files over HTTP and a list, so a CDN can serve everybody. The price is a delay of about three pieces. If picture and sound don't match, I compare their timestamps at each step. A fixed gap means one track started late. A growing gap means two clocks, and the encoder must correct the sound.",
 points: [
  "**In.** RTMP pushes over one open connection.",
  "**Out.** HLS is a list and small files, so a CDN can help.",
  "**Delay.** About three pieces. Shorter pieces mean less delay.",
  "**In step.** Compare the timestamps of sound and picture at each step.",
  "**Fixed or growing?** Shift a fixed gap, and correct a growing one all the time."
 ],
 basis: "know",
 next: [
  {
   q: "The viewers must be less than a second behind. What changes?",
   a: "HLS in pieces doesn't get there, so I'd use WebRTC. It's made for sound and video in real time between browsers [[rfc8825]]. It needs a server that holds a connection for each viewer and passes the packets on, so it costs more and I'd need many servers. Often only the host and a few guests need it. The other viewers get HLS with short pieces."
  },
  {
   q: "A viewer's network gets worse. What does the player do?",
   a: "It measures how fast each piece arrives. If a piece of six seconds needs five seconds to load, that's close, so the next one comes in a smaller size. All sizes are cut at the same moments, so the player can change at each piece. It also keeps some seconds ready, which is one more reason why it's behind."
  },
  {
   q: "It's data and not video: 50,000 sensors, one value a second. Same design?",
   a: "The way in is similar: many senders, and a log in the middle, such as Kafka, split by sensor. So the order for each sensor stays. Readers go at their own speed and remember their place. The big difference is loss. In a video I skip a late picture. With data I want every value, so the reader saves its place only after it has stored the result, and storing twice must do no harm."
  },
  {
   q: "How do you know that the stream is healthy?",
   a: "I watch it like a viewer. A small program loads the list every few seconds and checks that the counter goes up and that pieces arrive in time. From the real players I collect three numbers: how long until the first picture, how often it stops, and how far behind they are. On the sender's side I watch the bitrate and lost pictures. That tells me on which side the fault is."
  }
 ],
 terms: [
  "cdn",
  "tcp"
 ],
 s: "rfc8216 ivs8 wiki_rtmp8 apple_ll8 yt_enc8 rfc8825 ffmpeg8"
}
  ]);
})();

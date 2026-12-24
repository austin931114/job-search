// Solution design interview guide, part 3f: two more backend systems (written 2026-12-23).
// Same form as part 3e: questions first, tables and keys, one record from start to end, the hard part, what breaks, what to leave out.
// The SQL ran in SQLite 3.51 and the Python in 3.14, with many threads. Redis and PostGIS were checked against their docs, not run.
(function () {
  var G = window.INTERVIEW.design;
  G.topicGroups = G.topicGroups || [];
  if (!G.topicGroups.some(function (x) { return x.id === "backend"; })) G.topicGroups.push({ id: "backend", title: "Systems that developers are asked to design" });
  G.sources = G.sources || {};
  Object.assign(G.sources, {
    "r_uber_near": { g: "Candidates, interviewers and prep sites", t: "Aced: an Uber software engineer report, May 2026", u: "https://www.aced.io/experiences/uber-software-engineer-interview-dece4d" },
    "r_amazon_ride": { g: "Candidates, interviewers and prep sites", t: "takeUforward: an Amazon SDE 2 report with a ride matching service, 2026", u: "https://takeuforward.org/blogs/interview-experience/amazon-sde-2-l5-interview-experience" },
    "r_amazon_eta": { g: "Candidates, interviewers and prep sites", t: "takeUforward: an Amazon SDE 2 report with a delivery estimate, June 2026", u: "https://takeuforward.org/blogs/interview-experience/amazon-sde-2-interview-experience" },
    "r_kotak": { g: "Candidates, interviewers and prep sites", t: "takeUforward: a Kotak SDE 2 backend report, 2026", u: "https://takeuforward.org/blogs/interview-experience/kotak-sde-2-backend-interview-experience" },
    "r_coinbase_dish": { g: "Candidates, interviewers and prep sites", t: "Interview Experiences: a Coinbase software engineer report, January 2025", u: "https://interviewexperiences.in/experience/coinbase/coinbase" },
    "r_cn_lock": { g: "Candidates, interviewers and prep sites", t: "Nowcoder (Chinese): a backend report on Tencent, Baidu and others, April 2026", u: "https://www.nowcoder.com/discuss/878600528970735616" },
    "r_baidu_lock": { g: "Candidates, interviewers and prep sites", t: "Nowcoder (Chinese): a Baidu backend intern report, April 2025", u: "https://www.nowcoder.com/discuss/736595999665242112" },
    "r_xunlei_lock": { g: "Candidates, interviewers and prep sites", t: "Juejin (Chinese): a Xunlei Go backend report, April 2025", u: "https://juejin.cn/post/7488251511437885476" },
    "redis_geoadd": { g: "Cloud, data and operations", t: "Redis: GEOADD, positions in a sorted set", u: "https://redis.io/docs/latest/commands/geoadd/" },
    "redis_geosearch": { g: "Cloud, data and operations", t: "Redis: GEOSEARCH, by radius or box", u: "https://redis.io/docs/latest/commands/geosearch/" },
    "postgis_dwithin": { g: "Cloud, data and operations", t: "PostGIS: ST_DWithin, places within a distance", u: "https://postgis.net/docs/ST_DWithin.html" },
    "h3_docs": { g: "Cloud, data and operations", t: "H3: a grid of hexagons for the whole world", u: "https://h3geo.org/docs/" },
    "wiki_geohash": { g: "Cloud, data and operations", t: "Wikipedia: geohash, and its edge cases", u: "https://en.wikipedia.org/wiki/Geohash" },
    "kleppmann_lock": { g: "Cloud, data and operations", t: "Martin Kleppmann: how to do distributed locking (2016)", u: "https://martin.kleppmann.com/2016/02/08/how-to-do-distributed-locking.html" },
    "redisson_lock": { g: "Cloud, data and operations", t: "Redisson: locks, and the watchdog that renews them", u: "https://redisson.pro/docs/data-and-services/locks-and-synchronizers/" }
  });
  G.topics = (G.topics || []).concat([
    { id: "nearby", group: "backend", imp: "more", title: "Who is nearby? Find the closest courier, and give each job to one person",
      why: "15 of 631 developer reports. Amazon asked for ride matching and for a delivery estimate, Uber for open restaurants nearby, Kotak for food delivery, Coinbase for the closest place that sells a dish [[r_amazon_ride r_amazon_eta r_uber_near r_kotak r_coinbase_dish]]. Expect these follow-ups: where do the positions go, and what if two servers pick the same driver?",
      what: "Cut the map into small squares and keep a list of who is in each one. To find the closest person, look in your own square and then in the rings around it. The newest positions stay in memory. Who gets the job is decided in the database, in one statement.",
      table: { head: ["Ask first", "They say", "So you build"],
        rows: [
          ["Does it move?", "\"Couriers do, all day\"", "Only the newest position, in memory"],
          ["Does it move?", "\"Pharmacies don't\"", "A normal table with an index for places, and a cache"],
          ["What does nearest mean?", "\"Who can be there first\"", "The 20 closest in a straight line, then real travel times for those"],
          ["How many jobs at once?", "\"One\"", "A rule in the database: one open job for each courier"],
          ["How long may the search take?", "\"A minute\"", "Each offer ends after 20 seconds, then the next courier gets it"]
        ] },
      ex: { label: "The grid in Python: my square first, then the rings around it",
        code: [
          "CELL = 0.01                       # degrees: about 1.1 km from north to south",
          "",
          "def cell(lat, lon):",
          "    return math.floor(lat / CELL), math.floor(lon / CELL)",
          "",
          "class CityMap:",
          "    def __init__(self):",
          "        self.at, self.cells = {}, defaultdict(set)",
          "    def move(self, who, lat, lon):            # a new position arrives",
          "        if who in self.at:",
          "            self.cells[cell(*self.at[who])].discard(who)",
          "        self.at[who] = (lat, lon)",
          "        self.cells[cell(lat, lon)].add(who)",
          "    def nearest(self, lat, lon, count, rings=20):",
          "        y, x = cell(lat, lon)",
          "        side = 111 * CELL * math.cos(math.radians(abs(lat) + 0.5))    # shorter side in km",
          "        found = []",
          "        for r in range(rings):                # my cell, then the ring around it, and so on",
          "            for dy in range(-r, r + 1):",
          "                for dx in range(-r, r + 1):",
          "                    if max(abs(dy), abs(dx)) == r:",
          "                        for who in self.cells.get((y + dy, x + dx), ()):",
          "                            found.append((km((lat, lon), self.at[who]), who))",
          "            found.sort()",
          "            if len(found) >= count and found[count - 1][0] <= r * side:",
          "                break                         # nobody outside can be closer",
          "        return found[:count]"
        ].join("\n"),
        note: "Tested in Python 3.14 with 20,000 couriers: 0.35 ms for a search, and 19.6 ms when I measure the distance to everybody. Both gave the same five in all 150 searches. `km` is the usual formula for a distance on the globe." },
      more: [
        { title: "Tables and keys: couriers who bring medicine from pharmacies",
          code: [
            "courier    id, name, vehicle, on_shift",
            "position   courier_id (key), lat, lon, sent_at        in memory, only the newest",
            "job        id, request_key (unique), lat, lon, status, courier_id, offer_ends",
            "           unique: courier_id, while the job is offered or taken",
            "offer      job_id + courier_id (key), sent_at, answer          the history"
          ].join("\n"),
          note: "20,000 couriers x one position every 5 seconds = 4,000 a second. Each one replaces the last, so the main database never sees them." },
        { title: "The calls",
          head: ["Call", "What it gives back"],
          rows: [
            ["PUT /me/position: lat, lon, time", "204. A position that is older than the last one is ignored"],
            ["POST /jobs with a request key", "201 and job 812, \"looking for a courier\""],
            ["POST /jobs/812/accept", "Yours, or 409 \"too late\""],
            ["GET /jobs/812", "The status, where the courier is, and the minutes that are left"]
          ] },
        { title: "One job from start to end",
          code: [
            "14:00:00  A pharmacy sends job 812 with the key p-55.",
            "14:00:01  The 20 closest free couriers in a straight line. Ben is first,",
            "          but he is across the river: 9 minutes. Ana needs 4.",
            "14:00:02  One update: the job is offered to Ana until 14:00:22.",
            "14:00:23  No answer. The same update offers it to Cleo, until 14:00:43.",
            "          Ana is free for other jobs again.",
            "14:00:27  Cleo says yes. The job is taken.",
            "14:00:29  Ana finds her phone and says yes: 0 rows, \"too late\"."
          ].join("\n") },
        { title: "The hard part: two servers pick the same courier",
          code: [
            "-- Offer the job. An offer that ran out counts as free. Times are in seconds.",
            "UPDATE job",
            "SET status = 'offered', courier_id = :courier, offer_ends = :now + 20",
            "WHERE id = :job",
            "  AND (status = 'waiting'",
            "       OR (status = 'offered' AND offer_ends < :now));",
            "-- 1 row: send the offer. 0 rows: another server was faster.",
            "",
            "-- One open job for each courier. A second one is refused.",
            "CREATE UNIQUE INDEX one_job ON job (courier_id)",
            "WHERE status IN ('offered', 'taken');",
            "",
            "-- The courier says yes. 0 rows: too late.",
            "UPDATE job SET status = 'taken'",
            "WHERE id = :job AND status = 'offered'",
            "  AND courier_id = :courier AND offer_ends >= :now;"
          ].join("\n"),
          note: "Tested in SQLite 3.51: 12 servers hand out 40 jobs to 10 couriers at the same moment. 10 offers go out, one for each courier. An old offer blocks its courier until the job moves on, so a job that looks for old offers runs every second." }
      ],
      deep: [
        "**Ready-made tools.** For places that stand still: PostGIS, where `ST_DWithin` takes meters on the `geography` type and uses an index [[postgis_dwithin]]. For things that move: Redis with GEOADD and GEOSEARCH [[redis_geoadd redis_geosearch]]. H3 is a grid of hexagons in 16 sizes [[h3_docs]].",
        "**Geohash.** A short text for a square. The same beginning means that two places are close. The reverse isn't true: two neighbors on both sides of a border can have different beginnings [[wiki_geohash]]. So always look at the squares around, too.",
        "**Leave the grid when you are busy.** When a courier takes a job, take the name out of the square. Then a search meets only free ones."
      ],
      breaks: [
        "**The phone is in a tunnel.** Each position has a time. After 30 seconds of silence this courier gets no new offers. A job that is already taken goes on.",
        "**The memory is lost.** The positions come back by themselves within 5 seconds, because every phone sends the next one. The jobs are safe in the database.",
        "**Nobody says yes.** Each offer ends by itself, and the next courier gets it. After five tries look further away, and tell the pharmacy that it takes longer.",
        "**3,000 couriers in one square,** for example at a stadium. Stop after the first 50, or use smaller squares in that part of town."
      ],
      checks: [
        "\"I look in the square of the pharmacy.\" In 21 of 150 searches the closest courier stood in another square (tested).",
        "\"Every position goes into the main database.\" That is 4,000 writes a second, and only the last one counts.",
        "\"The closest in a straight line gets it.\" Rivers and one-way streets change the order.",
        "\"I check that the courier is free, then I save.\" Two servers check at the same moment, and both see a free courier."
      ],
      next: [
        { q: "Why a grid? Can't you measure the distance to everybody?",
          a: "For a few hundred couriers I would do exactly that, because it is simple and always right. With 20,000 it took about 20 milliseconds for one search in my test, so 50 searches a second keep one processor busy. With the grid it took a third of a millisecond, with the same answers. So I start simple, and I write down the number at which I would change it." },
        { q: "How do you tell the customer when the courier arrives?",
          a: "I add three times: the way to the pharmacy, the wait there, and the way to the customer. For the road I ask a map service, and I correct it with our own trips in the same part of town at the same hour. I show a range, such as 14 to 19 minutes, and renew it every half minute. Each week I compare the first promise with the real arrival, because that is what people notice." },
        { q: "Somebody wants the closest pharmacy that has one certain medicine. How do you search?",
          a: "Two questions are in there: who has it, and who is close. I start with the one that leaves fewer. A rare medicine is in 30 pharmacies, so I take those from an index and measure 30 distances. A common one is everywhere, so I take the 50 closest pharmacies and check their stock. The stock can be a few minutes old, so I ask that pharmacy again before anybody pays." },
        { q: "Now it is a million couriers in 200 cities. What changes?",
          a: "Not the idea, because a job never needs a courier from another city. Each city is its own map, and one server looks after several of them. A million couriers with a position every 5 seconds are 200,000 messages a second, so I split those by city as well. Couriers who stand still send less often. A very large city is cut in parts, and a search near the border asks both." },
        { q: "What do you leave out in the first version?",
          a: "Two jobs in one trip, higher prices at busy times, and route planning of our own. I keep the table of offers, because it tells us later how many say yes and how fast. And I keep the rule for one open job, because it prevents the worst mistake: two customers who wait for the same courier." }
      ],
      q: "Design a service that finds the closest free courier and gives them the job.",
      a: "First I ask what near means, how fresh the positions must be, and whether a courier can have two jobs. Say there are twenty thousand couriers, and each phone sends its position every five seconds. That's four thousand a second, and only the newest one counts. So I keep the positions in memory, not in the main database. I cut the map into squares of about one kilometer and keep a list of who is in each. To find the closest courier, I look in the square of the pharmacy and then in the rings around it, until nobody outside can be closer. That gives me the twenty closest in a straight line, and for those I ask a map service for the real travel time. Then comes the part that must be right: two servers may pick the same courier. So the offer is one update in the database, and a unique rule allows only one open job for each courier. The offer ends after twenty seconds, and then the next one gets it. If the memory is lost, the phones fill it again within seconds. For places that don't move I wouldn't build this. A normal database with an index for places can do that.",
      short: "I cut the map into squares and keep a list of who is in each. I search my own square, then the rings around it, until nobody outside can be closer. The newest positions stay in memory. For the 20 closest I ask for real travel times. The offer is one update in the database, with a rule of one open job for each courier, and it ends after 20 seconds.",
      points: ["**Squares on the map.** Search your own square, then the rings around it.", "**Positions in memory.** Each one replaces the last, and the phones fill it again after a crash.", "**Close, then fast.** 20 in a straight line, then real travel times for those.", "**One update gives the job.** A unique rule allows one open job for each courier.", "**An offer ends by itself.** After 20 seconds the next courier gets it."],
      basis: "know",
      s: "redis_geosearch postgis_dwithin h3_docs wiki_geohash",
      terms: ["race-condition", "cache-aside"] },
    { id: "lock", group: "backend", imp: "less", title: "A lock for many servers: only one of them may do this job",
      why: "6 of 631 developer reports, all about companies in China, such as Tencent, Baidu and Xunlei [[r_cn_lock r_baidu_lock r_xunlei_lock]]. The follow-ups: what if the server with the lock dies, and how do you give back only your own lock? A job scheduler and a monthly job on three servers need the same idea.",
      what: "Three servers run the same program, but a job may run only once at a time. The server that gets the lock writes its name and an end time into one shared place. It gives the lock back when it is done. If it dies, the end time passes, and another one can take over.",
      table: { head: ["Ask first", "They say", "So you build"],
        rows: [
          ["What happens if two do it at once?", "\"Only wasted work\"", "A lock with an end time is enough"],
          ["What happens if two do it at once?", "\"Wrong money\"", "Also a number that goes up, or a unique rule where the result is saved"],
          ["Where is the data?", "\"All in one database\"", "Often no lock at all: one update with a condition does it"],
          ["How long does the work take?", "\"30 seconds, sometimes 10 minutes\"", "A short end time, and the server renews it while it works"]
        ] },
      more: [
        { title: "Four ways, the simple ones first",
          head: ["Way", "Good for", "Watch out"],
          rows: [
            ["One update with a condition, or a unique rule", "Taking a seat; creating one run for each month", "Protects only what is in this database"],
            ["`SELECT ... FOR UPDATE`, or an advisory lock in PostgreSQL", "A few steps on one row, or a short job", "It ends with the transaction or the connection [[pg_lock]]"],
            ["A row with a name, an owner and an end time", "A job of some minutes, without a new system", "The server must renew it"],
            ["Redis: `SET key value NX PX 30000`", "Very many short locks", "A lock can be lost when a copy takes over [[redis_lock]]"]
          ] },
        { title: "One night from start to end: the server that only slept",
          code: [
            "02:00:00  A, B and C want the lock \"month-end\". A gets it until 02:00:30,",
            "          with the number 7.",
            "02:00:10  A still works and renews: until 02:00:40. And so on.",
            "02:03:00  A renews until 02:03:30. Then its machine stops for a minute.",
            "          The program doesn't notice.",
            "02:03:31  The end time has passed. B takes the lock, with the number 8.",
            "02:03:40  B saves its result with the number 8.",
            "02:04:05  A wakes up and thinks that it still has the lock. It saves with",
            "          the number 7. The database has seen 8, so 0 rows change. A stops."
          ].join("\n") },
        { title: "The hard part: the lock, and the number that stops a late save",
          code: [
            "-- Take the lock if its end time has passed. The number goes up each time.",
            "UPDATE lock",
            "SET owner = :me, until = :now + 30, number = number + 1",
            "WHERE name = 'month-end' AND until < :now",
            "RETURNING number;",
            "",
            "-- Every 10 seconds: I still work. 0 rows: the lock is gone, so I stop.",
            "UPDATE lock SET until = :now + 30",
            "WHERE name = 'month-end' AND owner = :me AND until >= :now;",
            "",
            "-- Save, but only if nobody with a higher number was here.",
            "UPDATE statement SET body = :body, number = :number",
            "WHERE id = 1 AND number <= :number;",
            "",
            "-- Give it back, but only my own.",
            "UPDATE lock SET until = 0",
            "WHERE name = 'month-end' AND owner = :me;"
          ].join("\n"),
          note: "Tested in SQLite 3.51: 25 servers at once, and one gets the lock. After B has saved with the number 2, the late save with the number 1 changes 0 rows. Take the time from the database, because the clocks of servers differ." },
        { title: "The same lock in Redis",
          code: [
            "SET lock:month-end a7f3 NX PX 30000     # only if nobody has it, for 30 seconds",
            "# OK: it is mine. An empty answer: somebody else has it.",
            "",
            "DELEX lock:month-end IFEQ a7f3          # give it back only if it is still mine"
          ].join("\n"),
          note: "`a7f3` is a random value that only this server knows. With a plain DEL, a slow server deletes the lock of the next one. DELEX came with Redis 8.4. Before that, a short Lua script compares and deletes in one step [[redis_lock]]. Checked against the docs, not run." }
      ],
      breaks: [
        "**The server with the lock dies.** The end time passes, and another one takes over. Without an end time the job would never run again.",
        "**The server only sleeps.** A pause can be longer than the end time [[kleppmann_lock]]. The number stops its late save. An email has no such number, so make sending safe to repeat.",
        "**The main Redis server dies.** A lock that wasn't copied yet is gone, and a second server gets it, too [[redis_lock]].",
        "**The work takes longer than planned.** Renew while it runs. The Java library Redisson does that by itself, with 30 seconds as its normal value [[redisson_lock]]. If renewing fails, stop working."
      ],
      checks: [
        "\"I use SETNX, and I delete the key when I'm done.\" Without an end time a dead server keeps it forever, and a plain delete can hit somebody else's lock.",
        "\"With the lock it runs exactly once.\" It only makes a double run unlikely. The unique rule or the number at the end makes sure.",
        "\"I set the end time to one hour, to be safe.\" After a crash nothing happens for an hour.",
        "A new Redis server only for one monthly job, when a database is there anyway."
      ],
      next: [
        { q: "Why isn't a normal lock in the code enough, such as threading.Lock?",
          a: "It works only inside one program. Two servers, or two processes on one server, each have their own, so both go ahead. The lock must stand in a place that all of them can see, such as the database. For threads inside one program I still take the normal lock. It is much faster, and it can't run out." },
        { q: "A function that holds the lock calls another one that wants the same lock. What happens?",
          a: "With a simple lock the server waits for itself until the end time. A lock that allows this is called reentrant: it stores the owner and a count. Each take by the same owner adds one, each return takes one away, and at zero it is free. In Redis both must change in one small script. I would rather take the lock once at the top and do the work in functions that don't ask for it." },
        { q: "What is a fencing token?",
          a: "The number that goes up with every new lock [[kleppmann_lock]]. The server sends it with each save, and the storage refuses a number that is lower than one it has already seen. So it doesn't matter how long a server slept. The storage must be able to compare, though. A database can do that with one condition. An email provider can't, so there I use a key that stops doubles." },
        { q: "Would you use such a lock for the last ticket in a shop?",
          a: "No. One update is enough: take one away if one is left. The database does these one after the other, and the second person gets zero rows. A lock around it is one more thing that can break, and I would still need the condition. I take a lock only for work that is longer than one statement, or that happens outside of the database." }
      ],
      q: "Three servers run the same program, but the monthly job may run only once at a time. How do you do that?",
      a: "I ask first what happens if two of them do it at once. If that is only wasted work, a simple lock is enough. If it's about money, the result must be protected too. We have a database anyway, so I put the lock there. It's one row with a name, an owner and an end time. One update takes it if the end time has passed, and only one server can win. The end is thirty seconds from now, and the server renews it every ten seconds while the job runs. If it dies, another one can take over half a minute later. The hard case is a server that sleeps for a minute and then wakes up. It still believes that it has the lock. So each new lock also gets a number, one higher than the last. The server saves its result together with that number, and the database refuses a lower one. At the end the server gives the lock back, but only if it is still the owner. Redis can do the same with one command, and it's fast. But it can lose a lock when the main server dies, so for money I would still want the number or a unique rule.",
      short: "I ask what happens if two do it at once. The lock is one row with an owner and an end time. One update takes it, so only one server wins, and it renews it while it works. If it dies, another one takes over after 30 seconds. A server that only slept may still save something late. So each lock has a number that goes up, and the database refuses a lower one.",
      points: ["**What does a double run cost?** For wasted work a lock is enough, for money it isn't.", "**One shared place.** A row with an owner and an end time, taken with one update.", "**Short, and renewed.** A dead server blocks the others only for 30 seconds.", "**A number that goes up.** A late save with a lower number is refused.", "**Give back only your own.** Compare the owner first."],
      basis: "know",
      s: "kleppmann_lock redis_lock pg_lock redisson_lock",
      terms: ["leader-lease", "db-lock", "race-condition"] }
  ]);
})();

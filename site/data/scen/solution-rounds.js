// Scenario items for the solutions role: vague problems, faults to find, live rounds, going live, and small programs. Original practice items,
// written 2026-12-22. src is the page that the method or the fact comes from. The evidence is in research/31.
window.SCEN = (window.SCEN || []).concat([
  {
    "id": "sef-d01",
    "type": "design",
    "roles": [
      "solutions"
    ],
    "topics": [
      "decomp"
    ],
    "imp": {
      "solutions": "more"
    },
    "title": "The pharmacy chain that throws medicine away",
    "area": "Vague problem",
    "scenario": "A chain of 60 pharmacies says: \"We throw away medicine that has expired. It costs us a fortune. Help us.\"\n\nTake 45 minutes. Talk out loud, and write down a problem sentence, one person, one number, today's steps, a first version for two weeks, the biggest risk, and how you close.\n\nYou can't ask a real customer here. Write down your first six questions. Then choose an answer yourself for each one, and go on with it.",
    "minutes": 45,
    "checks": [
      "Says the problem back in one sentence, and asks what \"a fortune\" means in numbers.",
      "Chooses one person who feels it every week, for example the person who orders for one pharmacy.",
      "Chooses a number that can move within weeks, such as the value of medicine thrown away per month in ten pharmacies. Asks for its value today.",
      "Draws today's steps from the order to the bin, and marks where the loss begins.",
      "Asks which medicine it is. A few expensive products may be most of the loss.",
      "The first version is small and uses data that exists, such as a weekly list of what expires in 60 days and who could still sell it.",
      "Names the rules: who may move medicine from one pharmacy to another, and how it is kept cold.",
      "Says what is left out, what could go wrong, and how to test that first.",
      "Closes with person, first version, biggest risk and next step."
    ],
    "model": "SAY IT BACK\n\"You buy medicine that nobody needs in time, and you pay twice: for the medicine, and for getting rid of it. How much is it in a month?\" (I assume: 90,000 dollars, all pharmacies together.)\n\nMY SIX QUESTIONS\n1. Which products make up most of it? (I assume: 40 expensive ones that need a fridge.)\n2. Who decides what each pharmacy orders? (One person in each pharmacy, by experience.)\n3. When does somebody notice that a box is about to expire? (At the count, once every three months.)\n4. Does the computer know the date on each box? (Yes, for the expensive ones.)\n5. May a box go to another pharmacy, or back to the supplier? (Yes, within the chain, with a form. The supplier takes nothing back.)\n6. What happened the last time you tried to fix this? (A new order system. The staff did not trust its numbers.)\n\nPERSON AND NUMBER\nThe person who orders in one pharmacy. The number: dollars thrown away per month, for the 40 products, in ten pharmacies. Today it is about 10,000.\n\nTODAY\nOrder, shelf, sale, count, bin. The loss begins at the order. But the quickest win is between the shelf and the bin: for weeks, nobody knows that a box is in danger.\n\nFIRST VERSION, TWO WEEKS\nEvery Monday, each of ten pharmacies gets a list: the boxes from the 40 products that expire within 60 days, and which of the other nine sold this product last month. One phone call and one form, and the box moves. These products need a fridge. So a box moves only in a cool box, and the pharmacist signs at both ends. No new system.\n\nLEFT OUT\nBetter order amounts. That is the larger win, but it needs the staff to trust our numbers. The list builds that trust.\n\nBIGGEST RISK\nThe dates in the computer are wrong. So on the first day we check 50 boxes by hand in two pharmacies.\n\nHOW I WOULD KNOW\nTen pharmacies get the list, and ten similar ones don't. Boxes move only among the first ten, so that the others stay a fair comparison. After two months we compare the dollars in the bin.\n\nCLOSE\n\"For the people who order, we make boxes visible that are about to expire, starting with 40 products and ten pharmacies. The risk is wrong dates, so we check 50 boxes first. If that works, we go on to the orders themselves.\"",
    "src": "https://www.palantir.com/careers/getting-hired/navigating-open-ended-questions/",
    "from": [
      "se-fde:sef-d01"
    ]
  },
  {
    "id": "sef-d02",
    "type": "design",
    "roles": [
      "solutions"
    ],
    "topics": [
      "decomp"
    ],
    "imp": {
      "solutions": "more"
    },
    "title": "The solar company with wasted trips",
    "area": "Vague problem",
    "scenario": "A company that puts solar panels on roofs says: \"Half of our first visits are for nothing. We need software for this.\"\n\nTake 45 minutes. After 25 minutes, open this new fact and change your plan: the people who make the visits are not employees. They are paid for each visit.\n\nWrite down a problem sentence, one person, one number, today's steps, a first version for two weeks, the biggest risk, and how you close.",
    "minutes": 45,
    "checks": [
      "Turns \"we need software\" into a problem: who loses what when a visit is for nothing?",
      "Asks for the reasons of the wasted visits, and wants to see 20 or 30 real ones.",
      "Chooses a number such as wasted visits per 100, and asks what one visit costs.",
      "Finds the step before the visit where the reason could have been seen.",
      "The first version is a few questions or a photo before a visit is booked, not a big system.",
      "Deals with the new fact: people who are paid for each visit have no reason to cancel one.",
      "Says what stays and what changes after the new fact.",
      "Names a side effect to watch, such as good customers who give up because of the questions.",
      "Closes with person, first version, biggest risk and next step."
    ],
    "model": "SAY IT BACK\n\"Somebody drives to a house, and it was clear from the start that nothing can come of it. What does one visit cost you?\" (I assume: 180 dollars, and 300 visits a month.) \"Then the wasted half costs you 27,000 dollars a month.\"\n\nFIRST QUESTIONS\nWhat are the reasons? I ask for the last 30 wasted visits, and we sort them together. I assume: 12 roofs are too old or in the shade, 9 people only rent the house, 6 were not at home, 3 other reasons.\n\nPERSON AND NUMBER\nThe person in the office who books the visits. The number: wasted visits per 100. Today it is 50.\n\nTODAY\nA form on the website, a call to find a time, the visit, the quote. The form asks for a name and a phone number, and nothing else. So the weak step is the booking: nobody asks the two questions that would sort out two thirds of the wasted trips.\n\nFIRST VERSION, TWO WEEKS\nThe office asks three things on the phone: Do you own the house? How old is the roof? Can you send a photo of it today? If they rent the house, if the roof is too old, or if the photo shows a lot of shade, we don't go. We send a friendly message instead. If only the photo is missing, we still go. Everybody with a date gets a message the day before: \"We come tomorrow at ten. Is that still all right?\" We do this by hand, with a sheet, for one region.\n\nTHE NEW FACT\nThe visitors are paid for each visit. What stays: the person, the number, the three questions, and that the office asks them before the booking. What changes: I can't count on the visitors to tell us about bad visits, because they would earn less. And if they wrote down the reasons for my 30 visits, I can't rely on them, so I call ten of these customers myself. And I'd raise it with the owner: \"As long as a wasted visit pays the same as a good one, nobody out there will help us to avoid it.\" That is their decision, not mine.\n\nBIGGEST RISK\nThe questions also scare away good customers. So I count both: wasted visits, and how many people stop during the call.\n\nCLOSE\n\"For the office, we ask three questions before each booking, in one region, for two weeks. The risk is losing good customers, so we count them too. If wasted visits fall from 50 to 30 in 100, we put the questions on the website.\"",
    "src": "https://www.gov.uk/service-manual/agile-delivery/how-the-discovery-phase-works",
    "from": [
      "se-fde:sef-d02"
    ]
  },
  {
    "id": "sef-d03",
    "type": "design",
    "roles": [
      "solutions"
    ],
    "topics": [
      "decomp"
    ],
    "imp": {
      "solutions": "less"
    },
    "title": "Swimming classes: a long waiting list and an empty pool",
    "area": "Vague problem",
    "scenario": "A company runs 12 public swimming pools. It says: \"Parents wait four months for a swimming class. And when I walk through the building, the pool is half empty.\"\n\nTake 45 minutes. Write down a problem sentence, one person, one number, today's steps, a first version for two weeks, the biggest risk, and how you close.",
    "minutes": 45,
    "checks": [
      "Sees that both sentences can be true at once, and asks how a class becomes half empty.",
      "Asks what the waiting list really contains: children who already learned it elsewhere, or who are on it twice.",
      "Chooses one person, such as a parent on the list or the person who fills the classes.",
      "Chooses one number, such as free places per class or weeks until a child gets a place.",
      "Counts something by hand before building: one week of classes, places booked and children in the water.",
      "The first version fills places that already exist, before anybody plans new classes.",
      "Thinks about fairness, and about parents who don't read messages.",
      "Closes with person, first version, biggest risk and next step."
    ],
    "model": "SAY IT BACK\n\"You have places that nobody uses, and parents who wait for them. So the two don't meet. Is that the problem?\"\n\nFIRST QUESTIONS\nWhen do you walk through the building? (At ten in the morning.) Perhaps there is no class at that hour. So I look only at class times.\nHow many places does a class have, and how many children are in the water? Nobody knows. So I count first: one week, two pools, every class. I assume: 10 places, 9 booked, 6 children there.\nWhat happens when a child doesn't come? Nothing.\nHow old is the list? Some names are two years old.\n\nPERSON AND NUMBER\nThe person who fills the classes. The number: empty places per class. Today it is 4 of 10.\n\nTODAY\nA parent signs up, waits, gets a letter with a place, and the course runs for ten weeks. After week two, some children stop coming. Their places stay empty for eight weeks. That is the weak step. The list is the second one: letters go to families who no longer need a place.\n\nFIRST VERSION, TWO WEEKS\nTwo things, both by hand. One: a message to everyone on the list of two pools, \"Do you still want a place? Answer yes or no.\" Two: when a child is missing twice, somebody calls. If the family has stopped, the place goes to the next child on the list, also in the middle of the course.\n\nLEFT OUT\nA booking system, new teachers, new pools.\n\nBIGGEST RISK\nTeachers may not want new children in week four. I'd ask two of them on the first day, and start with the classes where it matters least.\n\nFAIRNESS\nSome parents don't read text messages. So nobody leaves the list because of silence. After two messages, somebody calls.\n\nCLOSE\n\"For the person who fills the classes, we clean the list and give away places that are empty for two weeks, in two pools. The risk is the teachers, so I talk to two of them first. In a month we count the empty places again.\"",
    "src": "https://www.palantir.com/careers/getting-hired/navigating-open-ended-questions/",
    "from": [
      "se-fde:sef-d03"
    ]
  },
  {
    "id": "sef-d04",
    "type": "design",
    "roles": [
      "solutions"
    ],
    "topics": [
      "decomp",
      "evals"
    ],
    "imp": {
      "solutions": "more"
    },
    "title": "A service phone, spare parts and an agent",
    "area": "Vague problem with AI",
    "scenario": "A furniture maker says: \"Our service phone never stops ringing. People need a screw or a hinge. We want an AI agent that sends them the right part.\"\n\nTake 50 minutes. Treat it as a customer problem first, and as an AI problem second. Write down the problem, one person, one number, a first version, what the model does and what plain code does, when a person takes over, how you test it, and how you close.",
    "minutes": 50,
    "checks": [
      "Asks how many calls there are, what share is about parts, and what a wrong part costs.",
      "Looks at real calls or messages before choosing a solution.",
      "Finds the hard step: knowing which part it is, not sending it.",
      "Asks why the parts are missing in the first place, and who could stop that.",
      "The first version leaves the decision to a person, and saves that person time.",
      "Separates the work: a model reads the message or photo, and plain code checks the stock, the price and the limits.",
      "Says when a person takes over, for example with safety problems, several parts, or doubt.",
      "Names a test set from real cases, with odd ones, and a bar that the customer agrees to.",
      "Thinks of misuse, such as someone who orders 50 free hinges.",
      "Closes with person, first version, biggest risk and next step."
    ],
    "model": "SAY IT BACK\n\"People call because something small is missing or broken. You'd like them to get it without a call. How many calls is that?\" (I assume: 260 a day, and 170 of them are about parts. One call takes seven minutes.) \"And what does a wrong part cost you?\" (I assume: 14 dollars to send the right one, and often a second call.)\n\nLOOK FIRST\nI listen to 30 calls. I assume: finding out which part it is takes five of the seven minutes. \"The small round one on the left.\" Sending it takes one minute. So the hard step is naming the part.\n\nPERSON AND NUMBER\nThe person at the service phone. The number: staff minutes per request for a part, by phone or by page. Today it is seven. A second number that must not get worse: wrong parts sent, today 6 in 100.\n\nFIRST VERSION, TWO WEEKS\nA page where people enter the product number and send a photo. The model suggests up to three parts, each with a picture from the assembly plan. A person at the service desk confirms one of them with a click. We start with the ten products that cause the most calls.\n\nWHO DOES WHAT\nThe model: reads the message and the photo, and suggests parts from the list of this product only.\nPlain code: checks that the part belongs to the product, that it is in stock, what it costs, and the limit of parts per order.\nA person: confirms, and takes everything else.\n\nWHEN A PERSON TAKES OVER\nAnything about safety, such as a broken bed or a child's chair. More than three parts. No good suggestion. An angry customer.\n\nTEST\nIn the first week the phone team asks callers for a photo, and writes down which part they sent. That gives us 100 real cases. An experienced colleague checks each one against the photo, because today 6 in 100 are wrong. I add 20 odd ones: a dark photo, a wrong product number, two parts at once. The bar, agreed with the customer: the right part is among the three suggestions in 90 of 100 cases, and every safety case goes to a person. I show them every miss.\n\nLATER\nIf the first suggestion is confirmed in 98 of 100 cases for some products, those can go out without a click, up to 5 dollars.\n\nLEFT OUT\nWhy the parts are missing at all. I give the list of the ten products to the people who pack the boxes. That may bring more than any agent.\n\nBIGGEST RISK\nThe parts lists are old. So I check 20 products against the warehouse on the first day.\n\nCLOSE\n\"For the people at the phone, we cut the five minutes that it takes to name the part, for ten products first. A person still confirms. The risk is old parts lists, so we check those first. After two weeks we compare the staff minutes per request and the wrong parts.\"",
    "src": "https://www.anthropic.com/research/building-effective-agents",
    "from": [
      "se-fde:sef-d04"
    ]
  },
  {
    "id": "sef-d05",
    "type": "design",
    "roles": [
      "solutions"
    ],
    "topics": [
      "decomp"
    ],
    "imp": {
      "solutions": "more"
    },
    "title": "The radio archive in the cellar",
    "area": "A design with a date and a budget",
    "scenario": "A radio station keeps 40 years of recordings on disks in its cellar. The house is sold, and it has to be empty in eight months. The station says: \"Move us to the cloud. We can spend 3,000 dollars a month.\"\n\nTake 45 minutes. Ask first, then draw. Say what you move and in which order, what it costs each month, what could go wrong, and what you do in the first two weeks. Check your plan against the date and the budget with the numbers below. All numbers are made up.",
    "exhibit": "Recordings              600 TB, and 20 TB more each year\n  used every week        30 TB\n  a few times a year     90 TB\n  hardly ever used      480 TB\nInternet line           1 Gbit/s, half of it is free\nTeam                    2 people in IT\n\nPrice for 1 TB          keep, per month    read it back    wait\nFast storage                  $23               $0         none\nSlow storage                   $4              $30         none\nDeep archive                   $1              $20         12 hours",
    "minutes": 45,
    "checks": [
      "Asks what has to work on the day after the move, and which recordings exist only once.",
      "Works out how long the copy takes over the line, and compares it with the eight months.",
      "Works out the cost of the simple plan, sees that it is over the budget, and changes the plan. Counts reading back and a second copy, too.",
      "Divides the recordings by how often they are used, and says what somebody waits for the rare ones.",
      "Moves something small first, with real users.",
      "Keeps every old disk until the number of files and their checksums match.",
      "Names what is more than storage: search, who may see what, a backup, and who looks after it.",
      "Has a second way if the line is too slow, such as sending a copy on disks.",
      "Closes with the date, the cost, the biggest risk and the next step."
    ],
    "model": "ASK FIRST\n1. What must work on the day after you move out? (I assume: people must find and hear everything from the last two years, at once.)\n2. Who needs the old recordings, and how fast? (Journalists, a few times a week. Tomorrow is fine.)\n3. Which recordings exist only once? (All of them. There is no second copy.)\n4. Who holds the rights, and may a copy leave the country? (The station holds them. The copy has to stay in the country.)\n5. How do people find a recording today? (With a list on an old computer. One person knows it well.)\n6. What do you pay today? (4,100 dollars a month, with the rent for the cellar.)\n\nTHE DATE\n600 TB over half of a 1 Gbit line: that is 0.5 billion bits a second. 600 TB are 4,800,000 billion bits, so it takes 9.6 million seconds. That is 111 days, if the line never stops. In real life I plan with 70 percent of that speed, so about 160 days. Eight months are about 240. That leaves 80 days for the test, for broken disks and for the move itself. So we start this month. There is no time to do it twice.\n\nTHE COST\nEverything in fast storage: 600 x 23 = 13,800 dollars a month. Far too much.\nDivided by use: 30 x 23 = 690, 90 x 4 = 360, 480 x 1 = 480. Together 1,530 dollars a month.\nReading back: if each of the 90 TB is read three times a year, that is 270 x 30 = 8,100 dollars a year, so 675 a month. 5 TB a month from the deep archive is another 100.\nA second copy of everything in the deep archive: 600. We need it, because after the move there are no old disks to go back to.\nTogether about 2,900. That leaves 100 for the search page. So it fits, but only just, and each new year of recordings adds about 40 dollars a month. The first thing I measure is how much people really read.\n\nTHE PLAN\nFirst the 30 TB that people use every week. At the planned speed that takes about eight days, and real users can try it in the first month. Then the 90 TB, about 24 days. Then the 480 TB. They take the longest, about 128 days, and nobody misses them in the meantime. Each disk is copied, the files are counted, and the checksums are compared. We send each checksum along, and the storage checks it when the file arrives. So we don't pay for reading everything back. Only then may the disk leave the cellar. Both copies stay in this country.\nNew recordings go to fast storage. After six months they move to slow storage, and after two years to the deep archive.\nThe old list moves too, with one search page for all three places. It says how long you'll wait, and which recordings only some people may hear. One of the two people in IT looks after the storage and the bill, and the other one can stand in.\n\nTHE FIRST TWO WEEKS\nCopy 1 TB over the line to see that every step works. Then read 30 of the oldest disks, chosen by chance, on a computer in the cellar. That tells us roughly how many can't be read any more. The 30 TB that come next are the real test of the speed.\n\nBIGGEST RISK\nOld disks that fail while we read them, and there is no second copy. So the oldest disks go first within each group. The second risk is the line. If the first 30 TB are slower than planned, we copy the 480 TB onto disks that the cloud company lends us, and a courier takes those. The old disks stay here, because they are the only copy.\n\nLEFT OUT\nTurning speech into text, and a page for the public. Both are good ideas for later.\n\nCLOSE\n\"You'll be out in time if we start this month. It costs about 2,900 dollars a month, with a second copy and with normal reading. That is just inside your budget, because old recordings take a night to come back. The biggest risk is old disks, so we read 30 of them in the next two weeks. May I sit down with the person who knows the list on Thursday?\"",
    "src": "https://docs.cloud.google.com/architecture/migration-to-google-cloud-transferring-your-large-datasets",
    "from": [
      "se-fde:sef-d05"
    ]
  },
  {
    "id": "sef-d06",
    "type": "design",
    "roles": [
      "solutions"
    ],
    "topics": [
      "decomp",
      "cs"
    ],
    "imp": {
      "solutions": "less"
    },
    "title": "Eight wishes and two weeks",
    "area": "A list that is too long",
    "scenario": "You lead a project at a company with 35 bicycle shops. The customer sends a list with eight wishes and writes: \"We need all of this in two weeks.\" Your team has two people. After meetings, each of them has eight days for this work. The day numbers in the list are calendar days: day 1 is a Monday, and day 12 is the Friday of the second week.\n\nTake 30 minutes. Say what you do, in which order, who does it, and what you don't do. Then say it to the customer in one minute.",
    "exhibit": "    Wish                                         Days   Who asks     What you know\nA   Repair orders vanish when two people edit      3    shops        12 times last month\nB   New logo on the start page                     2    marketing    trade fair on day 12\nC   Export of all sales for the tax adviser        2    finance      due on day 9\nD   Forecast of spare parts with AI               10    the owner    \"very important\"\nE   Log in with the company account                4    IT           a rule from next quarter\nF   Text message when a bicycle is ready           3    shops        300 calls a day about this\nG   Dark mode                                      1    one shop     nothing else\nH   Connect the new card reader                    4    finance      the reader isn't here yet",
    "minutes": 30,
    "checks": [
      "Adds up the days before choosing, and compares them with what the team has.",
      "Keeps some days free for surprises.",
      "Puts the lost data first, and the fixed dates next.",
      "Asks the owner what the forecast is for, and doesn't put it first or last without asking.",
      "Sees that one wish can't start yet, and says who can change that.",
      "Says no or not now in plain words, with a reason.",
      "Names what moves first if something takes longer.",
      "Everybody who asked gets an answer, also those who have to wait.",
      "The minute for the customer has no letters and no list of days."
    ],
    "model": "FIRST THE SUM\nThe list has 29 days. Two people with eight days each have 16. So about half of it fits, and I want two days free for surprises. That leaves 14.\n\nMY RULE\nFirst what does harm every day. Then what has a date that we can't move. Then what helps the most people for each day of work.\n\nWHAT WE DO\nA, 3 days. Orders vanish, and customers wait for bicycles that nobody knows about. This comes first.\nC, 2 days. The tax adviser needs it on day 9.\nB, 2 days. Small, and the fair on day 12 doesn't move.\nF, 3 days. 300 calls a day in 35 shops. Nothing else on the list saves so much time.\nE, 4 days. The rule starts next quarter, and I ask IT for the exact day. If it is more than a month away, E is the first one to move when something takes longer.\nTogether 14 days.\n\nWHO, AND WHEN\nPerson one: A on days 1 to 3, then E on days 4 to 7.\nPerson two: C on days 1 and 2, then B on days 3 and 4, then F on days 5 to 7.\nThese are work days. With the meetings in between, C is ready on the first Wednesday and B on the first Friday, long before their dates. F has no date, so it comes last for person two. Both have one day left.\n\nWHAT WE DON'T DO NOW\nD needs 10 days and has no question behind it yet. I call the owner before the plan goes out: \"What would you do differently if you had the forecast?\" If the answer is about parts that are often missing, a weekly list from the sales data may do for now. That is a small job, and we can plan it right after these two weeks.\nH can't start, because the reader isn't here. I ask finance for the date, and we plan it for the week after that.\nG helps one shop. I write to them and say no for now.\n\nBIGGEST RISK\nA is harder than it looks, because faults like this are hard to repeat. So if we can't make it happen on purpose by the end of day 1, person two finishes C and then helps. F gets later and E waits, but both dates still hold.\n\nONE MINUTE FOR THE CUSTOMER\n\"Your list is about twice as long as two weeks. So here's what I suggest. First we stop the repair orders from vanishing. In the same week, your tax adviser gets the export, and the new logo is ready for the fair. Then customers get a text message when their bicycle is ready, because your shops take 300 calls a day about that. After that we work on the login. The card reader waits until you have it. The dark mode waits too, because only one shop asked for it. Before this plan goes out to everybody, I'd like to call the owner and ask what the forecast is for. Is there something on the list that would hurt you more than I think?\"",
    "src": "https://www.gov.uk/service-manual/agile-delivery/deciding-on-priorities",
    "from": [
      "se-fde:sef-d06"
    ]
  },
  {
    "id": "sef-b01",
    "type": "debug",
    "roles": [
      "solutions"
    ],
    "topics": [
      "livecoding",
      "api"
    ],
    "imp": {
      "solutions": "more"
    },
    "title": "Some new customers are created twice",
    "area": "Connecting two systems",
    "scenario": "A customer's shop sends your service a message for each new customer. Since the new address check went live, some customers appear twice. Your colleague suspects the shop. You have the log of both sides.",
    "exhibit": "shop:     10:00:00  sent    ev_501  Lopez Tools\nshop:     10:00:10  no answer after 10 s, will send again\nshop:     10:01:10  sent    ev_501  Lopez Tools\nshop:     10:01:12  got 200\n\nyour app: 10:00:00  received ev_501\nyour app: 10:00:01  address check started\nyour app: 10:00:12  customer created, answered 200\nyour app: 10:01:10  received ev_501\nyour app: 10:01:12  customer created, answered 200",
    "options": [
      {
        "t": "The shop has a fault, because it sends the same message twice. Ask them to send each message only once, and to wait for your answer before the next one.",
        "why": "Wrong. The shop got no answer within 10 seconds, so it tried again. Most services that send such messages do this, and your side has to expect it."
      },
      {
        "t": "The two address checks run at the same time and write over each other. Put a lock around the check, so that the second one waits for the first.",
        "why": "Wrong. The log shows them one after the other, more than a minute apart. Nothing ran at the same time."
      },
      {
        "t": "Your app answers too late, and it doesn't notice repeats. Save the message, answer at once, check later, and skip an ID that was handled before.",
        "why": "Right. The first answer came after 12 seconds, and the shop waits 10. A fast answer makes repeats rare. Remembering `ev_501` makes them harmless. Do both."
      },
      {
        "t": "The address check is too slow. Take it out, or move it to a faster server, and the double customers will be gone.",
        "why": "It would hide the problem for now. The next slow day or a short network fault brings the double customers back."
      }
    ],
    "a": 2,
    "src": "https://docs.stripe.com/webhooks",
    "from": [
      "se-fde:sef-b01"
    ]
  },
  {
    "id": "sef-b02",
    "type": "debug",
    "roles": [
      "solutions"
    ],
    "topics": [
      "livecoding"
    ],
    "imp": {
      "solutions": "more"
    },
    "title": "The import stops at one customer",
    "area": "Reading a file",
    "scenario": "A customer's list with 6,000 rows is loaded with this script. It ran for months. Today it stops at the same row each time. The customer says: \"We only added a few people.\"",
    "exhibit": "for line in open(\"customers.csv\"):\n    cid, name, city = line.strip().split(\",\")\n    save(cid, name, city)\n\nValueError: too many values to unpack (expected 3)\n\nrow 4409:  4409,Li Wong,Vienna\nrow 4410:  4410,\"Baker, Tom\",Reston",
    "options": [
      {
        "t": "Row 4410 is broken. Ask the customer to take the comma out of the name, and to look for commas in the other rows as well.",
        "why": "Wrong. The row is fine. In a CSV file, a comma inside quotation marks belongs to the value. The next file will have another one."
      },
      {
        "t": "The script also cuts inside the quotation marks. Read the file with Python's `csv` module.",
        "why": "Right. `split(\",\")` finds four pieces in row 4410. The `csv` module knows the rules for quotation marks and gives `['4410', 'Baker, Tom', 'Reston']`. The first 4,409 customers are saved already, so check before the next run that they don't come in twice."
      },
      {
        "t": "Put a `try` around the line and go on with the next row when there is an error, so that one bad row doesn't stop the import.",
        "why": "This makes the error message go away, and Tom Baker with it. Nobody would notice that a customer is missing."
      },
      {
        "t": "The file has grown too large for one run. Load it in parts of 1,000 rows.",
        "why": "Wrong. The message is about one line with too many values. It says nothing about the size of the file."
      }
    ],
    "a": 1,
    "src": "https://docs.python.org/3/library/csv.html",
    "from": [
      "se-fde:sef-b02"
    ]
  },
  {
    "id": "sef-b03",
    "type": "debug",
    "roles": [
      "solutions",
      "bi-ae"
    ],
    "topics": [
      "livecoding",
      "pipelines",
      "python"
    ],
    "imp": {
      "solutions": "more",
      "bi-ae": "less"
    },
    "title": "The job is green, and 307 orders are missing",
    "area": "A job that hides its errors",
    "scenario": "Every night your job copies orders from the customer's shop into their finance system. The page shows a green check mark each morning. Today finance says that 307 orders of the last run are missing.",
    "exhibit": "def run(orders):\n    n = 0\n    for o in orders:\n        n += 1\n        try:\n            save(o)\n        except Exception:\n            pass\n    print(\"done:\", n, \"orders\")\n\nlog:  done: 4000 orders\nfinance system: 3693 new orders",
    "options": [
      {
        "t": "The finance system loses orders after they arrive. Open a ticket with its supplier, and send them the log that shows 4,000 finished orders.",
        "why": "Wrong. Nothing shows that these orders ever arrived there. Look at your own side first."
      },
      {
        "t": "The network was slow last night. Run the job again now, for all 4,000 orders, and the missing ones will come through by noon.",
        "why": "Wrong. The code hides the reason, so you're guessing. A second run may also save the other 3,693 orders twice. Find out first why these 307 failed."
      },
      {
        "t": "4,000 is not the real number of orders. The counter starts in the wrong place, so nothing is missing at all.",
        "why": "The counter counts orders that were read, and that number is right. It says nothing about how many were saved."
      },
      {
        "t": "The code hides every error. Record each failed order with its reason, and turn the job red when read and saved differ.",
        "why": "Right. `except Exception: pass` hides the reason, so last night's log can't tell you more. Compare the order numbers in both systems to find the 307, and try only five of them again, with the error shown. Then make sure that a gap can't be green again. Tell the customer today what is missing, and when it will be there."
      }
    ],
    "a": 3,
    "src": "https://docs.python.org/3/tutorial/errors.html",
    "from": [
      "se-fde:sef-b03"
    ]
  },
  {
    "id": "sef-b04",
    "type": "debug",
    "roles": [
      "solutions"
    ],
    "topics": [
      "evals"
    ],
    "imp": {
      "solutions": "less"
    },
    "title": "The assistant quotes last year's price",
    "area": "An assistant with old documents",
    "scenario": "A customer's staff ask an assistant about prices. It searches the company's documents, and then a model writes the answer. Since January, about one price in five is wrong. A manager wants to switch to a larger model.",
    "exhibit": "question:  What does the 2 m ladder cost?\n\nfound documents            similarity\n  prices-2025.pdf  p. 14      0.84\n  prices-2026.pdf  p. 14      0.83\n  safety-ladders.pdf  p. 2    0.61\n\nanswer:    The 2 m ladder costs $64. (source: prices-2025.pdf)\ncorrect:   $71 (prices-2026.pdf)",
    "options": [
      {
        "t": "Both price lists are offered, and nothing says which one is valid. Leave out the old one before the search, by its date.",
        "why": "Right. The two pages are nearly the same, so their similarity can't tell the years apart. The model answered correctly from the wrong page. Afterwards add 20 price questions to the test set."
      },
      {
        "t": "The model is too small to tell the two years apart. A larger one, with more room for documents, would have known that the 2026 price is the valid one.",
        "why": "Wrong. Both lists reach the model, and nothing says which one is valid. A larger model may guess better, but it is still a guess."
      },
      {
        "t": "Tell the model in its instructions to always give the correct price, and to check it twice before it answers.",
        "why": "It can't know which one is correct if nobody tells it. \"Use the newest list\" could help a little, but it is weaker than leaving out the old one."
      },
      {
        "t": "Raise the limit for the similarity to 0.84, so that only the best document is used.",
        "why": "Then only the 2025 list would be left here. The number measures how alike the texts are, and not if they are still valid."
      }
    ],
    "a": 0,
    "src": "https://learn.microsoft.com/en-us/azure/search/vector-search-filters",
    "from": [
      "se-fde:sef-b04"
    ]
  },
  {
    "id": "sef-r01",
    "type": "rank",
    "roles": [
      "solutions"
    ],
    "topics": [
      "decomp"
    ],
    "imp": {
      "solutions": "more"
    },
    "title": "The first half of a vague problem",
    "scenario": "A customer says: \"Our deliveries get lost.\" You have 45 minutes. Put these steps of the first half in order.",
    "items": [
      {
        "t": "Say it back in one sentence, and ask if you got it right.",
        "why": "It costs ten seconds, and it shows at once if \"lost\" means stolen, late or not recorded."
      },
      {
        "t": "Ask who has this problem every day, and choose one person.",
        "why": "With one person in mind, all later questions become concrete."
      },
      {
        "t": "Agree on one number, and ask what it is today.",
        "why": "The number belongs to the person. You need it before you look at the steps, because it tells you which step matters."
      },
      {
        "t": "Go through today's steps, from the order to the front door.",
        "why": "Now you know whose steps they are, and what you are looking for."
      },
      {
        "t": "Mark the step where most deliveries go wrong.",
        "why": "You can't see it before all the steps are on the board."
      },
      {
        "t": "Describe a first version for this one step.",
        "why": "It comes after about half of the time. It rests on everything before it."
      }
    ],
    "e": "Say it back, person, number, steps, weak step, first version. If you name the first version earlier, you solve your own idea of the problem. If you name it much later, no time is left to test it.",
    "src": "https://fdeprep.dev/decomposition-interview",
    "from": [
      "se-fde:sef-r01"
    ]
  },
  {
    "id": "sef-r02",
    "type": "rank",
    "roles": [
      "solutions"
    ],
    "topics": [
      "livecoding"
    ],
    "imp": {
      "solutions": "more"
    },
    "title": "A live coding round, step by step",
    "scenario": "The task: \"Tell us which customers of list A are missing in list B.\" You have 45 minutes and a shared editor. Put the steps in order.",
    "items": [
      {
        "t": "Ask what makes two customers the same: the number, the email, or the name?",
        "why": "The answer decides what you compare. Everything else depends on it."
      },
      {
        "t": "Write one tiny example with three customers, and the result that you expect.",
        "why": "It shows that you both mean the same thing, and it is your first test."
      },
      {
        "t": "Say your plan in two sentences.",
        "why": "The interviewer can stop you now, before you have typed the wrong thing."
      },
      {
        "t": "Write the simple version, and talk while you do it.",
        "why": "A version that runs gives you something to improve."
      },
      {
        "t": "Run it on your tiny example.",
        "why": "You find the small mistakes while there is still time."
      },
      {
        "t": "Try an odd case: an empty list, or the same customer twice.",
        "why": "It comes after the normal case works, or you won't know what broke."
      },
      {
        "t": "Say what would get slow or go wrong with a million rows.",
        "why": "The last step. It is about a program that already works."
      }
    ],
    "e": "Ask, example, plan, simple version, run, odd case, limits. The order matters because each step makes the next one cheaper to correct.",
    "src": "https://www.palantir.com/careers/getting-hired/writing-good-code/",
    "from": [
      "se-fde:sef-r02"
    ]
  },
  {
    "id": "sef-w01",
    "type": "write",
    "roles": [
      "solutions"
    ],
    "topics": [
      "seloop"
    ],
    "imp": {
      "solutions": "more"
    },
    "title": "The note that goes with your take-home",
    "scenario": "You finished a take-home for a forward deployed job. Write the note at the top of your project, for a reviewer who has five minutes. Aim for 120 to 220 words.\n\nThe facts: the task was to connect a hotel's booking list with its cleaning plan. Your script reads both files and writes a list of rooms for each cleaner. You run it with `python plan.py`. It works for the sample data: 212 of 214 bookings are matched. Two have no room number, and the script puts them in a separate list. You used plain rules to divide the rooms, and not a solver, because the hotel has only 9 cleaners. You did not build a user page, because a list on paper is enough for the first week. If a guest leaves later than planned, the script does not notice. You spent five hours, and the task said four. The last hour went into the tests. You used an AI assistant for the file reading and for the tests. You read both line by line, and you changed two tests that would have passed with a wrong result.",
    "checks": [
      {
        "label": "Says what it does in one sentence, for the hotel",
        "re": "(rooms?|cleaner|cleaning)"
      },
      {
        "label": "Says how to run it",
        "re": "python plan\\.py"
      },
      {
        "label": "Gives the result with its number",
        "re": "212[^.\\n]{0,20}214|214[^.\\n]{0,30}212"
      },
      {
        "label": "Says what happens to the two bookings without a room",
        "re": "\\b(two|2)\\b[^.\\n]{0,60}\\b(no|without|missing)\\b|room number[^.\\n]{0,40}\\b(two|2)\\b"
      },
      {
        "label": "Gives the reason for simple rules",
        "re": "\\b(9|nine) (cleaners|people|staff|cleaning staff)|(team|staff) of (9|nine)\\b"
      },
      {
        "label": "Names a limit: guests who leave later",
        "re": "(leave|leaves|leaving|departs?|check(s|ing)?[ -]?outs?|stays?)\\b[^.\\n]{0,40}\\b(late|later|longer)\\b|\\blate\\b[^.\\n]{0,20}(check[ -]?out|departure)|extend[^.\\n]{0,20}stay"
      },
      {
        "label": "Is open about the time",
        "re": "\\b(five|5) ?(hours|h\\b)|\\b(five|5) (instead of|and not|rather than)[^.\\n]{0,10}(four|4)"
      },
      {
        "label": "Says how you used AI, and that you checked it",
        "re": "\\b(AI|assistant)\\b[\\s\\S]{0,200}\\b(checked|reviewed|verified|tested|went (through|over)|I (also |then )?read)\\b|\\b(checked|reviewed|verified|tested)\\b[\\s\\S]{0,120}\\b(AI|assistant)\\b"
      },
      {
        "label": "Length between 100 and 240 words",
        "len": [
          100,
          240
        ]
      }
    ],
    "rubric": [
      "Could the reviewer run it after reading three lines?",
      "Is the limit easy to find, or is it hidden at the end of a long sentence?",
      "Does every choice have its reason right next to it?",
      "Would the hotel's manager understand the first sentence?"
    ],
    "model": "What it does: it reads the hotel's booking list and the cleaning plan, and writes one list of rooms for each cleaner.\n\nRun it: `python plan.py`. It needs only Python, and it uses the sample files in this folder.\n\nResult: 212 of 214 bookings are matched to a room. Two bookings have no room number. The script does not guess. It puts them in `open_questions.csv`, so that a person can look at them.\n\nWhat I chose: plain rules to divide the rooms, and not a solver. The hotel has nine cleaners, and the head of cleaning should be able to read the rules and change them.\n\nWhat I left out: a user page. A list on paper is enough for the first week.\n\nWhat it can't do: if a guest leaves later than planned, the script doesn't notice. This is what I'd do next, together with the front desk.\n\nTime: five hours. The task said four. The last hour went into the tests.\n\nAI: I used an assistant for the file reading and for a first draft of the tests. I read both line by line, and I changed two tests that would have passed with a wrong result.",
    "src": "https://github.com/Matic-Tribe-AB/matic-take-home-assignment",
    "from": [
      "se-fde:sef-w01"
    ]
  },
  {
    "id": "sef-w02",
    "type": "write",
    "roles": [
      "solutions"
    ],
    "topics": [
      "decomp",
      "demo"
    ],
    "imp": {
      "solutions": "less"
    },
    "title": "After a first meeting where the plan changed",
    "scenario": "Write the email after a first project meeting. Aim for 120 to 200 words.\n\nWhat happened: you met Priya, who runs the warehouse of a paint company, and Omar from IT. The plan was a live screen that shows which orders are late. In the meeting, Omar said that the order system can only send a file once a night. Priya then said that she does not need a live screen. She needs a list at 6 in the morning, before the trucks are loaded. You agreed: a list by email, every working day at 6:00, for one warehouse. Omar sends you a sample file by Thursday. You show the first list next Tuesday at 10. Not included for now: the live screen and the other two warehouses. Open question: who fixes wrong addresses?",
    "checks": [
      {
        "label": "Says what changed, and why",
        "re": "(once a night|nightly|every night|one file (a|per) night|night)"
      },
      {
        "label": "Says what they get, with the time",
        "re": "6:00|\\b6 ?am\\b|6 a\\.m\\.|\\bsix\\b|\\b6 in the morning|\\b(at|by) 6\\b"
      },
      {
        "label": "Limits it to one warehouse",
        "re": "\\b(one|1|single|first|your)( of (the|your)( three)?)?( [a-z]+)? warehouses?\\b"
      },
      {
        "label": "Names what is left out",
        "re": "(live screen|other two|two other)"
      },
      {
        "label": "Omar's task, with its day",
        "re": "Omar[\\s\\S]{0,120}Thursday|Thursday[\\s\\S]{0,120}Omar"
      },
      {
        "label": "The next meeting, with its day",
        "re": "Tuesday"
      },
      {
        "label": "The open question about addresses",
        "re": "address"
      },
      {
        "label": "Asks them to correct you",
        "re": "(please|let me know|tell me|did i|have i)[^\\n]{0,60}(correct me|wrong(?! address)|miss|mistake|misunder)|correct me|anything[^\\n]{0,20}(wrong|miss)|(wrong(?! address)|miss|mistake|misunder)[^\\n.]{0,60}(let me know|tell me|just reply|reply to)"
      },
      {
        "label": "Length between 100 and 220 words",
        "len": [
          100,
          220
        ]
      }
    ],
    "rubric": [
      "Could someone who missed the meeting act on this email?",
      "Is the change described without blame?",
      "Does each task have one name and one day?",
      "Is the open question a real question, and not a hint?"
    ],
    "model": "Subject: What we agreed today, and what changed\n\nHi Priya, hi Omar,\n\nThank you for the meeting. Here is what I took from it. Please correct me if something is wrong.\n\nWhat changed: the order system can send one file a night, so a live screen isn't possible today. Priya told us that she doesn't need one. She needs to know which orders are late before the trucks are loaded.\n\nWhat you'll get: a list of late orders by email, every working day at 6:00, for one warehouse. Priya, which one shall we start with?\n\nNot included for now: the live screen, and the other two warehouses.\n\nWho does what:\n- Omar sends me a sample file by Thursday.\n- I show you both the first list next Tuesday at 10:00.\n\nOne open question: when an address is wrong, who can fix it, and where? Priya, could you name a person before Tuesday?\n\nBest regards,",
    "basis": "original",
    "from": [
      "se-fde:sef-w02"
    ]
  },
  {
    "id": "sef-j01",
    "type": "judge",
    "roles": [
      "solutions"
    ],
    "topics": [
      "seloop"
    ],
    "imp": {
      "solutions": "more"
    },
    "title": "Silence on the video call",
    "scenario": "You are six minutes into your demo on a video call. Three interviewers play the customer. Two cameras are off, and nobody has said a word. What do you do?",
    "options": [
      {
        "t": "Ask one person about their own work: \"Ms. Reed, who looks at this list in your team today?\"",
        "why": "Best. A concrete question to one person is easy to answer, and it gives you something to use in the next part."
      },
      {
        "t": "Go on, a little faster, so that all the parts fit into the time and nobody has to wait for the end.",
        "why": "Least effective. You lose the whole room, and speed makes it worse. In a real sale, this is the moment when the customer stops caring."
      },
      {
        "t": "Stop, and ask everybody: \"Any questions so far?\"",
        "why": "Better than nothing. But mostly nobody answers a question that is for everybody, and the silence gets longer."
      },
      {
        "t": "Ask them to switch on their cameras, because you can't see if they are following you.",
        "why": "It puts them in a bad mood, and it does not make the demo more interesting for them."
      }
    ],
    "best": 0,
    "worst": 1,
    "src": "https://gitlab-com.gitlab.io/customer-success/solutions-architecture/sa-candidate-experience/panel_instructions/",
    "from": [
      "se-fde:sef-j01"
    ]
  },
  {
    "id": "sef-j02",
    "type": "judge",
    "roles": [
      "solutions"
    ],
    "topics": [
      "decomp"
    ],
    "imp": {
      "solutions": "more"
    },
    "title": "Twenty minutes in the wrong direction",
    "scenario": "You have worked for 20 minutes on faster repairs for a tool rental company. Now the interviewer mentions that 80% of the missing tools are only missing because customers bring them back late. You have 25 minutes left.",
    "options": [
      {
        "t": "Explain that faster repairs are useful as well, finish your plan, and name late returns as the next step at the end.",
        "why": "Least effective. You are now solving the smaller part of the problem, and you know it."
      },
      {
        "t": "Say: \"Then repairs are the small part. I'll move to late returns.\" Keep the goal, and check if the number still fits.",
        "why": "Best. You use the new fact and keep what still holds. The goal is the same: more tools ready to rent. Say in one sentence if the person and the number still fit, because returns may be somebody else's work."
      },
      {
        "t": "Apologize for the lost time, and ask if you should start again.",
        "why": "No apology is needed, and the choice is yours. Asking for permission costs time."
      },
      {
        "t": "Plan both problems side by side, with half of the remaining time for each of them.",
        "why": "You avoid the choice, and in the end neither plan is thought through."
      }
    ],
    "best": 1,
    "worst": 0,
    "src": "https://www.palantir.com/careers/getting-hired/navigating-open-ended-questions/",
    "from": [
      "se-fde:sef-j02"
    ]
  },
  {
    "id": "sef-j03",
    "type": "judge",
    "roles": [
      "solutions"
    ],
    "topics": [
      "livecoding"
    ],
    "imp": {
      "solutions": "more"
    },
    "title": "It works, and you do not know why",
    "scenario": "You may use an AI assistant in this round. It has written a function that passes your tests. In the middle there is one line that you don't understand. The interviewer has not noticed it. Fifteen minutes are left.",
    "options": [
      {
        "t": "Say nothing, and go on to the next part of the task. The tests pass, and that is what counts in the end.",
        "why": "Least effective. They will probably ask about exactly this line. Then it looks as if you had hidden it."
      },
      {
        "t": "Say that the assistant wrote this line, so you can't explain it.",
        "why": "It is honest, but it leaves the work to somebody else. You hand in the code, so it is yours."
      },
      {
        "t": "Say that you don't understand it yet. Try it with a tiny input, then explain it or make it simpler.",
        "why": "Best. You show how you check the tool, and in the end you can explain all of your code."
      },
      {
        "t": "Delete the whole function, and write it again by hand in the time that is left, so that every line of it is your own.",
        "why": "It shows that you can, but it costs most of the time. One line is the problem, not the function."
      }
    ],
    "best": 2,
    "worst": 0,
    "src": "https://sierra.ai/blog/the-ai-native-interview",
    "from": [
      "se-fde:sef-j03"
    ]
  },
  {
    "id": "sef-m01",
    "type": "mc",
    "roles": [
      "solutions"
    ],
    "topics": [
      "evals"
    ],
    "imp": {
      "solutions": "less"
    },
    "title": "Which sentence can you defend?",
    "scenario": "You tested an assistant with 40 real questions from the customer. All 40 answers were right. The customer's boss asks what you can promise. Which sentence is true?",
    "options": [
      {
        "t": "\"It is always right. It made no mistake in 40 questions, and those came from your own customers.\"",
        "why": "40 questions can't show that. The next 40 may contain one mistake or two."
      },
      {
        "t": "\"It is right in at least 99 of 100 cases.\"",
        "why": "With a true rate of 95%, you would still see 40 right answers in a row about one time in eight. So 40 questions don't prove 99%."
      },
      {
        "t": "\"It's probably right more than 90% of the time. Before I promise 98%, I'd test 160 more.\"",
        "why": "Correct. All 40 were right, so the lower end of the usual 95% range is about 91%. If 160 more are right as well, that lower end is about 98%."
      },
      {
        "t": "\"40 questions are too few to say anything at all, so nobody can tell you today how good it really is.\"",
        "why": "Too careful. They already rule out an assistant that is wrong in one of five cases."
      }
    ],
    "a": 2,
    "src": "https://www.itl.nist.gov/div898/handbook/prc/section2/prc241.htm",
    "from": [
      "se-fde:sef-m01"
    ]
  },
  {
    "id": "sef-j04",
    "type": "judge",
    "roles": [
      "solutions"
    ],
    "topics": [
      "cs"
    ],
    "imp": {
      "solutions": "more"
    },
    "title": "Go or no-go",
    "scenario": "You lead the setup of a scheduling system for a company that repairs elevators. It should go live on Monday. On Thursday you know this: the data is loaded and both totals match. Seven of the nine agreed tests have passed. The two open ones are about night shifts, and nights are 10% of the jobs. The operations manager says: \"We told everybody Monday. We go live.\" What do you do?",
    "options": [
      {
        "t": "Agree. Seven of nine is good, the data is in, and the night shifts can be fixed next week while people already use it.",
        "why": "Least effective. Nobody has said what happens to the night jobs on Monday evening. A repair crew that doesn't get its job is a safety problem here."
      },
      {
        "t": "Say no. All nine tests must pass, so you move the start by two weeks.",
        "why": "It follows the rule, but it throws away a good option. Day shifts are ready, and the decision isn't yours alone."
      },
      {
        "t": "Ask the people who decide today: start the days on Monday, and keep nights on the old way until both tests pass.",
        "why": "Best. The date stands for 90% of the work, the risk is named, and the people who answer for it decide. It works only if both ways can run side by side, and somebody hands over the open jobs at each change of shift. So ask that first. Give the two tests a name and a date, and get the yes in writing."
      },
      {
        "t": "Ask your engineers to work through the weekend on the two open tests, and decide on Sunday evening if you start.",
        "why": "Sometimes needed, but it hides the open question until nobody can change anything."
      }
    ],
    "best": 2,
    "worst": 0,
    "src": "https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/prepare-go-live-checklist",
    "from": [
      "se-fde:sef-j04"
    ]
  },
  {
    "id": "sef-m02",
    "type": "mc",
    "roles": [
      "solutions",
      "bi-ae"
    ],
    "topics": [
      "cs",
      "reconcile"
    ],
    "imp": {
      "solutions": "more",
      "bi-ae": "more"
    },
    "title": "The trial load does not add up",
    "scenario": "You move a customer's list from their old system to yours. This is the result of the trial load. The customer asks: \"Can we load the real data tonight?\"\n\nCustomers in the old system: 12,480\nCustomers in the new system: 12,266\nRejected: 214 (180 have no postal code, 34 have an ID that is used twice)\nOpen balances, old system: $1,904,300\nOpen balances, new system: $1,871,050",
    "options": [
      {
        "t": "Yes. 98% have arrived, and the rest can be typed in by hand next week.",
        "why": "214 customers would get no invoice. The totals differ by $33,250, and nobody has checked yet if that is exactly what these 214 owe."
      },
      {
        "t": "Not tonight. Ask the customer what to do with the two groups, then repeat the trial until both totals match.",
        "why": "Correct. You know the reason for every missing row. What to do with them is the customer's decision, for example which of two customers keeps the ID."
      },
      {
        "t": "Yes, but switch off the checks for the postal code and the ID, so that all 12,480 customers get in tonight.",
        "why": "Then two different customers share one ID. Their orders and debts get mixed, and that is hard to undo."
      },
      {
        "t": "No. The customer has to clean up the whole list first, and that will take some weeks.",
        "why": "Only 214 of 12,480 rows are a problem, and both groups are known. Send exactly those rows."
      }
    ],
    "a": 1,
    "src": "https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/prepare-go-live-checklist",
    "from": [
      "se-fde:sef-m02"
    ]
  },
  {
    "id": "sef-r03",
    "type": "rank",
    "roles": [
      "solutions"
    ],
    "topics": [
      "cs"
    ],
    "imp": {
      "solutions": "less"
    },
    "title": "The last weeks before a system goes live",
    "scenario": "You set up a new order system for a customer. Put the last steps in order, first to last.",
    "items": [
      {
        "t": "Agree in writing what is part of the first version, and what comes later.",
        "why": "The tests, the training and the final decision all depend on it."
      },
      {
        "t": "Load a copy of the real data, and compare the totals with the old system.",
        "why": "People should test with their own data. Mistakes in the data show up now."
      },
      {
        "t": "Let the people who will use it do their real tasks, against a list that everybody agreed to.",
        "why": "It needs the right version and real data. What they find can still be fixed."
      },
      {
        "t": "Train everybody who starts on the first day.",
        "why": "Train on the version that has passed the tests, and close to the start, or people forget it."
      },
      {
        "t": "Meet with the people who decide: go, or not yet.",
        "why": "Now you have what they need: test results, matching totals, and trained people."
      },
      {
        "t": "Switch over, step by step, from a written plan with a way back.",
        "why": "Only after a clear yes."
      },
      {
        "t": "Stay close for the first days, with one place for all questions.",
        "why": "The first days decide if people trust the new system."
      }
    ],
    "e": "Scope, data, tests, training, decision, switch, first days. The order protects the decision: by the time people meet, nothing important is still a guess. Microsoft's checklist asks for the same things before a start: an agreed scope, finished tests with a sign-off, a tested switch-over, and training.",
    "src": "https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/prepare-go-live-checklist",
    "from": [
      "se-fde:sef-r03"
    ]
  },
  {
    "id": "sef-s01",
    "type": "script",
    "roles": [
      "solutions",
      "devops",
      "data-ai"
    ],
    "imp": {
      "solutions": "more",
      "devops": "more",
      "data-ai": "more"
    },
    "topics": [
      "livecoding"
    ],
    "asks": "coding#hashmap coding#cue",
    "area": "Python",
    "level": "Easy",
    "title": "Which two invoices does this payment cover?",
    "scenario": "A customer paid two open invoices with one transfer and didn't say which ones. Write a Python function `match_payment(invoices, paid)`. `invoices` is a list of `(number, cents)`. It returns the two invoice numbers that add up to `paid`, in the order of the list, or `None`. There can be 50,000 open invoices.",
    "exhibit": "bills = [(\"A17\", 25000), (\"A18\", 40000), (\"A21\", 43000), (\"A25\", 15000)]\nmatch_payment(bills, 83000)  ->  (\"A18\", \"A21\")\nmatch_payment(bills, 80000)  ->  None\nmatch_payment(bills, 58000)  ->  (\"A21\", \"A25\")",
    "hint": "Go through the list once. For each invoice, which amount would have to be there already?",
    "checks": [
      {
        "label": "Goes through the list once, without a loop inside a loop",
        "not": "(^|\\n)([ \\t]*)for [^\\n]+:[ \\t]*\\n(?:\\2[ \\t]+[^\\n]*\\n)*?\\2[ \\t]+for "
      },
      {
        "label": "Works out the missing part",
        "re": "paid ?- ?\\w+"
      },
      {
        "label": "Remembers the amounts it has seen",
        "re": "\\{\\}|dict\\(|set\\("
      },
      {
        "label": "Says so when there is no pair",
        "re": "return None|return\\s*$|None"
      }
    ],
    "model": "def match_payment(invoices, paid):\n    seen = {}\n    for number, cents in invoices:\n        if paid - cents in seen:\n            return seen[paid - cents], number\n        seen.setdefault(cents, number)\n    return None",
    "result": "bills = [(\"A17\", 25000), (\"A18\", 40000), (\"A21\", 43000), (\"A25\", 15000)]\nmatch_payment(bills, 83000)  ->  (\"A18\", \"A21\")\nmatch_payment(bills, 80000)  ->  None\nmatch_payment(bills, 58000)  ->  (\"A21\", \"A25\")",
    "e": "The pattern is \"remember what you've seen\". Two loops would compare 1.25 billion pairs for 50,000 invoices. With the dictionary it is one step for each invoice. Look first and store after it, or 40,000 would match itself when 80,000 was paid. Money is in cents, because adding decimals can be off by a tiny bit.",
    "rubric": [
      "Did you try the case where one invoice is exactly half of the payment?",
      "Did you say what happens if two pairs fit? This version takes the first one it finds, and of two equal invoices the one that is higher in the list. A person should confirm it."
    ],
    "basis": "original",
    "from": [
      "se-fde:sef-s01"
    ]
  },
  {
    "id": "sef-s02",
    "type": "script",
    "roles": [
      "solutions",
      "devops"
    ],
    "imp": {
      "solutions": "more",
      "devops": "more"
    },
    "topics": [
      "livecoding"
    ],
    "area": "Python",
    "level": "Easy",
    "title": "The parts that are ordered most",
    "scenario": "A machine maker wants to keep its most wanted spare parts on the shelf. Write a Python function `top_parts(orders, n)`. `orders` is a list of `(part, pieces)`. It returns the `n` parts with the most pieces as `(part, pieces)`, the largest first. If two parts have the same number, the name decides, A to Z.",
    "exhibit": "orders = [(\"belt\", 2), (\"valve\", 5), (\"Belt \", 4), (\"seal\", 6), (\"fan\", 1)]\ntop_parts(orders, 2)   ->  [(\"belt\", 6), (\"seal\", 6)]\ntop_parts(orders, 10)  ->  [(\"belt\", 6), (\"seal\", 6), (\"valve\", 5), (\"fan\", 1)]\ntop_parts([], 3)       ->  []",
    "hint": "Add up in a dictionary first. Then sort with two rules: the number downward, the name upward.",
    "checks": [
      {
        "label": "Cleans the name first",
        "re": "strip\\(\\)"
      },
      {
        "label": "Ignores capital letters",
        "re": "lower\\(\\)|casefold\\(\\)|title\\(\\)|upper\\(\\)"
      },
      {
        "label": "Adds the pieces, and doesn't only count the rows",
        "re": "\\+= ?\\w*(pieces|n|qty|count|amount|p)\\b|\\.get\\([^)]*\\) ?\\+ ?\\w+|\\+ ?\\w*pieces|sum\\("
      },
      {
        "label": "Sorts by the number downward and the name upward",
        "re": "- ?\\w+\\[1\\]|-\\w+\\[\\w+\\]|- ?pieces|-kv\\[1\\]|sort[\\s\\S]{0,400}sort[\\s\\S]{0,200}reverse=True"
      },
      {
        "label": "Takes the first n",
        "re": "\\[: ?n\\]|nsmallest|nlargest|most_common\\(n\\)"
      }
    ],
    "model": "from collections import Counter\n\ndef top_parts(orders, n):\n    total = Counter()\n    for part, pieces in orders:\n        total[part.strip().lower()] += pieces\n    return sorted(total.items(), key=lambda kv: (-kv[1], kv[0]))[:n]",
    "result": "orders = [(\"belt\", 2), (\"valve\", 5), (\"Belt \", 4), (\"seal\", 6), (\"fan\", 1)]\ntop_parts(orders, 2)   ->  [(\"belt\", 6), (\"seal\", 6)]\ntop_parts(orders, 10)  ->  [(\"belt\", 6), (\"seal\", 6), (\"valve\", 5), (\"fan\", 1)]\ntop_parts([], 3)       ->  []",
    "e": "Belt and seal both have 6 pieces, so the name decides. `Counter.most_common(n)` looks shorter, but it keeps equal ones in the order in which they came, and that isn't the rule here. The minus sign turns the first rule around without touching the second.",
    "rubric": [
      "Did you ask if \"belt\" and \"Belt \" are the same part?",
      "Did you test an empty list, and an n that is larger than the number of parts?"
    ],
    "basis": "original",
    "from": [
      "se-fde:sef-s02"
    ]
  },
  {
    "id": "sef-s03",
    "type": "script",
    "roles": [
      "solutions",
      "devops"
    ],
    "imp": {
      "solutions": "more",
      "devops": "less"
    },
    "topics": [
      "livecoding"
    ],
    "area": "Python",
    "level": "Easy",
    "title": "One person, written in three ways",
    "scenario": "A clinic has the same patients several times in its list, because phone numbers were typed in different ways. Write a Python function `repeats(people)`. `people` is a list of `(id, phone)`. It returns the groups of ids that share a phone number, only groups of two or more. Ignore everything that isn't a digit, and a leading 1 for the country. Leave out every row that doesn't have exactly ten digits after that.",
    "exhibit": "people = [(1, \"(703) 555-0142\"), (2, \"571-555-0110\"), (3, \"+1 703 555 0142\"), (4, \"\"), (5, \"7035550142\"), (6, \"n/a\")]\nrepeats(people)              ->  [[1, 3, 5]]\nrepeats([(1, \"\"), (2, \"\")])  ->  []",
    "hint": "Turn every number into one clean form. That clean form is the key of a dictionary.",
    "checks": [
      {
        "label": "Keeps only the digits",
        "re": "isdigit|\\\\D|\\[\\^0-9\\]|\\[0-9\\]|\\\\d"
      },
      {
        "label": "Handles the leading 1",
        "re": "\\[-10:\\]|\\[1:\\]|startswith|removeprefix|\\^1"
      },
      {
        "label": "Groups by the clean form",
        "re": "defaultdict|setdefault|\\{\\}"
      },
      {
        "label": "Leaves out rows without a full number",
        "re": "[=!<>]= ?10|< ?10|> ?9|if (not )?(digits|num\\w*|clean\\w*|key|phone|d|n)\\b(?! ?\\.|\\w)|continue"
      },
      {
        "label": "Returns only groups of two or more",
        "re": "> ?1|>= ?2"
      }
    ],
    "model": "from collections import defaultdict\n\ndef repeats(people):\n    groups = defaultdict(list)\n    for id, phone in people:\n        digits = \"\".join(c for c in phone if c.isdigit())\n        if len(digits) == 11 and digits[0] == \"1\":\n            digits = digits[1:]\n        if len(digits) == 10:\n            groups[digits].append(id)\n    return [ids for ids in groups.values() if len(ids) > 1]",
    "result": "people = [(1, \"(703) 555-0142\"), (2, \"571-555-0110\"), (3, \"+1 703 555 0142\"), (4, \"\"), (5, \"7035550142\"), (6, \"n/a\")]\nrepeats(people)              ->  [[1, 3, 5]]\nrepeats([(1, \"\"), (2, \"\")])  ->  []",
    "e": "The pattern is \"a clean key\": things that belong together get the same key. The trap is the empty number. Without the check for ten digits, every patient without a phone would end up in one large group, as if they were one person. Taking the last ten digits looks shorter, but then 207-946-0958 and the British number +44 20 7946 0958 become one patient. In a family, two real people can share a number, so the result is a list to look at, not to merge blindly.",
    "rubric": [
      "Did you say aloud what you do with rows that have no number?",
      "Did you ask who decides if two rows really are one person?"
    ],
    "basis": "original",
    "from": [
      "se-fde:sef-s03"
    ]
  },
  {
    "id": "sef-s04",
    "type": "script",
    "roles": [
      "solutions",
      "devops"
    ],
    "imp": {
      "solutions": "more",
      "devops": "less"
    },
    "topics": [
      "livecoding"
    ],
    "area": "Python",
    "level": "Easy",
    "title": "Two exports that don't fit together",
    "scenario": "Before you load a customer's data, you check if the two files fit. Write a Python function `check(orders, customers)`. `orders` is a list of `(order, customer_id, dollars)`, `customers` a list of `(customer_id, name)`. It returns three things: the orders without a customer, the customer ids that appear twice, and the total of the orders that can be loaded.",
    "exhibit": "orders = [(\"o1\", \"7\", 120), (\"o2\", \"8\", 80), (\"o3\", \"9\", 50), (\"o4\", \" 7\", 30)]\ncustomers = [(\"7\", \"Baker\"), (\"8\", \"Diaz\"), (\"8\", \"Diaz Inc\")]\ncheck(orders, customers)  ->  ([\"o3\"], [\"8\"], 230)",
    "hint": "Clean the ids on both sides first. Count the customer ids. Then go through the orders once.",
    "checks": [
      {
        "label": "Cleans the ids",
        "re": "strip\\(\\)"
      },
      {
        "label": "Finds ids that appear twice",
        "re": "> ?1|Counter|in seen|duplicat"
      },
      {
        "label": "Finds orders without a customer",
        "re": "not in"
      },
      {
        "label": "Adds up what can be loaded",
        "re": "\\+=|sum\\("
      },
      {
        "label": "Returns three results",
        "re": "return [^\\n]*,[^\\n]*,"
      }
    ],
    "model": "from collections import Counter\n\ndef check(orders, customers):\n    count = Counter(id.strip() for id, name in customers)\n    twice = [id for id, n in count.items() if n > 1]\n    lost, total = [], 0\n    for order, customer_id, dollars in orders:\n        if customer_id.strip() not in count:\n            lost.append(order)\n        else:\n            total += dollars\n    return lost, twice, total",
    "result": "orders = [(\"o1\", \"7\", 120), (\"o2\", \"8\", 80), (\"o3\", \"9\", 50), (\"o4\", \" 7\", 30)]\ncustomers = [(\"7\", \"Baker\"), (\"8\", \"Diaz\"), (\"8\", \"Diaz Inc\")]\ncheck(orders, customers)  ->  ([\"o3\"], [\"8\"], 230)",
    "e": "This is the most useful ten minutes of many customer projects. All orders are worth 280 dollars, 230 can be loaded, and you can name the missing 50. Customer 8 is there twice, so a join would count order o2 two times. The function reports it and changes nothing, because the customer has to say which row is right.",
    "rubric": [
      "Did you compare the totals: all orders = loaded + lost?",
      "Did you say what a join would do with customer 8?"
    ],
    "basis": "original",
    "from": [
      "se-fde:sef-s04"
    ]
  },
  {
    "id": "sef-s05",
    "type": "script",
    "roles": [
      "solutions",
      "devops",
      "data-ai"
    ],
    "imp": {
      "solutions": "more",
      "devops": "more",
      "data-ai": "more"
    },
    "topics": [
      "livecoding"
    ],
    "asks": "coding#intervals",
    "area": "Python",
    "level": "Medium",
    "title": "When is the studio busy?",
    "scenario": "A photo studio is rented by the hour, and bookings overlap because it has several rooms. The owner wants to know when somebody is in the building. Write a Python function `busy(bookings)`. `bookings` is a list of `(start, end)` in hours. It returns the busy blocks in order, without overlaps. A booking that starts when another one ends belongs to the same block.",
    "exhibit": "busy([(13, 15), (9, 11), (10, 12), (12, 13), (18, 20)])  ->  [(9, 15), (18, 20)]\nbusy([(9, 17), (10, 11)])                                ->  [(9, 17)]\nbusy([])                                                 ->  []",
    "hint": "Sort by the start. Then compare each booking only with the last block that you have.",
    "checks": [
      {
        "label": "Sorts the bookings",
        "re": "sorted\\(|\\.sort\\("
      },
      {
        "label": "Compares with the last block",
        "re": "\\[-1\\]|last|end"
      },
      {
        "label": "Counts \"starts when another one ends\" as the same block",
        "re": "\\b(?!end\\b|e\\b|stop\\b)\\w+(\\[0\\])? ?(<=|>) ?(\\w+\\[-1\\]\\[1\\]|\\w*last\\w*|\\w*end\\b)|(\\w+\\[-1\\]\\[1\\]|\\w*last\\w*|\\w*end) ?(>=|<) ?(?!end\\b|e\\b|stop\\b)\\w+"
      },
      {
        "label": "Keeps the later end",
        "re": "max\\(|if (end|e|\\w+\\[1\\]) ?>|if [^\\n]{0,20}< ?(end|e)\\b"
      },
      {
        "label": "Leaves the input list as it was",
        "not": "bookings\\.sort"
      }
    ],
    "model": "def busy(bookings):\n    blocks = []\n    for start, end in sorted(bookings):\n        if blocks and start <= blocks[-1][1]:\n            blocks[-1] = (blocks[-1][0], max(blocks[-1][1], end))\n        else:\n            blocks.append((start, end))\n    return blocks",
    "result": "busy([(13, 15), (9, 11), (10, 12), (12, 13), (18, 20)])  ->  [(9, 15), (18, 20)]\nbusy([(9, 17), (10, 11)])                                ->  [(9, 17)]\nbusy([])                                                 ->  []",
    "e": "The pattern is \"sort, then one pass\". After sorting, a booking can only touch the last block. The trap is the second example: a short booking inside a long one. Without `max`, the block would end at 11. The slow part is the sort, so 100,000 bookings are no problem.",
    "rubric": [
      "Did you test a booking that lies completely inside another one?",
      "Did you ask what counts as an overlap?"
    ],
    "basis": "original",
    "from": [
      "se-fde:sef-s05"
    ]
  },
  {
    "id": "sef-s06",
    "type": "script",
    "roles": [
      "solutions",
      "devops",
      "data-ai"
    ],
    "imp": {
      "solutions": "more",
      "devops": "less",
      "data-ai": "more"
    },
    "topics": [
      "livecoding"
    ],
    "asks": "coding#classes coding#stages",
    "area": "Python",
    "level": "Medium",
    "title": "Seats on hold",
    "scenario": "On a ticket page, a seat that somebody clicks is kept for them for 600 seconds. Write a small Python class `Holds` with two methods. `hold(seat, person, now)` returns `True` if the person gets the seat, and `False` if somebody else is still holding it. `holder(seat, now)` returns the person, or `None`. `now` is a number of seconds. A person who holds a seat and clicks again gets 600 new seconds.",
    "exhibit": "h = Holds()\nh.hold(\"B4\", \"Ana\", 0)    ->  True\nh.hold(\"B4\", \"Ben\", 599)  ->  False\nh.hold(\"B4\", \"Ben\", 600)  ->  True\nh.holder(\"B4\", 700)       ->  \"Ben\"\nh.holder(\"B4\", 1200)      ->  None",
    "hint": "Store two things for each seat: the person, and when it ends. An old entry counts as no entry.",
    "checks": [
      {
        "label": "Is a class with its own data",
        "re": "class \\w+[\\s\\S]*self\\.\\w+ ?= ?(\\{\\}|dict\\()"
      },
      {
        "label": "Stores when the hold ends",
        "re": "now ?\\+ ?|600|self\\.seconds"
      },
      {
        "label": "Checks the time when somebody asks",
        "re": "now ?(<|>=|>|<=)|(<|>=|>|<=) ?now"
      },
      {
        "label": "Lets the same person hold again",
        "re": "== ?person|person ?==|in \\(None, ?person\\)|!= ?person"
      },
      {
        "label": "Doesn't read the clock inside",
        "not": "time\\.time\\(|datetime\\.now"
      }
    ],
    "model": "class Holds:\n    def __init__(self, seconds=600):\n        self.seconds = seconds\n        self.taken = {}\n\n    def holder(self, seat, now):\n        person, until = self.taken.get(seat, (None, 0))\n        return person if now < until else None\n\n    def hold(self, seat, person, now):\n        if self.holder(seat, now) not in (None, person):\n            return False\n        self.taken[seat] = (person, now + self.seconds)\n        return True",
    "result": "h = Holds()\nh.hold(\"B4\", \"Ana\", 0)    ->  True\nh.hold(\"B4\", \"Ben\", 599)  ->  False\nh.hold(\"B4\", \"Ben\", 600)  ->  True\nh.holder(\"B4\", 700)       ->  \"Ben\"\nh.holder(\"B4\", 1200)      ->  None",
    "e": "No timer is needed: an old hold simply doesn't count when somebody asks. The time comes in as a value, so a test can jump ten minutes ahead without waiting. `hold` uses `holder`, so the rule for \"still valid\" is written only once. A likely next question: two people click in the same moment on two servers. Then one shared place has to decide, such as a database that allows only one row for each seat.",
    "rubric": [
      "Did you test the exact second 600?",
      "Did you say what happens with old entries that nobody asks about? They stay in memory until you clean up."
    ],
    "basis": "original",
    "from": [
      "se-fde:sef-s06"
    ]
  },
  {
    "id": "sef-s07",
    "type": "script",
    "roles": [
      "solutions",
      "devops"
    ],
    "imp": {
      "solutions": "less",
      "devops": "more"
    },
    "topics": [
      "livecoding"
    ],
    "area": "Python",
    "level": "Medium",
    "title": "The busiest hour at the ferry",
    "scenario": "A ferry company wants to know when it needs a second person at the ticket desk. Write a Python function `busiest(times, length)`. `times` holds the minute of each sale, sorted. It returns `(start, count)` for the stretch of `length` minutes with the most sales. The stretch starts with a sale. A sale exactly `length` minutes later is outside. If two are equal, the earlier one wins.",
    "exhibit": "busiest([5, 50, 55, 61, 70, 100, 130, 200], 60)  ->  (50, 5)\nbusiest([0, 60, 120], 60)                        ->  (0, 1)\nbusiest([], 60)                                  ->  None",
    "hint": "Use two positions in the list, a left and a right one. Both only move forward.",
    "checks": [
      {
        "label": "Moves a left border along",
        "re": "left|start|popleft|\\bi\\b|\\blo\\b"
      },
      {
        "label": "Moves it on while the stretch is too long",
        "re": "while"
      },
      {
        "label": "Uses the length",
        "re": "length"
      },
      {
        "label": "Keeps the best one so far",
        "re": "best|max"
      },
      {
        "label": "Counts with the positions, without a new loop",
        "re": "right ?- ?left ?\\+ ?1|len\\(|\\w+ ?- ?\\w+ ?\\+ ?1"
      },
      {
        "label": "Handles an empty list",
        "re": "None|if not|\\[\\]"
      }
    ],
    "model": "def busiest(times, length):\n    best, left = None, 0\n    for right, now in enumerate(times):\n        while now - times[left] >= length:\n            left += 1\n        count = right - left + 1\n        if best is None or count > best[1]:\n            best = (times[left], count)\n    return best",
    "result": "busiest([5, 50, 55, 61, 70, 100, 130, 200], 60)  ->  (50, 5)\nbusiest([0, 60, 120], 60)                        ->  (0, 1)\nbusiest([], 60)                                  ->  None",
    "e": "The pattern is a sliding window. Each sale goes in once and out once, so the work grows with the number of sales. Counting for whole clock hours would be shorter, and wrong: minutes 50 to 109 have five sales here, but no clock hour has more than three. The list has to be sorted. If you can't be sure, sort it and say so.",
    "rubric": [
      "Did you test two sales that are exactly 60 minutes apart?",
      "Did you say why whole clock hours give another answer?"
    ],
    "basis": "original",
    "from": [
      "se-fde:sef-s07"
    ]
  },
  {
    "id": "sef-s08",
    "type": "script",
    "roles": [
      "solutions",
      "devops"
    ],
    "imp": {
      "solutions": "less",
      "devops": "less"
    },
    "topics": [
      "livecoding"
    ],
    "area": "Python",
    "level": "Medium",
    "title": "Old system, new system",
    "scenario": "After a move to a new system, you get two files with customer ids. Both are sorted, no id is in the same file twice, and each file is larger than the memory of your computer. Write a Python function `compare(old, new)` that reads both only once and gives back `(\"missing\", id)` for ids that are only in the old one, and `(\"extra\", id)` for ids that are only in the new one, in order.",
    "exhibit": "list(compare([1, 2, 4, 7], [2, 3, 4]))  ->  [(\"missing\", 1), (\"extra\", 3), (\"missing\", 7)]\nlist(compare([], [5]))                  ->  [(\"extra\", 5)]\nlist(compare([1, 2], [1, 2]))           ->  []",
    "hint": "Look at the first id of each file. The smaller one can't come up in the other file any more.",
    "checks": [
      {
        "label": "Reads step by step",
        "re": "iter\\(|next\\(|heapq\\.merge|yield"
      },
      {
        "label": "Compares the two current ids",
        "re": "a ?(<|>) ?b|(<|>)"
      },
      {
        "label": "Moves on in both when they are equal",
        "re": "== ?|else"
      },
      {
        "label": "Doesn't load everything into a set or list",
        "not": "set\\(|list\\(|sorted\\("
      },
      {
        "label": "Goes on when one file has ended",
        "re": "None|END|or |StopIteration|sentinel"
      }
    ],
    "model": "def compare(old, new):\n    old, new = iter(old), iter(new)\n    a, b = next(old, None), next(new, None)\n    while a is not None or b is not None:\n        if b is None or (a is not None and a < b):\n            yield \"missing\", a\n            a = next(old, None)\n        elif a is None or b < a:\n            yield \"extra\", b\n            b = next(new, None)\n        else:\n            a, b = next(old, None), next(new, None)",
    "result": "list(compare([1, 2, 4, 7], [2, 3, 4]))  ->  [(\"missing\", 1), (\"extra\", 3), (\"missing\", 7)]\nlist(compare([], [5]))                  ->  [(\"extra\", 5)]\nlist(compare([1, 2], [1, 2]))           ->  []",
    "e": "The pattern is \"two positions in two sorted lists\". It needs memory for two ids only. If the files fit into memory, two sets and a minus sign do the same in one line, and you should say that first. Numbers sorted as text are a trap: as text, \"10\" comes before \"9\". Both files have to be sorted in the same way.",
    "rubric": [
      "Did you say that a set is the simpler answer for small files?",
      "Did you test the case where one file ends first, and ask if an id can be in one file twice?"
    ],
    "basis": "original",
    "from": [
      "se-fde:sef-s08"
    ]
  },
  {
    "id": "sef-s09",
    "type": "script",
    "roles": [
      "solutions",
      "devops"
    ],
    "imp": {
      "solutions": "less",
      "devops": "less"
    },
    "topics": [
      "livecoding"
    ],
    "area": "Python",
    "level": "Medium",
    "title": "The first day with a wrong total",
    "scenario": "Since some day this year, a report is wrong every day. Checking one day takes you ten minutes. Write a Python function `first_wrong(days, is_right)`. `days` is a sorted list, and `is_right(day)` does the slow check. It returns the first wrong day, with as few checks as possible, or `None` if all are right.",
    "exhibit": "first_wrong(list(range(1, 366)), lambda d: d < 200)  ->  200\nfirst_wrong([1, 2, 3], lambda d: False)              ->  1\nfirst_wrong([1, 2, 3], lambda d: True)               ->  None",
    "hint": "Check the day in the middle. Which half can you forget now?",
    "checks": [
      {
        "label": "Looks at the middle",
        "re": "// ?2|bisect"
      },
      {
        "label": "Keeps two borders",
        "re": "lo\\w*|left|low|bisect"
      },
      {
        "label": "Goes on until the borders meet",
        "re": "while|bisect"
      },
      {
        "label": "Handles the case that no day is wrong",
        "re": "None"
      },
      {
        "label": "Doesn't check every day",
        "not": "for \\w+ in days"
      }
    ],
    "model": "def first_wrong(days, is_right):\n    low, high = 0, len(days)\n    while low < high:\n        middle = (low + high) // 2\n        if is_right(days[middle]):\n            low = middle + 1\n        else:\n            high = middle\n    return days[low] if low < len(days) else None",
    "result": "first_wrong(list(range(1, 366)), lambda d: d < 200)  ->  200\nfirst_wrong([1, 2, 3], lambda d: False)              ->  1\nfirst_wrong([1, 2, 3], lambda d: True)               ->  None",
    "e": "The pattern is \"halve it\". For 365 days that is at most 9 checks, so 90 minutes and not 60 hours. It only works when all days before are right and all days after are wrong. If the report was sometimes right in between, halving can miss it. `git bisect` finds the change that broke a program in the same way.",
    "rubric": [
      "Did you count the checks for 365 days?",
      "Did you say the condition that has to be true before you may halve?"
    ],
    "basis": "original",
    "from": [
      "se-fde:sef-s09"
    ]
  },
  {
    "id": "sef-s10",
    "type": "script",
    "roles": [
      "solutions",
      "devops"
    ],
    "imp": {
      "solutions": "less",
      "devops": "more"
    },
    "topics": [
      "livecoding"
    ],
    "area": "Python",
    "level": "Harder",
    "title": "What stops when this system stops?",
    "scenario": "A customer wants to switch off an old server and asks what depends on it. Write a Python function `affected(uses, stopped)`. `uses` tells for each system which others it needs. It returns everything that is hit, directly or through others, the nearest first, and A to Z when the distance is the same.",
    "exhibit": "uses = {\"shop\": [\"prices\", \"login\"], \"app\": [\"shop\"], \"prices\": [\"db\"], \"login\": [\"db\"], \"report\": [\"db\", \"shop\"], \"wiki\": []}\naffected(uses, \"db\")                     ->  [\"login\", \"prices\", \"report\", \"shop\", \"app\"]\naffected(uses, \"wiki\")                   ->  []\naffected({\"a\": [\"b\"], \"b\": [\"a\"]}, \"a\")  ->  [\"b\"]",
    "hint": "Turn the arrows around first: who uses this one? Then walk outward, and never visit a system twice.",
    "checks": [
      {
        "label": "Turns the arrows around, or searches who uses it",
        "re": "\\.items\\(\\)"
      },
      {
        "label": "Uses a queue or goes level by level",
        "re": "deque|popleft|pop\\(0\\)|level|next_"
      },
      {
        "label": "Remembers what it has visited",
        "re": "seen|visited|not in"
      },
      {
        "label": "Has a loop that ends",
        "re": "while|for "
      },
      {
        "label": "Leaves out the system that was stopped",
        "re": "\\{ ?stopped ?\\}|\\[ ?stopped ?\\]|(!=|==) ?stopped|discard\\(|remove\\("
      }
    ],
    "model": "def affected(uses, stopped):\n    used_by = {}\n    for system, needs in uses.items():\n        for need in needs:\n            used_by.setdefault(need, []).append(system)\n    hit, seen, level = [], {stopped}, [stopped]\n    while level:\n        level = sorted({s for name in level for s in used_by.get(name, [])} - seen)\n        seen.update(level)\n        hit += level\n    return hit",
    "result": "uses = {\"shop\": [\"prices\", \"login\"], \"app\": [\"shop\"], \"prices\": [\"db\"], \"login\": [\"db\"], \"report\": [\"db\", \"shop\"], \"wiki\": []}\naffected(uses, \"db\")                     ->  [\"login\", \"prices\", \"report\", \"shop\", \"app\"]\naffected(uses, \"wiki\")                   ->  []\naffected({\"a\": [\"b\"], \"b\": [\"a\"]}, \"a\")  ->  [\"b\"]",
    "e": "The pattern is a walk through a graph, level by level (breadth-first search). Going level by level gives the nearest ones first, and sorting each whole level keeps A to Z. The set of visited systems is what makes it end: in the last example, two systems need each other. A small honest limit: the list is only as good as the customer's own notes, so compare it with the network traffic before anybody pulls a plug.",
    "rubric": [
      "Did you test two systems that need each other?",
      "Did you say how you'd find out that the list is complete?"
    ],
    "basis": "original",
    "from": [
      "se-fde:sef-s10"
    ]
  },
  {
    "id": "sef-s11",
    "type": "script",
    "roles": [
      "solutions",
      "devops"
    ],
    "imp": {
      "solutions": "less",
      "devops": "less"
    },
    "topics": [
      "livecoding"
    ],
    "area": "Python",
    "level": "Harder",
    "title": "In which order can the tables be loaded?",
    "scenario": "Some tables need others to be there first, because their rows point to them. Write a Python function `load_order(needs)`. `needs` tells for each table which tables must be loaded before it. It returns the tables in an order that works. All tables that are ready at the same time are loaded together, A to Z. If no order works, it raises a `ValueError` that names the tables that are left.",
    "exhibit": "load_order({\"orders\": [\"customers\", \"shops\"], \"lines\": [\"orders\", \"items\"], \"customers\": [], \"shops\": [], \"items\": []})  ->  [\"customers\", \"items\", \"shops\", \"orders\", \"lines\"]\nload_order({})                                                                                                           ->  []",
    "hint": "Load what needs nothing. Cross it off for the others. Repeat, until nothing is left or nothing moves.",
    "checks": [
      {
        "label": "Finds the tables that are ready",
        "re": "ready|all\\(|issubset|<=|not \\w+|len\\(|== ?0"
      },
      {
        "label": "Repeats until all are done",
        "re": "while|for "
      },
      {
        "label": "Notices when nothing moves any more",
        "re": "raise"
      },
      {
        "label": "Names the tables that are left",
        "re": "ValueError\\([^)\\n]*(\\{|\\+|,|%)"
      },
      {
        "label": "Keeps a fixed order where there is a choice",
        "re": "sorted\\(|min\\(|heapq"
      }
    ],
    "model": "def load_order(needs):\n    left = {table: set(before) for table, before in needs.items()}\n    order = []\n    while left:\n        ready = sorted(t for t, before in left.items() if not before)\n        if not ready:\n            raise ValueError(f\"no order works, these tables are left: {sorted(left)}\")\n        for table in ready:\n            order.append(table)\n            del left[table]\n        for before in left.values():\n            before.difference_update(ready)\n    return order",
    "result": "load_order({\"orders\": [\"customers\", \"shops\"], \"lines\": [\"orders\", \"items\"], \"customers\": [], \"shops\": [], \"items\": []})  ->  [\"customers\", \"items\", \"shops\", \"orders\", \"lines\"]\nload_order({})                                                                                                           ->  []",
    "e": "This is called a topological sort. Python has it built in: `graphlib.TopologicalSorter`. Saying so earns more than writing it by heart. The error matters most: two tables that point to each other are common in old systems. Then you load one of them without that column, and fill it in later. A table that is named as a need but isn't in the list ends up in the same error.",
    "rubric": [
      "Did you test two tables that need each other?",
      "Did you mention the built-in tool?"
    ],
    "basis": "original",
    "from": [
      "se-fde:sef-s11"
    ]
  },
  {
    "id": "sef-s12",
    "type": "script",
    "roles": ["solutions"],
    "imp": {"solutions": "more"},
    "topics": ["livecoding"],
    "area": "Python",
    "level": "Easy",
    "title": "Dice rounds: count the wins",
    "scenario": "A board game company logs each round of a dice game. Write a Python function `wins(rolls)`. `rolls` maps each player to a list of their rolls, one for each round, and all the lists have the same length. The highest roll wins the round. If two or more players share the highest roll, nobody wins that round. Return a dictionary with the number of rounds that each player won, with every player in it, also those who won none.",
    "exhibit": "wins({\"Ana\": [3, 6, 2], \"Ben\": [5, 6, 1], \"Cy\": [1, 2, 6]})  ->  {\"Ana\": 0, \"Ben\": 1, \"Cy\": 1}\nwins({\"Ana\": [4, 4], \"Ben\": [1, 2]})                          ->  {\"Ana\": 2, \"Ben\": 0}\nwins({})                                                      ->  {}",
    "hint": "Go round by round. Find the highest roll first, then count how many players have it.",
    "checks": [
      {"label": "Starts every player at zero", "re": "0 for |fromkeys|defaultdict|\\.get\\("},
      {"label": "Finds the highest roll of each round", "re": "max\\("},
      {"label": "Gives nobody the round on a tie", "re": "== ?1\\b|count\\("},
      {"label": "Handles a game with no players", "re": "if not \\w+|len\\(\\w+\\) ?== ?0"}
    ],
    "model": "def wins(rolls):\n    if not rolls:\n        return {}\n    result = {player: 0 for player in rolls}\n    rounds = len(next(iter(rolls.values())))\n    for i in range(rounds):\n        best = max(r[i] for r in rolls.values())\n        top = [p for p, r in rolls.items() if r[i] == best]\n        if len(top) == 1:\n            result[top[0]] += 1\n    return result",
    "result": "wins({\"Ana\": [3, 6, 2], \"Ben\": [5, 6, 1], \"Cy\": [1, 2, 6]})  ->  {'Ana': 0, 'Ben': 1, 'Cy': 1}\nwins({\"Ana\": [4, 4], \"Ben\": [1, 2]})                          ->  {'Ana': 2, 'Ben': 0}\nwins({})                                                      ->  {}",
    "e": "The pattern is one pass for each round. The trap is the tie: taking the first player with the highest roll gives the round to whoever comes first in the dictionary. Say the rule for ties out loud before you code, and ask for it if the task does not give it. This is the warm-up. In the Palantir reports of this shape, the interviewer wanted a working answer, not the fastest one. In other tasks a new rule comes next, such as a joker in a hand of cards, so keep the code easy to change.",
    "rubric": [
      "Did you ask what happens on a tie before you wrote the code?",
      "Did you try the game with no players, and a round where everyone ties?"
    ],
    "basis": "original",
    "from": ["se-fde:sef-s12"]
  },
  {
    "id": "sef-s13",
    "type": "script",
    "roles": ["solutions"],
    "imp": {"solutions": "more"},
    "topics": ["livecoding"],
    "area": "Python",
    "level": "Medium",
    "title": "A tile hand, then a joker",
    "scenario": "A game studio scores hands of three number tiles, each from 1 to 9.\n\nPart 1: write `score(hand)`. Three of the same number scores 30. A run, three numbers in a row in any order such as 4, 5 and 6, scores 20. A pair scores 10. Anything else scores its highest tile.\n\nPart 2, once part 1 works: a tile can now be a joker, written \"J\", which can stand for any number from 1 to 9. Write `best_score(hand)`, which returns the best score that the hand can reach.",
    "exhibit": "score([4, 4, 4])           ->  30\nscore([6, 4, 5])           ->  20\nscore([2, 9, 2])           ->  10\nscore([1, 5, 8])           ->  8\nbest_score([7, \"J\", 7])    ->  30\nbest_score([3, \"J\", 5])    ->  20\nbest_score([\"J\", \"J\", 2])  ->  30",
    "hint": "Sort the hand first, and each rule becomes one line. For the joker, try every number from 1 to 9 and keep the best score. Nine tries for each joker cost nothing.",
    "checks": [
      {"label": "Sorts the hand", "re": "sorted\\(|\\.sort\\("},
      {"label": "Checks three of the same before the pair", "re": "\\w+ ?== ?\\w+ ?== ?\\w+|len\\(set\\("},
      {"label": "Checks a run", "re": "\\+ ?1"},
      {"label": "Tries every number for a joker", "re": "range\\(1, ?10\\)"},
      {"label": "Reuses score() in part 2", "re": "max\\([^\\n]*score\\("}
    ],
    "model": "from itertools import product\n\ndef score(hand):\n    a, b, c = sorted(hand)\n    if a == b == c:\n        return 30\n    if b == a + 1 and c == b + 1:\n        return 20\n    if a == b or b == c:\n        return 10\n    return c\n\ndef best_score(hand):\n    jokers = [i for i, tile in enumerate(hand) if tile == \"J\"]\n    best = 0\n    for values in product(range(1, 10), repeat=len(jokers)):\n        tiles = list(hand)\n        for i, v in zip(jokers, values):\n            tiles[i] = v\n        best = max(best, score(tiles))\n    return best",
    "result": "score([4, 4, 4])           ->  30\nscore([6, 4, 5])           ->  20\nscore([2, 9, 2])           ->  10\nscore([1, 5, 8])           ->  8\nbest_score([7, \"J\", 7])    ->  30\nbest_score([3, \"J\", 5])    ->  20\nbest_score([\"J\", \"J\", 2])  ->  30",
    "e": "The pattern is to build part 1 so that the next rule fits. Part 2 decides the round: if `score()` takes a clean hand of three numbers, the joker is a loop around it, and nothing in part 1 changes. Order matters in part 1. Three of the same must come before the pair, or 4, 4, 4 scores 10. With two jokers there are 81 tries, which is still nothing. Say that cost out loud.",
    "rubric": [
      "Did part 2 leave part 1 unchanged?",
      "Did you say the cost of trying every joker value, and when it would stop being cheap?"
    ],
    "basis": "original",
    "from": ["se-fde:sef-s13"]
  },
  {
    "id": "sef-s14",
    "type": "script",
    "roles": ["solutions", "data-ai"],
    "imp": {"solutions": "more", "data-ai": "more"},
    "topics": ["livecoding"],
    "asks": "coding#lld coding#classes",
    "area": "Python",
    "level": "Medium",
    "title": "A parking garage, then monthly passes",
    "scenario": "Write a class `Garage` for a parking garage. `enter(plate, time)` records a car that comes in. `leave(plate, time)` returns the fee: 3 dollars for each hour that has started, and at most 24 dollars. Times are hours as numbers, such as 9.5 for half past nine, all on one day. `revenue()` returns the total of all fees so far. A car that enters twice without leaving, or leaves without entering, is an error.\n\nPart 2: the garage now sells monthly passes. `add_pass(plate)` adds one, and a car with a pass pays nothing.",
    "exhibit": "g = Garage()\ng.enter(\"ABC1\", 9.0);  g.leave(\"ABC1\", 11.5)   ->  9\ng.enter(\"XYZ9\", 8.0);  g.leave(\"XYZ9\", 20.0)   ->  24\ng.add_pass(\"PASS7\")\ng.enter(\"PASS7\", 7.0); g.leave(\"PASS7\", 18.0)  ->  0\ng.revenue()                                    ->  33\ng.leave(\"NOPE\", 12.0)                          ->  ValueError",
    "hint": "Keep a dictionary of the cars inside, from plate to the time they came in. Work out the fee in one place, so that the pass is a change of two lines there.",
    "checks": [
      {"label": "Keeps the cars that are inside", "re": "self\\.\\w+ ?= ?(\\{\\}|dict\\(\\))"},
      {"label": "Counts each hour that has started", "re": "ceil|//"},
      {"label": "Caps the fee at 24", "re": "min\\(|24"},
      {"label": "Raises an error for a wrong enter or leave", "re": "raise"},
      {"label": "Lets a car with a pass pay nothing", "re": "in self\\.\\w*pass"}
    ],
    "model": "import math\n\nclass Garage:\n    RATE = 3\n    DAY_CAP = 24\n\n    def __init__(self):\n        self.inside = {}\n        self.passes = set()\n        self.total = 0\n\n    def add_pass(self, plate):\n        self.passes.add(plate)\n\n    def enter(self, plate, time):\n        if plate in self.inside:\n            raise ValueError(plate + \" is already inside\")\n        self.inside[plate] = time\n\n    def leave(self, plate, time):\n        if plate not in self.inside:\n            raise ValueError(plate + \" is not inside\")\n        start = self.inside.pop(plate)\n        if plate in self.passes:\n            return 0\n        hours = math.ceil(round(time - start, 6))  # round first: 2.2 - 1.2 is 1.0000000000000002\n        fee = min(hours * self.RATE, self.DAY_CAP)\n        self.total += fee\n        return fee\n\n    def revenue(self):\n        return self.total",
    "result": "g.leave(\"ABC1\", 11.5)   ->  9\ng.leave(\"XYZ9\", 20.0)   ->  24\ng.leave(\"PASS7\", 18.0)  ->  0\ng.revenue()             ->  33\ng.leave(\"NOPE\", 12.0)   ->  ValueError: NOPE is not inside",
    "e": "The pattern is a class that holds state, and then a new rule. Part 2 is the real test: if the fee is worked out in one place, the pass is two lines. Say what you assumed: a car with a pass still has to enter before it leaves, and revenue counts only fees that were paid. Then ask what happens to a car that is still inside at midnight, because the task does not say. Watch the floats too: without the round, a car from 1.2 to 2.2 pays for two hours. Times in whole minutes avoid that.",
    "rubric": [
      "Did you name the errors before writing the happy path?",
      "Did you ask about the case the task leaves open, such as a car inside at midnight?"
    ],
    "basis": "original",
    "from": ["se-fde:sef-s14"]
  },
  {
    "id": "sef-s15",
    "type": "script",
    "roles": ["solutions", "data-ai"],
    "imp": {"solutions": "less", "data-ai": "less"},
    "topics": ["livecoding"],
    "asks": "coding#bfs",
    "area": "Python",
    "level": "Hard",
    "title": "A robot on the warehouse floor",
    "scenario": "A warehouse floor is a list of strings. \"S\" is the robot, \"E\" is the shelf that it must reach, \"#\" is a wall, \".\" is a free square that costs 1 to enter, and \"~\" is a wet square that costs 2. The robot moves up, down, left or right.\n\nPart 1: write `fewest(grid)`, which returns the lowest total cost to reach \"E\", or -1 if it can't.\n\nPart 2: the robot may now break through walls, at most `breaks` of them, and entering a wall costs 3. Change it to `fewest(grid, breaks=0)`, so that part 1 still works.",
    "exhibit": "fewest([\"S..#\", \".#..\", \"...E\"])           ->  5\nfewest([\"S#E\"])                            ->  -1\nfewest([\"S~~~E\", \".....\"])                 ->  6\nfewest([\"S#E\"], breaks=1)                  ->  4\nfewest([\"S#...\", \".#.#.\", \"...#E\"])        ->  10\nfewest([\"S#...\", \".#.#.\", \"...#E\"], 1)     ->  8",
    "hint": "With costs of 1 only, a queue would do: breadth-first search. With wet squares, always take the cheapest square next, which is what a heap gives you. That is Dijkstra's method. For part 2, a square is no longer enough as the state: it is the square and the walls used so far.",
    "checks": [
      {"label": "Uses a heap", "re": "heapq|heappush|PriorityQueue"},
      {"label": "Remembers what is done", "re": "seen|done|visited|dist"},
      {"label": "Stays inside the grid", "re": "0 ?<= ?\\w+ ?< ?\\w+"},
      {"label": "Keeps the walls used in the state", "re": "used|broke|walls"},
      {"label": "Allows a wall only while breaks are left", "re": "<= ?breaks|< ?breaks"},
      {"label": "Returns -1 when there is no way", "re": "-1"}
    ],
    "model": "import heapq\n\ndef fewest(grid, breaks=0):\n    cost = {\"S\": 1, \".\": 1, \"E\": 1, \"~\": 2, \"#\": 3}\n    rows, cols = len(grid), len(grid[0])\n    for r in range(rows):\n        for c in range(cols):\n            if grid[r][c] == \"S\":\n                start = (r, c)\n    heap = [(0, start[0], start[1], 0)]\n    done = set()\n    while heap:\n        spent, r, c, used = heapq.heappop(heap)\n        if (r, c, used) in done:\n            continue\n        done.add((r, c, used))\n        if grid[r][c] == \"E\":\n            return spent\n        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):\n            nr, nc = r + dr, c + dc\n            if 0 <= nr < rows and 0 <= nc < cols:\n                now = used + (grid[nr][nc] == \"#\")\n                if now <= breaks and (nr, nc, now) not in done:\n                    heapq.heappush(heap, (spent + cost[grid[nr][nc]], nr, nc, now))\n    return -1",
    "result": "fewest([\"S..#\", \".#..\", \"...E\"])           ->  5\nfewest([\"S#E\"])                            ->  -1\nfewest([\"S~~~E\", \".....\"])                 ->  6\nfewest([\"S#E\"], breaks=1)                  ->  4\nfewest([\"S#...\", \".#.#.\", \"...#E\"])        ->  10\nfewest([\"S#...\", \".#.#.\", \"...#E\"], 1)     ->  8",
    "e": "The pattern is a shortest path where steps cost different amounts. Breadth-first search counts steps, so in the third example it would take the wet path along the top, which costs 7. The heap always takes the cheapest place next, so the first time \"E\" comes out, its cost is the lowest. Part 2 is what makes it hard: the same square is a different place with one wall left than with none, so the walls used go into the state and into the done set. Cost: the squares times the breaks plus one, times log of that, for the heap.",
    "rubric": [
      "Did you say why breadth-first search is not enough once squares cost different amounts?",
      "Did you change part 1 without breaking it, with breaks=0 as the default?"
    ],
    "src": "https://docs.python.org/3/library/heapq.html",
    "from": ["se-fde:sef-s15"]
  },
  {
    "id": "sef-s16",
    "type": "script",
    "roles": ["solutions", "data-ai"],
    "imp": {"solutions": "less", "data-ai": "more"},
    "topics": ["livecoding"],
    "asks": "coding#heap coding#hashmap",
    "area": "Python",
    "level": "Easy",
    "title": "The ten busiest bike stations",
    "scenario": "A city bike service gives you its trips as a list of `(start, end)` station names. Write `busiest(trips, k)`, which returns the k busiest stations with their counts, busiest first. A trip counts once for its start and once for its end. When two stations have the same count, the name that comes first in the alphabet goes first. The real list has five million trips and 900 stations, so say what each step costs.",
    "exhibit": "trips = [(\"Pier\", \"Park\"), (\"Park\", \"Mall\"), (\"Mall\", \"Pier\"), (\"Park\", \"Zoo\"), (\"Zoo\", \"Park\")]\nbusiest(trips, 2)   ->  [(\"Park\", 4), (\"Mall\", 2)]\nbusiest(trips, 10)  ->  [(\"Park\", 4), (\"Mall\", 2), (\"Pier\", 2), (\"Zoo\", 2)]\nbusiest([], 3)      ->  []",
    "hint": "First count, in one pass. Then take the top k. Put the tie rule into the sort key: minus the count first, then the name.",
    "checks": [
      {"label": "Counts with a dictionary", "re": "Counter|defaultdict|\\.get\\("},
      {"label": "Counts both ends of each trip", "re": "for \\(?\\w+, ?\\w+\\)? in"},
      {"label": "Takes the top k", "re": "nsmallest|nlargest|heapq|sorted\\(|\\.sort\\("},
      {"label": "Breaks ties by name", "re": "\\(-\\w+"}
    ],
    "model": "import heapq\nfrom collections import Counter\n\ndef busiest(trips, k):\n    counts = Counter()\n    for start, end in trips:\n        counts[start] += 1\n        counts[end] += 1\n    return heapq.nsmallest(k, counts.items(), key=lambda item: (-item[1], item[0]))",
    "result": "busiest(trips, 2)   ->  [('Park', 4), ('Mall', 2)]\nbusiest(trips, 10)  ->  [('Park', 4), ('Mall', 2), ('Pier', 2), ('Zoo', 2)]\nbusiest([], 3)      ->  []",
    "e": "The pattern is to count, then take the top k. Counting is one pass over five million trips, and that is most of the work. Sorting 900 stations after that costs almost nothing, and a heap of size k pays off only when there are many keys and a small k. Say that trade-off instead of reaching for the heap by habit. `nsmallest` with minus the count gives the largest counts, with the names in order on a tie.",
    "rubric": [
      "Did you say which step costs the most with five million trips?",
      "Did you check the tie rule with an example?"
    ],
    "src": "https://docs.python.org/3/library/heapq.html",
    "from": ["se-fde:sef-s16"]
  },
  {
    "id": "sef-s17",
    "type": "script",
    "roles": ["solutions", "data-ai"],
    "imp": {"solutions": "less", "data-ai": "more"},
    "topics": ["livecoding"],
    "asks": "coding#dp",
    "area": "Python",
    "level": "Medium",
    "title": "Fill the van",
    "scenario": "A delivery van can carry at most `limit` kilograms. Each parcel has a weight in whole kilograms and a value in dollars, and a parcel goes whole or not at all. Write `fill(parcels, limit)`, which returns the highest total value that fits. `parcels` is a list of `(weight, value)`.",
    "exhibit": "fill([(3, 40), (4, 50), (2, 30)], 6)  ->  80\nfill([(5, 10)], 4)                    ->  0\nfill([], 10)                          ->  0",
    "hint": "Taking the parcel with the best value for each kilogram first fails here. Keep a list `best`, where `best[w]` is the most value that fits in w kilograms, and go through the parcels one at a time.",
    "checks": [
      {"label": "Keeps the best value for each weight", "re": "\\[0\\] ?\\* ?\\(?\\w+ ?\\+ ?1"},
      {"label": "Goes from the highest weight down", "re": ", ?-1\\)|reversed\\("},
      {"label": "Takes the better of with and without the parcel", "re": "max\\("}
    ],
    "model": "def fill(parcels, limit):\n    best = [0] * (limit + 1)\n    for weight, value in parcels:\n        for room in range(limit, weight - 1, -1):\n            best[room] = max(best[room], best[room - weight] + value)\n    return best[limit]",
    "result": "fill([(3, 40), (4, 50), (2, 30)], 6)  ->  80\nfill([(5, 10)], 4)                    ->  0\nfill([], 10)                          ->  0",
    "e": "The pattern is dynamic programming: save the answer to a smaller question, here the best value for each weight, and build on it. The greedy try takes the 2 kilogram parcel first, because it has the best value for each kilogram, then the 3 kilogram one, and ends at 70. The answer is 80, with 4 and 2. Going from the highest weight down matters: going up would let one parcel be taken twice. Cost: the number of parcels times the limit.",
    "rubric": [
      "Did you show why the greedy try fails, with numbers?",
      "Did you say why the inner loop goes down?"
    ],
    "basis": "original",
    "from": ["se-fde:sef-s17"]
  },
  {
    "id": "sef-s18",
    "type": "script",
    "roles": ["solutions", "data-ai"],
    "imp": {"solutions": "less", "data-ai": "more"},
    "topics": ["livecoding"],
    "asks": "coding#twoptr",
    "area": "Python",
    "level": "Easy",
    "title": "Two parcels to a crate",
    "scenario": "Parcels go into crates that hold at most `limit` kilograms. A crate holds one or two parcels, and no parcel is heavier than the limit. Write `crates(weights, limit)`, which returns the fewest crates needed.",
    "exhibit": "crates([3, 5, 3, 4], 8)  ->  2\ncrates([5, 5, 5], 8)     ->  3\ncrates([2], 3)           ->  1\ncrates([], 5)            ->  0",
    "hint": "Sort the weights. Put the heaviest parcel in a crate, and add the lightest one if it fits. Move in from both ends.",
    "checks": [
      {"label": "Sorts first", "re": "sorted\\(|\\.sort\\("},
      {"label": "Moves in from both ends", "re": "left|right|\\blo\\b|\\bhi\\b"},
      {"label": "Counts one crate for each heaviest parcel", "re": "\\+= ?1"}
    ],
    "model": "def crates(weights, limit):\n    w = sorted(weights)\n    left, right = 0, len(w) - 1\n    count = 0\n    while left <= right:\n        if left < right and w[left] + w[right] <= limit:\n            left += 1\n        right -= 1\n        count += 1\n    return count",
    "result": "crates([3, 5, 3, 4], 8)  ->  2\ncrates([5, 5, 5], 8)     ->  3\ncrates([2], 3)           ->  1\ncrates([], 5)            ->  0",
    "e": "The pattern is two pointers on a sorted list. The heaviest parcel needs a crate anyway, and the lightest parcel is its best partner: if even the lightest one does not fit with it, nothing does. Cost: n log n for the sort, then one pass. Test the case where one parcel is left in the middle, where left equals right, so that it is not put in a crate twice.",
    "rubric": [
      "Did you say why pairing the heaviest with the lightest is safe?",
      "Did you test an odd number of parcels?"
    ],
    "basis": "original",
    "from": ["se-fde:sef-s18"]
  },
  {
    "id": "sef-s19",
    "type": "script",
    "roles": ["solutions", "data-ai"],
    "imp": {"solutions": "less", "data-ai": "more"},
    "topics": ["livecoding"],
    "asks": "coding#hashmap",
    "area": "Python",
    "level": "Easy",
    "title": "Group the codes that use the same letters",
    "scenario": "A warehouse finds that some product codes were typed with their letters in the wrong order, such as RTX and XRT. Write `groups(codes)`, which puts the codes that use exactly the same letters together. Keep the codes in the order in which they first appear, and keep repeats.",
    "exhibit": "groups([\"RTX\", \"XRT\", \"MPA\", \"TRX\", \"PAM\", \"Q\"])  ->  [[\"RTX\", \"XRT\", \"TRX\"], [\"MPA\", \"PAM\"], [\"Q\"]]\ngroups([\"AB\", \"BA\", \"AB\"])                        ->  [[\"AB\", \"BA\", \"AB\"]]\ngroups([])                                        ->  []",
    "hint": "Give each code a key that all codes with the same letters share. Its letters in sorted order are one such key.",
    "checks": [
      {"label": "Builds a key from the letters", "re": "sorted\\(|Counter|count"},
      {"label": "Groups in a dictionary", "re": "setdefault|defaultdict|\\{\\}"},
      {"label": "Returns the groups", "re": "values\\(\\)"}
    ],
    "model": "def groups(codes):\n    by_key = {}\n    for code in codes:\n        key = \"\".join(sorted(code))\n        by_key.setdefault(key, []).append(code)\n    return list(by_key.values())",
    "result": "groups([\"RTX\", \"XRT\", \"MPA\", \"TRX\", \"PAM\", \"Q\"])  ->  [['RTX', 'XRT', 'TRX'], ['MPA', 'PAM'], ['Q']]\ngroups([\"AB\", \"BA\", \"AB\"])                        ->  [['AB', 'BA', 'AB']]\ngroups([])                                        ->  []",
    "e": "The pattern is one clean key for each group, as in One person, written in three ways. Sorting each code costs k log k for k letters. Counting the letters costs k, which matters only for long codes, and the counts must be a tuple to be a key. The order comes for free, because a Python dictionary keeps the order in which its keys were added. Expect \"Are there other ways?\" before you finish, and have the slow one ready too: comparing every pair costs n times n.",
    "rubric": [
      "Did you name two keys and say what each costs?",
      "Did you say why the groups come out in the order of first appearance?"
    ],
    "basis": "original",
    "from": ["se-fde:sef-s19"]
  },
  {
    "id": "sef-s20",
    "type": "script",
    "roles": ["solutions"],
    "imp": {"solutions": "more"},
    "topics": ["livecoding"],
    "area": "Python",
    "level": "Medium",
    "title": "Fix it, then add a feature",
    "scenario": "A colleague wrote `slowest(deliveries)` for a delivery firm. It should return the driver with the highest average minutes for each delivery, and on a tie the name that comes first in the alphabet. `deliveries` is a list of `(driver, minutes)`. It gives wrong answers. Find the faults, show a case that fails for each one, and fix them. Then add the feature that the firm asked for: `average_minutes(deliveries)`, which returns each driver's average, and make `slowest` use it.",
    "exhibit": "def slowest(deliveries):\n    totals = {}\n    for driver, minutes in deliveries:\n        totals[driver] = totals.get(driver, 0) + minutes\n    return max(totals, key=totals.get)\n\ndata = [(\"Ana\", 30), (\"Ben\", 20), (\"Ana\", 50), (\"Ben\", 40), (\"Cy\", 35)]\nslowest(data)                                    ->  \"Ana\", right, but by luck\nslowest([(\"Ben\", 30), (\"Ben\", 30), (\"Al\", 50)])  ->  \"Ben\", should be \"Al\"\nslowest([(\"Bo\", 30), (\"Al\", 30)])                ->  \"Bo\", should be \"Al\"\nslowest([])                                      ->  ValueError, should be None",
    "hint": "Run it on small cases before you read it closely. One driver with many short trips shows the first fault at once.",
    "checks": [
      {"label": "Divides by the number of deliveries", "re": "/ ?\\w*count|/ ?len\\("},
      {"label": "Breaks ties by name", "re": "\\(-\\w+"},
      {"label": "Returns None when there are no deliveries", "re": "return None"},
      {"label": "Adds average_minutes, and slowest uses it", "re": "= ?average_minutes\\("}
    ],
    "model": "def average_minutes(deliveries):\n    totals = {}\n    counts = {}\n    for driver, minutes in deliveries:\n        totals[driver] = totals.get(driver, 0) + minutes\n        counts[driver] = counts.get(driver, 0) + 1\n    return {d: totals[d] / counts[d] for d in totals}\n\ndef slowest(deliveries):\n    averages = average_minutes(deliveries)\n    if not averages:\n        return None\n    return min(averages, key=lambda d: (-averages[d], d))",
    "result": "average_minutes(data)                            ->  {'Ana': 40.0, 'Ben': 30.0, 'Cy': 35.0}\nslowest(data)                                    ->  'Ana'\nslowest([(\"Ben\", 30), (\"Ben\", 30), (\"Al\", 50)])  ->  'Al'\nslowest([(\"Bo\", 30), (\"Al\", 30)])                ->  'Al'\nslowest([])                                      ->  None",
    "e": "There are three faults: it adds the minutes instead of averaging them, it gives a tie to whoever came first in the list, and it fails on an empty list. Say each one in a sentence, with the case that shows it, before you change anything. Then keep those cases as tests and run them again after the feature, so that the feature does not undo a fix. That order is what a review round listens for.",
    "rubric": [
      "Did you show a failing case for each fault before fixing it?",
      "Did you run the same cases again after adding the feature?"
    ],
    "basis": "original",
    "from": ["se-fde:sef-s20"]
  },
  {
    "id": "sef-b05",
    "type": "debug",
    "roles": ["solutions"],
    "imp": {"solutions": "more"},
    "topics": ["livecoding"],
    "title": "The route finder that takes the long way",
    "area": "Reading code",
    "scenario": "A colleague's function returns the number of steps from `start` to `goal` on a grid, where \"#\" is a wall. On an open grid of 3 rows and 4 columns, it says that the square right below the start is 7 steps away. It should be 1. Read the code and find the cause.",
    "exhibit": "def steps(grid, start, goal):\n    todo = [(start, 0)]\n    seen = set()\n    while todo:\n        (r, c), n = todo.pop()\n        if (r, c) == goal:\n            return n\n        seen.add((r, c))\n        for dr, dc in [(1, 0), (-1, 0), (0, 1), (0, -1)]:\n            nr, nc = r + dr, c + dc\n            if 0 <= nr < len(grid) and 0 <= nc < len(grid[0]) and grid[nr][nc] != \"#\" and (nr, nc) not in seen:\n                todo.append(((nr, nc), n + 1))\n    return -1\n\nsteps([\"....\", \"....\", \"....\"], (0, 0), (1, 0))  ->  7, and it should be 1",
    "options": [
      {"t": "The bounds check is wrong: `len(grid[0])` should be `len(grid)`.", "why": "Wrong. Rows are checked against the number of rows, and columns against the length of a row, which is right. A wrong bound would skip squares or crash at the edge of the grid. It cannot explain why a square next to the start comes out 7 steps away."},
      {"t": "`todo.pop()` takes the newest square, so the search goes deep first and returns the first path that it finds, not the shortest. Use a queue, `collections.deque` with `popleft()`, and mark a square as seen when you add it.", "why": "Right. Taking the oldest square first visits the squares in order of their distance, so the first time the goal comes out, its count is the lowest. Marking a square when it is added also stops it from going into the list many times."},
      {"t": "The moves are in the wrong order. Put `(1, 0)` last, so that the search tries going down first.", "why": "Wrong. It happens to fix this one example, because pop() takes the last move added. The square to the right of the start then comes out 9 steps away. The order of the moves should never decide the answer."},
      {"t": "`seen` is a set, so the order of the squares is lost. Use a list.", "why": "Wrong. `seen` only answers \"was I here before?\", and a set does that fastest. The order that matters is the order of `todo`."}
    ],
    "a": 1,
    "src": "https://docs.python.org/3/library/collections.html#collections.deque",
    "from": ["se-fde:sef-b05"]
  },
  {
    "id": "sef-b06",
    "type": "write",
    "roles": ["solutions"],
    "imp": {"solutions": "more"},
    "topics": ["livecoding"],
    "title": "Review a pull request without AI",
    "scenario": "You review a pull request for a small service, and no AI tools are allowed. The new function should fetch the price of each item from another service. Write your comments for the author: each fault, why it matters, and a fix. Aim for 100 to 220 words.",
    "exhibit": "import asyncio\nimport time\nimport httpx\n\nasync def fetch_prices(ids):\n    prices = {}\n    for id in ids:\n        client = httpx.AsyncClient()\n        r = client.get(f\"https://prices.example.com/items/{id}\")\n        prices[id] = r.json()[\"price\"]\n        time.sleep(0.5)\n    return prices",
    "checks": [
      {"label": "Names the missing await", "re": "await"},
      {"label": "Names the sleep that blocks", "re": "time\\.sleep|block"},
      {"label": "Asks for one client that gets closed", "re": "(one|single|shared|same) client|async with|aclose|clos(e|ed|ing)"},
      {"label": "Suggests running the calls together", "re": "gather|concurr|at the same time|together|in parallel|semaphore|TaskGroup"},
      {"label": "Asks for error handling", "re": "raise_for_status|status|error|KeyError|timeout|retry"},
      {"label": "Asks for a test", "re": "test"},
      {"label": "Length between 80 and 240 words", "len": [80, 240]}
    ],
    "rubric": [
      "Is each comment one fault, what it does, and a fix?",
      "Does the fault that breaks it come first, and the naming point last?",
      "Would the author know what to change without asking you?"
    ],
    "model": "1. `client.get(...)` is not awaited, so `r` is a coroutine and `r.json()` fails on the first item. Write `r = await client.get(...)`.\n\n2. There is a new `AsyncClient` for every id, and none is closed. That opens new connections each time and leaves them open. Create one client with `async with httpx.AsyncClient() as client:` around the loop.\n\n3. `time.sleep(0.5)` blocks the event loop, so nothing else in the service runs for that half second. If the pause is for the price service's rate limit, use `await asyncio.sleep(0.5)`.\n\n4. The calls run one after another, so 200 ids take over 100 seconds. Run them together with `asyncio.gather`, with an `asyncio.Semaphore` to stay under the provider's limit.\n\n5. There is no error handling. Call `r.raise_for_status()`, and decide what a missing price means: skip the item and log it, or fail the whole request.\n\nSmall: `id` hides a built-in name, so `item_id` is clearer.\n\nCould you add a test with a fake client, for a 500 error and for a missing price?",
    "src": "https://www.python-httpx.org/async/",
    "from": ["se-fde:sef-b06"]
  },
  {
    "id": "sef-l01",
    "type": "write",
    "roles": ["solutions"],
    "imp": {"solutions": "more"},
    "topics": ["seloop"],
    "title": "A query language you have never seen",
    "scenario": "A learning round gives you a page about a tool that you have never used, and then asks questions about it. Here the tool is Tally, a small query language, made up for this exercise. Read the page and the table once, for five minutes. Then answer on paper, without running anything:\n\n1. What does this return? FROM orders, then KEEP total > 50, then COUNT BY city.\n2. Write a Tally query for the total of the orders over 30 in each city, and give its result.\n3. Why does FROM orders, then COUNT BY city, then KEEP total > 50 not work?\n4. A new rule: KEEP may now come after COUNT BY, and then it tests the new column, as in KEEP n >= 2. Write a query for the cities with two or more orders over 50.\n\nSay what you assume wherever the page does not say.",
    "exhibit": "TALLY reads one table at a time. Each line works on the rows that the line above it left.\n\n  FROM orders          start with the table orders\n  KEEP city = \"Leeds\"  keep only the rows where the test is true\n  KEEP total > 50      several KEEP lines must all be true\n  COUNT BY city        one row for each city, with a column n\n  SUM total BY city    one row for each city, with a column sum_total\n  TOP 3 BY n           the 3 rows with the highest n\n\nThe table orders:\n  id  city   total\n  1   Leeds  80\n  2   York   20\n  3   Leeds  40\n  4   Hull   95\n  5   York   60\n  6   Leeds  70",
    "checks": [
      {"label": "Question 1: Leeds 2, Hull 1, York 1", "re": "Leeds[^\\n]{0,20}\\b2\\b"},
      {"label": "Question 2: keeps the orders over 30 before the sum", "re": "KEEP total > ?30[\\s\\S]{0,40}SUM total BY city"},
      {"label": "Question 2: Leeds comes to 190", "re": "190"},
      {"label": "Question 3: the column total is gone after COUNT BY", "re": "(no|not|gone|only)[^.\\n]{0,60}(total|column)|(total|column)[^.\\n]{0,60}(gone|left|no longer|not there|missing)"},
      {"label": "Question 4: KEEP n >= 2 comes after COUNT BY", "re": "COUNT BY city[\\s\\S]{0,20}KEEP n ?>= ?2"},
      {"label": "Says what you assume", "re": "assum|I take it|I read it"}
    ],
    "rubric": [
      "Did you work each answer out from the page, row by row, instead of guessing from SQL?",
      "Did you say where the page was silent, and what you assumed there?",
      "When the new rule came, did you check whether it changed any earlier answer?"
    ],
    "model": "1. Leeds 2, Hull 1, York 1. The KEEP line leaves orders 1, 4, 5 and 6, and COUNT BY counts them for each city.\n\n2. FROM orders\n   KEEP total > 30\n   SUM total BY city\nLeeds 190, Hull 95, York 60. KEEP comes first, so the sum only sees the orders over 30.\n\n3. After COUNT BY city, each row has only city and n. The column total is gone, so the test has nothing to read. I assume that Tally gives an error rather than an empty result, and I would ask which one it is.\n\n4. FROM orders\n   KEEP total > 50\n   COUNT BY city\n   KEEP n >= 2\nOnly Leeds, with n 2. The first KEEP tests orders and the second tests cities, so the order of the lines is the whole point. The new rule does not change my first three answers.",
    "basis": "original",
    "from": ["se-fde:sef-l01"]
  },
  {
    "id": "sef-d07",
    "type": "design",
    "roles": ["solutions"],
    "topics": ["decomp"],
    "imp": {"solutions": "more"},
    "title": "Shift swaps for nurses",
    "area": "Vague problem",
    "scenario": "A hospital with 12 wards says: \"Nurses swap shifts by text message and on a board in the break room. Swaps get lost, and some wards end up short of staff. Build us something.\"\n\nTake 45 minutes. Talk out loud, and write down a problem sentence, one person, one number, today's steps, a first version for two weeks, the biggest risk, and how you close.\n\nYou can't ask a real customer here. Write down your first six questions. Then choose an answer yourself for each one, and go on with it.",
    "minutes": 45,
    "checks": [
      "Says the problem back, and asks what \"short\" means: how often, and on which shifts.",
      "Chooses one person, such as the ward manager who signs off the rota, or a nurse who needs a swap.",
      "Chooses a number, such as the shifts each month that start short because of a swap, or the share of swap requests that find no match.",
      "Draws today's steps from a request to the rota, and marks where swaps get lost.",
      "Names the rules that a swap must meet, such as the same skill, rest between shifts and limits on hours, and asks who checks them today.",
      "The first version is small: a list of requests, a match on skill and day, and the manager's yes before the rota changes.",
      "Names a first check in the data, such as which wards have the most requests without a match.",
      "Says the biggest risk, and how to test it first.",
      "Closes with person, first version, biggest risk and next step."
    ],
    "model": "SAY IT BACK\n\"Nurses agree swaps on their own, the rota doesn't hear about all of them, and a ward finds out at the start of a shift that it is short. How often does that happen, and on which shifts?\" (I assume: about 30 shifts a month, across the 12 wards, most of them nights and weekends.)\n\nMY SIX QUESTIONS\n1. Who must approve a swap today? (The ward manager, by signing the board.)\n2. Where is the rota kept? (In a scheduling system that nurses can read and only managers can change.)\n3. What makes a swap allowed? (The same skill level, enough rest between shifts, and a limit on hours in a week.)\n4. Which wards are short most often? (Intensive care and the emergency ward.)\n5. Do nurses swap across wards? (No, only within a ward.)\n6. Can we use their phones? (Yes, through the hospital's app.)\n\nONE PERSON\nThe ward manager, who finds the gaps too late.\n\nONE NUMBER\nShifts each month that start short because of a swap that was not on the rota. Today about 30.\n\nTODAY'S STEPS\nA nurse asks in a group chat. A colleague says yes. One of them writes it on the board, or forgets. The manager signs it, or never sees it. The rota stays as it was. Swaps get lost between the chat and the board.\n\nFIRST VERSION, TWO WEEKS, TWO WARDS\nA form in the app: the day I give, and the day I want. It shows the requests that match: the same ward, the same skill, and the days crossed. The manager sees each match and says yes, and only then does the rota change. Two tables are enough: nurses (id, ward, skill) and requests (who gives which day, which day they want, when it was made and when it was matched).\n\nFIRST CHECK\nWhich wards have the most requests that never find a match? If it is intensive care, the fix there is more staff, not a better app.\n\nBIGGEST RISK\nThe rest and hours rules. The first version does not check them, so the manager's yes stays, and we count how often the manager says no, and why.\n\nCLOSE\n\"For ward managers: swap requests that a manager approves before the rota changes, in two wards for two weeks. The biggest risk is the rest rules, so a person checks every swap for now. Next step: last month's short shifts, to see how many came from swaps.\"",
    "src": "https://www.palantir.com/careers/getting-hired/navigating-open-ended-questions/",
    "from": ["se-fde:sef-d07"]
  },
  {
    "id": "sef-d08",
    "type": "design",
    "roles": ["solutions"],
    "topics": ["decomp"],
    "imp": {"solutions": "more"},
    "title": "Does the reorder button work?",
    "area": "Vague problem",
    "scenario": "A grocery delivery app added a button, \"Order your last basket again\", three weeks ago, for all users at once. The product lead asks: \"Did it work?\"\n\nTake 45 minutes. Talk out loud, and write down what \"work\" should mean, one number to judge it by, one number that must not get worse, how you would tell the button's effect from everything else, and how you close.\n\nWrite down your first six questions. Then choose an answer yourself for each one, and go on with it.",
    "minutes": 45,
    "checks": [
      "Asks what the button was for: more orders, faster orders, or bigger baskets.",
      "Chooses one main number, such as orders for each active user per week, and fixes it before looking at the data.",
      "Chooses a guardrail, a number that must not get worse, such as the value of a basket or how often people try new products.",
      "Sees the problem: it went to everyone at once, so there is no group without it to compare with.",
      "Says why comparing users who press it with users who don't is unfair: the people who press it were the loyal ones already.",
      "Proposes a holdout: the button is turned off for a small random share of users for a few weeks, and the two groups are compared.",
      "Names what else changed in those weeks, such as a holiday or a discount campaign.",
      "Closes with what to measure, how, for how long, and what result would make you remove it."
    ],
    "model": "WHAT \"WORK\" MEANS\n\"Was the button meant to bring more orders, or the same orders faster?\" (I assume: more orders from people who already shop every week.)\n\nMY SIX QUESTIONS\n1. How many people use the app each week? (200,000.)\n2. How many pressed the button? (30,000 so far.)\n3. What else changed in the three weeks? (A discount campaign in week two.)\n4. Can we turn the button on and off for some users? (Yes, there is a switch for each feature.)\n5. What would make us take it away? (If people buy less, or stop trying new products.)\n6. Who decides? (The product lead, at the end of the month.)\n\nONE MAIN NUMBER\nOrders for each active user per week. I write it down before I look, so that I can't pick the number that looks best afterwards.\n\nONE GUARDRAIL\nThe value of a basket, and the share of baskets with a product that the person never bought before. A reorder button could make baskets smaller and the same every week.\n\nWHY THE FIRST LOOK MISLEADS\nEveryone got it at once, so there is no group without it. Before and after mixes the button with the discount campaign. Comparing the people who pressed it with those who didn't is worse: the people who press it were the loyal ones already.\n\nTHE TEST\nA holdout: the button is off for a random 5% of users for four weeks. Everything else is the same for both groups, so the difference in orders comes from the button. Whether 10,000 people are enough to see a change of a few percent depends on how much orders vary from week to week, so I would work that out with the team's numbers before we start.\n\nCLOSE\n\"We judge it on orders for each active user per week, and we watch the value of a basket. A random 5% go without it for four weeks. If orders don't rise, or baskets shrink, we take it away. Next step: turn on the holdout this week.\"",
    "src": "https://www.palantir.com/careers/getting-hired/navigating-open-ended-questions/",
    "from": ["se-fde:sef-d08"]
  },
  {
    "id": "sef-d09",
    "type": "design",
    "roles": ["solutions"],
    "topics": ["decomp"],
    "imp": {"solutions": "more"},
    "title": "A research station in Antarctica",
    "area": "Vague problem",
    "scenario": "A research station in Antarctica gets its supplies by ship twice a year. Last winter it ran out of fuel filters and of one heart medicine, and a plane had to fly them in at great cost. The director says: \"Make sure this never happens again.\"\n\nTake 45 minutes. Talk out loud, and write down a problem sentence, one person, one number, today's steps, a first version for two weeks, the biggest risk, and how you close.\n\nYou can't ask a real customer here. Write down your first six questions. Then choose an answer yourself for each one, and go on with it.",
    "minutes": 45,
    "checks": [
      "Says the problem back, and asks what ran out, how often, and what an emergency flight costs.",
      "Chooses one person, such as the logistics officer who writes the order for the ship.",
      "Chooses a number, such as the critical items that run out before the next ship each season.",
      "Asks for the data that exists: past use of each item, the stock now, and the dates of the ships.",
      "Sees that use depends on the number of people, which changes between summer and winter, and plans with use for each person each day.",
      "Gives critical items, such as medicine and parts that keep the station running, a larger safety margin than the rest.",
      "The first version is small: one list of items, with the days left before each runs out, against the days until the ship after next, because the order on the next ship must last until then.",
      "Says what is left out, such as parts that were never used before, and how a person covers them.",
      "Closes with person, first version, biggest risk and next step."
    ],
    "model": "SAY IT BACK\n\"Something important runs out between two ships, and the only fix is a plane. How often has that happened?\" (I assume: three times in five years, at about 400,000 dollars a flight.)\n\nMY SIX QUESTIONS\n1. Who writes the order for the ship? (The logistics officer, from last year's order and memory.)\n2. Is the use of each item recorded? (Yes, in a store log, for the last four seasons.)\n3. How many people are there? (80 in summer, 25 in winter.)\n4. How long after the order does the ship come? (Four months.)\n5. Which items are critical? (Medicine, fuel filters, and parts for the generators and the water plant: about 200 of 3,000 items.)\n6. Is there room to store more? (Some, but fuel and food take most of it.)\n\nONE PERSON\nThe logistics officer.\n\nONE NUMBER\nCritical items that run out before the next ship, each season. Today about one every two seasons.\n\nTODAY'S STEPS\nCount the store, copy last year's order, change what memory says, and send it. Nothing links the count to the dates of the next two ships.\n\nFIRST VERSION, TWO WEEKS\nOne list of the 200 critical items. For each one: the stock now, the use for each person each day from the log, the people expected until the ship after next, and the days left. The order goes on the next ship and must last until the one after, so the list flags every item that would run out before then, plus a margin of 50%. Use goes up in summer, so the list counts people, not months.\n\nBIGGEST RISK\nAn item that was never used before, such as a part for a pump that never broke. The log can't see it. So the officer and the engineers go through the parts whose failure would stop the station, once, and add one spare of each.\n\nCLOSE\n\"For the logistics officer: a list of the 200 critical items that flags what would run out before the ship after next. The biggest risk is what was never used, so the engineers add spares by hand. Next step: the store log of the last four seasons.\"",
    "src": "https://www.palantir.com/careers/getting-hired/navigating-open-ended-questions/",
    "from": ["se-fde:sef-d09"]
  },
  {
    "id": "sef-d10",
    "type": "design",
    "roles": ["solutions"],
    "topics": ["decomp"],
    "imp": {"solutions": "more"},
    "title": "Meal kits in a new country",
    "area": "Vague problem",
    "scenario": "A company that sells meal kits in the United States wants to start in Germany next year. The head of strategy asks: \"Where do we start, and how do we know that it works?\"\n\nTake 45 minutes. Talk out loud, and write down a problem sentence, one person, one number, where to start and why, a first version, the biggest risk, and how you close.\n\nYou can't ask a real customer here. Write down your first six questions. Then choose an answer yourself for each one, and go on with it.",
    "minutes": 45,
    "checks": [
      "Says the problem back, and asks what \"works\" means: orders, customers who stay, or profit on each box.",
      "Chooses one person, such as the launch manager for Germany.",
      "Chooses a number that can move early, such as the share of new customers who order again within four weeks.",
      "Asks what can be reused from the United States, and what must be new: suppliers, delivery partners, food labels and ways to pay.",
      "Chooses where to start with reasons from data, such as how many households look like the best customers, and whether a delivery partner can keep the food cold.",
      "The first version is a small test, such as one city for eight weeks, before a national launch.",
      "Says which rules an expert must check, such as food labels and allergens, instead of guessing them.",
      "Names the biggest risk, such as the cost of cold delivery for each box, and how to measure it first.",
      "Closes with person, first step, biggest risk and next step."
    ],
    "model": "SAY IT BACK\n\"You want to know where in Germany to start, and which result in the first months tells you to go on.\" (I assume: \"works\" means that customers stay, because the first box is often sold at a discount.)\n\nMY SIX QUESTIONS\n1. Who are the best customers in the United States? (Couples and families in cities, with good incomes.)\n2. What shows that a customer will stay? (A second order within four weeks.)\n3. What does each box cost to deliver? (At home, about a fifth of the price. In Germany, unknown.)\n4. Do we have suppliers or delivery partners in Germany? (No.)\n5. How do German customers like to pay? (I don't know. I would ask a local partner.)\n6. How much can we spend before we decide? (Enough for one city for eight weeks.)\n\nONE PERSON\nThe launch manager for Germany.\n\nONE NUMBER\nThe share of new customers who order a second box within four weeks. The first order says little, because of the discount.\n\nWHERE TO START\nRank the large cities on three things, from public data and from partners: how many households look like our best customers, whether a delivery partner can keep the food cold there, and how many competitors there are. Pick the top one, not the biggest one.\n\nFIRST VERSION, EIGHT WEEKS\nOne city, 20 recipes, one delivery partner. First a waiting list on a web page, to see who signs up before we buy any food.\n\nRULES TO CHECK\nFood labels, allergens and claims about health. I would not guess them. An expert in German food law checks them before the first box.\n\nBIGGEST RISK\nThe cost of cold delivery for each box. If it is much higher than at home, the price does not work. Measure it in the first two weeks.\n\nCLOSE\n\"For the launch manager: one city for eight weeks, judged on second orders within four weeks. The biggest risk is the cost of delivery for each box, which we measure first. Next step: prices from two delivery partners in the top city.\"",
    "src": "https://www.palantir.com/careers/getting-hired/navigating-open-ended-questions/",
    "from": ["se-fde:sef-d10"]
  },
  {
    "id": "sef-d11",
    "type": "design",
    "roles": ["solutions"],
    "topics": ["decomp"],
    "imp": {"solutions": "more"},
    "title": "A year of parking data",
    "area": "Vague problem",
    "scenario": "A city gives you one year of data from its 4,000 parking meters: every payment, with the meter, the street, the start time, the minutes paid and the price. It asks: \"Find something useful in this, and show us something within a week.\"\n\nTake 45 minutes. Talk out loud, and write down who would use the result, what you check in the data first, what you could deliver in a week, what the data can't tell, and how you close.\n\nWrite down your first six questions. Then choose an answer yourself for each one, and go on with it.",
    "minutes": 45,
    "checks": [
      "Asks who would use the result and for which decision, before looking for patterns.",
      "Checks the data first: missing days, meters with no payments for weeks, and prices that changed during the year.",
      "Says what payments can't show: cars with permits, drivers who don't pay, and cars that stay longer than they paid for.",
      "Chooses something that can be used within a week, such as a list of meters that look broken, or the blocks that are full at the same hours every week.",
      "Gives each finding with a number and a street that the city knows.",
      "Says how to check the estimates, such as counts of parked cars on a few streets.",
      "Closes with person, the result for the week, what it can't tell, and next step."
    ],
    "model": "SAY IT BACK\n\"You have a year of payments and no question yet. Who would use what I find?\" (I assume: the parking office, which sets the prices and sends the repair crews.)\n\nMY SIX QUESTIONS\n1. What does the office want most: more income, fewer cars circling for a space, or fewer complaints? (Fewer complaints about broken meters, and fairer prices.)\n2. Do prices differ by street or by hour? (By zone, and the same all day.)\n3. Are there days without data? (I check that myself first.)\n4. Who parks without paying? (Permit holders and cars with a disability badge.)\n5. Is there any count of parked cars? (On 20 streets, from a survey last spring.)\n6. What would they do with a result in a week? (Send repair crews, and plan the next price review.)\n\nCHECK THE DATA FIRST\nPayments for each day of the year, to find gaps. Meters with no payments for 14 days in a row while the meters next to them are busy: these are likely broken, not empty. Prices that changed during the year, so that months are compared fairly.\n\nWHAT I CAN DELIVER IN A WEEK\n1. A list of the meters that look broken now, with their street, ranked by how busy their neighbors are. The office can send a crew on Monday.\n2. For each block, the hours when paid time is highest every week. That shows where a higher price at busy hours could free up spaces.\n\nWHAT THE DATA CAN'T TELL\nPayments are not cars. Permit holders don't pay, some drivers don't pay, and some stay longer than they paid for. So the busy hours are an estimate on the low side. The survey of 20 streets shows how far off it is.\n\nCLOSE\n\"For the parking office: a list of likely broken meters this week, and the busy hours of each block. Payments miss the cars that don't pay, so we compare with the 20 counted streets. Next step: which meters the crews really found broken, to check the list.\"",
    "src": "https://www.palantir.com/careers/getting-hired/navigating-open-ended-questions/",
    "from": ["se-fde:sef-d11"]
  },
  {
    "id": "sef-d12",
    "type": "design",
    "roles": ["solutions"],
    "topics": ["decomp"],
    "imp": {"solutions": "more"},
    "title": "Fake returns",
    "area": "Vague problem",
    "scenario": "An online clothing shop says that some customers send back old or fake items, or an empty box, and get a full refund. It gets 9,000 returns a day, and a team of four people can check about 300 of them by hand. \"Help us catch them.\"\n\nTake 45 minutes. Talk out loud, and write down a problem sentence, one person, one number, a first version for two weeks, how you protect honest customers, the biggest risk, and how you close.\n\nYou can't ask a real customer here. Write down your first six questions. Then choose an answer yourself for each one, and go on with it.",
    "minutes": 45,
    "checks": [
      "Says the problem back, and asks how much it costs, and how cases are found today.",
      "Chooses one person, such as a member of the team that checks returns.",
      "Chooses a number that fits 300 checks a day, such as the money recovered for each day of checks, next to the share of checked returns that turn out honest.",
      "Starts with simple signals that exist, such as how often a customer returns, the value of the item, a new account, and many accounts at one address.",
      "Ranks all 9,000 returns, so that the team checks the 300 most likely ones first.",
      "Protects honest customers: no refund is refused without a person, and long-standing customers get their refund first.",
      "Checks a small random sample too, because only checked returns teach you anything, and a score would only find what it already flags.",
      "Closes with person, first version, biggest risk and next step."
    ],
    "model": "SAY IT BACK\n\"Some refunds go to people who sent back nothing of value, and the team can look at only one return in 30. How much is it a month?\" (I assume: about 150,000 dollars.)\n\nMY SIX QUESTIONS\n1. How are cases found today? (A checker notices, or a warehouse worker opens a strange box.)\n2. How many confirmed cases are recorded? (About 600 in the last year, with their order numbers.)\n3. When is the refund paid? (When the parcel is scanned in, before anyone opens it.)\n4. What do the confirmed cases have in common? (Expensive items, new accounts, and many returns from one address.)\n5. What may a checker do? (Hold a refund and ask the customer.)\n6. What must not happen? (An honest regular customer treated as a cheat.)\n\nONE PERSON\nA checker on the returns team.\n\nONE NUMBER\nMoney recovered for each day of checks. Next to it, the share of checked returns that turn out honest, which must stay low.\n\nFIRST VERSION, TWO WEEKS\nA score for each return, from simple signals: how often this customer returns, the value of the item, the age of the account, and how many accounts share the address. Each morning the 9,000 returns are ranked, and the team checks the top 300. Each check ends with a label: honest or not.\n\nPROTECT HONEST CUSTOMERS\nNo refund is refused without a person. Customers with years of normal orders get their refund at once.\n\nBIGGEST RISK\nWe learn only from the returns that we check, and the score decides which ones we check. So it would keep finding the kinds of cases that it already knows. 20 of the 300 checks each day go to returns chosen at random, to find new kinds.\n\nCLOSE\n\"For the returns team: the 280 most likely returns each morning, ranked by a simple score, plus 20 at random, because we learn only from the returns that we check. We judge it on money recovered and on honest customers stopped. Next step: the 600 confirmed cases, to test the score on last year.\"",
    "src": "https://www.palantir.com/careers/getting-hired/navigating-open-ended-questions/",
    "from": ["se-fde:sef-d12"]
  },
  {
    "id": "sef-d13",
    "type": "design",
    "roles": ["solutions"],
    "topics": ["decomp"],
    "imp": {"solutions": "less"},
    "title": "When AI tools do what your product did",
    "area": "Vague problem",
    "scenario": "A company sells a library of 8,000 contract templates for small businesses, at 30 dollars a month. Its customers now ask a free AI chatbot to write a contract instead, and cancellations have doubled in a year. The founder says: \"AI tools now do what our product did. What do we do?\"\n\nTake 45 minutes. Talk out loud, and write down a problem sentence, one person, one number, what customers would still pay for, a test for the next few weeks, the biggest risk, and how you close.\n\nYou can't ask a real customer here. Write down your first six questions. Then choose an answer yourself for each one, and go on with it.",
    "minutes": 45,
    "checks": [
      "Says the problem back, and asks how many customers leave each month, and what the ones who stay have in common.",
      "Chooses one person, such as the owner of a small business who signs contracts every week, rather than \"the market\".",
      "Chooses a number that can move in weeks, such as the share of customers who cancel each month, and asks for its value today.",
      "Asks what customers do with the product, step by step, and finds what the customers who stay use besides the templates, such as a lawyer's check for their state, signing, or a reminder before a contract renews.",
      "Uses data that exists: the reasons people give when they cancel, and what the customers who stay use.",
      "Does not stop at \"add AI to the product\", and says what the company has that a chatbot lacks.",
      "The first step is a test with a few hundred customers chosen at random, not a new product.",
      "Names the risk of a wrong contract, and who would be blamed for it.",
      "Closes with person, test, biggest risk and next step."
    ],
    "model": "SAY IT BACK\n\"People paid you for a ready template. A chatbot now writes a draft for free, so they leave. You want to know what is still worth paying for. How many leave each month?\" (I assume: 5,000 customers, and 6% cancel each month, up from 3% a year ago.)\n\nMY SIX QUESTIONS\n1. Who stays? (Firms with staff, which sign a contract almost every week.)\n2. What do the customers who stay use besides the templates? (Electronic signing, and a list of their signed contracts, with a reminder before each one renews.)\n3. What reason do people give when they cancel? (Mostly \"I use a free AI tool now\".)\n4. Who checks the templates? (A lawyer, for each state, once a year.)\n5. Has a customer's contract ever gone wrong? (A few complaints, none in court.)\n6. What can we change in two weeks? (A page, an email, and one feature behind a switch.)\n\nONE PERSON\nThe owner of a small business with staff, who signs contracts every week and has no lawyer.\n\nONE NUMBER\nThe share of customers who cancel each month. Today 6%.\n\nWHAT THEY STILL PAY FOR\nA chatbot gives them a draft for free. The customers who stay use three things around the draft: templates that a lawyer checks for each state, signing, and a reminder 60 days before a contract renews. So the product is no longer the template. It is the check and the work around it.\n\nTEST, FOUR WEEKS\n200 customers whose plan renews next month, chosen at random, get an offer: bring any draft, even one from a chatbot. We compare it with our checked template for their state, mark the clauses that differ, and send it out for signing. 200 others, also chosen at random, don't get the offer. After four weeks we compare how many in each group cancel. At 6% a month, only about 12 in each group would cancel. That is too few to prove a small change, so this is a first signal. If it looks good, we repeat it with more customers.\n\nBIGGEST RISK\nA check that misses a bad clause. Then the company is blamed for a contract that it didn't write. So the first version marks clauses to look at and doesn't promise that a contract is safe, and a lawyer reviews a sample every week.\n\nCLOSE\n\"For owners who sign contracts every week: we stop selling templates and sell the check, the signing and the reminders, starting with a test on 200 customers. The biggest risk is a missed clause, so a lawyer checks a sample. Next step: the cancellation reasons of the last six months.\"",
    "src": "https://www.palantir.com/careers/getting-hired/navigating-open-ended-questions/",
    "from": ["se-fde:sef-d13"]
  },
  {
    "id": "sef-d14",
    "type": "design",
    "roles": ["solutions"],
    "topics": ["decomp"],
    "imp": {"solutions": "less"},
    "title": "A subway line too full to board",
    "area": "Vague problem",
    "scenario": "A city's subway says: \"On the Red Line, trains are so full between 7:30 and 9:00 that people at the busiest stations can't get on. Complaints have tripled in two years. Help us.\"\n\nTake 45 minutes. Talk out loud, and write down a problem sentence, one person, one number, what the data can and can't show, a first version for two weeks, the biggest risk, and how you close.\n\nYou can't ask a real customer here. Write down your first six questions. Then choose an answer yourself for each one, and go on with it.",
    "minutes": 45,
    "checks": [
      "Says the problem back, and asks at which stations and in which minutes people are left on the platform.",
      "Chooses one person, such as the planner who sets the timetable, or a rider at the worst station.",
      "Chooses a number, such as the riders left on the platform each morning, or the minutes from the gate to a place on a train.",
      "Asks which data exists, such as gate entries, how full each train is, and the timetable, and says that gate data shows where people get on, not where they get off.",
      "Finds where the crowding starts: a few stations and a short window, not the whole line.",
      "Weighs options of different cost: more trains if there are drivers, short trips on the busy part, or moving some riders to other times.",
      "The first version is small: a view of how full each train is at each station, and one change tested on part of the line.",
      "Says what else moves the numbers, such as weather, school holidays or events, and how the test allows for it.",
      "Closes with person, first version, biggest risk and next step."
    ],
    "model": "SAY IT BACK\n\"Trains reach some stations already full, so people wait for the next one, or the one after. Where does that happen, and for how long?\" (I assume: at 3 stations in the center, from 8:00 to 8:45.)\n\nMY SIX QUESTIONS\n1. What data do we have? (Gate entries for every minute, and the weight of each car, which gives an estimate of the riders on board.)\n2. Do we know where people get off? (No. Riders tap in, but not out.)\n3. How many trains run, and are there spares? (One every 4 minutes. Two spare trains, and a driver for one of them on most days.)\n4. Where can a train turn back? (At the fourth station, before the busy part, and at the first station after the center.)\n5. What did the city try before? (More trains on the whole line. They ran late, because trains could not turn fast enough at the far end.)\n6. Who decides on the timetable? (The planning team, every three months.)\n\nONE PERSON\nThe planner who sets the timetable for the Red Line.\n\nONE NUMBER\nRiders left on the platform at the 3 central stations between 8:00 and 8:45. Staff counted about 900 on a normal day last month.\n\nWHAT THE DATA CAN AND CAN'T SHOW\nThe car weights show how full each train is when it leaves each station. The gates show when and where people enter. Together they show where trains fill up: here, between the fourth and the eighth station, before the center. Where people get off is only an estimate, so I'd check it against a staff count on two mornings.\n\nOPTIONS\nMore trains, if there are drivers. Short trips that start at the fourth station and serve only the busy part. Or moving some riders: a lower fare before 7:45 at the stations where trains fill up.\n\nFIRST VERSION, TWO WEEKS\nA view for the planner: how full each train is at each station, in 15-minute steps, for the last three months. It shows where to act before anyone spends money.\n\nTEST, FOUR WEEKS\nOn alternate weekdays, the spare train makes one short trip: it starts at the fourth station at 8:15 and turns back at the first station after the center. The days without it are the comparison. Staff count the riders left behind every day.\n\nBIGGEST RISK\nDays are not alike: rain, a school holiday or a game moves riders too. Alternate days give both groups the same mix of weather and weeks.\n\nCLOSE\n\"For the Red Line planner: a view of where trains fill up, and a test of one short trip on alternate days. The biggest risk is days that are not alike, so we alternate them and count by hand. Next step: three months of car weights and gate entries.\"",
    "src": "https://www.palantir.com/careers/getting-hired/navigating-open-ended-questions/",
    "from": ["se-fde:sef-d14"]
  },
  {
    "id": "sef-s21",
    "type": "script",
    "roles": ["solutions", "data-ai"],
    "imp": {"solutions": "less", "data-ai": "less"},
    "topics": ["livecoding"],
    "asks": "coding#twoptr",
    "area": "Python",
    "level": "Hard",
    "title": "Rainwater in the dips of a field",
    "scenario": "An engineer measures the ground across a field along a straight line: one height for every meter, as a list of whole numbers. After heavy rain, water fills each dip up to the lower of the highest points on its two sides, and runs off at both ends of the line. Write `trapped(heights)`, which returns the total water: the depth of water over each meter, added up.\n\nSay a simple, slower way out loud first. Then write one in O(n) time and O(1) extra memory, in big O terms: it reads the list once and keeps only a few numbers, not a second list.",
    "exhibit": "trapped([3, 0, 2, 0, 4])     ->  7\ntrapped([4, 1, 1, 0, 2, 3])  ->  8\ntrapped([2, 1, 2])           ->  1\ntrapped([1, 2, 3])           ->  0\ntrapped([])                  ->  0",
    "hint": "The water over one meter is the lower of two heights, the highest point on its left and the highest on its right, minus its own height. The slow way looks up both for every meter. The fast way walks in from both ends, and always moves the lower end.",
    "checks": [
      {"label": "Moves in from both ends", "re": "left|right|\\blo\\b|\\bhi\\b"},
      {"label": "Keeps the highest point seen on each side", "re": "max\\("},
      {"label": "Moves the lower end", "re": "if [^\\n]*[<>]"},
      {"label": "Stops when the two ends meet", "re": "while [^\\n]*[<>]"},
      {"label": "Adds the water at each step", "re": "\\+="}
    ],
    "model": "# The slow way, to say first: for each meter, look up the highest point on each side.\ndef trapped_slow(heights):\n    water = 0\n    for i, h in enumerate(heights):\n        water += min(max(heights[:i + 1]), max(heights[i:])) - h\n    return water\n\ndef trapped(heights):\n    left, right = 0, len(heights) - 1\n    left_max = right_max = 0\n    water = 0\n    while left < right:\n        if heights[left] < heights[right]:\n            left_max = max(left_max, heights[left])\n            water += left_max - heights[left]\n            left += 1\n        else:\n            right_max = max(right_max, heights[right])\n            water += right_max - heights[right]\n            right -= 1\n    return water",
    "result": "trapped([3, 0, 2, 0, 4])     ->  7\ntrapped([4, 1, 1, 0, 2, 3])  ->  8\ntrapped([2, 1, 2])           ->  1\ntrapped([1, 2, 3])           ->  0\ntrapped([])                  ->  0\ntrapped_slow gives the same five answers.",
    "e": "The pattern is two pointers that walk in from both ends. The slow way looks up both highest points for every meter, which costs n times n steps for n meters. The fast way needs one pass and a few numbers. When the left end is the lower one, some point on the right is higher than everything seen on the left, so the highest point on the left sets the water level there. The same holds the other way round. Another way that is easy to defend: find the highest point, then walk toward it from each end, keeping the highest point so far. Expect \"Now the heights are a grid\": put all the border squares in a heap, always take the lowest wall next, and fill each new neighbor up to it. The heap works as in \"A robot on the warehouse floor\". **Why Less important.** It matters at employers that ask classic problems: Palantir, Scale AI and Decagon in the question bank of 2026-12-23, where a Palantir report asked for the water on a grid of heights.",
    "rubric": [
      "Did you say the slow way and its cost before you wrote the fast one?",
      "Can you say in one sentence why it is safe to move the lower end?",
      "Did you test a list that only rises, and an empty list?"
    ],
    "basis": "original",
    "from": ["se-fde:sef-s21"]
  },
  {
    "id": "sef-s22",
    "type": "script",
    "roles": ["solutions"],
    "imp": {"solutions": "less"},
    "topics": ["livecoding"],
    "area": "JavaScript",
    "level": "Medium",
    "title": "Orders on a page: loading, error, empty, then a filter",
    "scenario": "A shop's API returns its orders at `/api/orders`. Build a small page that shows them, in plain JavaScript with no framework.\n\nPart 1: while the call runs, the page says \"Loading orders...\". If the call fails, the page says so and shows a Try again button. If the list is empty, it says \"No orders yet.\" Otherwise it shows one row for each order. Keep the logic in two pure functions, which compute a result from their inputs only and touch neither the network nor the page: `next(state, event)`, which returns the new state, and `view(state)`, which returns what to show. Test both with node and its own `assert` module, without installing anything.\n\nPart 2: the shop asks for a box that filters the orders by customer name, whatever the upper and lower case. When nothing matches, the page says so.",
    "exhibit": "GET /api/orders  ->  200\n[{\"id\": \"A-1\", \"customer\": \"Reston Bakery\", \"total\": 42.5},\n {\"id\": \"A-2\", \"customer\": \"Vienna Cafe\", \"total\": 18}]\n\nThe page:\n<p id=\"message\"></p>\n<button id=\"retry\" hidden>Try again</button>\n<input id=\"filter\" placeholder=\"Customer\">\n<ul id=\"orders\"></ul>\n\nWhat view(state) gives:\nwhile loading            ->  Loading orders...\nafter a 500              ->  Could not load the orders (HTTP 500).  and Try again\nafter an empty list      ->  No orders yet.\nafter the two orders     ->  A-1  Reston Bakery  $42.50\n                             A-2  Vienna Cafe  $18.00\nPart 2, filter \" cafe \"  ->  A-2  Vienna Cafe  $18.00\nPart 2, filter \"zoo\"     ->  No orders match \"zoo\".",
    "hint": "Keep the state in one object, such as { status, orders, error, filter }, and make every change an event, such as { type: \"loaded\", orders }. `fetch` fails on a network error, not on an error status, so check `res.ok` yourself: a 500 is an answer.",
    "checks": [
      {"label": "Shows a loading state", "re": "loading"},
      {"label": "Shows an error with a way to try again", "re": "try again|retry"},
      {"label": "Shows an empty state", "re": "no orders"},
      {"label": "Checks res.ok, because fetch does not fail on a 404 or a 500", "re": "\\.ok\\b|\\.status\\b"},
      {"label": "Changes the state in one function of state and event", "re": "\\(\\s*state\\s*,\\s*\\w+\\s*\\)"},
      {"label": "Filters the rows by the text typed", "re": "\\.filter\\("},
      {"label": "Ignores upper and lower case", "re": "toLowerCase|toUpperCase|localeCompare"},
      {"label": "Tests with node's own assert", "re": "assert"},
      {"label": "Does not put data into the page as HTML", "not": "innerHTML|insertAdjacentHTML|document\\.write"}
    ],
    "model": "// The state of the page, and the one function that changes it. It uses no network and no page, so node can test it.\nconst start = { status: \"loading\", orders: [], error: \"\", filter: \"\" };\n\nfunction next(state, event) {\n  switch (event.type) {\n    case \"load\":   return { ...state, status: \"loading\", error: \"\" };\n    case \"loaded\": return { ...state, status: \"ready\", orders: event.orders };\n    case \"failed\": return { ...state, status: \"error\", error: event.message };\n    case \"filter\": return { ...state, filter: event.text };\n    default:       return state;\n  }\n}\n\n// What the page shows for a state: one message, the rows, and whether \"Try again\" is shown.\nfunction view(state) {\n  if (state.status === \"loading\") return { message: \"Loading orders...\", rows: [], retry: false };\n  if (state.status === \"error\") return { message: \"Could not load the orders (\" + state.error + \").\", rows: [], retry: true };\n  if (state.orders.length === 0) return { message: \"No orders yet.\", rows: [], retry: false };\n  const text = state.filter.trim().toLowerCase();\n  const rows = state.orders\n    .filter((o) => o.customer.toLowerCase().includes(text))\n    .map((o) => o.id + \"  \" + o.customer + \"  $\" + o.total.toFixed(2));\n  if (rows.length === 0) return { message: 'No orders match \"' + state.filter.trim() + '\".', rows: [], retry: false };\n  return { message: \"\", rows, retry: false };\n}\n\n// The browser part: the only code that touches the network or the page.\nasync function load(dispatch) {\n  dispatch({ type: \"load\" });\n  try {\n    const res = await fetch(\"/api/orders\");\n    if (!res.ok) throw new Error(\"HTTP \" + res.status);\n    dispatch({ type: \"loaded\", orders: await res.json() });\n  } catch (err) {\n    dispatch({ type: \"failed\", message: err.message });\n  }\n}\n\nfunction draw(v) {\n  document.querySelector(\"#message\").textContent = v.message;\n  document.querySelector(\"#retry\").hidden = !v.retry;\n  document.querySelector(\"#orders\").replaceChildren(...v.rows.map((row) => {\n    const li = document.createElement(\"li\");\n    li.textContent = row;\n    return li;\n  }));\n}\n\nif (typeof document !== \"undefined\") {\n  let state = start;\n  const dispatch = (event) => { state = next(state, event); draw(view(state)); };\n  document.querySelector(\"#retry\").addEventListener(\"click\", () => load(dispatch));\n  document.querySelector(\"#filter\").addEventListener(\"input\", (e) => dispatch({ type: \"filter\", text: e.target.value }));\n  load(dispatch);\n} else {\n  // The tests, with node's own assert module: node orders.js\n  const assert = require(\"node:assert\");\n  const orders = [{ id: \"A-1\", customer: \"Reston Bakery\", total: 42.5 }, { id: \"A-2\", customer: \"Vienna Cafe\", total: 18 }];\n  const after = (...events) => view(events.reduce(next, start));\n  assert.strictEqual(after().message, \"Loading orders...\");\n  assert.deepStrictEqual(after({ type: \"failed\", message: \"HTTP 500\" }), { message: \"Could not load the orders (HTTP 500).\", rows: [], retry: true });\n  assert.strictEqual(after({ type: \"loaded\", orders: [] }).message, \"No orders yet.\");\n  assert.deepStrictEqual(after({ type: \"loaded\", orders }).rows, [\"A-1  Reston Bakery  $42.50\", \"A-2  Vienna Cafe  $18.00\"]);\n  assert.deepStrictEqual(after({ type: \"loaded\", orders }, { type: \"filter\", text: \" cafe \" }).rows, [\"A-2  Vienna Cafe  $18.00\"]);\n  assert.strictEqual(after({ type: \"loaded\", orders }, { type: \"filter\", text: \"zoo\" }).message, 'No orders match \"zoo\".');\n  console.log(\"All 6 tests passed.\");\n}",
    "result": "$ node orders.js\nAll 6 tests passed.",
    "e": "The pattern is to keep every state in data. Loading, error and ready are values of one field, so the page never shows \"Loading\" and an error at once, and `view` is a plain function that node can test without a browser. `fetch` rejects on a network error, but a 404 or a 500 still arrives as a response, so check `res.ok`. Rows go in with `textContent`, so a customer's name always shows as text and can never run as code in the page. Part 2 adds one event and one filter step, and the Part 1 tests still pass. In React, `next` is the kind of function that `useReducer` takes. Expect \"What if an older answer arrives after a newer one?\": number each request, and ignore any answer that is not the latest. **Why Less important.** It is Less important in general, and More important when the posting names React or front-end work, as at Mistral, where applied AI engineers built a chat website in React, and at Stripe, where a forward deployed task showed data from an API in a page and grew in the onsite.",
    "rubric": [
      "Does the page show something different for loading, an error and an empty list, and never two of them at once?",
      "Do your tests run with plain node, with nothing installed?",
      "After Part 2, do the Part 1 tests still pass?"
    ],
    "src": "https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch",
    "from": ["se-fde:sef-s22"]
  },
  {
    "id": "sef-s23",
    "type": "script",
    "roles": ["solutions"],
    "imp": {"solutions": "less"},
    "topics": ["livecoding"],
    "area": "React",
    "level": "Medium",
    "title": "A chat page in React: send, wait, then stream the answer",
    "scenario": "A company that sells a language model has an API at `/api/chat`. You send it the conversation so far, and it answers with the next message. Build its chat page in React.\n\nPart 1: the page lists the conversation, with a box and a Send button. When the user sends, the question shows at once and the box clears. While the answer is on its way, the page says \"Thinking...\" and Send is disabled, so it cannot be clicked. If the call fails, the page says so and shows a Try again button, which sends the same question again. Send is also disabled while the box is empty.\n\nPart 2: the interviewer shows a colleague's version, in the exhibit, which loses the user's question when the answer arrives. Say why, then answer their next question: \"Is setState synchronous?\"\n\nPart 3: with `\"stream\": true` in the body, the API sends the answer as plain text, in pieces, while the model writes it. Show the answer as it grows.",
    "exhibit": "POST /api/chat\n{\"messages\": [{\"role\": \"user\", \"content\": \"What is a token?\"}]}\n->  200  {\"reply\": \"A token is a piece of a word.\"}\n\nPart 3, with \"stream\": true in the body:\n->  200, then the text in pieces:  \"A token \"  \"is a piece \"  \"of a word.\"\n\nThe colleague's version (Part 2):\nasync function send(e) {\n  e.preventDefault();\n  setMessages([...messages, { role: \"user\", content: draft }]);\n  const reply = await getReply([...messages, { role: \"user\", content: draft }]);\n  setMessages([...messages, { role: \"assistant\", content: reply }]);\n}\n\nWhat the page shows:\nafter sending        ->  You: What is a token?\n                         Thinking...\nafter the answer     ->  You: What is a token?\n                         Assistant: A token is a piece of a word.\nafter a 500          ->  Could not get an answer (HTTP 500).  and Try again\nPart 3, first piece  ->  Assistant: A token",
    "hint": "Keep the conversation in one list in state, and give each message an id for its `key`. To add to a list that may have changed since the click, pass a function: `setMessages((list) => [...list, message])`. `fetch` rejects on a network error, not on an error status, so check `res.ok`. For Part 3, `res.body.getReader()` hands you the answer piece by piece, and a `TextDecoder` turns each piece into text.",
    "checks": [
      {"label": "Keeps the conversation in state", "re": "useState|useReducer"},
      {"label": "Shows that the answer is on its way", "re": "thinking|loading|waiting"},
      {"label": "Checks res.ok, because fetch does not fail on a 500", "re": "\\.ok\\b|\\.status\\b"},
      {"label": "Shows an error with a way to try again", "re": "try again|retry"},
      {"label": "Disables Send while waiting or when the box is empty", "re": "disabled"},
      {"label": "Gives each row a key", "re": "key\\s*=\\s*\\{"},
      {"label": "Adds to the latest list with a function, as in setMessages((list) => ...)", "re": "set\\w+\\(\\s*\\(?\\s*\\w+\\s*\\)?\\s*=>"},
      {"label": "Says why the colleague's version loses the question", "re": "next render|old (value|list)|stale|snapshot|closure|queue"},
      {"label": "Reads the answer in pieces (Part 3)", "re": "getReader|for await|EventSource"},
      {"label": "Does not put the answer into the page as HTML", "not": "dangerouslySetInnerHTML|innerHTML|insertAdjacentHTML"}
    ],
    "model": "// Chat.jsx: a chat page in React. Part 3 changed only getReply, because the page already adds the answer piece by piece.\nimport { useState } from \"react\";\n\nlet nextId = 1; // each message gets its own id, so React can tell the rows apart\n\n// The only code that talks to the network. It hands each piece of the answer to onPiece.\nasync function getReply(history, onPiece) {\n  const res = await fetch(\"/api/chat\", {\n    method: \"POST\",\n    headers: { \"Content-Type\": \"application/json\" },\n    body: JSON.stringify({ messages: history.map(({ role, content }) => ({ role, content })), stream: true }),\n  });\n  if (!res.ok) throw new Error(\"HTTP \" + res.status); // fetch does not fail on a 500: it is an answer\n  // Part 1 had, in place of the rest: const data = await res.json(); onPiece(data.reply);\n  const reader = res.body.getReader();\n  const decoder = new TextDecoder();\n  for (;;) {\n    const { done, value } = await reader.read();\n    if (done) break;\n    onPiece(decoder.decode(value, { stream: true })); // stream: true keeps a letter cut between two pieces whole\n  }\n}\n\n// A plain function: adds a piece to the answer with this id, or starts the answer. node can test it alone.\nexport function addPiece(list, id, piece) {\n  const last = list[list.length - 1];\n  if (last && last.id === id) return [...list.slice(0, -1), { ...last, content: last.content + piece }];\n  return [...list, { id, role: \"assistant\", content: piece }];\n}\n\nexport default function Chat() {\n  const [messages, setMessages] = useState([]); // [{ id, role: \"user\" or \"assistant\", content }]\n  const [draft, setDraft] = useState(\"\");\n  const [status, setStatus] = useState(\"idle\"); // \"idle\", \"waiting\" or \"error\"\n  const [error, setError] = useState(\"\");\n\n  async function ask(history) {\n    const id = nextId++;\n    setStatus(\"waiting\");\n    setError(\"\");\n    try {\n      // A function, not a list: each piece builds on the latest list, not on the one this call started with.\n      await getReply(history, (piece) => setMessages((list) => addPiece(list, id, piece)));\n      setStatus(\"idle\");\n    } catch (err) {\n      setMessages((list) => list.filter((m) => m.id !== id)); // drop half an answer, so Try again starts clean\n      setError(err.message);\n      setStatus(\"error\");\n    }\n  }\n\n  function send(e) {\n    e.preventDefault();\n    const content = draft.trim();\n    if (!content || status === \"waiting\") return;\n    // Build the new list here: messages will not change until the next render.\n    const history = [...messages, { id: nextId++, role: \"user\", content }];\n    setMessages(history);\n    setDraft(\"\");\n    ask(history);\n  }\n\n  const last = messages[messages.length - 1];\n  return (\n    <div>\n      <ul aria-live=\"polite\">\n        {messages.map((m) => (\n          <li key={m.id} className={m.role}>\n            <b>{m.role === \"user\" ? \"You\" : \"Assistant\"}:</b> {m.content}\n          </li>\n        ))}\n      </ul>\n      {status === \"waiting\" && last && last.role === \"user\" && <p>Thinking...</p>}\n      {status === \"error\" && (\n        <p role=\"alert\">\n          Could not get an answer ({error}).{\" \"}\n          <button type=\"button\" onClick={() => ask(messages)}>Try again</button>\n        </p>\n      )}\n      <form onSubmit={send}>\n        <input aria-label=\"Message\" value={draft} onChange={(e) => setDraft(e.target.value)} placeholder=\"Ask something\" />\n        <button type=\"submit\" disabled={status === \"waiting\" || !draft.trim()}>Send</button>\n      </form>\n    </div>\n  );\n}",
    "result": "Run on 2026-12-23 with React 19.3.1, in jsdom, a browser simulated in node, against a made-up /api/chat:\n\nAfter sending \"What is a token?\":\n  You: What is a token?\n  Thinking...\n  [Send, disabled]\nAfter the first piece:\n  You: What is a token?\n  Assistant: A token\nAfter the last piece:\n  You: What is a token?\n  Assistant: A token is a piece of a word.\nAfter \"Thanks\" and a 500:\n  You: Thanks\n  Could not get an answer (HTTP 500). Try again\nAfter Try again:\n  You: Thanks\n  Assistant: You are welcome.\nThe colleague's version, after the answer:\n  Assistant: A token is a piece of a word.\n\nAll checks passed, with no warning from React.",
    "e": "**Why the colleague's version loses the question.** `setMessages` does not change `messages` at once. It asks React for a new render, and the running function keeps the list it started with, which has no question in it. So after the `await`, `[...messages, answer]` builds on that old list, and the question is gone. Build the new list once, as `send` does here, and add the answer with a function, `setMessages((list) => ...)`, which React calls with the latest list. **Is setState synchronous?** No, it is a request. React queues the update, the running code still sees the old value, and the new one shows on the next render. React groups the updates of one event into one render, and since React 18 also those in promises and timers. **Other points.** `fetch` rejects on a network error, not on an error status, so check `res.ok` for a 500. Text in `{m.content}` shows as text, so an answer with HTML in it is never read as HTML: never use `dangerouslySetInnerHTML` for a model's answer. Each row has an id for its `key`, so React does not mix rows up. Send is disabled while waiting, so a second click sends nothing. Part 3 changes only `getReply`, because the page already adds the answer piece by piece. `stream: true` in `decode` keeps a letter whose bytes are cut between two pieces whole. Model APIs such as Mistral's stream as server-sent events: lines that begin with `data:`, with `data: [DONE]` at the end, so there you would split the text into lines and read the JSON of each first. The call starts in the event handler, not in `useEffect`, because the user's click causes it, not the page being shown. Expect \"How would you add a Stop button?\": create an `AbortController` and pass its `signal` to `fetch`. **Why Less important.** It is Less important in general, and More important when the posting names React, as Chooch's forward deployed engineer posting does: \"Strong React and modern JavaScript or TypeScript\". At Mistral, one applied AI engineer report from August 2026 has a React session to build a chat website from scratch, and one from June 2026 has a React app as the first round and the setState question.",
    "rubric": [
      "Does the question show as soon as the user sends, and is it still there after the answer?",
      "Can the user send twice while waiting, or send an empty box?",
      "After a failed call, can the user try again without typing the question again?",
      "In Part 3, does the answer grow piece by piece, with Part 1 working as before?"
    ],
    "src": "https://react.dev/reference/react/useState",
    "from": ["se-fde:sef-s23"]
  },
  {
    "id": "sef-l02",
    "type": "write",
    "roles": ["solutions"],
    "imp": {"solutions": "less"},
    "topics": ["seloop"],
    "title": "A research paper in fifteen minutes",
    "scenario": "In a paper round, you read a research paper and then answer questions about it. Here the paper is short, and made up for this exercise. Give yourself 15 minutes to read it. Then answer in writing, in 120 to 320 words:\n\n1. What does the paper claim? One sentence, with a number.\n2. Is the baseline fair? What would you ask about it?\n3. What does the ablation show, and which ablation is missing?\n4. Name two weak spots, and how each could change the result.\n5. A customer wants this method for their own support tickets. How would you check that it works on their data?\n\nA baseline is the simpler method that the new one is compared with. An ablation takes out one part of the method and measures again.",
    "exhibit": "TICKET ROUTING WITHOUT TRAINING (made up for this exercise)\n\nAbstract. We send each customer support ticket to one of 40 teams. Our method, NP-20, finds the 20 past tickets most similar to the new one, and asks a language model to choose the team, with those 20 tickets and their teams as examples. On SupportSet, a public set of 12,000 tickets from one software company, NP-20 reaches 91.2% accuracy, against 84.0% for a fine-tuned classifier. NP-20 needs no training, and it learns a new team as soon as a few of its tickets are added.\n\nResults: accuracy on the SupportSet test split, one run each\n  Keyword rules                            71.5%\n  Fine-tuned classifier (a 2021 model)     84.0%\n  NP-20                                    91.2%\n\nAblation\n  NP-20 without the 20 past tickets        79.8%\n  NP-20 with 5 past tickets instead of 20  90.7%\n\nSetup. The search index holds all 12,000 SupportSet tickets. The language model was released in 2025.",
    "checks": [
      {"label": "States the claim with its number", "re": "91\\.2|7\\.2"},
      {"label": "Asks about the baseline: an old or less tuned classifier", "re": "2021|\\bold\\b|outdated|tun(ed|ing)|same care|same data"},
      {"label": "Reads the ablation: the past tickets carry the gain", "re": "79\\.8|without (the )?(20 )?past tickets|without retrieval"},
      {"label": "Names the missing ablation: the past tickets without the language model", "re": "without the (language )?model|vote|nearest|retrieval alone|only the (past )?tickets"},
      {"label": "Spots that test tickets sit in the search index", "re": "leak|finds? itself|index[^.\\n]{0,80}(test|12,000)|(test|same) tickets?[^.\\n]{0,60}index"},
      {"label": "Names the single run, or the public set that the model may have seen", "re": "one run|single run|error bars?|noise|seen it|contaminat|public"},
      {"label": "Tests on the customer's own tickets, with an index built from older ones", "re": "(their|customer's|own) (\\w+ )?tickets|older tickets|recent tickets"},
      {"label": "Length between 120 and 320 words", "len": [120, 320]}
    ],
    "rubric": [
      "Did your claim sentence name the data, the number and what it was compared with?",
      "For each weak spot, did you say how it could change the result, and in which direction?",
      "Would your test on the customer's data catch the same leak?"
    ],
    "model": "1. Claim: on SupportSet, finding 20 similar past tickets and letting a language model pick the team reaches 91.2% accuracy, 7.2 points above a fine-tuned classifier, with no training.\n\n2. Baseline: the classifier is a 2021 model. I'd ask whether a current model was tuned with the same care, on the same data, and what each method costs per ticket. An old baseline makes any gap look bigger.\n\n3. Ablation: without the past tickets, accuracy falls to 79.8%, below the classifier, so the past tickets carry the gain. With 5 instead of 20, it loses 0.5 points, which may be noise in a single run, so 5 could be enough and cheaper. Missing: the past tickets without the language model, such as a vote of the 20 nearest tickets. If that scores near 91%, the language model adds little.\n\n4. Weak spots: the index holds all 12,000 tickets, so a test ticket can find itself, with its own team, among the 20. That leaks the answer and makes the score too high. And the set is public, so a model from 2025 may have seen it in training. Smaller ones: one run, no error bars, and one company's tickets.\n\n5. On the customer's data: take 300 of their recent tickets with known teams, build the index only from older tickets, and compare NP-20 with their current routing on accuracy for each team, cost and speed. Then two weeks in which a person checks each routing before it goes out.",
    "src": "https://web.stanford.edu/class/ee384m/Handouts/HowtoReadPaper.pdf",
    "from": ["se-fde:sef-l02"]
  }
]);

// Rounds and customers interview guide, part 6: two questions that AWS support interviews ask and the guide didn't answer
// yet. A customer who lost everything after ignoring your advice, and which AWS services you know. Written 2026-12-23.
// Which report asks what: research/56-more-questions-aws-support-2026-12-23.md. Every AWS fact was read on the linked page that day.
(function () {
  var G = window.INTERVIEW.support;
  G.sources = G.sources || {};
  Object.assign(G.sources, {
    x4_rlost: { t: "Glassdoor: an Amazon support question page, undated (seen in search results only)", g: "Candidate accounts, one person each", u: "https://www.glassdoor.ca/Interview/If-a-customer-didn-t-do-their-back-ups-as-they-were-advised-and-now-they-ve-lost-all-their-data-what-do-you-do-QTN_1246305.htm" },
    x4_rjp1: { t: "Gaishishukatsu: AWS selection report, 2025 (in Japanese)", g: "Candidate accounts, one person each", u: "https://gaishishukatsu.com/selection_reports/36896" },
    x4_rjp2: { t: "Job Talk: AWS interview answers, July 2025 (in Japanese)", g: "Candidate accounts, one person each", u: "https://jobtalk.jp/companies/8272428/answers?question_codes=examination" },
    x4_r37738: { t: "PracHub: Thomson Reuters cloud engineer, story reported March 2026 (second-hand)", g: "Candidate accounts, one person each", u: "https://prachub.com/interview-experiences/thomson-reuters-cloud-and-platform-engineer-interview-on-aws-and-on-call-work-37738" },
    x4_r37773: { t: "PracHub: Wipro cloud engineer, story reported January 2026 (second-hand)", g: "Candidate accounts, one person each", u: "https://prachub.com/interview-experiences/wipro-cloud-and-platform-engineer-interview-on-aws-and-project-experience-37773" },
    x4_rdsdel: { t: "RDS: delete a database, and what stays", g: "Product and protocol documentation", u: "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_DeleteInstance.html" },
    x4_ddbdel: { t: "DynamoDB: point-in-time recovery, and the backup after a delete", g: "Product and protocol documentation", u: "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/PointInTimeRecovery_Howitworks.html" },
    x4_s3ver: { t: "S3: versioning", g: "Product and protocol documentation", u: "https://docs.aws.amazon.com/AmazonS3/latest/userguide/Versioning.html" },
    x4_s3del: { t: "S3: delete markers", g: "Product and protocol documentation", u: "https://docs.aws.amazon.com/AmazonS3/latest/userguide/DeleteMarker.html" },
    x4_bin: { t: "EBS: Recycle Bin", g: "Product and protocol documentation", u: "https://docs.aws.amazon.com/ebs/latest/userguide/recycle-bin.html" },
    x4_agree: { t: "AWS Customer Agreement, section 2.3", g: "Product and protocol documentation", u: "https://aws.amazon.com/agreement/" },
    x4_shared: { t: "AWS: the shared responsibility model", g: "Product and protocol documentation", u: "https://aws.amazon.com/compliance/shared-responsibility-model/" },
    x4_resttest: { t: "AWS Backup: restore testing", g: "Product and protocol documentation", u: "https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html" }
  });
  G.topics = (G.topics || []).concat([
    { id: "u-lost", group: "customer", imp: "more", title: "The customer ignored your backup advice and lost everything",
      terms: ["shared-responsibility", "automated-backups", "db-snapshot", "s3-versioning", "aws-backup"],
      what: "Two things are tested at once: do you stay kind when you were right, and do you know where a copy may still be? The first ten minutes are about saving what's left. The talk about the advice comes later, and it's short.",
      why: "More important: an undated Amazon support report asks exactly this. It joins the angry customer with a real recovery, so it tests both sides of the job. [[x4_rlost]]",
      table: { head: ["What was lost", "Where a copy may still be"],
        rows: [
          ["An RDS database that was deleted", "The final snapshot, older manual snapshots, or automated backups that were kept at the delete [[x4_rdsdel]]"],
          ["A DynamoDB table that was deleted", "If point-in-time recovery was on, a backup that DynamoDB makes by itself and keeps for 35 days [[x4_ddbdel]]"],
          ["Objects in S3", "If versioning was on: remove the delete marker, or take an older version [[x4_s3ver x4_s3del]]"],
          ["An EBS volume or snapshot", "The Recycle Bin, if a rule for it existed before the delete [[x4_bin]]"],
          ["Anything else", "Another account or Region, a test system, a laptop, an old export, or a partner who received the data"]
        ] },
      breaks: [
        "\"We told you so.\" It's true, and it helps nobody. They know it already.",
        "You promise that the data will come back before you've looked.",
        "You let them keep working on the damaged system. New data can overwrite what could still be saved.",
        "You hide behind the contract. The rule is clear: backups of their data are the customer's job. But it isn't the first sentence. [[x4_agree x4_shared]]"
      ],
      checks: [
        "Stop the damage: nobody deletes, restarts or cleans up anything now.",
        "Ask three things: what exactly is gone, since when, and what still works?",
        "Look for copies, and write down each place that you checked.",
        "Say clearly what can be saved and what can't, with a time for the next news.",
        "Later: a small backup plan, and one test of the restore, with a date."
      ],
      q: "You advised a customer to make backups. They didn't, and now all their data is gone. What do you do?",
      a: "First I help, and I don't mention my advice. I say that I'm sorry this happened, and that we'll now look for everything that can still be saved. Then I ask them to change nothing, because every new write can make it worse. I ask what exactly is gone, since when, and how it happened. Then I look for copies that they may not know about. A deleted database can have a final snapshot. A bucket can have old versions. Maybe there's an export, a test system or a report with last week's numbers. I call in a specialist early, because time counts. And I tell them honestly what I find. If something can't be restored, I say so clearly, because false hope costs them time that they need for their own customers. When it's calm again, we talk about the next time. I'd say it without blame: in the cloud, backups of the data are the customer's part. Then I'd offer to set up a small plan together, and to test one restore. I'd also ask myself why my advice didn't reach them, and whether I had said what it could cost.",
      basis: "know",
      short: "First I help, and I don't mention my advice. I ask them to change nothing, and ask what is gone, since when and how. Then I look for copies that they may not know about: a final snapshot, old versions in S3, an export or a test system. I say honestly what can't be saved. When it's calm, we talk about backups without blame, set up a small plan, and test one restore.",
      points: [
        "Help first. Don't say that you warned them.",
        "Stop all changes, then ask what is gone, since when and how.",
        "Look for copies: snapshots, old versions, exports, test systems.",
        "Say clearly what can't be saved, so that they can plan.",
        "Later, without blame: a backup plan and one tested restore."
      ],
      next: [
        { q: "They say that it's your fault, because you should have insisted. What do you answer?",
          a: "\"I hear you, and I'd like to look at that with you. Right now, every minute goes into getting data back. When that's done, we'll go through what was said and when, and what both sides change.\" I don't argue about it during the outage, and I tell my manager today." },
        { q: "The database was deleted without a final snapshot. Is there any chance left?",
          a: "Maybe. If they kept the automated backups at the delete, RDS holds them for the retention period, and we can restore from them. Older manual snapshots also stay until somebody deletes them. If there's neither, the data on RDS is gone, and I say so. [[x4_rdsdel]]" },
        { q: "How do you make sure that they follow the advice this time?",
          a: "I make it small and concrete: which data, how often, who gets the alarm if it fails. I name the cost of one lost day in their own numbers. And we do one test restore together, because AWS Backup can repeat that test by itself later. [[x4_resttest]]" }
      ] },
    { id: "y-aws", group: "you", imp: "more", title: "Which AWS services have you used, and which do you know best?",
      terms: ["star-method", "ec2", "s3", "iam-policy"],
      what: "This sounds like small talk, but your answer chooses the next twenty minutes. Whatever you name, they'll go into. So name only what you can explain, and lead them to the service that you know best.",
      why: "More important: two reports from Japan (2025) and two cloud engineer candidates (2026) had this question. One of the Japanese candidates had to become more specific again and again. [[x4_rjp1 x4_rjp2 x4_r37738 x4_r37773]]",
      table: { head: ["For your best service, know this", "Example with S3"],
        rows: [
          ["What it does, in one sentence", "It keeps files behind an API"],
          ["A task that you solved with it", "Users uploaded files straight from the browser"],
          ["What went wrong once, and how you saw it", "A 403, because the signature had expired"],
          ["Two limits or defaults that surprise people", "A bucket is private by default. A file that you overwrite is gone, unless versioning is on [[x4_s3ver]]"],
          ["Where you look when it fails", "The error code, the bucket policy, CloudTrail"],
          ["When you wouldn't use it", "For a file that changes every second"]
        ] },
      breaks: [
        "You list fifteen services. They'll pick the one that you opened once.",
        "\"I've used EC2\", with nothing after it. What for, how many, and what did you do yourself?",
        "You guess when you don't know. Say it, and say where you'd look.",
        "You only praise the service. Somebody who has used it knows what's annoying about it."
      ],
      checks: [
        "Write down three to five services that you've really used. Next to each: the task, one failure and how you found it.",
        "Pick your best one, and practice two minutes about it, with one number that's true.",
        "For services of the job that you haven't used, do one small exercise now. Then you can say honestly: I tried it last week, and this is what I noticed."
      ],
      q: "Which AWS services have you worked with? Which one do you know best?",
      a: "I've worked most with [three to five services]. I used them for [one sentence about the system and who used it]. The one I know best is [service]. I used it to [the task], and my own part was [what you did yourself]. What I learned about it the hard way is [a limit or a default that surprised you]. It showed as [the error or the symptom], and I found the reason in [the log, the metric or the event]. Since then, I [what you do differently now]. I've read about [service from the job posting], and I tried it in [a small exercise], but I haven't run it for real users. If a customer asked me about it tomorrow, I'd start with [the page or the log where you'd look first]. Would you like me to go deeper into [your best service]?",
      basis: "frame",
      short: "I've worked most with [three to five services], for [one sentence about the system]. The one I know best is [service]. I used it to [task], and I learned about [a limit or a default] the hard way: it showed as [the symptom], and I found the reason in [the log or the metric]. I've tried [a service from the posting] in a small exercise, but I haven't run it for real users.",
      points: [
        "Name three to five services, and what you used them for.",
        "Pick one that you know best, and lead them there.",
        "Tell one failure, and how you found the reason.",
        "Say honestly what you've only tried, and where you'd look first.",
        "Be ready for \"more specifically, please\", three times in a row."
      ],
      next: [
        { q: "Which AWS service do you find the most interesting, and what would you use it for?",
          a: "\"[Service], because it takes away [a job that nobody likes]. I'd use it for [one real case that you know]. What I'd check first is [a limit or the price], because that's where I expect the surprise.\"" },
        { q: "You haven't used the service that this team supports. Why should we take you?",
          a: "\"That's right, I haven't run it for real users. What I bring is the way I look for a fault: read the error, find the layer, change one thing. I did that with [service], and I learned it in [time]. For yours, I've already tried [the exercise], and I got stuck at [one thing].\"" },
        { q: "We run on another cloud. Does your experience help us?", a: "Name the matching service, such as Google Cloud Storage for Amazon S3, and say plainly what you have not used yet." }
      ] }
  ]);
})();

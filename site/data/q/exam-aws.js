// Quick quiz questions from certification objectives, course topics and the questions that learners ask most, 2026-12-23.
// AWS: access, Lambda, S3, queues, storage, EC2, alarms and deployments.
// All original wording. Each fact was checked on the page in s. The ranking behind the choice: research/59-exam-and-course-questions-2026-12-23.md
window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
    "id": "xaws-01",
    "t": "aws-core",
    "topics": ["aws-core"],
    "roles": ["support", "devops"],
    "imp": { "support": "more", "devops": "less" },
    "q": "A policy has the statement below. Downloads work, but `aws s3 ls s3://reports` fails with `AccessDenied`. What is wrong?",
    "x": "\"Effect\": \"Allow\",\n\"Action\": [\"s3:GetObject\", \"s3:ListBucket\"],\n\"Resource\": \"arn:aws:s3:::reports/*\"",
    "o": [
      "The policy needs a second statement with the effect `Deny`",
      "`aws s3 ls` needs `s3:ListAllMyBuckets` to list one bucket",
      "The bucket policy has to allow this user in addition",
      "`s3:ListBucket` needs the bucket itself, `arn:aws:s3:::reports`"
    ],
    "a": [3],
    "e": "Reading is an action on the objects, and listing is an action on the bucket. The clear way is two statements: `s3:ListBucket` on the ARN without `/*`, and `s3:GetObject` on the ARN with `/*`.",
    "w": [
      "A deny takes rights away. It never opens anything.",
      "That action is for the list of all buckets, `aws s3 ls` without a name.",
      "Inside one account, one allow is enough, as long as nothing denies it.",
      ""
    ],
    "s": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/example-policies-s3.html",
    "from": ["exam-course-2026-12-23:xaws-01"]
  },
  {
    "id": "xaws-02",
    "t": "aws-core",
    "topics": ["aws-core", "deployops"],
    "roles": ["support", "devops"],
    "imp": { "support": "more", "devops": "less" },
    "q": "A role in account A has a policy that allows `sts:AssumeRole` on a role in account B. The call still ends in `AccessDenied`. What is missing?",
    "o": [
      "The trust policy of the role in B has to allow the caller from A",
      "The role in B needs a policy that allows `sts:AssumeRole` as well",
      "The two accounts need a VPC peering connection for the call",
      "The caller in A has to use an access key from account B"
    ],
    "a": [0],
    "e": "Across accounts, both sides must agree. The caller's own policy allows the call, and the trust policy of the role in B says who may assume it. If that policy asks for an external ID, the caller has to send it too.",
    "w": [
      "",
      "The role in B is the one that gets assumed. It doesn't make this call.",
      "STS is an AWS API. The call doesn't go from one VPC to the other.",
      "A role exists so that nobody has to share keys. STS hands out temporary ones."
    ],
    "s": "https://docs.aws.amazon.com/IAM/latest/UserGuide/troubleshoot_roles.html",
    "from": ["exam-course-2026-12-23:xaws-02"]
  },
  {
    "id": "xaws-03",
    "t": "containers",
    "topics": ["containers"],
    "roles": ["support", "devops"],
    "imp": { "support": "more", "devops": "more" },
    "q": "A task on ECS starts, pulls its image and writes logs. When its code reads a file in S3, it gets `AccessDenied`. Where does the S3 permission belong?",
    "o": [
      "In the instance role of the servers in the cluster",
      "In a security group rule that allows traffic to S3",
      "In the task execution role, which ECS uses to start the task",
      "In the task role, which the code in the container uses"
    ],
    "a": [3],
    "e": "ECS has two roles for a task. The execution role is for ECS itself: pull the image, fetch secrets, write logs. The task role is for your code. Here ECS did its part, so the task role lacks the right.",
    "w": [
      "On EC2 servers the code may be able to use it, but then every task on the server gets the right. On Fargate there is no such role.",
      "A blocked network ends in a timeout. `AccessDenied` is an answer from S3.",
      "It pulls the image and writes the logs, and both work.",
      ""
    ],
    "s": "https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task-iam-roles.html",
    "from": ["exam-course-2026-12-23:xaws-03"]
  },
  {
    "id": "xaws-04",
    "t": "serverless",
    "topics": ["serverless"],
    "roles": ["support"],
    "imp": { "support": "more" },
    "q": "A Lambda function in Python fails with `OSError: [Errno 30] Read-only file system: 'report.csv'`. Which change fixes it?",
    "o": [
      "Write the file to `/tmp`, the only folder that is writable",
      "Put `report.csv` into a layer, so that the file exists",
      "Add `s3:PutObject` to the execution role of the function",
      "Raise the memory of the function, which also gives more disk"
    ],
    "a": [0],
    "e": "`/tmp` has 512 MB by default and can be set up to 10,240 MB. The next call may find old files there or an empty folder, so store what has to last in S3.",
    "w": [
      "",
      "Layers are read-only too. They bring files in, but nothing can be written there.",
      "The role decides about calls to AWS services, not about the local disk.",
      "Memory and `/tmp` are two settings. Neither makes the code folder writable."
    ],
    "s": "https://docs.aws.amazon.com/lambda/latest/dg/configuration-ephemeral-storage.html",
    "from": ["exam-course-2026-12-23:xaws-04"]
  },
  {
    "id": "xaws-05",
    "t": "serverless",
    "topics": ["serverless"],
    "roles": ["support"],
    "imp": { "support": "more" },
    "q": "A Lambda function resizes photos. Small ones work. With large ones it stops without a message from the code. What do you change after this log line?",
    "x": "REPORT RequestId: 4f2c1d Duration: 1840.22 ms  Billed Duration: 1841 ms\nMemory Size: 256 MB  Max Memory Used: 256 MB",
    "o": [
      "The timeout: the function ran out of time",
      "The memory: the function used all that it was given",
      "The reserved concurrency: too many calls at once",
      "The ephemeral storage: the folder `/tmp` is full"
    ],
    "a": [1],
    "e": "When Max Memory Used equals Memory Size, the function ran out of memory. More memory also brings more CPU, so it may finish sooner. Leave some room above the highest value in the logs.",
    "w": [
      "It ran for 1.8 seconds. A timeout leaves the text `Task timed out` in the log.",
      "",
      "A call over that limit is throttled before it starts, so it writes no such line.",
      "A full disk gives `No space left on device`, and this line says nothing about the disk."
    ],
    "s": "https://docs.aws.amazon.com/lambda/latest/dg/best-practices.html",
    "from": ["exam-course-2026-12-23:xaws-05"]
  },
  {
    "id": "xaws-06",
    "t": "serverless",
    "topics": ["serverless"],
    "roles": ["support"],
    "imp": { "support": "more" },
    "q": "A new Lambda function returns the right answer, but CloudWatch has no log group for it. What is the most likely cause?",
    "o": [
      "CloudWatch keeps logs only for calls that failed",
      "Its execution role isn't allowed to create and write logs",
      "The log group must be created by hand before the first call",
      "Its code has to turn on logging with an SDK call"
    ],
    "a": [1],
    "e": "The role needs `logs:CreateLogGroup`, `logs:CreateLogStream` and `logs:PutLogEvents`. The managed policy `AWSLambdaBasicExecutionRole` has all three. Without them the function still runs. Only its log is missing.",
    "w": [
      "Every call writes START, END and REPORT, also the good ones.",
      "",
      "Lambda creates it at the first call, if the role allows it.",
      "Lambda sends output such as `print` by itself."
    ],
    "s": "https://docs.aws.amazon.com/lambda/latest/dg/monitoring-cloudwatchlogs.html",
    "from": ["exam-course-2026-12-23:xaws-06"]
  },
  {
    "id": "xaws-07",
    "t": "web",
    "topics": ["web"],
    "roles": ["support"],
    "imp": { "support": "less" },
    "q": "A static site is in a private S3 bucket behind CloudFront. `/` and `/docs/index.html` work, but `/docs/` returns an error. Why?",
    "o": [
      "The file `docs/index.html` has the wrong content type",
      "The bucket policy lets CloudFront read only the root folder",
      "CloudFront still has an old error page in its cache",
      "The default root object works for `/` only, not for folders"
    ],
    "a": [3],
    "e": "CloudFront adds `index.html` only to the root address. For folders, use a small CloudFront function that turns `/docs/` into `/docs/index.html`. An S3 website endpoint also serves an index in each folder, but it can't use a private bucket.",
    "w": [
      "A wrong type changes how the browser shows a page. The page itself opens.",
      "Then `/docs/index.html` would fail too.",
      "It keeps an error for only a short time, and this one stays.",
      ""
    ],
    "s": "https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/DefaultRootObject.html",
    "from": ["exam-course-2026-12-23:xaws-07"]
  },
  {
    "id": "xaws-08",
    "t": "web",
    "topics": ["web", "aws-core"],
    "roles": ["support"],
    "imp": { "support": "more" },
    "q": "Your server signs an upload address for S3 with `ContentType='image/png'`. The upload from the browser ends in `SignatureDoesNotMatch`. What do you check first?",
    "o": [
      "Whether the bucket allows uploads from the public",
      "Whether it sends `Content-Type: image/png`",
      "Whether the address is older than its time limit",
      "Whether the browser is allowed to call S3 (CORS)"
    ],
    "a": [1],
    "e": "The signature covers the method, the path and the signed headers. If the client sends another content type, or none, S3 gets a different signature. Send exactly what was signed, and use PUT.",
    "w": [
      "A presigned address works with a private bucket. It uses the rights of whoever signed it.",
      "",
      "An expired address gives `AccessDenied` with the text `Request has expired`.",
      "Then the browser would report a CORS error, and the code couldn't read this answer."
    ],
    "s": "https://repost.aws/knowledge-center/s3-presigned-url-signature-mismatch",
    "from": ["exam-course-2026-12-23:xaws-08"]
  },
  {
    "id": "xaws-09",
    "t": "serverless",
    "topics": ["serverless", "databases"],
    "roles": ["support"],
    "imp": { "support": "less" },
    "q": "A DynamoDB `Scan` with a filter returns 40 items. It uses as much read capacity as the whole 80 GB table. Why?",
    "o": [
      "The 40 items lie in many different partitions",
      "The scan has no `Limit`, which returns only matches",
      "The filter works after the items were read",
      "The filter makes each read strongly consistent"
    ],
    "a": [2],
    "e": "A scan reads every item, and you pay for what is read. The filter only drops the rest before the answer is sent. To read less, use `Query` with the partition key, or add an index whose key is the value you search for.",
    "w": [
      "The cost follows the amount of data read, not the number of partitions.",
      "`Limit` counts the items that are read, before the filter.",
      "",
      "A filter doesn't change that, and strong reads only double the cost."
    ],
    "s": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Scan.html",
    "from": ["exam-course-2026-12-23:xaws-09"]
  },
  {
    "id": "xaws-10",
    "t": "serverless",
    "topics": ["serverless", "databases"],
    "roles": ["support", "data-ai"],
    "imp": { "support": "less", "data-ai": "less" },
    "q": "Two workers save the same order at the same moment, and in DynamoDB the second one overwrites the first. What stops this without a separate lock?",
    "o": [
      "DynamoDB Streams, and a function that deletes the second one",
      "`PutItem` with the condition `attribute_not_exists(order_id)`",
      "A `GetItem` first, and `PutItem` only when nothing is found",
      "A `GetItem` with a strongly consistent read before the write"
    ],
    "a": [1],
    "e": "DynamoDB checks the condition and writes in one step, so only one writer wins. The other one gets `ConditionalCheckFailedException` and knows that the order exists.",
    "w": [
      "The stream reports the write afterwards. The first version is already gone.",
      "",
      "Both workers can look before either of them has written.",
      "It shows the newest state, but the other worker can still write in between."
    ],
    "s": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.ConditionExpressions.html",
    "from": ["exam-course-2026-12-23:xaws-10"]
  },
  {
    "id": "xaws-11",
    "t": "serverless",
    "topics": ["serverless", "aws-core"],
    "roles": ["support", "devops"],
    "imp": { "support": "more", "devops": "less" },
    "q": "Each new order has to reach three services: invoices, stock and e-mail. They all read from one SQS queue, and each order gets to only one of them. What do you change?",
    "o": [
      "Start more consumers of each service on the shared queue",
      "Set the visibility timeout to zero, so that all can read it",
      "Send orders to an SNS topic that feeds one queue per service",
      "Use a FIFO queue, so that the services take turns"
    ],
    "a": [2],
    "e": "A queue hands a message to one consumer, which then deletes it. A topic sends a copy to each subscriber. With a queue for each service, a slow or broken one doesn't hold up the others and loses nothing.",
    "w": [
      "Each message still goes to one consumer only.",
      "Then services see messages twice or never, because the first one deletes them.",
      "",
      "FIFO keeps the order of messages. It doesn't make copies."
    ],
    "s": "https://docs.aws.amazon.com/sns/latest/dg/welcome.html",
    "from": ["exam-course-2026-12-23:xaws-11"]
  },
  {
    "id": "xaws-12",
    "t": "serverless",
    "topics": ["serverless"],
    "roles": ["support", "devops"],
    "imp": { "support": "less", "devops": "less" },
    "q": "For an SQS queue, `ApproximateNumberOfMessagesVisible` is 0, but `ApproximateNumberOfMessagesNotVisible` has been 4,000 for an hour. What does this tell you?",
    "o": [
      "4,000 messages were moved to the dead-letter queue",
      "Consumers received 4,000 messages and didn't delete them yet",
      "4,000 messages can't be read, because the KMS key is missing",
      "4,000 messages wait until their delivery delay is over"
    ],
    "a": [1],
    "e": "These messages are in flight. The workers may be slow or stuck, or they finish the work and forget to delete the message. Read their logs, and compare the time per message with the visibility timeout.",
    "w": [
      "Then they would be counted in that other queue.",
      "",
      "A consumer without the key gets an error. It never receives the messages.",
      "Those are counted in `ApproximateNumberOfMessagesDelayed`."
    ],
    "s": "https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-available-cloudwatch-metrics.html",
    "from": ["exam-course-2026-12-23:xaws-12"]
  },
  {
    "id": "xaws-13",
    "t": "iac",
    "topics": ["iac"],
    "roles": ["support", "devops"],
    "imp": { "support": "more", "devops": "less" },
    "q": "`aws cloudformation create-stack` fails at once with `InsufficientCapabilitiesException`. The template creates an IAM role with its own name. What do you do?",
    "o": [
      "Create the role by hand, and take it out of the template",
      "Read the template, then add `--capabilities CAPABILITY_NAMED_IAM`",
      "Give your own user the managed policy `AdministratorAccess`",
      "Ask for a higher quota for IAM roles in this account"
    ],
    "a": [1],
    "e": "The error is a safety stop, not a missing right. A template that creates IAM resources can hand out permissions, so CloudFormation wants a clear yes. `CAPABILITY_IAM` is enough when the roles have no names of their own.",
    "w": [
      "It would work, but then the stack no longer manages the role.",
      "",
      "The message doesn't speak of your rights. It asks you to confirm.",
      "A full quota gives a different error, and only when the role is created."
    ],
    "s": "https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_CreateStack.html",
    "from": ["exam-course-2026-12-23:xaws-13"]
  },
  {
    "id": "xaws-14",
    "t": "aws-core",
    "topics": ["aws-core"],
    "roles": ["support", "devops"],
    "imp": { "support": "less", "devops": "less" },
    "q": "A team stopped ten EC2 instances a month ago to save money. The bill still has charges that belong to them. What are they most likely for?",
    "o": [
      "The instances, which run on at a lower price per hour",
      "The security groups and key pairs of the instances",
      "The EBS volumes, and any Elastic IP address",
      "The instance store disks, which keep their data"
    ],
    "a": [2],
    "e": "A stopped instance costs nothing for compute, but its disks stay and are billed by size. Elastic IP addresses cost money too, in use or not. Take a snapshot and delete the volumes, or terminate what nobody needs.",
    "w": [
      "EC2 doesn't bill the use of a stopped instance.",
      "Both are free.",
      "",
      "Their data is lost when the instance stops, and they have no price of their own."
    ],
    "s": "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-lifecycle.html",
    "from": ["exam-course-2026-12-23:xaws-14"]
  },
  {
    "id": "xaws-15",
    "t": "aws-core",
    "topics": ["aws-core"],
    "roles": ["support", "devops"],
    "imp": { "support": "less", "devops": "less" },
    "q": "A batch job runs each night for four hours on 50 EC2 instances. It can be stopped at any time and goes on where it left off. What is the cheapest fit?",
    "o": [
      "Reserved Instances with a term of one year",
      "Spot Instances, with a plan for the two-minute notice",
      "Dedicated Hosts, because 50 instances fill them well",
      "On-Demand Instances, because the job is so short"
    ],
    "a": [1],
    "e": "Spot uses spare capacity at a large discount, and EC2 can take it back, usually two minutes after a warning. That suits work that can stop and go on, such as batch jobs and builds. It doesn't suit a single database server.",
    "w": [
      "You pay for all 24 hours of the day and use four of them.",
      "",
      "They are for licenses or rules that need a whole server, and they cost more.",
      "They work, but you pay the full price for a job that could use Spot."
    ],
    "s": "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-purchasing-options.html",
    "from": ["exam-course-2026-12-23:xaws-15"]
  },
  {
    "id": "xaws-16",
    "t": "aws-core",
    "topics": ["aws-core", "linux"],
    "roles": ["support", "devops"],
    "imp": { "support": "less", "devops": "less" },
    "q": "After a security change, an old script on an EC2 instance gets no data from `http://169.254.169.254/latest/meta-data/`. The instance now has `HttpTokens: required`. What does the script have to do?",
    "o": [
      "Get a token with PUT first, and send it along",
      "Open port 80 to 169.254.169.254 in the security group",
      "Sign the request with the access key of an IAM user",
      "Use `https://` in the address, because HTTP is now blocked"
    ],
    "a": [0],
    "e": "This is IMDSv2. The script asks for a token first, and sends it with each request in the header `X-aws-ec2-metadata-token`. It stops simple tricks that make an app fetch this address for an attacker. Newer AWS SDKs do it by themselves.",
    "w": [
      "",
      "Security groups don't filter traffic to the metadata service.",
      "The metadata service doesn't use IAM users. Any program on the instance may ask it.",
      "The service still speaks plain HTTP, and only inside the instance."
    ],
    "s": "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/configuring-instance-metadata-service.html",
    "from": ["exam-course-2026-12-23:xaws-16"]
  },
  {
    "id": "xaws-17",
    "t": "aws-core",
    "topics": ["aws-core", "sre"],
    "roles": ["support", "devops"],
    "imp": { "support": "more", "devops": "more" },
    "q": "A colleague wants an alarm when an EC2 instance uses 90 percent of its memory, but finds no such metric in CloudWatch. What do you tell them?",
    "o": [
      "Turn on detailed monitoring, which adds the memory",
      "Install the CloudWatch agent on the instance",
      "Use `CPUUtilization`, which rises with the memory",
      "Use the status checks, which fail when memory is full"
    ],
    "a": [1],
    "e": "EC2 sends what can be seen from outside: CPU, network, disk operations and status checks. How full the memory and the disks are is known only to the operating system, so a program inside has to send it.",
    "w": [
      "It sends the same metrics more often, every minute.",
      "",
      "Memory can be full while the CPU has little to do.",
      "They show whether the system answers. An alarm at 90 percent has to come earlier."
    ],
    "s": "https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/metrics-collected-by-CloudWatch-agent.html",
    "from": ["exam-course-2026-12-23:xaws-17"]
  },
  {
    "id": "xaws-18",
    "t": "sre",
    "topics": ["sre", "aws-core"],
    "roles": ["support", "devops"],
    "imp": { "support": "less", "devops": "more" },
    "q": "One network fault sets off twelve alarms, and each of them pages the engineer on call. How do you get one page, and still see all the details?",
    "o": [
      "Raise the limits of all twelve, so that fewer of them fire",
      "Send all twelve to a chat channel, and stop the pages",
      "A composite alarm over the twelve, and only it sends the page",
      "Delete eleven alarms, and keep the one for the load balancer"
    ],
    "a": [2],
    "e": "A composite alarm looks at the states of other alarms, for example `ALARM(a) OR ALARM(b)`. Take the page away from the single alarms. They still show which parts are broken.",
    "w": [
      "A big fault still sends twelve pages, and small faults go unseen.",
      "At night, nobody reads the channel.",
      "",
      "The page would be single, but the details are gone."
    ],
    "s": "https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/alarm-combining.html",
    "from": ["exam-course-2026-12-23:xaws-18"]
  },
  {
    "id": "xaws-19",
    "t": "aws-core",
    "topics": ["aws-core"],
    "roles": ["support"],
    "imp": { "support": "less" },
    "q": "X-ray images are kept for ten years. A doctor opens an old one about once a quarter and must see it at once. Which S3 storage class costs least and still fits?",
    "o": [
      "S3 Standard",
      "S3 Glacier Deep Archive",
      "S3 Glacier Instant Retrieval",
      "S3 Glacier Flexible Retrieval"
    ],
    "a": [2],
    "e": "It is made for data that is read about once a quarter and needed within milliseconds. Storage costs less than in Standard-IA, and each read costs more.",
    "w": [
      "It opens at once, but it is far more expensive for ten years of storage.",
      "It is the cheapest to store, but a file has to be restored first, which takes hours.",
      "",
      "A file has to be restored first, which takes minutes or hours."
    ],
    "s": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/glacier-storage-classes.html",
    "from": ["exam-course-2026-12-23:xaws-19"]
  },
  {
    "id": "xaws-20",
    "t": "aws-core",
    "topics": ["aws-core"],
    "roles": ["support"],
    "imp": { "support": "less" },
    "q": "You turn on replication from bucket A to bucket B. New files appear in B, but the two million older ones don't. What do you do?",
    "o": [
      "Wait, because older files follow within one day",
      "Allow `s3:ReplicateObject` in the role of the rule",
      "Turn versioning off and on again in bucket A",
      "Run S3 Batch Replication for the old files"
    ],
    "a": [3],
    "e": "A replication rule covers objects that are written after it was set up. A Batch Replication job copies the ones from before. Both buckets need versioning.",
    "w": [
      "They don't follow. The rule never touches them.",
      "New files arrive, so the role has the rights it needs.",
      "Versioning can only be paused, and replication needs it on. This copies nothing.",
      ""
    ],
    "s": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-batch-replication-batch.html",
    "from": ["exam-course-2026-12-23:xaws-20"]
  },
  {
    "id": "xaws-21",
    "t": "aws-core",
    "topics": ["aws-core"],
    "roles": ["support", "devops"],
    "imp": { "support": "more", "devops": "less" },
    "q": "Two web servers in different zones have to read and write the same folder of uploads. The app works with normal file paths. Which storage do you choose?",
    "o": [
      "The instance store of the first server",
      "An S3 bucket, called through the S3 API",
      "An EFS file system, mounted on both servers",
      "One EBS volume, attached to both servers"
    ],
    "a": [2],
    "e": "EFS is a shared network file system: many servers in several zones can mount it at the same time. EBS is normally a disk for one server. S3 stores whole objects behind an API, though the newer S3 Files can mount a bucket like a file system.",
    "w": [
      "It belongs to one server, and its data is lost when that server stops.",
      "The API works with whole objects. This app would have to be rewritten.",
      "",
      "Multi-Attach works only inside one zone, and a normal file system breaks when two servers write to it. The newer multi-AZ volumes are for a failover, not for two writers."
    ],
    "s": "https://docs.aws.amazon.com/efs/latest/ug/how-it-works.html",
    "from": ["exam-course-2026-12-23:xaws-21"]
  },
  {
    "id": "xaws-22",
    "t": "aws-core",
    "topics": ["aws-core", "linux"],
    "roles": ["support", "devops"],
    "imp": { "support": "less", "devops": "less" },
    "q": "`mount -t efs` hangs for two minutes and then times out. The file system is available. What do you check first?",
    "o": [
      "Whether port 2049 is open on the mount target",
      "Whether the file system still has free space",
      "Whether the role of the server allows it to mount",
      "Whether the folder that you mount to is empty"
    ],
    "a": [0],
    "e": "A wait that ends in a timeout means that packets get no answer, which points to a firewall. EFS speaks NFS over TCP port 2049. Allow it on the mount target, with the security group of the servers as the source.",
    "w": [
      "",
      "EFS grows by itself, and a full disk would not stop a mount.",
      "A missing right gives `access denied`, and it comes at once.",
      "A full folder also works. Its files are only hidden while the mount is there."
    ],
    "s": "https://docs.aws.amazon.com/efs/latest/ug/troubleshooting-efs-mounting.html",
    "from": ["exam-course-2026-12-23:xaws-22"]
  },
  {
    "id": "xaws-23",
    "t": "databases",
    "topics": ["databases", "aws-core"],
    "roles": ["support", "devops"],
    "imp": { "support": "more", "devops": "less" },
    "q": "An RDS database is in a private subnet. An EC2 instance in the same VPC connects to it. Your laptop at home gets a timeout. What is the reason?",
    "o": [
      "The password that you typed on the laptop is wrong",
      "The database has reached its highest number of connections",
      "The client on the laptop is too old for the database",
      "The database has no way in from the internet, as intended"
    ],
    "a": [3],
    "e": "It isn't publicly accessible, so its name leads to a private address. Use a VPN, an SSH tunnel through a bastion, or a Session Manager port forward. Don't open the database to the internet to save a step.",
    "w": [
      "Then the database would answer with an error. A timeout is no answer.",
      "That is an error message too, and the EC2 instance would get it as well.",
      "An old client would at least reach the server and then complain.",
      ""
    ],
    "s": "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_Troubleshooting.html",
    "from": ["exam-course-2026-12-23:xaws-23"]
  },
  {
    "id": "xaws-24",
    "t": "aws-core",
    "topics": ["aws-core"],
    "roles": ["support", "devops"],
    "imp": { "support": "more", "devops": "less" },
    "q": "You start a stopped EC2 instance and get `InsufficientInstanceCapacity`. What does it mean, and what do you try?",
    "o": [
      "AWS has too few free servers there: try later, or another type",
      "The subnet has no free address left: use a larger subnet",
      "The instance type is too small for the app: choose a larger one",
      "Your account has reached its limit: ask for a higher quota"
    ],
    "a": [0],
    "e": "The message is about AWS's own free capacity in that Availability Zone, not about your account. Wait some minutes, or change the type of the stopped instance. A new instance can also go into another zone. A Capacity Reservation secures servers in advance.",
    "w": [
      "",
      "That error is `InsufficientFreeAddressesInSubnet`.",
      "A type that is too small starts and then runs slowly.",
      "That error is `VcpuLimitExceeded` or `InstanceLimitExceeded`."
    ],
    "s": "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/troubleshooting-launch.html",
    "from": ["exam-course-2026-12-23:xaws-24"]
  },
  {
    "id": "xaws-25",
    "t": "networking",
    "topics": ["networking", "deployops"],
    "roles": ["support", "devops"],
    "imp": { "support": "more", "devops": "more" },
    "q": "App servers in an Auto Scaling group have to reach a database on port 5432. Their addresses change every day. Which source do you put into the database's security group?",
    "o": [
      "`0.0.0.0/0`, because the subnet is private",
      "The address range of the whole VPC",
      "The private address of each app server",
      "The security group of the app servers"
    ],
    "a": [3],
    "e": "A rule can name another security group as its source. Then every instance with that group gets in, whatever its address is. New servers have access from the start, and nothing has to be updated.",
    "w": [
      "Then the subnet is the only protection left.",
      "It works, but every other machine in the VPC gets in too.",
      "The list is wrong again after the next scaling.",
      ""
    ],
    "s": "https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html",
    "from": ["exam-course-2026-12-23:xaws-25"]
  },
  {
    "id": "xaws-26",
    "t": "containers",
    "topics": ["containers", "deploy"],
    "roles": ["support", "devops"],
    "imp": { "support": "more", "devops": "more" },
    "q": "An ECS service runs one task. At each rolling deployment, the site is down for a minute. The service has minimum healthy percent 0 and maximum percent 100. What do you change?",
    "o": [
      "Minimum 0 and maximum 50, so that the change goes slower",
      "Minimum 100, maximum 200: the new task starts first",
      "Minimum 100 and maximum 100, so that one task always runs",
      "The same numbers, but a longer health check grace period"
    ],
    "a": [1],
    "e": "With 0 and 100, ECS has to stop the old task before it may start the new one. With 100 and 200, it starts the new one, waits until it is healthy, and then stops the old one. Two tasks in two zones are better still.",
    "w": [
      "With one task, there is then no room to start a new one at all.",
      "",
      "ECS could then neither stop the old task nor start a new one, so no deployment could finish.",
      "It gives a new task more time to start. The old one is still stopped first."
    ],
    "s": "https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-type-ecs.html",
    "from": ["exam-course-2026-12-23:xaws-26"]
  }
]);
